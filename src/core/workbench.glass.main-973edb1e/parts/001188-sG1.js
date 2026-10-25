function sG1(t) {
  const e = this,
    n = t || Vzh,
    i = e.data(),
    r = i.micromarkExtensions || (i.micromarkExtensions = []),
    s = i.fromMarkdownExtensions || (i.fromMarkdownExtensions = []),
    o = i.toMarkdownExtensions || (i.toMarkdownExtensions = []);
  r.push(YW1(n)), s.push(BW1()), o.push(UW1(n));
}
var Vzh,
  oG1 = L({
    "index.js"() {
      E(), XW1(), jW1(), Vzh = {};
    }
  });
function Kzh(t) {
  let e = 0;
  for (; e < t.length && e < 4 && t[e] === " ";) e += 1;
  if (e > 3) return;
  let n = e;
  for (; n < t.length && t[n] === "`";) n += 1;
  const i = n - e;
  if (i < 3) return;
  const r = t.slice(n).trim(),
    s = r.split(/\s+/, 1)[0]?.toLowerCase() || void 0;
  return {
    markerStart: e,
    markerLength: i,
    hasInfo: r.length > 0,
    infoLanguage: s
  };
}
function aG1(t) {
  return t.infoLanguage === "md" || t.infoLanguage === "markdown" || t.infoLanguage === "mdx";
}
function Yzh(t, e, n) {
  const i = e.markerStart + e.markerLength;
  return `${t.slice(0, e.markerStart)}${"`".repeat(n)}${t.slice(i)}`;
}
function Xzh(t) {
  let e, n, i;
  for (let r = 0; r < t.length; r += 1) {
    const s = t[r];
    s.trim().length > 0 && (n = r);
    const o = Kzh(s);
    o && (e ? !o.hasInfo && o.markerLength >= e.fence.markerLength && (e = void 0) : (!i && aG1(o) && (i = {
      index: r,
      fence: o
    }), e = {
      index: r,
      fence: o
    }));
  }
  return {
    opening: e,
    lastNonBlankIndex: n,
    firstMarkdownFence: i
  };
}
function lG1(t, e) {
  if (e.isStreaming || !t.includes("```")) return t;
  const n = t.split(`
`),
    i = Xzh(n);
  if (!(i.opening !== void 0 && !i.opening.fence.hasInfo && i.opening.index === i.lastNonBlankIndex)) return t;
  const s = i.firstMarkdownFence,
    o = i.opening;
  if (!s || !o || o.index <= s.index) return t;
  const a = [];
  let l = !1,
    c = s.fence.markerLength;
  for (let h = s.index + 1; h < o.index; h += 1) {
    const p = Kzh(n[h]);
    if (!p || p.markerLength < s.fence.markerLength) continue;
    if (c = Math.max(c, p.markerLength), p.hasInfo) {
      a.push(p.markerLength), l = !0;
      continue;
    }
    const f = a.at(-1);
    if (f === void 0 || p.markerLength < f) return t;
    a.pop();
  }
  if (!l || a.length > 0) return t;
  const u = c + 1,
    d = [...n];
  return d[s.index] = Yzh(n[s.index], s.fence, u), d[o.index] = Yzh(n[o.index], o.fence, u), Xzh(d).opening !== void 0 ? t : d.join(`
`);
}
var cG1 = L({
  "normalize-nested-backtick-fences.js"() {
    "use strict";

    E();
  }
});
function uG1(t) {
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
        style: `background:${t}`
      },
      children: []
    }, {
      type: "text",
      value: t
    }]
  };
}
function Qzh(t) {
  if (t.type === "element") {
    const e = t;
    if (e.tagName === "code" || e.tagName === "pre" || e.tagName === "a") return;
    for (let n = 0; n < e.children.length; n++) {
      const i = e.children[n];
      if (i.type === "text") {
        const r = i.value,
          s = [...r.matchAll(Zzh)];
        if (s.length === 0) continue;
        const o = [];
        let a = 0;
        for (const l of s) {
          const c = l[0],
            u = l.index;
          u > a && o.push({
            type: "text",
            value: r.slice(a, u)
          }), o.push(uG1(c)), a = u + c.length;
        }
        a < r.length && o.push({
          type: "text",
          value: r.slice(a)
        }), e.children.splice(n, 1, ...o), n += o.length - 1;
      } else Qzh(i);
    }
  }
}
function dG1() {
  return t => {
    for (const e of t.children) Qzh(e);
  };
}
var Zzh,
  hG1 = L({
    "rehype-color-tokens.js"() {
      "use strict";

      E(), Zzh = /#(?=[0-9a-fA-F]*[a-fA-F])(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})(?=\W|$)/g;
    }
  });
function Jzh(t) {
  return t.type === "element";
}
function pG1() {
  return function (e) {
    eVh(e);
  };
}
function eVh(t) {
  if (Jzh(t) && t.tagName === "p") {
    const e = t.children.filter(Jzh);
    e.length === 1 && e[0]?.tagName === "strong" && (t.properties = {
      ...t.properties,
      dataMdSectionLabel: ""
    });
    return;
  }
  for (const e of t.children ?? []) eVh(e);
}
var mG1 = L({
  "rehype-section-label.js"() {
    "use strict";

    E();
  }
});
function fG1(t) {
  const e = t.codePointAt(0);
  return e === void 0 ? "''" : `'\\${e.toString(16)}'`;
}
function gG1(t) {
  if (t.type !== "text" || !t.value) return [t];
  const e = [...t.value.matchAll(iVh)];
  if (e.length === 0) return [t];
  const n = [];
  let i = 0;
  for (const r of e) {
    const [s, o] = r,
      a = r.index;
    if (a > i && n.push({
      type: "text",
      value: t.value.slice(i, a)
    }), !t_e(o)) {
      n.push({
        type: "text",
        value: s
      }), i = a + s.length;
      continue;
    }
    const l = ane(o),
      c = o === "brain" ? sVh : rVh;
    n.push({
      type: "html",
      value: `<i class="cursor-icon ui-icon md-inline-icon md-inline-icon-${o} ${c}" style="--cursor-icon-content:${fG1(l)}" aria-hidden="true" data-icon-name="${o}"></i>`
    }), i = a + s.length;
  }
  return i < t.value.length && n.push({
    type: "text",
    value: t.value.slice(i)
  }), n;
}
function tVh(t) {
  if (!t.children) return;
  const e = [];
  for (const n of t.children) tVh(n), e.push(...gG1(n));
  t.children = e;
}
function vG1() {
  return t => {
    tVh(t);
  };
}
function _G1(t) {
  const e = [...(t2e.tagNames ?? [])],
    n = {
      ...t2e.attributes
    },
    i = {
      ...(t2e.protocols ?? {})
    };
  t.allowIcons && (e.push("i"), n.i = ["aria-hidden", "ariaHidden", "className", "data-icon-name", "dataIconName", "style"]), n.code = (n.code ?? []).map(r => Array.isArray(r) && r[0] === "className" ? [...r, "math-inline", "math-display"] : r);
  for (const r of t.allowedHtmlElements) if (e.includes(r) || e.push(r), r in n1a) {
    const s = n[r],
      o = n1a[r];
    n[r] = Array.isArray(s) ? [...s, ...o] : o;
  }
  for (const r of t.plugins) {
    for (const s of r.sanitizeSchema?.tagNames ?? []) e.includes(s) || e.push(s);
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
    ...t2e,
    tagNames: e,
    attributes: n,
    protocols: i
  };
}
function bG1(t) {
  for (const e of t) for (const n of e.htmlBlockNames ?? []) F6r.includes(n) || F6r.push(n);
}
function nVh({
  allowHtml: t = !1,
  allowIcons: e = !1,
  plugins: n = []
}) {
  return t || e || n.some(i => i.requiresRawHtml === !0);
}
function yG1(t) {
  const {
      gfm: e = !0,
      plugins: n = [],
      allowHtml: i = !1,
      allowIcons: r = !1,
      allowMath: s = !1,
      mathRehypePlugins: o,
      allowColorTokens: a = !1,
      dangerouslySkipSanitization: l = !1,
      allowedHtmlElements: c = [],
      sanitizeSchema: u
    } = t,
    d = [],
    h = [];
  bG1(n), e && d.push([b3h, {
    singleTilde: !1
  }]), s && d.push([sG1, {
    singleDollarTextMath: !1
  }]), r && d.push(vG1);
  for (const p of n) p.remarkPlugins && d.push(...p.remarkPlugins);
  if (nVh({
    allowHtml: i,
    allowIcons: r,
    plugins: n
  }) && (h.push(xSn.raw), !l)) if (u) h.push([T6r, u]);else if (r || s || c.length > 0 || n.some(p => p.sanitizeSchema !== void 0)) {
    const p = _G1({
      allowIcons: r,
      allowedHtmlElements: c,
      plugins: n
    });
    h.push([T6r, p]);
  } else h.push(xSn.sanitize);
  for (const p of n) p.rehypePlugins && h.push(...p.rehypePlugins);
  return a && h.push(dG1), s && o && (h.push(o.rehypeNormalizeLatexTextUnderscores), h.push(o.rehypeKatex)), h.push(pG1), {
    remarkPlugins: d,
    rehypePlugins: h
  };
}
function SG1(t, e) {
  const n = {
      isStreaming: e.isStreaming
    },
    i = e.plugins ?? [];
  let s = i.some(o => o.preserveMarkdownSource?.(t, n)) ? t : lG1(t, n);
  for (const o of i) o.preprocessMarkdown && (s = o.preprocessMarkdown(s, n));
  return s;
}
var iVh,
  rVh,
  sVh,
  n1a,
  kG1 = L({
    "index.js"() {
      "use strict";

      E(), n3h(), _ga(), cG1(), hG1(), mG1(), jHe(), kpa(), S3h(), oG1(), ASn(), zMh(), iVh = /:icon-([a-z0-9-]+):/g, rVh = "ui-oej1va", sVh = "ui-4wre5p ui-1uqg51p", n1a = {
        div: ["className"],
        promptbutton: ["prompt", "variant"]
      };
    }
  });
function wG1(t, e) {
  return oVh(t, e || {}) || {
    type: "root",
    children: []
  };
}
function oVh(t, e) {
  const n = CG1(t, e);
  return n && e.afterTransform && e.afterTransform(t, n), n;
}
function CG1(t, e) {
  switch (t.nodeType) {
    case 1:
      return xG1(t, e);
    case 3:
      return EG1(t);
    case 8:
      return IG1(t);
    case 9:
      return aVh(t, e);
    case 10:
      return TG1();
    case 11:
      return aVh(t, e);
    default:
      return;
  }
}
function aVh(t, e) {
  return {
    type: "root",
    children: lVh(t, e)
  };
}
function TG1() {
  return {
    type: "doctype"
  };
}
function EG1(t) {
  return {
    type: "text",
    value: t.nodeValue || ""
  };
}
function IG1(t) {
  return {
    type: "comment",
    value: t.nodeValue || ""
  };
}
function xG1(t, e) {
  const n = t.namespaceURI,
    i = n === d5e.svg ? jha : Uha,
    r = n === d5e.html ? t.tagName.toLowerCase() : t.tagName,
    s = n === d5e.html && r === "template" ? t.content : t,
    o = t.getAttributeNames(),
    a = {};
  let l = -1;
  for (; ++l < o.length;) a[o[l]] = t.getAttribute(o[l]) || "";
  return i(r, a, lVh(s, e));
}
function lVh(t, e) {
  const n = t.childNodes,
    i = [];
  let r = -1;
  for (; ++r < n.length;) {
    const s = oVh(n[r], e);
    s !== void 0 && i.push(s);
  }
  return i;
}
var AG1 = L({
  "index.js"() {
    E(), d6r(), gPh();
  }
});
function RG1(t, e) {
  const n = e?.fragment ? PG1(t) : s3r(cVh, t, "text/html");
  return wG1(n);
}
function PG1(t) {
  const e = document.createElement("template");
  return Gyn(e, t), e.content;
}
var cVh,
  MG1 = L({
    "browser.js"() {
      E(), qyn(), AG1(), cVh = new DOMParser();
    }
  }),
  i1a,
  DG1 = L({
    "index.js"() {
      E(), XOr(), i1a = (function (t, e, n) {
        const i = J1n(n);
        if (!t || !t.type || !t.children) throw new Error("Expected parent node");
        if (typeof e == "number") {
          if (e < 0 || e === Number.POSITIVE_INFINITY) throw new Error("Expected positive finite number as index");
        } else if (e = t.children.indexOf(e), e < 0) throw new Error("Expected child node or index");
        for (; ++e < t.children.length;) if (i(t.children[e], e, t)) return t.children[e];
      });
    }
  });
function NG1(t) {
  const e = [];
  let n = -1;
  for (; ++n < t.length;) e[n] = Okt(t[n]);
  return r1a(i);
  function i(...r) {
    let s = -1;
    for (; ++s < e.length;) if (e[s].apply(this, r)) return !0;
    return !1;
  }
}
function LG1(t) {
  return r1a(e);
  function e(n) {
    return n.tagName === t;
  }
}
function r1a(t) {
  return e;
  function e(n, i, r) {
    return !!(FG1(n) && t.call(this, n, typeof i == "number" ? i : void 0, r || void 0));
  }
}
function OG1(t) {
  return !!(t && typeof t == "object" && "type" in t && t.type === "element" && "tagName" in t && typeof t.tagName == "string");
}
function FG1(t) {
  return t !== null && typeof t == "object" && "type" in t && "tagName" in t;
}
var Okt,
  BG1 = L({
    "index.js"() {
      E(), Okt = (function (t) {
        if (t == null) return OG1;
        if (typeof t == "string") return LG1(t);
        if (typeof t == "object") return NG1(t);
        if (typeof t == "function") return r1a(t);
        throw new Error("Expected function, string, or array as `test`");
      });
    }
  });
function UG1(t, e) {
  const n = e || {},
    i = "children" in t ? t.children : [],
    r = c1a(t),
    s = hVh(t, {
      whitespace: n.whitespace || "normal",
      breakBefore: !1,
      breakAfter: !1
    }),
    o = [];
  (t.type === "text" || t.type === "comment") && o.push(...dVh(t, {
    whitespace: s,
    breakBefore: !0,
    breakAfter: !0
  }));
  let a = -1;
  for (; ++a < i.length;) o.push(...uVh(i[a], t, {
    whitespace: s,
    breakBefore: a ? void 0 : r,
    breakAfter: a < i.length - 1 ? J4r(i[a + 1]) : r
  }));
  const l = [];
  let c;
  for (a = -1; ++a < o.length;) {
    const u = o[a];
    typeof u == "number" ? c !== void 0 && u > c && (c = u) : u && (c !== void 0 && c > -1 && l.push(`
`.repeat(c) || " "), c = -1, l.push(u));
  }
  return l.join("");
}
function uVh(t, e, n) {
  return t.type === "element" ? jG1(t, e, n) : t.type === "text" ? n.whitespace === "normal" ? dVh(t, n) : $G1(t) : [];
}
function jG1(t, e, n) {
  const i = hVh(t, n),
    r = t.children || [];
  let s = -1,
    o = [];
  if (mVh(t)) return o;
  let a, l;
  for (J4r(t) || l1a(t) && i1a(e, t, l1a) ? l = `
` : pVh(t) ? (a = 2, l = 2) : c1a(t) && (a = 1, l = 1); ++s < r.length;) o = o.concat(uVh(r[s], t, {
    whitespace: i,
    breakBefore: s ? void 0 : a,
    breakAfter: s < r.length - 1 ? J4r(r[s + 1]) : l
  }));
  return a1a(t) && i1a(e, t, a1a) && o.push("	"), a && o.unshift(a), l && o.push(l), o;
}
function dVh(t, e) {
  const n = String(t.value),
    i = [],
    r = [];
  let s = 0;
  for (; s <= n.length;) {
    s1a.lastIndex = s;
    const l = s1a.exec(n),
      c = l && "index" in l ? l.index : n.length;
    i.push(HG1(n.slice(s, c).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ""), s === 0 ? e.breakBefore : !0, c === n.length ? e.breakAfter : !0)), s = c + 1;
  }
  let o = -1,
    a;
  for (; ++o < i.length;) i[o].charCodeAt(i[o].length - 1) === 8203 || o < i.length - 1 && i[o + 1].charCodeAt(0) === 8203 ? (r.push(i[o]), a = void 0) : i[o] ? (typeof a == "number" && r.push(a), r.push(i[o]), a = 0) : (o === 0 || o === i.length - 1) && r.push(0);
  return r;
}
function $G1(t) {
  return [String(t.value)];
}
function HG1(t, e, n) {
  const i = [];
  let r = 0,
    s;
  for (; r < t.length;) {
    o1a.lastIndex = r;
    const o = o1a.exec(t);
    s = o ? o.index : t.length, !r && !s && o && !e && i.push(""), r !== s && i.push(t.slice(r, s)), r = o ? s + o[0].length : s;
  }
  return r !== s && !n && i.push(""), i.join(" ");
}
function hVh(t, e) {
  if (t.type === "element") {
    const n = t.properties || {};
    switch (t.tagName) {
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
        return n.noWrap ? "nowrap" : e.whitespace;
      case "textarea":
        return "pre-wrap";
      default:
    }
  }
  return e.whitespace;
}
function WG1(t) {
  return !!(t.properties || {}).hidden;
}
function GG1(t) {
  return t.tagName === "td" || t.tagName === "th";
}
function qG1(t) {
  return t.tagName === "dialog" && !(t.properties || {}).open;
}
var s1a,
  o1a,
  J4r,
  a1a,
  pVh,
  l1a,
  mVh,
  c1a,
  zG1 = L({
    "index.js"() {
      E(), BG1(), DG1(), s1a = /\n/g, o1a = /[\t ]+/g, J4r = Okt("br"), a1a = Okt(GG1), pVh = Okt("p"), l1a = Okt("tr"), mVh = Okt(["datalist", "head", "noembed", "noframes", "noscript", "rp", "script", "style", "template", "title", WG1, qG1]), c1a = Okt(["address", "article", "aside", "blockquote", "body", "caption", "center", "dd", "dialog", "dir", "dl", "dt", "div", "figure", "figcaption", "footer", "form,", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "legend", "li", "listing", "main", "menu", "nav", "ol", "p", "plaintext", "pre", "section", "ul", "xmp"]);
    }
  });
function VG1(t) {
  const e = t || fVh;
  return function (n, i) {
    Gpi(n, "element", function (r, s) {
      const o = Array.isArray(r.properties.className) ? r.properties.className : gVh,
        a = o.includes("language-math"),
        l = o.includes("math-display"),
        c = o.includes("math-inline");
      let u = l;
      if (!a && !l && !c) return;
      let d = s[s.length - 1],
        h = r;
      if (r.tagName === "code" && a && d && d.type === "element" && d.tagName === "pre" && (h = d, d = s[s.length - 2], u = !0), !d) return;
      const p = UG1(h, {
        whitespace: "pre"
      });
      let f;
      try {
        f = pkn.renderToString(p, {
          ...e,
          displayMode: u,
          throwOnError: !0
        });
      } catch (_) {
        const b = _,
          y = b.name.toLowerCase();
        i.message("Could not render math with KaTeX", {
          ancestors: [...s, r],
          cause: b,
          place: r.position,
          ruleId: y,
          source: "rehype-katex"
        });
        try {
          f = pkn.renderToString(p, {
            ...e,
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
              style: "color:" + (e.errorColor || "#cc0000"),
              title: String(_)
            },
            children: [{
              type: "text",
              value: p
            }]
          }];
        }
      }
      typeof f == "string" && (f = RG1(f, {
        fragment: !0
      }).children);
      const g = d.children.indexOf(h);
      return d.children.splice(g, 1, ...f), Yit;
    });
  };
}
var fVh,
  gVh,
  KG1 = L({
    "index.js"() {
      E(), MG1(), t1a(), tSn(), zG1(), fVh = {}, gVh = [];
    }
  });
function YG1(t) {
  let e = "",
    n = 0;
  for (const i of t) {
    if (i === "\\") {
      e += i, n += 1;
      continue;
    }
    i === "_" && n % 2 === 0 ? e += "\\_" : e += i, n = 0;
  }
  return e;
}
function XG1(t) {
  return t.replace(yVh, (e, n, i, r) => SVh.test(r) ? e : `\\${n}${i}{${YG1(r)}}`);
}
function vVh(t, e) {
  try {
    return pkn.renderToString(t, {
      displayMode: e,
      throwOnError: !0
    }), !0;
  } catch {
    return !1;
  }
}
function QG1(t, e = !1) {
  const n = XG1(t);
  return n === t || vVh(t, e) || !vVh(n, e) ? t : n;
}
function _Vh(t) {
  const e = t.properties?.className;
  return typeof e == "string" ? e.split(/\s+/) : Array.isArray(e) ? e : [];
}
function ZG1(t) {
  if (t.type !== "element" || t.tagName !== "code") return !1;
  const e = _Vh(t);
  return e.includes("language-math") || e.includes("math-display") || e.includes("math-inline");
}
function bVh(t) {
  if (ZG1(t)) {
    const e = _Vh(t).includes("math-display");
    for (const n of t.children ?? []) n.type === "text" && n.value !== void 0 && (n.value = QG1(n.value, e));
    return;
  }
  for (const e of t.children ?? []) bVh(e);
}
function JG1() {
  return t => {
    bVh(t);
  };
}
var yVh,
  SVh,
  eq1 = L({
    "rehype-normalize-latex-text.js"() {
      "use strict";

      E(), t1a(), yVh = /\\(emph|text|textbf|textit|textmd|textnormal|textrm|textsf|texttt|textup)([ \t\r\n]*)\{([^{}]*)\}/g, SVh = /\$|\\[()]|\\verb|%/;
    }
  }),
  kVh = {};
fa(kVh, {
  markdownMathRehypePlugins: () => wVh
});
var wVh,
  tq1 = L({
    "math-rehype.js"() {
      "use strict";

      E(), eq1(), KG1(), wVh = {
        rehypeNormalizeLatexTextUnderscores: JG1,
        rehypeKatex: VG1
      };
    }
  });
function e9r() {
  if (Zfi === void 0) {
    const t = Promise.resolve().then(() => (tq1(), kVh)).then(e => e.markdownMathRehypePlugins, e => {
      console.error("[Markdown] KaTeX plugins failed to load; math renders as source", e);
    });
    t.status = "pending", t.then(e => {
      t.status = "fulfilled", t.value = e;
      for (const n of t9r) n();
    }), Zfi = t;
  }
  return Zfi;
}
function nq1() {
  typeof document < "u" && document.querySelector(".katex") !== null && e9r();
}
function iq1(t) {
  return t9r.add(t), () => {
    t9r.delete(t);
  };
}
function CVh() {
  return Zfi?.status === "fulfilled" ? Zfi.value : void 0;
}
function rq1(t) {
  return /\$\$|\\[([]|math-(?:inline|display)|language-math|(?:`{3,}|~{3,})[ \t]*math\b/.test(t);
}
var Zfi,
  t9r,
  TVh = L({
    "lazy-math-rehype.js"() {
      "use strict";

      E(), t9r = new Set(), nq1();
    }
  });
function EVh(t) {
  return t.type === "text";
}
function IVh(t) {
  return t.type === "element";
}
function xVh(t) {
  return `--sd-animation:sd-fadeIn;--sd-duration:${t}ms;--sd-easing:linear`;
}
function sq1() {
  let t = [{
      offset: 0,
      at: -1 / 0
    }],
    e = 0,
    n = 0;
  function i(c) {
    return c < e ? 0 : n9r;
  }
  function r(c, u) {
    return {
      type: "element",
      tagName: "span",
      properties: {
        "data-sd-animate": !0,
        style: xVh(i(u))
      },
      children: [{
        type: "text",
        value: c
      }]
    };
  }
  function s(c, u) {
    if (i9r.test(c[u - 1]) || i9r.test(c[u])) return u;
    const d = c.slice(u).search(i9r);
    return d === -1 ? c.length : u + d;
  }
  function o(c, u) {
    const d = [];
    let h = 0;
    const p = f => {
      const g = c.slice(h, f);
      d.push(PVh.test(g) ? {
        type: "text",
        value: g
      } : r(g, u + h)), h = f;
    };
    for (const {
      offset: f
    } of t) {
      const g = f - u;
      if (g <= h || g >= c.length) continue;
      const _ = s(c, g);
      _ < c.length && p(_);
    }
    return p(c.length), d;
  }
  function a(c, u) {
    const d = typeof c.properties?.style == "string" ? `${c.properties.style};` : "";
    c.properties = {
      ...c.properties,
      "data-sd-animate": !0,
      style: d + xVh(i(u))
    };
  }
  const l = () => c => {
    const u = Date.now() - n9r;
    e = t.findLast(p => p.at <= u).offset;
    let d = 0;
    function h(p) {
      EVh(p) || !p.children || (p.children = p.children.flatMap(f => {
        if (EVh(f)) {
          const g = o(f.value, d);
          return d += f.value.length, g;
        }
        return IVh(f) && RVh.has(f.tagName) ? (a(f, d), d += 1) : (!IVh(f) || !AVh.has(f.tagName)) && h(f), f;
      }));
    }
    h(c), n = d;
  };
  return Object.defineProperty(l, "name", {
    value: `rehypeFadeInChunks$${MVh++}`
  }), {
    name: "animate",
    type: "animate",
    rehypePlugin: l,
    commit() {
      n > t[t.length - 1].offset && t.push({
        offset: n,
        at: Date.now()
      });
    },
    getLastRenderCharCount: () => n,
    setPrevContentLength(c) {
      t = [{
        offset: c,
        at: -1 / 0
      }];
    }
  };
}
var n9r,
  AVh,
  RVh,
  i9r,
  PVh,
  MVh,
  oq1 = L({
    "fadeInChunks.js"() {
      "use strict";

      E(), n9r = 150, AVh = new Set(["pre", "svg", "math", "annotation"]), RVh = new Set(["img", "hr"]), i9r = /\s/, PVh = /^\s*$/, MVh = 0;
    }
  });
function u1a(t) {
  return NVh.test(t) || LVh.test(t);
}
function DVh(t) {
  let e = 0,
    n = 0;
  for (; n < t.length;) {
    if (t[n] === "`") {
      let i = n;
      for (; t[i] === "`";) i += 1;
      const r = t.indexOf("`".repeat(i - n), i);
      n = r === -1 ? i : r + (i - n);
      continue;
    }
    if (t[n] === "$" && t[n + 1] === "$") {
      e += 1, n += 2;
      continue;
    }
    n += 1;
  }
  return e;
}
function aq1(t) {
  if (u1a(t)) return [t];
  const e = [],
    n = [];
  let i = !1;
  for (const r of m_e.lex(t, {
    gfm: !0
  })) {
    const s = r.raw;
    if (n.length > 0) {
      if (e[e.length - 1] += s, r.type === "html") {
        const a = BVh.exec(s);
        a !== null && n.at(-1) === a[1] && n.pop();
      }
      continue;
    }
    if (r.type === "html" && r.block) {
      const a = UVh.exec(s);
      if (a !== null) {
        const l = a[1];
        !s.includes(`</${l}>`) && !jVh.has(l.toLowerCase()) && n.push(l);
      }
    }
    const o = e.at(-1);
    if (o !== void 0 && !i && DVh(o) % 2 === 1) {
      e[e.length - 1] = o + s;
      continue;
    }
    e.push(s), r.type !== "space" && (i = r.type === "code");
  }
  return e;
}
function lq1(t, e) {
  if (t.length <= e.length) {
    if (e.startsWith(t)) return t.length;
  } else if (t.startsWith(e)) return e.length;
  const n = Math.min(t.length, e.length);
  let i = 0;
  for (; i < n && t.charCodeAt(i) === e.charCodeAt(i);) i += 1;
  return i;
}
function cq1(t = aq1) {
  let e = "",
    n = [],
    i = [];
  return r => {
    if (u1a(r)) return e = "", n = [], i = [], [r];
    const s = r.includes("\r") ? r.replace(OVh, `
`) : r;
    if (s === e) return n;
    const o = lq1(e, s);
    let a = 0;
    for (; a < i.length && i[a] <= o;) a += 1;
    for (; a > 0 && FVh.test(n[a - 1]);) a -= 1;
    for (a > 0 && (a -= 1); a > 0 && DVh(n[a - 1]) % 2 === 1;) a -= 1;
    let l;
    if (a === 0) l = t(s);else {
      l = n.slice(0, a);
      const d = i[a - 1];
      for (const h of t(s.slice(d))) l.push(h);
    }
    const c = new Array(l.length);
    let u = 0;
    for (let d = 0; d < l.length; d += 1) u += l[d].length, c[d] = u;
    return e = s, n = l, i = c, l;
  };
}
var NVh,
  LVh,
  OVh,
  FVh,
  BVh,
  UVh,
  jVh,
  uq1 = L({
    "incrementalMarkdownBlocks.js"() {
      "use strict";

      E(), g6h(), NVh = /\[\^[\w-]{1,200}\](?!:)/, LVh = /\[\^[\w-]{1,200}\]:/, OVh = /\r\n|\r/g, FVh = /^\s*$/, BVh = /<\/(\w+)>/, UVh = /<(\w+)[\s>]/, jVh = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
    }
  });
import { jsx as $Vh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as HVh, useEffect as dq1 } from "./react-runtime/react/esm-index-production.js";
function hq1() {
  const t = cq1(),
    e = [];
  function n(c, u) {
    const d = u ?? [],
      h = e[c];
    if (h?.base === d) return h;
    const p = h?.plugin ?? sq1(),
      f = {
        plugin: p,
        base: d,
        fading: [...d, p.rehypePlugin]
      };
    return e[c] = f, f;
  }
  let i = -1,
    r = !1,
    s = !1;
  function o(c) {
    "use no memo";

    const u = s && !r && c.index === i,
      [d, h] = HVh(u),
      [p, f] = HVh(!1);
    if (u !== d && (h(u), u || f(!0)), dq1(() => {
      if (u || !p) return;
      const _ = setTimeout(() => f(!1), GVh);
      return () => clearTimeout(_);
    }, [u, p]), !u && !p) return $Vh(Fmi, {
      ...c
    });
    const g = n(c.index, c.rehypePlugins);
    return $Vh(Fmi, {
      ...c,
      animatePlugin: g.plugin,
      rehypePlugins: g.fading
    });
  }
  function a(c) {
    const u = t(c);
    for (i = u.length - 1; i > 0 && WVh.test(u[i]);) i -= 1;
    return r = u.length === 1 && u1a(c), u;
  }
  function l(c) {
    const u = a(c);
    if (i >= 0) {
      const d = u.slice();
      return d[i] = fma(u[i]), d;
    }
    return u;
  }
  return {
    parseMarkdownIntoBlocks: a,
    parseIncompleteMarkdownIntoBlocks: l,
    BlockComponent: o,
    setFadeTail: c => {
      s = c;
    }
  };
}
var WVh,
  GVh,
  pq1 = L({
    "streamingBlocks.js"() {
      "use strict";

      E(), BNh(), _ga(), oq1(), uq1(), ASn(), WVh = /^\s*$/, GVh = n9r + 34;
    }
  });
function mq1({
  fullscreen: t,
  status: e
}) {
  return [r9r.base, e === "close" ? r9r.closing : null, t ? r9r.fullscreen : null];
}
function fq1({
  fullscreen: t,
  size: e,
  status: n,
  width: i
}) {
  return [wrt.base, Rq1(e), i !== void 0 && !t ? YVh.viewportCappedWidth(i) : null, n === "close" ? wrt.closing : null, t ? wrt.fullscreen : null];
}
function gq1({
  alignment: t,
  beforeContent: e
}) {
  return [s9r.base, e ? s9r.beforeContent : null, t === "center" ? s9r.centered : null];
}
function qVh({
  alignment: t
}) {
  return [d1a.base, t === "center" ? d1a.centered : null];
}
function vq1({
  alignment: t
}) {
  return [h1a.base, t === "center" ? h1a.centered : null];
}
function _q1({
  alignment: t
}) {
  return [p1a.base, t === "center" ? p1a.centered : null];
}
function zVh() {
  return XVh.base;
}
function VVh({
  stepper: t,
  color: e = "tertiary",
  fontSize: n = "lg"
}) {
  return [cit.root, o9r.base, e === "secondary" ? o9r.secondary : null, t && n === "lg" ? RMr.root : null, t ? o9r.stepper : null];
}
function bq1() {
  return y_e.root;
}
function yq1() {
  return y_e.content;
}
function Sq1() {
  return [j8.root, y_e.header];
}
function kq1() {
  return y_e.rowItem;
}
function wq1({
  disabled: t,
  interactive: e,
  multiline: n,
  selected: i
}) {
  return [y_e.row, LW.root, n ? y_e.rowMultiline : null, e ? y_e.rowInteractive : null, i ? y_e.rowSelected : null, t ? y_e.rowDisabled : null];
}
function Cq1() {
  return y_e.rowIcon;
}
function Tq1({
  multiline: t
}) {
  return [LW.root, y_e.rowLabel, t ? y_e.rowLabelMultiline : null];
}
function Eq1() {
  return y_e.rowTrailing;
}
function Iq1({
  afterHeader: t,
  scrollable: e
}) {
  return [LW.root, a9r.base, t ? a9r.afterHeader : null, e ? a9r.scrollable : null];
}
function xq1() {
  return QVh.base;
}
function Aq1() {
  return ZVh.root;
}
function Rq1(t) {
  switch (t) {
    case "sm":
      return wrt.sizeSm;
    case "md":
      return wrt.sizeMd;
    case "lg":
      return wrt.sizeLg;
    case "xl":
      return wrt.sizeXl;
    case "xxl":
      return wrt.sizeXxl;
    case "fullscreen":
      return null;
  }
}