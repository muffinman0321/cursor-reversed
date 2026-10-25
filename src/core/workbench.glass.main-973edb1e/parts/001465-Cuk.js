function Cuk(t) {
  const e = wuk(12),
    {
      data: n
    } = t;
  let i;
  e[0] !== n.rows ? (i = n.rows.some(Euk), e[0] = n.rows, e[1] = i) : i = e[1];
  const r = i,
    s = Math.max(...n.rows.map(Tuk)) > 2 ? 48 : 18,
    o = r ? `${s}px minmax(0, 1fr) fit-content(40%)` : "minmax(0, 1fr) fit-content(40%)";
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = yn(not.column), e[2] = a) : a = e[2];
  let l;
  if (e[3] !== n.rows || e[4] !== r || e[5] !== o) {
    let u;
    e[7] !== r || e[8] !== o ? (u = (d, h) => YKr("div", {
      ...yn(ZSi.grid(o), ZSi.hairlineRow),
      children: [r && XKr("span", {
        ...yn(Pp.body1, Pp.regular, Pp.tabular, Pp.inkTertiary),
        children: d.lead
      }), YKr("div", {
        className: "ui-euugli",
        children: [YKr("p", {
          ...yn(not.reset, Pp.body1, Pp.regular, Pp.ink),
          children: [d.title, d.status && YKr("span", {
            ...yn(Pp.medium, d.status.tone && rBa[d.status.tone] ? Pp.tone(rBa[d.status.tone]) : Pp.inkTertiary),
            children: [" ", "\xB7 ", d.status.label]
          })]
        }), d.detail && XKr("p", {
          ...yn(not.reset, ZSi.rowDetail, Pp.body1, Pp.regular, Pp.inkSecondary),
          children: d.detail
        })]
      }), XKr("span", {
        ...yn(Pp.label, Pp.regular, Pp.right, Pp.inkTertiary, ZSi.rowMeta),
        children: d.meta
      })]
    }, `${d.title}-${h}`), e[7] = r, e[8] = o, e[9] = u) : u = e[9], l = n.rows.map(u), e[3] = n.rows, e[4] = r, e[5] = o, e[6] = l;
  } else l = e[6];
  let c;
  return e[10] !== l ? (c = XKr("div", {
    ...a,
    "data-document-block": "rows",
    children: l
  }), e[10] = l, e[11] = c) : c = e[11], c;
}
function Tuk(t) {
  return t.lead?.length ?? 0;
}
function Euk(t) {
  return t.lead;
}
var Sqp,
  ZSi,
  kqp,
  wqp,
  Iuk = L({
    "rows.js"() {
      "use strict";

      E(), Za(), qSi(), Sqp = {
        k1xSpc: "ui-rvj5dj",
        $$css: !0
      }, ZSi = {
        grid: t => [Sqp, {
          kumcoG: t != null ? "ui-qketvx" : t,
          $$css: !0
        }, {
          "--x-gridTemplateColumns": t ?? void 0
        }],
        hairlineRow: {
          k1C7PZ: "ui-tqikln",
          kEafiO: "ui-t8cgyo",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-nhgcku",
          k8WAf4: "ui-p59q4u",
          $$css: !0
        },
        rowMeta: {
          kLKAdn: "ui-1nn3v0j",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        },
        rowDetail: {
          keoZOQ: "ui-r9ek0c",
          $$css: !0
        }
      }, kqp = t => d$(t) && SP(t.title) && Qne(t.lead, SP) && Qne(t.detail, SP) && Qne(t.meta, SP) && (t.status === void 0 || d$(t.status) && SP(t.status.label)), wqp = t => d$(t) && Kwe(t.rows, kqp);
    }
  });
function xuk() {
  return {
    rows: tot(wqp, Cuk),
    bars: tot(VGp, Xck),
    stacked: tot(YGp, Zck),
    columns: tot(QGp, iuk),
    line: tot(JGp, suk),
    pie: tot(nqp, auk),
    day: tot(pqp, fuk),
    video: tot(gqp, _uk),
    links: tot(bqp, Suk)
  };
}
var Cqp,
  Auk = L({
    "documentBlocks.js"() {
      "use strict";

      E(), duk(), guk(), kuk(), Iuk(), qSi(), Cqp = ["rows", "bars", "stacked", "columns", "line", "pie", "day", "video", "links"];
    }
  });
import { jsx as JSi, jsxs as Tqp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ruk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Puk, useState as Muk } from "./react-runtime/react/esm-index-production.js";
function Duk(t) {
  const e = (t ?? "").trim(),
    n = e.search(/\s/);
  return n < 0 ? {
    kind: e,
    meta: ""
  } : {
    kind: e.slice(0, n),
    meta: e.slice(n).trim()
  };
}
function Eqp(t, e) {
  const n = t.schema.nodes.codeBlock;
  if (!n) return [];
  const i = [];
  return t.doc.descendants((r, s) => {
    if (r.type !== n) return;
    const {
      kind: o,
      meta: a
    } = Duk(r.attrs.language);
    o in e && i.push({
      pos: s,
      node: r,
      kind: o,
      meta: a
    });
  }), i;
}
function Iqp(t, e, n) {
  const i = n.schema.nodes.dataFence;
  for (let r = e.length - 1; r >= 0; r--) {
    const {
        pos: s,
        node: o,
        kind: a,
        meta: l
      } = e[r],
      c = i.create({
        kind: a,
        meta: l
      }, o.content.size > 0 ? o.content : void 0);
    t.replaceWith(s, s + o.nodeSize, c);
  }
  return t;
}
function Nuk(t) {
  return !t;
}
var xqp,
  aBa,
  Aqp = L({
    "DataFenceNode.js"() {
      "use strict";

      E(), Dy(), wE(), U0e(), R0(), xqp = Puk(function (e) {
        const n = Ruk(18),
          {
            node: i,
            editor: r,
            extension: s
          } = e,
          {
            renderers: o,
            showSourceToggle: a
          } = s.options,
          l = String(i.attrs.kind ?? ""),
          c = String(i.attrs.meta ?? ""),
          u = i.textContent,
          d = r.isEditable,
          [h, p] = Muk(!1),
          f = o[l];
        let g;
        n[0] !== f || n[1] !== d || n[2] !== l || n[3] !== c || n[4] !== u ? (g = JSi("div", {
          contentEditable: !1,
          className: "ui-euugli",
          children: f ? JSi(f, {
            kind: l,
            meta: c,
            source: u,
            editable: d
          }) : Tqp("span", {
            className: "ui-4b2ntj ui-1j6dyjg ui-1d3mw78",
            children: ["No renderer for `", l, "`"]
          })
        }), n[0] = f, n[1] = d, n[2] = l, n[3] = c, n[4] = u, n[5] = g) : g = n[5];
        let _;
        n[6] !== d || n[7] !== h || n[8] !== a ? (_ = a ? JSi("div", {
          contentEditable: !1,
          className: "ui-78zum5 ui-13a6bvl ui-1gslohp",
          children: JSi("button", {
            type: "button",
            "aria-expanded": h,
            onClick: () => p(Nuk),
            className: "ui-jyslct ui-c342km ui-jbqb8w ui-4b2ntj ui-jb2p0i ui-1j6dyjg ui-1d3mw78 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1ypdohk ui-7gh5u8",
            children: h ? "Hide data" : d ? "Edit data" : "Show data"
          })
        }) : null, n[6] = d, n[7] = h, n[8] = a, n[9] = _) : _ = n[9];
        let b;
        n[10] === Symbol.for("react.memo_cache_sentinel") ? (b = {
          0: {
            className: "ui-1s85apg"
          },
          1: {
            className: "ui-1lliihq ui-1xmf6yo ui-hayvgc ui-tfojpt ui-1evy7pa ui-126k92a ui-1001c07 ui-15ne75x ui-19uwr1l ui-pd0smn ui-1lnot31 ui-15bsgld"
          }
        }, n[10] = b) : b = n[10];
        const y = b[!!h << 0];
        let S;
        n[11] !== y ? (S = JSi(Hdi, {
          ...y
        }), n[11] = y, n[12] = S) : S = n[12];
        let k;
        return n[13] !== l || n[14] !== g || n[15] !== _ || n[16] !== S ? (k = Tqp(Tit, {
          "data-rte-prose-boundary": "",
          "data-data-fence": l,
          className: "ui-1n2onr6 ui-12oomfp ui-olhukv",
          children: [g, _, S]
        }), n[13] = l, n[14] = g, n[15] = _, n[16] = S, n[17] = k) : k = n[17], k;
      }), aBa = B6.create({
        name: "dataFence",
        group: "block",
        content: "text*",
        inline: !1,
        code: !0,
        marks: "",
        atom: !1,
        defining: !0,
        addOptions() {
          return {
            HTMLAttributes: {},
            renderers: {},
            showSourceToggle: !0
          };
        },
        addAttributes() {
          return {
            kind: {
              default: "",
              parseHTML: t => t.getAttribute("data-fence-kind") ?? "",
              renderHTML: t => ({
                "data-fence-kind": t.kind
              })
            },
            meta: {
              default: "",
              parseHTML: t => t.getAttribute("data-fence-meta") ?? "",
              renderHTML: t => ({
                "data-fence-meta": t.meta
              })
            }
          };
        },
        renderMarkdown(t) {
          const e = t.content?.map(r => r.type === "text" ? r.text : "").join("") ?? "",
            n = t.attrs ?? {};
          return `\`\`\`${[n.kind ?? "", n.meta ?? ""].filter(Boolean).join(" ")}
${e}
\`\`\``;
        },
        parseHTML() {
          return [{
            tag: "pre[data-fence-kind]",
            preserveWhitespace: "full"
          }];
        },
        renderHTML({
          HTMLAttributes: t
        }) {
          return ["pre", UT(this.options.HTMLAttributes, t, {
            "data-type": "data-fence"
          }), ["code", {}, 0]];
        },
        addNodeView() {
          return LSt(xqp, {
            ignoreMutation: () => !0
          });
        },
        onCreate() {
          const {
              state: t
            } = this.editor,
            e = Eqp(t, this.options.renderers);
          e.length !== 0 && this.editor.view.dispatch(Iqp(t.tr, e, t));
        },
        addProseMirrorPlugins() {
          const t = this.options.renderers;
          return [new J1({
            key: new lk("dataFenceTransform"),
            appendTransaction(e, n, i) {
              if (!e.some(s => s.docChanged)) return null;
              const r = Eqp(i, t);
              return r.length === 0 ? null : Iqp(i.tr, r, i);
            }
          })];
        }
      });
    }
  });
function Luk(t) {
  return {
    name: "dataFence",
    extensions: [aBa.configure({
      renderers: t.renderers,
      showSourceToggle: t.showSourceToggle ?? !0
    })]
  };
}
var Ouk = L({
  "index.js"() {
    "use strict";

    E(), Aqp();
  }
});
function Fuk(t) {
  const e = [];
  let n = 0;
  ZKr.lastIndex = 0;
  let i = ZKr.exec(t);
  for (; i !== null;) {
    const [r, s] = i;
    i.index > n && e.push({
      text: t.slice(n, i.index),
      startOffset: n
    }), e.push({
      text: s,
      startOffset: i.index + 1
    }), n = i.index + r.length, i = ZKr.exec(t);
  }
  return n < t.length && e.push({
    text: t.slice(n),
    startOffset: n
  }), e;
}
function Rqp(t, e, n, i) {
  const r = e.toLowerCase();
  let s = 0;
  for (;;) {
    const o = r.indexOf(i, s);
    if (o === -1) break;
    t.push({
      from: n + o,
      to: n + o + i.length
    }), s = o + 1;
  }
}
function Buk(t, e) {
  if (!e) return [];
  const n = [],
    i = e.toLowerCase();
  return t.descendants((r, s) => {
    if (!(!r.isText || !r.text)) {
      if (!r.text.includes("[") || !r.text.includes("](")) {
        Rqp(n, r.text, s, i);
        return;
      }
      for (const o of Fuk(r.text)) Rqp(n, o.text, s + o.startOffset, i);
    }
  }), n;
}
function eki(t) {
  const e = Ywe.getState(t);
  if (!e || !e.query) return kFe;
  const n = e.matches.length;
  return {
    query: e.query,
    total: n,
    currentIndex: e.currentIndex,
    current: n > 0 ? e.currentIndex + 1 : 0
  };
}
function Uuk(t, e) {
  const n = eki(t);
  return n.query === e ? n : {
    ...kFe,
    query: e
  };
}
function Pqp(t, e, n) {
  return mM.create(t, e.map((i, r) => kA.inline(i.from, i.to, {
    class: r === n ? Oqp : Lqp
  })));
}
function juk(t, e) {
  return e.length === 0 ? -1 : t < 0 ? 0 : t >= e.length ? e.length - 1 : t;
}
function QKr(t, e, n) {
  const i = Buk(t, e),
    r = juk(n, i);
  return {
    query: e,
    matches: i,
    currentIndex: r,
    decorations: Pqp(t, i, r)
  };
}
function Mqp(t, e) {
  const n = e.matches[e.currentIndex];
  if (!n) return t;
  const i = r_.create(t.doc, n.from, n.to);
  return t.setSelection(i).scrollIntoView();
}
function Dqp(t) {
  return !!(t?.query && t.matches.length > 0);
}
function $uk(t, e, n) {
  return {
    ...e,
    currentIndex: n,
    decorations: Pqp(t, e.matches, n)
  };
}
function Nqp(t, e, n, i) {
  const r = $uk(t.doc, e, n);
  return t.setMeta(Ywe, {
    nextState: r
  }), Mqp(t, r), i?.(t), !0;
}
function Huk(t, e) {
  const n = t.getMeta(Ywe);
  return n?.nextState ? n.nextState : t.docChanged && e.query ? QKr(t.doc, e.query, e.currentIndex) : e;
}
function Wuk() {
  return new J1({
    key: Ywe,
    state: {
      init: (t, e) => QKr(e.doc, "", -1),
      apply: (t, e) => Huk(t, e)
    },
    props: {
      decorations(t) {
        return Ywe.getState(t)?.decorations;
      }
    }
  });
}
var Lqp,
  Oqp,
  ZKr,
  kFe,
  Ywe,
  lBa,
  JKr = L({
    "SearchPlugin.js"() {
      "use strict";

      E(), Dy(), wE(), She(), R0(), pne(), Lqp = "ui-rich-text-editor__search-result ui-6chtzl", Oqp = "ui-rich-text-editor__search-result ui-rich-text-editor__search-result--current ui-13eqifn", ZKr = /(?<!\\)\[([^\]]+)\]\(((?:[^()]|\([^)]*\))+)\)/g, kFe = {
        query: "",
        total: 0,
        currentIndex: -1,
        current: 0
      }, Ywe = new lk("richTextSearch"), lBa = P0.create({
        name: "richTextSearch",
        addProseMirrorPlugins() {
          return [Wuk()];
        },
        addCommands() {
          return {
            setRichTextSearchQuery: t => ({
              tr: e,
              dispatch: n
            }) => {
              const i = QKr(e.doc, t, 0);
              return e.setMeta(Ywe, {
                nextState: i
              }), Mqp(e, i), n?.(e), !0;
            },
            selectNextRichTextSearchResult: () => ({
              state: t,
              tr: e,
              dispatch: n
            }) => {
              const i = Ywe.getState(t);
              if (!Dqp(i)) return !1;
              const r = (i.currentIndex + 1) % i.matches.length;
              return Nqp(e, i, r, n);
            },
            selectPreviousRichTextSearchResult: () => ({
              state: t,
              tr: e,
              dispatch: n
            }) => {
              const i = Ywe.getState(t);
              if (!Dqp(i)) return !1;
              const r = (i.currentIndex - 1 + i.matches.length) % i.matches.length;
              return Nqp(e, i, r, n);
            },
            clearRichTextSearchQuery: () => ({
              tr: t,
              dispatch: e
            }) => {
              const n = QKr(t.doc, "", -1);
              return t.setMeta(Ywe, {
                nextState: n
              }), e?.(t), !0;
            }
          };
        }
      });
    }
  });
import { jsx as tki, jsxs as Fqp, Fragment as Guk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as quk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as zuk } from "./react-runtime/react/esm-index-production.js";
function Bqp(t) {
  const e = quk(23),
    {
      children: n,
      title: i,
      showExpandButton: r,
      enableZoom: s,
      enablePan: o
    } = t,
    a = r === void 0 ? !0 : r,
    l = s === void 0 ? !0 : s,
    c = o === void 0 ? !0 : o,
    [u, d] = zuk(!1);
  let h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = yr({
    rootClass: "ui-expandable-node",
    stylexStyles: Mz1()
  }), e[0] = h) : h = e[0];
  const p = h;
  let f;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = yn(Dz1()), e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = yr({
    rootClass: "ui-expandable-node__modal",
    stylexStyles: PKh()
  }), e[2] = _) : _ = e[2];
  const b = _;
  let y;
  e[3] !== n ? (y = tki("div", {
    className: "ui-expandable-node__content",
    children: n
  }), e[3] = n, e[4] = y) : y = e[4];
  let S;
  e[5] !== a ? (S = a && tki("div", {
    className: g.className,
    contentEditable: !1,
    style: g.style,
    children: tki(co, {
      icon: "arrows-expand",
      size: "sm",
      "aria-label": "Expand to fullscreen",
      onClick: () => d(!0)
    })
  }), e[5] = a, e[6] = S) : S = e[6];
  let k;
  e[7] !== y || e[8] !== S ? (k = Fqp("div", {
    className: p.className,
    style: p.style,
    "data-expandable-node": !0,
    children: [y, S]
  }), e[7] = y, e[8] = S, e[9] = k) : k = e[9];
  const w = i ?? "Expanded view";
  let T;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (T = () => d(!1), e[10] = T) : T = e[10];
  let I;
  e[11] !== n || e[12] !== c || e[13] !== l || e[14] !== u ? (I = tki(v9r, {
    isActive: u,
    enableZoom: l,
    enablePan: c,
    onClose: T,
    children: n
  }), e[11] = n, e[12] = c, e[13] = l, e[14] = u, e[15] = I) : I = e[15];
  let A;
  e[16] !== u || e[17] !== w || e[18] !== I ? (A = tki(xr, {
    open: u,
    onOpenChange: d,
    "aria-label": w,
    className: b.className,
    style: b.style,
    children: I
  }), e[16] = u, e[17] = w, e[18] = I, e[19] = A) : A = e[19];
  let P;
  return e[20] !== A || e[21] !== k ? (P = Fqp(Guk, {
    children: [k, A]
  }), e[20] = A, e[21] = k, e[22] = P) : P = e[22], P;
}
var Uqp = L({
  "ExpandableNode.js"() {
    "use strict";

    E(), Za(), HZ(), nL(), R1a(), Zu();
  }
});
function Vuk() {
  return cBa.syntax;
}
function Kuk() {
  return cBa.text;
}
function jqp(t) {
  const e = [];
  return t.descendants((n, i) => {
    if (!n.isText || n.marks.some(o => o.type.name === "link") || n.marks.some(o => o.type.name === "code")) return;
    const r = n.text ?? "";
    tYr.lastIndex = 0;
    let s = tYr.exec(r);
    for (; s !== null;) {
      const [o, a, l] = s,
        c = i + s.index;
      e.push(kA.inline(c, c + 1, {
        class: uBa.className
      })), e.push(kA.inline(c + 1, c + 1 + a.length, {
        class: $qp.className,
        "data-href": l,
        role: "link",
        tabindex: "0",
        title: l
      })), e.push(kA.inline(c + 1 + a.length, c + o.length, {
        class: uBa.className
      })), s = tYr.exec(r);
    }
    return !0;
  }), mM.create(t, e);
}
function eYr(t = {}) {
  const {
    onLinkClick: e,
    onLinkContextMenu: n
  } = t;
  return {
    name: "linkDecorator",
    extensions: [Hqp.configure({
      onLinkClick: e,
      onLinkContextMenu: n
    })]
  };
}
var tYr,
  cBa,
  uBa,
  $qp,
  Hqp,
  Yuk = L({
    "LinkDecoratorPlugin.js"() {
      "use strict";

      E(), Za(), Dy(), wE(), She(), Mkt(), _Gp(), Zu(), pne(), R0(), tYr = /(?<!\\)\[([^\]]+)\]\(((?:[^()]|\([^)]*\))+)\)/g, cBa = {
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
      }, uBa = yn(Vuk()), $qp = yr({
        rootClass: "ui-link-decorator-text",
        stylexStyles: Kuk()
      }), Hqp = P0.create({
        name: "linkDecorator",
        addOptions() {
          return {
            onLinkClick: void 0,
            onLinkContextMenu: void 0
          };
        },
        addProseMirrorPlugins() {
          const t = this.options,
            e = r => FKr(r)?.closest(".ui-link-decorator-text") ?? void 0,
            n = vGp({
              onLinkContextMenu: t.onLinkContextMenu,
              getHref: r => r.getAttribute("data-href") ?? void 0,
              getLinkElement: e
            }),
            i = r => {
              if (r.repeat || r.key !== "Enter") return !1;
              const s = e(r.target);
              if (!s) return !1;
              if (!t.onLinkClick) return r.preventDefault(), r.stopPropagation(), !0;
              const o = Qoe(s.getAttribute("data-href") ?? void 0);
              return r.preventDefault(), r.stopPropagation(), o && t.onLinkClick(o), !0;
            };
          return [new J1({
            key: new lk("linkDecorator"),
            state: {
              init(r, {
                doc: s
              }) {
                return jqp(s);
              },
              apply(r, s) {
                return r.docChanged ? jqp(r.doc) : s;
              }
            },
            props: {
              decorations(r) {
                return this.getState(r);
              },
              handleClick(r, s, o) {
                const a = e(o.target);
                if (!a) return !1;
                const l = Qoe(a.getAttribute("data-href") ?? void 0);
                return l ? t.onLinkClick ? (o.preventDefault(), o.stopPropagation(), t.onLinkClick(l), !0) : !1 : (o.preventDefault(), o.stopPropagation(), !0);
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
function dBa() {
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
function Wqp(t) {
  tCt = t;
}
function iN(t, e = "") {
  let n = typeof t == "string" ? t : t.source;
  const i = {
    replace: (r, s) => {
      let o = typeof s == "string" ? s : s.source;
      return o = o.replace(Mae.caret, "$1"), n = n.replace(r, o), i;
    },
    getRegex: () => new RegExp(n, e)
  };
  return i;
}
function JGe(t, e) {
  if (e) {
    if (Mae.escapeTest.test(t)) return t.replace(Mae.escapeReplace, CBa);
  } else if (Mae.escapeTestNoEncode.test(t)) return t.replace(Mae.escapeReplaceNoEncode, CBa);
  return t;
}
function Gqp(t) {
  try {
    t = encodeURI(t).replace(Mae.percentDecode, "%");
  } catch {
    return null;
  }
  return t;
}
function qqp(t, e) {
  const n = t.replace(Mae.findPipe, (s, o, a) => {
      let l = !1,
        c = o;
      for (; --c >= 0 && a[c] === "\\";) l = !l;
      return l ? "|" : " |";
    }),
    i = n.split(Mae.splitPipe);
  let r = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i.at(-1)?.trim() && i.pop(), e) if (i.length > e) i.splice(e);else for (; i.length < e;) i.push("");
  for (; r < i.length; r++) i[r] = i[r].trim().replace(Mae.slashPipe, "|");
  return i;
}
function nki(t, e, n) {
  const i = t.length;
  if (i === 0) return "";
  let r = 0;
  for (; r < i;) {
    const s = t.charAt(i - r - 1);
    if (s === e && !n) r++;else if (s !== e && n) r++;else break;
  }
  return t.slice(0, i - r);
}
function Xuk(t, e) {
  if (t.indexOf(e[1]) === -1) return -1;
  let n = 0;
  for (let i = 0; i < t.length; i++) if (t[i] === "\\") i++;else if (t[i] === e[0]) n++;else if (t[i] === e[1] && (n--, n < 0)) return i;
  return n > 0 ? -2 : -1;
}
function zqp(t, e, n, i, r) {
  const s = e.href,
    o = e.title || null,
    a = t[1].replace(r.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  const l = {
    type: t[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: s,
    title: o,
    text: a,
    tokens: i.inlineTokens(a)
  };
  return i.state.inLink = !1, l;
}
function Quk(t, e, n) {
  const i = t.match(n.other.indentCodeCompensation);
  if (i === null) return e;
  const r = i[1];
  return e.split(`
`).map(s => {
    const o = s.match(n.other.beginningSpace);
    if (o === null) return s;
    const [a] = o;
    return a.length >= r.length ? s.slice(r.length) : s;
  }).join(`
`);
}
function TO(t, e) {
  return nCt.parse(t, e);
}