/* =========================================
   LOADING SCREEN
   1. The welcome image shows in the centre and
      fades in as the site loads (0 → 100).
   2. When everything is ready, the same image
      flies to the spot of the welcome-page figure.
   3. It then dissolves into the particle figure.
========================================= */
(function () {
  const root   = document.documentElement;
  const loader = document.getElementById('loader');
  const img    = document.getElementById('loaderImg');
  const bar    = document.getElementById('loaderBar');

  // no loader on the page: just show the site
  if (!loader || !img) {
    root.classList.remove('is-loading');
    return;
  }

  const reduce  = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN_MS  = 3500;     // show the loader at least this long (in milliseconds, 3500 = 3.5 seconds)
  const MAX_MS  = 9000;     // never get stuck: reveal after this no matter what
  const start   = performance.now();

  let done = 0;
  const total = 5;          // welcome image, about photo, fonts, page load, visitor line
  let shown = 0;
  let finished = false;


  /* ---------- what we wait for ---------- */
  function step() { done++; }

  // 1. the welcome image itself
  if (img.complete && img.naturalWidth) {
    place();
    step();
  } else {
    img.addEventListener('load',  function () { place(); step(); }, { once: true });
    img.addEventListener('error', step, { once: true });
  }

  // 2. the about-page photo
  const me = new Image();
  me.onload = me.onerror = step;
  me.src = 'images/me.png';

  // 3. fonts
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(step, step);
  } else {
    step();
  }

  // 4. the rest of the page
  if (document.readyState === 'complete') {
    step();
  } else {
    window.addEventListener('load', step, { once: true });
  }

  // 5. the "you're viewing this on..." line (visitor.js tells us when it is ready)
  window.addEventListener('visitor:ready', step, { once: true });
  setTimeout(function () {                      // don't wait for it forever
    window.dispatchEvent(new Event('visitor:ready'));
  }, 6500);


  /* ---------- put the image in the centre ---------- */
  function place() {
    const nw = img.naturalWidth  || 1;
    const nh = img.naturalHeight || 1;

    const k = Math.min(innerWidth * .72 / nw, innerHeight * .56 / nh);
    const w = nw * k;
    const h = nh * k;

    img.style.width  = w + 'px';
    img.style.height = h + 'px';
    img.style.left  = (innerWidth  - w) / 2 + 'px';
    img.style.top   = (innerHeight - h) / 2 - innerHeight * .04 + 'px';
  }

  window.addEventListener('resize', function () {
    if (!finished) place();
  });


  /* ---------- progress ---------- */
  function tick(now) {
    if (finished) return;

    const elapsed = now - start;
    const real    = done / total;
    const paced   = Math.min(1, elapsed / MIN_MS);
    const target  = Math.min(real, paced);

    shown += (target - shown) * .1;
    if (target - shown < .002) shown = target;

    bar.style.transform = 'scaleX(' + shown + ')';
    img.style.opacity = (.12 + .88 * shown).toFixed(3);   // the image "develops" as it loads

    const ready = real >= 1 && paced >= 1 && shown >= .995;

    if (ready || elapsed > MAX_MS) {
      reveal();
      return;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);


  /* ---------- finish ---------- */
  function remove() {
    loader.remove();
  }

  function reveal() {
    if (finished) return;
    finished = true;

    bar.style.transform = 'scaleX(1)';
    img.style.opacity = 1;
    loader.classList.add('finishing');

    const hash   = location.hash;
    const onHome = !hash || hash === '#home';
    const canvas = document.getElementById('dots');
    const r      = canvas ? canvas.getBoundingClientRect() : null;

    // simple fade if we can't (or shouldn't) do the flying animation
    if (!onHome || reduce || !r || !r.width || !img.naturalWidth) {
      loader.classList.add('reveal');
      root.classList.remove('is-loading');
      img.classList.add('gone');
      setTimeout(remove, 1000);
      return;
    }

    // fly the image to the welcome-page figure
    loader.classList.add('reveal');

    img.style.left   = r.left   + 'px';
    img.style.top    = r.top    + 'px';
    img.style.width  = r.width  + 'px';
    img.style.height = r.height + 'px';

    // when it lands: show the page, let the image dissolve into particles
    setTimeout(function () {
      root.classList.remove('is-loading');

      if (typeof build === 'function') build();   // particles gather into the figure

      img.classList.add('gone');
      setTimeout(remove, 1000);
    }, 1150);
  }
})();