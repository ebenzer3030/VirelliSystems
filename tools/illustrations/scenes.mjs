// Source for the still 3D illustrations in public/illustrations.
// Same shapes, colours and camera as components/system/scene.ts.
// Bundle for a browser page, then call window.renderScene(name, width, height)
// to get a transparent PNG data URL.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const C = { white: 0xffffff, shell: 0xe9ebef, grey: 0xc3c8d1, dark: 0x2a3247, navy: 0x0b1533, blue: 0x3d5cff, pale: 0xb4c2ff, road: 0x5b606c, amber: 0xffc247, red: 0xf04438, green: 0x5f9b7c };
const mats = {};
const mat = (c) => (mats[c] ??= new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 }));
const add = (p, geo, c, [x, y, z], r = [0, 0, 0]) => {
  const m = new THREE.Mesh(geo, mat(c));
  m.position.set(x, y, z); m.rotation.set(...r); m.castShadow = m.receiveShadow = true; p.add(m); return m;
};
const box = (p, [w, h, d], pos, c, rad = 0.05, r) => {
  const k = Math.min(rad, Math.min(w, h, d) / 2 - 0.001);
  return add(p, k > 0.004 ? new RoundedBoxGeometry(w, h, d, 3, k) : new THREE.BoxGeometry(w, h, d), c, pos, r);
};
const cyl = (p, rad, h, pos, c, r, seg = 40) => add(p, new THREE.CylinderGeometry(rad, rad, h, seg), c, pos, r);
const group = (p, pos = [0, 0, 0], ry = 0) => { const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = ry; p.add(g); return g; };
const panel = (p, [w, h], pos, draw, r = [0, 0, 0]) => {
  const cv = document.createElement("canvas"); cv.width = w * 300; cv.height = h * 300;
  const c = cv.getContext("2d"); c.scale(3, 3); draw(c, w * 100, h * 100);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
  m.position.set(...pos); m.rotation.set(...r); p.add(m); return m;
};
const text = (c, s, x, y, px, color = "#0B1533", weight = 700, align = "left") => {
  c.fillStyle = color; c.font = `${weight} ${px}px SG, system-ui, sans-serif`; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y);
};
const rr = (c, x, y, w, h, r, color) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const tick = (c, x, y, s, color = "#3D5CFF", lw = 5) => { c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + s * 0.35, y + s * 0.35); c.lineTo(x + s, y - s * 0.45); c.stroke(); };

const desk = (p, w = 5.4, d = 2.6) => {
  box(p, [w, 0.16, d], [0, 1.2, 0], C.white, 0.06);
  for (const x of [-w / 2 + 0.25, w / 2 - 0.25]) for (const z of [-d / 2 + 0.25, d / 2 - 0.25]) box(p, [0.13, 1.14, 0.13], [x, 0.57, z], C.grey, 0.02);
  return 1.28;
};
const monitor = (p, pos, draw, w = 2.4, h = 1.5, ry = 0) => {
  const g = group(p, pos, ry);
  box(g, [0.8, 0.07, 0.5], [0, 0.035, 0], C.grey, 0.03); box(g, [0.16, 0.5, 0.1], [0, 0.3, -0.06], C.grey, 0.02);
  box(g, [w, h, 0.12], [0, 0.5 + h / 2, 0], C.navy, 0.06);
  panel(g, [w - 0.16, h - 0.16], [0, 0.5 + h / 2, 0.064], draw); return g;
};
const phone = (p, pos, draw, ry = 0, k = 1) => {
  const g = group(p, pos, ry); g.scale.setScalar(k);
  box(g, [1.3, 0.14, 0.9], [0, 0.07, 0.08], C.grey, 0.06);
  const b = group(g, [0, 0.12, 0]); b.rotation.x = -0.16;
  box(b, [1.15, 2.2, 0.16], [0, 1.1, 0], C.navy, 0.08); panel(b, [1.0, 2.04], [0, 1.1, 0.084], draw); return g;
};
const ringing = (time, label, color = "#3D5CFF") => (c, W, H) => {
  rr(c, 0, 0, W, H, 9, color); text(c, time, W / 2, H * 0.24, 29, "#fff", 700, "center"); text(c, label, W / 2, H * 0.37, 12.5, "#fff", 500, "center");
  for (const [x, k] of [[0.29, "#F04438"], [0.71, "#22B573"]]) { c.fillStyle = k; c.beginPath(); c.arc(W * x, H * 0.78, 13, 0, 7); c.fill(); }
};
const missed = (n) => (c, W, H) => {
  rr(c, 0, 0, W, H, 9, "#F2F3F5"); rr(c, W / 2 - 26, H * 0.16, 52, 52, 26, "#F04438"); text(c, n, W / 2, H * 0.16 + 27, 31, "#fff", 700, "center");
  text(c, "missed", W / 2, H * 0.53, 16, "#0B1533", 700, "center"); text(c, "calls", W / 2, H * 0.62, 16, "#0B1533", 700, "center");
};
const avaBox = (p, pos, k = 1, ry = 0) => {
  const g = group(p, pos, ry); g.scale.setScalar(k);
  box(g, [2.5, 0.22, 1.5], [0, 0.11, 0], C.grey, 0.08); box(g, [2.2, 1.75, 1.2], [0, 1.09, 0], C.white, 0.16); box(g, [1.8, 1.0, 0.06], [0, 1.28, 0.6], C.navy, 0.03);
  [0.3, 0.62, 0.42, 0.82, 0.55, 0.78, 0.4, 0.6, 0.28].forEach((h, i) => { const b = box(g, [0.09, h, 0.05], [-0.68 + i * 0.17, 1.28, 0.65], C.blue, 0.02); b.material = b.material.clone(); b.material.emissive.setHex(C.blue); b.material.emissiveIntensity = 0.6; });
  panel(g, [0.9, 0.34], [0, 0.5, 0.606], (c, W, H) => text(c, "Ava", W / 2, H / 2, 25, "#0B1533", 700, "center")); return g;
};
const bubble = (p, pos, lines, blue, w) => {
  const g = group(p, pos), h = 0.34 + lines.length * 0.3;
  box(g, [w, h, 0.16], [0, 0, 0], blue ? C.blue : C.white, 0.08); box(g, [0.24, 0.24, 0.12], [blue ? w / 2 - 0.35 : -w / 2 + 0.35, -h / 2, 0], blue ? C.blue : C.white, 0.02, [0, 0, Math.PI / 4]);
  panel(g, [w, h], [0, 0, 0.085], (c, W, H) => lines.forEach((l, i) => text(c, l, 17, H / 2 + (i - (lines.length - 1) / 2) * 29, 23, blue ? "#fff" : "#0B1533", 600))); return g;
};
const sheet = (p, pos, ry, c = C.white, tilt = 0) => {
  const g = group(p, pos, ry); g.rotation.x = tilt; box(g, [0.75, 0.02, 1.0], [0, 0, 0], c, 0);
  panel(g, [0.75, 1.0], [0, 0.013, 0], (x, W) => { for (let i = 0; i < 6; i++) { x.fillStyle = "#AEB4C0"; x.fillRect(11, 14 + i * 13, i % 3 === 2 ? W * 0.45 : W - 22, 4.5); } }, [-Math.PI / 2, 0, 0]); return g;
};
const note = (p, pos, ry, s) => { const g = group(p, pos, ry); box(g, [0.5, 0.02, 0.5], [0, 0, 0], C.amber, 0); if (s) panel(g, [0.5, 0.5], [0, 0.013, 0], (c, W, H) => { text(c, s, W / 2, H / 2, 12, "#0B1533", 700, "center"); }, [-Math.PI / 2, 0, 0]); };
const mug = (p, pos) => { cyl(p, 0.19, 0.4, [pos[0], pos[1] + 0.2, pos[2]], C.blue); cyl(p, 0.16, 0.01, [pos[0], pos[1] + 0.401, pos[2]], C.dark); add(p, new THREE.TorusGeometry(0.12, 0.035, 10, 24), C.blue, [pos[0] + 0.21, pos[1] + 0.2, pos[2]]); };
const plant = (p, [x, y, z], k = 1) => { const g = group(p, [x, y, z]); g.scale.setScalar(k); box(g, [0.62, 0.3, 0.62], [0, 0.15, 0], C.grey); box(g, [0.1, 0.7, 0.1], [0, 0.6, 0], C.dark, 0.02); const m = add(g, new THREE.IcosahedronGeometry(0.52, 4), C.green, [0, 1.25, 0]); m.scale.y = 1.15; };
const gear = (p, pos, R, c, r) => { const g = group(p, pos); if (r) g.rotation.set(...r); cyl(g, R, 0.4, [0, 0, 0], c, [Math.PI / 2, 0, 0], 48); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; box(g, [R * 0.36, R * 0.36, 0.4], [Math.cos(a) * R * 1.05, Math.sin(a) * R * 1.05, 0], c, 0.05, [0, 0, a]); } cyl(g, R * 0.4, 0.44, [0, 0, 0], C.navy, [Math.PI / 2, 0, 0]); return g; };

const scenes = {
  messy(w) {
    const y = desk(w);
    monitor(w, [-0.3, y, -0.75], (c, W, H) => {
      rr(c, 0, 0, W, H, 2, "#DDE0E6");
      for (const [x, yy, a, b, k] of [[10, 10, 110, 72, "#fff"], [84, 24, 120, 70, "#F7F8FA"], [34, 52, 118, 70, "#fff"], [128, 66, 84, 58, "#fff"]]) { rr(c, x - 1, yy - 1, a + 2, b + 2, 3, "#9AA1B0"); rr(c, x, yy, a, b, 3, k); rr(c, x, yy, a, 9, 2, "#4A5470"); for (let i = 0; i < 4; i++) { c.fillStyle = "#C3C8D1"; c.fillRect(x + 7, yy + 17 + i * 11, a * (0.5 + (i % 3) * 0.14), 4); } }
    });
    phone(w, [1.95, y, -0.5], missed("4"), -0.2, 0.72);
    for (let i = 0; i < 16; i++) box(w, [0.78, 0.045, 1.02], [-2.05 + Math.sin(i * 2.3) * 0.07, y + 0.025 + i * 0.046, -0.5 + Math.cos(i * 1.7) * 0.06], i % 5 === 3 ? C.pale : C.white, 0, [0, Math.sin(i * 1.9) * 0.14, 0]);
    sheet(w, [-2.05, y + 0.78, -0.5], 0.2);
    sheet(w, [-1.2, y + 0.012, 0.65], 0.5); sheet(w, [-0.55, y + 0.034, 0.8], -0.35); sheet(w, [0.35, y + 0.012, 0.6], 0.25); sheet(w, [0.9, y + 0.034, 0.75], -0.6);
    note(w, [-0.1, y + 0.06, 0.45], 0.3, "Call Sam"); note(w, [1.75, y + 0.015, 0.75], -0.25, "Quote?"); note(w, [-2.2, y + 0.015, 0.85], 0.15, "URGENT");
    mug(w, [2.3, y, 0.55]);
    sheet(w, [-1.4, 0.02, 2.0], 0.8); sheet(w, [1.1, 0.02, 2.2], -0.5); sheet(w, [2.9, 0.02, 1.7], 0.3);
    add(w, new THREE.IcosahedronGeometry(0.24, 1), C.white, [0.0, 0.22, 2.1], [0.4, 0.2, 0]); add(w, new THREE.IcosahedronGeometry(0.2, 1), C.white, [2.1, 0.18, 2.3], [0.9, 0.2, 0]);
  },
  tidy(w) {
    const y = desk(w);
    monitor(w, [-0.35, y, -0.4], (c, W, H) => {
      rr(c, 0, 0, W, H, 2, "#fff"); text(c, "Today", 14, 20, 17);
      ["Calls answered", "Jobs booked", "Follow-ups sent", "Paperwork filed"].forEach((s, i) => { rr(c, 14, 36 + i * 27, 19, 19, 5, "#3D5CFF"); tick(c, 18, 46 + i * 27, 11, "#fff", 3); text(c, s, 42, 46 + i * 27, 14.5, "#0B1533", 600); });
    }, 2.6, 1.7);
    phone(w, [1.9, y, -0.25], (c, W, H) => { rr(c, 0, 0, W, H, 9, "#0F1B40"); text(c, "0", W / 2, H * 0.36, 48, "#fff", 700, "center"); text(c, "missed calls", W / 2, H * 0.56, 13.5, "#fff", 600, "center"); }, -0.2, 0.72);
    mug(w, [0.95, y, 0.7]); plant(w, [-2.15, y, -0.3], 0.62);
  },
  agents(w) { avaBox(w, [0, 0, 0], 1.15); bubble(w, [-1.15, 3.1, 0.3], ["Any spots", "on Thursday?"], false, 1.95); bubble(w, [1.35, 3.55, 0.3], ["2:30 pm", "is free."], true, 1.5); },
  automation(w) {
    box(w, [6.6, 0.3, 1.5], [0, 0.85, 0], C.dark, 0.14); box(w, [6.7, 0.16, 0.12], [0, 0.88, 0.78], C.grey, 0.04); box(w, [6.7, 0.16, 0.12], [0, 0.88, -0.78], C.grey, 0.04);
    for (const x of [-2.8, 2.8]) for (const z of [-0.6, 0.6]) box(w, [0.16, 0.8, 0.16], [x, 0.4, z], C.grey, 0.02);
    box(w, [1.9, 2.1, 2.1], [0, 1.75, 0], C.white, 0.14); box(w, [1.94, 0.2, 2.14], [0, 2.45, 0], C.blue, 0.02); box(w, [0.06, 1.05, 1.35], [-0.95, 1.5, 0], C.navy, 0.02); box(w, [0.06, 1.05, 1.35], [0.95, 1.5, 0], C.navy, 0.02);
    gear(w, [-0.22, 1.6, 1.08], 0.36, C.pale); gear(w, [0.42, 1.98, 1.08], 0.22, C.blue);
    sheet(w, [-2.9, 1.03, 0.1], 0.5); sheet(w, [-2.05, 1.03, -0.05], -0.4); sheet(w, [-2.5, 1.06, 0.15], 1.1);
    for (const x of [1.6, 2.7]) { box(w, [0.85, 0.1, 1.05], [x, 1.06, 0], C.blue, 0.04); panel(w, [0.7, 0.7], [x, 1.115, 0], (c) => tick(c, 16, 36, 38, "#fff", 8), [-Math.PI / 2, 0, 0]); }
  },
  dashboard(w) {
    monitor(w, [-0.5, 0, 0], (c, W, H) => {
      rr(c, 0, 0, W, H, 2, "#fff"); rr(c, 0, 0, 52, H, 2, "#0B1533"); for (let i = 0; i < 5; i++) rr(c, 11, 18 + i * 24, 30, 7, 3, i ? "#3A4669" : "#3D5CFF");
      for (let i = 0; i < 3; i++) { rr(c, 66 + i * 92, 14, 82, 44, 5, "#F2F3F5"); rr(c, 75 + i * 92, 23, 34, 6, 3, "#C3C8D1"); rr(c, 75 + i * 92, 37, [50, 38, 58][i], 11, 3, i === 1 ? "#3D5CFF" : "#0B1533"); }
      [38, 56, 47, 74, 66, 92, 104].forEach((h, i) => rr(c, 72 + i * 24, H - 16 - h, 15, h, 3, i === 6 ? "#3D5CFF" : "#B4C2FF"));
      for (let i = 0; i < 5; i++) { rr(c, 254, 78 + i * 24, 12, 12, 6, i < 3 ? "#3D5CFF" : "#DDE0E6"); rr(c, 274, 81 + i * 24, [56, 44, 62, 50, 40][i], 6, 3, "#C3C8D1"); }
    }, 3.7, 2.3);
    phone(w, [2.15, 0, 0.75], (c, W, H) => { rr(c, 0, 0, W, H, 9, "#fff"); text(c, "Jobs", 12, 22, 17); for (let i = 0; i < 4; i++) { rr(c, 10, 42 + i * 38, W - 20, 30, 5, i ? "#F2F3F5" : "#3D5CFF"); rr(c, 18, 54 + i * 38, 44, 6, 3, i ? "#AEB4C0" : "#fff"); } }, -0.25, 0.85);
  },
  integrations(w) {
    box(w, [1.5, 1.3, 1.5], [0, 0.65, 0], C.blue, 0.16); panel(w, [1.1, 0.8], [0, 0.66, 0.756], (c, W, H) => tick(c, 30, H / 2 + 4, 50, "#fff", 10));
    for (const [x, z, s] of [[-2.7, -1.5, "Email"], [2.7, -1.5, "Calendar"], [-2.7, 1.6, "CRM"], [2.7, 1.6, "Accounts"]]) {
      box(w, [1.75, 1.0, 1.2], [x, 0.5, z], C.white, 0.12); panel(w, [1.7, 0.6], [x, 0.5, z + 0.605], (c, W, H) => text(c, s, W / 2, H / 2, 27, "#0B1533", 700, "center"));
      const sx = Math.sign(x); box(w, [1.55, 0.16, 0.16], [sx * 1.45, 0.2, z], C.pale, 0.06); box(w, [0.16, 0.16, Math.abs(z) + 0.1], [sx * 0.62, 0.2, z / 2], C.pale, 0.06); cyl(w, 0.17, 0.22, [sx * 1.72, 0.2, z], C.amber, [0, 0, Math.PI / 2]);
    }
  },
  closed(w) {
    const s = group(w, [-1.6, 0, -0.5]);
    box(s, [3.4, 2.7, 2.2], [0, 1.35, 0], C.shell, 0.05); box(s, [3.55, 0.16, 2.35], [0, 2.75, 0], C.dark, 0.04); box(s, [0.8, 1.7, 0.05], [-1.0, 0.85, 1.11], C.dark, 0.02); box(s, [1.7, 1.15, 0.05], [0.6, 1.15, 1.11], C.dark, 0.02);
    for (let i = 0; i < 8; i++) { const a = box(s, [0.425, 0.08, 0.8], [-1.49 + i * 0.425, 2.2, 1.42], i % 2 ? C.white : C.blue, 0); a.rotation.x = 0.35; }
    box(s, [0.95, 0.46, 0.06], [0.6, 1.2, 1.18], C.white, 0.03); panel(s, [0.95, 0.46], [0.6, 1.2, 1.215], (c, W, H) => text(c, "Closed", W / 2, H / 2, 22, "#0B1533", 700, "center"));
    phone(w, [3.75, 0, 0.5], ringing("9:42", "Incoming call"), -0.15, 0.95); avaBox(w, [1.85, 0, 1.5], 0.95);
    add(w, new THREE.SphereGeometry(0.42, 40, 30), C.shell, [2.5, 3.9, -1.2]);
  },
  discover(w) {
    box(w, [3, 0.14, 2.6], [0, 0.07, 0], C.white, 0.05); for (const [x, z, k] of [[-0.95, -0.75, C.grey], [0.85, -0.75, C.grey], [-0.95, 0.7, C.grey], [0.85, 0.7, C.red]]) box(w, [0.8, 0.12, 0.55], [x, 0.2, z], k, 0.04);
    box(w, [1.0, 0.03, 0.07], [-0.05, 0.155, -0.75], C.dark, 0); box(w, [0.07, 0.03, 0.9], [0.85, 0.155, -0.05], C.dark, 0); box(w, [1.0, 0.03, 0.07], [-0.05, 0.155, 0.7], C.dark, 0);
    const g = group(w, [0.95, 1.0, 0.75]); g.rotation.set(-0.95, 0, -0.65); add(g, new THREE.TorusGeometry(0.72, 0.11, 18, 60), C.blue, [0, 0, 0]); cyl(g, 0.12, 1.35, [0, -1.48, 0], C.navy);
    const l = new THREE.Mesh(new THREE.CircleGeometry(0.68, 48), new THREE.MeshBasicMaterial({ color: 0xb4c2ff, transparent: true, opacity: 0.3 })); g.add(l);
  },
  design(w) {
    box(w, [3.4, 0.1, 2.6], [0, 0.05, 0], C.blue, 0.03);
    panel(w, [3.3, 2.5], [0, 0.106, 0], (c, W, H) => { c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 0.8; for (let i = 0; i < W; i += 16) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); } for (let i = 0; i < H; i += 16) { c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); } c.strokeStyle = "#fff"; c.lineWidth = 4; c.strokeRect(28, 34, 78, 52); c.strokeRect(212, 34, 88, 52); c.strokeRect(116, 160, 96, 60); c.beginPath(); c.moveTo(106, 60); c.lineTo(212, 60); c.moveTo(256, 86); c.lineTo(256, 190); c.lineTo(212, 190); c.stroke(); }, [-Math.PI / 2, 0, 0]);
    cyl(w, 0.17, 2.7, [-1.95, 0.17, 0.25], C.white, [Math.PI / 2, 0, 0]);
    const p = group(w, [0.95, 0.98, 0.75]); p.rotation.set(0.35, 0, -0.75); cyl(p, 0.12, 1.7, [0, 0.35, 0], C.amber, [0, 0, 0], 6); add(p, new THREE.ConeGeometry(0.12, 0.34, 6), C.navy, [0, -0.67, 0], [Math.PI, 0, 0]); cyl(p, 0.125, 0.22, [0, 1.3, 0], C.red, [0, 0, 0], 20);
  },
  build(w) {
    for (const [x, y, z, c] of [[-1.0, 0.45, 0, C.white], [0, 0.45, 0, C.pale], [1.0, 0.45, 0, C.white], [-1.0, 1.42, 0, C.pale], [0, 1.42, 0, C.white]]) box(w, [0.94, 0.9, 0.94], [x, y, z], c, 0.08);
    box(w, [0.94, 0.9, 0.94], [1.0, 2.15, 0], C.blue, 0.08); cyl(w, 0.03, 1.05, [1.0, 3.1, 0], C.dark);
    box(w, [0.24, 3.8, 0.24], [-2.1, 1.9, -0.4], C.amber, 0.03); box(w, [4.0, 0.22, 0.24], [-0.4, 3.72, -0.2], C.amber, 0.03); box(w, [0.9, 0.16, 0.9], [-2.1, 0.08, -0.4], C.dark, 0.04);
  },
  support(w) {
    gear(w, [-0.5, 1.45, 0], 1.0, C.white); gear(w, [1.15, 2.35, -0.05], 0.55, C.blue); box(w, [3.2, 0.18, 1.3], [0, 0.09, 0], C.grey, 0.06);
    const s = group(w, [1.0, 0.95, 0.75]); s.rotation.z = -0.5; box(s, [0.26, 1.7, 0.16], [0, 0, 0], C.amber, 0.06); add(s, new THREE.TorusGeometry(0.27, 0.12, 14, 36, 4.6), C.amber, [0, 1.05, 0], [0, 0, 2.4]); add(s, new THREE.TorusGeometry(0.2, 0.1, 14, 36), C.amber, [0, -0.98, 0]);
  },
  clinic(w) {
    const c = group(w, [-0.6, 0, 0]);
    box(c, [4.2, 2.3, 2.1], [0, 1.15, 0], C.white); box(c, [4.4, 0.16, 2.3], [0, 2.36, 0], C.blue, 0.04); panel(c, [1.9, 0.5], [-0.9, 1.95, 1.062], (x, W, H) => text(x, "Clinic", 6, H / 2, 38));
    box(c, [2.1, 1.15, 0.05], [-0.8, 0.98, 1.06], C.pale, 0.01); box(c, [0.05, 1.15, 0.07], [-0.8, 0.98, 1.07], C.white, 0); box(c, [1.05, 1.65, 0.05], [1.2, 0.83, 1.06], C.pale, 0.01); box(c, [0.04, 1.65, 0.07], [1.2, 0.83, 1.07], C.white, 0);
    for (const x of [-1.8, -0.7, 0.4, 1.5, 2.6]) box(w, [1.06, 0.04, 1.0], [x, 0.02, 1.95], C.shell, 0.01);
    plant(w, [2.3, 0, 0.2], 1.15); plant(w, [3.3, 0, -0.5], 0.9);
    const p = group(w, [1.9, 0.04, 1.95]); add(p, new THREE.CapsuleGeometry(0.2, 0.36, 6, 18), C.blue, [0, 0.93, 0]); add(p, new THREE.SphereGeometry(0.18, 24, 18), 0xb98263, [0, 1.48, 0]); add(p, new THREE.SphereGeometry(0.194, 24, 12, 0, 6.3, 0, 1.4), C.navy, [0, 1.51, 0], [0, 0, -0.35]);
    for (const [z, r] of [[-0.09, 0.45], [0.09, -0.45]]) add(p, new THREE.CapsuleGeometry(0.08, 0.5, 4, 10), C.navy, [Math.sin(r) * 0.3, 0.36, z], [0, 0, r]);
  },
  transport(w) {
    const d = group(w, [1.6, 0, -1.3]); box(d, [4.4, 2.5, 2], [0, 1.25, 0], C.shell); box(d, [4.6, 0.18, 2.2], [0, 2.56, 0], C.blue, 0.04);
    for (const x of [-1.4, 0, 1.4]) { box(d, [1.15, 1.6, 0.05], [x, 0.8, 1.01], C.white, 0.01); for (let i = 0; i < 5; i++) box(d, [1.15, 0.03, 0.03], [x, 0.3 + i * 0.28, 1.04], C.grey, 0); }
    box(w, [8, 0.02, 1.9], [0.2, 0.01, 1.1], C.road, 0); for (let i = 0; i < 7; i++) box(w, [0.6, 0.01, 0.08], [-3.3 + i * 1.15, 0.026, 1.1], C.white, 0);
    const t = group(w, [-0.9, 0.02, 1.1]); t.scale.setScalar(1.3);
    box(t, [3, 0.14, 0.72], [0.1, 0.42, 0], C.dark, 0.03); box(t, [2.15, 1.2, 0.98], [0.55, 1.1, 0], C.white); box(t, [2.16, 0.16, 1], [0.55, 0.78, 0], C.blue, 0.01); box(t, [0.82, 0.98, 0.94], [-1.05, 0.9, 0], C.blue, 0.12); box(t, [0.05, 0.4, 0.78], [-1.455, 1.1, 0], C.navy, 0.02); box(t, [0.4, 0.34, 0.97], [-1.12, 1.12, 0], C.navy, 0.01);
    for (const z of [-0.32, 0.32]) box(t, [0.05, 0.11, 0.16], [-1.47, 0.64, z], C.amber, 0.02);
    for (const x of [-1, 0.7, 1.28]) for (const z of [-0.42, 0.42]) { cyl(t, 0.27, 0.2, [x, 0.27, z], C.navy, [Math.PI / 2, 0, 0], 28); cyl(t, 0.12, 0.22, [x, 0.27, z], C.grey, [Math.PI / 2, 0, 0], 6); }
  },
};

window.sceneNames = Object.keys(scenes);
window.renderScene = (name, W, H) => {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const s = new THREE.Scene(), w = new THREE.Group(); s.add(w, new THREE.HemisphereLight(0xffffff, 0xc9cfdc, 1.75));
  const sun = new THREE.DirectionalLight(0xffffff, 1.9); sun.position.set(-3.5, 15, 6.5); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 5; sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); s.add(sun);
  scenes[name](w);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80); cam.position.set(7.5, 13, 17).multiplyScalar(1.1); cam.position.y *= 0.8; cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); w.updateMatrixWorld(true);
  const b = new THREE.Box3(), v = new THREE.Vector3();
  w.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) b.expandByPoint(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse)); });
  const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: 0, opacity: 0.34 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; s.add(g);
  const sw = b.max.x - b.min.x, sh = b.max.y - b.min.y, A = W / H, half = Math.max(sh / 2, (sw * 1.16) / 2 / A) * 1.05, cx = (b.min.x + b.max.x) / 2 + sw * 0.05, cy = (b.min.y + b.max.y) / 2;
  Object.assign(cam, { left: cx - half * A, right: cx + half * A, top: cy + half, bottom: cy - half }); cam.updateProjectionMatrix(); r.render(s, cam);
  const out = r.domElement.toDataURL("image/png"); r.dispose(); r.forceContextLoss(); return out;
};
