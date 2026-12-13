// These scenes follow ordinary page scroll. The image reserves their space
// and remains visible until WebGL has successfully drawn a frame.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const ribbonWaveMs = 2000;
const ribbonWaveCount = 3;
document.querySelectorAll('[data-scroll-art]').forEach(mount);

function mount(element) {
  const kind = element.dataset.scrollArt;
  const section = element.closest('section');
  const canvas = element.querySelector('canvas');
  let view, frame = 0, loading = false, visible = false, failed = false;
  let resize = true, painted = false, cursor, x = 0, y = 0, hover = 0;
  let entranceStartedAt, lastPaint, ribbonScroll;

  async function prepare() {
    if (view || loading || failed || !visible || document.hidden || !motion.matches || navigator.connection?.saveData) return;
    loading = true;
    try {
      let next;
      if (kind === 'ribbon') {
        const { createRibbon } = await import('./ribbon.js');
        next = createRibbon(canvas);
      } else if (kind === 'process') {
        const { createProcessWave } = await import('./scroll-scenes.js');
        next = createProcessWave(canvas);
      } else {
        const { createSculpture } = await import('./sculpture.js');
        next = createSculpture(canvas);
      }
      if (!motion.matches || failed) { next.dispose(); return; }
      view = next;
      resize = true;
      queue();
    } catch { failed = true; }
    finally { loading = false; }
  }
  function queue() {
    if (view && visible && motion.matches && !document.hidden && !frame) frame = requestAnimationFrame(paint);
  }
  function paint(time) {
    frame = 0;
    if (!view || !visible || document.hidden || !motion.matches) return;
    if (resize) { view.resize(); resize = false; }
    const rect = section.getBoundingClientRect();
    const ribbon = kind === 'ribbon';
    const bounds = ribbon ? element.getBoundingClientRect() : rect;
    // Complete the scroll gesture while the sculpture is still in view.
    let range = rect.height;
    if (ribbon) range = bounds.top - rect.top + bounds.height * .65;
    else if (kind === 'process') range += innerHeight * .2;
    const start = kind === 'process' ? innerHeight * .6 : 0;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, range)));
    const dt = lastPaint === undefined ? 16.7 : Math.min(50, time - lastPaint);
    lastPaint = time;
    const follow = ribbon ? 1 - Math.exp(-dt / 44) : .20;
    let aimX = 0, aimY = 0, proximity = 0;
    if (cursor) {
      aimX = (cursor.x - bounds.left) / bounds.width * 2 - 1;
      aimY = (cursor.y - bounds.top) / bounds.height * 2 - 1;
      if (ribbon) {
        const outside = Math.max(0, Math.abs(aimX) - 1, Math.abs(aimY) - 1);
        proximity = Math.max(0, 1 - outside / .75);
        aimX = Math.max(-1, Math.min(1, aimX)) * proximity;
        aimY = Math.max(-1, Math.min(1, aimY)) * proximity;
      }
    }
    x += (aimX - x) * follow;
    y += (aimY - y) * follow;
    hover += (proximity - hover) * follow;
    let entrance = 1;
    if (ribbon) {
      ribbonScroll ??= progress;
      ribbonScroll += (progress - ribbonScroll) * (1 - Math.exp(-dt / 55));
      const waves = Math.max(0, time - (entranceStartedAt ?? time)) / ribbonWaveMs;
      // The two ends of a wave share the same resting pose and zero velocity.
      entrance = waves < ribbonWaveCount ? waves % 1 : 1;
      view.draw(ribbonScroll, x, y, entrance, hover);
      // Give shader compilation its own time before starting the motion clock.
      entranceStartedAt ??= performance.now();
    } else if (kind === 'process') {
      view.draw(progress, x, y);
    } else {
      const pose = Number(element.dataset.pose);
      view.draw(pose, x * .65 + progress * 3.2, y * .6 - progress * 2.3, progress);
    }
    if (!painted) { element.setAttribute('data-ready', ''); painted = true; }
    const followingPointer = Math.abs(aimX - x) + Math.abs(aimY - y) + Math.abs(proximity - hover) > .002;
    if (entrance < 1 || followingPointer || (ribbon && Math.abs(progress - ribbonScroll) > .0008)) queue();
  }
  function release() {
    cancelAnimationFrame(frame);
    frame = 0;
    painted = false;
    element.removeAttribute('data-ready');
    view?.dispose();
    view = undefined;
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { prepare(); queue(); }
  }).observe(element);
  new ResizeObserver(() => { resize = true; queue(); }).observe(element);
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  section.addEventListener('pointermove', event => {
    if (!visible || !finePointer.matches || event.pointerType === 'touch') return;
    cursor = { x: event.clientX, y: event.clientY };
    queue();
  }, { passive: true });
  function centrePointer() { cursor = undefined; queue(); }
  section.addEventListener('pointerleave', centrePointer);
  section.addEventListener('pointercancel', centrePointer);
  motion.addEventListener('change', () => { if (motion.matches) prepare(); else release(); });
  document.addEventListener('visibilitychange', () => { prepare(); queue(); });
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); failed = true; release(); });
  canvas.addEventListener('webglcontextrestored', () => { failed = false; prepare(); });
}
