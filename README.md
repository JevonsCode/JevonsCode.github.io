# 有点.意思.com

**[有点.意思.com](https://有点.意思.com)** (`xn--8ovp9s.xn--m8txu.com`) — Jevons Interactive Studio & GitHub Pages Portal.

```bash
# Sync live GitHub Pages manifest
node scripts/sync-pages.mjs

# Local preview
node scripts/serve-local.mjs

# Tests
node --test test/*.test.mjs
```

## 发布可互动封面

每个 Pages 项目自己维护一份 `cover.html`，放在部署目录的 `index.html` 旁。新项目无需修改门户代码。可直接复制 [示例](templates/cover.html)，或在门户仓库运行下面的命令。脚本读取目标项目的页面标题和主题色，已有文件不会被覆盖。

```bash
node scripts/init-cover.mjs ../my-new-game PLAY
```

1. 在目标项目中替换示例动画，保留 `<meta name="portal:cover" content="1">` 和全屏 canvas。让唯一的内联脚本紧跟在空的 `</canvas>` 后，样式放在 `<style>` 中。分类可选 PLAY、AI、3D、STUDIO 或 TOOL。可另加 `portal:title`、`portal:zh`、`portal:en`、`portal:accent`。简介尽量控制在 10 个汉字或 20 个英文字符内，颜色用六位十六进制。
2. 用单个不超过 64 KiB 的 HTML，内联样式、脚本及 data 图片。封面会在只允许脚本的沙箱内运行，不依赖网络、音频、父页面、存档或外部资源。监听 canvas 的 pointerdown、pointermove、pointerup、pointercancel、pointerleave，按 pointerId 区分手指。主页处理指针捕获和页面竖滑。建议支持减少动态效果并通过 ResizeObserver 适配尺寸。
3. 随项目发布。门户通过 GitHub 的 has_pages 自动发现公开、未归档的项目，访问者会先看到清单，再根据 GitHub 更新检查新增或变更的项目。GitHub 结果在会话中缓存 10 分钟。定时同步任务每 6 小时检查一次，按内容生成缓存版本，无变化不提交。可手动运行 [同步任务](https://github.com/JevonsCode/JevonsCode.github.io/actions/workflows/sync-pages.yml)。
4. 打开 [游戏](https://有点.意思.com/#play) 验证。点击画面直接互动，“预览”在站内打开，“开玩”进入完整游戏。没有合规封面或封面加载失败时，仍保留原卡片和入口。已有精选项目保留原来的标题、分类和品牌配色。
