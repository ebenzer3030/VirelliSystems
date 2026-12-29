import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// A small 3D model of one freight job moving through a business.
// Everything on screen is a function of (step, progress), so any moment can be
// drawn on its own. That is what makes the step buttons and reduced motion work.

export const STEP_COUNT = 5;

export type SystemScene = {
  render: (step: number, progress: number, time: number) => void;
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
  road: 0x4a5163,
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
    world.add(g);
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
    new THREE.ShadowMaterial({ color: C.navy, opacity: 0.2 }),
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
    world.add(m);
    return m;
  };
  flat(10.4, 0.16, 0, BACK + 1.25, C.paleBlue);
  flat(0.16, 2.35, 5.2, -0.355, C.paleBlue);
  // Road between the depot and the customer
  flat(8.1, 1.55, 1.35, FRONT + 0.55, C.road, 0.01);
  for (let i = 0; i < 8; i++) flat(0.5, 0.07, -2.3 + i * 1.05, FRONT + 0.55, C.white, 0.016);
  flat(1.5, 0.16, -3.45, FRONT + 0.55, C.paleBlue);

  // --- 1. Phone --------------------------------------------------------------
  const phone = group(-5.2, 0, BACK, 0.14);
  box(phone, [1.9, 0.16, 1.1], [0, 0.08, 0.1], C.grey, 0.08);
  const handset = new THREE.Group();
  handset.position.set(0, 0.16, 0);
  handset.rotation.x = -0.16;
  phone.add(handset);
  box(handset, [1.5, 2.9, 0.2], [0, 1.45, 0], C.navy, 0.1);
  const call = (ringing: boolean) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    c.fillStyle = ringing ? "#3D5CFF" : "#18213F";
    c.beginPath();
    c.roundRect(0, 0, W, H, 26);
    c.fill();
    c.textAlign = "center";
    c.fillStyle = "#fff";
    c.font = font(700, 66);
    c.fillText("9:42", W / 2, H * 0.24);
    c.font = font(500, 30);
    c.fillText(ringing ? "Incoming call" : "Answered", W / 2, H * 0.36);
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
  const screenOn = panel(handset, [1.32, 2.68], [0, 1.45, 0.106], call(true));
  const screenOff = panel(handset, [1.32, 2.68], [0, 1.45, 0.106], call(false));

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
  panel(board, [2.6, 0.34], [0, 2.7, 0.086], (c, W, H) => {
    c.fillStyle = "#0B1533";
    c.font = font(700, 44);
    c.textBaseline = "middle";
    c.fillText("Tomorrow", 8, H / 2);
  });
  const tiles: THREE.Mesh[] = [];
  for (let r = 0; r < 3; r++)
    for (let k = 0; k < 4; k++)
      tiles.push(box(board, [0.56, 0.44, 0.06], [-0.98 + k * 0.655, 2.24 - r * 0.53, 0.1], [0, 1, 3, 4, 7, 9].includes(r * 4 + k) ? C.grey : C.shell, 0.03));
  const jobMat = ownMat(C.blue);
  const jobTile = box(board, [0.56, 0.44, 0.1], [-0.98 + 2 * 0.655, 2.24 - 0.53, 0.14], jobMat, 0.03);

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
  world.add(truck);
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

  const pose = (step: number, p: number, time: number) => {
    const ringing = step === 0 && p < 0.55;
    screenOn.visible = ringing;
    screenOff.visible = !ringing;
    handset.rotation.z = ringing ? Math.sin(time * 34) * 0.022 * (Math.sin(time * 5) > -0.2 ? 1 : 0) : 0;

    const talking = (step === 0 && p > 0.55) || step === 1;
    bars.forEach((b, i) => {
      b.scale.y = talking ? 0.3 + 0.7 * Math.abs(Math.sin(time * 5.2 + i * 1.15) * Math.cos(time * 2.1 + i * 0.6)) : 0.14;
    });

    // The job card
    jobCard.scale.setScalar(1);
    jobCard.visible = false;
    if (step === 0 && p > 0.5) {
      jobCard.visible = true;
      place(jobCard, phoneToAva, span(p, 0.55, 1));
      jobCard.scale.setScalar(Math.max(0.01, span(p, 0.5, 0.62)));
    } else if (step === 1) {
      jobCard.visible = true;
      place(jobCard, avaToBoard, span(p, 0.4, 1));
    } else if (step === 2 && p < 0.99) {
      jobCard.visible = p > 0.35;
      const t = span(p, 0.38, 0.95);
      place(jobCard, boardToDepot, t);
      jobCard.scale.setScalar(Math.max(0.01, 1 - span(p, 0.88, 0.99)));
    }

    const booked = step > 2 || (step === 2 && p > 0.02);
    jobTile.visible = booked;
    const pop = step === 2 ? span(p, 0.02, 0.2) : 1;
    jobTile.scale.setScalar(Math.max(0.01, pop + Math.sin(pop * Math.PI) * 0.35));

    // The truck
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

  // --- Camera ----------------------------------------------------------------
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
  camera.position.set(7.5, 13, 17);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  let yaw = 0;
  let yawTarget = 0;

  // On a phone the whole model would be tiny, so the view moves in on each step.
  const focusPoints: [number, number, number][] = [
    [-3.1, 1.3, BACK + 0.4],
    [2.3, 1.2, BACK + 0.5],
    [5.0, 1.2, -0.6],
    [1.7, 0.8, FRONT + 0.4],
    [-3.5, 1.1, FRONT + 0.3],
  ];
  const frameBox = { cx: 0, cy: 0, half: 1, aspect: 1 };
  const look = new THREE.Vector2();
  const lookTarget = new THREE.Vector2();
  const v = new THREE.Vector3();
  let settled = false;
  const aim = (step: number) => {
    const { cx, cy, half, aspect } = frameBox;
    const close = aspect < 1.6;
    if (close) {
      v.set(...focusPoints[step]).applyMatrix4(world.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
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
    render(step, progress, time) {
      pose(step, progress, time);
      yaw += (yawTarget - yaw) * 0.14;
      world.rotation.y = yaw;
      world.updateMatrixWorld();
      aim(step);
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
