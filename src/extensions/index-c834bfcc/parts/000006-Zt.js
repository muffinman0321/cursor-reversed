function Zt() {
  let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ps(),
    e = v => Zt(v);
  if (e.version = "3.4.2", e.removed = [], !t || !t.document || t.document.nodeType !== He.document || !t.Element) return e.isSupported = !1, e;
  let {
      document: r
    } = t,
    n = r,
    i = n.currentScript,
    {
      DocumentFragment: o,
      HTMLTemplateElement: a,
      Node: s,
      Element: l,
      NodeFilter: u,
      NamedNodeMap: f = t.NamedNodeMap || t.MozNamedAttrMap,
      HTMLFormElement: p,
      DOMParser: d,
      trustedTypes: h
    } = t,
    g = l.prototype,
    k = De(g, "cloneNode"),
    T = De(g, "remove"),
    C = De(g, "nextSibling"),
    _ = De(g, "childNodes"),
    y = De(g, "parentNode");
  if (typeof a == "function") {
    let v = r.createElement("template");
    v.content && v.content.ownerDocument && (r = v.content.ownerDocument);
  }
  let E,
    w = "",
    {
      implementation: b,
      createNodeIterator: q,
      createDocumentFragment: P,
      getElementsByTagName: ke
    } = r,
    {
      importNode: R
    } = n,
    S = jt();
  e.isSupported = typeof Vt == "function" && typeof y == "function" && b && b.createHTMLDocument !== void 0;
  let {
      MUSTACHE_EXPR: fe,
      ERB_EXPR: ce,
      TMPLIT_EXPR: pe,
      DATA_ATTR: qe,
      ARIA_ATTR: V,
      IS_SCRIPT_OR_DATA: Ie,
      ATTR_WHITESPACE: Me,
      CUSTOM_ELEMENT: rs
    } = Gt,
    {
      IS_ALLOWED_URI: lt
    } = Gt,
    U = null,
    ct = D({}, [...zt, ...Rr, ...Fr, ...qr, ...Bt]),
    G = null,
    ut = D({}, [...Ut, ...Ir, ...Ht, ...er]),
    L = Object.seal(Te(null, {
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
    Le = null,
    Ze = null,
    he = Object.seal(Te(null, {
      tagCheck: {
        writable: !0,
        configurable: !1,
        enumerable: !0,
        value: null
      },
      attributeCheck: {
        writable: !0,
        configurable: !1,
        enumerable: !0,
        value: null
      }
    })),
    ft = !0,
    mr = !0,
    pt = !1,
    ht = !0,
    me = !1,
    Oe = !0,
    ge = !1,
    gr = !1,
    _r = !1,
    Ae = !1,
    Ye = !1,
    Xe = !1,
    dt = !0,
    mt = !1,
    gt = "user-content-",
    br = !0,
    Ne = !1,
    Ce = {},
    ie = null,
    xr = D({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]),
    _t = null,
    bt = D({}, ["audio", "video", "img", "source", "image", "track"]),
    kr = null,
    xt = D({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
    Je = "http://www.w3.org/1998/Math/MathML",
    Ke = "http://www.w3.org/2000/svg",
    oe = "http://www.w3.org/1999/xhtml",
    Ee = oe,
    Ar = !1,
    Cr = null,
    ts = D({}, [Je, Ke, oe], Sr),
    Er = D({}, ["mi", "mo", "mn", "ms", "mtext"]),
    yr = D({}, ["annotation-xml"]),
    ns = D({}, ["title", "style", "font", "a", "script"]),
    Pe = null,
    is = ["application/xhtml+xml", "text/html"],
    os = "text/html",
    z = null,
    ye = null,
    ss = r.createElement("form"),
    kt = function (c) {
      return c instanceof RegExp || c instanceof Function;
    },
    vr = function () {
      let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (ye && ye === c) return;
      (!c || typeof c != "object") && (c = {}), c = X(c), Pe = is.indexOf(c.PARSER_MEDIA_TYPE) === -1 ? os : c.PARSER_MEDIA_TYPE, z = Pe === "application/xhtml+xml" ? Sr : Ge, U = M(c, "ALLOWED_TAGS") && $(c.ALLOWED_TAGS) ? D({}, c.ALLOWED_TAGS, z) : ct, G = M(c, "ALLOWED_ATTR") && $(c.ALLOWED_ATTR) ? D({}, c.ALLOWED_ATTR, z) : ut, Cr = M(c, "ALLOWED_NAMESPACES") && $(c.ALLOWED_NAMESPACES) ? D({}, c.ALLOWED_NAMESPACES, Sr) : ts, kr = M(c, "ADD_URI_SAFE_ATTR") && $(c.ADD_URI_SAFE_ATTR) ? D(X(xt), c.ADD_URI_SAFE_ATTR, z) : xt, _t = M(c, "ADD_DATA_URI_TAGS") && $(c.ADD_DATA_URI_TAGS) ? D(X(bt), c.ADD_DATA_URI_TAGS, z) : bt, ie = M(c, "FORBID_CONTENTS") && $(c.FORBID_CONTENTS) ? D({}, c.FORBID_CONTENTS, z) : xr, Le = M(c, "FORBID_TAGS") && $(c.FORBID_TAGS) ? D({}, c.FORBID_TAGS, z) : X({}), Ze = M(c, "FORBID_ATTR") && $(c.FORBID_ATTR) ? D({}, c.FORBID_ATTR, z) : X({}), Ce = M(c, "USE_PROFILES") ? c.USE_PROFILES && typeof c.USE_PROFILES == "object" ? X(c.USE_PROFILES) : c.USE_PROFILES : !1, ft = c.ALLOW_ARIA_ATTR !== !1, mr = c.ALLOW_DATA_ATTR !== !1, pt = c.ALLOW_UNKNOWN_PROTOCOLS || !1, ht = c.ALLOW_SELF_CLOSE_IN_ATTR !== !1, me = c.SAFE_FOR_TEMPLATES || !1, Oe = c.SAFE_FOR_XML !== !1, ge = c.WHOLE_DOCUMENT || !1, Ae = c.RETURN_DOM || !1, Ye = c.RETURN_DOM_FRAGMENT || !1, Xe = c.RETURN_TRUSTED_TYPE || !1, _r = c.FORCE_BODY || !1, dt = c.SANITIZE_DOM !== !1, mt = c.SANITIZE_NAMED_PROPS || !1, br = c.KEEP_CONTENT !== !1, Ne = c.IN_PLACE || !1, lt = Ds(c.ALLOWED_URI_REGEXP) ? c.ALLOWED_URI_REGEXP : Wt, Ee = typeof c.NAMESPACE == "string" ? c.NAMESPACE : oe, Er = M(c, "MATHML_TEXT_INTEGRATION_POINTS") && c.MATHML_TEXT_INTEGRATION_POINTS && typeof c.MATHML_TEXT_INTEGRATION_POINTS == "object" ? X(c.MATHML_TEXT_INTEGRATION_POINTS) : D({}, ["mi", "mo", "mn", "ms", "mtext"]), yr = M(c, "HTML_INTEGRATION_POINTS") && c.HTML_INTEGRATION_POINTS && typeof c.HTML_INTEGRATION_POINTS == "object" ? X(c.HTML_INTEGRATION_POINTS) : D({}, ["annotation-xml"]);
      let m = M(c, "CUSTOM_ELEMENT_HANDLING") && c.CUSTOM_ELEMENT_HANDLING && typeof c.CUSTOM_ELEMENT_HANDLING == "object" ? X(c.CUSTOM_ELEMENT_HANDLING) : Te(null);
      if (L = Te(null), M(m, "tagNameCheck") && kt(m.tagNameCheck) && (L.tagNameCheck = m.tagNameCheck), M(m, "attributeNameCheck") && kt(m.attributeNameCheck) && (L.attributeNameCheck = m.attributeNameCheck), M(m, "allowCustomizedBuiltInElements") && typeof m.allowCustomizedBuiltInElements == "boolean" && (L.allowCustomizedBuiltInElements = m.allowCustomizedBuiltInElements), me && (mr = !1), Ye && (Ae = !0), Ce && (U = D({}, Bt), G = Te(null), Ce.html === !0 && (D(U, zt), D(G, Ut)), Ce.svg === !0 && (D(U, Rr), D(G, Ir), D(G, er)), Ce.svgFilters === !0 && (D(U, Fr), D(G, Ir), D(G, er)), Ce.mathMl === !0 && (D(U, qr), D(G, Ht), D(G, er))), he.tagCheck = null, he.attributeCheck = null, M(c, "ADD_TAGS") && (typeof c.ADD_TAGS == "function" ? he.tagCheck = c.ADD_TAGS : $(c.ADD_TAGS) && (U === ct && (U = X(U)), D(U, c.ADD_TAGS, z))), M(c, "ADD_ATTR") && (typeof c.ADD_ATTR == "function" ? he.attributeCheck = c.ADD_ATTR : $(c.ADD_ATTR) && (G === ut && (G = X(G)), D(G, c.ADD_ATTR, z))), M(c, "ADD_URI_SAFE_ATTR") && $(c.ADD_URI_SAFE_ATTR) && D(kr, c.ADD_URI_SAFE_ATTR, z), M(c, "FORBID_CONTENTS") && $(c.FORBID_CONTENTS) && (ie === xr && (ie = X(ie)), D(ie, c.FORBID_CONTENTS, z)), M(c, "ADD_FORBID_CONTENTS") && $(c.ADD_FORBID_CONTENTS) && (ie === xr && (ie = X(ie)), D(ie, c.ADD_FORBID_CONTENTS, z)), br && (U["#text"] = !0), ge && D(U, ["html", "head", "body"]), U.table && (D(U, ["tbody"]), delete Le.tbody), c.TRUSTED_TYPES_POLICY) {
        if (typeof c.TRUSTED_TYPES_POLICY.createHTML != "function") throw Qe('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof c.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Qe('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        E = c.TRUSTED_TYPES_POLICY, w = E.createHTML("");
      } else E === void 0 && (E = zs(h, i)), E !== null && typeof w == "string" && (w = E.createHTML(""));
      Z && Z(c), ye = c;
    },
    At = D({}, [...Rr, ...Fr, ...ws]),
    Ct = D({}, [...qr, ...Ss]),
    as = function (c) {
      let m = y(c);
      (!m || !m.tagName) && (m = {
        namespaceURI: Ee,
        tagName: "template"
      });
      let A = Ge(c.tagName),
        I = Ge(m.tagName);
      return Cr[c.namespaceURI] ? c.namespaceURI === Ke ? m.namespaceURI === oe ? A === "svg" : m.namespaceURI === Je ? A === "svg" && (I === "annotation-xml" || Er[I]) : !!At[A] : c.namespaceURI === Je ? m.namespaceURI === oe ? A === "math" : m.namespaceURI === Ke ? A === "math" && yr[I] : !!Ct[A] : c.namespaceURI === oe ? m.namespaceURI === Ke && !yr[I] || m.namespaceURI === Je && !Er[I] ? !1 : !Ct[A] && (ns[A] || !At[A]) : !!(Pe === "application/xhtml+xml" && Cr[c.namespaceURI]) : !1;
    },
    re = function (c) {
      Be(e.removed, {
        element: c
      });
      try {
        y(c).removeChild(c);
      } catch {
        T(c);
      }
    },
    _e = function (c, m) {
      try {
        Be(e.removed, {
          attribute: m.getAttributeNode(c),
          from: m
        });
      } catch {
        Be(e.removed, {
          attribute: null,
          from: m
        });
      }
      if (m.removeAttribute(c), c === "is") if (Ae || Ye) try {
        re(m);
      } catch {} else try {
        m.setAttribute(c, "");
      } catch {}
    },
    Et = function (c) {
      let m = null,
        A = null;
      if (_r) c = "<remove></remove>" + c;else {
        let O = Lt(c, /^[\r\n\t ]+/);
        A = O && O[0];
      }
      Pe === "application/xhtml+xml" && Ee === oe && (c = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + c + "</body></html>");
      let I = E ? E.createHTML(c) : c;
      if (Ee === oe) try {
        m = new d().parseFromString(I, Pe);
      } catch {}
      if (!m || !m.documentElement) {
        m = b.createDocument(Ee, "template", null);
        try {
          m.documentElement.innerHTML = Ar ? w : I;
        } catch {}
      }
      let W = m.body || m.documentElement;
      return c && A && W.insertBefore(r.createTextNode(A), W.childNodes[0] || null), Ee === oe ? ke.call(m, ge ? "html" : "body")[0] : ge ? m.documentElement : W;
    },
    yt = function (c) {
      return q.call(c.ownerDocument || c, c, u.SHOW_ELEMENT | u.SHOW_COMMENT | u.SHOW_TEXT | u.SHOW_PROCESSING_INSTRUCTION | u.SHOW_CDATA_SECTION, null);
    },
    Tr = function (c) {
      return c instanceof p && (typeof c.nodeName != "string" || typeof c.textContent != "string" || typeof c.removeChild != "function" || !(c.attributes instanceof f) || typeof c.removeAttribute != "function" || typeof c.setAttribute != "function" || typeof c.namespaceURI != "string" || typeof c.insertBefore != "function" || typeof c.hasChildNodes != "function");
    },
    Dr = function (c) {
      return typeof s == "function" && c instanceof s;
    };
  function ue(v, c, m) {
    ze(v, A => {
      A.call(e, c, m, ye);
    });
  }
  let vt = function (c) {
      let m = null;
      if (ue(S.beforeSanitizeElements, c, null), Tr(c)) return re(c), !0;
      let A = z(c.nodeName);
      if (ue(S.uponSanitizeElement, c, {
        tagName: A,
        allowedTags: U
      }), Oe && c.hasChildNodes() && !Dr(c.firstElementChild) && j(/<[/\w!]/g, c.innerHTML) && j(/<[/\w!]/g, c.textContent) || Oe && c.namespaceURI === oe && A === "style" && Dr(c.firstElementChild) || c.nodeType === He.progressingInstruction || Oe && c.nodeType === He.comment && j(/<[/\w]/g, c.data)) return re(c), !0;
      if (Le[A] || !(he.tagCheck instanceof Function && he.tagCheck(A)) && !U[A]) {
        if (!Le[A] && Dt(A) && (L.tagNameCheck instanceof RegExp && j(L.tagNameCheck, A) || L.tagNameCheck instanceof Function && L.tagNameCheck(A))) return !1;
        if (br && !ie[A]) {
          let I = y(c) || c.parentNode,
            W = _(c) || c.childNodes;
          if (W && I) {
            let O = W.length;
            for (let Y = O - 1; Y >= 0; --Y) {
              let J = k(W[Y], !0);
              I.insertBefore(J, C(c));
            }
          }
        }
        return re(c), !0;
      }
      return c instanceof l && !as(c) || (A === "noscript" || A === "noembed" || A === "noframes") && j(/<\/no(script|embed|frames)/i, c.innerHTML) ? (re(c), !0) : (me && c.nodeType === He.text && (m = c.textContent, ze([fe, ce, pe], I => {
        m = ve(m, I, " ");
      }), c.textContent !== m && (Be(e.removed, {
        element: c.cloneNode()
      }), c.textContent = m)), ue(S.afterSanitizeElements, c, null), !1);
    },
    Tt = function (c, m, A) {
      if (Ze[m] || dt && (m === "id" || m === "name") && (A in r || A in ss)) return !1;
      let I = G[m] || he.attributeCheck instanceof Function && he.attributeCheck(m, c);
      if (!(mr && !Ze[m] && j(qe, m))) {
        if (!(ft && j(V, m))) {
          if (!I || Ze[m]) {
            if (!(Dt(c) && (L.tagNameCheck instanceof RegExp && j(L.tagNameCheck, c) || L.tagNameCheck instanceof Function && L.tagNameCheck(c)) && (L.attributeNameCheck instanceof RegExp && j(L.attributeNameCheck, m) || L.attributeNameCheck instanceof Function && L.attributeNameCheck(m, c)) || m === "is" && L.allowCustomizedBuiltInElements && (L.tagNameCheck instanceof RegExp && j(L.tagNameCheck, A) || L.tagNameCheck instanceof Function && L.tagNameCheck(A)))) return !1;
          } else if (!kr[m]) {
            if (!j(lt, ve(A, Me, ""))) {
              if (!((m === "src" || m === "xlink:href" || m === "href") && c !== "script" && Ot(A, "data:") === 0 && _t[c])) {
                if (!(pt && !j(Ie, ve(A, Me, "")))) {
                  if (A) return !1;
                }
              }
            }
          }
        }
      }
      return !0;
    },
    ls = D({}, ["annotation-xml", "color-profile", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "missing-glyph"]),
    Dt = function (c) {
      return !ls[Ge(c)] && j(rs, c);
    },
    wt = function (c) {
      ue(S.beforeSanitizeAttributes, c, null);
      let {
        attributes: m
      } = c;
      if (!m || Tr(c)) return;
      let A = {
          attrName: "",
          attrValue: "",
          keepAttr: !0,
          allowedAttributes: G,
          forceKeepAttr: void 0
        },
        I = m.length;
      for (; I--;) {
        let W = m[I],
          {
            name: O,
            namespaceURI: Y,
            value: J
          } = W,
          te = z(O),
          wr = J,
          H = O === "value" ? wr : As(wr);
        if (A.attrName = te, A.attrValue = H, A.keepAttr = !0, A.forceKeepAttr = void 0, ue(S.uponSanitizeAttribute, c, A), H = A.attrValue, mt && (te === "id" || te === "name") && Ot(H, gt) !== 0 && (_e(O, c), H = gt + H), Oe && j(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, H)) {
          _e(O, c);
          continue;
        }
        if (te === "attributename" && Lt(H, "href")) {
          _e(O, c);
          continue;
        }
        if (A.forceKeepAttr) continue;
        if (!A.keepAttr) {
          _e(O, c);
          continue;
        }
        if (!ht && j(/\/>/i, H)) {
          _e(O, c);
          continue;
        }
        me && ze([fe, ce, pe], Ft => {
          H = ve(H, Ft, " ");
        });
        let Rt = z(c.nodeName);
        if (!Tt(Rt, te, H)) {
          _e(O, c);
          continue;
        }
        if (E && typeof h == "object" && typeof h.getAttributeType == "function" && !Y) switch (h.getAttributeType(Rt, te)) {
          case "TrustedHTML":
            {
              H = E.createHTML(H);
              break;
            }
          case "TrustedScriptURL":
            {
              H = E.createScriptURL(H);
              break;
            }
        }
        if (H !== wr) try {
          Y ? c.setAttributeNS(Y, O, H) : c.setAttribute(O, H), Tr(c) ? re(c) : Mt(e.removed);
        } catch {
          _e(O, c);
        }
      }
      ue(S.afterSanitizeAttributes, c, null);
    },
    St = function (c) {
      let m = null,
        A = yt(c);
      for (ue(S.beforeSanitizeShadowDOM, c, null); m = A.nextNode();) ue(S.uponSanitizeShadowNode, m, null), vt(m), wt(m), m.content instanceof o && St(m.content);
      ue(S.afterSanitizeShadowDOM, c, null);
    };
  return e.sanitize = function (v) {
    let c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      m = null,
      A = null,
      I = null,
      W = null;
    if (Ar = !v, Ar && (v = "<!-->"), typeof v != "string" && !Dr(v) && (v = Ts(v), typeof v != "string")) throw Qe("dirty is not a string, aborting");
    if (!e.isSupported) return v;
    if (gr || vr(c), e.removed = [], typeof v == "string" && (Ne = !1), Ne) {
      let J = v.nodeName;
      if (typeof J == "string") {
        let te = z(J);
        if (!U[te] || Le[te]) throw Qe("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (v instanceof s) m = Et("<!---->"), A = m.ownerDocument.importNode(v, !0), A.nodeType === He.element && A.nodeName === "BODY" || A.nodeName === "HTML" ? m = A : m.appendChild(A);else {
      if (!Ae && !me && !ge && v.indexOf("<") === -1) return E && Xe ? E.createHTML(v) : v;
      if (m = Et(v), !m) return Ae ? null : Xe ? w : "";
    }
    m && _r && re(m.firstChild);
    let O = yt(Ne ? v : m);
    for (; I = O.nextNode();) vt(I), wt(I), I.content instanceof o && St(I.content);
    if (Ne) return v;
    if (Ae) {
      if (me) {
        m.normalize();
        let J = m.innerHTML;
        ze([fe, ce, pe], te => {
          J = ve(J, te, " ");
        }), m.innerHTML = J;
      }
      if (Ye) for (W = P.call(m.ownerDocument); m.firstChild;) W.appendChild(m.firstChild);else W = m;
      return (G.shadowroot || G.shadowrootmode) && (W = R.call(n, W, !0)), W;
    }
    let Y = ge ? m.outerHTML : m.innerHTML;
    return ge && U["!doctype"] && m.ownerDocument && m.ownerDocument.doctype && m.ownerDocument.doctype.name && j($t, m.ownerDocument.doctype.name) && (Y = "<!DOCTYPE " + m.ownerDocument.doctype.name + `>
` + Y), me && ze([fe, ce, pe], J => {
      Y = ve(Y, J, " ");
    }), E && Xe ? E.createHTML(Y) : Y;
  }, e.setConfig = function () {
    let v = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    vr(v), gr = !0;
  }, e.clearConfig = function () {
    ye = null, gr = !1;
  }, e.isValidAttribute = function (v, c, m) {
    ye || vr({});
    let A = z(v),
      I = z(c);
    return Tt(A, I, m);
  }, e.addHook = function (v, c) {
    typeof c == "function" && Be(S[v], c);
  }, e.removeHook = function (v, c) {
    if (c !== void 0) {
      let m = xs(S[v], c);
      return m === -1 ? void 0 : ks(S[v], m, 1)[0];
    }
    return Mt(S[v]);
  }, e.removeHooks = function (v) {
    S[v] = [];
  }, e.removeAllHooks = function () {
    S = jt();
  }, e;
}
var Yt = Zt();
var es = ms(Qo()),
  Xl = Object.freeze(["a", "abbr", "b", "bdo", "blockquote", "br", "caption", "cite", "code", "col", "colgroup", "dd", "del", "details", "dfn", "div", "dl", "dt", "em", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "ins", "kbd", "label", "li", "mark", "ol", "p", "pre", "q", "rp", "rt", "ruby", "samp", "small", "small", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "time", "tr", "tt", "u", "ul", "var", "video", "wbr"]),
  Jl = Object.freeze(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
  Kl = {
    ALLOWED_TAGS: [...Xl, ...Jl]
  },
  _u = t => {
    let e = new es.default({
      html: !0,
      linkify: !0,
      highlight: (i, o) => o ? `<div class="vscode-code-block" data-vscode-code-block-lang="${e.utils.escapeHtml(o)}">${e.utils.escapeHtml(i)}</div>` : e.utils.escapeHtml(i)
    });
    e.linkify.set({
      fuzzyLink: !1
    }), Ql(e), ec(e);
    let r = document.createElement("style");
    r.textContent = `
		.emptyMarkdownCell::before {
			content: "${document.documentElement.style.getPropertyValue("--notebook-cell-markup-empty-content")}";
			font-style: italic;
			opacity: 0.6;
		}

		img {
			max-width: 100%;
			max-height: 100%;
		}

		a {
			text-decoration: none;
		}

		a:hover {
			text-decoration: underline;
		}

		a:focus,
		input:focus,
		select:focus,
		textarea:focus {
			outline: 1px solid -webkit-focus-ring-color;
			outline-offset: -1px;
		}

		hr {
			border: 0;
			height: 2px;
			border-bottom: 2px solid;
		}

		h2, h3, h4, h5, h6 {
			font-weight: normal;
		}

		h1 {
			font-size: 2.3em;
		}

		h2 {
			font-size: 2em;
		}

		h3 {
			font-size: 1.7em;
		}

		h3 {
			font-size: 1.5em;
		}

		h4 {
			font-size: 1.3em;
		}

		h5 {
			font-size: 1.2em;
		}

		h1,
		h2,
		h3 {
			font-weight: normal;
		}

		div {
			width: 100%;
		}

		/* Adjust margin of first item in markdown cell */
		*:first-child {
			margin-top: 0px;
		}

		/* h1 tags don't need top margin */
		h1:first-child {
			margin-top: 0;
		}

		/* Removes bottom margin when only one item exists in markdown cell */
		#preview > *:only-child,
		#preview > *:last-child {
			margin-bottom: 0;
			padding-bottom: 0;
		}

		/* makes all markdown cells consistent */
		div {
			min-height: var(--notebook-markdown-min-height);
		}

		table {
			border-collapse: collapse;
			border-spacing: 0;
		}

		table th,
		table td {
			border: 1px solid;
		}

		table > thead > tr > th {
			text-align: left;
			border-bottom: 1px solid;
		}

		table > thead > tr > th,
		table > thead > tr > td,
		table > tbody > tr > th,
		table > tbody > tr > td {
			padding: 5px 10px;
		}

		table > tbody > tr + tr > td {
			border-top: 1px solid;
		}

		blockquote {
			margin: 0 7px 0 5px;
			padding: 0 16px 0 10px;
			border-left-width: 5px;
			border-left-style: solid;
		}

		code {
			font-size: 1em;
			font-family: var(--vscode-editor-font-family);
		}

		pre code {
			line-height: 1.357em;
			white-space: pre-wrap;
			padding: 0;
		}

		li p {
			margin-bottom: 0.7em;
		}

		ul,
		ol {
			margin-bottom: 0.7em;
		}
	`;
    let n = document.createElement("template");
    return n.classList.add("markdown-style"), n.content.appendChild(r), document.head.appendChild(n), {
      renderOutputItem: (i, o) => {
        let a;
        if (o.shadowRoot) a = o.shadowRoot.getElementById("preview");else {
          let l = o.attachShadow({
              mode: "open"
            }),
            u = document.getElementById("_defaultStyles");
          l.appendChild(u.cloneNode(!0));
          for (let f of document.getElementsByClassName("markdown-style")) f instanceof HTMLTemplateElement ? l.appendChild(f.content.cloneNode(!0)) : l.appendChild(f.cloneNode(!0));
          a = document.createElement("div"), a.id = "preview", l.appendChild(a);
        }
        let s = i.text();
        if (s.trim().length === 0) a.innerText = "", a.classList.add("emptyMarkdownCell");else {
          a.classList.remove("emptyMarkdownCell");
          let l = i.mime.startsWith("text/x-") ? `\`\`\`${i.mime.substr(7)}
${s}
\`\`\`` : i.mime.startsWith("application/") ? `\`\`\`${i.mime.substr(12)}
${s}
\`\`\`` : s,
            u = e.render(l, {
              outputItem: i
            });
          a.innerHTML = t.workspace.isTrusted ? u : Yt.sanitize(u, Kl);
        }
      },
      extendMarkdownIt: i => {
        try {
          i(e);
        } catch (o) {
          console.error("Error extending markdown-it", o);
        }
      }
    };
  };
function Ql(t) {
  let e = new Map(),
    r = t.renderer.rules.heading_open;
  t.renderer.rules.heading_open = (i, o, a, s, l) => {
    let u = i[o + 1].children.reduce((p, d) => p + d.content, ""),
      f = at(u);
    if (e.has(f)) {
      let p = e.get(f);
      e.set(f, p + 1), f = at(f + "-" + (p + 1));
    } else e.set(f, 0);
    return i[o].attrSet("id", f), r ? r(i, o, a, s, l) : l.renderToken(i, o, a);
  };
  let n = t.render;
  t.render = function () {
    return e.clear(), n.apply(this, arguments);
  };
}
function ec(t) {
  let e = t.renderer.rules.link_open;
  t.renderer.rules.link_open = (r, n, i, o, a) => {
    let s = r[n],
      l = s.attrGet("href");
    return typeof l == "string" && l.startsWith("#") && s.attrSet("href", "#" + at(l.slice(1))), e ? e(r, n, i, o, a) : a.renderToken(r, n, i);
  };
}
function at(t) {
  return encodeURI(t.trim().toLowerCase().replace(/\s+/g, "-").replace(/[\]\[\!\/\'\"\#\$\%\&\(\)\*\+\,\.\/\:\;\<\=\>\?\@\\\^\{\|\}\~\`。，、；：？！…—·ˉ¨‘’“”々～‖∶＂＇｀｜〃〔〕〈〉《》「」『』．〖〗【】（）［］｛｝]/g, "").replace(/^\-+/, "").replace(/\-+$/, ""));
}
export { _u as activate };