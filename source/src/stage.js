import * as THREE from 'three';
import { Cutout } from './cutout.js';
import { step, mix, clamp } from './textures.js';

const soft = a => .3 * Math.tanh(a / .3); // the pictures only show one side, so they never turn far enough to give that away

export class Stage {
  constructor(renderer, products) {
    this.r = renderer; this.products = products; this.n = products.length;
    const sc = this.scene = new THREE.Scene(); // the photos carry their own light, so the scene needs none
    this.cam = new THREE.PerspectiveCamera(28, 1, .1, 60);
    this.set = new THREE.Group(); sc.add(this.set);
    this.items = products.map((p, i) => { const cut = new Cutout(p.model, renderer.capabilities.getMaxAnisotropy()); sc.add(cut.obj); this.set.add(cut.shade); return { p, cut, i, a: 0 }; });
    this.swing = 0; this.lastSpin = 0;
    this.spin = 0; this.vel = 0; this.px = 0; this.py = 0; this.mx = 0; this.my = 0;
  }
  // Unpacks every picture before it is needed, the one in view first, then its neighbours, one at a time. `first` resolves when there is something to show, `all` when nothing is left to do.
  // Downloads run side by side; handing one to the graphics card waits for a still moment while `busy(i)` says the page is moving and that item is far off.
  load(at = 1, busy = () => false) {
    const order = [...this.items].sort((a, b) => Math.abs(a.i + 1 - at) - Math.abs(b.i + 1 - at));
    const first = order[0].cut.load(this.r);
    const all = first.then(async () => { order.forEach(it => it.cut.fetch()); for (const it of order.slice(1)) { await it.cut.fetch(); while (busy(it.i)) await new Promise(r => setTimeout(r, 60)); await it.cut.load(this.r); await new Promise(r => requestAnimationFrame(r)); this.warm = it; } });
    return { first, all };
  }
  size(w, h) { this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.tall = w / h < .85; }
  get gap() { return clamp(4.9 * this.cam.aspect / 1.6, 3.3, 5.6); }

  update(s, dt, intro) {
    this.px += (this.mx - this.px) * Math.min(1, dt * 4); this.py += (this.my - this.py) * Math.min(1, dt * 4);
    this.vel *= Math.exp(-dt * 2.2); this.spin += this.vel * dt;
    // Camera
    const asp = this.cam.aspect, tan = Math.tan(14 * Math.PI / 180), fit = Math.max(10.7, (this.tall ? 1.78 : 2.4) / (tan * asp));
    const car = step(.2, 1, s), d = fit * (1 + car * .03), el = mix(.235, .30, car), ly = (this.tall ? 1.05 : .98) + car * .06, az = this.px * .07;
    this.cam.position.set(Math.sin(az) * Math.cos(el) * d, ly + Math.sin(el + this.py * .025) * d, Math.cos(az) * Math.cos(el) * d);
    this.cam.lookAt(0, ly, 0); this.cam.updateMatrixWorld();
    // Sweets
    this.swing = (this.swing + this.spin - this.lastSpin) * Math.exp(-dt * .9); this.lastSpin = this.spin;
    for (const it of this.items) {
      const first = it.i === 0, tail = this.tail || 0, last = it.i === this.items.length - 1 && tail > 0, d = first && s < 1 ? 0 : it.i + 1 - s, far = Math.abs(d), near = 1 - clamp(far);
      it.cut.visible = far < 1.75; if (far >= 1.75) { it.a = 0; continue; }
      if (near > .5) it.a += dt; // each one arrives at its best angle, then starts to turn
      const hop = Math.sin(clamp(far) * Math.PI) * .22 + (first ? intro * .9 : 0) + (last ? Math.sin(tail * Math.PI) * .12 : 0);
      it.cut.place(this.cam, d * this.gap, hop, -far * 1.1, mix(.82, 1, step(0, 1, near)), soft(Math.sin(it.a * .75) * .38 + clamp(d, -1, 1) * -.8 + this.swing + this.px * .12 + (first ? intro * .8 + Math.max(0, 1 - s) * -.3 : 0) + (last ? Math.sin(tail * Math.PI * 2) * .5 : 0)), this.tall ? 1.07 : 1.12, step(.2, .8, s) * (1 - clamp(this.tail || 0)));
    }
  }
  hit(x, y) { // which item is under the pointer (x and y from -1 to 1)
    this.ray ||= new THREE.Raycaster(); this.ray.setFromCamera(new THREE.Vector2(x, -y), this.cam); this.scene.updateMatrixWorld();
    return this.items.find(it => it.cut.obj.visible && this.ray.intersectObject(it.cut.mesh).length)?.p;
  }
  render() {
    const w = this.warm; this.warm = null; if (w && !w.cut.obj.visible) { const z = w.cut.obj.scale.x; w.cut.visible = true; w.cut.obj.scale.setScalar(1e-6); this.r.render(this.scene, this.cam); w.cut.obj.scale.setScalar(z); w.cut.visible = false; } // a first drawing too small to see, so the graphics card has it ready
    this.r.render(this.scene, this.cam);
  }
}
