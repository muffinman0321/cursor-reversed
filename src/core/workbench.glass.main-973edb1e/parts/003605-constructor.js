constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K) {
      super(), this._configurationService = t, this._markerService = e, this._outputService = n, this._paneCompositeService = i, this._viewsService = r, this._commandService = s, this._editorService = o, this._fileService = a, this._contextService = l, this._telemetryService = c, this._textFileService = u, this._modelService = d, this._extensionService = h, this._quickInputService = p, this._configurationResolverService = f, this._terminalService = g, this._terminalGroupService = _, this._storageService = b, this._progressService = y, this._openerService = S, this._dialogService = k, this._notificationService = w, this._contextKeyService = T, this._environmentService = I, this._terminalProfileResolverService = A, this._pathService = P, this._textModelResolverService = M, this._preferencesService = N, this._viewDescriptorService = O, this._workspaceTrustRequestService = U, this._workspaceTrustManagementService = j, this._logService = $, this._themeService = H, this._lifecycleService = W, this._instantiationService = K, this._tasksReconnected = !1, this._taskSystemListeners = this._register(new ei()), this._upgradeOnTrust = this._register(new ei()), this._onDidRegisterSupportedExecutions = this._register(new Ze()), this._onDidRegisterAllSupportedExecutions = this._register(new Ze()), this._onDidChangeTaskSystemInfo = this._register(new Ze()), this._willRestart = !1, this.onDidChangeTaskSystemInfo = this._onDidChangeTaskSystemInfo.event, this._onDidReconnectToTasks = this._register(new Ze()), this.onDidReconnectToTasks = this._onDidReconnectToTasks.event, this._onDidChangeTaskConfig = this._register(new Ze()), this.onDidChangeTaskConfig = this._onDidChangeTaskConfig.event, this._onDidChangeTaskProviders = this._register(new Ze()), this.onDidChangeTaskProviders = this._onDidChangeTaskProviders.event, this._activatedTaskProviders = new Set(), this._whenTaskSystemReady = sn.toPromise(this.onDidChangeTaskSystemInfo), this._workspaceTasksPromise = void 0, this._taskSystem = void 0, this._outputChannelId = HPe(KU.OutputChannelId, this._contextService.getWorkspace().id), Ui.as(cU.OutputChannels).registerChannel({
        id: this._outputChannelId,
        label: KU.OutputChannelLabel,
        log: !1,
        workspaceId: this._contextService.getWorkspace().id
      }), this._outputChannel = this._outputService.getChannel(this._outputChannelId), this._providers = new Map(), this._providerTypes = new Map(), this._taskSystemInfos = new Map(), this._register(this._contextService.onDidChangeWorkspaceFolders(() => {
        const G = this._computeWorkspaceFolderSetup();
        return this.executionEngine !== G[2] && (this._disposeTaskSystemListeners(), this._taskSystem = void 0), this._updateSetup(G), this._updateWorkspaceTasks(2);
      })), this._register(this._configurationService.onDidChangeConfiguration(async G => {
        if (!G.affectsConfiguration("tasks") || !this._taskSystem && !this._workspaceTasksPromise) return;
        (!this._taskSystem || this._taskSystem instanceof hZs) && this._outputChannel.clear(), G.affectsConfiguration("task.reconnection") && (this._configurationService.getValue("task.reconnection") || (this._persistentTasks?.clear(), this._storageService.remove(KU.PersistentTasks_Key, 1))), this._setTaskLRUCacheLimit();
        const Y = await this._updateWorkspaceTasks(3);
        this._onDidChangeTaskConfig.fire();
        const Q = this._taskSystem,
          X = Q?.lastTask;
        if (X) for (const [ee, te] of Y) {
          const ie = te.set?.tasks.find(re => re._id === X.task._id);
          if (ee !== "setting" && ie) {
            const re = new HOb(ie, X.resolver, b$n.command);
            re.resolvedVariables = X.resolvedVariables, re.systemInfo = X.systemInfo, re.workspaceFolder = X.workspaceFolder, re.shellLaunchConfig = X.shellLaunchConfig, Q.lastTask = re;
            break;
          }
        }
      })), this._taskRunningState = x3i.bindTo(T), this._onDidStateChange = this._register(new Ze()), this._registerCommands().then(() => P2l.bindTo(this._contextKeyService).set(!0)), M2l.bindTo(this._contextKeyService).set(ih && !z.getConnection()?.remoteAuthority), this._configurationResolverService.contributeVariable("defaultBuildTask", async () => {
        let G = await this._getTasksForGroup(GO.Build, !0);
        if (G.length > 0) {
          const ee = this._getDefaultTasks(G);
          if (ee.length === 1) return ee[0]._label;
        }
        G = await this._getTasksForGroup(GO.Build);
        const Y = this._getDefaultTasks(G);
        if (Y.length === 1) return Y[0]._label;
        Y.length && (G = Y);
        let Q;
        G && G.length > 0 && (Q = await this._showQuickPick(G, D(9758, null)));
        const X = Q ? Q.task : void 0;
        if (X) return X._label;
      }), this._register(this._lifecycleService.onBeforeShutdown(G => {
        this._willRestart = G.reason !== 3;
      })), this._register(this.onDidStateChange(G => {
        if (this._log(D(9759, null, G.kind), !0), G.kind !== Kx.Changed) if ((this._willRestart || G.kind === Kx.Terminated && G.exitReason === MG.User) && G.taskId) {
          const Y = G.__task.getKey();
          Y && this.removePersistentTask(Y);
        } else G.kind === Kx.Start && G.__task && G.__task.getWorkspaceFolder() && this._setPersistentTask(G.__task);
      })), this._waitForAllSupportedExecutions = new Promise(G => {
        sn.once(this._onDidRegisterAllSupportedExecutions.event)(() => G());
      }), this._terminalService.getReconnectedTerminals("Task")?.length ? this._attemptTaskReconnection() : this._terminalService.whenConnected.then(() => {
        this._terminalService.getReconnectedTerminals("Task")?.length ? this._attemptTaskReconnection() : (this._tasksReconnected = !0, this._onDidReconnectToTasks.fire());
      }), this._upgrade();
    }
    get isReconnected() {
      return this._tasksReconnected;
    }
    registerSupportedExecutions(t, e, n) {
      t !== void 0 && R2l.bindTo(this._contextKeyService).set(t);
      const i = !!VPn.getValue(this._contextKeyService);
      e !== void 0 && jDn.bindTo(this._contextKeyService).set(e && !i), n !== void 0 && M3i.bindTo(this._contextKeyService).set(n && !i), this._workspaceTasksPromise = void 0, this._onDidRegisterSupportedExecutions.fire(), (ih || t && e && n) && this._onDidRegisterAllSupportedExecutions.fire();
    }
    _attemptTaskReconnection() {
      if (this._lifecycleService.startupKind !== 3 && (this._log(D(9760, null), !0), this._tasksReconnected = !0, this._storageService.remove(KU.PersistentTasks_Key, 1)), !this._configurationService.getValue("task.reconnection") || this._tasksReconnected) {
        this._log(D(9761, null, this._configurationService.getValue("task.reconnection"), this._tasksReconnected), !0), this._tasksReconnected = !0;
        return;
      }
      this._log(D(9762, null), !0), this.getWorkspaceTasks(4).then(async () => {
        this._tasksReconnected = await this._reconnectTasks(), this._log(D(9763, null), !0), this._onDidReconnectToTasks.fire();
      });
    }
    async _reconnectTasks() {
      const t = await this.getSavedTasks("persistent");
      if (!t.length) return this._log(D(9764, null), !0), !0;
      const e = t.map(n => n._label).join(", ");
      this._log(D(9765, null, e), !0);
      for (const n of t) if (LX.is(n)) {
        const i = await this.tryResolveTask(n);
        i && this.run(i, void 0, 4);
      } else this.run(n, void 0, 4);
      return !0;
    }
    get onDidStateChange() {
      return this._onDidStateChange.event;
    }
    get supportsMultipleTaskExecutions() {
      return this.inTerminal();
    }
    async _registerCommands() {
      this._register(us.registerCommand({
        id: "workbench.action.tasks.runTask",
        handler: async (t, e) => {
          (await this._trust()) && (await this._runTaskCommand(e));
        },
        metadata: {
          description: "Run Task",
          args: [{
            name: "args",
            isOptional: !0,
            description: D(9766, null),
            schema: {
              anyOf: [{
                type: "string",
                description: D(9767, null)
              }, {
                type: "object",
                properties: {
                  type: {
                    type: "string",
                    description: D(9768, null)
                  },
                  task: {
                    type: "string",
                    description: D(9769, null)
                  }
                }
              }]
            }
          }]
        }
      })), this._register(us.registerCommand("workbench.action.tasks.reRunTask", async (t, e) => {
        (await this._trust()) && this._reRunTaskCommand();
      })), this._register(us.registerCommand("workbench.action.tasks.restartTask", async (t, e) => {
        (await this._trust()) && this._runRestartTaskCommand(e);
      })), this._register(us.registerCommand("workbench.action.tasks.terminate", async (t, e) => {
        (await this._trust()) && this._runTerminateCommand(e);
      })), this._register(us.registerCommand("workbench.action.tasks.showLog", () => {
        this._showOutput(void 0, !0);
      })), this._register(us.registerCommand("workbench.action.tasks.build", async () => {
        (await this._trust()) && this._runBuildCommand();
      })), this._register(us.registerCommand("workbench.action.tasks.test", async () => {
        (await this._trust()) && this._runTestCommand();
      })), this._register(us.registerCommand("workbench.action.tasks.configureTaskRunner", async () => {
        (await this._trust()) && this._runConfigureTasks();
      })), this._register(us.registerCommand("workbench.action.tasks.configureDefaultBuildTask", async () => {
        (await this._trust()) && this._runConfigureDefaultBuildTask();
      })), this._register(us.registerCommand("workbench.action.tasks.configureDefaultTestTask", async () => {
        (await this._trust()) && this._runConfigureDefaultTestTask();
      })), this._register(us.registerCommand("workbench.action.tasks.showTasks", async () => {
        if (await this._trust()) return this.runShowTasks();
      })), this._register(us.registerCommand("workbench.action.tasks.toggleProblems", () => this._commandService.executeCommand(rNe.TOGGLE_MARKERS_VIEW_ACTION_ID))), this._register(us.registerCommand("workbench.action.tasks.openUserTasks", async () => {
        const t = this._getResourceForKind(iw.User);
        t && this._openTaskFile(t, iw.User);
      })), this._register(us.registerCommand("workbench.action.tasks.openWorkspaceFileTasks", async () => {
        const t = this._getResourceForKind(iw.WorkspaceFile);
        t && this._openTaskFile(t, iw.WorkspaceFile);
      }));
    }
    get workspaceFolders() {
      return this._workspaceFolders || this._updateSetup(), this._workspaceFolders;
    }
    get ignoredWorkspaceFolders() {
      return this._ignoredWorkspaceFolders || this._updateSetup(), this._ignoredWorkspaceFolders;
    }
    get executionEngine() {
      return this._executionEngine === void 0 && this._updateSetup(), this._executionEngine;
    }
    get schemaVersion() {
      return this._schemaVersion === void 0 && this._updateSetup(), this._schemaVersion;
    }
    get showIgnoreMessage() {
      return this._showIgnoreMessage === void 0 && (this._showIgnoreMessage = !this._storageService.getBoolean(KU.IgnoreTask010DonotShowAgain_key, 1, !1)), this._showIgnoreMessage;
    }
    _getActivationEvents(t) {
      const e = [];
      if (e.push("onCommand:workbench.action.tasks.runTask"), t) e.push(`onTaskType:${t}`);else for (const n of B9e.all()) e.push(`onTaskType:${n.taskType}`);
      return e;
    }
    async _activateTaskProviders(t) {
      await this._extensionService.whenInstalledExtensionsRegistered(), this._activatedTaskProviders.has(t ?? "all") || this._log("Activating task providers " + (t ?? "all")), (await Xd(Promise.all(this._getActivationEvents(t).map(i => this._extensionService.activateByEvent(i))), 5e3, () => console.warn("Timed out activating extensions for task providers"))) && this._activatedTaskProviders.add(t ?? "all");
    }
    _updateSetup(t) {
      if (t || (t = this._computeWorkspaceFolderSetup()), this._workspaceFolders = t[0], this._ignoredWorkspaceFolders) if (this._ignoredWorkspaceFolders.length !== t[1].length) this._showIgnoreMessage = void 0;else {
        const e = new Set();
        this._ignoredWorkspaceFolders.forEach(n => e.add(n.uri.toString()));
        for (const n of t[1]) if (!e.has(n.uri.toString())) {
          this._showIgnoreMessage = void 0;
          break;
        }
      }
      this._ignoredWorkspaceFolders = t[1], this._executionEngine = t[2], this._schemaVersion = t[3], this._workspace = t[4];
    }
    _showOutput(t = 1, e) {
      !VPn.getValue(this._contextKeyService) && (t === 1 || t === 3) && (e ? this._outputService.showChannel(this._outputChannel.id, !0) : this._notificationService.prompt(Wa.Warning, D(9770, null), [{
        label: D(9771, null),
        run: () => {
          this._outputService.showChannel(this._outputChannel.id, !0);
        }
      }]));
    }
    _disposeTaskSystemListeners() {
      this._taskSystemListeners.clear();
    }
    registerTaskProvider(t, e) {
      if (!t) return {
        dispose: () => {}
      };
      const n = KU._nextHandle++;
      return this._providers.set(n, t), this._providerTypes.set(n, e), this._onDidChangeTaskProviders.fire(), {
        dispose: () => {
          this._providers.delete(n), this._providerTypes.delete(n), this._onDidChangeTaskProviders.fire();
        }
      };
    }
    get hasTaskSystemInfo() {
      const t = Array.from(this._taskSystemInfos.values()).flat().length;
      return this._environmentService.remoteAuthority ? t > 1 : t > 0;
    }
    registerTaskSystem(t, e) {
      if (e.platform === EC.Web && (t = this.workspaceFolders.length ? this.workspaceFolders[0].uri.scheme : t), !this._taskSystemInfos.has(t)) this._taskSystemInfos.set(t, [e]);else {
        const n = this._taskSystemInfos.get(t);
        e.platform === EC.Web ? n.push(e) : n.unshift(e);
      }
      this.hasTaskSystemInfo && this._onDidChangeTaskSystemInfo.fire();
    }
    _getTaskSystemInfo(t) {
      const e = this._taskSystemInfos.get(t);
      return e && e.length ? e[0] : void 0;
    }
    extensionCallbackTaskComplete(t, e) {
      return this._taskSystem ? this._taskSystem.customExecutionComplete(t, e) : Promise.resolve();
    }
    async _findWorkspaceTasks(t) {
      const e = [],
        n = await this.getWorkspaceTasks();
      for (const [, i] of n) {
        if (i.configurations) for (const r in i.configurations.byIdentifier) {
          const s = i.configurations.byIdentifier[r];
          t(s, i.workspaceFolder) && e.push(s);
        }
        if (i.set) for (const r of i.set.tasks) t(r, i.workspaceFolder) && e.push(r);
      }
      return e;
    }
    async _findWorkspaceTasksInGroup(t, e) {
      return this._findWorkspaceTasks(n => {
        const i = n.configurationProperties.group;
        return i && typeof i != "string" ? i._id === t._id && (!e || !!i.isDefault) : !1;
      });
    }
    async getTask(t, e, n = !1, i = void 0) {
      if (!(await this._trust())) return;
      const r = Zo(t) ? t : ZOb(t) ? t.name : t.configuration ? Ta(t.configuration) : void 0;
      if (this.ignoredWorkspaceFolders.some(u => u.name === r)) return Promise.reject(new Error(D(9772, null, r)));
      const s = Zo(e) ? e : Oct.createTaskIdentifier(e, console);
      if (s === void 0) return Promise.resolve(void 0);
      const o = mon.getKey(t),
        a = await this._findWorkspaceTasks((u, d) => {
          const h = mon.getKey(d);
          return h !== o && h !== zVe ? !1 : u.matches(s, n);
        });
      if (a.sort(u => u._source.kind === iw.Extension ? 1 : -1), a.length > 0) {
        const u = a[0];
        return LX.is(u) ? this.tryResolveTask(u) : u;
      }
      const l = await this._getGroupedTasks({
        type: i
      });
      let c = l.get(t);
      if (c = c.concat(l.get(zVe)), !!c) return c = c.filter(u => u.matches(s, n)).sort(u => u._source.kind === iw.Extension ? 1 : -1), c.length > 0 ? c[0] : void 0;
    }
    async tryResolveTask(t) {
      if (!(await this._trust())) return;
      await this._activateTaskProviders(t.type);
      let e,
        n = !1;
      for (const [r, s] of this._providers) {
        const o = this._providerTypes.get(r);
        if (t.type === o) {
          if (o && !this._isTaskProviderEnabled(o)) {
            n = !0;
            continue;
          }
          e = s;
          break;
        }
      }
      if (!e) {
        n && this._log(D(9773, null, t.configures.type));
        return;
      }
      try {
        const r = await e.resolveTask(t);
        if (r && r._id === t._id) return $Xi(r, t);
      } catch {}
      const i = await this.tasks({
        type: t.type
      });
      for (const r of i) if (r._id === t._id) return $Xi(r, t);
    }
    async tasks(t) {
      return (await this._trust()) ? this._versionAndEngineCompatible(t) ? this._getGroupedTasks(t).then(e => this.applyFilterToTaskMap(t, e)) : Promise.resolve([]) : [];
    }
    async getKnownTasks(t) {
      return this._versionAndEngineCompatible(t) ? this._getGroupedTasks(t, !0, !0).then(e => this.applyFilterToTaskMap(t, e)) : Promise.resolve([]);
    }
    taskTypes() {
      const t = [];
      if (this._isProvideTasksEnabled()) for (const e of B9e.all()) this._isTaskProviderEnabled(e.taskType) && t.push(e.taskType);
      return t;
    }
    createSorter() {
      return new qag(this._contextService.getWorkspace() ? this._contextService.getWorkspace().folders : []);
    }
    _isActive() {
      return this._taskSystem ? this._taskSystem.isActive() : Promise.resolve(!1);
    }
    async getActiveTasks() {
      return this._taskSystem ? this._taskSystem.getActiveTasks() : [];
    }
    async getBusyTasks() {
      return this._taskSystem ? this._taskSystem.getBusyTasks() : [];
    }
    getRecentlyUsedTasksV1() {
      if (this._recentlyUsedTasksV1) return this._recentlyUsedTasksV1;
      const t = this._configurationService.getValue(pZs);
      this._recentlyUsedTasksV1 = new Mv(t);
      const e = this._storageService.get(KU.RecentlyUsedTasks_Key, 1);
      if (e) try {
        const n = JSON.parse(e);
        if (Array.isArray(n)) for (const i of n) this._recentlyUsedTasksV1.set(i, i);
      } catch {}
      return this._recentlyUsedTasksV1;
    }
    applyFilterToTaskMap(t, e) {
      if (!t || !t.type) return e.all();
      const n = [];
      return e.forEach(i => {
        for (const r of i) if (B$.is(r) && (r.defines.type === t.type || r._source.label === t.type)) n.push(r);else if (sx.is(r)) if (r.type === t.type) n.push(r);else {
          const s = r.customizes();
          s && s.type === t.type && n.push(r);
        }
      }), n;
    }
    _getTasksFromStorage(t) {
      return t === "persistent" ? this._getPersistentTasks() : this._getRecentTasks();
    }
    _getRecentTasks() {
      if (this._recentlyUsedTasks) return this._recentlyUsedTasks;
      const t = this._configurationService.getValue(pZs);
      this._recentlyUsedTasks = new Mv(t);
      const e = this._storageService.get(KU.RecentlyUsedTasks_KeyV2, 1);
      if (e) try {
        const n = JSON.parse(e);
        if (Array.isArray(n)) for (const i of n) this._recentlyUsedTasks.set(i[0], i[1]);
      } catch {}
      return this._recentlyUsedTasks;
    }
    _getPersistentTasks() {
      if (this._persistentTasks) return this._log(D(9774, null, this._persistentTasks.size), !0), this._persistentTasks;
      this._persistentTasks = new Mv(10);
      const t = this._storageService.get(KU.PersistentTasks_Key, 1);
      if (t) try {
        const e = JSON.parse(t);
        if (Array.isArray(e)) for (const n of e) this._persistentTasks.set(n[0], n[1]);
      } catch {}
      return this._persistentTasks;
    }
    _getFolderFromTaskKey(t) {
      const e = JSON.parse(t);
      return {
        folder: e.folder,
        isWorkspaceFile: e.id?.endsWith(iw.WorkspaceFile)
      };
    }
    async getSavedTasks(t) {
      const e = Object.create(null);
      this.workspaceFolders.forEach(c => {
        e[c.uri.toString()] = c;
      });
      const n = new Map(),
        i = new Map(),
        r = this._getTasksFromStorage(t),
        s = [];
      this._log(D(9775, null), !0);
      function o(c, u, d) {
        u && !c.has(u) && c.set(u, []), u && (e[u] || u === zVe) && d && c.get(u).push(d);
      }
      for (const c of r.entries()) try {
        const u = c[0],
          d = JSON.parse(c[1]),
          h = this._getFolderFromTaskKey(u);
        this._log(D(9776, null, u, d, h.folder), !0), o(h.isWorkspaceFile ? i : n, h.folder, d);
      } catch (u) {
        this._log(D(9777, null, u), !0);
      }
      const a = new Map();
      async function l(c, u, d) {
        for (const h of u.keys()) {
          const p = [],
            f = Object.create(null),
            g = e[h] ? d ? kmt.WorkspaceFile : kmt.TasksJson : kmt.User;
          await c._computeTasksForSingleConfig(e[h] ?? (await c._getAFolder()), {
            version: "2.0.0",
            tasks: u.get(h)
          }, 0, p, f, g, !0), p.forEach(_ => {
            const b = _.getKey();
            b && a.set(b, _);
          });
          for (const _ in f) {
            const b = f[_].getKey();
            b && a.set(b, f[_]);
          }
        }
      }
      await l(this, n, !1), await l(this, i, !0);
      for (const c of r.keys()) a.has(c) ? (s.push(a.get(c)), this._log(D(9778, null, c), !0)) : this._log(D(9779, null, c), !0);
      return s;
    }
    removeRecentlyUsedTask(t) {
      this._getTasksFromStorage("historical").has(t) && (this._getTasksFromStorage("historical").delete(t), this._saveRecentlyUsedTasks());
    }
    removePersistentTask(t) {
      this._log(D(9780, null, t), !0), this._getTasksFromStorage("persistent").has(t) && (this._getTasksFromStorage("persistent").delete(t), this._savePersistentTasks());
    }
    _setTaskLRUCacheLimit() {
      const t = this._configurationService.getValue(pZs);
      this._recentlyUsedTasks && (this._recentlyUsedTasks.limit = t);
    }
    async _setRecentlyUsedTask(t) {
      let e = t.getKey();
      if (!OTe.is(t) && e) {
        const n = this._createCustomizableTask(t);
        if (B$.is(t) && n) {
          const i = [],
            r = Object.create(null);
          await this._computeTasksForSingleConfig(t._source.workspaceFolder ?? this.workspaceFolders[0], {
            version: "2.0.0",
            tasks: [n]
          }, 0, i, r, kmt.TasksJson, !0);
          for (const s in r) e = r[s].getKey();
        }
        this._getTasksFromStorage("historical").set(e, JSON.stringify(n)), this._saveRecentlyUsedTasks();
      }
    }
    _saveRecentlyUsedTasks() {
      if (!this._recentlyUsedTasks) return;
      const t = this._configurationService.getValue(pZs);
      if (t === 0) return;
      let e = [...this._recentlyUsedTasks.keys()];
      e.length > t && (e = e.slice(0, t));
      const n = [];
      for (const i of e) n.push([i, this._recentlyUsedTasks.get(i, r$e.None)]);
      this._storageService.store(KU.RecentlyUsedTasks_KeyV2, JSON.stringify(n), 1, 1);
    }
    async _setPersistentTask(t) {
      if (!this._configurationService.getValue("task.reconnection")) return;
      let e = t.getKey();
      if (!OTe.is(t) && e) {
        const n = this._createCustomizableTask(t);
        if (B$.is(t) && n) {
          const i = [],
            r = Object.create(null);
          await this._computeTasksForSingleConfig(t._source.workspaceFolder ?? this.workspaceFolders[0], {
            version: "2.0.0",
            tasks: [n]
          }, 0, i, r, kmt.TasksJson, !0);
          for (const s in r) e = r[s].getKey();
        }
        if (!t.configurationProperties.isBackground) return;
        this._log(D(9781, null, e), !0), this._getTasksFromStorage("persistent").set(e, JSON.stringify(n)), this._savePersistentTasks();
      }
    }
    _savePersistentTasks() {
      this._persistentTasks = this._getTasksFromStorage("persistent");
      const t = [...this._persistentTasks.keys()],
        e = [];
      for (const n of t) e.push([n, this._persistentTasks.get(n, r$e.None)]);
      this._log(D(9782, null, t.join(", ")), !0), this._storageService.store(KU.PersistentTasks_Key, JSON.stringify(e), 1, 1);
    }
    _openDocumentation() {
      this._openerService.open(st.parse("https://code.visualstudio.com/docs/editor/tasks#_defining-a-problem-matcher"));
    }
    async _findSingleWorkspaceTaskOfGroup(t) {
      const e = await this._findWorkspaceTasksInGroup(t, !0);
      if (e.length === 1 && typeof e[0].configurationProperties.group != "string" && e[0].configurationProperties.group?.isDefault) {
        let n;
        if (LX.is(e[0]) ? n = await this.tryResolveTask(e[0]) : n = e[0], n) return this.run(n, void 0, 1);
      }
    }
    async _build() {
      const t = await this._findSingleWorkspaceTaskOfGroup(GO.Build);
      return t || this._getGroupedTasksAndExecute();
    }
    async _runTest() {
      const t = await this._findSingleWorkspaceTaskOfGroup(GO.Test);
      return t || this._getGroupedTasksAndExecute(!0);
    }
    async _getGroupedTasksAndExecute(t) {
      const e = await this._getGroupedTasks(),
        n = this._createRunnableTask(e, t ? GO.Test : GO.Build);
      if (!n || !n.task) throw t ? this.schemaVersion === 1 ? new O8e(Wa.Info, D(9783, null), 3) : new O8e(Wa.Info, D(9784, null), 3) : this.schemaVersion === 1 ? new O8e(Wa.Info, D(9785, null), 2) : new O8e(Wa.Info, D(9786, null), 2);
      let i;
      try {
        i = await this._executeTask(n.task, n.resolver, 1);
      } catch (r) {
        return this._handleError(r), Promise.reject(r);
      }
      return i;
    }
    async run(t, e, n = 0) {
      if (!(await this._trust())) return;
      if (!t) throw new O8e(Wa.Info, D(9787, null), 5);
      const i = this._createResolver();
      let r;
      try {
        if (e && e.attachProblemMatcher && this._shouldAttachProblemMatcher(t) && !OTe.is(t)) {
          const s = await this._attachProblemMatcher(t);
          s && (r = await this._executeTask(s, i, n));
        } else r = await this._executeTask(t, i, n);
        return r;
      } catch (s) {
        return this._handleError(s), Promise.reject(s);
      }
    }
    _isProvideTasksEnabled() {
      return this._configurationService.getValue("task.autoDetect") === "on";
    }
    _isProblemMatcherPromptEnabled(t) {
      const e = this._configurationService.getValue(oJc);
      return lP(e) ? !e : t === void 0 ? !0 : !e[t];
    }
    _getTypeForTask(t) {
      let e;
      return sx.is(t) ? e = t._source.config.element.type : e = t.getDefinition().type, e;
    }
    _shouldAttachProblemMatcher(t) {
      return this._isProblemMatcherPromptEnabled(this._getTypeForTask(t)) === !1 || !this._canCustomize(t) || t.configurationProperties.group !== void 0 && t.configurationProperties.group !== GO.Build || t.configurationProperties.problemMatchers !== void 0 && t.configurationProperties.problemMatchers.length > 0 ? !1 : B$.is(t) ? !t.hasDefinedMatchers && !!t.configurationProperties.problemMatchers && t.configurationProperties.problemMatchers.length === 0 : sx.is(t) ? t._source.config.element.problemMatcher === void 0 && !t.hasDefinedMatchers : !1;
    }
    async _updateNeverProblemMatcherSetting(t) {
      const e = this._configurationService.getValue(oJc);
      if (e === !0) return;
      let n;
      return e !== !1 ? n = e : n = Object.create(null), n[t] = !0, this._configurationService.updateValue(oJc, n);
    }
    async _attachProblemMatcher(t) {
      let e = [];
      for (const r of Pre.keys()) {
        const s = Pre.get(r);
        s.deprecated || (s.name === s.label ? e.push({
          label: s.name,
          matcher: s
        }) : e.push({
          label: s.label,
          description: `$${s.name}`,
          matcher: s
        }));
      }
      if (e.length === 0) return;
      e = e.sort((r, s) => r.label && s.label ? r.label.localeCompare(s.label) : 0), e.unshift({
        type: "separator",
        label: D(9788, null)
      });
      let n;
      sx.is(t) ? n = t._source.config.element.type : n = t.getDefinition().type, e.unshift({
        label: D(9789, null),
        matcher: void 0
      }, {
        label: D(9790, null),
        matcher: void 0,
        never: !0
      }, {
        label: D(9791, null, n),
        matcher: void 0,
        setting: n
      }, {
        label: D(9792, null),
        matcher: void 0,
        learnMore: !0
      });
      const i = await this._quickInputService.pick(e, {
        placeHolder: D(9793, null)
      });
      if (!i) return t;
      if (i.learnMore) {
        this._openDocumentation();
        return;
      }
      if (i.never) return this.customize(t, {
        problemMatcher: []
      }, !0), t;
      if (i.matcher) {
        const r = t.clone(),
          s = `$${i.matcher.name}`,
          o = {
            problemMatcher: [s]
          };
        r.configurationProperties.problemMatchers = [s];
        const a = Pre.get(i.matcher.name);
        return a && a.watching !== void 0 && (o.isBackground = !0, r.configurationProperties.isBackground = !0), this.customize(t, o, !0), r;
      }
      return i.setting && (await this._updateNeverProblemMatcherSetting(i.setting)), t;
    }
    async _getTasksForGroup(t, e) {
      const n = await this._getGroupedTasks(void 0, e),
        i = [];
      return n.forEach(r => {
        for (const s of r) GO.from(s.configurationProperties.group)?._id === t._id && i.push(s);
      }), i;
    }
    needsFolderQualification() {
      return this._contextService.getWorkbenchState() === 3;
    }
    _canCustomize(t) {
      return this.schemaVersion !== 2 ? !1 : sx.is(t) ? !0 : B$.is(t) ? !!t.getWorkspaceFolder() : !1;
    }
    async _formatTaskForJson(t, e) {
      let n,
        i = "";
      try {
        n = await this._textModelResolverService.createModelReference(t);
        const r = n.object.textEditorModel,
          {
            tabSize: s,
            insertSpaces: o
          } = r.getOptions(),
          a = r.getEOL();
        let l = Qrs(e, {
          eol: a,
          tabSize: s,
          insertSpaces: o
        });
        const c = new RegExp(a + (o ? " ".repeat(s) : "\\t"), "g");
        l = l.replace(c, a + (o ? " ".repeat(s * 3) : "			"));
        const u = o ? " ".repeat(s * 2) : "		";
        i = u + l.slice(0, l.length - 1) + u + l.slice(l.length - 1);
      } finally {
        n?.dispose();
      }
      return i;
    }
    async _openEditorAtTask(t, e, n = -1) {
      if (t === void 0) return Promise.resolve(!1);
      const r = (await this._fileService.readFile(t)).value;
      if (!r || !e) return !1;
      const s = r.toString();
      let o;
      if (n !== -1) {
        const d = this._configurationService.getValue("tasks", {
          resource: t
        });
        d.tasks && d.tasks.length > n && (o = await this._formatTaskForJson(t, d.tasks[n]));
      }
      o || (typeof e == "string" ? o = e : o = await this._formatTaskForJson(t, e));
      const a = s.indexOf(o);
      let l = 1;
      for (let d = 0; d < a; d++) s.charAt(d) === `
` && l++;
      let c = l;
      for (let d = 0; d < o.length; d++) o.charAt(d) === `
` && c++;
      const u = l > 1 ? {
        startLineNumber: l,
        startColumn: l === c ? 4 : 3,
        endLineNumber: c,
        endColumn: l === c ? void 0 : 4
      } : void 0;
      return await this._editorService.openEditor({
        resource: t,
        options: {
          pinned: !1,
          forceReload: !0,
          selection: u,
          selectionRevealType: 1
        }
      }), !!u;
    }
    _createCustomizableTask(t) {
      let e;
      const n = sx.is(t) || LX.is(t) ? t._source.config : void 0;
      if (n && n.element) e = {
        ...n.element
      };else if (B$.is(t)) {
        e = {};
        const i = Object.assign(Object.create(null), t.defines);
        delete i._key, Object.keys(i).forEach(r => e[r] = i[r]), t.configurationProperties.problemMatchers && t.configurationProperties.problemMatchers.length > 0 && o$e(t.configurationProperties.problemMatchers) && (e.problemMatcher = t.configurationProperties.problemMatchers), t.configurationProperties.group && (e.group = k$n.to(t.configurationProperties.group));
      }
      if (e) return (e.problemMatcher === void 0 && t.configurationProperties.problemMatchers === void 0 || t.configurationProperties.problemMatchers && t.configurationProperties.problemMatchers.length === 0) && (e.problemMatcher = []), t._source.label !== "Workspace" ? e.label = t.configurationProperties.identifier : e.label = t._label, e.detail = t.configurationProperties.detail, e;
    }
    async customize(t, e, n) {
      if (!(await this._trust())) return;
      const i = t.getWorkspaceFolder();
      if (!i) return Promise.resolve(void 0);
      const r = this._getConfiguration(i, t._source.kind);
      if (r.hasParseErrors) return this._notificationService.warn(D(9794, null)), Promise.resolve(void 0);
      const s = r.config,
        o = this._createCustomizableTask(t);
      if (!o) return Promise.resolve(void 0);
      const a = sx.is(t) ? t._source.config.index : void 0;
      if (e) for (const l of Object.getOwnPropertyNames(e)) {
        const c = e[l];
        c != null && (o[l] = c);
      }
      if (s) a === -1 && e ? e.problemMatcher !== void 0 ? (s.problemMatcher = e.problemMatcher, await this._writeConfiguration(i, "tasks.problemMatchers", s.problemMatcher, t._source.kind)) : e.group !== void 0 && (s.group = e.group, await this._writeConfiguration(i, "tasks.group", s.group, t._source.kind)) : (Array.isArray(s.tasks) || (s.tasks = []), a === void 0 ? s.tasks.push(o) : s.tasks[a] = o, await this._writeConfiguration(i, "tasks.tasks", s.tasks, t._source.kind));else {
        const l = {
          version: "2.0.0",
          tasks: [o]
        };
        let c = ["{", D(9795, null)].join(`
`) + JSON.stringify(l, null, "	").substr(1);
        const u = this._configurationService.getValue();
        u.editor.insertSpaces && (c = c.replace(/(\n)(\t+)/g, (d, h, p) => h + " ".repeat(p.length * u.editor.tabSize))), await this._textFileService.create([{
          resource: i.toResource(".vscode/tasks.json"),
          value: c
        }]);
      }
      n && this._openEditorAtTask(this._getResourceForTask(t), o);
    }
    _writeConfiguration(t, e, n, i) {
      let r;
      switch (i) {
        case iw.User:
          r = 2;
          break;
        case iw.WorkspaceFile:
          r = 5;
          break;
        default:
          this._contextService.getWorkbenchState() === 2 ? r = 5 : this._contextService.getWorkbenchState() === 3 && (r = 6);
      }
      if (r) return this._configurationService.updateValue(e, n, {
        resource: t.uri
      }, r);
    }
    _getResourceForKind(t) {
      switch (this._updateSetup(), t) {
        case iw.User:
          return js(Dc(this._preferencesService.userSettingsResource), "tasks.json");
        case iw.WorkspaceFile:
          if (this._workspace && this._workspace.configuration) return this._workspace.configuration;
        default:
          return;
      }
    }
    _getResourceForTask(t) {
      if (sx.is(t)) {
        let e = this._getResourceForKind(t._source.kind);
        if (!e) {
          const n = t.getWorkspaceFolder();
          n ? e = n.toResource(t._source.config.file) : e = this.workspaceFolders[0].uri;
        }
        return e;
      } else return t.getWorkspaceFolder().toResource(".vscode/tasks.json");
    }
    async openConfig(t) {
      let e;
      return t ? e = this._getResourceForTask(t) : e = this._workspaceFolders && this._workspaceFolders.length > 0 ? this._workspaceFolders[0].toResource(".vscode/tasks.json") : void 0, this._openEditorAtTask(e, t ? t._label : void 0, t ? t._source.config.index : -1);
    }