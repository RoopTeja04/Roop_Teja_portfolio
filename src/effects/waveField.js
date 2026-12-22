import {
  AdditiveBlending, Color, ColorManagement, NormalBlending, PerspectiveCamera, Plane, PlaneGeometry,
  Points, Raycaster, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer,
} from "three";

// The shader writes colors straight to the screen, so keep the CSS values unconverted.
ColorManagement.enabled = false;

// Animated dot waves behind the hero that ripple under the pointer.
export function createWaveField(canvas, hero) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true }); }
  catch { canvas.hidden = true; return null; }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  var scene = new Scene();
  var camera = new PerspectiveCamera(45, 1.8, 0.1, 100);
  camera.position.set(0, 1.9, 8);
  camera.lookAt(0, -0.8, 0);

  var geometry = new PlaneGeometry(28, 14, 250, 120);
  var uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new Vector2(0, -20) },
    uSize: { value: 24 * dpr },
    uA: { value: new Color("#5B4BF5") },
    uB: { value: new Color("#0FA3D4") },
    uAlpha: { value: 0.95 },
    uFloor: { value: 0.28 }
  };
  var material = new ShaderMaterial({
    uniforms: uniforms,
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
    vertexShader: [
      "uniform float uTime; uniform vec2 uMouse; uniform float uSize;",
      "varying float vH;",
      "void main(){",
      "  vec3 p = position;",
      "  float d = distance(p.xy, uMouse);",
      "  float ripple = sin(d * 2.6 - uTime * 2.4) * exp(-d * 0.5) * 1.1;",
      "  float w = sin(p.x * 0.55 + uTime * 0.55) * 0.42 + cos(p.y * 0.8 - uTime * 0.45) * 0.38 + sin((p.x + p.y) * 0.32 + uTime * 0.3) * 0.45;",
      "  p.z = w + ripple;",
      "  vH = p.z;",
      "  vec4 mv = modelViewMatrix * vec4(p, 1.0);",
      "  gl_PointSize = uSize * (1.0 / -mv.z) * (1.0 + ripple * 0.5);",
      "  gl_Position = projectionMatrix * mv;",
      "}"
    ].join("\n"),
    fragmentShader: [
      "uniform vec3 uA; uniform vec3 uB; uniform float uAlpha; uniform float uFloor;",
      "varying float vH;",
      "void main(){",
      "  vec2 c = gl_PointCoord - 0.5;",
      "  float a = smoothstep(0.5, 0.08, length(c));",
      "  float h = smoothstep(-0.9, 1.1, vH);",
      "  vec3 col = mix(uA, uB, h);",
      "  gl_FragColor = vec4(col, a * uAlpha * (uFloor + (1.0 - uFloor) * h));",
      "}"
    ].join("\n")
  });
  const points = new Points(geometry, material);
  points.rotation.x = -1.15;
  points.position.set(0, -1.2, 0);
  scene.add(points);
  points.updateMatrixWorld(true);

  function apply() {
    const cs = getComputedStyle(root);
    uniforms.uA.value.set(cs.getPropertyValue("--accent").trim());
    uniforms.uB.value.set(cs.getPropertyValue("--accent-2").trim());
    const dark = root.getAttribute("data-look") === "dark";
    material.blending = dark ? AdditiveBlending : NormalBlending;
    uniforms.uAlpha.value = dark ? 0.8 : 1;
    // Thin dots wash out on the pale background, so light mode gets deeper colors, bigger dots and a higher minimum opacity.
    if (!dark) { uniforms.uA.value.multiplyScalar(0.65); uniforms.uB.value.multiplyScalar(0.65); }
    uniforms.uSize.value = (dark ? 24 : 30) * dpr;
    uniforms.uFloor.value = dark ? 0.28 : 0.7;
    material.needsUpdate = true;
    if (reduce) renderer.render(scene, camera);
  }
  apply();

  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduce) renderer.render(scene, camera);
  }
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(hero);

  const controller = new AbortController();
  const { signal } = controller;
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const plane = new Plane();
  const hit = new Vector3();
  const target = new Vector2(0, -20);
  let frame = 0;
  let visible = true;
  let viewObserver;

  if (!reduce) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const normal = new Vector3(0, 0, 1).applyEuler(points.rotation);
      plane.setFromNormalAndCoplanarPoint(normal, points.position);
      if (raycaster.ray.intersectPlane(plane, hit)) {
        points.worldToLocal(hit);
        target.set(hit.x, hit.y);
      }
    }, { signal });
    hero.addEventListener("pointerleave", () => target.set(0, -20), { signal });

    viewObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    viewObserver.observe(hero);

    let last = performance.now();
    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      uniforms.uTime.value += dt;
      uniforms.uMouse.value.lerp(target, 0.07);
      renderer.render(scene, camera);
    };
    loop(last);
  }

  return {
    apply,
    destroy() {
      cancelAnimationFrame(frame);
      controller.abort();
      resizeObserver.disconnect();
      viewObserver?.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
