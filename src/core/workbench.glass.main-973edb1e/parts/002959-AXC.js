function AXC(t, e, n) {
  const i = e.coords,
    r = e.colors;
  let s, o;
  switch (e.type) {
    case "lattice":
      const a = e.verticesPerRow,
        l = Math.floor(i.length / a) - 1,
        c = a - 1;
      for (s = 0; s < l; s++) {
        let u = s * a;
        for (let d = 0; d < c; d++, u++) f0c(t, n, i[u], i[u + 1], i[u + a], r[u], r[u + 1], r[u + a]), f0c(t, n, i[u + a + 1], i[u + 1], i[u + a], r[u + a + 1], r[u + 1], r[u + a]);
      }
      break;
    case "triangles":
      for (s = 0, o = i.length; s < o; s += 3) f0c(t, n, i[s], i[s + 1], i[s + 2], r[s], r[s + 1], r[s + 2]);
      break;
    default:
      throw new Error("illegal figure");
  }
}
function RXC({
  src: t,
  srcPos: e = 0,
  dest: n,
  width: i,
  height: r,
  nonBlackColor: s = 4294967295,
  inverseDecode: o = !1
}) {
  const a = sQ.isLittleEndian ? 4278190080 : 255,
    [l, c] = o ? [s, a] : [a, s],
    u = i >> 3,
    d = 7 & i,
    h = t.length;
  n = new Uint32Array(n.buffer);
  let p = 0;
  for (let f = 0; f < r; f++) {
    for (const _ = e + u; e < _; e++) {
      const b = e < h ? t[e] : 255;
      n[p++] = 128 & b ? c : l, n[p++] = 64 & b ? c : l, n[p++] = 32 & b ? c : l, n[p++] = 16 & b ? c : l, n[p++] = 8 & b ? c : l, n[p++] = 4 & b ? c : l, n[p++] = 2 & b ? c : l, n[p++] = 1 & b ? c : l;
    }
    if (d === 0) continue;
    const g = e < h ? t[e++] : 255;
    for (let _ = 0; _ < d; _++) n[p++] = g & 1 << 7 - _ ? c : l;
  }
  return {
    srcPos: e,
    destPos: p
  };
}
function wBs(t, e, n, i, r, s, o, a, l, c) {
  const [u, d, h, p, f, g] = PU(t);
  if (d === 0 && h === 0) {
    const _ = o * u + f,
      b = Math.round(_),
      y = a * p + g,
      S = Math.round(y),
      k = (o + l) * u + f,
      w = Math.abs(Math.round(k) - b) || 1,
      T = (a + c) * p + g,
      I = Math.abs(Math.round(T) - S) || 1;
    return t.setTransform(Math.sign(u), 0, 0, Math.sign(p), b, S), t.drawImage(e, n, i, r, s, 0, 0, w, I), t.setTransform(u, d, h, p, f, g), [w, I];
  }
  if (u === 0 && p === 0) {
    const _ = a * h + f,
      b = Math.round(_),
      y = o * d + g,
      S = Math.round(y),
      k = (a + c) * h + f,
      w = Math.abs(Math.round(k) - b) || 1,
      T = (o + l) * d + g,
      I = Math.abs(Math.round(T) - S) || 1;
    return t.setTransform(0, Math.sign(d), Math.sign(h), 0, b, S), t.drawImage(e, n, i, r, s, 0, 0, I, w), t.setTransform(u, d, h, p, f, g), [I, w];
  }
  return t.drawImage(e, n, i, r, s, o, a, l, c), [Math.hypot(u, d) * l, Math.hypot(h, p) * c];
}
function pS_(t, e) {
  if (e instanceof ImageData) {
    t.putImageData(e, 0, 0);
    return;
  }
  const n = e.height,
    i = e.width,
    r = n % rfe,
    s = (n - r) / rfe,
    o = r === 0 ? s : s + 1,
    a = t.createImageData(i, rfe);
  let l,
    c = 0;
  const u = e.data,
    d = a.data;
  let h, p, f, g;
  if (e.kind === C9n.GRAYSCALE_1BPP) {
    const _ = u.byteLength,
      b = new Uint32Array(d.buffer, 0, d.byteLength >> 2),
      y = b.length,
      S = i + 7 >> 3,
      k = 4294967295,
      w = sQ.isLittleEndian ? 4278190080 : 255;
    for (h = 0; h < o; h++) {
      for (f = h < s ? rfe : r, l = 0, p = 0; p < f; p++) {
        const T = _ - c;
        let I = 0;
        const A = T > S ? i : 8 * T - 7,
          P = -8 & A;
        let M = 0,
          N = 0;
        for (; I < P; I += 8) N = u[c++], b[l++] = 128 & N ? k : w, b[l++] = 64 & N ? k : w, b[l++] = 32 & N ? k : w, b[l++] = 16 & N ? k : w, b[l++] = 8 & N ? k : w, b[l++] = 4 & N ? k : w, b[l++] = 2 & N ? k : w, b[l++] = 1 & N ? k : w;
        for (; I < A; I++) M === 0 && (N = u[c++], M = 128), b[l++] = N & M ? k : w, M >>= 1;
      }
      for (; l < y;) b[l++] = 0;
      t.putImageData(a, 0, h * rfe);
    }
  } else if (e.kind === C9n.RGBA_32BPP) {
    for (p = 0, g = i * rfe * 4, h = 0; h < s; h++) d.set(u.subarray(c, c + g)), c += g, t.putImageData(a, 0, p), p += rfe;
    h < o && (g = i * r * 4, d.set(u.subarray(c, c + g)), t.putImageData(a, 0, p));
  } else {
    if (e.kind !== C9n.RGB_24BPP) throw new Error(`bad image kind: ${e.kind}`);
    for (f = rfe, g = i * f, h = 0; h < o; h++) {
      for (h >= s && (f = r, g = i * f), l = 0, p = g; p--;) d[l++] = u[c++], d[l++] = u[c++], d[l++] = u[c++], d[l++] = 255;
      t.putImageData(a, 0, h * rfe);
    }
  }
}
function mS_(t, e) {
  if (e.bitmap) {
    t.drawImage(e.bitmap, 0, 0);
    return;
  }
  const n = e.height,
    i = e.width,
    r = n % rfe,
    s = (n - r) / rfe,
    o = r === 0 ? s : s + 1,
    a = t.createImageData(i, rfe);
  let l = 0;
  const c = e.data,
    u = a.data;
  for (let d = 0; d < o; d++) {
    const h = d < s ? rfe : r;
    ({
      srcPos: l
    } = RXC({
      src: c,
      srcPos: l,
      dest: u,
      width: i,
      height: h,
      nonBlackColor: 0
    })), t.putImageData(a, 0, d * rfe);
  }
}
function Tji(t, e) {
  const n = ["strokeStyle", "fillStyle", "fillRule", "globalAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "globalCompositeOperation", "font", "filter"];
  for (const i of n) t[i] !== void 0 && (e[i] = t[i]);
  t.setLineDash !== void 0 && (e.setLineDash(t.getLineDash()), e.lineDashOffset = t.lineDashOffset);
}
function CBs(t) {
  t.strokeStyle = t.fillStyle = "#000000", t.fillRule = "nonzero", t.globalAlpha = 1, t.lineWidth = 1, t.lineCap = "butt", t.lineJoin = "miter", t.miterLimit = 10, t.globalCompositeOperation = "source-over", t.font = "10px sans-serif", t.setLineDash !== void 0 && (t.setLineDash([]), t.lineDashOffset = 0);
  const {
    filter: e
  } = t;
  e !== "none" && e !== "" && (t.filter = "none");
}
function fS_(t, e) {
  if (e) return !0;
  u_.singularValueDecompose2dScale(t, c1e);
  const n = Math.fround(yht.pixelRatio * wMt.PDF_TO_CSS_UNITS);
  return c1e[0] <= n && c1e[1] <= n;
}
function gS_(t, e) {
  const n = new Headers();
  if (!t || !e || typeof e != "object") return n;
  for (const i in e) {
    const r = e[i];
    r !== void 0 && n.append(i, r);
  }
  return n;
}
function TBs(t) {
  return URL.parse(t)?.origin ?? null;
}
function vS_({
  responseHeaders: t,
  isHttp: e,
  rangeChunkSize: n,
  disableRange: i
}) {
  const r = {
      allowRangeRequests: !1,
      suggestedLength: void 0
    },
    s = parseInt(t.get("Content-Length"), 10);
  return !Number.isInteger(s) || (r.suggestedLength = s, s <= 2 * n) || i || !e || t.get("Accept-Ranges") !== "bytes" || (t.get("Content-Encoding") || "identity") !== "identity" || (r.allowRangeRequests = !0), r;
}
function _S_(t) {
  const e = t.get("Content-Disposition");
  if (e) {
    let n = (function (r) {
      let s = !0,
        o = a("filename\\*", "i").exec(r);
      if (o) {
        o = o[1];
        let p = u(o);
        return p = unescape(p), p = d(p), p = h(p), c(p);
      }
      if (o = (function (f) {
        const g = [];
        let _;
        const b = a("filename\\*((?!0\\d)\\d+)(\\*?)", "ig");
        for (; (_ = b.exec(f)) !== null;) {
          let [, S, k, w] = _;
          if (S = parseInt(S, 10), S in g) {
            if (S === 0) break;
          } else g[S] = [k, w];
        }
        const y = [];
        for (let S = 0; S < g.length && S in g; ++S) {
          let [k, w] = g[S];
          w = u(w), k && (w = unescape(w), S === 0 && (w = d(w))), y.push(w);
        }
        return y.join("");
      })(r), o) return c(h(o));
      if (o = a("filename", "i").exec(r), o) {
        o = o[1];
        let p = u(o);
        return p = h(p), c(p);
      }
      function a(p, f) {
        return new RegExp("(?:^|;)\\s*" + p + '\\s*=\\s*([^";\\s][^;\\s]*|"(?:[^"\\\\]|\\\\"?)+"?)', f);
      }
      function l(p, f) {
        if (p) {
          if (!/^[\x00-\xFF]+$/.test(f)) return f;
          try {
            const g = new TextDecoder(p, {
                fatal: !0
              }),
              _ = kji(f);
            f = g.decode(_), s = !1;
          } catch {}
        }
        return f;
      }
      function c(p) {
        return s && /[\x80-\xff]/.test(p) && (p = l("utf-8", p), s && (p = l("iso-8859-1", p))), p;
      }
      function u(p) {
        if (p.startsWith('"')) {
          const f = p.slice(1).split('\\"');
          for (let g = 0; g < f.length; ++g) {
            const _ = f[g].indexOf('"');
            _ !== -1 && (f[g] = f[g].slice(0, _), f.length = g + 1), f[g] = f[g].replaceAll(/\\(.)/g, "$1");
          }
          p = f.join('"');
        }
        return p;
      }
      function d(p) {
        const f = p.indexOf("'");
        return f === -1 ? p : l(p.slice(0, f), p.slice(f + 1).replace(/^[^']*'/, ""));
      }
      function h(p) {
        return !p.startsWith("=?") || /[\x00-\x19\x80-\xff]/.test(p) ? p : p.replaceAll(/=\?([\w-]*)\?([QqBb])\?((?:[^?]|\?(?!=))*)\?=/g, function (f, g, _, b) {
          if (_ === "q" || _ === "Q") return l(g, b = (b = b.replaceAll("_", " ")).replaceAll(/=([0-9a-fA-F]{2})/g, function (y, S) {
            return String.fromCharCode(parseInt(S, 16));
          }));
          try {
            b = atob(b);
          } catch {}
          return l(g, b);
        });
      }
      return "";
    })(e);
    if (n.includes("%")) try {
      n = decodeURIComponent(n);
    } catch {}
    if (yBs(n)) return n;
  }
  return null;
}
function Eji(t, e) {
  return new E9n(`Unexpected server response (${t}) while retrieving PDF "${e}".`, t, t === 404 || t === 0 && e.startsWith("file:"));
}
function bS_(t) {
  return t === 200 || t === 206;
}
function yS_(t, e, n) {
  return {
    method: "GET",
    headers: t,
    signal: n.signal,
    mode: "cors",
    credentials: e ? "include" : "same-origin",
    redirect: "follow"
  };
}
function SS_(t) {
  return t instanceof Uint8Array ? t.buffer : t instanceof ArrayBuffer ? t : (SC(`getArrayBuffer - unexpected data format: ${t}`), new Uint8Array(t).buffer);
}
function kS_(t = {}) {
  typeof t == "string" || t instanceof URL ? t = {
    url: t
  } : (t instanceof ArrayBuffer || ArrayBuffer.isView(t)) && (t = {
    data: t
  });
  const e = new Bk_(),
    {
      docId: n
    } = e,
    i = t.url ? (function (le) {
      if (le instanceof URL) return le.href;
      if (typeof le == "string") {
        if (jce) return le;
        const ce = URL.parse(le, window.location);
        if (ce) return ce.href;
      }
      throw new Error("Invalid PDF url data: either string or URL-object is expected in the url property.");
    })(t.url) : null,
    r = t.data ? (function (le) {
      if (jce && typeof Buffer < "u" && le instanceof Buffer) throw new Error("Please provide binary data as `Uint8Array`, rather than `Buffer`.");
      if (le instanceof Uint8Array && le.byteLength === le.buffer.byteLength) return le;
      if (typeof le == "string") return kji(le);
      if (le instanceof ArrayBuffer || ArrayBuffer.isView(le) || typeof le == "object" && !isNaN(le?.length)) return new Uint8Array(le);
      throw new Error("Invalid PDF binary data: either TypedArray, string, or array-like object is expected in the data property.");
    })(t.data) : null,
    s = t.httpHeaders || null,
    o = t.withCredentials === !0,
    a = t.password ?? null,
    l = t.range instanceof KBs ? t.range : null,
    c = Number.isInteger(t.rangeChunkSize) && t.rangeChunkSize > 0 ? t.rangeChunkSize : 65536;
  let u = t.worker instanceof jji ? t.worker : null;
  const d = t.verbosity,
    h = typeof t.docBaseUrl != "string" || wji(t.docBaseUrl) ? null : t.docBaseUrl,
    p = SBs(t.cMapUrl),
    f = t.cMapPacked !== !1,
    g = t.CMapReaderFactory || (jce ? tk_ : j0c),
    _ = SBs(t.iccUrl),
    b = SBs(t.standardFontDataUrl),
    y = t.StandardFontDataFactory || (jce ? nk_ : W0c),
    S = SBs(t.wasmUrl),
    k = t.WasmFactory || (jce ? ik_ : q0c),
    w = t.stopAtErrors !== !0,
    T = Number.isInteger(t.maxImageSize) && t.maxImageSize > -1 ? t.maxImageSize : -1,
    I = t.isEvalSupported !== !1,
    A = typeof t.isOffscreenCanvasSupported == "boolean" ? t.isOffscreenCanvasSupported : !jce,
    P = typeof t.isImageDecoderSupported == "boolean" ? t.isImageDecoderSupported : !jce && (sQ.platform.isFirefox || !globalThis.chrome),
    M = Number.isInteger(t.canvasMaxAreaInBytes) ? t.canvasMaxAreaInBytes : -1,
    N = typeof t.disableFontFace == "boolean" ? t.disableFontFace : jce,
    O = t.fontExtraProperties === !0,
    U = t.enableXfa === !0,
    j = t.ownerDocument || globalThis.document,
    $ = t.disableRange === !0,
    H = t.disableStream === !0,
    W = t.disableAutoFetch === !0,
    z = t.pdfBug === !0,
    K = t.CanvasFactory || (jce ? ek_ : QS_),
    G = t.FilterFactory || (jce ? JS_ : ZS_),
    Y = t.enableHWA === !0,
    Q = t.useWasm !== !1,
    X = l ? l.length : t.length ?? NaN,
    ee = typeof t.useSystemFonts == "boolean" ? t.useSystemFonts : !jce && !N,
    te = typeof t.useWorkerFetch == "boolean" ? t.useWorkerFetch : !!(g === j0c && y === W0c && k === q0c && p && b && S && Cji(p, document.baseURI) && Cji(b, document.baseURI) && Cji(S, document.baseURI));
  IXC(d);
  const ie = {
    canvasFactory: new K({
      ownerDocument: j,
      enableHWA: Y
    }),
    filterFactory: new G({
      docId: n,
      ownerDocument: j
    }),
    cMapReaderFactory: te ? null : new g({
      baseUrl: p,
      isCompressed: f
    }),
    standardFontDataFactory: te ? null : new y({
      baseUrl: b
    }),
    wasmFactory: te ? null : new k({
      baseUrl: S
    })
  };
  u || (u = jji.create({
    verbosity: d,
    port: knn.workerPort
  }), e._worker = u);
  const re = {
      docId: n,
      apiVersion: "5.4.296",
      data: r,
      password: a,
      disableAutoFetch: W,
      rangeChunkSize: c,
      length: X,
      docBaseUrl: h,
      enableXfa: U,
      evaluatorOptions: {
        maxImageSize: T,
        disableFontFace: N,
        ignoreErrors: w,
        isEvalSupported: I,
        isOffscreenCanvasSupported: A,
        isImageDecoderSupported: P,
        canvasMaxAreaInBytes: M,
        fontExtraProperties: O,
        useSystemFonts: ee,
        useWasm: Q,
        useWorkerFetch: te,
        cMapUrl: p,
        iccUrl: _,
        standardFontDataUrl: b,
        wasmUrl: S
      }
    },
    se = {
      ownerDocument: j,
      pdfBug: z,
      styleElement: null,
      loadingParams: {
        disableAutoFetch: W,
        enableXfa: U
      }
    };
  return u.promise.then(function () {
    if (e.destroyed) throw new Error("Loading aborted");
    if (u.destroyed) throw new Error("Worker was destroyed");
    const oe = u.messageHandler.sendWithPromise("GetDocRequest", re, r ? [r.buffer] : null);
    let le;
    if (l) le = new Ck_(l, {
      disableRange: $,
      disableStream: H
    });else if (!r) {
      if (!i) throw new Error("getDocument - no `url` parameter provided.");
      const ce = Cji(i) ? Ik_ : jce ? Lk_ : Pk_;
      le = new ce({
        url: i,
        length: X,
        httpHeaders: s,
        withCredentials: o,
        rangeChunkSize: c,
        disableRange: $,
        disableStream: H
      });
    }
    return oe.then(ce => {
      if (e.destroyed) throw new Error("Loading aborted");
      if (u.destroyed) throw new Error("Worker was destroyed");
      const ae = new x9n(n, ce, u.port),
        de = new $k_(ae, e, le, se, ie, Y);
      e._transport = de, ae.send("Ready", null);
    });
  }).catch(e._capability.reject), e;
}
function wS_(t) {
  return Math.floor(255 * Math.max(0, Math.min(1, t))).toString(16).padStart(2, "0");
}
function Iji(t) {
  return Math.max(0, Math.min(255, 255 * t));
}