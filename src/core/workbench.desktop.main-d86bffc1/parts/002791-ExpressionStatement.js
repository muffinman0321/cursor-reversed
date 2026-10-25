Xfa = re([Yfa(), C(2, Qs), C(3, ei), C(4, gc), C(5, PC), C(6, HR), C(7, $R), C(8, Tn), C(9, Wn), C(10, yz), C(11, gz), C(12, mTt), C(13, Yh), C(14, Yo), C(15, Co), C(16, gb)], Xfa), Ztt(fs.TOOL_FORMER, Xfa), I(), qm(), gn(), Qt(), cB(), ea(), NC(), iT(), rl(), EC(), zy();
var i8S = 25;
function r8S(e, t) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
var Zfa = class extends Gq {
  constructor(e, t, n, i, r, s) {
    super(e, t, n), this.cursorRulesService = i, this.analyticsService = r, this.composerEventService = s, this.type = fs.CURSOR_RULES, this.name = "Cursor Rules", this.priority = 100, this.schema = {}, this.lastWrittenRules = new Map(), this.rulesRefreshSeq = 0, [this.cursorRulesData, this.setCursorRulesData] = sYv({
      main: void 0,
      bubbleData: {}
    }), this._register(this.composerEventService.onDidContextChange(({
      composerId: o,
      bubbleId: a
    }) => {
      o === this.composerId && this.onContextChanged(a);
    })), this.composerDataService.getHandleIfLoaded(this.composerId) || this._register(this.composerEventService.onDidLoadComposer(({
      composerId: o
    }) => {
      o === this.composerId && this.onContextChanged();
    })), this._register(this.cursorRulesService.onDidChangeRules(() => {
      this.refreshAllRules();
    })), this.onContextChanged();
  }
  getContextFilesForRules(e) {
    const t = this.composerId,
      n = this.composerDataService.getHandleIfLoaded(t);
    if (!n) return;
    if (e) {
      const s = this.composerDataService.getComposerBubble(n, e);
      if (!s || !s.context) return;
      const o = s.context.fileSelections?.map(a => Wgs(a)) || [];
      return Array.from(new Set([...o]));
    }
    const i = n.data;
    if (!i.context) return;
    const r = i.context.fileSelections?.map(s => Wgs(s)) || [];
    return Array.from(new Set([...r]));
  }
  async refreshAllRules() {
    const e = ++this.rulesRefreshSeq,
      t = new Map();
    await this.onContextChanged(void 0, t, e);
    const n = this.composerDataService.getHandleIfLoaded(this.composerId);
    if (!n) return;
    const i = this.composerDataService.getComposerData(n);
    if (!i) return;
    const r = [];
    for (const [s, o] of Object.entries(xl(i.conversationMap))) o && o.context && r.push(s);
    for (let s = 0; s < r.length; s++) {
      if (s > 0 && s % i8S === 0 && (await $l(0)), this._store.isDisposed || e !== this.rulesRefreshSeq) return;
      await this.onContextChanged(r[s], t, e);
    }
  }
  async resolveRules(e) {
    const t = await this.cursorRulesService.getRulesForFiles(e),
      n = await this.cursorRulesService.getGlobalRules();
    return this.cursorRulesService.dedupeRules(t, n);
  }
  writeRulesEntry(e, t) {
    const n = e ?? "";
    if (this.lastWrittenRules.has(n) && r8S(this.lastWrittenRules.get(n), t)) return;
    this.lastWrittenRules.set(n, t);
    const i = t ? {
      rules: t
    } : void 0;
    e ? this.setCursorRulesData("bubbleData", e, i) : this.setCursorRulesData("main", i);
  }
  async onContextChanged(e, t, n) {
    const i = this.getContextFilesForRules(e);
    if (!i) {
      this.writeRulesEntry(e, void 0);
      return;
    }
    let r;
    if (t) {
      const o = [...i].sort().join(`
`);
      r = t.get(o), r || (r = this.resolveRules(i), t.set(o, r));
    } else r = this.resolveRules(i);
    const s = await r;
    this._store.isDisposed || n !== void 0 && n !== this.rulesRefreshSeq || this.writeRulesEntry(e, s.length === 0 ? void 0 : s);
  }
  async onBeforeSubmitChat(e) {
    if (this.isEnabledForRequest() !== !0) return;
    const t = this.composerDataService.getHandleIfLoaded(this.composerId);
    if (!t) return;
    const i = this.composerDataService.getComposerBubble(t, e.humanBubbleId)?.context ?? t.data.context;
    if (!i) return;
    const r = i.fileSelections?.map(a => Wgs(a)) ?? [],
      s = i.selections?.map(a => Ae.revive(a.uri).toString()) ?? [],
      o = Array.from(new Set([...r, ...s]));
    o.length !== 0 && this.cursorRulesService.getRulesForFiles(o).then(a => {
      for (const [c, l, u] of ZIh(a)) this.analyticsService.trackEvent("rules.attached", {
        source: "glob",
        origin: c,
        plugin: l,
        marketplace: u
      });
    }, () => {});
  }
  providedContextInformation(e) {
    const t = e ? this.cursorRulesData.bubbleData[e] : this.cursorRulesData.main;
    if (t) return {
      capability: this,
      rules: t.rules
    };
  }
};
Zfa = re([C(2, Qs), C(3, BR), C(4, Yo), C(5, Qy)], Zfa), Ztt(fs.CURSOR_RULES, Zfa), I(), cB(), NFn(), qm(), QT(), Sn(), xo(), Q$e(), rl(), Ul(), jr(), Wi(), Qt(), py(), OC(), tr(), qn(), ut(), w6n(), _ir(), kZ(), hz(), c0();
var Qfa = class extends Gq {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, t, n), this.accessibilitySignalService = i, this.configurationService = r, this.hostService = s, this.workbenchEnvironmentService = o, this.fileService = a, this.userDataProfileService = c, this.workspaceTrustManagementService = l, this.notificationService = u, this.backgroundWorkService = h, this.composerAgentService = p, this._composerLogService = g, this.priority = 1, this.type = fs.CHIMES, this.name = kKi[fs.CHIMES], this.schema = {}, this.copiedSoundPath = null, this.originalSoundPath = null, this.lastWarningPath = null;
  }
  isUNCPath(e) {
    return e.startsWith("\\\\") || e.startsWith("//");
  }
  validateSoundPath(e) {
    if (Ho && this.isUNCPath(e)) return k(5252, null);
    const t = e.toLowerCase();
    if (t.startsWith("http://") || t.startsWith("https://") || t.startsWith("ftp://") || t.startsWith("smb://")) return k(5253, null);
  }
  isCustomChimeAllowed(e) {
    if (e) return {
      allowed: !0
    };
    const t = this.configurationService.inspect(ygt);
    return (t.workspaceValue !== void 0 || t.workspaceFolderValue !== void 0) && !this.workspaceTrustManagementService.isWorkspaceTrusted() ? {
      allowed: !1,
      reason: k(5254, null)
    } : {
      allowed: !0
    };
  }
  showPathWarning(e, t) {
    this.lastWarningPath !== e && (this.lastWarningPath = e, this.notificationService.notify({
      severity: _i.Warning,
      message: t,
      source: k(5255, null)
    }));
  }
  async playChimeSound(e) {
    try {
      const t = !!this.workbenchEnvironmentService.isGlass,
        n = t ? kXt(this.configurationService, ygt, "") : this.configurationService.getValue(ygt) ?? "";
      if (n && n.trim()) {
        const i = n.trim(),
          r = this.validateSoundPath(i);
        if (r) {
          this.showPathWarning(i, r), this.accessibilitySignalService.playSound(Fw.done1, !0, y5t);
          return;
        }
        const {
          allowed: s,
          reason: o
        } = this.isCustomChimeAllowed(t);
        if (!s && o) {
          this.showPathWarning(i, o), this.accessibilitySignalService.playSound(Fw.done1, !0, y5t);
          return;
        }
        const a = await this.getCopiedSoundPath(i);
        this.accessibilitySignalService.playCustomSound(a, !0);
      } else this.accessibilitySignalService.playSound(Fw.done1, !0, y5t);
    } catch (t) {
      this._composerLogService.error(`[chimes] error playing ${e} signal`, t);
    }
  }
  async getCopiedSoundPath(e) {
    if (this.copiedSoundPath && this.originalSoundPath === e) {
      const o = Ae.file(this.copiedSoundPath);
      if (await this.fileService.exists(o)) return this.copiedSoundPath;
    }
    const t = this.userDataProfileService.currentProfile.globalStorageHome,
      n = Ae.joinPath(t, "customSounds");
    await this.fileService.createFolder(n);
    const i = e.toLowerCase().split(".").pop() || "mp3",
      r = Ae.joinPath(n, `custom-chime.${i}`),
      s = Ae.file(e);
    return await this.fileService.copy(s, r, !0), this.originalSoundPath = e, this.copiedSoundPath = r.fsPath, this.copiedSoundPath;
  }
  async onChatStreamFinished(e) {
    await this.chimeIfTurnFinished();
  }
  async chimeIfTurnFinished() {
    if ((!!this.workbenchEnvironmentService.isGlass ? kXt(this.configurationService, l9e, !1) : this.configurationService.getValue(l9e)) !== !0) return;
    const n = this.getComposerHandleIfLoaded();
    if (!n) return;
    const i = this.composerDataService.getComposerData(n);
    i !== void 0 && i.createdFromLocalScheduledTask === void 0 && WOh({
      composerHandle: n,
      composer: i,
      composerDataService: this.composerDataService,
      backgroundWorkService: this.backgroundWorkService,
      composerAgentService: this.composerAgentService
    }) === void 0 && (await this.playChimeSound("chat stream finished"));
  }
  async onAddPendingAction(e) {
    if ((!!this.workbenchEnvironmentService.isGlass ? kXt(this.configurationService, l9e, !1) : this.configurationService.getValue(l9e)) !== !0) return;
    const i = this.getComposerHandleIfLoaded();
    if (!i) return;
    const r = this.composerDataService.getComposerData(i);
    !r || r.createdFromLocalScheduledTask !== void 0 || TR_({
      composerId: this.composerId,
      composer: r,
      selectedComposerId: this.composerDataService.selectedComposerId,
      hostHasFocus: this.hostService.hasFocus
    }) || (await this.playChimeSound("pending action"));
  }
};
Qfa = re([C(2, Qs), C(3, P0), C(4, qt), C(5, ec), C(6, nr), C(7, Mi), C(8, Z_), C(9, oE), C(10, pi), C(11, Zq), C(12, S4), C(13, gb)], Qfa), Ztt(fs.CHIMES, Qfa), I(), cB(), NFn(), qm(), sqt(), rl(), Ul(), Na(), jr(), ea(), uu(), gn(), we(), Ct(), Jt(), WI(), Tg(), w6n(), _ir(), kZ(), hz(), Kw();
var ik = class extends Gq {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, t, n), this.systemNotificationService = i, this.hostService = r, this.reactiveStorageService = s, this.analyticsService = o, this.composerViewsService = a, this.environmentService = c, this.backgroundWorkService = l, this.composerAgentService = u, this.priority = 1, this.type = fs.NOTIFICATIONS, this.name = kKi[fs.NOTIFICATIONS], this.schema = {}, this.badgeSurfaceComposerId = this.composerId, this.environmentService.isGlass || this.setupFocusListener();
  }
  static getTotalBadgeCount() {
    return Array.from(ik.badgeCounts.values()).reduce((e, t) => e + t, 0);
  }
  static hasComposerNotification(e) {
    return (ik.badgeCounts.get(e) || 0) > 0;
  }
  static clearAllBadges() {
    ik.badgeCounts.size !== 0 && (ik.badgeCounts.clear(), ik.badgeContributors.clear(), ik.clearTimers.clearAndDisposeAll(), ik.notificationTimestamps.clear(), ik.badgeChangeEmitter.fire(0));
  }
  setupFocusListener() {
    this._register(this.composerDataService.onDidChangeLastFocusedComposerId(e => {
      e === this.composerId && this.clearBadgeIfNeeded("composer_focused");
    })), this._register(this.hostService.onDidChangeFocus(async e => {
      e && this.composerDataService.selectedComposerId === this.composerId && this.composerViewsService.isShowing(this.composerId) && (await this.clearBadgeIfNeeded("window_focus_selected_composer"));
    }));
  }
  async clearBadgeForComposer(e, t) {
    ik.badgeCounts.has(t) && (await this.updateBadge(!1, t), this.analyticsService.trackEvent("systemNotification.badgeCleared", {
      composerId: t,
      trigger: e
    }), ik.notificationTimestamps.delete(t), ik.clearTimers.deleteAndDispose(t));
  }
  async clearBadgeIfNeeded(e) {
    await this.releaseBadgeContribution(e);
  }
  async releaseBadgeContribution(e) {
    const t = this.badgeSurfaceComposerId;
    if (this.composerId === t) {
      await this.clearBadgeForComposer(e, t);
      return;
    }
    const n = ik.badgeContributors.get(t);
    n && (n.delete(this.composerId), n.size === 0 && (await this.clearBadgeForComposer(e, t)));
  }
  async updateBadge(e, t = this.composerId, n = this.composerId) {
    const i = ik.badgeCounts.get(t) || 0;
    if (e) {
      let s = ik.badgeContributors.get(t);
      s || (s = new Set(), ik.badgeContributors.set(t, s)), s.add(n), i === 0 && ik.badgeCounts.set(t, 1);
    } else ik.badgeContributors.delete(t), ik.badgeCounts.delete(t);
    const r = Array.from(ik.badgeCounts.values()).reduce((s, o) => s + o, 0);
    ik.badgeChangeEmitter.fire(r), e && i === 0 && this.analyticsService.trackEvent("systemNotification.badgeIncremented", {
      composerId: t,
      total: r
    });
  }
  async scheduleAutoClear(e = this.composerId) {
    ik.notificationTimestamps.set(e, Date.now()), ik.clearTimers.set(e, nl(async () => {
      const t = ik.notificationTimestamps.get(e);
      t && Date.now() - t >= 36e5 && (this.composerDataService.selectedComposerId === e && this.composerViewsService.isShowing(e) && this.hostService.hasFocus || (await this.clearBadgeForComposer("auto_clear_timeout", e))), ik.clearTimers.deleteAndDispose(e);
    }, 36e5));
  }
  dispose() {
    const e = this.badgeSurfaceComposerId,
      t = ik.badgeContributors.get(e);
    let n = this.composerId === e;
    if (t && (t.delete(this.composerId), t.size === 0 && (n = !0)), n && ik.badgeCounts.has(e)) {
      ik.badgeContributors.delete(e), ik.badgeCounts.delete(e);
      const i = Array.from(ik.badgeCounts.values()).reduce((r, s) => r + s, 0);
      ik.badgeChangeEmitter.fire(i), ik.notificationTimestamps.delete(e), ik.clearTimers.deleteAndDispose(e);
    }
    super.dispose();
  }
  async onChatStreamFinished(e) {
    if (!(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1)) return;
    const n = this.systemNotificationService;
    if (this.hostService.hasFocus || !n.isSupported() || !n.hasPermission()) return;
    const i = this.getComposerHandleIfLoaded();
    if (!i) return;
    const r = this.composerDataService.getComposerData(i);
    if (r === void 0 || WOh({
      composerHandle: i,
      composer: r,
      composerDataService: this.composerDataService,
      backgroundWorkService: this.backgroundWorkService,
      composerAgentService: this.composerAgentService
    }) !== void 0) return;
    const s = r.name,
      o = s ? `Done \u2022 ${s}` : "Agent complete",
      a = "Open Cursor to view the agent's output.",
      c = WG(r) ? "cloud" : "local";
    n.showNotification({
      title: o,
      body: a,
      silent: !0,
      windowId: CU(ua()),
      clickAction: {
        commandId: "composer.openComposerFromNotification",
        args: {
          composerId: this.composerId
        }
      }
    }).then(l => {
      l && this.analyticsService.trackEvent("systemNotification.shown", {
        source: "composer.notifications.completed",
        composerId: this.composerId,
        agentKind: c
      });
    }), this.environmentService.isGlass || (await this.updateBadge(!0), await this.scheduleAutoClear());
  }
  getPendingActionNotificationInfo() {
    const e = this.getComposerHandleIfLoaded(),
      t = e ? this.composerDataService.getComposerCapability(e, fs.TOOL_FORMER) : void 0;
    let n = "Approve pending action",
      i = "Return to Cursor to review and approve.",
      r;
    if (t) {
      const s = t.getPendingUserDecisionGroup()();
      if (s.length > 0) {
        const o = s[0];
        if (o.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2) {
          const a = t.getBubbleDataByToolCallId(o.toolCallId);
          if (a?.params && "command" in a.params) {
            const c = a.params.command;
            if (c) {
              const l = c.trim().slice(0, 140);
              n = "Approve terminal command", i = `Approval required to run: ${l}${c.length > 140 ? "..." : ""}`, r = "terminal";
            }
          }
        } else if (o.clientSideTool === ct.EDIT_FILE || o.clientSideTool === ct.EDIT_FILE_V2) {
          const a = s.length;
          if (a === 1) {
            n = "Approve file edit";
            const c = t.getBubbleDataByToolCallId(o.toolCallId)?.params;
            if (c?.relativeWorkspacePath) {
              const l = String(c.relativeWorkspacePath);
              l ? i = `Approval required to edit: ${l.split("/").pop() || l.split("\\").pop() || l}` : i = "Return to Cursor to review and approve file changes.";
            } else i = "Return to Cursor to review and approve file changes.";
          } else n = `Approve ${a} file edits`, i = `Return to Cursor to review and approve ${a} file changes.`;
          r = "edit";
        } else if (o.clientSideTool === ct.DELETE_FILE) {
          n = "Approve file deletion";
          const a = t.getBubbleDataByToolCallId(o.toolCallId)?.params;
          if (a?.relativeWorkspacePath) {
            const c = String(a.relativeWorkspacePath);
            c ? i = `Approval required to delete: ${c.split("/").pop() || c.split("\\").pop() || c}` : i = "Return to Cursor to review and approve file deletion.";
          } else i = "Return to Cursor to review and approve file deletion.";
          r = "delete";
        } else if (o.clientSideTool === ct.MCP) {
          n = "Approve MCP tool";
          const a = t.getBubbleDataByToolCallId(o.toolCallId)?.params;
          a?.tools?.[0]?.name ? i = `Approval required for MCP tool: ${a.tools[0].name}` : i = "Return to Cursor to review and approve the MCP tool execution.", r = "mcp";
        } else if (o.clientSideTool === ct.ASK_QUESTION) {
          const a = t.getBubbleDataByToolCallId(o.toolCallId)?.params;
          let c = "";
          a && a.questions.length > 0 && a.questions[0]?.prompt && (c = a.questions[0].prompt.trim()), n = c ? `Input needed \u2022 ${c}` : "Input needed", i = "Open Cursor to answer the agent's questions.", r = "question";
        }
      }
    }
    return {
      title: n,
      body: i,
      toolType: r
    };
  }
  async onAddPendingAction(e) {
    if (this.hostService.hasFocus) return;
    const n = this.getComposerHandleIfLoaded();
    if (!n) return;
    const i = this.composerDataService.getComposerData(n);
    if (!i || !this.composerDataService.getIsBlockingUserDecision(n) || !(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1)) return;
    const o = this.systemNotificationService;
    if (!o || !o.isSupported() || !o.hasPermission()) return;
    const {
        title: a,
        body: c,
        toolType: l
      } = this.getPendingActionNotificationInfo(),
      u = CR_(this.composerId, i),
      h = this.composerId;
    o.showNotification({
      title: a,
      body: c,
      urgency: "critical",
      silent: i.createdFromLocalScheduledTask !== void 0,
      windowId: CU(ua()),
      clickAction: {
        commandId: "composer.openComposerFromNotification",
        args: {
          composerId: u
        }
      },
      actions: [{
        type: "button",
        text: "Accept"
      }, {
        type: "button",
        text: "Reject"
      }],
      actionCommands: {
        0: {
          commandId: PYs,
          args: {
            composerId: h
          }
        },
        1: {
          commandId: LYs,
          args: {
            composerId: h
          }
        }
      }
    }).then(p => {
      p && this.analyticsService.trackEvent("systemNotification.shown", {
        source: "composer.notifications.pendingAction",
        composerId: this.composerId
      }, {
        privateProperties: {
          tool: l,
          hasPreview: l === "terminal"
        }
      });
    }), this.badgeSurfaceComposerId = u, await this.updateBadge(!0, u, this.composerId), await this.scheduleAutoClear(u);
  }
};
ik.badgeCounts = new Map(), ik.badgeContributors = new Map(), ik.badgeChangeEmitter = new be(), ik.onDidChangeTotalBadgeCount = ik.badgeChangeEmitter.event, ik.notificationTimestamps = new Map(), ik.clearTimers = new fo(), ik = re([C(2, Qs), C(3, P0t), C(4, ec), C(5, Co), C(6, Yo), C(7, v_), C(8, nr), C(9, Zq), C(10, S4)], ik), Ztt(fs.NOTIFICATIONS, ik), I(), YD(), _Z(), Np(), Mq(), Md(), qm(), xo(), qn(), eo(), Sn(), lL(), iT(), Ks(), PDo(), O6n(), hz(), cB(), NFn(), vz(), oae(), rl(), fEe(), e9(), em(), Rp(), Kw(), EC(), Bzi(), GMo(), VEh(), CC();
function Bzn(e) {
  const t = e.delivery;
  if (!(t === void 0 || t.kind === "dispatching")) return t;
}
function Hym(e) {
  if (e.queueItems.length === 0) return {
    shouldDispatch: !1
  };
  if (e.composerStatus === "generating") return {
    shouldDispatch: !1
  };
  const t = mXi(e.queueItems);
  return t ? e.editingQueueItemId === t.id ? {
    shouldDispatch: !1
  } : e.debugReproWaitingForUser === !0 ? {
    shouldDispatch: !1,
    heldForDebugRepro: !0
  } : {
    shouldDispatch: !0,
    item: t
  } : {
    shouldDispatch: !1
  };
}