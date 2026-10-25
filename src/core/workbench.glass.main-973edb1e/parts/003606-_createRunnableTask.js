_createRunnableTask(t, e) {
      const n = new Map(),
        i = [],
        r = [];
      t.forEach((o, a) => {
        let l = n.get(a);
        l || (l = {
          id: new Map(),
          label: new Map(),
          identifier: new Map()
        }, n.set(a, l));
        for (const c of o) l.id.set(c._id, c), l.label.set(c._label, c), c.configurationProperties.identifier && l.identifier.set(c.configurationProperties.identifier, c), e && c.configurationProperties.group === e && (c._source.kind === iw.Workspace ? i.push(c) : r.push(c));
      });
      const s = {
        resolve: async (o, a) => {
          const l = n.get(typeof o == "string" ? o : o.toString());
          if (l) return l.id.get(a) || l.label.get(a) || l.identifier.get(a);
        }
      };
      if (i.length > 0) return i.length > 1 && this._log(D(9796, null)), {
        task: i[0],
        resolver: s
      };
      if (r.length !== 0) {
        if (r.length === 1) return {
          task: r[0],
          resolver: s
        };
        {
          const o = xi();
          return {
            task: new OTe(o, {
              kind: iw.InMemory,
              label: "inMemory"
            }, o, "inMemory", {
              reevaluateOnRerun: !0
            }, {
              identifier: o,
              dependsOn: r.map(l => ({
                uri: l.getWorkspaceFolder().uri,
                task: l._id
              })),
              name: o
            }),
            resolver: s
          };
        }
      }
    }
    _createResolver(t) {
      let e;
      async function n(s, o, a) {
        const l = await s._findWorkspaceTasks(u => {
          const d = LX.is(u) || sx.is(u) ? u._source.config.workspaceFolder?.uri : void 0,
            h = typeof o == "string" ? o : o.toString();
          if (d?.toString() !== h) return !1;
          if (Zo(a)) return u._label === a || u.configurationProperties.identifier === a;
          {
            const p = u.getDefinition(!0),
              f = Oct.createTaskIdentifier(a, console);
            return f && p ? f._key === p._key : !1;
          }
        });
        if (l.length === 0) return;
        const c = l[0];
        return LX.is(c) ? s.tryResolveTask(c) : c;
      }
      async function i(s) {
        return e === void 0 && (e = new Map(), (t || (await s._getGroupedTasks())).forEach((o, a) => {
          let l = e.get(a);
          l || (l = {
            label: new Map(),
            identifier: new Map(),
            taskIdentifier: new Map()
          }, e.set(a, l));
          for (const c of o) {
            l.label.set(c._label, c), c.configurationProperties.identifier && l.identifier.set(c.configurationProperties.identifier, c);
            const u = c.getDefinition(!0);
            u !== void 0 && l.taskIdentifier.set(u._key, c);
          }
        })), e;
      }
      async function r(s, o, a) {
        const c = (await i(s)).get(typeof o == "string" ? o : o.toString());
        if (c) {
          if (Zo(a)) return c.label.get(a) || c.identifier.get(a);
          {
            const u = Oct.createTaskIdentifier(a, console);
            return u !== void 0 ? c.taskIdentifier.get(u._key) : void 0;
          }
        }
      }
      return {
        resolve: async (s, o) => {
          if (o) return e === void 0 && t === void 0 ? (await n(this, s, o)) ?? r(this, s, o) : r(this, s, o);
        }
      };
    }
    async _saveBeforeRun() {
      let t;
      (n => {
        n.Always = "always", n.Never = "never", n.Prompt = "prompt";
      })(t || (t = {}));
      const e = this._configurationService.getValue("task.saveBeforeRun");
      if (e === "never") return !1;
      if (e === "prompt" && this._editorService.editors.some(n => n.isDirty())) {
        const {
          confirmed: n
        } = await this._dialogService.confirm({
          message: D(9797, null),
          detail: D(9798, null),
          primaryButton: D(9799, null),
          cancelButton: D(9800, null)
        });
        if (!n) return !1;
      }
      return await this._editorService.saveAll({
        reason: 2
      }), !0;
    }
    async _executeTask(t, e, n) {
      let i = t;
      if (await this._saveBeforeRun()) {
        await this._configurationService.reloadConfiguration(), await this._updateWorkspaceTasks();
        const s = t.getWorkspaceFolder(),
          o = t.configurationProperties.identifier,
          a = sx.is(t) ? t.customizes()?.type : B$.is(t) ? t.type : void 0;
        i = (s && o && n === 1 ? await this.getTask(s, o, !1, a) : t) ?? t;
      }
      await Pre.onReady();
      const r = n === 4 ? this._getTaskSystem().reconnect(i, e) : this._getTaskSystem().run(i, e);
      return r ? this._handleExecuteResult(r, n) : {
        exitCode: 0
      };
    }
    async _handleExecuteResult(t, e) {
      if (e === 1 && (await this._setRecentlyUsedTask(t.task)), t.kind === 2) {
        const n = t.active;
        if (n && n.same && e === 2 || e === 4) return this._logService.debug("Ignoring task that is already active", t.task), t.promise;
        if (n && n.same) {
          if (this._taskSystem?.isTaskVisible(t.task)) {
            const i = D(9801, null, t.task.getQualifiedLabel()),
              r = this._getTaskSystem().getLastInstance(t.task) ?? t.task;
            this._notificationService.prompt(Wa.Warning, i, [{
              label: D(9802, null),
              run: () => this.terminate(r)
            }, {
              label: D(9803, null),
              run: () => this._restart(r)
            }], {
              sticky: !0
            });
          } else this._taskSystem?.revealTask(t.task);
        } else throw new O8e(Wa.Warning, D(9804, null), 1);
      }
      return this._setRecentlyUsedTask(t.task), t.promise;
    }
    async _restart(t) {
      if (!this._taskSystem) return;
      if ((await this.getActiveTasks()).some(n => n.getMapKey() === t.getMapKey()) && !(await this._taskSystem.terminate(t)).success) {
        this._notificationService.warn(D(9805, null, Zo(t) ? t : t.configurationProperties.name));
        return;
      }
      try {
        const n = await this._findUpdatedTask(t);
        if (n) await this.run(n);else {
          const i = await this.run(t);
          (!i || typeof i.exitCode == "number" && i.exitCode !== 0) && this._notificationService.warn(D(9806, null, t.configurationProperties.name));
        }
      } catch {}
    }
    async _findUpdatedTask(t) {
      const e = await this._updateWorkspaceTasks(0);
      for (const n of e.values()) {
        const i = n.set?.tasks.find(r => r._id === t._id);
        if (i) return i;
        for (const r of Object.values(n.configurations?.byIdentifier ?? {})) if (r._id === t._id) return this.tryResolveTask(r);
      }
      if (B$.is(t)) return (await this.tasks({
        type: t.type
      })).find(i => i._id === t._id);
    }
    async terminate(t) {
      return (await this._trust()) ? this._taskSystem ? this._taskSystem.terminate(t) : {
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
      return new hZs(this._terminalService, this._terminalGroupService, this._outputService, this._paneCompositeService, this._viewsService, this._markerService, this._modelService, this._configurationResolverService, this._contextService, this._environmentService, this._outputChannelId, this._fileService, this._terminalProfileResolverService, this._pathService, this._viewDescriptorService, this._logService, this._notificationService, this._contextKeyService, this._instantiationService, t => {
        if (t) return this._getTaskSystemInfo(t.uri.scheme);
        if (this._taskSystemInfos.size > 0) {
          const e = Array.from(this._taskSystemInfos.entries()),
            n = e.filter(i => i[0] !== Mt.file);
          return n.length > 0 ? n[0][1][0] : e[0][1][0];
        } else return;
      }, async t => (await this._getGroupedTasks()).all().find(n => n.getMapKey() === t));
    }
    _isTaskProviderEnabled(t) {
      const e = B9e.get(t);
      return !e || !e.when || this._contextKeyService.contextMatchesRules(e.when);
    }
    async _getGroupedTasks(t, e, n) {
      await this._waitForAllSupportedExecutions;
      const i = t?.type,
        r = this._needsRecentTasksMigration();
      e || (await this._activateTaskProviders(t?.type));
      const s = Object.create(null);
      B9e.all().forEach(c => s[c.taskType] = !0), s.shell = !0, s.process = !0;
      const o = await new Promise(c => {
          const u = [];
          let d = 0;
          const h = f => {
              f && u.push(f), --d === 0 && c(u);
            },
            p = f => {
              try {
                Ra(f) || (f && Zo(f.message) ? (this._log(`Error: ${f.message}
`), this._showOutput()) : (this._log("Unknown error received while collecting tasks from providers."), this._showOutput()));
              } finally {
                --d === 0 && c(u);
              }
            };
          if (this._isProvideTasksEnabled() && this.schemaVersion === 2 && this._providers.size > 0) {
            let f = !1;
            for (const [g, _] of this._providers) {
              const b = this._providerTypes.get(g);
              if (i === void 0 || i === b) {
                if (b && !this._isTaskProviderEnabled(b)) continue;
                f = !0, d++, Xd(_.provideTasks(s).then(y => {
                  for (const S of y.tasks) if (S.type !== this._providerTypes.get(g)) {
                    this._log(D(9807, null, this._providerTypes.get(g), S.type)), S.type !== "shell" && S.type !== "process" && this._showOutput();
                    break;
                  }
                  return h(y);
                }, p), 5e3, () => {
                  console.error("Timed out getting tasks from ", b), h(void 0);
                });
              }
            }
            f || c(u);
          } else c(u);
        }),
        a = new mon(),
        l = new mon();
      for (const c of o) for (const u of c.tasks) {
        const d = u.getWorkspaceFolder();
        d && l.add(d, u);
      }
      try {
        let c = [];
        return (!n || this._workspaceTrustManagementService.isWorkspaceTrusted()) && (c = Array.from(await this.getWorkspaceTasks())), await Promise.all(this._getCustomTaskPromises(c, t, a, l, e)), r && (await this._migrateRecentTasks(a.all())), a;
      } catch {
        const c = new mon();
        for (const u of o) for (const d of u.tasks) {
          const h = d.getWorkspaceFolder();
          h && c.add(h, d);
        }
        return c;
      }
    }
    _getCustomTaskPromises(t, e, n, i, r) {
      return t.map(async ([s, o]) => {
        const a = i.get(s);
        if (!o.set) {
          a && n.add(s, ...a);
          return;
        }
        if (this._contextService.getWorkbenchState() === 1) n.add(s, ...o.set.tasks);else {
          const l = o.configurations,
            c = o.set ? this._getLegacyTaskConfigurations(o.set) : void 0,
            u = [];
          if (l || c) {
            const d = new Set();
            l && Object.keys(l.byIdentifier).forEach(f => d.add(f));
            for (const f of a) if (B$.is(f)) if (l) {
              const g = l.byIdentifier[f.defines._key];
              g ? (d.delete(f.defines._key), n.add(s, $Xi(f, g))) : n.add(s, f);
            } else if (c) {
              const g = c[f.defines._key];
              g ? (n.add(s, $Xi(f, g)), u.push(g)) : n.add(s, f);
            } else n.add(s, f);
            if (u.length > 0) {
              const f = u.reduce((g, _) => (g[_._id] = !0, g), Object.create(null));
              for (const g of o.set.tasks) f[g._id] || n.add(s, g);
            } else n.add(s, ...o.set.tasks);
            const p = Array.from(d).map(async f => {
              const g = l.byIdentifier[f];
              if (e?.type && e.type !== g.configures.type) return;
              let _ = !1;
              for (const [b, y] of this._providers) {
                const S = this._providerTypes.get(b);
                if (g.type === S) {
                  if (S && !this._isTaskProviderEnabled(S)) {
                    _ = !0;
                    continue;
                  }
                  try {
                    const k = await y.resolveTask(g);
                    if (k && k._id === g._id) {
                      n.add(s, $Xi(k, g));
                      return;
                    }
                  } catch {}
                }
              }
              _ ? this._log(D(9808, null, g.configures.type)) : r || (this._log(D(9809, null, g.configures.type, JSON.stringify(g._source.config.element, void 0, 4))), this._showOutput());
            });
            await Promise.all(p);
          } else n.add(s, ...o.set.tasks), n.add(s, ...a);
        }
      });
    }
    _getLegacyTaskConfigurations(t) {
      let e;
      function n() {
        return e || (e = Object.create(null), e);
      }
      for (const i of t.tasks) if (sx.is(i)) {
        const r = i.command && i.command.name;
        if (r === "gulp" || r === "grunt" || r === "jake") {
          const s = P3i.create({
            type: r,
            task: i.configurationProperties.name
          });
          n()[s._key] = i;
        }
      }
      return e;
    }
    async getWorkspaceTasks(t = 1) {
      return (await this._trust()) ? (await Xd(this._waitForAllSupportedExecutions, 2e3, () => {
        this._logService.warn("Timed out waiting for all supported executions");
      }), await this._whenTaskSystemReady, this._workspaceTasksPromise ? this._workspaceTasksPromise : this._updateWorkspaceTasks(t)) : new Map();
    }
    _updateWorkspaceTasks(t = 1) {
      return this._workspaceTasksPromise = this._computeWorkspaceTasks(t), this._workspaceTasksPromise;
    }
    async _getAFolder() {
      let t = this.workspaceFolders.length > 0 ? this.workspaceFolders[0] : void 0;
      if (!t) {
        const e = await this._pathService.userHome();
        t = new x1r({
          uri: e,
          name: Ta(e),
          index: 0
        });
      }
      return t;
    }
    async _computeWorkspaceTasks(t = 1) {
      const e = [];
      for (const o of this.workspaceFolders) e.push(this._computeWorkspaceFolderTasks(o, t));
      const n = await Promise.all(e),
        i = new Map();
      for (const o of n) o && i.set(o.workspaceFolder.uri.toString(), o);
      const r = await this._getAFolder();
      if (this._contextService.getWorkbenchState() !== 1) {
        const o = await this._computeWorkspaceFileTasks(r, t);
        o && this._workspace && this._workspace.configuration && i.set(this._workspace.configuration.toString(), o);
      }
      const s = await this._computeUserTasks(r, t);
      return s && i.set(zVe, s), i;
    }
    get _jsonTasksSupported() {
      return jDn.getValue(this._contextKeyService) === !0 && M3i.getValue(this._contextKeyService) === !0;
    }
    async _computeWorkspaceFolderTasks(t, e = 1) {
      const n = this._executionEngine === U$.Process ? await this._computeLegacyConfiguration(t) : await this._computeConfiguration(t);
      if (!n || !n.config || n.hasErrors) return Promise.resolve({
        workspaceFolder: t,
        set: void 0,
        configurations: void 0,
        hasErrors: n ? n.hasErrors : !1
      });
      await Pre.onReady();
      const i = this._getTaskSystemInfo(t.uri.scheme),
        r = new e6b(this._outputChannel),
        s = qOb(t, void 0, i ? i.platform : ove, n.config, r, kmt.TasksJson, this._contextKeyService);
      let o = !1;
      if (!s.validationStatus.isOK() && s.validationStatus.state !== gIe.Info && (o = !0, this._showOutput(e)), r.status.isFatal()) return r.fatal(D(9810, null)), {
        workspaceFolder: t,
        set: void 0,
        configurations: void 0,
        hasErrors: o
      };
      let a;
      if (s.configured && s.configured.length > 0) {
        a = {
          byIdentifier: Object.create(null)
        };
        for (const l of s.configured) a.byIdentifier[l.configures._key] = l;
      }
      return !this._jsonTasksSupported && s.custom.length > 0 && console.warn("Custom workspace tasks are not supported."), {
        workspaceFolder: t,
        set: {
          tasks: this._jsonTasksSupported ? s.custom : []
        },
        configurations: a,
        hasErrors: o
      };
    }
    _testParseExternalConfig(t, e) {
      if (!t) return {
        config: void 0,
        hasParseErrors: !1
      };
      const n = t.$parseErrors;
      if (n) {
        let i = !1;
        for (const r of n) if (/tasks\.json$/.test(r)) {
          i = !0;
          break;
        }
        if (i) return this._log(D(9811, null, e)), this._showOutput(), {
          config: t,
          hasParseErrors: !0
        };
      }
      return {
        config: t,
        hasParseErrors: !1
      };
    }
    _log(t, e) {
      (!e || this._configurationService.getValue("task.verboseLogging")) && this._outputChannel.append(t + `
`);
    }
    async _computeWorkspaceFileTasks(t, e = 1) {
      if (this._executionEngine === U$.Process) return this._emptyWorkspaceTaskResults(t);
      const n = this._getConfiguration(t, iw.WorkspaceFile),
        i = this._testParseExternalConfig(n.config, D(9812, null)),
        r = {
          byIdentifier: Object.create(null)
        },
        s = [];
      return await this._computeTasksForSingleConfig(t, i.config, e, s, r.byIdentifier, kmt.WorkspaceFile), (i.config ? C$n.from(i.config) : U$.Terminal) === U$.Process ? (this._notificationService.warn(D(9813, null)), this._emptyWorkspaceTaskResults(t)) : {
        workspaceFolder: t,
        set: {
          tasks: s
        },
        configurations: r,
        hasErrors: i.hasParseErrors
      };
    }
    async _computeUserTasks(t, e = 1) {
      if (this._executionEngine === U$.Process) return this._emptyWorkspaceTaskResults(t);
      const n = this._getConfiguration(t, iw.User),
        i = this._testParseExternalConfig(n.config, D(9814, null)),
        r = {
          byIdentifier: Object.create(null)
        },
        s = [];
      return await this._computeTasksForSingleConfig(t, i.config, e, s, r.byIdentifier, kmt.User), (i.config ? C$n.from(i.config) : U$.Terminal) === U$.Process ? (this._notificationService.warn(D(9815, null)), this._emptyWorkspaceTaskResults(t)) : {
        workspaceFolder: t,
        set: {
          tasks: s
        },
        configurations: r,
        hasErrors: i.hasParseErrors
      };
    }
    _emptyWorkspaceTaskResults(t) {
      return {
        workspaceFolder: t,
        set: void 0,
        configurations: void 0,
        hasErrors: !1
      };
    }
    async _computeTasksForSingleConfig(t, e, n, i, r, s, o = !1) {
      if (e) {
        if (!t) return this._logService.trace("TaskService.computeTasksForSingleConfig: no workspace folder for worskspace", this._workspace?.id), !1;
      } else return !1;
      const a = this._getTaskSystemInfo(t.uri.scheme),
        l = new e6b(this._outputChannel),
        c = qOb(t, this._workspace, a ? a.platform : ove, e, l, s, this._contextKeyService, o);
      let u = !1;
      if (!c.validationStatus.isOK() && c.validationStatus.state !== gIe.Info && (this._showOutput(n), u = !0), l.status.isFatal()) return l.fatal(D(9816, null)), u;
      if (c.configured && c.configured.length > 0) for (const d of c.configured) r[d.configures._key] = d;
      if (!this._jsonTasksSupported && c.custom.length > 0) console.warn("Custom workspace tasks are not supported.");else for (const d of c.custom) i.push(d);
      return u;
    }
    _computeConfiguration(t) {
      const {
        config: e,
        hasParseErrors: n
      } = this._getConfiguration(t);
      return Promise.resolve({
        workspaceFolder: t,
        config: e,
        hasErrors: n
      });
    }
    _computeWorkspaceFolderSetup() {
      const t = [],
        e = [];
      let n = U$.Terminal,
        i = 2,
        r;
      if (this._contextService.getWorkbenchState() === 2) {
        const s = this._contextService.getWorkspace().folders[0];
        t.push(s), n = this._computeExecutionEngine(s), i = this._computeJsonSchemaVersion(s);
      } else if (this._contextService.getWorkbenchState() === 3) {
        r = this._contextService.getWorkspace();
        for (const s of this._contextService.getWorkspace().folders) i === this._computeJsonSchemaVersion(s) ? t.push(s) : (e.push(s), this._log(D(9817, null, s.uri.fsPath)));
      }
      return [t, e, n, i, r];
    }
    _computeExecutionEngine(t) {
      const {
        config: e
      } = this._getConfiguration(t);
      return e ? C$n.from(e) : U$._default;
    }
    _computeJsonSchemaVersion(t) {
      const {
        config: e
      } = this._getConfiguration(t);
      return e ? jXi.from(e) : 2;
    }
    _getConfiguration(t, e) {
      let n;
      if (e !== iw.User && this._contextService.getWorkbenchState() === 1) n = void 0;else {
        const r = this._configurationService.inspect("tasks", {
          resource: t.uri
        });
        switch (e) {
          case iw.User:
            {
              r.userValue !== r.workspaceFolderValue && (n = Zh(r.userValue));
              break;
            }
          case iw.Workspace:
            n = Zh(r.workspaceFolderValue);
            break;
          case iw.WorkspaceFile:
            {
              this._contextService.getWorkbenchState() === 3 && r.workspaceFolderValue !== r.workspaceValue && (n = Zh(r.workspaceValue));
              break;
            }
          default:
            n = Zh(r.workspaceFolderValue);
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
        if (r) return this._log(D(9818, null)), this._showOutput(), {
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
      return this._taskSystem ? this._taskSystem instanceof hZs : this._executionEngine === U$.Terminal;
    }
    configureAction() {
      const t = this;
      return new class extends rl {
        constructor() {
          super(pon.ID, pon.TEXT.value, void 0, !0, () => (t._runConfigureTasks(), Promise.resolve(void 0)));
        }
      }();
    }
    _handleError(t) {
      let e = !0;
      if (t instanceof O8e) {
        const n = t,
          i = n.code === 0 || n.code === 2 || n.code === 3,
          r = n.code === 1;
        i || r ? this._notificationService.prompt(n.severity, n.message, [{
          label: i ? pon.TEXT.value : D(9819, null),
          run: () => {
            i ? this._runConfigureTasks() : this._runTerminateCommand();
          }
        }]) : this._notificationService.notify({
          severity: n.severity,
          message: n.message
        });
      } else if (t instanceof Error) {
        const n = t;
        this._notificationService.error(n.message), e = !1;
      } else Zo(t) ? this._notificationService.error(t) : this._notificationService.error(D(9820, null));
      e && this._showOutput();
    }
    _showDetail() {
      return this._configurationService.getValue(QOb);
    }
    async _createTaskQuickPickEntries(t, e = !1, n = !1, i, r = !0) {
      let s = {};
      if (t == null || t.length === 0) return [];
      const o = c => {
        const u = {
          label: c._label,
          description: this.getTaskDescription(c),
          task: c,
          detail: this._showDetail() ? c.configurationProperties.detail : void 0
        };
        return s[c._id] ? (s[c._id].length === 1 && (s[c._id][0].label += " (1)"), u.label = u.label + " (" + (s[c._id].length + 1).toString() + ")") : s[c._id] = [], s[c._id].push(u), u;
      };
      function a(c, u, d) {
        u.length && c.push({
          type: "separator",
          label: d
        });
        for (const h of u) {
          const p = o(h);
          p.buttons = [{
            iconClass: ni.asClassName(sJc),
            tooltip: D(9821, null)
          }], i && h === i.task ? c.unshift(i) : c.push(p);
        }
      }
      let l;
      if (e) {
        if (l = [], t.length === 1) l.push(o(t[0]));else {
          const c = await this.getSavedTasks("historical"),
            u = [],
            d = new Set();
          let h = [],
            p = [];
          const f = Object.create(null);
          t.forEach(_ => {
            const b = _.getCommonTaskId();
            b && (f[b] = _);
          }), c.reverse().forEach(_ => {
            const b = _.getCommonTaskId();
            if (b) {
              d.add(b);
              const y = f[b];
              y && u.push(y);
            }
          });
          for (const _ of t) {
            const b = _.getCommonTaskId();
            (!b || !d.has(b)) && (_._source.kind === iw.Workspace || _._source.kind === iw.User ? h.push(_) : p.push(_));
          }
          const g = this.createSorter();
          r && a(l, u, D(9822, null)), h = h.sort((_, b) => g.compare(_, b)), a(l, h, D(9823, null)), p = p.sort((_, b) => g.compare(_, b)), a(l, p, D(9824, null));
        }
      } else {
        if (n) {
          const c = this.createSorter();
          t = t.sort((u, d) => c.compare(u, d));
        }
        l = t.map(c => o(c));
      }
      return s = {}, l;
    }
    async _showTwoLevelQuickPick(t, e, n, i) {
      const r = this._instantiationService.createInstance(fQ);
      try {
        return await r.show(t, e, n, i);
      } finally {
        r.dispose();
      }
    }
    async _showQuickPick(t, e, n, i = !1, r = !1, s, o, a) {
      const l = await t,
        c = await Xd(this._createTaskQuickPickEntries(l, i, r, s), 200, () => {});
      if (c) return c.length === 1 && this._configurationService.getValue(iJc) ? c[0] : (c.length === 0 && n ? c.push(n) : c.length > 1 && o && o.length > 0 && (c.push({
        type: "separator",
        label: ""
      }), c.push(o[0])), this._quickInputService.pick(c, {
        value: a,
        placeHolder: e,
        matchOnDescription: !0,
        onDidTriggerItemButton: u => {
          const d = u.item.task;
          this._quickInputService.cancel(), B$.is(d) ? this.customize(d, void 0, !0) : sx.is(d) && this.openConfig(d);
        }
      }));
    }
    _needsRecentTasksMigration() {
      return this.getRecentlyUsedTasksV1().size > 0 && this._getTasksFromStorage("historical").size === 0;
    }
    async _migrateRecentTasks(t) {
      if (!this._needsRecentTasksMigration()) return;
      const e = this.getRecentlyUsedTasksV1(),
        n = Object.create(null);
      t.forEach(r => {
        const s = r.getKey();
        s && (n[s] = r);
      });
      const i = [...e.keys()].reverse();
      for (const r in i) {
        const s = n[r];
        s && (await this._setRecentlyUsedTask(s));
      }
      this._storageService.remove(KU.RecentlyUsedTasks_Key, 1);
    }
    _showIgnoredFoldersMessage() {
      return this.ignoredWorkspaceFolders.length === 0 || !this.showIgnoreMessage || this._notificationService.prompt(Wa.Info, D(9825, null, this.ignoredWorkspaceFolders.map(t => t.name).join(", ")), [{
        label: D(9826, null),
        isSecondary: !0,
        run: () => {
          this._storageService.store(KU.IgnoreTask010DonotShowAgain_key, !0, 1, 1), this._showIgnoreMessage = !1;
        }
      }]), Promise.resolve(void 0);
    }
    async _trust() {
      return M2l && !UF ? !1 : (await this._workspaceTrustManagementService.workspaceTrustInitialized, this._workspaceTrustManagementService.isWorkspaceTrusted() ? !0 : (await this._workspaceTrustRequestService.requestWorkspaceTrust({
        message: D(9827, null)
      })) === !0);
    }
    async _runTaskCommand(t) {
      if (!this._tasksReconnected) return;
      if (!t) return this._doRunTaskCommand();
      const e = typeof t == "string" ? void 0 : t.type,
        n = typeof t == "string" ? t : t.task,
        i = await this._getGroupedTasks({
          type: e
        }),
        r = this._getTaskIdentifier(t),
        s = i.all(),
        o = this._createResolver(i),
        a = this._contextService.getWorkspace().folders.map(c => c.uri);
      if (this._contextService.getWorkbenchState() === 3 && a.push(this._contextService.getWorkspace().configuration), a.push(zVe), r) for (const c of a) {
        const u = await o.resolve(c, r);
        if (u) {
          this.run(u);
          return;
        }
      }
      if (!(n ? s.find(c => c.configurationProperties.identifier === n || c.getDefinition(!0)?.configurationProperties?.identifier === n) : void 0)) return this._doRunTaskCommand(s, e, n);
      for (const c of a) {
        const u = await o.resolve(c, n);
        if (u) {
          await this.run(u, {
            attachProblemMatcher: !0
          }, 1);
          return;
        }
      }
    }
    _tasksAndGroupedTasks(t) {
      if (!this._versionAndEngineCompatible(t)) return {
        tasks: Promise.resolve([]),
        grouped: Promise.resolve(new mon())
      };
      const e = this._getGroupedTasks(t);
      return {
        tasks: e.then(i => {
          if (!t || !t.type) return i.all();
          const r = [];
          return i.forEach(s => {
            for (const o of s) if (B$.is(o) && o.defines.type === t.type) r.push(o);else if (sx.is(o)) if (o.type === t.type) r.push(o);else {
              const a = o.customizes();
              a && a.type === t.type && r.push(o);
            }
          }), r;
        }),
        grouped: e
      };
    }
    _doRunTaskCommand(t, e, n) {
      const i = s => {
          s !== void 0 && (s === null ? this._runConfigureTasks() : this.run(s, {
            attachProblemMatcher: !0
          }, 1).then(void 0, o => {}));
        },
        r = D(9828, null);
      this._showIgnoredFoldersMessage().then(() => {
        if (this._configurationService.getValue(ACI)) {
          let s;
          t || (s = this._tasksAndGroupedTasks()), this._showQuickPick(t || s.tasks, r, {
            label: "$(plus) " + D(9829, null),
            task: null
          }, !0, void 0, void 0, void 0, n).then(o => i(o ? o.task : void 0));
        } else this._showTwoLevelQuickPick(r, {
          label: "$(plus) " + D(9830, null),
          task: null
        }, e, n).then(i);
      });
    }
    async rerun(t) {
      if (!(await this._trust())) return;
      const e = await this._taskSystem?.getTaskForTerminal(t);
      e ? this._restart(e) : this._reRunTaskCommand(!0);
    }
    _reRunTaskCommand(t) {
      Pre.onReady().then(() => this._editorService.saveAll({
        reason: 2
      }).then(() => {
        const e = this._getTaskSystem().rerun();
        return e ? this._handleExecuteResult(e) : (!t && !this._taskRunningState.get() && this._doRunTaskCommand(), Promise.resolve(void 0));
      }));
    }
    _getDefaultTasks(t, e = !1) {
      const n = [];
      for (const i of t.filter(r => !!r.configurationProperties.group)) (e && typeof i.configurationProperties.group.isDefault == "string" || !e && i.configurationProperties.group.isDefault === !0) && n.push(i);
      return n;
    }
    _runTaskGroupCommand(t, e, n, i) {
      if (this.schemaVersion === 1) {
        i();
        return;
      }
      const r = {
          location: 10,
          title: e.fetching
        },
        s = (async () => {
          async function o(p, f, g) {
            g.run(p, f, 1).then(void 0, _ => {});
          }
          const a = p => {
            this._showIgnoredFoldersMessage().then(() => {
              this._showQuickPick(p, e.select, {
                label: e.notFoundConfigure,
                task: null
              }, !0).then(f => {
                const g = f ? f.task : void 0;
                if (g !== void 0) {
                  if (g === null) {
                    n.apply(this);
                    return;
                  }
                  o(g, {
                    attachProblemMatcher: !0
                  }, this);
                }
              });
            });
          };
          let l = [];
          const {
            globGroupTasks: c,
            globTasksDetected: u
          } = await this._getGlobTasks(t._id);
          l = [...c], !u && l.length === 0 && (l = await this._findWorkspaceTasksInGroup(t, !0));
          const d = p => this._getTasksForGroup(t).then(f => {
              if (f.length > 0) {
                const g = this._getDefaultTasks(f, p);
                if (g.length === 1) {
                  o(g[0], void 0, this);
                  return;
                } else g.length > 0 && (f = g);
              }
              a(f);
            }),
            h = p => {
              LX.is(p) ? this.tryResolveTask(p).then(f => {
                o(f, void 0, this);
              }) : o(p, void 0, this);
            };
          return l.length === 1 ? h(l[0]) : u && l.length > 1 ? d(!0) : (l.length || (l = await this._findWorkspaceTasksInGroup(t, !0)), l.length === 1 ? h(l[0]) : d(!1));
        })();
      this._progressService.withProgress(r, () => s);
    }
    async _getGlobTasks(t) {
      let e = !1;
      const n = $m.getOriginalUri(this._editorService.activeEditor);
      if (n) {
        const i = this._contextService.getWorkspaceFolder(n);
        if (i) {
          const r = this._getConfiguration(i)?.config?.tasks;
          if (r && (e = r.filter(s => s.group && typeof s.group != "string" && typeof s.group.isDefault == "string").length > 0, e)) {
            const s = i?.uri ? hD(i.uri, n) ?? n.path : n.path;
            return {
              globGroupTasks: await this._findWorkspaceTasks(a => {
                const l = a.configurationProperties.group;
                return l && typeof l != "string" && typeof l.isDefault == "string" ? l._id === t && f$(l.isDefault, s) : (e = !1, !1);
              }),
              globTasksDetected: e
            };
          }
        }
      }
      return {
        globGroupTasks: [],
        globTasksDetected: e
      };
    }
    _runBuildCommand() {
      if (this._tasksReconnected) return this._runTaskGroupCommand(GO.Build, {
        fetching: D(9831, null),
        select: D(9832, null),
        notFoundConfigure: D(9833, null)
      }, this._runConfigureDefaultBuildTask, this._build);
    }
    _runTestCommand() {
      return this._runTaskGroupCommand(GO.Test, {
        fetching: D(9834, null),
        select: D(9835, null),
        notFoundConfigure: D(9836, null)
      }, this._runConfigureDefaultTestTask, this._runTest);
    }
    _runTerminateCommand(t) {
      if (t === "terminateAll") {
        this._terminateAll();
        return;
      }
      const e = n => {
        this._showQuickPick(n || this.getActiveTasks(), D(9837, null), {
          label: D(9838, null),
          task: void 0
        }, !1, !0, void 0, [{
          label: D(9839, null),
          id: "terminateAll",
          task: void 0
        }]).then(i => {
          i && i.id === "terminateAll" && this._terminateAll();
          const r = i ? i.task : void 0;
          r != null && this.terminate(r);
        });
      };
      if (this.inTerminal()) {
        const n = this._getTaskIdentifier(t);
        let i;
        n !== void 0 ? (i = this.getActiveTasks(), i.then(r => {
          for (const s of r) if (s.matches(n)) {
            this.terminate(s);
            return;
          }
          e(i);
        })) : e();
      } else this._isActive().then(n => {
        n && this._terminateAll().then(i => {
          const r = i[0];
          r.success || (r.code && r.code === iys.ProcessNotFound ? this._notificationService.error(D(9840, null)) : this._notificationService.error(D(9841, null)));
        });
      });
    }
    async _runRestartTaskCommand(t) {
      const e = await this.getActiveTasks();
      if (e.length === 1) {
        this._restart(e[0]);
        return;
      }
      if (this.inTerminal()) {
        const n = this._getTaskIdentifier(t);
        if (n !== void 0) {
          for (const r of e) if (r.matches(n)) {
            this._restart(r);
            return;
          }
        }
        const i = await this._showQuickPick(e, D(9842, null), {
          label: D(9843, null),
          task: null
        }, !1, !0);
        i && i.task && this._restart(i.task);
      } else e.length > 0 && this._restart(e[0]);
    }
    _getTaskIdentifier(t) {
      let e;
      return Zo(t) ? e = t : t && Zo(t.type) && (e = Oct.createTaskIdentifier(t, console)), e;
    }
    _configHasTasks(t) {
      return !!t && !!t.tasks && t.tasks.length > 0;
    }