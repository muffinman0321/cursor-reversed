function JYT() {
  const t = sWs(36),
    e = Qe(Y7n);
  let n;
  t[0] !== e ? (n = () => e.readTasks(), t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = RX_(n),
    [s, o] = GYT();
  let a;
  t[2] !== e.view ? (a = () => e.view, t[2] = e.view, t[3] = a) : a = t[3];
  const [l, c] = RX_(a);
  let u;
  t[4] !== e ? (u = O => {
    c(O), e.pickView(O);
  }, t[4] = e, t[5] = u) : u = t[5];
  const d = u;
  let h;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (h = Oee(Jt, {
    as: "h2",
    "data-component": "main-bot-tasks-title",
    rootStyle: PX_.title,
    size: "xl",
    weight: "semibold",
    children: D("glass.mainBot.tasks.title", "Tasks")
  }), t[6] = h) : h = t[6];
  let p;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.mainBot.tasks.views", "Task layouts"), t[7] = p) : p = t[7];
  let f;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (f = ZYT(), t[8] = f) : f = t[8];
  let g;
  t[9] !== d || t[10] !== l ? (g = Oee(cBv, {
    "aria-label": p,
    onValueChange: d,
    options: f,
    size: "md",
    value: l
  }), t[9] = d, t[10] = l, t[11] = g) : g = t[11];
  const _ = s || void 0;
  let b;
  t[12] !== s ? (b = s ? {
    name: "refresh",
    modifier: "spin"
  } : "refresh", t[12] = s, t[13] = b) : b = t[13];
  let y;
  t[14] !== e ? (y = () => o(() => r(e.readTasks())), t[14] = e, t[15] = y) : y = t[15];
  let S;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (S = D("glass.mainBot.tasks.refresh", "Refresh"), t[16] = S) : S = t[16];
  let k;
  t[17] !== s || t[18] !== _ || t[19] !== b || t[20] !== y ? (k = Oee(Fn, {
    "aria-busy": _,
    "data-component": "main-bot-tasks-refresh",
    disabled: s,
    leadingIcon: b,
    onClick: y,
    size: "sm",
    variant: "ghost",
    children: S
  }), t[17] = s, t[18] = _, t[19] = b, t[20] = y, t[21] = k) : k = t[21];
  let w;
  t[22] !== k || t[23] !== g ? (w = X7n("header", {
    className: "glass-78zum5 glass-2lah0s glass-euugli glass-6s0dn4 glass-1oot3zn glass-9f619 glass-t9g0qb glass-1jkygx glass-20eq2h glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j",
    "data-component": "main-bot-tasks-header",
    children: [h, X7n("div", {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx",
      children: [g, k]
    })]
  }), t[22] = k, t[23] = g, t[24] = w) : w = t[24];
  let T;
  t[25] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1odjw0f"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-b3r6kr"
    }
  }, t[25] = T) : T = t[25];
  const I = T[(l === "board") << 0];
  let A;
  t[26] === Symbol.for("react.memo_cache_sentinel") ? (A = Oee(iJ, {
    ariaLabel: D("glass.mainBot.tasks.loading", "Loading tasks")
  }), t[26] = A) : A = t[26];
  let P;
  t[27] !== i || t[28] !== l ? (P = Oee(HYT, {
    fallback: A,
    children: Oee(XYT, {
      tasks: i,
      view: l
    })
  }), t[27] = i, t[28] = l, t[29] = P) : P = t[29];
  let M;
  t[30] !== I || t[31] !== P ? (M = Oee("div", {
    ...I,
    "data-component": "main-bot-tasks-body",
    children: P
  }), t[30] = I, t[31] = P, t[32] = M) : M = t[32];
  let N;
  return t[33] !== w || t[34] !== M ? (N = X7n("div", {
    className: "glass-78zum5 glass-5yr21d glass-euugli glass-2lwn1j glass-dt5ytf glass-b3r6kr",
    "data-component": "main-bot-tasks-app",
    children: [w, M]
  }), t[33] = w, t[34] = M, t[35] = N) : N = t[35], N;
}
var PX_,
  eXT = L({
    "main-bot-tasks-app.react.js"() {
      "use strict";

      E(), Rt(), xY(), Lt(), Yn(), EBi(), DBi(), mlc(), S5n(), uBv(), $YT(), vX_(), sNc(), PX_ = {
        title: {
          kzQI83: "glass-1iyjqo2",
          k7Eaqz: "glass-euugli",
          keoZOQ: "glass-dj266r",
          k71WvV: "glass-14z9mp",
          k1K539: "glass-at24cr",
          keTefX: "glass-1lziwak",
          $$css: !0
        }
      };
    }
  }),
  MX_ = {};
fa(MX_, {
  EditorPanelTabSystem: () => RDt,
  editorPanelTabDefinitions: () => Zin,
  editorPanelTabDefinitionsWithLazyFileTabs: () => oNc,
  lazyEditorPanelTabRenderer: () => mH,
  preloadEditorPanelTabContent: () => iXT
});
import { createElement as DX_, lazy as tXT, Suspense as nXT } from "./react-runtime/react/esm-index-production.js";
function mH(t) {
  let e;
  const n = () => (e ??= t().catch(s => {
      throw e = void 0, s;
    }), e),
    i = tXT(async () => ({
      default: await n()
    }));
  return Object.assign(function (o) {
    return DX_(nXT, {
      fallback: null
    }, DX_(i, o));
  }, {
    preload: n
  });
}
async function iXT(t) {
  try {
    await Zin[t].renderer.preload();
  } catch {}
}
var HU,
  Zin,
  oNc,
  RDt,
  oWs = L({
    "editor-panel-tab-system.js"() {
      "use strict";

      E(), Rt(), xen(), l_(), xzw(), Azw(), Rzw(), Lzw(), Ozw(), Bzw(), Uzw(), Wzw(), Gzw(), qzw(), g9v(), zzw(), E9v(), Xzw(), Qzw(), Zzw(), Jzw(), eVw(), tVw(), rVw(), sVw(), GtC(), qtC(), YtC(), LBi(), XtC(), QtC(), ZtC(), HU = {
        [Ot.Terminal]: M$v,
        [Ot.Browser]: x9v,
        [Ot.File]: T9v,
        [Ot.Gallery]: F9v,
        [Ot.ColorReference]: D9v,
        [Ot.Plan]: j9v,
        [Ot.EnvironmentSetup]: N9v,
        [Ot.Vnc]: D$v,
        [Ot.AgentVnc]: N$v,
        [Ot.Diff]: Ooc,
        [Ot.AgentChanges]: v9v,
        [Ot.AgentFiles]: I9v,
        [Ot.Output]: U9v,
        [Ot.Pr]: H9v,
        [Ot.Canvas]: M9v,
        [Ot.SideChat]: A$v,
        [Ot.AgentChat]: _9v,
        [Ot.Context]: V9v,
        [Ot.AgentContext]: k9v,
        [Ot.Machine]: B9v,
        [Ot.VoiceCallTranscript]: L$v,
        [Ot.MainBotTasks]: f9v
      }, Zin = {
        [Ot.Terminal]: {
          icon: U2t,
          defaultLabel: "Terminal",
          schema: HU[Ot.Terminal],
          renderer: mH(() => Promise.resolve().then(() => (CrC(), $Hv)).then(t => t.TerminalTabContent))
        },
        [Ot.Browser]: {
          icon: "globe",
          defaultLabel: "Browser",
          schema: HU[Ot.Browser],
          renderer: mH(() => Promise.resolve().then(() => (yWC(), c__)).then(t => t.BrowserTabContent)),
          iconRenderer: P9v,
          alwaysMounted: !0
        },
        [Ot.File]: {
          icon: "file",
          defaultLabel: "Files",
          schema: HU[Ot.File],
          renderer: mH(() => Promise.resolve().then(() => (z0_(), O0_)).then(t => t.FileTabContent)),
          iconRenderer: O9v,
          alwaysMounted: !0
        },
        [Ot.Gallery]: {
          icon: "compass",
          defaultLabel: "Gallery",
          schema: HU[Ot.Gallery],
          renderer: mH(() => Promise.resolve().then(() => (UnT(), CR_)).then(t => t.GalleryTabContent))
        },
        [Ot.ColorReference]: {
          icon: "color-mode",
          defaultLabel: "Colors",
          schema: HU[Ot.ColorReference],
          renderer: mH(() => Promise.resolve().then(() => (IiT(), $R_)).then(t => t.ColorReferenceTabContent))
        },
        [Ot.Plan]: {
          icon: "list-todo",
          defaultLabel: "Plan",
          schema: HU[Ot.Plan],
          renderer: mH(() => Promise.resolve().then(() => (krT(), p2_)).then(t => t.PlanTabContent))
        },
        [Ot.EnvironmentSetup]: {
          icon: "settings-gear",
          defaultLabel: "Environment",
          schema: HU[Ot.EnvironmentSetup],
          renderer: mH(() => Promise.resolve().then(() => (KsT(), K2_)).then(t => t.EnvironmentSetupTabContent))
        },
        [Ot.Vnc]: {
          icon: "device-desktop",
          defaultLabel: "Desktop",
          schema: HU[Ot.Vnc],
          renderer: mH(() => Promise.resolve().then(() => (RM_(), MEc)).then(t => t.VncTabContent)),
          keepMountedAfterFirstActivation: !0
        },
        [Ot.AgentVnc]: {
          icon: "device-desktop",
          defaultLabel: "Desktop",
          schema: HU[Ot.AgentVnc],
          renderer: mH(() => Promise.resolve().then(() => (RM_(), MEc)).then(t => t.VncTabContent)),
          keepMountedAfterFirstActivation: !0
        },
        [Ot.Diff]: {
          icon: "plus-minus",
          defaultLabel: "Changes",
          schema: HU[Ot.Diff],
          renderer: mH(() => Promise.resolve().then(() => (Yxc(), FO_)).then(t => t.DiffTabContent)),
          alwaysMounted: !0
        },
        [Ot.AgentChanges]: {
          icon: "plus-minus",
          defaultLabel: "Changes",
          schema: HU[Ot.AgentChanges],
          renderer: mH(() => Promise.resolve().then(() => (LvT(), GO_)).then(t => t.AgentChangesTabContent))
        },
        [Ot.AgentFiles]: {
          icon: "file",
          defaultLabel: "Files",
          schema: HU[Ot.AgentFiles],
          renderer: mH(() => Promise.resolve().then(() => (jvT(), QO_)).then(t => t.AgentFilesTabContent))
        },
        [Ot.Output]: {
          icon: "file-list",
          defaultLabel: "Output",
          schema: HU[Ot.Output],
          renderer: mH(() => Promise.resolve().then(() => (__T(), c6_)).then(t => t.OutputTabContent))
        },
        [Ot.Pr]: {
          icon: "git-pull-request",
          defaultLabel: "Pull Request",
          schema: HU[Ot.Pr],
          renderer: mH(() => Promise.resolve().then(() => (XTT(), M9_)).then(t => t.PrTabContent)),
          iconRenderer: G9v,
          keepMountedAfterFirstActivation: !0
        },
        [Ot.Canvas]: {
          icon: "brush",
          defaultLabel: "Canvas",
          schema: HU[Ot.Canvas],
          renderer: mH(() => Promise.resolve().then(() => (yET(), U9_)).then(t => t.CanvasTabContent)),
          alwaysMounted: !0
        },
        [Ot.SideChat]: {
          icon: "chat-bubble",
          iconRenderer: P$v,
          defaultLabel: "Side Chat",
          schema: HU[Ot.SideChat],
          renderer: mH(() => Promise.resolve().then(() => (qKT(), sX_)).then(t => t.SideChatTabContent)),
          keepMountedAfterFirstActivation: !0
        },
        [Ot.AgentChat]: {
          icon: "laptop",
          iconRenderer: S9v,
          defaultLabel: "Chat",
          schema: HU[Ot.AgentChat],
          renderer: mH(() => Promise.resolve().then(() => (nYT(), aX_)).then(t => t.AgentChatTabContent)),
          keepMountedAfterFirstActivation: !0
        },
        [Ot.Context]: {
          icon: pee.icon,
          defaultLabel: pee.label,
          schema: HU[Ot.Context],
          renderer: x$v,
          scrollOwner: "renderer",
          keepMountedAfterFirstActivation: !0
        },
        [Ot.AgentContext]: {
          icon: "book",
          defaultLabel: "Context",
          schema: HU[Ot.AgentContext],
          renderer: mH(() => Promise.resolve().then(() => (sYT(), lX_)).then(t => t.AgentContextTabContent))
        },
        [Ot.Machine]: {
          icon: "chart-line",
          defaultLabel: "Machine Metrics",
          schema: HU[Ot.Machine],
          renderer: mH(() => Promise.resolve().then(() => (gYT(), hX_)).then(t => t.MachineTabContent))
        },
        [Ot.VoiceCallTranscript]: {
          icon: "waveform",
          defaultLabel: "Voice call",
          schema: HU[Ot.VoiceCallTranscript],
          renderer: mH(() => Promise.resolve().then(() => (yYT(), mX_)).then(t => t.VoiceCallTranscriptTabContent))
        },
        [Ot.MainBotTasks]: {
          icon: pEe.icon,
          defaultLabel: pEe.label,
          schema: HU[Ot.MainBotTasks],
          renderer: mH(() => Promise.resolve().then(() => (eXT(), AX_)).then(t => t.MainBotTasksApp)),
          scrollOwner: "renderer",
          keepMountedAfterFirstActivation: !0
        }
      }, oNc = {
        ...Zin,
        [Ot.File]: {
          ...Zin[Ot.File],
          alwaysMounted: !1,
          keepMountedAfterFirstActivation: !0
        }
      }, RDt = Yzr(Zin);
    }
  });
function rXT(t) {
  return t.getDynamicConfig(NX_, {
    disableExposureLog: !1
  });
}
var NX_,
  sXT = L({
    "glass-tab-dynamic-config.js"() {
      "use strict";

      E(), NX_ = "glass_per_app_tabs_config";
    }
  });
async function oXT(t) {
  t.dismissSideChat(t.agentId);
  try {
    if (await t.agentRepositoryService.discardSubagentIfEmpty(t.agentId)) return t.restoreSideChat(t.agentId), "discarded_empty";
  } catch (e) {
    t.onError(e);
  }
  return "dismissed";
}
function aXT(t) {
  return phc({
    source: t.source,
    isComposerGenerating: t.hasComposerHandle ? t.composerStatus === "generating" : void 0,
    isHeaderInProgress: t.headerStatus === "in_progress",
    isCloudTurnActive: t.source === "cloud" ? XOs(t.backgroundComposerData) : void 0
  });
}
async function lXT(t) {
  if (!t.isRunning) return "close";
  const e = await t.prettyDialogService.openDialog({
    title: D("glass.sideChat.confirmDismissRunning.title", "Side Chat Is Still Running"),
    message: D("glass.sideChat.confirmDismissRunning.message", "Closing this tab hides it until you reopen it. The agent will keep running unless you stop it."),
    primaryButton: {
      id: lNc,
      label: D("glass.sideChat.confirmDismissRunning.close", "Close")
    },
    extraButtons: [{
      id: aNc,
      label: D("glass.sideChat.confirmDismissRunning.stopAndClose", "Stop and Close"),
      type: "secondary"
    }],
    cancelButton: {
      id: "cancel",
      label: D("glass.sideChat.confirmDismissRunning.cancel", "Cancel")
    },
    dialogKey: LX_
  });
  return e === aNc ? "stop-and-close" : e === lNc ? "close" : "cancel";
}
var LX_,
  aNc,
  lNc,
  cXT = L({
    "side-chat-close-confirmation.js"() {
      "use strict";

      E(), Lt(), AYe(), LX_ = "glass.sideChat.confirmDismissRunning", aNc = "stop-and-close", lNc = "close";
    }
  });
function uXT(t, e, n) {
  return t.registerCodeEditorOpenHandler((i, r, s) => dXT(e, n, i, r, s));
}
async function dXT(t, e, n, i, r) {
  const s = n.resource,
    o = i ? t.getTabIdForEditor(i) : void 0;
  if (!i || !o || !s) return null;
  const a = e.manager.getTab({
    groupId: Ds,
    tabId: o
  });
  if (a?.kind !== Ot.File) return null;
  if (Xc(i.getModel()?.uri, s) && (!n.options || n.options.selectionSource === "code.jump")) return n.options && PVe(n.options, i, 0), i;
  if (n.options?.selectionSource !== "code.jump") return null;
  const l = {
    editorType: a.props.editorType,
    uriString: s.toString(),
    selection: hXT(n.options?.selection),
    ownerAgentId: a.props.ownerAgentId
  };
  r || a.props.preview === !0 ? e.openPreviewFileTab(l) : e.activateFileTab(l);
  const c = e.getActiveTabId();
  if (!c) return null;
  const u = await t.waitForFileEditor(c, s.toString());
  return u && n.options && (PVe(n.options, u, 0), u.focus()), u ?? null;
}
function hXT(t) {
  if (t) return {
    startLineNumber: t.startLineNumber,
    startColumn: t.startColumn,
    endLineNumber: t.endLineNumber ?? t.startLineNumber,
    endColumn: t.endColumn ?? t.startColumn
  };
}
var pXT = L({
  "glass-open-code-editor-from-file-tab.js"() {
    "use strict";

    E(), Rr(), pxt(), l_(), rx();
  }
});
function mXT(t) {
  if (t?.trim()) try {
    const e = new URL(t);
    return e.port ? `:${e.port}` : void 0;
  } catch {
    return;
  }
}
function fXT({
  currentUrl: t,
  fallbackLabel: e,
  isLoading: n,
  pageTitle: i
}) {
  if (i && i !== MDn) return i;
  if (n || !t) return e;
  try {
    return new URL(t).hostname;
  } catch {
    return t;
  }
}
function gXT(t) {
  for (const e of [t.currentUrl, t.persistedUrl, t.savedUrl, t.initialUrl]) {
    const n = e?.trim();
    if (n && n.length > 0) return n;
  }
}
function OX_(t, e = {}) {
  const n = e.now ?? Date.now(),
    i = e.targetCount ?? FX_,
    r = e.recentCooldownMs ?? jX_,
    s = new Set(),
    o = [...t].sort((a, l) => l.lastActiveTime - a.lastActiveTime);
  for (const a of o) (a.isActive || a.isVisible || a.isCurrentAgentOwned || a.isWorkspaceOwned || a.wrapperCount > 1 || a.isHeadless || a.isLocked) && s.add(a.browserId);
  for (const a of o) a.lastActiveTime >= n - r && s.add(a.browserId);
  for (const a of o) {
    if (s.size >= i) break;
    s.add(a.browserId);
  }
  return Array.from(s);
}
function vXT(t) {
  const e = [];
  for (const n of t.headlessBrowserIds) {
    if (n === t.stableBrowserId) continue;
    const i = t.getBrowserOwner(n);
    if (i === void 0) continue;
    const r = new Set();
    let s = i;
    for (; s !== void 0 && !r.has(s);) {
      if (r.add(s), t.isDeadOwner(s)) {
        e.push(n);
        break;
      }
      s = t.getComposerParentId(s);
    }
  }
  return e;
}
function _XT(t, e, n = {}) {
  const i = n.lowerBound ?? UX_,
    r = n.upperBound ?? BX_,
    s = t.filter(c => c.hasLiveView && !c.isVisible && !c.isAttached && !c.isLoading && !c.isHeadless && !c.isLocked);
  if (s.length <= r) return [];
  const o = s.filter(c => !e.has(c.browserId)).sort((c, u) => c.lastActiveTime - u.lastActiveTime),
    a = [];
  let l = s.length;
  for (const c of o) {
    if (l <= i) break;
    a.push(c.browserId), l -= 1;
  }
  return a;
}
var FX_,
  BX_,
  UX_,
  jX_,
  $X_,
  HX_,
  bXT = L({
    "browser-lifecycle-manager.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), Qc(), z5n(), XUi(), l_(), DX(), jIt(), rx(), FX_ = 12, BX_ = 15, UX_ = 10, jX_ = 300 * 1e3, $X_ = 2e3, HX_ = class extends at {
        constructor(t) {
          super(), this._options = t, this._browserTabDisposables = this._register(new ua()), this._onDidChangeWarmState = this._register(new Ze()), this._warmBrowserIds = new Set(), this._seededViews = new WeakSet(), this._warmSweepTimer = this._register(new ei()), this.onDidChangeWarmState = this._onDidChangeWarmState.event, this._stableBrowserId = t.stableBrowserId;
        }
        initialize() {
          this._register(this._options.browserViewStore.onDidCreateView(t => this._subscribeToTabsForBrowserId(t))), this._register(this._options.browserViewStore.onDidDestroyView(t => this._disposeBrowserSubscriptionsForBrowserId(t))), this._register({
            dispose: this._options.manager.subscribe("tabClosed", t => {
              if (t.kind !== Ot.Browser || t.isTransfer) return;
              this._shouldDestroyBrowserResourceOnTabClose(t.tabId, t.props) ? (this.destroyBrowserView(t.props.browserId), this._options.onDidCloseBrowserTab(t.props.browserId)) : this._disposeBrowserTabSubscription(t.tabId), this._refreshWarmPool();
            })
          }), this._register({
            dispose: this._options.manager.subscribe("tabPushed", t => {
              const e = this._options.manager.getTab({
                groupId: t.groupId,
                tabId: t.tabId
              });
              e?.kind === Ot.Browser && (this._subscribeToBrowserView(e.id, e.props.browserId), this._refreshWarmPool());
            })
          }), this._register({
            dispose: this._options.manager.subscribe("tabPropsChanged", t => {
              const e = this._options.manager.getTab({
                groupId: t.groupId,
                tabId: t.tabId
              });
              e?.kind === Ot.Browser && (this._subscribeToBrowserView(e.id, e.props.browserId), this._refreshWarmPool());
            })
          }), this._register({
            dispose: this._options.manager.subscribe("activeTabIdChanged", t => {
              if (t.tabId) {
                const e = this._options.manager.getTab({
                  groupId: t.groupId,
                  tabId: t.tabId
                });
                e?.kind === Ot.Browser && this._subscribeToBrowserView(e.id, e.props.browserId);
              }
              this._refreshWarmPool();
            })
          }), this._register(this._options.browserViewStore.onDidChangeHeadlessViews(() => {
            this._refreshWarmPool();
          })), this._register(this._options.browserViewStore.onDidChangeLockState(() => {
            this._refreshWarmPool();
          })), this._register(this._options.onDidChangeCurrentAgent(() => {
            this._refreshWarmPool();
          })), this._register(this._options.onDidArchiveAgent(t => {
            this._releaseHeadlessBrowserViewsForDeadOwners(e => e === t.agentId);
          }));
        }
        fullReconcile() {
          if (!this._store.isDisposed && this._options.manager.getGroup(Ds)) {
            for (const t of this._options.manager.getAllTabs()) t.kind === Ot.Browser && this._subscribeToBrowserView(t.id, t.props.browserId);
            this._refreshWarmPool();
          }
        }
        destroyBrowserView(t) {
          this._disposeBrowserSubscriptionsForBrowserId(t), this._options.browserViewStore.destroyView(t);
        }
        ensureBrowserViewRegistered(t, e) {
          this._options.browserViewStore.getView(t) || this._options.browserViewStore.createView(t);
          const n = t === this._options.stableBrowserId ? this._options.getCurrentAgentId() : e;
          n && this._options.resourceOwnershipService.setBrowserOwner(t, n), this._subscribeToTabsForBrowserId(t);
        }
        isBrowserWarm(t) {
          return this._warmBrowserIds.has(t);
        }
        _seedResponsiveDesignMode(t) {
          const e = this._options.browserViewStore.getView(t);
          if (!e || this._seededViews.has(e)) return;
          const n = this._findPersistedBrowserTab(t)?.responsiveDesignMode;
          this._seededViews.add(e), e.setResponsiveDesignMode(n ? UjC(n) : void 0);
        }
        resolveRestoreUrl(t, e) {
          const n = this._findPersistedSessionUrl(t),
            i = this._options.browserViewStore.getView(t)?.getURL(),
            r = this._options.getSavedUrl(t);
          return gXT({
            currentUrl: i,
            savedUrl: r,
            persistedUrl: n,
            initialUrl: e
          });
        }
        _buildWarmPoolCandidates() {
          const t = this._options.getCurrentAgentId(),
            e = new Map(),
            n = new Map();
          for (const s of this._options.getPersistedBrowserSessions()) for (const o of s.tabs) n.set(o.browserId, Math.max(n.get(o.browserId) ?? 0, o.lastActiveTime));
          if (this._options.manager.getGroup(Ds)) for (const s of this._options.manager.getAllTabs()) {
            if (s.kind !== Ot.Browser) continue;
            const o = s.props.browserId,
              a = e.get(o) ?? [];
            a.push({
              browserId: o,
              claimOwnerAgentId: $le(s.props),
              tabId: s.id,
              lastActiveTime: s.lastActiveTime ?? 0
            }), e.set(o, a);
          }
          const i = new Set([...e.keys(), ...this._options.browserViewStore.getAllViewIds().map(wVf)]),
            r = new Set();
          for (const s of this._options.manager.groups.values()) s.activeTabId && r.add(s.activeTabId);
          return Array.from(i).map(s => {
            const o = e.get(s) ?? [],
              a = o.reduce((c, u) => Math.max(c, u.lastActiveTime), n.get(s) ?? 0),
              l = this._options.browserViewStore.getView(s);
            return {
              browserId: s,
              hasLiveView: l !== void 0,
              isActive: o.some(c => r.has(c.tabId)),
              isCurrentAgentOwned: t !== void 0 && o.some(c => c.claimOwnerAgentId === t),
              isWorkspaceOwned: o.some(c => c.claimOwnerAgentId === void 0),
              isHeadless: this._options.browserViewStore.isHeadless(s),
              isLocked: this._options.browserViewStore.isLocked(s),
              isVisible: this._options.browserViewStore.isViewVisible(s),
              isAttached: l?.isAttachedToContainer() === !0,
              isLoading: l?.getTabState()?.isLoading === !0,
              lastActiveTime: a,
              wrapperCount: o.length
            };
          });
        }
        _refreshWarmPool() {
          if (this._store.isDisposed) return;
          const t = new Set(OX_(this._buildWarmPoolCandidates()));
          this._areBrowserIdSetsEqual(this._warmBrowserIds, t) || (this._warmBrowserIds = t, this._onDidChangeWarmState.fire()), this._scheduleSweep();
        }
        _scheduleSweep() {
          this._store.isDisposed || (this._warmSweepTimer.value = $l(() => {
            this._store.isDisposed || this._sweepColdBrowserViews();
          }, $X_));
        }
        _releaseHeadlessBrowserViewsForDeadOwners(t) {
          const e = vXT({
            headlessBrowserIds: this._options.browserViewStore.getHeadlessViewIds().map(wVf),
            stableBrowserId: this._stableBrowserId,
            getBrowserOwner: n => this._options.resourceOwnershipService.getBrowserOwner(n),
            getComposerParentId: this._options.getComposerParentId,
            isDeadOwner: t
          });
          for (const n of e) this.destroyBrowserView(n);
        }
        _sweepColdBrowserViews() {
          this._releaseHeadlessBrowserViewsForDeadOwners(i => this._options.isAgentArchived(i) === !0);
          const t = this._buildWarmPoolCandidates(),
            e = new Set(OX_(t)),
            n = _XT(t, e);
          for (const i of n) this.destroyBrowserView(i);
        }
        _subscribeToTabsForBrowserId(t) {
          if (this._options.manager.getGroup(Ds)) for (const e of this._options.manager.getAllTabs()) e.kind === Ot.Browser && e.props.browserId === t && this._subscribeToBrowserView(e.id, t);
        }
        _subscribeToBrowserView(t, e) {
          const n = this._browserTabDisposables.get(t),
            i = this._options.browserViewStore.getView(e);
          if (!i) {
            this._browserTabDisposables.deleteAndDispose(t);
            return;
          }
          if (this._seedResponsiveDesignMode(e), n) {
            if (n.browserId === e) return;
            this._browserTabDisposables.deleteAndDispose(t);
          }
          this._syncBrowserTabLabel(t, e);
          const r = i.onDidFinishLoad(() => {
              this._syncBrowserTabLabel(t, e);
            }),
            s = i.onIpcMessage(({
              channel: a
            }) => {
              a === "did-navigate" && this._syncBrowserTabLabel(t, e);
            }),
            o = lF(i.responsiveDesignMode, () => this._options.schedulePersist());
          this._browserTabDisposables.set(t, {
            browserId: e,
            dispose: () => x1(r, s, o)
          });
        }
        _syncBrowserTabLabel(t, e) {
          const n = this._options.browserViewStore.getView(e);
          if (!n) return;
          const i = n.getTabState(),
            r = i?.pageTitle?.trim(),
            s = n.getURL()?.trim(),
            o = i?.isLoading === !0,
            a = this._options.manager.definitions[Ot.Browser].defaultLabel,
            l = fXT({
              currentUrl: s,
              fallbackLabel: a,
              isLoading: o,
              pageTitle: r
            }),
            c = mXT(s);
          this._options.manager.setLabel({
            groupId: Ds,
            tabId: t,
            label: l,
            labelSecondary: c
          });
          const u = s ? Ken(s) : "";
          u && this._options.manager.setIconUrl({
            groupId: Ds,
            tabId: t,
            iconUrl: u
          });
        }
        _findPersistedSessionUrl(t) {
          return this._findPersistedBrowserTab(t)?.url;
        }
        _findPersistedBrowserTab(t) {
          let e;
          for (const n of this._options.getPersistedBrowserSessions()) for (const i of n.tabs) i.browserId === t && i.lastActiveTime > (e?.lastActiveTime ?? -1) && (e = i);
          return e;
        }
        _shouldDestroyBrowserResourceOnTabClose(t, e) {
          return e.browserId === this._options.stableBrowserId ? !1 : !this._hasOtherBrowserWrappers(e.browserId, t);
        }
        _hasOtherBrowserWrappers(t, e) {
          return this._options.manager.getGroup(Ds) ? this._options.manager.getAllTabs().some(n => n.kind === Ot.Browser && n.id !== e && n.props.browserId === t) : !1;
        }
        _disposeBrowserTabSubscription(t) {
          this._browserTabDisposables.deleteAndDispose(t);
        }
        _disposeBrowserSubscriptionsForBrowserId(t) {
          for (const [e, n] of this._browserTabDisposables) n.browserId === t && this._browserTabDisposables.deleteAndDispose(e);
        }
        _areBrowserIdSetsEqual(t, e) {
          if (t.size !== e.size) return !1;
          for (const n of t) if (!e.has(n)) return !1;
          return !0;
        }
      };
    }
  });
function WX_(t) {
  if (t === void 0) return;
  const e = URL.parse(t)?.href;
  return e !== void 0 && (e.startsWith("http://") || e.startsWith("https://")) ? e : void 0;
}
function yXT(t) {
  const {
    ownerAgentId: e,
    agentControlled: n,
    ...i
  } = t.placeholderProps;
  return t.setBrowserOwner(i.browserId, $le({
    ownerAgentId: t.ownerAgentId,
    agentControlled: t.agentControlled
  })), {
    ...i,
    ...(t.ownerAgentId ? {
      ownerAgentId: t.ownerAgentId
    } : {}),
    ...(t.agentControlled ? {
      agentControlled: !0
    } : {})
  };
}
function SXT(t) {
  const e = t.agentControlled === !0;
  return t.manager.getAllTabs().find(n => {
    if (n.kind !== Ot.Browser) return !1;
    const i = typeof n.props.ownerAgentId == "string" && n.props.ownerAgentId.length > 0 ? n.props.ownerAgentId : void 0,
      r = n.props.agentControlled === !0;
    if (e) {
      if (!r || t.ownerAgentId === void 0 || i !== t.ownerAgentId || !t.isTabVisibleForAgent(n, t.ownerAgentId)) return !1;
    } else {
      if (r) return !1;
      if (t.ownerAgentId !== void 0 && !t.isTabVisibleForAgent(n, t.ownerAgentId)) return !1;
    }
    return p1s(n) && !n.props.initialUrl && !t.resolveBrowserRestoreUrl(n.props.browserId);
  });
}
function kXT(t) {
  const e = WX_(t.url);
  if (e === void 0) return;
  const n = t.manager.getAllTabs().filter(s => s.kind !== Ot.Browser || !t.isTabVisibleForAgent(s, t.ownerAgentId) ? !1 : WX_(t.resolveBrowserRestoreUrl(s.props.browserId, s.props.initialUrl)) === e),
    i = n.find(s => {
      const o = t.manager.findGroupIdForTab(s.id);
      return o !== void 0 && t.manager.getGroup(o)?.activeTabId === s.id;
    }) ?? n[0];
  if (i === void 0) return;
  const r = t.manager.findGroupIdForTab(i.id);
  if (!(r === void 0 || !t.manager.setActive({
    groupId: r,
    tabId: i.id,
    force: !0
  }))) return t.focusPane(r), t.manager.focusTabWhenReady({
    groupId: r,
    tabId: i.id
  }), i.props.browserId;
}
var wXT = L({
  "browser-tab-url-focus.js"() {
    "use strict";

    E(), l_(), DX(), rx();
  }
});
function CXT(t, e, n) {
  return n.didRestoreMigratedTabs ? "migrated-tabs" : t.hasPendingMigrationFromThisWorkspace(e) ? (t.ensureActiveTabVisibleForAgent(e), "pending-migration-fallback") : t.tryRestoreHistoryPanel(e) ? "history-tab" : t.tryRestoreCachedAgentTab(e) ? "cached-tab" : t.tryRestoreRememberedAgentTerminal(e) ? "remembered-terminal" : (t.ensureActiveTabVisibleForAgent(e), "visible-fallback");
}
function TXT(t, e) {
  return e.activeAgentId !== void 0 && t.tryRestoreHistoryPanel(e.activeAgentId) ? "history-tab" : t.getActiveTabId() ? e.didRestoreRememberedTerminal ? (t.revealPanelForRestoredTerminal(), "remembered-terminal") : "persisted-selection" : (t.ensureActiveTab(), "ensure-fallback");
}
var EXT = L({
  "glass-agent-tab-restore-controller.js"() {
    "use strict";

    E();
  }
});
function GX_({
  header: t,
  parentHeader: e
}) {
  return !iRn(t) && !iRn(e) && xOi({
    header: t,
    parentHeader: e
  });
}
function IXT({
  header: t,
  parentHeader: e,
  isEnvironmentSetupAgent: n
}) {
  return t.source === "cloud" && xOi({
    header: t,
    parentHeader: e
  }) ? "none" : n ? qX_ : "all";
}
var qX_,
  zX_ = L({
    "glass-context-tab-eligibility.js"() {
      "use strict";

      E(), zat(), Fb(), rx(), qX_ = [HVe];
    }
  });
function xXT(t) {
  return hve(AXT(t)) !== void 0;
}
function AXT(t) {
  try {
    const e = st.parse(t);
    if (e.scheme) return e.fsPath || e.path || t;
  } catch {}
  return t;
}