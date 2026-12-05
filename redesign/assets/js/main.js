/* =========================================================
   Real Desert Man Camel Safari — homepage interactions
   GSAP + ScrollTrigger + SplitText + Lenis (smooth scroll)
   Everything degrades gracefully: without JS, or with
   "reduce motion" switched on, all content is simply shown.
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP = '918769424955';
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- WhatsApp helper ---------- */
  function openWhatsApp(text) {
    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
    try { window.open(url, '_blank', 'noopener'); } catch (e) { /* pop-ups blocked */ }
    showToast(url);
  }

  /* Fallback link in case the browser blocks the WhatsApp pop-up */
  var toastTimer = null;
  function showToast(url) {
    var t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.innerHTML = '';
    var msg = document.createElement('span');
    msg.textContent = 'Your message is ready. ';
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'Open WhatsApp';
    t.appendChild(msg); t.appendChild(a);
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-visible'); }, 9000);
  }

  /* ---------- Failsafe: never leave the intro on screen ---------- */
  var heroApi = null;
  function endIntroNow() {
    if (heroApi) { try { heroApi.skipIntro(); } catch (e) { /* fall through */ } }
    doc.classList.remove('is-intro');
    var h = $('.hero');
    if (h) h.classList.remove('is-intro');
    var m = $('.hero__media');
    if (m) { m.style.clipPath = ''; m.style.webkitClipPath = ''; }
  }
  var loaderFailsafe = setTimeout(endIntroNow, 9000);

  if (!hasGSAP) { endIntroNow(); initBasics(null); return; }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(window.SplitText);
  gsap.defaults({ ease: 'expo.out', duration: 1.2 });

  /* ---------- Smooth scroll (Lenis) ---------- */
  var lenis = null;
  if (!reduceMotion && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollToTarget(target) {
    var headerOffset = -($('.header') ? $('.header').offsetHeight - 1 : 0);
    if (lenis) lenis.scrollTo(target, { offset: headerOffset, duration: 1.6, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
    else {
      var y = target.getBoundingClientRect().top + window.pageYOffset + headerOffset;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  initBasics(lenis);

  /* ---------- Intro: the royal arch opens onto the hero film (hero.js) ---------- */
  var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  var fontsTimeout = new Promise(function (r) { setTimeout(r, 2500); });
  heroApi = window.RDMHero ? window.RDMHero.create({ lenis: lenis, onDone: heroScrollEffects }) : null;
  var heroReady = heroApi ? heroApi.ready : Promise.resolve();

  Promise.all([Promise.race([fontsReady, fontsTimeout]), heroReady]).then(function () {
    clearTimeout(loaderFailsafe);
    if (reduceMotion || !heroApi) { endIntroNow(); setupScrollAnimations(); heroScrollEffects(); return; }
    var tl = heroApi.playIntro();
    heroIntro(tl);
    setupScrollAnimations();
  });

  /* ---------- Hero text entrance, timed to the arch opening ---------- */
  function heroIntro(tl) {
    var title = $('[data-hero-title]');
    var at = 'expand+=0.85';
    if (title && window.SplitText) {
      // Letters rise one by one out of a mask, with a slight tilt
      var split = window.SplitText.create(title, { type: 'lines,chars', mask: 'lines', linesClass: 'split-line', charsClass: 'split-char' });
      gsap.set(split.chars, { yPercent: 115, rotate: 7, transformOrigin: '0% 100%' });
      gsap.set(title, { visibility: 'visible' });
      tl.to(split.chars, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.022, ease: 'expo.out' }, at);
    } else if (title) {
      tl.fromTo(title, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.2 }, at);
    }
    tl.fromTo('.hero__eyebrow, .hero__ctas', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.1 }, at + '+=0.3')
      .fromTo('.header', { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 1, clearProps: 'transform' }, '<')
      .fromTo('.hero__bar, .hero__scroll', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 1.1 }, '<0.25');
  }

  /* ---------- Hero on scroll: the film shrinks into a rounded frame ---------- */
  var heroScrollDone = false;
  function heroScrollEffects() {
    if (heroScrollDone || reduceMotion) return;
    heroScrollDone = true;
    gsap.fromTo('.hero__media', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, {
      clipPath: 'inset(0% 4% 10% 4% round 36px)', ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    ScrollTrigger.refresh();
  }

  /* ---------- Scroll-driven animations ---------- */
  function setupScrollAnimations() {
    if (reduceMotion) { initCounters(true); runEnhancements(); return; }

    // Hero parallax on scroll-out
    gsap.to('.hero__content', {
      yPercent: -18, autoAlpha: 0.15, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.hero__media', {
      yPercent: 18, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Headings: line-by-line masked reveal
    if (window.SplitText) {
      $$('[data-split]').forEach(function (el) {
        window.SplitText.create(el, {
          type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
          onSplit: function (self) {
            return gsap.from(self.lines, {
              yPercent: 110, duration: 1.3, stagger: 0.09,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true }
            });
          }
        });
      });

      // Intro paragraph: words light up as you scroll
      $$('[data-words]').forEach(function (el) {
        window.SplitText.create(el, {
          type: 'words', autoSplit: true,
          onSplit: function (self) {
            return gsap.fromTo(self.words, { opacity: 0.14 }, {
              opacity: 1, stagger: 0.06, ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true }
            });
          }
        });
      });
    }

    // Fade-up for small blocks
    $$('[data-fade]').forEach(function (el) {
      gsap.from(el, {
        autoAlpha: 0, y: 36, duration: 1.2,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });

    // Staggered children
    $$('[data-stagger]').forEach(function (el) {
      gsap.from(el.children, {
        autoAlpha: 0, y: 40, stagger: 0.08, duration: 1.1,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    // Image reveals: curtain wipe + settle
    $$('[data-reveal]').forEach(function (el) {
      var img = el.querySelector('img');
      var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
      if (img && !img.hasAttribute('data-parallax')) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.2);
    });

    // Parallax images
    $$('[data-parallax]').forEach(function (img) {
      var amount = parseFloat(img.getAttribute('data-parallax')) || 10;
      gsap.fromTo(img, { yPercent: -amount }, {
        yPercent: amount, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    // Package cards
    gsap.from('.card:not([hidden])', {
      autoAlpha: 0, y: 60, stagger: 0.08, duration: 1.2,
      scrollTrigger: { trigger: '[data-cards]', start: 'top 85%', once: true }
    });

    // Tours & reviews rails slide in
    $$('[data-rail]').forEach(function (rail) {
      gsap.from(rail.children, {
        autoAlpha: 0, x: 120, stagger: 0.07, duration: 1.4,
        scrollTrigger: { trigger: rail, start: 'top 88%', once: true }
      });
    });

    // Oval → full-bleed reveal (pinned with CSS sticky, scrubbed here)
    var oval = $('[data-oval]');
    if (oval) {
      var ovalTl = gsap.timeline({
        scrollTrigger: { trigger: '.oval', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
      });
      var portrait = window.innerHeight > window.innerWidth;
      var ovalStart = portrait ? 'ellipse(42% 27% at 50% 50%)' : 'ellipse(30% 36% at 50% 50%)';
      oval.style.clipPath = ovalStart;
      ovalTl.fromTo(oval, { clipPath: ovalStart }, { clipPath: 'ellipse(76% 76% at 50% 50%)', ease: 'none', duration: 1 })
        .fromTo(oval.querySelector('img, video'), { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)
        .from('.oval__content > *', { autoAlpha: 0, y: 50, stagger: 0.08, duration: 0.35, ease: 'power2.out' }, 0.45);
    }

    // Tours band video: gentle parallax
    gsap.fromTo('.tours__video', { yPercent: -8, scale: 1.12 }, {
      yPercent: 8, scale: 1.12, ease: 'none',
      scrollTrigger: { trigger: '.tours__band', start: 'top bottom', end: 'bottom top', scrub: true }
    });

    // Why list: numbers slide
    $$('.why__item').forEach(function (item) {
      gsap.from(item.querySelector('.why__num'), {
        xPercent: -60, autoAlpha: 0, duration: 1.2,
        scrollTrigger: { trigger: item, start: 'top 88%', once: true }
      });
    });

    // Footer wordmark rises
    gsap.from('[data-footer-word]', {
      yPercent: 60, ease: 'none',
      scrollTrigger: { trigger: '.footer__word', start: 'top bottom', end: 'bottom bottom', scrub: true }
    });

    initMarquee();
    initCounters(false);

    // Recalculate once images have loaded
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    runEnhancements();
  }

  /* ---------- Hand over to enhance.js (v2 sections) ---------- */
  window.RDM = { lenis: lenis, openWhatsApp: openWhatsApp, scrollToTarget: scrollToTarget, reduceMotion: reduceMotion, ready: false };
  function runEnhancements() {
    window.RDM.ready = true;
    if (typeof window.RDMAnimate === 'function') window.RDMAnimate(window.RDM);
  }

  /* ---------- Marquee that speeds up with scroll velocity ---------- */
  function initMarquee() {
    var track = $('[data-marquee]');
    if (!track) return;
    var loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: track, start: 'top bottom', end: 'bottom top',
      onUpdate: function (self) {
        var boost = 1 + Math.min(Math.abs(self.getVelocity()) / 200, 6);
        gsap.to(loop, {
          timeScale: boost, duration: 0.2, overwrite: true,
          onComplete: function () { gsap.to(loop, { timeScale: 1, duration: 1.4, ease: 'power2.out' }); }
        });
      }
    });
  }

  /* ---------- Count-up numbers ---------- */
  function initCounters(instant) {
    $$('[data-count]').forEach(function (el) {
      var end = parseInt(el.getAttribute('data-count'), 10);
      var fmt = function (n) { return Math.round(n).toLocaleString('en-IN'); };
      if (instant) { el.textContent = fmt(end); return; }
      var obj = { n: 0 };
      el.textContent = '0';
      gsap.to(obj, {
        n: end, duration: 2.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: function () { el.textContent = fmt(obj.n); }
      });
    });
  }

  /* =========================================================
     Interactions that work with or without GSAP
     ========================================================= */
  function initBasics(lenisInstance) {
    var g = window.gsap;

    /* --- Anchor links --- */
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var target = document.getElementById(id.slice(1));
        if (!target) return;
        e.preventDefault();
        closeDrawer();
        if (typeof scrollToTarget === 'function' && g) scrollToTarget(target);
        else target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    /* --- Header: solid after hero, hides on scroll down --- */
    var header = $('[data-header]');
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    var themeNow = '';
    var lastY = window.pageYOffset;
    function onScroll() {
      var y = window.pageYOffset;
      var heroH = ($('.hero') || { offsetHeight: 600 }).offsetHeight;
      var solid = y > heroH - 120;
      header.classList.toggle('is-solid', solid);
      // Phone browser bar: night blue over the night film, sand once the page turns light
      var theme = solid ? '#FAF6EF' : '#13111D';
      if (themeMeta && theme !== themeNow) { themeMeta.setAttribute('content', theme); themeNow = theme; }
      // The hero has its own WhatsApp button; the floating one appears after it
      document.documentElement.classList.toggle('past-hero', y > heroH * 0.5);
      var goingDown = y > lastY;
      header.classList.toggle('is-hidden', goingDown && y > heroH * 0.6 && !document.body.classList.contains('drawer-open'));
      lastY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* --- Drawer menu --- */
    var drawer = $('[data-drawer]');
    var panel = $('.drawer__panel');
    var openBtn = $('[data-menu-open]');
    var drawerOpen = false;
    function openDrawer() {
      if (drawerOpen) return;
      drawerOpen = true;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
      if (lenisInstance) lenisInstance.stop();
      if (g && !reduceMotion) {
        g.fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
        g.fromTo('.drawer__nav a', { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.06, duration: 1, delay: 0.35 });
        g.fromTo('.drawer__side', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, delay: 0.55 });
      } else { panel.style.clipPath = 'none'; }
      setTimeout(function () { var c = $('[data-menu-close]'); if (c) c.focus(); }, 50);
    }
    function closeDrawer() {
      if (!drawerOpen) return;
      drawerOpen = false;
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
      if (lenisInstance) lenisInstance.start();
      var done = function () { drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); };
      if (g && !reduceMotion) g.to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'expo.inOut', onComplete: done });
      else done();
      openBtn.focus({ preventScroll: true });
    }
    if (openBtn) openBtn.addEventListener('click', openDrawer);
    $$('[data-menu-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
    window.closeDrawer = closeDrawer;

    /* --- Quick booking bar → WhatsApp --- */
    var booking = $('[data-booking]');
    if (booking) {
      booking.addEventListener('submit', function (e) {
        e.preventDefault();
        var f = booking.elements;
        var date = f.date.value ? new Date(f.date.value + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'flexible dates';
        openWhatsApp('Hi Sawai Dan, is the ' + f.experience.value + ' available on ' + date + ' for ' + f.guests.value + '?');
      });
      var today = new Date();
      booking.elements.date.min = today.toISOString().slice(0, 10);
    }

    /* --- Enquiry form → WhatsApp --- */
    var form = $('[data-enquiry]');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var f = form.elements;
        var err = $('[data-form-error]', form);
        var missing = [];
        ['name', 'phone'].forEach(function (n) {
          var ok = f[n].value.trim().length > 1;
          f[n].closest('.field').classList.toggle('is-invalid', !ok);
          if (!ok) missing.push(n === 'name' ? 'your name' : 'a phone number');
        });
        if (missing.length) { err.textContent = 'Please add ' + missing.join(' and ') + '.'; return; }
        err.textContent = '';
        var lines = [
          'Hi Sawai Dan, I would like to plan a trip.',
          'Name: ' + f.name.value.trim(),
          'Phone: ' + f.phone.value.trim()
        ];
        if (f.email.value) lines.push('Email: ' + f.email.value.trim());
        if (f.city.value) lines.push('City: ' + f.city.value.trim());
        if (f.arrival.value || f.departure.value) lines.push('Dates: ' + (f.arrival.value || '?') + ' to ' + (f.departure.value || '?'));
        lines.push('Guests: ' + (f.adults.value || 0) + ' adults, ' + (f.children.value || 0) + ' children');
        if (f.message.value.trim()) lines.push('Message: ' + f.message.value.trim());
        openWhatsApp(lines.join('\n'));
      });
    }

    /* --- Safari filters + "show all" --- */
    var cards = $$('.card');
    var moreBtn = $('[data-cards-more]');
    var LIMIT = 6;
    var expanded = false;
    var currentFilter = 'all';
    function applyFilter(animate) {
      var shown = [];
      cards.forEach(function (c, i) {
        var match = currentFilter === 'all' || c.getAttribute('data-cat') === currentFilter;
        var visible = match && (currentFilter !== 'all' || expanded || i < LIMIT);
        c.hidden = !visible;
        if (visible) shown.push(c);
      });
      if (moreBtn) moreBtn.style.display = currentFilter === 'all' && !expanded ? '' : 'none';
      if (animate && g && !reduceMotion) {
        g.fromTo(shown, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.9, overwrite: true });
      }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
    $$('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('[data-filter]').forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active'); btn.setAttribute('aria-pressed', 'true');
        currentFilter = btn.getAttribute('data-filter');
        applyFilter(true);
      });
    });
    if (moreBtn) moreBtn.addEventListener('click', function () {
      expanded = true; moreBtn.setAttribute('aria-expanded', 'true'); applyFilter(true);
    });
    applyFilter(false);

    /* --- Haveli room tabs --- */
    var rooms = [
      { desc: 'A calm, comfortable stay with a direct view of the historic Jaisalmer skyline. Traditional elements and modern comfort, with the Golden City framed in your window.', tags: ['Fort-facing windows', 'Couples & solo travellers'] },
      { desc: 'For guests who like the city close by. A balanced mix of space and quiet, soft lighting and traditional detail, in family and double configurations.', tags: ['City-facing', 'Families & leisure travellers'] },
      { desc: 'The most immersive way to experience Jaisalmer from inside the haveli: a spacious layout, heritage-inspired décor and an enhanced view of the majestic fort.', tags: ['Widest fort view', 'Spacious layout'] }
    ];
    var roomTabs = $$('[data-room]');
    var roomImgs = $$('.stay__frame img');
    function setRoom(i, focus) {
      roomTabs.forEach(function (t, j) {
        var on = i === j;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      roomImgs.forEach(function (im, j) { im.classList.toggle('is-active', i === j); });
      var d = $('[data-room-desc]'), tg = $('[data-room-tags]');
      if (g && !reduceMotion) {
        g.fromTo([d, tg], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06 });
      }
      d.textContent = rooms[i].desc;
      tg.innerHTML = rooms[i].tags.map(function (t) { return '<span>' + t.replace('&', '&amp;') + '</span>'; }).join('');
    }
    roomTabs.forEach(function (t, i) {
      t.addEventListener('click', function () { setRoom(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + roomTabs.length) % roomTabs.length;
          setRoom(n, true);
        }
      });
    });

    /* --- FAQ accordion --- */
    $$('.acc__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var acc = btn.closest('.acc');
        var open = !acc.classList.contains('is-open');
        acc.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        setTimeout(function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }, 650);
      });
    });

    /* --- Experiences slider --- */
    initExperiences(g);

    /* --- Drag-to-scroll rails --- */
    $$('[data-rail]').forEach(initRail);
    var prev = $('[data-rail-prev]'), next = $('[data-rail-next]'), toursRail = $('.tours [data-rail]');
    function railStep(dir) {
      var card = toursRail.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + 28 : 400;
      toursRail.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
    if (prev && toursRail) prev.addEventListener('click', function () { railStep(-1); });
    if (next && toursRail) next.addEventListener('click', function () { railStep(1); });

    /* --- Lazy video (tours band) --- */
    $$('[data-lazy-video]').forEach(function (v) {
      var loaded = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            if (!loaded) {
              $$('source[data-src]', v).forEach(function (s) { s.src = s.getAttribute('data-src'); });
              v.load(); loaded = true;
            }
            if (!reduceMotion) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          } else if (loaded) { v.pause(); }
        });
      }, { rootMargin: '200px 0px' });
      io.observe(v);
    });

    /* --- Custom cursor + magnetic buttons (desktop) --- */
    if (finePointer && g && !reduceMotion) initCursor(g);
  }

  /* ---------- Experiences slider ---------- */
  function initExperiences(g) {
    var viewport = $('[data-xp]');
    if (!viewport) return;
    var track = $('.xp__track', viewport);
    var slides = $$('.xp__slide', track);
    var current = $('[data-xp-current]');
    var prevBtn = $('[data-xp-prev]'), nextBtn = $('[data-xp-next]');
    var index = 0, x = 0;

    function offsetFor(i) {
      var s = slides[i];
      var vw = viewport.getBoundingClientRect().width;
      return -(s.offsetLeft + s.offsetWidth / 2 - vw / 2);
    }
    function go(i, instant) {
      index = Math.max(0, Math.min(slides.length - 1, i));
      x = offsetFor(index);
      slides.forEach(function (s, j) {
        s.classList.toggle('is-active', j === index);
        s.setAttribute('aria-hidden', j === index ? 'false' : 'true');
        $$('a', s).forEach(function (a) { a.tabIndex = j === index ? 0 : -1; });
      });
      if (current) current.textContent = String(index + 1).padStart(2, '0');
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === slides.length - 1;
      if (g && !instant && !reduceMotion) g.to(track, { x: x, duration: 1.2, ease: 'expo.out', overwrite: true });
      else if (g) g.set(track, { x: x });
      else track.style.transform = 'translate3d(' + x + 'px,0,0)';
    }

    // Drag / swipe
    var startX = 0, startOffset = 0, dragging = false, moved = 0;
    viewport.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      dragging = true; moved = 0; startX = e.clientX; startOffset = x;
      if (g) g.killTweensOf(track);
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      moved = dx;
      if (Math.abs(dx) > 4) {
        var pos = startOffset + dx;
        if (g) g.set(track, { x: pos }); else track.style.transform = 'translate3d(' + pos + 'px,0,0)';
      }
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false;
      if (moved < -60) go(index + 1);
      else if (moved > 60) go(index - 1);
      else go(index);
    });
    // Prevent link clicks after drag
    viewport.addEventListener('click', function (e) { if (Math.abs(moved) > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    // Click side slide to go to it
    slides.forEach(function (s, j) {
      s.addEventListener('click', function (e) { if (j !== index && Math.abs(moved) < 6) { e.preventDefault(); go(j); } });
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1); });
    viewport.setAttribute('tabindex', '0');
    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });
    window.addEventListener('resize', function () { go(index, true); });
    go(0, true);
  }

  /* ---------- Rails: mouse drag to scroll ---------- */
  function initRail(rail) {
    var down = false, startX = 0, startScroll = 0, moved = 0;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = 0; startX = e.clientX; startScroll = rail.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = dx;
      if (Math.abs(dx) > 5) rail.classList.add('is-dragging');
      rail.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      setTimeout(function () { rail.classList.remove('is-dragging'); }, 30);
    });
    rail.addEventListener('click', function (e) { if (Math.abs(moved) > 6) { e.preventDefault(); moved = 0; } }, true);
    rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  /* ---------- Cursor ---------- */
  function initCursor(g) {
    var cursor = $('.cursor');
    if (!cursor) return;
    doc.classList.add('has-cursor');
    var label = $('.cursor__label', cursor);
    var xTo = g.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3.out' });
    var yTo = g.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3.out' });
    window.addEventListener('pointermove', function (e) { xTo(e.clientX); yTo(e.clientY); });
    document.addEventListener('mouseleave', function () { cursor.classList.add('is-hidden'); });
    document.addEventListener('mouseenter', function () { cursor.classList.remove('is-hidden'); });

    document.addEventListener('pointerover', function (e) {
      var withLabel = e.target.closest('[data-cursor]');
      var link = e.target.closest('a, button, input, select, textarea, label');
      if (link && link.closest('.xp__caption')) withLabel = null;
      if (withLabel) {
        label.textContent = withLabel.getAttribute('data-cursor');
        cursor.classList.add('is-label'); cursor.classList.remove('is-link');
      } else if (link) {
        cursor.classList.add('is-link'); cursor.classList.remove('is-label');
      } else {
        cursor.classList.remove('is-label', 'is-link');
      }
    });

    // Magnetic buttons
    $$('[data-magnetic]').forEach(function (btn) {
      var bx = g.quickTo(btn, 'x', { duration: 0.6, ease: 'power3.out' });
      var by = g.quickTo(btn, 'y', { duration: 0.6, ease: 'power3.out' });
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        bx((e.clientX - (r.left + r.width / 2)) * 0.25);
        by((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      btn.addEventListener('pointerleave', function () { bx(0); by(0); });
    });
  }
})();
