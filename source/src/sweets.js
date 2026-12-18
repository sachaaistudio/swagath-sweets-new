import * as THREE from 'three';
import { tex, fbm, noise, step, mix, clamp, hex, mix3 } from './textures.js';
import { ladooSolid } from './real.js';

let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const phys = o => new THREE.MeshPhysicalMaterial(o);
const shadow = m => { m.castShadow = m.receiveShadow = true; return m; };

/* ---------- Pistachio slivers, used on several sweets ---------- */
const sliverGeo = new THREE.SphereGeometry(1, 10, 8);
const sliverMat = phys({ color: '#ffffff', roughness: .55, clearcoat: .2 });
const GREENS = ['#b9b83a', '#9aa52c', '#d2c44a', '#86962a'].map(c => new THREE.Color(c));
function slivers(spots, size = 1) {
  const m = shadow(new THREE.InstancedMesh(sliverGeo, sliverMat, spots.length)), o = new THREE.Object3D();
  spots.forEach((p, i) => {
    o.position.set(...p); o.rotation.set(rnd() * .9 - .45, rnd() * 6.3, rnd() * .9 - .45);
    const l = (.8 + rnd() * .6) * size; o.scale.set(.022 * l, .016 * l, .075 * l); o.updateMatrix();
    m.setMatrixAt(i, o.matrix); m.setColorAt(i, GREENS[i % 4]);
  });
  return m;
}

/* ---------- Laddu: every pearl is simulated, so it can come apart ---------- */
export const PLATE_Y = .2, LADLE_Y = 3.15;
export const ladleHoles = [];
[[0, 1], [.2, 6], [.4, 12], [.6, 18], [.79, 24]].forEach(([r, n]) => {
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + r * 3; ladleHoles.push([Math.cos(a) * r, Math.sin(a) * r]); }
});

export class Laddu {
  constructor(lite) {
    const shellN = lite ? 760 : 1350, size = lite ? .081 : .063, subN = lite ? 300 : 600, deepN = lite ? 180 : 420;
    this.group = new THREE.Group();
    const pts = this.shell(shellN, 1);
    this.shell(subN, .89).forEach(p => pts.push(p));
    for (let i = 0; i < deepN; i++) {
      const v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(.8 * Math.cbrt(rnd())); pts.push(v);
    }
    this.n = pts.length;
    this.uPack = { value: 1 }; this.uRaw = { value: 0 }; // uRaw: 1 = unfried batter
    this.mat = phys({ color: '#fff', roughness: .3, clearcoat: .75, clearcoatRoughness: .22, emissive: '#7a2600', emissiveIntensity: .16 });
    this.mat.onBeforeCompile = s => {
      s.uniforms.uPack = this.uPack; s.uniforms.uRaw = this.uRaw;
      s.vertexShader = 'varying float vRad;\n' + s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvRad = length((instanceMatrix * vec4(position, 1.)).xyz);');
      // Darken the crevices between packed pearls: cheap, stable ambient occlusion
      s.fragmentShader = 'varying float vRad; uniform float uPack; uniform float uRaw;\n' + s.fragmentShader.replace('#include <color_fragment>',
        '#include <color_fragment>\nfloat cre = smoothstep(.90, 1.05, vRad); diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.42,.2,.1), vec3(1.06), cre), uPack); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93,.66,.2) * (.75 + diffuseColor.g * .6), uRaw);');
    };
    this.mesh = shadow(new THREE.InstancedMesh(new THREE.SphereGeometry(1, lite ? 8 : 12, lite ? 6 : 9), this.mat, this.n));
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const shades = ['#f79410', '#f2860a', '#fba31c', '#ec7a08', '#f99a14', '#ffb638'].map(c => new THREE.Color(c));
    this.p = pts.map((v, i) => {
      const c = shades[(rnd() * 6) | 0].clone();
      if (i < shellN && rnd() < .02) c.set('#e2620a');
      this.mesh.setColorAt(i, c);
      const a = rnd() * 6.283, dir = v.clone().normalize();
      return { v, dir, r: rnd(), r2: rnd(), r3: rnd(), a, hole: ladleHoles[(rnd() * ladleHoles.length) | 0],
        s: size * (.78 + rnd() * .5), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 6, rnd() * 6, 0)),
        sq: .74 + rnd() * .3 };
    });
    this.solid = ladooSolid(lite); // the finished ladoo; the loose pearls take over when it breaks
    this.solid.add(slivers(this.shell(60, 1.05).filter(v => v.y > .35 && v.z > -.9).slice(0, 12).map(v => v.toArray()), 1.7));
    this.group.add(this.mesh, this.solid);
    this.m = new THREE.Matrix4(); this.t = new THREE.Vector3(); this.k = new THREE.Vector3();
    this.A = new THREE.Vector3(); this.B = new THREE.Vector3();
    this.pale = new THREE.Color('#ffffff'); this.white = new THREE.Color('#ffffff'); this.deep = new THREE.Color('#fff0c8');
    this.last = '';
    this.pose(1, 1, 0, 0, 0);
  }
  // Even points on a sphere, then jittered and pushed apart so no spiral pattern shows
  shell(n, R) {
    const p = [], gap = Math.sqrt(4 * Math.PI / n) * .93;
    for (let i = 0; i < n; i++) {
      const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      p.push(new THREE.Vector3(Math.cos(a) * r + (rnd() - .5) * gap * .9, y + (rnd() - .5) * gap * .9, Math.sin(a) * r + (rnd() - .5) * gap * .9).normalize());
    }
    const d = new THREE.Vector3();
    for (let k = 0; k < 4; k++) {
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const l2 = p[i].distanceToSquared(p[j]);
        if (l2 < gap * gap && l2 > 1e-8) { const l = Math.sqrt(l2); d.subVectors(p[i], p[j]).multiplyScalar((gap - l) / l * .4); p[i].add(d); p[j].sub(d); }
      }
      p.forEach(v => v.normalize());
    }
    return p.map(v => v.multiplyScalar(R * (1 + (rnd() - .5) * .035)));
  }
  // state: 0 packed, 1 burst, 2 drop, 3 soak, 4 packed again (may be fractional)
  at(state, p, time, gy, out) {
    if (state === 0 || state === 4) return out.copy(p.v);
    if (state === 1) {
      const R = 1.15 + p.r * 2.1, a = time * .12 * (1.3 - p.r);
      const x = p.dir.x * Math.cos(a) - p.dir.z * Math.sin(a), z = p.dir.x * Math.sin(a) + p.dir.z * Math.cos(a);
      return out.set(x * R * 1.35, p.dir.y * R * .42 - .42 + Math.sin(time * .9 + p.a) * .05, z * R * .9);
    }
    if (state === 2) {
      if (p.r < .62) { // falling
        const ph = (p.r2 + time * .42) % 1;
        return out.set(p.hole[0], LADLE_Y - .06 - ph * ph * (LADLE_Y - PLATE_Y - .1) - gy, p.hole[1]);
      }
      const r = 1.05 * Math.sqrt(p.r2); // already landed
      return out.set(Math.cos(p.a) * r, PLATE_Y + .07 + p.r3 * .34 * (1 - r * r * .8) - gy, Math.sin(p.a) * r);
    }
    const r = 1.2 * Math.sqrt(p.r2), a = p.a + time * .42 * (1.35 - r * .7);
    return out.set(Math.cos(a) * r, PLATE_Y + .06 + p.r3 * .42 * (1 - r * r * .62) + Math.sin(time * 1.6 + p.a * 3) * .014 - gy, Math.sin(a) * r);
  }
  pose(from, to, k, time, gy) {
    const key = from === to || k === 0 ? (from === 0 || from === 4 ? 'packed' : '') : '';
    if (key && key === this.last) return; this.last = key;
    const packedA = from === 0 || from === 4, packedB = to === 0 || to === 4;
    for (let i = 0; i < this.n; i++) {
      const p = this.p[i];
      let t = clamp(k * 1.55 - p.r3 * .55); t = t * t * (3 - 2 * t);
      this.at(from, p, time, gy, this.A); if (t > 0) { this.at(to, p, time, gy, this.B); this.A.lerp(this.B, t); }
      this.k.set(p.s, p.s * p.sq, p.s);
      this.mesh.setMatrixAt(i, this.m.compose(this.A, p.q, this.k));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    const solid = packedA && packedB ? 1 : packedA ? 1 - step(0, .16, k) : packedB ? step(.86, 1, k) : 0;
    this.uPack.value = packedA && packedB ? 1 : packedA ? 1 - step(0, .4, k) : packedB ? step(.5, 1, k) : 0;
    this.solid.scale.setScalar(Math.max(solid, .001)); this.solid.visible = solid > .01;
    this.mesh.visible = solid < 1; this.mesh.scale.setScalar(mix(1, .9, solid));
    const tone = s => s === 2 ? this.pale : s === 3 ? this.deep : this.white;
    this.mat.color.copy(tone(from)).lerp(tone(to), k);
    this.uRaw.value = mix(from === 2 ? 1 : 0, to === 2 ? 1 : 0, k);
    const e = s => s === 2 ? 0 : s === 3 ? .06 : .16;
    this.mat.emissiveIntensity = mix(e(from), e(to), k);
    this.mat.roughness = mix(from === 2 ? .6 : from === 3 ? .2 : .3, to === 2 ? .6 : to === 3 ? .2 : .3, k);
  }
}

/* ---------- Jalebi ---------- */
function jalebi() {
  const pts = [];
  for (let i = 0; i <= 150; i++) {
    const t = i / 150, a = t * Math.PI * 2 * 3.35 + .4;
    const r = .13 + .8 * Math.pow(t, .86) + .035 * Math.sin(a * 2.3 + 1) * (t + .2);
    pts.push(new THREE.Vector3(Math.cos(a) * r * 1.04, .05 * Math.sin(a * 1.7) + .03 * Math.sin(a * 4.1), Math.sin(a) * r * .97));
  }
  const e = pts[150].clone(); // the last strand crosses back over the top, as it does when piped
  [[.9, .13], [.62, .23], [.3, .25], [-.06, .25], [-.42, .24], [-.7, .2]].forEach(([k, y], i) =>
    pts.push(new THREE.Vector3(e.x * k + .13 * Math.sin(i * 1.1), y, e.z * k + .16 * Math.sin(i * .9))));
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 640, .122, 16), pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
  const col = new Float32Array(pos.count * 3), a = hex('#f78a08'), b = hex('#c94a02'), hi = hex('#ffb02e'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i), v = uv.getY(i), n = noise(u, v, 70, 3) * .6 + noise(u, v, 150, 9) * .4, taper = step(0, .012, u) * step(1, .985, u);
    const d = (n - .5) * .05 - (1 - taper) * .1;
    pos.setXYZ(i, pos.getX(i) + nor.getX(i) * d, pos.getY(i) + nor.getY(i) * d, pos.getZ(i) + nor.getZ(i) * d);
    const m = mix3(mix3(b, a, step(.2, .55, n)), hi, step(.6, .85, n) * .7); c.setRGB(...m, THREE.SRGBColorSpace); c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const bump = tex(256, 256, (u, v) => fbm(u, v, 12, 4, 5), { color: false, rx: 26, ry: 1 });
  const m = shadow(new THREE.Mesh(g, phys({ vertexColors: true, roughness: .2, clearcoat: 1, clearcoatRoughness: .08, bumpMap: bump, bumpScale: 1.2, emissive: '#b33c00', emissiveIntensity: .28 })));
  const G = new THREE.Group(); G.add(m); return G;
}

// rest: height of the centre above the plate. tilt: how far it leans to the camera when floating
export const MODELS = { jalebi: { make: jalebi, tilt: 1.02, rest: .2, scale: 1.14 } };
