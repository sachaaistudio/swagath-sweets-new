// The shop's own pictures, given depth so they can turn. Each one is a photo laid over a relief:
// the bowl or stand is round about its own centre line, and every sweet stands out from it.
import * as THREE from 'three';
import META from './cutouts.json';
import laddu from './img/cut-laddu.webp';
import jamun from './img/cut-jamun.webp';
import katli from './img/cut-katli.webp';
import mysore from './img/cut-mysore.webp';

const SRC = { laddu, jamun, katli, mysore };
export const VIEW = { w: 1979, h: 1110, el: .30, ly: 1.04, d: 10.7 * 1.03 }; // how the pictures were framed
export const PX = 2 * VIEW.d * Math.tan(14 * Math.PI / 180) / VIEW.h;       // one picture pixel in scene units
const NEAR = .7; // drawn this much closer to the camera (and smaller to match)
const load = new THREE.TextureLoader();
const crisp = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D(map, vMapUv, -.7);'); }; // favours the sharper copy of the picture

let blob;
const blobTex = () => { if (blob) return blob; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  [[0, .8], [.45, .72], [.68, .34], [.86, .09], [1, 0]].forEach(([a, b]) => r.addColorStop(a, `rgba(1,0,0,${b})`)); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return blob = new THREE.CanvasTexture(c); };

export class Cutout {
  constructor(id, aniso) {
    const m = this.m = META[id], z = Uint8Array.from(atob(m.z), c => c.charCodeAt(0)), { gw, gh } = m;
    const g = new THREE.PlaneGeometry(m.w, m.h, gw, gh), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + m.x + m.w / 2 - m.cx, m.cy - (m.y + m.h / 2) + p.getY(i), (z[i] - 128) * 3);
    const t = load.load(SRC[id]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .02, toneMapped: false })); mesh.material.onBeforeCompile = crisp; mesh.renderOrder = 3; mesh.frustumCulled = false;
    const back = new THREE.Group(); back.rotation.x = -m.e; back.add(mesh);
    this.spin = new THREE.Group(); this.spin.add(back);
    const lean = new THREE.Group(); lean.rotation.x = m.e; lean.add(this.spin);
    this.obj = new THREE.Group(); this.obj.add(lean);
    const c = Math.cos(VIEW.el), s = Math.sin(VIEW.el), dy = (VIEW.h / 2 - m.cy) * PX;
    this.home = new THREE.Vector3((m.cx - VIEW.w / 2) * PX, VIEW.ly + dy * c, -dy * s);
    // Shadow on the table, two layers: dark and tight where the foot touches, wide and soft under the whole plate, leaning away from the light
    const f = (VIEW.h / 2 - (m.foot - m.hw * .3)) * PX, wide = (m.x + m.w - m.cx) * PX, foot = m.hw * PX;
    const layer = (rx, rz, x, z, strength) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2, rz * 2), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, toneMapped: false })); q.rotation.x = -Math.PI / 2; q.position.set(x, .1, z); q.renderOrder = 2; q.strength = strength; return q; };
    this.shade = new THREE.Group(); this.shade.add(layer(wide * 1.3, wide * .92, wide * .1, wide * .2, .6), layer(foot * 1.7, foot * 1.35, foot * .05, foot * .12, .9));
    this.footZ = -f * s - (VIEW.ly + f * c) / s * c;
    this.v = new THREE.Vector3();
  }
  set visible(v) { this.obj.visible = this.shade.visible = v; }
  place(cam, x, y, z, scale, turn, big = 1, dark = 0) { // big: overall size, grown upwards from the foot so the plate stays where it stands
    this.v.copy(this.home); this.v.x += x; this.v.y += y + (this.m.foot - this.m.cy) * PX * (big - 1); this.v.z += z;
    this.obj.position.copy(cam.position).lerp(this.v, NEAR); this.obj.quaternion.copy(cam.quaternion); this.obj.scale.setScalar(PX * NEAR * scale * big); this.shade.scale.setScalar(big);
    this.spin.rotation.y = turn;
    this.shade.position.x = this.home.x + x; this.shade.position.z = this.footZ + z; for (const q of this.shade.children) q.material.opacity = (q.strength + (1 - q.strength) * dark) * Math.max(0, 1 - y * 1.1);
  }
}
