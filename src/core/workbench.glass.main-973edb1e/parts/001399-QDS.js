function QDS(t) {
  const e = gCp(45),
    {
      videoUrl: n,
      isActive: i,
      loop: r,
      onError: s,
      title: o
    } = t,
    a = qMa(null),
    [l, c] = Ubi(0),
    [u, d] = Ubi(0),
    [h, p] = Ubi(!1),
    [f, g] = Ubi(1),
    [_, b] = Ubi(hka),
    y = qMa(null),
    S = qMa(0);
  let k;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = me => {
    S.current = me, d(me);
  }, e[0] = k) : k = e[0];
  const w = k;
  let T;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (T = me => {
    (!(y.current?.(me) ?? !1) || Math.abs(me - S.current) >= 1) && w(me);
  }, e[1] = T) : T = e[1];
  const I = T;
  let A;
  e[2] !== f ? (A = () => {
    const me = a.current;
    me && (c(me.duration), w(me.currentTime), me.playbackRate = f);
  }, e[2] = f, e[3] = A) : A = e[3];
  const P = A;
  let M;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    const me = a.current;
    me && I(me.currentTime);
  }, e[4] = M) : M = e[4];
  const N = M;
  let O;
  e[5] !== i ? (O = () => {
    const me = a.current;
    !me || !i || (me.paused ? (me.ended && (me.currentTime = 0, w(0)), me.play().catch(() => {
      p(!me.paused);
    })) : me.pause());
  }, e[5] = i, e[6] = O) : O = e[6];
  const U = O;
  let j;
  e[7] !== l ? (j = me => {
    const fe = a.current;
    if (!fe) return;
    const be = Math.min(Math.max(me, 0), l);
    fe.currentTime = be, w(be);
  }, e[7] = l, e[8] = j) : j = e[8];
  const $ = j;
  let H;
  e[9] !== _ ? (H = () => {
    pka(!_), b(!_);
  }, e[9] = _, e[10] = H) : H = e[10];
  const W = H;
  let z;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (z = me => {
    g(me), a.current && (a.current.playbackRate = me);
  }, e[11] = z) : z = e[11];
  const K = z;
  let G;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (G = () => {
    a.current && w(a.current.currentTime), p(!0);
  }, e[12] = G) : G = e[12];
  const Y = G;
  let Q;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (Q = () => {
    a.current && w(a.current.currentTime), p(!1);
  }, e[13] = Q) : Q = e[13];
  const X = Q;
  let ee, te;
  e[14] !== i ? (ee = () => {
    i || a.current?.pause();
  }, te = [i], e[14] = i, e[15] = ee, e[16] = te) : (ee = e[15], te = e[16]), zMa(ee, te);
  let ie, re;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (ie = () => {
    const me = a.current;
    return () => me?.pause();
  }, re = [], e[17] = ie, e[18] = re) : (ie = e[17], re = e[18]), zMa(ie, re);
  let se, oe;
  e[19] !== h ? (se = () => {
    if (!h) return;
    let me;
    const fe = () => {
      a.current && I(a.current.currentTime), me = window.requestAnimationFrame(fe);
    };
    return me = window.requestAnimationFrame(fe), () => {
      me !== void 0 && window.cancelAnimationFrame(me);
    };
  }, oe = [h, I], e[19] = h, e[20] = se, e[21] = oe) : (se = e[20], oe = e[21]), zMa(se, oe);
  const le = o ?? "Video player";
  let ce;
  e[22] !== P || e[23] !== _ || e[24] !== r || e[25] !== s || e[26] !== n ? (ce = Bbi("video", {
    loop: r,
    muted: _,
    onEnded: X,
    onError: s,
    onLoadedMetadata: P,
    onPause: X,
    onPlay: Y,
    onTimeUpdate: N,
    playsInline: !0,
    preload: "metadata",
    ref: a,
    src: n,
    className: "ui-1lliihq ui-193iq5w ui-mz0i5r ui-14atkfc ui-t7dq6l ui-ack27t ui-8x9d4c ui-19kjcj4"
  }), e[22] = P, e[23] = _, e[24] = r, e[25] = s, e[26] = n, e[27] = ce) : ce = e[27];
  const ae = h ? "Pause video" : "Play video";
  let de;
  e[28] !== U || e[29] !== ae ? (de = Bbi("button", {
    "aria-label": ae,
    onClick: U,
    type: "button",
    className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-jbqb8w ui-1ypdohk"
  }), e[28] = U, e[29] = ae, e[30] = de) : de = e[30];
  let ue;
  e[31] !== u || e[32] !== l || e[33] !== U || e[34] !== $ || e[35] !== W || e[36] !== _ || e[37] !== h || e[38] !== f ? (ue = Bbi("div", {
    className: "ui-10l6tqk ui-10a8y8t ui-47corl",
    children: Bbi(dBr, {
      currentTime: u,
      duration: l,
      frameWriterRef: y,
      isPlaying: h,
      isVisible: !0,
      onPlayPause: U,
      onSeek: $,
      onSpeedChange: K,
      isMuted: _,
      onToggleMute: W,
      playbackSpeed: f
    })
  }), e[31] = u, e[32] = l, e[33] = U, e[34] = $, e[35] = W, e[36] = _, e[37] = h, e[38] = f, e[39] = ue) : ue = e[39];
  let pe;
  return e[40] !== le || e[41] !== ce || e[42] !== de || e[43] !== ue ? (pe = YDS("section", {
    "aria-label": le,
    "data-component": "inline-video-viewer",
    className: "ui-1n2onr6 ui-1rg5ohu ui-193iq5w ui-mz0i5r ui-l5c6n8 ui-b3r6kr ui-1m7fhj7 ui-42x0ya ui-14ju556",
    children: [ce, de, ue]
  }), e[40] = le, e[41] = ce, e[42] = de, e[43] = ue, e[44] = pe) : pe = e[44], pe;
}
var VMa,
  ZDS = L({
    "InlineVideoViewer.js"() {
      "use strict";

      E(), dka(), fka(), VMa = XDS(function (e) {
        const n = gCp(6),
          {
            videoUrl: i,
            isActive: r,
            loop: s,
            onError: o,
            title: a
          } = e,
          l = r === void 0 ? !0 : r,
          c = s === void 0 ? !1 : s;
        let u;
        return n[0] !== l || n[1] !== c || n[2] !== o || n[3] !== a || n[4] !== i ? (u = Bbi(QDS, {
          isActive: l,
          loop: c,
          onError: o,
          title: a,
          videoUrl: i
        }, i), n[0] = l, n[1] = c, n[2] = o, n[3] = a, n[4] = i, n[5] = u) : u = n[5], u;
      });
    }
  });
function KMa(t) {
  return Math.round(t * 114 / 100);
}
function vCp(t) {
  return Math.round(t * 100 / 114);
}
var _Cp,
  bCp,
  lWr,
  YMa,
  yCp = L({
    "GlassLiquidMetalLogo.types.js"() {
      "use strict";

      E(), _Cp = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg width="100" height="114" viewBox="0 0 100 114" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M98.0053 26.9829L52.3674 0.634708C50.9019 -0.211569 49.0937 -0.211569 47.6282 0.634708L1.99248 26.9829C0.760534 27.6942 -6.10352e-05 29.0096 -6.10352e-05 30.4344V83.5656C-6.10352e-05 84.9882 0.760534 86.3058 1.99248 87.0171L47.6303 113.365C49.0958 114.212 50.9041 114.212 52.3696 113.365L98.0074 87.0171C99.2393 86.3058 99.9999 84.9904 99.9999 83.5656V30.4344C99.9999 29.0118 99.2372 27.6942 98.0053 26.9829ZM95.1386 32.564L51.0819 108.87C50.7841 109.385 49.9978 109.175 49.9978 108.579V58.6144C49.9978 57.616 49.4643 56.6926 48.5987 56.1912L5.32839 31.21C4.81418 30.9122 5.02415 30.1259 5.61977 30.1259H93.7331C94.9843 30.1259 95.7642 31.4799 95.1386 32.564Z" fill="white" fill-opacity="0.2"/></svg>')}`, bCp = "#00000000", lWr = 260, YMa = KMa(lWr);
    }
  }),
  SCp,
  JDS = L({
    "vertex-shader.js"() {
      E(), SCp = `#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`;
    }
  });
function kCp(t, e, n) {
  const i = t.createShader(e);
  return i ? (t.shaderSource(i, n), t.compileShader(i), t.getShaderParameter(i, t.COMPILE_STATUS) ? i : (console.error("An error occurred compiling the shaders: " + t.getShaderInfoLog(i)), t.deleteShader(i), null)) : null;
}
function e3S(t, e, n) {
  const i = t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.MEDIUM_FLOAT),
    r = i ? i.precision : null;
  r && r < 23 && (e = e.replace(/precision\s+(lowp|mediump)\s+float;/g, "precision highp float;"), n = n.replace(/precision\s+(lowp|mediump)\s+float/g, "precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g, "$1 highp $3"));
  const s = kCp(t, t.VERTEX_SHADER, e),
    o = kCp(t, t.FRAGMENT_SHADER, n);
  if (!s || !o) return null;
  const a = t.createProgram();
  return a ? (t.attachShader(a, s), t.attachShader(a, o), t.linkProgram(a), t.getProgramParameter(a, t.LINK_STATUS) ? (t.detachShader(a, s), t.detachShader(a, o), t.deleteShader(s), t.deleteShader(o), a) : (console.error("Unable to initialize the shader program: " + t.getProgramInfoLog(a)), t.deleteProgram(a), t.deleteShader(s), t.deleteShader(o), null)) : null;
}
function t3S() {
  const t = navigator.userAgent.toLowerCase();
  return t.includes("safari") && !t.includes("chrome") && !t.includes("android");
}
function n3S(t) {
  const e = visualViewport?.scale ?? 1,
    n = visualViewport?.width ?? window.innerWidth,
    i = window.innerWidth - t.documentElement.clientWidth,
    r = e * n + i,
    s = outerWidth / r,
    o = Math.round(100 * s);
  return o % 5 === 0 ? o / 100 : o === 33 ? 1 / 3 : o === 67 ? 2 / 3 : o === 133 ? 4 / 3 : s;
}
var wCp,
  CCp,
  ck,
  XMa,
  TCp,
  ECp,
  i3S = L({
    "shader-mount.js"() {
      E(), qyn(), JDS(), wCp = Object.defineProperty, CCp = (t, e, n) => e in t ? wCp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, ck = (t, e, n) => CCp(t, typeof e != "symbol" ? e + "" : e, n), XMa = 1920 * 1080 * 4, TCp = class {
        constructor(t, e, n, i, r = 0, s = 0, o = 2, a = XMa, l = []) {
          if (ck(this, "parentElement"), ck(this, "canvasElement"), ck(this, "gl"), ck(this, "program", null), ck(this, "uniformLocations", {}), ck(this, "fragmentShader"), ck(this, "rafId", null), ck(this, "lastRenderTime", 0), ck(this, "currentFrame", 0), ck(this, "speed", 0), ck(this, "currentSpeed", 0), ck(this, "providedUniforms"), ck(this, "mipmaps", []), ck(this, "hasBeenDisposed", !1), ck(this, "resolutionChanged", !0), ck(this, "textures", new Map()), ck(this, "minPixelRatio"), ck(this, "maxPixelCount"), ck(this, "isSafari", t3S()), ck(this, "uniformCache", {}), ck(this, "textureUnitMap", new Map()), ck(this, "ownerDocument"), ck(this, "initProgram", () => {
            const d = e3S(this.gl, SCp, this.fragmentShader);
            d && (this.program = d);
          }), ck(this, "setupPositionAttribute", () => {
            const d = this.gl.getAttribLocation(this.program, "a_position"),
              h = this.gl.createBuffer();
            this.gl.bindBuffer(this.gl.ARRAY_BUFFER, h);
            const p = [-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1];
            this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array(p), this.gl.STATIC_DRAW), this.gl.enableVertexAttribArray(d), this.gl.vertexAttribPointer(d, 2, this.gl.FLOAT, !1, 0, 0);
          }), ck(this, "setupUniforms", () => {
            const d = {
              u_time: this.gl.getUniformLocation(this.program, "u_time"),
              u_pixelRatio: this.gl.getUniformLocation(this.program, "u_pixelRatio"),
              u_resolution: this.gl.getUniformLocation(this.program, "u_resolution")
            };
            Object.entries(this.providedUniforms).forEach(([h, p]) => {
              if (d[h] = this.gl.getUniformLocation(this.program, h), p instanceof HTMLImageElement) {
                const f = `${h}AspectRatio`;
                d[f] = this.gl.getUniformLocation(this.program, f);
              }
            }), this.uniformLocations = d;
          }), ck(this, "renderScale", 1), ck(this, "parentWidth", 0), ck(this, "parentHeight", 0), ck(this, "parentDevicePixelWidth", 0), ck(this, "parentDevicePixelHeight", 0), ck(this, "devicePixelsSupported", !1), ck(this, "resizeObserver", null), ck(this, "setupResizeObserver", () => {
            this.resizeObserver = new ResizeObserver(([d]) => {
              if (d?.borderBoxSize[0]) {
                const h = d.devicePixelContentBoxSize?.[0];
                h !== void 0 && (this.devicePixelsSupported = !0, this.parentDevicePixelWidth = h.inlineSize, this.parentDevicePixelHeight = h.blockSize), this.parentWidth = d.borderBoxSize[0].inlineSize, this.parentHeight = d.borderBoxSize[0].blockSize;
              }
              this.handleResize();
            }), this.resizeObserver.observe(this.parentElement);
          }), ck(this, "handleVisualViewportChange", () => {
            this.resizeObserver?.disconnect(), this.setupResizeObserver();
          }), ck(this, "handleResize", () => {
            let d = 0,
              h = 0;
            const p = Math.max(1, window.devicePixelRatio),
              f = visualViewport?.scale ?? 1;
            if (this.devicePixelsSupported) {
              const k = Math.max(1, this.minPixelRatio / p);
              d = this.parentDevicePixelWidth * k * f, h = this.parentDevicePixelHeight * k * f;
            } else {
              let k = Math.max(p, this.minPixelRatio) * f;
              if (this.isSafari) {
                const w = n3S(this.ownerDocument);
                k *= Math.max(1, w);
              }
              d = Math.round(this.parentWidth) * k, h = Math.round(this.parentHeight) * k;
            }
            const g = Math.sqrt(this.maxPixelCount) / Math.sqrt(d * h),
              _ = Math.min(1, g),
              b = Math.round(d * _),
              y = Math.round(h * _),
              S = b / Math.round(this.parentWidth);
            (this.canvasElement.width !== b || this.canvasElement.height !== y || this.renderScale !== S) && (this.renderScale = S, this.canvasElement.width = b, this.canvasElement.height = y, this.resolutionChanged = !0, this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height), this.render(performance.now()));
          }), ck(this, "render", d => {
            if (this.hasBeenDisposed) return;
            if (this.program === null) {
              console.warn("Tried to render before program or gl was initialized");
              return;
            }
            const h = d - this.lastRenderTime;
            this.lastRenderTime = d, this.currentSpeed !== 0 && (this.currentFrame += h * this.currentSpeed), this.gl.clear(this.gl.COLOR_BUFFER_BIT), this.gl.useProgram(this.program), this.gl.uniform1f(this.uniformLocations.u_time, this.currentFrame * .001), this.resolutionChanged && (this.gl.uniform2f(this.uniformLocations.u_resolution, this.gl.canvas.width, this.gl.canvas.height), this.gl.uniform1f(this.uniformLocations.u_pixelRatio, this.renderScale), this.resolutionChanged = !1), this.gl.drawArrays(this.gl.TRIANGLES, 0, 6), this.currentSpeed !== 0 ? this.requestRender() : this.rafId = null;
          }), ck(this, "requestRender", () => {
            this.rafId !== null && cancelAnimationFrame(this.rafId), this.rafId = requestAnimationFrame(this.render);
          }), ck(this, "setTextureUniform", (d, h) => {
            if (!h.complete || h.naturalWidth === 0) throw new Error(`Paper Shaders: image for uniform ${d} must be fully loaded`);
            const p = this.textures.get(d);
            p && this.gl.deleteTexture(p), this.textureUnitMap.has(d) || this.textureUnitMap.set(d, this.textureUnitMap.size);
            const f = this.textureUnitMap.get(d);
            this.gl.activeTexture(this.gl.TEXTURE0 + f);
            const g = this.gl.createTexture();
            this.gl.bindTexture(this.gl.TEXTURE_2D, g), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR), this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, h), this.mipmaps.includes(d) && (this.gl.generateMipmap(this.gl.TEXTURE_2D), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR_MIPMAP_LINEAR));
            const _ = this.gl.getError();
            if (_ !== this.gl.NO_ERROR || g === null) {
              console.error("Paper Shaders: WebGL error when uploading texture:", _);
              return;
            }
            this.textures.set(d, g);
            const b = this.uniformLocations[d];
            if (b) {
              this.gl.uniform1i(b, f);
              const y = `${d}AspectRatio`,
                S = this.uniformLocations[y];
              if (S) {
                const k = h.naturalWidth / h.naturalHeight;
                this.gl.uniform1f(S, k);
              }
            }
          }), ck(this, "areUniformValuesEqual", (d, h) => d === h ? !0 : Array.isArray(d) && Array.isArray(h) && d.length === h.length ? d.every((p, f) => this.areUniformValuesEqual(p, h[f])) : !1), ck(this, "setUniformValues", d => {
            this.gl.useProgram(this.program), Object.entries(d).forEach(([h, p]) => {
              let f = p;
              if (p instanceof HTMLImageElement && (f = `${p.src.slice(0, 200)}|${p.naturalWidth}x${p.naturalHeight}`), this.areUniformValuesEqual(this.uniformCache[h], f)) return;
              this.uniformCache[h] = f;
              const g = this.uniformLocations[h];
              if (!g) {
                console.warn(`Uniform location for ${h} not found`);
                return;
              }
              if (p instanceof HTMLImageElement) this.setTextureUniform(h, p);else if (Array.isArray(p)) {
                let _ = null,
                  b = null;
                if (p[0] !== void 0 && Array.isArray(p[0])) {
                  const y = p[0].length;
                  if (p.every(S => S.length === y)) _ = p.flat(), b = y;else {
                    console.warn(`All child arrays must be the same length for ${h}`);
                    return;
                  }
                } else _ = p, b = _.length;
                switch (b) {
                  case 2:
                    this.gl.uniform2fv(g, _);
                    break;
                  case 3:
                    this.gl.uniform3fv(g, _);
                    break;
                  case 4:
                    this.gl.uniform4fv(g, _);
                    break;
                  case 9:
                    this.gl.uniformMatrix3fv(g, !1, _);
                    break;
                  case 16:
                    this.gl.uniformMatrix4fv(g, !1, _);
                    break;
                  default:
                    console.warn(`Unsupported uniform array length: ${b}`);
                }
              } else typeof p == "number" ? this.gl.uniform1f(g, p) : typeof p == "boolean" ? this.gl.uniform1i(g, p ? 1 : 0) : console.warn(`Unsupported uniform type for ${h}: ${typeof p}`);
            });
          }), ck(this, "getCurrentFrame", () => this.currentFrame), ck(this, "setFrame", d => {
            this.currentFrame = d, this.lastRenderTime = performance.now(), this.render(performance.now());
          }), ck(this, "setSpeed", (d = 1) => {
            this.speed = d, this.setCurrentSpeed(this.ownerDocument.hidden ? 0 : d);
          }), ck(this, "setCurrentSpeed", d => {
            this.currentSpeed = d, this.rafId === null && d !== 0 && (this.lastRenderTime = performance.now(), this.rafId = requestAnimationFrame(this.render)), this.rafId !== null && d === 0 && (cancelAnimationFrame(this.rafId), this.rafId = null);
          }), ck(this, "setMaxPixelCount", (d = XMa) => {
            this.maxPixelCount = d, this.handleResize();
          }), ck(this, "setMinPixelRatio", (d = 2) => {
            this.minPixelRatio = d, this.handleResize();
          }), ck(this, "setUniforms", d => {
            this.setUniformValues(d), this.providedUniforms = {
              ...this.providedUniforms,
              ...d
            }, this.render(performance.now());
          }), ck(this, "handleDocumentVisibilityChange", () => {
            this.setCurrentSpeed(this.ownerDocument.hidden ? 0 : this.speed);
          }), ck(this, "dispose", () => {
            this.hasBeenDisposed = !0, this.rafId !== null && (cancelAnimationFrame(this.rafId), this.rafId = null), this.gl && this.program && (this.textures.forEach(d => {
              this.gl.deleteTexture(d);
            }), this.textures.clear(), this.gl.deleteProgram(this.program), this.program = null, this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null), this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null), this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, null), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null), this.gl.getError()), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null), visualViewport?.removeEventListener("resize", this.handleVisualViewportChange), this.ownerDocument.removeEventListener("visibilitychange", this.handleDocumentVisibilityChange), this.uniformLocations = {}, this.canvasElement.remove(), delete this.parentElement.paperShaderMount;
          }), t?.nodeType === 1) this.parentElement = t;else throw new Error("Paper Shaders: parent element must be an HTMLElement");
          if (this.ownerDocument = t.ownerDocument, !this.ownerDocument.querySelector("style[data-paper-shader]")) {
            const d = this.ownerDocument.createElement("style");
            Gyn(d, ECp), d.setAttribute("data-paper-shader", ""), this.ownerDocument.head.prepend(d);
          }
          const c = this.ownerDocument.createElement("canvas");
          this.canvasElement = c, this.parentElement.prepend(c), this.fragmentShader = e, this.providedUniforms = n, this.mipmaps = l, this.currentFrame = s, this.minPixelRatio = o, this.maxPixelCount = a;
          const u = c.getContext("webgl2", i);
          if (!u) throw new Error("Paper Shaders: WebGL is not supported in this browser");
          this.gl = u, this.initProgram(), this.setupPositionAttribute(), this.setupUniforms(), this.setUniformValues(this.providedUniforms), this.setupResizeObserver(), visualViewport?.addEventListener("resize", this.handleVisualViewportChange), this.setSpeed(r), this.parentElement.setAttribute("data-paper-shader", ""), this.parentElement.paperShaderMount = this, this.ownerDocument.addEventListener("visibilitychange", this.handleDocumentVisibilityChange);
        }
      }, ECp = `@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;
    }
  }),
  jbi,
  ICp,
  r3S = L({
    "shader-sizing.js"() {
      E(), jbi = {
        fit: "contain",
        scale: 1,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        originX: .5,
        originY: .5,
        worldWidth: 0,
        worldHeight: 0
      }, ICp = {
        none: 0,
        contain: 1,
        cover: 2
      };
    }
  }),
  xCp,
  ACp,
  RCp,
  PCp,
  s3S = L({
    "shader-utils.js"() {
      E(), xCp = `
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`, ACp = `
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`, RCp = `
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`, PCp = `
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;
    }
  });
function MCp(t) {
  const e = document.createElement("canvas"),
    n = e.getContext("2d"),
    i = typeof t == "string" && t.startsWith("blob:");
  return new Promise((r, s) => {
    if (!t || !n) {
      s(new Error("Invalid file or canvas context"));
      return;
    }
    const o = i && fetch(t).then(c => c.headers.get("Content-Type")),
      a = new Image();
    a.crossOrigin = "anonymous";
    const l = performance.now();
    a.onload = async () => {
      let c;
      const u = await o;
      u ? c = u === "image/svg+xml" : typeof t == "string" ? c = t.endsWith(".svg") || t.startsWith("data:image/svg+xml") : c = t.type === "image/svg+xml";
      let d = a.width || a.naturalWidth,
        h = a.height || a.naturalHeight;
      if (c) {
        const te = d / h;
        d > h ? (d = 4096, h = 4096 / te) : (h = 4096, d = 4096 * te), a.width = d, a.height = h;
      }
      const p = Math.min(d, h),
        g = swt.workingSize / p,
        _ = Math.round(d * g),
        b = Math.round(h * g);
      swt.measurePerformance && (console.log("[Processing Mode]"), console.log(`  Original: ${d}\xD7${h}`), console.log(`  Working: ${_}\xD7${b} (${(g * 100).toFixed(1)}% scale)`), g < 1 && console.log(`  Speedup: ~${Math.round(1 / (g * g))}\xD7`)), e.width = d, e.height = h;
      const y = document.createElement("canvas");
      y.width = _, y.height = b;
      const S = y.getContext("2d");
      S.drawImage(a, 0, 0, _, b);
      const k = performance.now(),
        T = S.getImageData(0, 0, _, b).data,
        I = new Uint8Array(_ * b),
        A = new Uint8Array(_ * b);
      let P = 0;
      for (let ee = 0, te = 0; ee < T.length; ee += 4, te++) {
        const re = T[ee + 3] === 0 ? 0 : 1;
        I[te] = re, P += re;
      }
      const M = [],
        N = [];
      for (let ee = 0; ee < b; ee++) for (let te = 0; te < _; te++) {
        const ie = ee * _ + te;
        if (!I[ie]) continue;
        let re = !1;
        te === 0 || te === _ - 1 || ee === 0 || ee === b - 1 ? re = !0 : re = !I[ie - 1] || !I[ie + 1] || !I[ie - _] || !I[ie + _] || !I[ie - _ - 1] || !I[ie - _ + 1] || !I[ie + _ - 1] || !I[ie + _ + 1], re ? (A[ie] = 1, M.push(ie)) : N.push(ie);
      }
      swt.measurePerformance && (console.log(`[Mask Building] Time: ${(performance.now() - k).toFixed(2)}ms`), console.log(`  Shape pixels: ${P} / ${_ * b} (${(P / (_ * b) * 100).toFixed(1)}%)`), console.log(`  Interior pixels: ${N.length}`), console.log(`  Boundary pixels: ${M.length}`));
      const O = o3S(I, A, new Uint32Array(N), new Uint32Array(M), _, b),
        U = performance.now(),
        j = a3S(O, I, A, _, b);
      swt.measurePerformance && console.log(`[Poisson Solve] Time: ${(performance.now() - U).toFixed(2)}ms`);
      let $ = 0,
        H;
      for (let ee = 0; ee < N.length; ee++) {
        const te = N[ee];
        j[te] > $ && ($ = j[te]);
      }
      const W = document.createElement("canvas");
      W.width = _, W.height = b;
      const z = W.getContext("2d"),
        K = z.createImageData(_, b);
      for (let ee = 0; ee < b; ee++) for (let te = 0; te < _; te++) {
        const ie = ee * _ + te,
          re = ie * 4;
        if (!I[ie]) K.data[re] = 255, K.data[re + 1] = 255, K.data[re + 2] = 255, K.data[re + 3] = 0;else {
          const oe = 255 * (1 - j[ie] / $);
          K.data[re] = oe, K.data[re + 1] = oe, K.data[re + 2] = oe, K.data[re + 3] = 255;
        }
      }
      z.putImageData(K, 0, 0), n.imageSmoothingEnabled = !0, n.imageSmoothingQuality = "high", n.drawImage(W, 0, 0, _, b, 0, 0, d, h);
      const G = n.getImageData(0, 0, d, h),
        Y = document.createElement("canvas");
      Y.width = d, Y.height = h;
      const Q = Y.getContext("2d");
      Q.drawImage(a, 0, 0, d, h);
      const X = Q.getImageData(0, 0, d, h);
      for (let ee = 0; ee < G.data.length; ee += 4) {
        const te = X.data[ee + 3],
          ie = G.data[ee + 3];
        te === 0 ? (G.data[ee] = 255, G.data[ee + 1] = 0) : (G.data[ee] = ie === 0 ? 0 : G.data[ee], G.data[ee + 1] = te), G.data[ee + 2] = 255, G.data[ee + 3] = 255;
      }
      n.putImageData(G, 0, 0), H = G, e.toBlob(ee => {
        if (!ee) {
          s(new Error("Failed to create PNG blob"));
          return;
        }
        if (swt.measurePerformance) {
          const te = performance.now() - l;
          if (console.log(`[Total Processing Time] ${te.toFixed(2)}ms`), g < 1) {
            const ie = te * Math.pow(d * h / (_ * b), 1.5);
            console.log(`[Estimated time at full resolution] ~${ie.toFixed(0)}ms`), console.log(`[Time saved] ~${(ie - te).toFixed(0)}ms (${Math.round(ie / te)}\xD7 faster)`);
          }
        }
        r({
          imageData: H,
          pngBlob: ee
        });
      }, "image/png");
    }, a.onerror = () => s(new Error("Failed to load image")), a.src = typeof t == "string" ? t : URL.createObjectURL(t);
  });
}
function o3S(t, e, n, i, r, s) {
  const o = n.length,
    a = new Int32Array(o * 4);
  for (let l = 0; l < o; l++) {
    const c = n[l],
      u = c % r,
      d = Math.floor(c / r);
    a[l * 4 + 0] = u < r - 1 && t[c + 1] ? c + 1 : -1, a[l * 4 + 1] = u > 0 && t[c - 1] ? c - 1 : -1, a[l * 4 + 2] = d > 0 && t[c - r] ? c - r : -1, a[l * 4 + 3] = d < s - 1 && t[c + r] ? c + r : -1;
  }
  return {
    interiorPixels: n,
    boundaryPixels: i,
    pixelCount: o,
    neighborIndices: a
  };
}
function a3S(t, e, n, i, r) {
  const s = swt.iterations,
    o = .01,
    a = new Float32Array(i * r),
    {
      interiorPixels: l,
      neighborIndices: c,
      pixelCount: u
    } = t,
    d = performance.now(),
    h = 1.9,
    p = [],
    f = [];
  for (let g = 0; g < u; g++) {
    const _ = l[g],
      b = _ % i,
      y = Math.floor(_ / i);
    (b + y) % 2 === 0 ? p.push(g) : f.push(g);
  }
  for (let g = 0; g < s; g++) {
    for (const _ of p) {
      const b = l[_],
        y = c[_ * 4 + 0],
        S = c[_ * 4 + 1],
        k = c[_ * 4 + 2],
        w = c[_ * 4 + 3];
      let T = 0;
      y >= 0 && (T += a[y]), S >= 0 && (T += a[S]), k >= 0 && (T += a[k]), w >= 0 && (T += a[w]);
      const I = (o + T) / 4;
      a[b] = h * I + (1 - h) * a[b];
    }
    for (const _ of f) {
      const b = l[_],
        y = c[_ * 4 + 0],
        S = c[_ * 4 + 1],
        k = c[_ * 4 + 2],
        w = c[_ * 4 + 3];
      let T = 0;
      y >= 0 && (T += a[y]), S >= 0 && (T += a[S]), k >= 0 && (T += a[k]), w >= 0 && (T += a[w]);
      const I = (o + T) / 4;
      a[b] = h * I + (1 - h) * a[b];
    }
  }
  if (swt.measurePerformance) {
    const g = performance.now() - d;
    console.log(`[Optimized Poisson Solver (SOR \u03C9=${h})]`), console.log(`  Working size: ${i}\xD7${r}`), console.log(`  Iterations: ${s}`), console.log(`  Time: ${g.toFixed(2)}ms`), console.log(`  Interior pixels processed: ${u}`), console.log(`  Speed: ${(s * u / (g * 1e3)).toFixed(2)} Mpixels/sec`);
  }
  return a;
}