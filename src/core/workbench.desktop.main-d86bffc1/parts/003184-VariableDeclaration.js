var c3a = class extends a3a {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
    super(e, t, n, i, r, s, o, a, l, u, h, p, g, f, v, b, y, w), this.nativeHostService = c;
  }
  toNativeOpenDialogOptions(e) {
    return {
      forceNewWindow: e.forceNewWindow,
      cursorForceNewWindow: e.cursorForceNewWindow,
      telemetryExtraData: e.telemetryExtraData,
      defaultPath: e.defaultUri?.fsPath
    };
  }
  shouldUseSimplified(e) {
    const t = this.configurationService.getValue("files.simpleDialog.enable") === !0,
      n = this.configurationService.getValue("window.openFilesInNewWindow") === "on";
    return {
      useSimplified: e !== ft.file && e !== ft.vscodeUserData || t,
      isSetting: n
    };
  }
  async pickFileFolderAndOpen(e) {
    const t = this.getFileSystemSchema(e);
    e.defaultUri || (e.defaultUri = await this.defaultFilePath(t));
    const n = this.shouldUseSimplified(t);
    return n.useSimplified ? this.pickFileFolderAndOpenSimplified(t, e, n.isSetting) : this.nativeHostService.pickFileFolderAndOpen(this.toNativeOpenDialogOptions(e));
  }
  async pickFileAndOpen(e) {
    const t = this.getFileSystemSchema(e);
    e.defaultUri || (e.defaultUri = await this.defaultFilePath(t));
    const n = this.shouldUseSimplified(t);
    return n.useSimplified ? this.pickFileAndOpenSimplified(t, e, n.isSetting) : this.nativeHostService.pickFileAndOpen(this.toNativeOpenDialogOptions(e));
  }
  async pickFolderAndOpen(e) {
    const t = this.getFileSystemSchema(e);
    return e.defaultUri || (e.defaultUri = await this.defaultFolderPath(t)), this.shouldUseSimplified(t).useSimplified ? this.pickFolderAndOpenSimplified(t, e) : this.nativeHostService.pickFolderAndOpen(this.toNativeOpenDialogOptions(e));
  }
  async pickWorkspaceAndOpen(e) {
    e.availableFileSystems = this.getWorkspaceAvailableFileSystems(e);
    const t = this.getFileSystemSchema(e);
    return e.defaultUri || (e.defaultUri = await this.defaultWorkspacePath(t)), this.shouldUseSimplified(t).useSimplified ? this.pickWorkspaceAndOpenSimplified(t, e) : this.nativeHostService.pickWorkspaceAndOpen(this.toNativeOpenDialogOptions(e));
  }
  async pickFileToSave(e, t) {
    const n = this.getFileSystemSchema({
        defaultUri: e,
        availableFileSystems: t
      }),
      i = this.getPickFileToSaveDialogOptions(e, t);
    if (this.shouldUseSimplified(n).useSimplified) return this.pickFileToSaveSimplified(n, i);
    {
      const r = await this.nativeHostService.showSaveDialog(this.toNativeSaveDialogOptions(i));
      if (r && !r.canceled && r.filePath) {
        const s = Ae.file(r.filePath);
        return this.addFileToRecentlyOpened(s), s;
      }
    }
  }
  toNativeSaveDialogOptions(e) {
    return e.defaultUri = e.defaultUri ? Ae.file(e.defaultUri.path) : void 0, {
      defaultPath: e.defaultUri?.fsPath,
      buttonLabel: typeof e.saveLabel == "string" ? e.saveLabel : e.saveLabel?.withMnemonic,
      filters: e.filters,
      title: e.title,
      targetWindowId: ua().vscodeWindowId
    };
  }
  async showSaveDialog(e) {
    const t = this.getFileSystemSchema(e);
    if (this.shouldUseSimplified(t).useSimplified) return this.showSaveDialogSimplified(t, e);
    const n = await this.nativeHostService.showSaveDialog(this.toNativeSaveDialogOptions(e));
    if (n && !n.canceled && n.filePath) return Ae.file(n.filePath);
  }
  async showOpenDialog(e) {
    const t = this.getFileSystemSchema(e);
    if (this.shouldUseSimplified(t).useSimplified) return this.showOpenDialogSimplified(t, e);
    const n = {
      title: e.title,
      defaultPath: e.defaultUri?.fsPath,
      buttonLabel: typeof e.openLabel == "string" ? e.openLabel : e.openLabel?.withMnemonic,
      filters: e.filters,
      properties: [],
      targetWindowId: ua().vscodeWindowId
    };
    n.properties.push("createDirectory"), e.canSelectFiles && n.properties.push("openFile"), e.canSelectFolders && n.properties.push("openDirectory"), e.canSelectMany && n.properties.push("multiSelections");
    const i = await this.nativeHostService.showOpenDialog(n);
    return i && Array.isArray(i.filePaths) && i.filePaths.length > 0 ? i.filePaths.map(Ae.file) : void 0;
  }
};
c3a = re([C(0, ec), C(1, ei), C(2, h0), C(3, nr), C(4, wt), C(5, qt), C(6, Mi), C(7, zs), C(8, yd), C(9, Mc), C(10, gc), C(11, JD), C(12, pc), C(13, ql), C(14, Wn), C(15, hn), C(16, ic), C(17, Gn), C(18, Co)], c3a), un(Uf, c3a, 1), I(), FR(), Mn(), NR();
var l3a = class {
  constructor(e, t) {
    return Nx.toService(e.getChannel("workspaces"), {
      context: t.windowId
    });
  }
};
l3a = re([C(0, YN), C(1, yd)], l3a), un(JD, l3a, 1), I(), I(), nt();
var hHm = vn("menubarService");
aO(hHm, "menubar"), I(), l4(), I(), Ct(), we(), l4();
var MQk = class {
  constructor(e) {
    this.channel = e, this.disposables = new We(), this._onStateChange = new be(), this.onStateChange = this._onStateChange.event, this._state = uph.Uninitialized, this.disposables.add(this.channel.listen("onStateChange")(t => this.state = t)), this.channel.call("_getInitialState").then(t => this.state = t);
  }
  get state() {
    return this._state;
  }
  set state(e) {
    this._state = e, this._onStateChange.fire(e);
  }
  checkForUpdates(e) {
    return this.channel.call("checkForUpdates", e);
  }
  downloadUpdate() {
    return this.channel.call("downloadUpdate");
  }
  applyUpdate() {
    return this.channel.call("applyUpdate");
  }
  quitAndInstall() {
    return this.channel.call("quitAndInstall");
  }
  isLatestVersion() {
    return this.channel.call("isLatestVersion");
  }
  _applySpecificUpdate(e) {
    return this.channel.call("_applySpecificUpdate", e);
  }
  _setUpdateBaseUrl(e) {
    return this.channel.call("_setUpdateBaseUrl", e);
  }
  dispose() {
    this.disposables.dispose();
  }
};
aO(GM, "update", {
  channelClientCtor: MQk
}), qE(), I(), Jt(), ro(), we(), hm(), Ul(), jr(), ms(), qE(), I(), mi(), we(), hm(), yst();
import { useCallback as pHm, useLayoutEffect as mHm, useMemo as DQk } from "./react-runtime/react/esm-index-production.js";
import PQk from "./react-runtime/react-dom/esm-client-production.js";
I();
var gHm = "Restart required",
  LQk = "Restart Cursor",
  NQk = "Undo";
function OQk(e, t) {
  return t ? e === "enabled" ? "Restart Cursor to finish turning off Private Inference." : "Restart Cursor to finish turning on Private Inference." : e === "enabled" ? "Your team admin has disabled Private Inference. Restart Cursor to apply the change." : "Your team admin has enabled Private Inference. Restart Cursor to apply the change.";
}
I(), Jt(), we();
function fHm(e, t) {
  const n = new We(),
    i = "data-private-inference-hard-stop-inert",
    r = new Map(),
    s = () => {
      for (const o of e.children) {
        const a = o;
        a !== t && (r.has(a) || r.set(a, {
          inert: a.getAttribute("inert"),
          ariaHidden: a.getAttribute("aria-hidden")
        }), a.setAttribute("inert", ""), a.setAttribute("aria-hidden", "true"), a.setAttribute(i, "true"));
      }
    };
  return s(), n.add(EU.observe(e, n, {
    childList: !0
  })(s)), n.add(en(() => {
    for (const [o, a] of r) a.inert === null ? o.removeAttribute("inert") : o.setAttribute("inert", a.inert), a.ariaHidden === null ? o.removeAttribute("aria-hidden") : o.setAttribute("aria-hidden", a.ariaHidden), o.removeAttribute(i);
  })), n;
}
import { jsx as Zje, jsxs as u3a } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FQk({
  enablementService: e,
  restart: t
}) {
  const n = Mae(e.restartPending),
    i = e.isRestartForModeSwitch(),
    r = pHm(() => {
      e.beginRestart(), t().catch(() => e.restartFailed());
    }, [e, t]),
    s = pHm(() => {
      e.cancelModeSwitch();
    }, [e]);
  return u3a(Ql, {
    "aria-label": gHm,
    onOpenChange: () => {},
    open: !n,
    size: "lg",
    children: [Zje(Ql.Header, {
      children: u3a("div", {
        "data-private-inference-restart-dialog": "true",
        children: [Zje(Ql.Title, {
          children: gHm
        }), Zje(Ql.Description, {
          children: OQk(e.enablement, i)
        })]
      })
    }), u3a(Ql.Footer, {
      children: [i ? Zje(Sr, {
        onClick: s,
        variant: "outline",
        children: NQk
      }) : null, Zje(Sr, {
        onClick: r,
        variant: "primary",
        children: LQk
      })]
    })]
  });
}
function BQk({
  ...e
}) {
  return Dc.localMode ? null : Zje(UQk, {
    ...e
  });
}
function UQk({
  enablementService: e,
  restart: t,
  targetWindow: n
}) {
  const i = Mae(e.restartRequired),
    r = Mae(e.restartPending),
    s = i && !r,
    o = DQk(() => {
      const a = n.document.createElement("div");
      return a.dataset.privateInferenceRestartPortalRoot = "true", a;
    }, [n]);
  return mHm(() => (n.document.body.appendChild(o), () => {
    o.remove();
  }), [o, n]), mHm(() => {
    if (!s) return;
    const a = fHm(n.document.body, o),
      c = l => {
        l.composedPath().includes(o) || (l.preventDefault(), l.stopImmediatePropagation());
      };
    return n.addEventListener("keydown", c, !0), n.addEventListener("keyup", c, !0), () => {
      n.removeEventListener("keydown", c, !0), n.removeEventListener("keyup", c, !0), a.dispose();
    };
  }, [o, n, s]), i ? Zje(i8, {
    root: o,
    children: Zje(FQk, {
      enablementService: e,
      restart: t
    })
  }) : null;
}
function $Qk(e) {
  if (Dc.localMode) return Ee.None;
  const t = e.targetWindow.document.createElement("div");
  t.dataset.privateInferenceRestartHost = "true", t.style.display = "contents", e.targetWindow.document.body.appendChild(t);
  const n = PQk.createRoot(t);
  n.render(Zje(BQk, {
    ...e
  }));
  let i = !1;
  return en(() => {
    i || (i = !0, t.remove(), queueMicrotask(() => n.unmount()));
  });
}
var nti = class extends Ee {
  constructor(e, t, n) {
    if (super(), Dc.localMode || n.isGlass) return;
    const i = r => $Qk({
      enablementService: e,
      restart: () => t.restart(),
      targetWindow: r
    });
    this._register(i(rn));
    for (const {
      window: r,
      disposables: s
    } of TV()) eee(r) && s.add(i(r));
    this._register(TU(({
      window: r,
      disposables: s
    }) => {
      eee(r) && s.add(i(r));
    }));
  }
};
nti.ID = "workbench.contrib.privateInferenceRestartWindow", nti = re([C(0, A1), C(1, ec), C(2, nr)], nti), ls(nti.ID, nti, ds.BlockRestore), I(), Si(), we(), ni(), dn(), jc(), Id(), ms(), Ul(), qE(), I();
function vHm(e) {
  return e === "enabled" ? "Turn Off Private Inference" : "Turn On Private Inference";
}
function HQk(e) {
  return e === "enabled" ? {
    title: "Turn Off Private Inference?",
    description: "Cursor will restart. Agent requests will then use Cursor-managed models instead of the team's inference gateway.",
    primaryLabel: "Turn Off and Restart"
  } : {
    title: "Turn On Private Inference?",
    description: "Cursor will restart. Agent requests will then go to the team's inference gateway.",
    primaryLabel: "Turn On and Restart"
  };
}
function WQk(e, t) {
  e.setUseCursorModels(e.enablement === "enabled") && (e.beginRestart(), t().catch(() => e.restartFailed()));
}
var RMr = new Mt("privateInferenceEnabled", !1),
  MMr = new Mt("privateInferenceModeSwitchAllowed", !1),
  iti = class extends Ee {
    constructor(e, t) {
      super(), RMr.bindTo(t).set(e.enablement === "enabled");
      const n = MMr.bindTo(t);
      n.set(e.modeSwitchAllowed.nonReactive()), this._register(e.modeSwitchAllowed.event(i => n.set(i)));
    }
  };
iti.ID = "workbench.contrib.privateInferenceModeSwitchContextKeys", iti = re([C(0, A1), C(1, Tn)], iti), ls(iti.ID, iti, ds.AfterRestored);
async function _Hm(e) {
  const t = e.get(A1),
    n = e.get(Mc),
    i = e.get(ec),
    r = HQk(t.enablement),
    {
      confirmed: s
    } = await n.confirm({
      message: r.title,
      detail: r.description,
      primaryButton: r.primaryLabel
    });
  s && WQk(t, () => i.restart());
}
var bHm = vHm("enabled"),
  d3a = he.and(nI.negate(), MMr, RMr);
Ye(class extends vt {
  constructor() {
    super({
      id: "privateInference.turnOff",
      title: {
        value: bHm,
        original: bHm
      },
      icon: Oe.lock,
      f1: !0,
      precondition: d3a,
      menu: {
        id: Le.TitleBar,
        group: "navigation",
        when: d3a
      }
    });
  }
  run(t) {
    return _Hm(t);
  }
}), Fn.appendMenuItem(Le.TitleBar, {
  command: {
    id: "privateInference.turnOff",
    title: "Private Inference Mode",
    icon: Oe.lock,
    precondition: d3a
  },
  group: "navigation",
  when: he.and(nI.negate(), MMr.negate(), RMr)
});
var yHm = vHm("disabled"),
  SHm = he.and(nI.negate(), MMr, RMr.negate());
Ye(class extends vt {
  constructor() {
    super({
      id: "privateInference.turnOn",
      title: {
        value: yHm,
        original: yHm
      },
      icon: Oe.unlock,
      f1: !0,
      precondition: SHm,
      menu: {
        id: Le.TitleBar,
        group: "navigation",
        when: SHm
      }
    });
  }
  run(t) {
    return _Hm(t);
  }
}), I(), we(), hm(), Mn(), nt(), Yy(), wo(), tH(), Ks(), Nd(), I();
var h3a = "cursor_private_inference_hard_stop",
  kHm = "Cursor Private Inference is required",
  GQk = "Your company requires Cursor Private Inference. To continue, follow the setup instructions to install and sign in.",
  jQk = "View Setup Instructions",
  wHm = "Could not open setup instructions. Please try again.",
  VQk = "Quit Cursor";
function CHm(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  return t.length === 0 ? void 0 : t;
}
function qQk(e) {
  const {
    current: t,
    candidate: n
  } = e;
  return n.generation !== t.generation ? n.generation > t.generation : t.pending && !n.pending;
}
function zQk(e) {
  return e.blocked;
}
var THm = Zu("privateInferenceHardStopService"),
  p3a = class extends Ee {
    constructor(e, t, n, i) {
      if (super(), this.authenticationService = e, this.experimentService = t, this.experimentRefreshService = n, this.state = this._register(new vv({
        blocked: !1
      })), this.quitPending = this._register(new vv(!1)), this.latestQuitPendingMessage = {
        generation: 0,
        pending: !1
      }, this.globalQuitPending = !1, this.localShutdownPending = !1, Dc.localMode) return;
      this.quitPendingChannel = this._register(new R2p("cursor.privateInferenceHardStop.quitPending"));
      const r = () => this.reconcile();
      this.authenticationService.addLoginChangedListener(r), this._register({
        dispose: () => this.authenticationService.removeLoginChangedListener(r)
      }), this._register(this.authenticationService.onDidChangeAccessToken(r)), this._register(this.experimentRefreshService.onDidRefreshStatsigIdentity(r)), this._register(this.experimentService.onDidChangeGates(o => {
        (o.changedConfigs === void 0 || o.changedConfigs.has(h3a)) && r();
      })), this._register(this.quitPendingChannel.onDidReceiveData(o => this.applyQuitPendingMessage(o))), this._register(i.onBeforeShutdown(o => {
        if (o.reason === 2) {
          this.activeShutdownScope = "global", this.state.value.blocked && this.beginQuit();
          return;
        }
        this.activeShutdownScope = "local", this.state.value.blocked && (this.localShutdownPending = !0, this.syncQuitPending());
      }));
      const s = () => {
        const o = this.activeShutdownScope;
        if (this.activeShutdownScope = void 0, o === "local") {
          this.localShutdownPending = !1, this.syncQuitPending();
          return;
        }
        (o === "global" || this.globalQuitPending) && (this.localShutdownPending = !1, this.endQuit(), this.syncQuitPending());
      };
      this._register(i.onShutdownVeto(s)), this._register(i.onBeforeShutdownError(s)), this.reconcile();
    }
    beginQuit() {
      return Dc.localMode || this.globalQuitPending ? !1 : (this.publishQuitPendingMessage({
        generation: this.nextGeneration(),
        pending: !0
      }), !0);
    }
    endQuit() {
      if (Dc.localMode) return;
      const e = this.latestQuitPendingMessage;
      this.publishQuitPendingMessage({
        generation: e.pending ? e.generation : this.nextGeneration(),
        pending: !1
      });
    }
    nextGeneration() {
      return Math.max(this.latestQuitPendingMessage.generation + 1, Date.now() * 1e3);
    }
    publishQuitPendingMessage(e) {
      this.applyQuitPendingMessage(e), this.quitPendingChannel?.postData(e);
    }
    applyQuitPendingMessage(e) {
      !Number.isSafeInteger(e.generation) || e.generation <= 0 || !qQk({
        current: this.latestQuitPendingMessage,
        candidate: e
      }) || (this.latestQuitPendingMessage = e, this.globalQuitPending = e.pending, this.syncQuitPending());
    }
    syncQuitPending() {
      const e = this.globalQuitPending || this.localShutdownPending;
      this.quitPending.value !== e && this.quitPending.change(e);
    }
    reconcile() {
      if (Dc.localMode) {
        this.lastExposureKey = void 0, this.setState({
          blocked: !1
        });
        return;
      }
      if (!this.authenticationService.isAuthenticated()) {
        this.lastExposureKey = void 0, this.setState({
          blocked: !1
        });
        return;
      }
      const e = this.authenticationService.getCurrentAuthId();
      if (e === void 0 || !this.experimentRefreshService.isInitializedForIdentity(e)) {
        this.lastExposureKey = void 0, this.setState({
          blocked: !1
        });
        return;
      }
      const t = this.experimentService.getDynamicConfig(h3a, {
          disableExposureLog: !0
        }),
        n = t.enabled ? CHm(t.instructionsUrl) : void 0;
      this.setState({
        blocked: t.enabled,
        authId: e,
        instructionsUrl: n
      });
      const i = `${e}:${String(t.enabled)}:${n ?? ""}`;
      this.lastExposureKey !== i && (this.lastExposureKey = i, this.experimentService.getDynamicConfig(h3a, {
        disableExposureLog: !1
      }));
    }
    setState(e) {
      const t = this.state.value;
      t.blocked === e.blocked && t.authId === e.authId && t.instructionsUrl === e.instructionsUrl || this.state.change(e);
    }
  };
p3a = re([C(0, Xs), C(1, zr), C(2, w8), C(3, Ed)], p3a), un(THm, p3a, 0, 1), I(), Jt(), ro(), we(), hm(), lo(), Ul(), jr(), ms(), I(), mi(), we(), hm(), yst();
import { useCallback as EHm, useEffect as KQk, useLayoutEffect as IHm, useMemo as YQk, useRef as XQk, useState as xHm } from "./react-runtime/react/esm-index-production.js";
import ZQk from "./react-runtime/react-dom/esm-client-production.js";
import { jsx as c3e, jsxs as m3a } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QQk({
  hardStopService: e,
  instructionsUrl: t,
  openExternal: n,
  quit: i
}) {
  const r = Mae(e.quitPending),
    [s, o] = xHm(!1),
    [a, c] = xHm(),
    l = XQk(!0),
    u = CHm(t);
  KQk(() => () => {
    l.current = !1;
  }, []);
  const h = EHm(() => {
      e.beginQuit() && i().catch(() => e.endQuit());
    }, [e, i]),
    p = EHm(() => {
      u === void 0 || s || (o(!0), c(void 0), (async () => {
        try {
          const g = await n(u);
          l.current && !g && c(wHm);
        } catch {
          l.current && c(wHm);
        } finally {
          l.current && o(!1);
        }
      })());
    }, [s, n, u]);
  return m3a(Ql, {
    "aria-label": kHm,
    onOpenChange: () => {},
    open: !r,
    size: "lg",
    children: [c3e(Ql.Header, {
      children: m3a("div", {
        "data-private-inference-hard-stop-dialog": "true",
        children: [c3e(Ql.Title, {
          children: kHm
        }), c3e(Ql.Description, {
          children: GQk
        }), a !== void 0 ? c3e("div", {
          "aria-live": "polite",
          role: "alert",
          children: a
        }) : null]
      })
    }), m3a(Ql.Footer, {
      children: [u !== void 0 ? c3e(Sr, {
        "aria-busy": s,
        disabled: s,
        onClick: p,
        onKeyDown: g => {
          (g.key === "Enter" || g.key === " ") && (g.altKey || g.ctrlKey || g.metaKey || g.shiftKey) && (g.preventDefault(), g.stopPropagation());
        },
        variant: "outline",
        children: s ? "Opening instructions\u2026" : jQk
      }) : null, c3e(Sr, {
        onClick: h,
        onKeyDown: g => {
          (g.key === "Enter" || g.key === " ") && (g.altKey || g.ctrlKey || g.metaKey || g.shiftKey) && (g.preventDefault(), g.stopPropagation());
        },
        variant: "primary",
        children: VQk
      })]
    })]
  });
}
function JQk({
  ...e
}) {
  return Dc.localMode ? null : c3e(eJk, {
    ...e
  });
}
function eJk({
  hardStopService: e,
  openExternal: t,
  quit: n,
  targetWindow: i
}) {
  const r = Mae(e.state),
    s = Mae(e.quitPending),
    o = zQk(r),
    a = o && !s,
    c = YQk(() => {
      const l = i.document.createElement("div");
      return l.dataset.privateInferenceHardStopPortalRoot = "true", l;
    }, [i]);
  return IHm(() => (i.document.body.appendChild(c), () => {
    c.remove();
  }), [c, i]), IHm(() => {
    if (!a) return;
    const l = fHm(i.document.body, c),
      u = h => {
        h.composedPath().includes(c) || (h.preventDefault(), h.stopImmediatePropagation());
      };
    return i.addEventListener("keydown", u, !0), i.addEventListener("keyup", u, !0), () => {
      i.removeEventListener("keydown", u, !0), i.removeEventListener("keyup", u, !0), l.dispose();
    };
  }, [c, i, a]), o ? c3e(i8, {
    root: c,
    children: c3e(QQk, {
      hardStopService: e,
      instructionsUrl: r.instructionsUrl,
      openExternal: t,
      quit: n
    }, r.instructionsUrl ?? "without-instructions")
  }) : null;
}
function tJk(e) {
  if (Dc.localMode) return Ee.None;
  const t = e.targetWindow.document.createElement("div");
  t.dataset.privateInferenceHardStopHost = "true", t.style.display = "contents", e.targetWindow.document.body.appendChild(t);
  const n = ZQk.createRoot(t);
  n.render(c3e(JQk, {
    ...e
  }));
  let i = !1;
  return en(() => {
    i || (i = !0, t.remove(), queueMicrotask(() => n.unmount()));
  });
}
var rti = class extends Ee {
  constructor(e, t, n, i) {
    if (super(), Dc.localMode || i.isGlass) return;
    const r = s => tJk({
      hardStopService: e,
      quit: () => t.quit(),
      openExternal: o => n.open(o, {
        fromUserGesture: !0,
        openExternal: !0,
        skipValidation: !0
      }),
      targetWindow: s
    });
    this._register(r(rn));
    for (const {
      window: s,
      disposables: o
    } of TV()) eee(s) && o.add(r(s));
    this._register(TU(({
      window: s,
      disposables: o
    }) => {
      eee(s) && o.add(r(s));
    }));
  }
};
rti.ID = "workbench.contrib.privateInferenceHardStopWindow", rti = re([C(0, THm), C(1, ec), C(2, zs), C(3, nr)], rti), ls(rti.ID, rti, ds.BlockRestore), I(), Obe(), Qt(), I(), Qt(), I();
var nJk = class {
  constructor(e) {
    this.handler = e;
  }
  listen(e, t) {
    throw new Error(`Event not found: ${t}`);
  }
  call(e, t, n) {
    switch (t) {
      case "handleURL":
        return this.handler.handleURL(Ae.revive(n[0]), n[1]);
    }
    throw new Error(`Call not found: ${t}`);
  }
};
lo(), hi(), Xa(), Mn(), NR(), I(), gn(), we(), Qt(), Xa();
var iJk = class extends Ee {
    constructor() {
      super(...arguments), this.handlers = new Set();
    }
    open(e, t) {
      const n = [...this.handlers.values()];
      return Pyi(n.map(i => () => i.handleURL(e, t)), void 0, !1).then(i => i || !1);
    }
    registerHandler(e) {
      return this.handlers.add(e), en(() => this.handlers.delete(e));
    }
  },
  g3a = class extends iJk {
    constructor(e) {
      super(), this.productService = e;
    }
    create(e) {
      let {
        authority: t,
        path: n,
        query: i,
        fragment: r
      } = e || {
        authority: void 0,
        path: void 0,
        query: void 0,
        fragment: void 0
      };
      return t && n && n.indexOf("/") !== 0 && (n = `/${n}`), Ae.from({
        scheme: this.productService.urlProtocol,
        authority: t,
        path: n,
        query: i,
        fragment: r
      });
    }
  };
g3a = re([C(0, Ko)], g3a), Xn();
var Fxe = class extends g3a {
  constructor(e, t, n, i, r) {
    super(i), this.nativeHostService = n, this.logService = r, this.urlService = Nx.toService(e.getChannel("url")), Fxe.instances.add(this), this._register({
      dispose: () => {
        Fxe.instances.delete(this);
      }
    }), Fxe.channelRegistered || (e.registerChannel("urlHandler", new nJk({
      handleURL: (s, o) => Fxe.dispatchToInstances(s, o)
    })), Fxe.channelRegistered = !0), t.registerOpener(this);
  }
  static async dispatchToInstances(e, t) {
    for (const n of Fxe.instances) if (await n.handleURL(e, t)) return !0;
    return !1;
  }
  create(e) {
    const t = super.create(e);
    let n = t.query;
    return n ? n += `&windowId=${encodeURIComponent(this.nativeHostService.windowId)}` : n = `windowId=${encodeURIComponent(this.nativeHostService.windowId)}`, t.with({
      query: n
    });
  }
  async open(e, t) {
    return FP(e, this.productService.urlProtocol) ? (typeof e == "string" && (e = Ae.parse(e)), await this.urlService.open(e, t)) : !1;
  }
  async handleURL(e, t) {
    const n = await super.open(e, t);
    return n ? (this.logService.trace("URLService#handleURL(): handled", e.toString(!0)), await this.nativeHostService.focusWindow({
      force: !0,
      targetWindowId: this.nativeHostService.windowId
    })) : this.logService.trace("URLService#handleURL(): not handled", e.toString(!0)), n;
  }
};
Fxe.instances = new Set(), Fxe.channelRegistered = !1, Fxe = re([C(0, YN), C(1, zs), C(2, yd), C(3, Ko), C(4, Gn)], Fxe), un(Hoe, Fxe, 0), I(), g7o(), Nd(), Vn(), Xn(), _mp(), Mn(), gn(), GS(), Lr();
var MDt = class extends wHe {
  constructor(e, t, n) {
    super(n, t), this.nativeHostService = e, this.registerListeners();
  }
  registerListeners() {
    const e = this.nativeHostService.windowId;
    $h.on("vscode:onBeforeUnload", async (t, n) => {
      this.logService.trace(`[lifecycle] onBeforeUnload (reason: ${n.reason})`), (await this.handleBeforeShutdown(n.reason)) ? (this.logService.trace("[lifecycle] onBeforeUnload prevented via veto"), this._onShutdownVeto.fire(), $h.send(n.cancelChannel, e)) : (this.logService.trace("[lifecycle] onBeforeUnload continues without veto"), this.shutdownReason = n.reason, $h.send(n.okChannel, e));
    }), $h.on("vscode:onWillUnload", async (t, n) => {
      this.logService.trace(`[lifecycle] onWillUnload (reason: ${n.reason})`), await this.handleWillShutdown(n.reason), this._onDidShutdown.fire(), $h.send(n.replyChannel, e);
    });
  }
  async handleBeforeShutdown(e) {
    const t = this.logService,
      n = [],
      i = new Set();
    let r, s;
    this._onBeforeShutdown.fire({
      reason: e,
      veto(a, c) {
        n.push(a), a === !0 ? t.info(`[lifecycle]: Shutdown was prevented (id: ${c})`) : a instanceof Promise && (i.add(c), a.then(l => {
          l === !0 && t.info(`[lifecycle]: Shutdown was prevented (id: ${c})`);
        }).finally(() => i.delete(c)));
      },
      finalVeto(a, c) {
        if (!r) r = a, s = c;else throw new Error(`[lifecycle]: Final veto is already defined (id: ${c})`);
      }
    });
    const o = nl(() => {
      t.warn(`[lifecycle] onBeforeShutdown is taking a long time, pending operations: ${Array.from(i).join(", ")}`);
    }, MDt.BEFORE_SHUTDOWN_WARNING_DELAY);
    try {
      let a = await m7o(n, c => this.handleBeforeShutdownError(c, e));
      if (a) return a;
      if (r) try {
        i.add(s), a = await r(), a && t.info(`[lifecycle]: Shutdown was prevented by final veto (id: ${s})`);
      } catch (c) {
        a = !0, this.handleBeforeShutdownError(c, e);
      }
      return a;
    } finally {
      o.dispose();
    }
  }
  handleBeforeShutdownError(e, t) {
    this.logService.error(`[lifecycle]: Error during before-shutdown phase (error: ${Rg(e)})`), this._onBeforeShutdownError.fire({
      reason: t,
      error: e
    });
  }
  async handleWillShutdown(e) {
    this._willShutdown = !0;
    const t = [],
      n = [],
      i = new Set(),
      r = new So();
    this._onWillShutdown.fire({
      reason: e,
      token: r.token,
      joiners: () => Array.from(i.values()),
      join(o, a) {
        if (i.add(a), a.order === g3n.Last) {
          const c = typeof o == "function" ? o : () => o;
          n.push(() => c().finally(() => i.delete(a)));
        } else {
          const c = typeof o == "function" ? o() : o;
          c.finally(() => i.delete(a)), t.push(c);
        }
      },
      force: () => {
        r.dispose(!0);
      }
    });
    const s = nl(() => {
      this.logService.warn(`[lifecycle] onWillShutdown is taking a long time, pending operations: ${Array.from(i).map(o => o.id).join(", ")}`);
    }, MDt.WILL_SHUTDOWN_WARNING_DELAY);
    try {
      await Pk(Lm.settled(t), r.token);
    } catch (o) {
      this.logService.error(`[lifecycle]: Error during will-shutdown phase in default joiners (error: ${Rg(o)})`);
    }
    try {
      await Pk(Lm.settled(n.map(o => o())), r.token);
    } catch (o) {
      this.logService.error(`[lifecycle]: Error during will-shutdown phase in last joiners (error: ${Rg(o)})`);
    }
    s.dispose();
  }
  shutdown() {
    return this.nativeHostService.closeWindow();
  }
};
MDt.BEFORE_SHUTDOWN_WARNING_DELAY = 5e3, MDt.WILL_SHUTDOWN_WARNING_DELAY = 800, MDt = re([C(0, yd), C(1, _n), C(2, Gn)], MDt), un(Ed, MDt, 0), I(), Mn(), I(), e_(), Jt(), ro(), Si(), Ct(), qn(), Ar(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), Xn(), Xa(), Vn(), us(), l4(), AF(), I(), e_(), Jt(), ow(), tg(), OE(), Ff(), Rb(), ro(), zo(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Ff(), Si(), Ar(), ut(), yC(), m9(), I();
function f3a(e) {
  const t = e.activeComposer;
  if (t !== void 0) return t.type === "foreground" ? t.id : e.scanAllComposersForBackgroundAgentId(t.id);
}
I();
var AHm = "cursor.agentsWindow.hoverSeen";
function RHm(e) {
  return e.getBoolean(AHm, -1, !1);
}
function rJk(e) {
  RHm(e) || e.store(AHm, !0, -1, 0);
}
_0();
var sJk = Et("<div class=announcement-modal-content><div class=announcement-modal-decoration><img class=announcement-modal-image alt></div><div class=announcement-modal-body><div class=announcement-modal-title-container><h2 class=announcement-modal-title></h2></div><div class=announcement-modal-items>"),
  oJk = Et("<div class=announcement-modal-section-item><div class=announcement-modal-section-icon><div></div></div><div class=announcement-modal-section-content><div class=announcement-modal-section-title></div><div class=announcement-modal-section-description>"),
  aJk = Et('<a class="open-agents-window-button open-agents-window-button-prominent open-agents-window-button-blue-rounded"role=button tabindex=0><span class=open-agents-window-label></span><span>'),
  cJk = "https://cursor.com/glass-toast-preview-dark.png",
  lJk = "https://cursor.com/glass-toast-preview-light.png";
function uJk(e) {
  return {
    imageUrl: e ? cJk : lJk,
    title: k(11407, null),
    sections: [{
      icon: Oe.filter,
      title: k(11408, null),
      body: k(11409, null)
    }, {
      icon: Oe.search,
      title: k(11410, null),
      body: k(11411, null)
    }]
  };
}
function dJk(e) {
  return (() => {
    var t = sJk(),
      n = t.firstChild,
      i = n.firstChild,
      r = n.nextSibling,
      s = r.firstChild,
      o = s.firstChild,
      a = s.nextSibling;
    return Bs(i, "draggable", !1), Fe(o, () => e.content.title), Fe(a, _e(Nm, {
      get each() {
        return e.content.sections;
      },
      children: c => (() => {
        var l = oJk(),
          u = l.firstChild,
          h = u.firstChild,
          p = u.nextSibling,
          g = p.firstChild,
          f = g.nextSibling;
        return Fe(g, () => c.title), Fe(f, () => c.body), Dn(() => Ki(h, Ft.asClassName(c.icon))), l;
      })()
    })), Dn(() => Bs(i, "src", e.content.imageUrl)), t;
  })();
}
function hJk() {
  const e = xr(),
    t = mee(e.themeService.getColorTheme().type),
    n = uJk(t);
  let i, r;
  const s = () => !RHm(e.storageService),
    o = () => {
      if (s()) return i === void 0 && (i = document.createElement("div"), i.className = "agents-window-cta-hover-card-root", r = IS(() => _e(dJk, {
        content: n
      }), i, e.instantiationService)), i;
    };
  Rn(() => {
    r?.dispose(), r = void 0, i = void 0;
  });
  const a = () => {
      s() && e.analyticsService.trackEvent("agent_layout.agents_window_cta_hovered", {
        source: "app_header"
      });
    },
    c = l => {
      const u = e.hoverService.setupManagedHover(dh("element"), l, o);
      Rn(() => u.dispose());
    };
  return (() => {
    var l = aJk(),
      u = l.firstChild,
      h = u.nextSibling;
    return l.addEventListener("click", p => {
      p.preventDefault(), p.stopPropagation(), e.analyticsService.trackEvent("agent_layout.agents_window_cta_clicked", {
        source: "app_header"
      });
      const g = f3a({
        activeComposer: e.agentLayoutService.getActiveComposer(),
        scanAllComposersForBackgroundAgentId: f => e.composerDataService.scanAllComposersForBackgroundAgentId(f)
      });
      e.commandService.executeCommand(hae, {
        agentsWindowOpenSource: "ide_title_bar_button",
        ...(g ? {
          handoffAgentComposerId: g
        } : {})
      });
    }), l.addEventListener("mouseenter", a), ou(c, l), Fe(u, () => k(11412, null)), Dn(() => Ki(h, "open-agents-window-icon " + Ft.asClassName(Oe.arrowRight))), l;
  })();
}
Si(), Tm(), C6(), Ct(), JZ(), we(), qn(), Ar(), ut(), Uu(), mm(), ID(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), Xn(), Xa(), Vn(), us(), l4(), AF(), Id(), Nc(), My(), e9(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Rb(), ut(), l4(), $N(), ho(), kB(), b_();
var pJk = Et('<svg class=ide-titlebar-update-button-spinner width=13 height=13 viewBox="0 0 16 16"fill=none aria-hidden=true><circle class=ide-titlebar-update-button-spinner-track cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 fill=none></circle><circle class=ide-titlebar-update-button-spinner-fill cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 stroke-dasharray="6.03 31.67"stroke-linecap=round fill=none>'),
  mJk = Et('<button class="titlebar-text-link ide-titlebar-update-button"type=button><span class=ide-titlebar-update-button-label>'),
  gJk = k(11413, null);
function fJk(e) {
  return e === void 0 ? gJk : k(11414, null, e);
}
var vJk = k(11415, null),
  MHm = k(11416, null),
  DHm = k(11417, null),
  _Jk = 300,
  v3a = To(!1),
  _3a = To(void 0),
  sti = To(void 0),
  bJk = To(null, (e, t, n) => {
    const i = e(sti);
    i !== void 0 && clearTimeout(i), t(v3a, !0), t(sti, n.armRestartTimer());
  });