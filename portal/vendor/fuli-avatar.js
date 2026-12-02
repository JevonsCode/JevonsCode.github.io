/** fuli-avatar v1.0.0. Pure, dependency-free, deterministic 2+4-A flat-chibi SVG generator with Cyberpunk, Robots, Regions & Animations. */
/* Generated from src/ by npm run build; do not edit. */
// Deterministic PRNG, weighted sampler, colour helper, short hash & pure outlineless 2+4-A SVG primitives.

function seededRng(ns,seed){
 let h=2166136261;
 const s=String(ns)+String(seed);
 for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
 // Full Murmur3 finalizer avalanche so sequential seeds never cluster.
 h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;
 return ()=>{
  h+=0x6D2B79F5;
  let t=Math.imul(h^(h>>>15),1|h);
  t^=t+Math.imul(t^(t>>>7),61|t);
  return ((t^(t>>>14))>>>0)/4294967296;
 };
}

function shortHash(str){
 let h=2166136261;
 const s=String(str);
 for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
 h^=h>>>15;
 return (h>>>0).toString(36).slice(0,6);
}

function weighted(weights,u){
 let total=0;
 for(let i=0;i<weights.length;i++)total+=weights[i];
 let acc=0;
 const target=u*total;
 for(let i=0;i<weights.length;i++){acc+=weights[i];if(target<acc)return i;}
 return weights.length-1;
}

function mix(a,b,k){
 const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const [ar,ag,ab]=p(a),[br,bg,bb]=p(b);
 const ch=(x,y)=>Math.round(x+(y-x)*k).toString(16).padStart(2,'0');
 return '#'+ch(ar,br)+ch(ag,bg)+ch(ab,bb);
}

const fill=(d,color,extra='')=>`<path d="${d}" fill="${color}"${extra}/>`;
const stroke=(d,color,w=2.4,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

// 2+4-A Outlineless Flat-Chibi colour system, Cyberpunk neon-night palettes, Robot chassis & Region presets.

const PALETTES=[
 {name:'鼠尾草绿',bg:'#C6D5BF'},
 {name:'暖陶珊瑚',bg:'#E3A387'},
 {name:'雾霭灰蓝',bg:'#9EB5C8'},
 {name:'杏仁暖沙',bg:'#F1D6AD'},
 {name:'燕麦柔白',bg:'#E8E1D5'},
 {name:'灰粉玫瑰',bg:'#E5C2C2'},
 {name:'丁香雾紫',bg:'#CCC6DC'},
 {name:'海盐薄荷',bg:'#BFDAD4'},
];

// 8 Cyberpunk night backdrops paired with dual neon accents (used when `cyberpunk: true`).
const CYBER_PALETTES=[
 {name:'霓虹深靛',bg:'#151B2E',neon:'#36F3E2',neon2:'#FF4D9D'},
 {name:'赛博暮紫',bg:'#211634',neon:'#FF54B0',neon2:'#47E8FF'},
 {name:'矩阵暗青',bg:'#12242B',neon:'#46F5A8',neon2:'#3CE2FF'},
 {name:'夜城碳蓝',bg:'#1A2036',neon:'#5EEAD4',neon2:'#FBBF24'},
 {name:'合成波紫',bg:'#291836',neon:'#FF7A45',neon2:'#38BDF8'},
 {name:'黑曜钛灰',bg:'#1B222C',neon:'#38E8FF',neon2:'#A78BFA'},
 {name:'深潜荧光',bg:'#132630',neon:'#2DD4BF',neon2:'#F472B6'},
 {name:'星骸暗紫',bg:'#1E1938',neon:'#C084FC',neon2:'#34D399'},
];

// 6 warm, natural human skin tones.
const SKINS=[
 {name:'白皙瓷肌',base:'#FADEC4',shade:'#E6BE9C',nose:'#D6A480',mouth:'#864E3D',blush:'#F29B89'},
 {name:'柔和粉白',base:'#F7D4BF',shade:'#E1B399',nose:'#D19A7F',mouth:'#854C40',blush:'#EE9388'},
 {name:'自然暖杏',base:'#EEC29E',shade:'#D6A27A',nose:'#C28A62',mouth:'#784334',blush:'#E48876'},
 {name:'阳光小麦',base:'#DFAA7E',shade:'#C48A5E',nose:'#B0754B',mouth:'#69392B',blush:'#D77A68'},
 {name:'暖棕蜜糖',base:'#BE8963',shade:'#A06C48',nose:'#8C5938',mouth:'#552C20',blush:'#B66453'},
 {name:'醇厚可可',base:'#8D5C40',shade:'#6F432B',nose:'#5C3520',mouth:'#3E1F16',blush:'#954A3D'},
];

// 6 rich iris colours (with cyber glow counterparts when cyberpunk=true).
const EYE_COLORS=[
 {name:'浓醇深棕',hex:'#3C2822',cyber:'#36F3E2'},
 {name:'曜石炭黑',hex:'#262830',cyber:'#FF54B0'},
 {name:'琥珀榛果',hex:'#5E3E29',cyber:'#FFB838'},
 {name:'雾海深蓝',hex:'#334E68',cyber:'#47C8FF'},
 {name:'苔原灰绿',hex:'#38574A',cyber:'#46F5A8'},
 {name:'暖金蜜茶',hex:'#7A542E',cyber:'#C084FC'},
];

// 12 hair palettes (0-5 natural everyday ~96% in normal mode; 6-11 stylish/neon shades boosted in cyberpunk mode!).
const HAIR_COLORS=[
 {name:'自然柔黑',base:'#2D343C',shade:'#1E242B',hi:'#4B5663',brow:'#252B32'},
 {name:'浓醇摩卡',base:'#4A3126',shade:'#342018',hi:'#6B4A3C',brow:'#3C261D'},
 {name:'暖栗棕',base:'#644332',shade:'#4B3022',hi:'#875F4A',brow:'#523627'},
 {name:'焦糖浅棕',base:'#8C6245',shade:'#6D4931',hi:'#AE805F',brow:'#704C34'},
 {name:'亚麻暖金',base:'#CAA56C',shade:'#A7824B',hi:'#E3C490',brow:'#967442'},
 {name:'复古铜红',base:'#9E523C',shade:'#7C3B28',hi:'#BE6F57',brow:'#7D3E2B'},
 {name:'银霜灰白',base:'#C4CBD4',shade:'#9AA3AE',hi:'#E6EBF0',brow:'#7A838E'},
 {name:'雾霾灰蓝',base:'#4C647A',shade:'#364A5D',hi:'#6D89A2',brow:'#3B4F61'},
 {name:'豆沙灰粉',base:'#C78A8E',shade:'#A26A6E',hi:'#E1A9AD',brow:'#945F63'},
 {name:'鼠尾草青',base:'#587D73',shade:'#3E5D55',hi:'#799F95',brow:'#426159'},
 {name:'电光青蓝',base:'#2FA8B8',shade:'#1E7B88',hi:'#6BE0EE',brow:'#1F6E7A'},
 {name:'霓虹莓紫',base:'#9E4784',shade:'#742E5F',hi:'#D474B8',brow:'#6E2D5A'},
];

const CYBER_HAIR_WEIGHTS=[18,10,8,6,6,4,12,8,7,5,8,8];

// 14 clothing colours.
const CLOTH_COLORS=[
 {name:'鼠尾草绿',hex:'#8CA488'},
 {name:'暖陶橘棕',hex:'#C97353'},
 {name:'雾霭灰蓝',hex:'#6E8CA3'},
 {name:'杏仁暖黄',hex:'#E2B979'},
 {name:'深海炭蓝',hex:'#3A4B5E'},
 {name:'燕麦奶白',hex:'#F4EFE7'},
 {name:'森苔深绿',hex:'#4A6B58'},
 {name:'复古酒红',hex:'#984B52'},
 {name:'灰粉豆沙',hex:'#D4999B'},
 {name:'卡其暖沙',hex:'#C4AE92'},
 {name:'炭墨深灰',hex:'#363B44'},
 {name:'丁香灰紫',hex:'#8B7FA6'},
 {name:'机能暗黑',hex:'#242934'},
 {name:'钛银灰白',hex:'#DCE3EA'},
];

// 8 sleek Robot / Mecha chassis colourways (indexed by `palette % 8` or `outfitColor % 8`).
const ROBOT_CHASSIS=[
 {name:'星白青芯',shell:'#EDF2F7',shade:'#CBD6E2',dark:'#263242',screen:'#1A2332',led:'#38F2E0'},
 {name:'复古米黄',shell:'#EDE4D3',shade:'#CFC2AC',dark:'#3A3530',screen:'#1E2D2B',led:'#56F0A5'},
 {name:'暗夜赤核',shell:'#343C4A',shade:'#232934',dark:'#181D26',screen:'#12161F',led:'#FF5C8A'},
 {name:'薄荷机甲',shell:'#CEE6DF',shade:'#A8C9C0',dark:'#29423E',screen:'#192B29',led:'#FFE066'},
 {name:'钴蓝守卫',shell:'#6B8FB2',shade:'#4E7091',dark:'#24384D',screen:'#162333',led:'#5CE6FF'},
 {name:'樱粉伴侣',shell:'#F0D6DA',shade:'#D4B2B8',dark:'#423038',screen:'#241A22',led:'#FF75B5'},
 {name:'钛金探索',shell:'#D8D4CC',shade:'#B5B0A6',dark:'#363532',screen:'#1F2124',led:'#FFB84D'},
 {name:'星紫脉冲',shell:'#D5CEEB',shade:'#B1A7CE',dark:'#302947',screen:'#1B172E',led:'#70F3FF'},
];

const OUTFIT_COMBOS=[
 [0,5],[1,5],[2,5],[3,5],[4,5],[6,5],[7,5],[8,5],[9,4],[10,5],[11,5],[12,13],[13,12],
 [0,3],[1,3],[2,9],[3,4],[4,3],[4,8],[5,4],[5,1],[5,6],[5,7],[6,3],[12,3],[10,13],
 [6,9],[7,9],[8,4],[9,6],[9,7],[10,3],[10,8],[11,3],[2,3],[0,9],
];

// Regional demographic presets (natural hair indices 0..5 = ~96%; dyed indices 6..11 = ~4% rare!).
const REGION_PRESETS={
 global:{
  id:'global',name:'全球综合',
  skin:[30,18,26,13,8,5],
  hairColor:[36,25,16,10,7,2,1.1,0.9,0.8,0.5,0.4,0.3],
  eyeColor:[42,30,13,7,5,3],
  locales:[42,36,22],
 },
 'east-asia':{
  id:'east-asia',name:'东亚地区',
  skin:[42,8,37,10,2,1],
  hairColor:[50,27,12,5,1.5,0.5,1.0,0.9,0.8,0.5,0.4,0.4],
  eyeColor:[50,39,8,1,1,1],
  locales:[78,18,4],
 },
 'europe-na':{
  id:'europe-na',name:'欧美地区',
  skin:[22,35,16,11,9,7],
  hairColor:[16,22,22,17,14,5,1.1,0.8,0.8,0.5,0.4,0.4],
  eyeColor:[26,12,21,22,14,5],
  locales:[8,74,18],
 },
 'latam-med':{
  id:'latam-med',name:'拉美与南欧',
  skin:[14,12,28,26,13,7],
  hairColor:[35,30,19,8,3,1.5,0.9,0.7,0.6,0.5,0.4,0.4],
  eyeColor:[44,25,18,6,4,3],
  locales:[4,18,78],
 },
 'south-asia-mena':{
  id:'south-asia-mena',name:'南亚与中东',
  skin:[8,5,22,32,24,9],
  hairColor:[48,31,12,4,1,0.8,0.9,0.7,0.5,0.4,0.4,0.3],
  eyeColor:[48,35,11,2.5,2,1.5],
  locales:[12,74,14],
 },
 africa:{
  id:'africa',name:'非洲地区',
  skin:[4,4,7,13,34,38],
  hairColor:[56,30,8,2,0.5,0.5,0.8,0.6,0.5,0.4,0.4,0.3],
  eyeColor:[52,38,7,1,1,1],
  locales:[4,80,16],
 },
};

const CC_MAP={
 CN:'east-asia',TW:'east-asia',HK:'east-asia',MO:'east-asia',JP:'east-asia',KR:'east-asia',KP:'east-asia',MN:'east-asia',SG:'east-asia',
 VN:'east-asia',TH:'south-asia-mena',MY:'south-asia-mena',ID:'south-asia-mena',PH:'south-asia-mena',
 IN:'south-asia-mena',PK:'south-asia-mena',BD:'south-asia-mena',LK:'south-asia-mena',NP:'south-asia-mena',
 AE:'south-asia-mena',SA:'south-asia-mena',TR:'south-asia-mena',IL:'south-asia-mena',EG:'south-asia-mena',QA:'south-asia-mena',KW:'south-asia-mena',IR:'south-asia-mena',IQ:'south-asia-mena',JO:'south-asia-mena',LB:'south-asia-mena',
 ES:'latam-med',PT:'latam-med',IT:'latam-med',GR:'latam-med',MX:'latam-med',BR:'latam-med',AR:'latam-med',CL:'latam-med',CO:'latam-med',PE:'latam-med',VE:'latam-med',EC:'latam-med',UY:'latam-med',PY:'latam-med',BO:'latam-med',CR:'latam-med',PA:'latam-med',DO:'latam-med',GT:'latam-med',CU:'latam-med',PR:'latam-med',
 NG:'africa',ZA:'africa',KE:'africa',GH:'africa',ET:'africa',TZ:'africa',UG:'africa',SN:'africa',CI:'africa',CM:'africa',DZ:'africa',MA:'africa',TN:'africa',ZW:'africa',RW:'africa',
 US:'europe-na',CA:'europe-na',GB:'europe-na',IE:'europe-na',DE:'europe-na',FR:'europe-na',NL:'europe-na',BE:'europe-na',LU:'europe-na',CH:'europe-na',AT:'europe-na',SE:'europe-na',NO:'europe-na',DK:'europe-na',FI:'europe-na',IS:'europe-na',PL:'europe-na',CZ:'europe-na',SK:'europe-na',HU:'europe-na',RO:'europe-na',BG:'europe-na',HR:'europe-na',SI:'europe-na',EE:'europe-na',LV:'europe-na',LT:'europe-na',UA:'europe-na',RU:'europe-na',AU:'europe-na',NZ:'europe-na',
};

function mapCountryToRegion(code){
 if(!code||typeof code!=='string')return 'global';
 const c=code.trim().toUpperCase();
 if(REGION_PRESETS[code.trim().toLowerCase()])return code.trim().toLowerCase();
 return CC_MAP[c]||'global';
}

function resolveRegion(regionOrCountry){
 if(!regionOrCountry||typeof regionOrCountry!=='string')return REGION_PRESETS.global;
 const k=regionOrCountry.trim().toLowerCase();
 if(REGION_PRESETS[k])return REGION_PRESETS[k];
 return REGION_PRESETS[mapCountryToRegion(regionOrCountry)]||REGION_PRESETS.global;
}

// 2+4-A Outlineless Flat-Chibi Face, Ears, Neck, 8 Eyes, 4 Brows & 7 Mouths (+ Cyber-Iris ring support).

const POSES=[
 {name:'正视',tilt:0},
 {name:'微左倾',tilt:-2.8},
 {name:'微右倾',tilt:2.8},
];
const POSE_WEIGHTS=[68,16,16];

const FACE_PATH='M72 114C72 76 94 60 128 60C162 60 184 76 184 114C184 147 161 172 128 172C95 172 72 147 72 114Z';

function earsMarkup(skin,lod){
 return `<ellipse cx="72" cy="129" rx="13" ry="13.5" fill="${skin.base}"/>`+
  `<ellipse cx="184" cy="129" rx="13" ry="13.5" fill="${skin.base}"/>`+
  (lod<2?`<ellipse cx="70.5" cy="129.5" rx="6.2" ry="7.2" fill="${skin.shade}"/>`+
   `<ellipse cx="185.5" cy="129.5" rx="6.2" ry="7.2" fill="${skin.shade}"/>`:'');
}

function neckMarkup(skin,cyber){
 let s=fill('M113 163H143V198H113Z',skin.base)+
  fill('M113 163H143V176C135 182.5 121 182.5 113 176Z',skin.shade);
 if(cyber){
  s+=stroke('M120 176V194M136 176V194',mix(skin.shade,'#263242',.45),1.6,' opacity=".55"');
 }
 return s;
}

function flatChibiEye(cx,cy,side,irisHex,opts,lod,uid,key){
 const {rx=11.2,ry=12.8,irx=8.5,iry=11.3,lash=false,calm=false,star=false,cyberHex='',scleraHex='#FFFFFF'}=opts;
 const id=`fuli-ce-${uid}-${key}-${side<0?'l':'r'}`;
 const ix=+(cx-side*1.5).toFixed(1),iy=+(cy+.3).toFixed(1);
 const hlR=lod===2?3.0:2.7;
 const lashHex=mix(irisHex,'#141010',.35);

 const lashPath=lash
  ?fill(`M${cx} ${cy-ry+.6}C${cx+side*rx*.65} ${cy-ry+.4} ${cx+side*rx*.98} ${cy-ry*.48} ${cx+side*(rx+3.6)} ${cy-ry*.58}C${cx+side*(rx+1.6)} ${cy-ry*.14} ${cx+side*rx*.92} ${cy-ry*.05} ${cx+side*rx*.5} ${cy-ry+3.6}Z`,lashHex)
  :'';

 const lidSlice=calm
  ?`<rect x="${cx-rx-2}" y="${cy-ry-2}" width="${rx*2+4}" height="${(ry*.42).toFixed(1)}" fill="${opts.skinShade}"/>`
  :'';

 // Cyber glowing iris ring when cyberpunk mode or synthetic android is active!
 const cyberRing=(cyberHex&&lod<2)
  ?`<ellipse cx="${ix}" cy="${iy}" rx="${(irx-2.1).toFixed(1)}" ry="${(iry-2.6).toFixed(1)}" fill="none" stroke="${cyberHex}" stroke-width="1.9" opacity=".92"/>`
  :'';

 // Sparkle 4-point star catchlight or classic round dot
 const sx=+(ix-2.4).toFixed(1),sy=+(iy-3.4).toFixed(1);
 const catchlight=star&&lod<2
  ?fill(`M${sx} ${sy-4.2}L${sx+1.2} ${sy-1.2}L${sx+4.2} ${sy}L${sx+1.2} ${sy+1.2}L${sx} ${sy+4.2}L${sx-1.2} ${sy+1.2}L${sx-4.2} ${sy}L${sx-1.2} ${sy-1.2}Z`,'#FFFFFF')+
   `<circle cx="${(ix+2.6).toFixed(1)}" cy="${(iy+3.2).toFixed(1)}" r="1.4" fill="#FFFFFF" opacity=".88"/>`
  :`<circle cx="${sx}" cy="${sy}" r="${hlR}" fill="#FFFFFF"/>`;

 return '<g>'+
  `<defs><clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>`+
  lashPath+
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${scleraHex}"/>`+
  `<g clip-path="url(#${id})">`+
  `<ellipse cx="${ix}" cy="${iy}" rx="${irx}" ry="${iry}" fill="${irisHex}"/>`+
  cyberRing+catchlight+lidSlice+
  '</g></g>';
}

function happyArc(cx,cy,irisHex,lod){
 const c=mix(irisHex,'#181210',.25);
 return stroke(`M${cx-9.5} ${cy+2}C${cx-5} ${cy-6.5} ${cx+5} ${cy-6.5} ${cx+9.5} ${cy+2}`,c,lod===2?4.2:3.6);
}

const EYES=[
 {name:'圆润亮眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.2,ry:12.8,irx:8.5,iry:11.3,cyberHex:ch,scleraHex:sh},lod,uid,0)+
   flatChibiEye(153,122,1,ih,{rx:11.2,ry:12.8,irx:8.5,iry:11.3,cyberHex:ch,scleraHex:sh},lod,uid,0);}},
 {name:'灵动睫毛',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.2,ry:12.6,irx:8.5,iry:11.1,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,1)+
   flatChibiEye(153,122,1,ih,{rx:11.2,ry:12.6,irx:8.5,iry:11.1,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,1);}},
 {name:'柔和杏眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122.5,-1,ih,{rx:11.4,ry:10.8,irx:8.3,iry:9.8,cyberHex:ch,scleraHex:sh},lod,uid,2)+
   flatChibiEye(153,122.5,1,ih,{rx:11.4,ry:10.8,irx:8.3,iry:9.8,cyberHex:ch,scleraHex:sh},lod,uid,2);}},
 {name:'弯弯笑眼',draw:(ec,skin,lod)=>happyArc(103,123,skin.cyberRing||ec.hex,lod)+happyArc(153,123,skin.cyberRing||ec.hex,lod)},
 {name:'俏皮眨眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.2,ry:12.6,irx:8.5,iry:11.1,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,4)+
   happyArc(153,123,skin.cyberRing||ec.hex,lod);}},
 {name:'淡定半眸',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122.5,-1,ih,{rx:11.2,ry:11.4,irx:8.3,iry:10.2,calm:true,skinShade:skin.shade,cyberHex:ch,scleraHex:sh},lod,uid,5)+
   flatChibiEye(153,122.5,1,ih,{rx:11.2,ry:11.4,irx:8.3,iry:10.2,calm:true,skinShade:skin.shade,cyberHex:ch,scleraHex:sh},lod,uid,5);}},
 {name:'星芒亮眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.5,ry:13.0,irx:8.8,iry:11.5,star:true,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,6)+
   flatChibiEye(153,122,1,ih,{rx:11.5,ry:13.0,irx:8.8,iry:11.5,star:true,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,6);}},
 {name:'专注酷眸',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,123,-1,ih,{rx:11.6,ry:9.4,irx:8.0,iry:8.6,cyberHex:ch,scleraHex:sh},lod,uid,7)+
   flatChibiEye(153,123,1,ih,{rx:11.6,ry:9.4,irx:8.0,iry:8.6,cyberHex:ch,scleraHex:sh},lod,uid,7);}},
];
const EYE_WEIGHTS=[32,24,14,8,6,5,5,6];

const BROWS=[
 {name:'圆润平眉',w:4.8,d:'M92 100.5C98 99.2 106 99.2 112 100.5M144 100.5C150 99.2 158 99.2 164 100.5'},
 {name:'柔和弯眉',w:4.4,d:'M91 101.8C98 98.2 106 98.2 113 101.2M143 101.2C150 98.2 158 98.2 165 101.8'},
 {name:'清爽短眉',w:5.2,d:'M94 100.5C99 99.6 105 99.6 110 100.5M146 100.5C151 99.6 157 99.6 162 100.5'},
 {name:'自然微扬',w:4.5,d:'M91 100.2C98 98.5 106 99.2 113 101.0M143 101.0C150 99.2 158 98.5 165 100.2'},
];
const BROW_WEIGHTS=[36,30,18,16];

const MOUTHS=[
 {name:'温暖微笑',draw:(skin,lod)=>stroke('M118.5 148.5C123.5 153.2 132.5 153.2 137.5 148.5',skin.mouth,lod===2?3.8:3.2)},
 {name:'酷感微抿',draw:(skin,lod)=>stroke('M120.5 150.2C125 150.8 131 150.8 135.5 150.2',skin.mouth,lod===2?3.6:3.0)},
 {name:'柔和浅笑',draw:(skin,lod)=>stroke('M121.5 149.2C125.2 152.2 130.8 152.2 134.5 149.2',skin.mouth,lod===2?3.6:3.0)},
 {name:'元气露齿',draw:(skin,lod)=>
  fill('M118 147.5C124 148.5 132 148.5 138 147.5C137.2 155.5 133.2 158.8 128 158.8C122.8 158.8 118.8 155.5 118 147.5Z','#B85248')+
  (lod<2?fill('M119.8 148.2C124.5 149 131.5 149 136.2 148.2L135.5 150.8C131.2 151.4 124.8 151.4 120.5 150.8Z','#FFFFFF')+
   fill('M122.5 155.4C125 153.8 131 153.8 133.5 155.4C132 157.6 130 158.4 128 158.4C126 158.4 124 157.6 122.5 155.4Z','#E58278'):'')},
 {name:'惊讶小口',draw:skin=>`<ellipse cx="128" cy="150.5" rx="3.6" ry="4.3" fill="${skin.mouth}"/>`},
 {name:'自信微扬',draw:(skin,lod)=>stroke('M119.5 150.5C125 151.5 132 149.5 137.5 146.8',skin.mouth,lod===2?3.6:3.0)},
 {name:'轻快猫弧',draw:(skin,lod)=>stroke('M119 149.2C122 152.4 126 152.0 128 149.2C130 152.0 134 152.4 137 149.2',skin.mouth,lod===2?3.4:2.8)},
];
const MOUTH_WEIGHTS=[34,20,16,11,5,8,6];

// Closed, relaxed eyes for the resting activity.
function sleepArc(cx,cy,irisHex,lod){
 const c=mix(irisHex,'#181210',.25);
 return stroke(`M${cx-9.5} ${cy-1.5}C${cx-5} ${cy+5} ${cx+5} ${cy+5} ${cx+9.5} ${cy-1.5}`,c,lod===2?4.2:3.6);
}

function coffeeEyes(skin,ec,lod,uid,animated,cyber){
 const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyber?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
 const lidCol=mix(skin.shade,'#2A2020',.35);
 const gaze=(cx,side)=>{
  const cy=123,id=`fuli-cf-${uid}-${side<0?'l':'r'}`;
  const ix=+(cx-side*1.4).toFixed(1),iy=122.6;
  const d=`M${cx-11.2} ${cy}C${cx-11.2} ${cy-5.8} ${cx-6.4} ${cy-9.8} ${cx} ${cy-9.8}C${cx+6.4} ${cy-9.8} ${cx+11.2} ${cy-5.8} ${cx+11.2} ${cy}C${cx+11.2} ${cy+5.2} ${cx+6.4} ${cy+8.2} ${cx} ${cy+8.2}C${cx-6.4} ${cy+8.2} ${cx-11.2} ${cy+5.2} ${cx-11.2} ${cy}Z`;
  const cyberRing=(ch&&lod<2)?`<ellipse cx="${ix}" cy="${iy}" rx="6.4" ry="7.1" fill="none" stroke="${ch}" stroke-width="1.9" opacity=".92"/>`:'';
  const catchlight=`<circle cx="${(ix-2.4).toFixed(1)}" cy="${(iy-2.6).toFixed(1)}" r="${lod===2?2.9:2.6}" fill="#FFFFFF"/>`+
   (lod<2?`<circle cx="${(ix+2.5).toFixed(1)}" cy="${(iy+2.2).toFixed(1)}" r="1.2" fill="#FFFFFF" opacity=".86"/>`:'');
  const lid=lod<2?stroke(`M${cx-9.8} ${cy-4.6}C${cx-5.6} ${cy-9.5} ${cx+5.6} ${cy-9.5} ${cx+9.8} ${cy-4.6}`,lidCol,1.8,' opacity=".38"'):'';
  return `<g><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>`+
   fill(d,sh)+`<g clip-path="url(#${id})"><ellipse cx="${ix}" cy="${iy}" rx="8.5" ry="9.6" fill="${ih}"/>${cyberRing}${catchlight}</g>${lid}</g>`;
 };
 const open=gaze(103,-1)+gaze(153,1);
 if(!animated)return open;
 const arcInk=skin.cyberRing||ec.hex;
 return `<g class="fa-${uid}-sip-open"><g class="fa-${uid}-sip-gaze">${open}</g></g><g opacity="0" class="fa-${uid}-sip-closed">`+
  sleepArc(103,123.5,arcInk,lod)+sleepArc(153,123.5,arcInk,lod)+'</g>';
}

function faceMarkup(t,skin,ec,hair,style,hasHat,lod,uid,cyber,eyeAnimClass,cyberFaceExtra='',restEyes='',sipMouth=false){
 const clipId=`fuli-fc-${uid}`;
 const brow=BROWS[t.brows];
 const bangShadow=lod<2?(hasHat?style.hatShadow:style.shadow):'';
 let s=`<defs><clipPath id="${clipId}"><path d="${FACE_PATH}"/></clipPath></defs>`;
 s+=fill(FACE_PATH,skin.base);
 if(lod<2){
  s+=`<g clip-path="url(#${clipId})">`;
  s+=`<ellipse cx="89" cy="138" rx="8.8" ry="5.0" fill="${skin.blush}" opacity=".24"/>`+
   `<ellipse cx="167" cy="138" rx="8.8" ry="5.0" fill="${skin.blush}" opacity=".24"/>`;
  s+=fill('M74 142C82 165 103 175 128 175C153 175 174 165 182 142C173 160 153 169.5 128 169.5C103 169.5 83 160 74 142Z',skin.shade,' opacity=".32"');
  if(cyberFaceExtra)s+=cyberFaceExtra;
  if(bangShadow)s+=fill(bangShadow,skin.shade,' opacity=".28"');
  s+='</g>';
 }
 if(lod<2)s+=`<ellipse cx="128" cy="136.5" rx="2.7" ry="2.0" fill="${skin.nose}"/>`;
 const eyeOpen=eyeAnimClass?`<g class="${eyeAnimClass}">`:'<g>';
 if(restEyes==='coffee')s+=coffeeEyes(skin,ec,lod,uid,Boolean(eyeAnimClass),cyber);
 else s+=eyeOpen+(restEyes?sleepArc(103,124,ec.hex,lod)+sleepArc(153,124,ec.hex,lod):EYES[t.eyes].draw(ec,skin,lod,uid,cyber))+'</g>';
 const mouth=MOUTHS[t.mouth].draw(skin,lod);
 s+=sipMouth&&eyeAnimClass?`<g class="fa-${uid}-sip-open">${mouth}</g><g opacity="0" class="fa-${uid}-sip-closed">`+
  stroke('M126 151Q128 150 130.2 151',skin.mouth,2.4)+'</g>':mouth;
 const browSvg=stroke(brow.d,hair.brow,lod===2?brow.w+.6:brow.w);
 return {face:s,brows:browSvg};
}

// 20 Outlineless 2+4-A Flat-Chibi Hairstyles.
// Tiered weights: Everyday (~64%) > Popular (~26%) > Distinctive (~10%).

const HAT_BACK_SHORT='M70 126C68 98 76 68 96 58C112 52 144 52 160 58C180 68 188 98 186 126Z';
const HAT_TOP='M71 122C69 98 76 70 96 60C112 54 144 54 160 60C180 70 187 98 185 122';

const HAIR_WEIGHTS=[
 9.5,9,8.5,8,8,7.5,7,6.5,
 5,4.5,4.5,4,4,4,
 2.0,1.8,1.7,1.6,1.5,1.4,
];

const HAIRSTYLES=[
 // ======================== TIER 1 · 日常高频款 (0–7, ~64%) ========================
 {name:'蓬松碎盖',ears:true,
  back:'M68 128C63 102 68 68 90 50C110 38 146 38 166 50C188 68 193 102 188 128Z',
  hatBack:HAT_BACK_SHORT,
  front:'M72 126C65 112 63 95 70 82C62 79 65 69 75 65C69 59 76 50 88 49C86 41 96 36 106 42C116 33 136 32 152 38C150 42 148 45 145 47C158 43 171 45 176 52C173 56 170 59 167 61C180 62 189 71 187 82C193 90 191 108 184 126L179 126C179 112 177 98 172 89C164 95 154 96 144 84C146 91 146 96 144 100C128 92 108 86 92 85C84 94 79 109 77 126Z',
  hatFront:HAT_TOP+'L179 124C178 112 176 100 171 92C163 97 154 97 145 89C146 94 146 98 144 101C128 94 108 89 92 88C84 96 79 110 77 124Z',
  shadow:'M76 92C96 90 124 96 145 104C156 100 166 98 176 93V70H76Z',
  hatShadow:'M76 94C96 92 124 98 145 105C156 101 166 99 176 95V76H76Z',
  shade:'M154 45C173 53 184 72 184 98C180 82 170 67 153 57Z'},

 {name:'侧分波波头',ears:false,rightEarOnly:true,
  back:'M52 152C48 116 60 66 88 46C110 34 148 36 170 50C196 68 208 118 202 154C194 172 172 178 146 176L110 176C80 178 58 170 52 152Z',
  hatBack:'M56 152C54 122 64 88 84 70C104 56 152 56 172 70C192 88 202 122 198 152C190 170 170 177 146 176H110C82 177 62 170 56 152Z',
  front:'M54 150C50 112 62 62 92 43C116 31 152 34 174 52C196 70 206 114 200 150C195 166 181 173 168 170C177 158 182 142 182 124L182 114C174 96 162 82 151 70C134 90 110 102 82 106C76 122 76 144 85 164C90 172 72 172 60 162C56 158 55 154 54 150Z',
  hatFront:'M57 150C54 120 64 86 84 70C104 56 152 56 172 70C192 86 201 120 197 150C192 165 180 172 168 170C177 158 182 142 182 124V114C174 100 163 90 152 82C134 96 110 105 82 108C76 123 76 144 85 164C88 171 72 171 61 162Z',
  shadow:'M76 109C106 106 134 94 152 75C163 87 174 99 180 112V68H76Z',
  hatShadow:'M76 111C106 108 134 98 152 85C163 94 174 103 180 114V76H76Z',
  shade:'M56 118C53 138 58 156 70 166C78 170 85 168 83 158C76 141 76 122 81 106C67 108 60 112 56 118Z'},

 {name:'清爽偏分短发',ears:true,
  back:'M70 128C65 100 70 66 90 48C110 36 148 36 168 50C188 66 191 100 186 128Z',
  hatBack:HAT_BACK_SHORT,
  front:'M73 126C67 102 70 66 89 48C107 35 139 34 159 43C177 50 189 68 188 94C188 106 186 117 183 126H178C178 110 175 96 168 86C159 96 147 98 138 86C124 99 104 104 85 100C80 108 78 117 77 126Z',
  hatFront:HAT_TOP+'L178 124C178 110 175 98 168 89C159 98 147 99 138 89C124 100 104 105 85 101C80 109 78 117 77 124Z',
  shadow:'M76 103C98 107 122 102 138 90C148 101 162 100 176 90V70H76Z',
  hatShadow:'M76 104C98 108 122 103 138 93C148 102 162 101 176 92V76H76Z',
  shade:'M152 44C172 52 184 70 184 96C180 80 170 65 152 54Z'},

 {name:'柔顺齐刘海短发',ears:false,
  back:'M56 164C50 128 56 72 82 48C102 35 154 35 174 48C200 72 206 128 200 164C190 176 168 178 150 174H106C88 178 66 176 56 164Z',
  hatBack:'M60 162C55 130 62 90 82 70C102 56 154 56 174 70C194 90 201 130 196 162C186 174 168 177 150 174H106C88 177 70 174 60 162Z',
  front:'M60 160C53 124 59 68 84 46C104 34 152 34 172 46C197 68 203 124 196 160C189 169 178 166 176 152C180 132 180 110 175 93C162 98 148 98 136 96C135 91 133 86 130 83C122 95 104 98 81 93C76 110 76 132 80 152C78 166 67 169 60 160Z',
  hatFront:'M62 160C57 128 63 88 84 70C104 56 152 56 172 70C193 88 199 128 194 160C188 168 178 166 176 152C180 132 180 110 175 95C162 99 148 99 136 97C135 93 133 89 130 86C122 96 104 99 81 95C76 110 76 132 80 152C78 166 68 168 62 160Z',
  shadow:'M76 95C102 101 122 99 130 88C140 100 160 101 178 95V72H76Z',
  hatShadow:'M76 96C102 102 122 100 130 91C140 101 160 102 178 96V76H76Z',
  shade:'M59 116C56 138 60 154 69 164C76 166 80 160 80 148C76 132 76 114 80 98C68 102 62 108 59 116ZM197 116C200 138 196 154 187 164C180 166 176 160 176 148C180 132 180 114 176 98C188 102 194 108 197 116Z'},

 {name:'自然长直发',ears:false,
  back:'M50 236C46 190 48 104 72 56C90 36 166 36 184 56C208 104 210 190 206 236C196 244 180 240 174 228H82C76 240 60 244 50 236Z',
  hatBack:'M54 234C50 190 54 114 76 74C94 56 162 56 180 74C202 114 206 190 202 234C192 242 180 239 174 228H82C76 239 64 242 54 234Z',
  front:'M60 208C54 166 56 92 76 54C92 36 164 36 180 54C200 92 202 166 196 208C189 212 182 202 181 182C181 150 181 114 175 93C162 98 146 99 134 96C134 91 132 86 129 83C121 95 103 98 81 93C75 114 75 150 75 182C74 202 67 212 60 208Z',
  hatFront:'M63 208C58 168 60 104 78 72C94 56 162 56 178 72C196 104 198 168 193 208C187 212 182 202 181 182C181 150 181 114 175 95C162 99 146 100 134 97C134 93 132 89 129 86C121 96 103 99 81 95C75 114 75 150 75 182C74 202 69 212 63 208Z',
  shadow:'M76 95C102 101 122 99 130 88C140 100 160 101 178 95V72H76Z',
  hatShadow:'M76 96C102 102 122 100 130 91C140 101 160 102 178 96V76H76Z',
  shade:'M59 138C56 168 58 194 64 208C70 209 74 200 75 182V120C66 125 61 131 59 138ZM197 138C200 168 198 194 192 208C186 209 182 200 181 182V120C190 125 195 131 197 138Z'},

 {name:'气质中分长发',ears:false,
  back:'M50 234C45 188 48 104 72 56C90 36 166 36 184 56C208 104 211 188 206 234C196 242 180 238 174 226H82C76 238 60 242 50 234Z',
  hatBack:'M54 232C50 188 54 114 76 74C94 56 162 56 180 74C202 114 206 188 202 232C192 240 180 237 174 226H82C76 237 64 240 54 232Z',
  front:'M60 210C54 168 56 92 76 54C92 36 116 35 128 40C140 35 164 36 180 54C200 92 202 168 196 210C189 214 182 204 181 184C182 148 182 114 175 96C158 108 139 102 128 76C117 102 98 108 81 96C74 114 74 148 75 184C74 204 67 214 60 210Z',
  hatFront:'M63 210C58 168 60 104 78 72C94 56 162 56 178 72C196 104 198 168 193 210C187 214 182 204 181 184C182 148 182 114 175 98C158 109 139 105 128 86C117 105 98 109 81 98C74 114 74 148 75 184C74 204 69 214 63 210Z',
  shadow:'M76 99C96 110 116 104 128 82C140 104 160 110 180 99V70H76Z',
  hatShadow:'M76 101C96 111 116 106 128 90C140 106 160 111 180 101V76H76Z',
  shade:'M59 142C56 170 58 196 64 209C70 210 74 201 75 184V122C66 128 61 134 59 142ZM197 142C200 170 198 196 192 209C186 210 182 201 181 184V122C190 128 195 134 197 142Z'},

 {name:'微卷云朵短发',ears:true,
  back:'M78 162C66 156 62 140 66 124C54 108 56 84 70 70C74 50 96 36 128 36C160 36 182 50 186 70C200 84 202 108 190 124C194 140 190 156 178 162L170 144H86Z',
  hatBack:HAT_BACK_SHORT,
  front:'M73 128C61 118 56 102 64 88C58 74 66 56 82 50C92 36 116 32 138 37C156 34 176 44 182 60C196 70 200 88 192 102C197 112 192 124 183 128L178 128C178 112 175 98 168 90C156 96 144 92 136 79C127 72 118 74 114 84C102 84 91 88 84 96C79 105 78 116 78 128Z',
  hatFront:HAT_TOP+'L178 124C177 110 174 99 168 92C156 97 144 94 136 85C127 80 118 81 114 88C102 88 91 91 84 98C79 106 78 115 78 124Z',
  shadow:'M76 98C90 90 104 88 116 88C124 80 134 82 142 92C154 98 166 98 178 92V70H76Z',
  hatShadow:'M76 100C90 93 104 91 116 91C124 85 134 86 142 94C154 99 166 99 178 94V76H76Z',
  shade:'M134 52C146 50 158 58 160 72C168 74 174 82 172 92C164 86 154 84 144 76C138 66 135 58 134 52Z'},

 {name:'帅气前刺短发',ears:true,
  back:'M69 126C64 98 70 64 90 48C110 36 146 36 166 48C186 64 192 98 187 126Z',
  hatBack:HAT_BACK_SHORT,
  front:'M73 124C67 104 68 82 76 66C72 58 80 48 92 46C96 34 112 30 126 36C136 28 152 30 160 40C174 42 184 52 184 66C192 78 191 102 183 124H178C178 106 173 90 162 82C150 76 136 76 124 82C116 92 106 96 96 88C84 94 78 108 78 124Z',
  hatFront:HAT_TOP+'L178 122C177 106 171 92 160 86C146 82 114 84 96 92C84 97 79 108 78 122Z',
  shadow:'M76 96C88 86 100 94 114 90C132 80 154 80 178 94V68H76Z',
  hatShadow:'M76 98C96 88 152 86 178 96V76H76Z',
  shade:'M152 44C172 52 184 70 184 96C178 80 168 65 150 55Z'},

 // ======================== TIER 2 · 常见人气款 (8–13, ~26%) ========================
 {name:'元气高丸子',ears:true,bun:true,
  back:'M70 128C65 96 76 60 102 48C118 42 138 42 154 48C180 60 191 96 186 128Z',
  hatBack:HAT_BACK_SHORT,
  bunPath:'M100 37C100 24 112 16 128 16C144 16 156 24 156 37C156 50 144 56 128 56C112 56 100 50 100 37Z',
  bunCrease:'M108 38C120 32 138 32 148 38',
  front:'M72 126C66 94 77 56 104 45C120 40 136 40 152 45C179 56 190 94 184 126H179C179 102 164 76 128 76C92 76 77 102 77 126Z',
  hatFront:HAT_TOP+'L179 124C178 103 163 82 128 82C93 82 78 103 77 124Z',
  shadow:'M76 106C88 84 108 79 128 79C148 79 168 84 180 106V70H76Z',
  hatShadow:'M76 108C88 88 108 84 128 84C148 84 168 88 180 108V76H76Z',
  shade:''},

 {name:'活力高马尾',ears:true,
  back:'M150 48C178 32 212 44 218 82C222 108 214 136 218 158C208 166 194 162 188 148C192 126 192 98 184 76ZM70 128C65 98 74 62 98 48C116 40 140 40 158 48C182 62 191 98 186 128Z',
  hatBack:HAT_BACK_SHORT+'M166 96C190 98 208 116 212 144C214 158 204 168 192 164C194 144 192 122 182 108Z',
  bunTie:'M162 48C170 41 181 43 185 52C179 59 168 59 162 48Z',
  front:'M72 126C66 96 74 60 96 46C114 37 142 37 160 46C182 60 190 96 184 126H178C178 108 174 94 166 86C154 98 136 101 122 92C108 102 92 103 82 96C78 105 77 115 77 126Z',
  hatFront:HAT_TOP+'L178 124C177 109 173 96 166 89C154 99 136 102 122 94C108 103 92 104 82 98C78 106 77 115 77 124Z',
  shadow:'M76 99C92 106 110 104 122 95C138 104 156 101 176 90V70H76Z',
  hatShadow:'M76 101C92 107 110 105 122 97C138 105 156 102 176 92V76H76Z',
  shade:'M154 48C172 58 183 76 183 102C178 84 168 68 152 57Z'},

 {name:'慵懒大波浪',ears:false,
  back:'M46 232C38 204 50 176 44 148C38 112 52 68 78 48C98 36 158 36 178 48C204 68 218 112 212 148C206 176 218 204 210 232C198 242 182 238 174 226H82C74 238 58 242 46 232Z',
  hatBack:'M50 230C42 204 52 176 48 148C44 120 56 90 76 72C96 56 160 56 180 72C200 90 212 120 208 148C204 176 214 204 206 230C195 240 181 237 174 226H82C75 237 61 240 50 230Z',
  front:'M56 214C48 188 58 162 54 136C50 100 62 62 84 46C104 35 152 35 172 46C194 62 206 100 202 136C198 162 208 188 200 214C191 218 182 208 182 188C186 162 184 134 178 112C176 100 172 92 166 86C150 102 128 106 106 94C96 102 86 104 78 98C72 122 70 154 74 188C74 208 65 218 56 214Z',
  hatFront:'M59 214C51 188 60 162 56 136C54 110 64 86 80 72C96 56 160 56 176 72C192 86 202 110 200 136C196 162 205 188 197 214C189 218 182 208 182 188C186 162 184 134 178 112C176 102 172 95 166 90C150 104 128 107 106 96C96 103 86 105 78 100C72 122 70 154 74 188C74 208 67 218 59 214Z',
  shadow:'M76 101C90 107 100 104 108 97C130 109 152 105 176 90V70H76Z',
  hatShadow:'M76 102C90 108 100 105 108 99C130 110 152 106 176 92V76H76Z',
  shade:'M55 142C62 158 64 176 56 196C54 205 56 212 62 214C69 214 73 204 74 188C76 168 74 148 70 132C62 134 57 137 55 142ZM201 142C194 158 192 176 200 196C202 205 200 212 194 214C187 214 183 204 182 188C180 168 182 148 186 132C194 134 199 137 201 142Z'},

 {name:'利落背头',ears:true,
  back:'M70 126C65 98 72 62 92 46C112 34 148 34 168 48C186 62 191 98 186 126Z',
  hatBack:HAT_BACK_SHORT,
  front:'M73 124C67 102 68 74 82 54C96 36 124 31 150 36C174 41 189 60 188 92C188 105 186 116 183 124H178C177 102 168 82 144 76C122 72 96 78 82 96C78 104 77 114 77 124Z',
  hatFront:HAT_TOP+'L178 122C176 104 166 86 142 82C118 79 94 84 82 98C78 106 77 114 77 122Z',
  shadow:'M76 99C92 81 120 75 146 79C164 82 175 94 180 108V68H76Z',
  hatShadow:'M76 101C92 86 120 82 146 85C164 87 175 97 180 109V76H76Z',
  shade:'M90 66C112 52 144 50 170 64C180 70 184 82 184 100C178 84 166 72 146 67C122 62 100 66 84 78Z'},

 {name:'极简寸头',ears:true,
  back:'M72 122C69 90 82 54 128 54C174 54 187 90 184 122Z',
  hatBack:HAT_BACK_SHORT,
  front:'M73 120C69 86 84 50 128 50C172 50 187 86 183 120H179C177 94 162 74 128 74C94 74 79 94 77 120Z',
  hatFront:HAT_TOP+'L179 120C177 98 162 82 128 82C94 82 79 98 77 120Z',
  shadow:'M76 104C88 80 108 76 128 76C148 76 168 80 180 104V68H76Z',
  hatShadow:'M76 106C88 86 108 84 128 84C148 84 168 86 180 106V76H76Z',
  shade:''},

 {name:'复古羊毛卷',ears:false,
  back:'M48 168C38 148 44 126 42 106C38 78 56 48 84 38C112 28 144 28 172 38C200 48 218 78 214 106C212 126 218 148 208 168C196 180 176 180 164 172H92C80 180 60 180 48 168Z',
  hatBack:'M52 166C44 148 48 128 48 108C48 86 64 68 86 58C110 52 146 52 170 58C192 68 208 86 208 108C208 128 212 148 204 166C192 178 176 178 164 172H92C80 178 64 178 52 166Z',
  front:'M54 162C44 144 50 124 48 104C44 76 62 46 88 38C112 30 144 30 168 38C194 46 212 76 208 104C206 124 212 144 202 162C192 170 180 166 178 152C182 132 180 110 174 94C162 102 148 100 138 92C128 102 114 102 104 92C94 100 84 100 78 94C74 112 74 132 78 152C76 166 64 170 54 162Z',
  hatFront:'M56 162C48 144 52 124 52 106C52 86 66 68 86 60C110 54 146 54 170 60C190 68 204 86 204 106C204 124 208 144 200 162C190 169 180 166 178 152C182 132 180 110 174 96C162 103 148 101 138 94C128 103 114 103 104 94C94 101 84 101 78 96C74 112 74 132 78 152C76 166 66 169 56 162Z',
  shadow:'M76 96C88 103 98 102 104 95C114 104 128 104 138 95C148 103 164 104 178 96V72H76Z',
  hatShadow:'M76 98C88 104 98 103 104 97C114 105 128 105 138 97C148 104 164 105 178 98V76H76Z',
  shade:'M54 118C50 136 54 152 64 162C72 164 76 158 76 146C72 130 72 114 76 98C64 102 57 109 54 118ZM202 118C206 136 202 152 192 162C184 164 180 158 180 146C184 130 184 114 180 98C192 102 199 109 202 118Z'},

 // ======================== TIER 3 · 个性低频款 (14–19, ~10%) ========================
 {name:'层次狼尾',ears:true,
  back:'M48 188C60 178 66 160 62 140C56 112 60 72 80 50C98 36 158 36 176 50C196 72 200 112 194 140C190 160 196 178 208 188C194 194 180 188 174 176H82C76 188 62 194 48 188Z',
  hatBack:'M52 188C62 178 68 160 65 140C61 116 66 90 80 72C96 56 160 56 176 72C190 90 195 116 191 140C188 160 194 178 204 188C192 194 180 188 174 176H82C76 188 64 194 52 188Z',
  front:'M71 132C64 110 64 76 80 52C96 36 160 36 176 52C192 76 192 110 185 132L178 128C177 110 174 96 167 88C156 100 142 102 132 90C120 102 102 104 86 94C80 104 78 116 78 128Z',
  hatFront:HAT_TOP+'L178 124C177 109 174 97 167 90C156 101 142 103 132 93C120 103 102 105 86 96C80 105 78 115 78 124Z',
  shadow:'M76 98C94 107 116 105 132 94C144 105 160 103 176 92V70H76Z',
  hatShadow:'M76 100C94 108 116 106 132 96C144 106 160 104 176 94V76H76Z',
  shade:'M154 46C174 56 186 76 186 104C181 84 170 68 153 56Z'},

 {name:'公主姬发式',ears:false,
  back:'M48 238C44 192 46 106 70 58C88 36 168 36 186 58C210 106 212 192 208 238C196 244 182 240 176 228H80C74 240 60 244 48 238Z',
  hatBack:'M52 236C48 192 52 114 74 74C92 56 164 56 182 74C204 114 208 192 204 236C194 242 182 239 176 228H80C74 239 62 242 52 236Z',
  front:'M60 164L58 108C60 76 70 54 84 44C102 34 154 34 172 44C186 54 196 76 198 108L196 164H176C178 142 178 116 175 94C146 98 110 98 81 94C78 116 78 142 80 164Z',
  hatFront:'M62 164L61 110C63 86 72 70 84 62C102 54 154 54 172 62C184 70 193 86 195 110L194 164H176C178 142 178 116 175 96C146 100 110 100 81 96C78 116 78 142 80 164Z',
  shadow:'M76 96C110 101 146 101 180 96V72H76Z',
  hatShadow:'M76 98C110 102 146 102 180 98V76H76Z',
  shade:'M60 118L61 164H78C76 144 76 122 78 102C68 106 62 111 60 118ZM196 118L195 164H178C180 144 180 122 178 102C188 106 194 111 196 118Z'},

 {name:'俏皮双丸子',ears:true,bun:true,
  back:'M70 128C65 96 76 60 102 48C118 42 138 42 154 48C180 60 191 96 186 128Z',
  hatBack:HAT_BACK_SHORT,
  bunPath:'M56 52C56 38 66 29 79 29C92 29 101 38 101 51C101 64 91 73 78 73C65 73 56 65 56 52ZM200 52C200 38 190 29 177 29C164 29 155 38 155 51C155 64 165 73 178 73C191 73 200 65 200 52Z',
  bunCrease:'M64 48C72 42 84 43 90 50M166 50C172 43 184 42 192 48',
  front:'M72 126C66 96 75 58 100 46C116 39 140 39 156 46C181 58 190 96 184 126H178C178 108 175 95 168 88C156 100 140 102 128 91C116 102 100 100 88 88C81 95 78 108 78 126Z',
  hatFront:HAT_TOP+'L178 124C177 109 174 97 168 90C156 101 140 103 128 93C116 103 100 101 88 90C81 97 78 109 78 124Z',
  shadow:'M76 92C92 104 112 105 128 94C144 105 164 104 180 92V70H76Z',
  hatShadow:'M76 94C92 105 112 106 128 96C144 106 164 105 180 94V76H76Z',
  shade:''},

 {name:'灵动双马尾',ears:true,
  back:'M72 86C44 84 32 116 38 156C40 182 32 208 44 224C56 224 64 212 66 192C70 166 68 138 72 116ZM184 86C212 84 224 116 218 156C216 182 224 208 212 224C200 224 192 212 190 192C186 166 188 138 184 116ZM70 128C65 98 74 62 98 48C116 40 140 40 158 48C182 62 191 98 186 128Z',
  hatBack:HAT_BACK_SHORT+'M72 104C48 106 36 130 40 162C42 184 36 208 46 222C58 222 65 210 67 190ZM184 104C208 106 220 130 216 162C214 184 220 208 210 222C198 222 191 210 189 190Z',
  bunTie:'M60 88C54 80 64 74 72 84C69 93 63 94 60 88ZM196 88C202 80 192 74 184 84C187 93 193 94 196 88Z',
  front:'M72 126C66 96 75 58 100 46C116 39 140 39 156 46C181 58 190 96 184 126H178C177 108 174 94 167 88C154 98 140 99 130 93C129 88 127 85 125 83C116 96 100 99 84 92C79 102 78 114 78 126Z',
  hatFront:HAT_TOP+'L178 124C177 108 174 96 167 90C154 99 140 100 130 95C129 90 127 88 125 86C116 97 100 100 84 94C79 103 78 114 78 124Z',
  shadow:'M76 95C96 102 114 100 126 88C138 101 158 101 178 92V70H76Z',
  hatShadow:'M76 97C96 103 114 101 126 91C138 102 158 102 178 94V76H76Z',
  shade:'M154 46C172 56 183 76 183 102C178 84 168 68 152 56Z'},

 {name:'温柔侧麻花',ears:true,
  back:'M62 158C54 126 60 76 82 52C100 38 156 38 174 52C192 74 194 110 184 136C178 150 166 154 154 150L92 156C80 166 68 166 62 158Z',
  hatBack:'M64 156C58 128 64 92 82 72C98 56 158 56 174 72C188 90 190 116 183 136C177 150 166 154 154 150L92 156C80 165 70 165 64 156Z',
  braid:'M66 154C57 162 58 176 69 182C79 176 80 163 72 154ZM73 173C83 180 83 194 72 201C62 195 62 181 73 173ZM69 193C59 200 60 214 71 221C81 215 81 201 69 193ZM74 213C66 223 68 237 78 244C86 236 86 222 74 213Z',
  braidTie:'M66 213C72 209 80 209 85 213C82 218 69 218 66 213Z',
  front:'M66 154C58 122 62 74 82 50C100 36 156 36 174 50C190 70 192 102 184 126H178C177 108 174 95 167 88C154 102 138 100 128 84C116 102 98 104 83 94C76 112 76 134 80 150C76 158 70 160 66 154Z',
  hatFront:'M68 154C62 126 66 92 82 72C98 56 158 56 174 72C186 88 188 108 183 126H178C177 109 174 97 167 90C154 103 138 102 128 89C116 104 98 105 83 96C76 113 76 134 80 150C76 158 71 159 68 154Z',
  shadow:'M76 97C94 107 114 104 128 88C140 103 158 105 176 92V70H76Z',
  hatShadow:'M76 99C94 108 114 106 128 93C140 104 158 106 176 94V76H76Z',
  shade:'M154 46C174 56 184 76 184 104C179 84 168 68 152 56Z'},

 {name:'赛博斜刘海',ears:true,
  back:'M66 140C62 108 68 66 92 48C114 36 152 38 172 54C190 72 192 108 186 134Z',
  hatBack:HAT_BACK_SHORT,
  front:'M64 158C56 126 62 72 88 46C112 30 154 34 176 54C190 68 192 98 184 126H178C177 106 172 90 160 82C136 96 108 112 78 122C76 138 74 152 64 158Z',
  hatFront:HAT_TOP+'L178 124C176 106 171 92 160 86C136 98 108 112 78 122C76 136 74 150 66 156Z',
  shadow:'M76 124C108 114 136 98 162 84L178 94V70H76Z',
  hatShadow:'M76 124C108 114 136 100 162 88L178 96V76H76Z',
  shade:'M62 102C58 124 60 144 66 156C73 152 75 138 77 120C70 112 66 106 62 102Z'},
];

function hairBackMarkup(style,hair,accent,hasHat,lod){
 const backD=hasHat?style.hatBack:style.back;
 let s=fill(backD,hair.shade);
 if(!hasHat){
  if(style.bunPath){
   s+=fill(style.bunPath,hair.shade);
   if(lod<2&&style.bunCrease)s+=stroke(style.bunCrease,hair.base,2.6,' opacity=".55"');
  }
  if(style.bunTie)s+=fill(style.bunTie,accent);
 }
 return s;
}

function hairFrontMarkup(hairIdx,style,hair,accent,hasHat,lod,uid,cyberNeon=''){
 const mass=hasHat?style.hatFront:style.front;
 let s='';
 if(style.braid){
  s+=fill(style.braid,hair.base);
  if(style.braidTie)s+=fill(style.braidTie,accent);
 }
 if(!hasHat&&lod<2&&(style.shade||cyberNeon)){
  const clipId=`fuli-hf-${uid}-${hairIdx}`;
  s+=`<defs><clipPath id="${clipId}"><path d="${mass}"/></clipPath></defs>`;
  s+=fill(mass,hair.base);
  s+=`<g clip-path="url(#${clipId})">`;
  if(style.shade)s+=fill(style.shade,hair.shade,' opacity=".55"');
  if(cyberNeon)s+=fill('M84 62C106 54 148 54 172 64L168 70C146 61 108 61 88 68Z',cyberNeon,' opacity=".38"');
  s+='</g>';
 }else{
  s+=fill(mass,hair.base);
 }
 return s;
}

// 8 Character Forms (`form`): 0 = Human Companion, 1..7 = 7 Cinema & Game-Inspired Outlineless 2+4-A Robots!
// Inspired by iconic film & game character design:
// 1. 星航悬浮机 (EVE + Astro Bot): floating detached pod, scanline plasma eyes, dual-tone crown cap & hover-fins
// 2. 复古街机宝 (BMO + Stray Companion): 3/4 CRT console, crisp bezel rim, pixel emotes, D-pad & A/B buttons
// 3. 赛博仿生人 (Detroit + Cyberpunk + Zenyatta): ceramic-alloy split faceplate, dark cyber-sclera & temple halo ring
// 4. 机甲守卫号 (Gundam + Overwatch Bastion): high-contrast V-fin, twin combat visor, asymmetric shoulder cannon pod
// 5. 猫耳伴侣机 (Stray + Neko-Droid): floppy twitching ear, slit-pupil glowing capsules, bell collar, toe-bean paws & tail
// 6. 独眼探索机 (Portal 2 Wheatley): segmented hemisphere shell, gimbal handles, brushed metal aperture & 6-blade iris
// 7. 双筒侦察机 (WALL-E + Star Wars BD-1): skull-less twin canted binocular barrels that tilt & zoom with emotion!

const FORMS=[
 {name:'人类伙伴',robot:false},
 {name:'星航悬浮机',robot:true},
 {name:'复古街机宝',robot:true},
 {name:'赛博仿生人',robot:true},
 {name:'机甲守卫号',robot:true},
 {name:'猫耳伴侣机',robot:true},
 {name:'独眼探索机',robot:true},
 {name:'双筒侦察机',robot:true},
];

// Normal mode: ~96.5% human, ~3.5% delightful rare robot discovery!
const FORM_WEIGHTS_NORMAL=[96.5,0.65,0.55,0.55,0.45,0.45,0.40,0.45];
// Cyberpunk mode: ~66% cyber-human, ~34% androids & robots!
const FORM_WEIGHTS_CYBER=[66.0,5.5,4.8,7.5,5.2,3.8,3.4,3.8];

const MOODS_BY_EYES=['neutral','curious','shy','happy','wink','sleepy','excited','focused'];
const ROBOT_MOODS=[...MOODS_BY_EYES,'surprised'];
function robotMood(t){return t.mouth===4?'surprised':(MOODS_BY_EYES[t.eyes]||'neutral');}

// Expressive head body-language tilts per mood (Pixar / BD-1 / Wheatley principle: posture = emotion!)
const MOOD_TILT={
 neutral:[0,0],
 curious:[-6.2,-1],
 shy:[4.2,2.5],
 happy:[-2.8,-2],
 wink:[4.5,-1],
 sleepy:[-3.8,3],
 excited:[0,-3],
 focused:[1.8,1],
 surprised:[0,-2.5],
};
function postureWrap(mood,inner,scale=1){
 const [deg,dy]=MOOD_TILT[mood]||[0,0];
 const d=r1(deg*scale),y=r1(dy*scale);
 return (d||y)?`<g transform="translate(0 ${y}) rotate(${d} 128 136)">${inner}</g>`:inner;
}

const ROBOT_ACCESSORIES={1:[4,7],2:[4,7],4:[7],5:[4,7],6:[4,7],7:[7]};
const robotAllowsAccessory=(form,a)=>(ROBOT_ACCESSORIES[form]||[]).includes(a);

const lum=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114)/255;};
function robotPaint(hex,ch){return Math.abs(lum(hex)-lum(ch.shell))<.16?ch.led:hex;}
const rimFor=ch=>lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.28):ch.dark;

const r1=n=>Math.round(n*10)/10;
const cls=c=>c?` class="${c}"`:'';
const wrap=(c,x,y,inner)=>c?`<g class="${c}" style="transform-origin:${x}px ${y}px">${inner}</g>`:inner;
const poly=pts=>'M'+pts.map(p=>p[0]+' '+p[1]).join('L')+'Z';
const mirror=pts=>pts.map(([x,y])=>[256-x,y]);
const sparkle=(cx,cy,r,color)=>fill(`M${cx} ${cy-r}Q${r1(cx+r*.2)} ${r1(cy-r*.2)} ${cx+r} ${cy}Q${r1(cx+r*.2)} ${r1(cy+r*.2)} ${cx} ${cy+r}Q${r1(cx-r*.2)} ${r1(cy+r*.2)} ${cx-r} ${cy}Q${r1(cx-r*.2)} ${r1(cy-r*.2)} ${cx} ${cy-r}Z`,color);
const BLUSH='#FF8FB8';

function pixelPath(rows,cx,cy,s){
 const w=Math.max(...rows.map(r=>r.length))*s,h=rows.length*s;
 const x0=cx-w/2,y0=cy-h/2;
 let d='';
 rows.forEach((row,j)=>{
  let i=0;
  while(i<row.length){
   if(row[i]!=='#'){i++;continue;}
   let k=i;while(k<row.length&&row[k]==='#')k++;
   d+=`M${x0+i*s} ${y0+j*s}h${(k-i)*s}v${s}h-${(k-i)*s}Z`;
   i=k;
  }
 });
 return d;
}

// ---------- 1. 星航悬浮机 (EVE + Astro Bot): floating aerodynamic pod, scanline plasma eyes, Astro crown ----------
function eveEyes(mood,led,lod){
 const L=104,R=152,Y=113;
 const core=mix(led,'#FFFFFF',.52);
 const oval=(cx,cy,rx,ry,rot)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${led}" transform="rotate(${rot} ${cx} ${cy})"/>`+
  (lod<2?`<ellipse cx="${cx}" cy="${cy}" rx="${r1(rx*.62)}" ry="${r1(ry*.58)}" fill="${core}" transform="rotate(${rot} ${cx} ${cy})"/>`:'');
 const arc=(cx,cy)=>fill(`M${cx-14} ${cy+5}C${cx-10} ${cy-10} ${cx+10} ${cy-10} ${cx+14} ${cy+5}C${cx+8} ${cy-2} ${cx-8} ${cy-2} ${cx-14} ${cy+5}Z`,led);
 const half=(cx,cy)=>fill(`M${cx-13} ${cy}H${cx+13}C${cx+13} ${cy+7} ${cx+7} ${cy+9} ${cx} ${cy+9}C${cx-7} ${cy+9} ${cx-13} ${cy+7} ${cx-13} ${cy}Z`,led);
 const heart=(cx,cy)=>fill(`M${cx} ${cy+10}C${cx-13} ${cy+1} ${cx-13} ${cy-10} ${cx-6} ${cy-10}C${cx-3} ${cy-10} ${cx} ${cy-8} ${cx} ${cy-5}C${cx} ${cy-8} ${cx+3} ${cy-10} ${cx+6} ${cy-10}C${cx+13} ${cy-10} ${cx+13} ${cy+1} ${cx} ${cy+10}Z`,led);
 const ring=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="10.5" fill="none" stroke="${led}" stroke-width="4.8"/>`;
 switch(mood){
  case 'curious':return oval(L-1,Y-2,13.5,11,-4)+oval(R+1,Y+3,11.5,5.5,11);
  case 'shy':return oval(L+1,Y+4,11.5,7,-12)+oval(R-1,Y+4,11.5,7,12)+
   (lod<2?`<ellipse cx="89" cy="129" rx="7" ry="3" fill="${BLUSH}" opacity=".65"/><ellipse cx="167" cy="129" rx="7" ry="3" fill="${BLUSH}" opacity=".65"/>`:'');
  case 'happy':return arc(L,Y)+arc(R,Y);
  case 'wink':return oval(L,Y,12.5,9.5,-8)+arc(R,Y);
  case 'sleepy':return half(L,Y+1)+half(R,Y+1);
  case 'excited':return heart(L,Y)+heart(R,Y);
  case 'focused':return fill('M90 105L119 113C119 120 113 123 105 123C97 123 90 119 90 112Z',led)+fill('M166 105L137 113C137 120 143 123 151 123C159 123 166 119 166 112Z',led);
  case 'surprised':return ring(L,Y)+ring(R,Y);
  default:return oval(L,Y,12.5,9.5,-8)+oval(R,Y,12.5,9.5,8);
 }
}

function serviceHead(t,ch,paint,lod,mood,a){
 const bezel=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.22):ch.shade;
 let scan='';
 if(lod===0){for(let y=99;y<=129;y+=3.5)scan+=`M82 ${y}H174`;}
 let s=
  // Astro Bot dual-tone crown cap + tiny antenna nub
  fill('M62 108C62 66 92 50 128 50C164 50 194 66 194 108C194 142 166 164 128 164C90 164 62 142 62 108Z',ch.shell)+
  fill('M102 52C118 49 138 49 154 52L144 74C134 72 122 72 112 74Z',paint)+
  fill('M66 126C74 150 98 164 128 164C158 164 182 150 190 126C180 146 156 158 128 158C100 158 76 146 66 126Z',ch.shade);
 if(lod<2)s+=`<ellipse cx="94" cy="69" rx="18" ry="6" fill="#FFFFFF" opacity=".52" transform="rotate(-18 94 69)"/>`;
 // Ear thrusters with glowing rings
 s+=`<rect x="53" y="98" width="14" height="28" rx="7" fill="${bezel}"/><rect x="189" y="98" width="14" height="28" rx="7" fill="${bezel}"/>`+
  `<circle${cls(a.pulse)} cx="58" cy="112" r="4.2" fill="${ch.led}"/><circle${cls(a.pulse)} cx="198" cy="112" r="4.2" fill="${ch.led}"/>`;
 // Visor + inner rim + EVE scanline eyes
 s+=fill('M73 112C73 88 96 79 128 79C160 79 183 88 183 112C183 136 160 145 128 145C96 145 73 136 73 112Z',bezel)+
  fill('M76 112C76 90 98 82 128 82C158 82 180 90 180 112C180 134 158 142 128 142C98 142 76 134 76 112Z',ch.screen);
 if(lod<2)s+=`<ellipse cx="128" cy="113" rx="44" ry="18" fill="${ch.led}" opacity=".14"/>`;
 s+=wrap(a.look,128,113,wrap(a.eyes,128,113,eveEyes(mood,ch.led,lod)+(scan?stroke(scan,ch.screen,1.1,' opacity=".42"'):'')));
 if(lod<2)s+=stroke('M88 93C102 87 120 86 136 87','#FFFFFF',2.4,' opacity=".22"');
 return wrap(a.hover,128,110,postureWrap(mood,s));
}

// ---------- 2. 复古街机宝 (BMO + Stray Companion): 3/4 CRT console, crisp bezel, pixel emotes ----------
const PX={
 block:['##','##','##'],big:['###','###','###'],small:['##','##'],
 up:['.#.','#.#'],line:['###'],ring:['###','#.#','###'],wink:['..#','.#.','..#'],
 heart:['.#.#.','#####','#####','.###.','..#..'],
 ask:['.##.','#..#','..#.','.#..','....','.#..'],
 zz:['####','..#.','.#..','####'],
};
const PX_MOUTH=[['#...#','.###.'],['###'],['#..#','.##.'],['#####','.###.'],['.#.','#.#','.#.'],['...#','###.'],['#.#.#','.#.#.']];

function crtFace(t,mood,led,lod){
 const s=5,L=102,R=142,Y=95;
 let eyes,extra='',brow='';
 if(mood==='curious'){eyes=pixelPath(PX.big,L,Y,s)+pixelPath(PX.small,R,Y+2,s);extra=pixelPath(PX.ask,162,86,3);}
 else if(mood==='shy'){eyes=pixelPath(PX.block,L,Y+4,s)+pixelPath(PX.block,R,Y+4,s);}
 else if(mood==='happy')eyes=pixelPath(PX.up,L,Y,s)+pixelPath(PX.up,R,Y,s);
 else if(mood==='wink')eyes=pixelPath(PX.block,L,Y,s)+pixelPath(PX.wink,R,Y,s);
 else if(mood==='sleepy'){eyes=pixelPath(PX.line,L,Y+5,s)+pixelPath(PX.line,R,Y+5,s);extra=pixelPath(PX.zz,160,80,3);}
 else if(mood==='excited')eyes=pixelPath(PX.heart,L,Y,4)+pixelPath(PX.heart,R,Y,4);
 else if(mood==='focused'){eyes=pixelPath(PX.block,L,Y+2,s)+pixelPath(PX.block,R,Y+2,s);brow=pixelPath(['##..','..##'],L,Y-12,3)+pixelPath(['..##','##..'],R,Y-12,3);}
 else if(mood==='surprised')eyes=pixelPath(PX.ring,L,Y,s)+pixelPath(PX.ring,R,Y,s);
 else eyes=pixelPath(PX.block,L,Y,s)+pixelPath(PX.block,R,Y,s);
 const mIdx={happy:3,excited:3,surprised:4,sleepy:1,shy:2}[mood]??t.mouth;
 const mouth=pixelPath(PX_MOUTH[mIdx]||PX_MOUTH[0],122,121,4);
 const glow=d=>lod<2?`<path d="${d}" fill="${led}" stroke="${led}" stroke-width="3.5" stroke-linejoin="round" opacity=".24"/>`:'';
 const blush=mood==='shy'?`<path d="${pixelPath(['###'],88,112,4)+pixelPath(['###'],156,112,4)}" fill="${BLUSH}" opacity=".85"/>`:'';
 const rest=brow+mouth+extra;
 return {
  eyes:glow(eyes)+`<path d="${eyes}" fill="${led}"/>`,
  rest:glow(rest)+`<path d="${rest}" fill="${led}"/>`+blush,
 };
}

function crtHead(t,ch,paint,lod,mood,a){
 const face=crtFace(t,mood,ch.led,lod);
 const bezel=rimFor(ch);
 const sideCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.14):ch.shade;
 let s=stroke('M112 58L92 24',bezel,3.6)+`<circle${cls(a.pulse)} cx="92" cy="23" r="4.8" fill="${ch.led}"/>`;
 s+=wrap(a.wig,144,58,stroke('M144 58L154 38L178 30',bezel,3.6)+`<circle cx="179" cy="30" r="4.2" fill="${paint}"/>`);
 s+=fill('M172 60L198 72Q204 75 204 81V145Q204 151 198 153L172 162Z',sideCol);
 // Side cartridge slot + cooling vents (BMO vibe!)
 s+=`<rect x="184" y="76" width="12" height="30" rx="3" fill="${ch.dark}"/><rect x="186" y="79" width="6" height="24" rx="2" fill="${paint}"/>`;
 if(lod<2)s+=stroke('M186 118H197M186 125H197M186 132H197',ch.dark,2.2,' opacity=".5"');
 s+=`<rect x="62" y="56" width="120" height="106" rx="18" fill="${ch.shell}"/>`+
  `<rect x="69" y="62" width="106" height="80" rx="17" fill="${bezel}"/>`+
  `<rect x="74" y="67" width="96" height="70" rx="13" fill="${ch.screen}"/>`;
 if(lod===0){let d='';for(let y=71;y<136;y+=4)d+=`M77 ${y}H167`;s+=stroke(d,ch.led,1,' opacity=".08"');}
 if(lod<2)s+=`<rect x="80" y="74" width="84" height="56" rx="12" fill="${ch.led}" opacity=".08"/>`;
 s+=wrap(a.look,122,100,wrap(a.eyes,122,95,face.eyes)+face.rest);
 if(lod<2)s+=fill('M80 76C80 71 83 69 88 69H112L80 96Z','#FFFFFF',' opacity=".12"')+stroke('M78 148H104M78 154H96',bezel,2.6);
 s+=`<circle cx="150" cy="151" r="6" fill="#FF7A6B"/><circle cx="166" cy="151" r="6" fill="#FFD166"/>`;
 if(lod<2)s+=`<circle${cls(a.pulse)} cx="134" cy="151" r="2.8" fill="${ch.led}"/>`;
 return postureWrap(mood,s,.75);
}

// ---------- 3. 赛博仿生人 (Detroit + Cyberpunk 2077 + Zenyatta): ceramic face, dark cyber-sclera & LED array ----------
const formUsesHumanHead=form=>form===0||form===3;

function androidSkinFor(ch){
 // Warm synthetic ceramic-porcelain skin + dark obsidian cyber-sclera + luminous neon iris!
 return {
  base:'#F2ECE6',
  shade:'#D7CFC8',
  nose:'#B5ABA3',
  mouth:'#58525E',
  blush:ch.led,
  sclera:'#161F2E',
  cyberIris:mix(ch.led,'#1B2838',.32),
  cyberRing:ch.led,
 };
}

function androidSeamsMarkup(ch,lod){
 if(lod===2)return '';
 const plate=mix(ch.shade,'#94A3B8',.35),seam='#8A96A8';
 return fill('M108 60H148L140 84H116Z',plate,' opacity=".55"')+
  stroke('M78 118L92 126L98 158M178 118L164 126L158 158M98 158H158',seam,1.6,' opacity=".75"')+
  `<circle cx="120" cy="74" r="2.2" fill="${ch.led}"/><circle cx="128" cy="71" r="2.6" fill="${ch.led}"/><circle cx="136" cy="74" r="2.2" fill="${ch.led}"/>`+
  `<rect x="83" y="135" width="7" height="2.4" rx="1.2" fill="${ch.led}" opacity=".9"/>`+
  `<rect x="166" y="135" width="7" height="2.4" rx="1.2" fill="${ch.led}" opacity=".9"/>`;
}

const androidRing=(t,ch)=>{const m=robotMood(t);return m==='surprised'||m==='focused'?'#FFC145':ch.led;};

function androidEarsMarkup(t,ch,lod,rightOnly,pulseClass){
 const cap=x=>`<rect x="${x-10}" y="114" width="20" height="30" rx="8" fill="#CBD5E1"/><circle cx="${x}" cy="129" r="7" fill="${ch.dark}"/>`;
 return (rightOnly?'':cap(72))+cap(184)+
  `<circle${cls(pulseClass)} cx="185" cy="129" r="4.2" fill="none" stroke="${androidRing(t,ch)}" stroke-width="2.6"/>`;
}

function androidOverMarkup(t,ch,lod,pulseClass){
 const ring=androidRing(t,ch);
 return `<circle cx="177" cy="108" r="7.6" fill="${ch.dark}"/>`+
  `<circle${cls(pulseClass)} cx="177" cy="108" r="4.6" fill="none" stroke="${ring}" stroke-width="2.6"/>`+
  (lod<2?`<circle cx="177" cy="108" r="10" fill="${ring}" opacity=".18"/>`:'');
}

// ---------- 4. 机甲守卫号 (Gundam + Overwatch Bastion): high-contrast V-fin, asymmetric shoulder cannon ----------
const MECHA_EYES={
 neutral:[[90,108],[118,114],[116,121],[93,119]],
 shy:[[92,113],[117,116],[116,121],[94,121]],
 focused:[[88,105],[119,115],[117,121],[92,118]],
 surprised:[[94,106],[116,109],[116,123],[94,122]],
 excited:[[88,106],[119,113],[117,122],[91,120]],
};

function mechaEyes(mood,led,lod){
 const one=p=>fill(poly(p),led);
 if(mood==='happy')return stroke('M93 121L105 110L117 121M139 121L151 110L163 121',led,4.4);
 if(mood==='wink')return one(MECHA_EYES.neutral)+stroke('M140 118H164',led,4);
 if(mood==='sleepy')return stroke('M95 120H115M141 120H161',led,3.2,' opacity=".75"');
 if(mood==='curious')return one(MECHA_EYES.neutral)+one(mirror([[88,103],[119,111],[117,117],[92,113]]));
 const p=MECHA_EYES[mood]||MECHA_EYES.neutral;
 let s=fill(poly(p)+poly(mirror(p)),led);
 if(mood==='excited'&&lod<2)s+=sparkle(90,105,6,'#FFFFFF')+sparkle(166,105,6,'#FFFFFF');
 if(mood==='focused')s+=stroke('M88 125H168',led,1.6,' opacity=".45"');
 return s;
}

function mechaHead(t,ch,paint,lod,mood,a){
 // Guaranteed high-contrast blazing gold V-fin + dark titanium backing so it NEVER blends into any background!
 const gold='#F5B82E',red='#E5484D',brow=mix(ch.shell,'#FFFFFF',.24),rim=rimFor(ch);
 const guard=[[62,104],[80,98],[88,146],[68,138]];
 // Comm blade antenna on left rear (Titanfall / Patlabor asymmetric flair!)
 let s=stroke('M82 62L74 18',rim,4.2)+`<circle${cls(a.pulse)} cx="74" cy="17" r="3.6" fill="${red}"/>`;
 s+=fill('M72 102L84 66L110 52H146L172 66L184 102L178 140L158 164H98L78 140Z',ch.shell)+
  fill('M84 72L110 58H146L172 72L177 98H79Z',brow)+
  fill(poly(guard)+poly(mirror(guard)),ch.shade);
 if(lod<2)s+=stroke('M70 112L81 110M71 120L83 118M72 128L84 126M186 112L175 110M185 120L173 118M184 128L172 126',rim,2,' opacity=".6"');
 s+=fill('M80 99H176L170 129H86Z',ch.screen);
 if(lod<2)s+=fill('M84 101H172L170 110H86Z',ch.led,' opacity=".14"');
 s+=wrap(a.eyes,128,115,mechaEyes(mood,ch.led,lod));
 s+=fill('M94 132H162L154 160H102Z',ch.shade);
 if(lod<2)s+=stroke('M116 138H140M118 144H138',rim,2.4,' opacity=".7"');
 // High-contrast V-fin with dark mount block + red chin guard + glowing forehead sensor!
 s+=fill('M128 70L68 27L76 19L128 52L180 19L188 27Z',ch.dark)+
  fill('M128 67L72 26L78 21L128 54L178 21L184 26Z',gold)+
  `<rect x="116" y="45" width="24" height="24" rx="5" fill="${ch.dark}"/>`+
  `<path${cls(a.pulse)} d="M128 49L136 58L128 67L120 58Z" fill="${ch.led}"/>`+
  `<rect x="118" y="152" width="20" height="9" rx="2" fill="${red}"/>`;
 return postureWrap(mood,s,.85);
}

// ---------- 5. 猫耳伴侣机: mochi head, floppy twitching ear, slit-pupil glowing capsules ----------
function nekoEyes(mood,led,screen,lod){
 const L=106,R=150,Y=116;
 const cap=(cx,cy,h=22,w=14)=>`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="${w/2}" fill="${led}"/>`+
  `<ellipse cx="${cx}" cy="${cy+1}" rx="2.2" ry="${r1(h*.3)}" fill="${screen}"/>`+
  (lod<2?`<circle cx="${cx-3}" cy="${cy-h/2+5}" r="2.4" fill="#FFFFFF"/>`:'');
 const up=cx=>stroke(`M${cx-10} ${Y+4}C${cx-7} ${Y-6} ${cx+7} ${Y-6} ${cx+10} ${Y+4}`,led,4.2);
 const down=cx=>stroke(`M${cx-10} ${Y-2}C${cx-7} ${Y+6} ${cx+7} ${Y+6} ${cx+10} ${Y-2}`,led,4.2);
 const hunt=(cx,rot)=>`<g transform="rotate(${rot} ${cx} ${Y})"><rect x="${cx-8}" y="${Y-11}" width="16" height="22" rx="8" fill="${led}"/>`+
  `<circle cx="${cx}" cy="${Y+2}" r="5" fill="${screen}"/><rect x="${cx-10}" y="${Y-14}" width="20" height="9" fill="${screen}"/></g>`;
 switch(mood){
  case 'curious':return cap(L,Y-1,25,15)+cap(R,Y+2,17,12);
  case 'shy':return cap(L,Y+3,16,13)+cap(R,Y+3,16,13);
  case 'happy':return up(L)+up(R);
  case 'wink':return cap(L,Y)+stroke(`M${R+7} ${Y-7}L${R-5} ${Y}L${R+7} ${Y+7}`,led,4.2);
  case 'sleepy':return down(L)+down(R);
  case 'excited':return sparkle(L,Y,13,led)+sparkle(R,Y,13,led);
  case 'focused':return hunt(L,12)+hunt(R,-12);
  case 'surprised':return `<circle cx="${L}" cy="${Y}" r="10" fill="${led}"/><circle cx="${L}" cy="${Y}" r="2.6" fill="${screen}"/>`+
   `<circle cx="${R}" cy="${Y}" r="10" fill="${led}"/><circle cx="${R}" cy="${Y}" r="2.6" fill="${screen}"/>`;
  default:return cap(L,Y)+cap(R,Y);
 }
}

function nekoMouth(mood,led){
 if(mood==='surprised')return `<ellipse cx="128" cy="136" rx="3.4" ry="4" fill="none" stroke="${led}" stroke-width="2.4"/>`;
 const w=mood==='happy'||mood==='excited'?9:mood==='shy'?5:7;
 return stroke(`M${128-w} 133C${128-w} 137.5 128 137.5 128 133C128 137.5 ${128+w} 137.5 ${128+w} 133`,led,2.6);
}

function nekoHead(t,ch,paint,lod,mood,a){
 const bezel=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.22):ch.shade;
 let s=fill('M70 104L62 46C62 40 68 37 73 41L114 76C100 82 84 92 70 104Z',ch.shell)+
  `<path${cls(a.pulse)} d="M74 90L70 55L101 74Z" fill="${ch.led}" opacity=".82"/>`;
 s+=wrap(a.wig,166,84,`<g transform="rotate(24 168 82)">`+
  fill('M188 104L194 46C194 40 188 37 183 41L150 80C162 86 176 94 188 104Z',ch.shell)+
  `<path${cls(a.pulse)} d="M182 90L186 55L158 78Z" fill="${ch.led}" opacity=".82"/>`+
  fill('M183 41C188 37 194 40 194 46L192 60L181 50Z',bezel)+'</g>');
 s+=fill('M60 122C60 84 90 64 128 64C166 64 196 84 196 122C196 152 168 168 128 168C88 168 60 152 60 122Z',ch.shell)+
  fill('M64 136C72 156 98 168 128 168C158 168 184 156 192 136C182 152 158 162 128 162C98 162 74 152 64 136Z',ch.shade);
 if(lod<2)s+=`<ellipse cx="96" cy="80" rx="18" ry="6" fill="#FFFFFF" opacity=".5" transform="rotate(-14 96 80)"/>`;
 s+=`<rect x="78" y="88" width="100" height="64" rx="30" fill="${bezel}"/>`+
  `<rect x="81" y="91" width="94" height="58" rx="27" fill="${ch.screen}"/>`;
 if(lod<2)s+=stroke('M76 122L60 118M76 130L59 131M180 122L196 118M180 130L197 131',ch.led,2,' opacity=".75"');
 if(lod<2&&(mood==='shy'||mood==='happy'))s+=`<ellipse cx="92" cy="136" rx="6.5" ry="3" fill="${BLUSH}" opacity=".75"/><ellipse cx="164" cy="136" rx="6.5" ry="3" fill="${BLUSH}" opacity=".75"/>`;
 if(lod<2&&mood==='sleepy')s+=stroke('M168 98H176L168 106H176',ch.led,2,' opacity=".8"');
 s+=wrap(a.look,128,118,wrap(a.eyes,128,116,nekoEyes(mood,ch.led,ch.screen,lod))+nekoMouth(mood,ch.led));
 return postureWrap(mood,s,1.1);
}

// ---------- 6. 独眼探索机 (Portal 2 Wheatley): segmented shell, gimbal handles & brushed-metal aperture ----------
const LENS={
 neutral:{u:.24,ua:0,l:.12,ir:15},
 curious:{u:.06,ua:-14,l:.06,ir:16.5,dx:-4,dy:-3},
 shy:{u:.42,ua:14,l:.1,ir:13,dx:-5,dy:5},
 happy:{u:.12,ua:0,l:.46,ir:15,dy:-2},
 wink:{u:.56,ua:-8,l:.36,ir:14},
 sleepy:{u:.58,ua:0,l:.16,ir:13,dy:4,dim:1},
 excited:{u:0,ua:0,l:.08,ir:18,spark:1},
 focused:{u:.38,ua:16,l:.2,ir:12},
 surprised:{u:0,ua:0,l:0,ir:10.5,small:1},
};

function roverLens(mood,ch,lod,a,uid){
 const cx=132,cy=111,R=26,m=LENS[mood]||LENS.neutral;
 const ix=cx+(m.dx||0),iy=cy+(m.dy||0),clip=`fuli-rl-${uid}`;
 const lidCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.22):ch.shade;
 const pr=m.small?3.6:r1(m.ir*.42);
 let iris=`<circle cx="${ix}" cy="${iy}" r="${m.ir+7}" fill="${ch.led}" opacity=".24"/>`+
  `<circle cx="${ix}" cy="${iy}" r="${m.ir}" fill="${ch.led}"${m.dim?' opacity=".7"':''}/>`;
 if(lod===0){
  let d='';
  for(let k=0;k<6;k++){const an=k*Math.PI/3+.4,c=Math.cos(an),s=Math.sin(an);d+=`M${r1(ix+c*(pr+1.5))} ${r1(iy+s*(pr+1.5))}L${r1(ix+c*(m.ir-2.5))} ${r1(iy+s*(m.ir-2.5))}`;}
  iris+=stroke(d,mix(ch.led,ch.screen,.42),1.5);
 }
 iris+=`<circle cx="${ix}" cy="${iy}" r="${pr}" fill="${ch.screen}"/>`;
 if(lod<2)iris+=`<circle cx="${r1(ix-pr-2.5)}" cy="${r1(iy-pr-2.5)}" r="3.4" fill="#FFFFFF" opacity=".92"/>`+
  (m.spark?sparkle(ix+8,iy+7,4.2,'#FFFFFF'):'');
 let lids='';
 if(m.u>0){
  const ey=r1(cy-R+2*R*m.u),top=cy-R-14;
  lids+=`<g transform="rotate(${m.ua} ${cx} ${cy})"><rect x="${cx-R-14}" y="${top}" width="${2*R+28}" height="${r1(ey-top)}" fill="${lidCol}"/>`+
   stroke(`M${cx-R-14} ${ey}H${cx+R+14}`,ch.dark,2.6)+'</g>';
 }
 if(m.l>0){
  const ey=cy+R-2*R*m.l;
  lids+=`<ellipse cx="${cx}" cy="${r1(ey+R*1.3)}" rx="${r1(R*1.7)}" ry="${r1(R*1.3)}" fill="${lidCol}"/>`;
 }
 return `<defs><clipPath id="${clip}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>`+
  `<g clip-path="url(#${clip})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${ch.screen}"/>`+
  wrap(a.look,cx,cy,wrap(a.eyes,ix,iy,iris))+lids+'</g>';
}

function roverHead(t,ch,paint,lod,mood,a,uid){
 const rail=rimFor(ch),bezel=lum(ch.shell)<.35?'#94A3B8':mix(ch.shade,ch.dark,.35);
 let s=wrap(a.wig,86,70,stroke('M86 70L72 36',rail,3.6)+`<circle${cls(a.pulse)} cx="71" cy="35" r="4.5" fill="${ch.led}"/>`)+
  // Wheatley top & bottom gimbal rail handles!
  stroke('M96 62V46C96 41 100 38 106 38H150C156 38 160 41 160 46V62',rail,5.6)+
  `<circle cx="128" cy="110" r="56" fill="${ch.shell}"/>`+
  fill('M74 124C80 150 102 166 128 166C154 166 176 150 182 124C172 146 152 158 128 158C104 158 84 146 74 124Z',ch.shade);
 // Equatorial Wheatley hemisphere seam + paint badge
 s+=stroke('M72 110H98M166 110H184',rail,2.8,' opacity=".55"')+
  `<rect x="80" y="92" width="12" height="6" rx="3" fill="${paint}"/>`;
 if(lod<2)s+=`<ellipse cx="100" cy="73" rx="18" ry="6.5" fill="#FFFFFF" opacity=".48" transform="rotate(-24 100 73)"/>`;
 s+=`<circle cx="74" cy="110" r="10.5" fill="${bezel}"/><circle cx="74" cy="110" r="4.8" fill="${ch.dark}"/>`+
  `<circle cx="132" cy="111" r="33" fill="${bezel}"/><circle cx="132" cy="111" r="29" fill="${ch.dark}"/>`;
 return postureWrap(mood,s+roverLens(mood,ch,lod,a,uid));
}

// ---------- 7. 双筒侦察机 (WALL-E + Star Wars BD-1): skull-less twin canted binocular barrels! ----------
const BINO={
 // [leftAngle, leftScale, rightAngle, rightScale, shutterTop, shutterBot]
 neutral:[-5,1,5,1,.14,0],
 curious:[-2,1.12,13,.88,0,.12],
 shy:[-14,.96,14,.96,.32,0],
 happy:[-6,1,6,1,0,.48],
 wink:[-4,1.05,8,.94,0,0],
 sleepy:[-9,.98,9,.98,.54,.10],
 excited:[-3,1.08,3,1.08,0,0],
 focused:[11,1,-11,1,.34,.14],
 surprised:[-2,1.06,2,1.06,0,0],
};

function binoBarrel(cx,cy,side,ang,sc,uTop,uBot,mood,ch,bezel,lod,a,uid,closed=false){
 const id=`fuli-bn-${uid}-${side<0?'l':'r'}`;
 const lidCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.24):ch.shade;
 const small=mood==='surprised';
 const ir=small?7.5:11.5,pr=small?3.2:5.2;
 // Rounded-trapezoid binocular housing (wider outer lens rim, like WALL-E / BD-1!)
 let inner=
  `<rect x="-30" y="-25" width="60" height="50" rx="20" fill="${ch.shell}"/>`+
  `<rect x="-27" y="10" width="54" height="15" rx="7" fill="${ch.shade}"/>`+
  `<circle cx="${side*2}" cy="0" r="20.5" fill="${bezel}"/>`+
  `<circle cx="${side*2}" cy="0" r="17" fill="${ch.screen}"/>`;

 if(closed){
  inner+=`<circle cx="${side*2}" cy="0" r="17" fill="${lidCol}"/>`+
   stroke(`M${side*2-13} 2C${side*2-6} -5 ${side*2+6} -5 ${side*2+13} 2`,ch.dark,3.2);
 }else{
  let lens=`<circle cx="${side*2}" cy="0" r="${ir+3}" fill="${ch.led}" opacity=".25"/>`+
   `<circle cx="${side*2}" cy="0" r="${ir}" fill="${ch.led}"/>`+
   `<circle cx="${side*2}" cy="0" r="${pr}" fill="${ch.screen}"/>`+
   (lod<2?`<circle cx="${side*2-4.2}" cy="-4.5" r="3.0" fill="#FFFFFF"/>`+
    (mood==='excited'?sparkle(side*2+5,5,3.5,'#FFFFFF'):''):'');
  if(uTop>0){
   const h=r1(36*uTop);
   lens+=`<rect x="${side*2-20}" y="-19" width="40" height="${h}" fill="${lidCol}"/>`+
    stroke(`M${side*2-20} ${r1(-19+h)}H${side*2+20}`,ch.dark,2.2);
  }
  if(uBot>0){
   const h=r1(36*uBot);
   lens+=`<rect x="${side*2-20}" y="${r1(19-h)}" width="40" height="${h+4}" fill="${lidCol}"/>`;
  }
  inner+=`<defs><clipPath id="${id}"><circle cx="${side*2}" cy="0" r="17"/></clipPath></defs>`+
   `<g clip-path="url(#${id})">${wrap(a.look,side*2,0,lens)}</g>`;
 }
 if(lod<2)inner+=`<ellipse cx="-10" cy="-16" rx="10" ry="3" fill="#FFFFFF" opacity=".45"/>`;
 return `<g transform="translate(${cx} ${cy}) rotate(${ang}) scale(${sc})">${inner}</g>`;
}

function binoHead(t,ch,paint,lod,mood,a,uid){
 const [la,ls,ra,rs,ut,ub]=BINO[mood]||BINO.neutral;
 const bezel=lum(ch.shell)<.35?'#94A3B8':ch.dark;
 // BD-1 side holo-sensor ear antenna + central binocular pivot bridge!
 let s=wrap(a.wig,66,96,
  stroke('M68 96L56 54',bezel,4.2)+
  `<rect x="48" y="46" width="16" height="10" rx="4" fill="${paint}" transform="rotate(-14 56 51)"/>`+
  `<circle${cls(a.pulse)} cx="56" cy="44" r="3.6" fill="${ch.led}"/>`
 );
 // Central binocular hinge bar + top rangefinder laser module
 s+=`<rect x="114" y="80" width="28" height="14" rx="5" fill="${paint}"/>`+
  `<circle${cls(a.pulse)} cx="128" cy="87" r="3.6" fill="${ch.led}"/>`+
  `<rect x="112" y="98" width="32" height="28" rx="8" fill="${bezel}"/>`+
  fill('M118 126H138L142 156H114Z',ch.dark);
 const eyes=binoBarrel(95,112,-1,la,ls,ut,ub,mood,ch,bezel,lod,a,uid,false)+
  binoBarrel(161,112,1,ra,rs,ut,ub,mood,ch,bezel,lod,a,uid,mood==='wink');
 s+=wrap(a.eyes,128,112,eyes);
 if(mood==='shy'&&lod<2){
  s+=`<ellipse cx="86" cy="142" rx="7" ry="3" fill="${BLUSH}" opacity=".75"/><ellipse cx="170" cy="142" rx="7" ry="3" fill="${BLUSH}" opacity=".75"/>`;
 }
 return postureWrap(mood,s,1.15);
}

// ---------- Shared entry points ----------
function robotNeckMarkup(ch,form=3,pulseClass=''){
 const rim=rimFor(ch);
 if(form===1)return `<ellipse${cls(pulseClass)} cx="128" cy="176" rx="22" ry="4.5" fill="${ch.led}" opacity=".45"/>`;
 if(form===2)return fill('M114 160H142L150 186H106Z',ch.dark)+fill('M110 176H146V180H110Z',ch.shade,' opacity=".45"');
 if(form===4)return fill('M106 158H150V196H106Z',ch.dark)+fill('M106 168H150V173H106ZM106 180H150V185H106Z',ch.shade,' opacity=".5"');
 if(form===5)return fill('M116 162H140V200H116Z',ch.dark)+fill('M116 176H140V181H116Z',ch.shade,' opacity=".45"');
 if(form===6)return stroke('M128 164V180',rim,9)+`<circle cx="128" cy="184" r="7.5" fill="${ch.shade}"/><circle cx="128" cy="184" r="3" fill="${ch.dark}"/>`+stroke('M128 190V202',rim,7);
 if(form===7){
  // Twin exposed WALL-E hydraulic neck pistons + central ball-joint!
  return stroke('M116 152L110 194M140 152L146 194',ch.shade,5.5)+
   stroke('M128 148V194',rim,8)+
   `<circle cx="128" cy="170" r="6.5" fill="${ch.shade}"/><circle cx="128" cy="170" r="2.8" fill="${ch.dark}"/>`;
 }
 // Form 3 Android carbon-fiber synthetic neck with twin silver tendon struts
 return fill('M112 164H144V198H112Z','#222B38')+
  stroke('M118 166L122 196M138 166L134 196','#94A3B8',2.4,' opacity=".75"');
}

function robotBodyBadgeMarkup(form,ch,lod,pulseClass){
 return fill('M148 210H164L156 224Z',ch.dark)+
  `<path${cls(pulseClass)} d="M152 212.5H160L156 219.5Z" fill="${ch.led}"/>`;
}

function robotBodyMarkup(form,ch,paint,lod,pulseClass){
 const pc=cls(pulseClass),rim=rimFor(ch);
 if(form===1){
  // EVE / Astro aerodynamic pod torso + detached floating wing-arms + Astro cape clasp!
  return fill('M64 202C50 216 48 244 56 266H72C68 242 70 220 79 208C75 201 69 199 64 202ZM192 202C206 216 208 244 200 266H184C188 242 186 220 177 208C181 201 187 199 192 202Z',mix(ch.shell,ch.shade,.5))+
   fill('M83 266C78 222 98 186 128 186C158 186 178 222 173 266Z',ch.shell)+
   fill('M98 188C114 202 142 202 158 188L152 206C138 214 118 214 104 206Z',paint)+
   fill('M150 192C166 204 176 232 173 266H158C162 234 158 210 150 192Z',ch.shade)+
   `<circle cx="128" cy="204" r="6" fill="${ch.dark}"/><circle${pc} cx="128" cy="204" r="3.4" fill="${ch.led}"/>`+
   (lod<2?`<rect x="112" y="226" width="32" height="5" rx="2.5" fill="${ch.shade}"/>`:'');
 }
 if(form===2){
  // BMO / GameBoy console torso: floppy slot + yellow D-pad + candy A/B buttons!
  const sideCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.14):ch.shade;
  return (lod<2?stroke('M66 146C54 158 76 166 64 178C54 190 70 198 80 200',rim,2.8):'')+
   fill('M168 188L188 198Q192 200 192 205V268H168Z',sideCol)+
   `<rect x="72" y="184" width="100" height="84" rx="14" fill="${ch.shell}"/>`+
   `<rect x="86" y="196" width="54" height="10" rx="3" fill="${ch.dark}"/>`+
   `<rect x="90" y="199" width="32" height="4" rx="1.5" fill="${paint}"/>`+
   `<circle${pc} cx="152" cy="201" r="3.5" fill="${ch.led}"/>`+
   // BMO yellow cross D-pad + magenta/cyan candy buttons!
   fill('M95 218H103V226H111V234H103V242H95V234H87V226H95Z','#F4C44E')+
   `<circle cx="136" cy="234" r="6" fill="#FF6B8B"/><circle cx="151" cy="224" r="6" fill="#38BDF8"/>`;
 }
 if(form===4){
  // Asymmetric Bastion / Gundam combat torso: left shield pauldron + right shoulder mini-turret pod!
  const plate=mix(ch.shell,'#FFFFFF',.22);
  const leftPad=[[38,266],[42,216],[52,198],[82,192],[96,208],[90,266]];
  const stripe=[[44,224],[88,214],[89,222],[44,232]];
  return fill('M100 186H156L162 202H94Z',ch.dark)+
   fill('M80 266L86 212L106 194H150L170 212L176 266Z',ch.shell)+
   fill('M100 204H156L164 224L150 238H106L92 224Z',plate)+
   fill('M128 212L139 218V231L128 237L117 231V218Z',ch.dark)+
   `<path${pc} d="M128 217L134 220.5V228.5L128 232L122 228.5V220.5Z" fill="${ch.led}"/>`+
   fill(poly(leftPad),ch.shade)+
   fill(poly(stripe),paint)+
   // Right shoulder: compact rounded Bastion sensor/turret pod!
   fill('M164 206L198 202L210 226L206 266H166Z',ch.shade)+
   `<rect x="174" y="182" width="28" height="22" rx="7" fill="${ch.dark}"/>`+
   `<circle cx="188" cy="193" r="6.5" fill="${ch.screen}"/><circle${pc} cx="188" cy="193" r="3.6" fill="${ch.led}"/>`;
 }
 if(form===5){
  const pawCol=mix(ch.shell,'#FFFFFF',.35),bean='#F4A7B9';
  const paw=x=>`<ellipse cx="${x}" cy="236" rx="13" ry="11" fill="${pawCol}"/>`+
   (lod<2?`<ellipse cx="${x}" cy="239" rx="5" ry="4" fill="${bean}"/><circle cx="${x-6}" cy="231" r="2.2" fill="${bean}"/><circle cx="${x}" cy="229" r="2.2" fill="${bean}"/><circle cx="${x+6}" cy="231" r="2.2" fill="${bean}"/>`:'');
  return stroke('M160 248C192 248 210 226 200 204C196 196 188 194 184 200',ch.shade,9)+
   `<circle${pc} cx="184" cy="201" r="5" fill="${ch.led}"/>`+
   fill('M83 266C80 222 100 192 128 192C156 192 176 222 173 266Z',ch.shell)+
   fill('M150 198C166 210 174 234 173 266H160C162 236 158 214 150 198Z',ch.shade,' opacity=".8"')+
   fill('M98 196C116 207 140 207 158 196L161 205C142 216 114 216 95 205Z',paint)+
   '<circle cx="128" cy="215" r="6.5" fill="#F2C65A"/>'+
   (lod<2?stroke('M128 217V221',ch.dark,1.6)+'<circle cx="126" cy="213" r="1.6" fill="#FFF6D6"/>':'')+
   paw(104)+paw(152);
 }
 if(form===6){
  return fill('M84 266L88 210C88 202 94 198 102 198H154C162 198 168 202 168 210L172 266Z',ch.shell)+
   fill('M150 198H154C162 198 168 202 168 210L172 266H152Z',ch.shade)+
   `<rect x="100" y="206" width="24" height="12" rx="3" fill="${ch.screen}"/>`+
   `<rect${pc} x="103" y="210" width="10" height="4" rx="1.5" fill="${ch.led}"/>`+
   `<circle cx="138" cy="212" r="6" fill="${rim}"/>`+
   `<rect x="92" y="226" width="58" height="10" rx="2" fill="${paint}"/>`+
   (lod<2?stroke('M100 236L106 226M112 236L118 226M124 236L130 226M136 236L142 226',ch.dark,2.4,' opacity=".4"'):'')+
   stroke('M90 222L68 212L60 190',rim,6)+
   `<circle cx="68" cy="212" r="5" fill="${ch.shade}"/>`+
   stroke('M60 190L52 180M60 190L67 178',rim,4);
 }
 // Form 7 · 双筒侦察机 (WALL-E + BD-1): industrial box chassis + tread shoulders + solar charge meter!
 const warn='#E8AE3C';
 return fill('M54 266L58 208C58 202 63 198 70 198H80V266ZM202 266L198 208C198 202 193 198 186 198H176V266Z',rim)+
  (lod<2?stroke('M58 214H76M57 226H76M56 238H76M180 214H198M180 226H199M180 238H200',ch.shade,2.4,' opacity=".5"'):'')+
  `<rect x="76" y="190" width="104" height="78" rx="10" fill="${warn}"/>`+
  `<rect x="82" y="196" width="92" height="32" rx="6" fill="${ch.shell}"/>`+
  `<rect x="90" y="203" width="34" height="18" rx="4" fill="${ch.screen}"/>`+
  // WALL-E solar charge bars!
  `<rect${pc} x="94" y="207" width="6" height="10" rx="1" fill="${ch.led}"/>`+
  `<rect x="103" y="207" width="6" height="10" rx="1" fill="${ch.led}" opacity=".8"/>`+
  `<rect x="112" y="207" width="6" height="10" rx="1" fill="${ch.led}" opacity=".45"/>`+
  `<rect x="132" y="204" width="34" height="16" rx="4" fill="${paint}"/>`+
  `<circle cx="141" cy="212" r="3.5" fill="#E5484D"/>`+
  (lod<2?stroke('M86 240H170',ch.dark,2.6,' opacity=".45"'):'');
}

function robotHeadMarkup(t,ch,paint,lod,a,uid){
 const mood=robotMood(t);
 if(t.form===1)return serviceHead(t,ch,paint,lod,mood,a);
 if(t.form===2)return crtHead(t,ch,paint,lod,mood,a);
 if(t.form===4)return mechaHead(t,ch,paint,lod,mood,a);
 if(t.form===5)return nekoHead(t,ch,paint,lod,mood,a);
 if(t.form===6)return roverHead(t,ch,paint,lod,mood,a,uid);
 return binoHead(t,ch,paint,lod,mood,a,uid);
}

// Cyberpunk 2+4-A Modules (`cyber`) & Neon-Night Backdrop FX.
// Pure outlineless flat-vector Edgerunners-inspired cyberware, active automatically when `cyberpunk: true` or via `traits.cyber`.

const CYBER_MODS=Object.assign([
 {name:'无义体'},
 {name:'霓虹面纹'},
 {name:'神经接口'},
 {name:'光学扫描仪'},
],{5:{name:'全息光环'},6:{name:'浮游无人机'}});

const CYBER_WEIGHTS_OFF=[100,0,0,0,0,0,0];
// Retired slot 4 keeps its seed bucket and resolves to no cyberware.
const CYBER_WEIGHTS_ON=[8,26,20,16,12,10,8];

function cyberBackdropMarkup(cp,lod,pulseClass,hoverClass){
 const pCls=pulseClass?` class="${pulseClass}"`:'';
 const hCls=hoverClass?` class="${hoverClass}"`:'';
 let s=`<circle cx="128" cy="126" r="96" fill="${cp.neon}" opacity=".11"/>`;
 if(lod<2){
  // Subtle HUD corner brackets & cyber horizon lines
  s+=stroke('M22 40V24H38M234 40V24H218M22 216V232H38M234 216V232H218',cp.neon,2.0,' opacity=".32"');
  s+=stroke('M24 198H64M192 198H232',cp.neon2,1.6,' opacity=".24"');
  // Glowing floating data motes
  s+=`<g${hCls}><rect${pCls} x="38" y="68" width="5" height="5" rx="1.5" fill="${cp.neon}" opacity=".75"/>`+
   `<circle${pCls} cx="214" cy="82" r="2.8" fill="${cp.neon2}" opacity=".75"/>`+
   `<rect x="206" y="152" width="4" height="10" rx="2" fill="${cp.neon}" opacity=".45"/></g>`;
 }
 return s;
}

// Clipped inside FACE_PATH for human / android faces
function cyberFaceClipMarkup(mod,neon,neon2,lod,pulseClass){
 if(lod===2||!mod)return '';
 const pCls=pulseClass?` class="${pulseClass}"`:'';
 if(mod===1){
  // 霓虹面纹 — sleek glowing cheek cyber-circuit lines + under-eye ticks
  return stroke('M74 134H90L96 142H108M182 134H166L160 142H148',neon,2.2,' opacity=".9"')+
   `<circle${pCls} cx="103" cy="140" r="2" fill="${neon2}"/><circle${pCls} cx="153" cy="140" r="2" fill="${neon2}"/>`;
 }
 if(mod===2){
  // 神经接口 — dual temple neural sockets + metallic seam
  return stroke('M74 114H86L90 122M182 114H170L166 122','#334155',2.0,' opacity=".6"')+
   `<circle cx="82" cy="110" r="4" fill="#242E3D"/><circle${pCls} cx="82" cy="110" r="2" fill="${neon}"/>`+
   `<circle cx="174" cy="110" r="4" fill="#242E3D"/><circle${pCls} cx="174" cy="110" r="2" fill="${neon}"/>`;
 }
 return '';
}

// Drawn over head/front (works on BOTH humans and robots!)
function cyberOverMarkup(mod,neon,neon2,lod,pulseClass,hoverClass,droneLeft=false){
 if(!mod)return '';
 const pCls=pulseClass?` class="${pulseClass}"`:'';
 const hCls=hoverClass?` class="${hoverClass}"`:'';
 if(mod===3){
  // 光学扫描仪 — translucent glowing neon HUD monocle over right eye
  return `<rect x="134" y="106" width="40" height="28" rx="9" fill="${neon}" fill-opacity=".28" stroke="${neon}" stroke-width="2.4"/>`+
   `<rect x="172" y="115" width="12" height="8" rx="3" fill="#263242"/>`+
   (lod<2?stroke('M148 120H160M154 114V126','#FFFFFF',1.6,' opacity=".85"'):'');
 }
 if(mod===5){
  // 全息光环 — floating glowing neon holo-ring above head
  return `<g${hCls}><ellipse cx="128" cy="28" rx="38" ry="8.5" fill="none" stroke="${neon}" stroke-width="3.4" opacity=".9"/>`+
   (lod<2?`<ellipse${pCls} cx="128" cy="28" rx="26" ry="4.5" fill="none" stroke="${neon2}" stroke-width="1.8" opacity=".75"/>`:'')+'</g>';
 }
 if(mod===6){
  // 浮游无人机 — crisp porcelain-alloy companion drone with dark visor & neon eye (high contrast on light & dark!)
  return `<g${hCls} transform="translate(${droneLeft?54:202} 66)">`+
   `<ellipse cx="0" cy="0" rx="15.5" ry="10.5" fill="#E6EEF6"/>`+
   `<rect x="-11" y="-4" width="22" height="9" rx="4.5" fill="#182232"/>`+
   `<circle${pCls} cx="-2" cy="0.5" r="3.6" fill="${neon}"/>`+
   (lod<2?'<circle cx="-3.2" cy="-0.7" r="1.2" fill="#FFFFFF"/>'+stroke('M-19 -8H-8M8 -8H19',neon2,2.4)+`<rect${pCls} x="-4" y="10" width="8" height="2.6" rx="1.3" fill="${neon}"/>`:'')+
   '</g>';
 }
 return '';
}

// 14 Outlineless 2+4-A Flat-Chibi Outfits (+ automatic Cyberpunk neon collar/LED accents when `cyberpunk: true`).

// A resting sleeve is part of the bust. A posed sleeve owns the shoulder on its
// side, leaving only the chest beneath it. The clothing clip uses the same edge.
function torsoPath(left,right){
 return 'M113 187C121 195 135 195 143 187'+
  (right?'C157 189 166 193 173 201C178 208 174 218 175 230L178 268':'C168 191 188 206 197 228C201 238 203 250 205 268')+
  (left?'H78L81 230C82 218 78 208 83 201C90 193 99 189 113 187Z':'H51C53 250 55 238 59 228C68 206 88 191 113 187Z');
}
const WHITE='#FAF8F4';

const OUTFITS=[
 // 0. 连帽卫衣
 {name:'连帽卫衣',
  inner:(p,seam,lod)=>lod<2?stroke('M118 214L116 254M138 214L140 254',WHITE,3.4):'',
  collar:p=>{
   const hood=mix(p.shirt,'#FFFFFF',.10),shade=mix(p.shirt,'#000000',.22);
   return fill('M86 198C82 184 95 174 112 180L128 204L144 180C161 174 174 184 170 198C161 215 145 222 128 222C111 222 95 215 86 198Z',hood)+
    fill('M104 185C113 198 143 198 152 185L128 209Z',shade)+
    stroke('M90 202C102 216 116 221 128 221C140 221 154 216 166 202',shade,2.2,' opacity=".65"');
  }},
 // 1. 休闲开衫
 {name:'休闲开衫',
  inner:(p,seam)=>
   fill('M109 187L147 187L139 268H117Z',WHITE)+
   fill('M109 187C118 204 138 204 147 187V208C136 213 120 213 109 208Z','#EAE6DF',' opacity=".45"')+
   stroke('M109 188L117 268M147 188L139 268',seam,2.4),
  collar:()=>''},
 // 2. 翻领衬衫
 {name:'翻领衬衫',
  inner:(p,seam)=>stroke('M128 206V268',seam,2.4),
  collar:p=>{
   const col=mix(p.shirt,'#FFFFFF',.18),inner=mix(p.shirt,'#000000',.22);
   return fill('M112 185L128 206L144 185Z',inner)+
    fill('M112 183L128 205L110 215L99 196Z',col)+
    fill('M144 183L128 205L146 215L157 196Z',col);
  }},
 // 3. 半高领毛衣
 {name:'半高领毛衣',
  inner:()=>'',
  collar:(p,seam,lod)=>{
   const col=mix(p.shirt,'#FFFFFF',.08);
   return fill('M107 183C107 178 149 178 149 183L152 197C138 203 118 203 104 197Z',col)+
    (lod<2?stroke('M117 182V197M128 182V198M139 182V197',seam,2.2,' opacity=".75"'):'');
  }},
 // 4. 叠穿圆领衫
 {name:'叠穿圆领衫',
  inner:()=>'',
  collar:p=>
   fill('M111 186C120 199 136 199 145 186L142 184C134 194 122 194 114 184Z',WHITE)+
   fill('M104 190C116 208 140 208 152 190L146 186C136 200 120 200 110 186Z',mix(p.shirt,'#000000',.12))},
 // 5. 学院 V 领衫
 {name:'学院 V 领衫',
  inner:p=>
   fill('M108 187L148 187L128 232Z',WHITE)+
   fill('M124.5 204H131.5L133.5 224L128 232L122.5 224Z',p.accent)+
   stroke('M105 190L128 237L151 190',p.accent,3.2),
  collar:()=>
   fill('M111 184L128 204L112 211L103 195Z',WHITE)+
   fill('M145 184L128 204L144 211L153 195Z',WHITE)},
 // 6. 都市风衣
 {name:'都市风衣',
  inner:p=>{
   const lap=mix(p.shirt,'#000000',.14);
   return fill('M110 186H146L140 268H116Z',p.accent)+
    fill('M110 186L92 204L104 214L98 224L116 268H104L88 220C87 204 96 192 110 186Z',lap)+
    fill('M146 186L164 204L152 214L158 224L140 268H152L168 220C169 204 160 192 146 186Z',lap);
  },
  collar:p=>fill('M111 179C111 175 145 175 145 179L147 195C136 201 120 201 109 195Z',p.accent)},
 // 7. 水手领衫
 {name:'水手领衫',
  inner:(p,seam,lod)=>
   fill('M110 187H146L128 220Z',WHITE)+
   fill('M82 198C94 218 111 226 128 229C145 226 162 218 174 198L156 189L145 187L128 216L111 187L100 189Z',p.accent)+
   (lod<2?stroke('M90 201C101 216 114 222 128 225C142 222 155 216 166 201',WHITE,2.0):''),
  collar:p=>{
   const bow=mix(p.shirt,'#000000',.18);
   return fill('M128 220L115 215L117 227L128 224L139 227L141 215Z',bow)+
    fill('M125 222L120 238L126 239L128 227L130 239L136 238L131 222Z',bow);
  }},
 // 8. 撞色拉链衫
 {name:'撞色拉链衫',
  inner:(p,seam)=>
   fill('M52 226C68 216 88 214 106 218V268H52ZM204 226C188 216 168 214 150 218V268H204Z',mix(p.shirt,'#000000',.10))+
   stroke('M128 202V268',seam,2.6),
  collar:p=>
   fill('M106 182H150L153 200C138 206 118 206 103 200Z',p.accent)+
   fill('M125 201H131V209H125Z',WHITE)},
 // 9. 海魂条纹衫
 {name:'海魂条纹衫',
  inner:(p,seam,lod)=>stroke('M56 218H200M52 236H204M52 254H204',p.accent,lod===2?6.5:5.6),
  collar:p=>fill('M103 189C115 203 141 203 153 189L147 186C137 197 119 197 109 186Z',p.accent)},
 // 10. 赛博机能服 — high-collar Edgerunners techwear jacket with glowing trim!
 {name:'赛博机能服',
  inner:(p,seam,lod)=>{
   const dark=mix(p.shirt,'#111622',.45);
   const glow=p.neon||p.accent;
   return fill('M102 188H154L146 268H110Z',dark)+
    stroke('M98 194L108 268M158 194L148 268',glow,2.8)+
    (lod<2?`<rect x="74" y="226" width="18" height="6" rx="3" fill="${glow}" opacity=".85"/>`:'');
  },
  collar:p=>{
   const dark=mix(p.shirt,'#111622',.35),glow=p.neon||p.accent;
   return fill('M92 178L108 174L114 196H142L148 174L164 178L168 204C148 212 108 212 88 204Z',dark)+
    stroke('M96 184L106 181M160 184L150 181',glow,3.0);
  }},
 // 11. 飞行员夹克 — classic bomber jacket with ribbed collar & contrast inner tee
 {name:'飞行员夹克',
  inner:(p,seam)=>
   fill('M110 187H146L138 268H118Z',WHITE)+
   stroke('M114 198L118 268M142 198L138 268',seam,2.8),
  collar:p=>{
   const rib=mix(p.shirt,'#000000',.25);
   return fill('M100 186C112 204 144 204 156 186L162 196C146 212 110 212 94 196Z',rib);
  }},
 // 12. 复古背带装 — cozy overall straps with brass buttons over contrast knit
 {name:'复古背带装',
  inner:p=>{
   const bib=p.accent===WHITE?'#6E8CA3':p.accent;
   return fill('M90 194H106V268H90ZM150 194H166V268H150ZM90 226H166V268H90Z',bib)+
    '<circle cx="98" cy="234" r="3.4" fill="#F2D078"/><circle cx="158" cy="234" r="3.4" fill="#F2D078"/>';
  },
  collar:p=>fill('M108 187C118 198 138 198 148 187L144 184C135 193 121 193 112 184Z',mix(p.shirt,'#000000',.14))},
 // 13. 极简高领衫 — sleek minimalist turtleneck with shoulder yoke
 {name:'极简高领衫',
  inner:p=>fill('M52 216C84 206 172 206 204 216V186H52Z',mix(p.shirt,'#FFFFFF',.08),' opacity=".5"'),
  collar:p=>fill('M110 176C110 171 146 171 146 176L148 196C136 202 120 202 108 196Z',mix(p.shirt,'#000000',.15))},
];

function outfitMarkup(t,p,lod,uid,cyber,pulseClass,arms=[],onChest=''){
 const clipId=`fuli-bc-${uid}`;
 const item=OUTFITS[t.outfit];
 const seam=mix(p.shirt,'#000000',.20);
 const left=arms.some(arm=>arm.side==='left'),right=arms.some(arm=>arm.side==='right');
 const body=torsoPath(left,right);
 let s=`<defs><clipPath id="${clipId}"><path d="${body}"/></clipPath></defs>`;
 s+=fill(body,p.shirt);
 s+=`<g clip-path="url(#${clipId})">`;
 s+=item.inner(p,seam,lod);
 if(cyber&&lod<2){
  // Subtle neon shoulder piping & status LED pip in cyberpunk mode!
  const pCls=pulseClass?` class="${pulseClass}"`:'';
  s+=stroke('M64 224C76 206 94 196 112 192M192 224C180 206 162 196 144 192',p.neon,2.2,' opacity=".75"')+
   `<circle${pCls} cx="164" cy="222" r="2.8" fill="${p.neon2||p.neon}"/>`;
 }
 const seams=(left?'':'M81 264L85 237')+(right?'':'M175 264L171 237');
 if(lod<2&&seams)s+=stroke(seams,seam,2.6,' opacity=".75"');
 s+='</g>';
 s+=onChest;
 s+=item.collar(p,seam,lod);
 return s;
}

// Wearable accessories keep their numeric IDs in saved looks.

const ACCESSORIES=Object.assign([
 '无','圆框眼镜','方框眼镜','复古墨镜','头戴耳机','简约发夹','小巧耳钉','温暖围巾',
 '画家贝雷帽',
],{10:'单边耳麦',11:'全息护目镜',12:'机械单片镜',13:'街头棒球帽'});
// Keep the original seed buckets. A draw in retired slot 9 resolves to no accessory.
const ACCESSORY_WEIGHTS=[54,10,8.5,3.5,4.5,3.5,3.5,3.5,2.8,2.2,1.5,0.5,0.5,1.5];
const CYBER_ACCESSORY_WEIGHTS=[24,6,6,6,14,3,3,3,2,4,9,11,6,3];

const isHat=a=>a===8||a===13;

function glassesMarkup(kind,style,lod){
 const frame=kind===1?'#594236':'#353D47';
 const lEnd=style.ears?'71 122':'77 122',rEnd=(style.ears||style.rightEarOnly)?'185 122':'179 122';
 const glint=lod<2?stroke('M91 114L97 109M145 114L151 109','#FFFFFF',2.0,' opacity=".55"'):'';
 if(kind===1){
  return '<g data-part="glasses">'+
   `<circle cx="101" cy="122" r="18.5" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.8"/>`+
   `<circle cx="155" cy="122" r="18.5" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.8"/>`+
   glint+stroke(`M119.5 120.5C124.5 118 131.5 118 136.5 120.5M82.5 121L${lEnd}M173.5 121L${rEnd}`,frame,2.6)+'</g>';
 }
 return '<g data-part="glasses">'+
  `<rect x="82" y="108" width="38" height="28" rx="9" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.9"/>`+
  `<rect x="136" y="108" width="38" height="28" rx="9" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.9"/>`+
  glint+stroke(`M120 119.5C125 117.5 131 117.5 136 119.5M82 119.5L${lEnd}M174 119.5L${rEnd}`,frame,2.7)+'</g>';
}

function shadesMarkup(style,lod){
 const frame='#2D343E',lens='#3B4654';
 const lEnd=style.ears?'71 121':'77 121',rEnd=(style.ears||style.rightEarOnly)?'185 121':'179 121';
 return '<g data-part="sunglasses">'+
  `<rect x="81" y="108.5" width="39" height="27" rx="9" fill="${lens}" stroke="${frame}" stroke-width="3.0"/>`+
  `<rect x="136" y="108.5" width="39" height="27" rx="9" fill="${lens}" stroke="${frame}" stroke-width="3.0"/>`+
  stroke(`M120 119C125 117 131 117 136 119M81 119L${lEnd}M175 119L${rEnd}`,frame,3.0)+
  (lod<2?stroke('M90 118L97 112M145 118L152 112','#FFFFFF',2.2,' opacity=".45"'):'')+'</g>';
}

function headphonesMarkup(p,style,lod,cyber){
 const shell=cyber?(p.neon||p.accent):p.accent;
 const pad=mix(shell,'#1E242B',.55),hi=mix(shell,'#FFFFFF',.38);
 const band=style.bun
  ?'M64 124C58 84 86 50 128 50C170 50 198 84 192 124'
  :'M64 124C54 70 84 32 128 32C172 32 202 70 192 124';
 return '<g data-part="headphones">'+
  stroke(band,shell,6.2)+
  `<rect x="60" y="113" width="10" height="31" rx="5" fill="${pad}"/>`+
  `<rect x="186" y="113" width="10" height="31" rx="5" fill="${pad}"/>`+
  `<rect x="52" y="110" width="14" height="37" rx="7" fill="${shell}"/>`+
  `<rect x="190" y="110" width="14" height="37" rx="7" fill="${shell}"/>`+
  (lod<2?stroke('M57 120V137M199 120V137',hi,2.2):'')+'</g>';
}

function hairpinMarkup(p){
 const c=mix(p.accent,'#FFFFFF',.22);
 return '<g data-part="hair-clip" transform="translate(160 86) rotate(22)">'+
  `<rect x="-10" y="-3" width="20" height="4.4" rx="2.2" fill="${c}"/>`+
  '<rect x="-7" y="3.4" width="17" height="4.0" rx="2" fill="#FAF6EE"/></g>';
}

function earringsMarkup(p,style){
 const stud='#E8C067',drop=mix(p.accent,'#FFFFFF',.18);
 if(!style.ears&&!style.rightEarOnly){
  return '<g data-part="earrings"><circle cx="78" cy="146" r="3.4" fill="#FAF6EE"/><circle cx="178" cy="146" r="3.4" fill="#FAF6EE"/></g>';
 }
 if(style.rightEarOnly){
  return `<g data-part="earrings"><circle cx="188" cy="141" r="3.6" fill="${stud}"/><circle cx="188" cy="147.5" r="2.8" fill="${drop}"/></g>`;
 }
 return `<g data-part="earrings"><circle cx="68" cy="141" r="3.6" fill="${stud}"/><circle cx="188" cy="141" r="3.6" fill="${stud}"/><circle cx="68" cy="147.5" r="2.8" fill="${drop}"/><circle cx="188" cy="147.5" r="2.8" fill="${drop}"/></g>`;
}

function scarfMarkup(p,lod){
 const c=p.accent,d=mix(c,'#000000',.18),hi=mix(c,'#FFFFFF',.28);
 return '<g data-part="scarf">'+
  fill('M133 200L154 203L150 242C144 245 136 244 131 240Z',d)+
  fill('M96 181C112 194 144 194 160 181C167 187 169 196 165 204C147 219 109 219 91 204C87 196 89 187 96 181Z',c)+
  (lod<2?stroke('M103 195C118 204 138 204 153 195',hi,2.2,' opacity=".55"'):'')+'</g>';
}

function beretMarkup(p,lod){
 const main=p.accent==='#F4EFE7'?'#6E8CA3':p.accent;
 const band=mix(main,'#000000',.20),hi=mix(main,'#FFFFFF',.28);
 return '<g data-part="beret" transform="translate(0 3) rotate(-5 128 84)">'+
  stroke('M125 38C126 32 130 29 135 30',band,3.2)+
  fill('M64 85C60 56 84 35 126 35C168 35 196 50 193 77C191 86 180 91 168 89C141 83 105 83 78 89C69 91 65 89 64 85Z',main)+
  fill('M71 83C100 77 156 77 185 83L183 92C155 86 101 86 73 92Z',band)+
  (lod<2?stroke('M88 50C108 42 135 41 157 46',hi,2.8,' opacity=".45"'):'')+'</g>';
}

function headsetMarkup(p,pulseClass){
 const glow=p.neon||'#46F5A8',pCls=pulseClass?` class="${pulseClass}"`:'';
 return '<g data-part="headset">'+
  '<rect x="180" y="118" width="12" height="22" rx="6" fill="#2B3544"/>'+
  stroke('M184 134C178 150 162 154 146 153','#2B3544',3.0)+
  `<circle${pCls} cx="145" cy="153" r="3.4" fill="${glow}"/></g>`;
}

function holoVisorMarkup(p,lod){
 const glow=p.neon||'#38E8FF';
 return '<g data-part="holo-visor">'+
  `<path d="M74 108C104 102 152 102 182 108L178 134C158 138 140 134 128 126C116 134 98 138 78 134Z" fill="${glow}" fill-opacity=".48"/>`+
  '<path d="M70 106C104 100 152 100 186 106L185 112C152 106 104 106 71 112Z" fill="#263140"/>'+
  (lod<2?stroke('M86 116L102 114M154 114L170 116','#FFFFFF',2.4,' opacity=".75"'):'')+'</g>';
}

function monocleGearMarkup(p,pulseClass){
 const glow=p.neon||'#FFB84D',pCls=pulseClass?` class="${pulseClass}"`:'';
 return '<g data-part="monocle">'+
  '<circle cx="103" cy="122" r="18" fill="#1F2937" fill-opacity=".32" stroke="#475569" stroke-width="3.2"/>'+
  `<circle${pCls} cx="103" cy="122" r="13" fill="none" stroke="${glow}" stroke-width="1.8" stroke-dasharray="6 4"/>`+
  '<rect x="80" y="118" width="6" height="8" rx="2" fill="#475569"/></g>';
}

function capMarkup(p,lod){
 const main=p.accent==='#F4EFE7'?'#3A4B5E':p.accent;
 const visor=mix(main,'#000000',.22),hi=mix(main,'#FFFFFF',.28);
 return '<g data-part="cap">'+
  fill('M68 88C68 54 92 38 128 38C164 38 188 54 188 88Z',main)+
  fill('M62 84C96 74 166 74 202 88C198 95 184 96 168 93C138 87 98 87 66 93C62 91 61 87 62 84Z',visor)+
  `<circle cx="128" cy="38" r="4" fill="${visor}"/>`+
  (lod<2?stroke('M92 52C108 45 128 44 146 47',hi,2.6,' opacity=".42"'):'')+'</g>';
}

function accessoryMarkup(t,p,style,lod,cyber,pulseClass,isRobotHead){
 const a=t.accessory,out={neck:'',front:''};
 if(!a)return out;
 if(a===7){out.neck=scarfMarkup(p,lod);return out;}
 // Non-human pod/mecha robot heads keep neck scarves, visors, caps & headphones cleanly; skip human nose/ear-only clips!
 if(isRobotHead&&(a===5||a===6||a===10))return out;
 if(a===1||a===2)out.front=glassesMarkup(a,style,lod);
 else if(a===3)out.front=shadesMarkup(style,lod);
 else if(a===4)out.front=headphonesMarkup(p,style,lod,cyber);
 else if(a===5)out.front=hairpinMarkup(p);
 else if(a===6)out.front=earringsMarkup(p,style);
 else if(a===8)out.front=beretMarkup(p,lod);
 else if(a===10)out.front=headsetMarkup(p,pulseClass);
 else if(a===11)out.front=holoVisorMarkup(p,lod);
 else if(a===12)out.front=monocleGearMarkup(p,pulseClass);
 else if(a===13)out.front=capMarkup(p,lod);
 return out;
}

// 6 Rare Deterministic 2+4-A Easter Eggs (`egg: 0` = normal, `1..6` = rare special editions) + Named Showcase Seeds.

const EGGS=[
 {name:'日常伙伴',rare:false},
 {name:'柴犬玩偶装',rare:true},
 {name:'软萌猫耳帽',rare:true},
 {name:'星际宇航员',rare:true},
 {name:'森林小鹿角',rare:true},
 {name:'像素复古镜',rare:true},
 {name:'灵感小皇冠',rare:true},
];

const EGG_WEIGHTS=[98.0,0.50,0.45,0.38,0.32,0.22,0.13];

// Memorable showcase seeds for Easter eggs, Robots & Cyberpunk archetypes!
const NAMED_EGG_SEEDS=Object.freeze({
 'fuli-shiba':1,
 'fuli-cat':2,
 'fuli-astro':3,
 'fuli-deer':4,
 'fuli-pixel':5,
 'fuli-crown':6,
});

const NAMED_FORM_SEEDS=Object.freeze({
 'fuli-bot':1,
 'fuli-tv':2,
 'fuli-android':3,
 'fuli-mecha':4,
 'fuli-neko':5,
 'fuli-rover':6,
 'fuli-walle':7,
 'fuli-bd1':7,
});

const eggHidesHairHat=egg=>egg===1||egg===2||egg===3;

function eggMarkup(egg,p,lod,hoverClass){
 const out={bgOverride:'',backdrop:'',headBack:'',headFront:'',bodyOverlay:''};
 if(!egg)return out;
 const hCls=hoverClass?` class="${hoverClass}"`:'';

 if(egg===1){
  const fur='#DDA059',dark='#BA7C38',cream='#FAF2E4';
  out.headBack=
   fill('M62 84L52 38C68 34 86 42 96 58ZM194 84L204 38C188 34 170 42 160 58Z',fur)+
   fill('M66 76L59 46C70 44 82 50 89 62ZM190 76L197 46C186 44 174 50 167 62Z',cream)+
   fill('M54 122C54 68 84 40 128 40C172 40 202 68 202 122C202 158 176 182 128 182C80 182 54 158 54 122Z',fur);
  out.headFront=
   fill('M56 122C56 68 84 42 128 42C172 42 200 68 200 122C200 156 176 180 128 180C80 180 56 156 56 122ZM75 118C75 148 97 169 128 169C159 169 181 148 181 118C181 88 159 74 128 74C97 74 75 88 75 118Z',fur)+
   `<ellipse cx="112" cy="59" rx="5.5" ry="4" fill="${cream}"/><ellipse cx="144" cy="59" rx="5.5" ry="4" fill="${cream}"/>`;
  out.bodyOverlay=
   fill('M98 186C114 198 142 198 158 186L150 258H106Z',cream)+
   '<circle cx="128" cy="202" r="6" fill="#E0B84C"/>'+
   (lod<2?stroke('M88 186C104 202 152 202 168 186',dark,4.5):'');
  return out;
 }

 if(egg===2){
  const main=(p.accent==='#F4EFE7'||p.accent==='#E2B979')?'#6E8CA3':p.accent;
  const dark=mix(main,'#000000',.18),pink='#F2A7A4';
  out.headFront=
   fill('M66 90L60 44C78 42 96 52 104 68ZM190 90L196 44C178 42 160 52 152 68Z',main)+
   fill('M72 82L68 53C79 52 90 58 96 68ZM184 82L188 53C177 52 166 58 160 68Z',pink)+
   fill('M64 95C64 60 90 44 128 44C166 44 192 60 192 95C166 88 90 88 64 95Z',main)+
   fill('M62 91C94 83 162 83 194 91L192 101C162 93 94 93 64 101Z',dark)+
   (lod<2?stroke('M78 136L68 134M78 141L68 142M178 136L188 134M178 141L188 142','#C98574',2.0,' opacity=".65"'):'');
  return out;
 }

 if(egg===3){
  out.bgOverride='#2B3A4F';
  out.backdrop=lod<2
   ?'<circle cx="44" cy="48" r="2.2" fill="#FAF6EE" opacity=".75"/><circle cx="212" cy="56" r="1.8" fill="#FAF6EE" opacity=".6"/><circle cx="52" cy="192" r="1.6" fill="#FAF6EE" opacity=".5"/><circle cx="204" cy="176" r="2.4" fill="#F2D6AD" opacity=".7"/>'
   :'';
  out.headBack='<circle cx="128" cy="115" r="76" fill="#DCE6F0"/><circle cx="128" cy="115" r="66" fill="#41556E"/>';
  out.headFront=
   '<path d="M52 115A76 76 0 1 0 204 115A76 76 0 1 0 52 115ZM63 115A65 65 0 1 1 193 115A65 65 0 1 1 63 115Z" fill="#EDF2F7"/>'+
   (lod<2?stroke('M76 80C88 64 106 56 124 56','#FFFFFF',3.6,' opacity=".55"'):'');
  out.bodyOverlay=
   fill('M86 184C106 198 150 198 170 184L176 198C152 212 104 212 80 198Z','#D5E0EB')+
   '<rect x="110" y="218" width="36" height="22" rx="6" fill="#DCE6F0"/>'+
   '<circle cx="121" cy="229" r="4" fill="#E37A68"/><circle cx="135" cy="229" r="4" fill="#6BA38B"/>';
  return out;
 }

 if(egg===4){
  const antler='#A8744C';
  out.headFront=
   stroke('M88 60C74 46 68 30 74 18M76 42L60 38M82 32L88 22M168 60C182 46 188 30 182 18M180 42L196 38M174 32L168 22',antler,6.2)+
   fill('M146 54C152 40 166 38 170 46C164 56 152 58 146 54Z','#6E9E75');
  return out;
 }

 if(egg===5){
  // 8-bit Pixel Deal-With-It Retro Shades!
  out.headFront=
   '<path d="M74 112H182V120H174V128H166V134H142V128H134V120H122V128H114V134H90V128H82V120H74Z" fill="#222730"/>'+
   '<path d="M84 116H96V122H84ZM98 122H104V128H98ZM140 116H152V122H140ZM154 122H160V128H154Z" fill="#FFFFFF"/>';
  return out;
 }

 if(egg===6){
  out.headFront=
   `<g${hCls}><g transform="translate(128 40)">`+
   fill('M-22 14L-26 -8L-10 4L0 -12L10 4L26 -8L22 14Z','#ECC154')+
   fill('M-22 11H22V17H-22Z','#D4A237')+
   '<circle cx="0" cy="-13" r="3.2" fill="#FAF4E4"/><circle cx="-26" cy="-9" r="2.8" fill="#FAF4E4"/><circle cx="26" cy="-9" r="2.8" fill="#FAF4E4"/>'+
   '<circle cx="0" cy="5" r="2.8" fill="#D96B5C"/></g></g>';
  return out;
 }
 return out;
}


// Screen-left hand, with the wrist at the origin and the thumb toward the face.
// Each gesture has one continuous silhouette, including the wrist inside the cuff.
const HAND_DRAWINGS = {
  wave: {
    edge: 'M-4.8 4C-5.2-.3-7.6-1.8-10-5.8C-11.5-8.4-12.8-13-14.7-19.6C-15.5-22.6-12.7-23.6-11.5-20.8L-8.4-13.9L-10.6-25.3C-11.2-28.7-7.8-29.6-6.9-26.4L-4.3-16.8L-5.1-29.7C-5.3-33.2-1.5-33.6-1.1-30.1L.1-17.4' +
      'L1.6-27.8C2.1-31 5.6-30.5 5.4-27.2L4.7-15.7C4.5-12.6 5.7-12.1 7.5-14.8L9.3-17.4C11.4-20.3 14.3-18.3 12.9-15.4L8.6-6.5C7.2-3.4 4.7-1.8 4.6 1.4L4.5 4Z',
    folds: ['M7.3-12.6C3.8-11 2.5-8.4 2.8-6', 'M-7.4-12.8Q-5.2-11.1-2.7-11.3'],
  },
  point: {
    edge: 'M-4.8 4C-4.7.1-7.5-1.2-9.6-4.5C-11.4-7.3-12-12.3-11.4-15.3C-11-17.6-8.8-18.4-7.2-16.8C-7.4-20.2-4.3-21.2-2.2-18.9C-2.5-22 .7-22.8 2.4-20.4L2.3-29.8C2.1-34.2 5.9-35.6 6.7-31.1C7.4-26.9 7.5-20.8 7.2-15.7C10-16.2 11.5-14.6 11-12L9.8-6.9C9-3.3 5.4-1.6 5.1 1.3L5 4Z',
    folds: ['M8.6-15.1C5.1-14.1 3.6-11.2.8-10.2C-1-9.6-2.6-10.6-2.1-12.3', 'M-7.6-15.7L-6.6-12M-2.6-18L-1.5-14.2'],
  },
  fist: {
    edge: 'M-5.6 4.5C-5.6.8-7.8-.9-9.9-4C-12.4-7.7-13.2-13.8-11.9-16.1Q-10.4-18.9-7.8-17.9C-7.8-21-5.2-22.4-2.5-20.8C-2-24 1-25 3.3-22.9C4.7-26.1 8-25.9 9.3-22.7L10.2-19C12.3-18.7 13.2-16.3 12.4-13.7L9.9-7.7C8.4-4.1 5.8-2.1 5.3 1.4L5.3 4.5Z',
    folds: ['M9.8-18.9C7.1-19 3.8-16.5 1.9-14.2C.3-12.1 2.1-10.3 4.3-11.5L7.3-13.2', 'M-7.7-16.9L-6.4-13.5M-2.8-19.5L-1.4-16'],
  },
  tuck: {
    edge: 'M-5.4 4C-5.4.5-8.3-1.2-9.5-4.7C-10.7-8.3-10.3-13.7-7.9-16.7C-6.1-18.9-3.8-19.4-1.9-18.5C.1-21.4 3.4-21.1 5.1-18.9C8.4-20 10.4-17.5 9.5-15C11.6-13.9 12-11.4 10.4-9.4L7.9-6.3C5.8-4.1 4.9-.4 4.8 3.7Z',
    folds: ['M8.6-15.8Q4.7-16.3 1.6-13.8Q.4-12.4 2.3-11.2L6.2-11.8', 'M-6.2-15.2Q-5-13.9-3.5-13.6'],
  },
  chin: {
    // The finger pads lie together along the outside of the cheek. The heel of
    // the palm takes the weight and the thumb turns under the jaw.
    edge: 'M-5.4 4.6C-5.2.4-7.9-2.8-9.3-6.9C-10.9-11.7-11-17.7-10.1-22.9L-9.4-27.3C-9-29.8-6.5-30.1-5.9-27.7L-5.9-26.7L-5.3-31.3C-4.8-34.6-1.8-34.3-1.7-31.3L-1.9-29.2C-.8-32 2-31.5 2.2-28.8L2.5-18.9C2.7-16 3.8-15.2 5.7-16L10.3-18C13-19.2 14.7-16.7 12-14.6L7.8-10.8C5.6-8.7 4.8-5.8 4.6-2.3L4.4 4.5Z',
    folds: ['M-5.9-26.7L-6.4-20.1M-1.9-29.2L-2.2-21.7', 'M8.2-14.2Q4.7-12.5 3.8-9.5'],
  },
  brace: {
    edge: 'M-4.8 4C-4.5.6-6-1.6-8-4.3L-12.4-10.8C-13.7-13.2-11.6-15.1-9.5-13.4L-5.2-9.9Q-4.8-13.2-6-20.4C-6.6-23.7-3.5-24.5-2.6-21.8L-1.9-25.1C-1.4-28 1.5-27.9 1.9-24.8C3.3-26.9 5.7-26.1 5.6-23.4L5.2-18.4C7.4-20.9 9.2-19.9 8.5-17.1L6.6-8.7C5.7-5.1 4.3-1.5 4.8 3.8Z',
    folds: ['M1.5-23.3L1-19.9', 'M-5.7-9.8Q-2.8-8.3-1.5-6'],
  },
  type: {
    edge: 'M-4.5 4C-4.4.6-6.6-2.6-7.1-6.8C-7.7-10.6-6.4-14.1-4.5-17L-1.9-20.9C-.6-22.7 1.9-22.1 1.9-19.8C3.1-22.4 5.8-21.9 6.2-19.5L7.7-13.2C8.1-11.6 6-10.8 5.1-12.3L3.5-15.3L3.2-10.7C5.6-12.6 8.1-11.6 7.3-9.3C6.1-5.3 3.8-3.1 4.4.4L4.9 4Z',
    folds: ['M1.9-19.6L.3-16.7', 'M3.4-10.6Q1.9-9.3 1.5-7.5'],
  },
};

function drawnHand(kind, skin, detail) {
  const {edge, folds} = HAND_DRAWINGS[kind];
  const nearFace = kind === 'chin';
  const contact = nearFace ? fill(edge, skin.shade, ' stroke-width="1.4" stroke-linejoin="round" stroke="' + skin.shade + '"') : '';
  return contact + fill(edge, nearFace ? mix(skin.base, skin.shade, .22) : skin.base) + (detail
    ? folds.map(d => stroke(d, skin.shade, 1.35)).join('')
    : '');
}

function handWithMug(skin, detail, p, cyber, prefix) {
  const cup = cyber ? '#40526D' : '#B66749';
  const glaze = cyber ? p.neon : '#ECAC86';
  const steam = mix(p.shirt, '#A9B5C3', .84);
  const wisp = (d, delay) => `<g${prefix ? ` class="${prefix}-a1" style="animation-delay:${delay}s"` : ''}>${stroke(d, steam, 2.2)}</g>`;
  const wisps = detail ? `<g opacity=".65"${prefix ? ` class="${prefix}-steam"` : ''}>${wisp('M24-30C20-35 27-38 24-43', 0)}</g>` : '';
  // Fingers curl through the handle. Its upper arch remains visible above the
  // knuckles, and the thumb overlaps the handle joint on the near wall.
  return wisps +
    fill('M-5 4C-6-1-7-5.7-5.3-10.5Q-3.8-15.3 1.9-16.1L8.8-15.6L10-6.6L4.8 3.9Z', skin.shade) +
    '<g data-prop="cup">' +
    stroke('M9-19.5C1-23.2-7.2-21.5-7.8-14.1C-8.3-7.5-1.1-3.7 8.3-4.7', cup, 4.3) +
    fill('M6.8-23H38L36.6-2.7Q36.1 3.2 30 4.1Q22.5 5.4 14.9 4.1Q9 3.3 8.6-2.3Z', cup) +
    (detail ? stroke('M32.5-13.5L32-4.6Q31.8-1.4 28.2-.8', glaze, 1.9) : '') +
    `<ellipse cx="22.4" cy="-23" rx="15.6" ry="3.6" fill="${glaze}"/><ellipse cx="22.4" cy="-22.8" rx="12.7" ry="1.9" fill="#5D3B30"/>` + '</g>' +
    fill('M-4.9 4.4C-5 .6-6.6-1.5-7.6-5.3C-8.3-8.3-8.2-12.2-6.1-14.1Q-4.6-15.4-2.6-14.8Q-1.2-17 1.4-16.5L9.1-15.1C12.3-14.3 11.7-11.6 8.9-11.5L4.4-11.7C3.3-10.1 4.7-9.3 6.2-9.5L7.2-9.6C9.3-9.5 9.7-7.6 7.8-6.5L4.6-5C4.1-2.3 5 .5 4.5 4.1Z', skin.base) +
    (detail ? stroke('M-5.4-11.4Q-4.2-10.1-2.1-10.2M-.5-6.9Q1.6-5.7 4.7-6.5', skin.shade, 1.1) : '');
}

function handMarkup(kind, skin, detail, palette, cyber, animationPrefix) {
  if (kind === 'coffee') return handWithMug(skin, detail, palette, cyber, animationPrefix);
  return drawnHand(kind, skin, detail);
}


// Poses are authored in the screen-left profile and mirrored for the other side.
// [cycle %, clavicle lift, upper arm, forearm, hand, optional projected reach].
// The three limb headings turn clockwise from vertical up. Child rotations are
// relative to the parent. Projected reach is the elbow-to-wrist distance in SVG units.
const WAVE = [
  [0, 7, -130, -7, -12], [15, 3, -140, -10, -15],
  [34, 17, -105, 6, 11], [45, 17, -103, -5, -21],
  [57, 16, -107, 12, 19], [69, 15, -108, -4, -14],
  [80, 12, -116, 1, 5], [94, 7, -130, -7, -12], [100, 7, -130, -7, -12],
];
const POINT = [
  [0, 7, -137, -4, -3], [21, 7, -137, -4, -3], [31, 4, -145, -8, -7],
  [43, 18, -106, 2, 4], [49, 17, -103, 8, 13], [59, 15, -111, 6, 9],
  [73, 15, -111, 6, 9], [94, 7, -137, -4, -3], [100, 7, -137, -4, -3],
];
const CHEER = [
  [0, 5, -142, 11, 12], [17, 2, -151, 12, 15], [35, 23, -78, 2, -4],
  [43, 21, -77, -3, -7], [54, 19, -83, 1, -1], [65, 19, -83, 1, -1],
  [85, 6, -136, 11, 12], [100, 5, -142, 11, 12],
];
const TUCK = [
  [0, 3, -148, 64, 46], [18, 6, -151, 54, 38], [39, -3, -159, 77, 59],
  [53, -1, -156, 74, 57], [68, -1, -156, 74, 57], [92, 3, -148, 64, 46], [100, 3, -148, 64, 46],
];
const THINK = [
  [0, 5, -172, 15, -7], [29, 5, -172, 15, -7],
  [57, 8, -170, 16, -10], [75, 8, -170, 16, -10], [100, 5, -172, 15, -7],
];
const BRACE = [
  [0, -2, 164, 95, 100], [29, -2, 164, 95, 100],
  [57, -1, 166, 96, 103], [75, -1, 166, 96, 103], [100, -2, 164, 95, 100],
];
const TYPE = [
  [0, 1, -136, 77, 84], [13, 2, -138, 67, 69], [23, 1, -136, 82, 91],
  [35, 1, -136, 76, 79], [48, 2, -138, 70, 72], [59, 1, -136, 81, 89],
  [75, 1, -136, 77, 84], [100, 1, -136, 77, 84],
];
// Lengths are projected onto the bust. The typing forearm points into the screen.
const arm = (side, hand, upper, fore, poses, phase = 0) => ({side, hand, upper, fore, poses, phase});
const radians = degrees => degrees * Math.PI / 180;
const heading = (dx, dy) => Math.atan2(dx, -dy) * 180 / Math.PI;
const twoDecimals = value => Math.round(value * 100) / 100;

// The elbow stays by the ribs. At chest height the forearm points towards the
// viewer, so its projection is shorter. Tip the mug only after its rim meets
// the lips. In hand coordinates that point is (30, -23).
function coffeeArm() {
  const upper = 34, fore = 54;
  const beats = [
    // time, clavicle, upper arm, near edge of rim (portrait x/y), mug tilt
    [0,   1, -158, 150, 190,  0], [22, 1, -158, 150, 190,  0],
    [47,  6, -150, 131, 154,  2], [56, 7, -150, 131, 154, 14],
    [65,  7, -150, 131, 154, 14], [73, 6, -151, 132, 155,  2],
    [92,  1, -158, 150, 190,  0], [100, 1, -158, 150, 190, 0],
  ];
  const poses = beats.map(([time, clavicle, shoulder, rimX, rimY, roll]) => {
    const a = radians(clavicle), b = radians(shoulder), d = radians(roll);
    const elbowX = 111 - 27 * Math.cos(a) - 11 * Math.sin(a) + upper * Math.sin(b);
    const elbowY = 192 - 27 * Math.sin(a) + 11 * Math.cos(a) - upper * Math.cos(b);
    const dx = 256 - rimX - 30 * Math.cos(d) - 23 * Math.sin(d) - elbowX;
    const dy = rimY - 30 * Math.sin(d) + 23 * Math.cos(d) - elbowY;
    return [time, clavicle, shoulder, heading(dx, dy), roll, Math.hypot(dx, dy)].map(twoDecimals);
  });
  return arm('right', 'coffee', upper, fore, poses);
}

const GESTURES = {
  help: {seconds: 3.5, arms: [arm('left', 'wave', 41, 49, WAVE)]},
  idea: {seconds: 3.6, arms: [arm('right', 'point', 42, 51, POINT)]},
  celebrate: {seconds: 2.65, arms: [arm('left', 'fist', 42, 49, CHEER), arm('right', 'tuck', 39, 41, TUCK)]},
  thinking: {seconds: 4.8, arms: [arm('left', 'brace', 32, 59, BRACE), arm('right', 'chin', 38, 61, THINK)]},
  working: {seconds: 1.65, arms: [arm('left', 'type', 40, 26, TYPE), arm('right', 'type', 38, 28, TYPE, .42)]},
  coffee: {seconds: 6.7, arms: [coffeeArm()]},
};

function gestureFor(activity, rest) {
  return GESTURES[activity === 'resting' ? rest : activity];
}

const JOINTS = ['clavicle', 'shoulder', 'elbow', 'wrist'];
const jointAngles = ([, clavicle, upper, fore, hand]) => [clavicle, upper - clavicle, fore - upper, hand - fore].map(twoDecimals);

function gestureStyle(gesture, uid, duration, delay) {
  let css = '';
  for (const {side, poses, phase, fore} of gesture.arms) {
    const angles = poses.map(jointAngles);
    const track = (part, transform) => {
      const name = `fa-${uid}-${side}-${part}`;
      const keys = poses.map((pose, i) => `${pose[0]}%{transform:${transform(pose, i)}}`).join('');
      const start = Math.round((delay + phase * duration) * 1000) / 1000;
      return `@keyframes ${name}{${keys}}.${name}{transform-origin:0 0;animation:${name} ${duration}s ease-in-out ${start}s infinite}`;
    };
    for (const [j, joint] of JOINTS.entries()) css += track(joint, (_, i) => `rotate(${angles[i][j]}deg)`);
    if (poses[0][5] !== undefined) {
      css += track('sleeve', pose => `scaleY(${pose[5] / fore})`);
      css += track('reach', pose => `translateY(${-pose[5]}px)`);
    }
  }
  return css;
}

function upperSleeve(length, p, detail, outfit, crossesChest) {
  const end = -length;
  const edge = `M-19 10C-18 1-14-3-12-11C-10-19-11 ${end + 10}-9.5 ${end + 3}Q-8 ${end - 8} .5 ${end - 8}Q9 ${end - 7} 9.5 ${end + 1}C11 ${end + 12} 15-14 13.5-4C13 4 9 10 2 14Q-7 18-19 10Z`;
  let art = fill(edge, crossesChest ? mix(p.shirt, '#4C4854', .055) : p.shirt);
  if (outfit === 9) art += stroke(`M-10 ${end + 12}Q0 ${end + 9} 10 ${end + 12}`, p.accent, 4.5);
  if (outfit === 10 && detail) art += stroke('M-9-6Q-8-13-7-17', p.neon, 2);
  return art;
}

function lowerSleeve(length, p, skin, detail, outfit, hand) {
  const end = -length;
  const raised = ['wave', 'point', 'fist'].includes(hand);
  const tone = mix(p.shirt, '#384050', raised ? .025 : .075);
  const seam = mix(p.shirt, '#303746', .28);
  const cuff = outfit === 10 ? mix(p.shirt, p.neon, .36) : mix(p.shirt, '#535368', .22);
  const edge = `M-10 1C-12.4-9-9.4 ${end + 14}-7.1 ${end + 5}Q0 ${end + 2} 7.1 ${end + 5}C7 ${end + 15} 11.2-13 10 0Q8.7 9 1.3 10C-4 11-9 7-10 1Z`;
  let sleeve = fill(edge, tone);
  if (detail) {
    const folds = stroke('M8.2-7.6Q5.9-5.4 3.5-5.6M8.5-3.4L6.5-2.2', seam, 1.15, ' opacity=".7"');
    sleeve += raised ? folds : `<g transform="scale(-1 1)">${folds}</g>`;
  }
  if (outfit === 9) sleeve += stroke(`M-8 ${end + 16}Q0 ${end + 14} 8 ${end + 16}`, p.accent, 4);
  return sleeve +
    fill(`M-5.6 ${end + 9}L-5 ${end - 1}Q0 ${end - 8} 5 ${end - 1}L5.6 ${end + 9}Z`, skin.base) +
    fill(`M-7.6 ${end + 9}Q-.4 ${end + 6.2} 7.6 ${end + 8.4}L7.2 ${end + 3.7}Q-1 ${end + 1.6} -7.2 ${end + 4.6}Z`, cuff);
}

function gestureLayers(gesture, {uid, animated, lod, p, skin, outfit, cyber}) {
  let back = '', onChest = '', front = '';
  for (const {side, hand, poses, upper, fore} of gesture.arms) {
    const neutral = jointAngles(poses[0]);
    const detail = lod < 2;
    const joint = (i, art) => {
      const name = JOINTS[i];
      const cls = animated ? ` class="fa-${uid}-joint fa-${uid}-${side}-${name}"` : '';
      return `<g data-joint="${name}" transform="rotate(${neutral[i]})"${cls}>${art}</g>`;
    };
    const offset = (x, y, art) => `<g transform="translate(${x} ${y})">${art}</g>`;
    const wrap = (part, art) => `<g data-part="${part}" data-side="${side}"${side === 'right' ? ' transform="translate(256 0) scale(-1 1)"' : ''}>${offset(111, 192, art)}</g>`;
    const clavicle = fill('M3-5C-5-6-15-7-26-3C-34 0-39 7-38 14C-36 22-26 26-17 24L1 20Z', p.shirt);
    // Both paint layers use the same parent transforms. The collar can cover the
    // shoulder root while the near forearm crosses the jersey and touches the face.
    const shoulder = art => offset(-27, 11, joint(1, art));
    const crossesChest = ['brace', 'tuck', 'coffee'].includes(hand);
    const sleeve = wrap('upper-arm', joint(0, clavicle + shoulder(upperSleeve(upper, p, detail, outfit, crossesChest))));
    if (crossesChest) onChest += sleeve;
    else back += sleeve;
    const palm = handMarkup(hand, skin, detail, p, cyber, animated ? `fa-${uid}` : '');
    const projected = poses[0][5];
    const moving = part => animated ? ` class="fa-${uid}-joint fa-${uid}-${side}-${part}"` : '';
    let sleeveArt = lowerSleeve(fore, p, skin, detail, outfit, hand);
    let wrist = joint(3, `<g data-hand="${hand}">${palm}</g>`);
    if (projected !== undefined) {
      sleeveArt = `<g transform="scale(1 ${projected / fore})"${moving('sleeve')}>${sleeveArt}</g>`;
      wrist = `<g transform="translate(0 ${-projected})"${moving('reach')}>${wrist}</g>`;
    } else {
      wrist = offset(0, -fore, wrist);
    }
    const forearm = offset(0, -upper, joint(2, sleeveArt + wrist));
    front += wrap('forearm', joint(0, shoulder(forearm)));
  }
  return {back, onChest, front};
}

// Runtime Agent Activities (`activity` config): live state overlay for humans and robots alike.
// Pure 2+4-A outlineless flat-chibi design: natural unbroken bust anatomy + expressive posture/face + crisp scene props.
// Motion timing is deterministically varied per seed so a wall of avatars never breathes or blinks in lockstep.

const ACTIVITIES=[
 {id:'idle',name:'日常待机',short:'待机'},
 {id:'working',name:'专注工作',short:'工作'},
 {id:'thinking',name:'深度思考',short:'思考'},
 {id:'idea',name:'灵光一闪',short:'灵感'},
 {id:'celebrate',name:'庆祝完成',short:'庆祝'},
 {id:'help',name:'需要协助',short:'求助'},
 {id:'resting',name:'小憩充电',short:'小憩'},
];
const IDS=ACTIVITIES.map(a=>a.id);
const resolveActivity=a=>IDS.includes(a)?a:'idle';

// How an avatar rests: humans sleep or enjoy a warm coffee (seed picks unless `rest` is given); robots & androids charge.
const REST_STYLES=[{id:'sleep',name:'睡眠小憩'},{id:'coffee',name:'咖啡时光'},{id:'charge',name:'磁吸快充'}];
function restStyleFor(seed,form,rest){
 if(form>0)return 'charge';
 if(rest==='sleep'||rest==='coffee')return rest;
 return seededRng('fuli-rest:',String(seed))()<.5?'sleep':'coffee';
}

// eyes / mouth / pose indices from face.js; robots read the same traits as moods.
const ACTIVITY_FACE={
 working:{eyes:7,mouth:1},
 thinking:{eyes:1,mouth:5,pose:2},
 idea:{eyes:6,mouth:4},
 celebrate:{eyes:3,mouth:3},
 help:{eyes:2,mouth:2,pose:1},
 resting:{eyes:5,mouth:0,pose:1},
 coffee:{eyes:5,mouth:2,pose:0},
};

// Activities with a badge/cloud in the top-right corner (shifts the floating cyber drone to the left so they never collide).
const activityUsesCorner=(a,rest)=>a==='thinking'||a==='idea'||a==='help'||a==='celebrate'||(a==='resting'&&rest!=='coffee');

const r2=n=>Math.round(n*100)/100;

function motionProfile(seed){
 const r=seededRng('fuli-motion:',String(seed));
 const k=(a,b)=>r2(a+(b-a)*r());
 const m={
  float:k(3.0,4.8),floatAmp:k(2.4,4.2),
  sway:k(3.8,6.6),swayDeg:k(.6,1.6),
  blink:k(3.2,6.6),blinkAt:Math.round(k(56,82)),double:r()<.35,
  pulse:k(1.6,2.9),hover:k(2.1,3.4),look:k(5.4,8.8),wig:k(3.4,5.8),
 };
 for(const key of ['float','sway','blink','pulse','hover','look','wig'])m[key+'Delay']=r2(-r()*m[key]);
 return m;
}

// Per-activity body (float) and head keyframes; idle keeps the classic gentle breathing sway.
function bodyMotion(act,m){
 if(act==='working')return {
  float:['0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2px)}',r2(m.float*.65)],
  head:['0%,100%{transform:translateY(0) rotate(0)}32%{transform:translateY(1.5px) rotate(-.7deg)}66%{transform:translateY(.5px) rotate(.6deg)}',r2(1.35+m.swayDeg*.25)],
 };
 if(act==='thinking')return {
  float:[`0%,100%{transform:translateY(0)}50%{transform:translateY(-${r2(m.floatAmp*.5)}px)}`,r2(m.float*1.3)],
  head:['0%,100%{transform:rotate(0)}42%,64%{transform:rotate(2.3deg)}',r2(m.sway*1.15)],
 };
 if(act==='idea')return {
  float:['0%,58%,100%{transform:translateY(0)}68%{transform:translateY(-3.8px)}80%{transform:translateY(0)}',r2(2.5+m.swayDeg*.35)],
  head:['0%,58%,100%{transform:translateY(0) rotate(0)}68%{transform:translateY(-3.6px) rotate(-1.2deg)}78%{transform:translateY(0) rotate(.5deg)}86%{transform:translateY(-1.2px) rotate(0)}',r2(2.5+m.swayDeg*.35)],
 };
 if(act==='celebrate')return {
  float:['0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-3.6px) rotate(1.2deg)}',r2(1.6+m.swayDeg*.2)],
  head:['0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}',r2(1.6+m.swayDeg*.2)],
 };
 if(act==='help')return {
  float:[`0%,100%{transform:translateY(0)}50%{transform:translateY(-${r2(m.floatAmp*.55)}px)}`,m.float],
  head:['0%,100%{transform:rotate(0)}45%,65%{transform:rotate(-2.4deg)}',r2(3.0+m.swayDeg*.4)],
 };
 if(act==='resting')return {
  float:['0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}',r2(m.float*1.7)],
  head:['0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(-2.2deg) translateY(1.6px)}',r2(m.sway*1.45)],
 };
 return {
  float:[`0%,100%{transform:translateY(0)}50%{transform:translateY(-${m.floatAmp}px)}`,m.float],
  head:[`0%,100%{transform:rotate(-${m.swayDeg}deg)}50%{transform:rotate(${m.swayDeg}deg)}`,m.sway],
 };
}

const PROP_KEYS={
 working:[
  ['0%{transform:translateY(5px);opacity:0}22%{opacity:.96}82%{opacity:.92}100%{transform:translateY(-16px);opacity:0}',2.6],
  ['0%,100%{opacity:.16}50%{opacity:.28}',1.8],
 ],
 thinking:[
  ['0%,100%{opacity:.26;transform:scale(.88)}40%{opacity:1;transform:scale(1.08)}',1.5],
  ['0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}',3.1],
 ],
 idea:[
  ['0%,100%{transform:scale(1)}12%{transform:scale(1.13)}24%{transform:scale(.97)}36%{transform:scale(1)}',2.7],
  ['0%,100%{opacity:.95}50%{opacity:.32}',1.5],
  ['0%,100%{transform:scale(.55) rotate(0);opacity:.35}50%{transform:scale(1.12) rotate(45deg);opacity:1}',2.0],
 ],
 celebrate:[
  ['0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3.5px) scale(1.04)}',1.9],
  ['0%,100%{transform:scale(1)}20%{transform:scale(1.12)}40%{transform:scale(1)}',2.2],
  ['0%,100%{transform:scale(.6);opacity:.35}50%{transform:scale(1.15);opacity:1}',1.7],
 ],
 help:[
  ['0%,52%,100%{transform:rotate(0) translateY(0)}60%{transform:rotate(-6deg) translateY(-2px)}68%{transform:rotate(5deg) translateY(-2px)}76%{transform:rotate(-3deg)}84%{transform:rotate(0)}',2.4],
  ['0%{transform:translateY(-2px);opacity:0}22%{opacity:.95}78%{transform:translateY(5px);opacity:.9}100%{transform:translateY(7px);opacity:0}',2.3],
 ],
 'resting-sleep':[
  ['0%{transform:translate(0,4px) scale(.75);opacity:0}28%{opacity:.95}100%{transform:translate(6px,-11px) scale(1.05);opacity:0}',3.4],
  ['0%,100%{transform:scale(.55)}50%{transform:scale(1.08)}',3.4],
 ],
 'resting-coffee':[
  ['0%{transform:translateY(4px);opacity:0}30%{opacity:.85}100%{transform:translateY(-13px);opacity:0}',2.7],
 ],
 'resting-charge':[
  ['0%,14%{opacity:.22}34%,86%{opacity:1}100%{opacity:.22}',2.3],
  ['0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.28);opacity:.45}',1.4],
 ],
};

// Body counterweight and head accents follow the same beat as the hands.
const GESTURE_BODY={
 help:[
  '0%,100%{transform:rotate(0)}34%,69%{transform:rotate(1.1deg)}',
  '0%,100%{transform:rotate(0)}38%,64%{transform:rotate(1.8deg)}',
 ],
 idea:[
  '0%,21%,100%{transform:translateY(0)}31%{transform:translateY(1.4px)}46%{transform:translateY(-1.8px)}60%,74%{transform:translateY(-.8px)}',
  '0%,21%,100%{transform:rotate(0)}32%{transform:rotate(.9deg)}48%,72%{transform:rotate(-1.5deg)}',
 ],
 celebrate:[
  '0%,100%{transform:translateY(0) rotate(0)}17%{transform:translateY(2.2px) rotate(1deg)}39%{transform:translateY(-2.5px) rotate(-1.5deg)}60%{transform:translateY(-1px) rotate(-.8deg)}85%{transform:translateY(.4px) rotate(0)}',
  '0%,100%{transform:rotate(0)}21%{transform:rotate(1.4deg)}43%{transform:rotate(-1.8deg)}67%{transform:rotate(-.6deg)}',
 ],
 thinking:[
  '0%,100%{transform:translateY(0)}57%,74%{transform:translateY(-1.1px)}',
  '0%,29%,100%{transform:translate(.4px,.6px) rotate(1.3deg)}57%,75%{transform:translate(1.2px,1.8px) rotate(3deg)}',
 ],
 working:[
  '0%,100%{transform:translateY(0)}45%{transform:translateY(-.55px)}',
  '0%,100%{transform:rotate(0)}39%{transform:rotate(.6deg)}74%{transform:rotate(-.35deg)}',
 ],
 coffee:[
  '0%,22%,100%{transform:rotate(0)}47%,68%{transform:rotate(.8deg)}92%{transform:rotate(0)}',
  '0%,22%,100%{transform:translate(0,0) rotate(0)}47%,65%{transform:translate(2px,2.7px) rotate(2.1deg)}73%{transform:translate(2px,2.5px) rotate(1.5deg)}92%{transform:translate(0,0) rotate(0)}',
 ],
};

// Builds the scoped <style> block. `robot` adds look-around and ear / antenna twitches.
function animationStyle(uid,robot,m,act,rest='',gesture){
 const kf=(n,body)=>`@keyframes fa-${n}-${uid}{${body}}`;
 const run=(n,dur,delay)=>`animation:fa-${n}-${uid} ${dur}s ease-in-out ${delay}s infinite`;
 const duration=gesture?r2(gesture.seconds*(.92+.05*(m.float-3))):0;
 const coordinated=gesture&&GESTURE_BODY[act==='resting'?rest:act];
 const bm=coordinated?{float:[coordinated[0],duration],head:[coordinated[1],duration]}:bodyMotion(act,m);
 const a=m.blinkAt;
 const blink=act==='resting'&&rest!=='coffee'?'0%,100%{transform:scaleY(1)}':
  `0%,${a}%,${a+6}%,${m.double?`${a+9}%,${a+15}%,`:''}100%{transform:scaleY(1)}${a+3}%{transform:scaleY(.08)}`+(m.double?`${a+12}%{transform:scaleY(.08)}`:'');
 const classes=['float','head','eyes','pulse','hover'];
 let s=kf('f',bm.float[0])+kf('h',bm.head[0])+kf('b',blink)+
  kf('p','0%,100%{opacity:1}50%{opacity:.38}')+kf('v','0%,100%{transform:translateY(0)}50%{transform:translateY(-4.4px)}')+
  `.fa-${uid}-float{transform-origin:128px 256px;${run('f',bm.float[1],m.floatDelay)}}`+
  `.fa-${uid}-head{transform-origin:128px 172px;${run('h',bm.head[1],gesture?m.floatDelay:m.swayDelay)}}`+
  `.fa-${uid}-eyes{transform-origin:128px 120px;${run('b',m.blink,m.blinkDelay)}}`+
  `.fa-${uid}-pulse{${run('p',m.pulse,m.pulseDelay)}}`+
  `.fa-${uid}-hover{${run('v',m.hover,m.hoverDelay)}}`;
 if(robot){
  s+=kf('l','0%,38%,100%{transform:translateX(0)}46%,60%{transform:translateX(-3px)}68%,84%{transform:translateX(3px)}')+
   kf('w','0%,78%,100%{transform:rotate(0)}84%{transform:rotate(-9deg)}90%{transform:rotate(6deg)}95%{transform:rotate(-2deg)}')+
   `.fa-${uid}-look{${run('l',m.look,m.lookDelay)}}.fa-${uid}-wig{${run('w',m.wig,m.wigDelay)}}`;
  classes.push('look','wig');
 }
 if(gesture){
  s+=gestureStyle(gesture,uid,duration,m.floatDelay);
  classes.push('joint');
  if(rest==='coffee'){
   s+=kf('steam','0%,23%,94%,100%{opacity:.65}42%,75%{opacity:0}')+`.fa-${uid}-steam{${run('steam',duration,m.floatDelay)}}`;
   s+=kf('sip-gaze','0%,38%,78%,100%{transform:translateY(0) scaleY(1)}44%,72%{transform:translateY(2px) scaleY(.1)}')+
    `.fa-${uid}-sip-gaze{transform-origin:128px 123px;${run('sip-gaze',duration,m.floatDelay)}}`;
   // Swap to the closed lid only once the open eye has narrowed to a line.
   const swap=(name,open,shut)=>kf(name,`0%,72%,100%{opacity:${open}}44%{opacity:${shut}}`)+
    `.fa-${uid}-${name}{animation:fa-${name}-${uid} ${duration}s steps(1,end) ${m.floatDelay}s infinite}`;
   s+=swap('sip-open',1,0)+swap('sip-closed',0,1);
   classes.push('steam','sip-gaze','sip-open','sip-closed');
  }
  if(act==='celebrate'){
   s+=kf('paper','0%,24%{opacity:0;transform:translateY(-8px) rotate(0)}39%{opacity:1}70%{opacity:1}92%,100%{opacity:0;transform:translate(var(--drift),18px) rotate(var(--turn))}')+
    `.fa-${uid}-paper{transform-box:fill-box;transform-origin:center;animation:fa-paper-${uid} ${duration}s linear calc(${m.floatDelay}s + var(--lag)) infinite}`;
   classes.push('paper');
  }
 }
 (PROP_KEYS[act==='resting'?'resting-'+rest:act]||[]).forEach(([body,dur],i)=>{
  const n='a'+(i+1);
  if(gesture&&act==='celebrate'&&i===0)return;
  const accent=gesture&&i===0&&act==='idea'?'0%,31%,100%{transform:scale(1)}46%{transform:scale(1.13)}57%{transform:scale(.98)}68%{transform:scale(1)}':'';
  s+=kf(n,accent||body)+`.fa-${uid}-${n}{transform-box:fill-box;transform-origin:center;${run(n,accent?duration:dur,accent?m.floatDelay:0)}}`;
  classes.push(n);
 });
 return `<style>${s}@media(prefers-reduced-motion:reduce){${classes.map(c=>`.fa-${uid}-${c}`).join(',')}{animation:none}}</style>`;
}

// Foreground props sit in front of the hands, including the near side of the laptop.
const SHADOW='#2C364C';
const CONFETTI=['#FF8FA3','#FFC857','#5EC4E8','#6FD6A6','#B59BF5'];

const zPath=(cx,cy,s)=>`M${cx-s} ${cy-s}H${cx+s}L${cx-s} ${cy+s}H${cx+s}`;
const star4=(x,y,r,col)=>fill(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,col);

// Returns {head, front}: `head` moves with head tilt/sway, `front` renders crisp foreground scene props.
function activityMarkup(act,{uid,lod,animated,cyber,neon,neon2,rest,human}){
 const out={head:'',behindHands:'',front:''};
 if(act==='idle')return out;
 const c=n=>animated?` class="fa-${uid}-a${n}"`:'';
 const d=(n,delay)=>animated?` class="fa-${uid}-a${n}" style="animation-delay:${delay}s"`:'';
 const o=(n,origin)=>animated?` class="fa-${uid}-a${n}" style="transform-origin:${origin}"`:'';
 const detail=lod<2;
 const cardFill=cyber?'#1C2538':'#FFFFFF';
 const cardInk=cyber?neon:'#3B485E';
 const accent2=cyber?(neon2||neon):'#2F9E77';

 if(act==='working'){
  // Sleek unibody desk laptop + soft upward screen illumination + floating code/terminal pills!
  const lid=cyber?'#1F283B':'#444F62',rim=cyber?mix(neon,'#2D3A52',.55):'#627086',logo=cyber?neon:'#8CE0B8';
  const glowCol=cyber?neon:'#9BE7CC';
  const x=human?88:76,top=human?228:206;
  const glowId=`fa-light-${uid}`;
  out.behindHands=`<defs><linearGradient id="${glowId}" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${glowCol}" stop-opacity="0"/><stop offset="1" stop-color="${glowCol}"/></linearGradient></defs>`+
   `<path${c(2)} d="M${x+5} ${top}L64 166H192L${251-x} ${top}Z" fill="url(#${glowId})" opacity=".18"/>`;
  if(human){
   out.behindHands+=fill('M82 224Q83 222 86 222H170Q173 222 174 224L182 239H74Z',rim)+
    (detail?stroke('M86 226H94M99 226H106M150 226H157M162 226H170M82 231H90M166 231H174',lid,2.2):'');
  }
  let s=`<rect x="${x}" y="${top}" width="${256-2*x}" height="62" rx="8" fill="${lid}"/>`+
   `<rect x="${x+2}" y="${top+1.5}" width="${252-2*x}" height="3" rx="1.5" fill="${rim}"/>`+
   `<circle cx="128" cy="${human?246:230}" r="7" fill="${logo}" opacity=".22"/>`+
   `<circle cx="128" cy="${human?246:230}" r="4.5" fill="${logo}"/>`;
  if(detail){
   // Left floating code chip `</>` + right floating terminal chip `>_`
   const chipL=`<rect x="34" y="182" width="32" height="21" rx="7" fill="${SHADOW}" opacity=".12" transform="translate(0 2)"/>`+
    `<rect x="34" y="182" width="32" height="21" rx="7" fill="${cardFill}"/>`+
    stroke('M45.5 189.5L42 192.5L45.5 195.5M54.5 189.5L58 192.5L54.5 195.5M51.2 188.5L48.8 196.5',cardInk,1.9);
   const chipR=`<rect x="190" y="174" width="32" height="21" rx="7" fill="${SHADOW}" opacity=".12" transform="translate(0 2)"/>`+
    `<rect x="190" y="174" width="32" height="21" rx="7" fill="${cardFill}"/>`+
    stroke('M198.5 181.5L202.5 184.5L198.5 187.5M205.5 187.5H212.5',accent2,2.0);
   s+=`<g${d(1,0)}>${chipL}</g><g${d(1,-1.3)}>${chipR}</g>`;
  }
  out.front=s;
  return out;
 }

 if(act==='thinking'){
  // Thought cloud with trailing puffs and sequential ellipsis.
  const cloudD='M181 55C170 55 168 42 177 37C176 24 190 18 200 25C208 16 225 20 225 33C234 36 233 52 222 53C217 60 191 60 181 55Z';
  const puff=(x,y,r)=>
   `<circle cx="${x}" cy="${y+2}" r="${r}" fill="${SHADOW}" opacity=".12"/>`+
   `<circle cx="${x}" cy="${y}" r="${r}" fill="${cardFill}"/>`;
  out.front=`<g${c(2)}>`+
   fill(cloudD,SHADOW,' opacity=".14" transform="translate(1.5 2.5)"')+
   fill(cloudD,cardFill)+
   (cyber?stroke(cloudD,neon,1.5,' opacity=".55"'):'')+
   [192,202.5,213].map((x,i)=>`<circle${d(1,r2(-1.5+i*.28))} cx="${x}" cy="40" r="3.2" fill="${cardInk}"/>`).join('')+
   '</g>'+
   `<g${d(2,-.35)}>${puff(172,66,5.2)}</g>`+
   (detail?`<g${d(2,-.7)}>${puff(162,76,3.4)}</g>`:'');
  return out;
 }

 if(act==='idea'){
  // Warm glowing 2+4-A filament lightbulb + golden rays + crisp 4-point sparkles!
  const cx=203,cy=46;
  const glowCol=cyber?neon2||'#FFE066':'#FFE066';
  out.front=`<g${c(2)}><circle cx="${cx}" cy="${cy}" r="22" fill="${glowCol}" opacity=".32"/>`+
   (detail?stroke(`M${cx} 21V15M${cx+16} 30L${cx+21} 25M${cx-16} 30L${cx-21} 25M${cx+21} ${cy}H${cx+27}`,'#FFC93C',3.0):'')+
   '</g>'+
   `<g${c(1)}>`+
   fill(`M${cx-13.5} ${cy}A13.5 13.5 0 1 1 ${cx+13.5} ${cy}C${cx+13.5} ${cy+6.5} ${cx+8.5} ${cy+9.5} ${cx+7.2} ${cy+15.5}H${cx-7.2}C${cx-8.5} ${cy+9.5} ${cx-13.5} ${cy+6.5} ${cx-13.5} ${cy}Z`,'#FFD84D')+
   (detail?stroke(`M${cx-5} ${cy+4}L${cx-2.5} ${cy-1.5}L${cx} ${cy+3.5}L${cx+2.5} ${cy-1.5}L${cx+5} ${cy+4}`,'#D97706',1.7)+
    stroke(`M${cx-7.5} ${cy-5.5}C${cx-5.5} ${cy-9} ${cx-2} ${cy-10.5} ${cx+.5} ${cy-10.5}`,'#FFFFFF',2.3,' opacity=".88"'):'')+
   `<rect x="${cx-7}" y="${cy+15.5}" width="14" height="4.5" rx="2" fill="#B8C2CE"/>`+
   `<rect x="${cx-5.8}" y="${cy+20}" width="11.6" height="3.8" rx="1.8" fill="#8C98A8"/>`+
   `<rect x="${cx-3.4}" y="${cy+23.8}" width="6.8" height="2.8" rx="1.4" fill="#687486"/>`+
   '</g>'+
   (detail?`<g${c(3)}>${star4(170,38,7.5,'#FFF3B0')}</g><g${d(3,-.9)}>${star4(52,66,6.5,'#FFD84D')}</g>`:'');
  return out;
 }

 if(act==='celebrate'){
  // Festive 2+4-A confetti ribbons, curling streamers, stars & top-right completion badge!
  const bit=(x,y,k,ci,rot=0)=>{
   const col=CONFETTI[ci];
   if(k==='c')return `<circle cx="${x}" cy="${y}" r="3.2" fill="${col}"/>`;
   if(k==='w')return stroke(`M${x-5.5} ${y}C${x-2.5} ${y-4.5} ${x+2.5} ${y+4.5} ${x+5.5} ${y}`,col,3.0);
   return `<rect x="${x-5}" y="${y-2.2}" width="10" height="4.4" rx="2.2" fill="${col}" transform="rotate(${rot} ${x} ${y})"/>`;
  };
  const leftBits=[[38,44,'w',0],[58,26,'r',1,-28],[32,74,'r',2,34],[54,60,'c',3],[42,98,'w',4]];
  const rightBits=[[174,26,'r',3,26],[222,74,'w',1],[214,98,'r',0,-32],[182,66,'c',2]];
  const badgeCol=cyber?neon:'#34B27B';
  const badge=`<g${c(2)}>`+
   `<circle cx="204" cy="44" r="15.5" fill="${SHADOW}" opacity=".14" transform="translate(1 2)"/>`+
   `<circle cx="204" cy="44" r="15.5" fill="${badgeCol}"/>`+
   stroke('M197.5 44.5L202 49L211 39.5',cyber?'#0F172A':'#FFFFFF',3.2)+
   '</g>';
  const pieces=[...leftBits,...rightBits].filter((_,i)=>detail||i%2===0);
  out.front=`<g${human?'':c(1)}>`+pieces.map(([x,y,k,ci,rot],i)=>{
   const piece=bit(x,y,k,ci,rot);
   if(!human||!animated)return piece;
   const dir=x<128?-1:1;
   return `<g class="fa-${uid}-paper" style="--drift:${dir*(3+i%4)}px;--turn:${dir*(24+i*5)}deg;--lag:${r2(i%3*.09)}s">${piece}</g>`;
  }).join('')+
   '</g>'+badge+
   (detail?`<g${c(3)}>${star4(70,42,6,'#FFD166')}</g><g${d(3,-.8)}>${star4(226,52,5.5,'#FFE066')}</g>`:'');
  return out;
 }

 if(act==='help'){
  // Crisp coral-orange callout speech bubble (`?`) at top-right + sky-blue earnest sweat-drop on left temple!
  const bubbleCol='#FF7849';
  out.front=`<g${c(1)}>`+
   `<rect x="181" y="29" width="44" height="36" rx="15" fill="${SHADOW}" opacity=".14" transform="translate(1.5 2.5)"/>`+
   `<rect x="181" y="29" width="44" height="36" rx="15" fill="${bubbleCol}"/>`+
   fill('M191 61L181 74L202 63Z',bubbleCol)+
   stroke('M197.5 41C197.5 35.5 209.5 35.5 209.5 41.2C209.5 45.5 203.2 45.5 203.2 50.5','#FFFFFF',3.5)+
   '<circle cx="203.2" cy="56.5" r="2.3" fill="#FFFFFF"/></g>';
  out.head=`<g${human?' transform="translate(256 0) scale(-1 1)"':''}><g${c(2)}>`+
   fill('M72 84C72 84 65 94 65 98.5A7 7 0 0 0 79 98.5C79 94 72 84 72 84Z','#7CC8FF')+
   (detail?stroke('M69.2 96.5C69.2 98.8 70.3 100.3 71.8 101','#FFFFFF',1.7,' opacity=".9"'):'')+
   '</g></g>';
  return out;
 }

 if(rest==='coffee')return out; // The cup and steam travel with the gripping hand.

 if(rest==='charge'){
  // Battery HUD pill filling cell by cell + sleek magnetic MagSafe-style charging coupler on torso!
  const cell=cyber?neon:'#34B27B',shell=cyber?'#1A2334':'#FFFFFF';
  const borderCol=cyber?mix(neon,'#475569',.45):'#3B485E';
  out.front=`<rect x="183" y="34" width="38" height="23" rx="6" fill="${SHADOW}" opacity=".14" transform="translate(1 2)"/>`+
   `<rect x="183" y="34" width="38" height="23" rx="6" fill="${shell}" stroke="${borderCol}" stroke-width="2.4"/>`+
   `<rect x="222" y="41" width="3.8" height="9" rx="1.6" fill="${borderCol}"/>`+
   [187.5,197.5,207.5].map((x,i)=>`<rect${d(1,r2(i*.35))} x="${x}" y="38.5" width="8" height="14" rx="1.8" fill="${cell}"/>`).join('')+
   fill('M204 36L195.5 46.5H202L199 54.5L208.5 43H202Z','#FFD84D',` stroke="${borderCol}" stroke-width="1.3" stroke-linejoin="round"`)+
   stroke('M14 256C30 230 56 228 75 239',borderCol,4.2)+
   `<rect x="70" y="234" width="14" height="10" rx="3.5" fill="#CBD5E1" transform="rotate(28 77 239)"/>`+
   `<circle${c(2)} cx="84" cy="243" r="4" fill="${cell}"/>`;
  return out;
 }

 // resting: sleep — peaceful floating Zzz glyphs + gentle manga sleep bubble!
 out.front=[[181,84,4.8],[198,62,6.8],[216,40,8.6]].map(([x,y,s],i)=>
  `<g${d(1,r2(-i*1.12))}>${stroke(zPath(x,y,s),cardInk,r2(1.7+s*.26))}</g>`).join('');
 if(human&&detail){
  out.head=`<g${o(2,'0% 100%')}><circle cx="140" cy="145" r="7.2" fill="#CFEFFF" opacity=".78"/>`+
   `<circle cx="137.5" cy="142.5" r="2.1" fill="#FFFFFF"/></g>`;
 }
 return out;
}

// 2+4-A Outlineless Flat-Chibi SVG Renderer with Cyberpunk Switch, 7 Robot Forms, Region Demographics & SVG Animations!

const RENDER_VERSION='1';

const OPTIONS=Object.freeze({
 form:FORMS.length,
 palette:PALETTES.length,
 skin:SKINS.length,
 eyeColor:EYE_COLORS.length,
 hairColor:HAIR_COLORS.length,
 hair:HAIRSTYLES.length,
 pose:POSES.length,
 eyes:EYES.length,
 brows:BROWS.length,
 mouth:MOUTHS.length,
 outfit:OUTFITS.length,
 outfitColor:CLOTH_COLORS.length,
 outfitAccent:CLOTH_COLORS.length,
 accessory:ACCESSORIES.length,
 cyber:CYBER_MODS.length,
 egg:EGGS.length,
});

// OPTIONS bounds stable trait IDs. Only selectable entries count as combinations.
const COMBINATIONS=Object.values({...OPTIONS,accessory:Object.keys(ACCESSORIES).length,cyber:Object.keys(CYBER_MODS).length}).reduce((a,n)=>a*n,1);

function renderTraits(seed='fuli',overrides={},opts={}){
 const s=String(seed);
 const sLower=s.toLowerCase();
 const random=seededRng('fuli-24a:',s);
 const o=overrides&&typeof overrides==='object'?overrides:{};
 const cfg=opts&&typeof opts==='object'?opts:{};
 const reg=resolveRegion(cfg.region||o.region);
 const cyberMode=Boolean(cfg.cyberpunk)||(sLower==='fuli-cyber');
 const allowEggs=cfg.allowEggs!==false;
 const t={};
 const pick=(key,sample)=>{const v=o[key];return Number.isInteger(v)&&v>=0&&v<OPTIONS[key]?v:sample;};

 t.palette=pick('palette',Math.floor(random()*OPTIONS.palette));
 t.skin=pick('skin',weighted(reg.skin,random()));
 t.eyeColor=pick('eyeColor',weighted(reg.eyeColor,random()));
 t.hairColor=pick('hairColor',weighted(cyberMode?CYBER_HAIR_WEIGHTS:reg.hairColor,random()));
 t.hair=pick('hair',weighted(HAIR_WEIGHTS,random()));
 t.pose=pick('pose',weighted(POSE_WEIGHTS,random()));
 t.eyes=pick('eyes',weighted(EYE_WEIGHTS,random()));
 t.brows=pick('brows',weighted(BROW_WEIGHTS,random()));
 t.mouth=pick('mouth',weighted(MOUTH_WEIGHTS,random()));

 const rawOutfit=Math.floor(random()*OPTIONS.outfit);
 // In cyberpunk mode, nudge toward techwear/bomber/windbreaker more often when not overridden
 const cyberOutfit=rawOutfit<4&&random()<0.45?10:rawOutfit;
 t.outfit=pick('outfit',cyberMode?cyberOutfit:rawOutfit);

 const [main,accent]=OUTFIT_COMBOS[Math.floor(random()*OUTFIT_COMBOS.length)];
 t.outfitColor=pick('outfitColor',cyberMode&&random()<0.45?12:main);
 t.outfitAccent=pick('outfitAccent',accent);
 const accessory=pick('accessory',weighted(cyberMode?CYBER_ACCESSORY_WEIGHTS:ACCESSORY_WEIGHTS,random()));
 t.accessory=ACCESSORIES[accessory]?accessory:0;

 const formSample=NAMED_FORM_SEEDS[sLower]??weighted(cyberMode?FORM_WEIGHTS_CYBER:FORM_WEIGHTS_NORMAL,random());
 t.form=pick('form',formSample);

 const cyberSample=weighted(cyberMode?CYBER_WEIGHTS_ON:CYBER_WEIGHTS_OFF,random());
 const cyber=pick('cyber',cyberSample);
 t.cyber=CYBER_MODS[cyber]?cyber:0;

 const eggSample=NAMED_EGG_SEEDS[sLower]??((allowEggs&&t.form===0)?weighted(EGG_WEIGHTS,random()):0);
 t.egg=pick('egg',eggSample);

 // Activities set the expression after sampling, so every other trait stays the same.
 const activity=resolveActivity(cfg.activity);
 const coffee=activity==='resting'&&restStyleFor(seed,t.form,cfg.rest)==='coffee';
 const af=ACTIVITY_FACE[coffee?'coffee':activity];
 if(af)for(const k of ['eyes','mouth','pose'])if(af[k]!==undefined&&pick(k,-1)===-1)t[k]=af[k];
 return t;
}

function renderAvatar(seed='fuli',config={}){
 const c=config&&typeof config==='object'?config:{};
 const cyberMode=Boolean(c.cyberpunk)||(String(seed).toLowerCase()==='fuli-cyber');
 const animated=Boolean(c.animated);
 const act=resolveActivity(c.activity);
 const t=renderTraits(seed,c.traits,{region:c.region,allowEggs:c.allowEggs,cyberpunk:cyberMode,activity:act,rest:c.rest});
 const activeCyber=cyberMode||t.cyber>0;

 const size=Number.isInteger(c.size)&&c.size>=16&&c.size<=4096?c.size:256;
 const lod=size<=48?2:size<=96?1:0;
 const rounded=c.rounded!==false,rx=rounded?36:0;
 const uid=shortHash(`${seed}:${t.form}:${t.hair}:${t.eyes}:${t.skin}:${t.palette}:${cyberMode?1:0}:${act}:${c.rest||''}`);

 const pal=cyberMode?CYBER_PALETTES[t.palette]:PALETTES[t.palette];
 const cp=CYBER_PALETTES[t.palette];
 const neon=cp.neon,neon2=cp.neon2;
 const chassis=ROBOT_CHASSIS[(t.palette+t.outfitColor)%ROBOT_CHASSIS.length];
 const effectiveChassis=cyberMode?{...chassis,led:neon}:chassis;

 const isHumanLike=formUsesHumanHead(t.form);
 const isPodRobot=t.form>0&&!isHumanLike;
 const effectiveEgg=isPodRobot?0:t.egg;

 const shirtHex=effectiveEgg===3?'#EDF2F7':(isPodRobot?effectiveChassis.shell:CLOTH_COLORS[t.outfitColor].hex);
 const accentHex=cyberMode?neon:CLOTH_COLORS[t.outfitAccent].hex;
 const p={bg:pal.bg,shirt:shirtHex,accent:accentHex,neon,neon2};

 const skin=t.form===3?androidSkinFor(effectiveChassis):SKINS[t.skin];
 const ec=EYE_COLORS[t.eyeColor],hair=HAIR_COLORS[t.hairColor],style=HAIRSTYLES[t.hair];
 const pose=POSES[t.pose];
 const rest=act==='resting'?restStyleFor(seed,t.form,c.rest):'';
 const gesture=isHumanLike?gestureFor(act,rest):undefined;
 const arms=gesture?gestureLayers(gesture,{uid,animated,lod,p,skin,outfit:t.outfit,cyber:cyberMode}):null;
 const props=activityMarkup(act,{uid,lod,animated,cyber:cyberMode,neon,neon2,rest,human:isHumanLike});
 // Corner props (bubble, bulb, Zzz) take the top-right, so the floating drone moves left.
 const droneLeft=activityUsesCorner(act,rest);
 const restEyes=c.traits?.eyes===t.eyes?'':rest;
 const sipMouth=rest==='coffee'&&c.traits?.mouth!==t.mouth;

 const floatCls=animated?`fa-${uid}-float`:'';
 const headAnimCls=animated?`fa-${uid}-head`:'';
 const eyeCls=animated?`fa-${uid}-eyes`:'';
 const pulseCls=animated?`fa-${uid}-pulse`:'';
 const hoverCls=animated?`fa-${uid}-hover`:'';

 const eggLayer=eggMarkup(effectiveEgg,p,lod,hoverCls);
 const hat=isHat(t.accessory)||eggHidesHairHat(effectiveEgg);
 const clipId=`fuli-av-${uid}-${rounded?'r':'s'}`;

 const bgFill=c.transparent?'none':(eggLayer.bgOverride||pal.bg);
 const headTransform=pose.tilt?` transform="rotate(${pose.tilt} 128 172)"`:'';
 const headOpen=`<g data-part="head"${headTransform}>`+(headAnimCls?`<g class="${headAnimCls}">`:'');
 const headClose=(headAnimCls?'</g>':'')+'</g>';

 const acc=((effectiveEgg&&eggHidesHairHat(effectiveEgg)&&isHat(t.accessory))||(isPodRobot&&!robotAllowsAccessory(t.form,t.accessory)))
  ?{neck:'',front:''}
  :accessoryMarkup(t,p,style,lod,activeCyber,pulseCls,isPodRobot);

 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256" role="img" aria-label="Generated FULI avatar">`;
 s+=`<defs><clipPath id="${clipId}"><rect width="256" height="256" rx="${rx}"/></clipPath></defs>`;
 if(animated)s+=animationStyle(uid,isPodRobot,motionProfile(seed),act,rest,gesture);
 s+=`<rect width="256" height="256" rx="${rx}" fill="${bgFill}"/>`;
 s+=`<g data-part="portrait" clip-path="url(#${clipId})">`;
 if(!c.transparent){
  if(cyberMode)s+=cyberBackdropMarkup(cp,lod,pulseCls,hoverCls);
  if(eggLayer.backdrop)s+=eggLayer.backdrop;
 }

 s+='<g transform="translate(128 256) scale(1.055) translate(-128 -256)">';
 if(floatCls)s+=`<g class="${floatCls}">`;

 if(isHumanLike){
  const cyberClip=(t.form===3?androidSeamsMarkup(effectiveChassis,lod):'')+cyberFaceClipMarkup(t.cyber,neon,neon2,lod,pulseCls);
  const {face,brows}=faceMarkup(t,skin,ec,hair,style,hat,lod,uid,activeCyber||t.form===3,eyeCls,cyberClip,restEyes,sipMouth);

  s+=headOpen;
  if(eggLayer.headBack)s+=eggLayer.headBack;
  if(effectiveEgg!==1)s+='<g data-part="hair-back">'+hairBackMarkup(style,hair,p.accent,hat,lod)+'</g>';
  s+=headClose;

  if(arms)s+=arms.back;
  s+='<g data-part="neck">'+(t.form===3?robotNeckMarkup(effectiveChassis):neckMarkup(skin,activeCyber))+'</g>';
  s+=`<g data-part="outfit" data-style="${t.outfit}">`+outfitMarkup(t,p,lod,uid,activeCyber,pulseCls,gesture?.arms,arms?.onChest)+(t.form===3?robotBodyBadgeMarkup(3,effectiveChassis,lod,pulseCls):'')+eggLayer.bodyOverlay+'</g>';
  s+=acc.neck;

  s+=headOpen;
  if(effectiveEgg!==1&&(style.ears||style.rightEarOnly)&&t.form===3){
   s+='<g data-part="ears">'+androidEarsMarkup(t,effectiveChassis,lod,style.rightEarOnly,pulseCls)+'</g>';
  }else if(effectiveEgg!==1&&(style.ears||style.rightEarOnly)){
   if(style.rightEarOnly){
    s+=`<g data-part="ears"><ellipse cx="184" cy="129" rx="13" ry="13.5" fill="${skin.base}"/>${lod<2?`<ellipse cx="185.5" cy="129.5" rx="6.2" ry="7.2" fill="${skin.shade}"/>`:''}</g>`;
   }else{
    s+='<g data-part="ears">'+earsMarkup(skin,lod)+'</g>';
   }
  }
  s+='<g data-part="face">'+face+'</g>';
  if(effectiveEgg!==1)s+='<g data-part="hair-front">'+hairFrontMarkup(t.hair,style,hair,p.accent,hat,lod,uid,cyberMode?neon:'')+'</g>';
  s+='<g data-part="brows">'+brows+'</g>';
  if(t.form===3&&(effectiveEgg===1||!(style.ears||style.rightEarOnly)))s+='<g data-part="android">'+androidOverMarkup(t,effectiveChassis,lod,pulseCls)+'</g>';
  if(t.cyber)s+=`<g data-part="cyber" data-cyber="${t.cyber}">${cyberOverMarkup(t.cyber,neon,neon2,lod,pulseCls,hoverCls,droneLeft)}</g>`;
  if(eggLayer.headFront)s+=`<g data-part="egg" data-egg="${effectiveEgg}">${eggLayer.headFront}</g>`;
  s+=acc.front+props.head+headClose;
 }else{
  // Dedicated chassis per robot: own silhouette, own body and own expression language.
  const paint=cyberMode?neon2:robotPaint(CLOTH_COLORS[t.outfitColor].hex,effectiveChassis);
  const anim={eyes:eyeCls,pulse:pulseCls,hover:hoverCls,look:animated?`fa-${uid}-look`:'',wig:animated?`fa-${uid}-wig`:''};
  s+='<g data-part="neck">'+robotNeckMarkup(effectiveChassis,t.form,pulseCls)+'</g>';
  s+=`<g data-part="outfit" data-style="${t.outfit}">`+robotBodyMarkup(t.form,effectiveChassis,paint,lod,pulseCls)+'</g>';
  s+=acc.neck;
  s+=headOpen;
  s+=`<g data-part="robot-head" data-form="${t.form}" data-mood="${robotMood(t)}">`+robotHeadMarkup(t,effectiveChassis,paint,lod,anim,uid)+'</g>';
  // The HUD monocle is sized for human eyes; robots already wear their own optics.
  if(t.cyber&&t.cyber!==3)s+=`<g data-part="cyber" data-cyber="${t.cyber}">${cyberOverMarkup(t.cyber,neon,neon2,lod,pulseCls,hoverCls,droneLeft)}</g>`;
  s+=acc.front+props.head+headClose;
 }

 if(arms||props.front)s+=`<g data-part="activity" data-activity="${act}"${rest?` data-rest="${rest}"`:''}>${props.behindHands}${arms?.front||''}${props.front}</g>`;
 if(floatCls)s+='</g>';
 s+='</g></g></svg>';
 return s;
}

// Friendly character names, deterministic from the seed, with optional region demographic weighting.

const NAME_LISTS={
 es:{given:['Lucía','Mateo','Valentina','Joaquín','Inés','Tomás','Carmen','Alba','Bruno','Elena','Hugo','Martina','Pablo','Sofía','Nico','Julián','Marisol','Rocío','Emilio','Ximena',
   'Lucas','Daniel','Martín','Diego','Gabriel','Samuel','Adrián','Marco','Gael','Iker','Santiago','Andrés','Rafael','Mario','Javier','Manuel','Ramiro','Rubén',
   'Lola','Paula','Daniela','Carla','Sara','Noa','Julia','Valeria','Irene','Laura','Marina','Claudia','Vera','Aitana','Celia','Lara','Nora','Mía','Gala','Candela'],
  family:['Navarro','Bermejo','Ortega','Romero','Vega','Delgado','Campos','Serrano','Robles','Prieto','Paredes','Solís','Aguilar','Castillo','Ibarra','Marín','Quintana','Arroyo',
   'García','Fernández','López','Martínez','Sánchez','Pérez','Gómez','Jiménez','Ruiz','Hernández','Díaz','Moreno','Muñoz','Gutiérrez','Molina','Morales','Suárez','Ortiz',
   'Rubio','Castro','Ramos','Gil','Medina','Garrido','Cortés','Santos','Guerrero','Lozano','Cano','Méndez','Herrera','Peña','Flores','Cabrera','León','Vidal','Fuentes','Carrasco','Nieto','Pascual','Calvo','Gallego']},
 zh:{given:['知夏','予安','青禾','南乔','清和','若溪','听澜','一苇','观月','时雨','小满','晚舟','明川','安歌','书白','念初','嘉木','云舒','知远','星遥',
   '子涵','浩然','欣怡','雨桐','思远','佳宁','文博','晓峰','梓萱','一诺','可馨','俊熙','语嫣','明轩','诗涵','宇航','沐阳','安然','亦舒','景行','怀瑾','清越','砚秋','暮云',
   '川','远','晨','悦','禾','屿','安','默','遥','澈','然','岚','朗','昕'],
  family:['王','李','张','刘','陈','杨','黄','赵','吴','周','徐','孙','马','朱','胡','郭','何','林','罗','高',
   '钱','郑','梁','谢','宋','唐','许','韩','冯','邓','曹','彭','曾','田','董','袁','蒋','余','叶','程','魏','苏','吕','丁','任','沈','姚','卢','姜','崔','钟','陆','范','金','夏','傅','方','白','秦','江','顾','温','韦','邹']},
 en:{given:['Milo','Iris','Theo','Hazel','Felix','June','Arlo','Wren','Oscar','Mabel','Jasper','Ivy','Rowan','Clara','Ezra','Poppy','Otis','Nell','Ada','Silas',
   'Noah','Liam','Owen','Henry','Jack','Sam','Ben','Max','Finn','Jude','Toby','Alfie','Rory','Miles','Caleb','Eli','Reuben',
   'Ava','Lily','Grace','Ruby','Rose','Elsie','Alice','Evie','Freya','Isla','Maisie','Florence','Daisy','Matilda','Esme','Phoebe','Imogen','Willa','Beatrix'],
  family:['Reed','Hart','Finch','Brooks','Lane','Wells','Hale','Quinn','Sutton','Marsh','Ashby','Fairley','Penrose','Holloway','Pike','Calloway',
   'Bennett','Hayes','Foster','Fletcher','Harper','Ellis','Cole','Grant','Walsh','Price','Shaw','Bishop','Barnes','Blake','Lowe','Mercer','Sloane','Ward','Hollis',
   'Thorne','Vance','Winslow','Abbott','Bailey','Chambers','Dalton','Everett','Garner','Hadley','Kendall','Lyons','Norris','Prescott','Rowe','Talbot','Whitaker','Wilder','Ainsley','Booker','Pembroke']},
};

const NAME_LOCALES=Object.freeze(Object.keys(NAME_LISTS));
const REGION_LOCALE_ORDER=['zh','en','es'];
const pickFrom=(list,random)=>list[Math.floor(random()*list.length)];

function characterName(seed='fuli',config={}){
 const c=config&&typeof config==='object'?config:{};
 const asked=Array.isArray(c.locales)?NAME_LOCALES.filter(l=>c.locales.includes(l)):[];
 const random=seededRng('name:',String(seed));
 let locale;
 if(asked.length){
  locale=asked[Math.floor(random()*asked.length)];
 }else if(c.region){
  const reg=resolveRegion(c.region);
  locale=REGION_LOCALE_ORDER[weighted(reg.locales,random())];
 }else{
  locale=NAME_LOCALES[Math.floor(random()*NAME_LOCALES.length)];
 }
 const lists=NAME_LISTS[locale];
 const given=pickFrom(lists.given,random);
 let family=pickFrom(lists.family,random);
 for(let i=lists.family.indexOf(family);locale==='zh'&&given.includes(family);)family=lists.family[i=(i+1)%lists.family.length];
 return Object.freeze({name:locale==='zh'?family+given:given+' '+family,locale,given,family});
}


export const VERSION=RENDER_VERSION;
export const palettes=Object.freeze(PALETTES.map(p=>Object.freeze({...p})));
export const cyberPalettes=Object.freeze(CYBER_PALETTES.map(p=>Object.freeze({...p})));
export const skins=Object.freeze(SKINS.map(s=>Object.freeze({...s})));
export const eyeColors=Object.freeze(EYE_COLORS.map(e=>Object.freeze({...e})));
export const hairColors=Object.freeze(HAIR_COLORS.map(h=>Object.freeze({...h})));
export const outfitColors=Object.freeze(CLOTH_COLORS.map(c=>Object.freeze({...c})));
export const robotChassis=Object.freeze(ROBOT_CHASSIS.map(c=>Object.freeze({...c})));
export const outfitCombos=Object.freeze(OUTFIT_COMBOS.map(pair=>Object.freeze(pair.slice())));
export const forms=Object.freeze(FORMS.map(f=>Object.freeze({...f})));
export const cyberMods=Object.freeze(CYBER_MODS.map(m=>Object.freeze({...m})));
export const eggs=Object.freeze(EGGS.map(e=>Object.freeze({...e})));
export const activities=Object.freeze(ACTIVITIES.map(a=>Object.freeze({...a})));
export const restStyles=Object.freeze(REST_STYLES.map(r=>Object.freeze({...r})));
/** How this seed rests: 'sleep' or 'coffee' for humans (or the given `rest`), 'charge' for robots and androids. */
export function restStyle(seed='fuli',config={}){const c=config&&typeof config==='object'?config:{};return restStyleFor(seed,getTraits(seed,c.traits||{},c).form,c.rest);}
export const namedEggSeeds=NAMED_EGG_SEEDS;
export const namedFormSeeds=NAMED_FORM_SEEDS;
export const regions=Object.freeze(Object.values(REGION_PRESETS).map(r=>Object.freeze({id:r.id,name:r.name})));
export function regionForCountry(code){return mapCountryToRegion(code);}
export const options=OPTIONS;
export const combinationCount=COMBINATIONS;

export const partNames=Object.freeze({
 form:FORMS.map(f=>f.name),
 palette:PALETTES.map(p=>p.name),
 skin:SKINS.map(s=>s.name),
 eyeColor:EYE_COLORS.map(e=>e.name),
 hairColor:HAIR_COLORS.map(h=>h.name),
 hair:HAIRSTYLES.map(h=>h.name),
 pose:POSES.map(p=>p.name),
 eyes:EYES.map(e=>e.name),
 brows:BROWS.map(b=>b.name),
 mouth:MOUTHS.map(m=>m.name),
 outfit:OUTFITS.map(o=>o.name),
 outfitColor:CLOTH_COLORS.map(c=>c.name),
 outfitAccent:CLOTH_COLORS.map(c=>c.name),
 accessory:ACCESSORIES.slice(),
 cyber:CYBER_MODS.map(m=>m.name),
 egg:EGGS.map(e=>e.name),
});

export function getTraits(seed='fuli',overrides={},config={}){return renderTraits(seed,overrides,config);}
export function createAvatar(seed='fuli',config={}){return renderAvatar(seed,config);}

export const nameLocales=NAME_LOCALES;
export function nameFor(seed='fuli',config={}){return characterName(seed,config).name;}
export function nameDetails(seed='fuli',config={}){return characterName(seed,config);}
