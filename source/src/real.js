// The single motichoor ladoo that is broken open in the second act
import * as THREE from 'three';
import { tex, fbm, noise, step, mix, hex, mix3, noise3, cells } from './textures.js';

const phys = o => new THREE.MeshPhysicalMaterial(o);
const shadow = m => { m.castShadow = m.receiveShadow = true; return m; };

// A ball whose surface is pushed in and out by fn(x, y, z, out); out = { r, c:[r,g,b], a }
function ball(w, h, fn, theta = Math.PI) {
  const g = new THREE.SphereGeometry(1, w, h, 0, Math.PI * 2, 0, theta), p = g.attributes.position, n = p.count;
  const col = new Float32Array(n * 3), al = new Float32Array(n), o = { r: 1, c: [1, 1, 1], a: 1 }, c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i); fn(x, y, z, o);
    p.setXYZ(i, x * o.r, y * o.r, z * o.r); c.setRGB(...o.c, THREE.SRGBColorSpace).toArray(col, i * 3); al[i] = o.a;
  }
  g.computeVertexNormals();
  const N = g.attributes.normal, v = new THREE.Vector3(), q = new THREE.Vector3();
  for (let j = 0; j <= h; j++) { const a = j * (w + 1), b = a + w; v.fromBufferAttribute(N, a).add(q.fromBufferAttribute(N, b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
  for (let i = 0; i <= w; i++) N.setXYZ(i, 0, 1, 0);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aLeaf', new THREE.BufferAttribute(al, 1));
  return g;
}

/* ---------- Motichoor ladoo: fine pearls pressed almost smooth, under torn silver leaf ---------- */
const lump = (x, y, z) => 1.03 + (noise3(x * 1.7 + 9, y * 1.7, z * 1.7, 3) - .5) * .085 + (noise3(x * 4.5, y * 4.5 + 5, z * 4.5, 8) - .5) * .03;
export function ladooSolid(lite) {
  const f = 11.5, lo = hex('#a63400'), hi = hex('#f07d16'), warm = hex('#fb9a34'), red = hex('#e2620c');
  const body = ball(lite ? 360 : 640, lite ? 180 : 320, (x, y, z, o) => {
    const wx = (noise3(x * 7, y * 7, z * 7, 71) - .5) * .9, wy = (noise3(x * 7, y * 7, z * 7, 72) - .5) * .9; // squashed, not perfect beads
    const k = cells(x * f + wx, y * f + wy, z * f - wx, 4), dome = Math.sqrt(Math.max(0, 1 - (k.f1 / .8) ** 2)), gap = step(0, .3, k.f2 - k.f1);
    const id = k.id, big = noise3(x * 2.2, y * 2.2, z * 2.2, 5);
    o.r = lump(x, y, z) - .02 + .05 * dome * (.55 + id * .6) - .012 * (1 - gap) + (noise3(x * 34, y * 34, z * 34, 73) - .5) * .006;
    o.c = mix3(mix3(lo, mix3(hi, red, big * .75), .42 + .58 * gap * dome), warm, id > .7 ? .4 * dome : 0);
  });
  const bm = phys({ vertexColors: true, roughness: .34, clearcoat: .8, clearcoatRoughness: .16, emissive: '#c24400', emissiveIntensity: .24, sheen: .5, sheenColor: '#ff9a2a', sheenRoughness: .5 });
  // Silver leaf: crumpled into little facets, torn at the edge
  const ax = new THREE.Vector3(-.22, .86, .4).normalize();
  const leaf = ball(lite ? 260 : 460, lite ? 130 : 230, (x, y, z, o) => {
    let r = lump(x, y, z) + .03;
    for (const [q, a, s] of [[4.2, .022, 31], [9, .034, 41], [21, .04, 51]]) {
      const k = cells(x * q, y * q, z * q, s), e = step(0, .22, k.f2 - k.f1), b = k.id * 40;
      r += (k.dx * Math.sin(b) + k.dy * Math.sin(b * 1.7 + 1) + k.dz * Math.sin(b * 2.3 + 2)) * a * e * 4.2 / Math.sqrt(q) / 2.2;
    }
    const d = x * ax.x + y * ax.y + z * ax.z, tear = (noise3(x * 2.6, y * 2.6, z * 2.6, 61) - .5) * .95 + (noise3(x * 8, y * 8, z * 8, 62) - .5) * .42 + (noise3(x * 22, y * 22, z * 22, 63) - .5) * .2;
    const hole = step(.73, .78, noise3(x * 5 + 3, y * 5, z * 5, 64) + (noise3(x * 17, y * 17, z * 17, 65) - .5) * .2);
    o.r = r; o.a = .5 + (d - .88 + tear * 1.15) * 1.6 - hole * 2; o.c = [1, 1, 1];
  }, Math.PI * .86);
  const lm = phys({ color: '#fbfbfa', metalness: 1, roughness: .22, side: THREE.DoubleSide, envMapIntensity: 1.35, userData: { bright: true } });
  const cut = s => { s.vertexShader = 'attribute float aLeaf; varying float vLeaf;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeaf = aLeaf;'); s.fragmentShader = 'varying float vLeaf;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vLeaf < .5) discard;'); };
  lm.onBeforeCompile = cut;
  const G = new THREE.Group(), L = new THREE.Mesh(leaf, lm); L.receiveShadow = true;
  G.add(shadow(new THREE.Mesh(body, bm)), L); return G;
}
