var f_b = class {
  constructor(t, e, n, i) {
    this._notebookService = e, this._cellStatusBarService = n, this._logService = i, this._disposables = new Pt(), this._notebookSerializer = new Map(), this._notebookCellStatusBarRegistrations = new Map(), this._proxy = t.getProxy(kb.ExtHostNotebook);
  }
  dispose() {
    this._disposables.dispose(), Bc(this._notebookSerializer.values()), Bc(this._notebookCellStatusBarRegistrations.values()), this._notebookCellStatusBarRegistrations.clear();
  }
  $registerNotebookSerializer(t, e, n, i, r) {
    const s = new Pt();
    s.add(this._notebookService.registerNotebookSerializer(n, e, {
      options: i,
      dataToNotebook: async o => {
        const a = new eT();
        let l;
        if (o.byteLength === 0 && n === "interactive") l = Qrn.fromNotebookDataDto({
          cells: [],
          metadata: {}
        });else {
          const c = await this._proxy.$dataToNotebook(t, o, Qs.None);
          l = Qrn.fromNotebookDataDto(c.value);
        }
        return this._logService.trace(`[NotebookSerializer] dataToNotebook DONE after ${a.elapsed()}ms`, {
          viewType: n,
          extensionId: e.id.value
        }), l;
      },
      notebookToData: o => {
        const a = new eT(),
          l = this._proxy.$notebookToData(t, new eIe(Qrn.toNotebookDataDto(o)), Qs.None);
        return this._logService.trace(`[NotebookSerializer] notebookToData DONE after ${a.elapsed()}`, {
          viewType: n,
          extensionId: e.id.value
        }), l;
      },
      save: async (o, a, l, c) => ({
        ...(await this._proxy.$saveNotebook(t, o, a, l, c)),
        children: void 0,
        resource: o
      }),
      searchInNotebooks: async (o, a, l) => {
        const c = this._notebookService.getContributedNotebookType(n);
        if (!c) return {
          results: [],
          limitHit: !1
        };
        const d = c.selectors.map(_ => (_.include || _).toString());
        if (!d.length) return {
          results: [],
          limitHit: !1
        };
        const h = xm([{
            isFromSettings: !1,
            filenamePatterns: d
          }, ...(l.get(n) ?? [])]),
          p = Array.from(l.keys()).flatMap(_ => _ !== n ? l.get(_) ?? [] : []),
          f = await this._proxy.$searchInNotebooks(t, o, h, p, a);
        return {
          results: f.results.map(_ => ({
            resource: st.revive(_.resource),
            cellResults: _.cellResults.map(y => _Y(y))
          })),
          limitHit: f.limitHit
        };
      }
    })), r && s.add(this._notebookService.registerContributedNotebookType(n, r)), this._notebookSerializer.set(t, s), this._logService.trace("[NotebookSerializer] registered notebook serializer", {
      viewType: n,
      extensionId: e.id.value
    });
  }
  $unregisterNotebookSerializer(t) {
    this._notebookSerializer.get(t)?.dispose(), this._notebookSerializer.delete(t);
  }
  $emitCellStatusBarEvent(t) {
    const e = this._notebookCellStatusBarRegistrations.get(t);
    e instanceof Ze && e.fire(void 0);
  }
  async $registerNotebookCellStatusBarItemProvider(t, e, n) {
    const i = this,
      r = {
        async provideCellStatusBarItems(o, a, l) {
          const c = await i._proxy.$provideNotebookCellStatusBarItems(t, o, a, l);
          return {
            items: c?.items ?? [],
            dispose() {
              c && i._proxy.$releaseNotebookCellStatusBarItems(c.cacheId);
            }
          };
        },
        viewType: n
      };
    if (typeof e == "number") {
      const o = new Ze();
      this._notebookCellStatusBarRegistrations.set(e, o), r.onDidChangeStatusBarItems = o.event;
    }
    const s = this._cellStatusBarService.registerCellStatusBarItemProvider(r);
    this._notebookCellStatusBarRegistrations.set(t, s);
  }
  async $unregisterNotebookCellStatusBarItemProvider(t, e) {
    const n = i => {
      this._notebookCellStatusBarRegistrations.get(i) && (this._notebookCellStatusBarRegistrations.get(i)?.dispose(), this._notebookCellStatusBarRegistrations.delete(i));
    };
    n(t), typeof e == "number" && n(e);
  }
};
f_b = Ae([Uv(hg.MainThreadNotebook), F(1, zae), F(2, m_b), F(3, Ni)], f_b), us.registerCommand("_executeDataToNotebook", async (t, ...e) => {
  const [n, i] = e;
  Gv(typeof n == "string", "string"), Gv(i instanceof Ar, "VSBuffer");
  const s = await t.get(zae).withNotebookDataProvider(n);
  if (!(s instanceof _at)) return;
  const o = await s.serializer.dataToNotebook(i);
  return new eIe(Qrn.toNotebookDataDto(o));
}), us.registerCommand("_executeNotebookToData", async (t, ...e) => {
  const [n, i] = e;
  Gv(typeof n == "string", "string"), Gv(typeof i == "object");
  const s = await t.get(zae).withNotebookDataProvider(n);
  if (!(s instanceof _at)) return;
  const o = Qrn.fromNotebookDataDto(i.value);
  return await s.serializer.notebookToData(o);
}), E(), Lt(), Sn(), ta(), Eo(), Ri(), Ve(), wr(), U9e(), $9e(), E();
var Ppt = (t => (t.Changed = "changed", t.ProcessStarted = "processStarted", t.ProcessEnded = "processEnded", t.Terminated = "terminated", t.Start = "start", t.AcquiredInput = "acquiredInput", t.DependsOnStarted = "dependsOnStarted", t.Active = "active", t.Inactive = "inactive", t.End = "end", t.ProblemMatcherStarted = "problemMatcherStarted", t.ProblemMatcherEnded = "problemMatcherEnded", t.ProblemMatcherFoundErrors = "problemMatcherFoundErrors", t))(Ppt || {});
wle(), bi(), bYt();
var HVs;
(t => {
  function e(n) {
    return {
      id: n.id,
      task: nue.from(n.task)
    };
  }
  t.from = e;
})(HVs || (HVs = {}));
var v8c;
(t => {
  function e(n) {
    return {
      execution: {
        id: n.execution.id,
        task: nue.from(n.execution.task)
      }
    };
  }
  t.from = e;
})(v8c || (v8c = {}));
var WVs;
(t => {
  function e(n) {
    return {
      execution: {
        id: n.execution.id,
        task: nue.from(n.execution.task)
      },
      hasErrors: n.hasErrors
    };
  }
  t.from = e;
})(WVs || (WVs = {}));
var _8c;
(t => {
  function e(n, i) {
    return {
      id: n.id,
      processId: i
    };
  }
  t.from = e;
})(_8c || (_8c = {}));
var b8c;
(t => {
  function e(n, i) {
    return {
      id: n.id,
      exitCode: i
    };
  }
  t.from = e;
})(b8c || (b8c = {}));
var GVs;
(t => {
  function e(i) {
    const r = Object.assign(Object.create(null), i);
    return delete r._key, r;
  }
  t.from = e;
  function n(i, r) {
    let s = Oct.createTaskIdentifier(i, console);
    return s === void 0 && r && (s = {
      _key: xi(),
      type: "$executeOnly"
    }), s;
  }
  t.to = n;
})(GVs || (GVs = {}));
var qVs;
(t => {
  function e(i) {
    if (i != null) return Object.assign(Object.create(null), i);
  }
  t.from = e;
  function n(i) {
    return i == null ? G1s.defaults : Object.assign(Object.create(null), G1s.defaults, i);
  }
  t.to = n;
})(qVs || (qVs = {}));
var zVs;
(t => {
  function e(i) {
    if (i != null) return Object.assign(Object.create(null), i);
  }
  t.from = e;
  function n(i) {
    return i == null ? q1s.defaults : Object.assign(Object.create(null), q1s.defaults, i);
  }
  t.to = n;
})(zVs || (zVs = {}));
var VVs;
(t => {
  function e(i) {
    if (i != null) return {
      cwd: i.cwd,
      env: i.env
    };
  }
  t.from = e;
  function n(i) {
    return i == null ? A3i.defaults : {
      cwd: i.cwd || A3i.defaults.cwd,
      env: i.env
    };
  }
  t.to = n;
})(VVs || (VVs = {}));
var Izi;
(t => {
  function e(r) {
    const s = r;
    return s && !!s.process;
  }
  t.is = e;
  function n(r) {
    const s = Zo(r.name) ? r.name : r.name.value,
      o = r.args ? r.args.map(l => Zo(l) ? l : l.value) : [],
      a = {
        process: s,
        args: o
      };
    return r.options && (a.options = VVs.from(r.options)), a;
  }
  t.from = n;
  function i(r) {
    const s = {
      runtime: h5.Process,
      name: r.process,
      args: r.args,
      presentation: void 0
    };
    return s.options = VVs.to(r.options), s;
  }
  t.to = i;
})(Izi || (Izi = {}));
var KVs;
(t => {
  function e(i) {
    if (i == null) return;
    const r = {
      cwd: i.cwd || A3i.defaults.cwd,
      env: i.env
    };
    return i.shell && (r.executable = i.shell.executable, r.shellArgs = i.shell.args, r.shellQuoting = i.shell.quoting), r;
  }
  t.from = e;
  function n(i) {
    if (i == null) return;
    const r = {
      cwd: i.cwd,
      env: i.env
    };
    return i.executable && (r.shell = {
      executable: i.executable
    }, i.shellArgs && (r.shell.args = i.shellArgs), i.shellQuoting && (r.shell.quoting = i.shellQuoting)), r;
  }
  t.to = n;
})(KVs || (KVs = {}));
var xzi;
(t => {
  function e(r) {
    const s = r;
    return s && (!!s.commandLine || !!s.command);
  }
  t.is = e;
  function n(r) {
    const s = {};
    return r.name && Zo(r.name) && (r.args === void 0 || r.args === null || r.args.length === 0) ? s.commandLine = r.name : (s.command = r.name, s.args = r.args), r.options && (s.options = KVs.from(r.options)), s;
  }
  t.from = n;
  function i(r) {
    const s = {
      runtime: h5.Shell,
      name: r.commandLine ? r.commandLine : r.command,
      args: r.args,
      presentation: void 0
    };
    return r.options && (s.options = KVs.to(r.options)), s;
  }
  t.to = i;
})(xzi || (xzi = {}));
var Zrn;
(t => {
  function e(r) {
    const s = r;
    return s && s.customExecution === "customExecution";
  }
  t.is = e;
  function n(r) {
    return {
      customExecution: "customExecution"
    };
  }
  t.from = n;
  function i(r) {
    return {
      runtime: h5.CustomExecution,
      presentation: void 0
    };
  }
  t.to = i;
})(Zrn || (Zrn = {}));
var YVs;
(t => {
  function e(i) {
    const r = {
      label: i.label
    };
    return i.kind === iw.Extension ? (r.extensionId = i.extension, i.workspaceFolder ? r.scope = i.workspaceFolder.uri : r.scope = i.scope) : i.kind === iw.Workspace && (r.extensionId = "$core", r.scope = i.config.workspaceFolder ? i.config.workspaceFolder.uri : 1), r;
  }
  t.from = e;
  function n(i, r) {
    let s, o;
    return i.scope === void 0 || typeof i.scope == "number" && i.scope !== 1 ? r.getWorkspace().folders.length === 0 ? (s = 1, o = void 0) : (s = 3, o = r.getWorkspace().folders[0]) : typeof i.scope == "number" ? s = i.scope : (s = 3, o = r.getWorkspaceFolder(st.revive(i.scope)) ?? void 0), {
      kind: iw.Extension,
      label: i.label,
      extension: i.extensionId,
      scope: s,
      workspaceFolder: o
    };
  }
  t.to = n;
})(YVs || (YVs = {}));
var XVs;
(t => {
  function e(n) {
    const i = n;
    return i && Zo(i.id) && !!i.workspaceFolder;
  }
  t.is = e;
})(XVs || (XVs = {}));
var nue;
(t => {
  function e(i) {
    if (i == null || !sx.is(i) && !B$.is(i) && !LX.is(i)) return;
    const r = {
      _id: i._id,
      name: i.configurationProperties.name,
      definition: GVs.from(i.getDefinition(!0)),
      source: YVs.from(i._source),
      execution: void 0,
      presentationOptions: !LX.is(i) && i.command ? qVs.from(i.command.presentation) : void 0,
      isBackground: i.configurationProperties.isBackground,
      problemMatchers: [],
      hasDefinedMatchers: B$.is(i) ? i.hasDefinedMatchers : !1,
      runOptions: zVs.from(i.runOptions)
    };
    if (r.group = y8c.from(i.configurationProperties.group), i.configurationProperties.detail && (r.detail = i.configurationProperties.detail), !LX.is(i) && i.command) switch (i.command.runtime) {
      case h5.Process:
        r.execution = Izi.from(i.command);
        break;
      case h5.Shell:
        r.execution = xzi.from(i.command);
        break;
      case h5.CustomExecution:
        r.execution = Zrn.from(i.command);
        break;
    }
    if (i.configurationProperties.problemMatchers) for (const s of i.configurationProperties.problemMatchers) Zo(s) && r.problemMatchers.push(s);
    return r;
  }
  t.from = e;
  function n(i, r, s, o, a) {
    if (!i || typeof i.name != "string") return;
    let l;
    if (i.execution && (xzi.is(i.execution) ? l = xzi.to(i.execution) : Izi.is(i.execution) ? l = Izi.to(i.execution) : Zrn.is(i.execution) && (l = Zrn.to(i.execution))), !l) return;
    l.presentation = qVs.to(i.presentationOptions);
    const c = YVs.to(i.source, r),
      u = D(2785, null, c.label, i.name),
      d = GVs.to(i.definition, s),
      h = Zrn.is(i.execution) && i._id ? i._id : `${i.source.extensionId}.${d._key}`;
    return new B$(h, c, u, d.type, d, l, i.hasDefinedMatchers, zVs.to(i.runOptions), {
      name: i.name,
      identifier: u,
      group: i.group,
      isBackground: !!i.isBackground,
      problemMatchers: i.problemMatchers.slice(),
      detail: i.detail,
      icon: o,
      hide: a
    });
  }
  t.to = n;
})(nue || (nue = {}));
var y8c;
(t => {
  function e(n) {
    if (n !== void 0) return {
      _id: typeof n == "string" ? n : n._id,
      isDefault: typeof n == "string" || typeof n.isDefault == "string" ? !1 : n.isDefault
    };
  }
  t.from = e;
})(y8c || (y8c = {}));
var S8c;
(t => {
  function e(i) {
    return i;
  }
  t.from = e;
  function n(i) {
    return i;
  }
  t.to = n;
})(S8c || (S8c = {}));
var g_b = class extends at {
  constructor(t, e, n, i) {
    super(), this._taskService = e, this._workspaceContextServer = n, this._configurationResolverService = i, this._proxy = t.getProxy(kb.ExtHostTask), this._providers = new Map(), this._register(this._taskService.onDidStateChange(async r => {
      if (r.kind === Ppt.Changed) return;
      const s = r.__task;
      if (r.kind === Ppt.Start) {
        const o = HVs.from(s.getTaskExecution());
        let a = o.task.definition;
        if (o.task?.execution && Zrn.is(o.task.execution) && r.resolvedVariables) {
          const l = dMe.parse(o.task.definition);
          for (const c of l.unresolved()) {
            const u = r.resolvedVariables.get(c.inner);
            u !== void 0 && l.resolve(c, u);
          }
          a = await this._configurationResolverService.resolveAsync(s.getWorkspaceFolder(), l);
        }
        this._proxy.$onDidStartTask(o, r.terminalId, a);
      } else r.kind === Ppt.ProcessStarted ? this._proxy.$onDidStartTaskProcess(_8c.from(s.getTaskExecution(), r.processId)) : r.kind === Ppt.ProcessEnded ? this._proxy.$onDidEndTaskProcess(b8c.from(s.getTaskExecution(), r.exitCode)) : r.kind === Ppt.End ? this._proxy.$OnDidEndTask(HVs.from(s.getTaskExecution())) : r.kind === Ppt.ProblemMatcherStarted ? this._proxy.$onDidStartTaskProblemMatchers(v8c.from({
        execution: s.getTaskExecution()
      })) : r.kind === Ppt.ProblemMatcherEnded ? this._proxy.$onDidEndTaskProblemMatchers(WVs.from({
        execution: s.getTaskExecution(),
        hasErrors: !1
      })) : r.kind === Ppt.ProblemMatcherFoundErrors && this._proxy.$onDidEndTaskProblemMatchers(WVs.from({
        execution: s.getTaskExecution(),
        hasErrors: !0
      }));
    }));
  }
  dispose() {
    for (const t of this._providers.values()) t.disposable.dispose();
    this._providers.clear(), super.dispose();
  }
  $createTaskId(t) {
    return new Promise((e, n) => {
      const i = nue.to(t, this._workspaceContextServer, !0);
      i ? e(i._id) : n(new Error("Task could not be created from DTO"));
    });
  }
  $registerTaskProvider(t, e) {
    const n = {
        provideTasks: r => Promise.resolve(this._proxy.$provideTasks(t, r)).then(s => {
          const o = [];
          for (const l of s.tasks) {
            const c = nue.to(l, this._workspaceContextServer, !0);
            c ? o.push(c) : console.error(`Task System: can not convert task: ${JSON.stringify(l.definition, void 0, 0)}. Task will be dropped`);
          }
          const a = {
            ...s.extension,
            extensionLocation: st.revive(s.extension.extensionLocation)
          };
          return {
            tasks: o,
            extension: a
          };
        }),
        resolveTask: r => {
          const s = nue.from(r);
          return s ? (s.name = s.name === void 0 ? "" : s.name, Promise.resolve(this._proxy.$resolveTask(t, s)).then(o => {
            if (o) return nue.to(o, this._workspaceContextServer, !0, r.configurationProperties.icon, r.configurationProperties.hide);
          })) : Promise.resolve(void 0);
        }
      },
      i = this._taskService.registerTaskProvider(n, e);
    return this._providers.set(t, {
      disposable: i,
      provider: n
    }), Promise.resolve(void 0);
  }
  $unregisterTaskProvider(t) {
    const e = this._providers.get(t);
    return e && (e.disposable.dispose(), this._providers.delete(t)), Promise.resolve(void 0);
  }
  $fetchTasks(t) {
    return this._taskService.tasks(S8c.to(t)).then(e => {
      const n = [];
      for (const i of e) {
        const r = nue.from(i);
        r && n.push(r);
      }
      return n;
    });
  }
  getWorkspace(t) {
    let e;
    if (typeof t == "string") e = t;else {
      const n = this._workspaceContextServer.getWorkspace(),
        i = st.revive(t);
      n.configuration?.toString() === i.toString() ? e = n : e = this._workspaceContextServer.getWorkspaceFolder(i);
    }
    return e;
  }
  async $getTaskExecution(t) {
    if (XVs.is(t)) {
      const e = this.getWorkspace(t.workspaceFolder);
      if (e) {
        const n = await this._taskService.getTask(e, t.id, !0);
        if (n) return {
          id: n._id,
          task: nue.from(n)
        };
        throw new Error("Task not found");
      } else throw new Error("No workspace folder");
    } else {
      const e = nue.to(t, this._workspaceContextServer, !0);
      return {
        id: e._id,
        task: nue.from(e)
      };
    }
  }
  $executeTask(t) {
    return new Promise((e, n) => {
      if (XVs.is(t)) {
        const i = this.getWorkspace(t.workspaceFolder);
        i ? this._taskService.getTask(i, t.id, !0).then(r => {
          if (!r) n(new Error("Task not found"));else {
            const s = {
              id: t.id,
              task: nue.from(r)
            };
            this._taskService.run(r).then(o => {
              (o?.exitCode === void 0 || o.exitCode !== 0) && this._proxy.$OnDidEndTask(s);
            }, o => {}), e(s);
          }
        }, r => {
          n(new Error("Task not found"));
        }) : n(new Error("No workspace folder"));
      } else {
        const i = nue.to(t, this._workspaceContextServer, !0);
        this._taskService.run(i).then(void 0, s => {});
        const r = {
          id: i._id,
          task: nue.from(i)
        };
        e(r);
      }
    });
  }
  $customExecutionComplete(t, e) {
    return new Promise((n, i) => {
      this._taskService.getActiveTasks().then(r => {
        for (const s of r) if (t === s._id) {
          this._taskService.extensionCallbackTaskComplete(s, e).then(o => {
            n(void 0);
          }, o => {
            i(o);
          });
          return;
        }
        i(new Error("Task to mark as complete not found"));
      });
    });
  }
  $terminateTask(t) {
    return new Promise((e, n) => {
      this._taskService.getActiveTasks().then(i => {
        for (const r of i) if (t === r._id) {
          this._taskService.terminate(r).then(s => {
            e(void 0);
          }, s => {
            n(void 0);
          });
          return;
        }
        n(new uD("Task to terminate not found"));
      });
    });
  }
  $registerTaskSystem(t, e) {
    let n;
    switch (e.platform) {
      case "Web":
        n = EC.Web;
        break;
      case "win32":
        n = EC.Windows;
        break;
      case "darwin":
        n = EC.Mac;
        break;
      case "linux":
        n = EC.Linux;
        break;
      default:
        n = ove;
    }
    this._taskService.registerTaskSystem(t, {
      platform: n,
      uriProvider: i => st.from({
        scheme: e.scheme,
        authority: e.authority,
        path: i
      }),
      context: this._extHostContext,
      resolveVariables: (i, r, s) => {
        const o = [];
        return r.variables.forEach(a => o.push(a)), Promise.resolve(this._proxy.$resolveVariables(i.uri, {
          process: r.process,
          variables: o
        })).then(a => {
          const l = Array.from(Object.values(a.variables));
          return new Promise((c, u) => {
            this._configurationResolverService.resolveWithInteraction(i, l, "tasks", void 0, s).then(d => {
              d || c(void 0);
              const h = {
                process: void 0,
                variables: new Map()
              };
              for (let p = 0; p < l.length; p++) {
                const f = o[p].substring(2, o[p].length - 1);
                if (d && a.variables[o[p]] === o[p]) {
                  const g = d.get(f);
                  typeof g == "string" && h.variables.set(f, g);
                } else h.variables.set(f, l[p]);
              }
              Zo(a.process) && (h.process = a.process), c(h);
            }, d => {
              u(d);
            });
          });
        });
      },
      findExecutable: (i, r, s) => this._proxy.$findExecutable(i, r, s)
    });
  }
  async $registerSupportedExecutions(t, e, n) {
    return this._taskService.registerSupportedExecutions(t, e, n);
  }
};
g_b = Ae([Uv(hg.MainThreadTask), F(1, j9e), F(2, kr), F(3, rme)], g_b), E(), Ve(), Xf();
var v_b = class extends at {
  constructor(t, e) {
    super(), this._labelService = e, this._resourceLabelFormatters = this._register(new ua());
  }
  $registerResourceLabelFormatter(t, e) {
    e.priority = !0;
    const n = this._labelService.registerCachedFormatter(e);
    this._resourceLabelFormatters.set(t, n);
  }
  $unregisterResourceLabelFormatter(t) {
    this._resourceLabelFormatters.deleteAndDispose(t);
  }
};
v_b = Ae([Uv(hg.MainThreadLabelService), F(1, Kp)], v_b), E(), Lt(), E(), fo(), qt(), Ve(), Lt(), kt(), Xi(), E(), kt();
var tCE = "signService",
  Azi = Qn(tCE);
PO(), E(), kt();
var nCE = Qn("IExtHostRpcService"),
  iCE = class extends tof {},
  QVs;
(t => {
  function e(i) {
    return {
      remoteAddress: i.remoteAddress,
      localAddress: i.localAddress,
      public: !!i.public,
      privacy: i.privacy ?? (i.public ? xpe.Public : xpe.Private),
      protocol: i.protocol
    };
  }
  t.fromApiTunnel = e;
  function n(i) {
    return {
      remoteAddress: {
        host: i.tunnelRemoteHost,
        port: i.tunnelRemotePort
      },
      localAddress: i.localAddress,
      public: i.privacy !== xpe.ConstantPrivate && i.privacy !== xpe.ConstantPrivate,
      privacy: i.privacy,
      protocol: i.protocol
    };
  }
  t.fromServiceTunnel = n;
})(QVs || (QVs = {}));
var jjR = Qn("IExtHostTunnelService"),
  __b = class extends at {
    constructor(t, e, n) {
      super(), this.logService = e, this.signService = n, this._showCandidatePort = () => Promise.resolve(!0), this._extensionTunnels = new Map(), this._onDidChangeTunnels = this._register(new Ze()), this.onDidChangeTunnels = this._onDidChangeTunnels.event, this._providerHandleCounter = 0, this._portAttributesProviders = new Map(), this._proxy = t.getProxy(hg.MainThreadTunnelService);
    }
    async openTunnel(t, e) {
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) ${t.identifier.value} called openTunnel API for ${e.remoteAddress.host}:${e.remoteAddress.port}.`);
      const n = await this._proxy.$openTunnel(e, t.displayName);
      if (n) {
        const i = new iCE(n.remoteAddress, n.localAddress, () => this._proxy.$closeTunnel(n.remoteAddress));
        return this._register(i), i;
      }
    }
    async getTunnels() {
      return this._proxy.$getTunnels();
    }
    nextPortAttributesProviderHandle() {
      return this._providerHandleCounter++;
    }
    registerPortsAttributesProvider(t, e) {
      t.portRange === void 0 && t.commandPattern === void 0 && this.logService.error("PortAttributesProvider must specify either a portRange or a commandPattern");
      const n = this.nextPortAttributesProviderHandle();
      return this._portAttributesProviders.set(n, {
        selector: t,
        provider: e
      }), this._proxy.$registerPortsAttributesProvider(t, n), new bzs(() => {
        this._portAttributesProviders.delete(n), this._proxy.$unregisterPortsAttributesProvider(n);
      });
    }
    async $providePortAttributes(t, e, n, i, r) {
      const s = [];
      for (const a of t) {
        const l = this._portAttributesProviders.get(a);
        if (!l) return [];
        s.push(...(await Promise.all(e.map(async c => {
          let u;
          try {
            u = await l.provider.providePortAttributes({
              port: c,
              pid: n,
              commandLine: i
            }, r);
          } catch {
            u = await l.provider.providePortAttributes(c, n, i, r);
          }
          return {
            providedAttributes: u,
            port: c
          };
        }))));
      }
      const o = s.filter(a => !!a.providedAttributes);
      return o.length > 0 ? o.map(a => ({
        autoForwardAction: a.providedAttributes.autoForwardAction,
        port: a.port
      })) : [];
    }
    async $registerCandidateFinder(t) {}
    registerTunnelProvider(t, e) {
      if (this._forwardPortProvider) throw new Error("A tunnel provider has already been registered. Only the first tunnel provider to be registered will be used.");
      this._forwardPortProvider = async (i, r) => (await t.provideTunnel(i, r, Qs.None)) ?? void 0;
      const n = e.tunnelFeatures ? {
        elevation: !!e.tunnelFeatures?.elevation,
        privacyOptions: e.tunnelFeatures?.privacyOptions,
        protocol: e.tunnelFeatures.protocol === void 0 ? !0 : e.tunnelFeatures.protocol
      } : void 0;
      return this._proxy.$setTunnelProvider(n, !0), Promise.resolve(On(() => {
        this._forwardPortProvider = void 0, this._proxy.$setTunnelProvider(void 0, !1);
      }));
    }
    async setTunnelFactory(t, e) {
      const n = {};
      let i = !1,
        r = !1,
        s = !1;
      if (t) {
        t.candidatePortSource !== void 0 && (this._resolverSettingsRegistration = n, r = !0, this._proxy.$setCandidatePortSource(t.candidatePortSource)), t.showCandidatePort && (this._resolverSettingsRegistration = n, s = !0, this._showCandidatePort = t.showCandidatePort, this._proxy.$setCandidateFilter());
        const o = t.tunnelFactory ?? (e ? this.makeManagedTunnelFactory(e) : void 0);
        if (o) {
          this._forwardPortProvider = o, this._forwardPortProviderRegistration = n, i = !0;
          let a = t.tunnelFeatures?.privacyOptions ?? [];
          t.tunnelFeatures?.public && a.length === 0 && (a = [{
            id: "private",
            label: D(2930, null),
            themeIcon: "lock"
          }, {
            id: "public",
            label: D(2931, null),
            themeIcon: "eye"
          }]);
          const l = t.tunnelFeatures ? {
            elevation: !!t.tunnelFeatures?.elevation,
            public: !!t.tunnelFeatures?.public,
            privacyOptions: a,
            protocol: !0
          } : void 0;
          this._proxy.$setTunnelProvider(l, t.alwaysShowPortsView === !0 || !!t.tunnelFactory);
        }
      } else this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0;
      return On(() => {
        i && this._forwardPortProviderRegistration === n && (this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0, this._proxy.$clearTunnelProvider()), this._resolverSettingsRegistration === n && (this._resolverSettingsRegistration = void 0, s && (this._showCandidatePort = () => Promise.resolve(!0), this._proxy.$clearCandidateFilter()), r && this._proxy.$clearCandidatePortSource());
      });
    }
    makeManagedTunnelFactory(t) {
      return t.tunnelFactory;
    }
    async $closeTunnel(t, e) {
      if (this._extensionTunnels.has(t.host)) {
        const n = this._extensionTunnels.get(t.host);
        n.has(t.port) && (e && n.get(t.port).disposeListener.dispose(), await n.get(t.port).tunnel.dispose(), n.delete(t.port));
      }
    }
    async $onDidTunnelsChange() {
      this._onDidChangeTunnels.fire();
    }
    async $forwardPort(t, e) {
      const n = this._forwardPortProvider,
        i = this._forwardPortProviderRegistration;
      if (n) try {
        this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Getting tunnel from provider.");
        const r = n(t, e);
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Got tunnel promise from provider."), r !== void 0) {
          const s = await r;
          if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Successfully awaited tunnel from provider."), s === void 0) {
            this.logService.error("ForwardedPorts: (ExtHostTunnelService) Resolved tunnel is undefined");
            return;
          }
          if (this._forwardPortProvider !== n || this._forwardPortProviderRegistration !== i) {
            await s.dispose();
            return;
          }
          this._extensionTunnels.has(t.remoteAddress.host) || this._extensionTunnels.set(t.remoteAddress.host, new Map());
          const o = this._register(s.onDidDispose(() => (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Extension fired tunnel's onDidDispose."), this._proxy.$closeTunnel(s.remoteAddress))));
          return this._extensionTunnels.get(t.remoteAddress.host).set(t.remoteAddress.port, {
            tunnel: s,
            disposeListener: o
          }), QVs.fromApiTunnel(s);
        } else this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Tunnel is undefined");
      } catch (r) {
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) tunnel provider error"), r instanceof Error) return r.message;
      }
    }
    async $applyCandidateFilter(t) {
      const e = await Promise.all(t.map(i => this._showCandidatePort(i.host, i.port, i.detail ?? ""))),
        n = t.filter((i, r) => e[r]);
      return this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) filtered from ${t.map(i => i.port).join(", ")} to ${n.map(i => i.port).join(", ")}`), n;
    }
  };
__b = Ae([F(0, nCE), F(1, Ni), F(2, Azi)], __b), E(), Lt(), qt(), kt(), Un(), er(), PO(), Ve(), E(), Lt(), uM(), qt(), yy(), Ve(), Sn(), ur(), _d(), Xi(), AM(), er(), PO(), wr(), ao(), id(), fo(), Eo(), sp(), Vi();
var rCE = 10 * 1e3,
  ZVs = "remote.tunnels.toRestore",
  k8c = "remote.tunnels.toRestoreExpiration",
  sCE = 1e3 * 60 * 60 * 24 * 14,
  b_b = "onTunnel",
  Rzi = new pn("forwardedPortsViewEnabled", !1, D(12993, null)),
  f3t = new pn("forwardedPortsViewOnlyEnabled", !1, D(12994, null));
function vUn(t) {
  const e = t.match(/^([a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*:)?([0-9]+)$/);
  if (e) return {
    host: e[1]?.substring(0, e[1].length - 1) || "localhost",
    port: Number(e[2])
  };
}
var N1e = (t => (t.Other = "Other", t.User = "User", t.AutoForwardEnd = "AutoForwardEnd", t))(N1e || {}),
  Jrn = (t => (t[t.User = 0] = "User", t[t.Auto = 1] = "Auto", t[t.Extension = 2] = "Extension", t))(Jrn || {}),
  JVs = {
    source: 0,
    description: D(12995, null)
  },
  eKs = {
    source: 1,
    description: D(12996, null)
  };
function y_b(t, e, n) {
  const i = t.get(WC(e, n));
  if (i) return i;
  if (s4e(e)) for (const r of Xxn) {
    const s = WC(r, n);
    if (t.has(s)) return t.get(s);
  } else if (TPe(e)) for (const r of FEi) {
    const s = WC(r, n);
    if (t.has(s)) return t.get(s);
  }
}
function zU(t, e, n) {
  const i = y_b(t, e, n);
  if (i) return i;
  const r = TPe(e) ? "localhost" : s4e(e) ? "0.0.0.0" : void 0;
  if (r) return y_b(t, r, n);
}
function WC(t, e) {
  return t + ":" + e;
}
var g3t = (t => (t.Notify = "notify", t.OpenBrowser = "openBrowser", t.OpenBrowserOnce = "openBrowserOnce", t.OpenPreview = "openPreview", t.Silent = "silent", t.Ignore = "ignore", t))(g3t || {});
function oCE(t) {
  return t && "host" in t && typeof t.host == "string" && "port" in t && typeof t.port == "number" && (!("detail" in t) || typeof t.detail == "string") && (!("pid" in t) || typeof t.pid == "string");
}
var Pzi = class iUe extends at {
  constructor(e) {
    super(), this.configurationService = e, this.portsAttributes = [], this._onDidChangeAttributes = this._register(new Ze()), this.onDidChangeAttributes = this._onDidChangeAttributes.event, this._register(e.onDidChangeConfiguration(n => {
      (n.affectsConfiguration(iUe.SETTING) || n.affectsConfiguration(iUe.DEFAULTS)) && this.updateAttributes();
    })), this.updateAttributes();
  }
  updateAttributes() {
    this.portsAttributes = this.readSetting(), this._onDidChangeAttributes.fire();
  }
  getAttributes(e, n, i) {
    let r = this.findNextIndex(e, n, i, this.portsAttributes, 0);
    const s = {
      label: void 0,
      onAutoForward: void 0,
      elevateIfNeeded: void 0,
      requireLocalPort: void 0,
      protocol: void 0
    };
    for (; r >= 0;) {
      const o = this.portsAttributes[r];
      o.key === e ? (s.onAutoForward = o.onAutoForward ?? s.onAutoForward, s.elevateIfNeeded = o.elevateIfNeeded !== void 0 ? o.elevateIfNeeded : s.elevateIfNeeded, s.label = o.label ?? s.label, s.requireLocalPort = o.requireLocalPort, s.protocol = o.protocol) : (s.onAutoForward = s.onAutoForward ?? o.onAutoForward, s.elevateIfNeeded = s.elevateIfNeeded !== void 0 ? s.elevateIfNeeded : o.elevateIfNeeded, s.label = s.label ?? o.label, s.requireLocalPort = s.requireLocalPort !== void 0 ? s.requireLocalPort : void 0, s.protocol = s.protocol ?? o.protocol), r = this.findNextIndex(e, n, i, this.portsAttributes, r + 1);
    }
    return s.onAutoForward !== void 0 || s.elevateIfNeeded !== void 0 || s.label !== void 0 || s.requireLocalPort !== void 0 || s.protocol !== void 0 ? s : this.getOtherAttributes();
  }
  hasStartEnd(e) {
    return e.start !== void 0 && e.end !== void 0;
  }
  hasHostAndPort(e) {
    return e.host !== void 0 && e.port !== void 0 && Zo(e.host) && ZR(e.port);
  }
  findNextIndex(e, n, i, r, s) {
    if (s >= r.length) return -1;
    const o = !s4e(n) && !TPe(n),
      l = r.slice(s).findIndex(c => ZR(c.key) ? o ? !1 : c.key === e : this.hasStartEnd(c.key) ? o ? !1 : e >= c.key.start && e <= c.key.end : this.hasHostAndPort(c.key) ? e === c.key.port && n === c.key.host : i ? c.key.test(i) : !1);
    return l >= 0 ? l + s : -1;
  }
  readSetting() {
    const e = this.configurationService.getValue(iUe.SETTING);
    if (!e || !Sg(e)) return [];
    const n = [];
    for (const r in e) {
      if (r === void 0) continue;
      const s = e[r];
      let o;
      if (Number(r)) o = Number(r);else if (Zo(r)) if (iUe.RANGE.test(r)) {
        const a = r.match(iUe.RANGE);
        o = {
          start: Number(a[1]),
          end: Number(a[2])
        };
      } else if (iUe.HOST_AND_PORT.test(r)) {
        const a = r.match(iUe.HOST_AND_PORT);
        o = {
          host: a[1],
          port: Number(a[2])
        };
      } else {
        let a;
        try {
          a = RegExp(r);
        } catch {}
        a && (o = a);
      }
      o && n.push({
        key: o,
        elevateIfNeeded: s.elevateIfNeeded,
        onAutoForward: s.onAutoForward,
        label: s.label,
        requireLocalPort: s.requireLocalPort,
        protocol: s.protocol
      });
    }
    const i = this.configurationService.getValue(iUe.DEFAULTS);
    return i && (this.defaultPortAttributes = {
      elevateIfNeeded: i.elevateIfNeeded,
      label: i.label,
      onAutoForward: i.onAutoForward,
      requireLocalPort: i.requireLocalPort,
      protocol: i.protocol
    }), this.sortAttributes(n);
  }
  sortAttributes(e) {
    function n(i, r) {
      return ZR(i.key) ? i.key : r.hasStartEnd(i.key) ? i.key.start : r.hasHostAndPort(i.key) ? i.key.port : Number.MAX_VALUE;
    }
    return e.sort((i, r) => n(i, this) - n(r, this));
  }
  getOtherAttributes() {
    return this.defaultPortAttributes;
  }
  static providedActionToAction(e) {
    switch (e) {
      case $Tt.Notify:
        return "notify";
      case $Tt.OpenBrowser:
        return "openBrowser";
      case $Tt.OpenBrowserOnce:
        return "openBrowserOnce";
      case $Tt.OpenPreview:
        return "openPreview";
      case $Tt.Silent:
        return "silent";
      case $Tt.Ignore:
        return "ignore";
      default:
        return;
    }
  }
  async addAttributes(e, n, i) {
    const s = this.configurationService.inspect(iUe.SETTING).userRemoteValue;
    let o;
    !s || !Sg(s) ? o = {} : o = Zh(s), o[`${e}`] || (o[`${e}`] = {});
    for (const a in n) o[`${e}`][a] = n[a];
    return this.configurationService.updateValue(iUe.SETTING, o, i);
  }
};
Pzi.SETTING = "remote.portsAttributes", Pzi.DEFAULTS = "remote.otherPortsAttributes", Pzi.RANGE = /^(\d+)\-(\d+)$/, Pzi.HOST_AND_PORT = /^([a-z0-9\-]+):(\d{1,5})$/;