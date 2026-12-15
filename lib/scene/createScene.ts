// The single 3D world: renderer, camera path through the warp rings, frame loop (BLUEPRINT §7).
import * as THREE from 'three';
import { Kit } from './kit';
import { buildHome, buildLaunch, buildPortal, buildStars, buildStreaks, buildStyle, buildTaste, buildTech, type Portal, type SetPiece } from './sets';
import { worlds } from '../worlds';
import { chapterAt, clamp, crossing, lerp, portalAt, split, travel } from '../journeyMath';

export interface SceneOptions {
  canvas: HTMLCanvasElement;
  readProgress: () => number;
  onChapter: (index: number) => void;
  onProgress: (progress: number) => void;
  mobile: boolean;
}

export interface SceneHandle {
  setPaused(paused: boolean): void;
  /** One-shot reaction: a cargo pod launches toward the cart. */
  ping(): void;
  /** Product hovered (true) or left (false): the next warp ring brightens. */
  point(on: boolean): void;
  dispose(): void;
  readonly software: boolean;
}

/** Distance between stations along -Z. */
const spacing = 170;
const stationZ = (i: number) => -i * spacing;
const eyeHeight = 1.5;

export function createScene(opts: SceneOptions): SceneHandle {
  const { canvas, mobile } = opts;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  const software = /swiftshader|llvmpipe|software/i.test(rendererName);

  const maxRatio = mobile ? 1 : 1.75;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, maxRatio);
  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(new THREE.Color(worlds[0].sky[1]), 60, 280);
  const camera = new THREE.PerspectiveCamera(56, 1, 0.5, 900);

  const hemi = new THREE.HemisphereLight(0xfff1dc, 0x3a1448, 1.6);
  const sun = new THREE.DirectionalLight(0xffe2b8, 2.2);
  sun.position.set(30, 50, 20);
  scene.add(hemi, sun, sun.target);

  const kit = new Kit();
  const builders = [buildLaunch, buildTech, buildStyle, buildHome, buildTaste];
  const sets: SetPiece[] = builders.map((b, i) => {
    const s = b(kit, stationZ(i), mobile);
    scene.add(s.group);
    return s;
  });
  const portals: Portal[] = worlds.slice(1).map((to, i) => {
    const p = buildPortal(kit, stationZ(i) - spacing * portalAt, to);
    scene.add(p.group);
    return p;
  });
  const stars = buildStars(kit, mobile ? 700 : 1800, stationZ(worlds.length));
  scene.add(stars);
  const streaks = buildStreaks(kit, mobile ? 90 : 220);
  camera.add(streaks);
  scene.add(camera);

  // cargo pods for add-to-cart
  const podGeo = kit.track(new THREE.CapsuleGeometry(0.5, 1.2, 6, 12));
  const pods: { mesh: THREE.Mesh; age: number; from: THREE.Vector3 }[] = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(podGeo, kit.glow('#ffe7a3'));
    m.visible = false;
    camera.add(m);
    pods.push({ mesh: m, age: -1, from: new THREE.Vector3() });
  }

  // colours reused every frame
  const skyCols = worlds.map((w) => w.sky.map((c) => new THREE.Color(c)) as [THREE.Color, THREE.Color, THREE.Color]);
  const tmp = [new THREE.Color(), new THREE.Color(), new THREE.Color()];
  const root = document.documentElement;

  // camera state
  const goal = new THREE.Vector3();
  const camPos = new THREE.Vector3(0, eyeHeight, 0);
  const look = new THREE.Vector3();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let shownProgress = opts.readProgress();
  let chapter = -1;
  let paused = false;
  let pointed = 0;
  let pointTarget = 0;
  let disposed = false;

  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const writeSky = (progress: number) => {
    const { i, f } = split(progress);
    const k = crossing(f);
    const a = skyCols[i];
    const b = skyCols[Math.min(i + 1, skyCols.length - 1)];
    for (let n = 0; n < 3; n++) tmp[n].copy(a[n]).lerp(b[n], k);
    root.style.setProperty('--sky-a', `#${tmp[0].getHexString()}`);
    root.style.setProperty('--sky-b', `#${tmp[1].getHexString()}`);
    root.style.setProperty('--sky-c', `#${tmp[2].getHexString()}`);
    (scene.fog as THREE.Fog).color.copy(tmp[1]);
    hemi.groundColor.copy(tmp[0]);
    // the flash as the ring passes: peaks mid-crossing
    const flash = Math.sin(Math.PI * clamp((travel(f) - (portalAt - 0.05)) / 0.1, 0, 1));
    root.style.setProperty('--warp-flash', flash.toFixed(3));
    return { i, f, flight: f > 0.7 ? Math.sin(Math.PI * clamp((f - 0.7) / 0.3, 0, 1)) : 0 };
  };

  let last = performance.now();
  let acc = 0;
  let slow = 0;
  let lastDrop = 0;
  let raf = 0;
  let time = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (document.hidden) {
      last = now;
      return;
    }
    const delta = Math.min(100, now - last);
    last = now;

    // adaptive pixel ratio (BLUEPRINT §7.6 step 1)
    slow = delta > 29 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 90 && pixelRatio > 1 && now - lastDrop > 5000) {
      pixelRatio = Math.max(1, pixelRatio - 0.25);
      renderer.setPixelRatio(pixelRatio);
      resize();
      slow = 0;
      lastDrop = now;
    }

    const target = opts.readProgress();
    const ease = paused ? 1 : 1 - Math.exp(-delta / 220);
    shownProgress += (target - shownProgress) * ease;
    if (Math.abs(target - shownProgress) < 1e-4) shownProgress = target;
    const moving = Math.abs(target - shownProgress) > 1e-3;

    // frame budget: ~60 fps while moving, ~30 fps when still, nothing new while paused and still
    acc += delta;
    if (!moving && (paused || acc < 32)) return;
    acc = 0;

    opts.onProgress(shownProgress);
    const nextChapter = chapterAt(shownProgress);
    if (nextChapter !== chapter) {
      chapter = nextChapter;
      opts.onChapter(chapter);
    }

    const { i, f, flight } = writeSky(shownProgress);
    const t = travel(f);
    goal.set(0, eyeHeight, lerp(stationZ(i), stationZ(i + 1), t));

    if (!paused) {
      time += delta / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
    }
    camPos.copy(goal);
    camPos.x += pointer.x * 1.6;
    camPos.y += -pointer.y * 0.9;
    camera.position.copy(camPos);
    look.set(pointer.x * 3, eyeHeight + 1.2 - pointer.y * 1.5, camPos.z - 40);
    camera.lookAt(look);
    camera.rotation.z += Math.sin(Math.PI * clamp((f - 0.7) / 0.3, 0, 1)) * 0.12 * (i % 2 ? 1 : -1);
    const fov = 56 + flight * 22;
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    sun.position.set(camPos.x + 30, 50, camPos.z + 20);
    sun.target.position.set(camPos.x, 0, camPos.z - 40);

    (streaks.material as THREE.LineBasicMaterial).opacity = flight * 0.8;
    streaks.visible = flight > 0.01;

    pointed += (pointTarget - pointed) * (paused ? 1 : 0.08);
    sets.forEach((s, k) => {
      // only animate what can be seen: current world and its neighbours
      // the next world only appears once the flight toward it has begun
      const near = k === i ? t < 0.75 : k === i + 1 ? t > 0.3 : false;
      s.group.visible = near;
      if (near && !paused) s.update(time);
    });
    portals.forEach((p, k) => {
      const near = Math.abs(k + portalAt - (i + t)) < 1.4;
      p.group.visible = near;
      if (near) p.update(time, k === i ? pointed : 0);
    });

    pods.forEach((p) => {
      if (p.age < 0) return;
      p.age += delta / 1000;
      const k = clamp(p.age / 1.1, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      p.mesh.position.set(lerp(0, 9, e), lerp(-3.5, 6, e), lerp(-10, -16, e));
      p.mesh.rotation.set(0.6, 0, -1.2 * e);
      p.mesh.scale.setScalar(1 - k * 0.6);
      if (k >= 1) {
        p.age = -1;
        p.mesh.visible = false;
      }
    });

    renderer.render(scene, camera);
  };

  // precompile so later worlds do not stutter on first sight (BLUEPRINT §7.7)
  const start = async () => {
    try {
      await renderer.compileAsync(scene, camera);
    } catch {
      /* compileAsync unsupported: compile lazily */
    }
    if (disposed) return;
    canvas.dataset.ready = 'true';
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  void start();

  return {
    software,
    setPaused(p) {
      paused = p;
    },
    ping() {
      const pod = pods.find((p) => p.age < 0) ?? pods[0];
      pod.age = 0;
      pod.mesh.visible = true;
      const { i } = split(shownProgress);
      sets[Math.min(i, sets.length - 1)].react?.(1);
    },
    point(on) {
      pointTarget = on ? 1 : 0;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      kit.dispose();
      renderer.dispose();
    },
  };
}
