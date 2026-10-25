var er,
  tr,
  C = class extends X {
    constructor(e, t, i, s) {
      super(), this._logService = e, this._productService = t, this._reconnectConstants = i, this._simulatedLatency = s, this._ptys = new Map(), this._workspaceLayoutInfos = new Map(), this._revivedPtyIdMap = new Map(), this._prunedReviveIds = new Set(), this._lastPtyId = 0, this._onHeartbeat = this._register(new k()), this.onHeartbeat = this._traceEvent("_onHeartbeat", this._onHeartbeat.event), this._onProcessData = this._register(new k()), this.onProcessData = this._traceEvent("_onProcessData", this._onProcessData.event), this._onProcessReplay = this._register(new k()), this.onProcessReplay = this._traceEvent("_onProcessReplay", this._onProcessReplay.event), this._onProcessReady = this._register(new k()), this.onProcessReady = this._traceEvent("_onProcessReady", this._onProcessReady.event), this._onProcessExit = this._register(new k()), this.onProcessExit = this._traceEvent("_onProcessExit", this._onProcessExit.event), this._onProcessOrphanQuestion = this._register(new k()), this.onProcessOrphanQuestion = this._traceEvent("_onProcessOrphanQuestion", this._onProcessOrphanQuestion.event), this._onDidRequestDetach = this._register(new k()), this.onDidRequestDetach = this._traceEvent("_onDidRequestDetach", this._onDidRequestDetach.event), this._onDidChangeProperty = this._register(new k()), this.onDidChangeProperty = this._traceEvent("_onDidChangeProperty", this._onDidChangeProperty.event), this._register(_e(() => {
        for (const r of this._ptys.values()) r.shutdown(!0);
        this._ptys.clear();
      })), this._detachInstanceRequestStore = this._register(new Vs(void 0, this._logService)), this._detachInstanceRequestStore.onCreateRequest(this._onDidRequestDetach.fire, this._onDidRequestDetach), this._autoRepliesContribution = new Zs(this._logService), this._contributions = [this._autoRepliesContribution];
    }
    async installAutoReply(e, t) {
      await this._autoRepliesContribution.installAutoReply(e, t);
    }
    async uninstallAllAutoReplies() {
      await this._autoRepliesContribution.uninstallAllAutoReplies();
    }
    _traceEvent(e, t) {
      return t(i => {
        this._logService.getLevel() === ie.Trace && this._logService.trace(`[RPC Event] PtyService#${e}.fire(${JSON.stringify(i)})`);
      }), t;
    }
    get traceRpcArgs() {
      return {
        logService: this._logService,
        simulatedLatency: this._simulatedLatency
      };
    }
    async refreshIgnoreProcessNames(e) {
      Ks.length = 0, Ks.push(...e);
    }
    async requestDetachInstance(e, t) {
      return this._detachInstanceRequestStore.createRequest({
        workspaceId: e,
        instanceId: t
      });
    }
    async acceptDetachInstanceReply(e, t) {
      let i;
      const s = this._ptys.get(t);
      s && (i = await this._buildProcessDetails(t, s)), this._detachInstanceRequestStore.acceptReply(e, i);
    }
    async freePortKillProcess(e) {
      const i = (await new Promise((s, r) => {
        kh(N ? `netstat -ano | findstr "${e}"` : `lsof -nP -iTCP -sTCP:LISTEN | grep ${e}`, {}, (n, o) => {
          if (n) return r("Problem occurred when listing active processes");
          s(o);
        });
      })).split(/\r?\n/).filter(s => !!s.trim());
      if (i.length >= 1) {
        const s = /\s+(\d+)(?:\s+|$)/,
          r = i[0].match(s)?.[1];
        if (r) try {
          process.kill(Number.parseInt(r));
        } catch {} else throw new Error(`Processes for port ${e} were not found`);
        return {
          port: e,
          processId: r
        };
      }
      throw new Error(`Could not kill process with port ${e}`);
    }
    async serializeTerminalState(e) {
      const t = [];
      for (const [s, r] of this._ptys.entries()) r.hasWrittenData && e.indexOf(s) !== -1 && t.push(ys.withAsyncBody(async n => {
        n({
          id: s,
          shellLaunchConfig: r.shellLaunchConfig,
          processDetails: await this._buildProcessDetails(s, r),
          processLaunchConfig: r.processLaunchOptions,
          unicodeVersion: r.unicodeVersion,
          replayEvent: await r.serializeNormalBuffer(),
          timestamp: Date.now()
        });
      }));
      const i = {
        version: 1,
        state: await Promise.all(t)
      };
      return JSON.stringify(i);
    }
    async reviveTerminalProcesses(e, t, i) {
      const s = [];
      for (const r of t) s.push(this._reviveTerminalProcess(e, r));
      await Promise.all(s);
    }
    async _reviveTerminalProcess(e, t) {
      const i = this._getRevivingProcessId(e, t.id);
      if (this._prunedReviveIds.delete(i), !(await this._cwdExists(t.processDetails.cwd))) {
        this._prunedReviveIds.add(i), this._logService.info(`Skipped reviving terminal, old id ${i}, persisted cwd "${t.processDetails.cwd}" no longer exists`);
        return;
      }
      const s = w(2289, null);
      let r = "";
      if (N) {
        const o = t.replayEvent.events.length > 0 ? t.replayEvent.events.at(-1) : void 0;
        o && (r += `\r
`.repeat(o.rows - 1) + "\x1B[H");
      }
      const n = await this.createProcess({
        ...t.shellLaunchConfig,
        cwd: t.processDetails.cwd,
        color: t.processDetails.color,
        icon: t.processDetails.icon,
        name: t.processDetails.titleSource === Yt.Api ? t.processDetails.title : void 0,
        initialText: t.replayEvent.events[0].data + mu(s, {
          loudFormatting: !0
        }) + r
      }, t.processDetails.cwd, t.replayEvent.events[0].cols, t.replayEvent.events[0].rows, t.unicodeVersion, t.processLaunchConfig.env, t.processLaunchConfig.executableEnv, t.processLaunchConfig.options, !0, t.processDetails.workspaceId, t.processDetails.workspaceName, !0, t.replayEvent.events[0].data);
      this._revivedPtyIdMap.set(i, {
        newId: n,
        state: t
      }), this._logService.info(`Revived process, old id ${i} -> new id ${n}`);
    }
    async _cwdExists(e) {
      try {
        return (await Lh.promises.stat(e)).isDirectory();
      } catch (t) {
        return !(t?.code === "ENOENT" || t?.code === "ENOTDIR");
      }
    }
    async shutdownAll() {
      this.dispose();
    }
    async shutdownAllForWorkspace(e) {
      for (const t of this._ptys.values()) t.workspaceId === e && t.shutdown(!0);
    }
    async createProcess(e, t, i, s, r, n, o, a, l, c, h, u, d) {
      if (e.attachPersistentProcess) throw new Error("Attempt to create a process when attach object was provided");
      const f = ++this._lastPtyId,
        _ = new ot(e, t, i, s, n, o, a, this._logService, this._productService),
        E = {
          env: n,
          executableEnv: o,
          options: a
        },
        g = new Su(f, _, c, h, l, i, s, E, r, this._reconnectConstants, this._logService, u && typeof e.initialText == "string" ? e.initialText : void 0, d, e.icon, e.color, e.name, e.fixedDimensions);
      return _.onProcessExit(y => {
        for (const R of this._contributions) R.handleProcessDispose(f);
        g.dispose(), this._ptys.delete(f), this._onProcessExit.fire({
          id: f,
          event: y
        });
      }), g.onProcessData(y => this._onProcessData.fire({
        id: f,
        event: y
      })), g.onProcessReplay(y => this._onProcessReplay.fire({
        id: f,
        event: y
      })), g.onProcessReady(y => this._onProcessReady.fire({
        id: f,
        event: y
      })), g.onProcessOrphanQuestion(() => this._onProcessOrphanQuestion.fire({
        id: f
      })), g.onDidChangeProperty(y => this._onDidChangeProperty.fire({
        id: f,
        property: y
      })), g.onPersistentProcessReady(() => {
        for (const y of this._contributions) y.handleProcessReady(f, _);
      }), this._ptys.set(f, g), f;
    }
    async attachToProcess(e) {
      try {
        await this._throwIfNoPty(e).attach(), this._logService.info(`Persistent process reconnection "${e}"`);
      } catch (t) {
        throw this._logService.warn(`Persistent process reconnection "${e}" failed`, t.message), t;
      }
    }
    async updateTitle(e, t, i) {
      this._throwIfNoPty(e).setTitle(t, i);
    }
    async updateIcon(e, t, i, s) {
      this._throwIfNoPty(e).setIcon(t, i, s);
    }
    async clearBuffer(e) {
      this._throwIfNoPty(e).clearBuffer();
    }
    async refreshProperty(e, t) {
      return this._throwIfNoPty(e).refreshProperty(t);
    }
    async updateProperty(e, t, i) {
      return this._throwIfNoPty(e).updateProperty(t, i);
    }
    async detachFromProcess(e, t) {
      return this._throwIfNoPty(e).detach(t);
    }
    async reduceConnectionGraceTime() {
      for (const e of this._ptys.values()) e.reduceGraceTime();
    }
    async listProcesses() {
      const e = Array.from(this._ptys.entries()).filter(([s, r]) => r.shouldPersistTerminal);
      this._logService.info(`Listing ${e.length} persistent terminals, ${this._ptys.size} total terminals`);
      const t = e.map(async ([s, r]) => this._buildProcessDetails(s, r));
      return (await Promise.all(t)).filter(s => s.isOrphan);
    }
    async getPerformanceMarks() {
      return yu();
    }
    async start(e) {
      const t = this._ptys.get(e);
      return t ? t.start() : {
        message: `Could not find pty with id "${e}"`
      };
    }
    async shutdown(e, t) {
      return this._ptys.get(e)?.shutdown(t);
    }
    async input(e, t) {
      const i = this._throwIfNoPty(e);
      if (i) {
        for (const s of this._contributions) s.handleProcessInput(e, t);
        i.input(t);
      }
    }
    async sendSignal(e, t) {
      return this._throwIfNoPty(e).sendSignal(t);
    }
    async processBinary(e, t) {
      return this._throwIfNoPty(e).writeBinary(t);
    }
    async resize(e, t, i) {
      const s = this._throwIfNoPty(e);
      if (s) {
        for (const r of this._contributions) r.handleProcessResize(e, t, i);
        s.resize(t, i);
      }
    }
    async getInitialCwd(e) {
      return this._throwIfNoPty(e).getInitialCwd();
    }
    async getCwd(e) {
      return this._throwIfNoPty(e).getCwd();
    }
    async acknowledgeDataEvent(e, t) {
      return this._throwIfNoPty(e).acknowledgeDataEvent(t);
    }
    async setUnicodeVersion(e, t) {
      return this._throwIfNoPty(e).setUnicodeVersion(t);
    }
    async getLatency() {
      return [];
    }
    async orphanQuestionReply(e) {
      return this._throwIfNoPty(e).orphanQuestionReply();
    }
    async getDefaultSystemShell(e = Fr) {
      return Uh(e, process.env);
    }
    async getEnvironment() {
      return {
        ...process.env
      };
    }
    async getWslPath(e, t) {
      if (t === "win-to-unix") {
        if (!N) return e;
        if (nt() < 17063) return e.replace(/\\/g, "/");
        const i = this._getWSLExecutablePath();
        return i ? new Promise(s => {
          mo(i, ["-e", "wslpath", e], {}, (n, o, a) => {
            s(n ? e : qh(o.trim(), "bash"));
          }).stdin.end();
        }) : e;
      }
      if (t === "unix-to-win" && N) {
        if (nt() < 17063) return e;
        const i = this._getWSLExecutablePath();
        return i ? new Promise(s => {
          mo(i, ["-e", "wslpath", "-w", e], {}, (n, o, a) => {
            s(n ? e : o.trim());
          }).stdin.end();
        }) : e;
      }
      return e;
    }
    _getWSLExecutablePath() {
      const e = nt() >= 16299,
        t = process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432"),
        i = process.env.SystemRoot;
      if (i) return O(i, t ? "Sysnative" : "System32", e ? "wsl.exe" : "bash.exe");
    }
    async getRevivedPtyNewId(e, t) {
      const i = this._getRevivingProcessId(e, t);
      if (this._prunedReviveIds.has(i)) return;
      const s = this._revivedPtyIdMap.get(i)?.newId;
      return s !== void 0 ? s : this._ptys.get(t)?.workspaceId === e ? t : void 0;
    }
    async setTerminalLayoutInfo(e) {
      this._workspaceLayoutInfos.set(e.workspaceId, e);
    }
    async getTerminalLayoutInfo(e) {
      si("code/willGetTerminalLayoutInfo");
      const t = this._workspaceLayoutInfos.get(e.workspaceId);
      if (t) {
        const i = new Set(),
          r = (await Promise.all(t.tabs.map(async n => this._expandTerminalTab(e.workspaceId, n, i)))).filter(n => n.terminals.length > 0);
        return si("code/didGetTerminalLayoutInfo"), {
          tabs: r
        };
      }
      si("code/didGetTerminalLayoutInfo");
    }
    async _expandTerminalTab(e, t, i) {
      const r = (await Promise.all(t.terminals.map(n => this._expandTerminalInstance(e, n, i)))).filter(n => n.terminal !== null);
      return {
        isActive: t.isActive,
        activePersistentProcessId: t.activePersistentProcessId,
        terminals: r
      };
    }
    async _expandTerminalInstance(e, t, i) {
      try {
        const s = this._getRevivingProcessId(e, t.terminal);
        if (this._prunedReviveIds.has(s)) return this._logService.info(`Expanding terminal instance, old id ${s} was pruned during revival`), {
          terminal: null,
          relativeSize: t.relativeSize
        };
        const r = this._revivedPtyIdMap.get(s)?.newId;
        this._logService.info(`Expanding terminal instance, old id ${s} -> new id ${r}`), this._revivedPtyIdMap.delete(s);
        const n = r ?? t.terminal;
        if (i.has(n)) throw new Error(`Terminal ${n} has already been expanded`);
        i.add(n);
        const o = this._throwIfNoPty(n);
        return {
          terminal: {
            ...(o && (await this._buildProcessDetails(t.terminal, o, r !== void 0))),
            id: n
          },
          relativeSize: t.relativeSize
        };
      } catch (s) {
        return this._logService.warn("Couldn't get layout info, a terminal was probably disconnected", s.message), this._logService.debug("Reattach to wrong terminal debug info - layout info by id", t), this._logService.debug("Reattach to wrong terminal debug info - _revivePtyIdMap", Array.from(this._revivedPtyIdMap.values())), this._logService.debug("Reattach to wrong terminal debug info - _ptys ids", Array.from(this._ptys.keys())), {
          terminal: null,
          relativeSize: t.relativeSize
        };
      }
    }
    _getRevivingProcessId(e, t) {
      return `${e}-${t}`;
    }
    async _buildProcessDetails(e, t, i = !1) {
      si(`code/willBuildProcessDetails/${e}`);
      const [s, r] = await Promise.all([t.getCwd(), i ? !0 : t.isOrphaned()]),
        n = {
          id: e,
          title: t.title,
          titleSource: t.titleSource,
          pid: t.pid,
          workspaceId: t.workspaceId,
          workspaceName: t.workspaceName,
          cwd: s,
          isOrphan: r,
          icon: t.icon,
          color: t.color,
          fixedDimensions: t.fixedDimensions,
          environmentVariableCollections: t.processLaunchOptions.options.environmentVariableCollections,
          reconnectionProperties: t.shellLaunchConfig.reconnectionProperties,
          waitOnExit: t.shellLaunchConfig.waitOnExit,
          hideFromUser: t.shellLaunchConfig.hideFromUser,
          isFeatureTerminal: t.shellLaunchConfig.isFeatureTerminal,
          type: t.shellLaunchConfig.type,
          hasChildProcesses: t.hasChildProcesses,
          shellIntegrationNonce: t.processLaunchOptions.options.shellIntegration.nonce,
          tabActions: t.shellLaunchConfig.tabActions
        };
      return si(`code/didBuildProcessDetails/${e}`), n;
    }
    _throwIfNoPty(e) {
      const t = this._ptys.get(e);
      if (!t) throw new ut(`Could not find pty ${e} on pty host`);
      return t;
    }
  };
v([M], C.prototype, "installAutoReply", null), v([M], C.prototype, "uninstallAllAutoReplies", null), v([q], C.prototype, "traceRpcArgs", null), v([M], C.prototype, "refreshIgnoreProcessNames", null), v([M], C.prototype, "requestDetachInstance", null), v([M], C.prototype, "acceptDetachInstanceReply", null), v([M], C.prototype, "freePortKillProcess", null), v([M], C.prototype, "serializeTerminalState", null), v([M], C.prototype, "reviveTerminalProcesses", null), v([M], C.prototype, "shutdownAll", null), v([M], C.prototype, "shutdownAllForWorkspace", null), v([M], C.prototype, "createProcess", null), v([M], C.prototype, "attachToProcess", null), v([M], C.prototype, "updateTitle", null), v([M], C.prototype, "updateIcon", null), v([M], C.prototype, "clearBuffer", null), v([M], C.prototype, "refreshProperty", null), v([M], C.prototype, "updateProperty", null), v([M], C.prototype, "detachFromProcess", null), v([M], C.prototype, "reduceConnectionGraceTime", null), v([M], C.prototype, "listProcesses", null), v([M], C.prototype, "getPerformanceMarks", null), v([M], C.prototype, "start", null), v([M], C.prototype, "shutdown", null), v([M], C.prototype, "input", null), v([M], C.prototype, "sendSignal", null), v([M], C.prototype, "processBinary", null), v([M], C.prototype, "resize", null), v([M], C.prototype, "getInitialCwd", null), v([M], C.prototype, "getCwd", null), v([M], C.prototype, "acknowledgeDataEvent", null), v([M], C.prototype, "setUnicodeVersion", null), v([M], C.prototype, "getLatency", null), v([M], C.prototype, "orphanQuestionReply", null), v([M], C.prototype, "getDefaultSystemShell", null), v([M], C.prototype, "getEnvironment", null), v([M], C.prototype, "getWslPath", null), v([M], C.prototype, "getRevivedPtyNewId", null), v([M], C.prototype, "setTerminalLayoutInfo", null), v([M], C.prototype, "getTerminalLayoutInfo", null);
var Su = class extends X {
    constructor(e, t, i, s, r, n, o, a, l, c, h, u, d, f, _, E, g) {
      super(), this._persistentProcessId = e, this._terminalProcess = t, this.workspaceId = i, this.workspaceName = s, this.shouldPersistTerminal = r, this.processLaunchOptions = a, this.unicodeVersion = l, this._logService = h, this._icon = f, this._color = _, this._pendingCommands = new Map(), this._isStarted = !1, this._orphanRequestQueue = new gn(), this._onProcessReplay = this._register(new k()), this.onProcessReplay = this._onProcessReplay.event, this._onProcessReady = this._register(new k()), this.onProcessReady = this._onProcessReady.event, this._onPersistentProcessReady = this._register(new k()), this.onPersistentProcessReady = this._onPersistentProcessReady.event, this._onProcessData = this._register(new k()), this.onProcessData = this._onProcessData.event, this._onProcessOrphanQuestion = this._register(new k()), this.onProcessOrphanQuestion = this._onProcessOrphanQuestion.event, this._onDidChangeProperty = this._register(new k()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._inReplay = !1, this._pid = -1, this._cwd = "", this._titleSource = Yt.Process, this._interactionState = new ku(`Persistent process "${this._persistentProcessId}" interaction state`, "None", this._logService), this._wasRevived = u !== void 0, this._serializer = new Lu(n, o, c.scrollback, l, u, a.options.shellIntegration.nonce, r ? d : void 0, this._logService), E && this.setTitle(E, Yt.Api), this._fixedDimensions = g, this._orphanQuestionBarrier = null, this._orphanQuestionReplyTime = 0, this._disconnectRunner1 = this._register(new vn(() => {
        this._logService.info(`Persistent process "${this._persistentProcessId}": The reconnection grace time of ${Fo(c.graceTime)} has expired, shutting down pid "${this._pid}"`), this.shutdown(!0);
      }, c.graceTime)), this._disconnectRunner2 = this._register(new vn(() => {
        this._logService.info(`Persistent process "${this._persistentProcessId}": The short reconnection grace time of ${Fo(c.shortGraceTime)} has expired, shutting down pid ${this._pid}`), this.shutdown(!0);
      }, c.shortGraceTime)), this._register(this._terminalProcess.onProcessExit(() => this._bufferer.stopBuffering(this._persistentProcessId))), this._register(this._terminalProcess.onProcessReady(y => {
        this._pid = y.pid, this._cwd = y.cwd, this._onProcessReady.fire(y);
      })), this._register(this._terminalProcess.onDidChangeProperty(y => {
        this._onDidChangeProperty.fire(y);
      })), this._bufferer = new Bh((y, R) => this._onProcessData.fire(R)), this._register(this._bufferer.startBuffering(this._persistentProcessId, this._terminalProcess.onProcessData)), this._register(this.onProcessData(y => this._serializer.handleData(y)));
    }
    get pid() {
      return this._pid;
    }
    get shellLaunchConfig() {
      return this._terminalProcess.shellLaunchConfig;
    }
    get hasWrittenData() {
      return this._interactionState.value !== "None";
    }
    get title() {
      return this._title || this._terminalProcess.currentTitle;
    }
    get titleSource() {
      return this._titleSource;
    }
    get icon() {
      return this._icon;
    }
    get color() {
      return this._color;
    }
    get fixedDimensions() {
      return this._fixedDimensions;
    }
    get hasChildProcesses() {
      return this._terminalProcess.hasChildProcesses;
    }
    setTitle(e, t) {
      t === Yt.Api && (this._interactionState.setValue("Session", "setTitle"), this._serializer.freeRawReviveBuffer()), this._title = e, this._titleSource = t;
    }
    setIcon(e, t, i) {
      (!this._icon || "id" in t && "id" in this._icon && t.id !== this._icon.id || !this.color || i !== this._color) && (this._serializer.freeRawReviveBuffer(), e && this._interactionState.setValue("Session", "setIcon")), this._icon = t, this._color = i;
    }
    _setFixedDimensions(e) {
      this._fixedDimensions = e;
    }
    async attach() {
      !this._disconnectRunner1.isScheduled() && !this._disconnectRunner2.isScheduled() && this._logService.warn(`Persistent process "${this._persistentProcessId}": Process had no disconnect runners but was an orphan`), this._disconnectRunner1.cancel(), this._disconnectRunner2.cancel();
    }
    async detach(e) {
      this.shouldPersistTerminal && (this._interactionState.value !== "None" || e) ? this._disconnectRunner1.schedule() : this.shutdown(!0);
    }
    serializeNormalBuffer() {
      return this._serializer.generateReplayEvent(!0, this._interactionState.value !== "Session");
    }
    async refreshProperty(e) {
      return this._terminalProcess.refreshProperty(e);
    }
    async updateProperty(e, t) {
      if (e === "fixedDimensions") return this._setFixedDimensions(t);
    }
    async start() {
      if (!this._isStarted) {
        const e = await this._terminalProcess.start();
        return e && "message" in e || (this._isStarted = !0, this._wasRevived ? this.triggerReplay() : this._onPersistentProcessReady.fire()), e;
      }
      this._onProcessReady.fire({
        pid: this._pid,
        cwd: this._cwd,
        windowsPty: this._terminalProcess.getWindowsPty()
      }), this._onDidChangeProperty.fire({
        type: "title",
        value: this._terminalProcess.currentTitle
      }), this._onDidChangeProperty.fire({
        type: "shellType",
        value: this._terminalProcess.shellType
      }), this.triggerReplay();
    }
    shutdown(e) {
      return this._terminalProcess.shutdown(e);
    }
    input(e) {
      if (this._interactionState.setValue("Session", "input"), this._serializer.freeRawReviveBuffer(), !this._inReplay) return this._terminalProcess.input(e);
    }
    sendSignal(e) {
      if (!this._inReplay) return this._terminalProcess.sendSignal(e);
    }
    writeBinary(e) {
      return this._terminalProcess.processBinary(e);
    }
    resize(e, t) {
      if (!this._inReplay) return this._serializer.handleResize(e, t), this._bufferer.flushBuffer(this._persistentProcessId), this._terminalProcess.resize(e, t);
    }
    async clearBuffer() {
      this._serializer.clearBuffer(), this._terminalProcess.clearBuffer();
    }
    setUnicodeVersion(e) {
      this.unicodeVersion = e, this._serializer.setUnicodeVersion?.(e);
    }
    acknowledgeDataEvent(e) {
      if (!this._inReplay) return this._terminalProcess.acknowledgeDataEvent(e);
    }
    getInitialCwd() {
      return this._terminalProcess.getInitialCwd();
    }
    getCwd() {
      return this._terminalProcess.getCwd();
    }
    async triggerReplay() {
      this._interactionState.value === "None" && this._interactionState.setValue("ReplayOnly", "triggerReplay");
      const e = await this._serializer.generateReplayEvent();
      let t = 0;
      for (const i of e.events) t += i.data.length;
      this._logService.info(`Persistent process "${this._persistentProcessId}": Replaying ${t} chars and ${e.events.length} size events`), this._onProcessReplay.fire(e), this._terminalProcess.clearUnacknowledgedChars(), this._onPersistentProcessReady.fire();
    }
    sendCommandResult(e, t, i) {
      this._pendingCommands.get(e) && this._pendingCommands.delete(e);
    }
    orphanQuestionReply() {
      if (this._orphanQuestionReplyTime = Date.now(), this._orphanQuestionBarrier) {
        const e = this._orphanQuestionBarrier;
        this._orphanQuestionBarrier = null, e.open();
      }
    }
    reduceGraceTime() {
      this._disconnectRunner2.isScheduled() || this._disconnectRunner1.isScheduled() && this._disconnectRunner2.schedule();
    }
    async isOrphaned() {
      return await this._orphanRequestQueue.queue(async () => this._isOrphaned());
    }
    async _isOrphaned() {
      return this._disconnectRunner1.isScheduled() || this._disconnectRunner2.isScheduled() ? !0 : (this._orphanQuestionBarrier || (this._orphanQuestionBarrier = new Ul(4e3), this._orphanQuestionReplyTime = 0, this._onProcessOrphanQuestion.fire()), await this._orphanQuestionBarrier.wait(), Date.now() - this._orphanQuestionReplyTime > 500);
    }
  },
  ku = class {
    constructor(e, t, i) {
      this._name = e, this._value = t, this._logService = i, this._log("initialized");
    }
    get value() {
      return this._value;
    }
    setValue(e, t) {
      this._value !== e && (this._value = e, this._log(t));
    }
    _log(e) {
      this._logService.debug(`MutationLogger "${this._name}" set to "${this._value}", reason: ${e}`);
    }
  },
  Lu = class {
    constructor(e, t, i, s, r, n, o, a) {
      this._rawReviveBuffer = o, this._xterm = new Eu({
        cols: e,
        rows: t,
        scrollback: i,
        allowProposedApi: !0
      }), r && this._xterm.writeln(r), this.setUnicodeVersion(s), this._shellIntegrationAddon = new _u(n, !0, void 0, a), this._xterm.loadAddon(this._shellIntegrationAddon);
    }
    freeRawReviveBuffer() {
      this._rawReviveBuffer = void 0;
    }
    handleData(e) {
      this._xterm.write(e);
    }
    handleResize(e, t) {
      this._xterm.resize(e, t);
    }
    clearBuffer() {
      this._xterm.clear();
    }
    async generateReplayEvent(e, t) {
      const i = new (await this._getSerializeConstructor())();
      this._xterm.loadAddon(i);
      const s = {
        scrollback: this._xterm.options.scrollback
      };
      e && (s.excludeAltBuffer = !0, s.excludeModes = !0);
      let r;
      try {
        t && this._rawReviveBuffer ? r = this._rawReviveBuffer : r = i.serialize(s);
      } finally {
        i.dispose();
      }
      return {
        events: [{
          cols: this._xterm.cols,
          rows: this._xterm.rows,
          data: r
        }],
        commands: this._shellIntegrationAddon.serialize()
      };
    }
    async setUnicodeVersion(e) {
      this._xterm.unicode.activeVersion !== e && (e === "11" ? (this._unicodeAddon = new (await this._getUnicode11Constructor())(), this._xterm.loadAddon(this._unicodeAddon)) : (this._unicodeAddon?.dispose(), this._unicodeAddon = void 0), this._xterm.unicode.activeVersion = e);
    }
    async _getUnicode11Constructor() {
      return tr || (tr = (await import("@xterm/addon-unicode11")).Unicode11Addon), tr;
    }
    async _getSerializeConstructor() {
      return er || (er = (await import("@xterm/addon-serialize")).SerializeAddon), er;
    }
  };
function Fo(e) {
  let t = 0,
    i = 0,
    s = 0;
  e >= 1e3 && (s = Math.floor(e / 1e3), e -= s * 1e3), s >= 60 && (i = Math.floor(s / 60), s -= i * 60), i >= 60 && (t = Math.floor(i / 60), i -= t * 60);
  const r = t ? `${t}h` : "",
    n = i ? `${i}m` : "",
    o = s ? `${s}s` : "",
    a = e ? `${e}ms` : "";
  return `${r}${n}${o}${a}`;
}
xu();
async function xu() {
  const e = parseInt(process.env.VSCODE_STARTUP_DELAY ?? "0"),
    t = parseInt(process.env.VSCODE_LATENCY ?? "0"),
    i = {
      graceTime: parseInt(process.env.VSCODE_RECONNECT_GRACE_TIME || "0"),
      shortGraceTime: parseInt(process.env.VSCODE_RECONNECT_SHORT_GRACE_TIME || "0"),
      scrollback: parseInt(process.env.VSCODE_RECONNECT_SCROLLBACK || "100")
    };
  delete process.env.VSCODE_RECONNECT_GRACE_TIME, delete process.env.VSCODE_RECONNECT_SHORT_GRACE_TIME, delete process.env.VSCODE_RECONNECT_SCROLLBACK, delete process.env.VSCODE_LATENCY, delete process.env.VSCODE_STARTUP_DELAY, e && (await ze(e));
  const s = Hn(process);
  let r;
  s ? r = new vc() : r = new mc(bt.PtyHost);
  const n = {
      _serviceBrand: void 0,
      ...vh
    },
    o = new Pc(Wn(process.argv, ks), n),
    a = new gh(ih(o), o.logsHome);
  r.registerChannel(bt.Logger, new oh(a, () => kl));
  const l = a.createLogger("ptyhost", {
      name: w(2288, null)
    }),
    c = new ah(l);
  e && c.warn(`Pty Host startup is delayed ${e}ms`), t && c.warn(`Pty host is simulating ${t}ms latency`);
  const h = new Ee(),
    u = new Sh();
  r.registerChannel(bt.Heartbeat, Li.fromService(u, h));
  const d = new C(c, n, i, t),
    f = Li.fromService(d, h);
  r.registerChannel(bt.PtyHost, f), s && r.registerChannel(bt.PtyHostWindow, f), process.once("exit", () => {
    c.trace("Pty host exiting"), c.dispose(), u.dispose(), d.dispose();
  });
}