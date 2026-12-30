import { readCover } from '../data/page-cover.js';

// This bridge runs inside the opaque-origin frame. The only data exchanged
// over its private port is readiness, failure and stage-relative pointers.
function connectCover() {
  let port, failed = false;
  function fail() {
    failed = true;
    port?.postMessage('failed');
  }
  addEventListener('error', fail, true);
  addEventListener('unhandledrejection', fail);
  addEventListener('securitypolicyviolation', fail);
  addEventListener('message', (event) => {
    if (event.source !== parent || !event.ports[0] || port) return;
    port = event.ports[0];
    const canvas = document.querySelector('canvas');
    if (!canvas || failed) return fail();
    port.onmessage = ({ data }) => {
      canvas.dispatchEvent(new PointerEvent(data.type, {
        ...data, bubbles: true, clientX: data.x * innerWidth, clientY: data.y * innerHeight,
      }));
    };
    // A sandboxed frame can report 0 × 0 at initial load on mobile Chrome.
    const onLayout = () => {
      if (failed) return;
      if (!canvas.clientWidth || !canvas.clientHeight) return requestAnimationFrame(onLayout);
      dispatchEvent(new Event('resize'));
      if (!failed) port.postMessage('ready');
    };
    requestAnimationFrame(onLayout);
  });
}

const policy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'";
const prelude = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}">
<script>(${connectCover.toString()})();</script>`;

export class LiveCover {
  constructor(stage, item) {
    this.stage = stage;
    this.item = item;
    // One finger can scroll the gallery. Once two contacts land on the same
    // cover before scrolling starts, diagonal play belongs to the preview.
    const keepPair = (e) => {
      if (this.ready && e.targetTouches.length >= 2 && e.cancelable) e.preventDefault();
    };
    stage.addEventListener('touchstart', keepPair, { passive: false });
    stage.addEventListener('touchmove', keepPair, { passive: false });
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointerleave', 'pointercancel']) {
      stage.addEventListener(type, (e) => {
        if (!this.ready) return;
        const rect = stage.getBoundingClientRect();
        if (type === 'pointerdown') {
          e.stopPropagation(); // the orbit ring must not steal a cover drag
          try { stage.setPointerCapture(e.pointerId); } catch { /* already released by OS */ }
        }
        this.port.postMessage({
          type, pointerType: e.pointerType, pointerId: e.pointerId, isPrimary: e.isPrimary,
          buttons: e.buttons, pressure: e.pressure,
          x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height,
        });
      });
    }
    stage.addEventListener('click', (e) => {
      if (this.ready) e.stopPropagation();
    });
  }

  async show() {
    if (this.active || this.failed) return;
    this.active = true;
    const { href, cover } = this.item;
    const source = await readCover(href, cover.revision).catch(() => null);
    if (!this.active || this.frame || !source) return;

    const frame = document.createElement('iframe');
    frame.className = 'live-cover';
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.referrerPolicy = 'no-referrer';
    this.frame = frame;
    const fail = () => {
      if (this.frame !== frame) return;
      this.failed = true;
      this.hide();
    };
    this.timer = setTimeout(fail, 4000);
    frame.onload = () => {
      if (this.frame !== frame) return;
      if (this.port) return fail();
      const { port1, port2 } = new MessageChannel();
      this.port = port1;
      port1.onmessage = ({ data }) => {
        if (this.frame !== frame) return;
        if (data !== 'ready') return fail();
        clearTimeout(this.timer);
        this.ready = true;
        this.stage.classList.add('is-live');
      };
      frame.contentWindow.postMessage('connect', '*', [port2]);
    };
    frame.srcdoc = prelude + source.html;
    this.stage.appendChild(frame);
  }

  hide() {
    this.active = this.ready = false;
    clearTimeout(this.timer);
    this.stage.classList.remove('is-live');
    this.port?.close();
    this.port = null;
    this.frame?.remove();
    this.frame = null;
  }
}
