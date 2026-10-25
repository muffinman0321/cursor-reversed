(e => {
  function t(i) {
    if (i == null) return;
    const r = {
      cwd: i.cwd || jWn.defaults.cwd,
      env: i.env
    };
    return i.shell && (r.executable = i.shell.executable, r.shellArgs = i.shell.args, r.shellQuoting = i.shell.quoting), r;
  }
  e.from = t;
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
  e.to = n;
})(U_r || (U_r = {}));
var YWn;
(e => {
  function t(r) {
    const s = r;
    return s && (!!s.commandLine || !!s.command);
  }
  e.is = t;
  function n(r) {
    const s = {};
    return r.name && ns(r.name) && (r.args === void 0 || r.args === null || r.args.length === 0) ? s.commandLine = r.name : (s.command = r.name, s.args = r.args), r.options && (s.options = U_r.from(r.options)), s;
  }
  e.from = n;
  function i(r) {
    const s = {
      runtime: zF.Shell,
      name: r.commandLine ? r.commandLine : r.command,
      args: r.args,
      presentation: void 0
    };
    return r.options && (s.options = U_r.to(r.options)), s;
  }
  e.to = i;
})(YWn || (YWn = {}));
var hxt;
(e => {
  function t(r) {
    const s = r;
    return s && s.customExecution === "customExecution";
  }
  e.is = t;
  function n(r) {
    return {
      customExecution: "customExecution"
    };
  }
  e.from = n;
  function i(r) {
    return {
      runtime: zF.CustomExecution,
      presentation: void 0
    };
  }
  e.to = i;
})(hxt || (hxt = {}));
var $_r;
(e => {
  function t(i) {
    const r = {
      label: i.label
    };
    return i.kind === MS.Extension ? (r.extensionId = i.extension, i.workspaceFolder ? r.scope = i.workspaceFolder.uri : r.scope = i.scope) : i.kind === MS.Workspace && (r.extensionId = "$core", r.scope = i.config.workspaceFolder ? i.config.workspaceFolder.uri : 1), r;
  }
  e.from = t;
  function n(i, r) {
    let s, o;
    return i.scope === void 0 || typeof i.scope == "number" && i.scope !== 1 ? r.getWorkspace().folders.length === 0 ? (s = 1, o = void 0) : (s = 3, o = r.getWorkspace().folders[0]) : typeof i.scope == "number" ? s = i.scope : (s = 3, o = r.getWorkspaceFolder(Ae.revive(i.scope)) ?? void 0), {
      kind: MS.Extension,
      label: i.label,
      extension: i.extensionId,
      scope: s,
      workspaceFolder: o
    };
  }
  e.to = n;
})($_r || ($_r = {}));
var H_r;
(e => {
  function t(n) {
    const i = n;
    return i && ns(i.id) && !!i.workspaceFolder;
  }
  e.is = t;
})(H_r || (H_r = {}));
var vQ;
(e => {
  function t(i) {
    if (i == null || !VR.is(i) && !F4.is(i) && !gj.is(i)) return;
    const r = {
      _id: i._id,
      name: i.configurationProperties.name,
      definition: N_r.from(i.getDefinition(!0)),
      source: $_r.from(i._source),
      execution: void 0,
      presentationOptions: !gj.is(i) && i.command ? O_r.from(i.command.presentation) : void 0,
      isBackground: i.configurationProperties.isBackground,
      problemMatchers: [],
      hasDefinedMatchers: F4.is(i) ? i.hasDefinedMatchers : !1,
      runOptions: F_r.from(i.runOptions)
    };
    if (r.group = nJo.from(i.configurationProperties.group), i.configurationProperties.detail && (r.detail = i.configurationProperties.detail), !gj.is(i) && i.command) switch (i.command.runtime) {
      case zF.Process:
        r.execution = KWn.from(i.command);
        break;
      case zF.Shell:
        r.execution = YWn.from(i.command);
        break;
      case zF.CustomExecution:
        r.execution = hxt.from(i.command);
        break;
    }
    if (i.configurationProperties.problemMatchers) for (const s of i.configurationProperties.problemMatchers) ns(s) && r.problemMatchers.push(s);
    return r;
  }
  e.from = t;
  function n(i, r, s, o, a) {
    if (!i || typeof i.name != "string") return;
    let c;
    if (i.execution && (YWn.is(i.execution) ? c = YWn.to(i.execution) : KWn.is(i.execution) ? c = KWn.to(i.execution) : hxt.is(i.execution) && (c = hxt.to(i.execution))), !c) return;
    c.presentation = O_r.to(i.presentationOptions);
    const l = $_r.to(i.source, r),
      u = k(2785, null, l.label, i.name),
      h = N_r.to(i.definition, s),
      p = hxt.is(i.execution) && i._id ? i._id : `${i.source.extensionId}.${h._key}`;
    return new F4(p, l, u, h.type, h, c, i.hasDefinedMatchers, F_r.to(i.runOptions), {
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
  e.to = n;
})(vQ || (vQ = {}));
var nJo;
(e => {
  function t(n) {
    if (n !== void 0) return {
      _id: typeof n == "string" ? n : n._id,
      isDefault: typeof n == "string" || typeof n.isDefault == "string" ? !1 : n.isDefault
    };
  }
  e.from = t;
})(nJo || (nJo = {}));
var iJo;
(e => {
  function t(i) {
    return i;
  }
  e.from = t;
  function n(i) {
    return i;
  }
  e.to = n;
})(iJo || (iJo = {}));
var d9p = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._taskService = t, this._workspaceContextServer = n, this._configurationResolverService = i, this._proxy = e.getProxy(og.ExtHostTask), this._providers = new Map(), this._register(this._taskService.onDidStateChange(async r => {
      if (r.kind === dWe.Changed) return;
      const s = r.__task;
      if (r.kind === dWe.Start) {
        const o = P_r.from(s.getTaskExecution());
        let a = o.task.definition;
        if (o.task?.execution && hxt.is(o.task.execution) && r.resolvedVariables) {
          const c = fye.parse(o.task.definition);
          for (const l of c.unresolved()) {
            const u = r.resolvedVariables.get(l.inner);
            u !== void 0 && c.resolve(l, u);
          }
          a = await this._configurationResolverService.resolveAsync(s.getWorkspaceFolder(), c);
        }
        this._proxy.$onDidStartTask(o, r.terminalId, a);
      } else r.kind === dWe.ProcessStarted ? this._proxy.$onDidStartTaskProcess(eJo.from(s.getTaskExecution(), r.processId)) : r.kind === dWe.ProcessEnded ? this._proxy.$onDidEndTaskProcess(tJo.from(s.getTaskExecution(), r.exitCode)) : r.kind === dWe.End ? this._proxy.$OnDidEndTask(P_r.from(s.getTaskExecution())) : r.kind === dWe.ProblemMatcherStarted ? this._proxy.$onDidStartTaskProblemMatchers(JQo.from({
        execution: s.getTaskExecution()
      })) : r.kind === dWe.ProblemMatcherEnded ? this._proxy.$onDidEndTaskProblemMatchers(L_r.from({
        execution: s.getTaskExecution(),
        hasErrors: !1
      })) : r.kind === dWe.ProblemMatcherFoundErrors && this._proxy.$onDidEndTaskProblemMatchers(L_r.from({
        execution: s.getTaskExecution(),
        hasErrors: !0
      }));
    }));
  }
  dispose() {
    for (const e of this._providers.values()) e.disposable.dispose();
    this._providers.clear(), super.dispose();
  }
  $createTaskId(e) {
    return new Promise((t, n) => {
      const i = vQ.to(e, this._workspaceContextServer, !0);
      i ? t(i._id) : n(new Error("Task could not be created from DTO"));
    });
  }
  $registerTaskProvider(e, t) {
    const n = {
        provideTasks: r => Promise.resolve(this._proxy.$provideTasks(e, r)).then(s => {
          const o = [];
          for (const c of s.tasks) {
            const l = vQ.to(c, this._workspaceContextServer, !0);
            l ? o.push(l) : console.error(`Task System: can not convert task: ${JSON.stringify(c.definition, void 0, 0)}. Task will be dropped`);
          }
          const a = {
            ...s.extension,
            extensionLocation: Ae.revive(s.extension.extensionLocation)
          };
          return {
            tasks: o,
            extension: a
          };
        }),
        resolveTask: r => {
          const s = vQ.from(r);
          return s ? (s.name = s.name === void 0 ? "" : s.name, Promise.resolve(this._proxy.$resolveTask(e, s)).then(o => {
            if (o) return vQ.to(o, this._workspaceContextServer, !0, r.configurationProperties.icon, r.configurationProperties.hide);
          })) : Promise.resolve(void 0);
        }
      },
      i = this._taskService.registerTaskProvider(n, t);
    return this._providers.set(e, {
      disposable: i,
      provider: n
    }), Promise.resolve(void 0);
  }
  $unregisterTaskProvider(e) {
    const t = this._providers.get(e);
    return t && (t.disposable.dispose(), this._providers.delete(e)), Promise.resolve(void 0);
  }
  $fetchTasks(e) {
    return this._taskService.tasks(iJo.to(e)).then(t => {
      const n = [];
      for (const i of t) {
        const r = vQ.from(i);
        r && n.push(r);
      }
      return n;
    });
  }
  getWorkspace(e) {
    let t;
    if (typeof e == "string") t = e;else {
      const n = this._workspaceContextServer.getWorkspace(),
        i = Ae.revive(e);
      n.configuration?.toString() === i.toString() ? t = n : t = this._workspaceContextServer.getWorkspaceFolder(i);
    }
    return t;
  }
  async $getTaskExecution(e) {
    if (H_r.is(e)) {
      const t = this.getWorkspace(e.workspaceFolder);
      if (t) {
        const n = await this._taskService.getTask(t, e.id, !0);
        if (n) return {
          id: n._id,
          task: vQ.from(n)
        };
        throw new Error("Task not found");
      } else throw new Error("No workspace folder");
    } else {
      const t = vQ.to(e, this._workspaceContextServer, !0);
      return {
        id: t._id,
        task: vQ.from(t)
      };
    }
  }
  $executeTask(e) {
    return new Promise((t, n) => {
      if (H_r.is(e)) {
        const i = this.getWorkspace(e.workspaceFolder);
        i ? this._taskService.getTask(i, e.id, !0).then(r => {
          if (!r) n(new Error("Task not found"));else {
            const s = {
              id: e.id,
              task: vQ.from(r)
            };
            this._taskService.run(r).then(o => {
              (o?.exitCode === void 0 || o.exitCode !== 0) && this._proxy.$OnDidEndTask(s);
            }, o => {}), t(s);
          }
        }, r => {
          n(new Error("Task not found"));
        }) : n(new Error("No workspace folder"));
      } else {
        const i = vQ.to(e, this._workspaceContextServer, !0);
        this._taskService.run(i).then(void 0, s => {});
        const r = {
          id: i._id,
          task: vQ.from(i)
        };
        t(r);
      }
    });
  }
  $customExecutionComplete(e, t) {
    return new Promise((n, i) => {
      this._taskService.getActiveTasks().then(r => {
        for (const s of r) if (e === s._id) {
          this._taskService.extensionCallbackTaskComplete(s, t).then(o => {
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
  $terminateTask(e) {
    return new Promise((t, n) => {
      this._taskService.getActiveTasks().then(i => {
        for (const r of i) if (e === r._id) {
          this._taskService.terminate(r).then(s => {
            t(void 0);
          }, s => {
            n(void 0);
          });
          return;
        }
        n(new $T("Task to terminate not found"));
      });
    });
  }
  $registerTaskSystem(e, t) {
    let n;
    switch (t.platform) {
      case "Web":
        n = dS.Web;
        break;
      case "win32":
        n = dS.Windows;
        break;
      case "darwin":
        n = dS.Mac;
        break;
      case "linux":
        n = dS.Linux;
        break;
      default:
        n = DW;
    }
    this._taskService.registerTaskSystem(e, {
      platform: n,
      uriProvider: i => Ae.from({
        scheme: t.scheme,
        authority: t.authority,
        path: i
      }),
      context: this._extHostContext,
      resolveVariables: (i, r, s) => {
        const o = [];
        return r.variables.forEach(a => o.push(a)), Promise.resolve(this._proxy.$resolveVariables(i.uri, {
          process: r.process,
          variables: o
        })).then(a => {
          const c = Array.from(Object.values(a.variables));
          return new Promise((l, u) => {
            this._configurationResolverService.resolveWithInteraction(i, c, "tasks", void 0, s).then(h => {
              h || l(void 0);
              const p = {
                process: void 0,
                variables: new Map()
              };
              for (let g = 0; g < c.length; g++) {
                const f = o[g].substring(2, o[g].length - 1);
                if (h && a.variables[o[g]] === o[g]) {
                  const v = h.get(f);
                  typeof v == "string" && p.variables.set(f, v);
                } else p.variables.set(f, c[g]);
              }
              ns(a.process) && (p.process = a.process), l(p);
            }, h => {
              u(h);
            });
          });
        });
      },
      findExecutable: (i, r, s) => this._proxy.$findExecutable(i, r, s)
    });
  }
  async $registerSupportedExecutions(e, t, n) {
    return this._taskService.registerSupportedExecutions(e, t, n);
  }
};
d9p = re([Wg(zp.MainThreadTask), C(1, dOe), C(2, ei), C(3, _z)], d9p), I(), we(), xu();
var h9p = class extends Ee {
  constructor(e, t) {
    super(), this._labelService = t, this._resourceLabelFormatters = this._register(new fo());
  }
  $registerResourceLabelFormatter(e, t) {
    t.priority = !0;
    const n = this._labelService.registerCachedFormatter(t);
    this._resourceLabelFormatters.set(e, n);
  }
  $unregisterResourceLabelFormatter(e) {
    this._resourceLabelFormatters.deleteAndDispose(e);
  }
};
h9p = re([Wg(zp.MainThreadLabelService), C(1, pc)], h9p), I(), ut(), I(), Lr(), Ct(), we(), ut(), nt(), Xn(), I(), nt();
var h4b = "signService",
  XWn = vn(h4b);
B2(), I(), nt();
var p4b = vn("IExtHostRpcService"),
  m4b = class extends lph {},
  W_r;
(e => {
  function t(i) {
    return {
      remoteAddress: i.remoteAddress,
      localAddress: i.localAddress,
      public: !!i.public,
      privacy: i.privacy ?? (i.public ? Nte.Public : Nte.Private),
      protocol: i.protocol
    };
  }
  e.fromApiTunnel = t;
  function n(i) {
    return {
      remoteAddress: {
        host: i.tunnelRemoteHost,
        port: i.tunnelRemotePort
      },
      localAddress: i.localAddress,
      public: i.privacy !== Nte.ConstantPrivate && i.privacy !== Nte.ConstantPrivate,
      privacy: i.privacy,
      protocol: i.protocol
    };
  }
  e.fromServiceTunnel = n;
})(W_r || (W_r = {}));
var u_C = vn("IExtHostTunnelService"),
  p9p = class extends Ee {
    constructor(e, t, n) {
      super(), this.logService = t, this.signService = n, this._showCandidatePort = () => Promise.resolve(!0), this._extensionTunnels = new Map(), this._onDidChangeTunnels = this._register(new be()), this.onDidChangeTunnels = this._onDidChangeTunnels.event, this._providerHandleCounter = 0, this._portAttributesProviders = new Map(), this._proxy = e.getProxy(zp.MainThreadTunnelService);
    }
    async openTunnel(e, t) {
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) ${e.identifier.value} called openTunnel API for ${t.remoteAddress.host}:${t.remoteAddress.port}.`);
      const n = await this._proxy.$openTunnel(t, e.displayName);
      if (n) {
        const i = new m4b(n.remoteAddress, n.localAddress, () => this._proxy.$closeTunnel(n.remoteAddress));
        return this._register(i), i;
      }
    }
    async getTunnels() {
      return this._proxy.$getTunnels();
    }
    nextPortAttributesProviderHandle() {
      return this._providerHandleCounter++;
    }
    registerPortsAttributesProvider(e, t) {
      e.portRange === void 0 && e.commandPattern === void 0 && this.logService.error("PortAttributesProvider must specify either a portRange or a commandPattern");
      const n = this.nextPortAttributesProviderHandle();
      return this._portAttributesProviders.set(n, {
        selector: e,
        provider: t
      }), this._proxy.$registerPortsAttributesProvider(e, n), new svr(() => {
        this._portAttributesProviders.delete(n), this._proxy.$unregisterPortsAttributesProvider(n);
      });
    }
    async $providePortAttributes(e, t, n, i, r) {
      const s = [];
      for (const a of e) {
        const c = this._portAttributesProviders.get(a);
        if (!c) return [];
        s.push(...(await Promise.all(t.map(async l => {
          let u;
          try {
            u = await c.provider.providePortAttributes({
              port: l,
              pid: n,
              commandLine: i
            }, r);
          } catch {
            u = await c.provider.providePortAttributes(l, n, i, r);
          }
          return {
            providedAttributes: u,
            port: l
          };
        }))));
      }
      const o = s.filter(a => !!a.providedAttributes);
      return o.length > 0 ? o.map(a => ({
        autoForwardAction: a.providedAttributes.autoForwardAction,
        port: a.port
      })) : [];
    }
    async $registerCandidateFinder(e) {}
    registerTunnelProvider(e, t) {
      if (this._forwardPortProvider) throw new Error("A tunnel provider has already been registered. Only the first tunnel provider to be registered will be used.");
      this._forwardPortProvider = async (i, r) => (await e.provideTunnel(i, r, ur.None)) ?? void 0;
      const n = t.tunnelFeatures ? {
        elevation: !!t.tunnelFeatures?.elevation,
        privacyOptions: t.tunnelFeatures?.privacyOptions,
        protocol: t.tunnelFeatures.protocol === void 0 ? !0 : t.tunnelFeatures.protocol
      } : void 0;
      return this._proxy.$setTunnelProvider(n, !0), Promise.resolve(en(() => {
        this._forwardPortProvider = void 0, this._proxy.$setTunnelProvider(void 0, !1);
      }));
    }
    async setTunnelFactory(e, t) {
      const n = {};
      let i = !1,
        r = !1,
        s = !1;
      if (e) {
        e.candidatePortSource !== void 0 && (this._resolverSettingsRegistration = n, r = !0, this._proxy.$setCandidatePortSource(e.candidatePortSource)), e.showCandidatePort && (this._resolverSettingsRegistration = n, s = !0, this._showCandidatePort = e.showCandidatePort, this._proxy.$setCandidateFilter());
        const o = e.tunnelFactory ?? (t ? this.makeManagedTunnelFactory(t) : void 0);
        if (o) {
          this._forwardPortProvider = o, this._forwardPortProviderRegistration = n, i = !0;
          let a = e.tunnelFeatures?.privacyOptions ?? [];
          e.tunnelFeatures?.public && a.length === 0 && (a = [{
            id: "private",
            label: k(2930, null),
            themeIcon: "lock"
          }, {
            id: "public",
            label: k(2931, null),
            themeIcon: "eye"
          }]);
          const c = e.tunnelFeatures ? {
            elevation: !!e.tunnelFeatures?.elevation,
            public: !!e.tunnelFeatures?.public,
            privacyOptions: a,
            protocol: !0
          } : void 0;
          this._proxy.$setTunnelProvider(c, e.alwaysShowPortsView === !0 || !!e.tunnelFactory);
        }
      } else this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0;
      return en(() => {
        i && this._forwardPortProviderRegistration === n && (this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0, this._proxy.$clearTunnelProvider()), this._resolverSettingsRegistration === n && (this._resolverSettingsRegistration = void 0, s && (this._showCandidatePort = () => Promise.resolve(!0), this._proxy.$clearCandidateFilter()), r && this._proxy.$clearCandidatePortSource());
      });
    }
    makeManagedTunnelFactory(e) {
      return e.tunnelFactory;
    }
    async $closeTunnel(e, t) {
      if (this._extensionTunnels.has(e.host)) {
        const n = this._extensionTunnels.get(e.host);
        n.has(e.port) && (t && n.get(e.port).disposeListener.dispose(), await n.get(e.port).tunnel.dispose(), n.delete(e.port));
      }
    }
    async $onDidTunnelsChange() {
      this._onDidChangeTunnels.fire();
    }
    async $forwardPort(e, t) {
      const n = this._forwardPortProvider,
        i = this._forwardPortProviderRegistration;
      if (n) try {
        this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Getting tunnel from provider.");
        const r = n(e, t);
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
          this._extensionTunnels.has(e.remoteAddress.host) || this._extensionTunnels.set(e.remoteAddress.host, new Map());
          const o = this._register(s.onDidDispose(() => (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Extension fired tunnel's onDidDispose."), this._proxy.$closeTunnel(s.remoteAddress))));
          return this._extensionTunnels.get(e.remoteAddress.host).set(e.remoteAddress.port, {
            tunnel: s,
            disposeListener: o
          }), W_r.fromApiTunnel(s);
        } else this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Tunnel is undefined");
      } catch (r) {
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) tunnel provider error"), r instanceof Error) return r.message;
      }
    }
    async $applyCandidateFilter(e) {
      const t = await Promise.all(e.map(i => this._showCandidatePort(i.host, i.port, i.detail ?? ""))),
        n = e.filter((i, r) => t[r]);
      return this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) filtered from ${e.map(i => i.port).join(", ")} to ${n.map(i => i.port).join(", ")}`), n;
    }
  };
p9p = re([C(0, p4b), C(1, Gn), C(2, XWn)], p9p), I(), ut(), Ct(), nt(), Mn(), Vn(), B2(), we(), I(), ut(), dw(), Ct(), t_(), we(), Qt(), Sn(), jc(), Xn(), OR(), Vn(), B2(), di(), jr(), mc(), Lr(), Ir(), bu(), dn();
var g4b = 10 * 1e3,
  G_r = "remote.tunnels.toRestore",
  rJo = "remote.tunnels.toRestoreExpiration",
  f4b = 1e3 * 60 * 60 * 24 * 14,
  m9p = "onTunnel",
  ZWn = new Mt("forwardedPortsViewEnabled", !1, k(12993, null)),
  Cot = new Mt("forwardedPortsViewOnlyEnabled", !1, k(12994, null));
function j_r(e) {
  const t = e.match(/^([a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*:)?([0-9]+)$/);
  if (t) return {
    host: t[1]?.substring(0, t[1].length - 1) || "localhost",
    port: Number(t[2])
  };
}
var hOe = (e => (e.Other = "Other", e.User = "User", e.AutoForwardEnd = "AutoForwardEnd", e))(hOe || {}),
  yJt = (e => (e[e.User = 0] = "User", e[e.Auto = 1] = "Auto", e[e.Extension = 2] = "Extension", e))(yJt || {}),
  sJo = {
    source: 0,
    description: k(12995, null)
  },
  oJo = {
    source: 1,
    description: k(12996, null)
  };
function g9p(e, t, n) {
  const i = e.get(qR(t, n));
  if (i) return i;
  if (C7e(t)) for (const r of cqt) {
    const s = qR(r, n);
    if (e.has(s)) return e.get(s);
  } else if (JLe(t)) for (const r of pBn) {
    const s = qR(r, n);
    if (e.has(s)) return e.get(s);
  }
}
function U4(e, t, n) {
  const i = g9p(e, t, n);
  if (i) return i;
  const r = JLe(t) ? "localhost" : C7e(t) ? "0.0.0.0" : void 0;
  if (r) return g9p(e, r, n);
}
function qR(e, t) {
  return e + ":" + t;
}
var pxt = (e => (e.Notify = "notify", e.OpenBrowser = "openBrowser", e.OpenBrowserOnce = "openBrowserOnce", e.OpenPreview = "openPreview", e.Silent = "silent", e.Ignore = "ignore", e))(pxt || {});
function v4b(e) {
  return e && "host" in e && typeof e.host == "string" && "port" in e && typeof e.port == "number" && (!("detail" in e) || typeof e.detail == "string") && (!("pid" in e) || typeof e.pid == "string");
}
var QWn = class Vxe extends Ee {
  constructor(t) {
    super(), this.configurationService = t, this.portsAttributes = [], this._onDidChangeAttributes = this._register(new be()), this.onDidChangeAttributes = this._onDidChangeAttributes.event, this._register(t.onDidChangeConfiguration(n => {
      (n.affectsConfiguration(Vxe.SETTING) || n.affectsConfiguration(Vxe.DEFAULTS)) && this.updateAttributes();
    })), this.updateAttributes();
  }
  updateAttributes() {
    this.portsAttributes = this.readSetting(), this._onDidChangeAttributes.fire();
  }
  getAttributes(t, n, i) {
    let r = this.findNextIndex(t, n, i, this.portsAttributes, 0);
    const s = {
      label: void 0,
      onAutoForward: void 0,
      elevateIfNeeded: void 0,
      requireLocalPort: void 0,
      protocol: void 0
    };
    for (; r >= 0;) {
      const o = this.portsAttributes[r];
      o.key === t ? (s.onAutoForward = o.onAutoForward ?? s.onAutoForward, s.elevateIfNeeded = o.elevateIfNeeded !== void 0 ? o.elevateIfNeeded : s.elevateIfNeeded, s.label = o.label ?? s.label, s.requireLocalPort = o.requireLocalPort, s.protocol = o.protocol) : (s.onAutoForward = s.onAutoForward ?? o.onAutoForward, s.elevateIfNeeded = s.elevateIfNeeded !== void 0 ? s.elevateIfNeeded : o.elevateIfNeeded, s.label = s.label ?? o.label, s.requireLocalPort = s.requireLocalPort !== void 0 ? s.requireLocalPort : void 0, s.protocol = s.protocol ?? o.protocol), r = this.findNextIndex(t, n, i, this.portsAttributes, r + 1);
    }
    return s.onAutoForward !== void 0 || s.elevateIfNeeded !== void 0 || s.label !== void 0 || s.requireLocalPort !== void 0 || s.protocol !== void 0 ? s : this.getOtherAttributes();
  }
  hasStartEnd(t) {
    return t.start !== void 0 && t.end !== void 0;
  }
  hasHostAndPort(t) {
    return t.host !== void 0 && t.port !== void 0 && ns(t.host) && R0(t.port);
  }
  findNextIndex(t, n, i, r, s) {
    if (s >= r.length) return -1;
    const o = !C7e(n) && !JLe(n),
      c = r.slice(s).findIndex(l => R0(l.key) ? o ? !1 : l.key === t : this.hasStartEnd(l.key) ? o ? !1 : t >= l.key.start && t <= l.key.end : this.hasHostAndPort(l.key) ? t === l.key.port && n === l.key.host : i ? l.key.test(i) : !1);
    return c >= 0 ? c + s : -1;
  }
  readSetting() {
    const t = this.configurationService.getValue(Vxe.SETTING);
    if (!t || !up(t)) return [];
    const n = [];
    for (const r in t) {
      if (r === void 0) continue;
      const s = t[r];
      let o;
      if (Number(r)) o = Number(r);else if (ns(r)) if (Vxe.RANGE.test(r)) {
        const a = r.match(Vxe.RANGE);
        o = {
          start: Number(a[1]),
          end: Number(a[2])
        };
      } else if (Vxe.HOST_AND_PORT.test(r)) {
        const a = r.match(Vxe.HOST_AND_PORT);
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
    const i = this.configurationService.getValue(Vxe.DEFAULTS);
    return i && (this.defaultPortAttributes = {
      elevateIfNeeded: i.elevateIfNeeded,
      label: i.label,
      onAutoForward: i.onAutoForward,
      requireLocalPort: i.requireLocalPort,
      protocol: i.protocol
    }), this.sortAttributes(n);
  }
  sortAttributes(t) {
    function n(i, r) {
      return R0(i.key) ? i.key : r.hasStartEnd(i.key) ? i.key.start : r.hasHostAndPort(i.key) ? i.key.port : Number.MAX_VALUE;
    }
    return t.sort((i, r) => n(i, this) - n(r, this));
  }
  getOtherAttributes() {
    return this.defaultPortAttributes;
  }
  static providedActionToAction(t) {
    switch (t) {
      case Lnt.Notify:
        return "notify";
      case Lnt.OpenBrowser:
        return "openBrowser";
      case Lnt.OpenBrowserOnce:
        return "openBrowserOnce";
      case Lnt.OpenPreview:
        return "openPreview";
      case Lnt.Silent:
        return "silent";
      case Lnt.Ignore:
        return "ignore";
      default:
        return;
    }
  }
  async addAttributes(t, n, i) {
    const s = this.configurationService.inspect(Vxe.SETTING).userRemoteValue;
    let o;
    !s || !up(s) ? o = {} : o = lu(s), o[`${t}`] || (o[`${t}`] = {});
    for (const a in n) o[`${t}`][a] = n[a];
    return this.configurationService.updateValue(Vxe.SETTING, o, i);
  }
};
QWn.SETTING = "remote.portsAttributes", QWn.DEFAULTS = "remote.otherPortsAttributes", QWn.RANGE = /^(\d+)\-(\d+)$/, QWn.HOST_AND_PORT = /^([a-z0-9\-]+):(\d{1,5})$/;