/* =========================================================
   Real Desert Man: cinematic hero (v3)

   1. Royal arch intro. A palace-window arch draws itself in
      gold, photos of Jaisalmer flash inside it while the page
      loads, then the arch opens onto the Jaisalmer Fort film.
   2. Hero film. The fort aerial video and sharp photos, joined
      by WebGL "sand wind" transitions with a golden edge, slow
      camera moves, a soft heat shimmer over the sand and a
      little mouse parallax. Plain cross-wipes without WebGL.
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
  var canvas = $('[data-film-gl]');
  var dustCanvas = $('[data-dust]');
  var introEl = $('[data-intro]');
  var stackLayer = $('[data-stack]');
  var archSvg = $('[data-arch]');
  var uiEl = $('[data-film-ui]');
  var clockEl = $('[data-clock]');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var portraitMQ = window.matchMedia('(max-aspect-ratio: 4/5)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var TRANS = 1.8;          // seconds for one sand-wind transition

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

  var gsap = window.gsap;
  if (!gsap) { hero.classList.remove('is-intro'); document.documentElement.classList.remove('is-intro'); return; }

  /* =======================================================
     Shots
     ======================================================= */
  function Shot(el, i) {
    this.el = el;
    this.i = i;
    this.video = el.querySelector('video');
    this.img = el.querySelector('img');               // a still, or the video's poster
    this.layers = Array.prototype.slice.call(el.querySelectorAll('img, video'));
    this.name = el.getAttribute('data-name') || '';
    // Focal point of the picture; phones get their own portrait photo, so their own point
    var f = ((portraitMQ.matches && el.getAttribute('data-focus-m')) || el.getAttribute('data-focus') || '0.5,0.5').split(',');
    this.focus = [parseFloat(f[0]), 1 - parseFloat(f[1])];   // WebGL's y axis points up
    this.haze = parseFloat(el.getAttribute('data-haze') || '0');
    this.life = parseFloat(el.getAttribute('data-life') || (this.video ? '8' : '6.6'));
    this.kb = { z: 1.1, x: 0, y: 0 };
    this.size = [16, 9];
    this.tex = null;
    this.texKey = '';
    this.loading = null;
    this.loaded = false;
    this.videoReady = false;
    this.frameDirty = true;
  }

  Shot.prototype.load = function () {
    var s = this;
    if (s.loading) return s.loading;
    s.loading = new Promise(function (resolve) {
      var finish = function () { s.loaded = true; resolve(s); };
      var img = s.img;
      if (img) {
        $$('source[data-srcset]', img.parentNode).forEach(function (so) { so.srcset = so.getAttribute('data-srcset'); });
        if (img.getAttribute('data-srcset')) img.srcset = img.getAttribute('data-srcset');
        if (img.getAttribute('data-src')) img.src = img.getAttribute('data-src');
        var decoded = function () { (img.decode ? img.decode() : Promise.resolve()).then(finish, finish); };
        if (img.complete && img.naturalWidth) decoded();
        else {
          img.addEventListener('load', decoded, { once: true });
          img.addEventListener('error', finish, { once: true });
        }
      } else finish();
      if (s.video) s.loadVideo();
    });
    return s.loading;
  };

  Shot.prototype.loadVideo = function () {
    var s = this, v = s.video;
    if (!v || v.getAttribute('src')) return;
    var src = portraitMQ.matches && v.getAttribute('data-src-portrait') ? v.getAttribute('data-src-portrait') : v.getAttribute('data-src');
    v.muted = true;
    v.loop = true;
    v.setAttribute('playsinline', '');
    v.src = src;
    v.load();
    var ready = function () { if (v.readyState >= 2) { s.videoReady = true; s.frameDirty = true; v.classList.add('is-ready'); } };
    v.addEventListener('loadeddata', ready);
    v.addEventListener('playing', ready);
    if ('requestVideoFrameCallback' in v) {
      s.rvfc = true;
      var onFrame = function () { s.frameDirty = true; v.requestVideoFrameCallback(onFrame); };
      v.requestVideoFrameCallback(onFrame);
    }
  };

  Shot.prototype.play = function () {
    if (!this.video || reduceMotion) return;
    this.loadVideo();
    var p = this.video.play();
    if (p && p.catch) p.catch(function () {});
  };
  Shot.prototype.pause = function () { if (this.video) this.video.pause(); };

  var shots = $$('[data-shot]', filmEl).map(function (el, i) { return new Shot(el, i); });
  var n = shots.length;

  /* =======================================================
     WebGL renderer
     ======================================================= */
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'varying vec2 vUv;',
    'uniform sampler2D uA, uB;',
    'uniform vec2 uRes, uSizeA, uSizeB, uFocA, uFocB, uMouse;',
    'uniform vec3 uKbA, uKbB;',
    'uniform float uHazeA, uHazeB, uMix, uTime, uZoom;',
    'float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }',
    'float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }',
    // "object-fit: cover" with a focal point, a camera zoom/pan and mouse parallax
    'vec2 cover(vec2 uv, vec2 size, vec2 foc, vec3 kb){',
    '  float rs = uRes.x / uRes.y, ri = size.x / size.y;',
    '  vec2 s = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);',
    '  s /= kb.x * uZoom;',
    '  vec2 c = clamp(foc + kb.yz + uMouse * 0.35 * (1.0 - s), s * 0.5, 1.0 - s * 0.5);',
    '  return c + (uv - 0.5) * s;',
    '}',
    // heat shimmer over the sand: fine waves that drift upward
    'vec2 haze(vec2 uv, vec2 st, float amt){',
    '  if (amt <= 0.0) return uv;',
    '  float band = smoothstep(0.78, 0.3, st.y) * smoothstep(0.0, 0.12, st.y);',
    '  float nz = noise(vec2(st.x * 7.0, st.y * 48.0 - uTime * 1.2));',
    '  float w = sin(st.y * 260.0 - uTime * 4.6 + nz * 6.2831);',
    '  return uv + vec2(w * 0.00085, (nz - 0.5) * 0.0011) * band * amt;',
    '}',
    'void main(){',
    '  vec2 st = vUv;',
    '  float nz = fbm(st * vec2(2.4, 3.2) + vec2(uTime * 0.07, -uTime * 0.03));',
    '  float d = st.x * 0.74 + (1.0 - st.y) * 0.1 + nz * 0.34 - 0.1;',
    '  float p = uMix * 1.4 - 0.2;',
    '  float t = smoothstep(p - 0.12, p + 0.12, d);',            // 1 = still shot A
    '  float edge = (1.0 - abs(t * 2.0 - 1.0)) * step(0.0001, uMix) * step(uMix, 0.9999);',
    '  vec2 push = vec2(0.055, 0.01) * edge;',
    '  vec2 ua = haze(cover(st + push, uSizeA, uFocA, uKbA), st, uHazeA);',
    '  vec2 ub = haze(cover(st - push, uSizeB, uFocB, uKbB), st, uHazeB);',
    '  vec3 col = mix(texture2D(uB, ub).rgb, texture2D(uA, ua).rgb, t);',
    // the edge of the sweep catches the light like blowing sand
    '  float sparkle = step(0.986, hash(floor(st * uRes / 2.0) + floor(uTime * 20.0))) * edge;',
    '  col += vec3(1.0, 0.77, 0.43) * (pow(edge, 2.2) * 0.45 + sparkle * 0.7);',
    '  vec2 q = (st - 0.5) * vec2(uRes.x / uRes.y, 1.0);',
    '  col *= 1.0 - smoothstep(0.42, 1.3, length(q)) * 0.4;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');
  var VERT = 'attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }';

  var gl = null, U = {}, blankTex = null, glOn = false;
  var cw = 0, ch = 0, sizeDirty = true;
  var view = { zoom: 1 };       // extra camera zoom used by the intro
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  function initGL() {
    // Pages opened straight from disk (file://) may not hand local images to WebGL
    if (!canvas || reduceMotion || location.protocol === 'file:') return false;
    try {
      gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }) ||
           canvas.getContext('experimental-webgl');
    } catch (e) { gl = null; }
    if (!gl) return false;
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uA', 'uB', 'uRes', 'uSizeA', 'uSizeB', 'uFocA', 'uFocB', 'uMouse', 'uKbA', 'uKbB', 'uHazeA', 'uHazeB', 'uMix', 'uTime', 'uZoom']
      .forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
    gl.uniform1i(U.uA, 0);
    gl.uniform1i(U.uB, 1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    blankTex = makeTex();
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); disableGL(); });
    return true;
  }

  function makeTex() {
    var t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([18, 15, 30, 255]));
    return t;
  }

  function upload(s, src, w, h, key) {
    try {
      gl.bindTexture(gl.TEXTURE_2D, s.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      s.size = [w, h];
      s.texKey = key;
    } catch (e) {
      // The browser refused the picture (security rules): use the plain version instead
      if (e && e.name === 'SecurityError') disableGL();
    }
  }

  // Switch to the plain (non-WebGL) film, keeping the current shot on screen
  function disableGL() {
    if (!glOn) return;
    glOn = false;
    filmEl.classList.remove('is-gl');
    shots.forEach(function (s, k) { s.el.classList.toggle('is-active', k === cur); s.el.classList.remove('is-next'); });
    applyDomKb(shots[cur]);
    if (view.zoom !== 1) gsap.set(filmEl, { scale: view.zoom });
  }

  // Keep a shot's texture in step with its video frame or image
  function syncTex(s) {
    if (!s.tex) s.tex = makeTex();
    var v = s.video;
    if (v && s.videoReady && v.readyState >= 2 && v.videoWidth) {
      if (s.frameDirty || !s.rvfc || s.texKey !== 'video') {
        upload(s, v, v.videoWidth, v.videoHeight, 'video');
        s.frameDirty = false;
      }
      return;
    }
    var img = s.img;
    if (img && img.complete && img.naturalWidth) {
      var key = img.currentSrc || img.src;
      if (s.texKey !== key) upload(s, img, img.naturalWidth, img.naturalHeight, key);
    }
  }

  function resizeGL() {
    if (!sizeDirty) return;
    sizeDirty = false;
    var dpr = Math.min(window.devicePixelRatio || 1, finePointer ? 2 : 1.6);
    cw = Math.max(2, Math.round(filmEl.clientWidth * dpr));
    ch = Math.max(2, Math.round(filmEl.clientHeight * dpr));
    canvas.width = cw;
    canvas.height = ch;
    gl.viewport(0, 0, cw, ch);
  }

  /* =======================================================
     Film: which shot is on screen, transitions, chapters
     ======================================================= */
  var cur = 0, nxt = 0, mix = { v: 0 };
  var busy = false, started = false, visible = true, pageVisible = !document.hidden;
  var timers = [], nextCall = null;

  function track(t) { timers.push(t); return t; }
  function untrack(t) { if (!t) return; t.kill(); timers = timers.filter(function (x) { return x !== t; }); }
  function prune() { timers = timers.filter(function (t) { return t.progress() < 1; }); }
  function pauseFilm() { prune(); timers.forEach(function (t) { t.pause(); }); shots.forEach(function (s) { s.pause(); }); }
  function resumeFilm() {
    if (!started) return;
    timers.forEach(function (t) { t.resume(); });
    shots[cur].play();
    if (busy && shots[nxt] !== shots[cur]) shots[nxt].play();
  }

  function kenBurns(s) {
    var dir = s.i % 2 ? 1 : -1;
    var zIn = s.i % 3 !== 1;   // most shots ease out from close up, every third pushes in
    var z0 = s.video ? 1.12 : (zIn ? 1.2 : 1.06);
    var z1 = s.video ? 1.04 : (zIn ? 1.06 : 1.18);
    s.kb.z = z0; s.kb.x = 0.018 * dir; s.kb.y = 0.008;
    return track(gsap.to(s.kb, {
      z: z1, x: -0.012 * dir, y: -0.006, duration: s.life + TRANS + 1, ease: 'none',
      onUpdate: function () { if (!glOn) applyDomKb(s); }
    }));
  }
  function applyDomKb(s) {
    var tf = 'scale(' + s.kb.z.toFixed(4) + ') translate(' + (-s.kb.x * 100).toFixed(3) + '%,' + (s.kb.y * 100).toFixed(3) + '%)';
    s.layers.forEach(function (l) { l.style.transform = tf; });
  }

  function schedule(delay) {
    untrack(nextCall);
    prune();
    nextCall = track(gsap.delayedCall(Math.max(1.2, delay), function () { goTo((cur + 1) % n); }));
  }

  function goTo(j, fast) {
    if (busy || j === cur || reduceMotion) return;
    var A = shots[cur], B = shots[j];
    if (!B.loaded) {   // not downloaded yet: wait a moment, or skip it
      B.load();
      untrack(nextCall);
      nextCall = track(gsap.delayedCall(0.6, function () { goTo(B.loaded ? j : (j + 1) % n); }));
      return;
    }
    busy = true;
    untrack(nextCall);
    nxt = j;
    B.play();
    kenBurns(B);
    shots[(j + 1) % n].load();
    setChapter(j);
    var d = fast ? 1.25 : TRANS;
    var done = function () {
      if (A !== B) A.pause();
      cur = j; nxt = j; mix.v = 0; busy = false;
      if (!glOn) {   // WebGL may have switched off during this change
        shots.forEach(function (s, k) { s.el.classList.toggle('is-active', k === j); s.el.classList.remove('is-next'); });
      }
      schedule(B.life - TRANS);
    };
    if (glOn) {
      mix.v = 0;
      track(gsap.to(mix, { v: 1, duration: d, ease: 'power2.inOut', onComplete: done }));
    } else {
      B.el.classList.add('is-next');
      applyDomKb(B);
      track(gsap.fromTo(B.el, { clipPath: 'inset(0% 0% 0% 100%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: d, ease: 'expo.inOut',
        onComplete: function () {
          A.el.classList.remove('is-active');
          B.el.classList.remove('is-next');
          B.el.classList.add('is-active');
          gsap.set(B.el, { clearProps: 'clipPath' });
          done();
        }
      }));
    }
  }

  // Chapter bars and caption
  var capNum = null, capName = null;
  function buildUI() {
    if (!uiEl) return;
    var cap = document.createElement('p');
    cap.className = 'film__caption';
    cap.setAttribute('aria-live', 'polite');
    cap.innerHTML = '<span class="film__num" data-film-num></span><span class="film__name-wrap"><span class="film__name" data-film-name></span></span>';
    var ol = document.createElement('ol');
    ol.className = 'film__chapters';
    shots.forEach(function (s, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'film__chap';
      b.setAttribute('aria-label', 'Show ' + s.name);
      b.innerHTML = '<i></i>';
      b.addEventListener('click', function () {
        if (i === cur || busy) return;
        if (reduceMotion) { showStatic(i); return; }
        goTo(i, true);
      });
      li.appendChild(b);
      ol.appendChild(li);
      s.bar = b.querySelector('i');
      s.chap = b;
    });
    uiEl.appendChild(cap);
    uiEl.appendChild(ol);
    capNum = $('[data-film-num]', uiEl);
    capName = $('[data-film-name]', uiEl);
  }
  var barTween = null;
  function setChapter(i, first) {
    if (!uiEl) return;
    var s = shots[i];
    shots.forEach(function (o, k) {
      o.chap.classList.toggle('is-active', k === i);
      o.chap.setAttribute('aria-current', k === i ? 'true' : 'false');
      if (k !== i) gsap.set(o.bar, { scaleX: k < i ? 1 : 0 });
    });
    untrack(barTween);
    barTween = null;
    if (reduceMotion) gsap.set(s.bar, { scaleX: 1 });
    else if (first) gsap.set(s.bar, { scaleX: 0 });
    else barTween = track(gsap.fromTo(s.bar, { scaleX: 0 }, { scaleX: 1, duration: s.life, ease: 'none' }));
    capNum.textContent = (i < 9 ? '0' : '') + (i + 1);
    capName.textContent = s.name;
    if (!first && !reduceMotion) gsap.fromTo(capName, { yPercent: 105 }, { yPercent: 0, duration: 1.1, ease: 'expo.out' });
  }

  // Reduced motion: chapters simply swap the picture
  function showStatic(i) {
    shots.forEach(function (s, k) { s.el.classList.toggle('is-active', k === i); });
    shots[i].load();
    cur = i;
    setChapter(i);
  }

  /* =======================================================
     Render loop (WebGL + golden dust)
     ======================================================= */
  function render(time) {
    if (!visible || !pageVisible) return;
    if (glOn) {
      resizeGL();
      var A = shots[cur], B = shots[nxt] || A;
      syncTex(A);
      if (B !== A) syncTex(B);
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, A.tex || blankTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, (B !== A ? B.tex : A.tex) || blankTex);
      gl.uniform2f(U.uRes, cw, ch);
      gl.uniform2f(U.uSizeA, A.size[0], A.size[1]);
      gl.uniform2f(U.uSizeB, B.size[0], B.size[1]);
      gl.uniform2f(U.uFocA, A.focus[0], A.focus[1]);
      gl.uniform2f(U.uFocB, B.focus[0], B.focus[1]);
      gl.uniform3f(U.uKbA, A.kb.z, A.kb.x, A.kb.y);
      gl.uniform3f(U.uKbB, B.kb.z, B.kb.x, B.kb.y);
      gl.uniform1f(U.uHazeA, A.haze);
      gl.uniform1f(U.uHazeB, B.haze);
      gl.uniform1f(U.uMix, B === A ? 0 : mix.v);
      gl.uniform1f(U.uTime, time % 1000);
      gl.uniform1f(U.uZoom, view.zoom);
      gl.uniform2f(U.uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    if (dust) dust(busy ? Math.sin(mix.v * Math.PI) : 0);
  }

  // Golden dust drifting across the hero; a gust blows during transitions
  var dust = null;
  function initDust() {
    if (!dustCanvas || reduceMotion) return;
    var ctx = dustCanvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, parts = [], count = finePointer ? 70 : 34;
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
      p.r = 2 + Math.random() * 5;
      p.vx = 0.05 + Math.random() * 0.3;
      p.vy = -(0.08 + Math.random() * 0.32);
      p.a = 0.12 + Math.random() * 0.45;
      p.t = Math.random() * 6.28;
    }
    size();
    for (var i = 0; i < count; i++) { parts.push({}); spawn(parts[i], true); }
    window.addEventListener('resize', size);
    var gustX = 0;
    dust = function (gust) {
      gustX += (gust * 5 - gustX) * 0.06;
      ctx.clearRect(0, 0, W, H);
      for (var k = 0; k < parts.length; k++) {
        var p = parts[k];
        p.x += p.vx + gustX * (0.4 + p.r / 7);
        p.y += p.vy;
        p.t += 0.025;
        if (p.y < -12 || p.x > W + 12) { spawn(p, false); if (gustX > 0.5) { p.x = -10; p.y = Math.random() * H; } }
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
    var useIntro = !reduceMotion && !!introEl && !!media;
    var root = document.documentElement;

    shots.forEach(function (s) { if (s.el.classList.contains('is-active')) cur = nxt = s.i; });
    buildUI();
    setChapter(cur, true);

    glOn = initGL();
    if (glOn) filmEl.classList.add('is-gl');
    initDust();

    window.addEventListener('resize', function () {
      sizeDirty = true;
      if (geo && arch.p < 1 && useIntro) { measureArch(); applyArch(); }
    });
    if (finePointer && !reduceMotion) {
      window.addEventListener('pointermove', function (e) {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var v = en[0].isIntersecting;
        if (v === visible) return;
        visible = v;
        if (v && pageVisible) resumeFilm(); else pauseFilm();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () {
      pageVisible = !document.hidden;
      if (pageVisible && visible) resumeFilm(); else pauseFilm();
    });
    gsap.ticker.add(render);

    // First shot (the fort film) loads straight away, the next one right after
    var first = shots[cur];
    var firstReady = first.load();
    first.loadVideo();
    firstReady.then(function () { if (shots[(cur + 1) % n]) shots[(cur + 1) % n].load(); });

    if (!useIntro) {
      hero.classList.remove('is-intro');
      root.classList.remove('is-intro');
      if (reduceMotion) {
        shots.forEach(function (s, k) { s.el.classList.toggle('is-active', k === cur); });
        return { ready: firstReady, playIntro: function () { return gsap.timeline(); }, skipIntro: function () {} };
      }
    }

    /* ---- Loading phase: arch draws, Jaisalmer flashes, counter climbs ---- */
    var count = { v: 0 };
    var countEl = $('[data-intro-count]');
    var showCount = function () { if (countEl) countEl.textContent = Math.round(count.v); };
    var loadTl = gsap.timeline();
    var minTime = new Promise(function (r) { setTimeout(r, 2900); });

    if (useIntro) {
      root.classList.add('is-intro');
      if (lenis) lenis.stop();
      outerPath = $('[data-arch-outer]');
      innerPath = $('[data-arch-inner]');
      finial = $('[data-arch-finial]');
      measureArch();
      view.zoom = 1.32;
      applyArch();
      if (!glOn) gsap.set(filmEl, { scale: 1.32 });

      var lines = [outerPath, innerPath].filter(Boolean);
      lines.forEach(function (l) {
        var len = l.getTotalLength ? l.getTotalLength() : 2000;
        l.style.strokeDasharray = len;
        l.style.strokeDashoffset = len;
      });
      loadTl.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.15 }, 0.1)
        .from(finial, { scale: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(3)' }, 1.2)
        .from($$('[data-intro-fade]'), { autoAlpha: 0, y: 16, stagger: 0.1, duration: 1.1, ease: 'expo.out' }, 0.25)
        .to(count, { v: 86, duration: 2.7, ease: 'power1.out', onUpdate: showCount }, 0.3);
      $$('img', stackLayer).forEach(function (img, i) {
        loadTl.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.35 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.85, ease: 'expo.out' }, 0.5 + i * 0.42);
      });
    }

    var ready = Promise.race([
      Promise.all([firstReady, minTime]),
      new Promise(function (r) { setTimeout(r, 6000); })
    ]);

    function finishIntro() {
      started = true;
      hero.classList.remove('is-intro');
      root.classList.remove('is-intro');
      media.style.clipPath = '';
      media.style.webkitClipPath = '';
      if (introEl && introEl.parentNode) introEl.parentNode.removeChild(introEl);
      if (stackLayer && stackLayer.parentNode) stackLayer.parentNode.removeChild(stackLayer);
      if (archSvg && archSvg.parentNode) archSvg.parentNode.removeChild(archSvg);
      view.zoom = 1;
      if (!glOn) gsap.set(filmEl, { clearProps: 'transform' });
      if (lenis) lenis.start();
      // Let the fort film run its course before the first transition
      var s = shots[cur];
      var left = s.life - TRANS;
      if (s.video && s.video.duration && isFinite(s.video.duration)) left = Math.max(2.5, s.video.duration - s.video.currentTime - TRANS - 0.3);
      if (!reduceMotion) schedule(left);
      if (typeof opts.onDone === 'function') opts.onDone();
    }

    function startFirst() {
      var s = shots[cur];
      s.play();
      kenBurns(s);
      if (!glOn) applyDomKb(s);
      untrack(barTween);
      if (!reduceMotion && uiEl) barTween = track(gsap.fromTo(s.bar, { scaleX: 0 }, { scaleX: 1, duration: s.life + 2, ease: 'none' }));
    }

    /* ---- Reveal phase: the arch opens onto the fort ---- */
    function playIntro() {
      var tl = gsap.timeline();
      if (!useIntro) { startFirst(); tl.addLabel('expand', 0).call(finishIntro, null, 0.01); return tl; }
      loadTl.timeScale(2.5);
      tl.to(count, { v: 100, duration: 0.7, ease: 'power2.out', onUpdate: showCount })
        .call(startFirst)
        .to(stackLayer, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.95, ease: 'expo.inOut' }, '+=0.05')
        .addLabel('expand', '-=0.3')
        .to(arch, { p: 1, duration: 1.85, ease: 'expo.inOut', onUpdate: applyArch }, 'expand')
        .to(view, {
          zoom: 1, duration: 2.6, ease: 'expo.out',
          onUpdate: function () { if (!glOn) gsap.set(filmEl, { scale: view.zoom }); }
        }, 'expand+=0.25')
        .to(archSvg, { autoAlpha: 0, duration: 0.9, ease: 'power1.out' }, 'expand+=0.7')
        .to($$('[data-intro-fade]'), { autoAlpha: 0, y: -18, duration: 0.6, stagger: 0.05, ease: 'power2.in' }, 'expand-=0.45')
        .call(finishIntro, null, 'expand+=1.85');
      // Impatient visitors: any scroll or key press speeds the reveal up
      var hurry = function () { tl.timeScale(2.4); };
      ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, hurry, { once: true, passive: true }); });
      return tl;
    }

    // Failsafe or reduced motion: jump straight to the finished hero
    function skipIntro() {
      if (started) return;
      loadTl.progress(1).kill();
      arch.p = 1;
      if (archSvg) gsap.set(archSvg, { autoAlpha: 0 });
      startFirst();
      finishIntro();
    }

    return { ready: ready, playIntro: playIntro, skipIntro: skipIntro };
  }

  window.RDMHero = { create: create };
})();
