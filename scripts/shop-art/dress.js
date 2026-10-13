// Stage dressing: turns the names in spec.props into objects around the
// product. Everything is placed relative to the plinth so it works for any
// product size. Props in front stay inside the picture's width (the frame is
// about 1.3 plinth radii either side); props behind are large and simple —
// they will be out of focus.
import { branch, lavender, citrusSlice, coffeeBean, pearl, pebble, dropletsOn, makeArch } from "./props.js";

// ctx: { scene, rand, look, plinth: { topY, radius }, product: { radius, height }, view }
export function dress(names, ctx) {
  const { scene, rand, look, plinth, product, view } = ctx;
  const R = plinth.radius;
  const topY = plinth.topY;
  const pr = product.radius;
  // A point in the front half of an annulus (towards the camera, +z).
  const front = (inner, outer, a0 = 0.12 * Math.PI, a1 = 0.88 * Math.PI) => {
    const a = a0 + (a1 - a0) * rand();
    const r = inner + (outer - inner) * Math.sqrt(rand());
    return [Math.cos(a) * r, Math.sin(a) * r];
  };

  for (const name of names) {
    switch (name) {
      case "arch": {
        const w = Math.max(2.4, R * 2.6);
        const arch = makeArch(look.arch, { width: w, height: 3.6 });
        arch.position.set(0, 0, -2.2);
        scene.add(arch);
        break;
      }
      case "droplets": {
        scene.add(dropletsOn(rand, view === 2 ? 9 : 15, { y: topY, innerR: pr * 0.9, outerR: R * 0.9, size: [0.012, 0.042] }));
        break;
      }
      case "pebbles": {
        // Two stones in front of the plinth, one small one beside it.
        [
          [-R * 0.78, R + 0.26, 0.23],
          [R * 0.86, R + 0.2, 0.17],
          [R * 1.22, R * 0.35, 0.14],
        ].forEach(([x, z, s], i) => {
          const p = pebble(rand, s, look.stone);
          p.position.x = x;
          p.position.z = z;
          p.rotation.y = i * 1.7;
          scene.add(p);
        });
        break;
      }
      case "pearls": {
        for (let i = 0; i < 5; i++) {
          const [x, z] = front(pr + 0.07, R * 0.84);
          const p = pearl(0.04 + rand() * 0.05);
          p.position.set(x, topY + p.position.y, z);
          scene.add(p);
        }
        break;
      }
      case "citrus": {
        // One slice lying on the floor in front, one leaning on the plinth.
        const flat = citrusSlice(0.24);
        flat.position.set(-R * 0.62, 0.036, R + 0.34);
        flat.rotation.set(0, 0.5, 0);
        scene.add(flat);
        const lean = 0.5;
        const r = 0.29;
        const slice = citrusSlice(r, { rind: "#f08a24", pulp: "#ffb347" });
        const wallZ = Math.sqrt(R * R - (0.55 * R) ** 2);
        slice.position.set(0.55 * R, r * Math.cos(lean) + 0.04, wallZ + 0.03 + r * Math.sin(lean));
        slice.rotation.set(Math.PI / 2 - lean, 0, 0.2);
        scene.add(slice);
        break;
      }
      case "beans": {
        for (let i = 0; i < 20; i++) {
          const onTop = i < 12;
          const [x, z] = onTop ? front(pr + 0.08, R * 0.9, 0.05 * Math.PI, 0.95 * Math.PI) : front(R + 0.08, R + 0.42, 0.18 * Math.PI, 0.82 * Math.PI);
          const bean = coffeeBean(rand, 0.07 + rand() * 0.03);
          bean.position.set(x, (onTop ? topY : 0) + 0.04, z);
          scene.add(bean);
        }
        break;
      }
      case "branch": {
        [
          [-R - 0.8, -0.8, 0.28, 8],
          [R + 0.85, -1.1, -0.34, 7],
        ].forEach(([x, z, tilt, n], i) => {
          const b = branch(rand, { length: 2.1 + rand() * 0.5, leaves: n, size: 0.34, color: i ? "#7da07a" : "#668a63" });
          b.position.set(x, 0, z);
          b.rotation.z = tilt;
          b.rotation.y = rand() * 0.6 - 0.3;
          scene.add(b);
        });
        break;
      }
      case "lavender": {
        [-1, 1].forEach((s, i) => {
          for (let k = 0; k < 3; k++) {
            const l = lavender(rand, { height: 1.5 + rand() * 0.6, color: i ? "#a384d6" : "#8f6fc7" });
            l.position.set(s * (R + 0.5 + k * 0.15), 0, -0.4 - k * 0.3);
            l.rotation.z = -s * (0.12 + rand() * 0.2);
            scene.add(l);
          }
        });
        break;
      }
      default:
        throw new Error(`Unknown prop: ${name}`);
    }
  }
}
