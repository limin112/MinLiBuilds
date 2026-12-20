// Falling snow (the 幻境工坊 work Ed2eJR ships with a "snow" weather preset; this is our take on it).
// A fixed set of flakes lives in a box that wraps around the camera, so the density is the same wherever the
// camera goes and nothing ever needs re-spawning. All motion is in the vertex shader; no per-frame CPU work.
// The splat writes no depth, so flakes always draw on top of it: they fade out with distance to keep that unnoticed.
import * as THREE from 'three';

export function createSnow({ count = 9000, box = [36, 18, 36], seed = 7 } = {}) {
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < count * 4; i++) seeds[i] = rnd();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3)); // unused; bounds only
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));

  const uniforms = {
    uTime: { value: 0 },
    uCam: { value: new THREE.Vector3() },
    uBox: { value: new THREE.Vector3(...box) },
    uFall: { value: 0.9 },                       // m/s
    uWind: { value: new THREE.Vector2(0.35, 0.12) },
    uSize: { value: 0.045 },                     // flake diameter, m
    uViewportH: { value: 1080 },
    uColor: { value: new THREE.Color(0.86, 0.9, 1.0) },
    uOpacity: { value: 0.85 },
    uFar: { value: 17 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    fog: false,
    vertexShader: /* glsl */`
      attribute vec4 aSeed;
      uniform float uTime, uFall, uSize, uViewportH, uFar;
      uniform vec3 uCam, uBox;
      uniform vec2 uWind;
      varying float vA;
      void main() {
        float speed = uFall * (0.7 + 0.6 * aSeed.w);
        vec3 drift = vec3(uWind.x, -speed, uWind.y) * uTime;
        // a lazy flutter: each flake swings on its own phase
        float ph = aSeed.w * 6.2831 + uTime * (0.6 + aSeed.x * 0.8);
        drift.xz += vec2(sin(ph), cos(ph * 0.8)) * 0.35;
        vec3 p = aSeed.xyz * uBox + drift;
        // wrap into the box centred on the camera
        p = mod(p - uCam + 0.5 * uBox, uBox) - 0.5 * uBox + uCam;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float d = -mv.z;
        float px = uSize * (0.6 + 0.8 * fract(aSeed.w * 7.31)) * projectionMatrix[1][1] * 0.5 * uViewportH / max(d, 0.05);
        float clamped = clamp(px, 1.2, 14.0);
        vec3 e = abs(p - uCam) / (0.5 * uBox);
        float edge = 1.0 - smoothstep(0.8, 1.0, max(e.x, max(e.y, e.z)));
        vA = (px * px) / (clamped * clamped) * edge * smoothstep(0.25, 1.0, d) * (1.0 - smoothstep(uFar * 0.55, uFar, d));
        vA = clamp(vA, 0.0, 1.0);
        gl_PointSize = clamped;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vA;
      void main() {
        vec2 c = gl_PointCoord * 2.0 - 1.0;
        float r = dot(c, c);
        float a = exp(-r * 3.2) * (1.0 - smoothstep(0.7, 1.0, r)) * vA * uOpacity;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uColor, a);
      }`,
  });
  const points = new THREE.Points(geo, mat);
  points.name = 'snow';
  points.frustumCulled = false;
  points.renderOrder = 10;                       // after the splat and the fighters
  const size = new THREE.Vector2();

  return {
    points,
    uniforms,
    update(t, camera, renderer) {
      uniforms.uTime.value = t;
      if (camera) uniforms.uCam.value.setFromMatrixPosition(camera.matrixWorld);
      if (renderer) uniforms.uViewportH.value = renderer.getDrawingBufferSize(size).y;
    },
    dispose() { geo.dispose(); mat.dispose(); },
  };
}
