function PwI(t, e) {
  return t.timestampBeforeRun !== e.timestampBeforeRun ? t.timestampBeforeRun - e.timestampBeforeRun : t.timestampDistanceMs !== e.timestampDistanceMs ? t.timestampDistanceMs - e.timestampDistanceMs : t.mtime !== e.mtime ? e.mtime - t.mtime : 0;
}
var eOb = 750,
  MwI = 1024 * 1024,
  DwI = 0,
  NwI = class {
    constructor() {
      this._claims = new Map();
    }
    claim(t, e) {
      const n = t.toString(),
        i = this._claims.get(n);
      return i && i !== e ? !1 : (this._claims.set(n, e), !0);
    }
    release(t, e) {
      const n = t.toString();
      this._claims.get(n) === e && this._claims.delete(n);
    }
    claimedResourceKeysForOtherOwners(t) {
      const e = new Set();
      for (const [n, i] of this._claims) i !== t && e.add(n);
      return e;
    }
  },
  LwI = new NwI(),
  xZc = class extends at {
    constructor(t, e) {
      super(), this._fileService = t, this._logService = e, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this._bindingOwnerId = `externalAgentTurnWatcher:${++DwI}`, this._bindingRegistry = LwI, this._watcherStore = this._register(new Pt()), this._watchedDirs = new Set(), this._scanScheduler = this._register(new Wu(() => {
        this._scanAndUpdate();
      }, eOb)), this._terminalDataScanScheduler = this._register(new Wu(() => {
        this._scanAndUpdate();
      }, eOb)), this._runId = 0, this._runStartedAt = 0, this._knownTranscriptResourceKeys = new Set(), this._state = "idle", this._isScanning = !1, this._scanAgain = !1, this._register(On(() => this._releaseBoundTranscript()));
    }
    beginRun(t) {
      t.runId < this._runId || (this._releaseBoundTranscript(), this._runId = t.runId, this._provider = t.provider, this._userHome = t.userHome, this._cwd = t.cwd, this._runStartedAt = t.runStartedAt ?? Date.now(), this._knownTranscriptResourceKeys.clear(), this._rebindExcludedResourceKeys = void 0, this._stateMarker = void 0, this._ignoredWaitingForUserMarker = void 0, this._watcherStore.clear(), this._watchedDirs.clear(), this._watchRoots(), this._setState("responding", void 0, void 0), this._scanScheduler.schedule(0));
    }
    beginInteractiveTurn(t) {
      !this._provider || !this._userHome || (this._runStartedAt = t, this._ignoredWaitingForUserMarker = this._state === "waitingForUser" ? this._stateMarker : void 0, this._setState("responding", this._boundTranscript, void 0), this._boundTranscript && this._provider.allowTranscriptRebinding ? this._rebindExcludedResourceKeys = new Set(this._knownTranscriptResourceKeys) : this._rebindExcludedResourceKeys = void 0, (!this._boundTranscript || this._rebindExcludedResourceKeys) && this._scanScheduler.schedule(0));
    }
    scanSoonFromTerminalData(t, e) {
      this._boundTranscript || !(this._provider && (this._state === "responding" || this._state === "waitingForUser")) || this._terminalDataScanScheduler.schedule();
    }
    _watchRoots() {
      if (!(!this._provider || !this._userHome)) for (const t of this._provider.watchRoots({
        userHome: this._userHome,
        cwd: this._cwd
      })) this._watchDirectory(t);
    }
    _watchDirectory(t) {
      const e = t.toString();
      if (!this._watchedDirs.has(e)) {
        this._watchedDirs.add(e);
        try {
          const n = this._fileService.createWatcher(t, {
            recursive: !1,
            excludes: [],
            filter: 14
          });
          this._watcherStore.add(n), this._watcherStore.add(n.onDidChange(i => {
            if (this._boundTranscript) {
              const r = i.affects(this._boundTranscript, 1, 0, 2),
                s = !!this._rebindExcludedResourceKeys && i.affects(t, 1);
              (r || s) && this._scanScheduler.schedule();
              return;
            }
            i.affects(t, 1, 0, 2) && this._scanScheduler.schedule();
          }));
        } catch (n) {
          this._logService.debug("[ExternalAgentTurnWatcher] Failed to watch external agent transcript directory", tOb(n));
        }
      }
    }
    async _scanAndUpdate() {
      if (this._isScanning) {
        this._scanAgain = !0;
        return;
      }
      this._isScanning = !0;
      try {
        do this._scanAgain = !1, await this._doScanAndUpdate(); while (this._scanAgain);
      } finally {
        this._isScanning = !1;
      }
    }
    async _doScanAndUpdate() {
      const t = this._provider,
        e = this._userHome,
        n = this._runId;
      if (!t || !e || this._runStartedAt === 0) return;
      const i = await t.findCandidates({
        userHome: e,
        cwd: this._cwd,
        fileService: this._fileService,
        watchDirectory: s => this._watchDirectory(s)
      });
      if (!this._isCurrentScan(n, t)) return;
      const r = this._resolveTranscriptToParse(i);
      if (this._knownTranscriptResourceKeys = new Set(i.map(s => s.resource.toString())), !!r) {
        this._boundTranscript = r.resource, this._watchDirectory(r.resource);
        try {
          const s = await this._readTranscriptTail(r);
          if (!this._isCurrentScan(n, t)) return;
          const o = t.parse(s);
          if (o.state === "waitingForUser" && o.marker !== void 0 && o.marker === this._ignoredWaitingForUserMarker) return;
          o.marker !== this._ignoredWaitingForUserMarker && (this._ignoredWaitingForUserMarker = void 0), this._setState(o.state, r.resource, o.marker);
        } catch (s) {
          this._logService.debug("[ExternalAgentTurnWatcher] Failed to read external agent transcript", tOb(s));
        }
      }
    }
    async _readTranscriptTail(t) {
      const e = Math.min(t.size, MwI),
        n = Math.max(0, t.size - e),
        r = (await this._fileService.readFile(t.resource, {
          position: n,
          length: e
        })).value.toString();
      if (n === 0) return r;
      const s = r.indexOf(`
`);
      return s === -1 ? "" : r.slice(s + 1);
    }
    _isCurrentScan(t, e) {
      return t === this._runId && e === this._provider;
    }
    _resolveTranscriptToParse(t) {
      const e = this._bindingRegistry.claimedResourceKeysForOtherOwners(this._bindingOwnerId);
      if (this._boundTranscript) {
        const s = this._boundTranscript.toString(),
          o = t.find(a => a.resource.toString() === s);
        if (this._rebindExcludedResourceKeys) {
          const a = JLb(t.filter(l => {
            const c = l.resource.toString();
            return c !== s && !this._rebindExcludedResourceKeys?.has(c);
          }), this._runStartedAt, 2e3, e, this._provider?.selectionOptions);
          if (a && this._bindingRegistry.claim(a.resource, this._bindingOwnerId)) return this._releaseBoundTranscript(), this._boundTranscript = a.resource, this._rebindExcludedResourceKeys = void 0, a;
        }
        if (o) return o;
        this._releaseBoundTranscript();
      }
      const n = this._rebindExcludedResourceKeys ? t.filter(s => !this._rebindExcludedResourceKeys?.has(s.resource.toString())) : t,
        i = JLb(n, this._runStartedAt, 2e3, e, this._provider?.selectionOptions);
      if (!(!i || !this._bindingRegistry.claim(i.resource, this._bindingOwnerId))) return this._boundTranscript = i.resource, this._rebindExcludedResourceKeys = void 0, i;
    }
    _releaseBoundTranscript() {
      this._boundTranscript && (this._bindingRegistry.release(this._boundTranscript, this._bindingOwnerId), this._boundTranscript = void 0);
    }
    _setState(t, e, n) {
      if (this._state === t && this._boundTranscript?.toString() === e?.toString() && this._stateMarker === n) return;
      this._state = t, this._stateMarker = n;
      const i = this._provider;
      i && this._onDidChangeState.fire({
        tool: i.tool,
        state: t,
        transcript: e
      });
    }
  };
xZc = Ae([F(0, Vr), F(1, Ni)], xZc);
function tOb(t) {
  return t instanceof Error ? t.name : typeof t;
}
jl();
var nOb = Nt.for("TerminalExternalAgentActions"),
  OwI = "Please review the proposed changes and the attached conversation. Stress test the edits against the intent of the conversation, prioritizing contradictions and correct technical approach.",
  FwI = "I have a question about this session: ";
function BwI(t, e) {
  return t.trim() === e;
}
var vmt = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this._ctx = t, this._instantiationService = e, this._analyticsService = n, this._experimentService = i, this._pathService = r, this._terminalGroupService = s, this._terminalService = o, this._composerService = a, this._composerDataService = l, this._modelConfigService = c, this._adminSettingsService = u, this._themeService = d, this._externalAgentAttentionService = h, this._commandDetectionListeners = this._register(new Pt()), this._turnWatcher = this._register(new ei()), this._turnWatcherStateListener = this._register(new ei()), this._panelAttention = this._register(new ei()), this._hasUnread = !1, this._hasBlurredSinceUnread = !1, this._hasInteractiveTurnSinceRunStart = !1, this._hasStartedExternalAgentRun = !1, this._externalAgentRunId = 0, this._lastTurnState = "idle";
    const p = JkI(this._ctx.instance);
    p && this._register(p.registerSuppressionProvider(vmt.ID, () => this._activeTool !== void 0 || this._hasUnread)), this._register(this._ctx.instance.onDidFocus(() => this._clearUnreadOnRefocus())), this._register(this._ctx.instance.onDidBlur(() => this._markBlurredSinceUnread())), this._register(this._ctx.instance.onDidInputData(() => this._clearUnreadOnInput())), this._register(this._ctx.instance.onDidData(f => this._handleTerminalOutputData(f.length, "onData"))), this._register(this._ctx.instance.onLineData(f => this._handleTerminalOutputData(f.length, "onLineData"))), this._register(this._themeService.onDidColorThemeChange(() => this._updateContributionState())), this._register(On(() => {
      this._clearUnread("disposed"), this._ctx.instance.setContributionState(vmt.ID, void 0);
    })), this._setupCommandDetectionListener();
  }
  _setupCommandDetectionListener() {
    const t = this._ctx.instance.capabilities.get(2);
    t && this._attachCommandDetection(t), this._register(this._ctx.instance.capabilities.onDidAddCapability(e => {
      e.id === 2 && this._attachCommandDetection(e.capability);
    }));
  }
  _attachCommandDetection(t) {
    this._commandDetectionListeners.clear(), this._commandDetectionListeners.add(t.onCommandExecuted(e => {
      const n = e.command?.trim();
      if (!n) return;
      const i = uwI(n);
      for (const a of i) this._analyticsService.trackEvent("terminal.cli_tool_executed", {
        tool: a,
        isAgentTerminal: this._ctx.instance.shellLaunchConfig.isFeatureTerminal ?? !1
      });
      for (const a of i.filter(cwI)) this._trackExternalAgentDetected(a);
      const r = i.find(TwI);
      if (!r) {
        this._setActiveTool(void 0);
        return;
      }
      if (!this._isEnabled()) {
        this._setActiveTool(void 0);
        return;
      }
      const o = BwI(n, r);
      this._setActiveTool(r, "command_detected"), this._externalAgentRunId++, this._hasStartedExternalAgentRun = !1, this._hasInteractiveTurnSinceRunStart = !1, this._lastTurnState = "idle", this._lastTelemetryTool = r, this._turnWatcherStateListener.clear(), this._turnWatcher.clear(), this._clearUnread("state_cleared"), !o && this._beginExternalAgentRun(r, Date.now(), {
        hasInteractiveTurnSinceRunStart: !0
      });
    })), this._commandDetectionListeners.add(t.onCommandFinished(() => {
      this._setActiveTool(void 0, "command_finished");
    }));
  }
  async _beginExternalAgentRun(t, e, n) {
    this._hasStartedExternalAgentRun = !0, this._lastTelemetryTool = t;
    const i = ++this._externalAgentRunId,
      r = await this._pathService.userHome();
    if (i !== this._externalAgentRunId) return;
    this._hasInteractiveTurnSinceRunStart = n?.hasInteractiveTurnSinceRunStart ?? !1;
    let s = this._turnWatcher.value;
    s || (s = this._instantiationService.createInstance(xZc), this._turnWatcher.value = s, this._turnWatcherStateListener.value = s.onDidChangeState(a => this._handleTurnState(a)));
    const o = this._ctx.instance.cwd ?? this._ctx.instance.initialCwd;
    s.beginRun({
      provider: tZs(t).transcriptProvider,
      userHome: r,
      cwd: o,
      runStartedAt: e,
      runId: i
    });
  }
  _handleTurnState(t) {
    this._lastTelemetryTool = t.tool, this._analyticsService.trackEvent("terminal.external_agent_status_changed", {
      tool: t.tool,
      state: UwI(t.state),
      hasTranscript: t.transcript !== void 0
    });
    const e = t.state;
    switch (this._lastTurnState = e, e) {
      case "waitingForUser":
        if (tZs(t.tool).transcriptProvider.suppressInitialWaitingForUserUntilInput && !this._hasInteractiveTurnSinceRunStart) {
          this._clearUnread("state_cleared");
          return;
        }
        this._setUnread();
        return;
      case "responding":
        return;
      case "error":
      case "idle":
        this._clearUnread("state_cleared");
        return;
    }
  }
  _handleTerminalOutputData(t, e) {
    this._turnWatcher.value?.scanSoonFromTerminalData(t, e);
  }
  async openComposerForAction(t) {
    const e = this._activeTool;
    if (!e) return;
    const n = jwI(t);
    this._analyticsService.trackEvent("terminal.external_agent_action_selected", {
      tool: e,
      action: n
    });
    let i = !1,
      r = !1;
    try {
      const s = t === "secondOpinion" ? OwI : FwI,
        o = this._ctx.instance.resource,
        a = this._ctx.instance.title || "Terminal",
        l = await this._terminalService.getTerminalFilePathFromResource(o);
      i = l !== void 0;
      const c = xi(),
        u = `@${a}`,
        d = `terminal:${o.toString()}`,
        h = Ly(),
        p = {
          uri: o,
          text: a,
          uuid: c
        };
      h.terminalFiles = [p], h.mentions.terminalFiles = {
        [o.toString()]: [{
          uuid: c
        }]
      };
      const f = t === "secondOpinion" ? IwI(e, this._modelConfigService.getAvailableDefaultModels(), {
        isModelBlocked: _ => this._adminSettingsService.isModelBlocked(_)
      }) : void 0;
      r = f !== void 0;
      const g = await this._composerService.createComposer({
        openInNewTab: !0,
        focusMainInputBox: !0,
        unifiedMode: "chat",
        partialState: {
          text: `${u} ${s}`,
          richText: oxn({
            mentions: [{
              display: u,
              mentionName: a,
              typeaheadType: "terminal",
              uuid: c,
              storedKey: d,
              text: l ?? u
            }],
            format: "inline",
            baseText: s
          }),
          context: h
        }
      });
      if (!g) {
        this._trackComposerOpened(e, n, "no_result", {
          hasTerminalFilePath: i,
          selectedSecondOpinionModel: r
        });
        return;
      }
      f !== void 0 && this._modelConfigService.setModelConfigForComposer(g.weakHandle, xwI(f)), this._composerDataService.setLastFocusedComposerId(g.composerId), this._trackComposerOpened(e, n, "success", {
        hasTerminalFilePath: i,
        selectedSecondOpinionModel: r
      });
    } catch (s) {
      throw this._trackComposerOpened(e, n, "error", {
        hasTerminalFilePath: i,
        selectedSecondOpinionModel: r
      }), s;
    }
  }
  trackActionsDropdownOpened() {
    const t = this._activeTool;
    t && this._analyticsService.trackEvent("terminal.external_agent_actions_dropdown_opened", {
      tool: t
    });
  }
  _setUnread() {
    if (this._isViewedTerminal()) {
      this._clearUnread("viewed_terminal");
      return;
    }
    this._hasUnread || (this._trackAttentionChanged(!0, "waiting_for_user"), this._panelAttention.value = this._externalAgentAttentionService.showAttention()), this._hasUnread = !0, this._hasBlurredSinceUnread = !0, this._updateContributionState();
  }
  _clearUnreadOnInput() {
    if (this._terminalGroupService.activeInstance !== this._ctx.instance) return;
    const t = this._activeTool;
    if (t) {
      const e = !this._hasInteractiveTurnSinceRunStart;
      if (this._hasInteractiveTurnSinceRunStart = !0, this._hasStartedExternalAgentRun) {
        if (e || this._lastTurnState === "waitingForUser") {
          const n = Date.now();
          this._lastTurnState = "responding", this._turnWatcher.value?.beginInteractiveTurn(n);
        }
      } else {
        const n = Date.now();
        this._lastTurnState = "responding", this._beginExternalAgentRun(t, n, {
          hasInteractiveTurnSinceRunStart: !0
        });
      }
    }
    this._clearUnread("terminal_input");
  }
  _clearUnread(t) {
    this._hasUnread && this._trackAttentionChanged(!1, t), this._hasUnread = !1, this._hasBlurredSinceUnread = !1, this._panelAttention.clear(), this._updateContributionState();
  }
  _clearUnreadOnRefocus() {
    this._hasUnread && this._hasBlurredSinceUnread && this._isViewedTerminal() && this._clearUnread("viewed_terminal");
  }
  _markBlurredSinceUnread() {
    this._hasUnread && (this._hasBlurredSinceUnread = !0);
  }
  _isViewedTerminal() {
    return this._terminalGroupService.activeInstance === this._ctx.instance && this._ctx.instance.isVisible && this._ctx.instance.hasFocus;
  }
  _isEnabled() {
    return hwI(this._experimentService, {
      disableExposureLog: !1
    });
  }
  _setActiveTool(t, e) {
    if (this._activeTool === t) return;
    const n = this._activeTool ?? this._lastTool;
    t && (this._lastTool = t, this._lastTelemetryTool = t), this._activeTool = t, this._updateContributionState();
    const i = t ?? n;
    e && i && this._analyticsService.trackEvent("terminal.external_agent_icon_changed", {
      tool: i,
      visible: t !== void 0,
      isAgentTerminal: this._ctx.instance.shellLaunchConfig.isFeatureTerminal ?? !1,
      reason: e
    });
  }
  _updateContributionState() {
    const t = this._activeTool ?? (this._hasUnread ? this._lastTool : void 0);
    this._ctx.instance.setContributionState(vmt.ID, t ? {
      icon: EwI(t, this._themeService.getColorTheme().type),
      hasActions: this._activeTool !== void 0,
      hasAttention: this._hasUnread
    } : void 0);
  }
  _trackExternalAgentDetected(t) {
    this._analyticsService.trackEvent("terminal.external_agent_detected", {
      tool: t,
      isAgentTerminal: this._ctx.instance.shellLaunchConfig.isFeatureTerminal ?? !1
    });
  }
  _trackAttentionChanged(t, e) {
    const n = this._activeTool ?? this._lastTelemetryTool;
    n && this._analyticsService.trackEvent("terminal.external_agent_attention_changed", {
      tool: n,
      attention: t,
      reason: e
    });
  }
  _trackComposerOpened(t, e, n, i) {
    this._analyticsService.trackEvent("terminal.external_agent_composer_opened", {
      tool: t,
      action: e,
      result: n,
      hasTerminalFilePath: i.hasTerminalFilePath,
      selectedSecondOpinionModel: i.selectedSecondOpinionModel
    });
  }
};
vmt.ID = "terminal.externalAgentStatus", vmt = Ae([F(1, _n), F(2, Zr), F(3, Pr), F(4, yd), F(5, IV), F(6, uy), F(7, ep), F(8, no), F(9, Om), F(10, fb), F(11, Ul), F(12, qLb)], vmt);
function UwI(t) {
  switch (t) {
    case "idle":
      return "idle";
    case "responding":
      return "responding";
    case "waitingForUser":
      return "waiting_for_user";
    case "error":
      return "error";
  }
  return t;
}
function jwI(t) {
  switch (t) {
    case "ask":
      return "side_chat";
    case "secondOpinion":
      return "second_opinion";
  }
  return t;
}
function iOb(t) {
  return t?.getContribution(vmt.ID) ?? void 0;
}
async function rOb(t, e) {
  await iOb(t)?.openComposerForAction(e);
}
RX(vmt.ID, vmt), k_({
  id: "workbench.action.terminal.externalAgentActions",
  title: xt(10696, "External Agent Actions"),
  f1: !1,
  precondition: is.hasContributionActions,
  run: t => iOb(t.groupService.activeInstance)?.trackActionsDropdownOpened()
}), k_({
  id: "workbench.action.terminal.externalAgentSecondOpinion",
  title: xt(10697, "Second Opinion"),
  f1: !1,
  precondition: is.hasContributionActions,
  run: async t => rOb(t.groupService.activeInstance, "secondOpinion")
}), k_({
  id: "workbench.action.terminal.externalAgentAsk",
  title: xt(10698, "Side Chat"),
  f1: !1,
  precondition: is.hasContributionActions,
  run: async t => rOb(t.groupService.activeInstance, "ask")
}), Gi.appendMenuItem(nOb, {
  command: {
    id: "workbench.action.terminal.externalAgentAsk",
    title: xt(10699, "Side Chat")
  },
  group: "navigation",
  order: 0,
  when: is.hasContributionActions
}), Gi.appendMenuItem(nOb, {
  command: {
    id: "workbench.action.terminal.externalAgentSecondOpinion",
    title: xt(10700, "Second Opinion")
  },
  group: "navigation",
  order: 1,
  when: is.hasContributionActions
}), Gi.appendMenuItem(Nt.ViewTitle, {
  command: {
    id: "workbench.action.terminal.externalAgentActions",
    title: xt(10701, "External Agent Actions")
  },
  group: "navigation",
  order: -.5,
  when: ft.and(ft.equals("view", OA), is.hasContributionActions)
}), E(), sa(), PX(), E(), Ve(), qt(), Kg(), fs(), wr(), Sn(), za(), UC(), sh(), A2();
var DXi = class extends at {
  constructor(t, e, n, i, r, s) {
    if (super(), this._ctx = t, this._fileService = e, this._workspaceContextService = n, this._pathService = i, this._terminalLogService = r, this._cursorLocalTraceService = s, sOb(this._ctx.instance)) return;
    this._setTerminalsDirPromise(this._initializeTerminalsDir());
    const o = this._register(new BQm(() => void this._persistTerminalBuffer(), {
      debounceDelayMs: 500,
      maxFlushDelayMs: 3e3
    }));
    this._register(this._ctx.instance.onDisposed(() => this._cleanupPersistedTranscript())), this._register(On(() => this._cleanupPersistedTranscript())), this._register(sn.runAndSubscribe(this._ctx.instance.onData, () => o.trigger()));
  }
  _cleanupPersistedTranscript() {
    this._deleteTerminalFile();
  }
  async _getTerminalsDir() {
    return this._terminalsDirPromise ?? this._setTerminalsDirPromise(this._initializeTerminalsDir());
  }
  async _initializeTerminalsDir() {
    const t = await oOb(this._workspaceContextService, this._pathService);
    return await this._createTerminalsDir(t, "TerminalCursorFilePersistenceContribution#_initializeTerminalsDir"), t;
  }
  _setTerminalsDirPromise(t) {
    return this._terminalsDirPromise = t, t.catch(() => {
      this._terminalsDirPromise === t && (this._terminalsDirPromise = void 0);
    }), t;
  }
  async _createTerminalsDir(t, e) {
    try {
      this._terminalLogService.trace(`${e} createFolder`, t.toString()), await this._fileService.createFolder(t);
    } catch (n) {
      this._terminalLogService.trace(`${e} createFolder failed`, t.toString(), n);
    }
  }
  async _deleteTerminalFile() {
    const t = await this._getTerminalsDir(),
      e = st.joinPath(t, `${this._ctx.instance.instanceId}.txt`);
    return aOb(this._fileService, this._terminalLogService, e, "TerminalCursorFilePersistenceContribution#_deleteWorkspaceFile");
  }
  async _persistTerminalBuffer() {
    const t = this._ctx.instance;
    if (!t.xterm || t.isDisposed || sOb(t)) return;
    const e = `TerminalCursorFilePersistenceContribution._persistTerminalBuffer/${t.instanceId}`;
    this._cursorLocalTraceService.mark(e, "start");
    try {
      const n = {};
      t.processId !== void 0 && (n.pid = t.processId);
      try {
        this._cursorLocalTraceService.mark(e, "beforeAwait/getCwd"), n.cwd = await t.getCwd(), this._cursorLocalTraceService.mark(e, "afterAwait/getCwd");
      } catch (p) {
        this._terminalLogService.trace("TerminalCursorFilePersistenceContribution#_persistTerminalBuffer getCwd failed", t.instanceId, p);
      }
      if (t.isDisposed) return;
      const i = t.capabilities.get(2);
      if (i && (i.executingCommand && (n.active_command = i.executingCommand.trim()), i.commands && i.commands.length > 0)) {
        const p = i.commands[i.commands.length - 1];
        p.command && (n.last_command = p.command.trim()), p.exitCode !== void 0 && (n.last_exit_code = p.exitCode);
      }
      const r = t.xterm.cursorTranslateBufferToString(1e3, 1e4),
        s = !!n.active_command,
        o = !!n.last_command,
        a = r.length > 0;
      if (!(s || o || a)) {
        this._cursorLocalTraceService.mark(e, "beforeAwait/deleteTerminalFile"), await this._deleteTerminalFile(), this._cursorLocalTraceService.mark(e, "afterAwait/deleteTerminalFile");
        return;
      }
      const c = ["---"];
      for (const [p, f] of Object.entries(n)) if (f !== void 0) {
        const g = String(f);
        if (g.includes(`
`) || g.includes(":") || g.includes("#")) {
          c.push(`${p}: |`);
          for (const _ of g.split(`
`)) c.push(`  ${_}`);
        } else c.push(`${p}: ${g}`);
      }
      c.push("---", ""), this._cursorLocalTraceService.mark(e, "beforeAwait/getTerminalsDir");
      const u = await this._getTerminalsDir();
      if (this._cursorLocalTraceService.mark(e, "afterAwait/getTerminalsDir"), t.isDisposed) return;
      const d = st.joinPath(u, `${t.instanceId}.txt`),
        h = Ar.fromString(c.join(`
`) + r);
      if (this._terminalLogService.trace("TerminalCursorFilePersistenceContribution#_persistTerminalBuffer writeFile", d.toString(), `size=${h.byteLength}`), t.isDisposed) return;
      this._cursorLocalTraceService.mark(e, "beforeAwait/writeFile");
      try {
        await this._fileService.writeFile(d, h);
      } catch (p) {
        if (this._terminalLogService.trace("TerminalCursorFilePersistenceContribution#_persistTerminalBuffer writeFile failed, recreating terminals folder", d.toString(), p), await this._createTerminalsDir(u, "TerminalCursorFilePersistenceContribution#_persistTerminalBuffer.writeFileFailure"), t.isDisposed) return;
        await this._fileService.writeFile(d, h);
      }
      this._cursorLocalTraceService.mark(e, "afterAwait/writeFile"), this._cursorLocalTraceService.mark(e, "end"), this._cursorLocalTraceService.measure(e);
    } catch (n) {
      this._terminalLogService.error("Failed to persist terminal buffer", n);
    }
  }
};
DXi.ID = "terminalCursorFilePersistence", DXi = Ae([F(1, Vr), F(2, kr), F(3, yd), F(4, K4), F(5, vVc)], DXi);
function sOb(t) {
  const e = t.reconnectionProperties;
  return (e && e.data?.agentOwned === !0) === !0;
}
async function oOb(t, e) {
  const n = t.getWorkspace(),
    i = await SX(n, e);
  return NIf(i);
}
async function aOb(t, e, n, i) {
  try {
    return e.trace(`${i} deleting`, n.toString()), await t.del(n), !0;
  } catch (r) {
    return r instanceof vA && r.fileOperationResult === 1 || e.trace(`${i} failed`, n.toString(), r), !1;
  }
}
E(), Ve(), fs(), wr(), xv(), sh(), ao(), UC(), zo();
var NXi = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._fileService = t, this._workspaceContextService = e, this._terminalService = n, this._pathService = i, this._environmentService = r, this._terminalLogService = s, this._environmentService.isVmDaemonParallelProcess === !0 || this._cleanupOrphanedFiles();
  }
  async _getTerminalsDir() {
    return oOb(this._workspaceContextService, this._pathService);
  }
  async _readWorkspaceDir(t) {
    return $wI(this._fileService, this._terminalLogService, t, "TerminalCursorFilePersistenceCleanupContribution#_readWorkspaceDir");
  }
  async _deleteWorkspaceFile(t) {
    return aOb(this._fileService, this._terminalLogService, t, "TerminalCursorFilePersistenceCleanupContribution#_deleteWorkspaceFile");
  }
  async _cleanupOrphanedFiles() {
    const t = await this._getTerminalsDir(),
      e = await this._readWorkspaceDir(t);
    if (!e?.children) return;
    const n = new Set(this._terminalService.instances.map(i => i.instanceId));
    for (const i of e.children) {
      if (!i.isFile || !i.name.endsWith(".txt")) continue;
      const r = JCt(i.resource.path);
      (!r || !n.has(r.id)) && (this._terminalLogService.trace("TerminalCursorFilePersistenceCleanupContribution#_cleanupOrphanedFiles deleting orphan", i.resource.toString()), await this._deleteWorkspaceFile(i.resource));
    }
  }
};
NXi.ID = "terminalCursorFilePersistence.cleanup", NXi = Ae([F(0, Vr), F(1, kr), F(2, uy), F(3, yd), F(4, cs), F(5, K4)], NXi);
async function $wI(t, e, n, i) {
  try {
    return await t.resolve(n);
  } catch (r) {
    e.trace(`${i} failed`, n.toString(), r);
    return;
  }
}
RX(DXi.ID, DXi), Wo(NXi.ID, NXi, Ho.AfterRestored), E(), PX(), E(), Xn(), Ve(), Da(), rp();
var LXi = class extends at {
  constructor(t, e, n) {
    super(), this._ctx = t, this._metricsService = e, this._cursorLocalTraceService = n, this._sampleId = 0, this._sampleTimeout = this._register(new ZE()), this._register(On(() => this._dropSample())), this._register(this._ctx.instance.onDidInputData(i => this._onDidInputData(i))), this._register(this._ctx.instance.onWillData(i => this._onWillData(i))), this._register(this._ctx.instance.onDidData(i => this._onData(i)));
  }
  xtermReady(t) {
    this._register(t.raw.onData(e => this._onXtermData(e)));
  }
  _onXtermData(t) {
    if (!HwI(t)) return;
    const e = Math.random() < .02,
      n = this._cursorLocalTraceService.isEnabled();
    this._trackedSample || !e && !n || (this._trackedSample = {
      char: t,
      traceName: `TerminalCursorInputEchoLatencyContribution.sample/${this._ctx.instance.instanceId}/${this._sampleId++}`,
      shouldSubmitMetrics: e,
      tInputEvent: performance.now(),
      state: 0
    }, this._sampleTimeout.cancelAndSet(() => this._dropSample(), 5e3), this._cursorLocalTraceService.mark(this._trackedSample.traceName, "input_event"));
  }
  _onDidInputData(t) {
    const e = this._trackedSample;
    if (!(!e || e.state !== 0)) {
      if (t !== e.char) {
        this._dropSample();
        return;
      }
      e.tWriteResolved = performance.now(), e.state = 1, this._cursorLocalTraceService.mark(e.traceName, "write_resolved");
    }
  }
  _onWillData(t) {
    const e = this._trackedSample;
    if (!e || e.state !== 1 || e.tWriteResolved === void 0) return;
    const n = WwI(t);
    if (n !== void 0) {
      if (n !== e.char) {
        this._dropSample();
        return;
      }
      e.tEchoReceived = performance.now(), e.awaitingOnDataPayload = t, e.state = 2, this._cursorLocalTraceService.mark(e.traceName, "echo_received");
    }
  }
  _onData(t) {
    const e = this._trackedSample;
    if (!e || e.state !== 2 || e.awaitingOnDataPayload !== t || e.tWriteResolved === void 0 || e.tEchoReceived === void 0) return;
    const n = performance.now();
    this._cursorLocalTraceService.mark(e.traceName, "on_data_processed");
    const i = e.tWriteResolved - e.tInputEvent,
      r = e.tEchoReceived - e.tWriteResolved,
      s = n - e.tEchoReceived,
      o = n - e.tInputEvent;
    if (i < 0 || r < 0 || s < 0 || o < 0) {
      this._dropSample();
      return;
    }
    e.shouldSubmitMetrics && (this._emitPhase("1_input_event_to_write_resolved", i), this._emitPhase("2_write_resolved_to_echo_received", r), this._emitPhase("3_echo_received_to_on_data_processed", s), this._emitTotal(o)), this._cursorLocalTraceService.measure(e.traceName), this._sampleTimeout.cancel(), this._trackedSample = void 0;
  }
  _emitPhase(t, e) {
    this._metricsService.distribution({
      stat: "terminal.input_echo_latency.phase_ms",
      value: e,
      tags: {
        phase: t,
        shellType: this._ctx.instance.shellType ?? "unknown"
      }
    });
  }
  _emitTotal(t) {
    this._metricsService.distribution({
      stat: "terminal.input_echo_latency.total_ms",
      value: t,
      tags: {
        shellType: this._ctx.instance.shellType ?? "unknown"
      }
    });
  }
  _dropSample() {
    this._sampleTimeout.cancel(), this._trackedSample && this._cursorLocalTraceService.clearMarks(this._trackedSample.traceName), this._trackedSample = void 0;
  }
};
LXi.ID = "terminal.cursorInputEchoLatency", LXi = Ae([F(1, Mh), F(2, vVc)], LXi);
function HwI(t) {
  return t.length === 1 && AZc(t);
}
function WwI(t) {
  if (t.length === 1) return AZc(t) ? t : void 0;
  if (!t.includes("\x1B")) return;
  const e = kei(t);
  if (e.length === 1) return AZc(e) ? e : void 0;
}
function AZc(t) {
  const e = t.charCodeAt(0);
  return e >= 32 && e !== 127;
}
RX(LXi.ID, LXi), E(), Lt(), ur(), Sn(), ss(), xv(), ug(), fs(), sDe(), ds(), Yi(), ho(), If(), Vi(), sa(), Ve(), Ri(), Gl(), To(), E(), kt();
var GwI = Qn("externalTerminal"),
  qwI = "Terminal.app";
UC(), g2(), $o(), Nd();
var lOb = "openInTerminal",
  cOb = "openInIntegratedTerminal";
function uOb(t, e) {
  us.registerCommand({
    id: t,
    handler: async (n, i) => {
      const r = n.get(fi),
        s = n.get(Vr),
        o = n.get(uy),
        a = n.get(Fh),
        l = n.get(IV);
      let c;
      try {
        c = n.get(GwI);
      } catch {}
      const u = iut(i, n.get(pp), n.get(mr), n.get(wa), n.get(xR));
      return s.resolveAll(u.map(d => ({
        resource: d
      }))).then(async d => {
        const h = r.getValue(),
          p = a.getConnection() || e === "integrated",
          f = Tk(d.filter(g => g.success));
        if (p) {
          const g = {},
            _ = f.map(({
              stat: b
            }) => {
              const y = b.resource;
              return b.isDirectory ? y : st.from({
                scheme: y.scheme,
                authority: y.authority,
                fragment: y.fragment,
                query: y.query,
                path: m4(y.path)
              });
            });
          for (const b of _) {
            if (g[b.path]) return;
            g[b.path] = !0;
            const y = await o.createTerminal({
              config: {
                cwd: b
              }
            });
            y && y.target !== Jb.Editor && (u.length === 1 || !i || b.path === i.path || b.path === m4(i.path)) && (o.setActiveInstance(y), l.showPanel(!0));
          }
        } else c && Tk(f.map(({
          stat: g
        }) => g.isDirectory ? g.resource.fsPath : m4(g.resource.fsPath))).forEach(g => {
          c.openTerminal(h.terminal.external, g);
        });
      });
    }
  });
}
uOb(lOb, "external"), uOb(cOb, "integrated");
var RZc = class extends at {
  constructor(t) {
    super(), this._configurationService = t;
    const e = ft.and(Ih.Scheme.isEqualTo(Mt.file), ft.or(ft.equals("config.terminal.explorerKind", "integrated"), ft.equals("config.terminal.explorerKind", "both"))),
      n = ft.and(Ih.Scheme.isEqualTo(Mt.file), ft.or(ft.equals("config.terminal.explorerKind", "external"), ft.equals("config.terminal.explorerKind", "both")));
    this._openInIntegratedTerminalMenuItem = {
      group: "navigation",
      order: 30,
      command: {
        id: cOb,
        title: D(6920, null)
      },
      when: ft.or(e, Ih.Scheme.isEqualTo(Mt.vscodeRemote))
    }, this._openInTerminalMenuItem = {
      group: "navigation",
      order: 31,
      command: {
        id: lOb,
        title: D(6921, null)
      },
      when: n
    }, Gi.appendMenuItem(Nt.ExplorerContext, this._openInTerminalMenuItem), Gi.appendMenuItem(Nt.ExplorerContext, this._openInIntegratedTerminalMenuItem), this._register(this._configurationService.onDidChangeConfiguration(i => {
      (i.affectsConfiguration("terminal.explorerKind") || i.affectsConfiguration("terminal.external")) && this._refreshOpenInTerminalMenuItemTitle();
    })), this._refreshOpenInTerminalMenuItemTitle();
  }
  isWindows() {
    const t = this._configurationService.getValue().terminal;
    if (La && t.external?.windowsExec) {
      const e = Yu(t.external.windowsExec);
      if (e === "wt" || e === "wt.exe") return !0;
    }
    return !1;
  }
  _refreshOpenInTerminalMenuItemTitle() {
    this.isWindows() && (this._openInTerminalMenuItem.command.title = D(6922, null));
  }
};
RZc = Ae([F(0, fi)], RZc), Ui.as(gf.Workbench).registerWorkbenchContribution(RZc, 3), E(), Ve(), sa(), To(), bd(), ur(), Lt(), wr(), id(), Xn(), Rr(), Ri(), _d(), ao(), au(), ba();