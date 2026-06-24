(function () {
  'use strict';

  /* ── Nav scroll ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 30); }, { passive: true });

  /* ── Mobile nav ── */
  const tog = document.getElementById('navToggle'), mob = document.getElementById('navMobile');
  tog.addEventListener('click', () => { const o = mob.classList.toggle('open'); document.body.style.overflow = o ? 'hidden' : ''; });
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mob.classList.remove('open'); document.body.style.overflow = ''; }));

  /* ── Smooth scroll (same-page hash links only) ── */
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href.includes('#')) return;
    const hashOnly = href.startsWith('#');
    const samePage = !hashOnly && href.split('#')[0] === '' || hashOnly;
    if (!samePage) return;
    a.addEventListener('click', e => {
      const hash = '#' + href.split('#')[1];
      const t = document.querySelector(hash);
      if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 78, behavior: 'smooth' }); }
    });
  });

  /* ── GSAP ── */
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') { setTimeout(initGSAP, 80); return; }
    gsap.registerPlugin(ScrollTrigger);

    /* toggleActions: onEnter onLeave onEnterBack onLeaveBack
       'restart none none reverse' = replay every time section enters viewport */
    const replayActions = 'restart none restart reverse';

    /* === HERO sequence === */
    const heroTl = gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top 80%', end: 'bottom 20%', toggleActions: replayActions }
    });
    heroTl
      .to('.hero__badge',   { opacity: 1, y: 0,    duration: 0.5, ease: 'back.out(1.7)' })
      .to('.hero__headline',{ opacity: 1, duration: 0.01 }, '<')
      .from('.hero__headline', { y: 50, duration: 0.75, ease: 'power3.out' }, '<')
      .to('.hero__tagline', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .to('.hero__sub',     { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .to('.hero__ctas',    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .to('.hero__trust',   { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.25')
      .to('.hero__right',   { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');

    /* === Floating chips in hero === */
    gsap.to('.hero-chip:nth-child(2)', { y: -8, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true });
    gsap.to('.hero-chip:nth-child(3)', { y: -6, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.8 });

    /* === Parallax blob ===*/
    gsap.to('.hero__blob', { y: -100, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 } });
    gsap.to('.hero__pattern svg', { y: 70, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 2 } });

    /* === Stat counters === */
    document.querySelectorAll('[data-target]').forEach(el => {
      const target = +el.getAttribute('data-target');
      const pre    = el.getAttribute('data-prefix') || '';
      const suf    = el.getAttribute('data-suffix') || '';
      const obj    = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', end: 'bottom 10%',
        onEnter: () => { obj.v = 0; gsap.to(obj, { v: target, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = pre + Math.round(obj.v) + suf; } }); },
        onEnterBack: () => { obj.v = 0; gsap.to(obj, { v: target, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = pre + Math.round(obj.v) + suf; } }); },
        onLeave: () => { obj.v = 0; el.textContent = pre + '0' + suf; },
        onLeaveBack: () => { obj.v = 0; el.textContent = pre + '0' + suf; }
      });
    });

    /* === How-it-works line fill === */
    const fill = document.getElementById('howFill');
    if (fill) gsap.to(fill, { width: '100%', duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.how__steps', start: 'top 70%', end: 'bottom 20%', toggleActions: replayActions } });

    /* === Generic .gs-up (staggered within same parent) === */
    const upEls = gsap.utils.toArray('.gs-up');
    const parents = new Set(upEls.map(el => el.parentElement));

    parents.forEach(parent => {
      const kids = Array.from(parent.querySelectorAll('.gs-up'));
      kids.forEach((el, i) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: 0.65, delay: i * 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 10%', toggleActions: replayActions }
        });
      });
    });
    // catch any that weren't in a group
    upEls.forEach(el => {
      const parent = el.parentElement;
      if (!parents.has(parent)) {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 10%', toggleActions: replayActions } });
      }
    });

    /* === .gs-fade === */
    gsap.utils.toArray('.gs-fade').forEach(el => {
      gsap.to(el, { opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 10%', toggleActions: replayActions } });
    });

    /* === .gs-left / .gs-right === */
    gsap.utils.toArray('.gs-left').forEach(el => {
      gsap.to(el, { opacity: 1, x: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 10%', toggleActions: replayActions } });
    });
    gsap.utils.toArray('.gs-right').forEach(el => {
      gsap.to(el, { opacity: 1, x: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 10%', toggleActions: replayActions } });
    });

    /* === Section header subtle scale-up === */
    gsap.utils.toArray('.section-header').forEach(el => {
      gsap.from(el, { scale: 0.96, opacity: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 86%', end: 'bottom 10%', toggleActions: replayActions } });
    });

    /* === About values stagger (inside gs-right, so manually override) === */
    gsap.utils.toArray('.about-val').forEach((el, i) => {
      gsap.to(el, { opacity: 1, x: 0, duration: 0.6, delay: i * 0.12, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 10%', toggleActions: replayActions } });
    });

    /* === Team cards — extra pop on hover === */
    document.querySelectorAll('.team-card').forEach(card => {
      card.addEventListener('mouseenter', () => gsap.to(card.querySelector('.team-ph-icon'), { scale: 1.15, duration: 0.25, ease: 'back.out(1.5)' }));
      card.addEventListener('mouseleave', () => gsap.to(card.querySelector('.team-ph-icon'), { scale: 1,    duration: 0.2,  ease: 'power2.out'   }));
    });

    /* === Marquee speed boost on hover === */
    const track = document.querySelector('.marquee-track');
    if (track) {
      document.querySelector('.marquee-strip').addEventListener('mouseenter', () => gsap.to(track, { duration: 0.4, ease: 'power2.out' }));
    }
  }

  window.addEventListener('load', initGSAP);
})();