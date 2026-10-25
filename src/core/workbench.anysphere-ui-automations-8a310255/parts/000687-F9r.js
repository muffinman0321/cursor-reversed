function F9r(r, e) {
  return $qt(r, e || {}) || {
    type: "root",
    children: []
  };
}
function $qt(r, e) {
  const a = O9r(r, e);
  return a && e.afterTransform && e.afterTransform(r, a), a;
}
function O9r(r, e) {
  switch (r.nodeType) {
    case 1:
      return U9r(r, e);
    case 3:
      return B9r(r);
    case 8:
      return q9r(r);
    case 9:
      return Iqt(r, e);
    case 10:
      return z9r();
    case 11:
      return Iqt(r, e);
    default:
      return;
  }
}
function Iqt(r, e) {
  return {
    type: "root",
    children: Nqt(r, e)
  };
}
function z9r() {
  return {
    type: "doctype"
  };
}
function B9r(r) {
  return {
    type: "text",
    value: r.nodeValue || ""
  };
}
function q9r(r) {
  return {
    type: "comment",
    value: r.nodeValue || ""
  };
}
function U9r(r, e) {
  const a = r.namespaceURI,
    s = a === SC.svg ? GNt : UNt,
    l = a === SC.html ? r.tagName.toLowerCase() : r.tagName,
    u = a === SC.html && l === "template" ? r.content : r,
    p = r.getAttributeNames(),
    m = {};
  let b = -1;
  for (; ++b < p.length;) m[p[b]] = r.getAttribute(p[b]) || "";
  return s(l, m, Nqt(u, e));
}
function Nqt(r, e) {
  const a = r.childNodes,
    s = [];
  let l = -1;
  for (; ++l < a.length;) {
    const u = $qt(a[l], e);
    u !== void 0 && s.push(u);
  }
  return s;
}
var aSi = Te({
    "index.js"() {
      Por(), qNe(), i(F9r, "fromDom"), i($qt, "transform"), i(O9r, "one"), i(Iqt, "root"), i(z9r, "doctype"), i(B9r, "text"), i(q9r, "comment"), i(U9r, "element"), i(Nqt, "all");
    }
  }),
  oSi = Te({
    "index.js"() {
      aSi();
    }
  });
function G9r(r, e) {
  const a = e?.fragment ? W9r(r) : IJn(H9r, r, "text/html");
  return F9r(a);
}
function W9r(r) {
  const e = document.createElement("template");
  return uTt(e, r), e.content;
}
var H9r,
  sSi = Te({
    "browser.js"() {
      oSi(), H9r = new DOMParser(), i(G9r, "fromHtmlIsomorphic"), i(W9r, "parseFragment");
    }
  }),
  Rqt,
  cSi = Te({
    "index.js"() {
      CNe(), Rqt = i((function (r, e, a) {
        const s = eJ(a);
        if (!r || !r.type || !r.children) throw new Error("Expected parent node");
        if (typeof e == "number") {
          if (e < 0 || e === Number.POSITIVE_INFINITY) throw new Error("Expected positive finite number as index");
        } else if (e = r.children.indexOf(e), e < 0) throw new Error("Expected child node or index");
        for (; ++e < r.children.length;) if (s(r.children[e], e, r)) return r.children[e];
      }), "findAfter");
    }
  }),
  lSi = Te({
    "index.js"() {
      cSi();
    }
  });
function V9r(r) {
  const e = [];
  let a = -1;
  for (; ++a < r.length;) e[a] = DP(r[a]);
  return Dje(s);
  function s(...l) {
    let u = -1;
    for (; ++u < e.length;) if (e[u].apply(this, l)) return !0;
    return !1;
  }
}
function Z9r(r) {
  return Dje(e);
  function e(a) {
    return a.tagName === r;
  }
}
function Dje(r) {
  return e;
  function e(a, s, l) {
    return !!(X9r(a) && r.call(this, a, typeof s == "number" ? s : void 0, l || void 0));
  }
}
function K9r(r) {
  return !!(r && typeof r == "object" && "type" in r && r.type === "element" && "tagName" in r && typeof r.tagName == "string");
}
function X9r(r) {
  return r !== null && typeof r == "object" && "type" in r && "tagName" in r;
}
var DP,
  uSi = Te({
    "index.js"() {
      DP = i((function (r) {
        if (r == null) return K9r;
        if (typeof r == "string") return Z9r(r);
        if (typeof r == "object") return V9r(r);
        if (typeof r == "function") return Dje(r);
        throw new Error("Expected function, string, or array as `test`");
      }), "convertElement"), i(V9r, "anyFactory"), i(Z9r, "tagNameFactory"), i(Dje, "castFactory"), i(K9r, "element"), i(X9r, "looksLikeAnElement");
    }
  }),
  dSi = Te({
    "index.js"() {
      uSi();
    }
  });
function Y9r(r, e) {
  const a = e || {},
    s = "children" in r ? r.children : [],
    l = zqt(r),
    u = jqt(r, {
      whitespace: a.whitespace || "normal",
      breakBefore: !1,
      breakAfter: !1
    }),
    p = [];
  (r.type === "text" || r.type === "comment") && p.push(...Pqt(r, {
    whitespace: u,
    breakBefore: !0,
    breakAfter: !0
  }));
  let m = -1;
  for (; ++m < s.length;) p.push(...Mqt(s[m], r, {
    whitespace: u,
    breakBefore: m ? void 0 : l,
    breakAfter: m < s.length - 1 ? Fje(s[m + 1]) : l
  }));
  const b = [];
  let g;
  for (m = -1; ++m < p.length;) {
    const _ = p[m];
    typeof _ == "number" ? g !== void 0 && _ > g && (g = _) : _ && (g !== void 0 && g > -1 && b.push(`
`.repeat(g) || " "), g = -1, b.push(_));
  }
  return b.join("");
}
function Mqt(r, e, a) {
  return r.type === "element" ? J9r(r, e, a) : r.type === "text" ? a.whitespace === "normal" ? Pqt(r, a) : Q9r(r) : [];
}
function J9r(r, e, a) {
  const s = jqt(r, a),
    l = r.children || [];
  let u = -1,
    p = [];
  if (aSr(r)) return p;
  let m, b;
  for (Fje(r) || Oqt(r) && Rqt(e, r, Oqt) ? b = `
` : iSr(r) ? (m = 2, b = 2) : zqt(r) && (m = 1, b = 1); ++u < l.length;) p = p.concat(Mqt(l[u], r, {
    whitespace: s,
    breakBefore: u ? void 0 : m,
    breakAfter: u < l.length - 1 ? Fje(l[u + 1]) : b
  }));
  return Fqt(r) && Rqt(e, r, Fqt) && p.push("	"), m && p.unshift(m), b && p.push(b), p;
}
function Pqt(r, e) {
  const a = String(r.value),
    s = [],
    l = [];
  let u = 0;
  for (; u <= a.length;) {
    Lqt.lastIndex = u;
    const b = Lqt.exec(a),
      g = b && "index" in b ? b.index : a.length;
    s.push(eSr(a.slice(u, g).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ""), u === 0 ? e.breakBefore : !0, g === a.length ? e.breakAfter : !0)), u = g + 1;
  }
  let p = -1,
    m;
  for (; ++p < s.length;) s[p].charCodeAt(s[p].length - 1) === 8203 || p < s.length - 1 && s[p + 1].charCodeAt(0) === 8203 ? (l.push(s[p]), m = void 0) : s[p] ? (typeof m == "number" && l.push(m), l.push(s[p]), m = 0) : (p === 0 || p === s.length - 1) && l.push(0);
  return l;
}
function Q9r(r) {
  return [String(r.value)];
}
function eSr(r, e, a) {
  const s = [];
  let l = 0,
    u;
  for (; l < r.length;) {
    Dqt.lastIndex = l;
    const p = Dqt.exec(r);
    u = p ? p.index : r.length, !l && !u && p && !e && s.push(""), l !== u && s.push(r.slice(l, u)), l = p ? u + p[0].length : u;
  }
  return l !== u && !a && s.push(""), s.join(" ");
}
function jqt(r, e) {
  if (r.type === "element") {
    const a = r.properties || {};
    switch (r.tagName) {
      case "listing":
      case "plaintext":
      case "xmp":
        return "pre";
      case "nobr":
        return "nowrap";
      case "pre":
        return a.wrap ? "pre-wrap" : "pre";
      case "td":
      case "th":
        return a.noWrap ? "nowrap" : e.whitespace;
      case "textarea":
        return "pre-wrap";
      default:
    }
  }
  return e.whitespace;
}
function tSr(r) {
  return !!(r.properties || {}).hidden;
}
function nSr(r) {
  return r.tagName === "td" || r.tagName === "th";
}
function rSr(r) {
  return r.tagName === "dialog" && !(r.properties || {}).open;
}
var Lqt,
  Dqt,
  Fje,
  Fqt,
  iSr,
  Oqt,
  aSr,
  zqt,
  pSi = Te({
    "index.js"() {
      lSi(), dSi(), Lqt = /\n/g, Dqt = /[\t ]+/g, Fje = DP("br"), Fqt = DP(nSr), iSr = DP("p"), Oqt = DP("tr"), aSr = DP(["datalist", "head", "noembed", "noframes", "noscript", "rp", "script", "style", "template", "title", tSr, rSr]), zqt = DP(["address", "article", "aside", "blockquote", "body", "caption", "center", "dd", "dialog", "dir", "dl", "dt", "div", "figure", "figcaption", "footer", "form,", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "legend", "li", "listing", "main", "menu", "nav", "ol", "p", "plaintext", "pre", "section", "ul", "xmp"]), i(Y9r, "toText"), i(Mqt, "renderedTextCollection"), i(J9r, "collectElement"), i(Pqt, "collectText"), i(Q9r, "collectPreText"), i(eSr, "trimAndCollapseSpacesAndTabs"), i(jqt, "inferWhitespace"), i(tSr, "hidden"), i(nSr, "isCell"), i(rSr, "closedDialog");
    }
  }),
  mSi = Te({
    "index.js"() {
      pSi();
    }
  });
function oSr(r) {
  const e = r || sSr;
  return function (a, s) {
    tJ(a, "element", function (l, u) {
      const p = Array.isArray(l.properties.className) ? l.properties.className : cSr,
        m = p.includes("language-math"),
        b = p.includes("math-display"),
        g = p.includes("math-inline");
      let _ = b;
      if (!m && !b && !g) return;
      let k = u[u.length - 1],
        x = l;
      if (l.tagName === "code" && m && k && k.type === "element" && k.tagName === "pre" && (x = k, k = u[u.length - 2], _ = !0), !k) return;
      const C = Y9r(x, {
        whitespace: "pre"
      });
      let E;
      try {
        E = Lje.renderToString(C, {
          ...e,
          displayMode: _,
          throwOnError: !0
        });
      } catch ($) {
        const I = $,
          R = I.name.toLowerCase();
        s.message("Could not render math with KaTeX", {
          ancestors: [...u, l],
          cause: I,
          place: l.position,
          ruleId: R,
          source: "rehype-katex"
        });
        try {
          E = Lje.renderToString(C, {
            ...e,
            displayMode: _,
            strict: "ignore",
            throwOnError: !1
          });
        } catch {
          E = [{
            type: "element",
            tagName: "span",
            properties: {
              className: ["katex-error"],
              style: "color:" + (e.errorColor || "#cc0000"),
              title: String($)
            },
            children: [{
              type: "text",
              value: C
            }]
          }];
        }
      }
      typeof E == "string" && (E = G9r(E, {
        fragment: !0
      }).children);
      const A = k.children.indexOf(x);
      return k.children.splice(A, 1, ...E), ZT;
    });
  };
}
var sSr,
  cSr,
  fSi = Te({
    "index.js"() {
      sSi(), mSi(), D9r(), Tfe(), sSr = {}, cSr = [], i(oSr, "rehypeKatex");
    }
  }),
  hSi = Te({
    "index.js"() {
      fSi();
    }
  });
function lSr(r) {
  let e = "",
    a = 0;
  for (const s of r) {
    if (s === "\\") {
      e += s, a += 1;
      continue;
    }
    s === "_" && a % 2 === 0 ? e += "\\_" : e += s, a = 0;
  }
  return e;
}
function uSr(r) {
  return r.replace(fSr, (e, a, s, l) => hSr.test(l) ? e : `\\${a}${s}{${lSr(l)}}`);
}
function Bqt(r, e) {
  try {
    return Lje.renderToString(r, {
      displayMode: e,
      throwOnError: !0
    }), !0;
  } catch {
    return !1;
  }
}
function dSr(r, e = !1) {
  const a = uSr(r);
  return a === r || Bqt(r, e) || !Bqt(a, e) ? r : a;
}
function qqt(r) {
  const e = r.properties?.className;
  return typeof e == "string" ? e.split(/\s+/) : Array.isArray(e) ? e : [];
}
function pSr(r) {
  if (r.type !== "element" || r.tagName !== "code") return !1;
  const e = qqt(r);
  return e.includes("language-math") || e.includes("math-display") || e.includes("math-inline");
}
function Uqt(r) {
  if (pSr(r)) {
    const e = qqt(r).includes("math-display");
    for (const a of r.children ?? []) a.type === "text" && a.value !== void 0 && (a.value = dSr(a.value, e));
    return;
  }
  for (const e of r.children ?? []) Uqt(e);
}
function mSr() {
  return r => {
    Uqt(r);
  };
}
var fSr,
  hSr,
  gSi = Te({
    "rehype-normalize-latex-text.ts"() {
      "use strict";

      D9r(), fSr = /\\(emph|text|textbf|textit|textmd|textnormal|textrm|textsf|texttt|textup)([ \t\r\n]*)\{([^{}]*)\}/g, hSr = /\$|\\[()]|\\verb|%/, i(lSr, "escapeUnescapedUnderscores"), i(uSr, "normalizeLatexTextCommandUnderscores"), i(Bqt, "canRenderWithKatex"), i(dSr, "repairLatexTextCommandUnderscores"), i(qqt, "getClassNames"), i(pSr, "isMathCodeNode"), i(Uqt, "normalizeMathCodeNode"), i(mSr, "rehypeNormalizeLatexTextUnderscores");
    }
  }),
  gSr = {};
Qr(gSr, {
  markdownMathRehypePlugins: () => bSr
});
var bSr,
  bSi = Te({
    "math-rehype.ts"() {
      "use strict";

      hSi(), gSi(), bSr = {
        rehypeNormalizeLatexTextUnderscores: mSr,
        rehypeKatex: oSr
      };
    }
  });
function ySr(r, e, a) {
  return Math.min(Math.max(r, e), a);
}
function wSr(r, e) {
  r && (r.style.transform = `translate(${e.positionX}px, ${e.positionY}px) scale(${e.scale})`);
}
function _Sr(r) {
  return r !== void 0 && Number.isFinite(r.scale) && Number.isFinite(r.positionX) && Number.isFinite(r.positionY) && r.scale > 0;
}
function vSr(r, e) {
  const a = r.getBoundingClientRect();
  if (a.width <= 0 || a.height <= 0) return 1;
  const s = e.getBoundingClientRect(),
    l = s.width * Hqt,
    u = s.height * Hqt;
  if (l <= 0 || u <= 0) return 1;
  const p = Math.min(l / a.width, u / a.height);
  return Math.min(p, xSr);
}
function Gqt(r, e, a) {
  const s = r.getBoundingClientRect();
  return {
    scale: a,
    positionX: (s.width - e.width * a) / 2,
    positionY: (s.height - e.height * a) / 2
  };
}
function Oje(r, e, a, s, l, u) {
  const p = ySr(r.scale * s, l, u),
    m = p / r.scale;
  return {
    scale: p,
    positionX: e - (e - r.positionX) * m,
    positionY: a - (a - r.positionY) * m
  };
}
function kSr(r) {
  const [e, a] = P8t(!1),
    [s, l] = P8t(null),
    [u, p] = P8t(null),
    m = IX(null),
    b = IX({
      scale: 1,
      positionX: 0,
      positionY: 0
    }),
    g = IX(1),
    _ = IX({
      width: 0,
      height: 0
    }),
    k = IX(!1),
    x = IX({
      x: 0,
      y: 0
    }),
    C = $X(M => {
      l(M);
    }, []),
    E = $X(M => {
      p(M);
    }, []),
    A = $X((M = !0) => {
      if (wSr(m.current, b.current), M) {
        const {
          scale: P,
          positionX: j,
          positionY: L
        } = b.current;
        r.onTransformChange?.({
          scale: P,
          positionX: j,
          positionY: L
        });
      }
    }, [r.onTransformChange]);
  M8t(() => {
    if (!r.isActive) {
      a(!1);
      return;
    }
    if (!s || !u) return;
    a(!1), b.current = {
      scale: 1,
      positionX: 0,
      positionY: 0
    }, A(!1);
    const M = requestAnimationFrame(() => {
      const P = u.getBoundingClientRect();
      _.current = {
        width: P.width,
        height: P.height
      };
      const j = vSr(u, s);
      g.current = j, b.current = _Sr(r.initialTransform) ? r.initialTransform : Gqt(s, _.current, j), A(), a(!0);
    });
    return () => cancelAnimationFrame(M);
  }, [s, u, A, r.initialTransform, r.isActive]), M8t(() => {
    if (!s || !r.enableZoom) return;
    const M = i(P => {
      P.preventDefault();
      const j = s.getBoundingClientRect(),
        L = P.clientX - j.left,
        z = P.clientY - j.top,
        B = P.deltaY < 0 ? 1 : -1;
      b.current = Oje(b.current, L, z, 1 + B * CSr, g.current, zje), A();
    }, "handleWheel");
    return s.addEventListener("wheel", M, {
      passive: !1
    }), () => s.removeEventListener("wheel", M);
  }, [A, s, r.enableZoom]), M8t(() => {
    if (!s || !r.enablePan) return;
    const M = i(L => {
        L.button === 0 && (L.target instanceof Element && L.target.closest("a[href]") || (L.preventDefault(), k.current = !0, x.current = {
          x: L.clientX,
          y: L.clientY
        }, s.setPointerCapture(L.pointerId), s.style.cursor = "grabbing"));
      }, "onPointerDown"),
      P = i(L => {
        if (!k.current) return;
        const z = L.clientX - x.current.x,
          B = L.clientY - x.current.y;
        x.current = {
          x: L.clientX,
          y: L.clientY
        }, b.current.positionX += z, b.current.positionY += B, A();
      }, "onPointerMove"),
      j = i(L => {
        k.current && (k.current = !1, s.releasePointerCapture(L.pointerId), s.style.cursor = "grab");
      }, "onPointerUp");
    return s.addEventListener("pointerdown", M), s.addEventListener("pointermove", P), s.addEventListener("pointerup", j), s.addEventListener("pointercancel", j), () => {
      s.removeEventListener("pointerdown", M), s.removeEventListener("pointermove", P), s.removeEventListener("pointerup", j), s.removeEventListener("pointercancel", j);
    };
  }, [A, s, r.enablePan]);
  const $ = $X(() => {
      if (!s) return;
      const M = s.getBoundingClientRect();
      b.current = Oje(b.current, M.width / 2, M.height / 2, 1 + Wqt, g.current, zje), A();
    }, [A, s]),
    I = $X(() => {
      if (!s) return;
      const M = s.getBoundingClientRect();
      b.current = Oje(b.current, M.width / 2, M.height / 2, 1 - Wqt, g.current, zje), A();
    }, [A, s]),
    R = $X(() => {
      s && (b.current = Gqt(s, _.current, g.current), A());
    }, [A, s]);
  return {
    isReady: e,
    zoomIn: $,
    zoomOut: I,
    reset: R,
    viewportRef: C,
    contentRef: E,
    transformElRef: m
  };
}
var xSr,
  zje,
  CSr,
  Wqt,
  Hqt,
  ySi = Te({
    "useZoomPan.ts"() {
      "use strict";

      xSr = 5, zje = 10, CSr = .05, Wqt = .2, Hqt = .75, i(ySr, "clamp"), i(wSr, "applyTransform"), i(_Sr, "isValidTransform"), i(vSr, "calculateAutoFitScale"), i(Gqt, "createCenteredTransform"), i(Oje, "zoomAroundPoint"), i(kSr, "useZoomPan");
    }
  });
function SSr() {
  return Oge.modal;
}
function ESr() {
  return Oge.modalControls;
}
function ASr() {
  return Oge.viewport;
}
function TSr() {
  return Oge.transformContent;
}
function $Sr(r) {
  const e = Gfi(41),
    {
      isActive: a,
      enableZoom: s,
      enablePan: l,
      onClose: u,
      initialTransform: p,
      onTransformChange: m,
      controlsClassName: b,
      className: g,
      children: _
    } = r,
    k = s === void 0 ? !0 : s,
    x = l === void 0 ? !0 : l;
  let C;
  e[0] !== x || e[1] !== k || e[2] !== p || e[3] !== a || e[4] !== m ? (C = {
    enableZoom: k,
    enablePan: x,
    initialTransform: p,
    isActive: a,
    onTransformChange: m
  }, e[0] = x, e[1] = k, e[2] = p, e[3] = a, e[4] = m, e[5] = C) : C = e[5];
  const {
    isReady: E,
    zoomIn: A,
    zoomOut: $,
    reset: I,
    viewportRef: R,
    contentRef: M,
    transformElRef: P
  } = kSr(C);
  let j;
  e[6] !== b ? (j = Ne({
    rootClass: "ui-expandable-node__modal-controls",
    stylexStyles: ESr(),
    className: b
  }), e[6] = b, e[7] = j) : j = e[7];
  const L = j;
  let z;
  e[8] !== g || e[9] !== x ? (z = Ne({
    rootClass: "ui-expandable-node__modal-viewport",
    stylexStyles: ASr(),
    className: g,
    style: {
      cursor: x ? "grab" : "default"
    }
  }), e[8] = g, e[9] = x, e[10] = z) : z = e[10];
  const B = z;
  let F;
  e[11] !== E ? (F = Ne({
    rootClass: "ui-expandable-node__transform-content",
    stylexStyles: TSr(),
    style: {
      opacity: E ? 1 : 0,
      transition: E ? "none" : "opacity 0.15s ease-out"
    }
  }), e[11] = E, e[12] = F) : F = e[12];
  const q = F;
  let H;
  e[13] !== k || e[14] !== I || e[15] !== A || e[16] !== $ ? (H = k && j8t(TVn, {
    children: [Nz($b, {
      icon: "zoom-in",
      size: "md",
      iconSize: "base",
      "aria-label": "Zoom in",
      onClick: A
    }), Nz($b, {
      icon: "zoom-out",
      size: "md",
      iconSize: "base",
      "aria-label": "Zoom out",
      onClick: $
    }), Nz($b, {
      icon: "arrow-ccw",
      size: "md",
      iconSize: "base",
      "aria-label": "Reset zoom",
      onClick: I
    })]
  }), e[13] = k, e[14] = I, e[15] = A, e[16] = $, e[17] = H) : H = e[17];
  let Z;
  e[18] !== u ? (Z = u && Nz($b, {
    icon: "close",
    size: "md",
    iconSize: "base",
    "aria-label": "Close",
    onClick: u
  }), e[18] = u, e[19] = Z) : Z = e[19];
  let V;
  e[20] !== L.className || e[21] !== L.style || e[22] !== H || e[23] !== Z ? (V = j8t("div", {
    className: L.className,
    style: L.style,
    children: [H, Z]
  }), e[20] = L.className, e[21] = L.style, e[22] = H, e[23] = Z, e[24] = V) : V = e[24];
  let K;
  e[25] !== _ || e[26] !== M ? (K = Nz("div", {
    ref: M,
    children: _
  }), e[25] = _, e[26] = M, e[27] = K) : K = e[27];
  let X;
  e[28] !== K || e[29] !== q.className || e[30] !== q.style || e[31] !== P ? (X = Nz("div", {
    ref: P,
    className: q.className,
    style: q.style,
    children: K
  }), e[28] = K, e[29] = q.className, e[30] = q.style, e[31] = P, e[32] = X) : X = e[32];
  let J;
  e[33] !== X || e[34] !== B.className || e[35] !== B.style || e[36] !== R ? (J = Nz("div", {
    ref: R,
    className: B.className,
    style: B.style,
    children: X
  }), e[33] = X, e[34] = B.className, e[35] = B.style, e[36] = R, e[37] = J) : J = e[37];
  let te;
  return e[38] !== J || e[39] !== V ? (te = j8t(TVn, {
    children: [V, J]
  }), e[38] = J, e[39] = V, e[40] = te) : te = e[40], te;
}
var Oge,
  ISr = Te({
    "ZoomPanViewport.tsx"() {
      "use strict";

      Li(), OIe(), ySi(), Oge = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        toolbar: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1epp9v1",
          kCIrl2: "ui-1qo02jc",
          kY2c9j: "ui-1n327nk",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-43mhey",
          kWkggS: "ui-f1vpex",
          kaIpWk: "ui-1043rbw",
          kGVxlE: "ui-e8b6fs",
          kSiTet: "ui-g01cxk ui-1bji9gj ui-1euntei",
          k1ekBW: "ui-19991ni ui-4wkmsb",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          $$css: !0
        },
        modal: {
          kzqmXN: "ui-1au9b0a ui-if4kef",
          kZKoxP: "ui-1czut47 ui-ldvwz0",
          ks0D6T: "ui-1x1rfll",
          kskxy: "ui-7ab17h",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        modalControls: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-e6tamo ui-1vyubgq",
          kCIrl2: "ui-a6qrhg ui-dtdpf",
          kY2c9j: "ui-1355qak",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-uve7l6 ui-10vmmuc",
          kpe85a: "ui-17v7654 ui-r8ect0",
          kGO01o: "ui-1rgtt3y ui-tc9io",
          kE3dHu: "ui-1lfpczk ui-6vvfmg",
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1043rbw",
          kGVxlE: "ui-7pqlpz",
          kSiTet: "ui-1iy03kw ui-1o7uuvo",
          k1ekBW: "ui-19991ni ui-4wkmsb",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          $$css: !0
        },
        viewport: {
          kUk6DE: "ui-98rzlu",
          kAzted: "ui-2lwn1j",
          kVQacm: "ui-b3r6kr",
          kVAEAm: "ui-1n2onr6",
          kfSwDN: "ui-87ps6o",
          kWkggS: "ui-1ua6jya",
          knB6DW: "ui-15daa7l",
          $$css: !0
        },
        transformContent: {
          k1xSpc: "ui-1rg5ohu",
          k3nNDw: "ui-1hj3fc7",
          $$css: !0
        }
      }, i(SSr, "expandableNodeModalStyleForProps"), i(ESr, "expandableNodeModalControlsStyleForProps"), i(ASr, "expandableNodeModalViewportStyleForProps"), i(TSr, "expandableNodeTransformContentStyleForProps"), i($Sr, "ZoomPanViewport");
    }
  }),
  wSi = Te({
    "index.ts"() {
      "use strict";

      ISr();
    }
  });
function NSr(r) {
  var e;
  return r >= 55296 && r <= 57343 || r > 1114111 ? 65533 : (e = RSr.get(r)) !== null && e !== void 0 ? e : r;
}
var Vqt,
  RSr,
  MSr,
  PSr = Te({
    "decode-codepoint.js"() {
      RSr = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), MSr = (Vqt = String.fromCodePoint) !== null && Vqt !== void 0 ? Vqt : r => {
        let e = "";
        return r > 65535 && (r -= 65536, e += String.fromCharCode(r >>> 10 & 1023 | 55296), r = 56320 | r & 1023), e += String.fromCharCode(r), e;
      }, i(NSr, "replaceCodePoint");
    }
  });
function jSr(r) {
  const e = typeof atob == "function" ? atob(r) : typeof Buffer.from == "function" ? Buffer.from(r, "base64").toString("binary") : new Buffer(r, "base64").toString("binary"),
    a = e.length & -2,
    s = new Uint16Array(a / 2);
  for (let l = 0, u = 0; l < a; l += 2) {
    const p = e.charCodeAt(l),
      m = e.charCodeAt(l + 1);
    s[u++] = p | m << 8;
  }
  return s;
}
var LSr = Te({
    "decode-shared.js"() {
      i(jSr, "decodeBase64");
    }
  }),
  DSr = Te({
    "decode-data-html.js"() {
      LSr();
    }
  }),
  FSr,
  OSr = Te({
    "decode-data-xml.js"() {
      LSr(), FSr = jSr("AAJhZ2xxBwARABMAFQBtAg0AAAAAAA8AcAAmYG8AcwAnYHQAPmB0ADxg9SFvdCJg");
    }
  }),
  _w,
  _Si = Te({
    "bin-trie-flags.js"() {
      (function (r) {
        r[r.VALUE_LENGTH = 49152] = "VALUE_LENGTH", r[r.FLAG13 = 8192] = "FLAG13", r[r.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", r[r.JUMP_TABLE = 127] = "JUMP_TABLE";
      })(_w || (_w = {}));
    }
  });
function Bje(r) {
  return r >= If.ZERO && r <= If.NINE;
}
function zSr(r) {
  return r >= If.UPPER_A && r <= If.UPPER_F || r >= If.LOWER_A && r <= If.LOWER_F;
}
function BSr(r) {
  return r >= If.UPPER_A && r <= If.UPPER_Z || r >= If.LOWER_A && r <= If.LOWER_Z || Bje(r);
}
function qSr(r) {
  return r === If.EQUALS || BSr(r);
}
function USr(r) {
  let e = "";
  const a = new HSr(r, s => e += MSr(s));
  return i(function (l, u) {
    let p = 0,
      m = 0;
    for (; (m = l.indexOf("&", m)) >= 0;) {
      e += l.slice(p, m), a.startEntity(u);
      const g = a.write(l, m + 1);
      if (g < 0) {
        p = m + a.end();
        break;
      }
      p = m + g, m = g === 0 ? p + 1 : p;
    }
    const b = e + l.slice(p);
    return e = "", b;
  }, "decodeWithTrie");
}
function GSr(r, e, a, s) {
  const l = (e & _w.BRANCH_LENGTH) >> 7,
    u = e & _w.JUMP_TABLE;
  if (l === 0) return u !== 0 && s === u ? a : -1;
  if (u) {
    const g = s - u;
    return g < 0 || g >= l ? -1 : r[a + g] - 1;
  }
  const p = l + 1 >> 1;
  let m = 0,
    b = l - 1;
  for (; m <= b;) {
    const g = m + b >>> 1,
      _ = g >> 1,
      x = r[a + _] >> (g & 1) * 8 & 255;
    if (x < s) m = g + 1;else if (x > s) b = g - 1;else return r[a + p + g];
  }
  return -1;
}
function WSr(r) {
  return VSr(r, FP.Strict);
}