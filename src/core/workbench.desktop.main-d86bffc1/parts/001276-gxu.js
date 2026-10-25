function gxu(e, t) {
  const n = [],
    i = new Set(),
    {
      iconProvider: r,
      fileIconVariant: s,
      richLinkPresentationProvider: o,
      checkIsCitation: a
    } = t,
    c = s !== void 0 && s !== "seti";
  return e.descendants((l, u) => {
    if (!l.isText) return;
    const h = l.marks.find(b => b.type.name === "link");
    if (!h) return;
    const p = typeof h.attrs.href == "string" ? h.attrs.href : void 0;
    if (!p) return;
    const g = dde(p);
    if (g !== void 0 && o?.resolve(g) !== void 0 || !a(p, l.text ?? p)) return;
    if ((c || r) && !i.has(u)) {
      if (i.add(u), s !== void 0 && s !== "seti") n.push(rT.widget(u, b => D3v(p, b.dom.ownerDocument, s), {
        side: -1,
        key: `citation-icon-${u}`,
        marks: l.marks
      }));else if (r) {
        const b = r(p);
        b.length > 0 && n.push(rT.widget(u, y => P3v(b, y.dom.ownerDocument), {
          side: -1,
          key: `citation-icon-${u}`,
          marks: l.marks
        }));
      }
    }
    const v = l.text ?? "";
    for (let b = 0; b < v.length - 1; b++) L3v(v[b]) && n.push(rT.widget(u + b + 1, y => N3v(y.dom.ownerDocument), {
      side: 1,
      key: `citation-break-${u}-${b}`,
      marks: l.marks
    }));
  }), wx.create(e, n);
}
function O3v(e) {
  const {
      iconProvider: t,
      fileIconVariant: n,
      richLinkPresentationProvider: i,
      isCitation: r,
      onCitationClick: s,
      onLinkClick: o,
      onLinkContextMenu: a
    } = e,
    c = r ?? (h => tHt(h)),
    l = h => {
      if (!h.closest("[data-rte-prose-boundary]")) return h.closest("a[href]") ?? void 0;
    },
    u = uxu({
      onLinkContextMenu: a,
      getHref: h => h.closest("a[href]")?.getAttribute("href") ?? void 0,
      getLinkElement: l
    });
  return SS.create({
    name: "citationLinkDecorations",
    addProseMirrorPlugins() {
      return [new Db({
        key: vxu,
        state: {
          init(h, {
            doc: p
          }) {
            return gxu(p, {
              iconProvider: t,
              fileIconVariant: n,
              richLinkPresentationProvider: i,
              checkIsCitation: c
            });
          },
          apply(h, p) {
            return h.docChanged ? gxu(h.doc, {
              iconProvider: t,
              fileIconVariant: n,
              richLinkPresentationProvider: i,
              checkIsCitation: c
            }) : p;
          }
        },
        props: {
          decorations(h) {
            return this.getState(h);
          },
          handleClick(h, p, g) {
            const f = g.target;
            if (!f || !("nodeType" in f) || f.nodeType !== 1) return !1;
            const v = l(f);
            if (!v) return !1;
            const b = dde(v.getAttribute("href") ?? "");
            return b === void 0 ? (g.preventDefault(), g.stopPropagation(), !0) : o ? (g.preventDefault(), g.stopPropagation(), o(b), !0) : s && v.classList.contains("ui-citation-link") ? (g.preventDefault(), g.stopPropagation(), s(b), !0) : !1;
          },
          handleDOMEvents: u
        }
      })];
    }
  });
}
function F3v(e, t) {
  const n = dde(e);
  return n === void 0 || !URL.canParse(n) ? !1 : t.includes(new URL(n).protocol.slice(0, -1));
}
function fxu(e = {}) {
  const {
      detectFilePaths: t = !0,
      detectLinksInCode: n = !0,
      isCitation: i,
      onCitationClick: r,
      onLinkClick: s,
      onLinkContextMenu: o,
      iconProvider: a,
      fileIconVariant: c,
      richLinkPresentationProvider: l,
      openOnClick: u = !1,
      protocols: h = ["http", "https", "mailto", "file"]
    } = e,
    p = {
      detectFilePaths: t,
      isCitation: i,
      openOnClick: u,
      protocols: h
    },
    f = [l ? axu.configure({
      ...p,
      onCitationClick: r,
      onLinkClick: s,
      richLinkPresentationProvider: l
    }) : X7s.configure(p)];
  return n && f.push(mxu.configure({
    onlyFilePaths: t,
    shouldLinkify: i ?? (t ? v => tHt(v) || F3v(v, h) : void 0),
    onLinkClick: s ?? r
  })), (a || c !== void 0 && c !== "seti" || l || r || s || o) && f.push(O3v({
    iconProvider: a,
    fileIconVariant: c,
    richLinkPresentationProvider: l,
    isCitation: i,
    onCitationClick: r,
    onLinkClick: s,
    onLinkContextMenu: o
  })), {
    name: "citationLink",
    extensions: f
  };
}
var vxu,
  B3v = W({
    "index.js"() {
      "use strict";

      I(), Ac(), D_(), v1(), Pee(), eLi(), ip(), Bbt(), sEn(), dxu(), lUi(), I3v(), R3v(), fk(), yh(), lDe(), sPs(), JV(), vxu = new Xy("citationLinkDecorations");
    }
  });
function dUi(e) {
  return e.replace(kxu, `
`);
}
function _xu(e) {
  return dUi(e).split(`
`);
}
function U3v(e) {
  return _xu(e).map(n => ({
    tokens: n.length > 0 ? [{
      text: n
    }] : []
  }));
}
function $3v(e, t) {
  let n = "";
  for (const i of e) {
    if (i.text.includes(`
`)) return !1;
    n += i.text;
  }
  return n === t;
}
function H3v(e, t) {
  return !t || t.length === 0 ? e.length > 0 ? [{
    text: e
  }] : [] : $3v(t, e) ? t : e.length > 0 ? [{
    text: e
  }] : [];
}
function W3v(e, t) {
  return e.map((n, i) => ({
    tokens: H3v(n, t[i]?.tokens)
  }));
}
function G3v(e, t) {
  const n = _xu(e),
    i = W3v(n, t),
    r = [];
  let s = 0;
  for (let o = 0; o < n.length; o += 1) {
    const a = i[o] ? i[o].tokens : [];
    for (const c of a) {
      const l = c.text.length;
      if (l === 0) continue;
      const u = [];
      if (c.color && u.push(`color: ${c.color}`), c.fontStyle) {
        c.fontStyle & 1 && u.push("font-style: italic"), c.fontStyle & 2 && u.push("font-weight: bold");
        const h = [];
        c.fontStyle & 4 && h.push("underline"), c.fontStyle & 8 && h.push("line-through"), h.length > 0 && u.push(`text-decoration: ${h.join(" ")}`);
      }
      (u.length > 0 || c.tokenClass) && r.push({
        from: s,
        to: s + l,
        ...(u.length > 0 ? {
          style: u.join("; ")
        } : {}),
        ...(c.tokenClass ? {
          tokenClass: c.tokenClass
        } : {})
      }), s += l;
    }
    o < n.length - 1 && (s += 1);
  }
  return r;
}
function Q7s(e, t) {
  return `${t ?? ""}:${e}`;
}
function j3v(e) {
  const t = new Set();
  return e.descendants(n => {
    if (n.type.name !== hUi) return !0;
    const i = n.attrs.language ?? null;
    return t.add(Q7s(dUi(n.textContent), i)), !1;
  }), t;
}
function V3v(e, t, n) {
  if (e.size <= t) return;
  let i = e.size - t;
  for (const r of [...e.keys()]) {
    if (i <= 0) break;
    n.has(r) || (e.delete(r), i -= 1);
  }
}
function bxu(e, t) {
  const n = [],
    {
      shouldHighlight: i,
      tokenCache: r,
      requestTokenization: s
    } = t;
  let o = !1;
  return e.descendants((a, c) => {
    if (a.type.name !== hUi) return !0;
    const l = a.attrs.language ?? null,
      u = dUi(a.textContent);
    if (i && !i(u, l)) return !1;
    const h = Q7s(u, l),
      p = r.get(h);
    if (!p) return o = !0, !1;
    r.delete(h), r.set(h, p);
    const g = G3v(u, p);
    for (const f of g) n.push(rT.inline(c + 1 + f.from, c + 1 + f.to, {
      ...(f.style ? {
        style: f.style
      } : {}),
      ...(f.tokenClass ? {
        class: f.tokenClass
      } : {})
    }));
    return !1;
  }), o && s(e), wx.create(e, n);
}
function q3v(e) {
  const {
    tokenizer: t,
    shouldHighlight: n,
    maxCacheEntries: i = Sxu,
    asyncDebounceMs: r = 0
  } = e;
  return SS.create({
    name: "codeBlockHighlighting",
    addProseMirrorPlugins() {
      const s = new Map(),
        o = new Map();
      let a = null,
        c = null,
        l = !1,
        u = null;
      const h = () => {
          !a || l || (l = !0, queueMicrotask(() => {
            l = !1, a && a.dispatch(a.state.tr.setMeta($Mn, {
              refresh: !0
            }));
          }));
        },
        p = () => {
          u !== null && (clearTimeout(u), u = null);
        },
        g = () => {
          p();
          for (const E of o.values()) E.abort();
          o.clear(), s.clear();
        },
        f = () => {
          V3v(s, i, a ? j3v(a.state.doc) : new Set());
        },
        v = (E, x, A) => {
          if (o.has(E)) return;
          const M = new AbortController();
          o.set(E, M), Promise.resolve(t.tokenize(x, A, {
            signal: M.signal
          })).then(L => {
            M.signal.aborted || (s.set(E, L), f(), h());
          }).catch(() => {
            M.signal.aborted || (s.set(E, U3v(x)), f(), h());
          }).finally(() => {
            o.get(E) === M && o.delete(E);
          });
        },
        b = E => {
          E.descendants(x => {
            if (x.type.name !== hUi) return !0;
            const A = x.attrs.language ?? null,
              M = dUi(x.textContent);
            if (n && !n(M, A)) return !1;
            const D = Q7s(M, A);
            return s.has(D) || o.has(D) || v(D, M, A), !1;
          });
        },
        y = E => {
          if (r <= 0) {
            b(E);
            return;
          }
          u === null && (u = setTimeout(() => {
            u = null, a && b(a.state.doc);
          }, r));
        };
      return [new Db({
        key: $Mn,
        state: {
          init(E, x) {
            return {
              decorations: bxu(x.doc, {
                shouldHighlight: n,
                tokenCache: s,
                requestTokenization: y
              })
            };
          },
          apply(E, x, A, M) {
            const D = E.getMeta($Mn);
            return !E.docChanged && !D?.refresh ? x : {
              decorations: bxu(M.doc, {
                shouldHighlight: n,
                tokenCache: s,
                requestTokenization: y
              })
            };
          }
        },
        props: {
          decorations(E) {
            return $Mn.getState(E)?.decorations ?? null;
          }
        },
        view(E) {
          return a = E, c = t.onDidChange?.(() => {
            g(), h();
          }) ?? null, y(E.state.doc), {
            destroy() {
              c?.dispose(), c = null, a = null, g();
            }
          };
        }
      })];
    }
  });
}
function yxu(e) {
  return {
    name: "code-block-highlight",
    extensions: [q3v(e)]
  };
}
var hUi,
  Sxu,
  kxu,
  $Mn,
  z3v = W({
    "CodeBlockHighlightPlugin.js"() {
      "use strict";

      I(), v1(), Pee(), fk(), JV(), D_(), hUi = "codeBlock", Sxu = 100, kxu = /\r\n/g, $Mn = new Xy("codeBlockHighlighting");
    }
  });
function K3v(e) {
  const t = [];
  let n = 0;
  mUi.lastIndex = 0;
  let i = mUi.exec(e);
  for (; i !== null;) {
    const [r, s] = i;
    i.index > n && t.push({
      text: e.slice(n, i.index),
      startOffset: n
    }), t.push({
      text: s,
      startOffset: i.index + 1
    }), n = i.index + r.length, i = mUi.exec(e);
  }
  return n < e.length && t.push({
    text: e.slice(n),
    startOffset: n
  }), t;
}
function wxu(e, t, n, i) {
  const r = t.toLowerCase();
  let s = 0;
  for (;;) {
    const o = r.indexOf(i, s);
    if (o === -1) break;
    e.push({
      from: n + o,
      to: n + o + i.length
    }), s = o + 1;
  }
}
function Y3v(e, t) {
  if (!t) return [];
  const n = [],
    i = t.toLowerCase();
  return e.descendants((r, s) => {
    if (!(!r.isText || !r.text)) {
      if (!r.text.includes("[") || !r.text.includes("](")) {
        wxu(n, r.text, s, i);
        return;
      }
      for (const o of K3v(r.text)) wxu(n, o.text, s + o.startOffset, i);
    }
  }), n;
}
function HMn(e) {
  const t = nhe.getState(e);
  if (!t || !t.query) return oet;
  const n = t.matches.length;
  return {
    query: t.query,
    total: n,
    currentIndex: t.currentIndex,
    current: n > 0 ? t.currentIndex + 1 : 0
  };
}
function X3v(e, t) {
  const n = HMn(e);
  return n.query === t ? n : {
    ...oet,
    query: t
  };
}
function Cxu(e, t, n) {
  return wx.create(e, t.map((i, r) => rT.inline(i.from, i.to, {
    class: r === n ? Axu : xxu
  })));
}
function Z3v(e, t) {
  return t.length === 0 ? -1 : e < 0 ? 0 : e >= t.length ? t.length - 1 : e;
}
function pUi(e, t, n) {
  const i = Y3v(e, t),
    r = Z3v(n, i);
  return {
    query: t,
    matches: i,
    currentIndex: r,
    decorations: Cxu(e, i, r)
  };
}
function Txu(e, t) {
  const n = t.matches[t.currentIndex];
  if (!n) return e;
  const i = Vg.create(e.doc, n.from, n.to);
  return e.setSelection(i).scrollIntoView();
}
function Exu(e) {
  return !!(e?.query && e.matches.length > 0);
}
function Q3v(e, t, n) {
  return {
    ...t,
    currentIndex: n,
    decorations: Cxu(e, t.matches, n)
  };
}
function Ixu(e, t, n, i) {
  const r = Q3v(e.doc, t, n);
  return e.setMeta(nhe, {
    nextState: r
  }), Txu(e, r), i?.(e), !0;
}
function J3v(e, t) {
  const n = e.getMeta(nhe);
  return n?.nextState ? n.nextState : e.docChanged && t.query ? pUi(e.doc, t.query, t.currentIndex) : t;
}
function eBv() {
  return new Db({
    key: nhe,
    state: {
      init: (e, t) => pUi(t.doc, "", -1),
      apply: (e, t) => J3v(e, t)
    },
    props: {
      decorations(e) {
        return nhe.getState(e)?.decorations;
      }
    }
  });
}
var xxu,
  Axu,
  mUi,
  oet,
  nhe,
  Rxu,
  J7s = W({
    "SearchPlugin.js"() {
      "use strict";

      I(), D_(), v1(), Pee(), fk(), JV(), xxu = "ui-rich-text-editor__search-result ui-6chtzl", Axu = "ui-rich-text-editor__search-result ui-rich-text-editor__search-result--current ui-13eqifn", mUi = /(?<!\\)\[([^\]]+)\]\(((?:[^()]|\([^)]*\))+)\)/g, oet = {
        query: "",
        total: 0,
        currentIndex: -1,
        current: 0
      }, nhe = new Xy("richTextSearch"), Rxu = SS.create({
        name: "richTextSearch",
        addProseMirrorPlugins() {
          return [eBv()];
        },
        addCommands() {
          return {
            setRichTextSearchQuery: e => ({
              tr: t,
              dispatch: n
            }) => {
              const i = pUi(t.doc, e, 0);
              return t.setMeta(nhe, {
                nextState: i
              }), Txu(t, i), n?.(t), !0;
            },
            selectNextRichTextSearchResult: () => ({
              state: e,
              tr: t,
              dispatch: n
            }) => {
              const i = nhe.getState(e);
              if (!Exu(i)) return !1;
              const r = (i.currentIndex + 1) % i.matches.length;
              return Ixu(t, i, r, n);
            },
            selectPreviousRichTextSearchResult: () => ({
              state: e,
              tr: t,
              dispatch: n
            }) => {
              const i = nhe.getState(e);
              if (!Exu(i)) return !1;
              const r = (i.currentIndex - 1 + i.matches.length) % i.matches.length;
              return Ixu(t, i, r, n);
            },
            clearRichTextSearchQuery: () => ({
              tr: e,
              dispatch: t
            }) => {
              const n = pUi(e.doc, "", -1);
              return e.setMeta(nhe, {
                nextState: n
              }), t?.(e), !0;
            }
          };
        }
      });
    }
  });
import { jsx as WMn, jsxs as Mxu, Fragment as tBv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nBv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as iBv } from "./react-runtime/react/esm-index-production.js";
function rBv(e) {
  const t = nBv(23),
    {
      children: n,
      title: i,
      showExpandButton: r,
      enableZoom: s,
      enablePan: o
    } = e,
    a = r === void 0 ? !0 : r,
    c = s === void 0 ? !0 : s,
    l = o === void 0 ? !0 : o,
    [u, h] = iBv(!1);
  let p;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = qr({
    rootClass: "ui-expandable-node",
    stylexStyles: f2f()
  }), t[0] = p) : p = t[0];
  const g = p;
  let f;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = Pn(v2f()), t[1] = f) : f = t[1];
  const v = f;
  let b;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (b = qr({
    rootClass: "ui-expandable-node__modal",
    stylexStyles: XGl()
  }), t[2] = b) : b = t[2];
  const y = b;
  let w;
  t[3] !== n ? (w = WMn("div", {
    className: "ui-expandable-node__content",
    children: n
  }), t[3] = n, t[4] = w) : w = t[4];
  let E;
  t[5] !== a ? (E = a && WMn("div", {
    className: v.className,
    contentEditable: !1,
    style: v.style,
    children: WMn(rp, {
      icon: "arrows-expand",
      size: "sm",
      "aria-label": "Expand to fullscreen",
      onClick: () => h(!0)
    })
  }), t[5] = a, t[6] = E) : E = t[6];
  let x;
  t[7] !== w || t[8] !== E ? (x = Mxu("div", {
    className: g.className,
    style: g.style,
    "data-expandable-node": !0,
    children: [w, E]
  }), t[7] = w, t[8] = E, t[9] = x) : x = t[9];
  const A = i ?? "Expanded view";
  let M;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (M = () => h(!1), t[10] = M) : M = t[10];
  let D;
  t[11] !== n || t[12] !== l || t[13] !== c || t[14] !== u ? (D = WMn(xMs, {
    isActive: u,
    enableZoom: c,
    enablePan: l,
    onClose: M,
    children: n
  }), t[11] = n, t[12] = l, t[13] = c, t[14] = u, t[15] = D) : D = t[15];
  let L;
  t[16] !== u || t[17] !== A || t[18] !== D ? (L = WMn(Ql, {
    open: u,
    onOpenChange: h,
    "aria-label": A,
    className: y.className,
    style: y.style,
    children: D
  }), t[16] = u, t[17] = A, t[18] = D, t[19] = L) : L = t[19];
  let O;
  return t[20] !== L || t[21] !== x ? (O = Mxu(tBv, {
    children: [x, L]
  }), t[20] = L, t[21] = x, t[22] = O) : O = t[22], O;
}
var sBv = W({
  "ExpandableNode.js"() {
    "use strict";

    I(), Ac(), kX(), pF(), AMs(), yh();
  }
});
function oBv() {
  return e$s.syntax;
}
function aBv() {
  return e$s.text;
}
function Dxu(e) {
  const t = [];
  return e.descendants((n, i) => {
    if (!n.isText || n.marks.some(o => o.type.name === "link") || n.marks.some(o => o.type.name === "code")) return;
    const r = n.text ?? "";
    gUi.lastIndex = 0;
    let s = gUi.exec(r);
    for (; s !== null;) {
      const [o, a, c] = s,
        l = i + s.index;
      t.push(rT.inline(l, l + 1, {
        class: t$s.className
      })), t.push(rT.inline(l + 1, l + 1 + a.length, {
        class: Lxu.className,
        "data-href": c,
        role: "link",
        tabindex: "0",
        title: c
      })), t.push(rT.inline(l + 1 + a.length, l + o.length, {
        class: t$s.className
      })), s = gUi.exec(r);
    }
    return !0;
  }), wx.create(e, t);
}
function Pxu(e = {}) {
  const {
    onLinkClick: t,
    onLinkContextMenu: n
  } = e;
  return {
    name: "linkDecorator",
    extensions: [Nxu.configure({
      onLinkClick: t,
      onLinkContextMenu: n
    })]
  };
}
var gUi,
  e$s,
  t$s,
  Lxu,
  Nxu,
  cBv = W({
    "LinkDecoratorPlugin.js"() {
      "use strict";

      I(), Ac(), D_(), v1(), Pee(), Bbt(), dxu(), yh(), JV(), fk(), gUi = /(?<!\\)\[([^\]]+)\]\(((?:[^()]|\([^)]*\))+)\)/g, e$s = {
        syntax: {
          kGuDYH: "ui-gxxoiu",
          kb6lSQ: "ui-12oo3zp",
          k33iCy: "ui-lshs6z",
          kzqmXN: "ui-nalus7",
          k1xSpc: "ui-t0psk2",
          $$css: !0
        },
        text: {
          kMwMTN: "ui-l1v4ol",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          kWkggS: "ui-aldt1e ui-1c20lli",
          kaIpWk: "ui-1e1y6u3",
          kLKAdn: "ui-1i05g3g",
          kpe85a: "ui-8iso2o",
          kGO01o: "ui-e2ooyr",
          kE3dHu: "ui-11h9tm7",
          k1ekBW: "ui-rrqi6i",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          kSiTet: "ui-1hc1fzr ui-ajdars",
          $$css: !0
        }
      }, t$s = Pn(oBv()), Lxu = qr({
        rootClass: "ui-link-decorator-text",
        stylexStyles: aBv()
      }), Nxu = SS.create({
        name: "linkDecorator",
        addOptions() {
          return {
            onLinkClick: void 0,
            onLinkContextMenu: void 0
          };
        },
        addProseMirrorPlugins() {
          const e = this.options,
            t = r => uUi(r)?.closest(".ui-link-decorator-text") ?? void 0,
            n = uxu({
              onLinkContextMenu: e.onLinkContextMenu,
              getHref: r => r.getAttribute("data-href") ?? void 0,
              getLinkElement: t
            }),
            i = r => {
              if (r.repeat || r.key !== "Enter") return !1;
              const s = t(r.target);
              if (!s) return !1;
              if (!e.onLinkClick) return r.preventDefault(), r.stopPropagation(), !0;
              const o = dde(s.getAttribute("data-href") ?? void 0);
              return r.preventDefault(), r.stopPropagation(), o && e.onLinkClick(o), !0;
            };
          return [new Db({
            key: new Xy("linkDecorator"),
            state: {
              init(r, {
                doc: s
              }) {
                return Dxu(s);
              },
              apply(r, s) {
                return r.docChanged ? Dxu(r.doc) : s;
              }
            },
            props: {
              decorations(r) {
                return this.getState(r);
              },
              handleClick(r, s, o) {
                const a = t(o.target);
                if (!a) return !1;
                const c = dde(a.getAttribute("data-href") ?? void 0);
                return c ? e.onLinkClick ? (o.preventDefault(), o.stopPropagation(), e.onLinkClick(c), !0) : !1 : (o.preventDefault(), o.stopPropagation(), !0);
              },
              handleDOMEvents: n
            },
            view(r) {
              const s = o => {
                i(o);
              };
              return r.dom.addEventListener("keydown", s, !0), {
                destroy: () => {
                  r.dom.removeEventListener("keydown", s, !0);
                }
              };
            }
          })];
        }
      });
    }
  });
function n$s() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
function Oxu(e) {
  aet = e;
}
function DR(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const i = {
    replace: (r, s) => {
      let o = typeof s == "string" ? s : s.source;
      return o = o.replace(ZX.caret, "$1"), n = n.replace(r, o), i;
    },
    getRegex: () => new RegExp(n, t)
  };
  return i;
}
function KPe(e, t) {
  if (t) {
    if (ZX.escapeTest.test(e)) return e.replace(ZX.escapeReplace, g$s);
  } else if (ZX.escapeTestNoEncode.test(e)) return e.replace(ZX.escapeReplaceNoEncode, g$s);
  return e;
}
function Fxu(e) {
  try {
    e = encodeURI(e).replace(ZX.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function Bxu(e, t) {
  const n = e.replace(ZX.findPipe, (s, o, a) => {
      let c = !1,
        l = o;
      for (; --l >= 0 && a[l] === "\\";) c = !c;
      return c ? "|" : " |";
    }),
    i = n.split(ZX.splitPipe);
  let r = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i.at(-1)?.trim() && i.pop(), t) if (i.length > t) i.splice(t);else for (; i.length < t;) i.push("");
  for (; r < i.length; r++) i[r] = i[r].trim().replace(ZX.slashPipe, "|");
  return i;
}
function GMn(e, t, n) {
  const i = e.length;
  if (i === 0) return "";
  let r = 0;
  for (; r < i;) {
    const s = e.charAt(i - r - 1);
    if (s === t && !n) r++;else if (s !== t && n) r++;else break;
  }
  return e.slice(0, i - r);
}
function lBv(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let n = 0;
  for (let i = 0; i < e.length; i++) if (e[i] === "\\") i++;else if (e[i] === t[0]) n++;else if (e[i] === t[1] && (n--, n < 0)) return i;
  return n > 0 ? -2 : -1;
}
function Uxu(e, t, n, i, r) {
  const s = t.href,
    o = t.title || null,
    a = e[1].replace(r.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  const c = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: s,
    title: o,
    text: a,
    tokens: i.inlineTokens(a)
  };
  return i.state.inLink = !1, c;
}
function uBv(e, t, n) {
  const i = e.match(n.other.indentCodeCompensation);
  if (i === null) return t;
  const r = i[1];
  return t.split(`
`).map(s => {
    const o = s.match(n.other.beginningSpace);
    if (o === null) return s;
    const [a] = o;
    return a.length >= r.length ? s.slice(r.length) : s;
  }).join(`
`);
}
function HD(e, t) {
  return cet.parse(e, t);
}