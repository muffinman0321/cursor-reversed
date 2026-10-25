var tJc = KOb,
  wmt = class dln extends at {
    constructor(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
      super(), this._terminalService = e, this._terminalGroupService = n, this._outputService = i, this._paneCompositeService = r, this._viewsService = s, this._markerService = o, this._modelService = a, this._configurationResolverService = l, this._contextService = c, this._environmentService = u, this._outputChannelId = d, this._fileService = h, this._terminalProfileResolverService = p, this._pathService = f, this._viewDescriptorService = g, this._logService = _, this._notificationService = b, this._taskLookup = w, this._isRerun = !1, this._terminalCreationQueue = Promise.resolve(), this._hasReconnected = !1, this._terminalTabActions = [{
        id: A2l,
        label: D(9941, null),
        icon: x2l
      }], this._activeTasks = Object.create(null), this._busyTasks = Object.create(null), this._terminals = Object.create(null), this._idleTaskTerminals = new Obr(), this._sameTaskTerminals = Object.create(null), this._onDidStateChange = this._register(new Ze()), this._taskSystemInfoResolver = k, this._register(this._terminalStatusManager = S.createInstance(eJc)), this._taskTerminalActive = W1s.bindTo(y), this._register(this._terminalService.onDidChangeActiveInstance(T => this._taskTerminalActive.set(T?.shellLaunchConfig.type === "Task")));
    }
    taskShellIntegrationStartSequence(e) {
      return E$n("A") + E$n("P", "Task=True") + (e ? E$n("P", `Cwd=${typeof e == "string" ? e : e.fsPath}`) : "") + E$n("B");
    }
    get taskShellIntegrationOutputSequence() {
      return E$n("C");
    }
    get onDidStateChange() {
      return this._onDidStateChange.event;
    }
    _log(e) {
      this._appendOutput(e + `
`);
    }
    _showOutput() {
      this._outputService.showChannel(this._outputChannelId, !0);
    }
    reconnect(e, n) {
      return this._reconnectToTerminals(), this.run(e, n, b$n.reconnect);
    }
    run(e, n, i = b$n.command) {
      e = e.clone();
      const r = OTe.is(e) || this._isTaskEmpty(e) ? [] : this._getInstances(e),
        s = r.length < ((e.runOptions && e.runOptions.instanceLimit) ?? 1),
        o = r[0]?.count?.count ?? 0;
      if (this._currentTask = new HOb(e, n, i), o > 0 && (e.instance = o), !s) {
        const a = r[r.length - 1];
        return this._lastTask = this._currentTask, {
          kind: 2,
          task: a.task,
          active: {
            same: !0,
            background: e.configurationProperties.isBackground
          },
          promise: a.promise
        };
      }
      try {
        const a = {
          kind: 1,
          task: e,
          started: {},
          promise: this._executeTask(e, n, i, new Set(), new Map(), void 0)
        };
        return a.promise.then(l => {
          this._lastTask = this._currentTask;
        }), a;
      } catch (a) {
        throw a instanceof O8e ? a : a instanceof Error ? (this._log(a.message), new O8e(Wa.Error, a.message, 7)) : (this._log(a.toString()), new O8e(Wa.Error, D(9942, null), 7));
      }
    }
    rerun() {
      if (this._lastTask && this._lastTask.verify()) {
        this._lastTask.task.runOptions.reevaluateOnRerun !== void 0 && !this._lastTask.task.runOptions.reevaluateOnRerun && (this._isRerun = !0);
        const e = this.run(this._lastTask.task, this._lastTask.resolver);
        return e.promise.then(n => {
          this._isRerun = !1;
        }), e;
      } else return;
    }
    get lastTask() {
      return this._lastTask;
    }
    set lastTask(e) {
      this._lastTask = e;
    }
    _showTaskLoadErrors(e) {
      e.taskLoadMessages && e.taskLoadMessages.length > 0 && (e.taskLoadMessages.forEach(i => {
        this._log(i + `
`);
      }), this._notificationService.prompt(Wa.Warning, D(9943, null, e._label), [{
        label: "Show Output",
        run: () => this._showOutput()
      }]));
    }
    isTaskVisible(e) {
      const n = this._activeTasks[e.getMapKey()];
      if (!n?.terminal) return !1;
      const i = this._terminalService.activeInstance;
      return !!this._viewsService.getActiveViewWithId(OA) && i?.instanceId === n.terminal.instanceId;
    }
    revealTask(e) {
      const n = this._activeTasks[e.getMapKey()];
      if (!n?.terminal) return !1;
      const i = this._viewDescriptorService.getViewLocationById(OA) === 1;
      return i && this.isTaskVisible(e) ? (this._previousPanelId ? (this._previousTerminalInstance && this._terminalService.setActiveInstance(this._previousTerminalInstance), this._paneCompositeService.openPaneComposite(this._previousPanelId, 1)) : this._paneCompositeService.hideActivePaneComposite(1), this._previousPanelId = void 0, this._previousTerminalInstance = void 0) : (i && (this._previousPanelId = this._paneCompositeService.getActivePaneComposite(1)?.getId(), this._previousPanelId === OA && (this._previousTerminalInstance = this._terminalService.activeInstance ?? void 0)), this._terminalService.setActiveInstance(n.terminal), (sx.is(e) || B$.is(e)) && this._terminalGroupService.showPanel(e.command.presentation.focus)), !0;
    }
    isActive() {
      return Promise.resolve(this.isActiveSync());
    }
    isActiveSync() {
      return Object.values(this._activeTasks).some(e => !!e.terminal);
    }
    canAutoTerminate() {
      return Object.values(this._activeTasks).every(e => !e.task.configurationProperties.promptOnClose);
    }
    getActiveTasks() {
      return Object.values(this._activeTasks).flatMap(e => e.terminal ? e.task : []);
    }
    getLastInstance(e) {
      const n = e.getKey();
      return rAe(Object.values(this._activeTasks), i => !!n && n === i.task.getKey())?.task;
    }
    getBusyTasks() {
      return Object.keys(this._busyTasks).map(e => this._busyTasks[e]);
    }
    customExecutionComplete(e, n) {
      return this._activeTasks[e.getMapKey()]?.terminal ? new Promise(r => {
        r();
      }) : Promise.reject(new Error("Expected to have a terminal for a custom execution task"));
    }
    _getInstances(e) {
      const n = e.getKey();
      return Object.values(this._activeTasks).filter(i => n && n === i.task.getKey());
    }
    _removeFromActiveTasks(e) {
      const n = typeof e == "string" ? e : e.getMapKey();
      this._activeTasks[n] && delete this._activeTasks[n];
    }
    _fireTaskEvent(e) {
      if (e.kind !== Kx.Changed) {
        const n = this._activeTasks[e.__task.getMapKey()];
        n && (n.state = e.kind);
      }
      this._onDidStateChange.fire(e);
    }
    terminate(e) {
      const n = this._activeTasks[e.getMapKey()];
      if (!n) return Promise.resolve({
        success: !1,
        task: void 0
      });
      const i = n.terminal;
      return i ? new Promise((r, s) => {
        const o = i.onDisposed(l => {
            this._fireTaskEvent($A.terminated(e, l.instanceId, l.exitReason)), o.dispose();
          }),
          a = i.onExit(() => {
            const l = n.task;
            try {
              a.dispose(), this._fireTaskEvent($A.terminated(l, i.instanceId, i.exitReason));
            } catch {}
            r({
              success: !0,
              task: l
            });
          });
        i.dispose();
      }) : Promise.resolve({
        success: !1,
        task: void 0
      });
    }
    terminateAll() {
      const e = [];
      for (const [n, i] of Object.entries(this._activeTasks)) {
        const r = i?.terminal;
        r && (e.push(new Promise((s, o) => {
          const a = r.onExit(() => {
            const l = i.task;
            try {
              a.dispose(), this._fireTaskEvent($A.terminated(l, r.instanceId, r.exitReason));
            } catch {}
            this._activeTasks[n] === i && delete this._activeTasks[n], s({
              success: !0,
              task: i.task
            });
          });
        })), r.dispose());
      }
      return Promise.all(e);
    }
    _showDependencyCycleMessage(e) {
      this._log(D(9944, null, e._label)), this._showOutput();
    }
    _executeTask(e, n, i, r, s, o) {
      this._showTaskLoadErrors(e);
      const a = e.getMapKey(),
        l = Promise.resolve().then(async () => {
          o = o ?? new Map();
          const h = [];
          if (e.configurationProperties.dependsOn) {
            const p = new Set(r).add(e.getCommonTaskId());
            for (const f of e.configurationProperties.dependsOn) {
              const g = await n.resolve(f.uri, f.task);
              if (g) {
                this._adoptConfigurationForDependencyTask(g, e);
                let _;
                const b = g.getCommonTaskId();
                if (p.has(b)) this._showDependencyCycleMessage(g), _ = Promise.resolve({});else if (_ = s.get(b), !_) {
                  const y = this._activeTasks[g.getMapKey()] ?? this._getInstances(g).pop();
                  _ = y && this._getDependencyPromise(y);
                }
                if (_ || (this._fireTaskEvent($A.general(Kx.DependsOnStarted, e)), _ = this._executeDependencyTask(g, n, i, p, s, o)), s.set(b, _), h.push(_), e.configurationProperties.dependsOrder === "sequence" && (await _).exitCode !== 0) break;
              } else this._log(D(9945, null, Zo(f.task) ? f.task : JSON.stringify(f.task, void 0, 0), f.uri.toString())), this._showOutput();
            }
          }
          return Promise.all(h).then(p => {
            for (const f of p) if (f.exitCode !== 0) return {
              exitCode: f.exitCode
            };
            return (B$.is(e) || sx.is(e)) && e.command ? this._isRerun ? this._reexecuteCommand(e, i, o) : this._executeCommand(e, i, o) : {
              exitCode: 0
            };
          });
        }).finally(() => {
          delete this._activeTasks[a];
        }),
        u = this._getInstances(e).pop()?.count ?? {
          count: 0
        };
      u.count++;
      const d = {
        task: e,
        promise: l,
        count: u
      };
      return this._activeTasks[a] = d, l;
    }
    _createInactiveDependencyPromise(e) {
      return new Promise(n => {
        const i = this.onDidStateChange(r => {
          r.kind === Kx.Inactive && r.__task === e && (i.dispose(), n({
            exitCode: 0
          }));
        });
      });
    }
    _adoptConfigurationForDependencyTask(e, n) {
      e.configurationProperties.icon ? (e.configurationProperties.icon.id ||= n.configurationProperties.icon?.id, e.configurationProperties.icon.color ||= n.configurationProperties.icon?.color) : e.configurationProperties.icon = n.configurationProperties.icon;
    }
    async _getDependencyPromise(e) {
      return !e.task.configurationProperties.isBackground || !e.task.configurationProperties.problemMatchers || e.task.configurationProperties.problemMatchers.length === 0 ? e.promise : e.state === Kx.Inactive ? {
        exitCode: 0
      } : this._createInactiveDependencyPromise(e.task);
    }
    async _executeDependencyTask(e, n, i, r, s, o) {
      if (!e.configurationProperties.isBackground) return this._executeTask(e, n, i, r, s, o);
      const a = this._createInactiveDependencyPromise(e);
      return Promise.race([a, this._executeTask(e, n, i, r, s, o)]);
    }
    async _resolveAndFindExecutable(e, n, i, r, s) {
      const o = await this._configurationResolverService.resolveAsync(n, VVe.value(i.command.name));
      r = r ? await this._configurationResolverService.resolveAsync(n, r) : void 0;
      const a = (await this._pathService.path).delimiter,
        l = s ? await Promise.all(s.split(a).map(u => this._configurationResolverService.resolveAsync(n, u))) : void 0,
        c = await e?.findExecutable(o, r, l);
      return c || (Aj(o) ? o : MT(r ?? "", o));
    }
    _findUnresolvedVariables(e, n) {
      if (n.size === 0) return e;
      const i = new Set();
      for (const r of e) n.has(r.substring(2, r.length - 1)) || i.add(r);
      return i;
    }
    _mergeMaps(e, n) {
      for (const i of n) e.has(i[0]) || e.set(i[0], i[1]);
    }
    async _acquireInput(e, n, i, r, s) {
      const o = await this._resolveVariablesFromSet(e, n, i, r, s);
      return this._fireTaskEvent($A.general(Kx.AcquiredInput, i)), o;
    }
    _resolveVariablesFromSet(e, n, i, r, s) {
      const o = i.command && i.command.runtime === h5.Process,
        a = i.command && i.command.options ? i.command.options : void 0,
        l = a ? a.cwd : void 0;
      let c;
      if (a && a.env) {
        for (const h of Object.keys(a.env)) if (h.toLowerCase() === "path") {
          Zo(a.env[h]) && (c = a.env[h]);
          break;
        }
      }
      const u = this._findUnresolvedVariables(r, s);
      let d;
      if (e && n) {
        const h = {
          variables: u
        };
        return e.platform === EC.Windows && o && (h.process = {
          name: VVe.value(i.command.name)
        }, l && (h.process.cwd = l), c && (h.process.path = c)), d = e.resolveVariables(n, h, iw.toConfigurationTarget(i._source.kind)).then(async p => {
          if (p) {
            if (this._mergeMaps(s, p.variables), p.variables = new Map(s), o) {
              let f = VVe.value(i.command.name);
              e.platform === EC.Windows && (f = await this._resolveAndFindExecutable(e, n, i, l, c)), p.variables.set(dln.ProcessVarName, f);
            }
            return p;
          }
        }), d;
      } else {
        const h = new Array();
        return u.forEach(p => h.push(p)), new Promise((p, f) => {
          this._configurationResolverService.resolveWithInteraction(n, h, "tasks", void 0, iw.toConfigurationTarget(i._source.kind)).then(async g => {
            if (g) {
              if (this._mergeMaps(s, g), g = new Map(s), o) {
                let b;
                La ? b = await this._resolveAndFindExecutable(e, n, i, l, c) : b = await this._configurationResolverService.resolveAsync(n, VVe.value(i.command.name)), g.set(dln.ProcessVarName, b);
              }
              p({
                variables: g
              });
            } else p(void 0);
          }, g => {
            f(g);
          });
        });
      }
    }
    _executeCommand(e, n, i) {
      const r = e.getWorkspaceFolder();
      let s;
      if (r) s = this._currentTask.workspaceFolder = r;else {
        const c = this._contextService.getWorkspace().folders;
        s = c.length > 0 ? c[0] : void 0;
      }
      const o = this._currentTask.systemInfo = this._taskSystemInfoResolver(s),
        a = new Set();
      return this._collectTaskVariables(a, e), this._acquireInput(o, s, e, a, i).then(c => c && !this._isTaskEmpty(e) ? (this._currentTask.resolvedVariables = c, this._executeInTerminal(e, n, new tJc(s, o, c.variables, this._configurationResolverService), s)) : (this._fireTaskEvent($A.general(Kx.End, e)), Promise.resolve({
        exitCode: 0
      })), c => Promise.reject(c));
    }
    _isTaskEmpty(e) {
      const n = e.command.runtime === h5.CustomExecution;
      return !(e.command !== void 0 && e.command.runtime && (n || e.command.name !== void 0));
    }
    _reexecuteCommand(e, n, i) {
      const r = this._lastTask;
      if (!r) return Promise.reject(new Error("No task previously run"));
      const s = this._currentTask.workspaceFolder = r.workspaceFolder,
        o = new Set();
      this._collectTaskVariables(o, e);
      let a = !0;
      return o.forEach(l => {
        l.substring(2, l.length - 1) in r.getVerifiedTask().resolvedVariables && (a = !1);
      }), a ? (this._currentTask.resolvedVariables = r.getVerifiedTask().resolvedVariables, this._executeInTerminal(e, n, new tJc(r.getVerifiedTask().workspaceFolder, r.getVerifiedTask().systemInfo, r.getVerifiedTask().resolvedVariables.variables, this._configurationResolverService), s)) : this._acquireInput(r.getVerifiedTask().systemInfo, r.getVerifiedTask().workspaceFolder, e, o, i).then(l => l ? (this._currentTask.resolvedVariables = l, this._executeInTerminal(e, n, new tJc(r.getVerifiedTask().workspaceFolder, r.getVerifiedTask().systemInfo, l.variables, this._configurationResolverService), s)) : (this._fireTaskEvent($A.general(Kx.End, e)), {
        exitCode: 0
      }), l => Promise.reject(l));
    }
    async _executeInTerminal(e, n, i, r) {
      let s, o, a;
      if (e.configurationProperties.isBackground) {
        const c = await this._resolveMatchers(i, e.configurationProperties.problemMatchers),
          u = new vCI(c, this._markerService, this._modelService, this._fileService);
        c.length > 0 && !u.isWatching() && (this._appendOutput(D(9946, null, e._label)), this._showOutput());
        const d = new Pt();
        let h = 0;
        const p = e.getMapKey();
        d.add(u.onDidStateChange(b => {
          if (b.kind === "backgroundProcessingBegins") h++, this._busyTasks[p] = e, this._fireTaskEvent($A.general(Kx.Active, e, s?.instanceId)), this._fireTaskEvent($A.general(Kx.ProblemMatcherStarted, e, s?.instanceId));else if (b.kind === "backgroundProcessingEnds" && (h--, this._busyTasks[p] && delete this._busyTasks[p], this._fireTaskEvent($A.general(Kx.Inactive, e, s?.instanceId)), h === 0)) if (u.numberOfMatches > 0 && u.maxMarkerSeverity && u.maxMarkerSeverity >= Qu.Error) {
            this._fireTaskEvent($A.general(Kx.ProblemMatcherFoundErrors, e, s?.instanceId));
            const y = e.command.presentation.reveal;
            e.command.presentation.revealProblems === Lct.OnProblem ? this._viewsService.openView(rNe.MARKERS_VIEW_ID, !0) : y === zMe.Silent && (this._terminalService.setActiveInstance(s), this._terminalGroupService.showPanel(!1));
          } else this._fireTaskEvent($A.general(Kx.ProblemMatcherEnded, e, s?.instanceId));
        })), u.aboutToStart();
        let f;
        if ([s, o] = await this._createTerminal(e, i, r), o) return Promise.reject(new Error(o.message));
        if (!s) return Promise.reject(new Error(`Failed to create terminal for task ${e._label}`));
        this._terminalStatusManager.addTerminal(e, s, u);
        let g = !1;
        s.processReady.then(() => {
          g || (this._fireTaskEvent($A.processStarted(e, s.instanceId, s.processId)), g = !0);
        }, b => {
          this._logService.error("Task terminal process never got ready");
        }), this._fireTaskEvent($A.start(e, s.instanceId, i.values));
        let _;
        if (c.length && (_ = s.onLineData(b => {
          u.processLine(b), f || (f = new OI(3e3)), f.trigger(() => {
            u.forceDelivery(), f = void 0;
          });
        })), a = new Promise((b, y) => {
          const S = s.onExit(k => {
            const w = typeof k == "number" ? k : k?.code;
            _?.dispose(), S.dispose();
            const T = e.getMapKey();
            if (this._busyTasks[p] && delete this._busyTasks[p], this._removeFromActiveTasks(e), this._fireTaskEvent($A.changed()), k !== void 0) switch (e.command.presentation.panel) {
              case LTe.Dedicated:
                this._sameTaskTerminals[T] = s.instanceId.toString();
                break;
              case LTe.Shared:
                this._idleTaskTerminals.set(T, s.instanceId.toString(), r$e.AsOld);
                break;
            }
            if (e.command.presentation.reveal === zMe.Silent && (w !== 0 || u.numberOfMatches > 0 && u.maxMarkerSeverity && u.maxMarkerSeverity >= Qu.Error)) try {
              this._terminalService.setActiveInstance(s), this._terminalGroupService.showPanel(!1);
            } catch {}
            u.done(), u.dispose(), g || (this._fireTaskEvent($A.processStarted(e, s.instanceId, s.processId)), g = !0), this._fireTaskEvent($A.processEnded(e, s.instanceId, w));
            for (let A = 0; A < h; A++) this._fireTaskEvent($A.general(Kx.Inactive, e, s.instanceId));
            h = 0, this._fireTaskEvent($A.general(Kx.End, e)), d.dispose(), b({
              exitCode: w ?? void 0
            });
          });
        }), n === b$n.reconnect && s.xterm) {
          const b = [],
            y = s.xterm.getBufferReverseIterator(),
            S = new RegExp(u.beginPatterns.map(w => w.source).join("|"));
          for (const w of y) if (b.push(w), S.test(w)) break;
          let k;
          for (let w = b.length - 1; w >= 0; w--) u.processLine(b[w]), k || (k = new OI(3e3)), k.trigger(() => {
            u.forceDelivery(), k = void 0;
          });
        }
      } else {
        if ([s, o] = await this._createTerminal(e, i, r), o) return Promise.reject(new Error(o.message));
        if (!s) return Promise.reject(new Error(`Failed to create terminal for task ${e._label}`));
        this._fireTaskEvent($A.start(e, s.instanceId, i.values));
        const c = e.getMapKey();
        this._busyTasks[c] = e, this._fireTaskEvent($A.general(Kx.Active, e, s.instanceId));
        const u = await this._resolveMatchers(i, e.configurationProperties.problemMatchers),
          d = new VOb(u, this._markerService, this._modelService, 0, this._fileService);
        this._terminalStatusManager.addTerminal(e, s, d);
        const h = d.onDidStateChange(g => {
          g.kind === "backgroundProcessingBegins" ? this._fireTaskEvent($A.general(Kx.ProblemMatcherStarted, e, s?.instanceId)) : g.kind === "backgroundProcessingEnds" && (d.numberOfMatches && d.maxMarkerSeverity && d.maxMarkerSeverity >= Qu.Error ? this._fireTaskEvent($A.general(Kx.ProblemMatcherFoundErrors, e, s?.instanceId)) : this._fireTaskEvent($A.general(Kx.ProblemMatcherEnded, e, s?.instanceId)));
        });
        let p = !1;
        s.processReady.then(() => {
          p || (this._fireTaskEvent($A.processStarted(e, s.instanceId, s.processId)), p = !0);
        }, g => {});
        const f = s.onLineData(g => {
          d.processLine(g);
        });
        a = new Promise((g, _) => {
          const b = s.onExit(y => {
            const S = typeof y == "number" ? y : y?.code;
            b.dispose();
            const k = e.getMapKey();
            if (this._removeFromActiveTasks(e), this._fireTaskEvent($A.changed()), y !== void 0) switch (e.command.presentation.panel) {
              case LTe.Dedicated:
                this._sameTaskTerminals[k] = s.instanceId.toString();
                break;
              case LTe.Shared:
                this._idleTaskTerminals.set(k, s.instanceId.toString(), r$e.AsOld);
                break;
            }
            const w = e.command.presentation.reveal,
              T = e.command.presentation.revealProblems;
            if (s && T === Lct.OnProblem && d.numberOfMatches > 0) this._viewsService.openView(rNe.MARKERS_VIEW_ID);else if (s && w === zMe.Silent && (S !== 0 || d.numberOfMatches > 0 && d.maxMarkerSeverity && d.maxMarkerSeverity >= Qu.Error)) try {
              this._terminalService.setActiveInstance(s), this._terminalGroupService.showPanel(!1);
            } catch {}
            setTimeout(() => {
              f.dispose(), d.done(), d.dispose(), h.dispose();
            }, 100), !p && s && (this._fireTaskEvent($A.processStarted(e, s.instanceId, s.processId)), p = !0), this._fireTaskEvent($A.processEnded(e, s?.instanceId, S ?? void 0)), this._busyTasks[c] && delete this._busyTasks[c], this._fireTaskEvent($A.general(Kx.Inactive, e, s?.instanceId)), d.numberOfMatches && d.maxMarkerSeverity && d.maxMarkerSeverity >= Qu.Error ? this._fireTaskEvent($A.general(Kx.ProblemMatcherFoundErrors, e, s?.instanceId)) : this._fireTaskEvent($A.general(Kx.ProblemMatcherEnded, e, s?.instanceId)), this._fireTaskEvent($A.general(Kx.End, e, s?.instanceId)), g({
              exitCode: S ?? void 0
            });
          });
        });
      }
      return e.command.presentation && e.command.presentation.revealProblems === Lct.Always ? this._viewsService.openView(rNe.MARKERS_VIEW_ID) : e.command.presentation && (e.command.presentation.focus || e.command.presentation.reveal === zMe.Always) && (this._terminalService.setActiveInstance(s), await this._terminalService.revealTerminal(s), e.command.presentation.focus && this._terminalService.focusInstance(s)), this._activeTasks[e.getMapKey()] ? this._activeTasks[e.getMapKey()].terminal = s : console.warn("No active tasks found for the terminal."), this._fireTaskEvent($A.changed()), a;
    }
    _createTerminalName(e) {
      return this._contextService.getWorkbenchState() === 3 ? e.getQualifiedLabel() : e.configurationProperties.name || "";
    }
    async _createShellLaunchConfig(e, n, i, r, s, o, a, l) {
      let c;
      const u = e.command.runtime === h5.Shell,
        d = this._contextService.getWorkbenchState() === 3,
        h = this._createTerminalName(e),
        p = dZs,
        f = e.command.name;
      let g;
      if (s.cwd && (g = s.cwd, Aj(g) || n && n.uri.scheme === Mt.file && (g = MT(n.uri.fsPath, g)), g = e9t(g) ? g : A6(st.from({
        scheme: Mt.file,
        path: g
      }), this._environmentService.remoteAuthority, this._pathService.defaultUriScheme)), u) {
        let _;
        switch (r) {
          case EC.Windows:
            _ = Ju.Windows;
            break;
          case EC.Mac:
            _ = Ju.Macintosh;
            break;
          case EC.Linux:
          default:
            _ = Ju.Linux;
            break;
        }
        const b = await this._terminalProfileResolverService.getDefaultProfile({
          allowAutomationShell: !0,
          os: _,
          remoteAuthority: this._environmentService.remoteAuthority
        });
        let y;
        if (e.configurationProperties.icon?.id) y = ni.fromId(e.configurationProperties.icon.id);else {
          const N = e.configurationProperties.group ? k$n.to(e.configurationProperties.group) : void 0;
          y = (typeof N == "string" ? N : N?.kind) === "test" ? ni.fromId(yt.beaker.id) : b.icon;
        }
        c = {
          name: h,
          type: p,
          executable: b.path,
          args: b.args,
          env: {
            ...b.env
          },
          icon: y,
          color: e.configurationProperties.icon?.color || void 0,
          waitOnExit: l
        };
        let S = !1;
        const k = e.command.options && e.command.options.shell;
        k && (k.executable && (k.executable !== c.executable && (c.args = void 0), c.executable = await this._resolveVariable(i, k.executable), S = !0), k.args && (c.args = await this._resolveVariables(i, k.args.slice()))), c.args === void 0 && (c.args = []);
        const w = Array.isArray(c.args) ? c.args.slice(0) : [c.args],
          T = [],
          I = Cd.basename((await this._pathService.fileURI(c.executable)).path).toLowerCase(),
          A = this._buildShellCommandLine(r, I, k, o, f, a);
        let P = !1;
        if (r === EC.Windows) {
          P = !0;
          const N = await this._pathService.userHome();
          if (I === "cmd.exe" && (s.cwd && e9t(s.cwd) || !s.cwd && e9t(N.fsPath))) return;
          I === "powershell.exe" || I === "pwsh.exe" ? S || T.push("-Command") : I === "bash.exe" || I === "zsh.exe" ? (P = !1, S || T.push("-c")) : I === "wsl.exe" ? S || T.push("-e") : S || T.push("/d", "/c");
        } else S || (EC.Mac, T.push("-c"));
        const M = this._addAllArgument(T, w);
        if (M.push(A), c.args = P ? M.join(" ") : M, e.command.presentation && e.command.presentation.echo) {
          if (d && n) {
            const N = g && typeof g == "object" && "path" in g ? Yu(g.path) : n.name;
            c.initialText = this.taskShellIntegrationStartSequence(g) + _9e(D(9947, null, N, A), {
              excludeLeadingNewLine: !0
            }) + this.taskShellIntegrationOutputSequence;
          } else c.initialText = this.taskShellIntegrationStartSequence(g) + _9e(D(9948, null, A), {
            excludeLeadingNewLine: !0
          }) + this.taskShellIntegrationOutputSequence;
        } else c.initialText = {
          text: this.taskShellIntegrationStartSequence(g) + this.taskShellIntegrationOutputSequence,
          trailingNewLine: !1
        };
      } else {
        const _ = e.command.runtime !== h5.CustomExecution ? VVe.value(o) : void 0,
          b = u ? _ : await this._resolveVariable(i, await this._resolveVariable(i, "${" + dln.ProcessVarName + "}"));
        if (c = {
          name: h,
          type: p,
          icon: e.configurationProperties.icon?.id ? ni.fromId(e.configurationProperties.icon.id) : void 0,
          color: e.configurationProperties.icon?.color || void 0,
          executable: b,
          args: a.map(y => Zo(y) ? y : y.value),
          waitOnExit: l
        }, e.command.presentation && e.command.presentation.echo) {
          const y = S => !S || S.length === 0 ? "" : Zo(S) ? S : S.join(" ");
          d && n ? c.initialText = this.taskShellIntegrationStartSequence(g) + _9e(D(9949, null, n.name, `${c.executable} ${y(c.args)}`), {
            excludeLeadingNewLine: !0
          }) + this.taskShellIntegrationOutputSequence : c.initialText = this.taskShellIntegrationStartSequence(g) + _9e(D(9950, null, `${c.executable} ${y(c.args)}`), {
            excludeLeadingNewLine: !0
          }) + this.taskShellIntegrationOutputSequence;
        } else c.initialText = {
          text: this.taskShellIntegrationStartSequence(g) + this.taskShellIntegrationOutputSequence,
          trailingNewLine: !1
        };
      }
      return g && (c.cwd = g), s.env && (c.env ? c.env = {
        ...c.env,
        ...s.env
      } : c.env = s.env), c.isFeatureTerminal = !0, c.useShellEnvironment = !0, c.tabActions = this._terminalTabActions, c;
    }
    _addAllArgument(e, n) {
      const i = Zh(n);
      return e.forEach(r => {
        n.every((o, a) => o.toLowerCase() === r && n.length > a + 1 ? !n.slice(a + 1).every(l => l.startsWith("-")) : o.toLowerCase() !== r) && i.push(r);
      }), i;
    }
    async _reconnectToTerminal(e) {
      if (this._reconnectedTerminals) for (let n = 0; n < this._reconnectedTerminals.length; n++) {
        const i = this._reconnectedTerminals[n];
        if (nJc(i)?.lastTask === e.getCommonTaskId()) return this._reconnectedTerminals.splice(n, 1), i;
      }
    }
    async _doCreateTerminal(e, n, i) {
      const r = await this._reconnectToTerminal(e),
        s = a => {
          const l = a.onDisposed(() => {
            this._fireTaskEvent($A.terminated(e, a.instanceId, a.exitReason)), l.dispose();
          });
        };
      if (r) return "command" in e && e.command.presentation && (r.waitOnExit = YOb(e.command.presentation, e.configurationProperties)), s(r), this._logService.trace("reconnected to task and terminal", e._id), r;
      if (n) {
        for (const a of Object.values(this._terminals)) if (a.group === n) {
          this._logService.trace(`Found terminal to split for group ${n}`);
          const l = a.terminal,
            c = await this._terminalService.createTerminal({
              location: {
                parentTerminal: l
              },
              config: i
            });
          if (s(c), c) return c;
        }
        this._logService.trace(`No terminal found to split for group ${n}`);
      }
      const o = await this._terminalService.createTerminal({
        config: i
      });
      return s(o), o;
    }
    _reconnectToTerminals() {
      if (this._hasReconnected) {
        this._logService.trace(`Already reconnected, to ${this._reconnectedTerminals?.length} terminals so returning`);
        return;
      }
      if (this._reconnectedTerminals = this._terminalService.getReconnectedTerminals(dZs)?.filter(e => !e.isDisposed && nJc(e)) || [], this._logService.trace(`Attempting reconnection of ${this._reconnectedTerminals?.length} terminals`), !this._reconnectedTerminals?.length) this._logService.trace("No terminals to reconnect to so returning");else for (const e of this._reconnectedTerminals) {
        const n = nJc(e);
        if (n) {
          const i = {
            lastTask: n.lastTask,
            group: n.group,
            terminal: e
          };
          this._terminals[e.instanceId] = i;
          const r = e.onDisposed(() => {
            this._deleteTaskAndTerminal(e, i), r.dispose();
          });
          this._logService.trace("Reconnecting to task terminal", i.lastTask, e.instanceId);
        }
      }
      this._hasReconnected = !0;
    }
    _deleteTaskAndTerminal(e, n) {
      delete this._terminals[e.instanceId], delete this._sameTaskTerminals[n.lastTask], this._idleTaskTerminals.delete(n.lastTask);
      const i = n.lastTask;
      this._removeFromActiveTasks(i), this._busyTasks[i] && delete this._busyTasks[i];
    }
    async _createTerminal(e, n, i) {
      const r = n.taskSystemInfo ? n.taskSystemInfo.platform : ove,
        s = await this._resolveOptions(n, e.command.options),
        o = e.command.presentation;
      if (!o) throw new Error("Task presentation options should not be undefined here.");
      const a = YOb(o, e.configurationProperties);
      let l, c, u;
      if (e.command.runtime === h5.CustomExecution) this._currentTask.shellLaunchConfig = u = {
        customPtyImplementation: (k, w, T) => new LVs(k, w, T, this._terminalService),
        waitOnExit: a,
        name: this._createTerminalName(e),
        initialText: e.command.presentation && e.command.presentation.echo ? _9e(D(9951, null, e._label), {
          excludeLeadingNewLine: !0
        }) : void 0,
        isFeatureTerminal: !0,
        icon: e.configurationProperties.icon?.id ? ni.fromId(e.configurationProperties.icon.id) : void 0,
        color: e.configurationProperties.icon?.color || void 0
      };else {
        const k = await this._resolveCommandAndArgs(n, e.command);
        if (l = k.command, c = k.args, this._currentTask.shellLaunchConfig = u = await this._createShellLaunchConfig(e, i, n, r, s, l, c, a), u === void 0) return [void 0, new O8e(Wa.Error, D(9952, null), 7)];
      }
      const d = o.panel === LTe.Dedicated,
        h = o.panel === LTe.Shared,
        p = o.group,
        f = e.getMapKey();
      let g;
      if (d) {
        const k = this._sameTaskTerminals[f];
        k && (g = this._terminals[k], delete this._sameTaskTerminals[f]);
      } else if (h) {
        let k = this._idleTaskTerminals.remove(f);
        if (!k) for (const w of this._idleTaskTerminals.keys()) {
          const T = this._idleTaskTerminals.get(w);
          if (T && this._terminals[T] && this._terminals[T].group === p) {
            k = this._idleTaskTerminals.remove(w);
            break;
          }
        }
        k && (g = this._terminals[k]);
      }
      if (g) {
        if (!u) throw new Error("Task shell launch configuration should not be undefined here.");
        return g.terminal.scrollToBottom(), e.configurationProperties.isBackground && (u.reconnectionProperties = {
          ownerId: dZs,
          data: {
            lastTask: e.getCommonTaskId(),
            group: p,
            label: e._label,
            id: e._id
          }
        }), await g.terminal.reuseTerminal(u), e.command.presentation && e.command.presentation.clear && g.terminal.clearBuffer(), this._terminals[g.terminal.instanceId.toString()].lastTask = f, [g.terminal, void 0];
      }
      this._terminalCreationQueue = this._terminalCreationQueue.then(() => this._doCreateTerminal(e, p, u));
      const _ = await this._terminalCreationQueue;
      e.configurationProperties.isBackground && (_.shellLaunchConfig.reconnectionProperties = {
        ownerId: dZs,
        data: {
          lastTask: e.getCommonTaskId(),
          group: p,
          label: e._label,
          id: e._id
        }
      });
      const b = _.instanceId.toString(),
        y = {
          terminal: _,
          lastTask: f,
          group: p
        },
        S = _.onDisposed(() => {
          this._deleteTaskAndTerminal(_, y), S.dispose();
        });
      return this._terminals[b] = y, _.shellLaunchConfig.tabActions = this._terminalTabActions, [_, void 0];
    }
    _buildShellCommandLine(e, n, i, r, s, o) {
      const a = Y4t(n).name.toLowerCase(),
        l = this._getQuotingOptions(a, i, e);
      function c(y) {
        if (y.length >= 2 && (y[0] === l.strong ? l.strong : y[0] === l.weak ? l.weak : void 0) === y[y.length - 1]) return !1;
        let S;
        for (let k = 0; k < y.length; k++) {
          const w = y[k];
          if (w === S) S = void 0;else {
            if (S !== void 0) continue;
            if (w === l.escape) k++;else if (w === l.strong || w === l.weak) S = w;else if (w === " ") return !0;
          }
        }
        return !1;
      }
      function u(y, S) {
        if (S === Dct.Strong && l.strong) return [l.strong + y + l.strong, !0];
        if (S === Dct.Weak && l.weak) return [l.weak + y + l.weak, !0];
        if (S === Dct.Escape && l.escape) {
          if (Zo(l.escape)) return [y.replace(/ /g, l.escape + " "), !0];
          {
            const k = [];
            for (const I of l.escape.charsToEscape) k.push(`\\${I}`);
            const w = new RegExp("[" + k.join(",") + "]", "g"),
              T = l.escape.escapeChar;
            return [y.replace(w, I => T + I), !0];
          }
        }
        return [y, !1];
      }
      function d(y) {
        return Zo(y) ? c(y) ? u(y, Dct.Strong) : [y, !1] : u(y.value, y.quoting);
      }
      if ((!o || o.length === 0) && Zo(r) && (r === s || c(s))) return r;
      const h = [];
      let p = !1,
        f = !1,
        g,
        _;
      [g, _] = d(r), h.push(g), p = _;
      for (const y of o) [g, _] = d(y), h.push(g), f = f || _;
      let b = h.join(" ");
      return e === EC.Windows && (a === "cmd" && p && f ? b = '"' + b + '"' : (a === "powershell" || a === "pwsh") && p && (b = "& " + b)), b;
    }
    _getQuotingOptions(e, n, i) {
      return n && n.quoting ? n.quoting : dln._shellQuotes[e] || dln._osShellQuotes[Ybr(i)];
    }
    _collectTaskVariables(e, n) {
      if (n.command && n.command.name && this._collectCommandVariables(e, n.command, n), this._collectMatcherVariables(e, n.configurationProperties.problemMatchers), n.command.runtime === h5.CustomExecution && (sx.is(n) || B$.is(n))) {
        let i;
        sx.is(n) ? i = n._source.config.element : (i = Zh(n.defines), delete i._key, delete i.type), this._collectDefinitionVariables(e, i);
      }
    }
    _collectDefinitionVariables(e, n) {
      if (Zo(n)) this._collectVariables(e, n);else if (Array.isArray(n)) n.forEach(i => this._collectDefinitionVariables(e, i));else if (Sg(n)) for (const i in n) this._collectDefinitionVariables(e, n[i]);
    }
    _collectCommandVariables(e, n, i) {
      if (n.runtime === h5.CustomExecution) return;
      if (n.name === void 0) throw new Error("Command name should never be undefined here.");
      if (this._collectVariables(e, n.name), n.args?.forEach(s => this._collectVariables(e, s)), i._source.scope !== 1 && e.add("${workspaceFolder}"), n.options) {
        const s = n.options;
        s.cwd && this._collectVariables(e, s.cwd);
        const o = s.env;
        o && Object.keys(o).forEach(a => {
          const l = o[a];
          Zo(l) && this._collectVariables(e, l);
        }), s.shell && (s.shell.executable && this._collectVariables(e, s.shell.executable), s.shell.args?.forEach(a => this._collectVariables(e, a)));
      }
    }
    _collectMatcherVariables(e, n) {
      n == null || n.length === 0 || n.forEach(i => {
        let r;
        if (Zo(i) ? i[0] === "$" ? r = Pre.get(i.substring(1)) : r = Pre.get(i) : r = i, r && r.filePrefix) if (Zo(r.filePrefix)) this._collectVariables(e, r.filePrefix);else for (const s of [...Tte(r.filePrefix.include || []), ...Tte(r.filePrefix.exclude || [])]) this._collectVariables(e, s);
      });
    }
    _collectVariables(e, n) {
      const i = Zo(n) ? n : n.value,
        r = /\$\{(.*?)\}/g;
      let s;
      do s = r.exec(i), s && e.add(s[0]); while (s);
    }
    async _resolveCommandAndArgs(e, n) {
      let i = n.args ? n.args.slice() : [];
      return i = await this._resolveVariables(e, i), {
        command: await this._resolveVariable(e, n.name),
        args: i
      };
    }
    async _resolveVariables(e, n) {
      return Promise.all(n.map(i => this._resolveVariable(e, i)));
    }
    async _resolveMatchers(e, n) {
      if (n == null || n.length === 0) return [];
      const i = [];
      for (const r of n) {
        let s;
        if (Zo(r) ? r[0] === "$" ? s = Pre.get(r.substring(1)) : s = Pre.get(r) : s = r, !s) {
          this._appendOutput(D(9953, null));
          continue;
        }
        const o = e.taskSystemInfo,
          a = s.filePrefix !== void 0,
          l = o !== void 0 && o.uriProvider !== void 0;
        if (!a && !l) i.push(s);else {
          const c = Zh(s);
          if (l && o !== void 0 && (c.uriProvider = o.uriProvider), a) {
            const u = c.filePrefix;
            Zo(u) ? c.filePrefix = await this._resolveVariable(e, u) : u !== void 0 && (u.include && (u.include = Array.isArray(u.include) ? await Promise.all(u.include.map(d => this._resolveVariable(e, d))) : await this._resolveVariable(e, u.include)), u.exclude && (u.exclude = Array.isArray(u.exclude) ? await Promise.all(u.exclude.map(d => this._resolveVariable(e, d))) : await this._resolveVariable(e, u.exclude)));
          }
          i.push(c);
        }
      }
      return i;
    }
    async _resolveVariable(e, n) {
      if (Zo(n)) return e.resolve(n);
      if (n !== void 0) return {
        value: await e.resolve(n.value),
        quoting: n.quoting
      };
      throw new Error("Should never try to resolve undefined.");
    }
    async _resolveOptions(e, n) {
      if (n == null) {
        let r;
        try {
          r = await this._resolveVariable(e, "${workspaceFolder}");
        } catch {}
        return {
          cwd: r
        };
      }
      const i = Zo(n.cwd) ? {
        cwd: await this._resolveVariable(e, n.cwd)
      } : {
        cwd: await this._resolveVariable(e, "${workspaceFolder}")
      };
      if (n.env) {
        i.env = Object.create(null);
        for (const r of Object.keys(n.env)) {
          const s = n.env[r];
          Zo(s) ? i.env[r] = await this._resolveVariable(e, s) : i.env[r] = s.toString();
        }
      }
      return i;
    }
    getSanitizedCommand(e) {
      let n = e.toLowerCase();
      const i = n.lastIndexOf(yS);
      return i !== -1 && (n = n.substring(i + 1)), dln.WellKnownCommands[n] ? n : "other";
    }
    async getTaskForTerminal(e) {
      for (const i in this._activeTasks) {
        const r = this._activeTasks[i];
        if (r.terminal?.instanceId === e) return r.task;
      }
      const n = this._terminals[e.toString()];
      if (n?.lastTask) return this._taskLookup(n.lastTask);
    }
    _appendOutput(e) {
      this._outputService.getChannel(this._outputChannelId)?.append(e);
    }
  };