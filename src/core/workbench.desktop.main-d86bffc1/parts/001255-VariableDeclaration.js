var w4s,
  YSu,
  UEv = W({
    "MentionChipNodeView.js"() {
      "use strict";

      I(), D0e(), ocu(), lcu(), ABi(), pJe(), REv(), M6i(), w4s = "mentionNode", YSu = DEv(function (t) {
        const n = KSu(53),
          {
            node: i,
            HTMLAttributes: r,
            extensionHTMLAttributes: s,
            editor: o,
            getPos: a
          } = t,
          c = GFs(i.attrs);
        let l;
        n[0] !== o ? (l = {
          editor: o,
          selector: OEv
        }, n[0] = o, n[1] = l) : l = n[1];
        const u = iAi(l);
        let h;
        n[2] !== o ? (h = {
          editor: o,
          selector: FEv
        }, n[2] = o, n[3] = h) : h = n[3];
        const p = iAi(h),
          g = u?.matches?.(c) === !1 ? void 0 : u;
        let f;
        n[4] !== o ? (f = k4s(o), n[4] = o, n[5] = f) : f = n[5];
        const {
            onMentionChipAction: v,
            onMentionChipContextMenu: b,
            readOnlyMentionChrome: y
          } = f,
          w = p(c),
          E = (w.tooltipText ?? w.primaryText).trim(),
          x = w.tooltipContent ? void 0 : E,
          A = c.mentionType === "clipboard" && c.plainText && !y ? c.plainText : void 0;
        let M;
        n[6] !== o || n[7] !== A || n[8] !== a || n[9] !== i.nodeSize ? (M = () => {
          const ue = a();
          A === void 0 || !o.isEditable || ue === void 0 || o.chain().focus().insertContentAt({
            from: ue,
            to: ue + i.nodeSize
          }, AEv(A)).run();
        }, n[6] = o, n[7] = A, n[8] = a, n[9] = i.nodeSize, n[10] = M) : M = n[10];
        const D = M;
        let L;
        n[11] !== w.action || n[12] !== v ? (L = ue => {
          v?.(w.action, {
            metaKey: ue.metaKey,
            ctrlKey: ue.ctrlKey
          });
        }, n[11] = w.action, n[12] = v, n[13] = L) : L = n[13];
        const O = L;
        let F;
        A !== void 0 ? F = D : w.action.kind !== "noop" && v && (F = O);
        let H;
        n[14] !== c || n[15] !== w || n[16] !== b ? (H = ue => {
          b?.(ue.nativeEvent, w, c) === !0 && (ue.preventDefault(), ue.stopPropagation());
        }, n[14] = c, n[15] = w, n[16] = b, n[17] = H) : H = n[17];
        const B = H;
        let G;
        n[18] !== r || n[19] !== s ? (G = LEv(s, r), delete G.class, n[18] = r, n[19] = s, n[20] = G) : G = n[20];
        const j = s?.class,
          q = r?.class;
        let z;
        n[21] !== j || n[22] !== q ? (z = [j, q].filter(BEv), n[21] = j, n[22] = q, n[23] = z) : z = n[23];
        const Z = z.join(" ") || void 0;
        let X;
        n[24] !== g ? (X = PEv(g), n[24] = g, n[25] = X) : X = n[25];
        let K;
        n[26] !== Z || n[27] !== X || n[28] !== G ? (K = WJe(f_t, {
          as: "span",
          ...G,
          className: Z,
          style: X
        }), n[26] = Z, n[27] = X, n[28] = G, n[29] = K) : K = n[29];
        const Q = y ? "true" : void 0;
        let te;
        n[30] !== w.icon || n[31] !== w.iconColor ? (te = WJe(Nde.Icon, {
          children: WJe(Nde.Glyph, {
            icon: w.icon,
            color: w.iconColor
          })
        }), n[30] = w.icon, n[31] = w.iconColor, n[32] = te) : te = n[32];
        let ee;
        n[33] !== w.primaryText ? (ee = WJe(Nde.Label, {
          children: w.primaryText
        }), n[33] = w.primaryText, n[34] = ee) : ee = n[34];
        let ne;
        n[35] !== w.secondaryText ? (ne = w.secondaryText ? WJe(Nde.Detail, {
          children: w.secondaryText
        }) : null, n[35] = w.secondaryText, n[36] = ne) : ne = n[36];
        let oe;
        n[37] !== w.statusDot ? (oe = w.statusDot ? WJe(Nde.Status, {
          status: w.statusDot
        }) : null, n[37] = w.statusDot, n[38] = oe) : oe = n[38];
        let ce;
        n[39] !== w.chipColor || n[40] !== B || n[41] !== x || n[42] !== F || n[43] !== K || n[44] !== Q || n[45] !== te || n[46] !== ee || n[47] !== ne || n[48] !== oe ? (ce = MEv(Nde.Root, {
          render: K,
          "data-type": w4s,
          "data-read-only-mention": Q,
          title: x,
          color: w.chipColor,
          onActivate: F,
          onContextMenu: B,
          children: [te, ee, ne, oe]
        }), n[39] = w.chipColor, n[40] = B, n[41] = x, n[42] = F, n[43] = K, n[44] = Q, n[45] = te, n[46] = ee, n[47] = ne, n[48] = oe, n[49] = ce) : ce = n[49];
        let le;
        return n[50] !== w || n[51] !== ce ? (le = WJe(ccu, {
          chip: w,
          children: ce
        }), n[50] = w, n[51] = ce, n[52] = le) : le = n[52], le;
      });
    }
  });
import { c as $Ev } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as HEv } from "./react-runtime/react/esm-index-production.js";
function NRn(e, t = P6i) {
  if (typeof e.plainText == "string") return e.plainText;
  const n = e.rawText ?? e.label ?? e.uuid ?? "";
  return n.length > 0 ? `${t}${n}` : "";
}
function WEv(e) {
  if (e) try {
    const t = JSON.parse(e);
    return y7t(t);
  } catch {
    return;
  }
}
function GEv(e) {
  if (e) try {
    return JSON.stringify(e);
  } catch {
    return;
  }
}
function jEv(e) {
  if (e) try {
    return WFs(JSON.parse(e));
  } catch {
    return;
  }
}
function VEv(e) {
  const t = WFs(e);
  return t === void 0 ? void 0 : JSON.stringify(t);
}
function XSu(e) {
  return e ? e.isText ? e.text?.length ?? 0 : e.type.name === "commandNode" ? 1 + (e.attrs.name?.length ?? 0) : e.type.name === Tq ? NRn(e.attrs).length : 0 : 0;
}
function qEv(e) {
  if (!e) return [];
  const t = [];
  return e.state.doc.descendants((n, i) => {
    if (n.type.name !== Tq) return;
    let r = 0;
    e.state.doc.nodesBetween(0, i, o => {
      r += XSu(o);
    });
    const s = jFs(n.attrs);
    s && t.push({
      ...s,
      position: r
    });
  }), t;
}
function zEv(e) {
  let t = !1;
  return e.descendants(n => {
    if (n.type.name === Tq) return t = !0, !1;
  }), t;
}
function ZSu(e) {
  return {
    id: e.uuid,
    uuid: e.uuid,
    label: e.label,
    rawText: e.rawText,
    ...(e.plainText !== void 0 ? {
      plainText: e.plainText
    } : {}),
    mentionType: pSt(e.type) ?? null,
    mentionTypeRaw: e.type,
    ...(e.chipIcon !== void 0 ? {
      chipIcon: e.chipIcon
    } : {}),
    secondaryText: e.secondaryText,
    payload: e.payload
  };
}
function C4s(e, t) {
  const n = [];
  return e.descendants((i, r) => {
    if (i.type.name !== Tq) return;
    const s = i.attrs.uuid;
    typeof s == "string" && (t === void 0 || s.startsWith(t)) && n.push({
      node: i,
      pos: r
    });
  }), n;
}
function QSu(e, t) {
  const n = Math.max(0, Math.min(t, e.content.size));
  if (e.resolve(n).parent.inlineContent) return n;
  let i;
  return e.descendants((r, s) => i !== void 0 ? !1 : r.isTextblock ? (i = s + 1, !1) : !0), i ?? n;
}
function JSu(e, t, n) {
  e.insert(t, n);
  const i = t + n.nodeSize,
    r = e.doc.resolve(i).nodeAfter;
  return r?.isText && /^\s/.test(r.text ?? "") ? i : (e.insertText(" ", i), i + 1);
}
function KEv(e, t) {
  const n = t.pos + t.node.nodeSize,
    i = e.doc.resolve(n).nodeAfter,
    r = i?.isText && /^\s/.test(i.text ?? "") ? 1 : 0;
  e.delete(t.pos, n + r);
}
function YEv(e, t, n) {
  const i = new Map(t.map(p => [p.uuid, p])),
    {
      state: r
    } = e,
    s = new Set(),
    o = [];
  for (const p of C4s(r.doc, void 0)) {
    const g = p.node.attrs.uuid;
    s.add(g), (n?.managedUuidPrefix === void 0 || g.startsWith(n.managedUuidPrefix)) && !i.has(g) && o.push(p);
  }
  const a = [...i.values()].filter(p => !s.has(p.uuid));
  if (o.length === 0 && a.length === 0) return;
  const c = r.tr,
    l = o[0]?.pos ?? r.selection.from;
  for (let p = o.length - 1; p >= 0; p--) KEv(c, o[p]);
  const u = r.schema.nodes[Tq];
  let h = QSu(c.doc, c.mapping.map(l, -1));
  for (const p of a) h = JSu(c, h, u.create(ZSu(p)));
  e.view.dispatch(c.setMeta("addToHistory", !1).setMeta(HFs, !0)), a.length > 0 && e.view.focus();
}
function XEv(e, t) {
  let n = e;
  for (const i of t) n = i.mapping.map(n, -1);
  return n;
}
function ZEv(e) {
  let t = !1;
  for (const n of e) for (const [i, r] of n.steps.entries()) {
    if (!(r instanceof Rse) || r.slice.content.size > 0) return !1;
    const s = n.docs[i];
    if (s.textBetween(r.from, r.to, "", "").trim() !== "") return !1;
    s.nodesBetween(r.from, r.to, o => {
      o.type.name === Tq && (t = !0);
    });
  }
  return t;
}
function QEv(e) {
  return SS.create({
    name: "managedMentions",
    addProseMirrorPlugins() {
      return [new Db({
        key: new Xy("managedMentions"),
        appendTransaction(t, n, i) {
          const r = e.getManagedUuidPrefix();
          if (r === void 0 || !t.some(c => c.docChanged) || t.some(c => c.getMeta("addToHistory") === !1 || c.getMeta(HFs) === !0) || ZEv(t)) return null;
          const s = new Set(C4s(i.doc, r).map(({
              node: c
            }) => c.attrs.uuid)),
            o = C4s(n.doc, r).filter(({
              node: c
            }) => !s.has(c.attrs.uuid));
          if (o.length === 0) return null;
          const a = i.tr;
          for (const {
            node: c,
            pos: l
          } of o) {
            const u = XEv(l, t),
              h = a.mapping.map(u, 1);
            JSu(a, QSu(a.doc, h), c);
          }
          return a;
        }
      })];
    }
  });
}
function D6i(e, t, n, i) {
  const {
      state: r
    } = e,
    {
      from: s,
      to: o
    } = r.selection,
    a = n ?? s,
    c = i ?? o,
    l = "uuid" in t ? t.uuid : t.id,
    u = "description" in t ? t.secondaryText ?? t.description : t.secondaryText;
  e.chain().focus().deleteRange({
    from: a,
    to: c
  }).insertMention({
    id: l,
    uuid: l,
    label: t.label,
    rawText: t.rawText,
    ...(t.plainText !== void 0 ? {
      plainText: t.plainText
    } : {}),
    mentionType: pSt(t.type) ?? null,
    mentionTypeRaw: t.type,
    ...(t.chipIcon !== void 0 ? {
      chipIcon: t.chipIcon
    } : {}),
    secondaryText: u,
    payload: t.payload
  }).insertContent(" ").run();
}
function JEv(e, t) {
  if (!e) return;
  const n = USu(e, Tq, {
      mentionChipResolve: EPe,
      onMentionChipAction: void 0,
      onMentionChipContextMenu: void 0,
      readOnlyMentionChrome: !1,
      mentionChipPresentation: void 0
    }),
    i = t.mentionChipResolve ?? EPe,
    r = n.mentionChipResolve !== i;
  n.mentionChipResolve = i, n.onMentionChipAction = t.onMentionChipAction, n.onMentionChipContextMenu = t.onMentionChipContextMenu, n.readOnlyMentionChrome = t.readOnlyMentionChrome ?? !1, n.mentionChipPresentation = t.mentionChipPresentation, r && !e.isDestroyed && e.view.dispatch(e.state.tr.setMeta(eku, !0).setMeta("addToHistory", !1));
}
function eIv(e, t) {
  const n = $Ev(8),
    {
      mentionChipResolve: i,
      onMentionChipAction: r,
      onMentionChipContextMenu: s,
      readOnlyMentionChrome: o,
      mentionChipPresentation: a
    } = t;
  let c, l;
  n[0] !== e || n[1] !== a || n[2] !== i || n[3] !== r || n[4] !== s || n[5] !== o ? (c = () => {
    e && JEv(e, {
      mentionChipResolve: i,
      onMentionChipAction: r,
      onMentionChipContextMenu: s,
      readOnlyMentionChrome: o,
      mentionChipPresentation: a
    });
  }, l = [e, i, r, s, o, a], n[0] = e, n[1] = a, n[2] = i, n[3] = r, n[4] = s, n[5] = o, n[6] = c, n[7] = l) : (c = n[6], l = n[7]), HEv(c, l);
}
var GJe,
  eku,
  P6i,
  Tq,
  tku,
  nku,
  jJe = W({
    "MentionChipPlugin.js"() {
      "use strict";

      I(), D_(), xEv(), v1(), hgl(), Pee(), ncu(), ABi(), pJe(), UEv(), M6i(), fk(), JV(), N6e(), GJe = new Xy("mentionChipFocus"), eku = "mentionChipResolverUpdate", P6i = "@", Tq = "mentionNode", tku = "ui-prompt-input-mention-chip--selected", nku = zSu.extend({
        name: Tq,
        addStorage() {
          return {
            mentionChipResolve: EPe,
            onMentionChipAction: void 0,
            onMentionChipContextMenu: void 0,
            readOnlyMentionChrome: !1,
            mentionChipPresentation: void 0
          };
        },
        addCommands() {
          return {
            insertMention: e => ({
              commands: t
            }) => {
              const n = e.mentionTypeRaw ?? e.mentionType ?? "file",
                i = pSt(String(n)) ?? null;
              return t.insertContent({
                type: this.name,
                attrs: {
                  ...e,
                  mentionTypeRaw: n,
                  mentionType: i
                }
              });
            }
          };
        },
        addNodeView() {
          return NEv(this.options.HTMLAttributes ?? {});
        },
        addProseMirrorPlugins() {
          return [...(this.parent?.() ?? []), new Db({
            key: GJe,
            state: {
              init: () => !1,
              apply(e, t) {
                const n = e.getMeta(GJe);
                return typeof n == "boolean" ? n : t;
              }
            },
            props: {
              handleDOMEvents: {
                focus(e) {
                  return GJe.getState(e.state) !== !0 && e.dispatch(e.state.tr.setMeta(GJe, !0)), !1;
                },
                blur(e) {
                  return GJe.getState(e.state) !== !1 && e.dispatch(e.state.tr.setMeta(GJe, !1)), !1;
                }
              },
              decorations: e => {
                const {
                    doc: t,
                    selection: n
                  } = e,
                  i = [],
                  r = GJe.getState(e) === !0;
                return t.descendants((s, o) => {
                  s.type.name === this.name && r && !n.empty && n.from < o + s.nodeSize && n.to > o && i.push(rT.node(o, o + s.nodeSize, {
                    class: tku
                  }));
                }), i.length === 0 ? null : wx.create(t, i);
              }
            }
          })];
        },
        addAttributes() {
          return {
            ...(this.parent?.() ?? {}),
            uuid: {
              default: null,
              parseHTML: t => t.getAttribute("data-mention-uuid"),
              renderHTML: t => t.uuid ? {
                "data-mention-uuid": t.uuid
              } : {}
            },
            rawText: {
              default: null,
              parseHTML: t => t.getAttribute("data-mention-raw-text"),
              renderHTML: t => t.rawText ? {
                "data-mention-raw-text": t.rawText
              } : {}
            },
            plainText: {
              default: null,
              parseHTML: t => t.getAttribute("data-mention-plain-text"),
              renderHTML: t => t.plainText ? {
                "data-mention-plain-text": t.plainText
              } : {}
            },
            chipIcon: {
              default: null,
              parseHTML: t => jEv(t.getAttribute("data-mention-chip-icon-json")),
              renderHTML: t => {
                const n = VEv(t.chipIcon);
                return n ? {
                  "data-mention-chip-icon-json": n
                } : {};
              }
            },
            mentionTypeRaw: {
              default: null,
              parseHTML: t => t.getAttribute("data-mention-type"),
              renderHTML: t => {
                const n = typeof t.mentionTypeRaw == "string" && t.mentionTypeRaw.length > 0 && t.mentionTypeRaw || t.mentionType;
                return n ? {
                  "data-mention-type": String(n)
                } : {};
              }
            },
            mentionType: {
              default: null,
              parseHTML: t => pSt(t.getAttribute("data-mention-type")) ?? null,
              renderHTML: () => ({})
            },
            secondaryText: {
              default: null,
              parseHTML: t => t.getAttribute("data-mention-secondary-text"),
              renderHTML: t => t.secondaryText ? {
                "data-mention-secondary-text": t.secondaryText
              } : {}
            },
            payload: {
              default: null,
              parseHTML: t => WEv(t.getAttribute("data-mention-payload-json")),
              renderHTML: t => {
                const n = GEv(t.payload);
                return n ? {
                  "data-mention-payload-json": n
                } : {};
              }
            }
          };
        },
        renderText({
          node: e
        }) {
          const t = typeof this.options.suggestion?.char == "string" && this.options.suggestion.char.length > 0 ? this.options.suggestion.char : P6i;
          return NRn(e.attrs, t);
        },
        renderHTML({
          node: e,
          HTMLAttributes: t
        }) {
          const n = typeof this.options.suggestion?.char == "string" && this.options.suggestion.char.length > 0 ? this.options.suggestion.char : P6i,
            i = NRn(e.attrs, n);
          return ["span", t0({
            "data-type": Tq,
            class: EBi,
            ...$Fs
          }, this.options.HTMLAttributes, t), i];
        }
      }).configure({
        deleteTriggerWithBackspace: !0,
        HTMLAttributes: {
          class: EBi
        }
      });
    }
  });
import { c as tIv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as nIv } from "./react-runtime/react/esm-index-production.js";
function iIv(e) {
  if (!e) return [];
  const t = [];
  let n = 0,
    i = !0;
  return e.state.doc.descendants(r => {
    if (r.isTextblock) {
      i ? i = !1 : n += 1;
      return;
    }
    if (r.type.name === $_e) return t.push({
      id: r.attrs.id,
      name: r.attrs.name,
      content: r.attrs.content,
      type: r.attrs.type ?? void 0,
      ...(r.attrs.slashSubject ? {
        slashSubject: r.attrs.slashSubject
      } : {}),
      position: n
    }), n += w7t(String(r.attrs.name ?? "")).length, !1;
    if (r.type.name === "mentionNode") return n += NRn(r.attrs).length, !1;
    if (r.type.name === "hardBreak") return n += 1, !1;
    if (r.isText) return n += r.text?.length ?? 0, !1;
  }), t;
}
function rIv(e) {
  return e.commands.command(({
    state: t,
    dispatch: n
  }) => p_s(t, n));
}
function sIv(e) {
  return {
    id: e.id,
    name: e.name,
    ...(e.displayName ? {
      displayName: e.displayName
    } : {}),
    content: e.content ?? "",
    type: e.type,
    slashSubject: e.slashSubject,
    ...(e.description ? {
      description: e.description
    } : {}),
    ...(e.tooltipPath ? {
      tooltipPath: e.tooltipPath
    } : {}),
    ...(e.authorshipLabel ? {
      authorshipLabel: e.authorshipLabel
    } : {}),
    ...(e.sourceUri ? {
      sourceUri: e.sourceUri
    } : {}),
    badgeAppearance: e.badgeAppearance
  };
}
function L6i(e, t, n, i) {
  const {
      state: r
    } = e,
    {
      from: s,
      to: o
    } = r.selection,
    a = n ?? s,
    c = i ?? o;
  e.chain().focus().deleteRange({
    from: a,
    to: c
  }).insertCommand(sIv(t)).insertContent(" ").run();
}
function oIv(e, t) {
  const n = tIv(5),
    {
      onCommandChipClick: i,
      isCommandChipClickable: r
    } = t;
  let s, o;
  n[0] !== e || n[1] !== r || n[2] !== i ? (s = () => {
    if (!e) return;
    const a = USu(e, $_e, {
      onCommandChipClick: void 0
    });
    a.onCommandChipClick = i, a.isCommandChipClickable = r;
  }, o = [e, i, r], n[0] = e, n[1] = r, n[2] = i, n[3] = s, n[4] = o) : (s = n[3], o = n[4]), nIv(s, o);
}
var iku,
  VJe,
  rku,
  sku,
  oku,
  N6i = W({
    "CommandChipPlugin.js"() {
      "use strict";

      I(), Ac(), D_(), b_s(), v1(), Pee(), fAn(), TEv(), _Je(), jJe(), M6i(), fk(), JV(), __s(), iku = "ui-prompt-input-command-chip--selected", VJe = new Xy("commandChipFocus"), rku = "Search or Paste Link", sku = new Set(["glass-action-add-plugin"]), oku = k2.create({
        name: $_e,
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
          return CEv();
        },
        addAttributes() {
          return {
            id: {
              default: null,
              parseHTML: e => e.getAttribute("data-command-id"),
              renderHTML: e => ({
                "data-command-id": e.id
              })
            },
            name: {
              default: null,
              parseHTML: e => e.getAttribute("data-command-name"),
              renderHTML: e => ({
                "data-command-name": e.name
              })
            },
            content: {
              default: "",
              parseHTML: e => e.getAttribute("data-command-content"),
              renderHTML: e => ({
                "data-command-content": e.content
              })
            },
            type: {
              default: null,
              parseHTML: e => e.getAttribute("data-command-type"),
              renderHTML: e => e.type ? {
                "data-command-type": e.type
              } : {}
            },
            slashSubject: {
              default: null,
              rendered: !1,
              parseHTML: () => null
            },
            description: {
              default: "",
              parseHTML: e => e.getAttribute("data-command-description"),
              renderHTML: e => e.description ? {
                "data-command-description": e.description
              } : {}
            },
            tooltipPath: {
              default: "",
              parseHTML: e => e.getAttribute("data-command-tooltip-path"),
              renderHTML: e => e.tooltipPath ? {
                "data-command-tooltip-path": e.tooltipPath
              } : {}
            },
            authorshipLabel: {
              default: "",
              parseHTML: e => e.getAttribute("data-command-authorship-label"),
              renderHTML: e => e.authorshipLabel ? {
                "data-command-authorship-label": e.authorshipLabel
              } : {}
            },
            sourceUri: {
              default: null,
              parseHTML: e => e.getAttribute("data-command-source-uri"),
              renderHTML: e => e.sourceUri ? {
                "data-command-source-uri": e.sourceUri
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
          node: e,
          HTMLAttributes: t
        }) {
          return ["span", t0({
            "data-type": "command",
            class: "ui-prompt-input-command-chip"
          }, t), S3s(e.attrs)];
        },
        renderText({
          node: e
        }) {
          return w7t(e.attrs.name ?? "");
        },
        addCommands() {
          return {
            insertCommand: e => ({
              commands: t
            }) => t.insertContent({
              type: this.name,
              attrs: e
            })
          };
        },
        addProseMirrorPlugins() {
          return [new Db({
            appendTransaction: (e, t, n) => {
              if (!e.some(s => s.docChanged)) return null;
              const i = [];
              if (n.doc.descendants((s, o) => {
                s.type.name === $_e && s.childCount > 0 && i.push({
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
          }), new Db({
            key: VJe,
            state: {
              init: () => !1,
              apply(e, t) {
                const n = e.getMeta(VJe);
                return typeof n == "boolean" ? n : t;
              }
            },
            props: {
              handleDOMEvents: {
                focus(e) {
                  return VJe.getState(e.state) !== !0 && e.dispatch(e.state.tr.setMeta(VJe, !0)), !1;
                },
                blur(e) {
                  return VJe.getState(e.state) !== !1 && e.dispatch(e.state.tr.setMeta(VJe, !1)), !1;
                }
              },
              decorations: e => {
                const {
                    doc: t,
                    selection: n
                  } = e,
                  i = [],
                  r = VJe.getState(e) === !0;
                return t.descendants((s, o) => {
                  if (s.type.name !== this.name || (r && !n.empty && n.from < o + s.nodeSize && n.to > o && i.push(rT.node(o, o + s.nodeSize, {
                    class: iku
                  })), !sku.has(String(s.attrs.id ?? "")))) return;
                  const a = o + s.nodeSize,
                    c = t.textBetween(a, t.content.size, `
`, h => h.type.name === $_e ? w7t(h.attrs.name ?? "") : "");
                  if (c.trim().length > 0) return;
                  const l = c.match(/^\s*/)?.[0]?.length ?? 0,
                    u = a + l;
                  i.push(rT.widget(u, () => {
                    const h = document.createElement("span");
                    return h.className = ["ui-prompt-input-command-chip__search-placeholder", Pn(TPe.searchPlaceholder).className].filter(Boolean).join(" "), h.textContent = rku, h.setAttribute("aria-hidden", "true"), h.contentEditable = "false", h;
                  }, {
                    side: 1,
                    ignoreSelection: !0
                  }));
                }), i.length === 0 ? null : wx.create(t, i);
              }
            }
          })];
        }
      });
    }
  });
function aIv(e) {
  if (typeof e != "object" || e === null || !("key" in e)) return;
  const t = Reflect.get(e, "key");
  return typeof t == "string" ? t : void 0;
}
function cIv(e) {
  const t = e.state.plugins,
    n = t.find(r => aIv(r.spec.key)?.startsWith("history$"));
  if (!n) return;
  const i = e.state.reconfigure({
    plugins: t.filter(r => r !== n)
  });
  e.view.updateState(i.reconfigure({
    plugins: t
  }));
}
function T4s(e, t, n = {}) {
  const {
      caret: i,
      ...r
    } = n,
    s = e.chain().setContent(t, r).command(({
      tr: o
    }) => {
      const a = i === void 0 ? void 0 : Math.max(0, Math.min(i, o.doc.content.size));
      return o.setSelection(a === void 0 ? lb.atEnd(o.doc) : lb.near(o.doc.resolve(a))), !0;
    }).setMeta("addToHistory", !1).run();
  return s && cIv(e), s;
}
var aku,
  cku = W({
    "hydratePromptInputContent.js"() {
      "use strict";

      I(), HJe(), v1(), fk(), aku = {
        type: "doc",
        content: [{
          type: "paragraph"
        }]
      };
    }
  });
function E4s(e) {
  return e.top + e.height / 2;
}
function lIv(e, t) {
  const n = e.midYSum / e.count,
    i = Math.max(e.maxHeight, t.height) / 2;
  return Math.abs(E4s(t) - n) < i;
}
function uIv(e, t) {
  if (e.height >= t) return e;
  const n = e.top + e.height / 2;
  return {
    ...e,
    top: n - t / 2,
    height: t
  };
}
function I4s(e) {
  return e.top + e.height;
}
function dIv(e) {
  const t = [...e].sort((r, s) => r - s),
    n = Math.floor(t.length / 2),
    i = t[n];
  return t.length % 2 === 1 ? i : (t[n - 1] + i) / 2;
}
function hIv(e) {
  const t = [...e].sort((p, g) => p.top - g.top),
    n = t.length - 1,
    i = t.slice(0, n).map((p, g) => (I4s(p) + t[g + 1].top) / 2),
    r = t.slice(0, n).map((p, g) => (t[g + 1].top - I4s(p)) / 2),
    s = Math.max(0, dIv(r));
  let o = t[0].top - s,
    a = I4s(t[n]) + s;
  const c = t.reduce((p, g) => p + g.height, 0),
    l = c - (a - o);
  l > 0 && (o -= l / 2, a += l / 2);
  const u = [o];
  let h = c;
  for (let p = 0; p < n; p++) {
    const g = t[p];
    h -= g.height;
    const f = u[p] + g.height,
      v = a - h;
    u.push(Math.min(Math.max(i[p], f), v));
  }
  return u.push(a), t.map((p, g) => ({
    ...p,
    top: u[g],
    height: u[g + 1] - u[g]
  }));
}
function pIv(e, t = {}) {
  const n = Array.from(e).filter(h => h.width > 0 && h.height > 0),
    i = (t.blankLineStubs ?? []).filter(h => h.height > 0).map(h => ({
      left: h.left,
      top: h.top,
      right: h.left + x4s,
      bottom: h.top + h.height,
      width: x4s,
      height: h.height
    })),
    r = [...n, ...i];
  if (r.length === 0) return [];
  const s = [...r].sort((h, p) => h.top - p.top || h.left - p.left);
  let o = 0;
  for (const h of s) o = Math.max(o, h.height);
  const a = [];
  let c = 0;
  for (const h of s) {
    const p = h.top - o / 2;
    for (; c < a.length && a[c].midYSum / a[c].count <= p;) c++;
    let g;
    for (let f = c; f < a.length; f++) {
      const v = a[f];
      if (lIv(v, h)) {
        g = v;
        break;
      }
    }
    g ? (g.count++, g.midYSum += E4s(h), g.maxHeight = Math.max(g.maxHeight, h.height), g.left = Math.min(g.left, h.left), g.right = Math.max(g.right, h.right), g.top = Math.min(g.top, h.top), g.bottom = Math.max(g.bottom, h.bottom)) : a.push({
      count: 1,
      midYSum: E4s(h),
      maxHeight: h.height,
      left: h.left,
      right: h.right,
      top: h.top,
      bottom: h.bottom
    });
  }
  const l = a.map(h => ({
    left: h.left,
    top: h.top,
    width: h.right - h.left,
    height: h.bottom - h.top
  }));
  if (l.length > 1) return hIv(l);
  const u = t.minHeight;
  return u != null && u > 0 ? [uIv(l[0], u)] : l;
}
var x4s,
  mIv = W({
    "merge-selection-line-bands.js"() {
      "use strict";

      I(), x4s = 6;
    }
  });
function lku(e) {
  return e.closest(`.${A4s}`) ?? e.parentElement ?? e;
}
function gIv(e) {
  const t = lku(e),
    n = t.querySelector(`:scope > .${O6i}`);
  if (n) return n;
  const i = e.ownerDocument.createElement("div");
  return i.className = O6i, i.setAttribute("aria-hidden", "true"), t.insertBefore(i, t.firstChild), i;
}
function fIv(e) {
  const {
      selection: t
    } = e.state,
    n = [],
    i = [];
  return e.state.doc.nodesBetween(t.from, t.to, (r, s) => {
    if (!r.isTextblock) return !0;
    const o = s + 1,
      a = s + r.nodeSize - 1,
      c = Math.max(t.from, o),
      l = Math.min(t.to, a);
    if (l > c) {
      try {
        const u = e.domAtPos(c),
          h = e.domAtPos(l),
          p = e.dom.ownerDocument.createRange();
        p.setStart(u.node, u.offset), p.setEnd(h.node, h.offset);
        for (const g of Array.from(p.getClientRects())) g.width > 0 && g.height > 0 && n.push(g);
      } catch {
        return !1;
      }
      return !1;
    }
    if (r.content.size === 0 && t.from <= o && t.to >= s + r.nodeSize) try {
      const {
        left: u,
        top: h,
        right: p,
        bottom: g
      } = e.coordsAtPos(o);
      i.push(new DOMRect(u, h, p - u, g - h));
    } catch {
      return !1;
    }
    return !1;
  }), {
    fragments: n,
    blankLineStubs: i
  };
}
function vIv(e) {
  const n = e.ownerDocument.defaultView?.getComputedStyle(e).getPropertyValue("--cursor-height-sm") ?? "",
    i = Number.parseFloat(n.trim());
  return Number.isFinite(i) && i > 0 ? i : 24;
}
function ORn(e) {
  const t = e.dom,
    n = gIv(t);
  if (!e.hasFocus() || e.state.selection.empty) {
    n.replaceChildren();
    return;
  }
  const {
      fragments: i,
      blankLineStubs: r
    } = fIv(e),
    s = pIv(i, {
      blankLineStubs: r,
      minHeight: vIv(t)
    });
  if (s.length === 0) {
    n.replaceChildren();
    return;
  }
  const o = n.getBoundingClientRect(),
    a = t.ownerDocument,
    c = a.createDocumentFragment();
  for (const l of s) {
    const u = a.createElement("div");
    u.className = uku, u.style.top = `${l.top - o.top}px`, u.style.left = `${l.left - o.left}px`, u.style.width = `${l.width}px`, u.style.height = `${l.height}px`, c.appendChild(u);
  }
  n.replaceChildren(c);
}
function _Iv() {
  return SS.create({
    name: "promptSelectionOverlay",
    addProseMirrorPlugins() {
      return [new Db({
        key: dku,
        props: {
          handleDOMEvents: {
            focus: e => (ORn(e), !1),
            blur: e => (ORn(e), !1)
          }
        },
        view: e => {
          const t = typeof ResizeObserver < "u" ? new ResizeObserver(() => ORn(e)) : null;
          return t?.observe(e.dom), ORn(e), {
            update: (n, i) => {
              const r = !i.selection.eq(n.state.selection),
                s = !n.state.selection.empty && !i.doc.eq(n.state.doc);
              (r || s) && ORn(n);
            },
            destroy: () => {
              t?.disconnect(), lku(e.dom).querySelector(`:scope > .${O6i}`)?.remove();
            }
          };
        }
      })];
    }
  });
}
var A4s,
  O6i,
  uku,
  dku,
  bIv = W({
    "PromptSelectionOverlayExtension.js"() {
      "use strict";

      I(), D_(), v1(), mIv(), fk(), A4s = "ui-prompt-input-editor__content", O6i = "ui-prompt-input-selection-overlay", uku = "ui-prompt-input-selection-band", dku = new Xy("promptSelectionOverlay");
    }
  });
function yIv(e) {
  return e === void 0 ? "- " : `${e}. `;
}
function SIv(e) {
  return " ".repeat(e.length);
}
function kIv(e) {
  const t = e?.start;
  return typeof t == "number" && Number.isFinite(t) && t >= 1 ? Math.floor(t) : 1;
}
var wIv = W({
  "promptInputListMarkers.js"() {
    "use strict";

    I();
  }
});
function R4s(e, t, n) {
  t.forEachChild(e, (i, r) => {
    CIv(i, t, n, null, r);
  });
}
function CIv(e, t, n, i, r) {
  const s = t.typeName(e);
  if (s === "bulletList" || s === "orderedList") {
    hku(e, t, n, i ?? "", r);
    return;
  }
  const o = i ?? "";
  n({
    prefix: o,
    continuationIndent: o,
    block: e,
    pos: r
  });
}
function hku(e, t, n, i, r) {
  const s = t.typeName(e) === "orderedList" ? kIv(t.attrs(e)) : void 0;
  let o = 0;
  t.forEachChild(e, (a, c) => {
    TIv(a, t, n, i, s === void 0 ? void 0 : s + o, r + 1 + c), o += 1;
  });
}
function TIv(e, t, n, i, r, s) {
  const o = yIv(r),
    a = i + o,
    c = i + SIv(o);
  let l = !0,
    u = !1;
  t.forEachChild(e, (h, p) => {
    u = !0;
    const g = s + 1 + p,
      f = t.typeName(h);
    if (f === "bulletList" || f === "orderedList") {
      l && (l = !1, n({
        prefix: a,
        continuationIndent: c,
        block: null,
        pos: s
      })), hku(h, t, n, c, g);
      return;
    }
    if (l) {
      l = !1, n({
        prefix: a,
        continuationIndent: c,
        block: h,
        pos: g
      });
      return;
    }
    n({
      prefix: c,
      continuationIndent: c,
      block: h,
      pos: g
    });
  }), u || n({
    prefix: a,
    continuationIndent: c,
    block: null,
    pos: s
  });
}
var M4s,
  pku,
  D4s = W({
    "promptInputPlainTextWalk.js"() {
      "use strict";

      I(), wIv(), M4s = {
        typeName(e) {
          return e.type.name;
        },
        attrs(e) {
          return e.attrs;
        },
        forEachChild(e, t) {
          e.forEach((n, i) => {
            t(n, i);
          });
        }
      }, pku = {
        typeName(e) {
          return e.type ?? "";
        },
        attrs(e) {
          return e.attrs;
        },
        forEachChild(e, t) {
          for (const n of e.content ?? []) t(n, 0);
        }
      };
    }
  });
function EIv() {
  return {
    text: "",
    commands: [],
    mentions: [],
    hasText: !1,
    hasCommands: !1,
    hasMentions: !1
  };
}
function IIv() {
  return {
    text: "",
    hasText: !1,
    hasCommands: !1,
    hasMentions: !1,
    hasContentBesidesListScaffolding: !1,
    hasLineBreak: !1
  };
}
function mku(e) {
  return e.marks.some(t => t.type.spec.code) ? "`" : "";
}
function xIv(e, t, n) {
  if (e.isTextblock) {
    e.forEach(i => {
      P4s(i, t, n);
    });
    return;
  }
  P4s(e, t, n);
}