// 刺秦 · 祖龙 — the ground is a mesh, not the scan: the scan's yard (blurred, streaked, stained where 12M splats were
// thinned to 400k) is gone from the splat files (only the hall is kept: tools/splat/hall_cut.py), and a plain snowfield
// lies under the fighters: an island top with a rounded snow lip and a broken rock underside dropping into the cloud,
// big enough for the whole altar (altar.js). Everything is made here: the height field, its normal map, the colour,
// the glints; no files to load.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

const HALL = new THREE.Vector2(0, -60);       // the altar's centre (main.js groundAt)
const TIER_R = 44.32;                          // the lowest tier's wall, out to its lip (altar.js)
const C = new THREE.Vector2(0, -45.5);         // island centre and half sizes: the whole altar (r 44.3 round the hall)
const HX = 55, HZ = 65, EXP = 4.0;             // and the yard south of it (to z 19)
const N_TH = 320, N_R = 96;                    // radial segments, rings on the top
// under the top: [radius (1 = the rim), height, rock]: a rounded snow lip, then broken rock tapering to a point
const SKIRT = [[1.012, -0.18, 0], [1.02, -0.55, 0.2], [1.012, -1.1, 0.6], [0.985, -2.4, 1], [0.95, -4, 1], [0.9, -6.5, 1], [0.8, -9.5, 1],
  [0.63, -13, 1], [0.42, -16.5, 1], [0.18, -19.5, 1], [0, -21, 1]];

// ---- tileable value noise (lattice wraps at `per`)
function makeNoise(seed) {
  const h = (x, y) => { let n = (x * 374761393 + y * 668265263 + seed * 2246822519) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  return (x, y, per) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const w = (a, b) => h(((a % per) + per) % per, ((b % per) + per) % per);
    const a = w(xi, yi), b = w(xi + 1, yi), c = w(xi, yi + 1), d = w(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

// one 4 m tile of snow surface: soft lumps, wind ripples, fine grain, a few crusty pits
function snowTextures(S = 512) {
  const n1 = makeNoise(1), n2 = makeNoise(7), n3 = makeNoise(13);
  const H = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    let lump = 0, amp = 1, f = 4;
    for (let o = 0; o < 4; o++) { lump += amp * n1(u * f, v * f, f); amp *= 0.5; f *= 2; }
    const warp = n2(u * 6, v * 6, 6) * 2.2;
    const rip = Math.sin((u * 2 + v * 1) * Math.PI * 2 * 9 + warp * 3.0) * 0.5 + 0.5;        // wind ripples, tile-periodic
    const ripK = Math.max(0, n2(u * 3 + 5, v * 3 + 1, 3) - 0.35) * 1.6;
    let grain = 0; amp = 1; f = 64;
    for (let o = 0; o < 2; o++) { grain += amp * n3(u * f, v * f, f); amp *= 0.5; f *= 2; }
    const pit = Math.max(0, n3(u * 24 + 3, v * 24 + 9, 24) - 0.72) * 3.0;
    H[y * S + x] = lump * 0.55 + rip * ripK * 0.18 + grain * 0.11 - pit * 0.25;
  }
  const nrm = new Uint8Array(S * S * 4), col = new Uint8Array(S * S * 4), rgh = new Uint8Array(S * S * 4);
  const at = (x, y) => H[((y + S) % S) * S + ((x + S) % S)];
  let lo = Infinity, hi = -Infinity; for (const v of H) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const K = 9.0;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4;
    const dx = (at(x + 1, y) - at(x - 1, y)) * K, dy = (at(x, y + 1) - at(x, y - 1)) * K;
    const l = Math.hypot(dx, dy, 1);
    nrm[i] = (-dx / l * 0.5 + 0.5) * 255; nrm[i + 1] = (dy / l * 0.5 + 0.5) * 255; nrm[i + 2] = (1 / l * 0.5 + 0.5) * 255; nrm[i + 3] = 255;
    const t = (H[y * S + x] - lo) / (hi - lo);                     // hollows a touch bluer and darker
    const cav = Math.min(1, Math.max(0, (at(x - 2, y) + at(x + 2, y) + at(x, y - 2) + at(x, y + 2)) / 4 - H[y * S + x]) * 30);
    const b = 0.92 + 0.08 * t - cav * 0.06;                       // flat-ish: shape comes from the normals
    col[i] = 255 * b * 0.955; col[i + 1] = 255 * b * 0.975; col[i + 2] = 255 * Math.min(1, b * 1.0 + 0.02); col[i + 3] = 255;
    const r = 0.78 + 0.18 * (1 - t);
    rgh[i] = rgh[i + 1] = rgh[i + 2] = 255 * r; rgh[i + 3] = 255;
  }
  const mk = (data, srgb) => {
    const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
  };
  return { map: mk(col, true), normalMap: mk(nrm), roughnessMap: mk(rgh) };
}

// the island's outline: a superellipse with a slow wobble, so the edge is not ruled
const wob = makeNoise(29);
function rim(th) {
  const c = Math.cos(th), s = Math.sin(th);
  const r = 1 / Math.pow(Math.pow(Math.abs(c) / HX, EXP) + Math.pow(Math.abs(s) / HZ, EXP), 1 / EXP);
  const k = 1 + (wob(th / (Math.PI * 2) * 12, 0.5, 12) - 0.5) * 0.08;
  return [c * r * k, s * r * k];
}

// snow height: flat where anyone fights (main.js groundAt says 0 there), drifting up at the island's edge and
// banked against the altar's wall
const dn = makeNoise(41);
function drift(x, z, rho) {
  const inWalk = x > -16 && x < 16 && z > -38 && z < 13;
  const rh = Math.hypot(x - HALL.x, z - HALL.y);
  let y = (dn(x * 0.35, z * 0.35, 4096) - 0.5) * 0.04;
  const bank = Math.max(0, 1 - Math.abs(rh - TIER_R) / 1.1);
  y += bank * bank * 0.3;
  if (!inWalk) {
    const away = Math.min(1, Math.max(Math.abs(x) - 16, z - 13, -38 - z, 0) / 4);
    y += away * (dn(x * 0.12, z * 0.12, 4096) * 0.55 + 0.1);
  }
  y += Math.pow(Math.max(0, rho - 0.9) / 0.1, 2) * 0.22;           // the lip curls up a little before it falls away
  return y;
}

function islandGeometry() {
  const rings = [];
  for (let j = 0; j <= N_R; j++) { const t = j / N_R; rings.push([Math.pow(t, 0.8), null, 0]); }  // denser out by the rim
  for (const s of SKIRT) rings.push(s);
  const nR = rings.length, nV = (N_TH + 1) * nR;
  const pos = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), rock = new Float32Array(nV);
  for (let i = 0; i <= N_TH; i++) {
    const th = (i % N_TH) / N_TH * Math.PI * 2, [ex, ez] = rim(th);
    for (let j = 0; j < nR; j++) {
      const [rho, yy, rk] = rings[j];
      // the rock is broken: two octaves of noise round the rim, pushing it in and out and up and down
      const jit = yy === null ? 0 : (wob(i / N_TH * 36, j * 3.1, 36) - 0.5) * (rk ? 2.0 : 0.3) + (wob(i / N_TH * 140, j * 7.7 + 50, 140) - 0.5) * rk * 0.9;
      const x = C.x + ex * rho * (1 + jit * 0.05), z = C.y + ez * rho * (1 + jit * 0.05);
      const y = yy === null ? drift(x, z, rho) : yy + jit * rk * 1.4;
      const k = i * nR + j;
      pos.set([x, y, z], k * 3); uv.set([x / 4, z / 4], k * 2); rock[k] = rk;
    }
  }
  const idx = [];
  for (let i = 0; i < N_TH; i++) for (let j = 0; j < nR - 1; j++) {
    const a = i * nR + j, b = (i + 1) * nR + j, c = a + 1, d = b + 1;
    // nothing under the altar (its tiers stand over a hole, out of sight)
    const mx = (pos[a * 3] + pos[d * 3]) / 2, mz = (pos[a * 3 + 2] + pos[d * 3 + 2]) / 2;
    if (rings[j][1] === null && Math.hypot(mx - HALL.x, mz - HALL.y) < TIER_R - 3) continue;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('aRock', new THREE.BufferAttribute(rock, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// the snow material, shared with the altar's tier tops (altar.js): any mesh with world-xz/4 uvs (aRock optional)
let snowMat = null;
export function snowMaterial() {
  if (snowMat) return snowMat;
  const tex = snowTextures(512);
  // Lambert, not Standard: snow is a diffuse surface anyway, and it covers half the screen under seven lights, where
  // the physical model cost ~1 ms a frame more (?std for the Standard one)
  const STD = new URLSearchParams(location.search).has('std');
  const mat = snowMat = new (STD ? THREE.MeshStandardMaterial : THREE.MeshLambertMaterial)({
    // a touch under white and cool: at dusk the scan around it is lit warm, and the bloom would burn pure white out
    color: new THREE.Color(0.8, 0.76, 0.8), map: tex.map, normalMap: tex.normalMap, normalScale: new THREE.Vector2(1.5, 1.5),
    ...(STD ? { roughnessMap: tex.roughnessMap, roughness: 1, metalness: 0, envMapIntensity: 0.4 } : {}),
  });
  // the flood (祖龙's fight): water spreads out from uWO over the flat snow (uFrom -> uTo as uSpread runs 0 -> 1), with
  // a mirror image of the scene (tReflect, through uTexMat) broken up by swell and rain rings
  const uniforms = { uGlint: { value: 1 }, uTime: { value: 0 }, uFrom: { value: 0 }, uTo: { value: 0 }, uSpread: { value: 1 },
    uWO: { value: new THREE.Vector2(0, -12) }, tReflect: { value: null }, uTexMat: { value: new THREE.Matrix4() } };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aRock; varying float vRock; varying vec3 vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRock = aRock; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uGlint, uTime, uFrom, uTo, uSpread; uniform vec2 uWO; uniform sampler2D tReflect; uniform mat4 uTexMat;
        varying float vRock; varying vec3 vWP;
        float gh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`)
      // large, untiled variation (sampled at a slow world scale) so the 4 m tile does not repeat; the rock underneath
      // the 4 m tile, and again turned and at 0.43x scale: averaged, the repeat does not read from up high
      .replace('#include <map_fragment>', `
        vec2 uv2 = mat2(0.8, -0.6, 0.6, 0.8) * vMapUv * 0.43 + vec2(0.31, 0.77);
        diffuseColor *= sRGBTransferEOTF(texture2D(map, vMapUv)) * 0.5 + sRGBTransferEOTF(texture2D(map, uv2)) * 0.5;
        float big = texture2D(map, vWP.xz * 0.011 + 0.37).g * 0.6 + texture2D(map, vWP.xz * 0.003).g * 0.4;
        diffuseColor.rgb *= 0.9 + 0.12 * smoothstep(0.82, 0.98, big);
        vec3 rockC = mix(vec3(0.16, 0.14, 0.15), vec3(0.3, 0.27, 0.27), texture2D(map, vWP.xz * 0.21 + vWP.y * 0.13).g);
        diffuseColor.rgb = mix(rockC, diffuseColor.rgb, 1.0 - vRock);`)
      .replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replace(
        'vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;',
        `vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
         vec3 mapN2 = texture2D( normalMap, mat2(0.8, -0.6, 0.6, 0.8) * vNormalMapUv * 0.43 + vec2(0.31, 0.77) ).xyz * 2.0 - 1.0;
         mapN2.xy = mat2(0.8, 0.6, -0.6, 0.8) * mapN2.xy * 0.43;
         mapN = normalize(vec3(mapN.xy + mapN2.xy * 1.6, mapN.z));`))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.95, vRock);')
      // glints: a sparse grid of ice crystals that catch the light from one angle only
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
        {
          vec3 V = normalize(cameraPosition - vWP);
          vec2 cell = floor(vWP.xz * 55.0);
          float h = gh(cell), a = gh(cell + 17.3);
          vec3 fn = normalize(vec3(a - 0.5, 1.6, h - 0.5));
          float facing = dot(reflect(-V, fn), normalize(vec3(-0.5, 0.35, -1.0)));
          float g = step(0.965, h) * smoothstep(0.86, 0.99, facing + gh(cell + 3.1) * 0.25);
          vec2 f = fract(vWP.xz * 55.0) - 0.5; g *= smoothstep(0.32, 0.0, length(f));
          float d = length(cameraPosition - vWP);
          g *= (1.0 - smoothstep(6.0, 22.0, d)) * (1.0 - vRock) * uGlint;
          gl_FragColor.rgb += g * vec3(1.6, 1.5, 1.4);
        }
        if (uFrom + uTo > 0.0) {
          // where the water is: a ragged front running out from uWO; only on the flat (the drifts stay snow banks)
          float front = uSpread * 115.0 - length(vWP.xz - uWO) + (texture2D(map, vWP.xz * 0.021).g - 0.5) * 14.0;
          float sp = smoothstep(-2.5, 2.5, front);
          float flat_ = (1.0 - smoothstep(0.07, 0.2, vWP.y)) * step(-0.1, vWP.y) * (1.0 - vRock);
          float wm = mix(uFrom, uTo, sp) * flat_;
          if (wm > 0.001) {
            vec2 p = vWP.xz, d = vec2(0.0);
            d += vec2(sin(p.x * 1.3 + p.y * 0.7 + uTime * 1.6), cos(p.y * 1.1 - p.x * 0.5 + uTime * 1.3)) * 0.35;
            d += vec2(sin(p.y * 4.1 - uTime * 2.7), cos(p.x * 3.7 + uTime * 2.3)) * 0.15;
            vec2 q = p * 0.9, ci = floor(q), cf = fract(q) - 0.5;              // rain rings
            vec2 o = (vec2(gh(ci + 5.1), gh(ci + 9.7)) - 0.5) * 0.5;
            float ph = fract(uTime * 0.9 + gh(ci)), rr = length(cf - o);
            d += normalize(cf - o + 1e-4) * sin((rr - ph * 0.5) * 45.0) * smoothstep(0.06, 0.0, abs(rr - ph * 0.5)) * (1.0 - ph) * 1.4;
            vec4 rc = uTexMat * vec4(vWP, 1.0);
            vec3 refl = texture2D(tReflect, rc.xy / rc.w + d * 0.018).rgb;
            vec3 V = normalize(cameraPosition - vWP);
            float fres = 0.4 + 0.6 * pow(1.0 - max(V.y, 0.0), 3.0);
            vec3 water = mix(vec3(0.015, 0.025, 0.045), refl * 0.95, fres);
            water += vec3(0.5, 0.55, 0.6) * sp * (1.0 - sp) * 2.5 * step(0.001, abs(uTo - uFrom));   // foam on the moving front
            gl_FragColor.rgb = mix(gl_FragColor.rgb, water, wm);
          }
        }`);
  };
  mat.customProgramCacheKey = () => 'qin-snow-ground';
  mat.userData.uniforms = uniforms;
  return mat;
}

export function createSnowGround({ scene, arena }) {
  const mat = snowMaterial(), uniforms = mat.userData.uniforms;
  const mesh = new THREE.Mesh(islandGeometry(), mat);
  mesh.name = 'snow-ground'; mesh.receiveShadow = true; mesh.renderOrder = -1;
  scene.add(mesh);
  // the snowfield takes the fighters' shadows itself: the arena's invisible shadow catcher would double them
  arena.group.traverse(o => { if (o.isMesh && o.material?.isShadowMaterial) o.visible = false; });

  // the mirror: the scene rendered upside down from under the water at half resolution, only while there is water.
  // The splats stay out of it (a second sort per frame for a hall that is mostly hidden behind the altar anyway).
  const refl = new Reflector(new THREE.PlaneGeometry(260, 260), { textureWidth: Math.round(innerWidth * 0.5), textureHeight: Math.round(innerHeight * 0.5), clipBias: 0.003, multisample: 0 });
  refl.rotation.x = -Math.PI / 2; refl.position.set(0, 0, -45); refl.renderOrder = -10000;
  refl.material.colorWrite = false; refl.material.depthWrite = false; refl.material.depthTest = false;
  refl.updateMatrixWorld();
  const invRefl = refl.matrixWorld.clone().invert(), mirror = refl.onBeforeRender;
  refl.onBeforeRender = function (r, sc, cam, ...rest) {
    const sp = [arena.splat, arena.hall2, arena.hall2?.skin].filter(Boolean), vis = sp.map(m => m.visible);
    mesh.visible = false; sp.forEach(m => { m.visible = false; });
    mirror.call(this, r, sc, cam, ...rest);
    mesh.visible = true; sp.forEach((m, i) => { m.visible = vis[i]; });
    uniforms.uTexMat.value.copy(refl.material.uniforms.textureMatrix.value).multiply(invRefl);
  };
  uniforms.tReflect.value = refl.getRenderTarget().texture;
  refl.visible = false;
  scene.add(refl);
  let water = false;
  return {
    mesh, uniforms, refl,
    get water() { return water; },
    /** flood the yard (on) or let the snow come back (off), spreading out from origin (x, z) */
    setWater(on, origin = null, instant = false) {
      if (on === water && !instant) return;
      water = on;
      uniforms.uFrom.value = instant ? +on : uniforms.uTo.value; uniforms.uTo.value = +on;
      uniforms.uSpread.value = instant ? 1 : 0;
      if (origin) uniforms.uWO.value.set(origin.x, origin.z ?? origin.y);
    },
    update(dt) {
      uniforms.uTime.value += dt;
      uniforms.uSpread.value = Math.min(1, uniforms.uSpread.value + dt / 3.2);
      if (uniforms.uSpread.value >= 1) uniforms.uFrom.value = uniforms.uTo.value;
      refl.visible = uniforms.uFrom.value + uniforms.uTo.value > 0;
    },
    dispose() { mesh.geometry.dispose(); mat.dispose(); refl.dispose(); scene.remove(mesh, refl); },
  };
}
