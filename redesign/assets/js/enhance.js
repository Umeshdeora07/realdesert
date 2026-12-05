/* =========================================================
   Real Desert Man: v2 enhancements
   - "A night in the Thar": pinned horizontal timeline with a moving sky
   - Safari finder (3 questions -> suggested package -> WhatsApp)
   - Tourist point vs real desert: before/after slider
   - Big photos in the intro (city, desert, a sunset that opens to full width),
     3D tilt on cards, scroll progress
   Works without GSAP too (finder + slider), and respects reduced motion.
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function openWhatsApp(text) {
    if (window.RDM && window.RDM.openWhatsApp) { window.RDM.openWhatsApp(text); return; }
    window.open('https://wa.me/918769424955?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  /* ---------- Before / after slider ---------- */
  var compareIntro = null;
  function initCompare() {
    var frame = $('[data-compare]');
    if (!frame) return;
    var range = $('.compare__range', frame);
    function set(v) { frame.style.setProperty('--pos', v + '%'); }
    function stopIntro() { if (compareIntro) { compareIntro.kill(); compareIntro = null; } }
    range.addEventListener('input', function () { stopIntro(); set(range.value); });

    var dragging = false;
    function fromPointer(e) {
      var r = frame.getBoundingClientRect();
      var v = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
      range.value = Math.round(v);
      set(v);
    }
    frame.addEventListener('pointerdown', function (e) {
      stopIntro();
      dragging = true;
      if (frame.setPointerCapture) frame.setPointerCapture(e.pointerId);
      fromPointer(e);
    });
    frame.addEventListener('pointermove', function (e) { if (dragging) fromPointer(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) {
      frame.addEventListener(t, function () { dragging = false; });
    });
    frame._setPos = set;
  }

  /* ---------- Safari finder ---------- */
  var PICKS = {
    hours: { comfort: 'sunset-cultural-desert-safari-tour-package', culture: 'sunset-cultural-desert-safari-tour-package', adventure: 'half-day-desert-safari-jaisalmer', value: 'half-day-desert-safari-jaisalmer' },
    day: { comfort: 'full-day-desert-safari-tour-package', culture: 'full-day-desert-safari-tour-package', adventure: 'full-day-desert-safari-tour-package', value: 'full-day-desert-safari-tour-package' },
    night: { comfort: 'luxury-overnight-camping', culture: 'adventure-night-with-cultural-show', adventure: 'overnight-camel-safari-tour-package', value: 'overnight-camel-safari-tour-package' },
    two: { comfort: 'luxury-camping-with-village-tour', culture: 'real-desert-adventure-safari-with-village-tour', adventure: '2-nights-2-days-desert-safari-tour-package-desert-life', value: '2-nights-2-days-desert-safari-tour-package-desert-life' }
  };

  function findCard(slug) {
    var cards = $$('.card');
    for (var i = 0; i < cards.length; i++) {
      var a = $('.card__title a', cards[i]);
      if (a && a.getAttribute('href').slice(-slug.length) === slug) return cards[i];
    }
    return null;
  }

  function initFinder() {
    var box = $('[data-finder]');
    if (!box) return;
    var steps = $$('[data-step]', box);
    var bar = $('[data-finder-bar]', box);
    var answers = {};
    var current = 0;
    var picked = null;

    function focusFirst(step) {
      var el = $('button, a', step);
      if (el && box.contains(document.activeElement)) el.focus({ preventScroll: true });
    }

    function show(i) {
      var from = steps[current], to = steps[i];
      if (bar) bar.style.width = Math.min(100, i / 3 * 100) + '%';
      if (from === to) return;
      current = i;
      var g = window.gsap;
      function swap() {
        from.hidden = true; from.classList.remove('is-active');
        to.hidden = false; to.classList.add('is-active');
        if (g && !reduceMotion) {
          g.set(from, { clearProps: 'opacity,visibility,transform' });
          g.fromTo(to, { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'expo.out' });
          g.from($$('.finder__opts button, .finder__pick, .finder__actions > *', to), { y: 24, autoAlpha: 0, stagger: 0.05, duration: 0.7, ease: 'expo.out', delay: 0.05 });
        }
        focusFirst(to);
      }
      if (g && !reduceMotion) g.to(from, { autoAlpha: 0, x: -40, duration: 0.3, ease: 'power2.in', onComplete: swap });
      else swap();
    }

    function result() {
      var slug = (PICKS[answers.time] || PICKS.night)[answers.vibe] || PICKS.night.value;
      var card = findCard(slug);
      if (!card) return;
      var link = $('.card__title a', card);
      picked = {
        name: link.textContent.trim(),
        href: link.getAttribute('href'),
        img: $('.card__media img', card).getAttribute('src'),
        meta: $('.card__meta', card).textContent.trim(),
        price: $('.price', card).innerHTML
      };
      $('[data-finder-name]', box).textContent = picked.name;
      $('[data-finder-meta]', box).textContent = picked.meta;
      $('[data-finder-price]', box).innerHTML = picked.price;
      var img = $('[data-finder-img]', box);
      img.src = picked.img; img.alt = picked.name;
      var more = $('[data-finder-link]', box);
      more.href = picked.href;
    }

    $$('.finder__opts button', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var step = btn.closest('[data-step]');
        $$('button', step).forEach(function (b) { b.classList.toggle('is-picked', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        answers[btn.getAttribute('data-k')] = btn.getAttribute('data-v');
        var next = steps.indexOf(step) + 1;
        if (next === 3) result();
        setTimeout(function () { show(next); }, reduceMotion ? 0 : 260);
      });
    });

    var waBtn = $('[data-finder-wa]', box);
    if (waBtn) waBtn.addEventListener('click', function () {
      if (!picked) return;
      openWhatsApp('Hi Sawai Dan, the safari finder on your website suggested the ' + picked.name + '. We are ' + (answers.who || 'interested') + '. Could you share availability and details?');
    });
    var restart = $('[data-finder-restart]', box);
    if (restart) restart.addEventListener('click', function () {
      answers = {}; picked = null;
      $$('.finder__opts button', box).forEach(function (b) { b.classList.remove('is-picked'); b.removeAttribute('aria-pressed'); });
      show(0);
    });
  }

  /* ---------- Stars for the journey sky ---------- */
  function buildStars() {
    var wrap = $('.journey__stars');
    if (!wrap || wrap.childElementCount) return;
    var html = '';
    for (var i = 0; i < 110; i++) {
      var size = Math.random() < 0.12 ? 3 : (Math.random() < 0.5 ? 2 : 1);
      html += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 62).toFixed(2) + '%;width:' + size + 'px;height:' + size + 'px;animation-delay:' + (Math.random() * 3).toFixed(2) + 's;opacity:' + (0.4 + Math.random() * 0.6).toFixed(2) + '"></i>';
    }
    wrap.innerHTML = html;
  }

  var SKIES = {
    day: ['#EADCC2', '#17141F'],
    gold: ['#E9BF86', '#17141F'],
    sunset: ['#D9733A', '#FBF7F0'],
    dusk: ['#4A2F4E', '#FBF7F0'],
    night: ['#13111D', '#FBF7F0'],
    dawn: ['#E7A27C', '#17141F'],
    morning: ['#F1E6D2', '#17141F']
  };

  /* ---------- GSAP animations (called by main.js once the page is ready) ---------- */
  function animate() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (!gsap || !ST || animate.done) return;
    animate.done = true;

    // Thin progress line at the top of the page
    if (!reduceMotion) gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    initJourney(gsap, ST);
    if (reduceMotion) { ST.refresh(); return; }

    // "Where the city ends": big photos open up, drift with the scroll,
    // and the sunset grows from a framed window to the full width of the screen
    $$('[data-intro-shot]').forEach(function (fig, i) {
      var frame = $('.intro__frame', fig), img = $('img', fig), cap = $('figcaption', fig);
      if (!frame || !img) return;
      var enter = { trigger: fig, start: 'top 86%', once: true };
      gsap.fromTo(frame, { clipPath: 'inset(16% 9% 0% 9% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: 1.7, ease: 'expo.out', scrollTrigger: enter });
      gsap.fromTo(img, { scale: 1.32 }, { scale: 1.1, duration: 2.4, ease: 'expo.out', scrollTrigger: enter });
      gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
      if (cap) gsap.from(cap, { autoAlpha: 0, y: 24, duration: 1.2, delay: 0.35, scrollTrigger: enter });
      if (i % 2 && window.innerWidth > 760) {
        gsap.fromTo(fig, { y: 70 }, { y: -70, ease: 'none', scrollTrigger: { trigger: '.intro__pair', start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    });
    var wide = $('[data-intro-wide]');
    if (wide) {
      var narrowScreen = window.innerWidth <= 700;
      gsap.timeline({ scrollTrigger: { trigger: wide, start: 'top 92%', end: 'top 6%', scrub: true } })
        .fromTo(wide, { clipPath: narrowScreen ? 'inset(4% 5% 4% 5% round 18px)' : 'inset(7% 17% 7% 17% round 28px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
        .fromTo($('img', wide), { scale: 1.32 }, { scale: 1, ease: 'none' }, 0);
      var wideCap = $('.intro__wide-cap', wide);
      if (wideCap) gsap.from(wideCap, { autoAlpha: 0, y: 30, duration: 1.3, scrollTrigger: { trigger: wide, start: 'top 22%', once: true } });
    }

    // Before/after slider: show people it moves
    var frame = $('[data-compare]');
    if (frame && frame._setPos) {
      var o = { v: 50 };
      compareIntro = gsap.timeline({ paused: true, onUpdate: function () { frame._setPos(o.v); } })
        .to(o, { v: 80, duration: 0.9, ease: 'power2.inOut' })
        .to(o, { v: 22, duration: 1.2, ease: 'power2.inOut' })
        .to(o, { v: 50, duration: 0.9, ease: 'power2.out' });
      ST.create({ trigger: frame, start: 'top 70%', once: true, onEnter: function () { if (compareIntro) compareIntro.play(); } });
      gsap.from(frame, { clipPath: 'inset(8% 8% 8% 8% round 22px)', scale: 1.04, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: frame, start: 'top 85%', once: true } });
    }

    // Finder box rises in
    gsap.from('.finder__box', { y: 80, autoAlpha: 0, rotate: 1.5, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.finder', start: 'top 70%', once: true } });

    // 3D tilt + light on package cards
    if (finePointer) {
      $$('.card').forEach(function (card) {
        var rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
        var ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
        var media = $('.card__media', card);
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          ry(px * 7); rx(-py * 7);
          if (media) { media.style.setProperty('--mx', ((px + 0.5) * 100) + '%'); media.style.setProperty('--my', ((py + 0.5) * 100) + '%'); }
        });
        card.addEventListener('pointerleave', function () { rx(0); ry(0); });
      });
    }

    ST.refresh();
  }

  /* ---------- "A night in the Thar" ---------- */
  function initJourney(gsap, ST) {
    var section = $('.journey');
    if (!section) return;
    var track = $('[data-journey-track]', section);
    var stops = $$('.stop', track);
    var clock = $('[data-journey-time]', section);
    var n = stops.length;
    buildStars();
    if (reduceMotion) return;

    gsap.from('.journey__head > *', { y: 50, autoAlpha: 0, stagger: 0.1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: section, start: 'top 70%', once: true } });

    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };

      // Sky, sun, moon and stars follow the time of day
      var sky = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      var step = 1 / (n - 1);
      var prevInk = (SKIES[stops[0].getAttribute('data-sky')] || SKIES.day)[1];
      stops.forEach(function (s, i) {
        if (!i) return;
        var c = SKIES[s.getAttribute('data-sky')] || SKIES.day;
        sky.to(section, { '--sky': c[0], duration: step }, (i - 1) * step);
        // Text colour flips quickly halfway, so it never sits at a low-contrast grey
        if (c[1] !== prevInk) { sky.to(section, { '--sky-ink': c[1], duration: step * 0.16 }, (i - 1) * step + step * 0.42); prevInk = c[1]; }
      });
      var sun = $('.journey__sun', section), moon = $('.journey__moon', section), stars = $('.journey__stars', section);
      gsap.set(sun, { x: '58vw', y: '14vh', autoAlpha: 1 });
      gsap.set(moon, { x: '8vw', y: '62vh', autoAlpha: 0 });
      sky.to(sun, { x: '86vw', y: '64vh', scale: 1.35, duration: 0.44 }, 0)
        .to(sun, { autoAlpha: 0, duration: 0.06 }, 0.42)
        .to(stars, { autoAlpha: 1, duration: 0.12 }, 0.46)
        .to(moon, { autoAlpha: 1, duration: 0.06 }, 0.5)
        .to(moon, { x: '44vw', y: '12vh', duration: 0.2 }, 0.5)
        .to(moon, { x: '78vw', y: '38vh', autoAlpha: 0, duration: 0.14 }, 0.7)
        .to(stars, { autoAlpha: 0, duration: 0.08 }, 0.74)
        .set(sun, { x: '12vw', y: '70vh', scale: 1.2 }, 0.75)
        .to(sun, { autoAlpha: 1, duration: 0.04 }, 0.76)
        .to(sun, { x: '50vw', y: '13vh', scale: 1, duration: 0.24 }, 0.76);
      sky.duration(1);

      var lastIndex = 0;
      var barFill = $('.journey__bar span', section);
      var setClock = function (txt) {
        if (!clock || clock.textContent === txt) return;
        gsap.timeline()
          .to(clock, { yPercent: -100, autoAlpha: 0, duration: 0.25, ease: 'power2.in' })
          .call(function () { clock.textContent = txt; })
          .fromTo(clock, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: 'expo.out' });
      };

      var h = gsap.to(track, {
        x: function () { return -dist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: section, start: 'top top', end: function () { return '+=' + dist(); },
          pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1
        },
        onUpdate: function () {
          // Where are we in the night? Measure which stop sits at the focus line (55% of the screen)
          var focus = window.innerWidth * 0.55;
          var centers = stops.map(function (s) { var r = s.getBoundingClientRect(); return r.left + r.width / 2; });
          var f = 0;
          if (focus >= centers[n - 1]) f = n - 1;
          else if (focus > centers[0]) {
            for (var i = 0; i < n - 1; i++) {
              if (focus <= centers[i + 1]) { f = i + (focus - centers[i]) / (centers[i + 1] - centers[i]); break; }
            }
          }
          sky.progress(f / (n - 1));
          if (barFill) gsap.set(barFill, { scaleX: this.progress() });
          var idx = Math.min(n - 1, Math.round(f));
          if (idx !== lastIndex) { lastIndex = idx; setClock(stops[idx].getAttribute('data-time')); }
        }
      });

      stops.forEach(function (s) {
        var media = $('.stop__media', s);
        var m = $('.stop__media img, .stop__video', s);
        if (m) gsap.fromTo(m, { scale: 1.4, xPercent: -6 }, { scale: 1.18, xPercent: 6, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } });
        if (media) gsap.fromTo(media, { clipPath: 'inset(14% 10% 14% 10% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: s, containerAnimation: h, start: 'left 105%', end: 'left 45%', scrub: true } });
        gsap.from($$('.stop__text > *', s), { y: 50, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, containerAnimation: h, start: 'left 82%', toggleActions: 'play none none reverse' } });
      });

      return function () { sky.kill(); };
    });

    mm.add('(max-width: 900px)', function () {
      stops.forEach(function (s) {
        var m = $('.stop__media', s);
        if (m) gsap.fromTo(m, { clipPath: 'inset(10% 6% 10% 6% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: s, start: 'top 90%', end: 'top 40%', scrub: true } });
        gsap.from($$('.stop__text > *', s), { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 70%', once: true } });
      });
    });
  }

  /* ---------- Start ---------- */
  initCompare();
  initFinder();
  window.RDMAnimate = animate;
  if (window.RDM && window.RDM.ready) animate();
})();
