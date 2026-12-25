/* 畫面素材：臉譜、行頭、衣袖、摺扇、舞台。全部用路徑現畫，沒有外部圖檔。
   臉的座標：中心 (0,0)，左右約 ±53，上 -68，下 76。 */
const C = { red: '#b3171f', deep: '#5d0a12', night: '#0a2b32', teal: '#0e5a60', tealD: '#083a42', tealL: '#1d8a8c', gold: '#eab54a', goldL: '#ffe09a', goldD: '#a8691b', cream: '#fff1d3', ink: '#1b1012', white: '#fffaf0' };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const paths = new Map();
const P = (c, d, fill, stroke, w = 2) => { let p = paths.get(d); if (!p) paths.set(d, p = new Path2D(d)); if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(p); } };
const sym = (c, f) => { f(1); c.save(); c.scale(-1, 1); f(-1); c.restore(); };
const dot = (c, x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const FACE = 'M0 -68 C34 -68 55 -44 53 -8 C52 30 30 76 0 76 C-30 76 -52 30 -53 -8 C-55 -44 -34 -68 0 -68Z';
const SOCKET = 'M5 -3 C9 -20 26 -27 50 -39 C49 -24 47 -12 40 -3 C30 7 13 7 5 -3Z';
const NOSTRIL = 'M2 23 C5 16 14 15 16 22 C13 29 6 28 2 23Z';
const MOUTH = 'M0 42 C8 37 18 39 28 32 C24 47 12 54 0 54Z';

const MASKS = {
  red: { name: '赤焰', dir: 'L', c: '#d0202a', d: '#7c0b16', tone: '紅臉', note: '川劇臉譜裡，紅色象徵忠義，例如關羽、姜維。', draw(c) {
    sym(c, () => {
      P(c, SOCKET, '#160a0c', C.goldL, 2.4);
      P(c, 'M5 -22 C8 -38 19 -42 20 -61 C29 -51 31 -44 29 -36 C37 -41 40 -48 39 -56 C48 -46 47 -34 38 -28 C26 -25 14 -20 5 -22Z', C.gold, '#7c0b16', 1.6);
      P(c, 'M12 -25 C16 -36 22 -40 23 -50 C27 -42 25 -34 21 -28Z', C.white);
      P(c, 'M54 2 C38 5 25 15 27 34 C33 25 40 27 41 39 C46 33 50 24 54 14Z', C.gold, '#7c0b16', 1.6);
      P(c, 'M50 9 C40 12 34 18 34 25 C40 22 45 24 47 26Z', C.white);
      P(c, NOSTRIL, '#160a0c'); P(c, 'M3 -6 C4 6 8 12 12 17', 0, C.goldL, 2.4);
      P(c, MOUTH, '#160a0c', C.goldL, 2); P(c, 'M0 45 C8 42 14 42 20 39 C15 47 8 50 0 50Z', '#e8433f');
      P(c, 'M0 60 C7 60 14 63 13 72 C8 66 5 67 0 76Z', C.gold);
    });
    P(c, 'M0 -66 C12 -50 11 -40 0 -28 C-11 -40 -12 -50 0 -66Z', C.white, '#7c0b16', 2); P(c, 'M0 -56 C6 -47 6 -42 0 -35 C-6 -42 -6 -47 0 -56Z', '#e8433f');
  } },
  blue: { name: '藍濤', dir: 'R', c: '#1f63c4', d: '#0b2a66', tone: '藍臉', note: '藍色和綠色多用在草莽英雄、綠林好漢，或好勇鬥狠的人物。', draw(c) {
    const curl = 'M20 34 C14 20 26 6 41 10 C52 14 52 28 42 30 C34 31 31 23 37 20 C30 19 26 25 28 32 C30 40 40 42 47 36 C42 52 26 50 20 34Z';
    sym(c, () => {
      P(c, SOCKET, '#0a1020', C.white, 2.6);
      P(c, 'M4 -20 C14 -26 18 -34 26 -38 C36 -44 48 -42 52 -30 C44 -36 38 -34 35 -29 C24 -28 14 -20 4 -20Z', C.white, '#0b2a66', 1.6);
      P(c, 'M10 -40 C18 -50 30 -56 42 -48 C34 -49 28 -46 25 -41 C20 -38 14 -38 10 -40Z', '#8fd0f2');
      P(c, curl, C.white, '#0b2a66', 1.6);
      P(c, NOSTRIL, '#0a1020'); P(c, 'M4 -4 C4 8 9 12 13 16', 0, C.white, 2.4);
      P(c, MOUTH, '#0a1020', C.white, 2); P(c, 'M0 44 C8 41 15 41 21 38 C16 46 8 50 0 50Z', '#d8323a');
      P(c, 'M0 60 C8 58 16 60 22 56 C18 66 8 70 0 70Z', '#8fd0f2');
    });
    dot(c, 0, -47, 12, C.white); dot(c, 0, -47, 9, '#d8323a');
  } },
  gold: { name: '金瞳', dir: 'U', c: '#ecb22e', d: '#9a5a0c', tone: '金臉', note: '金、銀、灰色多用在佛、神、仙、妖、鬼怪，帶著虛幻神秘的感覺。', draw(c) {
    sym(c, () => {
      P(c, 'M3 -2 C8 -24 28 -34 53 -44 C53 -24 50 -8 41 2 C30 10 12 10 3 -2Z', '#b3171f'); P(c, SOCKET, '#1d0d08');
      P(c, 'M6 -21 C18 -28 32 -36 47 -56', 0, '#1d0d08', 6); P(c, 'M9 -30 C18 -36 24 -44 27 -60', 0, '#b3171f', 4);
      P(c, 'M50 12 C38 10 28 17 30 27 C32 35 43 34 42 26 C41 21 35 22 36 26', 0, '#b3171f', 4.4);
      P(c, 'M20 22 C22 34 30 42 41 42', 0, '#1d0d08', 3);
      P(c, NOSTRIL, '#1d0d08'); P(c, 'M4 -6 C5 6 9 12 13 16', 0, '#b3171f', 3);
      P(c, MOUTH, '#1d0d08'); P(c, 'M2 43 L8 42 L6 48Z M10 41 L16 40 L13 47Z', C.white);
      P(c, 'M0 60 C6 62 10 66 9 73', 0, '#b3171f', 3.4);
    });
    P(c, 'M0 -66 C13 -54 13 -38 0 -26 C-13 -38 -13 -54 0 -66Z', C.white, '#1d0d08', 3); dot(c, 0, -46, 6.5, '#b3171f'); dot(c, 0, -46, 3, '#1d0d08');
  } },
  black: { name: '墨雲', dir: 'D', c: '#23222b', d: '#08070b', tone: '黑臉', note: '黑色象徵剛直不阿、鐵面無私，例如包公。', draw(c) {
    const cl = 'M5 -20 C6 -32 18 -36 24 -30 C26 -42 42 -46 47 -34 C54 -32 53 -22 47 -20 C40 -26 30 -24 24 -20 C18 -24 10 -16 5 -20Z';
    sym(c, () => {
      P(c, 'M3 -2 C8 -22 27 -29 53 -42 C52 -24 49 -9 41 0 C30 9 12 9 3 -2Z', C.white); P(c, SOCKET, '#08070b');
      P(c, cl, C.white); P(c, 'M30 -31 C34 -37 42 -35 42 -29', 0, '#23222b', 2.2); P(c, 'M12 -24 C14 -29 19 -29 21 -26', 0, '#23222b', 2);
      P(c, 'M53 10 C42 6 28 14 24 26 C32 22 38 24 38 30 C44 26 50 24 52 18Z', '#8c8a99');
      P(c, 'M52 14 C42 12 34 17 30 23', 0, C.white, 2.4);
      P(c, NOSTRIL, '#d8323a'); P(c, 'M4 -5 C5 6 9 11 13 16', 0, C.white, 2.6);
      P(c, MOUTH, '#d8323a', C.white, 2.4); P(c, 'M0 46 C8 45 14 44 20 41', 0, '#5d0a12', 2.4);
      P(c, 'M0 61 C8 60 12 63 16 60 C14 68 7 73 0 74Z', '#8c8a99');
    });
    P(c, 'M0 -62 C9 -50 11 -44 8 -38 C5 -32 -5 -32 -8 -38 C-11 -44 -9 -50 0 -62Z', '#d8323a', C.white, 2.4);
  } },
  green: { name: '翠鱗', dir: 'L', c: '#138a55', d: '#064226', tone: '綠臉', note: '綠色和藍色多用在草莽英雄、綠林好漢，例如單雄信。', draw(c) {
    sym(c, () => {
      for (const [x, y] of [[45, 8], [33, 14], [46, 22], [36, 28], [25, 26], [41, 38], [31, 41], [24, 54]]) { c.beginPath(); c.arc(x, y, 7.4, 0, Math.PI); c.fillStyle = '#7fd08a'; c.fill(); c.strokeStyle = '#064226'; c.lineWidth = 1.8; c.stroke(); }
      P(c, SOCKET, '#06150d', C.goldL, 2.4);
      P(c, 'M4 -19 C14 -24 24 -26 30 -34 C38 -42 40 -52 34 -62 C48 -56 54 -42 46 -30 C36 -22 18 -18 4 -19Z', C.gold, '#064226', 1.8);
      P(c, 'M8 -30 C14 -36 20 -42 20 -54', 0, '#7fd08a', 3.4);
      P(c, NOSTRIL, '#06150d'); P(c, 'M4 -5 C4 7 9 12 13 16', 0, C.goldL, 2.4);
      P(c, MOUTH, '#06150d', C.goldL, 2); P(c, 'M12 41 L21 37 L18 54Z', C.white); P(c, 'M0 46 C5 45 8 45 11 44 L11 50 L0 52Z', '#d8323a');
    });
    P(c, 'M0 -64 L8 -50 L0 -34 L-8 -50Z', C.gold, '#064226', 2); dot(c, 0, -49, 3.6, '#d8323a');
  } },
  white: { name: '霜狐', dir: 'R', c: '#f7f1e4', d: '#b9a98f', tone: '白臉', note: '白色象徵陰險狡詐，例如曹操。', draw(c) {
    sym(c, () => {
      P(c, 'M8 -4 C14 -18 32 -22 52 -36 C50 -22 45 -10 38 -4 C28 2 16 2 8 -4Z', '#2a1a1d'); P(c, 'M12 3 C24 9 38 4 48 -10 C46 6 34 16 20 12Z', '#d8323a');
      P(c, 'M8 -26 C20 -30 32 -38 44 -56 C44 -42 34 -28 10 -23Z', '#2a1a1d');
      for (const d of ['M22 25 C34 22 44 22 53 20', 'M22 30 C34 30 42 32 50 34', 'M21 35 C30 38 36 42 42 47']) P(c, d, 0, '#2a1a1d', 2);
      P(c, 'M0 14 C6 14 11 18 10 22 C7 27 3 28 0 30Z', '#d8323a'); P(c, 'M0 30 L0 38 C6 46 18 42 25 33', 0, '#2a1a1d', 3);
      P(c, 'M0 44 C5 46 9 46 12 44 C9 51 4 52 0 52Z', '#d8323a');
    });
    for (let i = 0; i < 5; i++) { c.save(); c.translate(0, -47); c.rotate(i * Math.PI * .4); P(c, 'M0 -2 C6 -5 6 -13 0 -14 C-6 -13 -6 -5 0 -2Z', '#d8323a'); c.restore(); } dot(c, 0, -47, 3, C.gold);
  } },
  pink: { name: '醉桃', dir: 'U', c: '#f07a93', d: '#a82c4c', tone: '粉臉', note: '這張只是遊戲配色。查到的報導沒有提到粉色的意思。', draw(c) {
    sym(c, () => {
      for (let i = 0; i < 5; i++) { c.save(); c.translate(26, -10); c.rotate(-.5 + i * Math.PI * .4); P(c, 'M0 -8 C15 -12 16 -27 0 -31 C-16 -27 -15 -12 0 -8Z', C.white, '#c03a5c', 1.6); P(c, 'M0 -12 C4 -16 4 -20 0 -24 C-4 -20 -4 -16 0 -12Z', '#f8b4c2'); c.restore(); }
      P(c, 'M8 -4 C12 -17 28 -20 44 -26 C44 -14 42 -7 37 -2 C28 5 15 4 8 -4Z', '#4a1022');
      P(c, 'M6 -24 C16 -36 32 -44 46 -44', 0, '#4a1022', 4.4);
      P(c, NOSTRIL, '#a82c4c'); P(c, 'M0 41 C7 34 13 37 22 34 C18 48 9 52 0 52Z', '#c0142e'); P(c, 'M0 43 C7 42 12 42 18 38', 0, '#4a1022', 2);
      P(c, 'M34 40 C28 36 24 42 30 46 C28 52 36 53 37 47 C43 45 40 38 34 40Z', C.white, '#c03a5c', 1.4);
    });
    P(c, 'M0 -62 C16 -56 14 -38 0 -34 C-14 -38 -16 -56 0 -62Z', '#c0142e'); P(c, 'M0 -56 C7 -52 6 -43 0 -40 C-6 -43 -7 -52 0 -56Z', C.gold);
  } },
  half: { name: '陰陽', dir: 'D', c: '#c9ced6', d: '#6b7280', tone: '半紫半銀', note: '川劇有半邊藍半邊粉的盧杞臉。這張是自己設計的雙色臉，不是盧杞。', draw(c) {
    P(c, 'M0 -70 C26 -44 -18 -20 2 6 C16 28 -14 50 0 78 L60 78 L60 -70Z', '#4b2a7d'); P(c, 'M0 -70 C26 -44 -18 -20 2 6 C16 28 -14 50 0 78', 0, C.gold, 3);
    sym(c, s => { const a = s > 0 ? '#dfe4ea' : '#4b2a7d', b = s > 0 ? '#150b26' : '#23182f';
      P(c, 'M8 -3 C12 -21 28 -29 52 -42 C51 -24 48 -11 41 -2 C30 8 14 7 8 -3Z', b, a, 2.6);
      P(c, 'M10 -27 C20 -34 34 -38 42 -58 C50 -44 44 -30 12 -22Z', a);
      P(c, 'M50 8 C36 8 28 20 34 30 C40 38 50 30 45 23 C41 18 35 23 39 27', 0, a, 3.6);
      P(c, NOSTRIL, a); P(c, MOUTH, b, a, 2); P(c, 'M0 46 C8 45 15 44 21 40', 0, s > 0 ? '#e8433f' : '#e8433f', 3.4); });
    dot(c, 0, -46, 9, C.gold); c.fillStyle = '#4b2a7d'; c.beginPath(); c.arc(0, -46, 6, -1.57, 1.57); c.fill(); c.fillStyle = '#dfe4ea'; c.beginPath(); c.arc(0, -46, 6, 1.57, 4.71); c.fill();
  } },
  bare: { name: '本相', dir: '', c: '#f6cfa8', d: '#c98a5e', tone: '素臉', note: '', draw(c) {
    sym(c, () => {
      const g = c.createRadialGradient(31, 14, 2, 31, 14, 20); g.addColorStop(0, '#ee7f73cc'); g.addColorStop(1, '#ee7f7300'); c.fillStyle = g; c.fillRect(8, -8, 46, 46);
      const h = c.createRadialGradient(24, -12, 2, 24, -12, 24); h.addColorStop(0, '#e2645c99'); h.addColorStop(1, '#e2645c00'); c.fillStyle = h; c.fillRect(0, -38, 54, 52);
      P(c, 'M8 -27 C18 -36 32 -38 45 -34 C34 -33 20 -30 9 -24Z', '#2b1719');
      P(c, 'M3 20 C5 24 9 24 11 20', 0, '#b06a48', 2.4);
      P(c, 'M0 41 C5 37 9 38 20 35 C16 47 8 52 0 52Z', '#c8202c'); P(c, 'M0 42 C7 42 13 41 20 35', 0, '#6d0f18', 2);
    }); P(c, 'M0 -58 C3 -50 3 -46 0 -40 C-3 -46 -3 -50 0 -58Z', '#c8202c');
  } }
};
const MASK_IDS = ['red', 'blue', 'gold', 'black', 'green', 'white', 'pink', 'half'];

function maskArt(c, id, eyes = true) { // 完整一張臉
  const m = MASKS[id]; c.save(); const p = new Path2D(FACE); c.fillStyle = m.c; c.fill(p); c.save(); c.clip(p); m.draw(c);
  let g = c.createRadialGradient(-14, -26, 10, 0, 0, 92); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,0,10,.5)'); c.fillStyle = g; c.fillRect(-60, -72, 120, 152);
  P(c, 'M0 -10 C-3 4 -5 12 -3 18', 0, 'rgba(255,255,255,.35)', 3); c.restore();
  c.strokeStyle = m.d; c.lineWidth = 2.6; c.stroke(p); if (eyes) liveEyes(c, 0, 0, 0); c.restore();
}
function liveEyes(c, lx, ly, blink) { // 會動的眼睛
  sym(c, s => { const o = 1 - blink; if (o < .15) { P(c, 'M9 -5 C18 -2 28 -4 39 -13', 0, '#0d0709', 3.4); return; }
    c.save(); c.beginPath(); c.moveTo(9, -5); c.quadraticCurveTo(22, -8 - 17 * o, 40, -15); c.quadraticCurveTo(28, -6 + 9 * o, 9, -5); c.closePath(); c.fillStyle = C.white; c.fill(); c.clip();
    dot(c, 24 + lx * 5 * s, -9 + ly * 3, 6.6, '#120a0c'); dot(c, 22 + lx * 5 * s, -12 + ly * 3, 1.9, '#fff'); c.restore();
    c.beginPath(); c.moveTo(7, -4); c.quadraticCurveTo(22, -10 - 17 * o, 45, -19); c.strokeStyle = '#0d0709'; c.lineWidth = 3; c.lineCap = 'round'; c.stroke(); });
}
const maskCache = new Map();
function maskImg(id, px, eyes = true) { // 依像素高度快取
  px = Math.max(8, Math.round(px)); const k = id + px + eyes; let c = maskCache.get(k);
  if (!c) { if (maskCache.size > 90) maskCache.clear(); c = mk(px * .78, px); const g = c.getContext('2d'), s = px / 152; g.translate(px * .39, px * .47); g.scale(s, s); maskArt(g, id, eyes); maskCache.set(k, c); } return c;
}
/* 不會變的部分先畫成點陣圖，之後每一幀直接貼上。k 是每單位的像素數，換版面時由 layout() 清空 */
const bakeCache = new Map();
function bake(c, key, x, y, w, h, k, draw) { let b = bakeCache.get(key); if (!b) { const x0 = Math.floor(x * k), y0 = Math.floor(y * k), im = mk(Math.ceil((x + w) * k) - x0, Math.ceil((y + h) * k) - y0), g = im.getContext('2d'); g.translate(-x0, -y0); g.scale(k, k); draw(g); bakeCache.set(key, b = { im, x: x0 / k, y: y0 / k, w: im.width / k, h: im.height / k }); } c.drawImage(b.im, b.x, b.y, b.w, b.h); }
const unit = c => { const m = c.getTransform(); return Math.hypot(m.a, m.b); }; // 目前座標一單位等於幾個像素

const drawMask = (c, id, x, y, h, dpr = 2) => { const im = maskImg(id, h * dpr); c.drawImage(im, x - h * .39, y - h * .47, h * .78, h); };

/* ---- 行頭 ---- */
const pom = (c, x, y, r, col) => { dot(c, x, y, r, col); dot(c, x - r * .3, y - r * .35, r * .45, 'rgba(255,255,255,.42)'); };
function headdressBack(c, j) {
  sym(c, s => { // 兩側垂穗
    c.save(); c.translate(57, -30); c.rotate(-.06 * s + j.tilt * -s * .8 + j.sway * s); P(c, 'M0 0 L0 58', 0, C.goldD, 2.4); for (let i = 0; i < 4; i++) pom(c, 0, 8 + i * 13, 4.4, i % 2 ? C.white : '#e23a3f');
    P(c, 'M-7 58 C-9 76 -10 88 -8 100 L8 100 C10 88 9 76 7 58Z', '#d0202a'); for (let i = -2; i < 3; i++) P(c, `M${i * 2.6} 62 L${i * 3.2} 99`, 0, '#7c0b16', 1); P(c, 'M-8 52 L8 52 L7 61 L-7 61Z', C.gold); c.restore(); });
  const g = c.createLinearGradient(0, -150, 0, -50); g.addColorStop(0, C.tealL); g.addColorStop(1, C.tealD);
  P(c, 'M-63 -34 C-88 -66 -78 -104 -50 -108 C-46 -134 -18 -142 0 -156 C18 -142 46 -134 50 -108 C78 -104 88 -66 63 -34Z', g, C.gold, 4);
}
function headdressFront(c, j) {
  sym(c, () => { P(c, 'M12 -92 C22 -116 48 -112 46 -92 C44 -80 30 -82 32 -92', 0, C.gold, 3.4); P(c, 'M50 -84 C62 -92 74 -80 68 -66 C64 -58 54 -62 58 -70', 0, C.gold, 3); P(c, 'M10 -112 C14 -124 26 -126 32 -118', 0, C.goldL, 2.6); });
  const g = c.createLinearGradient(0, -94, 0, -44); g.addColorStop(0, C.goldL); g.addColorStop(.5, C.gold); g.addColorStop(1, C.goldD);
  P(c, 'M-62 -28 C-60 -66 -34 -92 0 -92 C34 -92 60 -66 62 -28 C54 -52 32 -66 0 -66 C-32 -66 -54 -52 -62 -28Z', g, '#6d3f0c', 2);
  for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * .36, x = Math.cos(a) * 55, y = -26 + Math.sin(a) * 53; dot(c, x, y, i ? 4.6 : 0, '#6d3f0c'); dot(c, x, y, i ? 3.5 : 0, i % 2 ? '#e23a3f' : '#2aa7a4'); }
  dot(c, 0, -90, 15, '#6d3f0c'); dot(c, 0, -90, 13, C.goldL); dot(c, 0, -90, 9, '#e23a3f'); dot(c, -3, -93, 3, 'rgba(255,255,255,.75)');
  const N = 11; for (let i = 0; i < N; i++) { const a = -Math.PI * (.02 + .96 * i / (N - 1)), k = Math.sin(i * 2.1 + j.ph) * j.shake * 5, r = 84 + (i === 5 ? 14 : 0) - Math.abs(i - 5) * 1.2, x = Math.cos(a) * r * .94 + k, y = -66 + Math.sin(a) * r * .94 + k * .6; pom(c, x, y, i === 5 ? 12 : 8.4, i % 2 ? '#e23a3f' : C.white); }
}
function feather(c, pts) { // 翎子：由一串點畫成漸細的長羽
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], w = 8.5 * (1 - i / pts.length) + 1.6; c.lineCap = 'round'; c.strokeStyle = '#4b230c'; c.lineWidth = w + 2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], w = 8.5 * (1 - i / pts.length) + 1.6; c.lineCap = 'butt'; c.strokeStyle = i % 2 ? '#c9782b' : '#f6dfae'; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
}
function robe(c, j) {
  const g = c.createLinearGradient(-150, 60, 120, 300); g.addColorStop(0, '#1a8084'); g.addColorStop(.5, C.teal); g.addColorStop(1, C.tealD);
  P(c, 'M-24 60 L-26 88 C-60 92 -128 100 -152 150 C-172 200 -186 270 -190 360 L190 360 C186 270 172 200 152 150 C128 100 60 92 26 88 L24 60Z', g, C.tealD, 2);
  P(c, 'M-22 52 L-24 100 L0 128 L24 100 L22 52Z', '#d9a47c'); P(c, 'M-28 78 L0 122 L28 78 L38 92 L0 150 L-38 92Z', C.white, '#c9b48c', 1.5);
  sym(c, () => { P(c, 'M34 88 C58 82 84 88 90 104 C112 102 126 118 116 136 C122 156 100 170 82 160 C74 178 48 178 40 162 C28 172 8 168 0 152 L0 146 L36 96Z', '#c21d27', C.gold, 4); P(c, 'M50 104 C66 98 80 108 76 122 C72 134 56 132 58 120', 0, C.goldL, 3); P(c, 'M90 122 C102 120 108 134 98 142 C92 146 84 142 86 136', 0, C.goldL, 2.6); P(c, 'M22 142 C32 136 44 144 40 154', 0, C.goldL, 2.6);
    P(c, 'M120 128 C146 150 156 200 160 300', 0, 'rgba(0,0,0,.18)', 10); P(c, 'M70 178 C76 220 78 270 76 340', 0, 'rgba(0,0,0,.14)', 8); });
  P(c, 'M0 150 L0 360', 0, C.gold, 5); dot(c, 0, 214, 40, C.gold); dot(c, 0, 214, 36, '#c21d27');
  c.save(); c.translate(0, 214); c.rotate(j.t * .1); for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); P(c, 'M0 -8 C12 -10 14 -26 0 -31 C-14 -26 -12 -10 0 -8Z', C.goldL, C.goldD, 1.4); } dot(c, 0, 0, 8, C.white); c.restore();
}
function restSleeve(c, s, lift) { // 垂著的袖子和水袖
  c.save(); c.scale(s, 1); c.translate(128, 142); c.rotate(-lift * .5); const g = c.createLinearGradient(-20, 0, 60, 120); g.addColorStop(0, '#22898c'); g.addColorStop(1, C.tealD);
  P(c, 'M-34 -26 C2 -34 38 -6 48 34 C56 70 56 96 44 120 L-22 128 C-30 80 -38 30 -34 -26Z', g, C.tealD, 2); P(c, 'M46 104 L-24 112 L-22 130 L46 121Z', C.gold);
  P(c, 'M44 121 C54 160 52 196 58 232 C40 224 30 236 14 226 C2 232 -10 224 -24 230 C-20 190 -26 160 -22 129Z', C.white, '#d8c5a0', 1.6); P(c, 'M28 124 C34 160 32 190 36 222 M6 127 C8 160 4 190 8 222', 0, '#e2d2b2', 3);
  P(c, 'M8 24 C22 18 32 32 24 42 C16 48 8 42 12 36', 0, C.goldL, 3); c.restore();
}
function cloth(c, a, b, half, t, vertical) { // 甩過臉前的水袖：a 是前緣、b 是後緣；直條帶著波浪，像布
  if (Math.abs(a - b) < 3) return; c.save(); if (vertical) c.rotate(Math.PI / 2);
  const n = 13, R = 7, dir = Math.sign(a - b), top = i => -half - 14 + Math.sin(i * .9 + t * 11) * 10 * (i / n) + (1 - i / n) * 34, bot = i => half + 20 + Math.sin(i * .8 + 2 + t * 11) * 13 * (i / n) - (1 - i / n) * 8;
  const pt = (i, r) => { const y = top(i) + (bot(i) - top(i)) * r / R, bow = -dir * 26 * Math.pow(r / R - .42, 2) * 4 * (i / n); return [b + (a - b) * i / n + Math.sin(y * .035 + i * .7 + t * 13) * 7 + bow, y]; };
  const strip = (i, k, fill) => { c.fillStyle = fill; c.beginPath(); for (let r = 0; r <= R; r++) c.lineTo(...pt(i, r)); for (let r = R; r >= 0; r--) c.lineTo(...pt(k, r)); c.closePath(); c.fill(); };
  c.save(); c.translate(vertical ? 10 : 0, vertical ? 0 : 11); c.globalAlpha = .35; strip(0, n, '#2a0508'); c.restore();
  for (let i = 0; i < n; i++) { const sil = i >= 7, sh = Math.sin(i * 2.05 + 1); strip(i, i + 1.04, sil ? (sh > .3 ? '#fffaf0' : sh > -.4 ? '#f6ebd2' : '#e0cda6') : (sh > .3 ? '#23999a' : sh > -.4 ? '#167378' : '#0c4c54')); }
  strip(6.5, 7.1, C.gold); for (let i = 1; i < 6; i++) { const q = pt(i, 1 + (i * 2) % 6); dot(c, q[0], q[1], 6, C.gold); dot(c, q[0], q[1], 2.6, '#c21d27'); }
  c.strokeStyle = '#bfa671'; c.lineWidth = 2; c.beginPath(); for (let i = 7; i <= n; i++) c.lineTo(...pt(i, 0)); for (let r = 0; r <= R; r++) c.lineTo(...pt(n, r)); for (let i = n; i >= 7; i--) c.lineTo(...pt(i, R)); c.stroke(); c.restore();
}
function fan(c, px, py, open, r, rot = 0) { // 摺扇：open 0..1
  c.save(); c.translate(px, py); c.rotate(rot); const A = 1.42 * open, n = 14, r0 = r * .34; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 - A + 2 * A * i / n, b = -Math.PI / 2 - A + 2 * A * (i + 1) / n; c.beginPath(); c.arc(0, 0, r, a, b + .008); c.arc(0, 0, r0, b + .008, a, true); c.closePath(); c.fillStyle = i % 2 ? '#fff3d8' : '#ead3a4'; c.fill(); }
  if (open > .3) { c.save(); c.beginPath(); c.arc(0, 0, r, -Math.PI / 2 - A, -Math.PI / 2 + A); c.arc(0, 0, r0, -Math.PI / 2 + A, -Math.PI / 2 - A, true); c.clip(); const q = r / 100; c.save(); c.scale(q, q); P(c, 'M-92 -20 C-70 -44 -52 -40 -34 -58 C-18 -72 -4 -58 14 -62 C38 -68 52 -52 88 -40', 0, '#5a3a22', 3.4); P(c, 'M-34 -58 C-40 -72 -52 -76 -58 -74 M40 -62 C46 -74 58 -74 66 -70', 0, '#5a3a22', 2.2);
    for (const [x, y, a] of [[-64, -34, .6], [-10, -52, 2.6], [22, -52, .4], [68, -56, -.5], [-58, -60, -2.2], [54, -40, 2.4]]) { c.save(); c.translate(x, y); c.rotate(a); P(c, 'M0 0 C6 -10 18 -10 24 0 C18 8 6 8 0 0Z', C.teal); P(c, 'M2 0 L20 0', 0, C.tealL, 1.4); c.restore(); }
    for (const [x, y, k] of [[-36, -66, 1], [38, -72, .8], [2, -84, .5], [-74, -46, .5]]) { c.save(); c.translate(x, y); c.scale(k, k); for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); P(c, 'M0 -2 C14 -6 14 -22 5 -23 C2 -20 -2 -20 -5 -23 C-14 -22 -14 -6 0 -2Z', i % 2 ? '#d2243a' : '#e4506a'); } for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); P(c, 'M0 0 C6 -3 6 -11 0 -12 C-6 -11 -6 -3 0 0Z', '#f6a3b2'); } dot(c, 0, 0, 3.6, C.gold); c.restore(); } c.restore(); c.restore(); }
  c.strokeStyle = '#7a3d14'; c.lineWidth = 2; for (let i = 0; i <= n; i += 2) { const a = -Math.PI / 2 - A + 2 * A * i / n; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r0, Math.sin(a) * r0); c.stroke(); }
  c.strokeStyle = '#b3171f'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2 - A, -Math.PI / 2 + A); c.stroke(); dot(c, 0, 0, 7, C.gold); c.restore();
}

/* ---- 舞台 ---- */
function curtain(c, x, w, h, flip) { // 一片布幕
  const n = Math.max(3, Math.round(w / 26)); for (let i = 0; i < n; i++) { const a = x + w * i / n, b = w / n, g = c.createLinearGradient(a, 0, a + b, 0); g.addColorStop(0, '#6d0b14'); g.addColorStop(.38, '#c8232b'); g.addColorStop(.62, '#a3151d'); g.addColorStop(1, '#4c0710'); c.fillStyle = g; c.fillRect(a, 0, b + 1, h); }
  c.fillStyle = C.gold; const e = flip ? x : x + w - 6; c.fillRect(e, 0, 6, h);
}
function backdrop(c, W, H, L) { // 靜態背景
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7d0f18'); g.addColorStop(.6, '#b41b22'); g.addColorStop(1, '#6d0b14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .16; c.strokeStyle = C.goldL; c.lineWidth = 2; const q = 54; for (let y = q / 2; y < L.floor; y += q) for (let x = ((y / q | 0) % 2) * q / 2; x < W + q; x += q) { c.beginPath(); c.arc(x, y, 15, 0, 7); c.stroke(); c.strokeRect(x - 5, y - 5, 10, 10); } c.restore();
  const R = L.s * 178, mx = L.cx, my = L.cy - L.s * 14; dot(c, mx, my, R + 12, '#6d0b14'); dot(c, mx, my, R + 7, C.gold); dot(c, mx, my, R + 2, '#6d3f0c');
  g = c.createRadialGradient(mx - R * .2, my - R * .3, R * .1, mx, my, R); g.addColorStop(0, '#fff6df'); g.addColorStop(.7, '#fbdca4'); g.addColorStop(1, '#eeb968'); c.fillStyle = g; c.beginPath(); c.arc(mx, my, R, 0, 7); c.fill();
  c.save(); c.beginPath(); c.arc(mx, my, R, 0, 7); c.clip(); c.globalAlpha = .5; for (const [dx, dy, k] of [[-.95, .3, 1], [.72, -.12, .8], [-.7, -.62, .55], [.8, .55, 1.1]]) { c.save(); c.translate(mx + dx * R, my + dy * R); c.scale(R / 150 * k, R / 150 * k); P(c, 'M-60 20 C-70 -4 -40 -16 -28 -4 C-22 -30 18 -30 22 -6 C40 -18 64 -4 56 20Z', '#e9a860'); P(c, 'M-18 6 C-22 -10 2 -14 6 0 C8 10 -6 12 -6 4', 0, '#fbdca4', 4); c.restore(); } c.restore();
  g = c.createLinearGradient(0, L.floor, 0, H); g.addColorStop(0, '#d98a3f'); g.addColorStop(.25, '#a8571f'); g.addColorStop(1, '#5b2a10'); c.fillStyle = g; c.fillRect(0, L.floor, W, H - L.floor); c.fillStyle = '#f2b765'; c.fillRect(0, L.floor, W, 3); c.strokeStyle = 'rgba(60,20,5,.4)'; c.lineWidth = 2; for (let i = -9; i < 10; i++) { c.beginPath(); c.moveTo(L.cx + i * W * .07, L.floor + 3); c.lineTo(L.cx + i * W * .15, H); c.stroke(); }
}
function sideCurtains(c, W, H, L, k) { // k: 0 開 … 1 關
  const w = L.side + (W / 2 - L.side + 4) * k, u = unit(c), left = g => curtain(g, 0, w, H), right = g => curtain(g, W - w, w, H, true);
  if (k) { left(c); right(c); } else { bake(c, 'left', 0, 0, w + 1, H, u, left); bake(c, 'right', W - w, 0, w, H, u, right); }
  bake(c, 'valance', 0, 0, W, L.val * 1.4 + 4, u, g => valance(g, W, L));
}
function valance(c, W, L) { // 上方的橫幕
  const vh = L.val; let g = c.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, '#4c0710'); g.addColorStop(1, '#a3151d'); c.fillStyle = g; c.fillRect(0, 0, W, vh * .72); const n = Math.max(4, Math.round(W / 96)), b = W / n; for (let i = 0; i < n; i++) { c.fillStyle = '#b91d26'; c.beginPath(); c.moveTo(i * b, vh * .55); c.quadraticCurveTo(i * b + b / 2, vh * 1.32, i * b + b, vh * .55); c.fill(); c.strokeStyle = C.gold; c.lineWidth = 3.5; c.beginPath(); c.moveTo(i * b, vh * .72); c.quadraticCurveTo(i * b + b / 2, vh * 1.26, i * b + b, vh * .72); c.stroke(); }
}
function lantern(c, x, y, w, id, o) { // o: lit, dark, hit, arrow, pop
  const h = w * 1.24; c.save(); c.translate(x, y); c.strokeStyle = C.goldD; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, 4); c.stroke(); c.translate(0, 4 + h / 2); const k = 1 + (o.pop || 0) * .28; c.scale(k, k); if (o.fade) c.globalAlpha = o.fade;
  const g = c.createRadialGradient(0, 0, w * .1, 0, 0, w * .72); if (o.lit) { g.addColorStop(0, '#fff8e2'); g.addColorStop(.7, '#ffdf9c'); g.addColorStop(1, '#f0a23c'); } else { g.addColorStop(0, '#8d3a34'); g.addColorStop(1, '#5d1a1c'); }
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); c.fill(); c.strokeStyle = o.ring || '#7c3b10'; c.lineWidth = o.ring ? 3.5 : 1.8; c.stroke(); c.fillStyle = C.gold; c.fillRect(-w * .22, -h / 2 - 3, w * .44, 5); c.fillRect(-w * .22, h / 2 - 2, w * .44, 5);
  if (id && !o.dark) drawMask(c, id, 0, 0, h * .84); c.restore();
}
function audience(c, W, y, u, t, mood, still) { // mood: -1 … 1
  const step = 58 * u, n = Math.ceil(W / step) + 1; for (let i = 0; i < n; i++) { const k = (i * 7919) % 5, b = still ? 0 : Math.max(0, Math.sin(t * Math.PI + (i % 2) * 1.57)) * 5 * u * (.4 + Math.max(0, mood)), x = i * step + (k - 2) * 4 * u, yy = y - b + (k % 3) * 6 * u; c.save(); c.translate(x, yy); c.scale(u, u); c.fillStyle = i % 2 ? '#0a2b32' : '#0d353d';
    P(c, 'M-34 70 C-34 40 -18 32 0 32 C18 32 34 40 34 70Z', c.fillStyle); dot(c, 0, 14, 17, c.fillStyle); if (k === 0) dot(c, 0, -6, 8, c.fillStyle); if (k === 1) P(c, 'M-22 6 C-18 -14 18 -14 22 6Z', c.fillStyle); if (k === 3) { dot(c, -14, -2, 7, c.fillStyle); dot(c, 14, -2, 7, c.fillStyle); }
    P(c, 'M-15 7 C-12 -4 12 -4 15 7', 0, 'rgba(255,190,110,.55)', 2); if (mood > .45 && i % 3 === 0) { P(c, 'M20 46 C30 30 30 14 26 -2', 0, c.fillStyle, 9); dot(c, 26, -6, 6.5, c.fillStyle); } if (mood < -.3 && i % 3 === 1) c.rotate(.2); if (k === 2) bake(c, 'handfan', -4, 0, 60, 42, unit(c), g => { g.lineCap = 'round'; fan(g, 26, 30, .8, 24, .3); }); c.restore(); }
}
