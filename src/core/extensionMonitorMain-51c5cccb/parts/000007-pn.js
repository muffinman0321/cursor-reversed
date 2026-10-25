function pn() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Za();
  const t = E => pn(E);
  if (t.version = "3.1.7", t.removed = [], !e || !e.document || e.document.nodeType !== Vt.document) return t.isSupported = !1, t;
  let {
    document: r
  } = e;
  const n = r,
    s = n.currentScript,
    {
      DocumentFragment: o,
      HTMLTemplateElement: a,
      Node: l,
      Element: c,
      NodeFilter: d,
      NamedNodeMap: f = e.NamedNodeMap || e.MozNamedAttrMap,
      HTMLFormElement: h,
      DOMParser: p,
      trustedTypes: y
    } = e,
    O = c.prototype,
    M = Ft(O, "cloneNode"),
    U = Ft(O, "remove"),
    se = Ft(O, "nextSibling"),
    ue = Ft(O, "childNodes"),
    V = Ft(O, "parentNode");
  if (typeof a == "function") {
    const E = r.createElement("template");
    E.content && E.content.ownerDocument && (r = E.content.ownerDocument);
  }
  let W,
    C = "";
  const {
      implementation: k,
      createNodeIterator: N,
      createDocumentFragment: q,
      getElementsByTagName: he
    } = r,
    {
      importNode: it
    } = n;
  let fe = {};
  t.isSupported = typeof tn == "function" && typeof V == "function" && k && k.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: Et,
    ERB_EXPR: St,
    TMPLIT_EXPR: Tt,
    DATA_ATTR: b,
    ARIA_ATTR: m,
    IS_SCRIPT_OR_DATA: _,
    ATTR_WHITESPACE: v,
    CUSTOM_ELEMENT: A
  } = fn;
  let {
      IS_ALLOWED_URI: T
    } = fn,
    S = null;
  const H = R({}, [...an, ...t1, ...r1, ...i1, ...ln]);
  let L = null;
  const ke = R({}, [...cn, ...n1, ...dn, ...mr]);
  let B = Object.seal(nn(null, {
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
    be = null,
    nt = null,
    ze = !0,
    Ot = !0,
    Gt = !1,
    L1 = !0,
    st = !1,
    Cr = !0,
    Ge = !1,
    Ar = !1,
    Er = !1,
    ot = !1,
    qt = !1,
    jt = !1,
    N1 = !0,
    x1 = !1;
  const gs = "user-content-";
  let Sr = !0,
    kt = !1,
    at = {},
    lt = null;
  const M1 = R({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let P1 = null;
  const U1 = R({}, ["audio", "video", "img", "source", "image", "track"]);
  let Tr = null;
  const F1 = R({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
    Yt = "http://www.w3.org/1998/Math/MathML",
    Zt = "http://www.w3.org/2000/svg",
    Ie = "http://www.w3.org/1999/xhtml";
  let ct = Ie,
    Or = !1,
    kr = null;
  const vs = R({}, [Yt, Zt, Ie], e1);
  let It = null;
  const ys = ["application/xhtml+xml", "text/html"],
    _s = "text/html";
  let Z = null,
    dt = null;
  const bs = r.createElement("form"),
    V1 = function (u) {
      return u instanceof RegExp || u instanceof Function;
    },
    Ir = function () {
      let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!(dt && dt === u)) {
        if ((!u || typeof u != "object") && (u = {}), u = Qe(u), It = ys.indexOf(u.PARSER_MEDIA_TYPE) === -1 ? _s : u.PARSER_MEDIA_TYPE, Z = It === "application/xhtml+xml" ? e1 : pr, S = Ce(u, "ALLOWED_TAGS") ? R({}, u.ALLOWED_TAGS, Z) : H, L = Ce(u, "ALLOWED_ATTR") ? R({}, u.ALLOWED_ATTR, Z) : ke, kr = Ce(u, "ALLOWED_NAMESPACES") ? R({}, u.ALLOWED_NAMESPACES, e1) : vs, Tr = Ce(u, "ADD_URI_SAFE_ATTR") ? R(Qe(F1), u.ADD_URI_SAFE_ATTR, Z) : F1, P1 = Ce(u, "ADD_DATA_URI_TAGS") ? R(Qe(U1), u.ADD_DATA_URI_TAGS, Z) : U1, lt = Ce(u, "FORBID_CONTENTS") ? R({}, u.FORBID_CONTENTS, Z) : M1, be = Ce(u, "FORBID_TAGS") ? R({}, u.FORBID_TAGS, Z) : {}, nt = Ce(u, "FORBID_ATTR") ? R({}, u.FORBID_ATTR, Z) : {}, at = Ce(u, "USE_PROFILES") ? u.USE_PROFILES : !1, ze = u.ALLOW_ARIA_ATTR !== !1, Ot = u.ALLOW_DATA_ATTR !== !1, Gt = u.ALLOW_UNKNOWN_PROTOCOLS || !1, L1 = u.ALLOW_SELF_CLOSE_IN_ATTR !== !1, st = u.SAFE_FOR_TEMPLATES || !1, Cr = u.SAFE_FOR_XML !== !1, Ge = u.WHOLE_DOCUMENT || !1, ot = u.RETURN_DOM || !1, qt = u.RETURN_DOM_FRAGMENT || !1, jt = u.RETURN_TRUSTED_TYPE || !1, Er = u.FORCE_BODY || !1, N1 = u.SANITIZE_DOM !== !1, x1 = u.SANITIZE_NAMED_PROPS || !1, Sr = u.KEEP_CONTENT !== !1, kt = u.IN_PLACE || !1, T = u.ALLOWED_URI_REGEXP || un, ct = u.NAMESPACE || Ie, B = u.CUSTOM_ELEMENT_HANDLING || {}, u.CUSTOM_ELEMENT_HANDLING && V1(u.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (B.tagNameCheck = u.CUSTOM_ELEMENT_HANDLING.tagNameCheck), u.CUSTOM_ELEMENT_HANDLING && V1(u.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (B.attributeNameCheck = u.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), u.CUSTOM_ELEMENT_HANDLING && typeof u.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (B.allowCustomizedBuiltInElements = u.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), st && (Ot = !1), qt && (ot = !0), at && (S = R({}, ln), L = [], at.html === !0 && (R(S, an), R(L, cn)), at.svg === !0 && (R(S, t1), R(L, n1), R(L, mr)), at.svgFilters === !0 && (R(S, r1), R(L, n1), R(L, mr)), at.mathMl === !0 && (R(S, i1), R(L, dn), R(L, mr))), u.ADD_TAGS && (S === H && (S = Qe(S)), R(S, u.ADD_TAGS, Z)), u.ADD_ATTR && (L === ke && (L = Qe(L)), R(L, u.ADD_ATTR, Z)), u.ADD_URI_SAFE_ATTR && R(Tr, u.ADD_URI_SAFE_ATTR, Z), u.FORBID_CONTENTS && (lt === M1 && (lt = Qe(lt)), R(lt, u.FORBID_CONTENTS, Z)), Sr && (S["#text"] = !0), Ge && R(S, ["html", "head", "body"]), S.table && (R(S, ["tbody"]), delete be.tbody), u.TRUSTED_TYPES_POLICY) {
          if (typeof u.TRUSTED_TYPES_POLICY.createHTML != "function") throw Ut('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
          if (typeof u.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Ut('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
          W = u.TRUSTED_TYPES_POLICY, C = W.createHTML("");
        } else W === void 0 && (W = Xa(y, s)), W !== null && typeof C == "string" && (C = W.createHTML(""));
        re && re(u), dt = u;
      }
    },
    B1 = R({}, ["mi", "mo", "mn", "ms", "mtext"]),
    K1 = R({}, ["annotation-xml"]),
    ws = R({}, ["title", "style", "font", "a", "script"]),
    $1 = R({}, [...t1, ...r1, ...Ba]),
    W1 = R({}, [...i1, ...Ka]),
    Cs = function (u) {
      let g = V(u);
      (!g || !g.tagName) && (g = {
        namespaceURI: ct,
        tagName: "template"
      });
      const w = pr(u.tagName),
        K = pr(g.tagName);
      return kr[u.namespaceURI] ? u.namespaceURI === Zt ? g.namespaceURI === Ie ? w === "svg" : g.namespaceURI === Yt ? w === "svg" && (K === "annotation-xml" || B1[K]) : !!$1[w] : u.namespaceURI === Yt ? g.namespaceURI === Ie ? w === "math" : g.namespaceURI === Zt ? w === "math" && K1[K] : !!W1[w] : u.namespaceURI === Ie ? g.namespaceURI === Zt && !K1[K] || g.namespaceURI === Yt && !B1[K] ? !1 : !W1[w] && (ws[w] || !$1[w]) : !!(It === "application/xhtml+xml" && kr[u.namespaceURI]) : !1;
    },
    Ee = function (u) {
      Mt(t.removed, {
        element: u
      });
      try {
        V(u).removeChild(u);
      } catch {
        U(u);
      }
    },
    Xt = function (u, g) {
      try {
        Mt(t.removed, {
          attribute: g.getAttributeNode(u),
          from: g
        });
      } catch {
        Mt(t.removed, {
          attribute: null,
          from: g
        });
      }
      if (g.removeAttribute(u), u === "is" && !L[u]) if (ot || qt) try {
        Ee(g);
      } catch {} else try {
        g.setAttribute(u, "");
      } catch {}
    },
    H1 = function (u) {
      let g = null,
        w = null;
      if (Er) u = "<remove></remove>" + u;else {
        const Q = on(u, /^[\r\n\t ]+/);
        w = Q && Q[0];
      }
      It === "application/xhtml+xml" && ct === Ie && (u = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + u + "</body></html>");
      const K = W ? W.createHTML(u) : u;
      if (ct === Ie) try {
        g = new p().parseFromString(K, It);
      } catch {}
      if (!g || !g.documentElement) {
        g = k.createDocument(ct, "template", null);
        try {
          g.documentElement.innerHTML = Or ? C : K;
        } catch {}
      }
      const J = g.body || g.documentElement;
      return u && w && J.insertBefore(r.createTextNode(w), J.childNodes[0] || null), ct === Ie ? he.call(g, Ge ? "html" : "body")[0] : Ge ? g.documentElement : J;
    },
    z1 = function (u) {
      return N.call(u.ownerDocument || u, u, d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION, null);
    },
    G1 = function (u) {
      return u instanceof h && (typeof u.nodeName != "string" || typeof u.textContent != "string" || typeof u.removeChild != "function" || !(u.attributes instanceof f) || typeof u.removeAttribute != "function" || typeof u.setAttribute != "function" || typeof u.namespaceURI != "string" || typeof u.insertBefore != "function" || typeof u.hasChildNodes != "function");
    },
    q1 = function (u) {
      return typeof l == "function" && u instanceof l;
    },
    De = function (u, g, w) {
      fe[u] && fr(fe[u], K => {
        K.call(t, g, w, dt);
      });
    },
    j1 = function (u) {
      let g = null;
      if (De("beforeSanitizeElements", u, null), G1(u)) return Ee(u), !0;
      const w = Z(u.nodeName);
      if (De("uponSanitizeElement", u, {
        tagName: w,
        allowedTags: S
      }), u.hasChildNodes() && !q1(u.firstElementChild) && ie(/<[/\w]/g, u.innerHTML) && ie(/<[/\w]/g, u.textContent) || u.nodeType === Vt.progressingInstruction || Cr && u.nodeType === Vt.comment && ie(/<[/\w]/g, u.data)) return Ee(u), !0;
      if (!S[w] || be[w]) {
        if (!be[w] && Z1(w) && (B.tagNameCheck instanceof RegExp && ie(B.tagNameCheck, w) || B.tagNameCheck instanceof Function && B.tagNameCheck(w))) return !1;
        if (Sr && !lt[w]) {
          const K = V(u) || u.parentNode,
            J = ue(u) || u.childNodes;
          if (J && K) {
            const Q = J.length;
            for (let oe = Q - 1; oe >= 0; --oe) {
              const Se = M(J[oe], !0);
              Se.__removalCount = (u.__removalCount || 0) + 1, K.insertBefore(Se, se(u));
            }
          }
        }
        return Ee(u), !0;
      }
      return u instanceof c && !Cs(u) || (w === "noscript" || w === "noembed" || w === "noframes") && ie(/<\/no(script|embed|frames)/i, u.innerHTML) ? (Ee(u), !0) : (st && u.nodeType === Vt.text && (g = u.textContent, fr([Et, St, Tt], K => {
        g = Pt(g, K, " ");
      }), u.textContent !== g && (Mt(t.removed, {
        element: u.cloneNode()
      }), u.textContent = g)), De("afterSanitizeElements", u, null), !1);
    },
    Y1 = function (u, g, w) {
      if (N1 && (g === "id" || g === "name") && (w in r || w in bs)) return !1;
      if (!(Ot && !nt[g] && ie(b, g))) {
        if (!(ze && ie(m, g))) {
          if (!L[g] || nt[g]) {
            if (!(Z1(u) && (B.tagNameCheck instanceof RegExp && ie(B.tagNameCheck, u) || B.tagNameCheck instanceof Function && B.tagNameCheck(u)) && (B.attributeNameCheck instanceof RegExp && ie(B.attributeNameCheck, g) || B.attributeNameCheck instanceof Function && B.attributeNameCheck(g)) || g === "is" && B.allowCustomizedBuiltInElements && (B.tagNameCheck instanceof RegExp && ie(B.tagNameCheck, w) || B.tagNameCheck instanceof Function && B.tagNameCheck(w)))) return !1;
          } else if (!Tr[g]) {
            if (!ie(T, Pt(w, v, ""))) {
              if (!((g === "src" || g === "xlink:href" || g === "href") && u !== "script" && Pa(w, "data:") === 0 && P1[u])) {
                if (!(Gt && !ie(_, Pt(w, v, "")))) {
                  if (w) return !1;
                }
              }
            }
          }
        }
      }
      return !0;
    },
    Z1 = function (u) {
      return u !== "annotation-xml" && on(u, A);
    },
    X1 = function (u) {
      De("beforeSanitizeAttributes", u, null);
      const {
        attributes: g
      } = u;
      if (!g) return;
      const w = {
        attrName: "",
        attrValue: "",
        keepAttr: !0,
        allowedAttributes: L
      };
      let K = g.length;
      for (; K--;) {
        const J = g[K],
          {
            name: Q,
            namespaceURI: oe,
            value: Se
          } = J,
          Dt = Z(Q);
        let te = Q === "value" ? Se : Ua(Se);
        if (w.attrName = Dt, w.attrValue = te, w.keepAttr = !0, w.forceKeepAttr = void 0, De("uponSanitizeAttribute", u, w), te = w.attrValue, w.forceKeepAttr || (Xt(Q, u), !w.keepAttr)) continue;
        if (!L1 && ie(/\/>/i, te)) {
          Xt(Q, u);
          continue;
        }
        st && fr([Et, St, Tt], J1 => {
          te = Pt(te, J1, " ");
        });
        const Q1 = Z(u.nodeName);
        if (Y1(Q1, Dt, te)) {
          if (x1 && (Dt === "id" || Dt === "name") && (Xt(Q, u), te = gs + te), Cr && ie(/((--!?|])>)|<\/(style|title)/i, te)) {
            Xt(Q, u);
            continue;
          }
          if (W && typeof y == "object" && typeof y.getAttributeType == "function" && !oe) switch (y.getAttributeType(Q1, Dt)) {
            case "TrustedHTML":
              {
                te = W.createHTML(te);
                break;
              }
            case "TrustedScriptURL":
              {
                te = W.createScriptURL(te);
                break;
              }
          }
          try {
            oe ? u.setAttributeNS(oe, Q, te) : u.setAttribute(Q, te), G1(u) ? Ee(u) : sn(t.removed);
          } catch {}
        }
      }
      De("afterSanitizeAttributes", u, null);
    },
    As = function E(u) {
      let g = null;
      const w = z1(u);
      for (De("beforeSanitizeShadowDOM", u, null); g = w.nextNode();) De("uponSanitizeShadowNode", g, null), !j1(g) && (g.content instanceof o && E(g.content), X1(g));
      De("afterSanitizeShadowDOM", u, null);
    };
  return t.sanitize = function (E) {
    let u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      g = null,
      w = null,
      K = null,
      J = null;
    if (Or = !E, Or && (E = "<!-->"), typeof E != "string" && !q1(E)) if (typeof E.toString == "function") {
      if (E = E.toString(), typeof E != "string") throw Ut("dirty is not a string, aborting");
    } else throw Ut("toString is not a function");
    if (!t.isSupported) return E;
    if (Ar || Ir(u), t.removed = [], typeof E == "string" && (kt = !1), kt) {
      if (E.nodeName) {
        const Se = Z(E.nodeName);
        if (!S[Se] || be[Se]) throw Ut("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (E instanceof l) g = H1("<!---->"), w = g.ownerDocument.importNode(E, !0), w.nodeType === Vt.element && w.nodeName === "BODY" || w.nodeName === "HTML" ? g = w : g.appendChild(w);else {
      if (!ot && !st && !Ge && E.indexOf("<") === -1) return W && jt ? W.createHTML(E) : E;
      if (g = H1(E), !g) return ot ? null : jt ? C : "";
    }
    g && Er && Ee(g.firstChild);
    const Q = z1(kt ? E : g);
    for (; K = Q.nextNode();) j1(K) || (K.content instanceof o && As(K.content), X1(K));
    if (kt) return E;
    if (ot) {
      if (qt) for (J = q.call(g.ownerDocument); g.firstChild;) J.appendChild(g.firstChild);else J = g;
      return (L.shadowroot || L.shadowrootmode) && (J = it.call(n, J, !0)), J;
    }
    let oe = Ge ? g.outerHTML : g.innerHTML;
    return Ge && S["!doctype"] && g.ownerDocument && g.ownerDocument.doctype && g.ownerDocument.doctype.name && ie(hn, g.ownerDocument.doctype.name) && (oe = "<!DOCTYPE " + g.ownerDocument.doctype.name + `>
` + oe), st && fr([Et, St, Tt], Se => {
      oe = Pt(oe, Se, " ");
    }), W && jt ? W.createHTML(oe) : oe;
  }, t.setConfig = function () {
    let E = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Ir(E), Ar = !0;
  }, t.clearConfig = function () {
    dt = null, Ar = !1;
  }, t.isValidAttribute = function (E, u, g) {
    dt || Ir({});
    const w = Z(E),
      K = Z(u);
    return Y1(w, K, g);
  }, t.addHook = function (E, u) {
    typeof u == "function" && (fe[E] = fe[E] || [], Mt(fe[E], u));
  }, t.removeHook = function (E) {
    if (fe[E]) return sn(fe[E]);
  }, t.removeHooks = function (E) {
    fe[E] && (fe[E] = []);
  }, t.removeAllHooks = function () {
    fe = {};
  }, t;
}
var k2 = pn();
function Qa(e) {
  return s1(e, 0);
}
function s1(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? Fe(349, t) : Array.isArray(e) ? e0(e, t) : t0(e, t);
    case "string":
      return mn(e, t);
    case "boolean":
      return Ja(e, t);
    case "number":
      return Fe(e, t);
    case "undefined":
      return Fe(937, t);
    default:
      return Fe(617, t);
  }
}
function Fe(e, t) {
  return (t << 5) - t + e | 0;
}
function Ja(e, t) {
  return Fe(e ? 433 : 863, t);
}
function mn(e, t) {
  t = Fe(149417, t);
  for (let r = 0, n = e.length; r < n; r++) t = Fe(e.charCodeAt(r), t);
  return t;
}
function e0(e, t) {
  return t = Fe(104579, t), e.reduce((r, n) => s1(n, r), t);
}
function t0(e, t) {
  return t = Fe(181387, t), Object.keys(e).sort().reduce((r, n) => (r = mn(n, r), s1(e[n], r)), t);
}
function o1(e, t, r = 32) {
  const n = r - t,
    s = ~((1 << n) - 1);
  return (e << t | (s & e) >>> n) >>> 0;
}
function Bt(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(r => r.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
var r0 = class ps {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const r = t.length;
    if (r === 0) return;
    const n = this._buff;
    let s = this._buffLen,
      o = this._leftoverHighSurrogate,
      a,
      l;
    for (o !== 0 ? (a = o, l = -1, o = 0) : (a = t.charCodeAt(0), l = 0);;) {
      let c = a;
      if (sa(a)) {
        if (l + 1 < r) {
          const d = t.charCodeAt(l + 1);
          Ui(d) ? (l++, c = oa(a, d)) : c = 65533;
        } else {
          o = a;
          break;
        }
      } else Ui(a) && (c = 65533);
      if (s = this._push(n, s, c), l++, l < r) a = t.charCodeAt(l);else break;
    }
    this._buffLen = s, this._leftoverHighSurrogate = o;
  }
  _push(t, r, n) {
    return n < 128 ? t[r++] = n : n < 2048 ? (t[r++] = 192 | (n & 1984) >>> 6, t[r++] = 128 | (n & 63) >>> 0) : n < 65536 ? (t[r++] = 224 | (n & 61440) >>> 12, t[r++] = 128 | (n & 4032) >>> 6, t[r++] = 128 | (n & 63) >>> 0) : (t[r++] = 240 | (n & 1835008) >>> 18, t[r++] = 128 | (n & 258048) >>> 12, t[r++] = 128 | (n & 4032) >>> 6, t[r++] = 128 | (n & 63) >>> 0), r >= 64 && (this._step(), r -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), r;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), Bt(this._h0) + Bt(this._h1) + Bt(this._h2) + Bt(this._h3) + Bt(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = ps._bigBlock32,
      r = this._buffDV;
    for (let h = 0; h < 64; h += 4) t.setUint32(h, r.getUint32(h, !1), !1);
    for (let h = 64; h < 320; h += 4) t.setUint32(h, o1(t.getUint32(h - 12, !1) ^ t.getUint32(h - 32, !1) ^ t.getUint32(h - 56, !1) ^ t.getUint32(h - 64, !1), 1), !1);
    let n = this._h0,
      s = this._h1,
      o = this._h2,
      a = this._h3,
      l = this._h4,
      c,
      d,
      f;
    for (let h = 0; h < 80; h++) h < 20 ? (c = s & o | ~s & a, d = 1518500249) : h < 40 ? (c = s ^ o ^ a, d = 1859775393) : h < 60 ? (c = s & o | s & a | o & a, d = 2400959708) : (c = s ^ o ^ a, d = 3395469782), f = o1(n, 5) + c + l + d + t.getUint32(h * 4, !1) & 4294967295, l = a, a = o, o = o1(s, 30), s = n, n = f;
    this._h0 = this._h0 + n & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + o & 4294967295, this._h3 = this._h3 + a & 4294967295, this._h4 = this._h4 + l & 4294967295;
  }
};
r0._bigBlock32 = new DataView(new ArrayBuffer(320));
var I2 = Date.now(),
  D2 = 1800 * 1e3,
  i0 = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"],
  gn = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...i0, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"],
  n0 = "typescriptteam.native-preview",
  s0 = ["typescriptteam.vscode-typescript", n0],
  vn = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...s0, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"],
  R2 = [...vn],
  o0 = [...gn, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"],
  a0 = [...gn, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"],
  l0 = [...a0, ...vn],
  L2 = [...l0, ...o0],
  yn = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage",
  N2 = `${yn}.applicationUser`,
  x2 = `${yn}.applicationUser.subscription`,
  c0 = "workbench.panel.aichat.view",
  M2 = c0 + ".aichat.chatdata",
  d0 = [.85, 1, 1.15, 1.3],
  u0 = "default",
  P2 = [u0, ...d0.map(e => `${e}`)],
  h0 = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"],
  f0 = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"],
  U2 = new Set([...h0, ...f0]),
  We = class {
    constructor(e, t, r) {
      this.owner = e, this.debugNameSource = t, this.referenceFn = r;
    }
    getDebugName(e) {
      return p0(e, this);
    }
  },
  _n = new Map(),
  a1 = new WeakMap();
function p0(e, t) {
  const r = a1.get(e);
  if (r) return r;
  const n = m0(e, t);
  if (n) {
    let s = _n.get(n) ?? 0;
    s++, _n.set(n, s);
    const o = s === 1 ? n : `${n}#${s}`;
    return a1.set(e, o), o;
  }
}
function m0(e, t) {
  const r = a1.get(e);
  if (r) return r;
  const n = t.owner ? v0(t.owner) + "." : "";
  let s;
  const o = t.debugNameSource;
  if (o !== void 0) if (typeof o == "function") {
    if (s = o(), s !== void 0) return n + s;
  } else return n + o;
  const a = t.referenceFn;
  if (a !== void 0 && (s = l1(a), s !== void 0)) return n + s;
  if (t.owner !== void 0) {
    const l = g0(t.owner, e);
    if (l !== void 0) return n + l;
  }
}
function g0(e, t) {
  for (const r in e) if (e[r] === t) return r;
}
var bn = new Map(),
  wn = new WeakMap();
function v0(e) {
  const t = wn.get(e);
  if (t) return t;
  const r = Cn(e) ?? "Object";
  let n = bn.get(r) ?? 0;
  n++, bn.set(r, n);
  const s = n === 1 ? r : `${r}#${n}`;
  return wn.set(e, s), s;
}
function Cn(e) {
  const t = e.constructor;
  if (t) return t.name === "Object" ? void 0 : t.name;
}
function l1(e) {
  const t = e.toString(),
    n = /\/\*\*\s*@description\s*([^*]*)\*\//.exec(t);
  return (n ? n[1] : void 0)?.trim();
}
var _t = (e, t) => e === t,
  Je;
function c1(e) {
  Je ? Je instanceof An ? Je.loggers.push(e) : Je = new An([Je, e]) : Je = e;
}
function Y() {
  return Je;
}
var d1 = void 0;
function y0(e) {
  d1 = e;
}
function _0(e) {
  d1 && d1(e);
}
var An = class {
    constructor(e) {
      this.loggers = e;
    }
    handleObservableCreated(e) {
      for (const t of this.loggers) t.handleObservableCreated(e);
    }
    handleOnListenerCountChanged(e, t) {
      for (const r of this.loggers) r.handleOnListenerCountChanged(e, t);
    }
    handleObservableUpdated(e, t) {
      for (const r of this.loggers) r.handleObservableUpdated(e, t);
    }
    handleAutorunCreated(e) {
      for (const t of this.loggers) t.handleAutorunCreated(e);
    }
    handleAutorunDisposed(e) {
      for (const t of this.loggers) t.handleAutorunDisposed(e);
    }
    handleAutorunDependencyChanged(e, t, r) {
      for (const n of this.loggers) n.handleAutorunDependencyChanged(e, t, r);
    }
    handleAutorunStarted(e) {
      for (const t of this.loggers) t.handleAutorunStarted(e);
    }
    handleAutorunFinished(e) {
      for (const t of this.loggers) t.handleAutorunFinished(e);
    }
    handleDerivedDependencyChanged(e, t, r) {
      for (const n of this.loggers) n.handleDerivedDependencyChanged(e, t, r);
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
  En;
function b0(e) {
  En = e;
}
var Sn;
function w0(e) {
  Sn = e;
}
var u1;
function C0(e) {
  u1 = e;
}
var A0 = class {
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
      const r = t === void 0 ? void 0 : e,
        n = t === void 0 ? e : t;
      return u1({
        owner: r,
        debugName: () => {
          const s = l1(n);
          if (s !== void 0) return s;
          const a = /^\s*\(?\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*\)?\s*=>\s*\1(?:\??)\.([a-zA-Z_$][a-zA-Z_$0-9]*)\s*$/.exec(n.toString());
          if (a) return `${this.debugName}.${a[2]}`;
          if (!r) return `${this.debugName} (mapped)`;
        },
        debugReferenceFn: n
      }, s => n(this.read(s), s));
    }
    flatten() {
      return u1({
        owner: void 0,
        debugName: () => `${this.debugName} (flattened)`
      }, e => this.read(e).read(e));
    }
    recomputeInitiallyAndOnChange(e, t) {
      return e.add(En(this, t)), this;
    }
    keepObserved(e) {
      return e.add(Sn(this)), this;
    }
    get debugValue() {
      return this.get();
    }
  },
  h1 = class extends A0 {
    constructor() {
      super(), this._observers = new Set(), Y()?.handleObservableCreated(this);
    }
    addObserver(e) {
      const t = this._observers.size;
      this._observers.add(e), t === 0 && this.onFirstObserverAdded(), t !== this._observers.size && Y()?.handleOnListenerCountChanged(this, this._observers.size);
    }
    removeObserver(e) {
      const t = this._observers.delete(e);
      t && this._observers.size === 0 && this.onLastObserverRemoved(), t && Y()?.handleOnListenerCountChanged(this, this._observers.size);
    }
    onFirstObserverAdded() {}
    onLastObserverRemoved() {}
    log() {
      const e = !!Y();
      return _0(this), e || Y()?.handleObservableCreated(this), this;
    }
    debugGetObservers() {
      return this._observers;
    }
  };
function Tn(e, t) {
  const r = new On(e, t);
  try {
    e(r);
  } finally {
    r.finish();
  }
}
function E0(e, t, r) {
  e ? t(e) : Tn(t, r);
}
var On = class {
  constructor(e, t) {
    this._fn = e, this._getDebugName = t, this._updatingObservers = [], Y()?.handleBeginTransaction(this);
  }
  getDebugName() {
    return this._getDebugName ? this._getDebugName() : l1(this._fn);
  }
  updateObserver(e, t) {
    if (!this._updatingObservers) {
      kn("Transaction already finished!"), Tn(r => {
        r.updateObserver(e, t);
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
      kn("transaction.finish() has already been called!");
      return;
    }
    for (let t = 0; t < e.length; t++) {
      const {
        observer: r,
        observable: n
      } = e[t];
      r.endUpdate(n);
    }
    this._updatingObservers = null, Y()?.handleEndTransaction(this);
  }
  debugGetUpdatingObservers() {
    return this._updatingObservers;
  }
};
function kn(e) {
  const t = new Error("BugIndicatingErrorRecovery: " + e);
  Re(t), console.error("recovered from an error that indicates a bug", t);
}
function In(e, t) {
  let r;
  return typeof e == "string" ? r = new We(void 0, e, void 0) : r = new We(e, void 0, void 0), new f1(r, t, _t);
}
var f1 = class extends h1 {
  constructor(e, t, r) {
    super(), this._debugNameData = e, this._equalityComparator = r, this._value = t, Y()?.handleObservableUpdated(this, {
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
  set(e, t, r) {
    if (r === void 0 && this._equalityComparator(this._value, e)) return;
    let n;
    t || (t = n = new On(() => {}, () => `Setting ${this.debugName}`));
    try {
      const s = this._value;
      this._setValue(e), Y()?.handleObservableUpdated(this, {
        oldValue: s,
        newValue: e,
        change: r,
        didChange: !0,
        hadValue: !0
      });
      for (const o of this._observers) t.updateObserver(o, this), o.handleChange(this, r);
    } finally {
      n && n.finish();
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
function Dn(e) {
  return new p1(new We(void 0, void 0, e), e, void 0, void 0);
}