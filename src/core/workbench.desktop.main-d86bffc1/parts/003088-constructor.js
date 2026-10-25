constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X) {
      super(), this._configurationService = e, this._markerService = t, this._outputService = n, this._paneCompositeService = i, this._viewsService = r, this._commandService = s, this._editorService = o, this._fileService = a, this._contextService = c, this._telemetryService = l, this._textFileService = u, this._modelService = h, this._extensionService = p, this._quickInputService = g, this._configurationResolverService = f, this._terminalService = v, this._terminalGroupService = b, this._storageService = y, this._progressService = w, this._openerService = E, this._dialogService = x, this._notificationService = A, this._contextKeyService = M, this._environmentService = D, this._terminalProfileResolverService = L, this._pathService = O, this._textModelResolverService = F, this._preferencesService = H, this._viewDescriptorService = B, this._workspaceTrustRequestService = G, this._workspaceTrustManagementService = j, this._logService = q, this._themeService = z, this._lifecycleService = Y, this._instantiationService = X, this._tasksReconnected = !1, this._taskSystemListeners = this._register(new on()), this._upgradeOnTrust = this._register(new on()), this._onDidRegisterSupportedExecutions = this._register(new be()), this._onDidRegisterAllSupportedExecutions = this._register(new be()), this._onDidChangeTaskSystemInfo = this._register(new be()), this._willRestart = !1, this.onDidChangeTaskSystemInfo = this._onDidChangeTaskSystemInfo.event, this._onDidReconnectToTasks = this._register(new be()), this.onDidReconnectToTasks = this._onDidReconnectToTasks.event, this._onDidChangeTaskConfig = this._register(new be()), this.onDidChangeTaskConfig = this._onDidChangeTaskConfig.event, this._onDidChangeTaskProviders = this._register(new be()), this.onDidChangeTaskProviders = this._onDidChangeTaskProviders.event, this._activatedTaskProviders = new Set(), this._whenTaskSystemReady = It.toPromise(this.onDidChangeTaskSystemInfo), this._workspaceTasksPromise = void 0, this._taskSystem = void 0, this._outputChannelId = Jbe(OB.OutputChannelId, this._contextService.getWorkspace().id), yn.as(o9.OutputChannels).registerChannel({
        id: this._outputChannelId,
        label: OB.OutputChannelLabel,
        log: !1,
        workspaceId: this._contextService.getWorkspace().id
      }), this._outputChannel = this._outputService.getChannel(this._outputChannelId), this._providers = new Map(), this._providerTypes = new Map(), this._taskSystemInfos = new Map(), this._register(this._contextService.onDidChangeWorkspaceFolders(() => {
        const K = this._computeWorkspaceFolderSetup();
        return this.executionEngine !== K[2] && (this._disposeTaskSystemListeners(), this._taskSystem = void 0), this._updateSetup(K), this._updateWorkspaceTasks(2);
      })), this._register(this._configurationService.onDidChangeConfiguration(async K => {
        if (!K.affectsConfiguration("tasks") || !this._taskSystem && !this._workspaceTasksPromise) return;
        (!this._taskSystem || this._taskSystem instanceof kAr) && this._outputChannel.clear(), K.affectsConfiguration("task.reconnection") && (this._configurationService.getValue("task.reconnection") || (this._persistentTasks?.clear(), this._storageService.remove(OB.PersistentTasks_Key, 1))), this._setTaskLRUCacheLimit();
        const Q = await this._updateWorkspaceTasks(3);
        this._onDidChangeTaskConfig.fire();
        const te = this._taskSystem,
          ee = te?.lastTask;
        if (ee) for (const [ne, oe] of Q) {
          const ce = oe.set?.tasks.find(le => le._id === ee.task._id);
          if (ne !== "setting" && ce) {
            const le = new SBm(ce, ee.resolver, Lsn.command);
            le.resolvedVariables = ee.resolvedVariables, le.systemInfo = ee.systemInfo, le.workspaceFolder = ee.workspaceFolder, le.shellLaunchConfig = ee.shellLaunchConfig, te.lastTask = le;
            break;
          }
        }
      })), this._taskRunningState = x_r.bindTo(M), this._onDidStateChange = this._register(new be()), this._registerCommands().then(() => l9p.bindTo(this._contextKeyService).set(!0)), u9p.bindTo(this._contextKeyService).set(Fl && !Z.getConnection()?.remoteAuthority), this._configurationResolverService.contributeVariable("defaultBuildTask", async () => {
        let K = await this._getTasksForGroup(gP.Build, !0);
        if (K.length > 0) {
          const ne = this._getDefaultTasks(K);
          if (ne.length === 1) return ne[0]._label;
        }
        K = await this._getTasksForGroup(gP.Build);
        const Q = this._getDefaultTasks(K);
        if (Q.length === 1) return Q[0]._label;
        Q.length && (K = Q);
        let te;
        K && K.length > 0 && (te = await this._showQuickPick(K, k(9758, null)));
        const ee = te ? te.task : void 0;
        if (ee) return ee._label;
      }), this._register(this._lifecycleService.onBeforeShutdown(K => {
        this._willRestart = K.reason !== 3;
      })), this._register(this.onDidStateChange(K => {
        if (this._log(k(9759, null, K.kind), !0), K.kind !== xw.Changed) if ((this._willRestart || K.kind === xw.Terminated && K.exitReason === rj.User) && K.taskId) {
          const Q = K.__task.getKey();
          Q && this.removePersistentTask(Q);
        } else K.kind === xw.Start && K.__task && K.__task.getWorkspaceFolder() && this._setPersistentTask(K.__task);
      })), this._waitForAllSupportedExecutions = new Promise(K => {
        It.once(this._onDidRegisterAllSupportedExecutions.event)(() => K());
      }), this._terminalService.getReconnectedTerminals("Task")?.length ? this._attemptTaskReconnection() : this._terminalService.whenConnected.then(() => {
        this._terminalService.getReconnectedTerminals("Task")?.length ? this._attemptTaskReconnection() : (this._tasksReconnected = !0, this._onDidReconnectToTasks.fire());
      }), this._upgrade();
    }
    get isReconnected() {
      return this._tasksReconnected;
    }
    registerSupportedExecutions(e, t, n) {
      e !== void 0 && c9p.bindTo(this._contextKeyService).set(e);
      const i = !!yrt.getValue(this._contextKeyService);
      t !== void 0 && zWn.bindTo(this._contextKeyService).set(t && !i), n !== void 0 && D_r.bindTo(this._contextKeyService).set(n && !i), this._workspaceTasksPromise = void 0, this._onDidRegisterSupportedExecutions.fire(), (Fl || e && t && n) && this._onDidRegisterAllSupportedExecutions.fire();
    }
    _attemptTaskReconnection() {
      if (this._lifecycleService.startupKind !== 3 && (this._log(k(9760, null), !0), this._tasksReconnected = !0, this._storageService.remove(OB.PersistentTasks_Key, 1)), !this._configurationService.getValue("task.reconnection") || this._tasksReconnected) {
        this._log(k(9761, null, this._configurationService.getValue("task.reconnection"), this._tasksReconnected), !0), this._tasksReconnected = !0;
        return;
      }
      this._log(k(9762, null), !0), this.getWorkspaceTasks(4).then(async () => {
        this._tasksReconnected = await this._reconnectTasks(), this._log(k(9763, null), !0), this._onDidReconnectToTasks.fire();
      });
    }
    async _reconnectTasks() {
      const e = await this.getSavedTasks("persistent");
      if (!e.length) return this._log(k(9764, null), !0), !0;
      const t = e.map(n => n._label).join(", ");
      this._log(k(9765, null, t), !0);
      for (const n of e) if (gj.is(n)) {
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
      this._register(xi.registerCommand({
        id: "workbench.action.tasks.runTask",
        handler: async (e, t) => {
          (await this._trust()) && (await this._runTaskCommand(t));
        },
        metadata: {
          description: "Run Task",
          args: [{
            name: "args",
            isOptional: !0,
            description: k(9766, null),
            schema: {
              anyOf: [{
                type: "string",
                description: k(9767, null)
              }, {
                type: "object",
                properties: {
                  type: {
                    type: "string",
                    description: k(9768, null)
                  },
                  task: {
                    type: "string",
                    description: k(9769, null)
                  }
                }
              }]
            }
          }]
        }
      })), this._register(xi.registerCommand("workbench.action.tasks.reRunTask", async (e, t) => {
        (await this._trust()) && this._reRunTaskCommand();
      })), this._register(xi.registerCommand("workbench.action.tasks.restartTask", async (e, t) => {
        (await this._trust()) && this._runRestartTaskCommand(t);
      })), this._register(xi.registerCommand("workbench.action.tasks.terminate", async (e, t) => {
        (await this._trust()) && this._runTerminateCommand(t);
      })), this._register(xi.registerCommand("workbench.action.tasks.showLog", () => {
        this._showOutput(void 0, !0);
      })), this._register(xi.registerCommand("workbench.action.tasks.build", async () => {
        (await this._trust()) && this._runBuildCommand();
      })), this._register(xi.registerCommand("workbench.action.tasks.test", async () => {
        (await this._trust()) && this._runTestCommand();
      })), this._register(xi.registerCommand("workbench.action.tasks.configureTaskRunner", async () => {
        (await this._trust()) && this._runConfigureTasks();
      })), this._register(xi.registerCommand("workbench.action.tasks.configureDefaultBuildTask", async () => {
        (await this._trust()) && this._runConfigureDefaultBuildTask();
      })), this._register(xi.registerCommand("workbench.action.tasks.configureDefaultTestTask", async () => {
        (await this._trust()) && this._runConfigureDefaultTestTask();
      })), this._register(xi.registerCommand("workbench.action.tasks.showTasks", async () => {
        if (await this._trust()) return this.runShowTasks();
      })), this._register(xi.registerCommand("workbench.action.tasks.toggleProblems", () => this._commandService.executeCommand(bm.TOGGLE_MARKERS_VIEW_ACTION_ID))), this._register(xi.registerCommand("workbench.action.tasks.openUserTasks", async () => {
        const e = this._getResourceForKind(MS.User);
        e && this._openTaskFile(e, MS.User);
      })), this._register(xi.registerCommand("workbench.action.tasks.openWorkspaceFileTasks", async () => {
        const e = this._getResourceForKind(MS.WorkspaceFile);
        e && this._openTaskFile(e, MS.WorkspaceFile);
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
      return this._showIgnoreMessage === void 0 && (this._showIgnoreMessage = !this._storageService.getBoolean(OB.IgnoreTask010DonotShowAgain_key, 1, !1)), this._showIgnoreMessage;
    }
    _getActivationEvents(e) {
      const t = [];
      if (t.push("onCommand:workbench.action.tasks.runTask"), e) t.push(`onTaskType:${e}`);else for (const n of CIe.all()) t.push(`onTaskType:${n.taskType}`);
      return t;
    }
    async _activateTaskProviders(e) {
      await this._extensionService.whenInstalledExtensionsRegistered(), this._activatedTaskProviders.has(e ?? "all") || this._log("Activating task providers " + (e ?? "all")), (await op(Promise.all(this._getActivationEvents(e).map(i => this._extensionService.activateByEvent(i))), 5e3, () => console.warn("Timed out activating extensions for task providers"))) && this._activatedTaskProviders.add(e ?? "all");
    }
    _updateSetup(e) {
      if (e || (e = this._computeWorkspaceFolderSetup()), this._workspaceFolders = e[0], this._ignoredWorkspaceFolders) if (this._ignoredWorkspaceFolders.length !== e[1].length) this._showIgnoreMessage = void 0;else {
        const t = new Set();
        this._ignoredWorkspaceFolders.forEach(n => t.add(n.uri.toString()));
        for (const n of e[1]) if (!t.has(n.uri.toString())) {
          this._showIgnoreMessage = void 0;
          break;
        }
      }
      this._ignoredWorkspaceFolders = e[1], this._executionEngine = e[2], this._schemaVersion = e[3], this._workspace = e[4];
    }
    _showOutput(e = 1, t) {
      !yrt.getValue(this._contextKeyService) && (e === 1 || e === 3) && (t ? this._outputService.showChannel(this._outputChannel.id, !0) : this._notificationService.prompt(Ws.Warning, k(9770, null), [{
        label: k(9771, null),
        run: () => {
          this._outputService.showChannel(this._outputChannel.id, !0);
        }
      }]));
    }
    _disposeTaskSystemListeners() {
      this._taskSystemListeners.clear();
    }
    registerTaskProvider(e, t) {
      if (!e) return {
        dispose: () => {}
      };
      const n = OB._nextHandle++;
      return this._providers.set(n, e), this._providerTypes.set(n, t), this._onDidChangeTaskProviders.fire(), {
        dispose: () => {
          this._providers.delete(n), this._providerTypes.delete(n), this._onDidChangeTaskProviders.fire();
        }
      };
    }
    get hasTaskSystemInfo() {
      const e = Array.from(this._taskSystemInfos.values()).flat().length;
      return this._environmentService.remoteAuthority ? e > 1 : e > 0;
    }
    registerTaskSystem(e, t) {
      if (t.platform === dS.Web && (e = this.workspaceFolders.length ? this.workspaceFolders[0].uri.scheme : e), !this._taskSystemInfos.has(e)) this._taskSystemInfos.set(e, [t]);else {
        const n = this._taskSystemInfos.get(e);
        t.platform === dS.Web ? n.push(t) : n.unshift(t);
      }
      this.hasTaskSystemInfo && this._onDidChangeTaskSystemInfo.fire();
    }
    _getTaskSystemInfo(e) {
      const t = this._taskSystemInfos.get(e);
      return t && t.length ? t[0] : void 0;
    }
    extensionCallbackTaskComplete(e, t) {
      return this._taskSystem ? this._taskSystem.customExecutionComplete(e, t) : Promise.resolve();
    }
    async _findWorkspaceTasks(e) {
      const t = [],
        n = await this.getWorkspaceTasks();
      for (const [, i] of n) {
        if (i.configurations) for (const r in i.configurations.byIdentifier) {
          const s = i.configurations.byIdentifier[r];
          e(s, i.workspaceFolder) && t.push(s);
        }
        if (i.set) for (const r of i.set.tasks) e(r, i.workspaceFolder) && t.push(r);
      }
      return t;
    }
    async _findWorkspaceTasksInGroup(e, t) {
      return this._findWorkspaceTasks(n => {
        const i = n.configurationProperties.group;
        return i && typeof i != "string" ? i._id === e._id && (!t || !!i.isDefault) : !1;
      });
    }
    async getTask(e, t, n = !1, i = void 0) {
      if (!(await this._trust())) return;
      const r = ns(e) ? e : MBm(e) ? e.name : e.configuration ? _o(e.configuration) : void 0;
      if (this.ignoredWorkspaceFolders.some(u => u.name === r)) return Promise.reject(new Error(k(9772, null, r)));
      const s = ns(t) ? t : uWe.createTaskIdentifier(t, console);
      if (s === void 0) return Promise.resolve(void 0);
      const o = XMt.getKey(e),
        a = await this._findWorkspaceTasks((u, h) => {
          const p = XMt.getKey(h);
          return p !== o && p !== lWe ? !1 : u.matches(s, n);
        });
      if (a.sort(u => u._source.kind === MS.Extension ? 1 : -1), a.length > 0) {
        const u = a[0];
        return gj.is(u) ? this.tryResolveTask(u) : u;
      }
      const c = await this._getGroupedTasks({
        type: i
      });
      let l = c.get(e);
      if (l = l.concat(c.get(lWe)), !!l) return l = l.filter(u => u.matches(s, n)).sort(u => u._source.kind === MS.Extension ? 1 : -1), l.length > 0 ? l[0] : void 0;
    }
    async tryResolveTask(e) {
      if (!(await this._trust())) return;
      await this._activateTaskProviders(e.type);
      let t,
        n = !1;
      for (const [r, s] of this._providers) {
        const o = this._providerTypes.get(r);
        if (e.type === o) {
          if (o && !this._isTaskProviderEnabled(o)) {
            n = !0;
            continue;
          }
          t = s;
          break;
        }
      }
      if (!t) {
        n && this._log(k(9773, null, e.configures.type));
        return;
      }
      try {
        const r = await t.resolveTask(e);
        if (r && r._id === e._id) return YQn(r, e);
      } catch {}
      const i = await this.tasks({
        type: e.type
      });
      for (const r of i) if (r._id === e._id) return YQn(r, e);
    }
    async tasks(e) {
      return (await this._trust()) ? this._versionAndEngineCompatible(e) ? this._getGroupedTasks(e).then(t => this.applyFilterToTaskMap(e, t)) : Promise.resolve([]) : [];
    }
    async getKnownTasks(e) {
      return this._versionAndEngineCompatible(e) ? this._getGroupedTasks(e, !0, !0).then(t => this.applyFilterToTaskMap(e, t)) : Promise.resolve([]);
    }
    taskTypes() {
      const e = [];
      if (this._isProvideTasksEnabled()) for (const t of CIe.all()) this._isTaskProviderEnabled(t.taskType) && e.push(t.taskType);
      return e;
    }
    createSorter() {
      return new d4b(this._contextService.getWorkspace() ? this._contextService.getWorkspace().folders : []);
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
      const e = this._configurationService.getValue(wAr);
      this._recentlyUsedTasksV1 = new ug(e);
      const t = this._storageService.get(OB.RecentlyUsedTasks_Key, 1);
      if (t) try {
        const n = JSON.parse(t);
        if (Array.isArray(n)) for (const i of n) this._recentlyUsedTasksV1.set(i, i);
      } catch {}
      return this._recentlyUsedTasksV1;
    }
    applyFilterToTaskMap(e, t) {
      if (!e || !e.type) return t.all();
      const n = [];
      return t.forEach(i => {
        for (const r of i) if (F4.is(r) && (r.defines.type === e.type || r._source.label === e.type)) n.push(r);else if (VR.is(r)) if (r.type === e.type) n.push(r);else {
          const s = r.customizes();
          s && s.type === e.type && n.push(r);
        }
      }), n;
    }
    _getTasksFromStorage(e) {
      return e === "persistent" ? this._getPersistentTasks() : this._getRecentTasks();
    }
    _getRecentTasks() {
      if (this._recentlyUsedTasks) return this._recentlyUsedTasks;
      const e = this._configurationService.getValue(wAr);
      this._recentlyUsedTasks = new ug(e);
      const t = this._storageService.get(OB.RecentlyUsedTasks_KeyV2, 1);
      if (t) try {
        const n = JSON.parse(t);
        if (Array.isArray(n)) for (const i of n) this._recentlyUsedTasks.set(i[0], i[1]);
      } catch {}
      return this._recentlyUsedTasks;
    }
    _getPersistentTasks() {
      if (this._persistentTasks) return this._log(k(9774, null, this._persistentTasks.size), !0), this._persistentTasks;
      this._persistentTasks = new ug(10);
      const e = this._storageService.get(OB.PersistentTasks_Key, 1);
      if (e) try {
        const t = JSON.parse(e);
        if (Array.isArray(t)) for (const n of t) this._persistentTasks.set(n[0], n[1]);
      } catch {}
      return this._persistentTasks;
    }
    _getFolderFromTaskKey(e) {
      const t = JSON.parse(e);
      return {
        folder: t.folder,
        isWorkspaceFile: t.id?.endsWith(MS.WorkspaceFile)
      };
    }
    async getSavedTasks(e) {
      const t = Object.create(null);
      this.workspaceFolders.forEach(l => {
        t[l.uri.toString()] = l;
      });
      const n = new Map(),
        i = new Map(),
        r = this._getTasksFromStorage(e),
        s = [];
      this._log(k(9775, null), !0);
      function o(l, u, h) {
        u && !l.has(u) && l.set(u, []), u && (t[u] || u === lWe) && h && l.get(u).push(h);
      }
      for (const l of r.entries()) try {
        const u = l[0],
          h = JSON.parse(l[1]),
          p = this._getFolderFromTaskKey(u);
        this._log(k(9776, null, u, h, p.folder), !0), o(p.isWorkspaceFile ? i : n, p.folder, h);
      } catch (u) {
        this._log(k(9777, null, u), !0);
      }
      const a = new Map();
      async function c(l, u, h) {
        for (const p of u.keys()) {
          const g = [],
            f = Object.create(null),
            v = t[p] ? h ? Aje.WorkspaceFile : Aje.TasksJson : Aje.User;
          await l._computeTasksForSingleConfig(t[p] ?? (await l._getAFolder()), {
            version: "2.0.0",
            tasks: u.get(p)
          }, 0, g, f, v, !0), g.forEach(b => {
            const y = b.getKey();
            y && a.set(y, b);
          });
          for (const b in f) {
            const y = f[b].getKey();
            y && a.set(y, f[b]);
          }
        }
      }
      await c(this, n, !1), await c(this, i, !0);
      for (const l of r.keys()) a.has(l) ? (s.push(a.get(l)), this._log(k(9778, null, l), !0)) : this._log(k(9779, null, l), !0);
      return s;
    }
    removeRecentlyUsedTask(e) {
      this._getTasksFromStorage("historical").has(e) && (this._getTasksFromStorage("historical").delete(e), this._saveRecentlyUsedTasks());
    }
    removePersistentTask(e) {
      this._log(k(9780, null, e), !0), this._getTasksFromStorage("persistent").has(e) && (this._getTasksFromStorage("persistent").delete(e), this._savePersistentTasks());
    }
    _setTaskLRUCacheLimit() {
      const e = this._configurationService.getValue(wAr);
      this._recentlyUsedTasks && (this._recentlyUsedTasks.limit = e);
    }
    async _setRecentlyUsedTask(e) {
      let t = e.getKey();
      if (!pSe.is(e) && t) {
        const n = this._createCustomizableTask(e);
        if (F4.is(e) && n) {
          const i = [],
            r = Object.create(null);
          await this._computeTasksForSingleConfig(e._source.workspaceFolder ?? this.workspaceFolders[0], {
            version: "2.0.0",
            tasks: [n]
          }, 0, i, r, Aje.TasksJson, !0);
          for (const s in r) t = r[s].getKey();
        }
        this._getTasksFromStorage("historical").set(t, JSON.stringify(n)), this._saveRecentlyUsedTasks();
      }
    }
    _saveRecentlyUsedTasks() {
      if (!this._recentlyUsedTasks) return;
      const e = this._configurationService.getValue(wAr);
      if (e === 0) return;
      let t = [...this._recentlyUsedTasks.keys()];
      t.length > e && (t = t.slice(0, e));
      const n = [];
      for (const i of t) n.push([i, this._recentlyUsedTasks.get(i, MCe.None)]);
      this._storageService.store(OB.RecentlyUsedTasks_KeyV2, JSON.stringify(n), 1, 1);
    }
    async _setPersistentTask(e) {
      if (!this._configurationService.getValue("task.reconnection")) return;
      let t = e.getKey();
      if (!pSe.is(e) && t) {
        const n = this._createCustomizableTask(e);
        if (F4.is(e) && n) {
          const i = [],
            r = Object.create(null);
          await this._computeTasksForSingleConfig(e._source.workspaceFolder ?? this.workspaceFolders[0], {
            version: "2.0.0",
            tasks: [n]
          }, 0, i, r, Aje.TasksJson, !0);
          for (const s in r) t = r[s].getKey();
        }
        if (!e.configurationProperties.isBackground) return;
        this._log(k(9781, null, t), !0), this._getTasksFromStorage("persistent").set(t, JSON.stringify(n)), this._savePersistentTasks();
      }
    }
    _savePersistentTasks() {
      this._persistentTasks = this._getTasksFromStorage("persistent");
      const e = [...this._persistentTasks.keys()],
        t = [];
      for (const n of e) t.push([n, this._persistentTasks.get(n, MCe.None)]);
      this._log(k(9782, null, e.join(", ")), !0), this._storageService.store(OB.PersistentTasks_Key, JSON.stringify(t), 1, 1);
    }
    _openDocumentation() {
      this._openerService.open(Ae.parse("https://code.visualstudio.com/docs/editor/tasks#_defining-a-problem-matcher"));
    }
    async _findSingleWorkspaceTaskOfGroup(e) {
      const t = await this._findWorkspaceTasksInGroup(e, !0);
      if (t.length === 1 && typeof t[0].configurationProperties.group != "string" && t[0].configurationProperties.group?.isDefault) {
        let n;
        if (gj.is(t[0]) ? n = await this.tryResolveTask(t[0]) : n = t[0], n) return this.run(n, void 0, 1);
      }
    }
    async _build() {
      const e = await this._findSingleWorkspaceTaskOfGroup(gP.Build);
      return e || this._getGroupedTasksAndExecute();
    }
    async _runTest() {
      const e = await this._findSingleWorkspaceTaskOfGroup(gP.Test);
      return e || this._getGroupedTasksAndExecute(!0);
    }
    async _getGroupedTasksAndExecute(e) {
      const t = await this._getGroupedTasks(),
        n = this._createRunnableTask(t, e ? gP.Test : gP.Build);
      if (!n || !n.task) throw e ? this.schemaVersion === 1 ? new Rxe(Ws.Info, k(9783, null), 3) : new Rxe(Ws.Info, k(9784, null), 3) : this.schemaVersion === 1 ? new Rxe(Ws.Info, k(9785, null), 2) : new Rxe(Ws.Info, k(9786, null), 2);
      let i;
      try {
        i = await this._executeTask(n.task, n.resolver, 1);
      } catch (r) {
        return this._handleError(r), Promise.reject(r);
      }
      return i;
    }
    async run(e, t, n = 0) {
      if (!(await this._trust())) return;
      if (!e) throw new Rxe(Ws.Info, k(9787, null), 5);
      const i = this._createResolver();
      let r;
      try {
        if (t && t.attachProblemMatcher && this._shouldAttachProblemMatcher(e) && !pSe.is(e)) {
          const s = await this._attachProblemMatcher(e);
          s && (r = await this._executeTask(s, i, n));
        } else r = await this._executeTask(e, i, n);
        return r;
      } catch (s) {
        return this._handleError(s), Promise.reject(s);
      }
    }
    _isProvideTasksEnabled() {
      return this._configurationService.getValue("task.autoDetect") === "on";
    }
    _isProblemMatcherPromptEnabled(e) {
      const t = this._configurationService.getValue(BDa);
      return kI(t) ? !t : e === void 0 ? !0 : !t[e];
    }
    _getTypeForTask(e) {
      let t;
      return VR.is(e) ? t = e._source.config.element.type : t = e.getDefinition().type, t;
    }
    _shouldAttachProblemMatcher(e) {
      return this._isProblemMatcherPromptEnabled(this._getTypeForTask(e)) === !1 || !this._canCustomize(e) || e.configurationProperties.group !== void 0 && e.configurationProperties.group !== gP.Build || e.configurationProperties.problemMatchers !== void 0 && e.configurationProperties.problemMatchers.length > 0 ? !1 : F4.is(e) ? !e.hasDefinedMatchers && !!e.configurationProperties.problemMatchers && e.configurationProperties.problemMatchers.length === 0 : VR.is(e) ? e._source.config.element.problemMatcher === void 0 && !e.hasDefinedMatchers : !1;
    }
    async _updateNeverProblemMatcherSetting(e) {
      const t = this._configurationService.getValue(BDa);
      if (t === !0) return;
      let n;
      return t !== !1 ? n = t : n = Object.create(null), n[e] = !0, this._configurationService.updateValue(BDa, n);
    }
    async _attachProblemMatcher(e) {
      let t = [];
      for (const r of dK.keys()) {
        const s = dK.get(r);
        s.deprecated || (s.name === s.label ? t.push({
          label: s.name,
          matcher: s
        }) : t.push({
          label: s.label,
          description: `$${s.name}`,
          matcher: s
        }));
      }
      if (t.length === 0) return;
      t = t.sort((r, s) => r.label && s.label ? r.label.localeCompare(s.label) : 0), t.unshift({
        type: "separator",
        label: k(9788, null)
      });
      let n;
      VR.is(e) ? n = e._source.config.element.type : n = e.getDefinition().type, t.unshift({
        label: k(9789, null),
        matcher: void 0
      }, {
        label: k(9790, null),
        matcher: void 0,
        never: !0
      }, {
        label: k(9791, null, n),
        matcher: void 0,
        setting: n
      }, {
        label: k(9792, null),
        matcher: void 0,
        learnMore: !0
      });
      const i = await this._quickInputService.pick(t, {
        placeHolder: k(9793, null)
      });
      if (!i) return e;
      if (i.learnMore) {
        this._openDocumentation();
        return;
      }
      if (i.never) return this.customize(e, {
        problemMatcher: []
      }, !0), e;
      if (i.matcher) {
        const r = e.clone(),
          s = `$${i.matcher.name}`,
          o = {
            problemMatcher: [s]
          };
        r.configurationProperties.problemMatchers = [s];
        const a = dK.get(i.matcher.name);
        return a && a.watching !== void 0 && (o.isBackground = !0, r.configurationProperties.isBackground = !0), this.customize(e, o, !0), r;
      }
      return i.setting && (await this._updateNeverProblemMatcherSetting(i.setting)), e;
    }
    async _getTasksForGroup(e, t) {
      const n = await this._getGroupedTasks(void 0, t),
        i = [];
      return n.forEach(r => {
        for (const s of r) gP.from(s.configurationProperties.group)?._id === e._id && i.push(s);
      }), i;
    }
    needsFolderQualification() {
      return this._contextService.getWorkbenchState() === 3;
    }
    _canCustomize(e) {
      return this.schemaVersion !== 2 ? !1 : VR.is(e) ? !0 : F4.is(e) ? !!e.getWorkspaceFolder() : !1;
    }
    async _formatTaskForJson(e, t) {
      let n,
        i = "";
      try {
        n = await this._textModelResolverService.createModelReference(e);
        const r = n.object.textEditorModel,
          {
            tabSize: s,
            insertSpaces: o
          } = r.getOptions(),
          a = r.getEOL();
        let c = $Zi(t, {
          eol: a,
          tabSize: s,
          insertSpaces: o
        });
        const l = new RegExp(a + (o ? " ".repeat(s) : "\\t"), "g");
        c = c.replace(l, a + (o ? " ".repeat(s * 3) : "			"));
        const u = o ? " ".repeat(s * 2) : "		";
        i = u + c.slice(0, c.length - 1) + u + c.slice(c.length - 1);
      } finally {
        n?.dispose();
      }
      return i;
    }
    async _openEditorAtTask(e, t, n = -1) {
      if (e === void 0) return Promise.resolve(!1);
      const r = (await this._fileService.readFile(e)).value;
      if (!r || !t) return !1;
      const s = r.toString();
      let o;
      if (n !== -1) {
        const h = this._configurationService.getValue("tasks", {
          resource: e
        });
        h.tasks && h.tasks.length > n && (o = await this._formatTaskForJson(e, h.tasks[n]));
      }
      o || (typeof t == "string" ? o = t : o = await this._formatTaskForJson(e, t));
      const a = s.indexOf(o);
      let c = 1;
      for (let h = 0; h < a; h++) s.charAt(h) === `
` && c++;
      let l = c;
      for (let h = 0; h < o.length; h++) o.charAt(h) === `
` && l++;
      const u = c > 1 ? {
        startLineNumber: c,
        startColumn: c === l ? 4 : 3,
        endLineNumber: l,
        endColumn: c === l ? void 0 : 4
      } : void 0;
      return await this._editorService.openEditor({
        resource: e,
        options: {
          pinned: !1,
          forceReload: !0,
          selection: u,
          selectionRevealType: 1
        }
      }), !!u;
    }
    _createCustomizableTask(e) {
      let t;
      const n = VR.is(e) || gj.is(e) ? e._source.config : void 0;
      if (n && n.element) t = {
        ...n.element
      };else if (F4.is(e)) {
        t = {};
        const i = Object.assign(Object.create(null), e.defines);
        delete i._key, Object.keys(i).forEach(r => t[r] = i[r]), e.configurationProperties.problemMatchers && e.configurationProperties.problemMatchers.length > 0 && XRe(e.configurationProperties.problemMatchers) && (t.problemMatcher = e.configurationProperties.problemMatchers), e.configurationProperties.group && (t.group = Fsn.to(e.configurationProperties.group));
      }
      if (t) return (t.problemMatcher === void 0 && e.configurationProperties.problemMatchers === void 0 || e.configurationProperties.problemMatchers && e.configurationProperties.problemMatchers.length === 0) && (t.problemMatcher = []), e._source.label !== "Workspace" ? t.label = e.configurationProperties.identifier : t.label = e._label, t.detail = e.configurationProperties.detail, t;
    }
    async customize(e, t, n) {
      if (!(await this._trust())) return;
      const i = e.getWorkspaceFolder();
      if (!i) return Promise.resolve(void 0);
      const r = this._getConfiguration(i, e._source.kind);
      if (r.hasParseErrors) return this._notificationService.warn(k(9794, null)), Promise.resolve(void 0);
      const s = r.config,
        o = this._createCustomizableTask(e);
      if (!o) return Promise.resolve(void 0);
      const a = VR.is(e) ? e._source.config.index : void 0;
      if (t) for (const c of Object.getOwnPropertyNames(t)) {
        const l = t[c];
        l != null && (o[c] = l);
      }
      if (s) a === -1 && t ? t.problemMatcher !== void 0 ? (s.problemMatcher = t.problemMatcher, await this._writeConfiguration(i, "tasks.problemMatchers", s.problemMatcher, e._source.kind)) : t.group !== void 0 && (s.group = t.group, await this._writeConfiguration(i, "tasks.group", s.group, e._source.kind)) : (Array.isArray(s.tasks) || (s.tasks = []), a === void 0 ? s.tasks.push(o) : s.tasks[a] = o, await this._writeConfiguration(i, "tasks.tasks", s.tasks, e._source.kind));else {
        const c = {
          version: "2.0.0",
          tasks: [o]
        };
        let l = ["{", k(9795, null)].join(`
`) + JSON.stringify(c, null, "	").substr(1);
        const u = this._configurationService.getValue();
        u.editor.insertSpaces && (l = l.replace(/(\n)(\t+)/g, (h, p, g) => p + " ".repeat(g.length * u.editor.tabSize))), await this._textFileService.create([{
          resource: i.toResource(".vscode/tasks.json"),
          value: l
        }]);
      }
      n && this._openEditorAtTask(this._getResourceForTask(e), o);
    }
    _writeConfiguration(e, t, n, i) {
      let r;
      switch (i) {
        case MS.User:
          r = 2;
          break;
        case MS.WorkspaceFile:
          r = 5;
          break;
        default:
          this._contextService.getWorkbenchState() === 2 ? r = 5 : this._contextService.getWorkbenchState() === 3 && (r = 6);
      }
      if (r) return this._configurationService.updateValue(t, n, {
        resource: e.uri
      }, r);
    }
    _getResourceForKind(e) {
      switch (this._updateSetup(), e) {
        case MS.User:
          return Zr(fl(this._preferencesService.userSettingsResource), "tasks.json");
        case MS.WorkspaceFile:
          if (this._workspace && this._workspace.configuration) return this._workspace.configuration;
        default:
          return;
      }
    }
    _getResourceForTask(e) {
      if (VR.is(e)) {
        let t = this._getResourceForKind(e._source.kind);
        if (!t) {
          const n = e.getWorkspaceFolder();
          n ? t = n.toResource(e._source.config.file) : t = this.workspaceFolders[0].uri;
        }
        return t;
      } else return e.getWorkspaceFolder().toResource(".vscode/tasks.json");
    }
    async openConfig(e) {
      let t;
      return e ? t = this._getResourceForTask(e) : t = this._workspaceFolders && this._workspaceFolders.length > 0 ? this._workspaceFolders[0].toResource(".vscode/tasks.json") : void 0, this._openEditorAtTask(t, e ? e._label : void 0, e ? e._source.config.index : -1);
    }