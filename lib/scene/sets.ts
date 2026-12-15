// The five set pieces, the warp rings between them, stars and speed streaks.
// Every builder returns a group plus an update(time) that only animates; nothing is created per frame.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit, bandTexture, hazardTexture, horizonMaterial, nebulaTexture, sunMaterial } from './kit';
import type { World } from '../worlds';

export interface SetPiece {
  group: THREE.Group;
  update(time: number): void;
  /** Hovered-product or add-to-cart reaction, 0..1 envelope. */
  react?(amount: number): void;
}

/** Airbrushed nebula banks: large soft planes far behind a world, [x, y, z, width] each. */
function addNebula(kit: Kit, group: THREE.Group, colors: string[], seed: number, spots: [number, number, number, number][]) {
  const tex = kit.track(nebulaTexture(colors, seed));
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, opacity: 0.85 });
  kit.materials.set(`nebula-${seed}`, mat);
  const geo = kit.track(new THREE.PlaneGeometry(1, 0.62));
  spots.forEach(([x, y, z, w], i) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.setScalar(w);
    m.rotation.z = i * 0.6 - 0.3;
    m.renderOrder = -1;
    group.add(m);
  });
}

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// ── Launch: colossal striped freighter and a ringed planet ───────────────────────────
export function buildLaunch(kit: Kit, z: number, mobile: boolean): SetPiece {
  const group = new THREE.Group();
  group.position.z = z;

  const hazard = kit.track(hazardTexture());
  hazard.repeat.set(6, 1);
  const hull = kit.std('#ece3cf', { roughness: 0.45, metalness: 0.25 });
  const dark = kit.std('#2a2233', { roughness: 0.6 });
  const stripe = new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.5 });
  kit.materials.set('ship-stripe', stripe);

  // Colossal wedge freighter: tapered hull, hazard band, bridge, cargo pods, engine cluster.
  const ship = new THREE.Group();
  const hullGeo = new THREE.CylinderGeometry(1.1, 6.5, 84, 6, 1);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.scale(1.5, 0.62, 1);
  {
    // airbrushed hull: warm light on the deck fading to a cool shadowed belly, brighter toward the nose
    const hp = hullGeo.attributes.position;
    const hc = new Float32Array(hp.count * 3);
    const top = new THREE.Color('#fff6e6'), belly = new THREE.Color('#6d5a73'), nose = new THREE.Color('#ffd9a8'), c = new THREE.Color();
    for (let i = 0; i < hp.count; i++) {
      const y = hp.getY(i) / 4, zz = (hp.getZ(i) + 42) / 84;
      c.copy(belly).lerp(top, Math.min(1, Math.max(0, y * 0.5 + 0.55))).lerp(nose, zz * 0.25);
      c.toArray(hc, i * 3);
    }
    hullGeo.setAttribute('color', new THREE.BufferAttribute(hc, 3));
  }
  kit.mesh(hullGeo, kit.std('#ffffff', { roughness: 0.35, metalness: 0.25, vertexColors: true }), [0, 0, 0], ship);
  const bandGeo = new THREE.CylinderGeometry(5.55, 6.15, 12, 6, 1, true);
  bandGeo.rotateX(Math.PI / 2);
  bandGeo.scale(1.52, 0.64, 1);
  const bandTex = kit.track(hazardTexture());
  bandTex.repeat.set(10, 1);
  const bandMat = new THREE.MeshStandardMaterial({ map: bandTex, roughness: 0.45, side: THREE.DoubleSide });
  kit.materials.set('ship-band', bandMat);
  kit.mesh(bandGeo, bandMat, [0, 0, -30], ship);
  // long stripe along each flank
  [-1, 1].forEach((side) => {
    const flank = kit.mesh(new THREE.BoxGeometry(0.3, 1.1, 58), stripe, [side * 6.1, -0.2, -8], ship);
    flank.rotation.y = side * -0.075;
  });
  // bridge tower
  kit.mesh(new THREE.BoxGeometry(6, 3.4, 10), hull, [0, 4.6, -24], ship);
  kit.mesh(new THREE.BoxGeometry(6.2, 0.9, 0.4), kit.glow('#fff1c4'), [0, 5.4, -18.9], ship);
  kit.mesh(new THREE.CylinderGeometry(0.15, 0.15, 7, 6), dark, [1.8, 9.5, -26], ship);
  // swept fins
  const fin = new THREE.Shape();
  fin.moveTo(0, 0);
  fin.lineTo(15, -9);
  fin.lineTo(15, -14);
  fin.lineTo(0, -18);
  const finGeo = new THREE.ExtrudeGeometry(fin, { depth: 0.6, bevelEnabled: false });
  finGeo.rotateX(Math.PI / 2);
  kit.track(finGeo);
  [-1, 1].forEach((side) => {
    const f = new THREE.Mesh(finGeo, side > 0 ? hull : hull);
    f.scale.x = side;
    f.position.set(side * 7, -0.6, -22);
    ship.add(f);
  });
  // cargo pods slung under the belly
  const box = kit.track(new THREE.BoxGeometry(3.4, 2.6, 6));
  const crateColors = ['#ff6a1f', '#1fb5a8', '#ffb347', '#c2185b', '#d8f26a'];
  for (let i = 0; i < 10; i++) {
    const c = new THREE.Mesh(box, kit.std(crateColors[i % crateColors.length], { roughness: 0.5 }));
    c.position.set(i % 2 ? 2 : -2, -4.2, 14 - Math.floor(i / 2) * 6.6);
    ship.add(c);
  }
  // engine cluster
  const nozzle = kit.track(new THREE.CylinderGeometry(1.7, 2.3, 4, 20, 1, true));
  const flame = kit.track(new THREE.CircleGeometry(1.6, 24));
  const flames: THREE.Mesh[] = [];
  const cluster: [number, number][] = [[0, 0], [-4.2, 0], [4.2, 0], [-2.1, 2.6], [2.1, 2.6], [-2.1, -2.6], [2.1, -2.6]];
  cluster.forEach(([x, y]) => {
    const n = new THREE.Mesh(nozzle, dark);
    n.rotation.x = Math.PI / 2;
    n.position.set(x, y * 0.7, -43);
    ship.add(n);
    const f = new THREE.Mesh(flame, kit.glow('#ffe7a3'));
    f.position.set(x, y * 0.7, -45.1);
    f.rotation.y = Math.PI;
    ship.add(f);
    flames.push(f);
  });
  // window lights along both flanks
  const win = kit.track(new THREE.BoxGeometry(0.2, 0.45, 0.7));
  [-1, 1].forEach((side) =>
    Array.from({ length: 16 }, (_, i) => {
      const zz = 26 - i * 3.6;
      const halfWidth = 1.5 * (1.1 + ((6.5 - 1.1) * (42 - zz)) / 84) * 0.87;
      const w = new THREE.Mesh(win, kit.glow(i % 6 === 0 ? '#ff9a3c' : '#fff1c4'));
      w.position.set(side * (halfWidth + 0.05), 1.1, zz);
      ship.add(w);
    }),
  );
  const shipBase = mobile ? new THREE.Vector3(9, 15, -100) : new THREE.Vector3(40, 9, -90);
  ship.rotation.set(0.42, -0.78, 0.22);
  ship.position.copy(shipBase);
  if (mobile) ship.scale.setScalar(0.62);
  group.add(ship);

  // escort shuttle
  const shuttle = new THREE.Group();
  kit.mesh(new THREE.ConeGeometry(1.4, 6, 4), hull, [0, 0, 0], shuttle).rotation.x = -Math.PI / 2;
  kit.mesh(new THREE.BoxGeometry(5, 0.3, 2), kit.std('#ff6a1f'), [0, 0, 1.2], shuttle);
  shuttle.position.set(18, -6, -38);
  group.add(shuttle);

  // ringed planet
  const planetTex = kit.track(bandTexture(['#ffb347', '#ff7a59', '#c2185b', '#ffd9a8', '#ff9a3c'], 7));
  const planetMat = new THREE.MeshStandardMaterial({ map: planetTex, roughness: 0.9 });
  kit.materials.set('planet-launch', planetMat);
  const planet = kit.mesh(new THREE.SphereGeometry(30, 48, 32), planetMat, [-92, 58, -215], group);
  planet.rotation.z = 0.35;
  const ring = kit.mesh(
    new THREE.RingGeometry(38, 58, 96, 1),
    kit.std('#ffe2b8', { side: THREE.DoubleSide, transparent: true, opacity: 0.75, roughness: 1 }),
    [-92, 58, -215],
    group,
  );
  ring.rotation.set(1.25, 0.2, 0.35);
  addNebula(kit, group, ['#ff7a59', '#c2185b', '#6b1d5c', '#ffb347'], 5, [[40, 30, -230, 260], [-60, 10, -250, 220]]);

  let react = 0;
  return {
    group,
    update(t) {
      ship.position.y = shipBase.y + Math.sin(t * 0.35) * 0.8;
      ship.position.x = shipBase.x + Math.sin(t * 0.07) * 3;
      ship.rotation.z = 0.12 + Math.sin(t * 0.3) * 0.02;
      const s = 1 + Math.sin(t * 14) * 0.08 + react * 0.6;
      flames.forEach((f, i) => f.scale.setScalar(s + (i % 2) * 0.05));
      shuttle.position.x = 18 + Math.sin(t * 0.4) * 3;
      shuttle.position.y = -6 + Math.cos(t * 0.5) * 1.2;
      planet.rotation.y = t * 0.02;
      react *= 0.94;
    },
    react(a) {
      react = Math.max(react, a);
    },
  };
}

// ── SF·01 tech: crystal spires on a grid plain under a striped sun ───────────────────
export function buildTech(kit: Kit, z: number, mobile: boolean): SetPiece {
  const group = new THREE.Group();
  group.position.z = z;
  const rand = rng(11);

  // painted plain: vertex colours fade from deep teal underfoot to sunset orange at the horizon
  const plain = new THREE.PlaneGeometry(320, 220, mobile ? 40 : 80, mobile ? 30 : 60);
  plain.rotateX(-Math.PI / 2);
  const pp = plain.attributes.position;
  const near = new THREE.Color('#06353a'), mid = new THREE.Color('#0d6b67'), far = new THREE.Color('#ff9a3c');
  const pc = new Float32Array(pp.count * 3);
  const tc = new THREE.Color();
  for (let i = 0; i < pp.count; i++) {
    const x = pp.getX(i), zz = pp.getZ(i);
    pp.setY(i, Math.sin(x * 0.05 + zz * 0.03) * 1.6 * Math.min(1, Math.abs(x) / 30));
    const d = (110 - zz) / 220; // 0 near, 1 far
    tc.copy(near).lerp(mid, Math.min(1, d * 1.6));
    if (d > 0.55) tc.lerp(far, (d - 0.55) / 0.45);
    tc.toArray(pc, i * 3);
  }
  plain.setAttribute('color', new THREE.BufferAttribute(pc, 3));
  plain.computeVertexNormals();
  kit.mesh(plain, kit.std('#ffffff', { vertexColors: true, roughness: 0.9 }), [0, -9, -60], group);

  const sun = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), sunMaterial('#fff0a6', '#ff5a3c'));
  kit.track(sun.geometry);
  kit.track(sun.material);
  sun.position.set(0, 12, -165);
  group.add(sun);
  addNebula(kit, group, ['#1fb5a8', '#7fe3d6', '#ff9a3c', '#0d6b67'], 13, [[-70, 40, -200, 240], [80, 50, -220, 200]]);

  // spires: merged into one geometry with vertex colours (one draw call)
  const parts: THREE.BufferGeometry[] = [];
  const palette = [new THREE.Color('#1fb5a8'), new THREE.Color('#0d6b67'), new THREE.Color('#7fe3d6'), new THREE.Color('#ff6a1f')];
  const count = mobile ? 16 : 28;
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? 1 : -1;
    const h = 8 + rand() * 26;
    const g = rand() > 0.5 ? new THREE.ConeGeometry(1.6 + rand() * 2.4, h, 5) : new THREE.OctahedronGeometry(2 + rand() * 3, 0);
    if (g.type === 'OctahedronGeometry') g.scale(1, 2.4, 1);
    g.translate(side * (14 + rand() * 40), -9 + h / 2, -10 - rand() * 120);
    const col = palette[Math.floor(rand() * palette.length)];
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let k = 0; k < colors.length; k += 3) col.toArray(colors, k);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    parts.push(g.index ? g.toNonIndexed() : g);
  }
  const merged = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  merged.computeVertexNormals();
  const spires = kit.mesh(merged, kit.std('#ffffff', { vertexColors: true, flatShading: true, roughness: 0.25, metalness: 0.35 }), [0, 0, 0], group);

  // floating data cubes
  const cubeGeo = kit.track(new THREE.BoxGeometry(2, 2, 2));
  const cubes: THREE.Mesh[] = [];
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(cubeGeo, kit.std(i % 3 === 0 ? '#ff6a1f' : '#f6efe0', { roughness: 0.3 }));
    m.position.set((rand() - 0.5) * 50, 2 + rand() * 14, -20 - rand() * 80);
    m.userData.phase = rand() * 6;
    group.add(m);
    cubes.push(m);
  }

  let react = 0;
  return {
    group,
    update(t) {
      (sun.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
      cubes.forEach((c) => {
        const p = c.userData.phase as number;
        c.rotation.set(t * 0.3 + p, t * 0.4 + p, 0);
        c.position.y += Math.sin(t + p) * 0.005;
        c.scale.setScalar(1 + react * 0.35);
      });
      spires.rotation.y = Math.sin(t * 0.05) * 0.01;
      react *= 0.94;
    },
    react(a) {
      react = Math.max(react, a);
    },
  };
}

// ── SF·02 style: pearls, stacked rings and a silk ribbon in a rose nebula ────────────
export function buildStyle(kit: Kit, z: number, mobile: boolean): SetPiece {
  const group = new THREE.Group();
  group.position.z = z;
  const rand = rng(23);

  const pearlGeo = kit.track(new THREE.SphereGeometry(1, 32, 20));
  const pearlMat = kit.std('#ffe9f1', { roughness: 0.15, metalness: 0.45 });
  const goldMat = kit.std('#ffd166', { roughness: 0.2, metalness: 0.8 });
  const pearls = new THREE.InstancedMesh(pearlGeo, pearlMat, mobile ? 30 : 60);
  const m4 = new THREE.Matrix4();
  const seeds: { x: number; y: number; z: number; s: number; p: number }[] = [];
  for (let i = 0; i < pearls.count; i++) {
    const side = i % 2 ? 1 : -1;
    seeds.push({ x: side * (10 + rand() * 40), y: -6 + rand() * 26, z: -10 - rand() * 120, s: 0.6 + rand() * 2.6, p: rand() * 6 });
  }
  group.add(pearls);

  // stacked gold rings, left and right
  const ringGeo = kit.track(new THREE.TorusGeometry(6, 0.5, 16, 64));
  const rings: THREE.Mesh[] = [];
  [-26, 28].forEach((x, k) => {
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(ringGeo, i % 2 ? goldMat : kit.std('#ff5c8a', { roughness: 0.3, metalness: 0.4 }));
      r.position.set(x, -2 + i * 3.2, -50 - k * 30);
      r.rotation.x = Math.PI / 2 + (i - 1.5) * 0.18;
      r.scale.setScalar(1 - i * 0.12);
      group.add(r);
      rings.push(r);
    }
  });

  // silk ribbon
  const pts = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(Math.sin(i * 0.9) * 26, -4 + Math.cos(i * 0.7) * 8 + i, -8 - i * 14));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const ribbon = kit.mesh(
    new THREE.TubeGeometry(curve, 160, 0.7, 8, false),
    kit.std('#c2185b', { roughness: 0.35, metalness: 0.2 }),
    [0, 0, 0],
    group,
  );
  ribbon.scale.set(1, 1, 1);

  // nebula planet
  const tex = kit.track(bandTexture(['#ffb0c4', '#ff5c8a', '#9c2266', '#ffe3ec'], 3));
  const pm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
  kit.materials.set('planet-style', pm);
  const planet = kit.mesh(new THREE.SphereGeometry(24, 48, 32), pm, [60, 30, -170], group);
  addNebula(kit, group, ['#ff5c8a', '#ffb0c4', '#9c2266', '#ffd166'], 29, [[-50, 30, -210, 260], [70, 60, -240, 220]]);

  let react = 0;
  return {
    group,
    update(t) {
      seeds.forEach((s, i) => {
        m4.makeScale(s.s * (1 + react * 0.25), s.s * (1 + react * 0.25), s.s * (1 + react * 0.25));
        m4.setPosition(s.x, s.y + Math.sin(t * 0.6 + s.p) * 1.2, s.z);
        pearls.setMatrixAt(i, m4);
      });
      pearls.instanceMatrix.needsUpdate = true;
      rings.forEach((r, i) => (r.rotation.z = t * (0.1 + (i % 4) * 0.04) * (i % 2 ? 1 : -1)));
      ribbon.rotation.z = Math.sin(t * 0.2) * 0.04;
      planet.rotation.y = t * 0.03;
      react *= 0.94;
    },
    react(a) {
      react = Math.max(react, a);
    },
  };
}

// ── SF·03 home: dunes, glowing dome habitats, mesas and twin moons ───────────────────
export function buildHome(kit: Kit, z: number, mobile: boolean): SetPiece {
  const group = new THREE.Group();
  group.position.z = z;
  const rand = rng(37);

  const dunes = new THREE.PlaneGeometry(320, 220, mobile ? 50 : 90, mobile ? 36 : 64);
  dunes.rotateX(-Math.PI / 2);
  const pos = dunes.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), zz = pos.getZ(i);
    const centre = Math.min(1, Math.abs(x) / 22);
    pos.setY(i, (Math.sin(x * 0.06) * 3 + Math.sin(zz * 0.08 + x * 0.02) * 2.4 + Math.sin(x * 0.17 + zz * 0.11)) * centre);
  }
  dunes.computeVertexNormals();
  kit.mesh(dunes, kit.std('#e07a3f', { flatShading: true, roughness: 0.95 }), [0, -10, -70], group);

  const domeGeo = kit.track(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2));
  const bandGeo = kit.track(new THREE.TorusGeometry(1, 0.06, 8, 48));
  const windows: THREE.Mesh[] = [];
  const domeSpots: [number, number, number, number][] = [
    [-22, -9, -30, 6], [-34, -9, -58, 9], [26, -9, -44, 7], [40, -9, -80, 11], [-18, -9, -96, 5],
  ];
  domeSpots.forEach(([x, y, zz, s]) => {
    const d = new THREE.Mesh(domeGeo, kit.std('#f6efe0', { roughness: 0.3, metalness: 0.2 }));
    d.position.set(x, y, zz);
    d.scale.setScalar(s);
    group.add(d);
    const w = new THREE.Mesh(bandGeo, kit.glow('#ffe7a3'));
    w.position.set(x, y + s * 0.35, zz);
    w.rotation.x = Math.PI / 2;
    w.scale.setScalar(s * 0.94);
    group.add(w);
    windows.push(w);
  });

  const mesaGeo = kit.track(new THREE.CylinderGeometry(1, 1.25, 1, 7));
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(mesaGeo, kit.std(i % 2 ? '#b4482b' : '#8c3524', { flatShading: true, roughness: 1 }));
    const h = 10 + rand() * 20;
    m.scale.set(8 + rand() * 10, h, 8 + rand() * 10);
    m.position.set((i % 2 ? 1 : -1) * (50 + rand() * 50), -10 + h / 2, -90 - rand() * 80);
    group.add(m);
  }

  const moonGeo = kit.track(new THREE.SphereGeometry(1, 32, 20));
  const moonA = new THREE.Mesh(moonGeo, kit.std('#fff1d6', { roughness: 1 }));
  moonA.scale.setScalar(12);
  moonA.position.set(-40, 36, -170);
  const moonB = new THREE.Mesh(moonGeo, kit.std('#1fb5a8', { roughness: 1 }));
  moonB.scale.setScalar(6);
  moonB.position.set(-12, 46, -160);
  group.add(moonA, moonB);
  addNebula(kit, group, ['#ffc36b', '#c4532c', '#6b2a6e', '#ff9a3c'], 41, [[30, 40, -220, 260], [-80, 55, -240, 200]]);

  let react = 0;
  return {
    group,
    update(t) {
      windows.forEach((w, i) => {
        const m = w.material as THREE.MeshBasicMaterial;
        m.color.setHSL(0.12, 1, 0.78 + Math.sin(t * 1.4 + i) * 0.05 + react * 0.2);
      });
      moonB.position.x = -12 + Math.sin(t * 0.05) * 10;
      react *= 0.94;
    },
    react(a) {
      react = Math.max(react, a);
    },
  };
}

// ── SF·04 taste: lime sea, floating fruit islands, striped gas giant ─────────────────
export function buildTaste(kit: Kit, z: number, mobile: boolean): SetPiece {
  const group = new THREE.Group();
  group.position.z = z;
  const rand = rng(53);

  const seaGeo = new THREE.PlaneGeometry(320, 220, mobile ? 40 : 80, mobile ? 30 : 60);
  seaGeo.rotateX(-Math.PI / 2);
  const seaMat = new THREE.MeshStandardMaterial({ color: '#86c84a', roughness: 0.35, metalness: 0.15, flatShading: true });
  seaMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 };
    seaMat.userData.shader = shader;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       transformed.y += sin(position.x * 0.12 + uTime * 0.9) * 0.9 + cos(position.z * 0.1 + uTime * 0.7) * 0.8;`,
    );
  };
  kit.materials.set('sea', seaMat);
  kit.mesh(seaGeo, seaMat, [0, -10, -70], group);

  const fruitColors = ['#ff4f7b', '#ffb347', '#d8f26a', '#ff6a1f', '#f6efe0'];
  const isles: THREE.Group[] = [];
  const ballGeo = kit.track(new THREE.SphereGeometry(1, 32, 20));
  const leafGeo = kit.track(new THREE.ConeGeometry(0.35, 1.2, 5));
  for (let i = 0; i < (mobile ? 6 : 10); i++) {
    const g = new THREE.Group();
    const s = 2.5 + rand() * 5;
    const ball = new THREE.Mesh(ballGeo, kit.std(fruitColors[i % fruitColors.length], { roughness: 0.4 }));
    ball.scale.setScalar(s);
    g.add(ball);
    for (let k = 0; k < 3; k++) {
      const leaf = new THREE.Mesh(leafGeo, kit.std('#1c7f63'));
      leaf.scale.setScalar(s * 0.8);
      leaf.position.set((k - 1) * s * 0.25, s * 1.05, 0);
      leaf.rotation.z = (k - 1) * 0.5;
      g.add(leaf);
    }
    g.position.set((i % 2 ? 1 : -1) * (12 + rand() * 40), -2 + rand() * 16, -12 - rand() * 110);
    g.userData.phase = rand() * 6;
    group.add(g);
    isles.push(g);
  }

  const tex = kit.track(bandTexture(['#d8f26a', '#1fb5a8', '#0d6b67', '#f6efe0', '#ff4f7b'], 19));
  const pm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  kit.materials.set('planet-taste', pm);
  const giant = kit.mesh(new THREE.SphereGeometry(40, 48, 32), pm, [50, 40, -200], group);
  giant.rotation.z = -0.3;
  addNebula(kit, group, ['#d8f26a', '#8fd14f', '#1fb5a8', '#fff3a0'], 59, [[-60, 35, -215, 250], [20, 70, -250, 220]]);

  let react = 0;
  return {
    group,
    update(t) {
      const sh = seaMat.userData.shader as { uniforms: { uTime: { value: number } } } | undefined;
      if (sh) sh.uniforms.uTime.value = t;
      isles.forEach((g) => {
        const p = g.userData.phase as number;
        g.position.y += Math.sin(t * 0.8 + p) * 0.01;
        g.rotation.y = t * 0.2 + p;
        g.scale.setScalar(1 + react * 0.2);
      });
      giant.rotation.y = t * 0.025;
      react *= 0.94;
    },
    react(a) {
      react = Math.max(react, a);
    },
  };
}

// ── Warp ring between world `from` and `to` ─────────────────────────────────────────
export interface Portal {
  group: THREE.Group;
  horizon: THREE.ShaderMaterial;
  update(time: number, boost: number): void;
}

export function buildPortal(kit: Kit, z: number, to: World): Portal {
  const group = new THREE.Group();
  group.position.z = z;
  const hazard = kit.track(hazardTexture());
  hazard.repeat.set(18, 1);
  const stripeMat = new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.45, metalness: 0.2 });
  kit.materials.set(`portal-${to.id}`, stripeMat);

  const radius = 14;
  kit.mesh(new THREE.TorusGeometry(radius, 1.3, 20, 120), stripeMat, [0, 0, 0], group);
  kit.mesh(new THREE.TorusGeometry(radius + 2.2, 0.55, 12, 120), kit.std('#ece3cf', { metalness: 0.5, roughness: 0.3 }), [0, 0, -0.6], group);
  const glowRing = kit.mesh(new THREE.TorusGeometry(radius - 1.1, 0.35, 8, 120), kit.glow(to.accent), [0, 0, 0.4], group);

  // clamps
  const clampGeo = kit.track(new THREE.BoxGeometry(3.2, 4.6, 3.6));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const c = new THREE.Mesh(clampGeo, kit.std(i % 2 ? '#2a2233' : '#ece3cf', { roughness: 0.5, metalness: 0.3 }));
    c.position.set(Math.cos(a) * (radius + 0.6), Math.sin(a) * (radius + 0.6), 0);
    c.rotation.z = a;
    group.add(c);
  }

  const horizon = horizonMaterial(to.accent, to.sky[1], to.sky[2]);
  kit.track(horizon);
  kit.mesh(new THREE.CircleGeometry(radius - 0.9, 64), horizon, [0, 0, 0], group);

  return {
    group,
    horizon,
    update(t, boost) {
      horizon.uniforms.uTime.value = t;
      horizon.uniforms.uBoost.value = boost;
      group.rotation.z = t * 0.06;
      glowRing.scale.setScalar(1 + boost * 0.04);
    },
  };
}

// ── Stars and speed streaks ────────────────────────────────────────────────────────
export function buildStars(kit: Kit, count: number, zFar: number) {
  const rand = rng(97);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rand() - 0.5) * 420;
    pos[i * 3 + 1] = -20 + rand() * 200;
    pos[i * 3 + 2] = 60 - rand() * (Math.abs(zFar) + 260);
  }
  const geo = kit.track(new THREE.BufferGeometry());
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = kit.track(new THREE.PointsMaterial({ color: '#fff4dc', size: 1.1, sizeAttenuation: true, fog: false, transparent: true, opacity: 0.85 }));
  return new THREE.Points(geo, mat);
}

export function buildStreaks(kit: Kit, count: number) {
  const rand = rng(131);
  const pos = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const r = 8 + rand() * 30;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    const z = -rand() * 120;
    const len = 6 + rand() * 14;
    pos.set([x, y, z, x, y, z - len], i * 6);
  }
  const geo = kit.track(new THREE.BufferGeometry());
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = kit.track(new THREE.LineBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0, fog: false, depthWrite: false }));
  return new THREE.LineSegments(geo, mat);
}

/** Merge helper re-exported so the scene does not import examples twice. */
export { mergeGeometries };
