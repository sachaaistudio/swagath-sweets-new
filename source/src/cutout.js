// The shop's own pictures, given depth so they can turn. Each one is a photo laid over a relief:
// the bowl or stand is round about its own centre line, and every sweet stands out from it.
import * as THREE from 'three';
import META from './cutouts.json';
import laddu from './img/cut-laddu.webp';
import jamun from './img/cut-jamun.webp';
import katli from './img/cut-katli.webp';
import mysore from './img/cut-mysore.webp';
import boxes from './img/cut-boxes.webp';
import premium from './img/cut-premium.webp';
import dryfruit from './img/cut-dryfruit.webp';
import hampers from './img/cut-hampers.webp';

const SRC = { laddu, jamun, katli, mysore, boxes, premium, dryfruit, hampers };
export const VIEW = { w: 1979, h: 1110, el: .30, ly: 1.04, d: 10.7 * 1.03 }; // how the pictures were framed
export const PX = 2 * VIEW.d * Math.tan(14 * Math.PI / 180) / VIEW.h;       // one picture pixel in scene units
const NEAR = .7; // drawn this much closer to the camera (and smaller to match)
const crisp = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D(map, vMapUv, -.7);'); }; // favours the sharper copy of the picture

let blob;
const blobTex = () => { if (blob) return blob; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  [[0, .8], [.45, .72], [.68, .34], [.86, .09], [1, 0]].forEach(([a, b]) => r.addColorStop(a, `rgba(1,0,0,${b})`)); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return blob = new THREE.CanvasTexture(c); };

// The shadow of a box or a round tray: solid under its base, fading over `edge` (both as parts of the picture's half size)
const baseTex = (round, hx, hz, ex, ez, dark) => {
  const n = 160, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n);
  const fall = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = Math.abs((i + .5) / n * 2 - 1), z = Math.abs((j + .5) / n * 2 - 1), q = Math.hypot(x / hx, z / hz);
    const a = round ? fall((1 + ex / hx - q) / (2 * ex / hx)) : fall((hx + ex - x) / (2 * ex)) * fall((hz + ez - z) / (2 * ez));
    d.data[(j * n + i) * 4 + 3] = a * dark * 255;
  }
  g.putImageData(d, 0, 0); return new THREE.CanvasTexture(c);
};

export class Cutout {
  constructor(id, aniso) {
    const m = this.m = META[id], z = Uint8Array.from(atob(m.z), c => c.charCodeAt(0)), { gw, gh } = m;
    const g = new THREE.PlaneGeometry(m.w, m.h, gw, gh), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + m.x + m.w / 2 - m.cx, m.cy - (m.y + m.h / 2) + p.getY(i), (z[i] - 128) * 3);
    const t = this.tex = new THREE.Texture(); this.src = SRC[id]; t.flipY = false; { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); } t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .02, toneMapped: false })); mesh.material.onBeforeCompile = crisp; mesh.renderOrder = 3; mesh.frustumCulled = false;
    this.mesh = mesh; mesh.visible = false;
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
    if (m.base) { // gift boxes: a shadow with the shape of the base, turning with the box
      const { round, hw, d, hd, throw: far } = m.base, front = (VIEW.h / 2 - m.foot) * PX, hx = hw * PX, deep = d / hw * hx / s; // `deep`: half the base's depth, laid out on the table
      this.footZ = -front * s - (VIEW.ly + front * c) / s * c; this.shade.clear();
      const part = (edge, dark, grow, x, z) => { // the turn happens on a true-to-size base, then it is squashed to match how the picture was taken
        const squash = new THREE.Group(), turn = new THREE.Group(), tz = round ? hx : hd ? hd * PX : d * PX / Math.sin(m.e), w = hx * grow + edge, h = tz * grow + edge;
        const q = new THREE.Mesh(new THREE.PlaneGeometry(w * 2, h * 2), new THREE.MeshBasicMaterial({ map: baseTex(round, hx * grow / w, tz * grow / h, edge / w, edge / h, dark), transparent: true, depthWrite: false, toneMapped: false }));
        q.material.map.colorSpace = THREE.SRGBColorSpace; q.rotation.x = -Math.PI / 2; q.renderOrder = 2; q.strength = .75; turn.add(q); squash.add(turn); squash.scale.z = hd ? Math.sin(m.e) / s : deep / tz; squash.position.set(x, .02, z - deep); this.shade.add(squash); this.turns.push(turn); this.layers.push(q);
      };
      this.turns = []; this.layers = []; const t = far * PX;
      part(t * 2.1, .72, 1.02, t * 1.5, t * .9);   // thrown to the right, away from the light, and very soft
      part(t * .85, .72, 1.02, t * .35, t * .35);  // the dim ring around the base
      part(t * .2, .95, 1, 0, t * .06);            // dark and tight where it touches
    }
    this.v = new THREE.Vector3();
  }
  fetch() { return this.got ||= (async () => { const img = new Image(); img.src = this.src; try { await img.decode(); } catch { await new Promise(r => { if (img.complete) r(); else img.onload = img.onerror = r; }); } return img; })(); }
  load(renderer) { // unpacked off to the side and handed to the graphics card now, so nothing stalls when it slides into view
    return this.loading ||= (async () => {
      const img = await this.fetch(); if (!img.naturalWidth) return;
      try { this.tex.image = await createImageBitmap(img, { premultiplyAlpha: 'none' }); } catch { this.tex.image = img; }
      this.tex.needsUpdate = true; renderer.initTexture(this.tex); this.layers?.forEach(q => renderer.initTexture(q.material.map)); this.mesh.visible = true; this.since = performance.now();
    })();
  }
  set visible(v) { this.obj.visible = this.shade.visible = v && this.mesh.visible; }
  place(cam, x, y, z, scale, turn, big = 1, dark = 0) { // big: overall size, grown upwards from the foot so the plate stays where it stands
    this.v.copy(this.home); this.v.x += x; this.v.y += y + (this.m.foot - this.m.cy) * PX * ((this.m.base ? big * scale : big) - 1); this.v.z += z;
    this.obj.position.copy(cam.position).lerp(this.v, NEAR); this.obj.quaternion.copy(cam.quaternion); this.obj.scale.setScalar(PX * NEAR * scale * big); this.shade.scale.setScalar(this.m.base ? big * scale : big); this.turns?.forEach(g => g.rotation.y = turn + (this.m.base.yaw || 0)); // yaw: how far round the box already stood in its photo
    this.spin.rotation.y = turn; const seen = this.mesh.material.opacity = Math.min(1, (performance.now() - (this.since ?? Infinity)) / 350 || 0); // a picture that arrives late fades in
    this.shade.position.x = this.home.x + x; this.shade.position.z = this.footZ + z; for (const q of this.layers || this.shade.children) q.material.opacity = (q.strength + (1 - q.strength) * dark) * Math.max(0, 1 - y * 1.1) * Math.max(0, seen);
  }
}
