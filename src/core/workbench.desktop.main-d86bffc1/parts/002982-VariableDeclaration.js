var pgk = {
    count: {
      k7Eaqz: "glass-zhpm5q",
      k1xSpc: "glass-3nfvp2",
      kjj79g: "glass-13a6bvl",
      kcqcaj: "glass-ss6m8b",
      $$css: !0
    }
  },
  mgk = ugk(function (t, n) {
    const i = lgk(18),
      {
        findState: r,
        onClose: s,
        onFindNext: o,
        onFindPrevious: a,
        onFocusChange: c,
        onQueryChange: l
      } = t;
    let u;
    i[0] !== r ? (u = () => r, i[0] = r, i[1] = u) : u = i[1];
    const h = Lpe(u),
      p = h?.query ?? "",
      g = h?.matches ?? 0,
      f = h?.activeMatchOrdinal ?? 0,
      v = h?.isSearching ?? !1,
      b = hgk(null);
    let y, w;
    i[2] === Symbol.for("react.memo_cache_sentinel") ? (y = () => ({
      focusAndSelect() {
        b.current?.focus(), b.current?.select();
      }
    }), w = [], i[2] = y, i[3] = w) : (y = i[2], w = i[3]), dgk(n, y, w);
    let E;
    i[4] !== s || i[5] !== o || i[6] !== a ? (E = L => {
      if (L.key === "Enter") {
        L.preventDefault(), L.stopPropagation(), L.shiftKey ? a() : o();
        return;
      }
      L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), s());
    }, i[4] = s, i[5] = o, i[6] = a, i[7] = E) : E = i[7];
    const x = E,
      A = p ? v ? g > 0 ? `${f} of ${g}` : " " : g === 0 ? "No results" : `${f} of ${g}` : " ",
      M = !p || v || g === 0;
    let D;
    return i[8] !== A || i[9] !== x || i[10] !== s || i[11] !== o || i[12] !== a || i[13] !== c || i[14] !== l || i[15] !== p || i[16] !== M ? (D = xDm("div", {
      "data-component": "glass-browser-find-bar",
      className: "glass-10l6tqk glass-e6tamo glass-a6qrhg glass-zkaem6 glass-jtu1wh glass-18b33ah",
      children: xDm(Pgv, {
        countStyle: pgk.count,
        inputAriaLabel: "Find in page",
        inputRef: b,
        matchCountLabel: A,
        navigationDisabled: M,
        onClose: s,
        onFocusChange: c,
        onKeyDown: x,
        onNext: o,
        onPrevious: a,
        onQueryChange: l,
        placeholder: "Find in page",
        query: p
      })
    }), i[8] = A, i[9] = x, i[10] = s, i[11] = o, i[12] = a, i[13] = c, i[14] = l, i[15] = p, i[16] = M, i[17] = D) : D = i[17], D;
  });
I(), mi(), ut();
import { c as ggk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as cZn, jsxs as ADm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RDm(e) {
  const t = ggk(8),
    {
      onCreateCanvas: n
    } = e;
  let i;
  t[0] !== n ? (i = () => {
    n();
  }, t[0] = n, t[1] = i) : i = t[1];
  const r = i;
  let s;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = cZn("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1niwmkg glass-f2gx5w glass-1m7fhj7 glass-f1vpex glass-10tli2e glass-1hmns74 glass-1y3wzot glass-b0dqd5 glass-hq5o37 glass-1wlytlt glass-2owrmu glass-1k2iv0j glass-14ffft4 glass-1y6o2ah glass-xyica1 glass-kk1bqk glass-38uh5 glass-1ew0sw6 glass-y3mx94 glass-1hod0co",
    children: cZn(ki, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "brush",
      size: 20
    })
  }), t[2] = s) : s = t[2];
  let o;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (o = cZn($s, {
    color: "primary",
    size: "lg",
    weight: "medium",
    className: "glass-193iq5w",
    children: k("glass.canvasActivationEmptyState.title", "Create a New Canvas")
  }), t[3] = o) : o = t[3];
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = ADm("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-137clkk glass-h8yej3 glass-b6dno7",
    children: [o, cZn($s, {
      color: "tertiary",
      size: "md",
      className: "glass-193iq5w glass-1yxxptd",
      children: k("glass.canvasActivationEmptyState.description", "Build a dashboard, document, or other artifact")
    })]
  }), t[4] = a) : a = t[4];
  let c;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = k("glass.canvasActivationEmptyState.cta", "New Canvas"), t[5] = c) : c = t[5];
  let l;
  return t[6] !== r ? (l = ADm("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-5yr21d glass-2lwn1j glass-9f619 glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1oot3zn glass-h8yej3 glass-2b8uid glass-1jowytg glass-1o9oefx glass-10ha4xm glass-1cc8a3a",
    children: [s, a, cZn(Sr, {
      onClick: r,
      size: "md",
      variant: "secondary",
      children: c
    })]
  }), t[6] = r, t[7] = l) : l = t[7], l;
}
I(), mi();
import { c as fgk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as MDm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DIr(e) {
  const t = fgk(3),
    {
      ariaLabel: n,
      label: i
    } = e,
    r = n ?? i ?? "Loading changes";
  let s;
  return t[0] !== i || t[1] !== r ? (s = i === void 0 ? MDm(iEu, {
    ariaLabel: r
  }) : MDm(iEu, {
    ariaLabel: r,
    label: i
  }), t[0] = i, t[1] = r, t[2] = s) : s = t[2], s;
}
I(), mi(), ut();
import { useCallback as vgk, useMemo as _gk, useState as bgk } from "./react-runtime/react/esm-index-production.js";
import { jsx as Dct, jsxs as DDm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var PDm = 4;
function ygk({
  isCanvasListVisible: e,
  recentEntries: t,
  onCreateCanvas: n,
  onOpenCanvas: i,
  onToggleSidebar: r
}) {
  const [s, o] = bgk(""),
    a = s.trim().toLowerCase(),
    c = a.length > 0,
    l = _gk(() => c ? t.filter(p => p.name.toLowerCase().includes(a)) : t.slice(0, PDm), [c, t, a]),
    u = t.length > PDm && !c ? {
      label: k(e ? 4913 : 4914, null),
      onSelect: r
    } : void 0,
    h = vgk(p => {
      if (!p.trim()) return;
      const g = l[0];
      g !== void 0 && i(g.path);
    }, [i, l]);
  return DDm(M4i.Inline, {
    children: [Dct(M4i.Search, {
      "aria-label": k(4915, null),
      onSubmit: h,
      onValueChange: o,
      placeholder: k(4916, null),
      value: s
    }), DDm(M4i.Sections, {
      children: [c ? null : Dct(qAn, {
        children: Dct(qAn.Row, {
          leading: Dct(ki, {
            color: "secondary",
            name: "brush",
            size: "base"
          }),
          onSelect: n,
          title: k(4917, null)
        })
      }), Dct(qAn, {
        headerAction: u,
        title: k(c ? 4918 : 4919, null),
        children: l.map(p => Dct(qAn.Row, {
          leading: Dct(ki, {
            color: "secondary",
            name: "brush",
            size: "base"
          }),
          onSelect: () => i(p.path),
          title: p.name,
          trailing: p.origin === "cloud" ? Dct(ki, {
            "aria-hidden": "true",
            color: "secondary",
            name: "cloud",
            size: "base"
          }) : void 0
        }, p.path))
      })]
    })]
  });
}
import { jsx as xT, jsxs as CMt, Fragment as Sgk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kgk = 220,
  wgk = [];
function Cgk(e) {
  return null;
}
function Tgk(e) {
  const t = G1a(null);
  return {
    width: e,
    isResizing: !1,
    panelRef: t,
    handleProps: {
      onMouseDown: n => {}
    }
  };
}
function Egk({
  isOpen: e,
  onToggle: t
}) {
  return xT(Zh, {
    content: xT(cy, {
      title: e ? "Hide Canvas List" : "Show Canvas List"
    }),
    placement: "bottom",
    children: xT(rp, {
      "aria-expanded": e,
      "aria-label": e ? "Hide canvas list" : "Show canvas list",
      icon: "list-bullets",
      iconSize: "base",
      onClick: t,
      size: "md"
    })
  });
}
function Igk({
  actions: e,
  displayName: t,
  listToggle: n
}) {
  return CMt("div", {
    className: "canvas-tab-header",
    children: [xT("div", {
      className: "canvas-tab-header__leading",
      children: xT($s, {
        className: "canvas-tab-header__title",
        color: "primary",
        size: "md",
        title: t,
        truncate: !0,
        children: t
      })
    }), e !== null || n !== null ? CMt("div", {
      className: "canvas-tab-header__trailing",
      children: [e, n]
    }) : null]
  });
}
function xgk({
  activeCanvasPath: e,
  canDeleteEntry: t,
  indexSnapshot: n,
  isHidden: i,
  isResizing: r,
  onCreateCanvas: s,
  onDeleteCanvas: o,
  onOpenCanvas: a,
  onResizeMouseDown: c,
  panelRef: l,
  ResizeHandleComponent: u,
  width: h
}) {
  const p = n.status === "ready" ? xT(qmk, {
    activeCanvasPath: e,
    canDeleteEntry: t,
    entries: n.entries,
    onCreateCanvas: s,
    onDeleteCanvas: o,
    onOpenCanvas: a
  }) : null;
  return CMt("div", {
    className: "canvas-list-panel",
    "data-hidden": i || void 0,
    "data-side": "right",
    ref: l,
    style: {
      width: h
    },
    children: [xT(LDm, {
      snapshot: n,
      children: p
    }), xT(u, {
      isResizing: r,
      label: "Resize canvas list",
      onMouseDown: c,
      position: "left",
      width: h
    })]
  });
}
function Agk(e) {
  return bDm(() => {
    if (!e) return NEi;
    try {
      const n = e.getDynamicConfig("canvas_prompt_text_config", {
        disableExposureLog: !0
      })?.errorFixPromptTemplate;
      return typeof n == "string" && n.length > 0 ? (i, r) => n.replace(/\{canvasPath\}/g, i).replace(/\{errorMessage\}/g, r) : NEi;
    } catch {
      return NEi;
    }
  }, [e]);
}
function Rgk({
  onCreateCanvasFromEmptyState: e,
  onSendPrompt: t,
  onInsertSkillMention: n,
  onOpenCanvas: i,
  onToggleSidebar: r,
  isCanvasListVisible: s,
  recentCanvasEntries: o
}) {
  const a = _Dm(() => {
      if (e) {
        e();
        return;
      }
      if (n) {
        n("canvas");
        return;
      }
      t("/canvas ");
    }, [e, n, t]),
    c = bDm(() => o.map(l => ({
      name: l.name,
      path: l.file.path,
      origin: l.origin
    })), [o]);
  return o.length === 0 ? xT(RDm, {
    onCreateCanvas: e ?? a
  }) : xT(ygk, {
    isCanvasListVisible: s,
    onCreateCanvas: a,
    onOpenCanvas: i,
    onToggleSidebar: r,
    recentEntries: c
  });
}
function LDm({
  children: e,
  snapshot: t,
  unavailableFallback: n
}) {
  switch (t.status) {
    case "loading":
      return xT(DIr, {
        ariaLabel: "Loading Canvases",
        label: "Loading Canvases"
      });
    case "ready":
      return e;
    case "unavailable":
      return n ?? xT(Mgk, {});
    default:
      return t;
  }
}
function Mgk() {
  return xT(t4, {
    body: "Local Canvases couldn't load"
  });
}
function NDm({
  errorState: e,
  canvasPath: t,
  onBrowseCanvases: n,
  onFixWithAgent: i
}) {
  switch (e.kind) {
    case "canvas-missing":
      return xT("div", {
        className: "canvas-error-view",
        children: xT(t4, {
          body: "This Canvas isn't available on this machine",
          cta: n ? {
            label: "Browse Canvases",
            onClick: n
          } : void 0
        })
      });
    case "compile-error":
    case "runtime-error":
      return xT("div", {
        className: "canvas-error-view",
        children: xT(t4, {
          body: e.message,
          cta: i ? {
            label: "Fix with Agent",
            onClick: () => i(t, e.message)
          } : void 0,
          title: e.kind === "compile-error" ? "Canvas couldn't compile" : "Canvas ran into an error"
        })
      });
    default:
      return e.kind;
  }
}
function ODm({
  canvasPath: e,
  canvasFile: t,
  displayName: n,
  canvasIndexSnapshotOverride: i,
  isReadOnlyPreview: r = !1,
  cloudShareMenu: s,
  isActive: o,
  canvasService: a,
  browserViewStore: c,
  pathService: l,
  experimentService: u,
  isSidebarOpen: h,
  suppressSidebar: p = !1,
  onToggleSidebar: g,
  onOpenCanvas: f,
  previewFallback: v,
  onDeleteCanvas: b,
  canDeleteEntry: y,
  onFixWithAgent: w,
  onSendPrompt: E,
  onInsertSkillMention: x,
  onWebviewFocus: A,
  ownerAgentId: M,
  onCreateCanvas: D,
  onCreateCanvasFromEmptyState: L,
  sourceView: O,
  onOpenSource: F,
  resizeState: H,
  designModeSlots: B,
  onViewModeChange: G,
  zoomShortcuts: j,
  ResizeHandleComponent: q,
  onShareCanvas: z,
  onDeleteCanvasShare: Y,
  onCopyCanvasShareLink: Z,
  onCanvasShareUrlChange: X,
  isShareEnabled: K,
  contentHostKey: Q
}) {
  const te = t?.path ?? e,
    [ee, ne] = yDm("rendered");
  EIr(() => {
    G?.(ee);
  }, [G, ee]);
  const oe = Agk(u);
  EIr(() => {
    let Ln = !1;
    return te && ee === "source" && O && (async () => {
      if (t !== void 0) O.setFile(t.resource.toString());else {
        const Ni = await l.userHome();
        if (Ln) return;
        const Hi = Ae.file(te).path,
          Qn = Ni.with({
            path: Hi
          });
        O.setFile(Qn.toString());
      }
    })(), () => {
      Ln = !0;
    };
  }, [t, te, O, ee, l]);
  const ce = Tgk(kgk),
    {
      width: le,
      isResizing: ue,
      panelRef: de,
      handleProps: {
        onMouseDown: pe
      }
    } = H ?? ce,
    {
      containerRef: fe,
      managerRef: me,
      browserId: Ce,
      isLoading: ye,
      hasSession: ke,
      setupFailed: Re,
      retry: Ne,
      errorState: Ke
    } = tgk({
      canvasPath: r ? t?.preview.path : t?.preview.path ?? te,
      canvasPreviewKind: t?.preview.kind,
      canvasService: a,
      browserViewStore: c,
      isActive: o,
      onWebviewFocus: A,
      ownerAgentId: M,
      viewMode: ee,
      contentHostKey: Q
    }),
    [qe, je] = yDm(null);
  EIr(() => {
    je(me.current);
  }, [ke, me]);
  const it = egk(qe),
    {
      visible: Ge,
      attachFindBar: Xe,
      hide: Be,
      findNext: dt,
      findPrevious: et,
      updateQuery: Qe
    } = ngk(qe),
    lt = G1a(null),
    xe = G1a(null);
  EIr(() => {
    const Ln = me.current;
    Ln === lt.current && Ce === xe.current || (lt.current = Ln, xe.current = Ce, B?.onManagerChange?.(Ln, Ce));
  }, [Ce, B, ke, me]);
  const rt = w ? (Ln, Ni) => {
      w(oe(Ln, Ni));
    } : void 0,
    Ue = n ?? (te ? Mvt(te) : "Canvas"),
    mt = !p && (h || !te && !E),
    at = !!O,
    Je = at || !!F && t !== void 0,
    ht = zmk({
      canvasService: a,
      enabled: o && i === void 0
    }),
    Ot = i ?? ht,
    Tt = Ot.status === "ready" ? Ot.entries : wgk,
    Wt = _Dm(Ln => {
      O?.containerRef(Ln);
    }, [O]),
    Ht = () => {
      ne(Ln => Ln === "rendered" ? "source" : "rendered");
    },
    Pt = q ?? Cgk,
    Kt = !!te,
    gt = !r && !!z && K === !0,
    st = Kt && gt,
    St = !p && (Kt || !!E) ? xT(Egk, {
      isOpen: h,
      onToggle: g
    }) : null,
    kt = !p && !h ? g : void 0;
  let bt = null;
  if (!ke) if (ye) bt = xT(DIr, {
    ariaLabel: "Loading Canvas",
    label: "Loading Canvas"
  });else if (te && r && t === void 0) bt = v ?? (Ot.status === "loading" ? xT(DIr, {
    ariaLabel: "Loading Canvas",
    label: "Loading Canvas"
  }) : xT(NDm, {
    canvasPath: te,
    errorState: {
      kind: "canvas-missing",
      message: "Canvas bundle is unavailable"
    },
    onBrowseCanvases: kt
  }));else if (te) Re && (bt = xT(t4, {
    body: "Canvas couldn't load",
    cta: {
      label: "Retry",
      onClick: Ne
    }
  }));else if (E) {
    const Ln = xT(Rgk, {
      isCanvasListVisible: mt,
      onCreateCanvasFromEmptyState: L,
      onInsertSkillMention: x,
      onOpenCanvas: f,
      onSendPrompt: E,
      onToggleSidebar: g,
      recentCanvasEntries: Tt
    });
    bt = xT(LDm, {
      snapshot: Ot,
      unavailableFallback: Ln,
      children: Ln
    });
  } else D ? bt = xT(RDm, {
    onCreateCanvas: D
  }) : bt = xT(t4, {
    body: "Select a Canvas from the sidebar"
  });
  const Bt = (() => {
      if (ye || !ke && !Re) return "Wait for the canvas to finish loading before sharing";
      if (Re) return "Canvas failed to load. Retry before sharing";
      if (Ke) return "Fix canvas errors before sharing";
    })(),
    Xt = Umk(te, a, gt, X),
    tn = Xt.applyPublishedShare,
    ln = Xt.applyDelete,
    an = Xt.refresh,
    pn = p ? null : xT(xgk, {
      ResizeHandleComponent: Pt,
      activeCanvasPath: te,
      canDeleteEntry: y,
      indexSnapshot: Ot,
      isHidden: !mt,
      isResizing: ue,
      onCreateCanvas: D,
      onDeleteCanvas: b,
      onOpenCanvas: f,
      onResizeMouseDown: pe,
      panelRef: de,
      width: le
    }),
    In = B?.renderOverlay?.({
      browserId: Ce,
      hasSession: ke,
      isLoading: ye
    }) ?? null,
    Nn = Kt ? CMt(Sgk, {
      children: [B?.renderToggle?.({
        hasSession: ke,
        isLoading: ye
      }), s, st && xT(Hmk, {
        canvasPath: te,
        disabledReason: Bt,
        onApplyDelete: ln,
        onApplyPublishedShare: tn,
        onCopyShareLink: Z,
        onDeleteShare: Y,
        onRefreshState: an,
        onShareCanvas: z,
        state: Xt.state
      }), Je && xT(Sr, {
        "aria-label": at ? ee === "rendered" ? "Switch to source view" : "Switch to canvas view" : "Open source",
        onClick: at ? Ht : () => t && F?.(t),
        size: "md",
        title: at ? ee === "rendered" ? "Switch to source view" : "Switch to canvas view" : "Open source",
        tone: "secondary",
        variant: "secondary",
        leadingIcon: !at || ee === "rendered" ? "brush" : "eye-closed",
        children: xT("span", {
          children: at && ee === "rendered" ? "Canvas" : "Source"
        })
      })]
    }) : null;
  return CMt("div", {
    className: "canvas-tab-content",
    "data-list-side": "right",
    children: [xT(Igk, {
      actions: Nn,
      displayName: Ue,
      listToggle: St
    }), CMt("div", {
      className: "canvas-tab-body",
      children: [CMt("div", {
        className: "canvas-tab-main",
        "data-hidden": ee !== "rendered" || void 0,
        children: [Ge && qe && xT(mgk, {
          findState: qe.findState,
          onClose: Be,
          onFindNext: dt,
          onFindPrevious: et,
          onFocusChange: () => {},
          onQueryChange: Qe,
          ref: Xe
        }), xT("div", {
          className: "canvas-tab-webview-container",
          "data-hidden": !ke || void 0,
          ref: fe
        }), qe && In === null && !Ke && xT(cgk, {
          manager: qe,
          shortcuts: j,
          zoom: it
        }), In, Ke && te && xT(NDm, {
          canvasPath: te,
          errorState: Ke,
          onBrowseCanvases: kt,
          onFixWithAgent: rt
        }), bt]
      }), at && xT("div", {
        className: "canvas-tab-source-editor",
        "data-hidden": ee !== "source" || void 0,
        ref: Wt
      }), pn]
    })]
  });
}
I(), mi(), Il();
import { useCallback as z1a, useEffect as FDm, useRef as Dgk, useState as PIr } from "./react-runtime/react/esm-index-production.js";
import { jsx as VQ, jsxs as LIr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Pgk({
  onOpen: e
}) {
  return VQ(Sr, {
    "aria-label": "Open canvas full page",
    onClick: e,
    size: "md",
    title: "Open full page",
    tone: "secondary",
    variant: "outline",
    children: VQ(ki, {
      "aria-hidden": !0,
      name: "arrow-right-up",
      size: "sm"
    })
  });
}
function BDm({
  label: e,
  description: t,
  iconName: n,
  current: i,
  applying: r,
  disabled: s,
  onSelectTarget: o
}) {
  return VQ(Pi.Item, {
    description: t,
    disabled: s,
    leading: VQ(ki, {
      name: n
    }),
    onSelect: o,
    trailing: r ? VQ(ki, {
      "aria-hidden": !0,
      modifier: "spin",
      name: "loading"
    }) : i ? VQ(ki, {
      "aria-hidden": !0,
      name: "check"
    }) : void 0,
    children: e
  });
}
function Lgk(e, t) {
  const [n, i] = PIr(),
    r = e.kind === "canvasId" ? e.canvasId : void 0;
  return FDm(() => {
    if (r === void 0) return;
    let s = !1;
    return (async () => {
      const o = await t.resolveUserCloudCanvasAddress(r).catch(() => {});
      !s && o !== void 0 && i(o);
    })(), () => {
      s = !0;
    };
  }, [t, r]), e.kind === "address" ? e.address : n;
}
function UDm({
  target: e,
  canvasService: t,
  clipboardService: n,
  openerService: i,
  notificationService: r
}) {
  const s = Lgk(e, t),
    [o, a] = PIr(null),
    [c, l] = PIr(null),
    [u, h] = L3s(),
    [p, g] = PIr(0),
    f = Dgk(0);
  FDm(() => {
    if (s === void 0) return;
    let E = !1;
    const x = f.current;
    return (async () => {
      const A = await t.resolveCloudCanvasShareState(s).catch(() => null);
      !E && f.current === x && a(A);
    })(), () => {
      E = !0;
    };
  }, [t, s, p]);
  const v = s === void 0 ? void 0 : mpo(s),
    b = z1a(() => {
      v !== void 0 && i.open(v, {
        openExternal: !0
      });
    }, [v, i]),
    y = z1a(async () => {
      if (v !== void 0) try {
        await n.writeText(v), h();
      } catch {
        r.error("Failed to copy link");
      }
    }, [v, n, h, r]),
    w = z1a(async E => {
      if (!(s === void 0 || o === null || o.visibility === E || c !== null)) {
        l(E);
        try {
          const x = await t.setCloudCanvasVisibility(s, E);
          f.current += 1, a(A => A === null ? A : {
            ...A,
            visibility: x
          });
        } catch {
          r.error("Failed to update canvas sharing"), g(x => x + 1);
        } finally {
          l(null);
        }
      }
    }, [c, t, r, s, o]);
  return s === void 0 ? null : o === null ? VQ(Pgk, {
    onOpen: b
  }) : LIr(Pi, {
    children: [VQ(Pi.Trigger, {
      children: VQ(Sr, {
        "aria-label": "Share canvas",
        size: "md",
        tone: "secondary",
        variant: "outline",
        trailingIcon: "chevron-down",
        children: VQ("span", {
          children: "Share"
        })
      })
    }), LIr(Pi.Content, {
      "aria-label": "Canvas sharing",
      minWidth: 260,
      children: [LIr(Pi.Section, {
        children: [VQ(BDm, {
          applying: c === "private",
          current: o.visibility === "private",
          description: "Only you can access",
          disabled: c !== null,
          iconName: "lock",
          label: "Private",
          onSelectTarget: () => void w("private")
        }), VQ(BDm, {
          applying: c === "team-view",
          current: o.visibility === "team-view",
          description: o.canShareToTeam ? "Members of your team can view" : "Canvases in your personal space can't be team-shared",
          disabled: !o.canShareToTeam || c !== null,
          iconName: "people",
          label: "Members can view",
          onSelectTarget: () => void w("team-view")
        })]
      }), LIr(Pi.Section, {
        children: [VQ(Pi.Item, {
          leading: VQ(ki, {
            name: u ? "check" : "copy"
          }),
          onSelect: () => void y(),
          children: u ? "Copied!" : "Copy link"
        }), VQ(Pi.Item, {
          leading: VQ(ki, {
            name: "arrow-right-up"
          }),
          onSelect: b,
          children: "Open full page"
        })]
      })]
    })]
  });
}
I(), mi(), Il(), Lr(), m2e(), Ocr();
import { useEffect as $Dm, useState as NIr } from "./react-runtime/react/esm-index-production.js";
import { jsx as TMt, jsxs as HDm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ngk = {
    status: "error",
    reason: "gate_off"
  },
  Ogk = {
    status: "ready",
    entries: []
  },
  WDm = {
    adoptedRevision: void 0,
    epoch: 0
  };
function GDm() {}
function Fgk({
  address: e,
  canvasService: t,
  experimentService: n,
  previewEpoch: i,
  retryEpoch: r,
  contentRevision: s
}) {
  let o;
  try {
    o = n.checkFeatureGate($Ee, {
      disableExposureLog: !0
    });
  } catch {
    o = !1;
  }
  const a = e === void 0 ? "" : kpe(e),
    c = Kmk({
      canvasService: t,
      enabled: e !== void 0 && s === void 0
    }),
    l = s ?? tH_(c, e),
    [u, h] = NIr(WDm),
    [p, g] = NIr(a);
  let f = u;
  p !== a && (f = WDm), f = eH_(f, l), (p !== a || f.epoch !== u.epoch || f.adoptedRevision !== u.adoptedRevision) && (g(a), h(f));
  const v = e === void 0 ? "" : `${kpe(e)}#${i}#${r}#${f.epoch}`,
    [b, y] = NIr();
  if ($Dm(() => {
    if (!o || e === void 0) return;
    let x = !1;
    const A = new So();
    return (async () => {
      let M;
      try {
        M = await t.resolveCloudCanvasBundle(e, A.token, l);
      } catch {
        M = {
          status: "error",
          reason: "fetch_failed"
        };
      }
      x || y(D => D?.key === v && D.resolution.status === "ready" && M.status !== "ready" ? D : {
        key: v,
        resolution: M
      });
    })(), () => {
      x = !0, A.dispose(!0);
    };
  }, [e, t, o, v, l]), e === void 0) return;
  if (!o) return Ngk;
  const w = b?.key === v ? b.resolution : void 0;
  if (w !== void 0) return w;
  const E = t.peekCloudCanvasBundle(e);
  return E?.status === "ready" ? E : void 0;
}
function Bgk(e) {
  switch (e) {
    case "gate_off":
      return "Cloud canvases aren't available";
    case "unauthenticated":
      return "Sign in to view this canvas";
    case "not_found":
      return "This canvas isn't available";
    case "too_large":
      return "This canvas is too large to preview";
    case "invalid_bundle":
      return "This canvas can't be displayed";
    case "provider_unavailable":
    case "fetch_failed":
      return "Canvas couldn't load";
    default:
      return e;
  }
}
function Ugk({
  address: e,
  previewEpoch: t = 0,
  contentRevision: n,
  isActive: i,
  canvasService: r,
  browserViewStore: s,
  pathService: o,
  experimentService: a,
  openerService: c,
  clipboardService: l,
  notificationService: u,
  onTitleResolved: h,
  contentHostKey: p
}) {
  const [g, f] = NIr(0),
    v = Fgk({
      address: e,
      canvasService: r,
      experimentService: a,
      previewEpoch: t,
      retryEpoch: g,
      contentRevision: n
    });
  $Dm(() => {
    v?.status === "ready" && h?.(v.bundle.title);
  }, [h, v]);
  const b = () => {
      f(w => w + 1);
    },
    y = () => {
      c.open(mpo(e), {
        openExternal: !0
      });
    };
  return v === void 0 ? TMt(DIr, {
    ariaLabel: "Loading Canvas",
    label: "Loading Canvas"
  }) : v.status === "error" ? HDm(t4.Root, {
    children: [TMt(t4.Header, {
      children: TMt(t4.Description, {
        children: Bgk(v.reason)
      })
    }), HDm(t4.Content, {
      children: [TMt(Sr, {
        onClick: b,
        variant: "outline",
        children: "Retry"
      }), TMt(Sr, {
        onClick: y,
        variant: "outline",
        children: "Open in browser"
      })]
    })]
  }) : TMt(ODm, {
    browserViewStore: s,
    canvasFile: v.bundle.file,
    canvasIndexSnapshotOverride: Ogk,
    canvasPath: void 0,
    canvasService: r,
    cloudShareMenu: TMt(UDm, {
      canvasService: r,
      clipboardService: l,
      notificationService: u,
      openerService: c,
      target: {
        kind: "address",
        address: e
      }
    }, kpe(e)),
    contentHostKey: p,
    displayName: v.bundle.title ?? "Canvas",
    experimentService: a,
    isActive: i,
    isReadOnlyPreview: !0,
    isSidebarOpen: !1,
    onOpenCanvas: GDm,
    onToggleSidebar: GDm,
    pathService: o,
    suppressSidebar: !0
  });
}
m2e(), I(), tr();
async function $gk({
  clipboardService: e,
  notificationService: t,
  shareUrl: n,
  notifyOnSuccess: i = !0
}) {
  try {
    await e.writeText(n), i && t.notify({
      severity: _i.Info,
      message: "Canvas link copied to clipboard."
    });
  } catch (r) {
    const s = r instanceof Error ? r.name : typeof r;
    throw t.notify({
      severity: _i.Error,
      message: `Failed to copy canvas link (${s}). Try again later.`
    }), r;
  }
}
async function Hgk({
  canvasService: e,
  notificationService: t,
  shareId: n
}) {
  try {
    await e.deleteCanvasShare(n), t.notify({
      severity: _i.Info,
      message: "Canvas unpublished. Publish again to share with your team."
    });
  } catch (i) {
    const r = i instanceof Error ? i.name : typeof i;
    throw t.notify({
      severity: _i.Error,
      message: `Failed to unpublish canvas (${r}). Try again later.`
    }), i;
  }
}
Pcr(), I(), Pcr();
import "./react-runtime/react/esm-index-production.js";
function Wgk(e, t) {
  const n = [e.adminSettingsService.onDidChange(t), e.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(t), e.cursorAuthenticationService.onDidChangeSubscription(t), e.cursorAuthenticationService.onDidChangeTeamIds(t), e.experimentService.onDidChangeGates(t)];
  return () => {
    for (const i of n) i.dispose();
  };
}
I(), GS(), hi(), Ui(), S2(), m2e();
var Ggk = "The canvas will be moved to the trash.",
  jgk = "The canvas will be deleted permanently.";
function Vgk(e, t) {
  const n = e.hasCapability(t, 4096);
  return {
    useTrash: n,
    confirmationDetail: n ? Ggk : jgk
  };
}
async function jDm(e, t, n) {
  return (await e.openDialog({
    title: `Are you sure you want to delete "${t}"?`,
    message: n,
    primaryButton: {
      id: "delete",
      label: "Delete"
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    }
  })) === "delete";
}
async function qgk(e, t) {
  const {
      path: n,
      resource: i
    } = e,
    r = Mvt(n),
    s = Vgk(t.fileService, i);
  if (!(await jDm(t.prettyDialogService, r, s.confirmationDetail))) return !1;
  try {
    await t.fileService.del(i, {
      recursive: !0,
      useTrash: s.useTrash
    });
  } catch (a) {
    return await t.dialogService.error(`Failed to delete "${r}".`, Rg(a)), !1;
  }
  return !0;
}
var zgk = "Anyone with the link will lose access. This action cannot be undone.";
async function Kgk(e, t) {
  const {
    file: n,
    name: i
  } = e;
  if (!(await jDm(t.prettyDialogService, i, zgk))) return !1;
  const s = Ert(n.path),
    o = UEe(n.path) ?? (s === void 0 ? void 0 : await t.canvasService.resolveUserCloudCanvasAddress(s.canvasId).catch(() => {}));
  if (o === void 0) return await t.dialogService.error(`Failed to delete "${i}".`, "The canvas address could not be resolved."), !1;
  try {
    await t.canvasService.deleteCloudCanvas(o);
  } catch (a) {
    return await t.dialogService.error(`Failed to delete "${i}".`, Rg(a)), !1;
  }
  return s !== void 0 && n.resource.scheme === ft.file && (await t.fileService.del(fl(n.resource), {
    recursive: !0
  }).catch(() => {}), t.canvasService.requestUserCanvasIndexRefresh()), !0;
}
Rcr(), UR(), I();
function Ygk({
  dedicatedWindowAgentId: e,
  pinnedOwnerAgentId: t,
  selectedComposerAgentId: n
}) {
  return t ?? n ?? e;
}
L7n();
var VDm = "cursor.canvas.classicSidebarExpanded";
function Xgk(e) {
  return Wr(() => Wr(() => e.cloudCanvasAddress !== void 0)() ? _e(Zgk, {
    get address() {
      return e.cloudCanvasAddress;
    },
    get isActive() {
      return e.isActive;
    },
    get onTitleResolved() {
      return e.onCloudCanvasTitleResolved;
    },
    get previewEpoch() {
      return e.previewEpoch;
    }
  }) : _e(Qgk, {
    get canvasPath() {
      return e.canvasPath;
    },
    get isActive() {
      return e.isActive;
    },
    get ownerAgentId() {
      return e.ownerAgentId;
    },
    get sourceResource() {
      return e.sourceResource;
    }
  }));
}
function Zgk(e) {
  const t = xr();
  return _e(aj, {
    reactComponent: Ugk,
    get reactProps() {
      return {
        address: e.address,
        isActive: e.isActive(),
        previewEpoch: e.previewEpoch?.(),
        canvasService: t.canvasService,
        browserViewStore: t.browserViewStore,
        pathService: t.pathService,
        experimentService: t.experimentService,
        openerService: t.openerService,
        clipboardService: t.clipboardService,
        notificationService: t.notificationService,
        onTitleResolved: e.onTitleResolved
      };
    },
    get portalRoot() {
      return t.portalElement;
    }
  });
}