function wnc({
  canvasPath: t,
  canvasFile: e,
  displayName: n,
  canvasIndexSnapshotOverride: i,
  isReadOnlyPreview: r = !1,
  cloudShareMenu: s,
  isActive: o,
  canvasService: a,
  browserViewStore: l,
  pathService: c,
  experimentService: u,
  isSidebarOpen: d,
  suppressSidebar: h = !1,
  onToggleSidebar: p,
  onOpenCanvas: f,
  previewFallback: g,
  onDeleteCanvas: _,
  canDeleteEntry: b,
  onFixWithAgent: y,
  onSendPrompt: S,
  onInsertSkillMention: k,
  onWebviewFocus: w,
  ownerAgentId: T,
  onCreateCanvas: I,
  onCreateCanvasFromEmptyState: A,
  sourceView: P,
  onOpenSource: M,
  resizeState: N,
  designModeSlots: O,
  onViewModeChange: U,
  zoomShortcuts: j,
  ResizeHandleComponent: $,
  onShareCanvas: H,
  onDeleteCanvasShare: W,
  onCopyCanvasShareLink: z,
  onCanvasShareUrlChange: K,
  isShareEnabled: G,
  contentHostKey: Y
}) {
  const Q = e?.path ?? t,
    [X, ee] = PPv("rendered");
  NMs(() => {
    U?.(X);
  }, [U, X]);
  const te = A6w(u);
  NMs(() => {
    let Tt = !1;
    return Q && X === "source" && P && (async () => {
      if (e !== void 0) P.setFile(e.resource.toString());else {
        const Gt = await c.userHome();
        if (Tt) return;
        const jt = st.file(Q).path,
          Ft = Gt.with({
            path: jt
          });
        P.setFile(Ft.toString());
      }
    })(), () => {
      Tt = !0;
    };
  }, [e, Q, P, X, c]);
  const ie = T6w(LMs),
    {
      width: re,
      isResizing: se,
      panelRef: oe,
      handleProps: {
        onMouseDown: le
      }
    } = N ?? ie,
    {
      containerRef: ce,
      managerRef: ae,
      browserId: de,
      isLoading: ue,
      hasSession: pe,
      setupFailed: me,
      retry: fe,
      errorState: be
    } = n6w({
      canvasPath: r ? e?.preview.path : e?.preview.path ?? Q,
      canvasPreviewKind: e?.preview.kind,
      canvasService: a,
      browserViewStore: l,
      isActive: o,
      onWebviewFocus: w,
      ownerAgentId: T,
      viewMode: X,
      contentHostKey: Y
    }),
    [ge, _e] = PPv(null);
  NMs(() => {
    _e(ae.current);
  }, [pe, ae]);
  const Ee = e6w(ge),
    {
      visible: ye,
      attachFindBar: Te,
      hide: Ce,
      findNext: De,
      findPrevious: Re,
      updateQuery: Me
    } = i6w(ge),
    Fe = knc(null),
    we = knc(null);
  NMs(() => {
    const Tt = ae.current;
    Tt === Fe.current && de === we.current || (Fe.current = Tt, we.current = de, O?.onManagerChange?.(Tt, de));
  }, [de, O, pe, ae]);
  const $e = y ? (Tt, Gt) => {
      y(te(Tt, Gt));
    } : void 0,
    Le = n ?? (Q ? oit(Q) : "Canvas"),
    qe = !h && (d || !Q && !S),
    Ue = !!P,
    Pe = Ue || !!M && e !== void 0,
    Oe = mPv({
      canvasService: a,
      enabled: o && i === void 0
    }),
    Je = i ?? Oe,
    it = Je.status === "ready" ? Je.entries : NPv,
    rt = APv(Tt => {
      P?.containerRef(Tt);
    }, [P]),
    Ke = () => {
      ee(Tt => Tt === "rendered" ? "source" : "rendered");
    },
    nt = $ ?? C6w,
    ze = !!Q,
    ct = !r && !!H && G === !0,
    ht = ze && ct,
    lt = !h && (ze || !!S) ? HA(E6w, {
      isOpen: d,
      onToggle: p
    }) : null,
    He = !h && !d ? p : void 0;
  let Ne = null;
  if (!pe) if (ue) Ne = HA(e6, {
    ariaLabel: "Loading Canvas",
    label: "Loading Canvas"
  });else if (Q && r && e === void 0) Ne = g ?? (Je.status === "loading" ? HA(e6, {
    ariaLabel: "Loading Canvas",
    label: "Loading Canvas"
  }) : HA(DPv, {
    canvasPath: Q,
    errorState: {
      kind: "canvas-missing",
      message: "Canvas bundle is unavailable"
    },
    onBrowseCanvases: He
  }));else if (Q) me && (Ne = HA(yp, {
    body: "Canvas couldn't load",
    cta: {
      label: "Retry",
      onClick: fe
    }
  }));else if (S) {
    const Tt = HA(R6w, {
      isCanvasListVisible: qe,
      onCreateCanvasFromEmptyState: A,
      onInsertSkillMention: k,
      onOpenCanvas: f,
      onSendPrompt: S,
      onToggleSidebar: p,
      recentCanvasEntries: it
    });
    Ne = HA(MPv, {
      snapshot: Je,
      unavailableFallback: Tt,
      children: Tt
    });
  } else I ? Ne = HA(EPv, {
    onCreateCanvas: I
  }) : Ne = HA(yp, {
    body: "Select a Canvas from the sidebar"
  });
  const tt = (() => {
      if (ue || !pe && !me) return "Wait for the canvas to finish loading before sharing";
      if (me) return "Canvas failed to load. Retry before sharing";
      if (be) return "Fix canvas errors before sharing";
    })(),
    ot = $Ow(Q, a, ct, K),
    gt = ot.applyPublishedShare,
    pt = ot.applyDelete,
    mt = ot.refresh,
    bt = h ? null : HA(x6w, {
      ResizeHandleComponent: nt,
      activeCanvasPath: Q,
      canDeleteEntry: b,
      indexSnapshot: Je,
      isHidden: !qe,
      isResizing: se,
      onCreateCanvas: I,
      onDeleteCanvas: _,
      onOpenCanvas: f,
      onResizeMouseDown: le,
      panelRef: oe,
      width: re
    }),
    It = O?.renderOverlay?.({
      browserId: de,
      hasSession: pe,
      isLoading: ue
    }) ?? null,
    Et = ze ? hen(w6w, {
      children: [O?.renderToggle?.({
        hasSession: pe,
        isLoading: ue
      }), s, ht && HA(WOw, {
        canvasPath: Q,
        disabledReason: tt,
        onApplyDelete: pt,
        onApplyPublishedShare: gt,
        onCopyShareLink: z,
        onDeleteShare: W,
        onRefreshState: mt,
        onShareCanvas: H,
        state: ot.state
      }), Pe && HA(Fn, {
        "aria-label": Ue ? X === "rendered" ? "Switch to source view" : "Switch to canvas view" : "Open source",
        onClick: Ue ? Ke : () => e && M?.(e),
        size: "md",
        title: Ue ? X === "rendered" ? "Switch to source view" : "Switch to canvas view" : "Open source",
        tone: "secondary",
        variant: "secondary",
        leadingIcon: !Ue || X === "rendered" ? "brush" : "eye-closed",
        children: HA("span", {
          children: Ue && X === "rendered" ? "Canvas" : "Source"
        })
      })]
    }) : null;
  return hen("div", {
    className: "canvas-tab-content",
    "data-list-side": "right",
    children: [HA(I6w, {
      actions: Et,
      displayName: Le,
      listToggle: lt
    }), hen("div", {
      className: "canvas-tab-body",
      children: [hen("div", {
        className: "canvas-tab-main",
        "data-hidden": X !== "rendered" || void 0,
        children: [ye && ge && HA(ync, {
          findState: ge.findState,
          onClose: Ce,
          onFindNext: De,
          onFindPrevious: Re,
          onFocusChange: () => {},
          onQueryChange: Me,
          ref: Te
        }), HA("div", {
          className: "canvas-tab-webview-container",
          "data-hidden": !pe || void 0,
          ref: ce
        }), ge && It === null && !be && HA(l6w, {
          manager: ge,
          shortcuts: j,
          zoom: Ee
        }), It, be && Q && HA(DPv, {
          canvasPath: Q,
          errorState: be,
          onBrowseCanvases: He,
          onFixWithAgent: $e
        }), Ne]
      }), Ue && HA("div", {
        className: "canvas-tab-source-editor",
        "data-hidden": X !== "source" || void 0,
        ref: rt
      }), bt]
    })]
  });
}
var LMs,
  Cnc,
  Tnc,
  NPv,
  Enc = L({
    "canvas-tab-content.react.js"() {
      "use strict";

      E(), Rt(), GOw(), Sn(), ID(), XOw(), MMs(), r6w(), _nc(), c6w(), CPv(), f6w(), gce(), S6w(), k6w(), LMs = 220, Cnc = 180, Tnc = 460, NPv = [];
    }
  });
import { useCallback as Inc, useEffect as LPv, useRef as M6w, useState as OMs } from "./react-runtime/react/esm-index-production.js";
import { jsx as vce, jsxs as FMs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function D6w({
  onOpen: t
}) {
  return vce(Fn, {
    "aria-label": "Open canvas full page",
    onClick: t,
    size: "md",
    title: "Open full page",
    tone: "secondary",
    variant: "outline",
    children: vce($t, {
      "aria-hidden": !0,
      name: "arrow-right-up",
      size: "sm"
    })
  });
}
function OPv({
  label: t,
  description: e,
  iconName: n,
  current: i,
  applying: r,
  disabled: s,
  onSelectTarget: o
}) {
  return vce(mn.Item, {
    description: e,
    disabled: s,
    leading: vce($t, {
      name: n
    }),
    onSelect: o,
    trailing: r ? vce($t, {
      "aria-hidden": !0,
      modifier: "spin",
      name: "loading"
    }) : i ? vce($t, {
      "aria-hidden": !0,
      name: "check"
    }) : void 0,
    children: t
  });
}
function N6w(t, e) {
  const [n, i] = OMs(),
    r = t.kind === "canvasId" ? t.canvasId : void 0;
  return LPv(() => {
    if (r === void 0) return;
    let s = !1;
    return (async () => {
      const o = await e.resolveUserCloudCanvasAddress(r).catch(() => {});
      !s && o !== void 0 && i(o);
    })(), () => {
      s = !0;
    };
  }, [e, r]), t.kind === "address" ? t.address : n;
}
function xnc({
  target: t,
  canvasService: e,
  clipboardService: n,
  openerService: i,
  notificationService: r
}) {
  const s = N6w(t, e),
    [o, a] = OMs(null),
    [l, c] = OMs(null),
    [u, d] = nwn(),
    [h, p] = OMs(0),
    f = M6w(0);
  LPv(() => {
    if (s === void 0) return;
    let S = !1;
    const k = f.current;
    return (async () => {
      const w = await e.resolveCloudCanvasShareState(s).catch(() => null);
      !S && f.current === k && a(w);
    })(), () => {
      S = !0;
    };
  }, [e, s, h]);
  const g = s === void 0 ? void 0 : Des(s),
    _ = Inc(() => {
      g !== void 0 && i.open(g, {
        openExternal: !0
      });
    }, [g, i]),
    b = Inc(async () => {
      if (g !== void 0) try {
        await n.writeText(g), d();
      } catch {
        r.error("Failed to copy link");
      }
    }, [g, n, d, r]),
    y = Inc(async S => {
      if (!(s === void 0 || o === null || o.visibility === S || l !== null)) {
        c(S);
        try {
          const k = await e.setCloudCanvasVisibility(s, S);
          f.current += 1, a(w => w === null ? w : {
            ...w,
            visibility: k
          });
        } catch {
          r.error("Failed to update canvas sharing"), p(k => k + 1);
        } finally {
          c(null);
        }
      }
    }, [l, e, r, s, o]);
  return s === void 0 ? null : o === null ? vce(D6w, {
    onOpen: _
  }) : FMs(mn, {
    children: [vce(mn.Trigger, {
      children: vce(Fn, {
        "aria-label": "Share canvas",
        size: "md",
        tone: "secondary",
        variant: "outline",
        trailingIcon: "chevron-down",
        children: vce("span", {
          children: "Share"
        })
      })
    }), FMs(mn.Content, {
      "aria-label": "Canvas sharing",
      minWidth: 260,
      children: [FMs(mn.Section, {
        children: [vce(OPv, {
          applying: l === "private",
          current: o.visibility === "private",
          description: "Only you can access",
          disabled: l !== null,
          iconName: "lock",
          label: "Private",
          onSelectTarget: () => void y("private")
        }), vce(OPv, {
          applying: l === "team-view",
          current: o.visibility === "team-view",
          description: o.canShareToTeam ? "Members of your team can view" : "Canvases in your personal space can't be team-shared",
          disabled: !o.canShareToTeam || l !== null,
          iconName: "people",
          label: "Members can view",
          onSelectTarget: () => void y("team-view")
        })]
      }), FMs(mn.Section, {
        children: [vce(mn.Item, {
          leading: vce($t, {
            name: u ? "check" : "copy"
          }),
          onSelect: () => void b(),
          children: u ? "Copied!" : "Copy link"
        }), vce(mn.Item, {
          leading: vce($t, {
            name: "arrow-right-up"
          }),
          onSelect: _,
          children: "Open full page"
        })]
      })]
    })]
  });
}
var Anc = L({
  "cloud-canvas-share-menu.react.js"() {
    "use strict";

    E(), Rt(), zo();
  }
});
import { useEffect as FPv, useState as BMs } from "./react-runtime/react/esm-index-production.js";
import { jsx as pen, jsxs as BPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UPv() {}
function jPv({
  address: t,
  canvasService: e,
  experimentService: n,
  previewEpoch: i,
  retryEpoch: r,
  contentRevision: s
}) {
  let o;
  try {
    o = n.checkFeatureGate(CMe, {
      disableExposureLog: !0
    });
  } catch {
    o = !1;
  }
  const a = t === void 0 ? "" : bTe(t),
    l = gnc({
      canvasService: e,
      enabled: t !== void 0 && s === void 0
    }),
    c = s ?? Bb0(l, t),
    [u, d] = BMs(Rnc),
    [h, p] = BMs(a);
  let f = u;
  h !== a && (f = Rnc), f = Fb0(f, c), (h !== a || f.epoch !== u.epoch || f.adoptedRevision !== u.adoptedRevision) && (p(a), d(f));
  const g = t === void 0 ? "" : `${bTe(t)}#${i}#${r}#${f.epoch}`,
    [_, b] = BMs();
  if (FPv(() => {
    if (!o || t === void 0) return;
    let k = !1;
    const w = new Al();
    return (async () => {
      let T;
      try {
        T = await e.resolveCloudCanvasBundle(t, w.token, c);
      } catch {
        T = {
          status: "error",
          reason: "fetch_failed"
        };
      }
      k || b(I => I?.key === g && I.resolution.status === "ready" && T.status !== "ready" ? I : {
        key: g,
        resolution: T
      });
    })(), () => {
      k = !0, w.dispose(!0);
    };
  }, [t, e, o, g, c]), t === void 0) return;
  if (!o) return HPv;
  const y = _?.key === g ? _.resolution : void 0;
  if (y !== void 0) return y;
  const S = e.peekCloudCanvasBundle(t);
  return S?.status === "ready" ? S : void 0;
}
function $Pv(t) {
  switch (t) {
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
      return t;
  }
}
function L6w({
  address: t,
  previewEpoch: e = 0,
  contentRevision: n,
  isActive: i,
  canvasService: r,
  browserViewStore: s,
  pathService: o,
  experimentService: a,
  openerService: l,
  clipboardService: c,
  notificationService: u,
  onTitleResolved: d,
  contentHostKey: h
}) {
  const [p, f] = BMs(0),
    g = jPv({
      address: t,
      canvasService: r,
      experimentService: a,
      previewEpoch: e,
      retryEpoch: p,
      contentRevision: n
    });
  FPv(() => {
    g?.status === "ready" && d?.(g.bundle.title);
  }, [d, g]);
  const _ = () => {
      f(y => y + 1);
    },
    b = () => {
      l.open(Des(t), {
        openExternal: !0
      });
    };
  return g === void 0 ? pen(e6, {
    ariaLabel: "Loading Canvas",
    label: "Loading Canvas"
  }) : g.status === "error" ? BPv(yp.Root, {
    children: [pen(yp.Header, {
      children: pen(yp.Description, {
        children: $Pv(g.reason)
      })
    }), BPv(yp.Content, {
      children: [pen(Fn, {
        onClick: _,
        variant: "outline",
        children: "Retry"
      }), pen(Fn, {
        onClick: b,
        variant: "outline",
        children: "Open in browser"
      })]
    })]
  }) : pen(wnc, {
    browserViewStore: s,
    canvasFile: g.bundle.file,
    canvasIndexSnapshotOverride: WPv,
    canvasPath: void 0,
    canvasService: r,
    cloudShareMenu: pen(xnc, {
      canvasService: r,
      clipboardService: c,
      notificationService: u,
      openerService: l,
      target: {
        kind: "address",
        address: t
      }
    }, bTe(t)),
    contentHostKey: h,
    displayName: g.bundle.title ?? "Canvas",
    experimentService: a,
    isActive: i,
    isReadOnlyPreview: !0,
    isSidebarOpen: !1,
    onOpenCanvas: UPv,
    onToggleSidebar: UPv,
    pathService: o,
    suppressSidebar: !0
  });
}
var HPv,
  WPv,
  Rnc,
  GPv = L({
    "cloud-canvas-tab-content.react.js"() {
      "use strict";

      E(), Rt(), zo(), fo(), STe(), JYt(), Enc(), Anc(), MMs(), gce(), HPv = {
        status: "error",
        reason: "gate_off"
      }, WPv = {
        status: "ready",
        entries: []
      }, Rnc = {
        adoptedRevision: void 0,
        epoch: 0
      };
    }
  });
async function Pnc({
  clipboardService: t,
  notificationService: e,
  shareUrl: n,
  notifyOnSuccess: i = !0
}) {
  try {
    await t.writeText(n), i && e.notify({
      severity: ii.Info,
      message: "Canvas link copied to clipboard."
    });
  } catch (r) {
    const s = r instanceof Error ? r.name : typeof r;
    throw e.notify({
      severity: ii.Error,
      message: `Failed to copy canvas link (${s}). Try again later.`
    }), r;
  }
}
async function qPv({
  canvasService: t,
  notificationService: e,
  shareId: n
}) {
  try {
    await t.deleteCanvasShare(n), e.notify({
      severity: ii.Info,
      message: "Canvas unpublished. Publish again to share with your team."
    });
  } catch (i) {
    const r = i instanceof Error ? i.name : typeof i;
    throw e.notify({
      severity: ii.Error,
      message: `Failed to unpublish canvas (${r}). Try again later.`
    }), i;
  }
}
var Mnc = L({
  "canvas-share-actions.js"() {
    "use strict";

    E(), Gs();
  }
});
import { useCallback as zPv, useSyncExternalStore as O6w } from "./react-runtime/react/esm-index-production.js";
function VPv(t, e) {
  const n = [t.adminSettingsService.onDidChange(e), t.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(e), t.cursorAuthenticationService.onDidChangeSubscription(e), t.cursorAuthenticationService.onDidChangeTeamIds(e), t.experimentService.onDidChangeGates(e)];
  return () => {
    for (const i of n) i.dispose();
  };
}
function F6w(t) {
  const e = zPv(() => jgs(t).valid, [t.adminSettingsService, t.cursorAuthenticationService, t.experimentService]);
  return O6w(zPv(n => VPv(t, n), [t.adminSettingsService, t.cursorAuthenticationService, t.experimentService]), e, () => !1);
}
var KPv = L({
  "use-share-canvas-services-valid.react.js"() {
    "use strict";

    E(), $gs();
  }
});
function B6w(t, e) {
  const n = t.hasCapability(e, 4096);
  return {
    useTrash: n,
    confirmationDetail: n ? ZPv : JPv
  };
}
async function YPv(t, e, n) {
  return (await t.openDialog({
    title: `Are you sure you want to delete "${e}"?`,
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
async function XPv(t, e) {
  const {
      path: n,
      resource: i
    } = t,
    r = oit(n),
    s = B6w(e.fileService, i);
  if (!(await YPv(e.prettyDialogService, r, s.confirmationDetail))) return !1;
  try {
    await e.fileService.del(i, {
      recursive: !0,
      useTrash: s.useTrash
    });
  } catch (a) {
    return await e.dialogService.error(`Failed to delete "${r}".`, Gg(a)), !1;
  }
  return !0;
}
async function QPv(t, e) {
  const {
    file: n,
    name: i
  } = t;
  if (!(await YPv(e.prettyDialogService, i, eMv))) return !1;
  const s = s9e(n.path),
    o = yTe(n.path) ?? (s === void 0 ? void 0 : await e.canvasService.resolveUserCloudCanvasAddress(s.canvasId).catch(() => {}));
  if (o === void 0) return await e.dialogService.error(`Failed to delete "${i}".`, "The canvas address could not be resolved."), !1;
  try {
    await e.canvasService.deleteCloudCanvas(o);
  } catch (a) {
    return await e.dialogService.error(`Failed to delete "${i}".`, Gg(a)), !1;
  }
  return s !== void 0 && n.resource.scheme === Mt.file && (await e.fileService.del(Dc(n.resource), {
    recursive: !0
  }).catch(() => {}), e.canvasService.requestUserCanvasIndexRefresh()), !0;
}
var ZPv,
  JPv,
  eMv,
  tMv = L({
    "canvasDelete.js"() {
      "use strict";

      E(), nT(), Yi(), Rr(), ID(), STe(), ZPv = "The canvas will be moved to the trash.", JPv = "The canvas will be deleted permanently.", eMv = "Anyone with the link will lose access. This action cannot be undone.";
    }
  });
function U6w(t) {
  return {
    id: `${t.id}${Dnc}`,
    uri: t.uri
  };
}
function nMv(t) {
  return Kl(t) && t.id.endsWith(Dnc);
}
var Dnc,
  Nnc = L({
    "folderPickerWorkspace.js"() {
      "use strict";

      E(), wr(), Dnc = ".folder-picker";
    }
  });
function Lnc(t) {
  const e = t.websiteUrl.endsWith("/") ? t.websiteUrl : `${t.websiteUrl}/`,
    n = new URL("marketplace", e);
  return n.searchParams.set("pluginId", t.pluginId), n.toString();
}
async function Onc(t) {
  try {
    await t.clipboardService.writeText(t.link), t.notificationService.notify({
      severity: ii.Info,
      message: "Skill link copied to clipboard."
    });
  } catch (e) {
    const n = e instanceof Error ? e.name : typeof e;
    t.notificationService.notify({
      severity: ii.Error,
      message: `Failed to copy skill link (${n}). Try again later.`
    });
  }
}
var Fnc = L({
    "publishedSkillLink.js"() {
      "use strict";

      E(), Gs();
    }
  }),
  Bnc,
  Unc,
  jnc,
  $nc,
  Hnc,
  Wnc,
  T6n,
  UMs = L({
    "skillPublishCommands.js"() {
      "use strict";

      E(), Bnc = "cursor.publishSkill.packSkillPlugin", Unc = "cursor.publishSkill.reloadConfirmAndDeleteLocalSkill", jnc = "cursor.resyncSkill.packInstalledSkillPlugin", $nc = "cursor.resyncSkill.reloadAndConfirmResync", Hnc = "cursor.unpublishSkill.restoreLocalSkill", Wnc = "cursor.unpublishSkill.removePluginCache", T6n = [Bnc, Unc, jnc, $nc, Hnc, Wnc];
    }
  });
async function j6w(t, e) {
  const {
      authService: n,
      clipboardService: i,
      commandService: r,
      notificationService: s,
      progressService: o,
      pluginsProviderService: a,
      marketplaceProvider: l,
      onLocalSkillDeleted: c,
      onSkillFilesMoved: u,
      websiteUrl: d
    } = t,
    h = n.getTeamId();
  if (h === void 0) {
    s.error(Gnc);
    return;
  }
  let p;
  try {
    p = await o.withProgress({
      location: 15,
      title: `Publishing skill "${e.name}"...`
    }, async () => {
      const f = await r.executeCommand(Bnc, {
        skillFilePath: e.skillFilePath,
        pluginName: e.name
      });
      if (f === void 0) throw new Error("Failed to pack the skill for publishing.");
      const g = P3(f.tarGzBase64).buffer,
        b = await (await n.dashboardClient()).publishPlugin(new SJr({
          teamId: h,
          name: f.pluginName,
          displayName: e.name,
          description: e.description ?? "",
          pluginTarGz: g,
          commitMessage: `Publish skill ${e.name}`
        }), {
          headers: bh(xi())
        }),
        y = b.pluginId.toString();
      let S;
      try {
        return S = await r.executeCommand(Unc, {
          skillFilePath: e.skillFilePath,
          pluginName: f.pluginName,
          pluginId: y,
          commitSha: b.commitSha
        }), S?.deleted === !0 && c(y), S?.filesMove !== void 0 && (await u(S.filesMove)), await Promise.all([a.refreshPluginData(), a.refreshInstalledPlugins({
          useReplica: !1
        })]), await a.refreshMarketplacePlugins(l), a.notifyPluginsChanged(), {
          confirmed: !1,
          deleted: !1,
          ...S,
          pluginId: y
        };
      } catch {
        return {
          confirmed: !1,
          deleted: !1,
          ...S,
          pluginId: y
        };
      }
    });
  } catch (f) {
    s.error(`Failed to publish skill "${e.name}": ${f instanceof Error ? f.message : String(f)}`);
    return;
  }
  if (p?.guardViolation === !0) {
    s.error(`Published skill "${e.name}" to your team, but refused to remove the local copy because it is not a skill in ~/.cursor/skills. Remove it yourself if you no longer want it.`);
    return;
  }
  if (p?.confirmed === !0) {
    const f = Lnc({
      websiteUrl: d,
      pluginId: p.pluginId
    });
    s.notify({
      severity: ii.Info,
      message: `Published skill "${e.name}" to your team.`,
      actions: {
        primary: [Cf({
          id: "cursor.publishSkill.copyLink",
          label: "Copy link",
          run: () => {
            Onc({
              clipboardService: i,
              notificationService: s,
              link: f
            });
          }
        })]
      }
    });
    return;
  }
  s.warn(`Published skill "${e.name}" to your team, but kept your local skill because it couldn't be confirmed loaded locally yet.`);
}
var Gnc,
  $6w = L({
    "publishSkillPluginClient.js"() {
      "use strict";

      E(), gu(), za(), ta(), Gs(), Mu(), fT(), Fnc(), UMs(), Gnc = "Select a team before publishing a skill. Publishing adds the skill to your team marketplace.";
    }
  });
async function H6w(t, e) {
  const {
      authService: n,
      commandService: i,
      notificationService: r,
      progressService: s,
      pluginsProviderService: o,
      marketplaceProvider: a,
      onSkillFilesMoved: l
    } = t,
    c = n.getTeamId();
  if (c === void 0) {
    r.error("Select a team before syncing a skill. Syncing updates the skill in your team marketplace.");
    return;
  }
  let u;
  try {
    u = await s.withProgress({
      location: 15,
      title: `Syncing skill "${e.name}"...`
    }, async () => {
      const d = await i.executeCommand(jnc, {
        pluginId: e.pluginId,
        displayName: e.name
      });
      if (d === void 0) throw new Error("Failed to pack the skill for syncing.");
      const h = P3(d.tarGzBase64).buffer,
        f = await (await n.dashboardClient()).publishPlugin(new SJr({
          teamId: c,
          name: d.pluginName,
          displayName: e.name,
          description: e.description ?? "",
          pluginTarGz: h,
          commitMessage: `Sync skill ${e.name}`
        }), {
          headers: bh(xi())
        });
      try {
        const g = await i.executeCommand($nc, {
          pluginName: d.pluginName,
          pluginId: e.pluginId,
          commitSha: f.commitSha
        });
        return g?.confirmed === !0 && g.installPath !== void 0 && (await l({
          previousDir: d.installPath,
          nextDir: g.installPath
        })), await Promise.all([o.refreshPluginData(), o.refreshInstalledPlugins({
          useReplica: !1
        })]), await o.refreshMarketplacePlugins(a), o.notifyPluginsChanged(), g?.confirmed === !0;
      } catch {
        return !1;
      }
    });
  } catch (d) {
    r.error(`Failed to sync skill "${e.name}": ${d instanceof Error ? d.message : String(d)}`);
    return;
  }
  u || r.warn(`Synced skill "${e.name}" to your team, but couldn't confirm the update loaded locally yet.`);
}
var W6w = L({
  "resyncSkillPluginClient.js"() {
    "use strict";

    E(), za(), ta(), Mu(), fT(), UMs();
  }
});
function G6w(t, e) {
  const n = $m.getOriginalUri(t, {
    supportSideBySide: Mm.PRIMARY
  });
  return n?.scheme === e ? n : void 0;
}
async function iMv(t, e) {
  const {
    commandService: n,
    editorService: i,
    isGlass: r,
    pathService: s,
    workbenchEnvironmentService: o
  } = t;
  if (e.previousDir === e.nextDir) return;
  const a = d => A6(st.file(d), o.remoteAuthority, s.defaultUriScheme),
    l = a(e.previousDir),
    c = a(e.nextDir);
  if (r) {
    await n.executeCommand(DAf, {
      sourceUriString: l.toString(),
      targetUriString: c.toString()
    });
    return;
  }
  const u = new Map();
  for (const d of i.editors) {
    const h = G6w(d, l.scheme);
    if (h === void 0 || !t2(h, l)) continue;
    const p = hD(l, h);
    if (p === void 0 || p === "") continue;
    const f = js(c, p);
    for (const g of i.findEditors(h)) {
      const _ = u.get(g.groupId) ?? [];
      _.push({
        editor: g.editor,
        replacement: {
          resource: f
        }
      }), u.set(g.groupId, _);
    }
  }
  for (const [d, h] of u) await i.replaceEditors(h, d);
}
var rMv = L({
  "retargetSkillEditors.js"() {
    "use strict";

    E(), Rr(), Sn(), cd(), AJ();
  }
});
function _ce(t) {
  return DTt(t, {
    trimTrailingSlashes: !0,
    lowercaseDriveLetter: !0
  });
}
function jMs(t) {
  const e = _ce(t),
    n = e.lastIndexOf("/skills/");
  return n === -1 ? void 0 : e.slice(n + 1);
}
function sMv(t) {
  const e = _ce(t.sourceFilePath),
    n = e.slice(e.lastIndexOf("/") + 1);
  return `${t.nextDir}/${n}`;
}
function q6w(t) {
  if (!(t.scope !== "user" && t.scope !== "plugin")) return jMs(t.filePath);
}
var E6n = L({
  "skillIdentity.js"() {
    "use strict";

    E(), $B();
  }
});
function z6w(t) {
  return t === uu.NO_STORAGE;
}
function oMv(t) {
  return z6w(t.privacyMode) ? "hidden-legacy-privacy-mode" : t.agentStoreSkillsDirs.length > 0 ? "available" : "hidden-no-store";
}
function V6w(t) {
  const {
      kind: e,
      collision: n
    } = t,
    i = e === "moveToStore" ? "synced" : "local",
    r = n.newerCopy === "destination" ? `The ${i} copy was changed more recently than this one.` : n.newerCopy === "source" ? `This copy was changed more recently than the ${i} one.` : "Both copies were last changed at the same time.";
  return {
    title: "Replace Skill",
    message: `A ${i} skill named "${n.relativePath}" already exists. ${r} Replacing it moves that copy to the trash, where you can recover it.`,
    primaryButton: "Replace"
  };
}
function K6w(t) {
  const {
    skillName: e,
    result: n
  } = t;
  return n.storeUnavailable === !0 ? {
    severity: "error",
    message: `Couldn't publish "${e}" because syncing isn't available right now, and a synced skill has to be unsynced before it can be published. It is unchanged.`
  } : n.reason === "destination-declined" ? {
    severity: "error",
    message: `Kept the copy of "${e}" already in ~/.cursor/skills, so nothing was published and the synced skill is unchanged.`
  } : n.reason === "destination-exists" ? {
    severity: "error",
    message: `Couldn't publish "${e}" because a skill with that name appeared in ~/.cursor/skills first, and it has to unsync there on its way to being published. Remove or rename that one and try again.`
  } : {
    severity: "error",
    message: `Couldn't unsync "${e}", so nothing was published and the skill is unchanged.`
  };
}
function Y6w(t) {
  const {
    skillName: e,
    result: n
  } = t;
  return n.deleted ? {
    severity: "info",
    message: `Unpublished and synced "${e}"`
  } : n.storeUnavailable === !0 ? {
    severity: "warning",
    message: `Unpublished "${e}" to ~/.cursor/skills. Syncing isn't available right now, so it stayed there.`
  } : n.reason === "destination-exists" || n.reason === "destination-declined" ? {
    severity: "warning",
    message: `Unpublished "${e}" to ~/.cursor/skills. A synced skill with that name already exists, so it stayed there.`
  } : {
    severity: "warning",
    message: `Unpublished "${e}" to ~/.cursor/skills. Cursor couldn't sync it, so it stayed there.`
  };
}
var aMv = L({
    "skillStoreMove.js"() {
      "use strict";

      E(), aI();
    }
  }),
  lMv,
  cMv,
  uMv,
  dMv = L({
    "skillStoreMoveCommands.js"() {
      "use strict";

      E(), lMv = "cursor.skillStore.moveSkillToStore", cMv = "cursor.skillStore.moveSkillOutOfStore", uMv = "cursor.skillStore.confirmOverwrite";
    }
  });
async function X6w(t, e, n) {
  return (await t.executeCommand(e === "moveToStore" ? lMv : cMv, {
    skillFilePath: n
  })) ?? pMv;
}
var hMv,
  pMv,
  Q6w = L({
    "skillStoreMoveRunner.js"() {
      "use strict";

      E(), Gs(), dMv(), hMv = {
        info: ii.Info,
        warning: ii.Warning,
        error: ii.Error
      }, pMv = {
        confirmed: !1,
        deleted: !1,
        storeUnavailable: !0
      };
    }
  });
async function Z6w(t, e) {
  const {
    authService: n,
    commandService: i,
    notificationService: r,
    progressService: s,
    pluginsProviderService: o,
    marketplaceProvider: a,
    onLocalSkillRestored: l,
    onSkillFilesMoved: c
  } = t;
  try {
    await s.withProgress({
      location: 15,
      title: `Unpublishing skill "${e.name}"...`
    }, async () => {
      const u = await i.executeCommand(Hnc, {
        pluginId: e.pluginId
      });
      if (u === void 0 || !u.restored) throw new Error(u?.error ?? "Could not restore the skill to your local skills, so nothing was unpublished.");
      const d = await n.dashboardClient(),
        h = n.getTeamId();
      await d.unpublishPlugin(new Tza({
        pluginId: BigInt(e.pluginId),
        ...(h !== void 0 ? {
          teamId: h
        } : {}),
        commitMessage: `Unpublish skill ${e.name}`
      }), {
        headers: bh(xi())
      }), l(u.skillPaths);
      try {
        if (u.filesMove !== void 0) try {
          await c(u.filesMove);
        } catch {}
        await i.executeCommand(Wnc, {
          pluginId: e.pluginId
        }), await Promise.all([o.refreshPluginData(), o.refreshInstalledPlugins({
          useReplica: !1
        })]), await o.refreshMarketplacePlugins(a), o.notifyPluginsChanged();
      } catch {}
    });
  } catch (u) {
    r.error(`Failed to unpublish skill "${e.name}": ${u instanceof Error ? u.message : String(u)}`);
  }
}
var J6w = L({
  "unpublishSkillPluginClient.js"() {
    "use strict";

    E(), ta(), Mu(), fT(), UMs();
  }
});
function e5w(t, e) {
  const n = t.find(i => jMs(`${i}/SKILL.md`) === e) ?? (t.length === 1 ? t[0] : void 0);
  return n === void 0 ? void 0 : _ce(`${n}/SKILL.md`);
}