/**
 * Call rings: a desk handset on its cradle, ringed by four sound rings. The
 * ring under the pointer lifts and takes the bright stroke; the rings outside
 * it follow in turn, staggered outwards like sound travelling away from the
 * line. The ones inside stay down. The slider is the stagger, in ms.
 *
 * The pattern: discrete items on the ground. Tweens, a stagger by distance,
 * and a hit test on the ground plane, which never moves.
 */
const {
  Cam, clamp, facing, fit, open, proj, prism, put, ringAt, rings, rrect, run, solid, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, register,
} = HL;

const N = 4, HX = [42, 52, 62, 72], K = 0.72, RZ = [0, 2, 4, 6], LIFT = 18, WAVE = 9;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 2.02);
  fit(C, [[-HX[3], -HX[3] * K, 0], [HX[3], HX[3] * K, 0], [-HX[3], HX[3] * K, 0], [HX[3], -HX[3] * K, 0], [0, 0, 18 + LIFT]], 200, 170);
  const P = proj(C), front = facing(C);

  // rings: each is drawn in two halves, the far half under the handset and the near half over it
  const ringOf = HX.map((h) => rrect(-h, -h * K, h, h * K, 13, 6));
  const parts = ringOf.map((ring) => ({
    ring, far: run(ring, (q) => !front(q)), near: run(ring, front),
    dFar: mk("path", { class: "nf lo" }, svg), dNear: null, z: tween(0),
  }));

  // the handset: a cradle, a curved grip between two caps, each a rounded solid
  const part = (x0, y0, x1, y1, r, z0, z1) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, 1.3), s = solid(svg);
    put(s, prism(P, front, ring, inner, z0, z1));
    return s;
  };
  part(-32, -21, 32, 21, 8, 0, 7);
  part(-31, -9, -17, 9, 5, 7, 18);
  part(-15, -5, 15, 5, 4, 7, 12);
  const mouth = part(17, -9, 31, 9, 5, 7, 18);
  mouth.sil.classList.add("hi");

  for (const p of parts) p.dNear = mk("path", { class: "nf lo" }, svg);

  function draw(i, z) {
    const p = parts[i];
    p.dFar.setAttribute("d", open(ringAt(P, p.far, z)));
    p.dNear.setAttribute("d", open(ringAt(P, p.near, z)));
  }
  parts.forEach((_, i) => draw(i, RZ[i]));
  parts.forEach((p, i) => { p.z = tween(RZ[i]); });

  const B = register(stage, (_dt, now) => {
    let moving = false;
    parts.forEach((p, i) => { draw(i, tval(p.z, now)); if (!tdone(p.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  /** The ring nearest the pointer on the ground plane, which never moves; -1 outside the rings. */
  function hit([sx, sy]) {
    const [x, y] = unproj(C, sx, sy, 0), rho = Math.max(Math.abs(x), Math.abs(y) / K);
    if (rho < 36 || rho > HX[N - 1] + 8) return -1;
    return clamp(Math.round((rho - HX[0]) / 10), 0, N - 1);
  }

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    parts.forEach((p, i) => {
      const target = a < 0 ? RZ[i] : i === a ? LIFT : i > a ? WAVE : RZ[i];
      tset(p.z, target, now, Math.abs(i - from) * stag);
      for (const el of [p.dFar, p.dNear]) { el.classList.toggle("hi", i === a); el.classList.toggle("lo", i !== a); }
    });
    mouth.sil.classList.toggle("hi", a < 0);
    read.textContent = a < 0 ? "rest" : "ring " + (a + 1);
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "callrings",
  means: "A desk handset ringed by four sound rings: the one under the pointer lifts and the rings outside it follow.",
  rules: [1, 2, 4, 8],
  range: [0, 60, 120],
  tour: [[157, 192], [274, 207], [108, 188], null],
  mount,
});
