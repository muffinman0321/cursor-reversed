function Qc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Vp();
  const t = H => Qc(H);
  if (t.version = "3.1.7", t.removed = [], !e || !e.document || e.document.nodeType !== As.document) return t.isSupported = !1, t;
  let {
    document: i
  } = e;
  const s = i,
    n = s.currentScript,
    {
      DocumentFragment: r,
      HTMLTemplateElement: o,
      Node: a,
      Element: c,
      NodeFilter: h,
      NamedNodeMap: d = e.NamedNodeMap || e.MozNamedAttrMap,
      HTMLFormElement: u,
      DOMParser: f,
      trustedTypes: p
    } = e,
    m = c.prototype,
    _ = Ts(m, "cloneNode"),
    v = Ts(m, "remove"),
    y = Ts(m, "nextSibling"),
    C = Ts(m, "childNodes"),
    D = Ts(m, "parentNode");
  if (typeof o == "function") {
    const H = i.createElement("template");
    H.content && H.content.ownerDocument && (i = H.content.ownerDocument);
  }
  let E,
    w = "";
  const {
      implementation: S,
      createNodeIterator: I,
      createDocumentFragment: P,
      getElementsByTagName: j
    } = i,
    {
      importNode: ue
    } = s;
  let G = {};
  t.isSupported = typeof Uc == "function" && typeof D == "function" && S && S.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: $,
    ERB_EXPR: He,
    TMPLIT_EXPR: ei,
    DATA_ATTR: M,
    ARIA_ATTR: k,
    IS_SCRIPT_OR_DATA: R,
    ATTR_WHITESPACE: N,
    CUSTOM_ELEMENT: B
  } = Zc;
  let {
      IS_ALLOWED_URI: V
    } = Zc,
    z = null;
  const _e = X({}, [...Gc, ...mo, ...vo, ...bo, ...qc]);
  let Q = null;
  const St = X({}, [...Kc, ...yo, ...Yc, ...Hn]);
  let he = Object.seal(zc(null, {
      tagNameCheck: {
        writable: !0,
        configurable: !1,
        enumerable: !0,
        value: null
      },
      attributeNameCheck: {
        writable: !0,
        configurable: !1,
        enumerable: !0,
        value: null
      },
      allowCustomizedBuiltInElements: {
        writable: !0,
        configurable: !1,
        enumerable: !0,
        value: !1
      }
    })),
    dt = null,
    Ii = null,
    ti = !0,
    us = !0,
    cn = !1,
    il = !0,
    Li = !1,
    Sr = !0,
    ii = !1,
    Cr = !1,
    Dr = !1,
    Ri = !1,
    hn = !1,
    dn = !1,
    sl = !0,
    nl = !1;
  const zu = "user-content-";
  let Er = !0,
    fs = !1,
    Mi = {},
    Pi = null;
  const rl = X({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let ol = null;
  const al = X({}, ["audio", "video", "img", "source", "image", "track"]);
  let kr = null;
  const ll = X({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
    un = "http://www.w3.org/1998/Math/MathML",
    fn = "http://www.w3.org/2000/svg",
    Ct = "http://www.w3.org/1999/xhtml";
  let Oi = Ct,
    Tr = !1,
    Ar = null;
  const Wu = X({}, [un, fn, Ct], go);
  let ps = null;
  const Vu = ["application/xhtml+xml", "text/html"],
    Gu = "text/html";
  let ke = null,
    Fi = null;
  const qu = i.createElement("form"),
    cl = function (g) {
      return g instanceof RegExp || g instanceof Function;
    },
    xr = function () {
      let g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!(Fi && Fi === g)) {
        if ((!g || typeof g != "object") && (g = {}), g = ci(g), ps = Vu.indexOf(g.PARSER_MEDIA_TYPE) === -1 ? Gu : g.PARSER_MEDIA_TYPE, ke = ps === "application/xhtml+xml" ? go : Bn, z = ft(g, "ALLOWED_TAGS") ? X({}, g.ALLOWED_TAGS, ke) : _e, Q = ft(g, "ALLOWED_ATTR") ? X({}, g.ALLOWED_ATTR, ke) : St, Ar = ft(g, "ALLOWED_NAMESPACES") ? X({}, g.ALLOWED_NAMESPACES, go) : Wu, kr = ft(g, "ADD_URI_SAFE_ATTR") ? X(ci(ll), g.ADD_URI_SAFE_ATTR, ke) : ll, ol = ft(g, "ADD_DATA_URI_TAGS") ? X(ci(al), g.ADD_DATA_URI_TAGS, ke) : al, Pi = ft(g, "FORBID_CONTENTS") ? X({}, g.FORBID_CONTENTS, ke) : rl, dt = ft(g, "FORBID_TAGS") ? X({}, g.FORBID_TAGS, ke) : {}, Ii = ft(g, "FORBID_ATTR") ? X({}, g.FORBID_ATTR, ke) : {}, Mi = ft(g, "USE_PROFILES") ? g.USE_PROFILES : !1, ti = g.ALLOW_ARIA_ATTR !== !1, us = g.ALLOW_DATA_ATTR !== !1, cn = g.ALLOW_UNKNOWN_PROTOCOLS || !1, il = g.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Li = g.SAFE_FOR_TEMPLATES || !1, Sr = g.SAFE_FOR_XML !== !1, ii = g.WHOLE_DOCUMENT || !1, Ri = g.RETURN_DOM || !1, hn = g.RETURN_DOM_FRAGMENT || !1, dn = g.RETURN_TRUSTED_TYPE || !1, Dr = g.FORCE_BODY || !1, sl = g.SANITIZE_DOM !== !1, nl = g.SANITIZE_NAMED_PROPS || !1, Er = g.KEEP_CONTENT !== !1, fs = g.IN_PLACE || !1, V = g.ALLOWED_URI_REGEXP || jc, Oi = g.NAMESPACE || Ct, he = g.CUSTOM_ELEMENT_HANDLING || {}, g.CUSTOM_ELEMENT_HANDLING && cl(g.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (he.tagNameCheck = g.CUSTOM_ELEMENT_HANDLING.tagNameCheck), g.CUSTOM_ELEMENT_HANDLING && cl(g.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (he.attributeNameCheck = g.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), g.CUSTOM_ELEMENT_HANDLING && typeof g.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (he.allowCustomizedBuiltInElements = g.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), Li && (us = !1), hn && (Ri = !0), Mi && (z = X({}, qc), Q = [], Mi.html === !0 && (X(z, Gc), X(Q, Kc)), Mi.svg === !0 && (X(z, mo), X(Q, yo), X(Q, Hn)), Mi.svgFilters === !0 && (X(z, vo), X(Q, yo), X(Q, Hn)), Mi.mathMl === !0 && (X(z, bo), X(Q, Yc), X(Q, Hn))), g.ADD_TAGS && (z === _e && (z = ci(z)), X(z, g.ADD_TAGS, ke)), g.ADD_ATTR && (Q === St && (Q = ci(Q)), X(Q, g.ADD_ATTR, ke)), g.ADD_URI_SAFE_ATTR && X(kr, g.ADD_URI_SAFE_ATTR, ke), g.FORBID_CONTENTS && (Pi === rl && (Pi = ci(Pi)), X(Pi, g.FORBID_CONTENTS, ke)), Er && (z["#text"] = !0), ii && X(z, ["html", "head", "body"]), z.table && (X(z, ["tbody"]), delete dt.tbody), g.TRUSTED_TYPES_POLICY) {
          if (typeof g.TRUSTED_TYPES_POLICY.createHTML != "function") throw ks('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
          if (typeof g.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw ks('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
          E = g.TRUSTED_TYPES_POLICY, w = E.createHTML("");
        } else E === void 0 && (E = Gp(p, n)), E !== null && typeof w == "string" && (w = E.createHTML(""));
        $e && $e(g), Fi = g;
      }
    },
    hl = X({}, ["mi", "mo", "mn", "ms", "mtext"]),
    dl = X({}, ["annotation-xml"]),
    Ku = X({}, ["title", "style", "font", "a", "script"]),
    ul = X({}, [...mo, ...vo, ...Mp]),
    fl = X({}, [...bo, ...Pp]),
    Yu = function (g) {
      let T = D(g);
      (!T || !T.tagName) && (T = {
        namespaceURI: Oi,
        tagName: "template"
      });
      const F = Bn(g.tagName),
        de = Bn(T.tagName);
      return Ar[g.namespaceURI] ? g.namespaceURI === fn ? T.namespaceURI === Ct ? F === "svg" : T.namespaceURI === un ? F === "svg" && (de === "annotation-xml" || hl[de]) : !!ul[F] : g.namespaceURI === un ? T.namespaceURI === Ct ? F === "math" : T.namespaceURI === fn ? F === "math" && dl[de] : !!fl[F] : g.namespaceURI === Ct ? T.namespaceURI === fn && !dl[de] || T.namespaceURI === un && !hl[de] ? !1 : !fl[F] && (Ku[F] || !ul[F]) : !!(ps === "application/xhtml+xml" && Ar[g.namespaceURI]) : !1;
    },
    gt = function (g) {
      Ds(t.removed, {
        element: g
      });
      try {
        D(g).removeChild(g);
      } catch {
        v(g);
      }
    },
    pn = function (g, T) {
      try {
        Ds(t.removed, {
          attribute: T.getAttributeNode(g),
          from: T
        });
      } catch {
        Ds(t.removed, {
          attribute: null,
          from: T
        });
      }
      if (T.removeAttribute(g), g === "is" && !Q[g]) if (Ri || hn) try {
        gt(T);
      } catch {} else try {
        T.setAttribute(g, "");
      } catch {}
    },
    pl = function (g) {
      let T = null,
        F = null;
      if (Dr) g = "<remove></remove>" + g;else {
        const Ae = Vc(g, /^[\r\n\t ]+/);
        F = Ae && Ae[0];
      }
      ps === "application/xhtml+xml" && Oi === Ct && (g = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + g + "</body></html>");
      const de = E ? E.createHTML(g) : g;
      if (Oi === Ct) try {
        T = new f().parseFromString(de, ps);
      } catch {}
      if (!T || !T.documentElement) {
        T = S.createDocument(Oi, "template", null);
        try {
          T.documentElement.innerHTML = Tr ? w : de;
        } catch {}
      }
      const Le = T.body || T.documentElement;
      return g && F && Le.insertBefore(i.createTextNode(F), Le.childNodes[0] || null), Oi === Ct ? j.call(T, ii ? "html" : "body")[0] : ii ? T.documentElement : Le;
    },
    gl = function (g) {
      return I.call(g.ownerDocument || g, g, h.SHOW_ELEMENT | h.SHOW_COMMENT | h.SHOW_TEXT | h.SHOW_PROCESSING_INSTRUCTION | h.SHOW_CDATA_SECTION, null);
    },
    ml = function (g) {
      return g instanceof u && (typeof g.nodeName != "string" || typeof g.textContent != "string" || typeof g.removeChild != "function" || !(g.attributes instanceof d) || typeof g.removeAttribute != "function" || typeof g.setAttribute != "function" || typeof g.namespaceURI != "string" || typeof g.insertBefore != "function" || typeof g.hasChildNodes != "function");
    },
    vl = function (g) {
      return typeof a == "function" && g instanceof a;
    },
    Dt = function (g, T, F) {
      G[g] && Fn(G[g], de => {
        de.call(t, T, F, Fi);
      });
    },
    bl = function (g) {
      let T = null;
      if (Dt("beforeSanitizeElements", g, null), ml(g)) return gt(g), !0;
      const F = ke(g.nodeName);
      if (Dt("uponSanitizeElement", g, {
        tagName: F,
        allowedTags: z
      }), g.hasChildNodes() && !vl(g.firstElementChild) && ze(/<[/\w]/g, g.innerHTML) && ze(/<[/\w]/g, g.textContent) || g.nodeType === As.progressingInstruction || Sr && g.nodeType === As.comment && ze(/<[/\w]/g, g.data)) return gt(g), !0;
      if (!z[F] || dt[F]) {
        if (!dt[F] && wl(F) && (he.tagNameCheck instanceof RegExp && ze(he.tagNameCheck, F) || he.tagNameCheck instanceof Function && he.tagNameCheck(F))) return !1;
        if (Er && !Pi[F]) {
          const de = D(g) || g.parentNode,
            Le = C(g) || g.childNodes;
          if (Le && de) {
            const Ae = Le.length;
            for (let Ke = Ae - 1; Ke >= 0; --Ke) {
              const mt = _(Le[Ke], !0);
              mt.__removalCount = (g.__removalCount || 0) + 1, de.insertBefore(mt, y(g));
            }
          }
        }
        return gt(g), !0;
      }
      return g instanceof c && !Yu(g) || (F === "noscript" || F === "noembed" || F === "noframes") && ze(/<\/no(script|embed|frames)/i, g.innerHTML) ? (gt(g), !0) : (Li && g.nodeType === As.text && (T = g.textContent, Fn([$, He, ei], de => {
        T = Es(T, de, " ");
      }), g.textContent !== T && (Ds(t.removed, {
        element: g.cloneNode()
      }), g.textContent = T)), Dt("afterSanitizeElements", g, null), !1);
    },
    yl = function (g, T, F) {
      if (sl && (T === "id" || T === "name") && (F in i || F in qu)) return !1;
      if (!(us && !Ii[T] && ze(M, T))) {
        if (!(ti && ze(k, T))) {
          if (!Q[T] || Ii[T]) {
            if (!(wl(g) && (he.tagNameCheck instanceof RegExp && ze(he.tagNameCheck, g) || he.tagNameCheck instanceof Function && he.tagNameCheck(g)) && (he.attributeNameCheck instanceof RegExp && ze(he.attributeNameCheck, T) || he.attributeNameCheck instanceof Function && he.attributeNameCheck(T)) || T === "is" && he.allowCustomizedBuiltInElements && (he.tagNameCheck instanceof RegExp && ze(he.tagNameCheck, F) || he.tagNameCheck instanceof Function && he.tagNameCheck(F)))) return !1;
          } else if (!kr[T]) {
            if (!ze(V, Es(F, N, ""))) {
              if (!((T === "src" || T === "xlink:href" || T === "href") && g !== "script" && Np(F, "data:") === 0 && ol[g])) {
                if (!(cn && !ze(R, Es(F, N, "")))) {
                  if (F) return !1;
                }
              }
            }
          }
        }
      }
      return !0;
    },
    wl = function (g) {
      return g !== "annotation-xml" && Vc(g, B);
    },
    _l = function (g) {
      Dt("beforeSanitizeAttributes", g, null);
      const {
        attributes: T
      } = g;
      if (!T) return;
      const F = {
        attrName: "",
        attrValue: "",
        keepAttr: !0,
        allowedAttributes: Q
      };
      let de = T.length;
      for (; de--;) {
        const Le = T[de],
          {
            name: Ae,
            namespaceURI: Ke,
            value: mt
          } = Le,
          gs = ke(Ae);
        let Ue = Ae === "value" ? mt : Ip(mt);
        if (F.attrName = gs, F.attrValue = Ue, F.keepAttr = !0, F.forceKeepAttr = void 0, Dt("uponSanitizeAttribute", g, F), Ue = F.attrValue, F.forceKeepAttr || (pn(Ae, g), !F.keepAttr)) continue;
        if (!il && ze(/\/>/i, Ue)) {
          pn(Ae, g);
          continue;
        }
        Li && Fn([$, He, ei], Cl => {
          Ue = Es(Ue, Cl, " ");
        });
        const Sl = ke(g.nodeName);
        if (yl(Sl, gs, Ue)) {
          if (nl && (gs === "id" || gs === "name") && (pn(Ae, g), Ue = zu + Ue), Sr && ze(/((--!?|])>)|<\/(style|title)/i, Ue)) {
            pn(Ae, g);
            continue;
          }
          if (E && typeof p == "object" && typeof p.getAttributeType == "function" && !Ke) switch (p.getAttributeType(Sl, gs)) {
            case "TrustedHTML":
              {
                Ue = E.createHTML(Ue);
                break;
              }
            case "TrustedScriptURL":
              {
                Ue = E.createScriptURL(Ue);
                break;
              }
          }
          try {
            Ke ? g.setAttributeNS(Ke, Ae, Ue) : g.setAttribute(Ae, Ue), ml(g) ? gt(g) : Wc(t.removed);
          } catch {}
        }
      }
      Dt("afterSanitizeAttributes", g, null);
    },
    ju = function H(g) {
      let T = null;
      const F = gl(g);
      for (Dt("beforeSanitizeShadowDOM", g, null); T = F.nextNode();) Dt("uponSanitizeShadowNode", T, null), !bl(T) && (T.content instanceof r && H(T.content), _l(T));
      Dt("afterSanitizeShadowDOM", g, null);
    };
  return t.sanitize = function (H) {
    let g = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      T = null,
      F = null,
      de = null,
      Le = null;
    if (Tr = !H, Tr && (H = "<!-->"), typeof H != "string" && !vl(H)) if (typeof H.toString == "function") {
      if (H = H.toString(), typeof H != "string") throw ks("dirty is not a string, aborting");
    } else throw ks("toString is not a function");
    if (!t.isSupported) return H;
    if (Cr || xr(g), t.removed = [], typeof H == "string" && (fs = !1), fs) {
      if (H.nodeName) {
        const mt = ke(H.nodeName);
        if (!z[mt] || dt[mt]) throw ks("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (H instanceof a) T = pl("<!---->"), F = T.ownerDocument.importNode(H, !0), F.nodeType === As.element && F.nodeName === "BODY" || F.nodeName === "HTML" ? T = F : T.appendChild(F);else {
      if (!Ri && !Li && !ii && H.indexOf("<") === -1) return E && dn ? E.createHTML(H) : H;
      if (T = pl(H), !T) return Ri ? null : dn ? w : "";
    }
    T && Dr && gt(T.firstChild);
    const Ae = gl(fs ? H : T);
    for (; de = Ae.nextNode();) bl(de) || (de.content instanceof r && ju(de.content), _l(de));
    if (fs) return H;
    if (Ri) {
      if (hn) for (Le = P.call(T.ownerDocument); T.firstChild;) Le.appendChild(T.firstChild);else Le = T;
      return (Q.shadowroot || Q.shadowrootmode) && (Le = ue.call(s, Le, !0)), Le;
    }
    let Ke = ii ? T.outerHTML : T.innerHTML;
    return ii && z["!doctype"] && T.ownerDocument && T.ownerDocument.doctype && T.ownerDocument.doctype.name && ze(Xc, T.ownerDocument.doctype.name) && (Ke = "<!DOCTYPE " + T.ownerDocument.doctype.name + `>
` + Ke), Li && Fn([$, He, ei], mt => {
      Ke = Es(Ke, mt, " ");
    }), E && dn ? E.createHTML(Ke) : Ke;
  }, t.setConfig = function () {
    let H = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    xr(H), Cr = !0;
  }, t.clearConfig = function () {
    Fi = null, Cr = !1;
  }, t.isValidAttribute = function (H, g, T) {
    Fi || xr({});
    const F = ke(H),
      de = ke(g);
    return yl(F, de, T);
  }, t.addHook = function (H, g) {
    typeof g == "function" && (G[H] = G[H] || [], Ds(G[H], g));
  }, t.removeHook = function (H) {
    if (G[H]) return Wc(G[H]);
  }, t.removeHooks = function (H) {
    G[H] && (G[H] = []);
  }, t.removeAllHooks = function () {
    G = {};
  }, t;
}
var hi = Qc();
function qp(e) {
  return wo(e, 0);
}
function wo(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? Lt(349, t) : Array.isArray(e) ? Yp(e, t) : jp(e, t);
    case "string":
      return _o(e, t);
    case "boolean":
      return Kp(e, t);
    case "number":
      return Lt(e, t);
    case "undefined":
      return Lt(937, t);
    default:
      return Lt(617, t);
  }
}
function Lt(e, t) {
  return (t << 5) - t + e | 0;
}
function Kp(e, t) {
  return Lt(e ? 433 : 863, t);
}
function _o(e, t) {
  t = Lt(149417, t);
  for (let i = 0, s = e.length; i < s; i++) t = Lt(e.charCodeAt(i), t);
  return t;
}
function Yp(e, t) {
  return t = Lt(104579, t), e.reduce((i, s) => wo(s, i), t);
}
function jp(e, t) {
  return t = Lt(181387, t), Object.keys(e).sort().reduce((i, s) => (i = _o(s, i), wo(e[s], i)), t);
}
function So(e, t, i = 32) {
  const s = i - t,
    n = ~((1 << s) - 1);
  return (e << t | (n & e) >>> s) >>> 0;
}
function xs(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(i => i.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
var Xp = class Pu {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const i = t.length;
    if (i === 0) return;
    const s = this._buff;
    let n = this._buffLen,
      r = this._leftoverHighSurrogate,
      o,
      a;
    for (r !== 0 ? (o = r, a = -1, r = 0) : (o = t.charCodeAt(0), a = 0);;) {
      let c = o;
      if (Bf(o)) {
        if (a + 1 < i) {
          const h = t.charCodeAt(a + 1);
          gc(h) ? (a++, c = Hf(o, h)) : c = 65533;
        } else {
          r = o;
          break;
        }
      } else gc(o) && (c = 65533);
      if (n = this._push(s, n, c), a++, a < i) o = t.charCodeAt(a);else break;
    }
    this._buffLen = n, this._leftoverHighSurrogate = r;
  }
  _push(t, i, s) {
    return s < 128 ? t[i++] = s : s < 2048 ? (t[i++] = 192 | (s & 1984) >>> 6, t[i++] = 128 | (s & 63) >>> 0) : s < 65536 ? (t[i++] = 224 | (s & 61440) >>> 12, t[i++] = 128 | (s & 4032) >>> 6, t[i++] = 128 | (s & 63) >>> 0) : (t[i++] = 240 | (s & 1835008) >>> 18, t[i++] = 128 | (s & 258048) >>> 12, t[i++] = 128 | (s & 4032) >>> 6, t[i++] = 128 | (s & 63) >>> 0), i >= 64 && (this._step(), i -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), i;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), xs(this._h0) + xs(this._h1) + xs(this._h2) + xs(this._h3) + xs(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = Pu._bigBlock32,
      i = this._buffDV;
    for (let u = 0; u < 64; u += 4) t.setUint32(u, i.getUint32(u, !1), !1);
    for (let u = 64; u < 320; u += 4) t.setUint32(u, So(t.getUint32(u - 12, !1) ^ t.getUint32(u - 32, !1) ^ t.getUint32(u - 56, !1) ^ t.getUint32(u - 64, !1), 1), !1);
    let s = this._h0,
      n = this._h1,
      r = this._h2,
      o = this._h3,
      a = this._h4,
      c,
      h,
      d;
    for (let u = 0; u < 80; u++) u < 20 ? (c = n & r | ~n & o, h = 1518500249) : u < 40 ? (c = n ^ r ^ o, h = 1859775393) : u < 60 ? (c = n & r | n & o | r & o, h = 2400959708) : (c = n ^ r ^ o, h = 3395469782), d = So(s, 5) + c + a + h + t.getUint32(u * 4, !1) & 4294967295, a = o, o = r, r = So(n, 30), n = s, s = d;
    this._h0 = this._h0 + s & 4294967295, this._h1 = this._h1 + n & 4294967295, this._h2 = this._h2 + r & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
  }
};
Xp._bigBlock32 = new DataView(new ArrayBuffer(320));
function Un(e, t, i) {
  return Math.min(Math.max(e, t), i);
}
var Lv = Date.now(),
  Rv = 1800 * 1e3,
  Zp = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"],
  Jc = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...Zp, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"],
  Qp = "typescriptteam.native-preview",
  Jp = ["typescriptteam.vscode-typescript", Qp],
  eh = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...Jp, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"],
  Mv = [...eh],
  e0 = [...Jc, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"],
  t0 = [...Jc, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"],
  i0 = [...t0, ...eh],
  Pv = [...i0, ...e0],
  th = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage",
  Ov = `${th}.applicationUser`,
  Fv = `${th}.applicationUser.subscription`,
  s0 = "workbench.panel.aichat.view",
  Bv = s0 + ".aichat.chatdata",
  n0 = [.85, 1, 1.15, 1.3],
  r0 = "default",
  Hv = [r0, ...n0.map(e => `${e}`)],
  o0 = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"],
  a0 = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"],
  Uv = new Set([...o0, ...a0]),
  Wt = class {
    constructor(e, t, i) {
      this.owner = e, this.debugNameSource = t, this.referenceFn = i;
    }
    getDebugName(e) {
      return l0(e, this);
    }
  },
  ih = new Map(),
  Co = new WeakMap();
function l0(e, t) {
  const i = Co.get(e);
  if (i) return i;
  const s = c0(e, t);
  if (s) {
    let n = ih.get(s) ?? 0;
    n++, ih.set(s, n);
    const r = n === 1 ? s : `${s}#${n}`;
    return Co.set(e, r), r;
  }
}
function c0(e, t) {
  const i = Co.get(e);
  if (i) return i;
  const s = t.owner ? d0(t.owner) + "." : "";
  let n;
  const r = t.debugNameSource;
  if (r !== void 0) if (typeof r == "function") {
    if (n = r(), n !== void 0) return s + n;
  } else return s + r;
  const o = t.referenceFn;
  if (o !== void 0 && (n = Do(o), n !== void 0)) return s + n;
  if (t.owner !== void 0) {
    const a = h0(t.owner, e);
    if (a !== void 0) return s + a;
  }
}
function h0(e, t) {
  for (const i in e) if (e[i] === t) return i;
}
var sh = new Map(),
  nh = new WeakMap();
function d0(e) {
  const t = nh.get(e);
  if (t) return t;
  const i = rh(e) ?? "Object";
  let s = sh.get(i) ?? 0;
  s++, sh.set(i, s);
  const n = s === 1 ? i : `${i}#${s}`;
  return nh.set(e, n), n;
}
function rh(e) {
  const t = e.constructor;
  if (t) return t.name === "Object" ? void 0 : t.name;
}
function Do(e) {
  const t = e.toString(),
    s = /\/\*\*\s*@description\s*([^*]*)\*\//.exec(t);
  return (s ? s[1] : void 0)?.trim();
}
var Yi = (e, t) => e === t,
  di;
function Eo(e) {
  di ? di instanceof oh ? di.loggers.push(e) : di = new oh([di, e]) : di = e;
}
function Ee() {
  return di;
}
var ko = void 0;
function u0(e) {
  ko = e;
}
function f0(e) {
  ko && ko(e);
}
var oh = class {
    constructor(e) {
      this.loggers = e;
    }
    handleObservableCreated(e) {
      for (const t of this.loggers) t.handleObservableCreated(e);
    }
    handleOnListenerCountChanged(e, t) {
      for (const i of this.loggers) i.handleOnListenerCountChanged(e, t);
    }
    handleObservableUpdated(e, t) {
      for (const i of this.loggers) i.handleObservableUpdated(e, t);
    }
    handleAutorunCreated(e) {
      for (const t of this.loggers) t.handleAutorunCreated(e);
    }
    handleAutorunDisposed(e) {
      for (const t of this.loggers) t.handleAutorunDisposed(e);
    }
    handleAutorunDependencyChanged(e, t, i) {
      for (const s of this.loggers) s.handleAutorunDependencyChanged(e, t, i);
    }
    handleAutorunStarted(e) {
      for (const t of this.loggers) t.handleAutorunStarted(e);
    }
    handleAutorunFinished(e) {
      for (const t of this.loggers) t.handleAutorunFinished(e);
    }
    handleDerivedDependencyChanged(e, t, i) {
      for (const s of this.loggers) s.handleDerivedDependencyChanged(e, t, i);
    }
    handleDerivedCleared(e) {
      for (const t of this.loggers) t.handleDerivedCleared(e);
    }
    handleBeginTransaction(e) {
      for (const t of this.loggers) t.handleBeginTransaction(e);
    }
    handleEndTransaction(e) {
      for (const t of this.loggers) t.handleEndTransaction(e);
    }
  },
  ah;
function p0(e) {
  ah = e;
}
var lh;
function g0(e) {
  lh = e;
}
var To;
function m0(e) {
  To = e;
}
var ch = class {
    get TChange() {
      return null;
    }
    reportChanges() {
      this.get();
    }
    read(e) {
      return e ? e.readObservable(this) : this.get();
    }
    map(e, t) {
      const i = t === void 0 ? void 0 : e,
        s = t === void 0 ? e : t;
      return To({
        owner: i,
        debugName: () => {
          const n = Do(s);
          if (n !== void 0) return n;
          const o = /^\s*\(?\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*\)?\s*=>\s*\1(?:\??)\.([a-zA-Z_$][a-zA-Z_$0-9]*)\s*$/.exec(s.toString());
          if (o) return `${this.debugName}.${o[2]}`;
          if (!i) return `${this.debugName} (mapped)`;
        },
        debugReferenceFn: s
      }, n => s(this.read(n), n));
    }
    flatten() {
      return To({
        owner: void 0,
        debugName: () => `${this.debugName} (flattened)`
      }, e => this.read(e).read(e));
    }
    recomputeInitiallyAndOnChange(e, t) {
      return e.add(ah(this, t)), this;
    }
    keepObserved(e) {
      return e.add(lh(this)), this;
    }
    get debugValue() {
      return this.get();
    }
  },
  Ao = class extends ch {
    constructor() {
      super(), this._observers = new Set(), Ee()?.handleObservableCreated(this);
    }
    addObserver(e) {
      const t = this._observers.size;
      this._observers.add(e), t === 0 && this.onFirstObserverAdded(), t !== this._observers.size && Ee()?.handleOnListenerCountChanged(this, this._observers.size);
    }
    removeObserver(e) {
      const t = this._observers.delete(e);
      t && this._observers.size === 0 && this.onLastObserverRemoved(), t && Ee()?.handleOnListenerCountChanged(this, this._observers.size);
    }
    onFirstObserverAdded() {}
    onLastObserverRemoved() {}
    log() {
      const e = !!Ee();
      return f0(this), e || Ee()?.handleObservableCreated(this), this;
    }
    debugGetObservers() {
      return this._observers;
    }
  };
function hh(e, t) {
  const i = new dh(e, t);
  try {
    e(i);
  } finally {
    i.finish();
  }
}
function v0(e, t, i) {
  e ? t(e) : hh(t, i);
}
var dh = class {
  constructor(e, t) {
    this._fn = e, this._getDebugName = t, this._updatingObservers = [], Ee()?.handleBeginTransaction(this);
  }
  getDebugName() {
    return this._getDebugName ? this._getDebugName() : Do(this._fn);
  }
  updateObserver(e, t) {
    if (!this._updatingObservers) {
      uh("Transaction already finished!"), hh(i => {
        i.updateObserver(e, t);
      });
      return;
    }
    this._updatingObservers.push({
      observer: e,
      observable: t
    }), e.beginUpdate(t);
  }
  finish() {
    const e = this._updatingObservers;
    if (!e) {
      uh("transaction.finish() has already been called!");
      return;
    }
    for (let t = 0; t < e.length; t++) {
      const {
        observer: i,
        observable: s
      } = e[t];
      i.endUpdate(s);
    }
    this._updatingObservers = null, Ee()?.handleEndTransaction(this);
  }
  debugGetUpdatingObservers() {
    return this._updatingObservers;
  }
};
function uh(e) {
  const t = new Error("BugIndicatingErrorRecovery: " + e);
  vt(t), console.error("recovered from an error that indicates a bug", t);
}
function fh(e, t) {
  let i;
  return typeof e == "string" ? i = new Wt(void 0, e, void 0) : i = new Wt(e, void 0, void 0), new xo(i, t, Yi);
}
var xo = class extends Ao {
  constructor(e, t, i) {
    super(), this._debugNameData = e, this._equalityComparator = i, this._value = t, Ee()?.handleObservableUpdated(this, {
      hadValue: !1,
      newValue: t,
      change: void 0,
      didChange: !0,
      oldValue: void 0
    });
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "ObservableValue";
  }
  get() {
    return this._value;
  }
  set(e, t, i) {
    if (i === void 0 && this._equalityComparator(this._value, e)) return;
    let s;
    t || (t = s = new dh(() => {}, () => `Setting ${this.debugName}`));
    try {
      const n = this._value;
      this._setValue(e), Ee()?.handleObservableUpdated(this, {
        oldValue: n,
        newValue: e,
        change: i,
        didChange: !0,
        hadValue: !0
      });
      for (const r of this._observers) t.updateObserver(r, this), r.handleChange(this, i);
    } finally {
      s && s.finish();
    }
  }
  toString() {
    return `${this.debugName}: ${this._value}`;
  }
  _setValue(e) {
    this._value = e;
  }
  debugGetState() {
    return {
      value: this._value
    };
  }
  debugSetValue(e) {
    this._value = e;
  }
};
function $n(e) {
  return new No(new Wt(void 0, void 0, e), e, void 0, void 0);
}