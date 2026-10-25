var Ens,
  HUc,
  Ins = W({
    "iframe.js"() {
      "use strict";

      I(), Ens = new WeakMap(), HUc = class {
        static getSameOriginWindowChain(e) {
          let t = Ens.get(e);
          if (!t) {
            t = [], Ens.set(e, t);
            let n = e,
              i;
            do i = a8g(n), i ? t.push({
              window: new WeakRef(n),
              iframeElement: n.frameElement || null
            }) : t.push({
              window: new WeakRef(n),
              iframeElement: null
            }), n = i; while (n);
          }
          return t.slice(0);
        }
        static getPositionOfChildWindowRelativeToAncestorWindow(e, t) {
          if (!t || e === t) return {
            top: 0,
            left: 0
          };
          let n = 0,
            i = 0;
          const r = this.getSameOriginWindowChain(e);
          for (const s of r) {
            const o = s.window.deref();
            if (n += o?.scrollY ?? 0, i += o?.scrollX ?? 0, o === t || !s.iframeElement) break;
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
  sb,
  o9e,
  ow = W({
    "mouseEvent.js"() {
      "use strict";

      I(), e_(), Ins(), qn(), sb = class {
        constructor(e, t) {
          this.timestamp = Date.now(), this.browserEvent = t, this.leftButton = t.button === 0, this.middleButton = t.button === 1, this.rightButton = t.button === 2, this.buttons = t.buttons, this.target = t.target, this.detail = t.detail || 1, t.type === "dblclick" && (this.detail = 2), this.ctrlKey = t.ctrlKey, this.shiftKey = t.shiftKey, this.altKey = t.altKey, this.metaKey = t.metaKey, typeof t.pageX == "number" ? (this.posx = t.pageX, this.posy = t.pageY) : (this.posx = t.clientX + this.target.ownerDocument.body.scrollLeft + this.target.ownerDocument.documentElement.scrollLeft, this.posy = t.clientY + this.target.ownerDocument.body.scrollTop + this.target.ownerDocument.documentElement.scrollTop);
          const n = HUc.getPositionOfChildWindowRelativeToAncestorWindow(e, t.view);
          this.posx -= n.left, this.posy -= n.top;
        }
        preventDefault() {
          this.browserEvent.preventDefault();
        }
        stopPropagation() {
          this.browserEvent.stopPropagation();
        }
      }, o9e = class {
        constructor(e, t = 0, n = 0) {
          this.browserEvent = e || null, this.target = e ? e.target || e.targetNode || e.srcElement : null, this.deltaY = n, this.deltaX = t;
          let i = !1;
          if (dgt) {
            const r = navigator.userAgent.match(/Chrome\/(\d+)/);
            i = (r ? parseInt(r[1]) : 123) <= 122;
          }
          if (e) {
            const r = e,
              s = e,
              o = e.view?.devicePixelRatio || 1;
            if (typeof r.wheelDeltaY < "u") i ? this.deltaY = r.wheelDeltaY / (120 * o) : this.deltaY = r.wheelDeltaY / 120;else if (typeof s.VERTICAL_AXIS < "u" && s.axis === s.VERTICAL_AXIS) this.deltaY = -s.detail / 3;else if (e.type === "wheel") {
              const a = e;
              a.deltaMode === a.DOM_DELTA_LINE ? w5 && !Di ? this.deltaY = -e.deltaY / 3 : this.deltaY = -e.deltaY : this.deltaY = -e.deltaY / 40;
            }
            if (typeof r.wheelDeltaX < "u") rue && Ho ? this.deltaX = -(r.wheelDeltaX / 120) : i ? this.deltaX = r.wheelDeltaX / (120 * o) : this.deltaX = r.wheelDeltaX / 120;else if (typeof s.HORIZONTAL_AXIS < "u" && s.axis === s.HORIZONTAL_AXIS) this.deltaX = -e.detail / 3;else if (e.type === "wheel") {
              const a = e;
              a.deltaMode === a.DOM_DELTA_LINE ? w5 && !Di ? this.deltaX = -e.deltaX / 3 : this.deltaX = -e.deltaX : this.deltaX = -e.deltaX / 40;
            }
            this.deltaY === 0 && this.deltaX === 0 && e.wheelDelta && (i ? this.deltaY = e.wheelDelta / (120 * o) : this.deltaY = e.wheelDelta / 120);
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
function sue(e) {
  return function (t) {
    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
    return Qyi(e, t, i);
  };
}
function l8g(e) {
  return function () {
    for (var t = arguments.length, n = new Array(t), i = 0; i < t; i++) n[i] = arguments[i];
    return Jyi(e, n);
  };
}
function a1(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : m_n;
  Ans && Ans(e, null);
  let i = t.length;
  for (; i--;) {
    let r = t[i];
    if (typeof r == "string") {
      const s = n(r);
      s !== r && (GUc(t) || (t[i] = s), r = s);
    }
    e[r] = !0;
  }
  return e;
}
function u8g(e) {
  for (let t = 0; t < e.length; t++) qfe(e, t) || (e[t] = null);
  return e;
}
function pgt(e) {
  const t = Rns(null);
  for (const [n, i] of xns(e)) qfe(e, n) && (Array.isArray(i) ? t[n] = u8g(i) : i && typeof i == "object" && i.constructor === Object ? t[n] = pgt(i) : t[n] = i);
  return t;
}
function h_n(e, t) {
  for (; e !== null;) {
    const i = VUc(e, t);
    if (i) {
      if (i.get) return sue(i.get);
      if (typeof i.value == "function") return sue(i.value);
    }
    e = jUc(e);
  }
  function n() {
    return null;
  }
  return n;
}
function WUc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : r8c();
  const t = Dr => WUc(Dr);
  if (t.version = "3.1.7", t.removed = [], !e || !e.document || e.document.nodeType !== e3t.document) return t.isSupported = !1, t;
  let {
    document: n
  } = e;
  const i = n,
    r = i.currentScript,
    {
      DocumentFragment: s,
      HTMLTemplateElement: o,
      Node: a,
      Element: c,
      NodeFilter: l,
      NamedNodeMap: u = e.NamedNodeMap || e.MozNamedAttrMap,
      HTMLFormElement: h,
      DOMParser: p,
      trustedTypes: g
    } = e,
    f = c.prototype,
    v = h_n(f, "cloneNode"),
    b = h_n(f, "remove"),
    y = h_n(f, "nextSibling"),
    w = h_n(f, "childNodes"),
    E = h_n(f, "parentNode");
  if (typeof o == "function") {
    const Dr = n.createElement("template");
    Dr.content && Dr.content.ownerDocument && (n = Dr.content.ownerDocument);
  }
  let x,
    A = "";
  const {
      implementation: M,
      createNodeIterator: D,
      createDocumentFragment: L,
      getElementsByTagName: O
    } = n,
    {
      importNode: F
    } = i;
  let H = {};
  t.isSupported = typeof xns == "function" && typeof E == "function" && M && M.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: B,
    ERB_EXPR: G,
    TMPLIT_EXPR: j,
    DATA_ATTR: q,
    ARIA_ATTR: z,
    IS_SCRIPT_OR_DATA: Y,
    ATTR_WHITESPACE: Z,
    CUSTOM_ELEMENT: X
  } = Uns;
  let {
      IS_ALLOWED_URI: K
    } = Uns,
    Q = null;
  const te = a1({}, [...Pns, ...tSi, ...nSi, ...iSi, ...Lns]);
  let ee = null;
  const ne = a1({}, [...Nns, ...rSi, ...Ons, ...g_n]);
  let oe = Object.seal(Rns(null, {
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
    ce = null,
    le = null,
    ue = !0,
    de = !0,
    pe = !1,
    fe = !0,
    me = !1,
    Ce = !0,
    ye = !1,
    ke = !1,
    Re = !1,
    Ne = !1,
    Ke = !1,
    qe = !1,
    je = !0,
    it = !1;
  const Ge = "user-content-";
  let Xe = !0,
    Be = !1,
    dt = {},
    et = null;
  const Qe = a1({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let lt = null;
  const xe = a1({}, ["audio", "video", "img", "source", "image", "track"]);
  let rt = null;
  const Ue = a1({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
    mt = "http://www.w3.org/1998/Math/MathML",
    at = "http://www.w3.org/2000/svg",
    Je = "http://www.w3.org/1999/xhtml";
  let ht = Je,
    Ot = !1,
    Tt = null;
  const Wt = a1({}, [mt, at, Je], eSi);
  let Ht = null;
  const Pt = ["application/xhtml+xml", "text/html"],
    Kt = "text/html";
  let gt = null,
    st = null;
  const tt = n.createElement("form"),
    St = function (si) {
      return si instanceof RegExp || si instanceof Function;
    },
    kt = function () {
      let si = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!(st && st === si)) {
        if ((!si || typeof si != "object") && (si = {}), si = pgt(si), Ht = Pt.indexOf(si.PARSER_MEDIA_TYPE) === -1 ? Kt : si.PARSER_MEDIA_TYPE, gt = Ht === "application/xhtml+xml" ? eSi : m_n, Q = qfe(si, "ALLOWED_TAGS") ? a1({}, si.ALLOWED_TAGS, gt) : te, ee = qfe(si, "ALLOWED_ATTR") ? a1({}, si.ALLOWED_ATTR, gt) : ne, Tt = qfe(si, "ALLOWED_NAMESPACES") ? a1({}, si.ALLOWED_NAMESPACES, eSi) : Wt, rt = qfe(si, "ADD_URI_SAFE_ATTR") ? a1(pgt(Ue), si.ADD_URI_SAFE_ATTR, gt) : Ue, lt = qfe(si, "ADD_DATA_URI_TAGS") ? a1(pgt(xe), si.ADD_DATA_URI_TAGS, gt) : xe, et = qfe(si, "FORBID_CONTENTS") ? a1({}, si.FORBID_CONTENTS, gt) : Qe, ce = qfe(si, "FORBID_TAGS") ? a1({}, si.FORBID_TAGS, gt) : {}, le = qfe(si, "FORBID_ATTR") ? a1({}, si.FORBID_ATTR, gt) : {}, dt = qfe(si, "USE_PROFILES") ? si.USE_PROFILES : !1, ue = si.ALLOW_ARIA_ATTR !== !1, de = si.ALLOW_DATA_ATTR !== !1, pe = si.ALLOW_UNKNOWN_PROTOCOLS || !1, fe = si.ALLOW_SELF_CLOSE_IN_ATTR !== !1, me = si.SAFE_FOR_TEMPLATES || !1, Ce = si.SAFE_FOR_XML !== !1, ye = si.WHOLE_DOCUMENT || !1, Ne = si.RETURN_DOM || !1, Ke = si.RETURN_DOM_FRAGMENT || !1, qe = si.RETURN_TRUSTED_TYPE || !1, Re = si.FORCE_BODY || !1, je = si.SANITIZE_DOM !== !1, it = si.SANITIZE_NAMED_PROPS || !1, Xe = si.KEEP_CONTENT !== !1, Be = si.IN_PLACE || !1, K = si.ALLOWED_URI_REGEXP || Fns, ht = si.NAMESPACE || Je, oe = si.CUSTOM_ELEMENT_HANDLING || {}, si.CUSTOM_ELEMENT_HANDLING && St(si.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (oe.tagNameCheck = si.CUSTOM_ELEMENT_HANDLING.tagNameCheck), si.CUSTOM_ELEMENT_HANDLING && St(si.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (oe.attributeNameCheck = si.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), si.CUSTOM_ELEMENT_HANDLING && typeof si.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (oe.allowCustomizedBuiltInElements = si.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), me && (de = !1), Ke && (Ne = !0), dt && (Q = a1({}, Lns), ee = [], dt.html === !0 && (a1(Q, Pns), a1(ee, Nns)), dt.svg === !0 && (a1(Q, tSi), a1(ee, rSi), a1(ee, g_n)), dt.svgFilters === !0 && (a1(Q, nSi), a1(ee, rSi), a1(ee, g_n)), dt.mathMl === !0 && (a1(Q, iSi), a1(ee, Ons), a1(ee, g_n))), si.ADD_TAGS && (Q === te && (Q = pgt(Q)), a1(Q, si.ADD_TAGS, gt)), si.ADD_ATTR && (ee === ne && (ee = pgt(ee)), a1(ee, si.ADD_ATTR, gt)), si.ADD_URI_SAFE_ATTR && a1(rt, si.ADD_URI_SAFE_ATTR, gt), si.FORBID_CONTENTS && (et === Qe && (et = pgt(et)), a1(et, si.FORBID_CONTENTS, gt)), Xe && (Q["#text"] = !0), ye && a1(Q, ["html", "head", "body"]), Q.table && (a1(Q, ["tbody"]), delete ce.tbody), si.TRUSTED_TYPES_POLICY) {
          if (typeof si.TRUSTED_TYPES_POLICY.createHTML != "function") throw JFt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
          if (typeof si.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw JFt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
          x = si.TRUSTED_TYPES_POLICY, A = x.createHTML("");
        } else x === void 0 && (x = s8c(g, r)), x !== null && typeof A == "string" && (A = x.createHTML(""));
        gY && gY(si), st = si;
      }
    },
    bt = a1({}, ["mi", "mo", "mn", "ms", "mtext"]),
    Bt = a1({}, ["annotation-xml"]),
    Xt = a1({}, ["title", "style", "font", "a", "script"]),
    tn = a1({}, [...tSi, ...nSi, ...KUc]),
    ln = a1({}, [...iSi, ...YUc]),
    an = function (si) {
      let Pr = E(si);
      (!Pr || !Pr.tagName) && (Pr = {
        namespaceURI: ht,
        tagName: "template"
      });
      const Tr = m_n(si.tagName),
        wr = m_n(Pr.tagName);
      return Tt[si.namespaceURI] ? si.namespaceURI === at ? Pr.namespaceURI === Je ? Tr === "svg" : Pr.namespaceURI === mt ? Tr === "svg" && (wr === "annotation-xml" || bt[wr]) : !!tn[Tr] : si.namespaceURI === mt ? Pr.namespaceURI === Je ? Tr === "math" : Pr.namespaceURI === at ? Tr === "math" && Bt[wr] : !!ln[Tr] : si.namespaceURI === Je ? Pr.namespaceURI === at && !Bt[wr] || Pr.namespaceURI === mt && !bt[wr] ? !1 : !ln[Tr] && (Xt[Tr] || !tn[Tr]) : !!(Ht === "application/xhtml+xml" && Tt[si.namespaceURI]) : !1;
    },
    pn = function (si) {
      ZFt(t.removed, {
        element: si
      });
      try {
        E(si).removeChild(si);
      } catch {
        b(si);
      }
    },
    In = function (si, Pr) {
      try {
        ZFt(t.removed, {
          attribute: Pr.getAttributeNode(si),
          from: Pr
        });
      } catch {
        ZFt(t.removed, {
          attribute: null,
          from: Pr
        });
      }
      if (Pr.removeAttribute(si), si === "is" && !ee[si]) if (Ne || Ke) try {
        pn(Pr);
      } catch {} else try {
        Pr.setAttribute(si, "");
      } catch {}
    },
    Nn = function (si) {
      let Pr = null,
        Tr = null;
      if (Re) si = "<remove></remove>" + si;else {
        const Er = Dns(si, /^[\r\n\t ]+/);
        Tr = Er && Er[0];
      }
      Ht === "application/xhtml+xml" && ht === Je && (si = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + si + "</body></html>");
      const wr = x ? x.createHTML(si) : si;
      if (ht === Je) try {
        Pr = new p().parseFromString(wr, Ht);
      } catch {}
      if (!Pr || !Pr.documentElement) {
        Pr = M.createDocument(ht, "template", null);
        try {
          Pr.documentElement.innerHTML = Ot ? A : wr;
        } catch {}
      }
      const gs = Pr.body || Pr.documentElement;
      return si && Tr && gs.insertBefore(n.createTextNode(Tr), gs.childNodes[0] || null), ht === Je ? O.call(Pr, ye ? "html" : "body")[0] : ye ? Pr.documentElement : gs;
    },
    Ln = function (si) {
      return D.call(si.ownerDocument || si, si, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
    },
    Ni = function (si) {
      return si instanceof h && (typeof si.nodeName != "string" || typeof si.textContent != "string" || typeof si.removeChild != "function" || !(si.attributes instanceof u) || typeof si.removeAttribute != "function" || typeof si.setAttribute != "function" || typeof si.namespaceURI != "string" || typeof si.insertBefore != "function" || typeof si.hasChildNodes != "function");
    },
    Hi = function (si) {
      return typeof a == "function" && si instanceof a;
    },
    Qn = function (si, Pr, Tr) {
      H[si] && p_n(H[si], wr => {
        wr.call(t, Pr, Tr, st);
      });
    },
    Bn = function (si) {
      let Pr = null;
      if (Qn("beforeSanitizeElements", si, null), Ni(si)) return pn(si), !0;
      const Tr = gt(si.nodeName);
      if (Qn("uponSanitizeElement", si, {
        tagName: Tr,
        allowedTags: Q
      }), si.hasChildNodes() && !Hi(si.firstElementChild) && fY(/<[/\w]/g, si.innerHTML) && fY(/<[/\w]/g, si.textContent) || si.nodeType === e3t.progressingInstruction || Ce && si.nodeType === e3t.comment && fY(/<[/\w]/g, si.data)) return pn(si), !0;
      if (!Q[Tr] || ce[Tr]) {
        if (!ce[Tr] && cr(Tr) && (oe.tagNameCheck instanceof RegExp && fY(oe.tagNameCheck, Tr) || oe.tagNameCheck instanceof Function && oe.tagNameCheck(Tr))) return !1;
        if (Xe && !et[Tr]) {
          const wr = E(si) || si.parentNode,
            gs = w(si) || si.childNodes;
          if (gs && wr) {
            const Er = gs.length;
            for (let so = Er - 1; so >= 0; --so) {
              const ss = v(gs[so], !0);
              ss.__removalCount = (si.__removalCount || 0) + 1, wr.insertBefore(ss, y(si));
            }
          }
        }
        return pn(si), !0;
      }
      return si instanceof c && !an(si) || (Tr === "noscript" || Tr === "noembed" || Tr === "noframes") && fY(/<\/no(script|embed|frames)/i, si.innerHTML) ? (pn(si), !0) : (me && si.nodeType === e3t.text && (Pr = si.textContent, p_n([B, G, j], wr => {
        Pr = QFt(Pr, wr, " ");
      }), si.textContent !== Pr && (ZFt(t.removed, {
        element: si.cloneNode()
      }), si.textContent = Pr)), Qn("afterSanitizeElements", si, null), !1);
    },
    Ti = function (si, Pr, Tr) {
      if (je && (Pr === "id" || Pr === "name") && (Tr in n || Tr in tt)) return !1;
      if (!(de && !le[Pr] && fY(q, Pr))) {
        if (!(ue && fY(z, Pr))) {
          if (!ee[Pr] || le[Pr]) {
            if (!(cr(si) && (oe.tagNameCheck instanceof RegExp && fY(oe.tagNameCheck, si) || oe.tagNameCheck instanceof Function && oe.tagNameCheck(si)) && (oe.attributeNameCheck instanceof RegExp && fY(oe.attributeNameCheck, Pr) || oe.attributeNameCheck instanceof Function && oe.attributeNameCheck(Pr)) || Pr === "is" && oe.allowCustomizedBuiltInElements && (oe.tagNameCheck instanceof RegExp && fY(oe.tagNameCheck, Tr) || oe.tagNameCheck instanceof Function && oe.tagNameCheck(Tr)))) return !1;
          } else if (!rt[Pr]) {
            if (!fY(K, QFt(Tr, Z, ""))) {
              if (!((Pr === "src" || Pr === "xlink:href" || Pr === "href") && si !== "script" && qUc(Tr, "data:") === 0 && lt[si])) {
                if (!(pe && !fY(Y, QFt(Tr, Z, "")))) {
                  if (Tr) return !1;
                }
              }
            }
          }
        }
      }
      return !0;
    },
    cr = function (si) {
      return si !== "annotation-xml" && Dns(si, X);
    },
    _r = function (si) {
      Qn("beforeSanitizeAttributes", si, null);
      const {
        attributes: Pr
      } = si;
      if (!Pr) return;
      const Tr = {
        attrName: "",
        attrValue: "",
        keepAttr: !0,
        allowedAttributes: ee
      };
      let wr = Pr.length;
      for (; wr--;) {
        const gs = Pr[wr],
          {
            name: Er,
            namespaceURI: so,
            value: ss
          } = gs,
          ra = gt(Er);
        let Vo = Er === "value" ? ss : zUc(ss);
        if (Tr.attrName = ra, Tr.attrValue = Vo, Tr.keepAttr = !0, Tr.forceKeepAttr = void 0, Qn("uponSanitizeAttribute", si, Tr), Vo = Tr.attrValue, Tr.forceKeepAttr || (In(Er, si), !Tr.keepAttr)) continue;
        if (!fe && fY(/\/>/i, Vo)) {
          In(Er, si);
          continue;
        }
        me && p_n([B, G, j], gr => {
          Vo = QFt(Vo, gr, " ");
        });
        const li = gt(si.nodeName);
        if (Ti(li, ra, Vo)) {
          if (it && (ra === "id" || ra === "name") && (In(Er, si), Vo = Ge + Vo), Ce && fY(/((--!?|])>)|<\/(style|title)/i, Vo)) {
            In(Er, si);
            continue;
          }
          if (x && typeof g == "object" && typeof g.getAttributeType == "function" && !so) switch (g.getAttributeType(li, ra)) {
            case "TrustedHTML":
              {
                Vo = x.createHTML(Vo);
                break;
              }
            case "TrustedScriptURL":
              {
                Vo = x.createScriptURL(Vo);
                break;
              }
          }
          try {
            so ? si.setAttributeNS(so, Er, Vo) : si.setAttribute(Er, Vo), Ni(si) ? pn(si) : Mns(t.removed);
          } catch {}
        }
      }
      Qn("afterSanitizeAttributes", si, null);
    },
    Qr = function Dr(si) {
      let Pr = null;
      const Tr = Ln(si);
      for (Qn("beforeSanitizeShadowDOM", si, null); Pr = Tr.nextNode();) Qn("uponSanitizeShadowNode", Pr, null), !Bn(Pr) && (Pr.content instanceof s && Dr(Pr.content), _r(Pr));
      Qn("afterSanitizeShadowDOM", si, null);
    };
  return t.sanitize = function (Dr) {
    let si = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      Pr = null,
      Tr = null,
      wr = null,
      gs = null;
    if (Ot = !Dr, Ot && (Dr = "<!-->"), typeof Dr != "string" && !Hi(Dr)) if (typeof Dr.toString == "function") {
      if (Dr = Dr.toString(), typeof Dr != "string") throw JFt("dirty is not a string, aborting");
    } else throw JFt("toString is not a function");
    if (!t.isSupported) return Dr;
    if (ke || kt(si), t.removed = [], typeof Dr == "string" && (Be = !1), Be) {
      if (Dr.nodeName) {
        const ss = gt(Dr.nodeName);
        if (!Q[ss] || ce[ss]) throw JFt("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (Dr instanceof a) Pr = Nn("<!---->"), Tr = Pr.ownerDocument.importNode(Dr, !0), Tr.nodeType === e3t.element && Tr.nodeName === "BODY" || Tr.nodeName === "HTML" ? Pr = Tr : Pr.appendChild(Tr);else {
      if (!Ne && !me && !ye && Dr.indexOf("<") === -1) return x && qe ? x.createHTML(Dr) : Dr;
      if (Pr = Nn(Dr), !Pr) return Ne ? null : qe ? A : "";
    }
    Pr && Re && pn(Pr.firstChild);
    const Er = Ln(Be ? Dr : Pr);
    for (; wr = Er.nextNode();) Bn(wr) || (wr.content instanceof s && Qr(wr.content), _r(wr));
    if (Be) return Dr;
    if (Ne) {
      if (Ke) for (gs = L.call(Pr.ownerDocument); Pr.firstChild;) gs.appendChild(Pr.firstChild);else gs = Pr;
      return (ee.shadowroot || ee.shadowrootmode) && (gs = F.call(i, gs, !0)), gs;
    }
    let so = ye ? Pr.outerHTML : Pr.innerHTML;
    return ye && Q["!doctype"] && Pr.ownerDocument && Pr.ownerDocument.doctype && Pr.ownerDocument.doctype.name && fY(Bns, Pr.ownerDocument.doctype.name) && (so = "<!DOCTYPE " + Pr.ownerDocument.doctype.name + `>
` + so), me && p_n([B, G, j], ss => {
      so = QFt(so, ss, " ");
    }), x && qe ? x.createHTML(so) : so;
  }, t.setConfig = function () {
    let Dr = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    kt(Dr), ke = !0;
  }, t.clearConfig = function () {
    st = null, ke = !1;
  }, t.isValidAttribute = function (Dr, si, Pr) {
    st || kt({});
    const Tr = gt(Dr),
      wr = gt(si);
    return Ti(Tr, wr, Pr);
  }, t.addHook = function (Dr, si) {
    typeof si == "function" && (H[Dr] = H[Dr] || [], ZFt(H[Dr], si));
  }, t.removeHook = function (Dr) {
    if (H[Dr]) return Mns(H[Dr]);
  }, t.removeHooks = function (Dr) {
    H[Dr] && (H[Dr] = []);
  }, t.removeAllHooks = function () {
    H = {};
  }, t;
}
var xns,
  Ans,
  GUc,
  jUc,
  VUc,
  gY,
  oue,
  Rns,
  Qyi,
  Jyi,
  p_n,
  Mns,
  ZFt,
  m_n,
  eSi,
  Dns,
  QFt,
  qUc,
  zUc,
  qfe,
  fY,
  JFt,
  Pns,
  tSi,
  nSi,
  KUc,
  iSi,
  YUc,
  Lns,
  Nns,
  rSi,
  Ons,
  g_n,
  XUc,
  ZUc,
  QUc,
  JUc,
  e8c,
  Fns,
  t8c,
  n8c,
  Bns,
  i8c,
  Uns,
  e3t,
  r8c,
  s8c,
  aue,
  t3t = W({
    "dompurify.js"() {
      "use strict";

      I(), {
        entries: xns,
        setPrototypeOf: Ans,
        isFrozen: GUc,
        getPrototypeOf: jUc,
        getOwnPropertyDescriptor: VUc
      } = Object, {
        freeze: gY,
        seal: oue,
        create: Rns
      } = Object, {
        apply: Qyi,
        construct: Jyi
      } = typeof Reflect < "u" && Reflect, gY || (gY = function (t) {
        return t;
      }), oue || (oue = function (t) {
        return t;
      }), Qyi || (Qyi = function (t, n, i) {
        return t.apply(n, i);
      }), Jyi || (Jyi = function (t, n) {
        return new t(...n);
      }), p_n = sue(Array.prototype.forEach), Mns = sue(Array.prototype.pop), ZFt = sue(Array.prototype.push), m_n = sue(String.prototype.toLowerCase), eSi = sue(String.prototype.toString), Dns = sue(String.prototype.match), QFt = sue(String.prototype.replace), qUc = sue(String.prototype.indexOf), zUc = sue(String.prototype.trim), qfe = sue(Object.prototype.hasOwnProperty), fY = sue(RegExp.prototype.test), JFt = l8g(TypeError), Pns = gY(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), tSi = gY(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), nSi = gY(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), KUc = gY(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), iSi = gY(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), YUc = gY(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), Lns = gY(["#text"]), Nns = gY(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), rSi = gY(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), Ons = gY(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), g_n = gY(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), XUc = oue(/\{\{[\w\W]*|[\w\W]*\}\}/gm), ZUc = oue(/<%[\w\W]*|[\w\W]*%>/gm), QUc = oue(/\${[\w\W]*}/gm), JUc = oue(/^data-[\-\w.\u00B7-\uFFFF]/), e8c = oue(/^aria-[\-\w]+$/), Fns = oue(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), t8c = oue(/^(?:\w+script|data):/i), n8c = oue(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Bns = oue(/^html$/i), i8c = oue(/^[a-z][.\w]*(-[.\w]+)+$/i), Uns = Object.freeze({
        __proto__: null,
        MUSTACHE_EXPR: XUc,
        ERB_EXPR: ZUc,
        TMPLIT_EXPR: QUc,
        DATA_ATTR: JUc,
        ARIA_ATTR: e8c,
        IS_ALLOWED_URI: Fns,
        IS_SCRIPT_OR_DATA: t8c,
        ATTR_WHITESPACE: n8c,
        DOCTYPE_NAME: Bns,
        CUSTOM_ELEMENT: i8c
      }), e3t = {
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
      }, r8c = function () {
        return typeof window > "u" ? null : window;
      }, s8c = function (t, n) {
        if (typeof t != "object" || typeof t.createPolicy != "function") return null;
        let i = null;
        const r = "data-tt-policy-suffix";
        n && n.hasAttribute(r) && (i = n.getAttribute(r));
        const s = "dompurify" + (i ? "#" + i : "");
        try {
          return t.createPolicy(s, {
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
      }, aue = WUc();
    }
  });
function vC(e) {
  return sSi(e, 0);
}
function sSi(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? oMe(349, t) : Array.isArray(e) ? h8g(e, t) : p8g(e, t);
    case "string":
      return cee(e, t);
    case "boolean":
      return d8g(e, t);
    case "number":
      return oMe(e, t);
    case "undefined":
      return oMe(937, t);
    default:
      return oMe(617, t);
  }
}
function oMe(e, t) {
  return (t << 5) - t + e | 0;
}
function d8g(e, t) {
  return oMe(e ? 433 : 863, t);
}
function cee(e, t) {
  t = oMe(149417, t);
  for (let n = 0, i = e.length; n < i; n++) t = oMe(e.charCodeAt(n), t);
  return t;
}
function h8g(e, t) {
  return t = oMe(104579, t), e.reduce((n, i) => sSi(i, n), t);
}
function p8g(e, t) {
  return t = oMe(181387, t), Object.keys(e).sort().reduce((n, i) => (n = cee(i, n), sSi(e[i], n)), t);
}
function $ns(e, t, n = 32) {
  const i = n - t,
    r = ~((1 << i) - 1);
  return (e << t | (r & e) >>> i) >>> 0;
}
function mgt(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(n => n.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
async function ggt(e) {
  if (globalThis?.crypto?.subtle) {
    const t = Ai.fromString(e, {
        dontUseNodeBuffer: !0
      }).buffer,
      n = await globalThis.crypto.subtle.digest({
        name: "sha-1"
      }, t);
    return mgt(n);
  } else {
    const t = new Zre();
    return t.update(e), t.digest();
  }
}
async function fgt(e) {
  const n = new TextEncoder().encode(e),
    i = await crypto.subtle.digest("SHA-256", n);
  return mgt(i);
}