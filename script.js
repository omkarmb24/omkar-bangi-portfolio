(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Rolling-letter links
  $$('[data-roll]').forEach(a => {
    const t = a.textContent.trim(); a.setAttribute('aria-label', t);
    a.innerHTML = '<span class="roll" aria-hidden="true">' +
      [...t].map((c, i) => `<span class="roll-ch" style="--i:${i}"><i>${c}</i><i>${c}</i></span>`).join('') + '</span>';
  });

  // 2. Overlay menu
  const overlay = $('#overlay'), burgers = $$('.burger');
  const setMenu = open => {
    overlay.classList.toggle('open', open); overlay.inert = !open;
    burgers.forEach(b => { b.classList.toggle('on', open); b.setAttribute('aria-expanded', open); });
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burgers.forEach(b => b.addEventListener('click', () => setMenu(!overlay.classList.contains('open'))));
  $$('a', overlay).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // 3. Header -> floating burger after hero, back-to-top, scroll cue
  const header = $('#header'), hero = $('#hero'), top = $('.to-top'), cue = $('#cue');
  // 4. Work stack + 5. Scroll-scrub text
  const cards = $$('.card'), scrub = $('#scrub');
  const txt = scrub.textContent.trim(); scrub.setAttribute('aria-label', txt);
  const tints = ['--tint-1', '--tint-2', '--tint-3']; let k = 0;
  scrub.innerHTML = txt.split(' ').map(w => '<span class="word" aria-hidden="true">' +
    [...w].map(c => `<span class="ch" style="--c:var(${tints[k++ % 3]})">${c}</span>`).join('') + '</span>').join(' ');
  const chars = $$('.ch', scrub);

  const onScroll = () => {
    const y = scrollY, h = innerHeight;
    header.classList.toggle('stuck', y > hero.offsetHeight - 120);
    top.classList.toggle('show', y > h);
    cue.classList.toggle('gone', y > 40);
    const r = scrub.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (h * .85 - r.top) / (h * .5 + r.height)));
    chars.forEach((c, i) => c.classList.toggle('on', i / chars.length < p));
    cards.forEach((c, i) => {
      const n = cards[i + 1]; if (!n) return;
      const q = Math.min(1, Math.max(0, 1 - n.getBoundingClientRect().top / h));
      c.style.setProperty('--s', 1 - q * .06); c.style.setProperty('--b', 1 - q * .4);
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  // 6. X-ray cursor reveal on portrait
  const portrait = $('.portrait');
  const xray = (x, y) => {
    const b = portrait.getBoundingClientRect();
    portrait.style.setProperty('--xx', x - b.left + 'px'); portrait.style.setProperty('--xy', y - b.top + 'px');
    portrait.style.setProperty('--xr', Math.min(b.width * .24, 170) + 'px');
  };
  hero.addEventListener('pointermove', e => xray(e.clientX, e.clientY));
  hero.addEventListener('pointerleave', () => portrait.style.setProperty('--xr', '0px'));

  // 7. Scramble / flip text
  const glyphs = 'abcdefghijklmnopqrstuvwxyz*#%&';
  const scramble = (el, to) => {
    if (reduce) { el.textContent = to; return; }
    clearInterval(el._t); let f = 0; const len = Math.max(to.length, 1);
    el._t = setInterval(() => {
      el.textContent = [...to].map((c, i) => c === ' ' || i < f ? c : glyphs[Math.random() * glyphs.length | 0]).join('');
      if ((f += .8) >= len) { clearInterval(el._t); el.textContent = to; }
    }, 28);
  };
  $$('.flip').forEach(el => {
    const orig = el.textContent;
    el.addEventListener('mouseenter', () => scramble(el, el.dataset.alt));
    el.addEventListener('mouseleave', () => scramble(el, orig));
  });

  // 8. Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .15 });
  $$('.outline,.clients li,.lab-card,.f-cols>div,.f-word').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 5) * 70 + 'ms'; io.observe(el); });

  // 9. Custom cursor
  const cur = $('#cur');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    document.body.classList.add('has-cur');
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cur.style.opacity = 1; });
    document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.card')));
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); })();
  }
})();
