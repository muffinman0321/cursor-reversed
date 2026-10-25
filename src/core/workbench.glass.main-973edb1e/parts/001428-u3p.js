function u3p({
  pluginKey: t = d3p,
  editor: e,
  char: n = "@",
  allowSpaces: i = !1,
  allowToIncludeChar: r = !1,
  allowedPrefixes: s = [" "],
  startOfLine: o = !1,
  decorationTag: a = "span",
  decorationClass: l = "suggestion",
  decorationContent: c = "",
  decorationEmptyClass: u = "is-empty",
  command: d = () => null,
  items: h = () => [],
  render: p = () => ({}),
  allow: f = () => !0,
  findSuggestionMatch: g = mHS
}) {
  let _;
  const b = p?.(),
    y = () => {
      const T = e.state.selection.$anchor.pos,
        I = e.view.coordsAtPos(T),
        {
          top: A,
          right: P,
          bottom: M,
          left: N
        } = I;
      try {
        return new DOMRect(N, A, P - N, M - A);
      } catch {
        return null;
      }
    },
    S = (T, I) => I ? () => {
      const A = t.getState(e.state),
        P = A?.decorationId,
        M = T.dom.querySelector(`[data-decoration-id="${P}"]`);
      return M?.getBoundingClientRect() || null;
    } : y;
  function k(T, I) {
    var A;
    try {
      const M = t.getState(T.state),
        N = M?.decorationId ? T.dom.querySelector(`[data-decoration-id="${M.decorationId}"]`) : null,
        O = {
          editor: e,
          range: M?.range || {
            from: 0,
            to: 0
          },
          query: M?.query || null,
          text: M?.text || null,
          items: [],
          command: U => d({
            editor: e,
            range: M?.range || {
              from: 0,
              to: 0
            },
            props: U
          }),
          decorationNode: N,
          clientRect: S(T, N)
        };
      (A = b?.onExit) == null || A.call(b, O);
    } catch {}
    const P = T.state.tr.setMeta(I, {
      exit: !0
    });
    T.dispatch(P);
  }
  const w = new J1({
    key: t,
    view() {
      return {
        update: async (T, I) => {
          var A, P, M, N, O, U, j;
          const $ = (A = this.key) == null ? void 0 : A.getState(I),
            H = (P = this.key) == null ? void 0 : P.getState(T.state),
            W = $.active && H.active && $.range.from !== H.range.from,
            z = !$.active && H.active,
            K = $.active && !H.active,
            G = !z && !K && $.query !== H.query,
            Y = z || W && G,
            Q = G || W,
            X = K || W && G;
          if (!Y && !Q && !X) return;
          const ee = X && !Y ? $ : H,
            te = T.dom.querySelector(`[data-decoration-id="${ee.decorationId}"]`);
          _ = {
            editor: e,
            range: ee.range,
            query: ee.query,
            text: ee.text,
            items: [],
            command: ie => d({
              editor: e,
              range: ee.range,
              props: ie
            }),
            decorationNode: te,
            clientRect: S(T, te)
          }, Y && ((M = b?.onBeforeStart) == null || M.call(b, _)), Q && ((N = b?.onBeforeUpdate) == null || N.call(b, _)), (Q || Y) && (_.items = await h({
            editor: e,
            query: ee.query
          })), X && ((O = b?.onExit) == null || O.call(b, _)), Q && ((U = b?.onUpdate) == null || U.call(b, _)), Y && ((j = b?.onStart) == null || j.call(b, _));
        },
        destroy: () => {
          var T;
          _ && ((T = b?.onExit) == null || T.call(b, _));
        }
      };
    },
    state: {
      init() {
        return {
          active: !1,
          range: {
            from: 0,
            to: 0
          },
          query: null,
          text: null,
          composing: !1
        };
      },
      apply(T, I, A, P) {
        const {
            isEditable: M
          } = e,
          {
            composing: N
          } = e.view,
          {
            selection: O
          } = T,
          {
            empty: U,
            from: j
          } = O,
          $ = {
            ...I
          },
          H = T.getMeta(t);
        if (H && H.exit) return $.active = !1, $.decorationId = null, $.range = {
          from: 0,
          to: 0
        }, $.query = null, $.text = null, $;
        if ($.composing = N, M && (U || e.view.composing)) {
          (j < I.range.from || j > I.range.to) && !N && !I.composing && ($.active = !1);
          const W = g({
              char: n,
              allowSpaces: i,
              allowToIncludeChar: r,
              allowedPrefixes: s,
              startOfLine: o,
              $position: O.$from
            }),
            z = `id_${Math.floor(Math.random() * 4294967295)}`;
          W && f({
            editor: e,
            state: P,
            range: W.range,
            isActive: I.active
          }) ? ($.active = !0, $.decorationId = I.decorationId ? I.decorationId : z, $.range = W.range, $.query = W.query, $.text = W.text) : $.active = !1;
        } else $.active = !1;
        return $.active || ($.decorationId = null, $.range = {
          from: 0,
          to: 0
        }, $.query = null, $.text = null), $;
      }
    },
    props: {
      handleKeyDown(T, I) {
        var A, P, M, N;
        const {
          active: O,
          range: U
        } = w.getState(T.state);
        if (!O) return !1;
        if (I.key === "Escape" || I.key === "Esc") {
          const $ = w.getState(T.state),
            H = (A = _?.decorationNode) != null ? A : null,
            W = H ?? ($?.decorationId ? T.dom.querySelector(`[data-decoration-id="${$.decorationId}"]`) : null);
          if (((P = b?.onKeyDown) == null ? void 0 : P.call(b, {
            view: T,
            event: I,
            range: $.range
          })) || !1) return !0;
          const K = {
            editor: e,
            range: $.range,
            query: $.query,
            text: $.text,
            items: [],
            command: G => d({
              editor: e,
              range: $.range,
              props: G
            }),
            decorationNode: W,
            clientRect: W ? () => W.getBoundingClientRect() || null : null
          };
          return (M = b?.onExit) == null || M.call(b, K), k(T, t), !0;
        }
        return ((N = b?.onKeyDown) == null ? void 0 : N.call(b, {
          view: T,
          event: I,
          range: U
        })) || !1;
      },
      decorations(T) {
        const {
          active: I,
          range: A,
          decorationId: P,
          query: M
        } = w.getState(T);
        if (!I) return null;
        const N = !M?.length,
          O = [l];
        return N && O.push(u), mM.create(T.doc, [kA.inline(A.from, A.to, {
          nodeName: a,
          class: O.join(" "),
          "data-decoration-id": P,
          "data-decoration-content": c
        })]);
      }
    }
  });
  return w;
}
var d3p,
  h3p = L({
    "index.js"() {
      E(), wE(), She(), Dy(), R0(), pne(), d3p = new lk("suggestion");
    }
  });
function fHS({
  editor: t,
  overrideSuggestionOptions: e,
  extensionName: n,
  char: i = "@"
}) {
  const r = new lk();
  return {
    editor: t,
    char: i,
    pluginKey: r,
    command: ({
      editor: s,
      range: o,
      props: a
    }) => {
      var l, c, u;
      const d = s.view.state.selection.$to.nodeAfter;
      ((l = d?.text) == null ? void 0 : l.startsWith(" ")) && (o.to += 1), s.chain().focus().insertContentAt(o, [{
        type: n,
        attrs: {
          ...a,
          mentionSuggestionChar: i
        }
      }, {
        type: "text",
        text: " "
      }]).run(), (u = (c = s.view.dom.ownerDocument.defaultView) == null ? void 0 : c.getSelection()) == null || u.collapseToEnd();
    },
    allow: ({
      state: s,
      range: o
    }) => {
      const a = s.doc.resolve(o.from),
        l = s.schema.nodes[n];
      return !!a.parent.type.contentMatch.matchType(l);
    },
    ...e
  };
}
function p3p(t) {
  return (t.options.suggestions.length ? t.options.suggestions : [t.options.suggestion]).map(e => fHS({
    editor: t.editor,
    overrideSuggestionOptions: e,
    extensionName: t.name,
    char: e.char
  }));
}
function m3p(t, e) {
  const n = p3p(t),
    i = n.find(r => r.char === e);
  return i || (n.length ? n[0] : null);
}
var f3p,
  gHS = L({
    "index.js"() {
      E(), Dy(), kdi(), h3p(), wE(), R0(), ORe(), f3p = B6.create({
        name: "mention",
        priority: 101,
        addOptions() {
          return {
            HTMLAttributes: {},
            renderText({
              node: t,
              suggestion: e
            }) {
              var n, i;
              return `${(n = e?.char) != null ? n : "@"}${(i = t.attrs.label) != null ? i : t.attrs.id}`;
            },
            deleteTriggerWithBackspace: !1,
            renderHTML({
              options: t,
              node: e,
              suggestion: n
            }) {
              var i, r;
              return ["span", UT(this.HTMLAttributes, t.HTMLAttributes), `${(i = n?.char) != null ? i : "@"}${(r = e.attrs.label) != null ? r : e.attrs.id}`];
            },
            suggestions: [],
            suggestion: {}
          };
        },
        group: "inline",
        inline: !0,
        selectable: !1,
        atom: !0,
        addAttributes() {
          return {
            id: {
              default: null,
              parseHTML: t => t.getAttribute("data-id"),
              renderHTML: t => t.id ? {
                "data-id": t.id
              } : {}
            },
            label: {
              default: null,
              parseHTML: t => t.getAttribute("data-label"),
              renderHTML: t => t.label ? {
                "data-label": t.label
              } : {}
            },
            mentionSuggestionChar: {
              default: "@",
              parseHTML: t => t.getAttribute("data-mention-suggestion-char"),
              renderHTML: t => ({
                "data-mention-suggestion-char": t.mentionSuggestionChar
              })
            }
          };
        },
        parseHTML() {
          return [{
            tag: `span[data-type="${this.name}"]`
          }];
        },
        renderHTML({
          node: t,
          HTMLAttributes: e
        }) {
          const n = m3p(this, t.attrs.mentionSuggestionChar);
          if (this.options.renderLabel !== void 0) return console.warn("renderLabel is deprecated use renderText and renderHTML instead"), ["span", UT({
            "data-type": this.name
          }, this.options.HTMLAttributes, e), this.options.renderLabel({
            options: this.options,
            node: t,
            suggestion: n
          })];
          const i = {
            ...this.options
          };
          i.HTMLAttributes = UT({
            "data-type": this.name
          }, this.options.HTMLAttributes, e);
          const r = this.options.renderHTML({
            options: i,
            node: t,
            suggestion: n
          });
          return typeof r == "string" ? ["span", UT({
            "data-type": this.name
          }, this.options.HTMLAttributes, e), r] : r;
        },
        ...Q1h({
          nodeName: "mention",
          name: "@",
          selfClosing: !0,
          allowedAttributes: ["id", "label", {
            name: "mentionSuggestionChar",
            skipIfDefault: "@"
          }],
          parseAttributes: t => {
            const e = {},
              n = /(\w+)=(?:"([^"]*)"|'([^']*)')/g;
            let i = n.exec(t);
            for (; i !== null;) {
              const [, r, s, o] = i,
                a = s ?? o;
              e[r === "char" ? "mentionSuggestionChar" : r] = a, i = n.exec(t);
            }
            return e;
          },
          serializeAttributes: t => Object.entries(t).filter(([, e]) => e != null).map(([e, n]) => `${e === "mentionSuggestionChar" ? "char" : e}="${n}"`).join(" ")
        }),
        renderText({
          node: t
        }) {
          const e = {
            options: this.options,
            node: t,
            suggestion: m3p(this, t.attrs.mentionSuggestionChar)
          };
          return this.options.renderLabel !== void 0 ? (console.warn("renderLabel is deprecated use renderText and renderHTML instead"), this.options.renderLabel(e)) : this.options.renderText(e);
        },
        addKeyboardShortcuts() {
          return {
            Backspace: () => this.editor.commands.command(({
              tr: t,
              state: e
            }) => {
              let n = !1;
              const {
                  selection: i
                } = e,
                {
                  empty: r,
                  anchor: s
                } = i;
              if (!r) return !1;
              let o = new WHe(),
                a = 0;
              return e.doc.nodesBetween(s - 1, s, (l, c) => {
                if (l.type.name === this.name) return n = !0, o = l, a = c, !1;
              }), n && t.insertText(this.options.deleteTriggerWithBackspace ? "" : o.attrs.mentionSuggestionChar, a, a + o.nodeSize), n;
            })
          };
        },
        addProseMirrorPlugins() {
          return p3p(this).map(u3p);
        }
      });
    }
  });
function g3p(t) {
  const e = t.replace(/\r\n/g, `
`).replace(/\n+$/, "");
  if (e.length <= v3p) return;
  let n = 1;
  for (let r = 0; r < e.length; r++) e.charCodeAt(r) === 10 && n++;
  return {
    label: `Clipboard (${n} ${n === 1 ? "line" : "lines"})`,
    plainText: e,
    lineCount: n
  };
}
function vHS(t) {
  const e = [];
  for (const [n, i] of t.split(`
`).entries()) n > 0 && e.push({
    type: "hardBreak"
  }), i.length > 0 && e.push({
    type: "text",
    text: i
  });
  return e;
}
var v3p,
  _3p = L({
    "clipboardPastePill.js"() {
      "use strict";

      E(), v3p = 1e4;
    }
  });
import { jsx as Ewt, jsxs as _HS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b3p } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as bHS } from "./react-runtime/react/esm-index-production.js";
function yHS(t) {
  if (t) switch (t.kind) {
    case "single-line-truncated":
      return {
        "--mention-chip-display": "inline-block",
        "--mention-chip-line-range-color": "color-mix(in srgb, currentColor 75%, transparent)",
        "--mention-chip-overflow": "hidden",
        "--mention-chip-text-overflow": "ellipsis",
        "--mention-chip-vertical-align": "top",
        lineHeight: "inherit",
        maxWidth: t.maxWidth,
        whiteSpace: "nowrap"
      };
    default:
      return t.kind;
  }
}
function SHS(...t) {
  const e = {};
  for (const n of t) if (n) for (const [i, r] of Object.entries(n)) typeof r == "string" && (e[i] = r);
  return e;
}
function rOa(t) {
  const e = o3p(t, sOa);
  return {
    mentionChipResolve: e?.mentionChipResolve ?? M_e,
    onMentionChipAction: e?.onMentionChipAction,
    onMentionChipContextMenu: e?.onMentionChipContextMenu,
    readOnlyMentionChrome: e?.readOnlyMentionChrome === !0,
    mentionChipPresentation: e?.mentionChipPresentation
  };
}
function kHS(t) {
  return LSt(n => {
    const i = b3p(2);
    let r;
    return i[0] !== n ? (r = Ewt(y3p, {
      ...n,
      extensionHTMLAttributes: t
    }), i[0] = n, i[1] = r) : r = i[1], r;
  });
}
function wHS(t) {
  const {
    editor: e
  } = t;
  return rOa(e).mentionChipPresentation;
}
function CHS(t) {
  const {
    editor: e
  } = t;
  return rOa(e).mentionChipResolve;
}
function THS(t) {
  return typeof t == "string" && t.length > 0;
}
var sOa,
  y3p,
  EHS = L({
    "MentionChipNodeView.js"() {
      "use strict";

      E(), U0e(), ymp(), wmp(), pjr(), B0t(), _3p(), Pqr(), sOa = "mentionNode", y3p = bHS(function (e) {
        const n = b3p(53),
          {
            node: i,
            HTMLAttributes: r,
            extensionHTMLAttributes: s,
            editor: o,
            getPos: a
          } = e,
          l = C_i(i.attrs);
        let c;
        n[0] !== o ? (c = {
          editor: o,
          selector: wHS
        }, n[0] = o, n[1] = c) : c = n[1];
        const u = j3r(c);
        let d;
        n[2] !== o ? (d = {
          editor: o,
          selector: CHS
        }, n[2] = o, n[3] = d) : d = n[3];
        const h = j3r(d),
          p = u?.matches?.(l) === !1 ? void 0 : u;
        let f;
        n[4] !== o ? (f = rOa(o), n[4] = o, n[5] = f) : f = n[5];
        const {
            onMentionChipAction: g,
            onMentionChipContextMenu: _,
            readOnlyMentionChrome: b
          } = f,
          y = h(l),
          S = (y.tooltipText ?? y.primaryText).trim(),
          k = y.tooltipContent ? void 0 : S,
          w = l.mentionType === "clipboard" && l.plainText && !b ? l.plainText : void 0;
        let T;
        n[6] !== o || n[7] !== w || n[8] !== a || n[9] !== i.nodeSize ? (T = () => {
          const se = a();
          w === void 0 || !o.isEditable || se === void 0 || o.chain().focus().insertContentAt({
            from: se,
            to: se + i.nodeSize
          }, vHS(w)).run();
        }, n[6] = o, n[7] = w, n[8] = a, n[9] = i.nodeSize, n[10] = T) : T = n[10];
        const I = T;
        let A;
        n[11] !== y.action || n[12] !== g ? (A = se => {
          g?.(y.action, {
            metaKey: se.metaKey,
            ctrlKey: se.ctrlKey
          });
        }, n[11] = y.action, n[12] = g, n[13] = A) : A = n[13];
        const P = A;
        let M;
        w !== void 0 ? M = I : y.action.kind !== "noop" && g && (M = P);
        let N;
        n[14] !== l || n[15] !== y || n[16] !== _ ? (N = se => {
          _?.(se.nativeEvent, y, l) === !0 && (se.preventDefault(), se.stopPropagation());
        }, n[14] = l, n[15] = y, n[16] = _, n[17] = N) : N = n[17];
        const O = N;
        let U;
        n[18] !== r || n[19] !== s ? (U = SHS(s, r), delete U.class, n[18] = r, n[19] = s, n[20] = U) : U = n[20];
        const j = s?.class,
          $ = r?.class;
        let H;
        n[21] !== j || n[22] !== $ ? (H = [j, $].filter(THS), n[21] = j, n[22] = $, n[23] = H) : H = n[23];
        const z = H.join(" ") || void 0;
        let K;
        n[24] !== p ? (K = yHS(p), n[24] = p, n[25] = K) : K = n[25];
        let G;
        n[26] !== z || n[27] !== K || n[28] !== U ? (G = Ewt(Tit, {
          as: "span",
          ...U,
          className: z,
          style: K
        }), n[26] = z, n[27] = K, n[28] = U, n[29] = G) : G = n[29];
        const Y = b ? "true" : void 0;
        let Q;
        n[30] !== y.icon || n[31] !== y.iconColor ? (Q = Ewt(wwe.Icon, {
          children: Ewt(wwe.Glyph, {
            icon: y.icon,
            color: y.iconColor
          })
        }), n[30] = y.icon, n[31] = y.iconColor, n[32] = Q) : Q = n[32];
        let X;
        n[33] !== y.primaryText ? (X = Ewt(wwe.Label, {
          children: y.primaryText
        }), n[33] = y.primaryText, n[34] = X) : X = n[34];
        let ee;
        n[35] !== y.secondaryText ? (ee = y.secondaryText ? Ewt(wwe.Detail, {
          children: y.secondaryText
        }) : null, n[35] = y.secondaryText, n[36] = ee) : ee = n[36];
        let te;
        n[37] !== y.statusDot ? (te = y.statusDot ? Ewt(wwe.Status, {
          status: y.statusDot
        }) : null, n[37] = y.statusDot, n[38] = te) : te = n[38];
        let ie;
        n[39] !== y.chipColor || n[40] !== O || n[41] !== k || n[42] !== M || n[43] !== G || n[44] !== Y || n[45] !== Q || n[46] !== X || n[47] !== ee || n[48] !== te ? (ie = _HS(wwe.Root, {
          render: G,
          "data-type": sOa,
          "data-read-only-mention": Y,
          title: k,
          color: y.chipColor,
          onActivate: M,
          onContextMenu: O,
          children: [Q, X, ee, te]
        }), n[39] = y.chipColor, n[40] = O, n[41] = k, n[42] = M, n[43] = G, n[44] = Y, n[45] = Q, n[46] = X, n[47] = ee, n[48] = te, n[49] = ie) : ie = n[49];
        let re;
        return n[50] !== y || n[51] !== ie ? (re = Ewt(kmp, {
          chip: y,
          children: ie
        }), n[50] = y, n[51] = ie, n[52] = re) : re = n[52], re;
      });
    }
  });
import { c as IHS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as xHS } from "./react-runtime/react/esm-index-production.js";
function Gyi(t, e = Mqr) {
  if (typeof t.plainText == "string") return t.plainText;
  const n = t.rawText ?? t.label ?? t.uuid ?? "";
  return n.length > 0 ? `${e}${n}` : "";
}
function AHS(t) {
  if (t) try {
    const e = JSON.parse(t);
    return pGe(e);
  } catch {
    return;
  }
}
function RHS(t) {
  if (t) try {
    return JSON.stringify(t);
  } catch {
    return;
  }
}
function PHS(t) {
  if (t) try {
    return Ixa(JSON.parse(t));
  } catch {
    return;
  }
}
function MHS(t) {
  const e = Ixa(t);
  return e === void 0 ? void 0 : JSON.stringify(e);
}
function DHS(t = {}) {
  return {
    name: "mentionChip",
    extensions: [qyi.configure({
      HTMLAttributes: {
        class: t.chipClassName ?? q0n
      }
    })]
  };
}
function S3p(t) {
  return t ? t.isText ? t.text?.length ?? 0 : t.type.name === "commandNode" ? 1 + (t.attrs.name?.length ?? 0) : t.type.name === Kne ? Gyi(t.attrs).length : 0 : 0;
}
function k3p(t) {
  if (!t) return [];
  const e = [];
  return t.state.doc.descendants((n, i) => {
    if (n.type.name !== Kne) return;
    let r = 0;
    t.state.doc.nodesBetween(0, i, o => {
      r += S3p(o);
    });
    const s = xxa(n.attrs);
    s && e.push({
      ...s,
      position: r
    });
  }), e;
}
function NHS(t) {
  let e = !1;
  return t.descendants(n => {
    if (n.type.name === Kne) return e = !0, !1;
  }), e;
}
function w3p(t) {
  return {
    id: t.uuid,
    uuid: t.uuid,
    label: t.label,
    rawText: t.rawText,
    ...(t.plainText !== void 0 ? {
      plainText: t.plainText
    } : {}),
    mentionType: F0t(t.type) ?? null,
    mentionTypeRaw: t.type,
    ...(t.chipIcon !== void 0 ? {
      chipIcon: t.chipIcon
    } : {}),
    secondaryText: t.secondaryText,
    payload: t.payload
  };
}
function oOa(t, e) {
  const n = [];
  return t.descendants((i, r) => {
    if (i.type.name !== Kne) return;
    const s = i.attrs.uuid;
    typeof s == "string" && (e === void 0 || s.startsWith(e)) && n.push({
      node: i,
      pos: r
    });
  }), n;
}
function C3p(t, e) {
  const n = Math.max(0, Math.min(e, t.content.size));
  if (t.resolve(n).parent.inlineContent) return n;
  let i;
  return t.descendants((r, s) => i !== void 0 ? !1 : r.isTextblock ? (i = s + 1, !1) : !0), i ?? n;
}
function T3p(t, e, n) {
  t.insert(e, n);
  const i = e + n.nodeSize,
    r = t.doc.resolve(i).nodeAfter;
  return r?.isText && /^\s/.test(r.text ?? "") ? i : (t.insertText(" ", i), i + 1);
}
function LHS(t, e) {
  const n = e.pos + e.node.nodeSize,
    i = t.doc.resolve(n).nodeAfter,
    r = i?.isText && /^\s/.test(i.text ?? "") ? 1 : 0;
  t.delete(e.pos, n + r);
}
function OHS(t, e, n) {
  const i = new Map(e.map(h => [h.uuid, h])),
    {
      state: r
    } = t,
    s = new Set(),
    o = [];
  for (const h of oOa(r.doc, void 0)) {
    const p = h.node.attrs.uuid;
    s.add(p), (n?.managedUuidPrefix === void 0 || p.startsWith(n.managedUuidPrefix)) && !i.has(p) && o.push(h);
  }
  const a = [...i.values()].filter(h => !s.has(h.uuid));
  if (o.length === 0 && a.length === 0) return;
  const l = r.tr,
    c = o[0]?.pos ?? r.selection.from;
  for (let h = o.length - 1; h >= 0; h--) LHS(l, o[h]);
  const u = r.schema.nodes[Kne];
  let d = C3p(l.doc, l.mapping.map(c, -1));
  for (const h of a) d = T3p(l, d, u.create(w3p(h)));
  t.view.dispatch(l.setMeta("addToHistory", !1).setMeta(Txa, !0)), a.length > 0 && t.view.focus();
}
function FHS(t, e) {
  let n = t;
  for (const i of e) n = i.mapping.map(n, -1);
  return n;
}
function BHS(t) {
  let e = !1;
  for (const n of t) for (const [i, r] of n.steps.entries()) {
    if (!(r instanceof n_e) || r.slice.content.size > 0) return !1;
    const s = n.docs[i];
    if (s.textBetween(r.from, r.to, "", "").trim() !== "") return !1;
    s.nodesBetween(r.from, r.to, o => {
      o.type.name === Kne && (e = !0);
    });
  }
  return e;
}
function UHS(t) {
  return P0.create({
    name: "managedMentions",
    addProseMirrorPlugins() {
      return [new J1({
        key: new lk("managedMentions"),
        appendTransaction(e, n, i) {
          const r = t.getManagedUuidPrefix();
          if (r === void 0 || !e.some(l => l.docChanged) || e.some(l => l.getMeta("addToHistory") === !1 || l.getMeta(Txa) === !0) || BHS(e)) return null;
          const s = new Set(oOa(i.doc, r).map(({
              node: l
            }) => l.attrs.uuid)),
            o = oOa(n.doc, r).filter(({
              node: l
            }) => !s.has(l.attrs.uuid));
          if (o.length === 0) return null;
          const a = i.tr;
          for (const {
            node: l,
            pos: c
          } of o) {
            const u = FHS(c, e),
              d = a.mapping.map(u, 1);
            T3p(a, C3p(a.doc, d), l);
          }
          return a;
        }
      })];
    }
  });
}
function LGe(t, e, n, i) {
  const {
      state: r
    } = t,
    {
      from: s,
      to: o
    } = r.selection,
    a = n ?? s,
    l = i ?? o,
    c = "uuid" in e ? e.uuid : e.id,
    u = "description" in e ? e.secondaryText ?? e.description : e.secondaryText;
  t.chain().focus().deleteRange({
    from: a,
    to: l
  }).insertMention({
    id: c,
    uuid: c,
    label: e.label,
    rawText: e.rawText,
    ...(e.plainText !== void 0 ? {
      plainText: e.plainText
    } : {}),
    mentionType: F0t(e.type) ?? null,
    mentionTypeRaw: e.type,
    ...(e.chipIcon !== void 0 ? {
      chipIcon: e.chipIcon
    } : {}),
    secondaryText: u,
    payload: e.payload
  }).insertContent(" ").run();
}
function jHS(t, e) {
  if (!t) return;
  const n = a3p(t, Kne, {
      mentionChipResolve: M_e,
      onMentionChipAction: void 0,
      onMentionChipContextMenu: void 0,
      readOnlyMentionChrome: !1,
      mentionChipPresentation: void 0
    }),
    i = e.mentionChipResolve ?? M_e,
    r = n.mentionChipResolve !== i;
  n.mentionChipResolve = i, n.onMentionChipAction = e.onMentionChipAction, n.onMentionChipContextMenu = e.onMentionChipContextMenu, n.readOnlyMentionChrome = e.readOnlyMentionChrome ?? !1, n.mentionChipPresentation = e.mentionChipPresentation, r && !t.isDestroyed && t.view.dispatch(t.state.tr.setMeta(E3p, !0).setMeta("addToHistory", !1));
}
function $HS(t, e) {
  const n = IHS(8),
    {
      mentionChipResolve: i,
      onMentionChipAction: r,
      onMentionChipContextMenu: s,
      readOnlyMentionChrome: o,
      mentionChipPresentation: a
    } = e;
  let l, c;
  n[0] !== t || n[1] !== a || n[2] !== i || n[3] !== r || n[4] !== s || n[5] !== o ? (l = () => {
    t && jHS(t, {
      mentionChipResolve: i,
      onMentionChipAction: r,
      onMentionChipContextMenu: s,
      readOnlyMentionChrome: o,
      mentionChipPresentation: a
    });
  }, c = [t, i, r, s, o, a], n[0] = t, n[1] = a, n[2] = i, n[3] = r, n[4] = s, n[5] = o, n[6] = l, n[7] = c) : (l = n[6], c = n[7]), xHS(l, c);
}
var Iwt,
  E3p,
  Mqr,
  Kne,
  I3p,
  qyi,
  Dst = L({
    "MentionChipPlugin.js"() {
      "use strict";

      E(), Dy(), gHS(), wE(), Gbh(), She(), Exa(), pjr(), B0t(), EHS(), Pqr(), R0(), pne(), hit(), Iwt = new lk("mentionChipFocus"), E3p = "mentionChipResolverUpdate", Mqr = "@", Kne = "mentionNode", I3p = "ui-prompt-input-mention-chip--selected", qyi = f3p.extend({
        name: Kne,
        addStorage() {
          return {
            mentionChipResolve: M_e,
            onMentionChipAction: void 0,
            onMentionChipContextMenu: void 0,
            readOnlyMentionChrome: !1,
            mentionChipPresentation: void 0
          };
        },
        addCommands() {
          return {
            insertMention: t => ({
              commands: e
            }) => {
              const n = t.mentionTypeRaw ?? t.mentionType ?? "file",
                i = F0t(String(n)) ?? null;
              return e.insertContent({
                type: this.name,
                attrs: {
                  ...t,
                  mentionTypeRaw: n,
                  mentionType: i
                }
              });
            }
          };
        },
        addNodeView() {
          return kHS(this.options.HTMLAttributes ?? {});
        },
        addProseMirrorPlugins() {
          return [...(this.parent?.() ?? []), new J1({
            key: Iwt,
            state: {
              init: () => !1,
              apply(t, e) {
                const n = t.getMeta(Iwt);
                return typeof n == "boolean" ? n : e;
              }
            },
            props: {
              handleDOMEvents: {
                focus(t) {
                  return Iwt.getState(t.state) !== !0 && t.dispatch(t.state.tr.setMeta(Iwt, !0)), !1;
                },
                blur(t) {
                  return Iwt.getState(t.state) !== !1 && t.dispatch(t.state.tr.setMeta(Iwt, !1)), !1;
                }
              },
              decorations: t => {
                const {
                    doc: e,
                    selection: n
                  } = t,
                  i = [],
                  r = Iwt.getState(t) === !0;
                return e.descendants((s, o) => {
                  s.type.name === this.name && r && !n.empty && n.from < o + s.nodeSize && n.to > o && i.push(kA.node(o, o + s.nodeSize, {
                    class: I3p
                  }));
                }), i.length === 0 ? null : mM.create(e, i);
              }
            }
          })];
        },
        addAttributes() {
          return {
            ...(this.parent?.() ?? {}),
            uuid: {
              default: null,
              parseHTML: e => e.getAttribute("data-mention-uuid"),
              renderHTML: e => e.uuid ? {
                "data-mention-uuid": e.uuid
              } : {}
            },
            rawText: {
              default: null,
              parseHTML: e => e.getAttribute("data-mention-raw-text"),
              renderHTML: e => e.rawText ? {
                "data-mention-raw-text": e.rawText
              } : {}
            },
            plainText: {
              default: null,
              parseHTML: e => e.getAttribute("data-mention-plain-text"),
              renderHTML: e => e.plainText ? {
                "data-mention-plain-text": e.plainText
              } : {}
            },
            chipIcon: {
              default: null,
              parseHTML: e => PHS(e.getAttribute("data-mention-chip-icon-json")),
              renderHTML: e => {
                const n = MHS(e.chipIcon);
                return n ? {
                  "data-mention-chip-icon-json": n
                } : {};
              }
            },
            mentionTypeRaw: {
              default: null,
              parseHTML: e => e.getAttribute("data-mention-type"),
              renderHTML: e => {
                const n = typeof e.mentionTypeRaw == "string" && e.mentionTypeRaw.length > 0 && e.mentionTypeRaw || e.mentionType;
                return n ? {
                  "data-mention-type": String(n)
                } : {};
              }
            },
            mentionType: {
              default: null,
              parseHTML: e => F0t(e.getAttribute("data-mention-type")) ?? null,
              renderHTML: () => ({})
            },
            secondaryText: {
              default: null,
              parseHTML: e => e.getAttribute("data-mention-secondary-text"),
              renderHTML: e => e.secondaryText ? {
                "data-mention-secondary-text": e.secondaryText
              } : {}
            },
            payload: {
              default: null,
              parseHTML: e => AHS(e.getAttribute("data-mention-payload-json")),
              renderHTML: e => {
                const n = RHS(e.payload);
                return n ? {
                  "data-mention-payload-json": n
                } : {};
              }
            }
          };
        },
        renderText({
          node: t
        }) {
          const e = typeof this.options.suggestion?.char == "string" && this.options.suggestion.char.length > 0 ? this.options.suggestion.char : Mqr;
          return Gyi(t.attrs, e);
        },
        renderHTML({
          node: t,
          HTMLAttributes: e
        }) {
          const n = typeof this.options.suggestion?.char == "string" && this.options.suggestion.char.length > 0 ? this.options.suggestion.char : Mqr,
            i = Gyi(t.attrs, n);
          return ["span", UT({
            "data-type": Kne,
            class: q0n,
            ...ljr
          }, this.options.HTMLAttributes, e), i];
        }
      }).configure({
        deleteTriggerWithBackspace: !0,
        HTMLAttributes: {
          class: q0n
        }
      });
    }
  });
import { c as HHS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as WHS } from "./react-runtime/react/esm-index-production.js";
function GHS(t = {}) {
  return {
    name: "commandChip",
    extensions: [zyi.configure({
      HTMLAttributes: {
        class: t.chipClassName ?? "ui-prompt-input-command-chip"
      }
    })]
  };
}
function x3p(t) {
  if (!t) return [];
  const e = [];
  let n = 0,
    i = !0;
  return t.state.doc.descendants(r => {
    if (r.isTextblock) {
      i ? i = !1 : n += 1;
      return;
    }
    if (r.type.name === Ghe) return e.push({
      id: r.attrs.id,
      name: r.attrs.name,
      content: r.attrs.content,
      type: r.attrs.type ?? void 0,
      ...(r.attrs.slashSubject ? {
        slashSubject: r.attrs.slashSubject
      } : {}),
      position: n
    }), n += Z0n(String(r.attrs.name ?? "")).length, !1;
    if (r.type.name === "mentionNode") return n += Gyi(r.attrs).length, !1;
    if (r.type.name === "hardBreak") return n += 1, !1;
    if (r.isText) return n += r.text?.length ?? 0, !1;
  }), e;
}
function aOa(t) {
  t.view.dispatch(t.state.tr.setSelection(r_.atEnd(t.state.doc))), t.view.focus();
}
function qHS(t) {
  return t.commands.command(({
    state: e,
    dispatch: n
  }) => wsa(e, n));
}
function A3p(t) {
  return {
    id: t.id,
    name: t.name,
    ...(t.displayName ? {
      displayName: t.displayName
    } : {}),
    content: t.content ?? "",
    type: t.type,
    slashSubject: t.slashSubject,
    ...(t.description ? {
      description: t.description
    } : {}),
    ...(t.tooltipPath ? {
      tooltipPath: t.tooltipPath
    } : {}),
    ...(t.authorshipLabel ? {
      authorshipLabel: t.authorshipLabel
    } : {}),
    ...(t.sourceUri ? {
      sourceUri: t.sourceUri
    } : {}),
    badgeAppearance: t.badgeAppearance
  };
}
function Dqr(t, e, n) {
  const {
    from: i,
    to: r
  } = t.state.selection;
  t.chain().focus().deleteRange({
    from: i,
    to: r
  }).insertCommand(A3p(e)).insertContent(" ").command(({
    tr: s,
    state: o
  }) => (n && n.length > 0 && t3p(s, o.schema, n), !0)).run();
}
function aGt(t, e, n, i) {
  const {
      state: r
    } = t,
    {
      from: s,
      to: o
    } = r.selection,
    a = n ?? s,
    l = i ?? o;
  t.chain().focus().deleteRange({
    from: a,
    to: l
  }).insertCommand(A3p(e)).insertContent(" ").run();
}
function R3p(t, e) {
  const n = HHS(5),
    {
      onCommandChipClick: i,
      isCommandChipClickable: r
    } = e;
  let s, o;
  n[0] !== t || n[1] !== r || n[2] !== i ? (s = () => {
    if (!t) return;
    const a = a3p(t, Ghe, {
      onCommandChipClick: void 0
    });
    a.onCommandChipClick = i, a.isCommandChipClickable = r;
  }, o = [t, i, r], n[0] = t, n[1] = r, n[2] = i, n[3] = s, n[4] = o) : (s = n[3], o = n[4]), WHS(s, o);
}