var PDa = IBm,
  Rje = class rPt extends Ee {
    constructor(t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
      super(), this._terminalService = t, this._terminalGroupService = n, this._outputService = i, this._paneCompositeService = r, this._viewsService = s, this._markerService = o, this._modelService = a, this._configurationResolverService = c, this._contextService = l, this._environmentService = u, this._outputChannelId = h, this._fileService = p, this._terminalProfileResolverService = g, this._pathService = f, this._viewDescriptorService = v, this._logService = b, this._notificationService = y, this._taskLookup = A, this._isRerun = !1, this._terminalCreationQueue = Promise.resolve(), this._hasReconnected = !1, this._terminalTabActions = [{
        id: a9p,
        label: k(9941, null),
        icon: o9p
      }], this._activeTasks = Object.create(null), this._busyTasks = Object.create(null), this._terminals = Object.create(null), this._idleTaskTerminals = new vFt(), this._sameTaskTerminals = Object.create(null), this._onDidStateChange = this._register(new be()), this._taskSystemInfoResolver = x, this._register(this._terminalStatusManager = E.createInstance(DDa)), this._taskTerminalActive = QQo.bindTo(w), this._register(this._terminalService.onDidChangeActiveInstance(M => this._taskTerminalActive.set(M?.shellLaunchConfig.type === "Task")));
    }
    taskShellIntegrationStartSequence(t) {
      return Hsn("A") + Hsn("P", "Task=True") + (t ? Hsn("P", `Cwd=${typeof t == "string" ? t : t.fsPath}`) : "") + Hsn("B");
    }
    get taskShellIntegrationOutputSequence() {
      return Hsn("C");
    }
    get onDidStateChange() {
      return this._onDidStateChange.event;
    }
    _log(t) {
      this._appendOutput(t + `
`);
    }
    _showOutput() {
      this._outputService.showChannel(this._outputChannelId, !0);
    }
    reconnect(t, n) {
      return this._reconnectToTerminals(), this.run(t, n, Lsn.reconnect);
    }
    run(t, n, i = Lsn.command) {
      t = t.clone();
      const r = pSe.is(t) || this._isTaskEmpty(t) ? [] : this._getInstances(t),
        s = r.length < ((t.runOptions && t.runOptions.instanceLimit) ?? 1),
        o = r[0]?.count?.count ?? 0;
      if (this._currentTask = new SBm(t, n, i), o > 0 && (t.instance = o), !s) {
        const a = r[r.length - 1];
        return this._lastTask = this._currentTask, {
          kind: 2,
          task: a.task,
          active: {
            same: !0,
            background: t.configurationProperties.isBackground
          },
          promise: a.promise
        };
      }
      try {
        const a = {
          kind: 1,
          task: t,
          started: {},
          promise: this._executeTask(t, n, i, new Set(), new Map(), void 0)
        };
        return a.promise.then(c => {
          this._lastTask = this._currentTask;
        }), a;
      } catch (a) {
        throw a instanceof Rxe ? a : a instanceof Error ? (this._log(a.message), new Rxe(Ws.Error, a.message, 7)) : (this._log(a.toString()), new Rxe(Ws.Error, k(9942, null), 7));
      }
    }
    rerun() {
      if (this._lastTask && this._lastTask.verify()) {
        this._lastTask.task.runOptions.reevaluateOnRerun !== void 0 && !this._lastTask.task.runOptions.reevaluateOnRerun && (this._isRerun = !0);
        const t = this.run(this._lastTask.task, this._lastTask.resolver);
        return t.promise.then(n => {
          this._isRerun = !1;
        }), t;
      } else return;
    }
    get lastTask() {
      return this._lastTask;
    }
    set lastTask(t) {
      this._lastTask = t;
    }
    _showTaskLoadErrors(t) {
      t.taskLoadMessages && t.taskLoadMessages.length > 0 && (t.taskLoadMessages.forEach(i => {
        this._log(i + `
`);
      }), this._notificationService.prompt(Ws.Warning, k(9943, null, t._label), [{
        label: "Show Output",
        run: () => this._showOutput()
      }]));
    }
    isTaskVisible(t) {
      const n = this._activeTasks[t.getMapKey()];
      if (!n?.terminal) return !1;
      const i = this._terminalService.activeInstance;
      return !!this._viewsService.getActiveViewWithId(O1) && i?.instanceId === n.terminal.instanceId;
    }
    revealTask(t) {
      const n = this._activeTasks[t.getMapKey()];
      if (!n?.terminal) return !1;
      const i = this._viewDescriptorService.getViewLocationById(O1) === 1;
      return i && this.isTaskVisible(t) ? (this._previousPanelId ? (this._previousTerminalInstance && this._terminalService.setActiveInstance(this._previousTerminalInstance), this._paneCompositeService.openPaneComposite(this._previousPanelId, 1)) : this._paneCompositeService.hideActivePaneComposite(1), this._previousPanelId = void 0, this._previousTerminalInstance = void 0) : (i && (this._previousPanelId = this._paneCompositeService.getActivePaneComposite(1)?.getId(), this._previousPanelId === O1 && (this._previousTerminalInstance = this._terminalService.activeInstance ?? void 0)), this._terminalService.setActiveInstance(n.terminal), (VR.is(t) || F4.is(t)) && this._terminalGroupService.showPanel(t.command.presentation.focus)), !0;
    }
    isActive() {
      return Promise.resolve(this.isActiveSync());
    }
    isActiveSync() {
      return Object.values(this._activeTasks).some(t => !!t.terminal);
    }
    canAutoTerminate() {
      return Object.values(this._activeTasks).every(t => !t.task.configurationProperties.promptOnClose);
    }
    getActiveTasks() {
      return Object.values(this._activeTasks).flatMap(t => t.terminal ? t.task : []);
    }
    getLastInstance(t) {
      const n = t.getKey();
      return Ure(Object.values(this._activeTasks), i => !!n && n === i.task.getKey())?.task;
    }
    getBusyTasks() {
      return Object.keys(this._busyTasks).map(t => this._busyTasks[t]);
    }
    customExecutionComplete(t, n) {
      return this._activeTasks[t.getMapKey()]?.terminal ? new Promise(r => {
        r();
      }) : Promise.reject(new Error("Expected to have a terminal for a custom execution task"));
    }
    _getInstances(t) {
      const n = t.getKey();
      return Object.values(this._activeTasks).filter(i => n && n === i.task.getKey());
    }
    _removeFromActiveTasks(t) {
      const n = typeof t == "string" ? t : t.getMapKey();
      this._activeTasks[n] && delete this._activeTasks[n];
    }
    _fireTaskEvent(t) {
      if (t.kind !== xw.Changed) {
        const n = this._activeTasks[t.__task.getMapKey()];
        n && (n.state = t.kind);
      }
      this._onDidStateChange.fire(t);
    }
    terminate(t) {
      const n = this._activeTasks[t.getMapKey()];
      if (!n) return Promise.resolve({
        success: !1,
        task: void 0
      });
      const i = n.terminal;
      return i ? new Promise((r, s) => {
        const o = i.onDisposed(c => {
            this._fireTaskEvent(TT.terminated(t, c.instanceId, c.exitReason)), o.dispose();
          }),
          a = i.onExit(() => {
            const c = n.task;
            try {
              a.dispose(), this._fireTaskEvent(TT.terminated(c, i.instanceId, i.exitReason));
            } catch {}
            r({
              success: !0,
              task: c
            });
          });
        i.dispose();
      }) : Promise.resolve({
        success: !1,
        task: void 0
      });
    }
    terminateAll() {
      const t = [];
      for (const [n, i] of Object.entries(this._activeTasks)) {
        const r = i?.terminal;
        r && (t.push(new Promise((s, o) => {
          const a = r.onExit(() => {
            const c = i.task;
            try {
              a.dispose(), this._fireTaskEvent(TT.terminated(c, r.instanceId, r.exitReason));
            } catch {}
            this._activeTasks[n] === i && delete this._activeTasks[n], s({
              success: !0,
              task: i.task
            });
          });
        })), r.dispose());
      }
      return Promise.all(t);
    }
    _showDependencyCycleMessage(t) {
      this._log(k(9944, null, t._label)), this._showOutput();
    }
    _executeTask(t, n, i, r, s, o) {
      this._showTaskLoadErrors(t);
      const a = t.getMapKey(),
        c = Promise.resolve().then(async () => {
          o = o ?? new Map();
          const p = [];
          if (t.configurationProperties.dependsOn) {
            const g = new Set(r).add(t.getCommonTaskId());
            for (const f of t.configurationProperties.dependsOn) {
              const v = await n.resolve(f.uri, f.task);
              if (v) {
                this._adoptConfigurationForDependencyTask(v, t);
                let b;
                const y = v.getCommonTaskId();
                if (g.has(y)) this._showDependencyCycleMessage(v), b = Promise.resolve({});else if (b = s.get(y), !b) {
                  const w = this._activeTasks[v.getMapKey()] ?? this._getInstances(v).pop();
                  b = w && this._getDependencyPromise(w);
                }
                if (b || (this._fireTaskEvent(TT.general(xw.DependsOnStarted, t)), b = this._executeDependencyTask(v, n, i, g, s, o)), s.set(y, b), p.push(b), t.configurationProperties.dependsOrder === "sequence" && (await b).exitCode !== 0) break;
              } else this._log(k(9945, null, ns(f.task) ? f.task : JSON.stringify(f.task, void 0, 0), f.uri.toString())), this._showOutput();
            }
          }
          return Promise.all(p).then(g => {
            for (const f of g) if (f.exitCode !== 0) return {
              exitCode: f.exitCode
            };
            return (F4.is(t) || VR.is(t)) && t.command ? this._isRerun ? this._reexecuteCommand(t, i, o) : this._executeCommand(t, i, o) : {
              exitCode: 0
            };
          });
        }).finally(() => {
          delete this._activeTasks[a];
        }),
        u = this._getInstances(t).pop()?.count ?? {
          count: 0
        };
      u.count++;
      const h = {
        task: t,
        promise: c,
        count: u
      };
      return this._activeTasks[a] = h, c;
    }
    _createInactiveDependencyPromise(t) {
      return new Promise(n => {
        const i = this.onDidStateChange(r => {
          r.kind === xw.Inactive && r.__task === t && (i.dispose(), n({
            exitCode: 0
          }));
        });
      });
    }
    _adoptConfigurationForDependencyTask(t, n) {
      t.configurationProperties.icon ? (t.configurationProperties.icon.id ||= n.configurationProperties.icon?.id, t.configurationProperties.icon.color ||= n.configurationProperties.icon?.color) : t.configurationProperties.icon = n.configurationProperties.icon;
    }
    async _getDependencyPromise(t) {
      return !t.task.configurationProperties.isBackground || !t.task.configurationProperties.problemMatchers || t.task.configurationProperties.problemMatchers.length === 0 ? t.promise : t.state === xw.Inactive ? {
        exitCode: 0
      } : this._createInactiveDependencyPromise(t.task);
    }
    async _executeDependencyTask(t, n, i, r, s, o) {
      if (!t.configurationProperties.isBackground) return this._executeTask(t, n, i, r, s, o);
      const a = this._createInactiveDependencyPromise(t);
      return Promise.race([a, this._executeTask(t, n, i, r, s, o)]);
    }
    async _resolveAndFindExecutable(t, n, i, r, s) {
      const o = await this._configurationResolverService.resolveAsync(n, wot.value(i.command.name));
      r = r ? await this._configurationResolverService.resolveAsync(n, r) : void 0;
      const a = (await this._pathService.path).delimiter,
        c = s ? await Promise.all(s.split(a).map(u => this._configurationResolverService.resolveAsync(n, u))) : void 0,
        l = await t?.findExecutable(o, r, c);
      return l || (nN(o) ? o : Lw(r ?? "", o));
    }
    _findUnresolvedVariables(t, n) {
      if (n.size === 0) return t;
      const i = new Set();
      for (const r of t) n.has(r.substring(2, r.length - 1)) || i.add(r);
      return i;
    }
    _mergeMaps(t, n) {
      for (const i of n) t.has(i[0]) || t.set(i[0], i[1]);
    }
    async _acquireInput(t, n, i, r, s) {
      const o = await this._resolveVariablesFromSet(t, n, i, r, s);
      return this._fireTaskEvent(TT.general(xw.AcquiredInput, i)), o;
    }
    _resolveVariablesFromSet(t, n, i, r, s) {
      const o = i.command && i.command.runtime === zF.Process,
        a = i.command && i.command.options ? i.command.options : void 0,
        c = a ? a.cwd : void 0;
      let l;
      if (a && a.env) {
        for (const p of Object.keys(a.env)) if (p.toLowerCase() === "path") {
          ns(a.env[p]) && (l = a.env[p]);
          break;
        }
      }
      const u = this._findUnresolvedVariables(r, s);
      let h;
      if (t && n) {
        const p = {
          variables: u
        };
        return t.platform === dS.Windows && o && (p.process = {
          name: wot.value(i.command.name)
        }, c && (p.process.cwd = c), l && (p.process.path = l)), h = t.resolveVariables(n, p, MS.toConfigurationTarget(i._source.kind)).then(async g => {
          if (g) {
            if (this._mergeMaps(s, g.variables), g.variables = new Map(s), o) {
              let f = wot.value(i.command.name);
              t.platform === dS.Windows && (f = await this._resolveAndFindExecutable(t, n, i, c, l)), g.variables.set(rPt.ProcessVarName, f);
            }
            return g;
          }
        }), h;
      } else {
        const p = new Array();
        return u.forEach(g => p.push(g)), new Promise((g, f) => {
          this._configurationResolverService.resolveWithInteraction(n, p, "tasks", void 0, MS.toConfigurationTarget(i._source.kind)).then(async v => {
            if (v) {
              if (this._mergeMaps(s, v), v = new Map(s), o) {
                let y;
                Ho ? y = await this._resolveAndFindExecutable(t, n, i, c, l) : y = await this._configurationResolverService.resolveAsync(n, wot.value(i.command.name)), v.set(rPt.ProcessVarName, y);
              }
              g({
                variables: v
              });
            } else g(void 0);
          }, v => {
            f(v);
          });
        });
      }
    }
    _executeCommand(t, n, i) {
      const r = t.getWorkspaceFolder();
      let s;
      if (r) s = this._currentTask.workspaceFolder = r;else {
        const l = this._contextService.getWorkspace().folders;
        s = l.length > 0 ? l[0] : void 0;
      }
      const o = this._currentTask.systemInfo = this._taskSystemInfoResolver(s),
        a = new Set();
      return this._collectTaskVariables(a, t), this._acquireInput(o, s, t, a, i).then(l => l && !this._isTaskEmpty(t) ? (this._currentTask.resolvedVariables = l, this._executeInTerminal(t, n, new PDa(s, o, l.variables, this._configurationResolverService), s)) : (this._fireTaskEvent(TT.general(xw.End, t)), Promise.resolve({
        exitCode: 0
      })), l => Promise.reject(l));
    }
    _isTaskEmpty(t) {
      const n = t.command.runtime === zF.CustomExecution;
      return !(t.command !== void 0 && t.command.runtime && (n || t.command.name !== void 0));
    }
    _reexecuteCommand(t, n, i) {
      const r = this._lastTask;
      if (!r) return Promise.reject(new Error("No task previously run"));
      const s = this._currentTask.workspaceFolder = r.workspaceFolder,
        o = new Set();
      this._collectTaskVariables(o, t);
      let a = !0;
      return o.forEach(c => {
        c.substring(2, c.length - 1) in r.getVerifiedTask().resolvedVariables && (a = !1);
      }), a ? (this._currentTask.resolvedVariables = r.getVerifiedTask().resolvedVariables, this._executeInTerminal(t, n, new PDa(r.getVerifiedTask().workspaceFolder, r.getVerifiedTask().systemInfo, r.getVerifiedTask().resolvedVariables.variables, this._configurationResolverService), s)) : this._acquireInput(r.getVerifiedTask().systemInfo, r.getVerifiedTask().workspaceFolder, t, o, i).then(c => c ? (this._currentTask.resolvedVariables = c, this._executeInTerminal(t, n, new PDa(r.getVerifiedTask().workspaceFolder, r.getVerifiedTask().systemInfo, c.variables, this._configurationResolverService), s)) : (this._fireTaskEvent(TT.general(xw.End, t)), {
        exitCode: 0
      }), c => Promise.reject(c));
    }
    async _executeInTerminal(t, n, i, r) {
      let s, o, a;
      if (t.configurationProperties.isBackground) {
        const l = await this._resolveMatchers(i, t.configurationProperties.problemMatchers),
          u = new RAk(l, this._markerService, this._modelService, this._fileService);
        l.length > 0 && !u.isWatching() && (this._appendOutput(k(9946, null, t._label)), this._showOutput());
        const h = new We();
        let p = 0;
        const g = t.getMapKey();
        h.add(u.onDidStateChange(y => {
          if (y.kind === "backgroundProcessingBegins") p++, this._busyTasks[g] = t, this._fireTaskEvent(TT.general(xw.Active, t, s?.instanceId)), this._fireTaskEvent(TT.general(xw.ProblemMatcherStarted, t, s?.instanceId));else if (y.kind === "backgroundProcessingEnds" && (p--, this._busyTasks[g] && delete this._busyTasks[g], this._fireTaskEvent(TT.general(xw.Inactive, t, s?.instanceId)), p === 0)) if (u.numberOfMatches > 0 && u.maxMarkerSeverity && u.maxMarkerSeverity >= ac.Error) {
            this._fireTaskEvent(TT.general(xw.ProblemMatcherFoundErrors, t, s?.instanceId));
            const w = t.command.presentation.reveal;
            t.command.presentation.revealProblems === kot.OnProblem ? this._viewsService.openView(bm.MARKERS_VIEW_ID, !0) : w === TIe.Silent && (this._terminalService.setActiveInstance(s), this._terminalGroupService.showPanel(!1));
          } else this._fireTaskEvent(TT.general(xw.ProblemMatcherEnded, t, s?.instanceId));
        })), u.aboutToStart();
        let f;
        if ([s, o] = await this._createTerminal(t, i, r), o) return Promise.reject(new Error(o.message));
        if (!s) return Promise.reject(new Error(`Failed to create terminal for task ${t._label}`));
        this._terminalStatusManager.addTerminal(t, s, u);
        let v = !1;
        s.processReady.then(() => {
          v || (this._fireTaskEvent(TT.processStarted(t, s.instanceId, s.processId)), v = !0);
        }, y => {
          this._logService.error("Task terminal process never got ready");
        }), this._fireTaskEvent(TT.start(t, s.instanceId, i.values));
        let b;
        if (l.length && (b = s.onLineData(y => {
          u.processLine(y), f || (f = new bg(3e3)), f.trigger(() => {
            u.forceDelivery(), f = void 0;
          });
        })), a = new Promise((y, w) => {
          const E = s.onExit(x => {
            const A = typeof x == "number" ? x : x?.code;
            b?.dispose(), E.dispose();
            const M = t.getMapKey();
            if (this._busyTasks[g] && delete this._busyTasks[g], this._removeFromActiveTasks(t), this._fireTaskEvent(TT.changed()), x !== void 0) switch (t.command.presentation.panel) {
              case hSe.Dedicated:
                this._sameTaskTerminals[M] = s.instanceId.toString();
                break;
              case hSe.Shared:
                this._idleTaskTerminals.set(M, s.instanceId.toString(), MCe.AsOld);
                break;
            }
            if (t.command.presentation.reveal === TIe.Silent && (A !== 0 || u.numberOfMatches > 0 && u.maxMarkerSeverity && u.maxMarkerSeverity >= ac.Error)) try {
              this._terminalService.setActiveInstance(s), this._terminalGroupService.showPanel(!1);
            } catch {}
            u.done(), u.dispose(), v || (this._fireTaskEvent(TT.processStarted(t, s.instanceId, s.processId)), v = !0), this._fireTaskEvent(TT.processEnded(t, s.instanceId, A));
            for (let L = 0; L < p; L++) this._fireTaskEvent(TT.general(xw.Inactive, t, s.instanceId));
            p = 0, this._fireTaskEvent(TT.general(xw.End, t)), h.dispose(), y({
              exitCode: A ?? void 0
            });
          });
        }), n === Lsn.reconnect && s.xterm) {
          const y = [],
            w = s.xterm.getBufferReverseIterator(),
            E = new RegExp(u.beginPatterns.map(A => A.source).join("|"));
          for (const A of w) if (y.push(A), E.test(A)) break;
          let x;
          for (let A = y.length - 1; A >= 0; A--) u.processLine(y[A]), x || (x = new bg(3e3)), x.trigger(() => {
            u.forceDelivery(), x = void 0;
          });
        }
      } else {
        if ([s, o] = await this._createTerminal(t, i, r), o) return Promise.reject(new Error(o.message));
        if (!s) return Promise.reject(new Error(`Failed to create terminal for task ${t._label}`));
        this._fireTaskEvent(TT.start(t, s.instanceId, i.values));
        const l = t.getMapKey();
        this._busyTasks[l] = t, this._fireTaskEvent(TT.general(xw.Active, t, s.instanceId));
        const u = await this._resolveMatchers(i, t.configurationProperties.problemMatchers),
          h = new EBm(u, this._markerService, this._modelService, 0, this._fileService);
        this._terminalStatusManager.addTerminal(t, s, h);
        const p = h.onDidStateChange(v => {
          v.kind === "backgroundProcessingBegins" ? this._fireTaskEvent(TT.general(xw.ProblemMatcherStarted, t, s?.instanceId)) : v.kind === "backgroundProcessingEnds" && (h.numberOfMatches && h.maxMarkerSeverity && h.maxMarkerSeverity >= ac.Error ? this._fireTaskEvent(TT.general(xw.ProblemMatcherFoundErrors, t, s?.instanceId)) : this._fireTaskEvent(TT.general(xw.ProblemMatcherEnded, t, s?.instanceId)));
        });
        let g = !1;
        s.processReady.then(() => {
          g || (this._fireTaskEvent(TT.processStarted(t, s.instanceId, s.processId)), g = !0);
        }, v => {});
        const f = s.onLineData(v => {
          h.processLine(v);
        });
        a = new Promise((v, b) => {
          const y = s.onExit(w => {
            const E = typeof w == "number" ? w : w?.code;
            y.dispose();
            const x = t.getMapKey();
            if (this._removeFromActiveTasks(t), this._fireTaskEvent(TT.changed()), w !== void 0) switch (t.command.presentation.panel) {
              case hSe.Dedicated:
                this._sameTaskTerminals[x] = s.instanceId.toString();
                break;
              case hSe.Shared:
                this._idleTaskTerminals.set(x, s.instanceId.toString(), MCe.AsOld);
                break;
            }
            const A = t.command.presentation.reveal,
              M = t.command.presentation.revealProblems;
            if (s && M === kot.OnProblem && h.numberOfMatches > 0) this._viewsService.openView(bm.MARKERS_VIEW_ID);else if (s && A === TIe.Silent && (E !== 0 || h.numberOfMatches > 0 && h.maxMarkerSeverity && h.maxMarkerSeverity >= ac.Error)) try {
              this._terminalService.setActiveInstance(s), this._terminalGroupService.showPanel(!1);
            } catch {}
            setTimeout(() => {
              f.dispose(), h.done(), h.dispose(), p.dispose();
            }, 100), !g && s && (this._fireTaskEvent(TT.processStarted(t, s.instanceId, s.processId)), g = !0), this._fireTaskEvent(TT.processEnded(t, s?.instanceId, E ?? void 0)), this._busyTasks[l] && delete this._busyTasks[l], this._fireTaskEvent(TT.general(xw.Inactive, t, s?.instanceId)), h.numberOfMatches && h.maxMarkerSeverity && h.maxMarkerSeverity >= ac.Error ? this._fireTaskEvent(TT.general(xw.ProblemMatcherFoundErrors, t, s?.instanceId)) : this._fireTaskEvent(TT.general(xw.ProblemMatcherEnded, t, s?.instanceId)), this._fireTaskEvent(TT.general(xw.End, t, s?.instanceId)), v({
              exitCode: E ?? void 0
            });
          });
        });
      }
      return t.command.presentation && t.command.presentation.revealProblems === kot.Always ? this._viewsService.openView(bm.MARKERS_VIEW_ID) : t.command.presentation && (t.command.presentation.focus || t.command.presentation.reveal === TIe.Always) && (this._terminalService.setActiveInstance(s), await this._terminalService.revealTerminal(s), t.command.presentation.focus && this._terminalService.focusInstance(s)), this._activeTasks[t.getMapKey()] ? this._activeTasks[t.getMapKey()].terminal = s : console.warn("No active tasks found for the terminal."), this._fireTaskEvent(TT.changed()), a;
    }
    _createTerminalName(t) {
      return this._contextService.getWorkbenchState() === 3 ? t.getQualifiedLabel() : t.configurationProperties.name || "";
    }
    async _createShellLaunchConfig(t, n, i, r, s, o, a, c) {
      let l;
      const u = t.command.runtime === zF.Shell,
        h = this._contextService.getWorkbenchState() === 3,
        p = this._createTerminalName(t),
        g = SAr,
        f = t.command.name;
      let v;
      if (s.cwd && (v = s.cwd, nN(v) || n && n.uri.scheme === ft.file && (v = Lw(n.uri.fsPath, v)), v = ngt(v) ? v : rN(Ae.from({
        scheme: ft.file,
        path: v
      }), this._environmentService.remoteAuthority, this._pathService.defaultUriScheme)), u) {
        let b;
        switch (r) {
          case dS.Windows:
            b = Wl.Windows;
            break;
          case dS.Mac:
            b = Wl.Macintosh;
            break;
          case dS.Linux:
          default:
            b = Wl.Linux;
            break;
        }
        const y = await this._terminalProfileResolverService.getDefaultProfile({
          allowAutomationShell: !0,
          os: b,
          remoteAuthority: this._environmentService.remoteAuthority
        });
        let w;
        if (t.configurationProperties.icon?.id) w = Ft.fromId(t.configurationProperties.icon.id);else {
          const H = t.configurationProperties.group ? Fsn.to(t.configurationProperties.group) : void 0;
          w = (typeof H == "string" ? H : H?.kind) === "test" ? Ft.fromId(Oe.beaker.id) : y.icon;
        }
        l = {
          name: p,
          type: g,
          executable: y.path,
          args: y.args,
          env: {
            ...y.env
          },
          icon: w,
          color: t.configurationProperties.icon?.color || void 0,
          waitOnExit: c
        };
        let E = !1;
        const x = t.command.options && t.command.options.shell;
        x && (x.executable && (x.executable !== l.executable && (l.args = void 0), l.executable = await this._resolveVariable(i, x.executable), E = !0), x.args && (l.args = await this._resolveVariables(i, x.args.slice()))), l.args === void 0 && (l.args = []);
        const A = Array.isArray(l.args) ? l.args.slice(0) : [l.args],
          M = [],
          D = su.basename((await this._pathService.fileURI(l.executable)).path).toLowerCase(),
          L = this._buildShellCommandLine(r, D, x, o, f, a);
        let O = !1;
        if (r === dS.Windows) {
          O = !0;
          const H = await this._pathService.userHome();
          if (D === "cmd.exe" && (s.cwd && ngt(s.cwd) || !s.cwd && ngt(H.fsPath))) return;
          D === "powershell.exe" || D === "pwsh.exe" ? E || M.push("-Command") : D === "bash.exe" || D === "zsh.exe" ? (O = !1, E || M.push("-c")) : D === "wsl.exe" ? E || M.push("-e") : E || M.push("/d", "/c");
        } else E || (dS.Mac, M.push("-c"));
        const F = this._addAllArgument(M, A);
        if (F.push(L), l.args = O ? F.join(" ") : F, t.command.presentation && t.command.presentation.echo) {
          if (h && n) {
            const H = v && typeof v == "object" && "path" in v ? du(v.path) : n.name;
            l.initialText = this.taskShellIntegrationStartSequence(v) + Dye(k(9947, null, H, L), {
              excludeLeadingNewLine: !0
            }) + this.taskShellIntegrationOutputSequence;
          } else l.initialText = this.taskShellIntegrationStartSequence(v) + Dye(k(9948, null, L), {
            excludeLeadingNewLine: !0
          }) + this.taskShellIntegrationOutputSequence;
        } else l.initialText = {
          text: this.taskShellIntegrationStartSequence(v) + this.taskShellIntegrationOutputSequence,
          trailingNewLine: !1
        };
      } else {
        const b = t.command.runtime !== zF.CustomExecution ? wot.value(o) : void 0,
          y = u ? b : await this._resolveVariable(i, await this._resolveVariable(i, "${" + rPt.ProcessVarName + "}"));
        if (l = {
          name: p,
          type: g,
          icon: t.configurationProperties.icon?.id ? Ft.fromId(t.configurationProperties.icon.id) : void 0,
          color: t.configurationProperties.icon?.color || void 0,
          executable: y,
          args: a.map(w => ns(w) ? w : w.value),
          waitOnExit: c
        }, t.command.presentation && t.command.presentation.echo) {
          const w = E => !E || E.length === 0 ? "" : ns(E) ? E : E.join(" ");
          h && n ? l.initialText = this.taskShellIntegrationStartSequence(v) + Dye(k(9949, null, n.name, `${l.executable} ${w(l.args)}`), {
            excludeLeadingNewLine: !0
          }) + this.taskShellIntegrationOutputSequence : l.initialText = this.taskShellIntegrationStartSequence(v) + Dye(k(9950, null, `${l.executable} ${w(l.args)}`), {
            excludeLeadingNewLine: !0
          }) + this.taskShellIntegrationOutputSequence;
        } else l.initialText = {
          text: this.taskShellIntegrationStartSequence(v) + this.taskShellIntegrationOutputSequence,
          trailingNewLine: !1
        };
      }
      return v && (l.cwd = v), s.env && (l.env ? l.env = {
        ...l.env,
        ...s.env
      } : l.env = s.env), l.isFeatureTerminal = !0, l.useShellEnvironment = !0, l.tabActions = this._terminalTabActions, l;
    }
    _addAllArgument(t, n) {
      const i = lu(n);
      return t.forEach(r => {
        n.every((o, a) => o.toLowerCase() === r && n.length > a + 1 ? !n.slice(a + 1).every(c => c.startsWith("-")) : o.toLowerCase() !== r) && i.push(r);
      }), i;
    }
    async _reconnectToTerminal(t) {
      if (this._reconnectedTerminals) for (let n = 0; n < this._reconnectedTerminals.length; n++) {
        const i = this._reconnectedTerminals[n];
        if (LDa(i)?.lastTask === t.getCommonTaskId()) return this._reconnectedTerminals.splice(n, 1), i;
      }
    }
    async _doCreateTerminal(t, n, i) {
      const r = await this._reconnectToTerminal(t),
        s = a => {
          const c = a.onDisposed(() => {
            this._fireTaskEvent(TT.terminated(t, a.instanceId, a.exitReason)), c.dispose();
          });
        };
      if (r) return "command" in t && t.command.presentation && (r.waitOnExit = xBm(t.command.presentation, t.configurationProperties)), s(r), this._logService.trace("reconnected to task and terminal", t._id), r;
      if (n) {
        for (const a of Object.values(this._terminals)) if (a.group === n) {
          this._logService.trace(`Found terminal to split for group ${n}`);
          const c = a.terminal,
            l = await this._terminalService.createTerminal({
              location: {
                parentTerminal: c
              },
              config: i
            });
          if (s(l), l) return l;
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
      if (this._reconnectedTerminals = this._terminalService.getReconnectedTerminals(SAr)?.filter(t => !t.isDisposed && LDa(t)) || [], this._logService.trace(`Attempting reconnection of ${this._reconnectedTerminals?.length} terminals`), !this._reconnectedTerminals?.length) this._logService.trace("No terminals to reconnect to so returning");else for (const t of this._reconnectedTerminals) {
        const n = LDa(t);
        if (n) {
          const i = {
            lastTask: n.lastTask,
            group: n.group,
            terminal: t
          };
          this._terminals[t.instanceId] = i;
          const r = t.onDisposed(() => {
            this._deleteTaskAndTerminal(t, i), r.dispose();
          });
          this._logService.trace("Reconnecting to task terminal", i.lastTask, t.instanceId);
        }
      }
      this._hasReconnected = !0;
    }
    _deleteTaskAndTerminal(t, n) {
      delete this._terminals[t.instanceId], delete this._sameTaskTerminals[n.lastTask], this._idleTaskTerminals.delete(n.lastTask);
      const i = n.lastTask;
      this._removeFromActiveTasks(i), this._busyTasks[i] && delete this._busyTasks[i];
    }
    async _createTerminal(t, n, i) {
      const r = n.taskSystemInfo ? n.taskSystemInfo.platform : DW,
        s = await this._resolveOptions(n, t.command.options),
        o = t.command.presentation;
      if (!o) throw new Error("Task presentation options should not be undefined here.");
      const a = xBm(o, t.configurationProperties);
      let c, l, u;
      if (t.command.runtime === zF.CustomExecution) this._currentTask.shellLaunchConfig = u = {
        customPtyImplementation: (x, A, M) => new y_r(x, A, M, this._terminalService),
        waitOnExit: a,
        name: this._createTerminalName(t),
        initialText: t.command.presentation && t.command.presentation.echo ? Dye(k(9951, null, t._label), {
          excludeLeadingNewLine: !0
        }) : void 0,
        isFeatureTerminal: !0,
        icon: t.configurationProperties.icon?.id ? Ft.fromId(t.configurationProperties.icon.id) : void 0,
        color: t.configurationProperties.icon?.color || void 0
      };else {
        const x = await this._resolveCommandAndArgs(n, t.command);
        if (c = x.command, l = x.args, this._currentTask.shellLaunchConfig = u = await this._createShellLaunchConfig(t, i, n, r, s, c, l, a), u === void 0) return [void 0, new Rxe(Ws.Error, k(9952, null), 7)];
      }
      const h = o.panel === hSe.Dedicated,
        p = o.panel === hSe.Shared,
        g = o.group,
        f = t.getMapKey();
      let v;
      if (h) {
        const x = this._sameTaskTerminals[f];
        x && (v = this._terminals[x], delete this._sameTaskTerminals[f]);
      } else if (p) {
        let x = this._idleTaskTerminals.remove(f);
        if (!x) for (const A of this._idleTaskTerminals.keys()) {
          const M = this._idleTaskTerminals.get(A);
          if (M && this._terminals[M] && this._terminals[M].group === g) {
            x = this._idleTaskTerminals.remove(A);
            break;
          }
        }
        x && (v = this._terminals[x]);
      }
      if (v) {
        if (!u) throw new Error("Task shell launch configuration should not be undefined here.");
        return v.terminal.scrollToBottom(), t.configurationProperties.isBackground && (u.reconnectionProperties = {
          ownerId: SAr,
          data: {
            lastTask: t.getCommonTaskId(),
            group: g,
            label: t._label,
            id: t._id
          }
        }), await v.terminal.reuseTerminal(u), t.command.presentation && t.command.presentation.clear && v.terminal.clearBuffer(), this._terminals[v.terminal.instanceId.toString()].lastTask = f, [v.terminal, void 0];
      }
      this._terminalCreationQueue = this._terminalCreationQueue.then(() => this._doCreateTerminal(t, g, u));
      const b = await this._terminalCreationQueue;
      t.configurationProperties.isBackground && (b.shellLaunchConfig.reconnectionProperties = {
        ownerId: SAr,
        data: {
          lastTask: t.getCommonTaskId(),
          group: g,
          label: t._label,
          id: t._id
        }
      });
      const y = b.instanceId.toString(),
        w = {
          terminal: b,
          lastTask: f,
          group: g
        },
        E = b.onDisposed(() => {
          this._deleteTaskAndTerminal(b, w), E.dispose();
        });
      return this._terminals[y] = w, b.shellLaunchConfig.tabActions = this._terminalTabActions, [b, void 0];
    }
    _buildShellCommandLine(t, n, i, r, s, o) {
      const a = Zmt(n).name.toLowerCase(),
        c = this._getQuotingOptions(a, i, t);
      function l(w) {
        if (w.length >= 2 && (w[0] === c.strong ? c.strong : w[0] === c.weak ? c.weak : void 0) === w[w.length - 1]) return !1;
        let E;
        for (let x = 0; x < w.length; x++) {
          const A = w[x];
          if (A === E) E = void 0;else {
            if (E !== void 0) continue;
            if (A === c.escape) x++;else if (A === c.strong || A === c.weak) E = A;else if (A === " ") return !0;
          }
        }
        return !1;
      }
      function u(w, E) {
        if (E === yot.Strong && c.strong) return [c.strong + w + c.strong, !0];
        if (E === yot.Weak && c.weak) return [c.weak + w + c.weak, !0];
        if (E === yot.Escape && c.escape) {
          if (ns(c.escape)) return [w.replace(/ /g, c.escape + " "), !0];
          {
            const x = [];
            for (const D of c.escape.charsToEscape) x.push(`\\${D}`);
            const A = new RegExp("[" + x.join(",") + "]", "g"),
              M = c.escape.escapeChar;
            return [w.replace(A, D => M + D), !0];
          }
        }
        return [w, !1];
      }
      function h(w) {
        return ns(w) ? l(w) ? u(w, yot.Strong) : [w, !1] : u(w.value, w.quoting);
      }
      if ((!o || o.length === 0) && ns(r) && (r === s || l(s))) return r;
      const p = [];
      let g = !1,
        f = !1,
        v,
        b;
      [v, b] = h(r), p.push(v), g = b;
      for (const w of o) [v, b] = h(w), p.push(v), f = f || b;
      let y = p.join(" ");
      return t === dS.Windows && (a === "cmd" && g && f ? y = '"' + y + '"' : (a === "powershell" || a === "pwsh") && g && (y = "& " + y)), y;
    }
    _getQuotingOptions(t, n, i) {
      return n && n.quoting ? n.quoting : rPt._shellQuotes[t] || rPt._osShellQuotes[Gvn(i)];
    }
    _collectTaskVariables(t, n) {
      if (n.command && n.command.name && this._collectCommandVariables(t, n.command, n), this._collectMatcherVariables(t, n.configurationProperties.problemMatchers), n.command.runtime === zF.CustomExecution && (VR.is(n) || F4.is(n))) {
        let i;
        VR.is(n) ? i = n._source.config.element : (i = lu(n.defines), delete i._key, delete i.type), this._collectDefinitionVariables(t, i);
      }
    }
    _collectDefinitionVariables(t, n) {
      if (ns(n)) this._collectVariables(t, n);else if (Array.isArray(n)) n.forEach(i => this._collectDefinitionVariables(t, i));else if (up(n)) for (const i in n) this._collectDefinitionVariables(t, n[i]);
    }
    _collectCommandVariables(t, n, i) {
      if (n.runtime === zF.CustomExecution) return;
      if (n.name === void 0) throw new Error("Command name should never be undefined here.");
      if (this._collectVariables(t, n.name), n.args?.forEach(s => this._collectVariables(t, s)), i._source.scope !== 1 && t.add("${workspaceFolder}"), n.options) {
        const s = n.options;
        s.cwd && this._collectVariables(t, s.cwd);
        const o = s.env;
        o && Object.keys(o).forEach(a => {
          const c = o[a];
          ns(c) && this._collectVariables(t, c);
        }), s.shell && (s.shell.executable && this._collectVariables(t, s.shell.executable), s.shell.args?.forEach(a => this._collectVariables(t, a)));
      }
    }
    _collectMatcherVariables(t, n) {
      n == null || n.length === 0 || n.forEach(i => {
        let r;
        if (ns(i) ? i[0] === "$" ? r = dK.get(i.substring(1)) : r = dK.get(i) : r = i, r && r.filePrefix) if (ns(r.filePrefix)) this._collectVariables(t, r.filePrefix);else for (const s of [...fV(r.filePrefix.include || []), ...fV(r.filePrefix.exclude || [])]) this._collectVariables(t, s);
      });
    }
    _collectVariables(t, n) {
      const i = ns(n) ? n : n.value,
        r = /\$\{(.*?)\}/g;
      let s;
      do s = r.exec(i), s && t.add(s[0]); while (s);
    }
    async _resolveCommandAndArgs(t, n) {
      let i = n.args ? n.args.slice() : [];
      return i = await this._resolveVariables(t, i), {
        command: await this._resolveVariable(t, n.name),
        args: i
      };
    }
    async _resolveVariables(t, n) {
      return Promise.all(n.map(i => this._resolveVariable(t, i)));
    }
    async _resolveMatchers(t, n) {
      if (n == null || n.length === 0) return [];
      const i = [];
      for (const r of n) {
        let s;
        if (ns(r) ? r[0] === "$" ? s = dK.get(r.substring(1)) : s = dK.get(r) : s = r, !s) {
          this._appendOutput(k(9953, null));
          continue;
        }
        const o = t.taskSystemInfo,
          a = s.filePrefix !== void 0,
          c = o !== void 0 && o.uriProvider !== void 0;
        if (!a && !c) i.push(s);else {
          const l = lu(s);
          if (c && o !== void 0 && (l.uriProvider = o.uriProvider), a) {
            const u = l.filePrefix;
            ns(u) ? l.filePrefix = await this._resolveVariable(t, u) : u !== void 0 && (u.include && (u.include = Array.isArray(u.include) ? await Promise.all(u.include.map(h => this._resolveVariable(t, h))) : await this._resolveVariable(t, u.include)), u.exclude && (u.exclude = Array.isArray(u.exclude) ? await Promise.all(u.exclude.map(h => this._resolveVariable(t, h))) : await this._resolveVariable(t, u.exclude)));
          }
          i.push(l);
        }
      }
      return i;
    }
    async _resolveVariable(t, n) {
      if (ns(n)) return t.resolve(n);
      if (n !== void 0) return {
        value: await t.resolve(n.value),
        quoting: n.quoting
      };
      throw new Error("Should never try to resolve undefined.");
    }
    async _resolveOptions(t, n) {
      if (n == null) {
        let r;
        try {
          r = await this._resolveVariable(t, "${workspaceFolder}");
        } catch {}
        return {
          cwd: r
        };
      }
      const i = ns(n.cwd) ? {
        cwd: await this._resolveVariable(t, n.cwd)
      } : {
        cwd: await this._resolveVariable(t, "${workspaceFolder}")
      };
      if (n.env) {
        i.env = Object.create(null);
        for (const r of Object.keys(n.env)) {
          const s = n.env[r];
          ns(s) ? i.env[r] = await this._resolveVariable(t, s) : i.env[r] = s.toString();
        }
      }
      return i;
    }
    getSanitizedCommand(t) {
      let n = t.toLowerCase();
      const i = n.lastIndexOf(hS);
      return i !== -1 && (n = n.substring(i + 1)), rPt.WellKnownCommands[n] ? n : "other";
    }
    async getTaskForTerminal(t) {
      for (const i in this._activeTasks) {
        const r = this._activeTasks[i];
        if (r.terminal?.instanceId === t) return r.task;
      }
      const n = this._terminals[t.toString()];
      if (n?.lastTask) return this._taskLookup(n.lastTask);
    }
    _appendOutput(t) {
      this._outputService.getChannel(this._outputChannelId)?.append(t);
    }
  };