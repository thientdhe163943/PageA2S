// The hero walker is procedural; the model's real output stays in the Motion tab.
(() => {
  const stage = document.querySelector('.ai-lab-hero-stage');
  if (!stage) return;

  const toggle = stage.querySelector('button');
  const [left, right] = stage.querySelectorAll('[data-walk-limb]');
  const body = stage.querySelector('[data-walk-body]');
  const joints = stage.querySelector('[data-walk-joints]');
  const head = stage.querySelector('[data-walk-head]');
  const shadow = stage.querySelector('[data-walk-shadow]');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const turn = Math.PI * 2;
  const loop = 11;
  const stride = loop / 10;
  const stance = 0.6;
  const thigh = 0.46;
  const shin = 0.45;

  const center = [0, 0, 0, 0];
  const plant = [0, 0, 0, 0];
  const landing = [0, 0, 0, 0];

  // Ground-plane ellipse, with a tangent used for the heading and lane offsets.
  function route(out, time, lane = 0) {
    const angle = 1.25 + time * turn / loop;
    const sin = Math.sin(angle), cos = Math.cos(angle);
    const dx = -2.28 * sin, dz = 1.05 * cos;
    const length = Math.hypot(dx, dz);
    out[2] = dx / length;
    out[3] = dz / length;
    out[0] = 2.28 * cos + lane * out[3];
    out[1] = 1.05 * sin - lane * out[2];
  }

  function project(x, height, z) {
    const size = 86 * (1 + z * 0.09);
    return (320 + x * size).toFixed(1) + ' ' + (228 + z * 40 - height * size).toFixed(1);
  }

  function draw(time) {
    const cycle = time / stride;
    const sway = 0.032 * Math.sin(turn * cycle);
    route(center, time, sway);
    const [x, z, fx, fz] = center;
    const hipY = 0.84 - 0.028 * Math.cos(2 * turn * cycle);
    const shoulderY = hipY + 0.51;
    const pelvis = project(x, hipY, z);
    const chest = project(x + 0.08 * fx, shoulderY, z + 0.08 * fz);
    const neck = project(x + 0.1 * fx, shoulderY + 0.14, z + 0.1 * fz);
    const skull = project(x + 0.13 * fx, shoulderY + 0.28, z + 0.13 * fz);
    let dots = 'M' + pelvis + 'h.01M' + chest + 'h.01M' + neck + 'h.01';
    let bones = 'M' + pelvis + 'L' + chest + 'L' + neck + 'L' + skull;

    function limbs(path, side) {
      const offset = side < 0 ? 0.5 : 0;
      const phase = (cycle + offset) % 1;
      // Keep the support foot at a fixed ground point; lift only the swinging foot.
      const contact = time + (stance / 2 - phase) * stride;
      route(plant, contact, side * 0.12);
      let ankleX = plant[0], ankleZ = plant[1], lift = 0;
      let toeX = ankleX + 0.16 * plant[2], toeZ = ankleZ + 0.16 * plant[3];
      if (phase > stance) {
        route(landing, contact + stride, side * 0.12);
        const travel = (phase - stance) / (1 - stance);
        const blend = travel * travel * (3 - 2 * travel);
        ankleX += (landing[0] - ankleX) * blend;
        ankleZ += (landing[1] - ankleZ) * blend;
        toeX += (landing[0] + 0.16 * landing[2] - toeX) * blend;
        toeZ += (landing[1] + 0.16 * landing[3] - toeZ) * blend;
        lift = 0.17 * Math.sin(Math.PI * travel) ** 2;
      }
      const hipX = x + side * 0.11 * fz, hipZ = z - side * 0.11 * fx;
      const ankleY = 0.065 + lift;
      const dx = ankleX - hipX, dy = ankleY - hipY, dz = ankleZ - hipZ;
      const length = Math.hypot(dx, dy, dz);
      const ux = dx / length, uy = dy / length, uz = dz / length;
      // Two-bone leg IK: bend the knee forward, keeping thigh and shin lengths consistent.
      const reach = Math.min(length, thigh + shin);
      const along = (thigh ** 2 - shin ** 2 + reach ** 2) / (2 * reach);
      const parallel = fx * ux + fz * uz;
      const bend = Math.sqrt(Math.max(0, thigh ** 2 - along ** 2) / (1 - parallel ** 2));
      const knee = project(hipX + ux * along + (fx - ux * parallel) * bend,
        hipY + uy * along - uy * parallel * bend,
        hipZ + uz * along + (fz - uz * parallel) * bend);
      const hip = project(hipX, hipY, hipZ);
      const ankle = project(ankleX, ankleY, ankleZ);
      const toe = project(toeX, 0.025 + lift, toeZ);

      const swing = -0.31 * Math.cos(turn * (cycle + offset - 0.02));
      const shoulderX = x + (0.08 - swing * 0.16) * fx + side * 0.20 * fz;
      const shoulderZ = z + (0.08 - swing * 0.16) * fz - side * 0.20 * fx;
      const shoulder = project(shoulderX, shoulderY, shoulderZ);
      const elbow = project(shoulderX + fx * swing * 0.62, shoulderY - 0.28 + 0.09 * Math.abs(swing), shoulderZ + fz * swing * 0.62);
      const wrist = project(shoulderX + fx * (swing + 0.09), shoulderY - 0.53 + 0.24 * Math.max(0, swing), shoulderZ + fz * (swing + 0.09));

      path.setAttribute('d', 'M' + shoulder + 'L' + elbow + 'L' + wrist + 'M' + hip + 'L' + knee + 'L' + ankle + 'L' + toe);
      path.setAttribute('opacity', 0.78 - side * fx * 0.19);
      bones += 'M' + hip + 'L' + pelvis + 'M' + shoulder + 'L' + chest;
      dots += 'M' + shoulder + 'h.01M' + elbow + 'h.01M' + wrist + 'h.01M' + hip + 'h.01M' + knee + 'h.01M' + ankle + 'h.01';
    }

    limbs(left, -1);
    limbs(right, 1);
    body.setAttribute('d', bones);
    joints.setAttribute('d', dots);
    head.setAttribute('transform', 'translate(' + skull + ') scale(' + (1 + 0.09 * z) + ')');
    shadow.setAttribute('transform', 'translate(' + project(x, 0, z) + ')');
  }

  let frame = 0;
  let previous = null;
  let elapsed = 0;
  let paused = false;
  let inView = !('IntersectionObserver' in window);

  function tick(now) {
    if (previous !== null) elapsed = (elapsed + (now - previous) / 1000) % loop;
    previous = now;
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    toggle.hidden = preference.matches;
    if (inView && !document.hidden && !paused && !preference.matches) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = null;
    }
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
    sync();
  });
  preference.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if (!inView) new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }).observe(stage);

  draw(0);
  sync();
})();
