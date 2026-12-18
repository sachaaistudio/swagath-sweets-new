import * as THREE from 'three';
import { Cutout } from './cutout.js';
import { step, mix, clamp } from './textures.js';

const soft = a => .3 * Math.tanh(a / .3); // the pictures only show one side, so they never turn far enough to give that away

function studio(renderer) {
  const s = new THREE.Scene(), box = new THREE.BoxGeometry(1, 1, 1);
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: '#4a463f', side: THREE.BackSide })));
  const l = (c, i, x, y, z, w, h, d) => { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  l('#fff6e6', 9, -4, 11, 3, 9, .2, 6); l('#ffe3bd', 6, -12, 4, 4, .2, 7, 5); l('#ffffff', 5, 12, 5, -2, .2, 8, 3); l('#fff', 2.2, 3, 4, 13, 7, 3, .2); l('#ffe9c4', 1.9, 0, 5.5, -15, 22, 7, .2); l('#2a2018', 1, 0, -9, 0, 30, .2, 30);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, .035).texture; g.dispose(); return t;
}

export class Stage {
  constructor(renderer, products, lite) {
    this.r = renderer; this.products = products; this.n = products.length;
    const sc = this.scene = new THREE.Scene(); sc.environment = studio(renderer); sc.environmentIntensity = .62;
    this.cam = new THREE.PerspectiveCamera(28, 1, .1, 60);
    const key = this.key = new THREE.DirectionalLight('#fff0d8', 2.7); key.position.set(-4.2, 8, 4.6); key.castShadow = true;
    key.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .018;
    Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 20 });
    const rim = new THREE.DirectionalLight('#ffd9c0', 1.3); rim.position.set(5, 4, -6); sc.add(key, rim);
    this.set = new THREE.Group(); sc.add(this.set);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ opacity: .24 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    this.set.add(floor);
    this.items = products.map((p, i) => { const cut = new Cutout(p.model, renderer.capabilities.getMaxAnisotropy()); sc.add(cut.obj); this.set.add(cut.shade); return { p, cut, i, a: 0 }; });
    this.swing = 0; this.lastSpin = 0;
    this.spin = 0; this.vel = 0; this.px = 0; this.py = 0; this.mx = 0; this.my = 0;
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
      it.cut.place(this.cam, d * this.gap, hop, -far * 1.1, mix(.82, 1, step(0, 1, near)), soft(Math.sin(it.a * .75) * .38 + clamp(d, -1, 1) * -.8 + this.swing + this.px * .12 + (first ? intro * .8 : 0) + (last ? Math.sin(tail * Math.PI * 2) * .5 : 0)), this.tall ? 1.07 : 1.12, step(.2, .8, s) * (1 - clamp(this.tail || 0)));
    }
  }
  render() { this.r.render(this.scene, this.cam); }
}
