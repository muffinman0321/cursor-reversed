var aty = class extends OLx {
  constructor(t, e, n, i) {
    super(t), this.options = e, this.serviceCollection = n, this._onWillShutdown = this._register(new Ze()), this.onWillShutdown = this._onWillShutdown.event, this._onDidShutdown = this._register(new Ze()), this.onDidShutdown = this._onDidShutdown.event, this._renderListeners = this._register(new Pt()), this.previousUnexpectedError = {
      message: void 0,
      time: 0
    }, this._logService = i, ad("code/willStartWorkbench"), this.registerErrorHandler(i);
  }
  registerErrorHandler(t) {
    Ut.addEventListener("unhandledrejection", e => {
      Sr(e.reason), e.preventDefault();
    }), UYy(e => this.handleUnexpectedError(e, t));
  }
  handleUnexpectedError(t, e) {
    const n = Gg(t, !0);
    if (!n) return;
    const i = Date.now();
    n === this.previousUnexpectedError.message && i - this.previousUnexpectedError.time <= 1e3 || (this.previousUnexpectedError.time = i, this.previousUnexpectedError.message = n, e.error(n, t));
  }
  startup() {
    try {
      rty();
      const t = this.initServices(this.serviceCollection);
      return t.invokeFunction(e => {
        const n = e.get(Cp),
          i = e.get(yi),
          r = e.get(fi),
          s = e.get(Ec),
          o = e.get(iv),
          a = e.get(ud),
          l = e.get($r),
          c = e.get(Pr);
        this._register(sty(c)), qah((u, d) => t.createInstance(Knt, u, {
          instantHover: d
        }, {})), kch(o), this.initLayout(e), Ui.as(gf.Workbench).start(e), Ui.as(Vv.EditorFactory).start(e), this._register(t.createInstance(Qno)), this.registerListeners(n, i, r, s, a), this.renderWorkbench(t, l, i, r), this.createWorkbenchLayout(), this.layout(), this.restore(n);
      }), t;
    } catch (t) {
      throw this._logService.error("Workbench startup failed", t), Sr(t), t;
    }
  }
  initServices(t) {
    lme.clear(1), t.set(Td, this), t.set(BC, new qp(L3x)), t.set($1, new qp(tFf));
    const e = kgd();
    for (const [i, r] of e) t.has(i) || t.set(i, r);
    const n = this._createInstantiationService(t);
    return n.invokeFunction(i => {
      const r = i.get(Cp),
        s = i.get(fi);
      typeof s.acquireInstantiationService == "function" && s.acquireInstantiationService(n), r.phase = 2;
    }), n;
  }
  _createInstantiationService(t) {
    return new LVc(t, !0, void 0, void 0, !1, this.options?.containerLabel);
  }
  registerListeners(t, e, n, i, r) {
    this._register(n.onDidChangeConfiguration(s => this.updateFontAliasing(s, n))), vw ? this._register(e.onWillSaveState(s => {
      s.reason === uve.SHUTDOWN && this.storeFontInfo(e);
    })) : this._register(t.onWillShutdown(() => this.storeFontInfo(e))), this._register(t.onWillShutdown(s => this._onWillShutdown.fire(s))), this._register(t.onDidShutdown(() => {
      this._onDidShutdown.fire(), this.dispose();
    })), this._register(i.onDidChangeFocus(s => {
      s || e.flush();
    })), this._register(r.onWillShowDialog(() => this.mainContainer.classList.add("modal-dialog-visible"))), this._register(r.onDidShowDialog(() => this.mainContainer.classList.remove("modal-dialog-visible")));
  }
  updateFontAliasing(t, e) {
    if (!vr || t && !t.affectsConfiguration("workbench.fontAliasing")) return;
    const n = e.getValue("workbench.fontAliasing");
    if (this.fontAliasing === n) return;
    this.fontAliasing = n;
    const i = ["antialiased", "none", "auto"];
    this.mainContainer.classList.remove(...i.map(r => `monaco-font-aliasing-${r}`)), i.some(r => r === n) && this.mainContainer.classList.add(`monaco-font-aliasing-${n}`);
  }
  restoreFontInfo(t, e) {
    const n = t.get("editorFontInfo", -1);
    if (n) try {
      const o = JSON.parse(n);
      Array.isArray(o) && C1t.restoreFontInfo(Ut, o);
    } catch {}
    C1t.readFontInfo(Ut, Bli.createFromRawSettings(e.getValue("editor"), Rnt.getInstance(Ut).value));
    const i = e.getValue("scm.inputFontFamily").trim(),
      r = i.toLowerCase() === "editor" ? e.getValue("editor.fontFamily").trim() : i.length !== 0 && i.toLowerCase() !== "default" ? i : Xli,
      s = e.getValue("scm.inputFontSize");
    C1t.readFontInfo(Ut, Bli.createFromRawSettings({
      fontFamily: r,
      fontSize: s,
      lineHeight: Math.round(s * 1.5)
    }, Rnt.getInstance(Ut).value, !0));
  }
  storeFontInfo(t) {
    const e = C1t.serializeFontInfo(Ut);
    e && t.store("editorFontInfo", JSON.stringify(e), -1, 1);
  }
  renderWorkbench(t, e, n, i) {
    ZXd(this.mainContainer), lw0((b, y) => t.createInstance(iuu, b, y));
    const s = xm(["monaco-workbench", La ? "windows" : n_ ? "linux" : "mac", ih ? "web" : void 0, Tyt ? "chromium" : I8 ? "firefox" : Zke ? "safari" : void 0, ...this.getLayoutClasses(), ...(this.options?.extraClasses ? this.options.extraClasses : [])]);
    this.mainContainer.classList.add(...s);
    const o = t.invokeFunction(b => b.get(Pr)),
      a = t.invokeFunction(b => b.get(Dr));
    K1s(o), fIw(o.checkFeatureGate("disable_no_title_bar", {
      disableExposureLog: !1
    }));
    const l = lZl(n, "show"),
      c = vIw(i, a),
      u = l === "hide" && !c;
    Ut.document.body.classList.toggle("no-titlebar-layout", u), this.updateWorkbenchInsets({
      top: u ? kof : 0
    });
    const d = () => {
      const b = NP(n, o);
      Ut.document.body.classList.toggle("chat-editor-group-enabled", b);
    };
    d();
    const h = o.checkFeatureGate("show_debug_aux_pane_border", {
      disableExposureLog: !1
    });
    if (Ut.document.body.classList.toggle("show-debug-aux-pane-border", h), this._renderListeners.clear(), this._renderListeners.add(o.onDidChangeGates(b => {
      if (!b.changedGates || b.changedGates.has("show_debug_aux_pane_border")) {
        const y = o.checkFeatureGate("show_debug_aux_pane_border", {
          disableExposureLog: !1
        });
        Ut.document.body.classList.toggle("show-debug-aux-pane-border", y);
      }
    })), this._renderListeners.add(n.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._renderListeners)(() => {
      d();
    })), this._renderListeners.add(n.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._renderListeners)(() => {
      d();
    })), this._renderListeners.add(Yxt(() => {
      d();
    })), !this.options?.isGlass) {
      const b = Grs();
      pV.set(Ut, b), this.mainContainer.appendChild(b);
    }
    this.updateFontAliasing(void 0, i), this.restoreFontInfo(n, i);
    const p = i.getValue(Nbt);
    t.invokeFunction(b => {
      this.paneCompositeService = b.get(jO);
    }), this.paneCompositeService.getLastActivePaneCompositeId(0), t.createInstance(kWn);
    const g = this.getSideBarPosition() === 1,
      _ = !g;
    for (const {
      id: b,
      role: y,
      classes: S,
      options: k
    } of [{
      id: "workbench.parts.titlebar",
      role: "none",
      classes: ["titlebar"]
    }, {
      id: "workbench.parts.banner",
      role: "banner",
      classes: ["banner"]
    }, ...(p === "vertical" ? [{
      id: "workbench.parts.activitybar",
      role: "none",
      classes: ["activitybar", g ? "left" : "right"]
    }] : []), {
      id: "workbench.parts.sidebar",
      role: "none",
      classes: ["sidebar", g ? "left" : "right"]
    }, {
      id: "workbench.parts.unifiedsidebar",
      role: "none",
      classes: ["unifiedsidebar", _ ? "left" : "right"]
    }, {
      id: "workbench.parts.editor",
      role: "main",
      classes: ["editor"],
      options: {
        restorePreviousState: this.willRestoreEditors()
      }
    }, {
      id: "workbench.parts.panel",
      role: "none",
      classes: ["panel", "basepanel", a4e(this.getPanelPosition())]
    }, {
      id: "workbench.parts.auxiliarybar",
      role: "none",
      classes: ["auxiliarybar", "basepanel", g ? "right" : "left"]
    }, {
      id: "workbench.parts.statusbar",
      role: "status",
      classes: ["statusbar"]
    }]) {
      const w = this.createPart(b, y, S);
      ad(`code/willCreatePart/${b}`), this.getPart(b).create(w, k), ad(`code/didCreatePart/${b}`);
    }
    this.createNotificationsHandlers(t, e), this.parent.appendChild(this.mainContainer);
  }
  createPart(t, e, n) {
    const i = document.createElement(e === "status" ? "footer" : "div");
    return i.classList.add("part", ...n), i.id = t, i.setAttribute("data-perf-surface", t.split(".")[2] ?? t), i.setAttribute("role", e), e === "status" && i.setAttribute("aria-live", "off"), i;
  }
  createNotificationsHandlers(t, e) {
    const n = this._register(t.createInstance(sft, this.mainContainer, e.model)),
      i = this._register(t.createInstance(IIe, this.mainContainer, e.model));
    this._register(t.createInstance(VLx, e.model));
    const r = t.createInstance(buu, e.model);
    this._register(n.onDidChangeVisibility(() => {
      r.update(n.isVisible, i.isVisible), i.update(n.isVisible);
    })), this._register(i.onDidChangeVisibility(() => {
      r.update(n.isVisible, i.isVisible);
    })), GLx(n, i, e.model), h8e.register(new qLx()), this.registerNotifications({
      onDidChangeNotificationsVisibility: sn.map(sn.any(i.onDidChangeVisibility, n.onDidChangeVisibility), () => i.isVisible || n.isVisible)
    });
  }
  restore(t) {
    try {
      this.restoreParts();
    } catch (e) {
      Sr(e);
    }
    this.whenReady.finally(() => Promise.race([this.whenRestored, pd(2e3)]).finally(() => {
      function e() {
        ad("code/didStartWorkbench");
      }
      this.isRestored() ? e() : this.whenRestored.finally(() => e()), t.phase = 3, this._register(new Wu(() => {
        this._register(_4(Ut, () => t.phase = 4, 2500));
      }, 2500)).schedule();
    }));
  }
};
E(), _I(), Ve(), Yi(), Sn(), ul(), GPs(), gv(), zd(), W4i(), E(), Yi();
function lOx(t) {
  const e = t.explicitOwnerAgentId?.trim();
  if (e) return e;
  if (t.fromUserGesture === !0) return t.selectedAgentId;
  if (t.fromUserGesture !== !1) return t.selectedAgentId;
}
function cOx(t) {
  return t.openExternal === !0 || t.fromUserGesture !== !1 ? !1 : t.scheme === Mt.http || t.scheme === Mt.https;
}
rdc(), Iin(), Sd(), Bb();
var lty = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  cty = t => {
    throw TypeError(t);
  },
  Fan = (t, e) => (n, i) => e(n, i, t),
  uOx = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && cty("Object expected");
      var i, r;
      n && (i = e[lty("asyncDispose")]), i === void 0 && (i = e[lty("dispose")], n && (r = i)), typeof i != "function" && cty("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  dOx = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function hOx(t) {
  if (st.isUri(t)) return t;
  try {
    return st.parse(t);
  } catch {
    return;
  }
}
function pOx(t, e, n) {
  return e?.openExternal === !0 ? !1 : t.scheme !== Mt.http && t.scheme !== Mt.https && t.scheme !== Mt.mailto && t.scheme !== n;
}
var yuu = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._glassActiveAgentService = e, this._agentRepositoryService = n, this._workspaceContextService = i, this._workspaceCollectionService = r, this._productService = o, s.isGlass && this._register(t.registerOpener({
      open: (a, l) => this._open(a, l)
    }));
  }
  async _open(t, e) {
    var n = [];
    try {
      const s = hOx(t);
      if (!s) return !1;
      const o = this._glassActiveAgentService.getActiveAgentId() ?? uh,
        a = lOx({
          explicitOwnerAgentId: e?.ownerAgentId,
          fromUserGesture: e?.fromUserGesture,
          selectedAgentId: o
        });
      if (a === void 0) {
        const g = cOx({
          scheme: s.scheme,
          fromUserGesture: e?.fromUserGesture,
          openExternal: e?.openExternal
        });
        return g && e?.onUnresolvedAutomaticOpenClaimed?.(), g;
      }
      const l = g => Dtc({
          uri: s,
          rawUrl: st.isUri(t) ? void 0 : t,
          ownerAgentId: a,
          forceExternal: e?.openExternal === !0,
          reuseExistingUrlTab: e?.reuseExistingUrlTab === !0,
          fromUserGesture: e?.fromUserGesture
        }, g),
        c = a === uh ? this._agentRepositoryService.getEmptyStateDraft() : void 0,
        u = uOx(n, a === uh ? void 0 : this._agentRepositoryService.getAgent(a)),
        d = c ?? u,
        h = pOx(s, e, this._productService.urlProtocol);
      h && (await d?.workspaceFactory.load(Oc.Uri).catch(() => {}));
      const p = d?.workspaceFactory.workspace.value;
      return d && !p && !h ? !1 : (p ? await l(p) : await tdc(this._workspaceCollectionService, this._workspaceContextService.getWorkspace().id, l)).handled;
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      dOx(n, i, r);
    }
  }
};
yuu = Ae([Fan(0, eb), Fan(1, Jp), Fan(2, oa), Fan(3, J_), Fan(4, i0), Fan(5, jC), Fan(6, gDt)], yuu), Wpe(), E(), mp(), bs();
var mOx = "glass_remote_ssh_workspace_repair",
  fOx = "glass_remote_ssh_management_connection_token_loss_repair",
  mer = "ssh-remote+",
  gOx = 8,
  Suu = class {
    constructor(t, e) {
      this.experimentService = t, this.remoteConnectionProgressService = e;
    }
    getRepairCapability(t) {
      const e = t.startsWith(mer),
        n = pF(t) !== void 0;
      return !e && !n || !this.experimentService.checkFeatureGate(mOx, {
        disableExposureLog: !1
      }) ? {
        type: "unsupported"
      } : {
        type: "supported",
        replaceManagementConnectionOnServerTokenLoss: n ? !0 : this.experimentService.checkFeatureGate(fOx, {
          disableExposureLog: !1
        })
      };
    }
    canCancelConnecting(t) {
      return t.startsWith(mer) && this.remoteConnectionProgressService.canCancelConnecting;
    }
    canCancelTransportReconnect(t) {
      return t.startsWith(mer);
    }
    getAutomaticResolverRetryRepairThreshold(t) {
      return t.startsWith(mer) ? gOx : void 0;
    }
    requiresTransportReadiness(t) {
      return t.startsWith(mer);
    }
    isTransportReconcileEnabled(t) {
      return !0;
    }
    shouldDeferInitialConnection(t) {
      return pF(t) !== void 0;
    }
  };
Suu = Ae([F(0, Pr), F(1, iQe)], Suu), E(), Ns(), Ve(), xS(), Ime(), pAf(), yAf(), yVt(), gv(), Rs(), F_(), hee(), Ktn(), zWi(), Cu(), KFs(), fu();
var vOx = ["glass.cloudRepoBranches.", "glass.cloudRepoBranchRecency.", dAf, bAf],
  _Ox = [Uh.RECOMMENDED_ACTIONS_CACHE],
  bOx = [Uh.DESIGN_ANNOTATION_BROWSER_PAGES, Uh.DESIGN_ANNOTATION_QUEUES, Uh.PALETTE_RECENTS, Uh.PROJECT_SELECTOR_PRIVATE_WORKER_LIST];
function yOx(t) {
  for (const e of _Ox) t.remove(e, qo.APPLICATION);
}
function SOx(t, e = Ut.localStorage) {
  t.remove(Uh.SELECTED_AGENT, qo.APPLICATION), t.remove(p2n, qo.APPLICATION), yOx(t);
  for (const n of bOx) t.remove(n, qo.APPLICATION);
  for (const n of t.keys(qo.APPLICATION, qg.MACHINE)) vOx.some(i => n.startsWith(i)) && t.remove(n, qo.APPLICATION);
  for (const n of vog) e.removeItem(n);
}
var kuu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._auth = t, this._storageService = e, this._glassActiveAgentService = n, this._privateWorkerRecentsService = i, this._cloudRecentsService = r, this._cloudEnvironmentTemplateService = s, this._createProjectDraftService = o, this._designAnnotationService = a, this._logService = l;
    const c = () => this._auth.getCurrentAuthId() ?? hIi;
    let u = this._storageService.get(zss, qo.APPLICATION);
    const d = g => {
        u = g, this._storageService.store(zss, g, qo.APPLICATION, qg.MACHINE);
      },
      h = c();
    (u === void 0 || u !== h) && (this._clearAllAccountScopedState(), d(h));
    let p = this._auth.getCurrentAuthId();
    const f = g => {
      if (!g) {
        u !== hIi && this._clearAllAccountScopedState(), p = void 0, d(hIi);
        return;
      }
      const _ = this._auth.getCurrentAuthId();
      _ !== p && (this._clearAllAccountScopedState(), d(_ ?? hIi)), p = _;
    };
    this._auth.addLoginChangedListener(f), this._register({
      dispose: () => this._auth.removeLoginChangedListener(f)
    });
  }
  _clearAllAccountScopedState() {
    NVg();
    try {
      this._glassActiveAgentService.setActiveAgentId(void 0);
    } catch (t) {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to clear active agent after account change", t);
    }
    try {
      SOx(this._storageService);
    } catch (t) {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to clear Glass state after account change", t);
    }
    try {
      this._designAnnotationService.clearQueues();
    } catch (t) {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to clear queued design notes after account change", t);
    }
    try {
      this._privateWorkerRecentsService.clearRecentPrivateWorkers();
    } catch (t) {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to clear recent private worker state after account change", t);
    }
    try {
      this._cloudRecentsService.clearRecentCloudSelections();
    } catch (t) {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to clear recent cloud selection state after account change", t);
    }
    try {
      this._cloudEnvironmentTemplateService.clearForSignOut();
    } catch (t) {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to clear connected repos after account change", t);
    }
    this._createProjectDraftService.discard().catch(t => {
      this._logService.warn("[GlassSignOutCleanupContribution] Failed to discard the Create Project draft after account change", t);
    });
  }
};
kuu = Ae([F(0, ts), F(1, Vu), F(2, Jp), F(3, Kin), F(4, YPt), F(5, $1), F(6, zFs), F(7, cK), F(8, Lc)], kuu), E(), ju(), FPn(), Bm();
var kOx = class extends qYt {
  async getLastIdeEditorsStateGlass() {
    const t = await this.commandService.executeCommand(jtv);
    if (!t) return;
    const e = this.remoteAgentService.getConnection() !== null,
      n = this.toIdeEditorsStateFile({
        path: t.fsPath,
        isTerminal: !1,
        resolvedUri: t
      }, e);
    if (n) return new ZBt({
      visibleFiles: [n],
      recentlyViewedFiles: []
    });
  }
};
E();
var wOx = class {
  constructor() {
    this.layoutLabel = "Agent Window";
  }
};
E(), E(), bd(), _d(), wr(), CV(), ao(), Sn(), kt(), ur(), Un(), fs(), kc(), E(), Lt(), zB(), _d(), wr(), CV(), ao(), Rr(), Gl(), kt(), E(), Lt(), Rr(), sp(), fs(), Gu(), Sn(), Ri(), _d(), Xf(), wr(), Gs(), Ep(), Vp(), NB(), Yi(), ao(), If(), Vi(), Da(), nu(), JR(), qt(), Ve(), Xn(), $o(), jx(), sh(), Cy(), qn(), vs(), na(), er();
var xWn;
(t => {
  t.ID = "workbench.action.files.openLocalFile", t.LABEL = D(12377, null);
  function e() {
    return n => n.get(Zy).pickFileAndOpen({
      forceNewWindow: !1,
      availableFileSystems: [Mt.file]
    });
  }
  t.handler = e;
})(xWn || (xWn = {}));
var AWn;
(t => {
  t.ID = "workbench.action.files.saveLocalFile", t.LABEL = D(12378, null);
  function e() {
    return n => {
      const i = n.get(mr),
        r = i.activeEditorPane;
      return r ? i.save({
        groupId: r.group.id,
        editor: r.input
      }, {
        saveAs: !0,
        availableFileSystems: [Mt.file],
        reason: 1
      }) : Promise.resolve(void 0);
    };
  }
  t.handler = e;
})(AWn || (AWn = {}));
var RWn;
(t => {
  t.ID = "workbench.action.files.openLocalFolder", t.LABEL = D(12379, null);
  function e() {
    return n => n.get(Zy).pickFolderAndOpen({
      forceNewWindow: !1,
      availableFileSystems: [Mt.file]
    });
  }
  t.handler = e;
})(RWn || (RWn = {}));
var PWn;
(t => {
  t.ID = "workbench.action.files.openLocalFileFolder", t.LABEL = D(12380, null);
  function e() {
    return n => n.get(Zy).pickFileFolderAndOpen({
      forceNewWindow: !1,
      availableFileSystems: [Mt.file]
    });
  }
  t.handler = e;
})(PWn || (PWn = {}));