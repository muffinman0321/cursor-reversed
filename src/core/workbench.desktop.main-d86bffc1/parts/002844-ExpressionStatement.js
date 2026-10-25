re([Zs("ComposerService.applyWorktreeToCurrentBranch")], w0.prototype, "applyWorktreeToCurrentBranch", null), re([Zs("ComposerService.undoAllAppliedChanges")], w0.prototype, "undoAllAppliedChanges", null), re([Zs("ComposerService.openWorktreePR")], w0.prototype, "openWorktreePR", null), re([Zs("ComposerService.openCurrentBranchPR")], w0.prototype, "openCurrentBranchPR", null), re([Zs("ComposerService.submitAgentCreatePullRequest")], w0.prototype, "submitAgentCreatePullRequest", null), re([Zs("ComposerService.updateComposer")], w0.prototype, "updateComposer", null), re([Zs("ComposerService.getComposer")], w0.prototype, "getComposer", null), re([Zs("ComposerService.cleanUpComposer")], w0.prototype, "cleanUpComposer", null), re([Zs("ComposerService.resetComposer")], w0.prototype, "resetComposer", null), re([Zs("ComposerService.handleDeselectingComposer")], w0.prototype, "handleDeselectingComposer", null), re([Zs("ComposerService.handleOpenComposerPane")], w0.prototype, "handleOpenComposerPane", null), re([Zs("ComposerService.handleOpenComposerEditor")], w0.prototype, "handleOpenComposerEditor", null), re([Zs("ComposerService.handleOpenComposerBar")], w0.prototype, "handleOpenComposerBar", null), re([Zs("ComposerService.handleOpenComposer")], w0.prototype, "handleOpenComposer", null), re([Zs("ComposerService.closeComposer")], w0.prototype, "closeComposer", null), re([Zs("ComposerService.openComposer")], w0.prototype, "openComposer", null), re([Zs("ComposerService.createComposer")], w0.prototype, "createComposer", null), re([Zs("ComposerService.deleteComposer")], w0.prototype, "deleteComposer", null), re([Zs("ComposerService.getTerminalText")], w0.prototype, "getTerminalText", null), re([Zs("ComposerService.getTerminalTextExplicitOnly")], w0.prototype, "getTerminalTextExplicitOnly", null), re([Zs("ComposerService.readFileContents")], w0.prototype, "readFileContents", null), re([Zs("ComposerService.onComposerSettled")], w0.prototype, "onComposerSettled", null), re([Zs("ComposerService.showComposerHistory")], w0.prototype, "showComposerHistory", null), re([Zs("ComposerService.hideComposerHistory")], w0.prototype, "hideComposerHistory", null), re([Zs("ComposerService.showComposerHistoryEditor")], w0.prototype, "showComposerHistoryEditor", null), re([Zs("ComposerService.insertIntoChat")], w0.prototype, "insertIntoChat", null), re([Zs("ComposerService.handleAiEditToolCallFinished")], w0.prototype, "handleAiEditToolCallFinished", null), re([Zs("ComposerService.getDebugInfo")], w0.prototype, "getDebugInfo", null), re([Zs("ComposerService.renameComposer")], w0.prototype, "renameComposer", null), re([Zs("ComposerService.shareConversation")], w0.prototype, "shareConversation", null), re([Zs("ComposerService.deleteSharedConversation")], w0.prototype, "deleteSharedConversation", null), re([Zs("ComposerService.listOwnSharedConversationsForComposer")], w0.prototype, "listOwnSharedConversationsForComposer", null), re([Zs("ComposerService.updateSharedConversationVisibility")], w0.prototype, "updateSharedConversationVisibility", null), re([Zs("ComposerService.deleteOwnSharedConversationsForComposer")], w0.prototype, "deleteOwnSharedConversationsForComposer", null), re([Zs("ComposerService.forkSharedConversation")], w0.prototype, "forkSharedConversation", null), re([Zs("ComposerService.handleBugBotDeeplink")], w0.prototype, "handleBugBotDeeplink", null), w0 = re([zm(0, Co), zm(1, wt), zm(2, ei), zm(3, ju), zm(4, QD), zm(5, sH), zm(6, hn), zm(7, Qs), zm(8, Qym), zm(9, Af), zm(10, iP), zm(11, yc), zm(12, gc), zm(13, pc), zm(14, HR), zm(15, ic), zm(16, Yo), zm(17, lZ), zm(18, pz), zm(19, lae), zm(20, Qy), zm(21, $R), zm(22, UZ), zm(23, PC), zm(24, oP), zm(25, m0), zm(26, lye), zm(27, JSm), zm(28, yp), zm(29, nr), zm(30, pi), zm(31, O9n), zm(32, Om), zm(33, Gk), zm(34, zs), zm(35, qt), zm(36, D1), zm(37, iE), zm(38, Xs), zm(39, A1), zm(40, Jy), zm(41, d9), zm(42, zr), zm(43, $0), zm(44, rEt), zm(45, Tn), zm(46, Wn), zm(47, Vs), zm(48, ec), zm(49, Ed), zm(50, Xoe), zm(51, Gn), zm(52, oz), zm(53, G2), zm(54, I8), zm(55, _n), zm(56, I8), zm(57, uye), zm(58, tm), zm(59, Vc), zm(60, ql), zm(61, U8), zm(62, jhe), zm(63, tkm), zm(64, Yh), zm(65, pye), zm(66, k$e), zm(67, kw), zm(68, B8), zm(69, H0), zm(70, TEe), zm(71, gb)], w0), un(Hh, w0, 1), I(), Jt(), gn(), ii(), we(), Mn(), sqt(), Na(), ea(), Ul(), rl(), zMo();
var bHS = 2e3,
  ckm = "composer.notifications.extensionHostExited",
  Fva = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.composerDataService = e, this.systemNotificationService = t, this.hostService = n, this.reactiveStorageService = i, this.analyticsService = r, this._stoppedComposerIds = new Set(), this._alertScheduler = this._register(new sc(() => this._alert(), bHS));
    }
    reportStoppedAgent(e) {
      this._stoppedComposerIds.add(e), this._alertScheduler.isScheduled() || this._alertScheduler.schedule();
    }
    _alert() {
      const e = this.composerDataService.allComposersData.allComposers,
        t = o => e.find(a => a.composerId === o),
        n = [...this._stoppedComposerIds].filter(o => t(o)?.isArchived !== !0);
      if (this._stoppedComposerIds.clear(), n.length === 0 || this.hostService.hasFocus || !(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1) || !this.systemNotificationService.isSupported() || !this.systemNotificationService.hasPermission()) return;
      const [i] = n,
        r = t(i)?.name,
        s = n.length > 1 ? `Stopped \u2022 ${n.length} agents` : r ? `Stopped \u2022 ${r}` : "Agent stopped";
      this.systemNotificationService.showNotification({
        title: s,
        body: "The extension host stopped unexpectedly. Open Cursor to resume.",
        windowId: CU(ua()),
        clickAction: {
          commandId: "composer.openComposerFromNotification",
          args: {
            composerId: i,
            source: ckm
          }
        }
      }).then(o => {
        o && this.analyticsService.trackEvent("systemNotification.shown", {
          source: ckm,
          composerId: i
        });
      }).catch(Vr);
    }
  };
Fva = re([C(0, Qs), C(1, P0t), C(2, ec), C(3, Co), C(4, Yo)], Fva), un(gir, Fva, 1, 1), I(), we(), Vn(), rl(), Ty(), WI(), ea(), ep(), Jt(), Nd(), di(), tH();
var TGe = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.storageService = e, this.composerDataService = t, this.composerService = n, this.composerViewsService = i, this.analyticsService = r, this.layoutService = s, this.lifecycleService = o, this.workspaceContextService = a, this.experimentRefreshService = c, this.checkAndReopenComposer().catch(() => {});
  }
  async checkAndReopenComposer() {
    if (this.workspaceContextService.getWorkbenchState() === 1) {
      const t = this.workspaceContextService.onDidChangeWorkbenchState(async n => {
        (n === 3 || n === 2) && (t.dispose(), await this.lifecycleService.when(3), await this.oneTimeReopenComposer());
      });
      this._register(t);
      return;
    }
    await this.oneTimeReopenComposer();
  }
  async oneTimeReopenComposer() {
    if (this.storageService.getBoolean(TGe.STORAGE_KEY, -1, !1)) return;
    try {
      await this.experimentRefreshService.whenAuthChangeRefreshComplete();
    } catch {}
    if (this.composerDataService.allComposersData.allComposers.length === 0) {
      const o = await this.composerService.createComposer();
      o?.composerId && (await this.composerService.openComposer(o.composerId, {
        insertSelection: !1,
        skipFocusIfEditorHasFocus: !0
      }), this.capSidebarWidthForAutoOpen()), this.storageService.store(TGe.STORAGE_KEY, !0, -1, 0), this.analyticsService.trackEvent("editor.create_closed_ai_pane");
      return;
    }
    let n = this.composerDataService.selectedComposerId;
    if (!n) {
      this.storageService.store(TGe.STORAGE_KEY, !0, -1, 0);
      return;
    }
    const i = this.composerDataService.allComposersData.allComposers;
    if (i.find(o => o.composerId === n)?.isWorktree === !0) {
      const o = i.find(a => a.isWorktree !== !0);
      if (o) n = o.composerId;else {
        this.storageService.store(TGe.STORAGE_KEY, !0, -1, 0);
        return;
      }
    }
    this.composerViewsService.isShowing(n) || (await this.composerService.openComposer(n, {
      insertSelection: !1,
      skipFocusIfEditorHasFocus: !0
    }), this.capSidebarWidthForAutoOpen(), this.storageService.store(TGe.STORAGE_KEY, !0, -1, 0), this.analyticsService.trackEvent("editor.reopen_closed_ai_pane"));
  }
  capSidebarWidthForAutoOpen() {
    const t = this.layoutService.getContainer(ua()).clientWidth,
      n = Math.max(400, Math.floor(t * .33)),
      i = this.layoutService.getSize("workbench.parts.auxiliarybar");
    i.width > n && this.layoutService.setSize("workbench.parts.auxiliarybar", {
      width: n,
      height: i.height
    });
  }
};
TGe.STORAGE_KEY = "composer.hasReopenedOnce", TGe = re([C(0, _n), C(1, Qs), C(2, Hh), C(3, v_), C(4, Yo), C(5, Vc), C(6, Ed), C(7, ei), C(8, w8)], TGe), XYt(), LOo(), I(), ro(), xo(), Ct(), we(), hi(), Qt(), eo(), wi(), Sn(), dn(), wm(), Mn(), nt(), DI(), Na(), aZ(), sd(), Aet(), pr(), Vn(), di(), rNe(), Id(), bd(), ea(), Gc(), $i(), Ks(), Vw(), ep(), Op(), e9(), oNe(), uz(), rg(), Ty(), T8(), rl(), I(), xo(), we();
var yHS = class extends Ee {
  constructor(e) {
    super(), this.host = e, this._perGroup = this._register(new fo());
  }
  get size() {
    return this._perGroup.size;
  }
  has(e) {
    return this._perGroup.has(e);
  }
  groupIds() {
    return this._perGroup.keys();
  }
  track(e) {
    const t = e.id;
    if (this._perGroup.has(t)) return;
    const n = new We();
    this._perGroup.set(t, n), this.host.syncComposerEditorsInGroup(e), n.add(e.onDidCloseEditor(i => {
      i.editor.typeId === sN && this.host.deregisterEditor(t, i.editor.resource.path);
    })), n.add(e.onWillOpenEditor(i => {
      i.editor?.typeId === sN && this.host.registerEditor(t, i.editor.resource.path);
    })), n.add(e.onDidModelChange(i => {
      i.kind === 13 && (!i.editor || i.editor.typeId !== sN || this.host.syncPinnedStorageFromEditorSticky(e, i.editor));
    })), n.add(e.onWillDispose(() => {
      this.host.onGroupWillDispose(t), this.release(t);
    }));
  }
  release(e) {
    this._perGroup.deleteAndDispose(e);
  }
};
EC(), I(), we(), Sn(), dn(), ka(), yu(), nt(), ao(), lo(), us(), bd(), Ty(), rl(), WI();
var Bva = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(t, n, i, r, s, o, a, c, l, u), this.composerService = h, this.composerDataService = p, this.composerViewsService = g, this._solidDisposable = this._register(new on()), this._composerId = e;
  }
  renderBody(e) {
    super.renderBody(e), this._container = e, this.rerender(e);
  }
  focus() {
    super.focus(), this.composerViewsService.focus(this._composerId);
  }
  getActionsContext() {
    return {
      view: "pane",
      source: "composer_header"
    };
  }
  getComposerId() {
    return this._composerId;
  }
  rerender(e) {
    this._solidDisposable.value = Omm(e, this.instantiationService, "pane", this._composerId);
  }
};
Bva = re([C(2, Yr), C(3, Jo), C(4, qt), C(5, Tn), C(6, ah), C(7, wt), C(8, zs), C(9, Gr), C(10, _a), C(11, Hh), C(12, Qs), C(13, v_)], Bva), WI(), Tg(), c0();