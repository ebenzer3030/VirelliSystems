import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// A small 3D model that tells two stories on one set: a freight job, and a
// missed call that becomes a clinic booking. The phone, Ava and the board are
// shared; the front half of the set swaps.
// Everything on screen is a function of (story, step, progress), so any moment can be
// drawn on its own. That is what makes the step buttons and reduced motion work.

export const STEP_COUNT = 5;

export type Story = "freight" | "clinic";

export type SystemScene = {
  render: (story: Story, step: number, progress: number, time: number) => void;
  resize: () => void;
  turn: (dx: number) => void;
  dispose: () => void;
};

const C = {
  white: 0xffffff,
  shell: 0xe9ebef,
  grey: 0xc3c8d1,
  dark: 0x2a3247,
  navy: 0x0b1533,
  blue: 0x3d5cff,
  paleBlue: 0xb4c2ff,
  road: 0x5b606c,
  lamp: 0xffb020,
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const span = (p: number, a: number, b: number) => ease((p - a) / (b - a));

export function createSystemScene(canvas: HTMLCanvasElement, still = false): SystemScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const world = new THREE.Group();
  scene.add(world);
  const freightSet = new THREE.Group();
  const clinicSet = new THREE.Group();
  world.add(freightSet, clinicSet);
  // Helpers below add to whichever set is being built.
  let stage: THREE.Group = world;

  scene.add(new THREE.HemisphereLight(0xffffff, 0xc9cfdc, 1.75));
  const sun = new THREE.DirectionalLight(0xffffff, 1.9);
  sun.position.set(-6, 14, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 40 });
  scene.add(sun);

  const mats = new Map<number, THREE.MeshStandardMaterial>();
  const mat = (color: number) => {
    let m = mats.get(color);
    if (!m) {
      m = new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0 });
      mats.set(color, m);
    }
    return m;
  };
  const ownMat = (color: number) => new THREE.MeshStandardMaterial({ color, roughness: 0.6 });

  type Parent = THREE.Object3D;
  const box = (
    parent: Parent,
    [w, h, d]: [number, number, number],
    [x, y, z]: [number, number, number],
    material: number | THREE.Material,
    radius = 0.05,
  ) => {
    const r = Math.min(radius, Math.min(w, h, d) / 2 - 0.001);
    const geo = r > 0.004 ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, typeof material === "number" ? mat(material) : material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const group = (x: number, y: number, z: number, ry = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    stage.add(g);
    return g;
  };

  const textures: THREE.Texture[] = [];
  const panel = (
    parent: Parent,
    [w, h]: [number, number],
    [x, y, z]: [number, number, number],
    draw: (c: CanvasRenderingContext2D, W: number, H: number) => void,
  ) => {
    const cv = document.createElement("canvas");
    cv.width = Math.round(w * 220);
    cv.height = Math.round(h * 220);
    const ctx = cv.getContext("2d");
    if (ctx) draw(ctx, cv.width, cv.height);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    textures.push(tex);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }),
    );
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const font = (weight: number, px: number) => `${weight} ${px}px system-ui, -apple-system, "Segoe UI", Arial, sans-serif`;

  // Ground only catches shadows, so the page background shows through.
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.34 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  world.add(ground);

  // --- The line every job follows -------------------------------------------
  const BACK = -2.7;
  const FRONT = 2.5;
  const flat = (w: number, d: number, x: number, z: number, color: number, y = 0.012) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(color));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    stage.add(m);
    return m;
  };
  flat(10.4, 0.16, 0, BACK + 1.25, C.paleBlue);
  flat(0.16, 2.35, 5.2, -0.355, C.paleBlue);
  stage = freightSet;
  // Road between the depot and the customer
  flat(8.1, 1.55, 1.35, FRONT + 0.55, C.road, 0.01);
  for (let i = 0; i < 8; i++) flat(0.5, 0.07, -2.3 + i * 1.05, FRONT + 0.55, C.white, 0.016);
  flat(1.5, 0.16, -3.45, FRONT + 0.55, C.paleBlue);

  stage = world;

  // --- 1. Phone --------------------------------------------------------------
  const phone = group(-5.2, 0, BACK, 0.14);
  box(phone, [1.9, 0.16, 1.1], [0, 0.08, 0.1], C.grey, 0.08);
  const handset = new THREE.Group();
  handset.position.set(0, 0.16, 0);
  handset.rotation.x = -0.16;
  phone.add(handset);
  box(handset, [1.5, 2.9, 0.2], [0, 1.45, 0], C.navy, 0.1);
  const call = (time: string, label: string, ringing: boolean) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    c.fillStyle = ringing ? "#3D5CFF" : "#18213F";
    c.beginPath();
    c.roundRect(0, 0, W, H, 26);
    c.fill();
    c.textAlign = "center";
    c.fillStyle = "#fff";
    c.font = font(700, 66);
    c.fillText(time, W / 2, H * 0.24);
    c.font = font(500, 30);
    c.fillText(label, W / 2, H * 0.36);
    if (ringing) {
      for (const [x, col] of [[0.29, "#F04438"], [0.71, "#22B573"]] as const) {
        c.fillStyle = col;
        c.beginPath();
        c.arc(W * x, H * 0.78, 34, 0, 7);
        c.fill();
      }
    } else {
      c.fillStyle = "#6E8CFF";
      [22, 48, 76, 40, 62, 30].forEach((h, i) => c.fillRect(W / 2 - 82 + i * 29, H * 0.68 - h / 2, 14, h));
    }
  };
  const face = (time: string, label: string, ringing = false) =>
    panel(handset, [1.32, 2.68], [0, 1.45, 0.106], call(time, label, ringing));
  const faces = {
    freight: { ringing: face("9:42", "Incoming call", true), after: face("9:42", "Answered") },
    clinic: { ringing: face("12:40", "Incoming call", true), after: face("12:40", "Sent to Ava") },
  };

  // --- 2. Ava ----------------------------------------------------------------
  const ava = group(-0.3, 0, BACK);
  box(ava, [2.5, 0.22, 1.5], [0, 0.11, 0], C.grey, 0.08);
  box(ava, [2.2, 1.75, 1.2], [0, 1.09, 0], C.white, 0.16);
  box(ava, [1.8, 1.0, 0.06], [0, 1.28, 0.6], C.navy, 0.03);
  panel(ava, [0.9, 0.3], [0, 0.5, 0.606], (c, W, H) => {
    c.fillStyle = "#0B1533";
    c.font = font(700, 50);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("Ava", W / 2, H / 2);
  });
  const barMat = ownMat(C.blue);
  barMat.emissive.setHex(C.blue);
  barMat.emissiveIntensity = 0.55;
  const bars = Array.from({ length: 9 }, (_, i) => box(ava, [0.09, 0.8, 0.05], [-0.68 + i * 0.17, 1.28, 0.65], barMat, 0.02));

  // --- 3. Job board ----------------------------------------------------------
  const board = group(5.1, 0, BACK, -0.14);
  box(board, [0.12, 1.0, 0.12], [-1.1, 0.5, 0], C.grey);
  box(board, [0.12, 1.0, 0.12], [1.1, 0.5, 0], C.grey);
  box(board, [0.5, 0.08, 1.0], [-1.1, 0.04, 0], C.grey);
  box(board, [0.5, 0.08, 1.0], [1.1, 0.04, 0], C.grey);
  box(board, [2.9, 2.2, 0.16], [0, 1.85, 0], C.white, 0.08);
  const boardTitle = (text: string) =>
    panel(board, [2.6, 0.34], [0, 2.7, 0.086], (c, W, H) => {
      c.fillStyle = "#0B1533";
      c.font = font(700, 44);
      c.textBaseline = "middle";
      c.fillText(text, 8, H / 2);
    });
  const titles = { freight: boardTitle("Tomorrow"), clinic: boardTitle("Thursday") };
  const tiles: THREE.Mesh[] = [];
  for (let r = 0; r < 3; r++)
    for (let k = 0; k < 4; k++)
      tiles.push(box(board, [0.56, 0.44, 0.06], [-0.98 + k * 0.655, 2.24 - r * 0.53, 0.1], [0, 1, 3, 4, 7, 9].includes(r * 4 + k) ? C.grey : C.shell, 0.03));
  const jobMat = ownMat(C.blue);
  const jobTile = box(board, [0.56, 0.44, 0.1], [-0.98 + 2 * 0.655, 2.24 - 0.53, 0.14], jobMat, 0.03);

  stage = freightSet;

  // --- 4. Depot, truck, customer ---------------------------------------------
  const depot = group(5.75, 0, FRONT - 0.65);
  box(depot, [2.5, 1.9, 1.7], [0, 0.95, 0], C.shell, 0.04);
  box(depot, [2.66, 0.14, 1.86], [0, 1.95, 0], C.blue, 0.04);
  for (const x of [-0.62, 0.62]) {
    box(depot, [0.95, 1.25, 0.05], [x, 0.63, 0.86], C.white, 0.01);
    for (let i = 0; i < 4; i++) box(depot, [0.95, 0.025, 0.03], [x, 0.3 + i * 0.27, 0.89], C.grey, 0);
  }

  const shop = group(-1.75, 0, FRONT - 0.95);
  box(shop, [1.7, 1.35, 1.2], [0, 0.68, 0], C.white, 0.04);
  box(shop, [0.42, 0.85, 0.05], [-0.48, 0.43, 0.61], C.dark, 0.01);
  box(shop, [0.75, 0.55, 0.05], [0.3, 0.68, 0.61], C.paleBlue, 0.01);
  for (let i = 0; i < 6; i++) {
    const awning = box(shop, [0.284, 0.06, 0.5], [-0.71 + i * 0.284, 1.2, 0.78], i % 2 ? C.white : C.blue, 0);
    awning.rotation.x = 0.35;
  }

  const truck = new THREE.Group();
  stage.add(truck);
  box(truck, [3.0, 0.14, 0.72], [0.1, 0.42, 0], C.dark, 0.03);
  box(truck, [2.15, 1.2, 0.98], [0.55, 1.1, 0], C.white, 0.05);
  box(truck, [2.16, 0.16, 1.0], [0.55, 0.78, 0], C.blue, 0.01);
  box(truck, [0.82, 0.98, 0.94], [-1.05, 0.9, 0], C.blue, 0.12);
  box(truck, [0.05, 0.4, 0.78], [-1.455, 1.1, 0], C.navy, 0.02);
  for (const z of [-0.475, 0.475]) box(truck, [0.4, 0.34, 0.03], [-1.12, 1.12, z], C.navy, 0.01);
  box(truck, [0.12, 0.18, 0.98], [-1.46, 0.44, 0], C.grey, 0.03);
  for (const z of [-0.32, 0.32]) box(truck, [0.05, 0.11, 0.16], [-1.47, 0.64, z], C.lamp, 0.02);
  const wheelGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.2, 28);
  const hubGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.22, 6);
  const wheels: THREE.Object3D[] = [];
  for (const x of [-1.0, 0.7, 1.28])
    for (const z of [-0.42, 0.42]) {
      const w = new THREE.Group();
      const tyre = new THREE.Mesh(wheelGeo, mat(C.navy));
      const hub = new THREE.Mesh(hubGeo, mat(C.grey));
      for (const m of [tyre, hub]) {
        m.rotation.x = Math.PI / 2;
        m.castShadow = true;
        w.add(m);
      }
      w.position.set(x, 0.27, z);
      truck.add(w);
      wheels.push(w);
    }

  // --- 5. Office screen ------------------------------------------------------
  const office = group(-5.0, 0, FRONT + 0.1, 0.2);
  box(office, [2.9, 0.14, 1.5], [0, 0.78, 0], C.white, 0.05);
  for (const x of [-1.3, 1.3]) for (const z of [-0.6, 0.6]) box(office, [0.1, 0.72, 0.1], [x, 0.36, z], C.grey, 0.02);
  box(office, [0.7, 0.06, 0.45], [0, 0.88, -0.2], C.grey, 0.02);
  box(office, [0.14, 0.4, 0.1], [0, 1.05, -0.28], C.grey, 0.02);
  box(office, [2.3, 1.42, 0.12], [0, 1.9, -0.2], C.navy, 0.06);
  box(office, [2.12, 1.24, 0.02], [0, 1.9, -0.135], C.white, 0);
  const chart = [0.34, 0.5, 0.42, 0.66, 0.84].map((h, i) => ({
    h,
    mesh: box(office, [0.17, 1, 0.03], [0.02 + i * 0.22, 1.4, -0.11], i === 4 ? C.blue : C.paleBlue, 0),
  }));
  for (let i = 0; i < 3; i++) box(office, [0.62, 0.09, 0.02], [-0.62, 2.28 - i * 0.24, -0.115], C.grey, 0);
  const doneMat = ownMat(C.blue);
  const doneRow = box(office, [0.62, 0.13, 0.03], [-0.62, 1.52, -0.11], doneMat, 0);

  // --- Clinic set: client's phone, footpath, clinic ---------------------------
  stage = clinicSet;
  const PATH_Z = FRONT + 0.75;
  flat(8.6, 0.95, 0.35, PATH_Z, C.white, 0.01);
  for (let i = 0; i < 9; i++) flat(0.035, 0.95, -3.1 + i * 0.95, PATH_Z, C.grey, 0.016);

  const mobile = group(5.5, 0, FRONT - 0.35, -0.12);
  box(mobile, [1.6, 0.14, 0.95], [0, 0.07, 0.1], C.grey, 0.06);
  const mobileBody = new THREE.Group();
  mobileBody.position.y = 0.14;
  mobileBody.rotation.x = -0.16;
  mobile.add(mobileBody);
  box(mobileBody, [1.22, 2.35, 0.17], [0, 1.18, 0], C.navy, 0.08);
  const text = (booked: boolean) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    c.fillStyle = "#F2F3F5";
    c.beginPath();
    c.roundRect(0, 0, W, H, 22);
    c.fill();
    c.fillStyle = "#4A5470";
    c.font = font(600, 28);
    c.textAlign = "center";
    c.fillText("Messages", W / 2, 50);
    if (!booked) return;
    c.fillStyle = "#3D5CFF";
    c.beginPath();
    c.roundRect(16, 84, W - 32, 186, 22);
    c.fill();
    c.fillStyle = "#fff";
    c.textAlign = "left";
    c.font = font(700, 34);
    c.fillText("You're", 36, 134);
    c.fillText("booked", 36, 174);
    c.font = font(600, 25);
    c.fillText("Thu 2:30 pm", 36, 230);
  };
  const inboxEmpty = panel(mobileBody, [1.06, 2.16], [0, 1.18, 0.09], text(false));
  const inboxBooked = panel(mobileBody, [1.06, 2.16], [0, 1.18, 0.09], text(true));

  const clinic = group(-4.35, 0, FRONT - 0.55);
  box(clinic, [3.4, 1.9, 1.7], [0, 0.95, 0], C.white, 0.05);
  box(clinic, [3.56, 0.14, 1.86], [0, 1.95, 0], C.blue, 0.04);
  panel(clinic, [1.5, 0.4], [-0.75, 1.62, 0.862], (c, W, H) => {
    c.fillStyle = "#0B1533";
    c.font = font(700, 62);
    c.textBaseline = "middle";
    c.fillText("Clinic", 6, H / 2);
  });
  box(clinic, [1.65, 0.95, 0.05], [-0.65, 0.82, 0.86], C.paleBlue, 0.01);
  box(clinic, [0.04, 0.95, 0.07], [-0.65, 0.82, 0.87], C.white, 0);
  box(clinic, [0.92, 1.38, 0.04], [0.95, 0.69, 0.85], C.dark, 0.01);
  const doorLeft = box(clinic, [0.45, 1.34, 0.05], [0.72, 0.68, 0.885], C.paleBlue, 0.01);
  const doorRight = box(clinic, [0.45, 1.34, 0.05], [1.18, 0.68, 0.885], C.paleBlue, 0.01);

  const leaf = ownMat(0x5f9b7c);
  for (const [x, z, k] of [[-1.35, FRONT - 0.75, 1], [0.75, FRONT - 0.95, 1.25], [2.75, FRONT - 0.7, 0.95]]) {
    const tree = group(x, 0, z);
    tree.scale.setScalar(k);
    box(tree, [0.62, 0.3, 0.62], [0, 0.15, 0], C.grey, 0.05);
    box(tree, [0.1, 0.7, 0.1], [0, 0.6, 0], C.dark, 0.02);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52, 3), leaf);
    crown.position.y = 1.25;
    crown.scale.y = 1.15;
    crown.castShadow = true;
    crown.receiveShadow = true;
    tree.add(crown);
  }

  // The client, facing the way they walk (towards -x)
  const person = new THREE.Group();
  stage.add(person);
  const round = (geo: THREE.BufferGeometry, m: THREE.Material, y: number, parent: Parent = person) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.y = y;
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  round(new THREE.CapsuleGeometry(0.17, 0.3, 6, 18), mat(C.blue), 0.78);
  round(new THREE.SphereGeometry(0.15, 24, 18), ownMat(0xb98263), 1.24);
  round(new THREE.SphereGeometry(0.162, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), mat(C.navy), 1.265).rotation.z = -0.35;
  const limb = (y: number, z: number, len: number, radius: number, color: number) => {
    const joint = new THREE.Group();
    joint.position.set(0, y, z);
    person.add(joint);
    round(new THREE.CapsuleGeometry(radius, len, 4, 10), mat(color), -len / 2, joint);
    return joint;
  };
  const legs = [limb(0.55, -0.08, 0.42, 0.07, C.navy), limb(0.55, 0.08, 0.42, 0.07, C.navy)];
  const arms = [limb(0.95, -0.21, 0.32, 0.05, C.blue), limb(0.95, 0.21, 0.32, 0.05, C.blue)];

  stage = world;

  // --- What travels: the job, then the signed docket --------------------------
  const jobCard = new THREE.Group();
  world.add(jobCard);
  box(jobCard, [0.62, 0.44, 0.1], [0, 0, 0], C.blue, 0.05);
  box(jobCard, [0.36, 0.05, 0.02], [-0.05, 0.08, 0.055], C.white, 0);
  box(jobCard, [0.24, 0.05, 0.02], [-0.11, -0.05, 0.055], C.white, 0);

  const docket = new THREE.Group();
  world.add(docket);
  box(docket, [0.6, 0.8, 0.04], [0, 0, 0], C.white, 0.015);
  panel(docket, [0.56, 0.76], [0, 0, 0.024], (c, W, H) => {
    c.fillStyle = "#C3C8D1";
    for (let i = 0; i < 4; i++) c.fillRect(14, 18 + i * 20, i === 0 ? 52 : W - 28, 8);
    c.strokeStyle = "#3D5CFF";
    c.lineWidth = 6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(20, H - 34);
    c.bezierCurveTo(40, H - 74, 46, H - 8, 62, H - 40);
    c.bezierCurveTo(72, H - 60, 78, H - 18, 100, H - 40);
    c.stroke();
  });

  const curve = (pts: [number, number, number][]) =>
    new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.12);
  const LANE = BACK + 1.25;
  const phoneToAva = curve([[-5.1, 1.5, BACK + 0.35], [-4.5, 0.75, LANE], [-1.4, 0.75, LANE], [-0.3, 1.2, BACK + 0.8]]);
  const avaToBoard = curve([[-0.3, 1.2, BACK + 0.8], [0.6, 0.75, LANE], [4.0, 0.75, LANE], [5.35, 1.72, BACK + 0.35]]);
  const boardToDepot = curve([[5.35, 1.72, BACK + 0.35], [5.2, 0.85, LANE + 0.2], [5.2, 0.85, 0.5], [5.2, 2.3, 1.0]]);
  const shopToOffice = curve([[-2.1, 1.0, FRONT + 0.2], [-2.7, 1.1, FRONT + 0.5], [-3.6, 1.2, FRONT + 0.55], [-4.6, 1.85, FRONT + 0.3]]);

  const TRUCK_START = 4.35;
  const TRUCK_END = 1.0;
  const place = (o: THREE.Object3D, path: THREE.Curve<THREE.Vector3>, t: number) => o.position.copy(path.getPoint(clamp(t)));

  const DOOR_X = -4.35 + 0.95;
  const walk = curve([[4.3, 0, PATH_Z], [1.5, 0, PATH_Z], [-2.6, 0, PATH_Z], [DOOR_X, 0, FRONT + 0.55], [DOOR_X, 0, FRONT + 0.32]]);

  // Phone, Ava, board: the same in both stories.
  const poseShared = (story: Story, step: number, p: number, time: number) => {
    const ringing = step === 0 && p < 0.55;
    for (const name of ["freight", "clinic"] as const) {
      faces[name].ringing.visible = story === name && ringing;
      faces[name].after.visible = story === name && !ringing;
      titles[name].visible = story === name;
    }
    handset.rotation.z = ringing ? Math.sin(time * 34) * 0.022 * (Math.sin(time * 5) > -0.2 ? 1 : 0) : 0;

    const talking = (step === 0 && p > 0.55) || step === 1;
    bars.forEach((b, i) => {
      b.scale.y = talking ? 0.3 + 0.7 * Math.abs(Math.sin(time * 5.2 + i * 1.15) * Math.cos(time * 2.1 + i * 0.6)) : 0.14;
    });

    // The job card. In the clinic story it leaves the board one step later, as a text.
    jobCard.scale.setScalar(1);
    jobCard.visible = false;
    const leaving = story === "freight" ? 2 : 3;
    if (step === 0 && p > 0.5) {
      jobCard.visible = true;
      place(jobCard, phoneToAva, span(p, 0.55, 1));
      jobCard.scale.setScalar(Math.max(0.01, span(p, 0.5, 0.62)));
    } else if (step === 1) {
      jobCard.visible = true;
      place(jobCard, avaToBoard, span(p, 0.4, 1));
    } else if (step === leaving) {
      const [from, to] = story === "freight" ? [0.38, 0.95] : [0.02, 0.5];
      jobCard.visible = p > from - 0.03 && p < to + 0.04;
      place(jobCard, boardToDepot, span(p, from, to));
      jobCard.scale.setScalar(Math.max(0.01, 1 - span(p, to - 0.07, to + 0.04)));
    }

    jobTile.visible = step > 2 || (step === 2 && p > 0.02);
    const pop = step === 2 ? span(p, 0.02, 0.2) : 1;
    jobTile.scale.setScalar(Math.max(0.01, pop + Math.sin(pop * Math.PI) * 0.35));
  };

  const poseFreight = (step: number, p: number, time: number) => {
    const run = step < 3 ? 0 : step === 3 ? span(p, 0.05, 0.85) : 1;
    truck.position.set(TRUCK_START + (TRUCK_END - TRUCK_START) * run, 0, FRONT + 0.55);
    const moving = step === 3 && run > 0 && run < 1;
    truck.position.y = moving ? Math.abs(Math.sin(time * 15)) * 0.014 : 0;
    wheels.forEach((w) => (w.rotation.z = (run * (TRUCK_START - TRUCK_END)) / 0.27));

    // The signed docket comes back
    docket.visible = step === 4 && p < 0.72;
    if (docket.visible) {
      place(docket, shopToOffice, span(p, 0.1, 0.66));
      docket.scale.setScalar(Math.max(0.01, span(p, 0, 0.12) * (1 - 0.6 * span(p, 0.6, 0.72))));
    }
    const filed = step === 4 ? span(p, 0.66, 0.9) : 0;
    doneRow.visible = filed > 0;
    doneRow.scale.x = Math.max(0.01, filed);
    chart.forEach(({ h, mesh }, i) => {
      const v = h * (i === 4 ? 0.35 + 0.65 * filed : 1);
      mesh.scale.y = v;
      mesh.position.y = 1.42 + v / 2;
    });
  };

  const poseClinic = (step: number, p: number) => {
    const texted = step > 3 || (step === 3 && p > 0.5);
    inboxBooked.visible = texted;
    inboxEmpty.visible = !texted;
    mobileBody.rotation.z = step === 3 && p > 0.5 && p < 0.68 ? Math.sin(p * 260) * 0.018 : 0;

    const t = step === 4 ? clamp(p / 0.82) : 0;
    walk.getPointAt(t, person.position);
    const dir = walk.getTangentAt(Math.min(t, 0.999));
    person.rotation.y = Math.atan2(dir.z, -dir.x);
    const walking = t > 0 && t < 1;
    const swing = walking ? Math.sin(t * walk.getLength() * 6.2) * 0.55 : 0;
    legs[0].rotation.z = swing;
    legs[1].rotation.z = -swing;
    arms[0].rotation.z = -swing * 0.7;
    arms[1].rotation.z = swing * 0.7;
    person.position.y = walking ? Math.abs(swing) * 0.03 : 0;
    const open = step === 4 ? span(p, 0.6, 0.76) : 0;
    doorLeft.position.x = 0.72 - open * 0.4;
    doorRight.position.x = 1.18 + open * 0.4;
  };

  // The two sets fold down and up as the stories swap.
  const fold = { freight: 0, clinic: 0 };
  let opened = false;
  const swapSets = (story: Story) => {
    const other = story === "freight" ? "clinic" : "freight";
    if (!opened || still) {
      fold[story] = 1;
      fold[other] = 0;
      opened = true;
    } else {
      fold[other] = Math.max(0, fold[other] - 0.07);
      if (fold[other] === 0) fold[story] = Math.min(1, fold[story] + 0.045);
    }
    freightSet.visible = fold.freight > 0;
    clinicSet.visible = fold.clinic > 0;
    freightSet.scale.y = Math.max(0.001, ease(fold.freight));
    clinicSet.scale.y = Math.max(0.001, ease(fold.clinic));
  };

  // --- Camera ----------------------------------------------------------------
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
  camera.position.set(7.5, 13, 17);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  let yaw = 0;
  let yawTarget = 0;

  // On a phone the whole model would be tiny, so the view moves in on each step.
  const focusPoints: Record<Story, [number, number, number][]> = {
    freight: [
      [-3.1, 1.3, BACK + 0.4],
      [2.3, 1.2, BACK + 0.5],
      [5.0, 1.2, -0.6],
      [1.7, 0.8, FRONT + 0.4],
      [-3.5, 1.1, FRONT + 0.3],
    ],
    clinic: [
      [-3.1, 1.3, BACK + 0.4],
      [2.3, 1.2, BACK + 0.5],
      [5.0, 1.2, -0.6],
      [4.6, 1.2, FRONT - 0.5],
      [-2.0, 0.9, FRONT + 0.3],
    ],
  };
  const frameBox = { cx: 0, cy: 0, half: 1, aspect: 1 };
  const look = new THREE.Vector2();
  const lookTarget = new THREE.Vector2();
  const v = new THREE.Vector3();
  let settled = false;
  const aim = (story: Story, step: number) => {
    const { cx, cy, half, aspect } = frameBox;
    const close = aspect < 1.6;
    if (close) {
      v.set(...focusPoints[story][step]).applyMatrix4(world.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      lookTarget.set(v.x, v.y);
    } else lookTarget.set(cx, cy);
    look.lerp(lookTarget, settled && !still ? 0.06 : 1);
    settled = true;
    const h = close ? half * 0.58 : half;
    camera.left = look.x - h * aspect;
    camera.right = look.x + h * aspect;
    camera.top = look.y + h;
    camera.bottom = look.y - h;
    camera.updateProjectionMatrix();
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    // Fit the model's own bounds, whatever the canvas shape.
    const inv = camera.matrixWorldInverse;
    const b = new THREE.Box3();
    for (const x of [-6.6, 7.1])
      for (const z of [-3.6, 4.1])
        for (const y of [0, z < 0 ? 3.1 : 2.1]) b.expandByPoint(new THREE.Vector3(x, y, z).applyMatrix4(inv));
    frameBox.aspect = w / h;
    frameBox.cx = (b.min.x + b.max.x) / 2;
    frameBox.cy = (b.min.y + b.max.y) / 2;
    frameBox.half = Math.max((b.max.y - b.min.y) / 2, (b.max.x - b.min.x) / 2 / frameBox.aspect) * 1.02;
    settled = false;
  };
  resize();

  return {
    render(story, step, progress, time) {
      swapSets(story);
      poseShared(story, step, progress, time);
      if (story === "freight") poseFreight(step, progress, time);
      else {
        docket.visible = false;
        poseClinic(step, progress);
      }
      yaw += (yawTarget - yaw) * 0.14;
      world.rotation.y = yaw;
      world.updateMatrixWorld();
      aim(story, step);
      renderer.render(scene, camera);
    },
    resize,
    turn(dx) {
      yawTarget = Math.min(0.55, Math.max(-0.4, yawTarget + dx * 0.004));
    },
    dispose() {
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        m.geometry.dispose();
        (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose());
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
