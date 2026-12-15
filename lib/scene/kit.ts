// Shared scene helpers: material registry, procedural canvas textures, shaders.
import * as THREE from 'three';

export class Kit {
  readonly materials = new Map<string, THREE.Material>();
  readonly disposables: { dispose(): void }[] = [];

  std(color: THREE.ColorRepresentation, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
    const key = `std:${new THREE.Color(color).getHexString()}:${JSON.stringify(opts)}`;
    let m = this.materials.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.1, ...opts });
      this.materials.set(key, m);
    }
    return m as THREE.MeshStandardMaterial;
  }

  glow(color: THREE.ColorRepresentation, opacity = 1) {
    const key = `glow:${new THREE.Color(color).getHexString()}:${opacity}`;
    let m = this.materials.get(key);
    if (!m) {
      m = new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, fog: false });
      this.materials.set(key, m);
    }
    return m as THREE.MeshBasicMaterial;
  }

  track<T extends { dispose(): void }>(thing: T) {
    this.disposables.push(thing);
    return thing;
  }

  mesh(geo: THREE.BufferGeometry, mat: THREE.Material, pos: [number, number, number], parent: THREE.Object3D) {
    this.track(geo);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    parent.add(m);
    return m;
  }

  dispose() {
    this.materials.forEach((m) => {
      const anyM = m as THREE.Material & { map?: THREE.Texture | null };
      anyM.map?.dispose();
      m.dispose();
    });
    this.disposables.forEach((d) => d.dispose());
    this.materials.clear();
    this.disposables.length = 0;
  }
}

/** Yellow/black diagonal hazard stripes, the portal and ship livery. */
export function hazardTexture(a = '#ffc21a', b = '#17120c') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const g = c.getContext('2d')!;
  g.fillStyle = a;
  g.fillRect(0, 0, 256, 32);
  g.fillStyle = b;
  for (let x = -32; x < 288; x += 32) {
    g.beginPath();
    g.moveTo(x, 32);
    g.lineTo(x + 16, 32);
    g.lineTo(x + 32, 0);
    g.lineTo(x + 16, 0);
    g.closePath();
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Airbrushed banded planet surface. */
export function bandTexture(colors: string[], seed = 1) {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  let r = seed;
  const rand = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  const stops = 9;
  for (let i = 0; i <= stops; i++) grad.addColorStop(i / stops, colors[Math.floor(rand() * colors.length)]);
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Inside of a warp ring: a spiral window tinted with the next world's sky. */
export function horizonMaterial(a: string, b: string, c: string) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uBoost: { value: 0 },
      uA: { value: new THREE.Color(a) },
      uB: { value: new THREE.Color(b) },
      uC: { value: new THREE.Color(c) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uBoost;
      uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float spiral = sin(a * 5.0 + r * 14.0 - uTime * 1.6) * 0.5 + 0.5;
        vec3 col = mix(uC, uB, smoothstep(0.0, 0.85, r));
        col = mix(col, uA, spiral * 0.35 * r);
        col += (1.0 - smoothstep(0.0, 0.35, r)) * 0.45;
        float alpha = smoothstep(1.0, 0.82, r) * (0.62 + 0.25 * uBoost) + (1.0 - smoothstep(0.0, 0.25, r)) * 0.2;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/** Airbrushed sun: a soft graded disc with a wide glow halo, no hard edge. */
export function sunMaterial(top: string, bottom: string) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uTop: { value: new THREE.Color(top) },
      uBottom: { value: new THREE.Color(bottom) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uTop; uniform vec3 uBottom;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv * 2.0 - 1.0) * 1.6;
        float r = length(p);
        vec3 disc = mix(uBottom, uTop, smoothstep(-1.0, 0.9, p.y));
        float body = smoothstep(1.0, 0.97, r);
        float halo = pow(max(0.0, 1.0 - (r - 1.0) / 0.6), 2.2) * step(1.0, r) * (0.55 + 0.05 * sin(uTime * 0.6));
        vec3 col = mix(uBottom, disc, body);
        gl_FragColor = vec4(col, max(body, halo));
      }
    `,
  });
}

/** Soft airbrushed cloud bank painted on a canvas from overlapping radial blends. */
export function nebulaTexture(colors: string[], seed = 1) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d')!;
  let r = seed * 9973;
  const rand = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const x = 60 + rand() * 392, y = 50 + rand() * 220;
    const rad = 50 + rand() * 120;
    const grad = g.createRadialGradient(x, y, 0, x, y, rad);
    const col = colors[Math.floor(rand() * colors.length)];
    grad.addColorStop(0, col + '55');
    grad.addColorStop(0.5, col + '22');
    grad.addColorStop(1, col + '00');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 320);
  }
  // fade the bank's edges so no rectangle shows
  g.globalCompositeOperation = 'destination-in';
  const mask = g.createRadialGradient(256, 160, 40, 256, 160, 250);
  mask.addColorStop(0, '#000f');
  mask.addColorStop(1, '#0000');
  g.fillStyle = mask;
  g.fillRect(0, 0, 512, 320);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
