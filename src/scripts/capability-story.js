// The three chapters are ordinary articles first. Pin the whole composition
// only when it fits, including at the visitor's current text size.
const story = document.querySelector('[data-story]');
if (story) mountStory(story);

function mountStory(root) {
  const pin = root.querySelector('.story__pin');
  const visual = root.querySelector('.story__visual');
  const canvas = visual.querySelector('canvas');
  const poster = visual.querySelector('img');
  const chapters = [...root.querySelectorAll('[data-chapter]')];
  const buttons = [...root.querySelectorAll('.story__nav button')];
  const last = chapters.length - 1;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let interactive = false, nearby = false, loading = false, failed = false;
  let sculpture, frame = 0, active = -1, progress = 0, angleX = 0, angleY = 0;
  let pointerX = 0, pointerY = 0, mustDraw = true, needsSize = true;

  function select(index) {
    if (index === active) return;
    if (chapters[active]?.contains(document.activeElement)) buttons[index].focus({ preventScroll: true });
    active = index;
    chapters.forEach((chapter, i) => {
      chapter.toggleAttribute('data-active', i === index);
      chapter.inert = i !== index;
      if (i === index) buttons[i].setAttribute('aria-current', 'step');
      else buttons[i].removeAttribute('aria-current');
    });
    poster.src = buttons[index].dataset.poster;
  }

  function queue() {
    if (interactive && nearby && !document.hidden && !frame) frame = requestAnimationFrame(update);
  }

  function pinTop() { return parseFloat(getComputedStyle(pin).top); }

  function update() {
    frame = 0;
    if (!interactive || !nearby || document.hidden) return;
    const rect = root.getBoundingClientRect();
    const top = pinTop();
    const height = pin.offsetHeight;
    const travel = rect.height - height;
    const target = Math.max(0, Math.min(last, (top - rect.top) * last / Math.max(1, travel)));
    select(Math.round(target));
    buttons.forEach((button, i) => {
      const fill = Math.min(1, Math.max(0, target - i + 1));
      button.style.setProperty('--fill', fill.toFixed(3));
    });
    const dx = pointerX - angleX, dy = pointerY - angleY;
    const moving = Math.abs(progress - target) + Math.abs(dx) + Math.abs(dy) > .002;
    progress = moving ? progress + (target - progress) * .24 : target;
    angleX = moving ? angleX + dx * .16 : pointerX;
    angleY = moving ? angleY + dy * .16 : pointerY;
    if (sculpture && (moving || mustDraw || needsSize)) {
      if (needsSize) sculpture.resize();
      needsSize = false;
      sculpture.draw(progress, angleX, angleY);
      root.toggleAttribute('data-rendered', true);
    }
    root.style.setProperty('--spread', Math.sin(progress * Math.PI / 2).toFixed(3));
    mustDraw = false;
    if (moving) queue();
  }

  async function loadSculpture() {
    if (!interactive || !nearby || sculpture || loading || failed) return;
    loading = true;
    try {
      const { createSculpture } = await import('./sculpture.js');
      if (interactive && nearby) {
        sculpture = createSculpture(canvas);
        mustDraw = needsSize = true;
        queue();
      }
    } catch {
      failed = true; // The chapter controls and matched posters still work.
    } finally { loading = false; }
  }

  function layout() {
    interactive = motion.matches && innerHeight >= 550;
    root.toggleAttribute('data-interactive', interactive);
    if (interactive && pin.offsetHeight + pinTop() > innerHeight - 3) interactive = false;
    root.toggleAttribute('data-interactive', interactive);
    if (!interactive) {
      chapters.forEach(chapter => { chapter.inert = false; });
      active = -1;
      root.removeAttribute('data-rendered');
      sculpture?.dispose();
      sculpture = undefined;
      return;
    }
    if (active < 0) select(0);
    mustDraw = needsSize = true;
    loadSculpture();
    queue();
  }

  function goTo(index, behavior = 'smooth') {
    const offset = root.getBoundingClientRect().top + scrollY - pinTop();
    const travel = root.offsetHeight - pin.offsetHeight;
    window.scrollTo({ top: offset + travel * index / last, behavior });
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => goTo(i)));
  visual.addEventListener('pointermove', e => {
    if (!finePointer.matches || !sculpture) return;
    const rect = visual.getBoundingClientRect();
    pointerX = (e.clientX - rect.left) / rect.width * 2 - 1;
    pointerY = (e.clientY - rect.top) / rect.height * 2 - 1;
    queue();
  });
  visual.addEventListener('pointerleave', () => { pointerX = pointerY = 0; queue(); });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    failed = true;
    root.removeAttribute('data-rendered');
    sculpture?.dispose();
    sculpture = undefined;
  });
  canvas.addEventListener('webglcontextrestored', () => { failed = false; loadSculpture(); });

  new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    if (nearby) { loadSculpture(); queue(); }
  }, { rootMargin: '240px 0px' }).observe(root);
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', layout);
  motion.addEventListener('change', layout);
  document.addEventListener('visibilitychange', queue);
  function followHash() {
    const index = chapters.findIndex(c => '#' + c.id === location.hash);
    if (interactive && index >= 0) goTo(index, 'instant');
  }
  addEventListener('hashchange', followHash);
  layout();
  document.fonts.ready.then(() => { layout(); followHash(); });
}
