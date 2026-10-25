var N3m = 750,
  zxk = 1024 * 1024,
  Kxk = 0,
  Yxk = class {
    constructor() {
      this._claims = new Map();
    }
    claim(e, t) {
      const n = e.toString(),
        i = this._claims.get(n);
      return i && i !== t ? !1 : (this._claims.set(n, t), !0);
    }
    release(e, t) {
      const n = e.toString();
      this._claims.get(n) === t && this._claims.delete(n);
    }
    claimedResourceKeysForOtherOwners(e) {
      const t = new Set();
      for (const [n, i] of this._claims) i !== e && t.add(n);
      return t;
    }
  },
  Xxk = new Yxk(),
  cDa = class extends Ee {
    constructor(e, t) {
      super(), this._fileService = e, this._logService = t, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._bindingOwnerId = `externalAgentTurnWatcher:${++Kxk}`, this._bindingRegistry = Xxk, this._watcherStore = this._register(new We()), this._watchedDirs = new Set(), this._scanScheduler = this._register(new sc(() => {
        this._scanAndUpdate();
      }, N3m)), this._terminalDataScanScheduler = this._register(new sc(() => {
        this._scanAndUpdate();
      }, N3m)), this._runId = 0, this._runStartedAt = 0, this._knownTranscriptResourceKeys = new Set(), this._state = "idle", this._isScanning = !1, this._scanAgain = !1, this._register(en(() => this._releaseBoundTranscript()));
    }
    beginRun(e) {
      e.runId < this._runId || (this._releaseBoundTranscript(), this._runId = e.runId, this._provider = e.provider, this._userHome = e.userHome, this._cwd = e.cwd, this._runStartedAt = e.runStartedAt ?? Date.now(), this._knownTranscriptResourceKeys.clear(), this._rebindExcludedResourceKeys = void 0, this._stateMarker = void 0, this._ignoredWaitingForUserMarker = void 0, this._watcherStore.clear(), this._watchedDirs.clear(), this._watchRoots(), this._setState("responding", void 0, void 0), this._scanScheduler.schedule(0));
    }
    beginInteractiveTurn(e) {
      !this._provider || !this._userHome || (this._runStartedAt = e, this._ignoredWaitingForUserMarker = this._state === "waitingForUser" ? this._stateMarker : void 0, this._setState("responding", this._boundTranscript, void 0), this._boundTranscript && this._provider.allowTranscriptRebinding ? this._rebindExcludedResourceKeys = new Set(this._knownTranscriptResourceKeys) : this._rebindExcludedResourceKeys = void 0, (!this._boundTranscript || this._rebindExcludedResourceKeys) && this._scanScheduler.schedule(0));
    }
    scanSoonFromTerminalData(e, t) {
      this._boundTranscript || !(this._provider && (this._state === "responding" || this._state === "waitingForUser")) || this._terminalDataScanScheduler.schedule();
    }
    _watchRoots() {
      if (!(!this._provider || !this._userHome)) for (const e of this._provider.watchRoots({
        userHome: this._userHome,
        cwd: this._cwd
      })) this._watchDirectory(e);
    }
    _watchDirectory(e) {
      const t = e.toString();
      if (!this._watchedDirs.has(t)) {
        this._watchedDirs.add(t);
        try {
          const n = this._fileService.createWatcher(e, {
            recursive: !1,
            excludes: [],
            filter: 14
          });
          this._watcherStore.add(n), this._watcherStore.add(n.onDidChange(i => {
            if (this._boundTranscript) {
              const r = i.affects(this._boundTranscript, 1, 0, 2),
                s = !!this._rebindExcludedResourceKeys && i.affects(e, 1);
              (r || s) && this._scanScheduler.schedule();
              return;
            }
            i.affects(e, 1, 0, 2) && this._scanScheduler.schedule();
          }));
        } catch (n) {
          this._logService.debug("[ExternalAgentTurnWatcher] Failed to watch external agent transcript directory", O3m(n));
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
      const e = this._provider,
        t = this._userHome,
        n = this._runId;
      if (!e || !t || this._runStartedAt === 0) return;
      const i = await e.findCandidates({
        userHome: t,
        cwd: this._cwd,
        fileService: this._fileService,
        watchDirectory: s => this._watchDirectory(s)
      });
      if (!this._isCurrentScan(n, e)) return;
      const r = this._resolveTranscriptToParse(i);
      if (this._knownTranscriptResourceKeys = new Set(i.map(s => s.resource.toString())), !!r) {
        this._boundTranscript = r.resource, this._watchDirectory(r.resource);
        try {
          const s = await this._readTranscriptTail(r);
          if (!this._isCurrentScan(n, e)) return;
          const o = e.parse(s);
          if (o.state === "waitingForUser" && o.marker !== void 0 && o.marker === this._ignoredWaitingForUserMarker) return;
          o.marker !== this._ignoredWaitingForUserMarker && (this._ignoredWaitingForUserMarker = void 0), this._setState(o.state, r.resource, o.marker);
        } catch (s) {
          this._logService.debug("[ExternalAgentTurnWatcher] Failed to read external agent transcript", O3m(s));
        }
      }
    }
    async _readTranscriptTail(e) {
      const t = Math.min(e.size, zxk),
        n = Math.max(0, e.size - t),
        r = (await this._fileService.readFile(e.resource, {
          position: n,
          length: t
        })).value.toString();
      if (n === 0) return r;
      const s = r.indexOf(`
`);
      return s === -1 ? "" : r.slice(s + 1);
    }
    _isCurrentScan(e, t) {
      return e === this._runId && t === this._provider;
    }
    _resolveTranscriptToParse(e) {
      const t = this._bindingRegistry.claimedResourceKeysForOtherOwners(this._bindingOwnerId);
      if (this._boundTranscript) {
        const s = this._boundTranscript.toString(),
          o = e.find(a => a.resource.toString() === s);
        if (this._rebindExcludedResourceKeys) {
          const a = L3m(e.filter(c => {
            const l = c.resource.toString();
            return l !== s && !this._rebindExcludedResourceKeys?.has(l);
          }), this._runStartedAt, 2e3, t, this._provider?.selectionOptions);
          if (a && this._bindingRegistry.claim(a.resource, this._bindingOwnerId)) return this._releaseBoundTranscript(), this._boundTranscript = a.resource, this._rebindExcludedResourceKeys = void 0, a;
        }
        if (o) return o;
        this._releaseBoundTranscript();
      }
      const n = this._rebindExcludedResourceKeys ? e.filter(s => !this._rebindExcludedResourceKeys?.has(s.resource.toString())) : e,
        i = L3m(n, this._runStartedAt, 2e3, t, this._provider?.selectionOptions);
      if (!(!i || !this._bindingRegistry.claim(i.resource, this._bindingOwnerId))) return this._boundTranscript = i.resource, this._rebindExcludedResourceKeys = void 0, i;
    }
    _releaseBoundTranscript() {
      this._boundTranscript && (this._bindingRegistry.release(this._boundTranscript, this._bindingOwnerId), this._boundTranscript = void 0);
    }
    _setState(e, t, n) {
      if (this._state === e && this._boundTranscript?.toString() === t?.toString() && this._stateMarker === n) return;
      this._state = e, this._stateMarker = n;
      const i = this._provider;
      i && this._onDidChangeState.fire({
        tool: i.tool,
        state: e,
        transcript: t
      });
    }
  };
cDa = re([C(0, Mi), C(1, Gn)], cDa);
function O3m(e) {
  return e instanceof Error ? e.name : typeof e;
}
us();
var F3m = Le.for("TerminalExternalAgentActions"),
  Zxk = "Please review the proposed changes and the attached conversation. Stress test the edits against the intent of the conversation, prioritizing contradictions and correct technical approach.",
  Qxk = "I have a question about this session: ";
function Jxk(e, t) {
  return e.trim() === t;
}
var Cje = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this._ctx = e, this._instantiationService = t, this._analyticsService = n, this._experimentService = i, this._pathService = r, this._terminalGroupService = s, this._terminalService = o, this._composerService = a, this._composerDataService = c, this._modelConfigService = l, this._adminSettingsService = u, this._themeService = h, this._externalAgentAttentionService = p, this._commandDetectionListeners = this._register(new We()), this._turnWatcher = this._register(new on()), this._turnWatcherStateListener = this._register(new on()), this._panelAttention = this._register(new on()), this._hasUnread = !1, this._hasBlurredSinceUnread = !1, this._hasInteractiveTurnSinceRunStart = !1, this._hasStartedExternalAgentRun = !1, this._externalAgentRunId = 0, this._lastTurnState = "idle";
    const g = oIk(this._ctx.instance);
    g && this._register(g.registerSuppressionProvider(Cje.ID, () => this._activeTool !== void 0 || this._hasUnread)), this._register(this._ctx.instance.onDidFocus(() => this._clearUnreadOnRefocus())), this._register(this._ctx.instance.onDidBlur(() => this._markBlurredSinceUnread())), this._register(this._ctx.instance.onDidInputData(() => this._clearUnreadOnInput())), this._register(this._ctx.instance.onDidData(f => this._handleTerminalOutputData(f.length, "onData"))), this._register(this._ctx.instance.onLineData(f => this._handleTerminalOutputData(f.length, "onLineData"))), this._register(this._themeService.onDidColorThemeChange(() => this._updateContributionState())), this._register(en(() => {
      this._clearUnread("disposed"), this._ctx.instance.setContributionState(Cje.ID, void 0);
    })), this._setupCommandDetectionListener();
  }
  _setupCommandDetectionListener() {
    const e = this._ctx.instance.capabilities.get(2);
    e && this._attachCommandDetection(e), this._register(this._ctx.instance.capabilities.onDidAddCapability(t => {
      t.id === 2 && this._attachCommandDetection(t.capability);
    }));
  }
  _attachCommandDetection(e) {
    this._commandDetectionListeners.clear(), this._commandDetectionListeners.add(e.onCommandExecuted(t => {
      const n = t.command?.trim();
      if (!n) return;
      const i = Txk(n);
      for (const a of i) this._analyticsService.trackEvent("terminal.cli_tool_executed", {
        tool: a,
        isAgentTerminal: this._ctx.instance.shellLaunchConfig.isFeatureTerminal ?? !1
      });
      for (const a of i.filter(Cxk)) this._trackExternalAgentDetected(a);
      const r = i.find($xk);
      if (!r) {
        this._setActiveTool(void 0);
        return;
      }
      if (!this._isEnabled()) {
        this._setActiveTool(void 0);
        return;
      }
      const o = Jxk(n, r);
      this._setActiveTool(r, "command_detected"), this._externalAgentRunId++, this._hasStartedExternalAgentRun = !1, this._hasInteractiveTurnSinceRunStart = !1, this._lastTurnState = "idle", this._lastTelemetryTool = r, this._turnWatcherStateListener.clear(), this._turnWatcher.clear(), this._clearUnread("state_cleared"), !o && this._beginExternalAgentRun(r, Date.now(), {
        hasInteractiveTurnSinceRunStart: !0
      });
    })), this._commandDetectionListeners.add(e.onCommandFinished(() => {
      this._setActiveTool(void 0, "command_finished");
    }));
  }
  async _beginExternalAgentRun(e, t, n) {
    this._hasStartedExternalAgentRun = !0, this._lastTelemetryTool = e;
    const i = ++this._externalAgentRunId,
      r = await this._pathService.userHome();
    if (i !== this._externalAgentRunId) return;
    this._hasInteractiveTurnSinceRunStart = n?.hasInteractiveTurnSinceRunStart ?? !1;
    let s = this._turnWatcher.value;
    s || (s = this._instantiationService.createInstance(cDa), this._turnWatcher.value = s, this._turnWatcherStateListener.value = s.onDidChangeState(a => this._handleTurnState(a)));
    const o = this._ctx.instance.cwd ?? this._ctx.instance.initialCwd;
    s.beginRun({
      provider: dAr(e).transcriptProvider,
      userHome: r,
      cwd: o,
      runStartedAt: t,
      runId: i
    });
  }
  _handleTurnState(e) {
    this._lastTelemetryTool = e.tool, this._analyticsService.trackEvent("terminal.external_agent_status_changed", {
      tool: e.tool,
      state: eAk(e.state),
      hasTranscript: e.transcript !== void 0
    });
    const t = e.state;
    switch (this._lastTurnState = t, t) {
      case "waitingForUser":
        if (dAr(e.tool).transcriptProvider.suppressInitialWaitingForUserUntilInput && !this._hasInteractiveTurnSinceRunStart) {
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
  _handleTerminalOutputData(e, t) {
    this._turnWatcher.value?.scanSoonFromTerminalData(e, t);
  }
  async openComposerForAction(e) {
    const t = this._activeTool;
    if (!t) return;
    const n = tAk(e);
    this._analyticsService.trackEvent("terminal.external_agent_action_selected", {
      tool: t,
      action: n
    });
    let i = !1,
      r = !1;
    try {
      const s = e === "secondOpinion" ? Zxk : Qxk,
        o = this._ctx.instance.resource,
        a = this._ctx.instance.title || "Terminal",
        c = await this._terminalService.getTerminalFilePathFromResource(o);
      i = c !== void 0;
      const l = zn(),
        u = `@${a}`,
        h = `terminal:${o.toString()}`,
        p = zS(),
        g = {
          uri: o,
          text: a,
          uuid: l
        };
      p.terminalFiles = [g], p.mentions.terminalFiles = {
        [o.toString()]: [{
          uuid: l
        }]
      };
      const f = e === "secondOpinion" ? Wxk(t, this._modelConfigService.getAvailableDefaultModels(), {
        isModelBlocked: b => this._adminSettingsService.isModelBlocked(b)
      }) : void 0;
      r = f !== void 0;
      const v = await this._composerService.createComposer({
        openInNewTab: !0,
        focusMainInputBox: !0,
        unifiedMode: "chat",
        partialState: {
          text: `${u} ${s}`,
          richText: rVt({
            mentions: [{
              display: u,
              mentionName: a,
              typeaheadType: "terminal",
              uuid: l,
              storedKey: h,
              text: c ?? u
            }],
            format: "inline",
            baseText: s
          }),
          context: p
        }
      });
      if (!v) {
        this._trackComposerOpened(t, n, "no_result", {
          hasTerminalFilePath: i,
          selectedSecondOpinionModel: r
        });
        return;
      }
      f !== void 0 && this._modelConfigService.setModelConfigForComposer(v.weakHandle, Gxk(f)), this._composerDataService.setLastFocusedComposerId(v.composerId), this._trackComposerOpened(t, n, "success", {
        hasTerminalFilePath: i,
        selectedSecondOpinionModel: r
      });
    } catch (s) {
      throw this._trackComposerOpened(t, n, "error", {
        hasTerminalFilePath: i,
        selectedSecondOpinionModel: r
      }), s;
    }
  }
  trackActionsDropdownOpened() {
    const e = this._activeTool;
    e && this._analyticsService.trackEvent("terminal.external_agent_actions_dropdown_opened", {
      tool: e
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
    const e = this._activeTool;
    if (e) {
      const t = !this._hasInteractiveTurnSinceRunStart;
      if (this._hasInteractiveTurnSinceRunStart = !0, this._hasStartedExternalAgentRun) {
        if (t || this._lastTurnState === "waitingForUser") {
          const n = Date.now();
          this._lastTurnState = "responding", this._turnWatcher.value?.beginInteractiveTurn(n);
        }
      } else {
        const n = Date.now();
        this._lastTurnState = "responding", this._beginExternalAgentRun(e, n, {
          hasInteractiveTurnSinceRunStart: !0
        });
      }
    }
    this._clearUnread("terminal_input");
  }
  _clearUnread(e) {
    this._hasUnread && this._trackAttentionChanged(!1, e), this._hasUnread = !1, this._hasBlurredSinceUnread = !1, this._panelAttention.clear(), this._updateContributionState();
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
    return Ixk(this._experimentService, {
      disableExposureLog: !1
    });
  }
  _setActiveTool(e, t) {
    if (this._activeTool === e) return;
    const n = this._activeTool ?? this._lastTool;
    e && (this._lastTool = e, this._lastTelemetryTool = e), this._activeTool = e, this._updateContributionState();
    const i = e ?? n;
    t && i && this._analyticsService.trackEvent("terminal.external_agent_icon_changed", {
      tool: i,
      visible: e !== void 0,
      isAgentTerminal: this._ctx.instance.shellLaunchConfig.isFeatureTerminal ?? !1,
      reason: t
    });
  }
  _updateContributionState() {
    const e = this._activeTool ?? (this._hasUnread ? this._lastTool : void 0);
    this._ctx.instance.setContributionState(Cje.ID, e ? {
      icon: Hxk(e, this._themeService.getColorTheme().type),
      hasActions: this._activeTool !== void 0,
      hasAttention: this._hasUnread
    } : void 0);
  }
  _trackExternalAgentDetected(e) {
    this._analyticsService.trackEvent("terminal.external_agent_detected", {
      tool: e,
      isAgentTerminal: this._ctx.instance.shellLaunchConfig.isFeatureTerminal ?? !1
    });
  }
  _trackAttentionChanged(e, t) {
    const n = this._activeTool ?? this._lastTelemetryTool;
    n && this._analyticsService.trackEvent("terminal.external_agent_attention_changed", {
      tool: n,
      attention: e,
      reason: t
    });
  }
  _trackComposerOpened(e, t, n, i) {
    this._analyticsService.trackEvent("terminal.external_agent_composer_opened", {
      tool: e,
      action: t,
      result: n,
      hasTerminalFilePath: i.hasTerminalFilePath,
      selectedSecondOpinionModel: i.selectedSecondOpinionModel
    });
  }
};
Cje.ID = "terminal.externalAgentStatus", Cje = re([C(1, wt), C(2, Yo), C(3, zr), C(4, ql), C(5, rP), C(6, Af), C(7, Hh), C(8, Qs), C(9, Jy), C(10, kw), C(11, Gr), C(12, E3m)], Cje);
function eAk(e) {
  switch (e) {
    case "idle":
      return "idle";
    case "responding":
      return "responding";
    case "waitingForUser":
      return "waiting_for_user";
    case "error":
      return "error";
  }
  return e;
}
function tAk(e) {
  switch (e) {
    case "ask":
      return "side_chat";
    case "secondOpinion":
      return "second_opinion";
  }
  return e;
}
function B3m(e) {
  return e?.getContribution(Cje.ID) ?? void 0;
}
async function U3m(e, t) {
  await B3m(e)?.openComposerForAction(t);
}
T4(Cje.ID, Cje), Yg({
  id: "workbench.action.terminal.externalAgentActions",
  title: De(10696, "External Agent Actions"),
  f1: !1,
  precondition: Or.hasContributionActions,
  run: e => B3m(e.groupService.activeInstance)?.trackActionsDropdownOpened()
}), Yg({
  id: "workbench.action.terminal.externalAgentSecondOpinion",
  title: De(10697, "Second Opinion"),
  f1: !1,
  precondition: Or.hasContributionActions,
  run: async e => U3m(e.groupService.activeInstance, "secondOpinion")
}), Yg({
  id: "workbench.action.terminal.externalAgentAsk",
  title: De(10698, "Side Chat"),
  f1: !1,
  precondition: Or.hasContributionActions,
  run: async e => U3m(e.groupService.activeInstance, "ask")
}), Fn.appendMenuItem(F3m, {
  command: {
    id: "workbench.action.terminal.externalAgentAsk",
    title: De(10699, "Side Chat")
  },
  group: "navigation",
  order: 0,
  when: Or.hasContributionActions
}), Fn.appendMenuItem(F3m, {
  command: {
    id: "workbench.action.terminal.externalAgentSecondOpinion",
    title: De(10700, "Second Opinion")
  },
  group: "navigation",
  order: 1,
  when: Or.hasContributionActions
}), Fn.appendMenuItem(Le.ViewTitle, {
  command: {
    id: "workbench.action.terminal.externalAgentActions",
    title: De(10701, "External Agent Actions")
  },
  group: "navigation",
  order: -.5,
  when: he.and(he.equals("view", O1), Or.hasContributionActions)
}), I(), ms(), E4(), I(), we(), Ct(), Ov(), Wi(), di(), Qt(), Fo(), Tw(), Tu(), UR();
var HQn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    if (super(), this._ctx = e, this._fileService = t, this._workspaceContextService = n, this._pathService = i, this._terminalLogService = r, this._cursorLocalTraceService = s, $3m(this._ctx.instance)) return;
    this._setTerminalsDirPromise(this._initializeTerminalsDir());
    const o = this._register(new rth(() => void this._persistTerminalBuffer(), {
      debounceDelayMs: 500,
      maxFlushDelayMs: 3e3
    }));
    this._register(this._ctx.instance.onDisposed(() => this._cleanupPersistedTranscript())), this._register(en(() => this._cleanupPersistedTranscript())), this._register(It.runAndSubscribe(this._ctx.instance.onData, () => o.trigger()));
  }
  _cleanupPersistedTranscript() {
    this._deleteTerminalFile();
  }
  async _getTerminalsDir() {
    return this._terminalsDirPromise ?? this._setTerminalsDirPromise(this._initializeTerminalsDir());
  }
  async _initializeTerminalsDir() {
    const e = await H3m(this._workspaceContextService, this._pathService);
    return await this._createTerminalsDir(e, "TerminalCursorFilePersistenceContribution#_initializeTerminalsDir"), e;
  }
  _setTerminalsDirPromise(e) {
    return this._terminalsDirPromise = e, e.catch(() => {
      this._terminalsDirPromise === e && (this._terminalsDirPromise = void 0);
    }), e;
  }
  async _createTerminalsDir(e, t) {
    try {
      this._terminalLogService.trace(`${t} createFolder`, e.toString()), await this._fileService.createFolder(e);
    } catch (n) {
      this._terminalLogService.trace(`${t} createFolder failed`, e.toString(), n);
    }
  }
  async _deleteTerminalFile() {
    const e = await this._getTerminalsDir(),
      t = Ae.joinPath(e, `${this._ctx.instance.instanceId}.txt`);
    return W3m(this._fileService, this._terminalLogService, t, "TerminalCursorFilePersistenceContribution#_deleteWorkspaceFile");
  }
  async _persistTerminalBuffer() {
    const e = this._ctx.instance;
    if (!e.xterm || e.isDisposed || $3m(e)) return;
    const t = `TerminalCursorFilePersistenceContribution._persistTerminalBuffer/${e.instanceId}`;
    this._cursorLocalTraceService.mark(t, "start");
    try {
      const n = {};
      e.processId !== void 0 && (n.pid = e.processId);
      try {
        this._cursorLocalTraceService.mark(t, "beforeAwait/getCwd"), n.cwd = await e.getCwd(), this._cursorLocalTraceService.mark(t, "afterAwait/getCwd");
      } catch (g) {
        this._terminalLogService.trace("TerminalCursorFilePersistenceContribution#_persistTerminalBuffer getCwd failed", e.instanceId, g);
      }
      if (e.isDisposed) return;
      const i = e.capabilities.get(2);
      if (i && (i.executingCommand && (n.active_command = i.executingCommand.trim()), i.commands && i.commands.length > 0)) {
        const g = i.commands[i.commands.length - 1];
        g.command && (n.last_command = g.command.trim()), g.exitCode !== void 0 && (n.last_exit_code = g.exitCode);
      }
      const r = e.xterm.cursorTranslateBufferToString(1e3, 1e4),
        s = !!n.active_command,
        o = !!n.last_command,
        a = r.length > 0;
      if (!(s || o || a)) {
        this._cursorLocalTraceService.mark(t, "beforeAwait/deleteTerminalFile"), await this._deleteTerminalFile(), this._cursorLocalTraceService.mark(t, "afterAwait/deleteTerminalFile");
        return;
      }
      const l = ["---"];
      for (const [g, f] of Object.entries(n)) if (f !== void 0) {
        const v = String(f);
        if (v.includes(`
`) || v.includes(":") || v.includes("#")) {
          l.push(`${g}: |`);
          for (const b of v.split(`
`)) l.push(`  ${b}`);
        } else l.push(`${g}: ${v}`);
      }
      l.push("---", ""), this._cursorLocalTraceService.mark(t, "beforeAwait/getTerminalsDir");
      const u = await this._getTerminalsDir();
      if (this._cursorLocalTraceService.mark(t, "afterAwait/getTerminalsDir"), e.isDisposed) return;
      const h = Ae.joinPath(u, `${e.instanceId}.txt`),
        p = Ai.fromString(l.join(`
`) + r);
      if (this._terminalLogService.trace("TerminalCursorFilePersistenceContribution#_persistTerminalBuffer writeFile", h.toString(), `size=${p.byteLength}`), e.isDisposed) return;
      this._cursorLocalTraceService.mark(t, "beforeAwait/writeFile");
      try {
        await this._fileService.writeFile(h, p);
      } catch (g) {
        if (this._terminalLogService.trace("TerminalCursorFilePersistenceContribution#_persistTerminalBuffer writeFile failed, recreating terminals folder", h.toString(), g), await this._createTerminalsDir(u, "TerminalCursorFilePersistenceContribution#_persistTerminalBuffer.writeFileFailure"), e.isDisposed) return;
        await this._fileService.writeFile(h, p);
      }
      this._cursorLocalTraceService.mark(t, "afterAwait/writeFile"), this._cursorLocalTraceService.mark(t, "end"), this._cursorLocalTraceService.measure(t);
    } catch (n) {
      this._terminalLogService.error("Failed to persist terminal buffer", n);
    }
  }
};
HQn.ID = "terminalCursorFilePersistence", HQn = re([C(1, Mi), C(2, ei), C(3, ql), C(4, FN), C(5, eya)], HQn);
function $3m(e) {
  const t = e.reconnectionProperties;
  return (t && t.data?.agentOwned === !0) === !0;
}
async function H3m(e, t) {
  const n = e.getWorkspace(),
    i = await mH(n, t);
  return BPh(i);
}
async function W3m(e, t, n, i) {
  try {
    return t.trace(`${i} deleting`, n.toString()), await e.del(n), !0;
  } catch (r) {
    return r instanceof qT && r.fileOperationResult === 1 || t.trace(`${i} failed`, n.toString(), r), !1;
  }
}
I(), we(), Wi(), di(), rg(), Tu(), jr(), Tw(), Il();
var WQn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._fileService = e, this._workspaceContextService = t, this._terminalService = n, this._pathService = i, this._environmentService = r, this._terminalLogService = s, this._environmentService.isVmDaemonParallelProcess === !0 || this._cleanupOrphanedFiles();
  }
  async _getTerminalsDir() {
    return H3m(this._workspaceContextService, this._pathService);
  }
  async _readWorkspaceDir(e) {
    return nAk(this._fileService, this._terminalLogService, e, "TerminalCursorFilePersistenceCleanupContribution#_readWorkspaceDir");
  }
  async _deleteWorkspaceFile(e) {
    return W3m(this._fileService, this._terminalLogService, e, "TerminalCursorFilePersistenceCleanupContribution#_deleteWorkspaceFile");
  }
  async _cleanupOrphanedFiles() {
    const e = await this._getTerminalsDir(),
      t = await this._readWorkspaceDir(e);
    if (!t?.children) return;
    const n = new Set(this._terminalService.instances.map(i => i.instanceId));
    for (const i of t.children) {
      if (!i.isFile || !i.name.endsWith(".txt")) continue;
      const r = Wtt(i.resource.path);
      (!r || !n.has(r.id)) && (this._terminalLogService.trace("TerminalCursorFilePersistenceCleanupContribution#_cleanupOrphanedFiles deleting orphan", i.resource.toString()), await this._deleteWorkspaceFile(i.resource));
    }
  }
};
WQn.ID = "terminalCursorFilePersistence.cleanup", WQn = re([C(0, Mi), C(1, ei), C(2, Af), C(3, ql), C(4, nr), C(5, FN)], WQn);
async function nAk(e, t, n, i) {
  try {
    return await e.resolve(n);
  } catch (r) {
    t.trace(`${i} failed`, n.toString(), r);
    return;
  }
}
T4(HQn.ID, HQn), ls(WQn.ID, WQn, ds.AfterRestored), I(), E4(), I(), gn(), we(), Ls(), Tp();
var GQn = class extends Ee {
  constructor(e, t, n) {
    super(), this._ctx = e, this._metricsService = t, this._cursorLocalTraceService = n, this._sampleId = 0, this._sampleTimeout = this._register(new IE()), this._register(en(() => this._dropSample())), this._register(this._ctx.instance.onDidInputData(i => this._onDidInputData(i))), this._register(this._ctx.instance.onWillData(i => this._onWillData(i))), this._register(this._ctx.instance.onDidData(i => this._onData(i)));
  }
  xtermReady(e) {
    this._register(e.raw.onData(t => this._onXtermData(t)));
  }
  _onXtermData(e) {
    if (!iAk(e)) return;
    const t = Math.random() < .02,
      n = this._cursorLocalTraceService.isEnabled();
    this._trackedSample || !t && !n || (this._trackedSample = {
      char: e,
      traceName: `TerminalCursorInputEchoLatencyContribution.sample/${this._ctx.instance.instanceId}/${this._sampleId++}`,
      shouldSubmitMetrics: t,
      tInputEvent: performance.now(),
      state: 0
    }, this._sampleTimeout.cancelAndSet(() => this._dropSample(), 5e3), this._cursorLocalTraceService.mark(this._trackedSample.traceName, "input_event"));
  }
  _onDidInputData(e) {
    const t = this._trackedSample;
    if (!(!t || t.state !== 0)) {
      if (e !== t.char) {
        this._dropSample();
        return;
      }
      t.tWriteResolved = performance.now(), t.state = 1, this._cursorLocalTraceService.mark(t.traceName, "write_resolved");
    }
  }
  _onWillData(e) {
    const t = this._trackedSample;
    if (!t || t.state !== 1 || t.tWriteResolved === void 0) return;
    const n = rAk(e);
    if (n !== void 0) {
      if (n !== t.char) {
        this._dropSample();
        return;
      }
      t.tEchoReceived = performance.now(), t.awaitingOnDataPayload = e, t.state = 2, this._cursorLocalTraceService.mark(t.traceName, "echo_received");
    }
  }
  _onData(e) {
    const t = this._trackedSample;
    if (!t || t.state !== 2 || t.awaitingOnDataPayload !== e || t.tWriteResolved === void 0 || t.tEchoReceived === void 0) return;
    const n = performance.now();
    this._cursorLocalTraceService.mark(t.traceName, "on_data_processed");
    const i = t.tWriteResolved - t.tInputEvent,
      r = t.tEchoReceived - t.tWriteResolved,
      s = n - t.tEchoReceived,
      o = n - t.tInputEvent;
    if (i < 0 || r < 0 || s < 0 || o < 0) {
      this._dropSample();
      return;
    }
    t.shouldSubmitMetrics && (this._emitPhase("1_input_event_to_write_resolved", i), this._emitPhase("2_write_resolved_to_echo_received", r), this._emitPhase("3_echo_received_to_on_data_processed", s), this._emitTotal(o)), this._cursorLocalTraceService.measure(t.traceName), this._sampleTimeout.cancel(), this._trackedSample = void 0;
  }
  _emitPhase(e, t) {
    this._metricsService.distribution({
      stat: "terminal.input_echo_latency.phase_ms",
      value: t,
      tags: {
        phase: e,
        shellType: this._ctx.instance.shellType ?? "unknown"
      }
    });
  }
  _emitTotal(e) {
    this._metricsService.distribution({
      stat: "terminal.input_echo_latency.total_ms",
      value: e,
      tags: {
        shellType: this._ctx.instance.shellType ?? "unknown"
      }
    });
  }
  _dropSample() {
    this._sampleTimeout.cancel(), this._trackedSample && this._cursorLocalTraceService.clearMarks(this._trackedSample.traceName), this._trackedSample = void 0;
  }
};
GQn.ID = "terminal.cursorInputEchoLatency", GQn = re([C(1, yp), C(2, eya)], GQn);
function iAk(e) {
  return e.length === 1 && lDa(e);
}
function rAk(e) {
  if (e.length === 1) return lDa(e) ? e : void 0;
  if (!e.includes("\x1B")) return;
  const t = tue(e);
  if (t.length === 1) return lDa(t) ? t : void 0;
}
function lDa(e) {
  const t = e.charCodeAt(0);
  return t >= 32 && t !== 127;
}
T4(GQn.ID, GQn), I(), ut(), Sn(), Qt(), ni(), rg(), Id(), Wi(), wi(), hi(), br(), Mp(), dn(), ms(), we(), qn(), ga(), pr(), I(), nt();
var sAk = vn("externalTerminal"),
  oAk = "Terminal.app";
Tw(), Em(), $i(), Gc();
var G3m = "openInTerminal",
  j3m = "openInIntegratedTerminal";
function V3m(e, t) {
  xi.registerCommand({
    id: e,
    handler: async (n, i) => {
      const r = n.get(qt),
        s = n.get(Mi),
        o = n.get(Af),
        a = n.get(Jd),
        c = n.get(rP);
      let l;
      try {
        l = n.get(sAk);
      } catch {}
      const u = LWe(i, n.get(fu), n.get(hn), n.get(ys), n.get(tk));
      return s.resolveAll(u.map(h => ({
        resource: h
      }))).then(async h => {
        const p = r.getValue(),
          g = a.getConnection() || t === "integrated",
          f = eg(h.filter(v => v.success));
        if (g) {
          const v = {},
            b = f.map(({
              stat: y
            }) => {
              const w = y.resource;
              return y.isDirectory ? w : Ae.from({
                scheme: w.scheme,
                authority: w.authority,
                fragment: w.fragment,
                query: w.query,
                path: WO(w.path)
              });
            });
          for (const y of b) {
            if (v[y.path]) return;
            v[y.path] = !0;
            const w = await o.createTerminal({
              config: {
                cwd: y
              }
            });
            w && w.target !== Mf.Editor && (u.length === 1 || !i || y.path === i.path || y.path === WO(i.path)) && (o.setActiveInstance(w), c.showPanel(!0));
          }
        } else l && eg(f.map(({
          stat: v
        }) => v.isDirectory ? v.resource.fsPath : WO(v.resource.fsPath))).forEach(v => {
          l.openTerminal(p.terminal.external, v);
        });
      });
    }
  });
}
V3m(G3m, "external"), V3m(j3m, "integrated");
var uDa = class extends Ee {
  constructor(e) {
    super(), this._configurationService = e;
    const t = he.and(Ru.Scheme.isEqualTo(ft.file), he.or(he.equals("config.terminal.explorerKind", "integrated"), he.equals("config.terminal.explorerKind", "both"))),
      n = he.and(Ru.Scheme.isEqualTo(ft.file), he.or(he.equals("config.terminal.explorerKind", "external"), he.equals("config.terminal.explorerKind", "both")));
    this._openInIntegratedTerminalMenuItem = {
      group: "navigation",
      order: 30,
      command: {
        id: j3m,
        title: k(6920, null)
      },
      when: he.or(t, Ru.Scheme.isEqualTo(ft.vscodeRemote))
    }, this._openInTerminalMenuItem = {
      group: "navigation",
      order: 31,
      command: {
        id: G3m,
        title: k(6921, null)
      },
      when: n
    }, Fn.appendMenuItem(Le.ExplorerContext, this._openInTerminalMenuItem), Fn.appendMenuItem(Le.ExplorerContext, this._openInIntegratedTerminalMenuItem), this._register(this._configurationService.onDidChangeConfiguration(i => {
      (i.affectsConfiguration("terminal.explorerKind") || i.affectsConfiguration("terminal.external")) && this._refreshOpenInTerminalMenuItemTitle();
    })), this._refreshOpenInTerminalMenuItemTitle();
  }
  isWindows() {
    const e = this._configurationService.getValue().terminal;
    if (Ho && e.external?.windowsExec) {
      const t = du(e.external.windowsExec);
      if (t === "wt" || t === "wt.exe") return !0;
    }
    return !1;
  }
  _refreshOpenInTerminalMenuItemTitle() {
    this.isWindows() && (this._openInTerminalMenuItem.command.title = k(6922, null));
  }
};
uDa = re([C(0, qt)], uDa), yn.as(Mu.Workbench).registerWorkbenchContribution(uDa, 3), I(), we(), ms(), pr(), Ul(), Sn(), ut(), di(), mc(), gn(), Ui(), qn(), jc(), jr(), Xa(), xo();