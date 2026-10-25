function kPf(e) {
  const t = this,
    n = e || AWl,
    i = t.data(),
    r = i.micromarkExtensions || (i.micromarkExtensions = []),
    s = i.fromMarkdownExtensions || (i.fromMarkdownExtensions = []),
    o = i.toMarkdownExtensions || (i.toMarkdownExtensions = []);
  r.push(hPf(n)), s.push(tPf()), o.push(nPf(n));
}
var AWl,
  wPf = W({
    "index.js"() {
      I(), pPf(), iPf(), AWl = {};
    }
  });
function RWl(e) {
  let t = 0;
  for (; t < e.length && t < 4 && e[t] === " ";) t += 1;
  if (t > 3) return;
  let n = t;
  for (; n < e.length && e[n] === "`";) n += 1;
  const i = n - t;
  if (i < 3) return;
  const r = e.slice(n).trim(),
    s = r.split(/\s+/, 1)[0]?.toLowerCase() || void 0;
  return {
    markerStart: t,
    markerLength: i,
    hasInfo: r.length > 0,
    infoLanguage: s
  };
}
function CPf(e) {
  return e.infoLanguage === "md" || e.infoLanguage === "markdown" || e.infoLanguage === "mdx";
}
function MWl(e, t, n) {
  const i = t.markerStart + t.markerLength;
  return `${e.slice(0, t.markerStart)}${"`".repeat(n)}${e.slice(i)}`;
}
function DWl(e) {
  let t, n, i;
  for (let r = 0; r < e.length; r += 1) {
    const s = e[r];
    s.trim().length > 0 && (n = r);
    const o = RWl(s);
    o && (t ? !o.hasInfo && o.markerLength >= t.fence.markerLength && (t = void 0) : (!i && CPf(o) && (i = {
      index: r,
      fence: o
    }), t = {
      index: r,
      fence: o
    }));
  }
  return {
    opening: t,
    lastNonBlankIndex: n,
    firstMarkdownFence: i
  };
}
function TPf(e, t) {
  if (t.isStreaming || !e.includes("```")) return e;
  const n = e.split(`
`),
    i = DWl(n);
  if (!(i.opening !== void 0 && !i.opening.fence.hasInfo && i.opening.index === i.lastNonBlankIndex)) return e;
  const s = i.firstMarkdownFence,
    o = i.opening;
  if (!s || !o || o.index <= s.index) return e;
  const a = [];
  let c = !1,
    l = s.fence.markerLength;
  for (let p = s.index + 1; p < o.index; p += 1) {
    const g = RWl(n[p]);
    if (!g || g.markerLength < s.fence.markerLength) continue;
    if (l = Math.max(l, g.markerLength), g.hasInfo) {
      a.push(g.markerLength), c = !0;
      continue;
    }
    const f = a.at(-1);
    if (f === void 0 || g.markerLength < f) return e;
    a.pop();
  }
  if (!c || a.length > 0) return e;
  const u = l + 1,
    h = [...n];
  return h[s.index] = MWl(n[s.index], s.fence, u), h[o.index] = MWl(n[o.index], o.fence, u), DWl(h).opening !== void 0 ? e : h.join(`
`);
}
var EPf = W({
  "normalize-nested-backtick-fences.js"() {
    "use strict";

    I();
  }
});
function IPf(e) {
  return {
    type: "element",
    tagName: "span",
    properties: {
      className: ["md-color-token"]
    },
    children: [{
      type: "element",
      tagName: "span",
      properties: {
        className: ["md-color-swatch"],
        style: `background:${e}`
      },
      children: []
    }, {
      type: "text",
      value: e
    }]
  };
}
function PWl(e) {
  if (e.type === "element") {
    const t = e;
    if (t.tagName === "code" || t.tagName === "pre" || t.tagName === "a") return;
    for (let n = 0; n < t.children.length; n++) {
      const i = t.children[n];
      if (i.type === "text") {
        const r = i.value,
          s = [...r.matchAll(LWl)];
        if (s.length === 0) continue;
        const o = [];
        let a = 0;
        for (const c of s) {
          const l = c[0],
            u = c.index;
          u > a && o.push({
            type: "text",
            value: r.slice(a, u)
          }), o.push(IPf(l)), a = u + l.length;
        }
        a < r.length && o.push({
          type: "text",
          value: r.slice(a)
        }), t.children.splice(n, 1, ...o), n += o.length - 1;
      } else PWl(i);
    }
  }
}
function xPf() {
  return e => {
    for (const t of e.children) PWl(t);
  };
}
var LWl,
  APf = W({
    "rehype-color-tokens.js"() {
      "use strict";

      I(), LWl = /#(?=[0-9a-fA-F]*[a-fA-F])(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})(?=\W|$)/g;
    }
  });
function NWl(e) {
  return e.type === "element";
}
function RPf() {
  return function (t) {
    OWl(t);
  };
}
function OWl(e) {
  if (NWl(e) && e.tagName === "p") {
    const t = e.children.filter(NWl);
    t.length === 1 && t[0]?.tagName === "strong" && (e.properties = {
      ...e.properties,
      dataMdSectionLabel: ""
    });
    return;
  }
  for (const t of e.children ?? []) OWl(t);
}
var MPf = W({
  "rehype-section-label.js"() {
    "use strict";

    I();
  }
});
function DPf(e) {
  const t = e.codePointAt(0);
  return t === void 0 ? "''" : `'\\${t.toString(16)}'`;
}
function PPf(e) {
  if (e.type !== "text" || !e.value) return [e];
  const t = [...e.value.matchAll(UWl)];
  if (t.length === 0) return [e];
  const n = [];
  let i = 0;
  for (const r of t) {
    const [s, o] = r,
      a = r.index;
    if (a > i && n.push({
      type: "text",
      value: e.value.slice(i, a)
    }), !M6e(o)) {
      n.push({
        type: "text",
        value: s
      }), i = a + s.length;
      continue;
    }
    const c = Aee(o),
      l = o === "brain" ? HWl : $Wl;
    n.push({
      type: "html",
      value: `<i class="cursor-icon ui-icon md-inline-icon md-inline-icon-${o} ${l}" style="--cursor-icon-content:${DPf(c)}" aria-hidden="true" data-icon-name="${o}"></i>`
    }), i = a + s.length;
  }
  return i < e.value.length && n.push({
    type: "text",
    value: e.value.slice(i)
  }), n;
}
function FWl(e) {
  if (!e.children) return;
  const t = [];
  for (const n of e.children) FWl(n), t.push(...PPf(n));
  e.children = t;
}
function LPf() {
  return e => {
    FWl(e);
  };
}
function NPf(e) {
  const t = [...(f_e.tagNames ?? [])],
    n = {
      ...f_e.attributes
    },
    i = {
      ...(f_e.protocols ?? {})
    };
  e.allowIcons && (t.push("i"), n.i = ["aria-hidden", "ariaHidden", "className", "data-icon-name", "dataIconName", "style"]), n.code = (n.code ?? []).map(r => Array.isArray(r) && r[0] === "className" ? [...r, "math-inline", "math-display"] : r);
  for (const r of e.allowedHtmlElements) if (t.includes(r) || t.push(r), r in tMs) {
    const s = n[r],
      o = tMs[r];
    n[r] = Array.isArray(s) ? [...s, ...o] : o;
  }
  for (const r of e.plugins) {
    for (const s of r.sanitizeSchema?.tagNames ?? []) t.includes(s) || t.push(s);
    for (const [s, o] of Object.entries(r.sanitizeSchema?.attributes ?? {})) {
      const a = n[s];
      n[s] = Array.isArray(a) ? [...a, ...o] : [...o];
    }
    for (const [s, o] of Object.entries(r.sanitizeSchema?.protocols ?? {})) {
      const a = i[s];
      i[s] = Array.isArray(a) ? [...a, ...o] : [...o];
    }
  }
  return {
    ...f_e,
    tagNames: t,
    attributes: n,
    protocols: i
  };
}
function OPf(e) {
  for (const t of e) for (const n of t.htmlBlockNames ?? []) tPi.includes(n) || tPi.push(n);
}
function BWl({
  allowHtml: e = !1,
  allowIcons: t = !1,
  plugins: n = []
}) {
  return e || t || n.some(i => i.requiresRawHtml === !0);
}
function FPf(e) {
  const {
      gfm: t = !0,
      plugins: n = [],
      allowHtml: i = !1,
      allowIcons: r = !1,
      allowMath: s = !1,
      mathRehypePlugins: o,
      allowColorTokens: a = !1,
      dangerouslySkipSanitization: c = !1,
      allowedHtmlElements: l = [],
      sanitizeSchema: u
    } = e,
    h = [],
    p = [];
  OPf(n), t && h.push([KRl, {
    singleTilde: !1
  }]), s && h.push([kPf, {
    singleDollarTextMath: !1
  }]), r && h.push(LPf);
  for (const g of n) g.remarkPlugins && h.push(...g.remarkPlugins);
  if (BWl({
    allowHtml: i,
    allowIcons: r,
    plugins: n
  }) && (p.push(_Ut.raw), !c)) if (u) p.push([GDi, u]);else if (r || s || l.length > 0 || n.some(g => g.sanitizeSchema !== void 0)) {
    const g = NPf({
      allowIcons: r,
      allowedHtmlElements: l,
      plugins: n
    });
    p.push([GDi, g]);
  } else p.push(_Ut.sanitize);
  for (const g of n) g.rehypePlugins && p.push(...g.rehypePlugins);
  return a && p.push(xPf), s && o && (p.push(o.rehypeNormalizeLatexTextUnderscores), p.push(o.rehypeKatex)), p.push(RPf), {
    remarkPlugins: h,
    rehypePlugins: p
  };
}
function BPf(e, t) {
  const n = {
      isStreaming: t.isStreaming
    },
    i = t.plugins ?? [];
  let s = i.some(o => o.preserveMarkdownSource?.(e, n)) ? e : TPf(e, n);
  for (const o of i) o.preprocessMarkdown && (s = o.preprocessMarkdown(s, n));
  return s;
}
var UWl,
  $Wl,
  HWl,
  tMs,
  UPf = W({
    "index.js"() {
      "use strict";

      I(), MRl(), $Es(), EPf(), APf(), MPf(), lDe(), j0s(), XRl(), wPf(), bUt(), SAl(), UWl = /:icon-([a-z0-9-]+):/g, $Wl = "ui-oej1va", HWl = "ui-4wre5p ui-1uqg51p", tMs = {
        div: ["className"],
        promptbutton: ["prompt", "variant"]
      };
    }
  });
function $Pf(e, t) {
  return WWl(e, t || {}) || {
    type: "root",
    children: []
  };
}
function WWl(e, t) {
  const n = HPf(e, t);
  return n && t.afterTransform && t.afterTransform(e, n), n;
}
function HPf(e, t) {
  switch (e.nodeType) {
    case 1:
      return VPf(e, t);
    case 3:
      return GPf(e);
    case 8:
      return jPf(e);
    case 9:
      return GWl(e, t);
    case 10:
      return WPf();
    case 11:
      return GWl(e, t);
    default:
      return;
  }
}
function GWl(e, t) {
  return {
    type: "root",
    children: jWl(e, t)
  };
}
function WPf() {
  return {
    type: "doctype"
  };
}
function GPf(e) {
  return {
    type: "text",
    value: e.nodeValue || ""
  };
}
function jPf(e) {
  return {
    type: "comment",
    value: e.nodeValue || ""
  };
}
function VPf(e, t) {
  const n = e.namespaceURI,
    i = n === j0e.svg ? c0s : a0s,
    r = n === j0e.html ? e.tagName.toLowerCase() : e.tagName,
    s = n === j0e.html && r === "template" ? e.content : e,
    o = e.getAttributeNames(),
    a = {};
  let c = -1;
  for (; ++c < o.length;) a[o[c]] = e.getAttribute(o[c]) || "";
  return i(r, a, jWl(s, t));
}
function jWl(e, t) {
  const n = e.childNodes,
    i = [];
  let r = -1;
  for (; ++r < n.length;) {
    const s = WWl(n[r], t);
    s !== void 0 && i.push(s);
  }
  return i;
}
var qPf = W({
  "index.js"() {
    I(), ADi(), VIl();
  }
});
function zPf(e, t) {
  const n = t?.fragment ? KPf(e) : kxi(VWl, e, "text/html");
  return $Pf(n);
}
function KPf(e) {
  const t = document.createElement("template");
  return qCn(t, e), t.content;
}
var VWl,
  YPf = W({
    "browser.js"() {
      I(), zCn(), qPf(), VWl = new DOMParser();
    }
  }),
  nMs,
  XPf = W({
    "index.js"() {
      I(), mDi(), nMs = (function (e, t, n) {
        const i = G4t(n);
        if (!e || !e.type || !e.children) throw new Error("Expected parent node");
        if (typeof t == "number") {
          if (t < 0 || t === Number.POSITIVE_INFINITY) throw new Error("Expected positive finite number as index");
        } else if (t = e.children.indexOf(t), t < 0) throw new Error("Expected child node or index");
        for (; ++t < e.children.length;) if (i(e.children[t], t, e)) return e.children[t];
      });
    }
  });
function ZPf(e) {
  const t = [];
  let n = -1;
  for (; ++n < e.length;) t[n] = _Qe(e[n]);
  return iMs(i);
  function i(...r) {
    let s = -1;
    for (; ++s < t.length;) if (t[s].apply(this, r)) return !0;
    return !1;
  }
}
function QPf(e) {
  return iMs(t);
  function t(n) {
    return n.tagName === e;
  }
}
function iMs(e) {
  return t;
  function t(n, i, r) {
    return !!(eLf(n) && e.call(this, n, typeof i == "number" ? i : void 0, r || void 0));
  }
}
function JPf(e) {
  return !!(e && typeof e == "object" && "type" in e && e.type === "element" && "tagName" in e && typeof e.tagName == "string");
}
function eLf(e) {
  return e !== null && typeof e == "object" && "type" in e && "tagName" in e;
}
var _Qe,
  tLf = W({
    "index.js"() {
      I(), _Qe = (function (e) {
        if (e == null) return JPf;
        if (typeof e == "string") return QPf(e);
        if (typeof e == "object") return ZPf(e);
        if (typeof e == "function") return iMs(e);
        throw new Error("Expected function, string, or array as `test`");
      });
    }
  });
function nLf(e, t) {
  const n = t || {},
    i = "children" in e ? e.children : [],
    r = cMs(e),
    s = KWl(e, {
      whitespace: n.whitespace || "normal",
      breakBefore: !1,
      breakAfter: !1
    }),
    o = [];
  (e.type === "text" || e.type === "comment") && o.push(...zWl(e, {
    whitespace: s,
    breakBefore: !0,
    breakAfter: !0
  }));
  let a = -1;
  for (; ++a < i.length;) o.push(...qWl(i[a], e, {
    whitespace: s,
    breakBefore: a ? void 0 : r,
    breakAfter: a < i.length - 1 ? p2i(i[a + 1]) : r
  }));
  const c = [];
  let l;
  for (a = -1; ++a < o.length;) {
    const u = o[a];
    typeof u == "number" ? l !== void 0 && u > l && (l = u) : u && (l !== void 0 && l > -1 && c.push(`
`.repeat(l) || " "), l = -1, c.push(u));
  }
  return c.join("");
}
function qWl(e, t, n) {
  return e.type === "element" ? iLf(e, t, n) : e.type === "text" ? n.whitespace === "normal" ? zWl(e, n) : rLf(e) : [];
}
function iLf(e, t, n) {
  const i = KWl(e, n),
    r = e.children || [];
  let s = -1,
    o = [];
  if (XWl(e)) return o;
  let a, c;
  for (p2i(e) || aMs(e) && nMs(t, e, aMs) ? c = `
` : YWl(e) ? (a = 2, c = 2) : cMs(e) && (a = 1, c = 1); ++s < r.length;) o = o.concat(qWl(r[s], e, {
    whitespace: i,
    breakBefore: s ? void 0 : a,
    breakAfter: s < r.length - 1 ? p2i(r[s + 1]) : c
  }));
  return oMs(e) && nMs(t, e, oMs) && o.push("	"), a && o.unshift(a), c && o.push(c), o;
}
function zWl(e, t) {
  const n = String(e.value),
    i = [],
    r = [];
  let s = 0;
  for (; s <= n.length;) {
    rMs.lastIndex = s;
    const c = rMs.exec(n),
      l = c && "index" in c ? c.index : n.length;
    i.push(sLf(n.slice(s, l).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ""), s === 0 ? t.breakBefore : !0, l === n.length ? t.breakAfter : !0)), s = l + 1;
  }
  let o = -1,
    a;
  for (; ++o < i.length;) i[o].charCodeAt(i[o].length - 1) === 8203 || o < i.length - 1 && i[o + 1].charCodeAt(0) === 8203 ? (r.push(i[o]), a = void 0) : i[o] ? (typeof a == "number" && r.push(a), r.push(i[o]), a = 0) : (o === 0 || o === i.length - 1) && r.push(0);
  return r;
}
function rLf(e) {
  return [String(e.value)];
}
function sLf(e, t, n) {
  const i = [];
  let r = 0,
    s;
  for (; r < e.length;) {
    sMs.lastIndex = r;
    const o = sMs.exec(e);
    s = o ? o.index : e.length, !r && !s && o && !t && i.push(""), r !== s && i.push(e.slice(r, s)), r = o ? s + o[0].length : s;
  }
  return r !== s && !n && i.push(""), i.join(" ");
}
function KWl(e, t) {
  if (e.type === "element") {
    const n = e.properties || {};
    switch (e.tagName) {
      case "listing":
      case "plaintext":
      case "xmp":
        return "pre";
      case "nobr":
        return "nowrap";
      case "pre":
        return n.wrap ? "pre-wrap" : "pre";
      case "td":
      case "th":
        return n.noWrap ? "nowrap" : t.whitespace;
      case "textarea":
        return "pre-wrap";
      default:
    }
  }
  return t.whitespace;
}
function oLf(e) {
  return !!(e.properties || {}).hidden;
}
function aLf(e) {
  return e.tagName === "td" || e.tagName === "th";
}
function cLf(e) {
  return e.tagName === "dialog" && !(e.properties || {}).open;
}
var rMs,
  sMs,
  p2i,
  oMs,
  YWl,
  aMs,
  XWl,
  cMs,
  lLf = W({
    "index.js"() {
      I(), tLf(), XPf(), rMs = /\n/g, sMs = /[\t ]+/g, p2i = _Qe("br"), oMs = _Qe(aLf), YWl = _Qe("p"), aMs = _Qe("tr"), XWl = _Qe(["datalist", "head", "noembed", "noframes", "noscript", "rp", "script", "style", "template", "title", oLf, cLf]), cMs = _Qe(["address", "article", "aside", "blockquote", "body", "caption", "center", "dd", "dialog", "dir", "dl", "dt", "div", "figure", "figcaption", "footer", "form,", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "legend", "li", "listing", "main", "menu", "nav", "ol", "p", "plaintext", "pre", "section", "ul", "xmp"]);
    }
  });
function uLf(e) {
  const t = e || ZWl;
  return function (n, i) {
    rTn(n, "element", function (r, s) {
      const o = Array.isArray(r.properties.className) ? r.properties.className : QWl,
        a = o.includes("language-math"),
        c = o.includes("math-display"),
        l = o.includes("math-inline");
      let u = c;
      if (!a && !c && !l) return;
      let h = s[s.length - 1],
        p = r;
      if (r.tagName === "code" && a && h && h.type === "element" && h.tagName === "pre" && (p = h, h = s[s.length - 2], u = !0), !h) return;
      const g = nLf(p, {
        whitespace: "pre"
      });
      let f;
      try {
        f = o8t.renderToString(g, {
          ...t,
          displayMode: u,
          throwOnError: !0
        });
      } catch (b) {
        const y = b,
          w = y.name.toLowerCase();
        i.message("Could not render math with KaTeX", {
          ancestors: [...s, r],
          cause: y,
          place: r.position,
          ruleId: w,
          source: "rehype-katex"
        });
        try {
          f = o8t.renderToString(g, {
            ...t,
            displayMode: u,
            strict: "ignore",
            throwOnError: !1
          });
        } catch {
          f = [{
            type: "element",
            tagName: "span",
            properties: {
              className: ["katex-error"],
              style: "color:" + (t.errorColor || "#cc0000"),
              title: String(b)
            },
            children: [{
              type: "text",
              value: g
            }]
          }];
        }
      }
      typeof f == "string" && (f = zPf(f, {
        fragment: !0
      }).children);
      const v = h.children.indexOf(p);
      return h.children.splice(v, 1, ...f), m4e;
    });
  };
}
var ZWl,
  QWl,
  dLf = W({
    "index.js"() {
      I(), YPf(), eMs(), V4t(), lLf(), ZWl = {}, QWl = [];
    }
  });
function hLf(e) {
  let t = "",
    n = 0;
  for (const i of e) {
    if (i === "\\") {
      t += i, n += 1;
      continue;
    }
    i === "_" && n % 2 === 0 ? t += "\\_" : t += i, n = 0;
  }
  return t;
}
function pLf(e) {
  return e.replace(nGl, (t, n, i, r) => iGl.test(r) ? t : `\\${n}${i}{${hLf(r)}}`);
}
function JWl(e, t) {
  try {
    return o8t.renderToString(e, {
      displayMode: t,
      throwOnError: !0
    }), !0;
  } catch {
    return !1;
  }
}
function mLf(e, t = !1) {
  const n = pLf(e);
  return n === e || JWl(e, t) || !JWl(n, t) ? e : n;
}
function eGl(e) {
  const t = e.properties?.className;
  return typeof t == "string" ? t.split(/\s+/) : Array.isArray(t) ? t : [];
}
function gLf(e) {
  if (e.type !== "element" || e.tagName !== "code") return !1;
  const t = eGl(e);
  return t.includes("language-math") || t.includes("math-display") || t.includes("math-inline");
}
function tGl(e) {
  if (gLf(e)) {
    const t = eGl(e).includes("math-display");
    for (const n of e.children ?? []) n.type === "text" && n.value !== void 0 && (n.value = mLf(n.value, t));
    return;
  }
  for (const t of e.children ?? []) tGl(t);
}
function fLf() {
  return e => {
    tGl(e);
  };
}
var nGl,
  iGl,
  vLf = W({
    "rehype-normalize-latex-text.js"() {
      "use strict";

      I(), eMs(), nGl = /\\(emph|text|textbf|textit|textmd|textnormal|textrm|textsf|texttt|textup)([ \t\r\n]*)\{([^{}]*)\}/g, iGl = /\$|\\[()]|\\verb|%/;
    }
  }),
  rGl = {};
rc(rGl, {
  markdownMathRehypePlugins: () => sGl
});
var sGl,
  _Lf = W({
    "math-rehype.js"() {
      "use strict";

      I(), vLf(), dLf(), sGl = {
        rehypeNormalizeLatexTextUnderscores: fLf,
        rehypeKatex: uLf
      };
    }
  });
function m2i() {
  if (fIn === void 0) {
    const e = Promise.resolve().then(() => (_Lf(), rGl)).then(t => t.markdownMathRehypePlugins, t => {
      console.error("[Markdown] KaTeX plugins failed to load; math renders as source", t);
    });
    e.status = "pending", e.then(t => {
      e.status = "fulfilled", e.value = t;
      for (const n of g2i) n();
    }), fIn = e;
  }
  return fIn;
}
function bLf() {
  typeof document < "u" && document.querySelector(".katex") !== null && m2i();
}
function yLf(e) {
  return g2i.add(e), () => {
    g2i.delete(e);
  };
}
function oGl() {
  return fIn?.status === "fulfilled" ? fIn.value : void 0;
}
function SLf(e) {
  return /\$\$|\\[([]|math-(?:inline|display)|language-math|(?:`{3,}|~{3,})[ \t]*math\b/.test(e);
}
var fIn,
  g2i,
  aGl = W({
    "lazy-math-rehype.js"() {
      "use strict";

      I(), g2i = new Set(), bLf();
    }
  });
function cGl(e) {
  return e.type === "text";
}
function lGl(e) {
  return e.type === "element";
}
function uGl(e) {
  return `--sd-animation:sd-fadeIn;--sd-duration:${e}ms;--sd-easing:linear`;
}
function kLf() {
  let e = [{
      offset: 0,
      at: -1 / 0
    }],
    t = 0,
    n = 0;
  function i(l) {
    return l < t ? 0 : f2i;
  }
  function r(l, u) {
    return {
      type: "element",
      tagName: "span",
      properties: {
        "data-sd-animate": !0,
        style: uGl(i(u))
      },
      children: [{
        type: "text",
        value: l
      }]
    };
  }
  function s(l, u) {
    if (v2i.test(l[u - 1]) || v2i.test(l[u])) return u;
    const h = l.slice(u).search(v2i);
    return h === -1 ? l.length : u + h;
  }
  function o(l, u) {
    const h = [];
    let p = 0;
    const g = f => {
      const v = l.slice(p, f);
      h.push(pGl.test(v) ? {
        type: "text",
        value: v
      } : r(v, u + p)), p = f;
    };
    for (const {
      offset: f
    } of e) {
      const v = f - u;
      if (v <= p || v >= l.length) continue;
      const b = s(l, v);
      b < l.length && g(b);
    }
    return g(l.length), h;
  }
  function a(l, u) {
    const h = typeof l.properties?.style == "string" ? `${l.properties.style};` : "";
    l.properties = {
      ...l.properties,
      "data-sd-animate": !0,
      style: h + uGl(i(u))
    };
  }
  const c = () => l => {
    const u = Date.now() - f2i;
    t = e.findLast(g => g.at <= u).offset;
    let h = 0;
    function p(g) {
      cGl(g) || !g.children || (g.children = g.children.flatMap(f => {
        if (cGl(f)) {
          const v = o(f.value, h);
          return h += f.value.length, v;
        }
        return lGl(f) && hGl.has(f.tagName) ? (a(f, h), h += 1) : (!lGl(f) || !dGl.has(f.tagName)) && p(f), f;
      }));
    }
    p(l), n = h;
  };
  return Object.defineProperty(c, "name", {
    value: `rehypeFadeInChunks$${mGl++}`
  }), {
    name: "animate",
    type: "animate",
    rehypePlugin: c,
    commit() {
      n > e[e.length - 1].offset && e.push({
        offset: n,
        at: Date.now()
      });
    },
    getLastRenderCharCount: () => n,
    setPrevContentLength(l) {
      e = [{
        offset: l,
        at: -1 / 0
      }];
    }
  };
}
var f2i,
  dGl,
  hGl,
  v2i,
  pGl,
  mGl,
  wLf = W({
    "fadeInChunks.js"() {
      "use strict";

      I(), f2i = 150, dGl = new Set(["pre", "svg", "math", "annotation"]), hGl = new Set(["img", "hr"]), v2i = /\s/, pGl = /^\s*$/, mGl = 0;
    }
  });
function lMs(e) {
  return fGl.test(e) || vGl.test(e);
}
function gGl(e) {
  let t = 0,
    n = 0;
  for (; n < e.length;) {
    if (e[n] === "`") {
      let i = n;
      for (; e[i] === "`";) i += 1;
      const r = e.indexOf("`".repeat(i - n), i);
      n = r === -1 ? i : r + (i - n);
      continue;
    }
    if (e[n] === "$" && e[n + 1] === "$") {
      t += 1, n += 2;
      continue;
    }
    n += 1;
  }
  return t;
}
function CLf(e) {
  if (lMs(e)) return [e];
  const t = [],
    n = [];
  let i = !1;
  for (const r of Fse.lex(e, {
    gfm: !0
  })) {
    const s = r.raw;
    if (n.length > 0) {
      if (t[t.length - 1] += s, r.type === "html") {
        const a = yGl.exec(s);
        a !== null && n.at(-1) === a[1] && n.pop();
      }
      continue;
    }
    if (r.type === "html" && r.block) {
      const a = SGl.exec(s);
      if (a !== null) {
        const c = a[1];
        !s.includes(`</${c}>`) && !kGl.has(c.toLowerCase()) && n.push(c);
      }
    }
    const o = t.at(-1);
    if (o !== void 0 && !i && gGl(o) % 2 === 1) {
      t[t.length - 1] = o + s;
      continue;
    }
    t.push(s), r.type !== "space" && (i = r.type === "code");
  }
  return t;
}
function TLf(e, t) {
  if (e.length <= t.length) {
    if (t.startsWith(e)) return e.length;
  } else if (e.startsWith(t)) return t.length;
  const n = Math.min(e.length, t.length);
  let i = 0;
  for (; i < n && e.charCodeAt(i) === t.charCodeAt(i);) i += 1;
  return i;
}
function ELf(e = CLf) {
  let t = "",
    n = [],
    i = [];
  return r => {
    if (lMs(r)) return t = "", n = [], i = [], [r];
    const s = r.includes("\r") ? r.replace(_Gl, `
`) : r;
    if (s === t) return n;
    const o = TLf(t, s);
    let a = 0;
    for (; a < i.length && i[a] <= o;) a += 1;
    for (; a > 0 && bGl.test(n[a - 1]);) a -= 1;
    for (a > 0 && (a -= 1); a > 0 && gGl(n[a - 1]) % 2 === 1;) a -= 1;
    let c;
    if (a === 0) c = e(s);else {
      c = n.slice(0, a);
      const h = i[a - 1];
      for (const p of e(s.slice(h))) c.push(p);
    }
    const l = new Array(c.length);
    let u = 0;
    for (let h = 0; h < c.length; h += 1) u += c[h].length, l[h] = u;
    return t = s, n = c, i = l, c;
  };
}
var fGl,
  vGl,
  _Gl,
  bGl,
  yGl,
  SGl,
  kGl,
  ILf = W({
    "incrementalMarkdownBlocks.js"() {
      "use strict";

      I(), VLl(), fGl = /\[\^[\w-]{1,200}\](?!:)/, vGl = /\[\^[\w-]{1,200}\]:/, _Gl = /\r\n|\r/g, bGl = /^\s*$/, yGl = /<\/(\w+)>/, SGl = /<(\w+)[\s>]/, kGl = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
    }
  });
import { jsx as wGl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as CGl, useEffect as xLf } from "./react-runtime/react/esm-index-production.js";
function ALf() {
  const e = ELf(),
    t = [];
  function n(l, u) {
    const h = u ?? [],
      p = t[l];
    if (p?.base === h) return p;
    const g = p?.plugin ?? kLf(),
      f = {
        plugin: g,
        base: h,
        fading: [...h, g.rehypePlugin]
      };
    return t[l] = f, f;
  }
  let i = -1,
    r = !1,
    s = !1;
  function o(l) {
    "use no memo";

    const u = s && !r && l.index === i,
      [h, p] = CGl(u),
      [g, f] = CGl(!1);
    if (u !== h && (p(u), u || f(!0)), xLf(() => {
      if (u || !g) return;
      const b = setTimeout(() => f(!1), EGl);
      return () => clearTimeout(b);
    }, [u, g]), !u && !g) return wGl(ZTn, {
      ...l
    });
    const v = n(l.index, l.rehypePlugins);
    return wGl(ZTn, {
      ...l,
      animatePlugin: v.plugin,
      rehypePlugins: v.fading
    });
  }
  function a(l) {
    const u = e(l);
    for (i = u.length - 1; i > 0 && TGl.test(u[i]);) i -= 1;
    return r = u.length === 1 && lMs(l), u;
  }
  function c(l) {
    const u = a(l);
    if (i >= 0) {
      const h = u.slice();
      return h[i] = F1s(u[i]), h;
    }
    return u;
  }
  return {
    parseMarkdownIntoBlocks: a,
    parseIncompleteMarkdownIntoBlocks: c,
    BlockComponent: o,
    setFadeTail: l => {
      s = l;
    }
  };
}
var TGl,
  EGl,
  RLf = W({
    "streamingBlocks.js"() {
      "use strict";

      I(), pDl(), $Es(), wLf(), ILf(), bUt(), TGl = /^\s*$/, EGl = f2i + 34;
    }
  });
function MLf({
  fullscreen: e,
  status: t
}) {
  return [_2i.base, t === "close" ? _2i.closing : null, e ? _2i.fullscreen : null];
}
function DLf({
  fullscreen: e,
  size: t,
  status: n,
  width: i
}) {
  return [B4e.base, zLf(t), i !== void 0 && !e ? MGl.viewportCappedWidth(i) : null, n === "close" ? B4e.closing : null, e ? B4e.fullscreen : null];
}
function PLf({
  alignment: e,
  beforeContent: t
}) {
  return [b2i.base, t ? b2i.beforeContent : null, e === "center" ? b2i.centered : null];
}
function IGl({
  alignment: e
}) {
  return [uMs.base, e === "center" ? uMs.centered : null];
}
function LLf({
  alignment: e
}) {
  return [dMs.base, e === "center" ? dMs.centered : null];
}
function NLf({
  alignment: e
}) {
  return [hMs.base, e === "center" ? hMs.centered : null];
}
function xGl() {
  return DGl.base;
}
function AGl({
  stepper: e,
  color: t = "tertiary",
  fontSize: n = "lg"
}) {
  return [a6t.root, y2i.base, t === "secondary" ? y2i.secondary : null, e && n === "lg" ? ZEi.root : null, e ? y2i.stepper : null];
}
function OLf() {
  return Gse.root;
}
function FLf() {
  return Gse.content;
}
function BLf() {
  return [zV.root, Gse.header];
}
function ULf() {
  return Gse.rowItem;
}
function $Lf({
  disabled: e,
  interactive: t,
  multiline: n,
  selected: i
}) {
  return [Gse.row, qY.root, n ? Gse.rowMultiline : null, t ? Gse.rowInteractive : null, i ? Gse.rowSelected : null, e ? Gse.rowDisabled : null];
}
function HLf() {
  return Gse.rowIcon;
}
function WLf({
  multiline: e
}) {
  return [qY.root, Gse.rowLabel, e ? Gse.rowLabelMultiline : null];
}
function GLf() {
  return Gse.rowTrailing;
}
function jLf({
  afterHeader: e,
  scrollable: t
}) {
  return [qY.root, S2i.base, e ? S2i.afterHeader : null, t ? S2i.scrollable : null];
}
function VLf() {
  return PGl.base;
}
function qLf() {
  return LGl.root;
}
function zLf(e) {
  switch (e) {
    case "sm":
      return B4e.sizeSm;
    case "md":
      return B4e.sizeMd;
    case "lg":
      return B4e.sizeLg;
    case "xl":
      return B4e.sizeXl;
    case "xxl":
      return B4e.sizeXxl;
    case "fullscreen":
      return null;
  }
}