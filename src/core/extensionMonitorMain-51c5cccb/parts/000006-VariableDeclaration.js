var Sa = "tkn",
  Ta = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(e) {
      this._preferredWebSchema = e;
    }
    setDelegate(e) {
      this._delegate = e;
    }
    setServerRootPath(e, t) {
      this._serverRootPath = P.join(t ?? "/", Oa(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return P.join(this._serverRootPath, G.vscodeRemoteResource);
    }
    set(e, t, r) {
      this._hosts[e] = t, this._ports[e] = r;
    }
    setConnectionToken(e, t) {
      this._connectionTokens[e] = t;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(e) {
      if (this._delegate) try {
        return this._delegate(e);
      } catch (a) {
        return Re(a), e;
      }
      const t = e.authority;
      let r = this._hosts[t];
      r && r.indexOf(":") !== -1 && r.indexOf("[") === -1 && (r = `[${r}]`);
      const n = this._ports[t],
        s = this._connectionTokens[t];
      let o = `path=${encodeURIComponent(e.path)}`;
      return typeof s == "string" && (o += `&${Sa}=${encodeURIComponent(s)}`), me.from({
        scheme: ko ? this._preferredWebSchema : G.vscodeRemoteResource,
        authority: `${r}:${n}`,
        path: this._remoteResourcesPath,
        query: o
      });
    }
  },
  Gi = new Ta();
function Oa(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var ka = "vscode-app",
  qi = class br {
    asBrowserUri(t) {
      const r = this.toUri(t);
      return this.uriToBrowserUri(r);
    }
    uriToBrowserUri(t) {
      return t.scheme === G.vscodeRemote ? Gi.rewrite(t) : t.scheme === G.file && (or || Do === `${G.vscodeFileResource}://${br.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: G.vscodeFileResource,
        authority: t.authority || br.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const r = this.toUri(t);
      return this.uriToFileUri(r);
    }
    uriToFileUri(t) {
      return t.scheme === G.vscodeFileResource ? t.with({
        scheme: G.file,
        authority: t.authority !== br.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (me.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const r = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(r)) return me.joinPath(me.parse(r, !0), t);
        const n = Zo(r, t);
        return me.file(n);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
qi.FALLBACK_AUTHORITY = ka;
var Ia = qi,
  Da = new Ia(),
  d2 = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  u2 = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  ji;
(e => {
  const t = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  e.CoopAndCoep = Object.freeze(t.get("3"));
  const r = "vscode-coi";
  function n(o) {
    let a;
    typeof o == "string" ? a = new URL(o).searchParams : o instanceof URL ? a = o.searchParams : me.isUri(o) && (a = new URL(o.toString(!0)).searchParams);
    const l = a?.get(r);
    if (l) return t.get(l);
  }
  e.getHeadersFromQuery = n;
  function s(o, a, l) {
    if (!globalThis.crossOriginIsolated) return;
    const c = a && l ? "3" : l ? "2" : "1";
    o instanceof URLSearchParams ? o.set(r, c) : o[r] = c;
  }
  e.addSearchParam = s;
})(ji || (ji = {}));
function Ue(e) {
  return ur(e, !0);
}
var Zr = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, r = !1) {
      return e === t ? 0 : ra(this.getComparisonKey(e, r), this.getComparisonKey(t, r));
    }
    isEqual(e, t, r = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, r) === this.getComparisonKey(t, r);
    }
    getComparisonKey(e, t = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: t ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, t, r = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === G.file) return Bi(Ue(e), Ue(t), this._ignorePathCasing(e)) && e.query === t.query && (r || e.fragment === t.fragment);
        if (Yi(e.authority, t.authority)) return Bi(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (r || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return me.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return Ra(e) || e.authority;
    }
    basename(e) {
      return P.basename(e.path);
    }
    extname(e) {
      return P.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === G.file ? t = me.file(Jo(Ue(e))).path : (t = P.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === G.file ? t = me.file(Yo(Ue(e))).path : t = P.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !Yi(e.authority, t.authority)) return;
      if (e.scheme === G.file) {
        const s = Qo(Ue(e), Ue(t));
        return gt ? Fi(s) : s;
      }
      let r = e.path || "/";
      const n = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const o = Math.min(r.length, n.length); s < o && !(r.charCodeAt(s) !== n.charCodeAt(s) && r.charAt(s).toLowerCase() !== n.charAt(s).toLowerCase()); s++);
        r = n.substr(0, s) + r.substr(s);
      }
      return P.relative(r, n);
    }
    resolvePath(e, t) {
      if (e.scheme === G.file) {
        const r = me.file(Xo(Ue(e), t));
        return e.with({
          authority: r.authority,
          path: r.path
        });
      }
      return t = fa(t), e.with({
        path: P.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && na(e, t);
    }
    hasTrailingPathSeparator(e, t = dr) {
      if (e.scheme === G.file) {
        const r = Ue(e);
        return r.length > Vi(r).length && r[r.length - 1] === t;
      } else {
        const r = e.path;
        return r.length > 1 && r.charCodeAt(r.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = dr) {
      return Zi(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = dr) {
      let r = !1;
      if (e.scheme === G.file) {
        const n = Ue(e);
        r = n !== void 0 && n.length === Vi(n).length && n[n.length - 1] === t;
      } else {
        t = "/";
        const n = e.path;
        r = n.length === 1 && n.charCodeAt(n.length - 1) === 47;
      }
      return !r && !Zi(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  x = new Zr(() => !1),
  h2 = new Zr(e => e.scheme === G.file ? !Oo : !0),
  f2 = new Zr(e => !0),
  p2 = x.isEqual.bind(x),
  m2 = x.isEqualOrParent.bind(x),
  g2 = x.getComparisonKey.bind(x),
  v2 = x.basenameOrAuthority.bind(x),
  Ra = x.basename.bind(x),
  y2 = x.extname.bind(x),
  _2 = x.dirname.bind(x),
  b2 = x.joinPath.bind(x),
  w2 = x.normalizePath.bind(x),
  C2 = x.relativePath.bind(x),
  A2 = x.resolvePath.bind(x),
  E2 = x.isAbsolutePath.bind(x),
  Yi = x.isEqualAuthority.bind(x),
  Zi = x.hasTrailingPathSeparator.bind(x),
  S2 = x.removeTrailingPathSeparator.bind(x),
  T2 = x.addTrailingPathSeparator.bind(x),
  Xi;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(r) {
    const n = new Map();
    r.path.substring(r.path.indexOf(";") + 1, r.path.lastIndexOf(";")).split(";").forEach(a => {
      const [l, c] = a.split(":");
      l && c && n.set(l, c);
    });
    const o = r.path.substring(0, r.path.indexOf(";"));
    return o && n.set(e.META_DATA_MIME, o), n;
  }
  e.parseMetaData = t;
})(Xi || (Xi = {}));
var O2 = Symbol("MicrotaskDelay"),
  Qi = class {
    constructor(e, t) {
      this.timeoutToken = -1, this.runner = e, this.timeout = t, this.timeoutHandler = this.onTimeout.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
    }
    schedule(e = this.timeout) {
      this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
    }
    get delay() {
      return this.timeout;
    }
    set delay(e) {
      this.timeout = e;
    }
    isScheduled() {
      return this.timeoutToken !== -1;
    }
    flush() {
      this.isScheduled() && (this.cancel(), this.doRun());
    }
    onTimeout() {
      this.timeoutToken = -1, this.runner && this.doRun();
    }
    doRun() {
      this.runner?.();
    }
  },
  La,
  Xr;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? Xr = (e, t, r) => {
    Lo(() => {
      if (n) return;
      const s = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let n = !1;
    return {
      dispose() {
        n || (n = !0);
      }
    };
  } : Xr = (e, t, r) => {
    const n = e.requestIdleCallback(t, typeof r == "number" ? {
      timeout: r
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(n));
      }
    };
  }, La = (e, t) => Xr(globalThis, e, t);
})();
var Ji;
(e => {
  async function t(n) {
    let s;
    const o = await Promise.all(n.map(a => a.then(l => l, l => {
      s || (s = l);
    })));
    if (typeof s < "u") throw s;
    return o;
  }
  e.settled = t;
  function r(n) {
    return new Promise(async (s, o) => {
      try {
        await n(s, o);
      } catch (a) {
        o(a);
      }
    });
  }
  e.withAsyncBody = r;
})(Ji || (Ji = {}));
var en = class _e {
  static fromArray(t) {
    return new _e(r => {
      r.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new _e(async r => {
      r.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new _e(async r => {
      await Promise.all(t.map(async n => r.emitOne(await n)));
    });
  }
  static merge(t) {
    return new _e(async r => {
      await Promise.all(t.map(async n => {
        for await (const s of n) r.emitOne(s);
      }));
    });
  }
  constructor(t, r) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = r, this._onStateChanged = new j(), queueMicrotask(async () => {
      const n = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(t(n)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        n.emitOne = void 0, n.emitMany = void 0, n.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let t = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (t < this._results.length) return {
            done: !1,
            value: this._results[t++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Jt.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, r) {
    return new _e(async n => {
      for await (const s of t) n.emitOne(r(s));
    });
  }
  map(t) {
    return _e.map(this, t);
  }
  static filter(t, r) {
    return new _e(async n => {
      for await (const s of t) r(s) && n.emitOne(s);
    });
  }
  filter(t) {
    return _e.filter(this, t);
  }
  static coalesce(t) {
    return _e.filter(t, r => !!r);
  }
  coalesce() {
    return _e.coalesce(this);
  }
  static async toPromise(t) {
    const r = [];
    for await (const n of t) r.push(n);
    return r;
  }
  toPromise() {
    return _e.toPromise(this);
  }
  emitOne(t) {
    this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
  }
  emitMany(t) {
    this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(t) {
    this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
  }
};
en.EMPTY = en.fromArray([]);
var {
    entries: tn,
    setPrototypeOf: rn,
    isFrozen: Na,
    getPrototypeOf: xa,
    getOwnPropertyDescriptor: Ma
  } = Object,
  {
    freeze: re,
    seal: ge,
    create: nn
  } = Object,
  {
    apply: Qr,
    construct: Jr
  } = typeof Reflect < "u" && Reflect;
re || (re = function (t) {
  return t;
}), ge || (ge = function (t) {
  return t;
}), Qr || (Qr = function (t, r, n) {
  return t.apply(r, n);
}), Jr || (Jr = function (t, r) {
  return new t(...r);
});
var fr = de(Array.prototype.forEach),
  sn = de(Array.prototype.pop),
  Mt = de(Array.prototype.push),
  pr = de(String.prototype.toLowerCase),
  e1 = de(String.prototype.toString),
  on = de(String.prototype.match),
  Pt = de(String.prototype.replace),
  Pa = de(String.prototype.indexOf),
  Ua = de(String.prototype.trim),
  Ce = de(Object.prototype.hasOwnProperty),
  ie = de(RegExp.prototype.test),
  Ut = Fa(TypeError);
function de(e) {
  return function (t) {
    for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), s = 1; s < r; s++) n[s - 1] = arguments[s];
    return Qr(e, t, n);
  };
}
function Fa(e) {
  return function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
    return Jr(e, r);
  };
}
function R(e, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : pr;
  rn && rn(e, null);
  let n = t.length;
  for (; n--;) {
    let s = t[n];
    if (typeof s == "string") {
      const o = r(s);
      o !== s && (Na(t) || (t[n] = o), s = o);
    }
    e[s] = !0;
  }
  return e;
}
function Va(e) {
  for (let t = 0; t < e.length; t++) Ce(e, t) || (e[t] = null);
  return e;
}
function Qe(e) {
  const t = nn(null);
  for (const [r, n] of tn(e)) Ce(e, r) && (Array.isArray(n) ? t[r] = Va(n) : n && typeof n == "object" && n.constructor === Object ? t[r] = Qe(n) : t[r] = n);
  return t;
}
function Ft(e, t) {
  for (; e !== null;) {
    const n = Ma(e, t);
    if (n) {
      if (n.get) return de(n.get);
      if (typeof n.value == "function") return de(n.value);
    }
    e = xa(e);
  }
  function r() {
    return null;
  }
  return r;
}
var an = re(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
  t1 = re(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
  r1 = re(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
  Ba = re(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
  i1 = re(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
  Ka = re(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
  ln = re(["#text"]),
  cn = re(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]),
  n1 = re(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
  dn = re(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
  mr = re(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
  $a = ge(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
  Wa = ge(/<%[\w\W]*|[\w\W]*%>/gm),
  Ha = ge(/\${[\w\W]*}/gm),
  za = ge(/^data-[\-\w.\u00B7-\uFFFF]/),
  Ga = ge(/^aria-[\-\w]+$/),
  un = ge(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
  qa = ge(/^(?:\w+script|data):/i),
  ja = ge(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
  hn = ge(/^html$/i),
  Ya = ge(/^[a-z][.\w]*(-[.\w]+)+$/i),
  fn = Object.freeze({
    __proto__: null,
    MUSTACHE_EXPR: $a,
    ERB_EXPR: Wa,
    TMPLIT_EXPR: Ha,
    DATA_ATTR: za,
    ARIA_ATTR: Ga,
    IS_ALLOWED_URI: un,
    IS_SCRIPT_OR_DATA: qa,
    ATTR_WHITESPACE: ja,
    DOCTYPE_NAME: hn,
    CUSTOM_ELEMENT: Ya
  }),
  Vt = {
    element: 1,
    attribute: 2,
    text: 3,
    cdataSection: 4,
    entityReference: 5,
    entityNode: 6,
    progressingInstruction: 7,
    comment: 8,
    document: 9,
    documentType: 10,
    documentFragment: 11,
    notation: 12
  },
  Za = function () {
    return typeof window > "u" ? null : window;
  },
  Xa = function (t, r) {
    if (typeof t != "object" || typeof t.createPolicy != "function") return null;
    let n = null;
    const s = "data-tt-policy-suffix";
    r && r.hasAttribute(s) && (n = r.getAttribute(s));
    const o = "dompurify" + (n ? "#" + n : "");
    try {
      return t.createPolicy(o, {
        createHTML(a) {
          return a;
        },
        createScriptURL(a) {
          return a;
        }
      });
    } catch {
      return console.warn("TrustedTypes policy " + o + " could not be created."), null;
    }
  };