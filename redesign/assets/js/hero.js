/* =========================================================
   Real Desert Man: cinematic hero (v4)

   1. Royal arch intro. A palace-window arch draws itself in
      gold, the night scene fades in inside it while the page
      loads, then the arch opens onto the full film.
   2. Hero film. One seamless loop of Jaisalmer Fort lit up
      under the Milky Way (made from the "Golden City by night"
      photo): twinkling stars, flickering lamps and a shooting
      star. Golden dust drifts over it, the picture follows the
      mouse a little, and a button pauses it.
   3. A live Jaisalmer clock with today's sunset time.

   main.js drives it through window.RDMHero.create().
   ========================================================= */
(function () {
  'use strict';

  var hero = document.querySelector('[data-hero]');
  if (!hero) return;

  var $ = function (sel, ctx) { return (ctx || hero).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || hero).querySelectorAll(sel)); };

  var media = $('[data-hero-media]');
  var filmEl = $('[data-film]');
  var poster = filmEl ? $('img', filmEl) : null;
  var video = filmEl ? $('video', filmEl) : null;
  var dustCanvas = $('[data-dust]');
  var introEl = $('[data-intro]');
  var archSvg = $('[data-arch]');
  var clockEl = $('[data-clock]');
  var toggleBtn = $('[data-film-toggle]');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var portraitMQ = window.matchMedia('(max-aspect-ratio: 4/5)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Resting zoom of the film: a touch of headroom for the mouse parallax
  var REST = finePointer && !reduceMotion ? 1.04 : 1;

  /* =======================================================
     Live clock: local time in Jaisalmer and today's sunset
     ======================================================= */
  // NOAA solar calculator (accurate to a minute or two).
  function sunTimes(date) {
    var lat = 26.9157, lng = 70.9083, rad = Math.PI / 180;
    var doy = Math.floor((date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 86400000);
    var g = 2 * Math.PI / 365 * (doy - 1);
    var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) +
      0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    var ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl)) / rad;
    // minutes after midnight, Indian Standard Time (UTC + 5:30)
    return { rise: 720 - 4 * (lng + ha) - eq + 330, set: 720 - 4 * (lng - ha) - eq + 330 };
  }
  function fmtTime(min) {
    min = Math.round(min);
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h >= 12 ? ' pm' : ' am');
  }
  function updateClock() {
    if (!clockEl) return;
    var now = new Date();
    var ist = (now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440;
    var sun = sunTimes(now);
    var label;
    if (ist < sun.rise) label = 'Sunrise ' + fmtTime(sun.rise);
    else if (ist < sun.set) label = 'Sunset ' + fmtTime(sun.set);
    else label = 'Stars out &middot; sunrise ' + fmtTime(sun.rise + 1440);
    var day = ist >= sun.rise && ist < sun.set;
    clockEl.classList.toggle('is-night', !day);
    clockEl.innerHTML = '<span class="hero__clock-icon" aria-hidden="true"></span>' +
      '<span><strong>' + fmtTime(ist) + '</strong> in Jaisalmer</span>' +
      '<span class="hero__clock-sep" aria-hidden="true"></span><span>' + label + '</span>';
  }
  updateClock();
  setInterval(updateClock, 20000);

  /* =======================================================
     Film: one looping video over its poster
     ======================================================= */
  var state = { userPaused: false, visible: true, pageVisible: !document.hidden };

  function pickSrc() {
    return portraitMQ.matches && video.getAttribute('data-src-portrait') ? video.getAttribute('data-src-portrait') : video.getAttribute('data-src');
  }
  function loadVideo() {
    if (!video || reduceMotion || video.getAttribute('src')) return;
    video.muted = true;
    video.loop = true;
    video.setAttribute('playsinline', '');
    video.preload = 'auto';
    video.src = pickSrc();
    video.load();
    var ready = function () { if (video.readyState >= 2) video.classList.add('is-ready'); };
    video.addEventListener('loadeddata', ready);
    video.addEventListener('playing', ready);
  }
  function syncPlayback() {
    if (!video || reduceMotion) return;
    if (!state.userPaused && state.visible && state.pageVisible) {
      loadVideo();
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    } else video.pause();
  }
  // Phone turned sideways (or a window resized past portrait): switch to the matching cut
  function onShapeChange() {
    if (!video || !video.getAttribute('src')) return;
    var want = pickSrc();
    if (video.getAttribute('src') === want) return;
    var t = video.currentTime || 0;
    video.classList.remove('is-ready');
    video.src = want;
    video.load();
    video.addEventListener('loadedmetadata', function () { try { video.currentTime = t; } catch (e) { /* keep going from the start */ } }, { once: true });
    syncPlayback();
  }
  if (portraitMQ.addEventListener) portraitMQ.addEventListener('change', onShapeChange);
  else if (portraitMQ.addListener) portraitMQ.addListener(onShapeChange);

  // Pause / play button (moving backgrounds should always be pausable)
  if (toggleBtn) {
    if (!video || reduceMotion) toggleBtn.hidden = true;
    toggleBtn.addEventListener('click', function () {
      state.userPaused = !state.userPaused;
      toggleBtn.setAttribute('aria-pressed', state.userPaused ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', state.userPaused ? 'Play the background video' : 'Pause the background video');
      hero.classList.toggle('is-paused', state.userPaused);
      syncPlayback();
    });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      state.visible = en[0].isIntersecting;
      syncPlayback();
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', function () {
    state.pageVisible = !document.hidden;
    syncPlayback();
  });

  var gsap = window.gsap;
  if (!gsap) {
    hero.classList.remove('is-intro');
    document.documentElement.classList.remove('is-intro');
    syncPlayback();
    return;
  }

  /* =======================================================
     Golden dust drifting up through the night air
     ======================================================= */
  var dust = null;
  function initDust() {
    if (!dustCanvas || reduceMotion) return;
    var ctx = dustCanvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, parts = [], count = finePointer ? 46 : 22;
    var sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    var sc = sprite.getContext('2d');
    var grd = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, 'rgba(255,232,190,1)');
    grd.addColorStop(0.35, 'rgba(244,200,128,.55)');
    grd.addColorStop(1, 'rgba(244,200,128,0)');
    sc.fillStyle = grd;
    sc.fillRect(0, 0, 32, 32);
    function size() {
      W = dustCanvas.clientWidth; H = dustCanvas.clientHeight;
      dustCanvas.width = Math.round(W * dpr); dustCanvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(p, first) {
      p.x = Math.random() * W;
      p.y = first ? Math.random() * H : H + 12;
      p.r = 1.5 + Math.random() * 3.6;
      p.vx = 0.04 + Math.random() * 0.22;
      p.vy = -(0.06 + Math.random() * 0.26);
      p.a = 0.1 + Math.random() * 0.36;
      p.t = Math.random() * 6.28;
    }
    size();
    for (var i = 0; i < count; i++) { parts.push({}); spawn(parts[i], true); }
    window.addEventListener('resize', size);
    dust = function () {
      ctx.clearRect(0, 0, W, H);
      for (var k = 0; k < parts.length; k++) {
        var p = parts[k];
        p.x += p.vx;
        p.y += p.vy;
        p.t += 0.025;
        if (p.y < -12 || p.x > W + 12) spawn(p, false);
        ctx.globalAlpha = p.a * (0.55 + 0.45 * Math.sin(p.t));
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;
    };
  }

  /* =======================================================
     Royal arch: path, outline, opening
     ======================================================= */
  // A pointed Rajput arch (like a jharokha window) as an SVG path
  function archD(cx, cy, w, h) {
    var r = function (v) { return Math.round(v * 10) / 10; };
    var x0 = cx - w / 2, x1 = cx + w / 2, yt = cy - h / 2, yb = cy + h / 2;
    var spring = yt + w * 0.62;
    return 'M' + r(x0) + ',' + r(yb) + 'L' + r(x0) + ',' + r(spring) +
      'C' + r(x0) + ',' + r(spring - w * 0.44) + ' ' + r(cx - w * 0.08) + ',' + r(yt + w * 0.24) + ' ' + r(cx) + ',' + r(yt) +
      'C' + r(cx + w * 0.08) + ',' + r(yt + w * 0.24) + ' ' + r(x1) + ',' + r(spring - w * 0.44) + ' ' + r(x1) + ',' + r(spring) +
      'L' + r(x1) + ',' + r(yb) + 'Z';
  }
  var arch = { p: 0 };
  var geo = null;
  function measureArch() {
    var W = hero.clientWidth, H = hero.clientHeight;
    var narrow = W < 640;
    var w0 = narrow ? Math.min(W * 0.58, 250) : Math.max(190, Math.min(W * 0.19, 290));
    var h0 = w0 * (narrow ? 1.6 : 1.5);
    var cy = H * (narrow ? 0.44 : 0.47);
    var w1 = Math.max(W, H) * 1.3;
    var h1 = 2 * (Math.max(cy, H - cy) + 20 + w1 * 0.62);
    geo = { W: W, H: H, cx: W / 2, cy: cy, w0: w0, h0: h0, w1: w1, h1: h1 };
    hero.style.setProperty('--aw', w0.toFixed(1) + 'px');
    hero.style.setProperty('--ah', h0.toFixed(1) + 'px');
    hero.style.setProperty('--acy', cy.toFixed(1) + 'px');
    if (archSvg) {
      archSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      archSvg.setAttribute('width', W);
      archSvg.setAttribute('height', H);
    }
  }
  var outerPath = null, innerPath = null, finial = null;
  function applyArch() {
    if (!geo) measureArch();
    var p = arch.p;
    var w = geo.w0 + (geo.w1 - geo.w0) * p;
    var h = geo.h0 + (geo.h1 - geo.h0) * p;
    var d = archD(geo.cx, geo.cy, w, h);
    media.style.clipPath = 'path("' + d + '")';
    media.style.webkitClipPath = 'path("' + d + '")';
    if (outerPath) {
      outerPath.setAttribute('d', d);
      innerPath.setAttribute('d', archD(geo.cx, geo.cy + 3, w - 20, h - 26));
      finial.setAttribute('cx', geo.cx);
      finial.setAttribute('cy', geo.cy - h / 2 - 16);
    }
  }

  /* =======================================================
     Public API
     ======================================================= */
  function create(opts) {
    opts = opts || {};
    var lenis = opts.lenis || null;
    var useIntro = !reduceMotion && !!introEl && !!media && !!filmEl;
    var root = document.documentElement;
    var view = { zoom: REST };
    var applyZoom = function () { if (filmEl) gsap.set(filmEl, { scale: view.zoom }); };

    initDust();
    gsap.ticker.add(function () { if (dust && state.visible && state.pageVisible) dust(); });

    // The film can start straight away: its first frame is the poster
    syncPlayback();
    applyZoom();

    // A little depth: the night follows the mouse
    if (finePointer && !reduceMotion && filmEl) {
      var qx = gsap.quickTo(filmEl, 'x', { duration: 1.8, ease: 'power3' });
      var qy = gsap.quickTo(filmEl, 'y', { duration: 1.8, ease: 'power3' });
      window.addEventListener('pointermove', function (e) {
        if (!state.visible) return;
        qx(-(e.clientX / window.innerWidth - 0.5) * 26);
        qy(-(e.clientY / window.innerHeight - 0.5) * 16);
      }, { passive: true });
    }

    window.addEventListener('resize', function () {
      if (geo && arch.p < 1 && useIntro) { measureArch(); applyArch(); }
    });

    var posterReady = new Promise(function (resolve) {
      if (!poster) { resolve(); return; }
      var done = function () { (poster.decode ? poster.decode() : Promise.resolve()).then(resolve, resolve); };
      if (poster.complete && poster.naturalWidth) done();
      else {
        poster.addEventListener('load', done, { once: true });
        poster.addEventListener('error', function () { resolve(); }, { once: true });
      }
    });

    if (!useIntro) {
      hero.classList.remove('is-intro');
      root.classList.remove('is-intro');
      return { ready: posterReady, playIntro: function () { return gsap.timeline(); }, skipIntro: function () {} };
    }

    /* ---- Loading phase: the arch draws, the night appears inside it, the counter climbs ---- */
    var count = { v: 0 };
    var countEl = $('[data-intro-count]');
    var showCount = function () { if (countEl) countEl.textContent = Math.round(count.v); };
    var loadTl = gsap.timeline();
    var minTime = new Promise(function (r) { setTimeout(r, 2500); });

    root.classList.add('is-intro');
    if (lenis) lenis.stop();
    outerPath = $('[data-arch-outer]');
    innerPath = $('[data-arch-inner]');
    finial = $('[data-arch-finial]');
    measureArch();
    applyArch();
    view.zoom = 1.5;
    applyZoom();

    var lines = [outerPath, innerPath].filter(Boolean);
    lines.forEach(function (l) {
      var len = l.getTotalLength ? l.getTotalLength() : 2000;
      l.style.strokeDasharray = len;
      l.style.strokeDashoffset = len;
    });
    loadTl.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.15 }, 0.1)
      .from(finial, { scale: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(3)' }, 1.2)
      .from($$('[data-intro-fade]'), { autoAlpha: 0, y: 16, stagger: 0.1, duration: 1.1, ease: 'expo.out' }, 0.25)
      .to(count, { v: 86, duration: 2.4, ease: 'power1.out', onUpdate: showCount }, 0.3)
      .fromTo(filmEl, { opacity: 0 }, { opacity: 1, duration: 1.8, ease: 'power2.out' }, 0.55)
      .to(view, { zoom: 1.32, duration: 3.2, ease: 'power2.out', onUpdate: applyZoom }, 0.55);

    var ready = Promise.race([
      Promise.all([posterReady, minTime]),
      new Promise(function (r) { setTimeout(r, 6000); })
    ]);

    var finished = false;
    function finishIntro() {
      if (finished) return;
      finished = true;
      hero.classList.remove('is-intro');
      root.classList.remove('is-intro');
      media.style.clipPath = '';
      media.style.webkitClipPath = '';
      gsap.set(filmEl, { opacity: 1 });
      if (introEl && introEl.parentNode) introEl.parentNode.removeChild(introEl);
      if (archSvg && archSvg.parentNode) archSvg.parentNode.removeChild(archSvg);
      if (lenis) lenis.start();
      if (typeof opts.onDone === 'function') opts.onDone();
    }

    /* ---- Reveal phase: the arch opens onto the Golden City ---- */
    function playIntro() {
      var tl = gsap.timeline();
      loadTl.timeScale(2.5);
      tl.to(count, { v: 100, duration: 0.7, ease: 'power2.out', onUpdate: showCount })
        .to(filmEl, { opacity: 1, duration: 0.4 }, 0)
        .addLabel('expand', '+=0.05')
        .to(arch, { p: 1, duration: 1.85, ease: 'expo.inOut', onUpdate: applyArch }, 'expand')
        .to(view, { zoom: REST, duration: 2.6, ease: 'expo.out', onUpdate: applyZoom }, 'expand+=0.25')
        .to(archSvg, { autoAlpha: 0, duration: 0.9, ease: 'power1.out' }, 'expand+=0.7')
        .to($$('[data-intro-fade]'), { autoAlpha: 0, y: -18, duration: 0.6, stagger: 0.05, ease: 'power2.in' }, 'expand-=0.45')
        .call(finishIntro, null, 'expand+=1.85');
      // Impatient visitors: any scroll or key press speeds the reveal up
      var hurry = function () { tl.timeScale(2.4); };
      ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, hurry, { once: true, passive: true }); });
      return tl;
    }

    // Failsafe: jump straight to the finished hero
    function skipIntro() {
      if (finished) return;
      loadTl.progress(1).kill();
      arch.p = 1;
      if (archSvg) gsap.set(archSvg, { autoAlpha: 0 });
      view.zoom = REST;
      applyZoom();
      finishIntro();
    }

    return { ready: ready, playIntro: playIntro, skipIntro: skipIntro };
  }

  window.RDMHero = { create: create };
})();
