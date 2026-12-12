// Hero background: interactive monochrome Three.js scene.
//  - Noise-displaced dot globe behind the portrait (breathes, bulges toward the cursor)
//  - Tilted orbit rings with travelling satellites and comet trails
//  - Plexus network of drifting nodes that link up to the cursor
//  - Rippling dot-wave floor that reacts to the cursor
//  - Intro assembly, click shockwave, and scatter on scroll
// Colors come from the brand tokens in index.html (tailwind.config: brand.*).
import * as THREE from 'https://esm.sh/three@0.170.0';

const TOKENS = {
  black: new THREE.Color(0x0d0d0d),
  gray: new THREE.Color(0x7a7a7a),
};

const NOISE_GLSL = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const ROUND_DOT_FRAG = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(uColor, vAlpha * smoothstep(0.5, 0.3, d));
}`;

const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const clamp01 = (x) => Math.min(1, Math.max(0, x));

export function initHeroScene(container) {
  const hero = container.parentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pixelRatio = Math.min(window.devicePixelRatio, 2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const baseCamZ = { value: 14 };
  camera.position.set(0, 0, baseCamZ.value);

  // Shared uniforms
  const U = {
    uTime: { value: 0 },
    uIntro: { value: reduceMotion ? 1 : 0 },
    uScatter: { value: 0 },
    uPulse: { value: -100 },
    uPixelRatio: { value: pixelRatio },
  };

  // ---------------------------------------------------------------- Dot globe
  const GLOBE_N = 2800;
  // Off-center: the middle of the hero belongs to the name and portrait.
  const GLOBE_CENTER = new THREE.Vector3(7.5, 2.5, -4);
  const globePos = new Float32Array(GLOBE_N * 3);
  const globeRand = new Float32Array(GLOBE_N);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < GLOBE_N; i++) {
    const y = 1 - (i / (GLOBE_N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * golden;
    globePos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
    globeRand[i] = Math.random();
  }
  const globeGeo = new THREE.BufferGeometry();
  globeGeo.setAttribute('position', new THREE.BufferAttribute(globePos, 3));
  globeGeo.setAttribute('aRand', new THREE.BufferAttribute(globeRand, 1));
  const globeMouse = { value: new THREE.Vector3(999, 999, 999) };
  const globe = new THREE.Points(globeGeo, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...U, uMouse: globeMouse, uColor: { value: TOKENS.black }, uRadius: { value: 1.9 } },
    vertexShader: /* glsl */ `
      ${NOISE_GLSL}
      uniform float uTime, uIntro, uScatter, uPulse, uPixelRatio, uRadius;
      uniform vec3 uMouse;
      attribute float aRand;
      varying float vAlpha;
      void main(){
        vec3 dir = position;
        float n = snoise(dir * 1.3 + vec3(0.0, 0.0, uTime * 0.22));
        float r = uRadius * (1.0 + n * 0.16);

        // Click shockwave: a ring that travels from front to back over the globe
        float since = uTime - uPulse;
        float wave = sin(since * 7.0 - (1.0 - dir.z) * 3.0);
        r += max(wave, 0.0) * exp(-since * 2.2) * step(0.0, since) * 0.9;

        vec3 pos = dir * r;
        // Intro: points fly in from a wide scatter
        float intro = smoothstep(0.0, 1.0, clamp(uIntro * 1.4 - aRand * 0.4, 0.0, 1.0));
        pos = mix(dir * (uRadius * 2.6 + aRand * 9.0), pos, intro);
        // Scroll: points burst outward
        pos += dir * uScatter * (1.5 + aRand * 7.0);

        vec4 world = modelMatrix * vec4(pos, 1.0);
        // Cursor bulge
        vec2 toM = world.xy - uMouse.xy;
        float pull = smoothstep(3.2, 0.0, length(toM));
        world.xyz += normalize(vec3(toM, 0.6)) * pull * 0.9;

        vec4 mv = viewMatrix * world;
        gl_Position = projectionMatrix * mv;
        float front = smoothstep(-21.5, -15.0, mv.z);
        gl_PointSize = (3.2 + n * 2.5 + pull * 3.0) * uPixelRatio * (16.0 / -mv.z);
        vAlpha = (mix(0.08, 0.75, front) + pull * 0.3) * intro * (1.0 - uScatter * 0.8);
      }`,
    fragmentShader: ROUND_DOT_FRAG,
  }));
  globe.position.copy(GLOBE_CENTER);
  scene.add(globe);

  // Faint wireframe core inside the globe
  const core = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.9, 0)),
    new THREE.LineBasicMaterial({ color: TOKENS.black, transparent: true, opacity: 0 })
  );
  core.position.copy(GLOBE_CENTER);
  scene.add(core);

  // ------------------------------------------------------- Dot-material helper
  function dotMaterial(color) {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uPixelRatio: U.uPixelRatio, uColor: { value: color }, uOpacity: { value: 1 } },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio, uOpacity;
        attribute float aAlpha, aSize;
        varying float vAlpha;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixelRatio * (16.0 / -mv.z);
          vAlpha = aAlpha * uOpacity;
        }`,
      fragmentShader: ROUND_DOT_FRAG,
    });
  }
  function lineMaterial(color) {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uColor: { value: color }, uOpacity: { value: 1 } },
      vertexShader: /* glsl */ `
        uniform float uOpacity;
        attribute float aAlpha;
        varying float vAlpha;
        void main(){
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          vAlpha = aAlpha * uOpacity;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vAlpha;
        void main(){ gl_FragColor = vec4(uColor, vAlpha); }`,
    });
  }

  // ------------------------------------------------- Orbit rings + satellites
  const TRAIL = 28;
  const orbits = [
    { rx: 2.8, ry: 2.8, tiltX: 1.25, tiltZ: 0.35, speed: 0.36, phase: 0 },
    { rx: 2.5, ry: 2.5, tiltX: 1.05, tiltZ: -0.6, speed: -0.28, phase: 2.1 },
    { rx: 3.2, ry: 3.2, tiltX: 1.45, tiltZ: 0.05, speed: 0.22, phase: 4.0 },
  ].map((o) => {
    const group = new THREE.Group();
    group.position.copy(GLOBE_CENTER);
    group.rotation.set(o.tiltX, 0, o.tiltZ);
    scene.add(group);

    const ringPts = new THREE.EllipseCurve(0, 0, o.rx, o.ry).getPoints(160);
    const ring = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(ringPts),
      new THREE.LineBasicMaterial({ color: TOKENS.gray, transparent: true, opacity: 0 })
    );
    group.add(ring);

    const pos = new Float32Array(TRAIL * 3);
    const alpha = new Float32Array(TRAIL);
    const size = new Float32Array(TRAIL);
    for (let k = 0; k < TRAIL; k++) {
      const f = 1 - k / TRAIL;
      alpha[k] = f * f * 0.85;
      size[k] = k === 0 ? 9 : 4.5 * f;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    const mat = dotMaterial(TOKENS.black);
    group.add(new THREE.Points(geo, mat));
    return { ...o, ring, geo, mat };
  });

  function updateOrbits(t) {
    for (const o of orbits) {
      const p = o.geo.attributes.position.array;
      const a0 = o.phase + t * o.speed;
      for (let k = 0; k < TRAIL; k++) {
        const a = a0 - Math.sign(o.speed) * k * 0.03;
        p[k * 3] = Math.cos(a) * o.rx;
        p[k * 3 + 1] = Math.sin(a) * o.ry;
      }
      o.geo.attributes.position.needsUpdate = true;
    }
  }

  // ------------------------------------------------------------ Plexus network
  const NODES = 54, LINK = 3.3, CURSOR_LINK = 4.8;
  // Nodes live in two side bands (|x| between xMin and x), leaving the center clear.
  const BOUND = { xMin: 5.2, x: 13, y: 6.5, z0: -3, z1: 1 };
  const plexus = new THREE.Group();
  scene.add(plexus);
  const nodePos = new Float32Array(NODES * 3);
  const nodeVel = new Float32Array(NODES * 3);
  const nodeAlpha = new Float32Array(NODES).fill(0.45);
  const nodeSize = new Float32Array(NODES);
  for (let i = 0; i < NODES; i++) {
    nodePos[i * 3] = (i % 2 ? 1 : -1) * (BOUND.xMin + Math.random() * (BOUND.x - BOUND.xMin));
    nodePos[i * 3 + 1] = (Math.random() * 2 - 1) * BOUND.y;
    nodePos[i * 3 + 2] = BOUND.z0 + Math.random() * (BOUND.z1 - BOUND.z0);
    nodeVel[i * 3] = (Math.random() - 0.5) * 0.6;
    nodeVel[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
    nodeSize[i] = 3 + Math.random() * 3;
  }
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
  nodeGeo.setAttribute('aAlpha', new THREE.BufferAttribute(nodeAlpha, 1));
  nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(nodeSize, 1));
  const nodeMat = dotMaterial(TOKENS.black);
  plexus.add(new THREE.Points(nodeGeo, nodeMat));

  const MAX_SEG = (NODES * (NODES - 1)) / 2 + NODES;
  const segPos = new Float32Array(MAX_SEG * 6);
  const segAlpha = new Float32Array(MAX_SEG * 2);
  const segGeo = new THREE.BufferGeometry();
  segGeo.setAttribute('position', new THREE.BufferAttribute(segPos, 3));
  segGeo.setAttribute('aAlpha', new THREE.BufferAttribute(segAlpha, 1));
  const segMat = lineMaterial(TOKENS.black);
  plexus.add(new THREE.LineSegments(segGeo, segMat));

  const cursorLocal = new THREE.Vector3();
  function updatePlexus(dt, mouseActive) {
    for (let i = 0; i < NODES; i++) {
      const ix = i * 3;
      nodePos[ix] += nodeVel[ix] * dt;
      nodePos[ix + 1] += nodeVel[ix + 1] * dt;
      const ax = Math.abs(nodePos[ix]);
      const outward = Math.sign(nodeVel[ix]) === Math.sign(nodePos[ix]);
      if ((ax > BOUND.x && outward) || (ax < BOUND.xMin && !outward)) nodeVel[ix] *= -1;
      if (Math.abs(nodePos[ix + 1]) > BOUND.y) nodeVel[ix + 1] *= -1;
      // Gentle push away from the cursor
      if (mouseActive > 0.01) {
        const dx = nodePos[ix] - cursorLocal.x, dy = nodePos[ix + 1] - cursorLocal.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 4) {
          const f = (1 - d2 / 4) * 2.2 * dt * mouseActive;
          nodePos[ix] += dx * f;
          nodePos[ix + 1] += dy * f;
        }
      }
    }
    nodeGeo.attributes.position.needsUpdate = true;

    let s = 0;
    const push = (ax, ay, az, bx, by, bz, a) => {
      segPos.set([ax, ay, az, bx, by, bz], s * 6);
      segAlpha[s * 2] = segAlpha[s * 2 + 1] = a;
      s++;
    };
    for (let i = 0; i < NODES; i++) {
      const ix = i * 3;
      for (let j = i + 1; j < NODES; j++) {
        const jx = j * 3;
        const dx = nodePos[ix] - nodePos[jx], dy = nodePos[ix + 1] - nodePos[jx + 1], dz = nodePos[ix + 2] - nodePos[jx + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < LINK) push(nodePos[ix], nodePos[ix + 1], nodePos[ix + 2], nodePos[jx], nodePos[jx + 1], nodePos[jx + 2], (1 - d / LINK) * 0.2);
      }
      if (mouseActive > 0.01) {
        const dx = nodePos[ix] - cursorLocal.x, dy = nodePos[ix + 1] - cursorLocal.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < CURSOR_LINK) push(nodePos[ix], nodePos[ix + 1], nodePos[ix + 2], cursorLocal.x, cursorLocal.y, cursorLocal.z, (1 - d / CURSOR_LINK) * 0.55 * mouseActive);
      }
    }
    segGeo.setDrawRange(0, s * 2);
    segGeo.attributes.position.needsUpdate = true;
    segGeo.attributes.aAlpha.needsUpdate = true;
  }

  // ---------------------------------------------------------- Dot-wave floor
  const COLS = 110, ROWS = 36, SPACING = 0.36;
  const floorPos = new Float32Array(COLS * ROWS * 3);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      floorPos.set([(c - COLS / 2) * SPACING, 0, 2 - r * SPACING], (r * COLS + c) * 3);
    }
  }
  const floorGeo = new THREE.BufferGeometry();
  floorGeo.setAttribute('position', new THREE.BufferAttribute(floorPos, 3));
  const floorMouse = { value: new THREE.Vector2(999, 999) };
  const floorMouseActive = { value: 0 };
  const floor = new THREE.Points(floorGeo, new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...U, uMouse: floorMouse, uMouseActive: floorMouseActive, uGlobeX: { value: GLOBE_CENTER.x }, uColor: { value: TOKENS.gray } },
    vertexShader: /* glsl */ `
      uniform float uTime, uIntro, uScatter, uPulse, uPixelRatio, uMouseActive, uGlobeX;
      uniform vec2 uMouse;
      varying float vAlpha;
      void main(){
        vec3 p = position;
        float w = sin(p.x * 0.45 + uTime * 0.9) * 0.2 + cos(p.z * 0.6 + uTime * 0.6) * 0.2;
        // Cursor ripple
        float d = distance(p.xz, uMouse);
        w += sin(d * 2.4 - uTime * 4.5) * 0.32 * exp(-d * 0.4) * uMouseActive;
        // Click shockwave: one ring rolling outward from under the globe
        float since = max(uTime - uPulse, 0.0);
        float dc = length(p.xz - vec2(uGlobeX, -2.0));
        float front = since * 6.0;
        w += exp(-pow(dc - front, 2.0)) * exp(-since * 1.2) * step(0.0, uTime - uPulse) * 0.7;
        p.y += w - (1.0 - uIntro) * 3.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (2.6 + max(w, 0.0) * 3.5) * uPixelRatio * (16.0 / -mv.z);
        // Fade the floor out under the portrait so the center stays clean
        float sides = smoothstep(3.0, 7.5, abs(p.x));
        vAlpha = (0.2 + 0.8 * smoothstep(-11.0, 2.0, p.z)) * (0.55 + max(w, 0.0) * 0.8) * sides * uIntro * (1.0 - uScatter);
      }`,
    fragmentShader: ROUND_DOT_FRAG,
  }));
  floor.position.set(0, -4.8, 0);
  scene.add(floor);

  // ------------------------------------------------------ Side accent shapes
  function wire(geometry, color) {
    return new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 })
    );
  }
  const diamond = new THREE.Group();
  const diamondInner = wire(new THREE.OctahedronGeometry(0.75, 0), TOKENS.black);
  const diamondOuter = wire(new THREE.BoxGeometry(1.5, 1.5, 1.5), TOKENS.gray);
  diamond.add(diamondInner, diamondOuter);
  diamond.position.set(-7.4, 0.4, -1);
  scene.add(diamond);

  const knot = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(0.7, 0.16, 80, 5, 2, 3)),
    new THREE.LineBasicMaterial({ color: TOKENS.gray, transparent: true, opacity: 0 })
  );
  knot.position.set(-6.4, 3.6, -1);
  scene.add(knot);

  const fadeIns = [
    [core.material, 0.12], [diamondInner.material, 0.4], [diamondOuter.material, 0.25], [knot.material, 0.18],
    ...orbits.map((o) => [o.ring.material, 0.14]),
  ];

  // ------------------------------------------------------------- Interaction
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pointer = { x: 0, y: 0, inside: false };
  const eased = { x: 0, y: 0, active: 0 };
  const planeZ0 = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const planeGlobe = new THREE.Plane(new THREE.Vector3(0, 0, 1), -GLOBE_CENTER.z);
  const planeFloor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 4.8);
  const hit = new THREE.Vector3();

  hero.addEventListener('pointermove', (e) => {
    const rect = container.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
    pointer.inside = true;
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer.inside = false; });
  hero.addEventListener('pointerdown', () => { U.uPulse.value = U.uTime.value; });

  function updatePointerWorld() {
    raycaster.setFromCamera(ndc, camera);
    if (raycaster.ray.intersectPlane(planeGlobe, hit)) globeMouse.value.copy(hit);
    if (raycaster.ray.intersectPlane(planeZ0, hit)) cursorLocal.copy(plexus.worldToLocal(hit));
    if (raycaster.ray.intersectPlane(planeFloor, hit)) {
      const local = floor.worldToLocal(hit);
      floorMouse.value.set(local.x, local.z);
    }
  }

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull the camera back on narrow screens so the side shapes stay in view.
    baseCamZ.value = w < 768 ? 21 : 14;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  // ------------------------------------------------------------------- Loop
  const clock = new THREE.Clock();
  let last = 0;
  function frame() {
    const t = clock.getElapsedTime();
    const dt = Math.min(t - last, 0.05);
    last = t;
    U.uTime.value = t;

    const intro = reduceMotion ? 1 : easeOutCubic(clamp01(t / 2.4));
    U.uIntro.value = intro;

    // Scroll: 0 while hero is in view, 1 once it has scrolled away
    const rect = hero.getBoundingClientRect();
    const scroll = clamp01(-rect.top / rect.height);
    U.uScatter.value = scroll;
    camera.position.z = baseCamZ.value - scroll * 3;

    eased.x += (pointer.x - eased.x) * 0.05;
    eased.y += (pointer.y - eased.y) * 0.05;
    eased.active += ((pointer.inside ? 1 : 0) - eased.active) * 0.06;
    floorMouseActive.value = eased.active;
    scene.rotation.y = eased.x * 0.2;
    scene.rotation.x = eased.y * 0.1;
    scene.updateMatrixWorld();
    if (pointer.inside) updatePointerWorld();
    else globeMouse.value.set(999, 999, 999);

    globe.rotation.y = t * 0.07;
    core.rotation.x = -t * 0.15;
    core.rotation.y = -t * 0.2;
    const pulse = Math.exp(-Math.max(t - U.uPulse.value, 0) * 2.5);
    core.scale.setScalar(1 + pulse * 0.25);

    diamondInner.rotation.y = t * 0.5;
    diamondOuter.rotation.x = t * 0.25;
    diamondOuter.rotation.y = -t * 0.3;
    diamond.position.y = 0.4 + Math.sin(t * 0.8) * 0.25;
    knot.rotation.x = t * 0.3;
    knot.rotation.y = t * 0.45;
    knot.position.y = 3.6 + Math.cos(t * 0.7) * 0.25;

    const fade = intro * (1 - scroll);
    for (const [mat, max] of fadeIns) mat.opacity = max * fade;
    for (const o of orbits) o.mat.uniforms.uOpacity.value = fade;
    nodeMat.uniforms.uOpacity.value = fade;
    segMat.uniforms.uOpacity.value = fade;

    updateOrbits(t);
    updatePlexus(reduceMotion ? 0 : dt, eased.active);
    renderer.render(scene, camera);
  }

  if (reduceMotion) {
    frame();
    return;
  }

  // Only animate while the hero is on screen.
  let running = false;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !running) {
      running = true;
      renderer.setAnimationLoop(frame);
    } else if (!entry.isIntersecting && running) {
      running = false;
      renderer.setAnimationLoop(null);
    }
  }).observe(container);
}

const el = document.getElementById('hero-scene');
if (el) initHeroScene(el);
