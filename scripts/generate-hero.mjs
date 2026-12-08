import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const W = 320;
const H = 180;
const buf = new Uint8Array(W * H * 4);
const mask = new Uint8Array(W * H);

const C = {
  sky0: [13, 12, 10],
  sky1: [44, 62, 71],
  sky2: [67, 91, 102],
  sky3: [75, 110, 101],
  far: [13, 12, 10],
  win: [158, 146, 112],
  wall: [67, 91, 102],
  seam: [44, 62, 71],
  grime: [93, 107, 74],
  steel: [44, 62, 71],
  steelHi: [67, 91, 102],
  steelDk: [21, 30, 36],
  ledge: [168, 171, 166],
  hazard: [194, 178, 149],
  crimson: [122, 30, 26],
  stencil: [234, 230, 220],
  sil: [13, 12, 10],
  beam: [214, 196, 160],
};

function px(x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 4;
  buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = a;
}

function over(x, y, r, g, b, a) {
  if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
  const i = (y * W + x) * 4;
  const k = a / 255;
  buf[i] = Math.round(r * k + buf[i] * (1 - k));
  buf[i + 1] = Math.round(g * k + buf[i + 1] * (1 - k));
  buf[i + 2] = Math.round(b * k + buf[i + 2] * (1 - k));
  buf[i + 3] = 255;
}

function rect(x0, y0, w, h, c, a = 255) {
  for (let y = y0; y < y0 + h; y++)
    for (let x = x0; x < x0 + w; x++) px(x, y, c[0], c[1], c[2], a);
}

function hash(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2246822519) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function sky(y) {
  const stops = [
    [0, C.sky0],
    [42, C.sky1],
    [78, C.sky2],
    [108, C.sky3],
    [138, [158, 146, 112]],
  ];
  const yy = Math.floor(y / 3) * 3;
  for (let i = 0; i < stops.length - 1; i++) {
    const [y0, c0] = stops[i];
    const [y1, c1] = stops[i + 1];
    if (yy >= y0 && yy <= y1) {
      const t = (yy - y0) / (y1 - y0);
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * t),
        Math.round(c0[1] + (c1[1] - c0[1]) * t),
        Math.round(c0[2] + (c1[2] - c0[2]) * t),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

// --- sky ---
for (let y = 0; y < H; y++) {
  const c = sky(y);
  for (let x = 0; x < W; x++) px(x, y, c[0], c[1], c[2]);
}
for (let y = 0; y < 44; y++)
  for (let x = 0; x < W; x++)
    if (hash(x, y, 7) < 0.018) px(x, y, 220, 220, 210, 170);

// --- distant skyline ---
const buildings = [
  [-8, 52, 96], [36, 46, 78], [78, 58, 102], [132, 40, 86],
  [166, 54, 72], [216, 50, 92], [260, 52, 80], [306, 42, 98],
];
for (const [bx, bw, top] of buildings) {
  rect(bx, top, bw, 126 - top, C.far);
  for (let wy = top + 6; wy < 118; wy += 8)
    for (let wx = bx + 5; wx < bx + bw - 4; wx += 7)
      if (hash(wx, wy, 3) < 0.16) rect(wx, wy, 2, 3, C.win, 210);
}

// --- warehouse wall ---
rect(16, 88, 288, 70, C.wall);
rect(16, 88, 288, 1, C.steel);
rect(16, 89, 288, 2, C.steelHi);
for (const sx of [64, 112, 160, 208, 256]) rect(sx, 88, 1, 70, C.seam);
rect(16, 122, 288, 1, C.seam);
// grime streaks
for (const [gx, gh] of [[30, 34], [92, 22], [150, 40], [222, 26], [282, 30]]) {
  for (let y = 88; y < 88 + gh; y++)
    for (let x = gx; x < gx + 3; x++) over(x, y, C.grime[0], C.grime[1], C.grime[2], 120);
}
// cracks
for (const [cx, cy] of [[44, 96], [120, 104], [198, 100], [262, 108]]) {
  for (let i = 0; i < 6; i++) px(cx + (i % 2), cy + i, C.seam[0], C.seam[1], C.seam[2]);
}

// --- girder + columns ---
rect(16, 88, 288, 6, C.steel);
rect(16, 88, 288, 2, C.steelHi);
rect(16, 92, 288, 2, C.steelDk);
for (let x = 24; x < 304; x += 16) rect(x, 91, 2, 2, C.steelDk);
for (const cx of [60, 180, 296]) {
  rect(cx, 94, 6, 64, C.steelDk);
  rect(cx, 94, 1, 64, C.steel);
  rect(cx + 5, 94, 1, 64, C.steelDk);
}

// --- chain-link fence (right) ---
for (const fx of [236, 268, 300]) {
  rect(fx, 92, 3, 64, C.steelDk);
  rect(fx, 92, 1, 64, C.steel);
}
for (let y = 96; y < 156; y += 4)
  for (let x = 232; x < 304; x++) {
    if ((x + y) % 4 === 0 || (x - y) % 4 === 0)
      over(x, y, C.steel[0], C.steel[1], C.steel[2], 130);
  }

// --- floodlights + beams ---
for (const lx of [84, 252]) {
  rect(lx - 1, 60, 3, 34, C.steelDk);
  rect(lx - 6, 54, 13, 6, C.steel);
  rect(lx - 4, 56, 9, 2, C.hazard);
  for (let y = 60; y < 152; y++) {
    const t = (y - 60) / 92;
    const half = 3 + t * 26;
    const a = Math.max(4, Math.round(46 * (1 - t)));
    for (let x = Math.floor(lx - half); x <= lx + half; x++)
      over(x, y, C.beam[0], C.beam[1], C.beam[2], a);
  }
}

// --- graffiti tag "DANGO" ---
const font = {
  D: ["110", "101", "101", "101", "110"],
  A: ["010", "101", "111", "101", "101"],
  N: ["101", "111", "111", "101", "101"],
  G: ["011", "100", "101", "101", "011"],
  O: ["010", "101", "101", "101", "010"],
};
function drawText(str, x0, y0, scale, c, a = 255) {
  let cx = x0;
  for (const ch of str) {
    const g = font[ch];
    if (g)
      for (let ry = 0; ry < 5; ry++)
        for (let rx = 0; rx < 3; rx++)
          if (g[ry][rx] === "1")
            rect(cx + rx * scale, y0 + ry * scale, scale, scale, c, a);
    cx += 4 * scale;
  }
}
for (let i = 0; i < 6; i++) {
  rect(104 - i * 4, 100 + i * 2, 12 + i * 2, 2, C.crimson, 210);
  rect(168 + i * 4, 100 + i * 2, 12 + i * 2, 2, C.crimson, 210);
}
for (let i = 0; i < 4; i++) {
  rect(108 - i * 3, 97 + i * 3, 7, 1, C.hazard, 170);
  rect(176 + i * 3, 97 + i * 3, 7, 1, C.hazard, 170);
}
drawText("DANGO", 114, 106, 3, C.crimson);
drawText("DANGO", 112, 104, 3, C.stencil);
rect(112, 126, 56, 3, C.hazard);
// splatter
for (let i = 0; i < 46; i++) {
  const a = hash(i, 11, 5) * Math.PI * 2;
  const r = 14 + hash(i, 12, 5) * 26;
  const x = 140 + Math.cos(a) * r;
  const y = 118 + Math.sin(a) * r * 0.6;
  const col = i % 3 === 0 ? C.crimson : i % 3 === 1 ? C.hazard : C.stencil;
  rect(Math.round(x), Math.round(y), 1 + (i % 2), 1 + (i % 3 === 0 ? 1 : 0), col, 220);
}

// --- foreground ledge ---
rect(0, 158, W, 22, C.ledge);
rect(16, 158, 288, 1, C.steel);
rect(16, 159, 288, 1, C.steelDk);
for (let x = 0; x < W; x++) {
  const c = (x % 16) < 8 ? C.hazard : C.far;
  rect(x, 172, 1, 8, c);
}

// --- character silhouette (sitting on ledge) ---
function cpx(x, y) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  px(x, y, C.sil[0], C.sil[1], C.sil[2]);
  mask[y * W + x] = 1;
}
function crect(x0, y0, w, h) {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) cpx(x, y);
}
function ccircle(cx0, cy0, r) {
  for (let y = -r; y <= r; y++)
    for (let x = -r; x <= r; x++)
      if (x * x + y * y <= r * r) cpx(cx0 + x, cy0 + y);
}
ccircle(50, 122, 6);
crect(44, 128, 14, 20);
crect(56, 132, 10, 5);   // arm reaching right
crect(64, 135, 4, 4);    // hand
crect(46, 146, 7, 18);   // leg over edge
crect(55, 146, 8, 10);   // bent leg
crect(55, 154, 11, 4);   // foot
// rim light on top contour
for (let i = 0; i < mask.length; i++) {
  const x = i % W;
  const y = Math.floor(i / W);
  if (mask[i] && (y === 0 || !mask[i - W])) px(x, y, C.hazard[0], C.hazard[1], C.hazard[2]);
}

// --- vignette ---
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const dx = (x - 160) / 170;
    const dy = (y - 95) / 105;
    const d = dx * dx + dy * dy;
    if (d > 0.62) over(x, y, 0, 0, 0, Math.min(90, Math.round((d - 0.62) * 160)));
  }

// --- PNG encode ---
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(b) {
  let c = 0xffffffff;
  for (const byte of b) c = crcTable[(c ^ byte) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
const raw = Buffer.alloc(H * (1 + W * 4));
for (let y = 0; y < H; y++) {
  const o = y * (1 + W * 4);
  raw[o] = 0;
  Buffer.from(buf.buffer, y * W * 4, W * 4).copy(raw, o + 1);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 6;
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);
const out = fileURLToPath(new URL("../public/hero-industrial.png", import.meta.url));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);
console.log(`wrote ${out} (${png.length} bytes)`);
