import { jsx as Fcm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kfS({
  id: e,
  onSelect: t
}) {
  return {
    id: e,
    name: "Back",
    type: "action",
    icon: Fcm(ki, {
      color: "tertiary",
      name: "arrow-left",
      size: "sm"
    }),
    trayTrailing: Fcm(rDi, {
      shortcut: "ESC",
      size: "sm"
    }),
    isNavigationRow: !0,
    closeOnSelect: !1,
    onSelect: t
  };
}
C9n(), a_(), I();
function wfS(e, t) {
  return e !== void 0 && e.anchoredTrayMode === t.anchoredTrayMode && e.resolveChip === t.resolveChip && e.renderPastChatTooltip === t.renderPastChatTooltip && e.renderPastChatIcon === t.renderPastChatIcon && e.resolveMentionTooltip === t.resolveMentionTooltip;
}
function Tua() {
  let e = new WeakMap(),
    t;
  const n = {
    current: void 0
  };
  return {
    onMentionSelect: n,
    beginBuild: (i, r) => {
      n.current = r, wfS(t, i) || (t = i, e = new WeakMap());
    },
    resolveRow: ({
      item: i,
      highlightQuery: r,
      buildBase: s,
      applyHighlights: o
    }) => {
      const a = e.get(i);
      if (a !== void 0) return a.highlightQuery !== r && (a.highlightQuery = r, a.row = r.length === 0 ? a.base : o(a.base)), a.row;
      const c = s(),
        l = r.length === 0 ? c : o(c);
      return e.set(i, {
        base: c,
        highlightQuery: r,
        row: l
      }), l;
    }
  };
}
import { jsx as RQ } from "./react-runtime/react/esm-jsx-runtime-production.js";
var CfS = 18,
  uCr = {
    mcpStatus: {
      khDVqt: "glass-uxw1ft",
      $$css: !0
    },
    mcpStatusWarning: {
      kMwMTN: "glass-1izesbo",
      $$css: !0
    },
    mcpStatusError: {
      kMwMTN: "glass-1jh5svw",
      $$css: !0
    },
    mcpStatusTertiary: {
      kMwMTN: "glass-4b2ntj",
      $$css: !0
    }
  },
  TfS = {
    warning: uCr.mcpStatusWarning,
    error: uCr.mcpStatusError,
    tertiary: uCr.mcpStatusTertiary
  };
function EfS({
  label: e,
  tone: t
}) {
  return RQ("span", {
    "data-mcp-status-tone": t,
    ...tce(uCr.mcpStatus, TfS[t]),
    children: e
  });
}
function IfS({
  fileName: e,
  isAnchoredTray: t
}) {
  const n = iQe();
  return RQ(GDe, {
    name: e,
    size: t ? Kau : n !== "seti" ? kBi : CfS
  });
}
var xfS = 3,
  Bcm = "mention-menu-empty-top",
  Ucm = "mention-menu-empty-categories",
  AfS = [{
    id: "files-and-folders",
    label: "Files & Folders",
    mode: "files_and_folders",
    iconName: "folder"
  }, {
    id: "past-chats",
    label: "Past Chats",
    mode: "past_chats",
    iconName: "chat-bubbles"
  }],
  RfS = "past-chats";
function MfS(e, t, n, i) {
  if (e.insertAsSlashCommand) return RQ(ki, {
    name: "git-branch"
  });
  if (dqn(e)) {
    const s = i?.(e);
    if (s !== void 0) return s;
  }
  if (e.menuIcon) return RQ(ki, {
    name: e.menuIcon
  });
  const r = t(qFs(e));
  if (r.icon.kind === "cursor") return RQ(ki, {
    name: r.icon.name
  });
  if (r.icon.kind === "image") {
    const s = e.iconSrc ?? r.icon.src;
    return n ? RQ(TBi, {
      fallback: RQ(ki, {
        name: "logo-mcp",
        size: "sm"
      }),
      src: s
    }) : RQ(UFs, {
      src: s,
      statusDot: r.statusDot
    });
  }
  return RQ(IfS, {
    fileName: r.icon.fileName,
    isAnchoredTray: n
  });
}
function dqn(e) {
  return e.payload?.case === "pastChatSelection";
}
function $cm(e) {
  return e.payload?.case === "pastChatSelection" && e.payload.isSideChat === !0;
}
function Eua(e) {
  return e.type === "canvas" && e.payload?.case === "canvasSelection";
}
function DfS(e) {
  return dqn(e) && !$cm(e) || Eua(e);
}
function PfS(e, t) {
  switch (t) {
    case "all":
      return e;
    case "files_and_folders":
      return e.filter(n => n.type === "file" || n.type === "code" || n.type === "folder");
    case "docs":
      return e.filter(n => n.type === "doc");
    case "browser":
      return e.filter(n => n.type === "browser");
    case "terminals":
      return e.filter(n => n.type === "terminal");
    case "past_chats":
      return e.filter(dqn);
    case "canvases":
      return e.filter(Eua);
    case "branch_diff_main":
      return [];
    default:
      {
        const n = t;
        throw new Error(`Unhandled mention menu mode: ${n}`);
      }
  }
}
function Hcm(e) {
  switch (e) {
    case "all":
      return "Mentions";
    case "files_and_folders":
      return "Files & Folders";
    case "docs":
      return "Docs";
    case "terminals":
      return "Terminals";
    case "past_chats":
      return "Past Chats";
    case "canvases":
      return "Canvas";
    case "branch_diff_main":
      return "Branch (Diff with Main)";
    case "browser":
      return "Browser";
    default:
      {
        const t = e;
        throw new Error(`Unhandled mention menu mode title: ${t}`);
      }
  }
}
function LfS(e, t = {}) {
  return e === "all" ? t.isForced === !0 ? t : void 0 : {
    ...t,
    scope: e
  };
}
function Wcm(e, t) {
  return e.length > 0 ? [{
    title: t,
    items: e
  }] : [];
}
var NfS = "anchored-tray-browse-past-chats",
  OfS = "anchored-tray-browse-canvases",
  Gcm = "anchored-tray-back",
  FfS = 10;
function Iua(e) {
  return {
    id: e.id,
    name: e.name,
    searchAliases: e.searchAliases,
    description: e.description,
    icon: e.icon,
    trayTrailing: e.trailing,
    type: "action",
    isNavigationRow: !0,
    closeOnSelect: !1,
    onSelect: e.onSelect
  };
}
function xua(e) {
  return e === "branch" || e === "browser";
}
function BfS(e) {
  return [...e.filter(t => t.type === "mcp"), ...e.filter(t => t.type !== "mcp")];
}
function UfS(e) {
  let t = 0;
  for (; t < e.length && e[t].type === "mcp";) t++;
  for (; t < e.length && xua(e[t].type);) t++;
  return t;
}
function $fS(e, t, n, i, r = EPe, s, o = {}, a) {
  const c = o.showPastChatMentions !== !1,
    l = c ? e : e.filter(E => !dqn(E)),
    u = s?.current,
    h = PfS(l, n),
    p = o.anchoredTrayMode ? t.trim() : "",
    g = E => {
      if (p.length === 0 || E === void 0) return;
      const x = ufv({
        text: E,
        query: p
      });
      return x.length > 0 ? x : void 0;
    },
    f = o.rowCache ?? Tua();
  f.beginBuild({
    anchoredTrayMode: o.anchoredTrayMode === !0,
    resolveChip: r,
    renderPastChatTooltip: u,
    renderPastChatIcon: o.renderPastChatIcon,
    resolveMentionTooltip: a?.current
  }, i.onMentionSelect);
  const v = E => {
      const x = dqn(E),
        A = $cm(E),
        M = Eua(E),
        D = E.type === "mcp",
        L = o.anchoredTrayMode === !0 && E.lastUsedTime !== void 0 && E.lastUsedTime > 0 ? Olu(new Date(E.lastUsedTime), {
          longDateAfterDays: 30
        }) : void 0;
      let O, F;
      if (x) {
        const G = A ? "Side Chat" : E.parentName;
        O = G === void 0 ? L : L ? `${L} \u2219 ${G}` : G;
      } else M ? O = L : D && o.anchoredTrayMode === !0 ? (O = lAo(E.mcpSource), F = E.secondaryText !== void 0 ? RQ(EfS, {
        label: E.secondaryText,
        tone: E.mcpStatusTone ?? "tertiary"
      }) : void 0) : D ? O = E.secondaryText ?? E.description : O = E.description ?? E.secondaryText;
      const H = D && o.anchoredTrayMode === !0 ? () => RQ(bCo, {
          description: CRh(E.description, E.mcpVisibleName ?? E.label),
          path: lAo(E.mcpSource),
          preserveTitle: !0,
          title: E.label || "MCP server"
        }) : void 0,
        B = x && u ? () => u(E) : o.anchoredTrayMode === !0 ? a?.current?.(E) ?? H : void 0;
      return {
        id: E.id,
        name: E.label,
        description: O,
        searchAliases: M ? ["canvas"] : void 0,
        labelMatch: void 0,
        descriptionMatch: void 0,
        icon: MfS(E, r, o.anchoredTrayMode === !0, o.renderPastChatIcon),
        type: "mention",
        lastUsedTime: E.lastUsedTime,
        trayTrailing: F,
        trayRowActions: E.trayRowActions,
        tooltipWidth: E.type === "file" || E.type === "folder" || E.type === "code" ? "wide" : void 0,
        payload: {
          _tag: Qwo,
          mentionItem: E
        },
        ...(B ? {
          tooltip: B
        } : {}),
        onSelect: () => f.onMentionSelect.current?.(E)
      };
    },
    b = E => ({
      ...E,
      labelMatch: g(E.name),
      descriptionMatch: g(E.description)
    }),
    y = E => f.resolveRow({
      item: E,
      highlightQuery: p,
      buildBase: () => v(E),
      applyHighlights: b
    });
  if (o.anchoredTrayMode) {
    const E = `anchored-tray-mentions-${n}`;
    if (n !== "all") return t.trim().length > 0 && h.length === 0 ? [] : [{
      id: E,
      title: "",
      items: [kfS({
        id: Gcm,
        onSelect: () => i.onCategorySelect("all")
      }), ...h.map(y)]
    }];
    const x = [{
        row: Iua({
          id: NfS,
          name: "Chats",
          searchAliases: ["Past"],
          icon: RQ(ki, {
            name: "chat-bubbles"
          }),
          trailing: RQ(ki, {
            color: "tertiary",
            name: "chevron-right",
            size: "sm"
          }),
          onSelect: () => i.onCategorySelect("past_chats")
        }),
        enabled: c
      }, {
        row: Iua({
          id: OfS,
          name: "Canvas",
          icon: RQ(ki, {
            name: "brush"
          }),
          trailing: RQ(ki, {
            color: "tertiary",
            name: "chevron-right",
            size: "sm"
          }),
          onSelect: () => i.onCategorySelect("canvases")
        }),
        enabled: !0
      }].filter(H => H.enabled).map(H => H.row),
      A = t.trim().length === 0 ? x : pJi(x, t),
      M = BfS(h),
      D = o.heldOrder === void 0 ? M : qrm({
        entries: M,
        order: o.heldOrder,
        idOf: H => H.id
      }),
      L = [...D.filter(H => xua(H.type)).map(y), ...A];
    if (t.trim().length === 0) {
      const H = D.filter(B => !xua(B.type) && !DfS(B)).slice(0, FfS).map(y);
      return [{
        id: E,
        title: "",
        items: L
      }, ...(H.length > 0 ? [{
        id: `${E}-additional`,
        title: "",
        items: H
      }] : [])];
    }
    const O = D.map(y);
    if (A.length === 0) return O.length > 0 ? [{
      id: E,
      title: "",
      items: O
    }] : [];
    const F = UfS(D);
    return [{
      id: E,
      title: "",
      items: [...O.slice(0, F), ...A, ...O.slice(F)]
    }];
  }
  if (t.length === 0) {
    const E = AfS.filter(A => A.id === RfS ? c : !0).map(A => Iua({
      id: A.id,
      name: A.label,
      icon: RQ(ki, {
        name: A.iconName
      }),
      onSelect: () => i.onCategorySelect(A.mode)
    }));
    if (n === "all") {
      const A = h.slice(0, xfS).map(y);
      return [...(A.length > 0 ? [{
        id: Bcm,
        title: "",
        items: A
      }] : []), {
        id: Ucm,
        title: "",
        items: E
      }];
    }
    const x = h.map(y);
    return Wcm(x, Hcm(n));
  }
  const w = h.map(y);
  return w.length === 0 ? [] : Wcm(w, "Results");
}
function HfS(e, t) {
  return e === "all" && t.length === 0 ? new Set([Bcm, Ucm]) : new Set();
}
var WfS = "mentionNode";
function GfS(e, t, n) {
  if (e.isDestroyed) return;
  const {
    state: i
  } = e;
  let r;
  i.doc.descendants((o, a) => r !== void 0 ? !1 : o.type.name === WfS && o.attrs.uuid === t ? (r = a, !1) : !0);
  const s = r === void 0 ? null : i.doc.nodeAt(r);
  r === void 0 || !s || e.view.dispatch(i.tr.setNodeMarkup(r, void 0, {
    ...s.attrs,
    rawText: n.rawText,
    payload: n.payload
  }).setMeta("addToHistory", !1));
}
function jfS(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
function VfS(e, t, n) {
  if (e.kind === "top" || e.query === t || n === null) return e;
  const i = n.rows.map(r => r.item.id);
  return {
    ...e,
    index: Math.max(0, Math.min(e.index, i.length - 1)),
    order: i,
    query: t
  };
}
function qfS(e, t) {
  if (e.kind === "top") return 0;
  if (t === null) return e.index;
  if (t.itemCount === 0) return 0;
  const n = e.order[e.index],
    i = t.rows.findIndex(r => r.item.id === n);
  return i === -1 ? Math.min(e.index, t.itemCount - 1) : i;
}
function zfS({
  anchoredTraysEnabled: e,
  editor: t,
  mentionExpandedSections: n,
  mentionPosition: i,
  mentionQuery: r,
  mentionSuggestions: s,
  onMentionMenuTelemetry: o,
  setMentionExpandedSections: a,
  setMentionPosition: c,
  setMentionQuery: l
}) {
  const {
      items: u,
      loading: h = !1,
      pendingStatusText: p,
      onQueryChange: g,
      refresh: f,
      onSelect: v,
      renderPastChatTooltip: b,
      renderPastChatIcon: y,
      resolve: w,
      resolveMentionTooltip: E,
      resolvePastChatChipIcon: x,
      resolvePastChatSelection: A,
      showPastChatMentions: M = !0
    } = s ?? {},
    D = s !== void 0 && (u !== void 0 || g !== void 0),
    L = b !== void 0,
    [O, F] = kua("all"),
    H = lCr("all"),
    B = pu(i),
    G = pu(r),
    j = pu(n),
    q = pu(e),
    z = pu(g),
    Y = pu(v),
    Z = pu(b),
    X = pu(E),
    K = pu(x),
    Q = pu(A),
    te = lCr(Tua()),
    [ee, ne] = kua({
      kind: "top"
    }),
    oe = lce((Ht, Pt) => {
      const Kt = HfS(Ht, Pt);
      j.current = Kt, a(Kt);
    }, [j, a]),
    ce = lce((Ht, Pt, Kt) => {
      z.current?.(Ht, LfS(Pt, Kt));
    }, [z]),
    le = lCr(void 0),
    ue = lce(Ht => {
      const Pt = B.current;
      if (!t || t.isDestroyed || Pt === null) return;
      le.current?.notifySelect({
        id: Ht.id,
        type: Ht.type
      });
      const {
        from: Kt
      } = t.state.selection;
      if (Ht.insertAsSlashCommand) L6i(t, Ht.insertAsSlashCommand, Pt, Kt);else {
        const gt = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          st = Ht.payload?.case === "pastChatSelection" ? K.current?.(Ht) : void 0;
        D6i(t, {
          uuid: gt,
          type: Ht.type,
          label: Ht.label,
          rawText: Ht.rawText,
          plainText: Ht.plainText,
          ...(st === void 0 ? {} : {
            chipIcon: st
          }),
          secondaryText: Ht.secondaryText,
          payload: Ht.payload
        }, Pt, Kt), Ht.payload?.case === "pastChatSelection" && Q.current?.(Ht).then(tt => {
          tt && GfS(t, gt, tt);
        }, () => {});
      }
      Y.current?.(Ht);
    }, [t, B, Y, K, Q]),
    de = lce(Ht => {
      H.current = Ht, F(Ht), ne({
        kind: "top"
      });
      const Pt = G.current,
        Kt = Ht !== "all" && Pt.length > 0;
      ce(Kt ? "" : Pt, Ht, {
        isForced: !0
      });
      const gt = t,
        st = B.current;
      if (Kt && gt && st !== null) {
        const tt = st + 1,
          St = gt.state.selection.from;
        St > tt && gt.chain().deleteRange({
          from: tt,
          to: St
        }).run(), G.current = "", l(""), oe(Ht, "");
      } else oe(Ht, Kt ? "" : Pt);
      gt?.commands.focus();
    }, [oe, t, B, G, ce, l]),
    pe = lce(Ht => {
      q.current && H.current === Ht || de(Ht);
    }, [q, de]),
    fe = lce(() => H.current === "all" ? !1 : (de("all"), !0), [de]),
    me = lce(() => {
      const Ht = B.current !== null;
      H.current = "all", G.current = "", B.current = null, j.current = new Set(), F("all"), l(""), c(null), a(j.current), Ht && ce("", "all");
    }, [j, B, G, ce, a, c, l]),
    Ce = dfS(r),
    [ye, ke] = kua(f?.id);
  f?.id !== ye && (ke(f?.id), f !== void 0 && !f.keepRows && ne({
    kind: "top"
  }));
  const Re = ee.kind === "row" && ee.query === Ce ? ee.order : void 0,
    Ne = pu(Ce),
    Ke = lCr(f?.id),
    qe = f !== void 0 && !f.keepRows && f.id !== Ke.current,
    je = uqn(() => i === null ? [] : $fS(qe ? [] : u ?? [], Ce, O, {
      onMentionSelect: ue,
      onCategorySelect: pe
    }, w, L ? Z : void 0, {
      showPastChatMentions: M,
      anchoredTrayMode: e,
      renderPastChatIcon: y,
      rowCache: te.current,
      heldOrder: Re
    }, X), [e, Ce, qe, ue, L, pe, Re, u, w, i, O, y, Z, X, M]),
    it = SfS({
      onEvent: o,
      isOpen: i !== null,
      query: r,
      mode: O,
      anchoredTrayMode: e,
      sections: je,
      expandedSections: n
    });
  Dcm(() => {
    le.current = it;
  }, [it]);
  const Ge = uqn(() => {
      if (!e) return null;
      const Ht = je.map(Pt => Pt.items);
      return Re === void 0 ? WVn(Ht) : jaS(Ht, Re);
    }, [e, Re, je]),
    Xe = VfS(ee, Ce, Ge);
  Xe !== ee && ne(Xe);
  const Be = qfS(ee, Ge),
    dt = ee.via !== "pointer",
    et = pu(Be),
    Qe = Ge?.rows.some(Ht => Ht.item.id !== Gcm) === !0,
    lt = e && O !== "all" && r.trim().length === 0 && !Qe ? `No ${Hcm(O)} Found` : e && r.trim().length > 0 ? p : void 0,
    xe = uqn(() => Ge === null ? {
      kind: "floating",
      sections: je,
      expandedSections: n,
      isSearching: r.length > 0,
      setExpandedSections: a
    } : {
      kind: "anchored",
      model: Ge
    }, [Ge, n, r, je, a]),
    rt = pu(xe);
  Dcm(() => {
    f === void 0 || f.id === Ke.current || (Ke.current = f.id, B.current !== null && ce(G.current, H.current, {
      isForced: !0,
      refresh: {
        keepRows: f.keepRows
      }
    }));
  }, [B, G, ce, f]);
  const Ue = lce((Ht, Pt) => {
      const Kt = rt.current;
      ne(gt => {
        if (gt.kind === "top" && Ht === 0) return gt.via === "pointer" == (Pt === "pointer") ? gt : Pt === "pointer" ? {
          kind: "top",
          via: Pt
        } : {
          kind: "top"
        };
        const st = Kt.kind === "anchored" ? Kt.model.rows.map(kt => kt.item.id) : [],
          tt = Ne.current,
          St = gt.kind === "row" && gt.query === tt && jfS(gt.order, st);
        return St && gt.index === Ht && gt.via === Pt ? gt : {
          kind: "row",
          index: Ht,
          via: Pt,
          order: St ? gt.order : st,
          query: tt
        };
      });
    }, [Ne, rt]),
    mt = lce(Ht => Ue(Ht, "keyboard"), [Ue]),
    at = lce(Ht => {
      Ht !== null && Ue(Ht, "pointer");
    }, [Ue]),
    Je = lce((Ht, Pt) => {
      te.current = Tua(), H.current = "all", G.current = Ht, B.current = Pt, F("all"), l(Ht), c(Pt), ne({
        kind: "top"
      }), oe("all", Ht), ce(Ht, "all");
    }, [oe, B, G, ce, c, l]),
    ht = lce((Ht, Pt, Kt) => {
      G.current = Ht, B.current = Pt, l(Ht), c(Pt), Kt && (ne({
        kind: "top"
      }), oe(H.current, Ht), ce(Ht, H.current));
    }, [oe, B, G, ce, c, l]),
    Ot = lce((Ht, Pt, Kt) => Ht.key === "Escape" ? Kt.onEscapeBeforeDismiss() ? (Ht.preventDefault(), Ht.stopPropagation(), !0) : !1 : Sua({
      event: Ht,
      editor: Pt,
      selectedIndex: et.current,
      menu: rt.current,
      shouldConsumeTabForIndent: Kt.shouldConsumeTabForIndent,
      setSelectedIndex: mt
    }), [et, mt, rt]),
    Tt = lce(Ht => {
      it?.markPointerSelection(), Ht.onSelect(), it?.resetPointerSelection();
    }, [it]),
    Wt = uqn(() => ({
      onSuggestionStart: Je,
      onSuggestionUpdate: ht,
      handleSuggestionKeyDown: Ot,
      returnToRoot: fe
    }), [Ot, Je, ht, fe]);
  return uqn(() => ({
    enabled: D,
    sections: je,
    anchoredModel: Ge,
    anchoredStatusText: lt,
    selectedIndex: Be,
    isKeyboardNav: dt,
    loading: h,
    mentionChipResolve: w,
    pluginBindings: Wt,
    resetSession: me,
    selectMentionItemFromPointer: Tt,
    selectRowFromPointer: at
  }), [Ge, lt, D, dt, h, w, Wt, me, je, Be, Tt, at]);
}
I(), Il();
import { useCallback as jcm, useDeferredValue as KfS, useLayoutEffect as Aua, useMemo as dCr, useRef as Rua } from "./react-runtime/react/esm-index-production.js";
mi(), I(), mi();
import { useCallback as Mua, useEffect as Dua, useMemo as YfS, useRef as Vcm } from "./react-runtime/react/esm-index-production.js";
I(), Il(), a_();
var XfS = "recency-type-alpha-v1",
  ZfS = 20;
function qcm(e) {
  const t = e.trim();
  return (t.split("/").filter(Boolean).pop() ?? t).replace(/\.(md|mdc|markdown|txt)$/i, "").toLowerCase();
}
function QfS(e) {
  switch (e.type) {
    case "command":
      return e.slashSubject?.scope === "legacy" ? "mode" : "command";
    case "skill":
    case "subagent":
    case "mode":
      return e.type;
    case "action":
      return "mode";
    case "heading":
    case "divider":
    case "mention":
      return;
    default:
      return e.type;
  }
}
function zcm(e) {
  const t = lNe(e.query),
    n = aJi(e.sections, e.expandedSections, {
      isSearching: t.length > 0
    }),
    i = [],
    r = new Set(),
    s = new Map();
  let o = 0;
  for (const c of n) {
    if (c.kind !== "item") continue;
    const l = QfS(c.item);
    if (l !== void 0 && r.add(l), c.item.slashSubject !== void 0) {
      const u = Z8e(c.item.slashSubject);
      s.has(u) || s.set(u, o);
    }
    o < ZfS && i.push({
      key: qcm(c.item.canonicalName ?? c.item.name),
      type: c.item.type,
      rank: o
    }), o++;
  }
  return {
    itemCount: e.sections.reduce((c, l) => c + l.items.length, 0),
    visibleItemCount: o,
    visibleItems: i,
    availableSources: r,
    rankBySubjectKey: s,
    queryLength: t.length
  };
}
function JfS() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
var evS = class {
  constructor(e, t) {
    this.emit = e, this.session = null, this.accessTracker = new Lcm(n => this.emitSafely(n), t);
  }
  handleOpenChange(e, t) {
    try {
      this.handleOpenChangeUnsafe(e, t);
    } catch {
      this.abortSession();
    }
  }
  update(e) {
    try {
      this.updateUnsafe(e);
    } catch {
      this.abortSession();
    }
  }
  notifySelect(e, t, n) {
    try {
      this.notifySelectUnsafe(e, t, n);
    } catch {
      this.abortSession();
    }
  }
  dispose() {
    try {
      this.endSession();
    } catch {
      this.abortSession();
    }
  }
  handleOpenChangeUnsafe(e, t) {
    if (!e) {
      this.endSession();
      return;
    }
    if (this.session !== null) return;
    const n = zcm(t);
    this.session = {
      sessionId: JfS(),
      rankerVersion: t.rankerVersion,
      queryChangeCount: 0,
      lastRawQuery: t.query,
      lastRanked: n,
      openedEmitted: !1
    }, this.accessTracker.begin(), this.accessTracker.observeSources(n.availableSources, n.visibleItemCount > 0), this.maybeEmitOpened();
  }
  updateUnsafe(e) {
    const t = this.session;
    t !== null && (e.query !== t.lastRawQuery && (t.lastRawQuery = e.query, t.queryChangeCount++), t.lastRanked = zcm(e), this.accessTracker.observeSources(t.lastRanked.availableSources, t.lastRanked.visibleItemCount > 0), this.maybeEmitOpened());
  }
  notifySelectUnsafe(e, t, n) {
    const i = this.session;
    if (i === null || this.accessTracker.isSelected) return;
    if (this.updateUnsafe(n), !i.openedEmitted) {
      this.accessTracker.select();
      return;
    }
    this.accessTracker.select();
    const r = i.lastRanked,
      s = e.slashSubject === void 0 ? void 0 : Z8e(e.slashSubject),
      o = s === void 0 ? -1 : r.rankBySubjectKey.get(s),
      a = e.slashSubject === void 0 ? {
        syncEligible: !1
      } : uYd(e.slashSubject);
    this.emitSafely({
      kind: "selected",
      sessionId: i.sessionId,
      rankerVersion: i.rankerVersion,
      itemId: e.id,
      itemKey: qcm(e.name),
      itemType: e.type ?? "command",
      sectionTitle: e.sectionTitle,
      rank: o ?? -1,
      queryLength: r.queryLength,
      queryChangeCount: i.queryChangeCount,
      timeToSelectMs: this.accessTracker.elapsedMs(),
      selectionMethod: t,
      itemCount: r.itemCount,
      visibleItemCount: r.visibleItemCount,
      visibleItemsJson: JSON.stringify(r.visibleItems),
      ...a
    });
  }
  maybeEmitOpened() {
    const e = this.session;
    if (e === null || e.openedEmitted) return;
    const t = e.lastRanked;
    t.visibleItemCount !== 0 && (e.openedEmitted = !0, this.emitSafely({
      kind: "opened",
      sessionId: e.sessionId,
      rankerVersion: e.rankerVersion,
      itemCount: t.itemCount,
      visibleItemCount: t.visibleItemCount,
      visibleItemsJson: JSON.stringify(t.visibleItems)
    }));
  }
  endSession() {
    const e = this.session;
    if (this.session = null, e === null) return;
    const t = this.accessTracker.elapsedMs();
    if (e.openedEmitted && !this.accessTracker.isSelected) {
      const n = e.lastRanked,
        i = JSON.stringify([...this.accessTracker.availableSources]);
      this.emitSafely({
        kind: "abandoned",
        sessionId: e.sessionId,
        rankerVersion: e.rankerVersion,
        queryLength: n.queryLength,
        queryChangeCount: e.queryChangeCount,
        openDurationMs: t,
        itemCount: n.itemCount,
        visibleItemCount: n.visibleItemCount,
        visibleItemsJson: JSON.stringify(n.visibleItems),
        availableSourcesJson: i
      });
    }
    this.accessTracker.end();
  }
  abortSession() {
    this.session = null, this.accessTracker.abort();
  }
  emitSafely(e) {
    try {
      this.emit(e);
    } catch {}
  }
};
function tvS(e) {
  const {
      onEvent: t,
      isOpen: n,
      query: i,
      sections: r,
      expandedSections: s,
      rankerVersion: o
    } = e,
    a = pu(t),
    c = Vcm(null);
  c.current === null && t !== void 0 && (c.current = new evS(v => {
    a.current?.(v);
  }));
  const l = c.current,
    u = pu({
      sections: r,
      expandedSections: s,
      query: i,
      rankerVersion: o
    }),
    h = Vcm(!1);
  Dua(() => {
    l?.handleOpenChange(n, u.current);
  }, [n, u, l]), Dua(() => {
    n && l?.update({
      sections: r,
      expandedSections: s,
      query: i,
      rankerVersion: o
    });
  }, [s, n, i, o, r, l]), Dua(() => () => {
    c.current?.dispose();
  }, []);
  const p = Mua(v => {
      const b = h.current ? "click" : "keyboard";
      h.current = !1, l?.notifySelect(v, b, u.current);
    }, [u, l]),
    g = Mua(() => {
      h.current = !0;
    }, []),
    f = Mua(() => {
      h.current = !1;
    }, []);
  return YfS(() => {
    if (l !== null) return {
      notifySelect: p,
      markPointerSelection: g,
      resetPointerSelection: f
    };
  }, [g, p, f, l]);
}
I(), a_(), I(), Il(), a_();
var Kcm = new Intl.Collator(void 0, {
    sensitivity: "base",
    numeric: !0
  }),
  nvS = 7;
function Ycm(e) {
  return /^[a-z]/i.test(e) ? 0 : 1;
}
function ivS(e) {
  return e.type === "mode" || e.sectionTitle === "Modes" || e.sectionTitle === "Models" || e.sectionTitle === "Open" || e.trayCategory === "shortcut";
}
function rvS(e, t) {
  if (e.slashSubject === void 0 || t === void 0) return !1;
  const n = t.evidenceBySubjectKey.get(Z8e(e.slashSubject));
  return (n?.local?.counters.selected ?? 0) > 0 && n?.local?.lastAt.selectedAtMs !== void 0 || n?.legacyMruRank !== void 0 && Number.isInteger(n.legacyMruRank) && n.legacyMruRank >= 0;
}
function Pua({
  first: e,
  second: t
}) {
  const n = Ycm(e.name) - Ycm(t.name);
  if (n !== 0) return n;
  const i = Kcm.compare(e.name, t.name);
  return i !== 0 ? i : Kcm.compare(e.id, t.id);
}
function Xcm(e, t) {
  if (e.slashSubject === void 0) return;
  const n = Z8e(e.slashSubject),
    i = t.evidenceBySubjectKey.get(n),
    r = e.legacyMruRank === void 0 ? i ?? {} : {
      ...i,
      legacyMruRank: e.legacyMruRank
    };
  return {
    item: e,
    subjectKey: n,
    subjectKind: e.slashSubject.kind,
    syncEligibility: e.slashSubject.syncEligibility,
    isPinned: e.isPinned === !0,
    evidence: r
  };
}
function Lua(e, t) {
  return t === void 0 ? [...e] : e.map(n => {
    const i = Xcm(n, t);
    return i === void 0 || !FVv(i, t.rankingTimestampMs) ? n : {
      ...n,
      isTeamTrending: !0
    };
  });
}
function svS(e, t) {
  if (t === void 0) return {
    rankedItems: [],
    allItems: [...e].sort((a, c) => Pua({
      first: a,
      second: c
    }))
  };
  const n = e.flatMap(a => {
      const c = Xcm(a, t);
      return c === void 0 ? [] : [c];
    }),
    r = jVv({
      candidates: n,
      evidenceRevision: t.evidenceRevision,
      nowMs: t.rankingTimestampMs,
      compareFallback: ({
        first: a,
        second: c
      }) => Pua({
        first: a.item,
        second: c.item
      })
    }).ordered.filter(a => a.reason !== "static_fallback").slice(0, nvS).map(a => a.item),
    s = new Set(r),
    o = e.filter(a => !s.has(a)).sort((a, c) => Pua({
      first: a,
      second: c
    }));
  return {
    rankedItems: r,
    allItems: o
  };
}
function ovS(e, t, n) {
  if (lNe(t).length > 0) {
    const a = Lua(pJi(e, t, n), n);
    return a.length > 0 ? [{
      id: "anchored-tray",
      title: "",
      items: a
    }] : [];
  }
  const r = e.filter(a => !ivS(a) || rvS(a, n)),
    {
      rankedItems: s,
      allItems: o
    } = svS(r, n);
  return [...(s.length > 0 ? [{
    id: "anchored-tray-ranked",
    title: "",
    items: Lua(s, n)
  }] : []), ...(o.length > 0 ? [{
    id: "anchored-tray-all",
    title: "",
    items: Lua(o, n)
  }] : [])];
}
var avS = new Set(["skill", "command", "mode", "subagent", "action"]);
function cvS(e) {
  return e != null && avS.has(e);
}
function lvS(e, t, n, i, r, s, o) {
  if (!e.length) return [];
  const a = lNe(t).length > 0,
    c = e.flatMap(u => {
      if (r?.has(u.id)) return [];
      const h = u.type ?? "command";
      if (!cvS(h)) return [];
      const p = lJi(u),
        g = oCo({
          scope: p,
          slashSubject: u.slashSubject,
          pluginAttribution: u.pluginAttribution
        });
      return [{
        id: u.id,
        name: u.displayName ?? u.name,
        canonicalName: u.name,
        searchAliases: u.displayName && u.displayName !== u.name ? [u.name, ...(u.searchAliases ?? [])] : u.searchAliases,
        searchKeywords: g ? u.searchKeywords : void 0,
        description: u.description,
        omitDescriptionFromSearch: u.omitDescriptionFromSearch,
        type: h,
        scope: p,
        trayCategory: u.trayCategory,
        slashSubject: u.slashSubject,
        pluginAttribution: u.pluginAttribution,
        sectionTitle: u.sectionTitle,
        iconAppearance: u.badgeAppearance,
        lastUsedTime: u.lastUsedTime,
        legacyMruRank: u.legacyMruRank,
        tooltip: u.tooltip,
        tooltipPath: u.tooltipPath,
        tooltipTitle: u.tooltipTitle,
        authorshipLabel: u.authorshipLabel,
        leadingIcon: u.leadingIcon,
        trailingText: u.trailingText,
        trayRowActions: u.trayRowActions,
        isPinned: h === "skill" ? s?.pinnedSkillIds?.has(u.id) : void 0,
        onTogglePin: h === "skill" && s?.onToggleSkillPin ? () => s.onToggleSkillPin?.(u.id) : void 0,
        onSelect: () => {
          n(u, "once");
        },
        onStickySelect: h === "skill" && o?.canStickyAdmitSkills === !0 ? () => {
          n(u, "sticky");
        } : void 0,
        selectionConsumesTypedQuery: u.onAction != null
      }];
    });
  if (o?.anchoredTrayMode) return ovS(c, t, o.rankingContext);
  const l = a ? pJi(c, t) : syh(c);
  return l.length === 0 ? [] : a ? [{
    title: "Results",
    items: l
  }] : oyh(l, {
    variant: i
  });
}
var uvS = [];
function Zcm(e) {
  return e.slashSubject === void 0 ? `fallback:${e.type ?? ""}:${e.id}` : `subject:${Z8e(e.slashSubject)}:${e.id}`;
}
function dvS({
  previousModel: e,
  canonicalModel: t
}) {
  const n = new Map(t.rows.map(r => [Zcm(r.item), r.item])),
    i = e.rows.flatMap(r => {
      const s = Zcm(r.item),
        o = n.get(s);
      return o === void 0 ? [] : (n.delete(s), [{
        item: o,
        dividerAfter: r.dividerAfter
      }]);
    });
  return i.push(...Array.from(n.values(), r => ({
    item: r,
    dividerAfter: !1
  }))), {
    rows: i,
    itemCount: i.length,
    dividerCount: i.reduce((r, s) => r + (s.dividerAfter ? 1 : 0), 0)
  };
}
function hvS(e) {
  const t = new Set();
  return e?.state.doc.descendants(n => {
    n.type.name === "commandNode" && n.attrs.id && t.add(n.attrs.id);
  }), t;
}
function pvS(e, t) {
  const n = Rua({
      session: null,
      rankingContext: void 0
    }),
    i = n.current;
  let r = t;
  return e !== null && (i.session === e ? r = i.rankingContext : t !== void 0 && (r = {
    ...t,
    rankingTimestampMs: e.startedAtMs
  })), Aua(() => {
    n.current = {
      session: e,
      rankingContext: r
    };
  }, [e, r]), r;
}
function mvS({
  anchoredTraysEnabled: e,
  closeSlashMenu: t,
  editor: n,
  onSlashMenuTelemetry: i,
  onSlashCommandSelect: r,
  onStickySkillAdmit: s,
  onToggleSlashMenuSkillPin: o,
  pinnedSkillIds: a,
  slashCommands: c,
  slashExpandedSections: l,
  slashMenuOpen: u,
  slashMenuVariant: h,
  slashPosition: p,
  slashQuery: g,
  slashRankingContext: f,
  slashSession: v
}) {
  const b = pvS(v, f),
    y = Rua(void 0),
    w = LMn((q, z, Y = "once") => {
      switch (q) {
        case "slash":
          {
            if (!n || n.isDestroyed || p === null) return;
            const {
              from: Z
            } = n.state.selection;
            if (y.current?.notifySelect(z), Y === "sticky" && z.type === "skill" && s) {
              n.chain().focus().deleteRange({
                from: p,
                to: Z
              }).run(), t(), s(z), r?.(z, {
                stickiness: "sticky"
              });
              return;
            }
            if (z.onAction) {
              n.chain().focus().deleteRange({
                from: p,
                to: Z
              }).run();
              const X = g;
              t(), r?.(z), z.onAction(X);
              return;
            }
            L6i(n, z, p, Z), t(), r?.(z);
            return;
          }
        case "plus":
          {
            if (Y === "sticky" && z.type === "skill" && s) {
              s(z), r?.(z, {
                stickiness: "sticky"
              });
              return;
            }
            if (z.onAction) {
              r?.(z), z.onAction();
              return;
            }
            if (!n || n.isDestroyed) return;
            L6i(n, z), n.commands.focus("end"), r?.(z);
            return;
          }
        default:
          return q;
      }
    }),
    E = LMn(q => {
      o?.(q);
    }),
    x = s !== void 0,
    A = o === void 0 ? void 0 : E,
    M = jcm((q, z) => c === void 0 || c.length === 0 ? [] : lvS(c, q, (Y, Z) => {
      w(z.origin, Y, Z);
    }, h, hvS(n), {
      pinnedSkillIds: a,
      onToggleSkillPin: A
    }, {
      anchoredTrayMode: z.anchoredTrayMode,
      rankingContext: b,
      canStickyAdmitSkills: x
    }), [x, n, w, A, a, b, c, h]),
    D = KfS(g),
    L = u || p !== null,
    O = dCr(() => L ? M(D, {
      anchoredTrayMode: e,
      origin: "slash"
    }) : uvS, [e, M, D, L]),
    F = dCr(() => e ? WVn(O.map(q => q.items)) : null, [e, O]),
    H = Rua(null),
    B = dCr(() => {
      const q = H.current;
      return F === null || !L || q === null || q.deferredQuery !== D || q.session !== v ? F : dvS({
        previousModel: q.model,
        canonicalModel: F
      });
    }, [F, D, v, L]);
  Aua(() => {
    H.current = L && B !== null ? {
      deferredQuery: D,
      model: B,
      session: v
    } : null;
  }, [B, D, v, L]);
  const G = tvS({
    onEvent: i,
    isOpen: u,
    query: g,
    sections: O,
    expandedSections: l,
    rankerVersion: e ? tmo : XfS
  });
  Aua(() => {
    y.current = G;
  }, [G]);
  const j = jcm(q => {
    G?.markPointerSelection(), q.onSelect(), G?.resetPointerSelection();
  }, [G]);
  return dCr(() => ({
    enabled: c !== void 0,
    sections: O,
    anchoredModel: B,
    buildSections: M,
    selectSlashItemFromPointer: j
  }), [B, M, O, j, c]);
}
import { jsx as gvS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Qcm = {
  rows: [],
  itemCount: 0,
  dividerCount: 0
};
function Nua() {
  const [e, t] = yua(!1);
  return ftn(() => ({
    open: e,
    setOpen: t
  }), [e]);
}