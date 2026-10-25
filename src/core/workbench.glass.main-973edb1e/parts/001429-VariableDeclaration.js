var P3p,
  xwt,
  M3p,
  D3p,
  zyi,
  Vyi = L({
    "CommandChipPlugin.js"() {
      "use strict";

      E(), Za(), Dy(), Asa(), wE(), She(), S_i(), nOa(), pHS(), ist(), Dst(), Pqr(), R0(), pne(), xsa(), P3p = "ui-prompt-input-command-chip--selected", xwt = new lk("commandChipFocus"), M3p = "Search or Paste Link", D3p = new Set(["glass-action-add-plugin"]), zyi = B6.create({
        name: Ghe,
        group: "inline",
        inline: !0,
        atom: !0,
        marks: "",
        selectable: !0,
        draggable: !1,
        addStorage() {
          return {
            onCommandChipClick: void 0
          };
        },
        addNodeView() {
          return hHS();
        },
        addAttributes() {
          return {
            id: {
              default: null,
              parseHTML: t => t.getAttribute("data-command-id"),
              renderHTML: t => ({
                "data-command-id": t.id
              })
            },
            name: {
              default: null,
              parseHTML: t => t.getAttribute("data-command-name"),
              renderHTML: t => ({
                "data-command-name": t.name
              })
            },
            content: {
              default: "",
              parseHTML: t => t.getAttribute("data-command-content"),
              renderHTML: t => ({
                "data-command-content": t.content
              })
            },
            type: {
              default: null,
              parseHTML: t => t.getAttribute("data-command-type"),
              renderHTML: t => t.type ? {
                "data-command-type": t.type
              } : {}
            },
            slashSubject: {
              default: null,
              rendered: !1,
              parseHTML: () => null
            },
            description: {
              default: "",
              parseHTML: t => t.getAttribute("data-command-description"),
              renderHTML: t => t.description ? {
                "data-command-description": t.description
              } : {}
            },
            tooltipPath: {
              default: "",
              parseHTML: t => t.getAttribute("data-command-tooltip-path"),
              renderHTML: t => t.tooltipPath ? {
                "data-command-tooltip-path": t.tooltipPath
              } : {}
            },
            authorshipLabel: {
              default: "",
              parseHTML: t => t.getAttribute("data-command-authorship-label"),
              renderHTML: t => t.authorshipLabel ? {
                "data-command-authorship-label": t.authorshipLabel
              } : {}
            },
            sourceUri: {
              default: null,
              parseHTML: t => t.getAttribute("data-command-source-uri"),
              renderHTML: t => t.sourceUri ? {
                "data-command-source-uri": t.sourceUri
              } : {}
            },
            displayName: {
              default: null,
              rendered: !1,
              parseHTML: () => null
            },
            badgeAppearance: {
              default: null,
              rendered: !1,
              parseHTML: () => null
            }
          };
        },
        parseHTML() {
          return [{
            tag: 'span[data-type="command"]'
          }];
        },
        renderHTML({
          node: t,
          HTMLAttributes: e
        }) {
          return ["span", UT({
            "data-type": "command",
            class: "ui-prompt-input-command-chip"
          }, e), cAa(t.attrs)];
        },
        renderText({
          node: t
        }) {
          return Z0n(t.attrs.name ?? "");
        },
        addCommands() {
          return {
            insertCommand: t => ({
              commands: e
            }) => e.insertContent({
              type: this.name,
              attrs: t
            })
          };
        },
        addProseMirrorPlugins() {
          return [new J1({
            appendTransaction: (t, e, n) => {
              if (!t.some(s => s.docChanged)) return null;
              const i = [];
              if (n.doc.descendants((s, o) => {
                s.type.name === Ghe && s.childCount > 0 && i.push({
                  pos: o,
                  node: s
                });
              }), i.length === 0) return null;
              const r = n.tr;
              for (const {
                pos: s,
                node: o
              } of i.reverse()) r.replaceWith(s, s + o.nodeSize, o.type.create(o.attrs));
              return r;
            }
          }), new J1({
            key: xwt,
            state: {
              init: () => !1,
              apply(t, e) {
                const n = t.getMeta(xwt);
                return typeof n == "boolean" ? n : e;
              }
            },
            props: {
              handleDOMEvents: {
                focus(t) {
                  return xwt.getState(t.state) !== !0 && t.dispatch(t.state.tr.setMeta(xwt, !0)), !1;
                },
                blur(t) {
                  return xwt.getState(t.state) !== !1 && t.dispatch(t.state.tr.setMeta(xwt, !1)), !1;
                }
              },
              decorations: t => {
                const {
                    doc: e,
                    selection: n
                  } = t,
                  i = [],
                  r = xwt.getState(t) === !0;
                return e.descendants((s, o) => {
                  if (s.type.name !== this.name || (r && !n.empty && n.from < o + s.nodeSize && n.to > o && i.push(kA.node(o, o + s.nodeSize, {
                    class: P3p
                  })), !D3p.has(String(s.attrs.id ?? "")))) return;
                  const a = o + s.nodeSize,
                    l = e.textBetween(a, e.content.size, `
`, d => d.type.name === Ghe ? Z0n(d.attrs.name ?? "") : "");
                  if (l.trim().length > 0) return;
                  const c = l.match(/^\s*/)?.[0]?.length ?? 0,
                    u = a + c;
                  i.push(kA.widget(u, () => {
                    const d = document.createElement("span");
                    return d.className = ["ui-prompt-input-command-chip__search-placeholder", yn(hGe.searchPlaceholder).className].filter(Boolean).join(" "), d.textContent = M3p, d.setAttribute("aria-hidden", "true"), d.contentEditable = "false", d;
                  }, {
                    side: 1,
                    ignoreSelection: !0
                  }));
                }), i.length === 0 ? null : mM.create(e, i);
              }
            }
          })];
        }
      });
    }
  });
function zHS(t) {
  if (typeof t != "object" || t === null || !("key" in t)) return;
  const e = Reflect.get(t, "key");
  return typeof e == "string" ? e : void 0;
}
function VHS(t) {
  const e = t.state.plugins,
    n = e.find(r => zHS(r.spec.key)?.startsWith("history$"));
  if (!n) return;
  const i = t.state.reconfigure({
    plugins: e.filter(r => r !== n)
  });
  t.view.updateState(i.reconfigure({
    plugins: e
  }));
}
function Yhe(t, e, n = {}) {
  const {
      caret: i,
      ...r
    } = n,
    s = t.chain().setContent(e, r).command(({
      tr: o
    }) => {
      const a = i === void 0 ? void 0 : Math.max(0, Math.min(i, o.doc.content.size));
      return o.setSelection(a === void 0 ? kS.atEnd(o.doc) : kS.near(o.doc.resolve(a))), !0;
    }).setMeta("addToHistory", !1).run();
  return s && VHS(t), s;
}
function lOa(t, e, n = {}) {
  t.view.dispatch(NGe(t.state.tr));
  const i = t.commands.setContent(e, n);
  return i && t.view.dispatch(NGe(t.state.tr)), i;
}
var Kyi,
  N3p = L({
    "hydratePromptInputContent.js"() {
      "use strict";

      E(), Twt(), wE(), R0(), Cwt(), Kyi = {
        type: "doc",
        content: [{
          type: "paragraph"
        }]
      };
    }
  });
function cOa(t) {
  return t.top + t.height / 2;
}
function KHS(t, e) {
  const n = t.midYSum / t.count,
    i = Math.max(t.maxHeight, e.height) / 2;
  return Math.abs(cOa(e) - n) < i;
}
function YHS(t, e) {
  if (t.height >= e) return t;
  const n = t.top + t.height / 2;
  return {
    ...t,
    top: n - e / 2,
    height: e
  };
}
function uOa(t) {
  return t.top + t.height;
}
function XHS(t) {
  const e = [...t].sort((r, s) => r - s),
    n = Math.floor(e.length / 2),
    i = e[n];
  return e.length % 2 === 1 ? i : (e[n - 1] + i) / 2;
}
function QHS(t) {
  const e = [...t].sort((h, p) => h.top - p.top),
    n = e.length - 1,
    i = e.slice(0, n).map((h, p) => (uOa(h) + e[p + 1].top) / 2),
    r = e.slice(0, n).map((h, p) => (e[p + 1].top - uOa(h)) / 2),
    s = Math.max(0, XHS(r));
  let o = e[0].top - s,
    a = uOa(e[n]) + s;
  const l = e.reduce((h, p) => h + p.height, 0),
    c = l - (a - o);
  c > 0 && (o -= c / 2, a += c / 2);
  const u = [o];
  let d = l;
  for (let h = 0; h < n; h++) {
    const p = e[h];
    d -= p.height;
    const f = u[h] + p.height,
      g = a - d;
    u.push(Math.min(Math.max(i[h], f), g));
  }
  return u.push(a), e.map((h, p) => ({
    ...h,
    top: u[p],
    height: u[p + 1] - u[p]
  }));
}
function ZHS(t, e = {}) {
  const n = Array.from(t).filter(d => d.width > 0 && d.height > 0),
    i = (e.blankLineStubs ?? []).filter(d => d.height > 0).map(d => ({
      left: d.left,
      top: d.top,
      right: d.left + dOa,
      bottom: d.top + d.height,
      width: dOa,
      height: d.height
    })),
    r = [...n, ...i];
  if (r.length === 0) return [];
  const s = [...r].sort((d, h) => d.top - h.top || d.left - h.left);
  let o = 0;
  for (const d of s) o = Math.max(o, d.height);
  const a = [];
  let l = 0;
  for (const d of s) {
    const h = d.top - o / 2;
    for (; l < a.length && a[l].midYSum / a[l].count <= h;) l++;
    let p;
    for (let f = l; f < a.length; f++) {
      const g = a[f];
      if (KHS(g, d)) {
        p = g;
        break;
      }
    }
    p ? (p.count++, p.midYSum += cOa(d), p.maxHeight = Math.max(p.maxHeight, d.height), p.left = Math.min(p.left, d.left), p.right = Math.max(p.right, d.right), p.top = Math.min(p.top, d.top), p.bottom = Math.max(p.bottom, d.bottom)) : a.push({
      count: 1,
      midYSum: cOa(d),
      maxHeight: d.height,
      left: d.left,
      right: d.right,
      top: d.top,
      bottom: d.bottom
    });
  }
  const c = a.map(d => ({
    left: d.left,
    top: d.top,
    width: d.right - d.left,
    height: d.bottom - d.top
  }));
  if (c.length > 1) return QHS(c);
  const u = e.minHeight;
  return u != null && u > 0 ? [YHS(c[0], u)] : c;
}
var dOa,
  JHS = L({
    "merge-selection-line-bands.js"() {
      "use strict";

      E(), dOa = 6;
    }
  });
function L3p(t) {
  return t.closest(`.${Nqr}`) ?? t.parentElement ?? t;
}
function eWS(t) {
  const e = L3p(t),
    n = e.querySelector(`:scope > .${Lqr}`);
  if (n) return n;
  const i = t.ownerDocument.createElement("div");
  return i.className = Lqr, i.setAttribute("aria-hidden", "true"), e.insertBefore(i, e.firstChild), i;
}
function tWS(t) {
  const {
      selection: e
    } = t.state,
    n = [],
    i = [];
  return t.state.doc.nodesBetween(e.from, e.to, (r, s) => {
    if (!r.isTextblock) return !0;
    const o = s + 1,
      a = s + r.nodeSize - 1,
      l = Math.max(e.from, o),
      c = Math.min(e.to, a);
    if (c > l) {
      try {
        const u = t.domAtPos(l),
          d = t.domAtPos(c),
          h = t.dom.ownerDocument.createRange();
        h.setStart(u.node, u.offset), h.setEnd(d.node, d.offset);
        for (const p of Array.from(h.getClientRects())) p.width > 0 && p.height > 0 && n.push(p);
      } catch {
        return !1;
      }
      return !1;
    }
    if (r.content.size === 0 && e.from <= o && e.to >= s + r.nodeSize) try {
      const {
        left: u,
        top: d,
        right: h,
        bottom: p
      } = t.coordsAtPos(o);
      i.push(new DOMRect(u, d, h - u, p - d));
    } catch {
      return !1;
    }
    return !1;
  }), {
    fragments: n,
    blankLineStubs: i
  };
}
function nWS(t) {
  const n = t.ownerDocument.defaultView?.getComputedStyle(t).getPropertyValue("--cursor-height-sm") ?? "",
    i = Number.parseFloat(n.trim());
  return Number.isFinite(i) && i > 0 ? i : 24;
}
function Yyi(t) {
  const e = t.dom,
    n = eWS(e);
  if (!t.hasFocus() || t.state.selection.empty) {
    n.replaceChildren();
    return;
  }
  const {
      fragments: i,
      blankLineStubs: r
    } = tWS(t),
    s = ZHS(i, {
      blankLineStubs: r,
      minHeight: nWS(e)
    });
  if (s.length === 0) {
    n.replaceChildren();
    return;
  }
  const o = n.getBoundingClientRect(),
    a = e.ownerDocument,
    l = a.createDocumentFragment();
  for (const c of s) {
    const u = a.createElement("div");
    u.className = O3p, u.style.top = `${c.top - o.top}px`, u.style.left = `${c.left - o.left}px`, u.style.width = `${c.width}px`, u.style.height = `${c.height}px`, l.appendChild(u);
  }
  n.replaceChildren(l);
}
function iWS() {
  return P0.create({
    name: "promptSelectionOverlay",
    addProseMirrorPlugins() {
      return [new J1({
        key: F3p,
        props: {
          handleDOMEvents: {
            focus: t => (Yyi(t), !1),
            blur: t => (Yyi(t), !1)
          }
        },
        view: t => {
          const e = typeof ResizeObserver < "u" ? new ResizeObserver(() => Yyi(t)) : null;
          return e?.observe(t.dom), Yyi(t), {
            update: (n, i) => {
              const r = !i.selection.eq(n.state.selection),
                s = !n.state.selection.empty && !i.doc.eq(n.state.doc);
              (r || s) && Yyi(n);
            },
            destroy: () => {
              e?.disconnect(), L3p(t.dom).querySelector(`:scope > .${Lqr}`)?.remove();
            }
          };
        }
      })];
    }
  });
}
var Nqr,
  Lqr,
  O3p,
  F3p,
  B3p = L({
    "PromptSelectionOverlayExtension.js"() {
      "use strict";

      E(), Dy(), wE(), JHS(), R0(), Nqr = "ui-prompt-input-editor__content", Lqr = "ui-prompt-input-selection-overlay", O3p = "ui-prompt-input-selection-band", F3p = new lk("promptSelectionOverlay");
    }
  });
function rWS(t) {
  return t === void 0 ? "- " : `${t}. `;
}
function sWS(t) {
  return " ".repeat(t.length);
}
function oWS(t) {
  const e = t?.start;
  return typeof e == "number" && Number.isFinite(e) && e >= 1 ? Math.floor(e) : 1;
}
var aWS = L({
  "promptInputListMarkers.js"() {
    "use strict";

    E();
  }
});
function Oqr(t, e, n) {
  e.forEachChild(t, (i, r) => {
    lWS(i, e, n, null, r);
  });
}
function lWS(t, e, n, i, r) {
  const s = e.typeName(t);
  if (s === "bulletList" || s === "orderedList") {
    U3p(t, e, n, i ?? "", r);
    return;
  }
  const o = i ?? "";
  n({
    prefix: o,
    continuationIndent: o,
    block: t,
    pos: r
  });
}
function U3p(t, e, n, i, r) {
  const s = e.typeName(t) === "orderedList" ? oWS(e.attrs(t)) : void 0;
  let o = 0;
  e.forEachChild(t, (a, l) => {
    cWS(a, e, n, i, s === void 0 ? void 0 : s + o, r + 1 + l), o += 1;
  });
}
function cWS(t, e, n, i, r, s) {
  const o = rWS(r),
    a = i + o,
    l = i + sWS(o);
  let c = !0,
    u = !1;
  e.forEachChild(t, (d, h) => {
    u = !0;
    const p = s + 1 + h,
      f = e.typeName(d);
    if (f === "bulletList" || f === "orderedList") {
      c && (c = !1, n({
        prefix: a,
        continuationIndent: l,
        block: null,
        pos: s
      })), U3p(d, e, n, l, p);
      return;
    }
    if (c) {
      c = !1, n({
        prefix: a,
        continuationIndent: l,
        block: d,
        pos: p
      });
      return;
    }
    n({
      prefix: l,
      continuationIndent: l,
      block: d,
      pos: p
    });
  }), u || n({
    prefix: a,
    continuationIndent: l,
    block: null,
    pos: s
  });
}
var hOa,
  pOa,
  mOa = L({
    "promptInputPlainTextWalk.js"() {
      "use strict";

      E(), aWS(), hOa = {
        typeName(t) {
          return t.type.name;
        },
        attrs(t) {
          return t.attrs;
        },
        forEachChild(t, e) {
          t.forEach((n, i) => {
            e(n, i);
          });
        }
      }, pOa = {
        typeName(t) {
          return t.type ?? "";
        },
        attrs(t) {
          return t.attrs;
        },
        forEachChild(t, e) {
          for (const n of t.content ?? []) e(n, 0);
        }
      };
    }
  });
function uWS() {
  return {
    text: "",
    commands: [],
    mentions: [],
    hasText: !1,
    hasCommands: !1,
    hasMentions: !1
  };
}
function dWS() {
  return {
    text: "",
    hasText: !1,
    hasCommands: !1,
    hasMentions: !1,
    hasContentBesidesListScaffolding: !1,
    hasLineBreak: !1
  };
}
function j3p(t) {
  return t.marks.some(e => e.type.spec.code) ? "`" : "";
}
function hWS(t, e, n) {
  if (t.isTextblock) {
    t.forEach(i => {
      fOa(i, e, n);
    });
    return;
  }
  fOa(t, e, n);
}
function fOa(t, e, n) {
  const i = t.type.name;
  if (t.isText) {
    const r = t.text ?? "",
      s = j3p(t);
    e.text += s + r + s, e.nonCommandText += s + r + s, r.includes(`
`) && (e.hasLineBreak = !0);
    return;
  }
  if (i === "hardBreak") {
    e.hasLineBreak = !0, e.text += `
`, e.text += n, e.listScaffoldingLength += n.length;
    return;
  }
  if (i === "commandNode") {
    e.commands.push({
      id: t.attrs.id,
      name: t.attrs.name,
      content: t.attrs.content,
      type: t.attrs.type ?? void 0,
      ...(t.attrs.slashSubject ? {
        slashSubject: t.attrs.slashSubject
      } : {}),
      position: e.text.length
    }), e.omitChipText || (e.text += Z0n(String(t.attrs.name ?? "")));
    return;
  }
  if (i === "mentionNode") {
    const r = xxa(t.attrs);
    if (!r) return;
    e.mentions.push({
      ...r,
      position: e.text.length
    }), e.omitChipText || (e.text += r.plainText ?? r.rawText ?? r.label);
    return;
  }
  t.forEach(r => {
    fOa(r, e, n);
  });
}
function gOa(t, {
  omitChipText: e = !1
} = {}) {
  const n = {
    text: "",
    nonCommandText: "",
    listScaffoldingLength: 0,
    hasLineBreak: !1,
    commands: [],
    mentions: [],
    omitChipText: e
  };
  let i = !0;
  return Oqr(t, hOa, r => {
    i ? i = !1 : (n.text += `
`, n.hasLineBreak = !0), n.text += r.prefix, n.listScaffoldingLength += r.prefix.length, r.block && hWS(r.block, n, r.continuationIndent);
  }), n;
}
function $3p(t) {
  return {
    text: t.text,
    hasText: t.nonCommandText.trim().length > 0,
    hasCommands: t.commands.length > 0,
    hasMentions: t.mentions.length > 0,
    hasContentBesidesListScaffolding: t.text.length > t.listScaffoldingLength,
    hasLineBreak: t.hasLineBreak
  };
}
function H3p(t) {
  return $3p(gOa(t));
}
function pWS(t) {
  const e = gOa(t, {
    omitChipText: !0
  });
  return e.nonCommandText.trim().length > 0 ? e.text : "";
}
function W3p(t) {
  const e = gOa(t),
    {
      text: n,
      hasText: i,
      hasCommands: r,
      hasMentions: s
    } = $3p(e),
    o = i || r || s ? G3p(t) : void 0;
  return {
    text: n,
    richText: o,
    commands: e.commands,
    mentions: e.mentions,
    hasText: i,
    hasCommands: r,
    hasMentions: s
  };
}
function G3p(t) {
  return JSON.stringify(t.toJSON());
}
var Fqr = L({
  "getSubmitDataFromEditor.js"() {
    "use strict";

    E(), B0t(), mOa(), ist();
  }
});
import { createContext as mWS, useContext as q3p } from "./react-runtime/react/esm-index-production.js";
function OGe(t) {
  const e = q3p(Xyi);
  if (!e) throw new Error(`${t} must be used within PromptInput`);
  return e;
}
function z3p() {
  return OGe("usePromptInputContext");
}
function V3p() {
  return q3p(Xyi);
}
var Xyi,
  Nst = L({
    "PromptInputContext.js"() {
      "use strict";

      E(), Xyi = mWS(null);
    }
  });
import { jsx as vOa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fWS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function K3p(t) {
  const e = fWS(12),
    {
      buttonProps: n,
      disabled: i,
      isOpen: r,
      iconName: s
    } = t,
    o = i === void 0 ? !1 : i,
    a = s === void 0 ? "plus" : s,
    {
      isExpanded: l,
      variant: c
    } = OGe("PromptInput.PlusButton"),
    u = c !== "expanded";
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = vOa(to, {
    title: "Modes, skills, MCPs and more",
    shortcut: "/"
  }), e[0] = d) : d = e[0];
  const h = r || void 0,
    p = u && !l && _Oa.compact;
  let f;
  e[1] !== p ? (f = [_Oa.foreground, p], e[1] = p, e[2] = f) : f = e[2];
  let g;
  e[3] !== n || e[4] !== o || e[5] !== a || e[6] !== h || e[7] !== f ? (g = vOa(co, {
    ...n,
    "aria-label": "Add agents, context, tools",
    "data-compact-visible": !0,
    "data-open": h,
    "data-prompt-input-compact-visible-slot": !0,
    disabled: o,
    icon: a,
    iconSize: "base",
    rootStyle: f,
    rounded: !0,
    size: "md",
    variant: "secondary"
  }), e[3] = n, e[4] = o, e[5] = a, e[6] = h, e[7] = f, e[8] = g) : g = e[8];
  let _;
  return e[9] !== o || e[10] !== g ? (_ = vOa(Cs, {
    disabled: o,
    content: d,
    placement: "top",
    sameAxisOnly: !0,
    children: g
  }), e[9] = o, e[10] = g, e[11] = _) : _ = e[11], _;
}
var _Oa,
  gWS = L({
    "PlusButtonTrigger.js"() {
      "use strict";

      E(), Nst(), tL(), nL(), _Oa = {
        foreground: {
          "--ui-button-fg": "ui-1fwx157",
          "--ui-button-fg-hover": "ui-111fdx3",
          $$css: !0
        },
        compact: {
          kayTVb: "ui-9ek82g",
          $$css: !0
        }
      };
    }
  }),
  nG,
  Bqr,
  OCn = L({
    "tab-system.types.js"() {
      "use strict";

      E(), okt(), nG = kWe("tab", () => $pi({
        tabId: "string",
        groupId: "string",
        kind: "string",
        props: "record"
      })), Bqr = 2;
    }
  });
import { jsx as vWS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _WS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bWS(t) {
  const e = _WS(14);
  let n, i, r;
  e[0] !== t ? ({
    children: n,
    rootStyle: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const {
      isDynamicIslandActive: s,
      isExpanded: o,
      variant: a
    } = OGe("PromptInput.CompactVisible"),
    l = a !== "expanded",
    c = a === "dynamic-island";
  let u;
  e[4] !== l || e[5] !== c || e[6] !== s || e[7] !== o || e[8] !== r ? (u = yn(Y3p, l && !o && Qyi.collapsed, l && o && Qyi.expanded, c && Qyi.dynamicIsland, c && !s && Qyi.dynamicIslandInactive, r), e[4] = l, e[5] = c, e[6] = s, e[7] = o, e[8] = r, e[9] = u) : u = e[9];
  let d;
  return e[10] !== n || e[11] !== i || e[12] !== u ? (d = vWS("span", {
    "data-component": "prompt-input-compact-visible",
    ...i,
    ...u,
    "data-compact-visible": !0,
    "data-prompt-input-compact-visible-slot": !0,
    children: n
  }), e[10] = n, e[11] = i, e[12] = u, e[13] = d) : d = e[13], d;
}
var Y3p,
  Qyi,
  yWS = L({
    "PromptInputCompactVisible.js"() {
      "use strict";

      E(), Za(), Nst(), Y3p = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Qyi = {
        collapsed: {
          kayTVb: "ui-9ek82g",
          $$css: !0
        },
        expanded: {
          kayTVb: "ui-gr9zt7",
          $$css: !0
        },
        dynamicIsland: {
          k1ekBW: "ui-1apppo2 ui-4wkmsb",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          $$css: !0
        },
        dynamicIslandInactive: {
          ks0D6T: "ui-1m189uc",
          kSiTet: "ui-g01cxk",
          kVQacm: "ui-b3r6kr",
          kfzvcC: "ui-47corl",
          k3aq6I: "ui-1n5d1j9",
          k33iCy: "ui-lshs6z",
          $$css: !0
        }
      };
    }
  });
function SWS(t = {}) {
  return new J1({
    view(e) {
      return new X3p(e, t);
    }
  });
}
var X3p,
  kWS = L({
    "index.js"() {
      E(), R0(), hit(), X3p = class {
        constructor(t, e) {
          var n;
          this.editorView = t, this.cursorPos = null, this.element = null, this.timeout = -1, this.width = (n = e.width) !== null && n !== void 0 ? n : 1, this.color = e.color === !1 ? void 0 : e.color || "black", this.class = e.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map(i => {
            let r = s => {
              this[i](s);
            };
            return t.dom.addEventListener(i, r), {
              name: i,
              handler: r
            };
          });
        }
        destroy() {
          this.handlers.forEach(({
            name: t,
            handler: e
          }) => this.editorView.dom.removeEventListener(t, e));
        }
        update(t, e) {
          this.cursorPos != null && e.doc != t.state.doc && (this.cursorPos > t.state.doc.content.size ? this.setCursor(null) : this.updateOverlay());
        }
        setCursor(t) {
          t != this.cursorPos && (this.cursorPos = t, t == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
        }
        updateOverlay() {
          let t = this.editorView.state.doc.resolve(this.cursorPos),
            e = !t.parent.inlineContent,
            n,
            i = this.editorView.dom,
            r = i.getBoundingClientRect(),
            s = r.width / i.offsetWidth,
            o = r.height / i.offsetHeight;
          if (e) {
            let u = t.nodeBefore,
              d = t.nodeAfter;
            if (u || d) {
              let h = this.editorView.nodeDOM(this.cursorPos - (u ? u.nodeSize : 0));
              if (h) {
                let p = h.getBoundingClientRect(),
                  f = u ? p.bottom : p.top;
                u && d && (f = (f + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
                let g = this.width / 2 * o;
                n = {
                  left: p.left,
                  right: p.right,
                  top: f - g,
                  bottom: f + g
                };
              }
            }
          }
          if (!n) {
            let u = this.editorView.coordsAtPos(this.cursorPos),
              d = this.width / 2 * s;
            n = {
              left: u.left - d,
              right: u.left + d,
              top: u.top,
              bottom: u.bottom
            };
          }
          let a = this.editorView.dom.offsetParent;
          this.element || (this.element = a.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", e), this.element.classList.toggle("prosemirror-dropcursor-inline", !e);
          let l, c;
          if (!a || a == document.body && getComputedStyle(a).position == "static") l = -pageXOffset, c = -pageYOffset;else {
            let u = a.getBoundingClientRect(),
              d = u.width / a.offsetWidth,
              h = u.height / a.offsetHeight;
            l = u.left - a.scrollLeft * d, c = u.top - a.scrollTop * h;
          }
          this.element.style.left = (n.left - l) / s + "px", this.element.style.top = (n.top - c) / o + "px", this.element.style.width = (n.right - n.left) / s + "px", this.element.style.height = (n.bottom - n.top) / o + "px";
        }
        scheduleRemoval(t) {
          clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), t);
        }
        dragover(t) {
          if (!this.editorView.editable) return;
          let e = this.editorView.posAtCoords({
              left: t.clientX,
              top: t.clientY
            }),
            n = e && e.inside >= 0 && this.editorView.state.doc.nodeAt(e.inside),
            i = n && n.type.spec.disableDropCursor,
            r = typeof i == "function" ? i(this.editorView, e, t) : i;
          if (e && !r) {
            let s = e.pos;
            if (this.editorView.dragging && this.editorView.dragging.slice) {
              let o = i_h(this.editorView.state.doc, s, this.editorView.dragging.slice);
              o != null && (s = o);
            }
            this.setCursor(s), this.scheduleRemoval(5e3);
          }
        }
        dragend() {
          this.scheduleRemoval(20);
        }
        drop() {
          this.scheduleRemoval(20);
        }
        dragleave(t) {
          this.editorView.dom.contains(t.relatedTarget) || this.setCursor(null);
        }
      };
    }
  }),
  wWS = L({
    "index.js"() {
      E();
    }
  });
function Q3p(t) {
  return t.isAtom || t.spec.isolating || t.spec.createGapCursor;
}
function CWS(t) {
  for (let e = t.depth; e >= 0; e--) {
    let n = t.index(e),
      i = t.node(e);
    if (n == 0) {
      if (i.type.spec.isolating) return !0;
      continue;
    }
    for (let r = i.child(n - 1);; r = r.lastChild) {
      if (r.childCount == 0 && !r.inlineContent || Q3p(r.type)) return !0;
      if (r.inlineContent) return !1;
    }
  }
  return !0;
}
function TWS(t) {
  for (let e = t.depth; e >= 0; e--) {
    let n = t.indexAfter(e),
      i = t.node(e);
    if (n == i.childCount) {
      if (i.type.spec.isolating) return !0;
      continue;
    }
    for (let r = i.child(n);; r = r.firstChild) {
      if (r.childCount == 0 && !r.inlineContent || Q3p(r.type)) return !0;
      if (r.inlineContent) return !1;
    }
  }
  return !0;
}
function EWS() {
  return new J1({
    props: {
      decorations: AWS,
      createSelectionBetween(t, e, n) {
        return e.pos == n.pos && Xhe.valid(n) ? new Xhe(n) : null;
      },
      handleClick: IWS,
      handleKeyDown: J3p,
      handleDOMEvents: {
        beforeinput: xWS
      }
    }
  });
}
function Uqr(t, e) {
  const n = t == "vert" ? e > 0 ? "down" : "up" : e > 0 ? "right" : "left";
  return function (i, r, s) {
    let o = i.selection,
      a = e > 0 ? o.$to : o.$from,
      l = o.empty;
    if (o instanceof r_) {
      if (!s.endOfTextblock(n) || a.depth == 0) return !1;
      l = !1, a = i.doc.resolve(e > 0 ? a.after() : a.before());
    }
    let c = Xhe.findGapCursorFrom(a, e, l);
    return c ? (r && r(i.tr.setSelection(new Xhe(c))), !0) : !1;
  };
}
function IWS(t, e, n) {
  if (!t || !t.editable) return !1;
  let i = t.state.doc.resolve(e);
  if (!Xhe.valid(i)) return !1;
  let r = t.posAtCoords({
    left: n.clientX,
    top: n.clientY
  });
  return r && r.inside > -1 && O1.isSelectable(t.state.doc.nodeAt(r.inside)) ? !1 : (t.dispatch(t.state.tr.setSelection(new Xhe(i))), !0);
}
function xWS(t, e) {
  if (e.inputType != "insertCompositionText" || !(t.state.selection instanceof Xhe)) return !1;
  let {
      $from: n
    } = t.state.selection,
    i = n.parent.contentMatchAt(n.index()).findWrapping(t.state.schema.nodes.text);
  if (!i) return !1;
  let r = xp.empty;
  for (let o = i.length - 1; o >= 0; o--) r = xp.from(i[o].createAndFill(null, r));
  let s = t.state.tr.replace(n.pos, n.pos, new Eg(r, 0, 0));
  return s.setSelection(r_.near(s.doc.resolve(n.pos + 1))), t.dispatch(s), !1;
}
function AWS(t) {
  if (!(t.selection instanceof Xhe)) return null;
  let e = document.createElement("div");
  return e.className = "ProseMirror-gapcursor", mM.create(t.doc, [kA.widget(t.selection.head, e, {
    key: "gapcursor"
  })]);
}
var Xhe,
  Z3p,
  J3p,
  RWS = L({
    "index.js"() {
      E(), _3r(), R0(), ORe(), pne(), Xhe = class LLt extends kS {
        constructor(e) {
          super(e, e);
        }
        map(e, n) {
          let i = e.resolve(n.map(this.head));
          return LLt.valid(i) ? new LLt(i) : kS.near(i);
        }
        content() {
          return Eg.empty;
        }
        eq(e) {
          return e instanceof LLt && e.head == this.head;
        }
        toJSON() {
          return {
            type: "gapcursor",
            pos: this.head
          };
        }
        static fromJSON(e, n) {
          if (typeof n.pos != "number") throw new RangeError("Invalid input for GapCursor.fromJSON");
          return new LLt(e.resolve(n.pos));
        }
        getBookmark() {
          return new Z3p(this.anchor);
        }
        static valid(e) {
          let n = e.parent;
          if (n.isTextblock || !CWS(e) || !TWS(e)) return !1;
          let i = n.type.spec.allowGapCursor;
          if (i != null) return i;
          let r = n.contentMatchAt(e.index()).defaultType;
          return r && r.isTextblock;
        }
        static findGapCursorFrom(e, n, i = !1) {
          e: for (;;) {
            if (!i && LLt.valid(e)) return e;
            let r = e.pos,
              s = null;
            for (let o = e.depth;; o--) {
              let a = e.node(o);
              if (n > 0 ? e.indexAfter(o) < a.childCount : e.index(o) > 0) {
                s = a.child(n > 0 ? e.indexAfter(o) : e.index(o) - 1);
                break;
              } else if (o == 0) return null;
              r += n;
              let l = e.doc.resolve(r);
              if (LLt.valid(l)) return l;
            }
            for (;;) {
              let o = n > 0 ? s.firstChild : s.lastChild;
              if (!o) {
                if (s.isAtom && !s.isText && !O1.isSelectable(s)) {
                  e = e.doc.resolve(r + s.nodeSize * n), i = !1;
                  continue e;
                }
                break;
              }
              s = o, r += n;
              let a = e.doc.resolve(r);
              if (LLt.valid(a)) return a;
            }
            return null;
          }
        }
      }, Xhe.prototype.visible = !1, Xhe.findFrom = Xhe.findGapCursorFrom, kS.jsonID("gapcursor", Xhe), Z3p = class Yuy {
        constructor(e) {
          this.pos = e;
        }
        map(e) {
          return new Yuy(e.map(this.pos));
        }
        resolve(e) {
          let n = e.resolve(this.pos);
          return Xhe.valid(n) ? new Xhe(n) : kS.near(n);
        }
      }, J3p = v3r({
        ArrowLeft: Uqr("horiz", -1),
        ArrowRight: Uqr("horiz", 1),
        ArrowUp: Uqr("vert", -1),
        ArrowDown: Uqr("vert", 1)
      });
    }
  }),
  PWS = L({
    "index.js"() {
      E();
    }
  });
function eNp({
  types: t,
  node: e
}) {
  return e && Array.isArray(t) && t.includes(e.type) || e?.type === t;
}