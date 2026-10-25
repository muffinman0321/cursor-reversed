function NUr(r, e) {
  if (e.isStreaming || !r.includes("```")) return r;
  const a = r.split(`
`),
    s = qXt(a);
  if (!(s.opening !== void 0 && !s.opening.fence.hasInfo && s.opening.index === s.lastNonBlankIndex)) return r;
  const u = s.firstMarkdownFence,
    p = s.opening;
  if (!u || !p || p.index <= u.index) return r;
  const m = [];
  let b = !1,
    g = u.fence.markerLength;
  for (let x = u.index + 1; x < p.index; x += 1) {
    const C = zXt(a[x]);
    if (!C || C.markerLength < u.fence.markerLength) continue;
    if (g = Math.max(g, C.markerLength), C.hasInfo) {
      m.push(C.markerLength), b = !0;
      continue;
    }
    const E = m.at(-1);
    if (E === void 0 || C.markerLength < E) return r;
    m.pop();
  }
  if (!b || m.length > 0) return r;
  const _ = g + 1,
    k = [...a];
  return k[u.index] = BXt(a[u.index], u.fence, _), k[p.index] = BXt(a[p.index], p.fence, _), qXt(k).opening !== void 0 ? r : k.join(`
`);
}
i(NUr, "normalizeNestedBacktickFences");
var uNi = /#(?=[0-9a-fA-F]*[a-fA-F])(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})(?=\W|$)/g;
function RUr(r) {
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
        style: `background:${r}`
      },
      children: []
    }, {
      type: "text",
      value: r
    }]
  };
}
i(RUr, "createColorTokenElement");
function UXt(r) {
  if (r.type === "element") {
    const e = r;
    if (e.tagName === "code" || e.tagName === "pre" || e.tagName === "a") return;
    for (let a = 0; a < e.children.length; a++) {
      const s = e.children[a];
      if (s.type === "text") {
        const l = s.value,
          u = [...l.matchAll(uNi)];
        if (u.length === 0) continue;
        const p = [];
        let m = 0;
        for (const b of u) {
          const g = b[0],
            _ = b.index;
          _ > m && p.push({
            type: "text",
            value: l.slice(m, _)
          }), p.push(RUr(g)), m = _ + g.length;
        }
        m < l.length && p.push({
          type: "text",
          value: l.slice(m)
        }), e.children.splice(a, 1, ...p), a += p.length - 1;
      } else UXt(s);
    }
  }
}
i(UXt, "visitTextNodes");
function MUr() {
  return r => {
    for (const e of r.children) UXt(e);
  };
}
i(MUr, "rehypeColorTokens");
function GXt(r) {
  return r.type === "element";
}
i(GXt, "isElement");
function PUr() {
  return i(function (e) {
    WXt(e);
  }, "transform");
}
i(PUr, "rehypeMarkdownSectionLabel");
function WXt(r) {
  if (GXt(r) && r.tagName === "p") {
    const e = r.children.filter(GXt);
    e.length === 1 && e[0]?.tagName === "strong" && (r.properties = {
      ...r.properties,
      dataMdSectionLabel: ""
    });
    return;
  }
  for (const e of r.children ?? []) WXt(e);
}
i(WXt, "visit");
var dNi = /:icon-([a-z0-9-]+):/g,
  pNi = "ui-oej1va",
  mNi = "ui-4wre5p ui-1uqg51p";
function jUr(r) {
  const e = r.codePointAt(0);
  return e === void 0 ? "''" : `'\\${e.toString(16)}'`;
}
i(jUr, "toCssContentLiteral");
function LUr(r) {
  if (r.type !== "text" || !r.value) return [r];
  const e = [...r.value.matchAll(dNi)];
  if (e.length === 0) return [r];
  const a = [];
  let s = 0;
  for (const l of e) {
    const [u, p] = l,
      m = l.index;
    if (m > s && a.push({
      type: "text",
      value: r.value.slice(s, m)
    }), !eIe(p)) {
      a.push({
        type: "text",
        value: u
      }), s = m + u.length;
      continue;
    }
    const b = tIe(p),
      g = p === "brain" ? mNi : pNi;
    a.push({
      type: "html",
      value: `<i class="cursor-icon ui-icon md-inline-icon md-inline-icon-${p} ${g}" style="--cursor-icon-content:${jUr(b)}" aria-hidden="true" data-icon-name="${p}"></i>`
    }), s = m + u.length;
  }
  return s < r.value.length && a.push({
    type: "text",
    value: r.value.slice(s)
  }), a;
}
i(LUr, "transformTextNode");
function HXt(r) {
  if (!r.children) return;
  const e = [];
  for (const a of r.children) HXt(a), e.push(...LUr(a));
  r.children = e;
}
i(HXt, "walkTree");
function DUr() {
  return r => {
    HXt(r);
  };
}
i(DUr, "remarkIcons");
var FUr = {
  div: ["className"],
  promptbutton: ["prompt", "variant"]
};
function OUr(r) {
  const e = [...(W4.tagNames ?? [])],
    a = {
      ...W4.attributes
    },
    s = {
      ...(W4.protocols ?? {})
    };
  r.allowIcons && (e.push("i"), a.i = ["aria-hidden", "ariaHidden", "className", "data-icon-name", "dataIconName", "style"]), a.code = (a.code ?? []).map(l => Array.isArray(l) && l[0] === "className" ? [...l, "math-inline", "math-display"] : l);
  for (const l of r.allowedHtmlElements) if (e.includes(l) || e.push(l), l in FUr) {
    const u = a[l],
      p = FUr[l];
    a[l] = Array.isArray(u) ? [...u, ...p] : p;
  }
  for (const l of r.plugins) {
    for (const u of l.sanitizeSchema?.tagNames ?? []) e.includes(u) || e.push(u);
    for (const [u, p] of Object.entries(l.sanitizeSchema?.attributes ?? {})) {
      const m = a[u];
      a[u] = Array.isArray(m) ? [...m, ...p] : [...p];
    }
    for (const [u, p] of Object.entries(l.sanitizeSchema?.protocols ?? {})) {
      const m = s[u];
      s[u] = Array.isArray(m) ? [...m, ...p] : [...p];
    }
  }
  return {
    ...W4,
    tagNames: e,
    attributes: a,
    protocols: s
  };
}
i(OUr, "buildSanitizeSchema");
function zUr(r) {
  for (const e of r) for (const a of e.htmlBlockNames ?? []) yRe.includes(a) || yRe.push(a);
}
i(zUr, "registerPluginHtmlBlockNames");
function VXt({
  allowHtml: r = !1,
  allowIcons: e = !1,
  plugins: a = []
}) {
  return r || e || a.some(s => s.requiresRawHtml === !0);
}
i(VXt, "markdownPipelineUsesRawHtml");
function BUr(r) {
  const {
      gfm: e = !0,
      plugins: a = [],
      allowHtml: s = !1,
      allowIcons: l = !1,
      allowMath: u = !1,
      mathRehypePlugins: p,
      allowColorTokens: m = !1,
      dangerouslySkipSanitization: b = !1,
      allowedHtmlElements: g = [],
      sanitizeSchema: _
    } = r,
    k = [],
    x = [];
  zUr(a), e && k.push([pPt, {
    singleTilde: !1
  }]), u && k.push([$Ur, {
    singleDollarTextMath: !1
  }]), l && k.push(DUr);
  for (const C of a) C.remarkPlugins && k.push(...C.remarkPlugins);
  if (VXt({
    allowHtml: s,
    allowIcons: l,
    plugins: a
  }) && (x.push(BJ.raw), !b)) if (_) x.push([Hfe, _]);else if (l || u || g.length > 0 || a.some(C => C.sanitizeSchema !== void 0)) {
    const C = OUr({
      allowIcons: l,
      allowedHtmlElements: g,
      plugins: a
    });
    x.push([Hfe, C]);
  } else x.push(BJ.sanitize);
  for (const C of a) C.rehypePlugins && x.push(...C.rehypePlugins);
  return m && x.push(MUr), u && p && (x.push(p.rehypeNormalizeLatexTextUnderscores), x.push(p.rehypeKatex)), x.push(PUr), {
    remarkPlugins: k,
    rehypePlugins: x
  };
}
i(BUr, "getPlugins");
function qUr(r, e) {
  const a = {
      isStreaming: e.isStreaming
    },
    s = e.plugins ?? [];
  let u = s.some(p => p.preserveMarkdownSource?.(r, a)) ? r : NUr(r, a);
  for (const p of s) p.preprocessMarkdown && (u = p.preprocessMarkdown(u, a));
  return u;
}
i(qUr, "prepareMarkdownContent");
var _1e,
  ZXt = new Set();
function $Fe() {
  if (_1e === void 0) {
    const r = Promise.resolve().then(() => (bSi(), gSr)).then(e => e.markdownMathRehypePlugins, e => {
      console.error("[Markdown] KaTeX plugins failed to load; math renders as source", e);
    });
    r.status = "pending", r.then(e => {
      r.status = "fulfilled", r.value = e;
      for (const a of ZXt) a();
    }), _1e = r;
  }
  return _1e;
}
i($Fe, "loadMarkdownMathRehypePlugins");
function UUr() {
  typeof document < "u" && document.querySelector(".katex") !== null && $Fe();
}
i(UUr, "startLoadIfServerHtmlCarriesMath"), UUr();
function GUr(r) {
  return ZXt.add(r), () => {
    ZXt.delete(r);
  };
}
i(GUr, "subscribeToMarkdownMathRehypePlugins");
function KXt() {
  return _1e?.status === "fulfilled" ? _1e.value : void 0;
}
i(KXt, "getLoadedMarkdownMathRehypePlugins");
function WUr(r) {
  return /\$\$|\\[([]|math-(?:inline|display)|language-math|(?:`{3,}|~{3,})[ \t]*math\b/.test(r);
}
i(WUr, "markdownMayContainMath"), dhr();
var XXt = 150,
  fNi = new Set(["pre", "svg", "math", "annotation"]),
  hNi = new Set(["img", "hr"]),
  YXt = /\s/,
  gNi = /^\s*$/;
function JXt(r) {
  return r.type === "text";
}
i(JXt, "isText");
function QXt(r) {
  return r.type === "element";
}
i(QXt, "isElement");
function eYt(r) {
  return `--sd-animation:sd-fadeIn;--sd-duration:${r}ms;--sd-easing:linear`;
}
i(eYt, "fadeStyle");
var bNi = 0;
function HUr() {
  let r = [{
      offset: 0,
      at: -1 / 0
    }],
    e = 0,
    a = 0;
  function s(g) {
    return g < e ? 0 : XXt;
  }
  i(s, "durationAt");
  function l(g, _) {
    return {
      type: "element",
      tagName: "span",
      properties: {
        "data-sd-animate": !0,
        style: eYt(s(_))
      },
      children: [{
        type: "text",
        value: g
      }]
    };
  }
  i(l, "span");
  function u(g, _) {
    if (YXt.test(g[_ - 1]) || YXt.test(g[_])) return _;
    const k = g.slice(_).search(YXt);
    return k === -1 ? g.length : _ + k;
  }
  i(u, "snapToWordEnd");
  function p(g, _) {
    const k = [];
    let x = 0;
    const C = i(E => {
      const A = g.slice(x, E);
      k.push(gNi.test(A) ? {
        type: "text",
        value: A
      } : l(A, _ + x)), x = E;
    }, "push");
    for (const {
      offset: E
    } of r) {
      const A = E - _;
      if (A <= x || A >= g.length) continue;
      const $ = u(g, A);
      $ < g.length && C($);
    }
    return C(g.length), k;
  }
  i(p, "pieces");
  function m(g, _) {
    const k = typeof g.properties?.style == "string" ? `${g.properties.style};` : "";
    g.properties = {
      ...g.properties,
      "data-sd-animate": !0,
      style: k + eYt(s(_))
    };
  }
  i(m, "markVoid");
  const b = i(() => g => {
    const _ = Date.now() - XXt;
    e = r.findLast(C => C.at <= _).offset;
    let k = 0;
    function x(C) {
      JXt(C) || !C.children || (C.children = C.children.flatMap(E => {
        if (JXt(E)) {
          const A = p(E.value, k);
          return k += E.value.length, A;
        }
        return QXt(E) && hNi.has(E.tagName) ? (m(E, k), k += 1) : (!QXt(E) || !fNi.has(E.tagName)) && x(E), E;
      }));
    }
    i(x, "walk"), x(g), a = k;
  }, "rehypePlugin");
  return Object.defineProperty(b, "name", {
    value: `rehypeFadeInChunks$${bNi++}`
  }), {
    name: "animate",
    type: "animate",
    rehypePlugin: b,
    commit() {
      a > r[r.length - 1].offset && r.push({
        offset: a,
        at: Date.now()
      });
    },
    getLastRenderCharCount: i(() => a, "getLastRenderCharCount"),
    setPrevContentLength(g) {
      r = [{
        offset: g,
        at: -1 / 0
      }];
    }
  };
}
i(HUr, "createFadeInChunks"), F1r();
var yNi = /\[\^[\w-]{1,200}\](?!:)/,
  wNi = /\[\^[\w-]{1,200}\]:/,
  _Ni = /\r\n|\r/g,
  vNi = /^\s*$/,
  kNi = /<\/(\w+)>/,
  xNi = /<(\w+)[\s>]/,
  CNi = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
function IFe(r) {
  return yNi.test(r) || wNi.test(r);
}
i(IFe, "hasFootnoteSyntax");
function tYt(r) {
  let e = 0,
    a = 0;
  for (; a < r.length;) {
    if (r[a] === "`") {
      let s = a;
      for (; r[s] === "`";) s += 1;
      const l = r.indexOf("`".repeat(s - a), s);
      a = l === -1 ? s : l + (s - a);
      continue;
    }
    if (r[a] === "$" && r[a + 1] === "$") {
      e += 1, a += 2;
      continue;
    }
    a += 1;
  }
  return e;
}
i(tYt, "countMathFenceMarkers");
function VUr(r) {
  if (IFe(r)) return [r];
  const e = [],
    a = [];
  let s = !1;
  for (const l of iv.lex(r, {
    gfm: !0
  })) {
    const u = l.raw;
    if (a.length > 0) {
      if (e[e.length - 1] += u, l.type === "html") {
        const m = kNi.exec(u);
        m !== null && a.at(-1) === m[1] && a.pop();
      }
      continue;
    }
    if (l.type === "html" && l.block) {
      const m = xNi.exec(u);
      if (m !== null) {
        const b = m[1];
        !u.includes(`</${b}>`) && !CNi.has(b.toLowerCase()) && a.push(b);
      }
    }
    const p = e.at(-1);
    if (p !== void 0 && !s && tYt(p) % 2 === 1) {
      e[e.length - 1] = p + u;
      continue;
    }
    e.push(u), l.type !== "space" && (s = l.type === "code");
  }
  return e;
}
i(VUr, "splitMarkdownIntoBlocks");
function ZUr(r, e) {
  if (r.length <= e.length) {
    if (e.startsWith(r)) return r.length;
  } else if (r.startsWith(e)) return e.length;
  const a = Math.min(r.length, e.length);
  let s = 0;
  for (; s < a && r.charCodeAt(s) === e.charCodeAt(s);) s += 1;
  return s;
}
i(ZUr, "commonPrefixLength");
function KUr(r = VUr) {
  let e = "",
    a = [],
    s = [];
  return l => {
    if (IFe(l)) return e = "", a = [], s = [], [l];
    const u = l.includes("\r") ? l.replace(_Ni, `
`) : l;
    if (u === e) return a;
    const p = ZUr(e, u);
    let m = 0;
    for (; m < s.length && s[m] <= p;) m += 1;
    for (; m > 0 && vNi.test(a[m - 1]);) m -= 1;
    for (m > 0 && (m -= 1); m > 0 && tYt(a[m - 1]) % 2 === 1;) m -= 1;
    let b;
    if (m === 0) b = r(u);else {
      b = a.slice(0, m);
      const k = s[m - 1];
      for (const x of r(u.slice(k))) b.push(x);
    }
    const g = new Array(b.length);
    let _ = 0;
    for (let k = 0; k < b.length; k += 1) _ += b[k].length, g[k] = _;
    return e = u, a = b, s = g, b;
  };
}
i(KUr, "createIncrementalMarkdownBlockParser");
var SNi = /^\s*$/,
  ENi = XXt + 34;
function XUr() {
  const r = KUr(),
    e = [];
  function a(g, _) {
    const k = _ ?? [],
      x = e[g];
    if (x?.base === k) return x;
    const C = x?.plugin ?? HUr(),
      E = {
        plugin: C,
        base: k,
        fading: [...k, C.rehypePlugin]
      };
    return e[g] = E, E;
  }
  i(a, "fadeFor");
  let s = -1,
    l = !1,
    u = !1;
  function p(g) {
    "use no memo";

    const _ = u && !l && g.index === s,
      [k, x] = VKn(_),
      [C, E] = VKn(!1);
    if (_ !== k && (x(_), _ || E(!0)), J1i(() => {
      if (_ || !C) return;
      const $ = setTimeout(() => E(!1), ENi);
      return () => clearTimeout($);
    }, [_, C]), !_ && !C) return ZKn(_he, {
      ...g
    });
    const A = a(g.index, g.rehypePlugins);
    return ZKn(_he, {
      ...g,
      animatePlugin: A.plugin,
      rehypePlugins: A.fading
    });
  }
  i(p, "StreamingBlock");
  function m(g) {
    const _ = r(g);
    for (s = _.length - 1; s > 0 && SNi.test(_[s]);) s -= 1;
    return l = _.length === 1 && IFe(g), _;
  }
  i(m, "parseMarkdownIntoBlocks");
  function b(g) {
    const _ = m(g);
    if (s >= 0) {
      const k = _.slice();
      return k[s] = $Pt(_[s]), k;
    }
    return _;
  }
  return i(b, "parseIncompleteMarkdownIntoBlocks"), {
    parseMarkdownIntoBlocks: m,
    parseIncompleteMarkdownIntoBlocks: b,
    BlockComponent: p,
    setFadeTail: i(g => {
      u = g;
    }, "setFadeTail")
  };
}
i(XUr, "createStreamingBlocks");
function YUr(r, e) {
  return xXt(r, e === "href" ? "href" : "resource") ?? "#";
}
i(YUr, "markdownUrlTransform");
var ANi = {
    enabled: !1
  },
  TNi = i(() => () => {}, "subscribeToNothing"),
  $Ni = i(() => !0, "getClientSnapshot"),
  JUr = i(() => !1, "getServerSnapshot");
function nYt(r) {
  return GKn(TNi, r ? $Ni : JUr, JUr);
}
i(nYt, "useIsClientRender");
var INi = UKn(async () => ({
    default: (await Promise.resolve().then(() => ($Si(), v$r))).MermaidCodeBlock
  })),
  NNi = UKn(async () => ({
    default: (await Promise.resolve().then(() => (USi(), NIr))).DefaultDiff
  }));
function QUr(...r) {
  const e = new Map();
  for (const a of r) for (const s of a) e.has(s.id) || e.set(s.id, s);
  return Array.from(e.values());
}
i(QUr, "mergeMarkdownPlugins");
function rYt(r, e) {
  const a = r?.position;
  if (!a) return !1;
  const s = e.replace(/\n+$/, "").split(`
`).length;
  return a.end.line - a.start.line > s;
}
i(rYt, "isFencedCodeBlockClosed");
function F0(r) {
  return Bk(E3).generatedChildStyles?.[r];
}
i(F0, "useGeneratedChildStyle");
var eGr = {
  base: {
    kSiTet: "ui-197sbye",
    khDVqt: "ui-126k92a",
    kQ0QjF: "ui-4ej8vm",
    $$css: !0
  },
  display: {
    k1xSpc: "ui-1lliihq",
    k9WMMc: "ui-2b8uid",
    kqGvvJ: "ui-man319",
    kAzted: "ui-18s2yiw",
    $$css: !0
  }
};
function iYt(r) {
  return r === void 0 ? "" : typeof r.value == "string" ? r.value : (r.children ?? []).map(iYt).join("");
}
i(iYt, "hastTextContent");
function tGr(r) {
  const e = Um(9),
    {
      display: a,
      tex: s
    } = r,
    l = a && eGr.display;
  let u;
  e[0] !== a || e[1] !== l ? (u = Ne({
    rootClass: "ui-markdown__math-placeholder",
    stylexStyles: [eGr.base, l],
    className: a ? "ui-markdown__math-placeholder--display" : void 0
  }), e[0] = a, e[1] = l, e[2] = u) : u = e[2];
  const p = u,
    m = p.className,
    b = p.style;
  let g;
  e[3] !== s ? (g = s.trim(), e[3] = s, e[4] = g) : g = e[4];
  let _;
  return e[5] !== p.className || e[6] !== p.style || e[7] !== g ? (_ = ko("span", {
    className: m,
    style: b,
    dir: "ltr",
    children: g
  }), e[5] = p.className, e[6] = p.style, e[7] = g, e[8] = _) : _ = e[8], _;
}
i(tGr, "MathPlaceholder");
function nGr(r) {
  const e = Um(65),
    {
      children: a,
      className: s,
      node: l
    } = r,
    {
      allowMath: u,
      allowMermaid: p,
      isStreaming: m,
      onCodeBlockClick: b,
      onInlineCodeClick: g,
      onInlineCodeClickResolved: _,
      decorateInlineCode: k,
      resolveInlineCodeTarget: x,
      onInlineCodeContextMenu: C,
      onCodeBlockHeaderContextMenu: E,
      renderCodeBlock: A,
      copyText: $,
      codeBlockWordWrap: I,
      lineTokenizer: R,
      onRichContentRenderStateChange: M
    } = Bk(E3),
    P = l?.position != null && l.position.start.line !== l.position.end.line,
    j = s?.startsWith("language-") || P,
    L = s === "language-mermaid";
  let z;
  if (e[0] !== u || e[1] !== a || e[2] !== s || e[3] !== l) {
    z = Symbol.for("react.early_return_sentinel");
    e: {
      const F = s?.split(/\s+/) ?? [];
      if (u && F.includes("language-math")) {
        let q;
        e[5] !== a || e[6] !== l ? (q = typeof a == "string" ? a : iYt(l), e[5] = a, e[6] = l, e[7] = q) : q = e[7], z = ko(tGr, {
          display: F.includes("math-display"),
          tex: q
        });
        break e;
      }
    }
    e[0] = u, e[1] = a, e[2] = s, e[3] = l, e[4] = z;
  } else z = e[4];
  if (z !== Symbol.for("react.early_return_sentinel")) return z;
  if (L && p && typeof a == "string") {
    let F, q;
    e[8] !== a || e[9] !== m || e[10] !== l ? (F = rYt(l, a), q = bXt(a, m, F), e[8] = a, e[9] = m, e[10] = l, e[11] = F, e[12] = q) : (F = e[11], q = e[12]);
    const H = q,
      Z = m && !F;
    let V;
    e[13] !== I || e[14] !== $ || e[15] !== Z || e[16] !== H ? (V = ko($zt, {
      className: "language-mermaid",
      copyText: $,
      showIndentGuides: !1,
      streaming: Z,
      wordWrap: I,
      children: H
    }), e[13] = I, e[14] = $, e[15] = Z, e[16] = H, e[17] = V) : V = e[17];
    const K = I ? "contain" : "scroll";
    let X;
    e[18] !== $ || e[19] !== Z || e[20] !== M || e[21] !== K || e[22] !== H ? (X = ko(INi, {
      content: H,
      isStreaming: Z,
      copyText: $,
      fit: K,
      onRenderStateChange: M
    }), e[18] = $, e[19] = Z, e[20] = M, e[21] = K, e[22] = H, e[23] = X) : X = e[23];
    let J;
    return e[24] !== V || e[25] !== X ? (J = ko(IEt, {
      fallback: V,
      children: X
    }), e[24] = V, e[25] = X, e[26] = J) : J = e[26], J;
  }
  if (j && typeof a == "string") {
    let F, q, H, Z;
    if (e[27] !== a || e[28] !== s || e[29] !== I || e[30] !== $ || e[31] !== m || e[32] !== R || e[33] !== l || e[34] !== E || e[35] !== A) {
      H = Symbol.for("react.early_return_sentinel");
      e: {
        const ne = rYt(l, a);
        Z = bXt(a, m, ne);
        const ie = s ? s.replace("language-", "") : "";
        if (q = UBr(ie), q.language === "diff") {
          const W = MBr(Z),
            oe = PBr(Z);
          H = ko(iGr, {
            rawDiffText: Z,
            copyText: $,
            children: ko(IEt, {
              fallback: ko("code", {
                className: "language-diff",
                children: Z
              }),
              children: ko(NNi, {
                original: W.original,
                modified: W.modified,
                language: oe,
                lineTokenizer: R,
                contextLines: 3
              })
            })
          });
          break e;
        }
        if (F = q.filePath && E ? W => {
          W.preventDefault(), W.stopPropagation(), E(W, {
            filePath: q.filePath,
            startLine: q.startLine,
            endLine: q.endLine
          });
        } : void 0, A) {
          const W = {
            language: q.language || "text",
            children: Z,
            filePath: q.filePath ?? void 0,
            startLine: q.startLine,
            endLine: q.endLine,
            copyText: $,
            onHeaderContextMenu: F,
            wordWrap: I,
            streaming: m
          };
          H = ko(KKn, {
            children: A(W)
          });
          break e;
        }
      }
      e[27] = a, e[28] = s, e[29] = I, e[30] = $, e[31] = m, e[32] = R, e[33] = l, e[34] = E, e[35] = A, e[36] = F, e[37] = q, e[38] = H, e[39] = Z;
    } else F = e[36], q = e[37], H = e[38], Z = e[39];
    if (H !== Symbol.for("react.early_return_sentinel")) return H;
    let V;
    e[40] !== b || e[41] !== q.endLine || e[42] !== q.filePath || e[43] !== q.startLine ? (V = q.filePath && b ? () => b({
      filePath: q.filePath,
      startLine: q.startLine,
      endLine: q.endLine
    }) : void 0, e[40] = b, e[41] = q.endLine, e[42] = q.filePath, e[43] = q.startLine, e[44] = V) : V = e[44];
    const K = V,
      X = `language-${q.language || "text"}`,
      J = q.filePath ?? void 0;
    let te;
    return e[45] !== I || e[46] !== $ || e[47] !== K || e[48] !== F || e[49] !== m || e[50] !== q.endLine || e[51] !== q.startLine || e[52] !== X || e[53] !== J || e[54] !== Z ? (te = ko($zt, {
      className: X,
      filePath: J,
      startLine: q.startLine,
      endLine: q.endLine,
      onHeaderClick: K,
      onHeaderContextMenu: F,
      copyText: $,
      showIndentGuides: !1,
      streaming: m,
      wordWrap: I,
      children: Z
    }), e[45] = I, e[46] = $, e[47] = K, e[48] = F, e[49] = m, e[50] = q.endLine, e[51] = q.startLine, e[52] = X, e[53] = J, e[54] = Z, e[55] = te) : te = e[55], te;
  }
  let B;
  return e[56] !== a || e[57] !== s || e[58] !== k || e[59] !== m || e[60] !== g || e[61] !== _ || e[62] !== C || e[63] !== x ? (B = ko(rGr, {
    className: s,
    isStreaming: m,
    decorateInlineCode: k,
    onInlineCodeClick: g,
    onInlineCodeClickResolved: _,
    onInlineCodeContextMenu: C,
    resolveInlineCodeTarget: x,
    children: a
  }), e[56] = a, e[57] = s, e[58] = k, e[59] = m, e[60] = g, e[61] = _, e[62] = C, e[63] = x, e[64] = B) : B = e[64], B;
}
i(nGr, "CodeComponent");
function rGr(r) {
  const e = Um(57),
    {
      className: a,
      children: s,
      isStreaming: l,
      decorateInlineCode: u,
      onInlineCodeClick: p,
      onInlineCodeClickResolved: m,
      onInlineCodeContextMenu: b,
      resolveInlineCodeTarget: g
    } = r,
    _ = typeof s == "string" ? s : "",
    [k, x] = ZTe(),
    C = k?.target;
  let E;
  e[0] !== u || e[1] !== _ ? (E = u?.(_), e[0] = u, e[1] = _, e[2] = E) : E = e[2];
  const A = E;
  let $;
  e[3] !== k || e[4] !== A ? ($ = k?.decoration !== void 0 ? {
    ...A,
    ...k.decoration
  } : A, e[3] = k, e[4] = A, e[5] = $) : $ = e[5];
  const I = $,
    R = I?.displayText ?? _;
  let M;
  e[6] !== l || e[7] !== g || e[8] !== A?.clickable || e[9] !== _ ? (M = !!g && !l && !A?.clickable && b1e(_), e[6] = l, e[7] = g, e[8] = A?.clickable, e[9] = _, e[10] = M) : M = e[10];
  const P = M;
  let j;
  e[11] !== R ? (j = JBr(R), e[11] = R, e[12] = j) : j = e[12];
  const L = j,
    z = !!(I?.clickable && p),
    B = !!(C && m),
    F = z || B;
  let q;
  e[13] !== B || e[14] !== z || e[15] !== _ ? (q = b1e(_) || B || z, e[13] = B, e[14] = z, e[15] = _, e[16] = q) : q = e[16];
  const H = q,
    Z = F0("code");
  let V;
  e[17] !== a || e[18] !== Z || e[19] !== F || e[20] !== _ ? (V = Ne({
    rootClass: "ui-markdown__inline-code",
    stylexStyles: [bqr(F), Z],
    className: Wr(a, F && "md-clickable-code", b1e(_) && "md-inline-path-filename-like", YBr(_) && "md-inline-variable-like")
  }), e[17] = a, e[18] = Z, e[19] = F, e[20] = _, e[21] = V) : V = e[21];
  const K = V;
  let X;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (X = Ne({
    rootClass: "ui-markdown__inline-path-prefix",
    stylexStyles: Nqr(),
    className: "md-inline-path-prefix"
  }), e[22] = X) : X = e[22];
  const J = X;
  let te;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (te = Ne({
    rootClass: "ui-markdown__inline-path-filename",
    stylexStyles: Rqr(),
    className: "md-inline-path-filename"
  }), e[23] = te) : te = e[23];
  const ne = te;
  let ie, W;
  e[24] !== g || e[25] !== P || e[26] !== _ ? (W = i(() => {
    if (!P || !g) {
      x(void 0);
      return;
    }
    x(void 0);
    const Se = new AbortController();
    return g(_, Se.signal).then(je => {
      if (Se.signal.aborted) return;
      const He = typeof je == "string" ? {
          target: je
        } : je,
        Ue = He?.target.trim();
      x(Ue ? {
        target: Ue,
        decoration: He?.decoration
      } : void 0);
    }).catch(() => {
      Se.signal.aborted || x(void 0);
    }), () => {
      Se.abort();
    };
  }, "t9"), ie = [g, P, _], e[24] = g, e[25] = P, e[26] = _, e[27] = ie, e[28] = W) : (ie = e[27], W = e[28]), Upe(W, ie);
  let oe;
  e[29] !== z || e[30] !== p || e[31] !== m || e[32] !== C || e[33] !== _ ? (oe = i(() => {
    if (C && m) {
      m(C);
      return;
    }
    z && p && p(_);
  }, "t11"), e[29] = z, e[30] = p, e[31] = m, e[32] = C, e[33] = _, e[34] = oe) : oe = e[34];
  const le = oe;
  let Q;
  e[35] !== H || e[36] !== b || e[37] !== C || e[38] !== _ ? (Q = i(Se => {
    !b || !H || (Se.preventDefault(), Se.stopPropagation(), b(Se, C ?? _));
  }, "t12"), e[35] = H, e[36] = b, e[37] = C, e[38] = _, e[39] = Q) : Q = e[39];
  const ce = Q,
    de = F ? "button" : void 0,
    pe = F ? 0 : void 0,
    ye = F ? le : void 0,
    ue = H ? ce : void 0;
  let ge;
  e[40] !== le || e[41] !== F ? (ge = F ? Se => {
    (Se.key === "Enter" || Se.key === " ") && (Se.preventDefault(), le());
  } : void 0, e[40] = le, e[41] = F, e[42] = ge) : ge = e[42];
  const we = I?.icon;
  let Ce;
  e[43] !== s || e[44] !== I || e[45] !== L ? (Ce = L ? KTe(KKn, {
    children: [L.prefix.length > 0 && ko("span", {
      className: J.className,
      style: J.style,
      children: L.prefix
    }), L.filename.length > 0 && ko("span", {
      className: ne.className,
      style: ne.style,
      children: L.filename
    })]
  }) : I?.displayText !== void 0 ? I.displayText : s, e[43] = s, e[44] = I, e[45] = L, e[46] = Ce) : Ce = e[46];
  let Ae;
  return e[47] !== K.className || e[48] !== K.style || e[49] !== de || e[50] !== pe || e[51] !== ye || e[52] !== ue || e[53] !== ge || e[54] !== we || e[55] !== Ce ? (Ae = KTe("code", {
    className: K.className,
    style: K.style,
    role: de,
    tabIndex: pe,
    onClick: ye,
    onContextMenu: ue,
    onKeyDown: ge,
    children: [we, Ce]
  }), e[47] = K.className, e[48] = K.style, e[49] = de, e[50] = pe, e[51] = ye, e[52] = ue, e[53] = ge, e[54] = we, e[55] = Ce, e[56] = Ae) : Ae = e[56], Ae;
}
i(rGr, "InlineCodeComponent");
function iGr(r) {
  const e = Um(21),
    {
      rawDiffText: a,
      copyText: s,
      children: l
    } = r,
    [u, p] = ZTe(!1),
    m = Gpe(void 0);
  let b, g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = i(() => () => clearTimeout(m.current), "t1"), g = [], e[0] = b, e[1] = g) : (b = e[0], g = e[1]), Upe(b, g);
  let _;
  e[2] !== s || e[3] !== a ? (_ = i(() => {
    clearTimeout(m.current), p(!0), s?.(a), m.current = setTimeout(() => p(!1), 2e3);
  }, "t3"), e[2] = s, e[3] = a, e[4] = _) : _ = e[4];
  const k = _;
  let x;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (x = Ne({
    rootClass: "ui-code-block ui-code-block--diff",
    stylexStyles: FPe()
  }), e[5] = x) : x = e[5];
  const C = x;
  let E;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (E = Ne({
    rootClass: "ui-code-block-content",
    stylexStyles: OPe()
  }), e[6] = E) : E = e[6];
  const A = E;
  let $;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? ($ = Ne({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: zPe()
  }), e[7] = $) : $ = e[7];
  const I = $;
  let R;
  e[8] !== u ? (R = Ne({
    rootClass: "ui-code-block-copy",
    stylexStyles: BPe(u)
  }), e[8] = u, e[9] = R) : R = e[9];
  const M = R,
    P = C.className,
    j = C.style,
    L = A.className,
    z = A.style;
  let B;
  e[10] !== u || e[11] !== M || e[12] !== s || e[13] !== k ? (B = s && ko("div", {
    className: I.className,
    style: I.style,
    children: ko("div", {
      className: M.className,
      "data-copied": u || void 0,
      style: M.style,
      children: ko(kMe, {
        "aria-label": u ? "Copied" : "Copy code",
        tone: u ? "success" : void 0,
        icon: "copy",
        onPressedChange: Z => {
          Z && k();
        },
        pressed: u,
        pressedIcon: "check",
        rootStyle: uge(),
        size: "sm",
        variant: "outline"
      })
    })
  }), e[10] = u, e[11] = M, e[12] = s, e[13] = k, e[14] = B) : B = e[14];
  let F;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (F = Tzt(), e[15] = F) : F = e[15];
  let q;
  e[16] !== l ? (q = ko(z4, {
    contentStyle: F,
    direction: "horizontal",
    scrollbarVisibility: "hover",
    children: l
  }), e[16] = l, e[17] = q) : q = e[17];
  let H;
  return e[18] !== B || e[19] !== q ? (H = ko("div", {
    className: P,
    "data-ui-code-block-diff": "",
    style: j,
    children: KTe("div", {
      className: L,
      style: z,
      children: [B, q]
    })
  }), e[18] = B, e[19] = q, e[20] = H) : H = e[20], H;
}
i(iGr, "DiffCodeBlock");
var RNi = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6"
};
function Dq(r) {
  const {
      children: e,
      className: a,
      level: s,
      node: l,
      style: u,
      ...p
    } = r,
    {
      normalized: m,
      normalizedHeadingSpacing: b,
      size: g
    } = Bk(E3),
    _ = RNi[s],
    k = F0(_),
    x = Ne({
      rootClass: "ui-markdown__heading",
      stylexStyles: [lqr(s, m, b, g), k],
      className: a,
      style: u
    });
  return qKn(_, {
    ...p,
    className: x.className,
    style: x.style
  }, e);
}
i(Dq, "HeadingComponent");
function aGr(r) {
  const e = Um(19);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: A,
      className: $,
      node: I,
      style: R,
      ...M
    } = r;
    a = A, s = $, u = R, l = M, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const {
      normalized: p,
      normalizedHeadingSpacing: m,
      size: b,
      singleLine: g
    } = Bk(E3),
    _ = Bk(Lqr),
    k = F0("p");
  let x;
  e[5] !== s || e[6] !== _ || e[7] !== k || e[8] !== p || e[9] !== m || e[10] !== g || e[11] !== b || e[12] !== u ? (x = Ne({
    rootClass: "ui-markdown__paragraph",
    stylexStyles: [uqr({
      size: b,
      flush: _,
      singleLine: g,
      normalized: p,
      normalizedHeadingSpacing: m
    }), k],
    className: s,
    style: u
  }), e[5] = s, e[6] = _, e[7] = k, e[8] = p, e[9] = m, e[10] = g, e[11] = b, e[12] = u, e[13] = x) : x = e[13];
  const C = x;
  let E;
  return e[14] !== C.className || e[15] !== C.style || e[16] !== a || e[17] !== l ? (E = ko("p", {
    ...l,
    className: C.className,
    style: C.style,
    children: a
  }), e[14] = C.className, e[15] = C.style, e[16] = a, e[17] = l, e[18] = E) : E = e[18], E;
}
i(aGr, "MarkdownParagraphComponent");
function oGr(r, e) {
  const a = r ?? 1,
    s = D1i.toArray(e).filter(F1i).length,
    l = a + Math.max(s - 1, 0);
  return Math.max(String(a).length, String(l).length);
}
i(oGr, "orderedMarkerDigits");
function sGr(r) {
  if (typeof r != "object" || r === null || !("children" in r) || !Array.isArray(r.children)) return;
  const e = r.children.find(a => !(typeof a == "object" && a !== null && "type" in a && a.type === "text" && "value" in a && typeof a.value == "string" && a.value.trim() === ""));
  if (!(typeof e != "object" || e === null)) return "tagName" in e && e.tagName === "ol" ? e : void 0;
}
i(sGr, "leadingOrderedListNode");
function aYt(r) {
  const e = Um(4),
    {
      children: a,
      className: s,
      node: l,
      ordered: u,
      style: p,
      ...m
    } = r,
    {
      normalized: b
    } = Bk(E3),
    g = Bk(Dqr),
    _ = Bk(Fqr),
    k = u && l !== void 0 && l === _,
    x = s?.split(/\s+/).includes("contains-task-list") ?? !1,
    C = u ? "ol" : "ul",
    E = u ? oGr(m.start, a) : 0,
    A = F0(C),
    $ = Ne({
      rootClass: "ui-markdown__list",
      stylexStyles: [dqr({
        normalized: b,
        ordered: u,
        task: x,
        depth: g,
        markerDigits: E,
        leadsItem: k
      }), A],
      className: s,
      style: p
    }),
    I = Dqr,
    R = g + 1,
    M = qKn(C, {
      ...m,
      className: $.className,
      style: $.style
    }, a);
  let P;
  return e[0] !== I.Provider || e[1] !== R || e[2] !== M ? (P = ko(I.Provider, {
    value: R,
    children: M
  }), e[0] = I.Provider, e[1] = R, e[2] = M, e[3] = P) : P = e[3], P;
}
i(aYt, "ListComponent");
function cGr(r) {
  const e = Um(15);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: k,
      className: x,
      node: C,
      style: E,
      ...A
    } = r;
    a = k, s = x, u = E, l = A, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const {
      normalized: p
    } = Bk(E3),
    m = F0("blockquote");
  let b;
  e[5] !== s || e[6] !== m || e[7] !== p || e[8] !== u ? (b = Ne({
    rootClass: "ui-markdown__blockquote",
    stylexStyles: [yqr(p), m],
    className: s,
    style: u
  }), e[5] = s, e[6] = m, e[7] = p, e[8] = u, e[9] = b) : b = e[9];
  const g = b;
  let _;
  return e[10] !== g.className || e[11] !== g.style || e[12] !== a || e[13] !== l ? (_ = ko(Lqr.Provider, {
    value: !0,
    children: ko("blockquote", {
      ...l,
      className: g.className,
      style: g.style,
      children: a
    })
  }), e[10] = g.className, e[11] = g.style, e[12] = a, e[13] = l, e[14] = _) : _ = e[14], _;
}
i(cGr, "BlockquoteComponent");
function lGr(r) {
  const e = Um(12);
  let a, s, l;
  if (e[0] !== r) {
    const {
      className: g,
      node: _,
      style: k,
      ...x
    } = r;
    a = g, l = k, s = x, e[0] = r, e[1] = a, e[2] = s, e[3] = l;
  } else a = e[1], s = e[2], l = e[3];
  const u = F0("hr");
  let p;
  e[4] !== a || e[5] !== u || e[6] !== l ? (p = Ne({
    rootClass: "ui-markdown__hr",
    stylexStyles: [wqr(), u],
    className: a,
    style: l
  }), e[4] = a, e[5] = u, e[6] = l, e[7] = p) : p = e[7];
  const m = p;
  let b;
  return e[8] !== m.className || e[9] !== m.style || e[10] !== s ? (b = ko("hr", {
    ...s,
    className: m.className,
    style: m.style
  }), e[8] = m.className, e[9] = m.style, e[10] = s, e[11] = b) : b = e[11], b;
}
i(lGr, "HorizontalRuleComponent");
function uGr(r) {
  const e = Um(14);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: _,
      className: k,
      node: x,
      style: C,
      ...E
    } = r;
    a = _, s = k, u = C, l = E, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("del");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__del",
    stylexStyles: [Sqr(), p],
    className: s,
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  return e[9] !== b.className || e[10] !== b.style || e[11] !== a || e[12] !== l ? (g = ko("del", {
    ...l,
    className: b.className,
    style: b.style,
    children: a
  }), e[9] = b.className, e[10] = b.style, e[11] = a, e[12] = l, e[13] = g) : g = e[13], g;
}
i(uGr, "DeletedComponent");
function oYt(r) {
  if (!r) return r;
  const e = r.split(/\s+/).filter(a => a.length > 0 && a !== "text-sm").join(" ");
  return e.length > 0 ? e : void 0;
}
i(oYt, "withoutStreamdownTextSm");