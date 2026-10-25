_createRunnableTask(e, t) {
      const n = new Map(),
        i = [],
        r = [];
      e.forEach((o, a) => {
        let c = n.get(a);
        c || (c = {
          id: new Map(),
          label: new Map(),
          identifier: new Map()
        }, n.set(a, c));
        for (const l of o) c.id.set(l._id, l), c.label.set(l._label, l), l.configurationProperties.identifier && c.identifier.set(l.configurationProperties.identifier, l), t && l.configurationProperties.group === t && (l._source.kind === MS.Workspace ? i.push(l) : r.push(l));
      });
      const s = {
        resolve: async (o, a) => {
          const c = n.get(typeof o == "string" ? o : o.toString());
          if (c) return c.id.get(a) || c.label.get(a) || c.identifier.get(a);
        }
      };
      if (i.length > 0) return i.length > 1 && this._log(k(9796, null)), {
        task: i[0],
        resolver: s
      };
      if (r.length !== 0) {
        if (r.length === 1) return {
          task: r[0],
          resolver: s
        };
        {
          const o = zn();
          return {
            task: new pSe(o, {
              kind: MS.InMemory,
              label: "inMemory"
            }, o, "inMemory", {
              reevaluateOnRerun: !0
            }, {
              identifier: o,
              dependsOn: r.map(c => ({
                uri: c.getWorkspaceFolder().uri,
                task: c._id
              })),
              name: o
            }),
            resolver: s
          };
        }
      }
    }
    _createResolver(e) {
      let t;
      async function n(s, o, a) {
        const c = await s._findWorkspaceTasks(u => {
          const h = gj.is(u) || VR.is(u) ? u._source.config.workspaceFolder?.uri : void 0,
            p = typeof o == "string" ? o : o.toString();
          if (h?.toString() !== p) return !1;
          if (ns(a)) return u._label === a || u.configurationProperties.identifier === a;
          {
            const g = u.getDefinition(!0),
              f = uWe.createTaskIdentifier(a, console);
            return f && g ? f._key === g._key : !1;
          }
        });
        if (c.length === 0) return;
        const l = c[0];
        return gj.is(l) ? s.tryResolveTask(l) : l;
      }
      async function i(s) {
        return t === void 0 && (t = new Map(), (e || (await s._getGroupedTasks())).forEach((o, a) => {
          let c = t.get(a);
          c || (c = {
            label: new Map(),
            identifier: new Map(),
            taskIdentifier: new Map()
          }, t.set(a, c));
          for (const l of o) {
            c.label.set(l._label, l), l.configurationProperties.identifier && c.identifier.set(l.configurationProperties.identifier, l);
            const u = l.getDefinition(!0);
            u !== void 0 && c.taskIdentifier.set(u._key, l);
          }
        })), t;
      }
      async function r(s, o, a) {
        const l = (await i(s)).get(typeof o == "string" ? o : o.toString());
        if (l) {
          if (ns(a)) return l.label.get(a) || l.identifier.get(a);
          {
            const u = uWe.createTaskIdentifier(a, console);
            return u !== void 0 ? l.taskIdentifier.get(u._key) : void 0;
          }
        }
      }
      return {
        resolve: async (s, o) => {
          if (o) return t === void 0 && e === void 0 ? (await n(this, s, o)) ?? r(this, s, o) : r(this, s, o);
        }
      };
    }
    async _saveBeforeRun() {
      let e;
      (n => {
        n.Always = "always", n.Never = "never", n.Prompt = "prompt";
      })(e || (e = {}));
      const t = this._configurationService.getValue("task.saveBeforeRun");
      if (t === "never") return !1;
      if (t === "prompt" && this._editorService.editors.some(n => n.isDirty())) {
        const {
          confirmed: n
        } = await this._dialogService.confirm({
          message: k(9797, null),
          detail: k(9798, null),
          primaryButton: k(9799, null),
          cancelButton: k(9800, null)
        });
        if (!n) return !1;
      }
      return await this._editorService.saveAll({
        reason: 2
      }), !0;
    }
    async _executeTask(e, t, n) {
      let i = e;
      if (await this._saveBeforeRun()) {
        await this._configurationService.reloadConfiguration(), await this._updateWorkspaceTasks();
        const s = e.getWorkspaceFolder(),
          o = e.configurationProperties.identifier,
          a = VR.is(e) ? e.customizes()?.type : F4.is(e) ? e.type : void 0;
        i = (s && o && n === 1 ? await this.getTask(s, o, !1, a) : e) ?? e;
      }
      await dK.onReady();
      const r = n === 4 ? this._getTaskSystem().reconnect(i, t) : this._getTaskSystem().run(i, t);
      return r ? this._handleExecuteResult(r, n) : {
        exitCode: 0
      };
    }
    async _handleExecuteResult(e, t) {
      if (t === 1 && (await this._setRecentlyUsedTask(e.task)), e.kind === 2) {
        const n = e.active;
        if (n && n.same && t === 2 || t === 4) return this._logService.debug("Ignoring task that is already active", e.task), e.promise;
        if (n && n.same) {
          if (this._taskSystem?.isTaskVisible(e.task)) {
            const i = k(9801, null, e.task.getQualifiedLabel()),
              r = this._getTaskSystem().getLastInstance(e.task) ?? e.task;
            this._notificationService.prompt(Ws.Warning, i, [{
              label: k(9802, null),
              run: () => this.terminate(r)
            }, {
              label: k(9803, null),
              run: () => this._restart(r)
            }], {
              sticky: !0
            });
          } else this._taskSystem?.revealTask(e.task);
        } else throw new Rxe(Ws.Warning, k(9804, null), 1);
      }
      return this._setRecentlyUsedTask(e.task), e.promise;
    }
    async _restart(e) {
      if (!this._taskSystem) return;
      if ((await this.getActiveTasks()).some(n => n.getMapKey() === e.getMapKey()) && !(await this._taskSystem.terminate(e)).success) {
        this._notificationService.warn(k(9805, null, ns(e) ? e : e.configurationProperties.name));
        return;
      }
      try {
        const n = await this._findUpdatedTask(e);
        if (n) await this.run(n);else {
          const i = await this.run(e);
          (!i || typeof i.exitCode == "number" && i.exitCode !== 0) && this._notificationService.warn(k(9806, null, e.configurationProperties.name));
        }
      } catch {}
    }
    async _findUpdatedTask(e) {
      const t = await this._updateWorkspaceTasks(0);
      for (const n of t.values()) {
        const i = n.set?.tasks.find(r => r._id === e._id);
        if (i) return i;
        for (const r of Object.values(n.configurations?.byIdentifier ?? {})) if (r._id === e._id) return this.tryResolveTask(r);
      }
      if (F4.is(e)) return (await this.tasks({
        type: e.type
      })).find(i => i._id === e._id);
    }
    async terminate(e) {
      return (await this._trust()) ? this._taskSystem ? this._taskSystem.terminate(e) : {
        success: !0,
        task: void 0
      } : {
        success: !0,
        task: void 0
      };
    }
    _terminateAll() {
      return this._taskSystem ? this._taskSystem.terminateAll() : Promise.resolve([]);
    }
    _createTerminalTaskSystem() {
      return new kAr(this._terminalService, this._terminalGroupService, this._outputService, this._paneCompositeService, this._viewsService, this._markerService, this._modelService, this._configurationResolverService, this._contextService, this._environmentService, this._outputChannelId, this._fileService, this._terminalProfileResolverService, this._pathService, this._viewDescriptorService, this._logService, this._notificationService, this._contextKeyService, this._instantiationService, e => {
        if (e) return this._getTaskSystemInfo(e.uri.scheme);
        if (this._taskSystemInfos.size > 0) {
          const t = Array.from(this._taskSystemInfos.entries()),
            n = t.filter(i => i[0] !== ft.file);
          return n.length > 0 ? n[0][1][0] : t[0][1][0];
        } else return;
      }, async e => (await this._getGroupedTasks()).all().find(n => n.getMapKey() === e));
    }
    _isTaskProviderEnabled(e) {
      const t = CIe.get(e);
      return !t || !t.when || this._contextKeyService.contextMatchesRules(t.when);
    }
    async _getGroupedTasks(e, t, n) {
      await this._waitForAllSupportedExecutions;
      const i = e?.type,
        r = this._needsRecentTasksMigration();
      t || (await this._activateTaskProviders(e?.type));
      const s = Object.create(null);
      CIe.all().forEach(l => s[l.taskType] = !0), s.shell = !0, s.process = !0;
      const o = await new Promise(l => {
          const u = [];
          let h = 0;
          const p = f => {
              f && u.push(f), --h === 0 && l(u);
            },
            g = f => {
              try {
                Ia(f) || (f && ns(f.message) ? (this._log(`Error: ${f.message}
`), this._showOutput()) : (this._log("Unknown error received while collecting tasks from providers."), this._showOutput()));
              } finally {
                --h === 0 && l(u);
              }
            };
          if (this._isProvideTasksEnabled() && this.schemaVersion === 2 && this._providers.size > 0) {
            let f = !1;
            for (const [v, b] of this._providers) {
              const y = this._providerTypes.get(v);
              if (i === void 0 || i === y) {
                if (y && !this._isTaskProviderEnabled(y)) continue;
                f = !0, h++, op(b.provideTasks(s).then(w => {
                  for (const E of w.tasks) if (E.type !== this._providerTypes.get(v)) {
                    this._log(k(9807, null, this._providerTypes.get(v), E.type)), E.type !== "shell" && E.type !== "process" && this._showOutput();
                    break;
                  }
                  return p(w);
                }, g), 5e3, () => {
                  console.error("Timed out getting tasks from ", y), p(void 0);
                });
              }
            }
            f || l(u);
          } else l(u);
        }),
        a = new XMt(),
        c = new XMt();
      for (const l of o) for (const u of l.tasks) {
        const h = u.getWorkspaceFolder();
        h && c.add(h, u);
      }
      try {
        let l = [];
        return (!n || this._workspaceTrustManagementService.isWorkspaceTrusted()) && (l = Array.from(await this.getWorkspaceTasks())), await Promise.all(this._getCustomTaskPromises(l, e, a, c, t)), r && (await this._migrateRecentTasks(a.all())), a;
      } catch {
        const l = new XMt();
        for (const u of o) for (const h of u.tasks) {
          const p = h.getWorkspaceFolder();
          p && l.add(p, h);
        }
        return l;
      }
    }
    _getCustomTaskPromises(e, t, n, i, r) {
      return e.map(async ([s, o]) => {
        const a = i.get(s);
        if (!o.set) {
          a && n.add(s, ...a);
          return;
        }
        if (this._contextService.getWorkbenchState() === 1) n.add(s, ...o.set.tasks);else {
          const c = o.configurations,
            l = o.set ? this._getLegacyTaskConfigurations(o.set) : void 0,
            u = [];
          if (c || l) {
            const h = new Set();
            c && Object.keys(c.byIdentifier).forEach(f => h.add(f));
            for (const f of a) if (F4.is(f)) if (c) {
              const v = c.byIdentifier[f.defines._key];
              v ? (h.delete(f.defines._key), n.add(s, YQn(f, v))) : n.add(s, f);
            } else if (l) {
              const v = l[f.defines._key];
              v ? (n.add(s, YQn(f, v)), u.push(v)) : n.add(s, f);
            } else n.add(s, f);
            if (u.length > 0) {
              const f = u.reduce((v, b) => (v[b._id] = !0, v), Object.create(null));
              for (const v of o.set.tasks) f[v._id] || n.add(s, v);
            } else n.add(s, ...o.set.tasks);
            const g = Array.from(h).map(async f => {
              const v = c.byIdentifier[f];
              if (t?.type && t.type !== v.configures.type) return;
              let b = !1;
              for (const [y, w] of this._providers) {
                const E = this._providerTypes.get(y);
                if (v.type === E) {
                  if (E && !this._isTaskProviderEnabled(E)) {
                    b = !0;
                    continue;
                  }
                  try {
                    const x = await w.resolveTask(v);
                    if (x && x._id === v._id) {
                      n.add(s, YQn(x, v));
                      return;
                    }
                  } catch {}
                }
              }
              b ? this._log(k(9808, null, v.configures.type)) : r || (this._log(k(9809, null, v.configures.type, JSON.stringify(v._source.config.element, void 0, 4))), this._showOutput());
            });
            await Promise.all(g);
          } else n.add(s, ...o.set.tasks), n.add(s, ...a);
        }
      });
    }
    _getLegacyTaskConfigurations(e) {
      let t;
      function n() {
        return t || (t = Object.create(null), t);
      }
      for (const i of e.tasks) if (VR.is(i)) {
        const r = i.command && i.command.name;
        if (r === "gulp" || r === "grunt" || r === "jake") {
          const s = qWn.create({
            type: r,
            task: i.configurationProperties.name
          });
          n()[s._key] = i;
        }
      }
      return t;
    }
    async getWorkspaceTasks(e = 1) {
      return (await this._trust()) ? (await op(this._waitForAllSupportedExecutions, 2e3, () => {
        this._logService.warn("Timed out waiting for all supported executions");
      }), await this._whenTaskSystemReady, this._workspaceTasksPromise ? this._workspaceTasksPromise : this._updateWorkspaceTasks(e)) : new Map();
    }
    _updateWorkspaceTasks(e = 1) {
      return this._workspaceTasksPromise = this._computeWorkspaceTasks(e), this._workspaceTasksPromise;
    }
    async _getAFolder() {
      let e = this.workspaceFolders.length > 0 ? this.workspaceFolders[0] : void 0;
      if (!e) {
        const t = await this._pathService.userHome();
        e = new lwi({
          uri: t,
          name: _o(t),
          index: 0
        });
      }
      return e;
    }
    async _computeWorkspaceTasks(e = 1) {
      const t = [];
      for (const o of this.workspaceFolders) t.push(this._computeWorkspaceFolderTasks(o, e));
      const n = await Promise.all(t),
        i = new Map();
      for (const o of n) o && i.set(o.workspaceFolder.uri.toString(), o);
      const r = await this._getAFolder();
      if (this._contextService.getWorkbenchState() !== 1) {
        const o = await this._computeWorkspaceFileTasks(r, e);
        o && this._workspace && this._workspace.configuration && i.set(this._workspace.configuration.toString(), o);
      }
      const s = await this._computeUserTasks(r, e);
      return s && i.set(lWe, s), i;
    }
    get _jsonTasksSupported() {
      return zWn.getValue(this._contextKeyService) === !0 && D_r.getValue(this._contextKeyService) === !0;
    }
    async _computeWorkspaceFolderTasks(e, t = 1) {
      const n = this._executionEngine === B4.Process ? await this._computeLegacyConfiguration(e) : await this._computeConfiguration(e);
      if (!n || !n.config || n.hasErrors) return Promise.resolve({
        workspaceFolder: e,
        set: void 0,
        configurations: void 0,
        hasErrors: n ? n.hasErrors : !1
      });
      await dK.onReady();
      const i = this._getTaskSystemInfo(e.uri.scheme),
        r = new PBm(this._outputChannel),
        s = CBm(e, void 0, i ? i.platform : DW, n.config, r, Aje.TasksJson, this._contextKeyService);
      let o = !1;
      if (!s.validationStatus.isOK() && s.validationStatus.state !== zme.Info && (o = !0, this._showOutput(t)), r.status.isFatal()) return r.fatal(k(9810, null)), {
        workspaceFolder: e,
        set: void 0,
        configurations: void 0,
        hasErrors: o
      };
      let a;
      if (s.configured && s.configured.length > 0) {
        a = {
          byIdentifier: Object.create(null)
        };
        for (const c of s.configured) a.byIdentifier[c.configures._key] = c;
      }
      return !this._jsonTasksSupported && s.custom.length > 0 && console.warn("Custom workspace tasks are not supported."), {
        workspaceFolder: e,
        set: {
          tasks: this._jsonTasksSupported ? s.custom : []
        },
        configurations: a,
        hasErrors: o
      };
    }
    _testParseExternalConfig(e, t) {
      if (!e) return {
        config: void 0,
        hasParseErrors: !1
      };
      const n = e.$parseErrors;
      if (n) {
        let i = !1;
        for (const r of n) if (/tasks\.json$/.test(r)) {
          i = !0;
          break;
        }
        if (i) return this._log(k(9811, null, t)), this._showOutput(), {
          config: e,
          hasParseErrors: !0
        };
      }
      return {
        config: e,
        hasParseErrors: !1
      };
    }
    _log(e, t) {
      (!t || this._configurationService.getValue("task.verboseLogging")) && this._outputChannel.append(e + `
`);
    }
    async _computeWorkspaceFileTasks(e, t = 1) {
      if (this._executionEngine === B4.Process) return this._emptyWorkspaceTaskResults(e);
      const n = this._getConfiguration(e, MS.WorkspaceFile),
        i = this._testParseExternalConfig(n.config, k(9812, null)),
        r = {
          byIdentifier: Object.create(null)
        },
        s = [];
      return await this._computeTasksForSingleConfig(e, i.config, t, s, r.byIdentifier, Aje.WorkspaceFile), (i.config ? Usn.from(i.config) : B4.Terminal) === B4.Process ? (this._notificationService.warn(k(9813, null)), this._emptyWorkspaceTaskResults(e)) : {
        workspaceFolder: e,
        set: {
          tasks: s
        },
        configurations: r,
        hasErrors: i.hasParseErrors
      };
    }
    async _computeUserTasks(e, t = 1) {
      if (this._executionEngine === B4.Process) return this._emptyWorkspaceTaskResults(e);
      const n = this._getConfiguration(e, MS.User),
        i = this._testParseExternalConfig(n.config, k(9814, null)),
        r = {
          byIdentifier: Object.create(null)
        },
        s = [];
      return await this._computeTasksForSingleConfig(e, i.config, t, s, r.byIdentifier, Aje.User), (i.config ? Usn.from(i.config) : B4.Terminal) === B4.Process ? (this._notificationService.warn(k(9815, null)), this._emptyWorkspaceTaskResults(e)) : {
        workspaceFolder: e,
        set: {
          tasks: s
        },
        configurations: r,
        hasErrors: i.hasParseErrors
      };
    }
    _emptyWorkspaceTaskResults(e) {
      return {
        workspaceFolder: e,
        set: void 0,
        configurations: void 0,
        hasErrors: !1
      };
    }
    async _computeTasksForSingleConfig(e, t, n, i, r, s, o = !1) {
      if (t) {
        if (!e) return this._logService.trace("TaskService.computeTasksForSingleConfig: no workspace folder for worskspace", this._workspace?.id), !1;
      } else return !1;
      const a = this._getTaskSystemInfo(e.uri.scheme),
        c = new PBm(this._outputChannel),
        l = CBm(e, this._workspace, a ? a.platform : DW, t, c, s, this._contextKeyService, o);
      let u = !1;
      if (!l.validationStatus.isOK() && l.validationStatus.state !== zme.Info && (this._showOutput(n), u = !0), c.status.isFatal()) return c.fatal(k(9816, null)), u;
      if (l.configured && l.configured.length > 0) for (const h of l.configured) r[h.configures._key] = h;
      if (!this._jsonTasksSupported && l.custom.length > 0) console.warn("Custom workspace tasks are not supported.");else for (const h of l.custom) i.push(h);
      return u;
    }
    _computeConfiguration(e) {
      const {
        config: t,
        hasParseErrors: n
      } = this._getConfiguration(e);
      return Promise.resolve({
        workspaceFolder: e,
        config: t,
        hasErrors: n
      });
    }
    _computeWorkspaceFolderSetup() {
      const e = [],
        t = [];
      let n = B4.Terminal,
        i = 2,
        r;
      if (this._contextService.getWorkbenchState() === 2) {
        const s = this._contextService.getWorkspace().folders[0];
        e.push(s), n = this._computeExecutionEngine(s), i = this._computeJsonSchemaVersion(s);
      } else if (this._contextService.getWorkbenchState() === 3) {
        r = this._contextService.getWorkspace();
        for (const s of this._contextService.getWorkspace().folders) i === this._computeJsonSchemaVersion(s) ? e.push(s) : (t.push(s), this._log(k(9817, null, s.uri.fsPath)));
      }
      return [e, t, n, i, r];
    }
    _computeExecutionEngine(e) {
      const {
        config: t
      } = this._getConfiguration(e);
      return t ? Usn.from(t) : B4._default;
    }
    _computeJsonSchemaVersion(e) {
      const {
        config: t
      } = this._getConfiguration(e);
      return t ? KQn.from(t) : 2;
    }
    _getConfiguration(e, t) {
      let n;
      if (t !== MS.User && this._contextService.getWorkbenchState() === 1) n = void 0;else {
        const r = this._configurationService.inspect("tasks", {
          resource: e.uri
        });
        switch (t) {
          case MS.User:
            {
              r.userValue !== r.workspaceFolderValue && (n = lu(r.userValue));
              break;
            }
          case MS.Workspace:
            n = lu(r.workspaceFolderValue);
            break;
          case MS.WorkspaceFile:
            {
              this._contextService.getWorkbenchState() === 3 && r.workspaceFolderValue !== r.workspaceValue && (n = lu(r.workspaceValue));
              break;
            }
          default:
            n = lu(r.workspaceFolderValue);
        }
      }
      if (!n) return {
        config: void 0,
        hasParseErrors: !1
      };
      const i = n.$parseErrors;
      if (i) {
        let r = !1;
        for (const s of i) if (/tasks\.json$/.test(s)) {
          r = !0;
          break;
        }
        if (r) return this._log(k(9818, null)), this._showOutput(), {
          config: void 0,
          hasParseErrors: !0
        };
      }
      return {
        config: n,
        hasParseErrors: !1
      };
    }
    inTerminal() {
      return this._taskSystem ? this._taskSystem instanceof kAr : this._executionEngine === B4.Terminal;
    }
    configureAction() {
      const e = this;
      return new class extends dr {
        constructor() {
          super(YMt.ID, YMt.TEXT.value, void 0, !0, () => (e._runConfigureTasks(), Promise.resolve(void 0)));
        }
      }();
    }
    _handleError(e) {
      let t = !0;
      if (e instanceof Rxe) {
        const n = e,
          i = n.code === 0 || n.code === 2 || n.code === 3,
          r = n.code === 1;
        i || r ? this._notificationService.prompt(n.severity, n.message, [{
          label: i ? YMt.TEXT.value : k(9819, null),
          run: () => {
            i ? this._runConfigureTasks() : this._runTerminateCommand();
          }
        }]) : this._notificationService.notify({
          severity: n.severity,
          message: n.message
        });
      } else if (e instanceof Error) {
        const n = e;
        this._notificationService.error(n.message), t = !1;
      } else ns(e) ? this._notificationService.error(e) : this._notificationService.error(k(9820, null));
      t && this._showOutput();
    }
    _showDetail() {
      return this._configurationService.getValue(RBm);
    }
    async _createTaskQuickPickEntries(e, t = !1, n = !1, i, r = !0) {
      let s = {};
      if (e == null || e.length === 0) return [];
      const o = l => {
        const u = {
          label: l._label,
          description: this.getTaskDescription(l),
          task: l,
          detail: this._showDetail() ? l.configurationProperties.detail : void 0
        };
        return s[l._id] ? (s[l._id].length === 1 && (s[l._id][0].label += " (1)"), u.label = u.label + " (" + (s[l._id].length + 1).toString() + ")") : s[l._id] = [], s[l._id].push(u), u;
      };
      function a(l, u, h) {
        u.length && l.push({
          type: "separator",
          label: h
        });
        for (const p of u) {
          const g = o(p);
          g.buttons = [{
            iconClass: Ft.asClassName(FDa),
            tooltip: k(9821, null)
          }], i && p === i.task ? l.unshift(i) : l.push(g);
        }
      }
      let c;
      if (t) {
        if (c = [], e.length === 1) c.push(o(e[0]));else {
          const l = await this.getSavedTasks("historical"),
            u = [],
            h = new Set();
          let p = [],
            g = [];
          const f = Object.create(null);
          e.forEach(b => {
            const y = b.getCommonTaskId();
            y && (f[y] = b);
          }), l.reverse().forEach(b => {
            const y = b.getCommonTaskId();
            if (y) {
              h.add(y);
              const w = f[y];
              w && u.push(w);
            }
          });
          for (const b of e) {
            const y = b.getCommonTaskId();
            (!y || !h.has(y)) && (b._source.kind === MS.Workspace || b._source.kind === MS.User ? p.push(b) : g.push(b));
          }
          const v = this.createSorter();
          r && a(c, u, k(9822, null)), p = p.sort((b, y) => v.compare(b, y)), a(c, p, k(9823, null)), g = g.sort((b, y) => v.compare(b, y)), a(c, g, k(9824, null));
        }
      } else {
        if (n) {
          const l = this.createSorter();
          e = e.sort((u, h) => l.compare(u, h));
        }
        c = e.map(l => o(l));
      }
      return s = {}, c;
    }
    async _showTwoLevelQuickPick(e, t, n, i) {
      const r = this._instantiationService.createInstance(qH);
      try {
        return await r.show(e, t, n, i);
      } finally {
        r.dispose();
      }
    }
    async _showQuickPick(e, t, n, i = !1, r = !1, s, o, a) {
      const c = await e,
        l = await op(this._createTaskQuickPickEntries(c, i, r, s), 200, () => {});
      if (l) return l.length === 1 && this._configurationService.getValue(NDa) ? l[0] : (l.length === 0 && n ? l.push(n) : l.length > 1 && o && o.length > 0 && (l.push({
        type: "separator",
        label: ""
      }), l.push(o[0])), this._quickInputService.pick(l, {
        value: a,
        placeHolder: t,
        matchOnDescription: !0,
        onDidTriggerItemButton: u => {
          const h = u.item.task;
          this._quickInputService.cancel(), F4.is(h) ? this.customize(h, void 0, !0) : VR.is(h) && this.openConfig(h);
        }
      }));
    }
    _needsRecentTasksMigration() {
      return this.getRecentlyUsedTasksV1().size > 0 && this._getTasksFromStorage("historical").size === 0;
    }
    async _migrateRecentTasks(e) {
      if (!this._needsRecentTasksMigration()) return;
      const t = this.getRecentlyUsedTasksV1(),
        n = Object.create(null);
      e.forEach(r => {
        const s = r.getKey();
        s && (n[s] = r);
      });
      const i = [...t.keys()].reverse();
      for (const r in i) {
        const s = n[r];
        s && (await this._setRecentlyUsedTask(s));
      }
      this._storageService.remove(OB.RecentlyUsedTasks_Key, 1);
    }
    _showIgnoredFoldersMessage() {
      return this.ignoredWorkspaceFolders.length === 0 || !this.showIgnoreMessage || this._notificationService.prompt(Ws.Info, k(9825, null, this.ignoredWorkspaceFolders.map(e => e.name).join(", ")), [{
        label: k(9826, null),
        isSecondary: !0,
        run: () => {
          this._storageService.store(OB.IgnoreTask010DonotShowAgain_key, !0, 1, 1), this._showIgnoreMessage = !1;
        }
      }]), Promise.resolve(void 0);
    }
    async _trust() {
      return u9p && !Q2 ? !1 : (await this._workspaceTrustManagementService.workspaceTrustInitialized, this._workspaceTrustManagementService.isWorkspaceTrusted() ? !0 : (await this._workspaceTrustRequestService.requestWorkspaceTrust({
        message: k(9827, null)
      })) === !0);
    }
    async _runTaskCommand(e) {
      if (!this._tasksReconnected) return;
      if (!e) return this._doRunTaskCommand();
      const t = typeof e == "string" ? void 0 : e.type,
        n = typeof e == "string" ? e : e.task,
        i = await this._getGroupedTasks({
          type: t
        }),
        r = this._getTaskIdentifier(e),
        s = i.all(),
        o = this._createResolver(i),
        a = this._contextService.getWorkspace().folders.map(l => l.uri);
      if (this._contextService.getWorkbenchState() === 3 && a.push(this._contextService.getWorkspace().configuration), a.push(lWe), r) for (const l of a) {
        const u = await o.resolve(l, r);
        if (u) {
          this.run(u);
          return;
        }
      }
      if (!(n ? s.find(l => l.configurationProperties.identifier === n || l.getDefinition(!0)?.configurationProperties?.identifier === n) : void 0)) return this._doRunTaskCommand(s, t, n);
      for (const l of a) {
        const u = await o.resolve(l, n);
        if (u) {
          await this.run(u, {
            attachProblemMatcher: !0
          }, 1);
          return;
        }
      }
    }
    _tasksAndGroupedTasks(e) {
      if (!this._versionAndEngineCompatible(e)) return {
        tasks: Promise.resolve([]),
        grouped: Promise.resolve(new XMt())
      };
      const t = this._getGroupedTasks(e);
      return {
        tasks: t.then(i => {
          if (!e || !e.type) return i.all();
          const r = [];
          return i.forEach(s => {
            for (const o of s) if (F4.is(o) && o.defines.type === e.type) r.push(o);else if (VR.is(o)) if (o.type === e.type) r.push(o);else {
              const a = o.customizes();
              a && a.type === e.type && r.push(o);
            }
          }), r;
        }),
        grouped: t
      };
    }
    _doRunTaskCommand(e, t, n) {
      const i = s => {
          s !== void 0 && (s === null ? this._runConfigureTasks() : this.run(s, {
            attachProblemMatcher: !0
          }, 1).then(void 0, o => {}));
        },
        r = k(9828, null);
      this._showIgnoredFoldersMessage().then(() => {
        if (this._configurationService.getValue(WAk)) {
          let s;
          e || (s = this._tasksAndGroupedTasks()), this._showQuickPick(e || s.tasks, r, {
            label: "$(plus) " + k(9829, null),
            task: null
          }, !0, void 0, void 0, void 0, n).then(o => i(o ? o.task : void 0));
        } else this._showTwoLevelQuickPick(r, {
          label: "$(plus) " + k(9830, null),
          task: null
        }, t, n).then(i);
      });
    }
    async rerun(e) {
      if (!(await this._trust())) return;
      const t = await this._taskSystem?.getTaskForTerminal(e);
      t ? this._restart(t) : this._reRunTaskCommand(!0);
    }
    _reRunTaskCommand(e) {
      dK.onReady().then(() => this._editorService.saveAll({
        reason: 2
      }).then(() => {
        const t = this._getTaskSystem().rerun();
        return t ? this._handleExecuteResult(t) : (!e && !this._taskRunningState.get() && this._doRunTaskCommand(), Promise.resolve(void 0));
      }));
    }
    _getDefaultTasks(e, t = !1) {
      const n = [];
      for (const i of e.filter(r => !!r.configurationProperties.group)) (t && typeof i.configurationProperties.group.isDefault == "string" || !t && i.configurationProperties.group.isDefault === !0) && n.push(i);
      return n;
    }
    _runTaskGroupCommand(e, t, n, i) {
      if (this.schemaVersion === 1) {
        i();
        return;
      }
      const r = {
          location: 10,
          title: t.fetching
        },
        s = (async () => {
          async function o(g, f, v) {
            v.run(g, f, 1).then(void 0, b => {});
          }
          const a = g => {
            this._showIgnoredFoldersMessage().then(() => {
              this._showQuickPick(g, t.select, {
                label: t.notFoundConfigure,
                task: null
              }, !0).then(f => {
                const v = f ? f.task : void 0;
                if (v !== void 0) {
                  if (v === null) {
                    n.apply(this);
                    return;
                  }
                  o(v, {
                    attachProblemMatcher: !0
                  }, this);
                }
              });
            });
          };
          let c = [];
          const {
            globGroupTasks: l,
            globTasksDetected: u
          } = await this._getGlobTasks(e._id);
          c = [...l], !u && c.length === 0 && (c = await this._findWorkspaceTasksInGroup(e, !0));
          const h = g => this._getTasksForGroup(e).then(f => {
              if (f.length > 0) {
                const v = this._getDefaultTasks(f, g);
                if (v.length === 1) {
                  o(v[0], void 0, this);
                  return;
                } else v.length > 0 && (f = v);
              }
              a(f);
            }),
            p = g => {
              gj.is(g) ? this.tryResolveTask(g).then(f => {
                o(f, void 0, this);
              }) : o(g, void 0, this);
            };
          return c.length === 1 ? p(c[0]) : u && c.length > 1 ? h(!0) : (c.length || (c = await this._findWorkspaceTasksInGroup(e, !0)), c.length === 1 ? p(c[0]) : h(!1));
        })();
      this._progressService.withProgress(r, () => s);
    }
    async _getGlobTasks(e) {
      let t = !1;
      const n = Cd.getOriginalUri(this._editorService.activeEditor);
      if (n) {
        const i = this._contextService.getWorkspaceFolder(n);
        if (i) {
          const r = this._getConfiguration(i)?.config?.tasks;
          if (r && (t = r.filter(s => s.group && typeof s.group != "string" && typeof s.group.isDefault == "string").length > 0, t)) {
            const s = i?.uri ? VO(i.uri, n) ?? n.path : n.path;
            return {
              globGroupTasks: await this._findWorkspaceTasks(a => {
                const c = a.configurationProperties.group;
                return c && typeof c != "string" && typeof c.isDefault == "string" ? c._id === e && EF(c.isDefault, s) : (t = !1, !1);
              }),
              globTasksDetected: t
            };
          }
        }
      }
      return {
        globGroupTasks: [],
        globTasksDetected: t
      };
    }
    _runBuildCommand() {
      if (this._tasksReconnected) return this._runTaskGroupCommand(gP.Build, {
        fetching: k(9831, null),
        select: k(9832, null),
        notFoundConfigure: k(9833, null)
      }, this._runConfigureDefaultBuildTask, this._build);
    }
    _runTestCommand() {
      return this._runTaskGroupCommand(gP.Test, {
        fetching: k(9834, null),
        select: k(9835, null),
        notFoundConfigure: k(9836, null)
      }, this._runConfigureDefaultTestTask, this._runTest);
    }
    _runTerminateCommand(e) {
      if (e === "terminateAll") {
        this._terminateAll();
        return;
      }
      const t = n => {
        this._showQuickPick(n || this.getActiveTasks(), k(9837, null), {
          label: k(9838, null),
          task: void 0
        }, !1, !0, void 0, [{
          label: k(9839, null),
          id: "terminateAll",
          task: void 0
        }]).then(i => {
          i && i.id === "terminateAll" && this._terminateAll();
          const r = i ? i.task : void 0;
          r != null && this.terminate(r);
        });
      };
      if (this.inTerminal()) {
        const n = this._getTaskIdentifier(e);
        let i;
        n !== void 0 ? (i = this.getActiveTasks(), i.then(r => {
          for (const s of r) if (s.matches(n)) {
            this.terminate(s);
            return;
          }
          t(i);
        })) : t();
      } else this._isActive().then(n => {
        n && this._terminateAll().then(i => {
          const r = i[0];
          r.success || (r.code && r.code === mdr.ProcessNotFound ? this._notificationService.error(k(9840, null)) : this._notificationService.error(k(9841, null)));
        });
      });
    }
    async _runRestartTaskCommand(e) {
      const t = await this.getActiveTasks();
      if (t.length === 1) {
        this._restart(t[0]);
        return;
      }
      if (this.inTerminal()) {
        const n = this._getTaskIdentifier(e);
        if (n !== void 0) {
          for (const r of t) if (r.matches(n)) {
            this._restart(r);
            return;
          }
        }
        const i = await this._showQuickPick(t, k(9842, null), {
          label: k(9843, null),
          task: null
        }, !1, !0);
        i && i.task && this._restart(i.task);
      } else t.length > 0 && this._restart(t[0]);
    }
    _getTaskIdentifier(e) {
      let t;
      return ns(e) ? t = e : e && ns(e.type) && (t = uWe.createTaskIdentifier(e, console)), t;
    }
    _configHasTasks(e) {
      return !!e && !!e.tasks && e.tasks.length > 0;
    }