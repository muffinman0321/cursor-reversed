var sVo,
  bYd,
  oVo = L({
    "iframe.js"() {
      "use strict";

      E(), sVo = new WeakMap(), bYd = class {
        static getSameOriginWindowChain(t) {
          let e = sVo.get(t);
          if (!e) {
            e = [], sVo.set(t, e);
            let n = t,
              i;
            do i = Wa1(n), i ? e.push({
              window: new WeakRef(n),
              iframeElement: n.frameElement || null
            }) : e.push({
              window: new WeakRef(n),
              iframeElement: null
            }), n = i; while (n);
          }
          return e.slice(0);
        }
        static getPositionOfChildWindowRelativeToAncestorWindow(t, e) {
          if (!e || t === e) return {
            top: 0,
            left: 0
          };
          let n = 0,
            i = 0;
          const r = this.getSameOriginWindowChain(t);
          for (const s of r) {
            const o = s.window.deref();
            if (n += o?.scrollY ?? 0, i += o?.scrollX ?? 0, o === e || !s.iframeElement) break;
            const a = s.iframeElement.getBoundingClientRect();
            n += a.top, i += a.left;
          }
          return {
            top: n,
            left: i
          };
        }
      };
    }
  }),
  rT,
  ent,
  l2 = L({
    "mouseEvent.js"() {
      "use strict";

      E(), R_(), oVo(), Ri(), rT = class {
        constructor(t, e) {
          this.timestamp = Date.now(), this.browserEvent = e, this.leftButton = e.button === 0, this.middleButton = e.button === 1, this.rightButton = e.button === 2, this.buttons = e.buttons, this.target = e.target, this.detail = e.detail || 1, e.type === "dblclick" && (this.detail = 2), this.ctrlKey = e.ctrlKey, this.shiftKey = e.shiftKey, this.altKey = e.altKey, this.metaKey = e.metaKey, typeof e.pageX == "number" ? (this.posx = e.pageX, this.posy = e.pageY) : (this.posx = e.clientX + this.target.ownerDocument.body.scrollLeft + this.target.ownerDocument.documentElement.scrollLeft, this.posy = e.clientY + this.target.ownerDocument.body.scrollTop + this.target.ownerDocument.documentElement.scrollTop);
          const n = bYd.getPositionOfChildWindowRelativeToAncestorWindow(t, e.view);
          this.posx -= n.left, this.posy -= n.top;
        }
        preventDefault() {
          this.browserEvent.preventDefault();
        }
        stopPropagation() {
          this.browserEvent.stopPropagation();
        }
      }, ent = class {
        constructor(t, e = 0, n = 0) {
          this.browserEvent = t || null, this.target = t ? t.target || t.targetNode || t.srcElement : null, this.deltaY = n, this.deltaX = e;
          let i = !1;
          if (Tyt) {
            const r = navigator.userAgent.match(/Chrome\/(\d+)/);
            i = (r ? parseInt(r[1]) : 123) <= 122;
          }
          if (t) {
            const r = t,
              s = t,
              o = t.view?.devicePixelRatio || 1;
            if (typeof r.wheelDeltaY < "u") i ? this.deltaY = r.wheelDeltaY / (120 * o) : this.deltaY = r.wheelDeltaY / 120;else if (typeof s.VERTICAL_AXIS < "u" && s.axis === s.VERTICAL_AXIS) this.deltaY = -s.detail / 3;else if (t.type === "wheel") {
              const a = t;
              a.deltaMode === a.DOM_DELTA_LINE ? I8 && !vr ? this.deltaY = -t.deltaY / 3 : this.deltaY = -t.deltaY : this.deltaY = -t.deltaY / 40;
            }
            if (typeof r.wheelDeltaX < "u") Zke && La ? this.deltaX = -(r.wheelDeltaX / 120) : i ? this.deltaX = r.wheelDeltaX / (120 * o) : this.deltaX = r.wheelDeltaX / 120;else if (typeof s.HORIZONTAL_AXIS < "u" && s.axis === s.HORIZONTAL_AXIS) this.deltaX = -t.detail / 3;else if (t.type === "wheel") {
              const a = t;
              a.deltaMode === a.DOM_DELTA_LINE ? I8 && !vr ? this.deltaX = -t.deltaX / 3 : this.deltaX = -t.deltaX : this.deltaX = -t.deltaX / 40;
            }
            this.deltaY === 0 && this.deltaX === 0 && t.wheelDelta && (i ? this.deltaY = t.wheelDelta / (120 * o) : this.deltaY = t.wheelDelta / 120);
          }
        }
        preventDefault() {
          this.browserEvent?.preventDefault();
        }
        stopPropagation() {
          this.browserEvent?.stopPropagation();
        }
      };
    }
  });
function e0e(t) {
  return function (e) {
    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
    return fIr(t, e, i);
  };
}
function qa1(t) {
  return function () {
    for (var e = arguments.length, n = new Array(e), i = 0; i < e; i++) n[i] = arguments[i];
    return gIr(t, n);
  };
}
function Lx(t, e) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Goi;
  lVo && lVo(t, null);
  let i = e.length;
  for (; i--;) {
    let r = e[i];
    if (typeof r == "string") {
      const s = n(r);
      s !== r && (SYd(e) || (e[i] = s), r = s);
    }
    t[r] = !0;
  }
  return t;
}
function za1(t) {
  for (let e = 0; e < t.length; e++) qAe(t, e) || (t[e] = null);
  return t;
}
function l7t(t) {
  const e = cVo(null);
  for (const [n, i] of aVo(t)) qAe(t, n) && (Array.isArray(i) ? e[n] = za1(i) : i && typeof i == "object" && i.constructor === Object ? e[n] = l7t(i) : e[n] = i);
  return e;
}
function Hoi(t, e) {
  for (; t !== null;) {
    const i = wYd(t, e);
    if (i) {
      if (i.get) return e0e(i.get);
      if (typeof i.value == "function") return e0e(i.value);
    }
    t = kYd(t);
  }
  function n() {
    return null;
  }
  return n;
}
function yYd() {
  let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : OYd();
  const e = In => yYd(In);
  if (e.version = "3.1.7", e.removed = [], !t || !t.document || t.document.nodeType !== Ivn.document) return e.isSupported = !1, e;
  let {
    document: n
  } = t;
  const i = n,
    r = i.currentScript,
    {
      DocumentFragment: s,
      HTMLTemplateElement: o,
      Node: a,
      Element: l,
      NodeFilter: c,
      NamedNodeMap: u = t.NamedNodeMap || t.MozNamedAttrMap,
      HTMLFormElement: d,
      DOMParser: h,
      trustedTypes: p
    } = t,
    f = l.prototype,
    g = Hoi(f, "cloneNode"),
    _ = Hoi(f, "remove"),
    b = Hoi(f, "nextSibling"),
    y = Hoi(f, "childNodes"),
    S = Hoi(f, "parentNode");
  if (typeof o == "function") {
    const In = n.createElement("template");
    In.content && In.content.ownerDocument && (n = In.content.ownerDocument);
  }
  let k,
    w = "";
  const {
      implementation: T,
      createNodeIterator: I,
      createDocumentFragment: A,
      getElementsByTagName: P
    } = n,
    {
      importNode: M
    } = i;
  let N = {};
  e.isSupported = typeof aVo == "function" && typeof S == "function" && T && T.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: O,
    ERB_EXPR: U,
    TMPLIT_EXPR: j,
    DATA_ATTR: $,
    ARIA_ATTR: H,
    IS_SCRIPT_OR_DATA: W,
    ATTR_WHITESPACE: z,
    CUSTOM_ELEMENT: K
  } = _Vo;
  let {
      IS_ALLOWED_URI: G
    } = _Vo,
    Y = null;
  const Q = Lx({}, [...hVo, ..._Ir, ...bIr, ...yIr, ...pVo]);
  let X = null;
  const ee = Lx({}, [...mVo, ...SIr, ...fVo, ...qoi]);
  let te = Object.seal(cVo(null, {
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
    ie = null,
    re = null,
    se = !0,
    oe = !0,
    le = !1,
    ce = !0,
    ae = !1,
    de = !0,
    ue = !1,
    pe = !1,
    me = !1,
    fe = !1,
    be = !1,
    ge = !1,
    _e = !0,
    Ee = !1;
  const ye = "user-content-";
  let Te = !0,
    Ce = !1,
    De = {},
    Re = null;
  const Me = Lx({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let Fe = null;
  const we = Lx({}, ["audio", "video", "img", "source", "image", "track"]);
  let $e = null;
  const Le = Lx({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
    qe = "http://www.w3.org/1998/Math/MathML",
    Ue = "http://www.w3.org/2000/svg",
    Pe = "http://www.w3.org/1999/xhtml";
  let Oe = Pe,
    Je = !1,
    it = null;
  const rt = Lx({}, [qe, Ue, Pe], vIr);
  let Ke = null;
  const nt = ["application/xhtml+xml", "text/html"],
    ze = "text/html";
  let ct = null,
    ht = null;
  const xe = n.createElement("form"),
    lt = function (en) {
      return en instanceof RegExp || en instanceof Function;
    },
    He = function () {
      let en = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!(ht && ht === en)) {
        if ((!en || typeof en != "object") && (en = {}), en = l7t(en), Ke = nt.indexOf(en.PARSER_MEDIA_TYPE) === -1 ? ze : en.PARSER_MEDIA_TYPE, ct = Ke === "application/xhtml+xml" ? vIr : Goi, Y = qAe(en, "ALLOWED_TAGS") ? Lx({}, en.ALLOWED_TAGS, ct) : Q, X = qAe(en, "ALLOWED_ATTR") ? Lx({}, en.ALLOWED_ATTR, ct) : ee, it = qAe(en, "ALLOWED_NAMESPACES") ? Lx({}, en.ALLOWED_NAMESPACES, vIr) : rt, $e = qAe(en, "ADD_URI_SAFE_ATTR") ? Lx(l7t(Le), en.ADD_URI_SAFE_ATTR, ct) : Le, Fe = qAe(en, "ADD_DATA_URI_TAGS") ? Lx(l7t(we), en.ADD_DATA_URI_TAGS, ct) : we, Re = qAe(en, "FORBID_CONTENTS") ? Lx({}, en.FORBID_CONTENTS, ct) : Me, ie = qAe(en, "FORBID_TAGS") ? Lx({}, en.FORBID_TAGS, ct) : {}, re = qAe(en, "FORBID_ATTR") ? Lx({}, en.FORBID_ATTR, ct) : {}, De = qAe(en, "USE_PROFILES") ? en.USE_PROFILES : !1, se = en.ALLOW_ARIA_ATTR !== !1, oe = en.ALLOW_DATA_ATTR !== !1, le = en.ALLOW_UNKNOWN_PROTOCOLS || !1, ce = en.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ae = en.SAFE_FOR_TEMPLATES || !1, de = en.SAFE_FOR_XML !== !1, ue = en.WHOLE_DOCUMENT || !1, fe = en.RETURN_DOM || !1, be = en.RETURN_DOM_FRAGMENT || !1, ge = en.RETURN_TRUSTED_TYPE || !1, me = en.FORCE_BODY || !1, _e = en.SANITIZE_DOM !== !1, Ee = en.SANITIZE_NAMED_PROPS || !1, Te = en.KEEP_CONTENT !== !1, Ce = en.IN_PLACE || !1, G = en.ALLOWED_URI_REGEXP || gVo, Oe = en.NAMESPACE || Pe, te = en.CUSTOM_ELEMENT_HANDLING || {}, en.CUSTOM_ELEMENT_HANDLING && lt(en.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (te.tagNameCheck = en.CUSTOM_ELEMENT_HANDLING.tagNameCheck), en.CUSTOM_ELEMENT_HANDLING && lt(en.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (te.attributeNameCheck = en.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), en.CUSTOM_ELEMENT_HANDLING && typeof en.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (te.allowCustomizedBuiltInElements = en.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), ae && (oe = !1), be && (fe = !0), De && (Y = Lx({}, pVo), X = [], De.html === !0 && (Lx(Y, hVo), Lx(X, mVo)), De.svg === !0 && (Lx(Y, _Ir), Lx(X, SIr), Lx(X, qoi)), De.svgFilters === !0 && (Lx(Y, bIr), Lx(X, SIr), Lx(X, qoi)), De.mathMl === !0 && (Lx(Y, yIr), Lx(X, fVo), Lx(X, qoi))), en.ADD_TAGS && (Y === Q && (Y = l7t(Y)), Lx(Y, en.ADD_TAGS, ct)), en.ADD_ATTR && (X === ee && (X = l7t(X)), Lx(X, en.ADD_ATTR, ct)), en.ADD_URI_SAFE_ATTR && Lx($e, en.ADD_URI_SAFE_ATTR, ct), en.FORBID_CONTENTS && (Re === Me && (Re = l7t(Re)), Lx(Re, en.FORBID_CONTENTS, ct)), Te && (Y["#text"] = !0), ue && Lx(Y, ["html", "head", "body"]), Y.table && (Lx(Y, ["tbody"]), delete ie.tbody), en.TRUSTED_TYPES_POLICY) {
          if (typeof en.TRUSTED_TYPES_POLICY.createHTML != "function") throw Evn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
          if (typeof en.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Evn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
          k = en.TRUSTED_TYPES_POLICY, w = k.createHTML("");
        } else k === void 0 && (k = FYd(p, r)), k !== null && typeof w == "string" && (w = k.createHTML(""));
        toe && toe(en), ht = en;
      }
    },
    Ne = Lx({}, ["mi", "mo", "mn", "ms", "mtext"]),
    tt = Lx({}, ["annotation-xml"]),
    ot = Lx({}, ["title", "style", "font", "a", "script"]),
    gt = Lx({}, [..._Ir, ...bIr, ...EYd]),
    pt = Lx({}, [...yIr, ...IYd]),
    mt = function (en) {
      let wn = S(en);
      (!wn || !wn.tagName) && (wn = {
        namespaceURI: Oe,
        tagName: "template"
      });
      const fn = Goi(en.tagName),
        xn = Goi(wn.tagName);
      return it[en.namespaceURI] ? en.namespaceURI === Ue ? wn.namespaceURI === Pe ? fn === "svg" : wn.namespaceURI === qe ? fn === "svg" && (xn === "annotation-xml" || Ne[xn]) : !!gt[fn] : en.namespaceURI === qe ? wn.namespaceURI === Pe ? fn === "math" : wn.namespaceURI === Ue ? fn === "math" && tt[xn] : !!pt[fn] : en.namespaceURI === Pe ? wn.namespaceURI === Ue && !tt[xn] || wn.namespaceURI === qe && !Ne[xn] ? !1 : !pt[fn] && (ot[fn] || !gt[fn]) : !!(Ke === "application/xhtml+xml" && it[en.namespaceURI]) : !1;
    },
    bt = function (en) {
      Cvn(e.removed, {
        element: en
      });
      try {
        S(en).removeChild(en);
      } catch {
        _(en);
      }
    },
    It = function (en, wn) {
      try {
        Cvn(e.removed, {
          attribute: wn.getAttributeNode(en),
          from: wn
        });
      } catch {
        Cvn(e.removed, {
          attribute: null,
          from: wn
        });
      }
      if (wn.removeAttribute(en), en === "is" && !X[en]) if (fe || be) try {
        bt(wn);
      } catch {} else try {
        wn.setAttribute(en, "");
      } catch {}
    },
    Et = function (en) {
      let wn = null,
        fn = null;
      if (me) en = "<remove></remove>" + en;else {
        const Vn = dVo(en, /^[\r\n\t ]+/);
        fn = Vn && Vn[0];
      }
      Ke === "application/xhtml+xml" && Oe === Pe && (en = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + en + "</body></html>");
      const xn = k ? k.createHTML(en) : en;
      if (Oe === Pe) try {
        wn = new h().parseFromString(xn, Ke);
      } catch {}
      if (!wn || !wn.documentElement) {
        wn = T.createDocument(Oe, "template", null);
        try {
          wn.documentElement.innerHTML = Je ? w : xn;
        } catch {}
      }
      const di = wn.body || wn.documentElement;
      return en && fn && di.insertBefore(n.createTextNode(fn), di.childNodes[0] || null), Oe === Pe ? P.call(wn, ue ? "html" : "body")[0] : ue ? wn.documentElement : di;
    },
    Tt = function (en) {
      return I.call(en.ownerDocument || en, en, c.SHOW_ELEMENT | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
    },
    Gt = function (en) {
      return en instanceof d && (typeof en.nodeName != "string" || typeof en.textContent != "string" || typeof en.removeChild != "function" || !(en.attributes instanceof u) || typeof en.removeAttribute != "function" || typeof en.setAttribute != "function" || typeof en.namespaceURI != "string" || typeof en.insertBefore != "function" || typeof en.hasChildNodes != "function");
    },
    jt = function (en) {
      return typeof a == "function" && en instanceof a;
    },
    Ft = function (en, wn, fn) {
      N[en] && Woi(N[en], xn => {
        xn.call(e, wn, fn, ht);
      });
    },
    Wt = function (en) {
      let wn = null;
      if (Ft("beforeSanitizeElements", en, null), Gt(en)) return bt(en), !0;
      const fn = ct(en.nodeName);
      if (Ft("uponSanitizeElement", en, {
        tagName: fn,
        allowedTags: Y
      }), en.hasChildNodes() && !jt(en.firstElementChild) && noe(/<[/\w]/g, en.innerHTML) && noe(/<[/\w]/g, en.textContent) || en.nodeType === Ivn.progressingInstruction || de && en.nodeType === Ivn.comment && noe(/<[/\w]/g, en.data)) return bt(en), !0;
      if (!Y[fn] || ie[fn]) {
        if (!ie[fn] && tn(fn) && (te.tagNameCheck instanceof RegExp && noe(te.tagNameCheck, fn) || te.tagNameCheck instanceof Function && te.tagNameCheck(fn))) return !1;
        if (Te && !Re[fn]) {
          const xn = S(en) || en.parentNode,
            di = y(en) || en.childNodes;
          if (di && xn) {
            const Vn = di.length;
            for (let Ti = Vn - 1; Ti >= 0; --Ti) {
              const hi = g(di[Ti], !0);
              hi.__removalCount = (en.__removalCount || 0) + 1, xn.insertBefore(hi, b(en));
            }
          }
        }
        return bt(en), !0;
      }
      return en instanceof l && !mt(en) || (fn === "noscript" || fn === "noembed" || fn === "noframes") && noe(/<\/no(script|embed|frames)/i, en.innerHTML) ? (bt(en), !0) : (ae && en.nodeType === Ivn.text && (wn = en.textContent, Woi([O, U, j], xn => {
        wn = Tvn(wn, xn, " ");
      }), en.textContent !== wn && (Cvn(e.removed, {
        element: en.cloneNode()
      }), en.textContent = wn)), Ft("afterSanitizeElements", en, null), !1);
    },
    nn = function (en, wn, fn) {
      if (_e && (wn === "id" || wn === "name") && (fn in n || fn in xe)) return !1;
      if (!(oe && !re[wn] && noe($, wn))) {
        if (!(se && noe(H, wn))) {
          if (!X[wn] || re[wn]) {
            if (!(tn(en) && (te.tagNameCheck instanceof RegExp && noe(te.tagNameCheck, en) || te.tagNameCheck instanceof Function && te.tagNameCheck(en)) && (te.attributeNameCheck instanceof RegExp && noe(te.attributeNameCheck, wn) || te.attributeNameCheck instanceof Function && te.attributeNameCheck(wn)) || wn === "is" && te.allowCustomizedBuiltInElements && (te.tagNameCheck instanceof RegExp && noe(te.tagNameCheck, fn) || te.tagNameCheck instanceof Function && te.tagNameCheck(fn)))) return !1;
          } else if (!$e[wn]) {
            if (!noe(G, Tvn(fn, z, ""))) {
              if (!((wn === "src" || wn === "xlink:href" || wn === "href") && en !== "script" && CYd(fn, "data:") === 0 && Fe[en])) {
                if (!(le && !noe(W, Tvn(fn, z, "")))) {
                  if (fn) return !1;
                }
              }
            }
          }
        }
      }
      return !0;
    },
    tn = function (en) {
      return en !== "annotation-xml" && dVo(en, K);
    },
    gn = function (en) {
      Ft("beforeSanitizeAttributes", en, null);
      const {
        attributes: wn
      } = en;
      if (!wn) return;
      const fn = {
        attrName: "",
        attrValue: "",
        keepAttr: !0,
        allowedAttributes: X
      };
      let xn = wn.length;
      for (; xn--;) {
        const di = wn[xn],
          {
            name: Vn,
            namespaceURI: Ti,
            value: hi
          } = di,
          Ai = ct(Vn);
        let Ci = Vn === "value" ? hi : TYd(hi);
        if (fn.attrName = Ai, fn.attrValue = Ci, fn.keepAttr = !0, fn.forceKeepAttr = void 0, Ft("uponSanitizeAttribute", en, fn), Ci = fn.attrValue, fn.forceKeepAttr || (It(Vn, en), !fn.keepAttr)) continue;
        if (!ce && noe(/\/>/i, Ci)) {
          It(Vn, en);
          continue;
        }
        ae && Woi([O, U, j], Ln => {
          Ci = Tvn(Ci, Ln, " ");
        });
        const un = ct(en.nodeName);
        if (nn(un, Ai, Ci)) {
          if (Ee && (Ai === "id" || Ai === "name") && (It(Vn, en), Ci = ye + Ci), de && noe(/((--!?|])>)|<\/(style|title)/i, Ci)) {
            It(Vn, en);
            continue;
          }
          if (k && typeof p == "object" && typeof p.getAttributeType == "function" && !Ti) switch (p.getAttributeType(un, Ai)) {
            case "TrustedHTML":
              {
                Ci = k.createHTML(Ci);
                break;
              }
            case "TrustedScriptURL":
              {
                Ci = k.createScriptURL(Ci);
                break;
              }
          }
          try {
            Ti ? en.setAttributeNS(Ti, Vn, Ci) : en.setAttribute(Vn, Ci), Gt(en) ? bt(en) : uVo(e.removed);
          } catch {}
        }
      }
      Ft("afterSanitizeAttributes", en, null);
    },
    Tn = function In(en) {
      let wn = null;
      const fn = Tt(en);
      for (Ft("beforeSanitizeShadowDOM", en, null); wn = fn.nextNode();) Ft("uponSanitizeShadowNode", wn, null), !Wt(wn) && (wn.content instanceof s && In(wn.content), gn(wn));
      Ft("afterSanitizeShadowDOM", en, null);
    };
  return e.sanitize = function (In) {
    let en = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      wn = null,
      fn = null,
      xn = null,
      di = null;
    if (Je = !In, Je && (In = "<!-->"), typeof In != "string" && !jt(In)) if (typeof In.toString == "function") {
      if (In = In.toString(), typeof In != "string") throw Evn("dirty is not a string, aborting");
    } else throw Evn("toString is not a function");
    if (!e.isSupported) return In;
    if (pe || He(en), e.removed = [], typeof In == "string" && (Ce = !1), Ce) {
      if (In.nodeName) {
        const hi = ct(In.nodeName);
        if (!Y[hi] || ie[hi]) throw Evn("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (In instanceof a) wn = Et("<!---->"), fn = wn.ownerDocument.importNode(In, !0), fn.nodeType === Ivn.element && fn.nodeName === "BODY" || fn.nodeName === "HTML" ? wn = fn : wn.appendChild(fn);else {
      if (!fe && !ae && !ue && In.indexOf("<") === -1) return k && ge ? k.createHTML(In) : In;
      if (wn = Et(In), !wn) return fe ? null : ge ? w : "";
    }
    wn && me && bt(wn.firstChild);
    const Vn = Tt(Ce ? In : wn);
    for (; xn = Vn.nextNode();) Wt(xn) || (xn.content instanceof s && Tn(xn.content), gn(xn));
    if (Ce) return In;
    if (fe) {
      if (be) for (di = A.call(wn.ownerDocument); wn.firstChild;) di.appendChild(wn.firstChild);else di = wn;
      return (X.shadowroot || X.shadowrootmode) && (di = M.call(i, di, !0)), di;
    }
    let Ti = ue ? wn.outerHTML : wn.innerHTML;
    return ue && Y["!doctype"] && wn.ownerDocument && wn.ownerDocument.doctype && wn.ownerDocument.doctype.name && noe(vVo, wn.ownerDocument.doctype.name) && (Ti = "<!DOCTYPE " + wn.ownerDocument.doctype.name + `>
` + Ti), ae && Woi([O, U, j], hi => {
      Ti = Tvn(Ti, hi, " ");
    }), k && ge ? k.createHTML(Ti) : Ti;
  }, e.setConfig = function () {
    let In = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    He(In), pe = !0;
  }, e.clearConfig = function () {
    ht = null, pe = !1;
  }, e.isValidAttribute = function (In, en, wn) {
    ht || He({});
    const fn = ct(In),
      xn = ct(en);
    return nn(fn, xn, wn);
  }, e.addHook = function (In, en) {
    typeof en == "function" && (N[In] = N[In] || [], Cvn(N[In], en));
  }, e.removeHook = function (In) {
    if (N[In]) return uVo(N[In]);
  }, e.removeHooks = function (In) {
    N[In] && (N[In] = []);
  }, e.removeAllHooks = function () {
    N = {};
  }, e;
}
var aVo,
  lVo,
  SYd,
  kYd,
  wYd,
  toe,
  t0e,
  cVo,
  fIr,
  gIr,
  Woi,
  uVo,
  Cvn,
  Goi,
  vIr,
  dVo,
  Tvn,
  CYd,
  TYd,
  qAe,
  noe,
  Evn,
  hVo,
  _Ir,
  bIr,
  EYd,
  yIr,
  IYd,
  pVo,
  mVo,
  SIr,
  fVo,
  qoi,
  xYd,
  AYd,
  RYd,
  PYd,
  MYd,
  gVo,
  DYd,
  NYd,
  vVo,
  LYd,
  _Vo,
  Ivn,
  OYd,
  FYd,
  ioe,
  Iyt = L({
    "dompurify.js"() {
      "use strict";

      E(), {
        entries: aVo,
        setPrototypeOf: lVo,
        isFrozen: SYd,
        getPrototypeOf: kYd,
        getOwnPropertyDescriptor: wYd
      } = Object, {
        freeze: toe,
        seal: t0e,
        create: cVo
      } = Object, {
        apply: fIr,
        construct: gIr
      } = typeof Reflect < "u" && Reflect, toe || (toe = function (e) {
        return e;
      }), t0e || (t0e = function (e) {
        return e;
      }), fIr || (fIr = function (e, n, i) {
        return e.apply(n, i);
      }), gIr || (gIr = function (e, n) {
        return new e(...n);
      }), Woi = e0e(Array.prototype.forEach), uVo = e0e(Array.prototype.pop), Cvn = e0e(Array.prototype.push), Goi = e0e(String.prototype.toLowerCase), vIr = e0e(String.prototype.toString), dVo = e0e(String.prototype.match), Tvn = e0e(String.prototype.replace), CYd = e0e(String.prototype.indexOf), TYd = e0e(String.prototype.trim), qAe = e0e(Object.prototype.hasOwnProperty), noe = e0e(RegExp.prototype.test), Evn = qa1(TypeError), hVo = toe(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), _Ir = toe(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), bIr = toe(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), EYd = toe(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), yIr = toe(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), IYd = toe(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), pVo = toe(["#text"]), mVo = toe(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), SIr = toe(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), fVo = toe(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), qoi = toe(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), xYd = t0e(/\{\{[\w\W]*|[\w\W]*\}\}/gm), AYd = t0e(/<%[\w\W]*|[\w\W]*%>/gm), RYd = t0e(/\${[\w\W]*}/gm), PYd = t0e(/^data-[\-\w.\u00B7-\uFFFF]/), MYd = t0e(/^aria-[\-\w]+$/), gVo = t0e(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), DYd = t0e(/^(?:\w+script|data):/i), NYd = t0e(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), vVo = t0e(/^html$/i), LYd = t0e(/^[a-z][.\w]*(-[.\w]+)+$/i), _Vo = Object.freeze({
        __proto__: null,
        MUSTACHE_EXPR: xYd,
        ERB_EXPR: AYd,
        TMPLIT_EXPR: RYd,
        DATA_ATTR: PYd,
        ARIA_ATTR: MYd,
        IS_ALLOWED_URI: gVo,
        IS_SCRIPT_OR_DATA: DYd,
        ATTR_WHITESPACE: NYd,
        DOCTYPE_NAME: vVo,
        CUSTOM_ELEMENT: LYd
      }), Ivn = {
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
      }, OYd = function () {
        return typeof window > "u" ? null : window;
      }, FYd = function (e, n) {
        if (typeof e != "object" || typeof e.createPolicy != "function") return null;
        let i = null;
        const r = "data-tt-policy-suffix";
        n && n.hasAttribute(r) && (i = n.getAttribute(r));
        const s = "dompurify" + (i ? "#" + i : "");
        try {
          return e.createPolicy(s, {
            createHTML(o) {
              return o;
            },
            createScriptURL(o) {
              return o;
            }
          });
        } catch {
          return console.warn("TrustedTypes policy " + s + " could not be created."), null;
        }
      }, ioe = yYd();
    }
  });
function R1(t, e, n) {
  return Math.min(Math.max(t, e), n);
}
function bVo(t, e) {
  return (e + t % e) % e;
}
var yVo,
  BYd,
  aF = L({
    "numbers.js"() {
      "use strict";

      E(), gE(), yVo = class {
        constructor() {
          this._n = 1, this._val = 0;
        }
        update(t) {
          return this._val = this._val + (t - this._val) / this._n, this._n += 1, this._val;
        }
        get value() {
          return this._val;
        }
      }, BYd = class {
        constructor(t) {
          this._n = 0, this._val = 0, this._values = [], this._index = 0, this._sum = 0, this._values = new Array(t), this._values.fill(0, 0, t);
        }
        update(t) {
          const e = this._values[this._index];
          return this._values[this._index] = t, this._index = (this._index + 1) % this._values.length, this._sum -= e, this._sum += t, this._n < this._values.length && (this._n += 1), this._val = this._sum / this._n, this._val;
        }
        get value() {
          return this._val;
        }
      };
    }
  });
function UYd(t, e) {
  const n = kIr.get(t);
  if (n) return n;
  const i = Va1(t, e);
  if (i) {
    let r = kVo.get(i) ?? 0;
    r++, kVo.set(i, r);
    const s = r === 1 ? i : `${i}#${r}`;
    return kIr.set(t, s), s;
  }
}
function Va1(t, e) {
  const n = kIr.get(t);
  if (n) return n;
  const i = e.owner ? Ya1(e.owner) + "." : "";
  let r;
  const s = e.debugNameSource;
  if (s !== void 0) if (typeof s == "function") {
    if (r = s(), r !== void 0) return i + r;
  } else return i + s;
  const o = e.referenceFn;
  if (o !== void 0 && (r = SVo(o), r !== void 0)) return i + r;
  if (e.owner !== void 0) {
    const a = Ka1(e.owner, t);
    if (a !== void 0) return i + a;
  }
}
function Ka1(t, e) {
  for (const n in t) if (t[n] === e) return n;
}
function Ya1(t) {
  const e = CVo.get(t);
  if (e) return e;
  const n = jYd(t) ?? "Object";
  let i = wVo.get(n) ?? 0;
  i++, wVo.set(n, i);
  const r = i === 1 ? n : `${n}#${i}`;
  return CVo.set(t, r), r;
}
function jYd(t) {
  const e = t.constructor;
  if (e) return e.name === "Object" ? void 0 : e.name;
}
function SVo(t) {
  const e = t.toString(),
    i = /\/\*\*\s*@description\s*([^*]*)\*\//.exec(e);
  return (i ? i[1] : void 0)?.trim();
}
var eB,
  kVo,
  kIr,
  wVo,
  CVo,
  tnt = L({
    "debugName.js"() {
      "use strict";

      E(), eB = class {
        constructor(t, e, n) {
          this.owner = t, this.debugNameSource = e, this.referenceFn = n;
        }
        getDebugName(t) {
          return UYd(t, this);
        }
      }, kVo = new Map(), kIr = new WeakMap(), wVo = new Map(), CVo = new WeakMap();
    }
  });
function wIr(t = $te) {
  return (e, n) => dm(e, n, t);
}
function CIr() {
  return (t, e) => t.equals(e);
}
function xyt(t, e, n) {
  if (n !== void 0) {
    const i = t;
    return i == null || e === void 0 || e === null ? e === i : n(i, e);
  } else {
    const i = t;
    return (r, s) => r == null || s === void 0 || s === null ? s === r : i(r, s);
  }
}
function bW(t, e) {
  if (t === e) return !0;
  if (Array.isArray(t) && Array.isArray(e)) {
    if (t.length !== e.length) return !1;
    for (let n = 0; n < t.length; n++) if (!bW(t[n], e[n])) return !1;
    return !0;
  }
  if (t && typeof t == "object" && e && typeof e == "object" && Object.getPrototypeOf(t) === Object.prototype && Object.getPrototypeOf(e) === Object.prototype) {
    const n = t,
      i = e,
      r = Object.keys(n),
      s = Object.keys(i),
      o = new Set(s);
    if (r.length !== s.length) return !1;
    for (const a of r) if (!o.has(a) || !bW(n[a], i[a])) return !1;
    return !0;
  }
  return !1;
}
function Xa1(t) {
  return JSON.stringify(TVo(t));
}