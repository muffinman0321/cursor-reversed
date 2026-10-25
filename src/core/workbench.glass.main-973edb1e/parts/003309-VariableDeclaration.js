var OVs = Qn("terminalCompletionService"),
  K7c = class extends at {
    constructor(t, e) {
      super(), this._configurationService = t, this._fileService = e, this._providers = new Map(), this._processEnv = dD;
    }
    get providers() {
      return this._providersGenerator();
    }
    *_providersGenerator() {
      for (const t of this._providers.values()) for (const e of t.values()) yield e;
    }
    set processEnv(t) {
      this._processEnv = t;
    }
    registerTerminalCompletionProvider(t, e, n, ...i) {
      let r = this._providers.get(t);
      return r || (r = new Map(), this._providers.set(t, r)), n.triggerCharacters = i, n.id = e, r.set(e, n), On(() => {
        const s = this._providers.get(t);
        s && (s.delete(e), s.size === 0 && this._providers.delete(t));
      });
    }
    async provideCompletions(t, e, n, i, r, s, o, a) {
      if (!this._providers || !this._providers.values || e < 0) return;
      let l;
      if (o) {
        const u = [];
        for (const d of this.providers) if (d.triggerCharacters) {
          for (const h of d.triggerCharacters) if (t.substring(0, e)?.endsWith(h)) {
            u.push(d);
            break;
          }
        }
        l = u;
      } else l = [...this._providers.values()].flatMap(u => [...u.values()]);
      if (a) return l = l.filter(u => u.isBuiltin), this._collectCompletions(l, i, t, e, n, r, s);
      const c = this._configurationService.getValue("terminal.integrated.suggest.providers");
      if (l = l.filter(u => {
        const d = u.id;
        return d && d in c && c[d] !== !1;
      }), !!l.length) return this._collectCompletions(l, i, t, e, n, r, s);
    }
    async _collectCompletions(t, e, n, i, r, s, o) {
      const a = t.map(async c => {
        if (c.shellTypes && !c.shellTypes.includes(e)) return;
        const u = await Promise.race([c.provideCompletions(n, i, r, o), pd(5e3)]);
        if (!u) return;
        const d = Array.isArray(u) ? u : u.items ?? [];
        if (e === "pwsh") for (const h of d) h.isFileOverride ??= h.kind === xg.Method && h.replacementIndex === 0;
        if (c.isBuiltin) for (const h of d) h.provider = c.id;
        if (Array.isArray(u)) return d;
        if (u.resourceRequestConfig) {
          const h = await this.resolveResources(u.resourceRequestConfig, n, i, c.id, s);
          h && d.push(...h);
        }
        return d;
      });
      return (await Promise.all(a)).filter(c => !!c).flat();
    }
    async resolveResources(t, e, n, i, r) {
      const s = t.pathSeparator === "\\";
      s && (e = e.replaceAll(/[\\/]/g, t.pathSeparator));
      const o = (t.foldersRequested || t.filesRequested) ?? !1,
        a = t.filesRequested ?? !1,
        l = t.fileExtensions ?? void 0,
        c = st.revive(t.cwd);
      if (!c || !o && !a) return;
      const u = [],
        d = e.substring(0, n),
        h = d.endsWith(" ") ? "" : d.split(/(?<!\\) /).at(-1) ?? "";
      let p;
      if (s) {
        let w = -1;
        for (let T = h.length - 1; T >= 0; T--) if (h[T] === "\\" && (T === h.length - 1 || h[T + 1] !== " ")) {
          w = T;
          break;
        }
        p = Math.max(w, h.lastIndexOf("/"));
      } else p = h.lastIndexOf(t.pathSeparator);
      let f = p === -1 ? "" : h.slice(0, p + 1);
      s && (f = f.replaceAll("/", "\\"));
      let g;
      const _ = !!f.match(/^\.\.?[\\\/]/),
        b = !!f.match(/^~[\\\/]?/),
        y = s ? /^[a-zA-Z]:[\\\/]/.test(h) : h.startsWith(t.pathSeparator),
        S = b ? "tilde" : y ? "absolute" : "relative";
      switch (S) {
        case "tilde":
          {
            const w = this._getHomeDir(s, r);
            w && (g = st.joinPath(st.file(w), f.slice(1).replaceAll("\\ ", " "))), g || h.match(/^~[\\\/]$/) && (g = s ? "Home directory" : "$HOME");
            break;
          }
        case "absolute":
          {
            g = st.file(f.replaceAll("\\ ", " "));
            break;
          }
        case "relative":
          {
            g = c;
            break;
          }
      }
      if (!g) return;
      if (typeof g == "string") return u.push({
        label: f,
        provider: i,
        kind: xg.Folder,
        detail: g,
        replacementIndex: n - h.length,
        replacementLength: h.length
      }), u;
      const k = await this._fileService.resolve(g, {
        resolveSingleChildDescendants: !0
      });
      if (k?.children) {
        if (o) {
          let w;
          switch (S) {
            case "tilde":
              {
                w = f;
                break;
              }
            case "absolute":
              {
                w = f;
                break;
              }
            case "relative":
              {
                w = ".", f.length > 0 && (w = Y7c(f, t, _));
                break;
              }
          }
          u.push({
            label: w,
            provider: i,
            kind: xg.Folder,
            detail: mUn(g, t.pathSeparator, xg.Folder),
            replacementIndex: n - h.length,
            replacementLength: h.length
          });
        }
        for (const w of k.children) {
          let T;
          if (o && w.isDirectory ? T = xg.Folder : a && w.isFile && (T = xg.File), T === void 0) continue;
          let I = f;
          if (I.length > 0 && !I.endsWith(t.pathSeparator) && (I += t.pathSeparator), I += w.name, S === "relative" && (I = Y7c(I, t, _)), w.isDirectory && !I.endsWith(t.pathSeparator) && (I += t.pathSeparator), w.isFile && l) {
            const A = w.name.split(".").length > 1 ? w.name.split(".").at(-1) : void 0;
            if (A && !l.includes(A)) continue;
          }
          u.push({
            label: I,
            provider: i,
            kind: T,
            detail: mUn(w.resource, t.pathSeparator, T),
            replacementIndex: n - h.length,
            replacementLength: h.length
          });
        }
        if (S === "relative" && o && e.startsWith("cd ")) {
          const w = this._configurationService.getValue("terminal.integrated.suggest.cdPath");
          if (w === "absolute" || w === "relative") {
            const T = this._getEnvVar("CDPATH", r);
            if (T) {
              const I = T.split(s ? ";" : ":");
              for (const A of I) try {
                const P = await this._fileService.resolve(st.file(A), {
                  resolveSingleChildDescendants: !0
                });
                if (P?.children) for (const M of P.children) {
                  if (!M.isDirectory) continue;
                  const N = w === "relative",
                    O = xg.Folder,
                    U = N ? Yu(M.resource.fsPath) : mUn(M.resource, t.pathSeparator, O),
                    j = N ? `CDPATH ${mUn(M.resource, t.pathSeparator, O)}` : "CDPATH";
                  u.push({
                    label: U,
                    provider: i,
                    kind: O,
                    detail: j,
                    replacementIndex: n - h.length,
                    replacementLength: h.length
                  });
                }
              } catch {}
            }
          }
        }
        if (S === "relative" && o) {
          let w = `..${t.pathSeparator}`;
          f.length > 0 && (w = Y7c(f + w, t, _));
          const T = st.joinPath(c, ".." + t.pathSeparator);
          u.push({
            label: w,
            provider: i,
            kind: xg.Folder,
            detail: mUn(T, t.pathSeparator, xg.Folder),
            replacementIndex: n - h.length,
            replacementLength: h.length
          });
        }
        if (S === "relative" && !f.match(/[\\\/]/)) {
          let w;
          const T = this._getHomeDir(s, r);
          T && (w = st.joinPath(st.file(T), f.slice(1).replaceAll("\\ ", " "))), w || (w = s ? "Home directory" : "$HOME"), u.push({
            label: "~",
            provider: i,
            kind: xg.Folder,
            detail: typeof w == "string" ? w : mUn(w, t.pathSeparator, xg.Folder),
            replacementIndex: n - h.length,
            replacementLength: h.length
          });
        }
        return u;
      }
    }
    _getEnvVar(t, e) {
      const n = e.get(5)?.env?.value;
      return n ? n[t] : this._processEnv[t];
    }
    _getHomeDir(t, e) {
      return t ? this._getEnvVar("USERPROFILE", e) : this._getEnvVar("HOME", e);
    }
  };
K7c = Ae([F(0, fi), F(1, Vr)], K7c);
function mUn(t, e, n) {
  let i = t.fsPath;
  return n === xg.Folder && !i.endsWith(e) && (i += e), e === "\\" && i.match(/^[a-zA-Z]:\\/) && (i = `${i[0].toUpperCase()}:${i.slice(2)}`), i;
}
function Y7c(t, e, n) {
  return n ? t : `.${e.pathSeparator}${t}`;
}
var jvb = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    this._extHostContext = t, this._terminalService = e, this._terminalLinkProviderService = n, this._terminalQuickFixService = i, this._instantiationService = r, this._environmentVariableService = s, this._logService = o, this._terminalProfileResolverService = a, this._terminalGroupService = c, this._terminalEditorService = u, this._terminalProfileService = d, this._terminalCompletionService = h, this._store = new Pt(), this._extHostTerminals = new Map(), this._terminalProcessProxies = this._store.add(new ua()), this._profileProviders = new ua(), this._completionProviders = new ua(), this._quickFixProviders = new ua(), this._dataEventTracker = this._store.add(new ei()), this._sendCommandEventListener = this._store.add(new ei()), this._linkProvider = this._store.add(new ei()), this._os = Hf, this._proxy = t.getProxy(kb.ExtHostTerminalService), this._store.add(e.onDidCreateInstance(f => {
      this._onTerminalOpened(f), this._onInstanceDimensionsChanged(f);
    })), this._store.add(e.onDidDisposeInstance(f => this._onTerminalDisposed(f))), this._store.add(e.onAnyInstanceProcessIdReady(f => this._onTerminalProcessIdReady(f))), this._store.add(e.onDidChangeInstanceDimensions(f => this._onInstanceDimensionsChanged(f))), this._store.add(e.onAnyInstanceMaximumDimensionsChange(f => this._onInstanceMaximumDimensionsChanged(f))), this._store.add(e.onDidRequestStartExtensionTerminal(f => this._onRequestStartExtensionTerminal(f))), this._store.add(e.onDidChangeActiveInstance(f => this._onActiveTerminalChanged(f ? f.instanceId : null))), this._store.add(e.onAnyInstanceTitleChange(f => f && this._onTitleChanged(f.instanceId, f.title))), this._store.add(e.onAnyInstanceDataInput(f => this._proxy.$acceptTerminalInteraction(f.instanceId))), this._store.add(e.onAnyInstanceSelectionChange(f => this._proxy.$acceptTerminalSelection(f.instanceId, f.selection))), this._store.add(e.onAnyInstanceShellTypeChanged(f => this._onShellTypeChanged(f.instanceId)));
    for (const f of this._terminalService.instances) this._onTerminalOpened(f), f.processReady.then(() => this._onTerminalProcessIdReady(f)), f.shellType && this._proxy.$acceptTerminalShellType(f.instanceId, f.shellType);
    const p = this._terminalService.activeInstance;
    if (p && this._proxy.$acceptActiveTerminalChanged(p.instanceId), this._environmentVariableService.collections.size > 0) {
      const g = [...this._environmentVariableService.collections.entries()].map(_ => [_[0], nys(_[1].map)]);
      this._proxy.$initEnvironmentVariableCollections(g);
    }
    l.getEnvironment().then(async f => {
      this._os = f?.os || Hf, this._updateDefaultProfile();
    }), this._store.add(this._terminalProfileService.onDidChangeAvailableProfiles(() => this._updateDefaultProfile()));
  }
  dispose() {
    this._store.dispose(), this._profileProviders.dispose(), this._completionProviders.dispose(), this._quickFixProviders.dispose();
  }
  async _updateDefaultProfile() {
    const t = this._extHostContext.remoteAuthority ?? void 0,
      e = this._terminalProfileResolverService.getDefaultProfile({
        remoteAuthority: t,
        os: this._os
      }),
      n = this._terminalProfileResolverService.getDefaultProfile({
        remoteAuthority: t,
        os: this._os,
        allowAutomationShell: !0
      });
    this._proxy.$acceptDefaultProfile(...(await Promise.all([e, n])));
  }
  async _getTerminalInstance(t) {
    return typeof t == "string" ? this._extHostTerminals.get(t) : this._terminalService.getInstanceFromId(t);
  }
  async $createTerminal(t, e) {
    const n = {
        name: e.name,
        executable: e.shellPath,
        args: e.shellArgs,
        cwd: typeof e.cwd == "string" ? e.cwd : st.revive(e.cwd),
        icon: e.icon,
        color: e.color,
        initialText: e.initialText,
        waitOnExit: e.waitOnExit,
        ignoreConfigurationCwd: !0,
        env: e.env,
        strictEnv: e.strictEnv,
        hideFromUser: e.hideFromUser,
        customPtyImplementation: e.isExtensionCustomPtyTerminal ? (o, a, l) => new LVs(o, a, l, this._terminalService) : void 0,
        extHostTerminalId: t,
        forceShellIntegration: e.forceShellIntegration,
        isFeatureTerminal: e.isFeatureTerminal,
        isExtensionOwnedTerminal: e.isExtensionOwnedTerminal,
        useShellEnvironment: e.useShellEnvironment,
        isTransient: e.isTransient,
        convertEol: e.convertEol,
        shellIntegrationNonce: e.shellIntegrationNonce,
        reconnectionProperties: e.metadata ? {
          ownerId: e.metadata?.conversationId || "cursor-agent-exec",
          data: e.metadata
        } : void 0
      },
      i = x_.withAsyncBody(async o => {
        const a = await this._terminalService.createTerminal({
          config: n,
          location: await this._deserializeParentTerminal(e.location)
        });
        o(a);
      });
    this._extHostTerminals.set(t, i);
    const r = await i;
    if (r.isDisposed) {
      this._extHostTerminals.delete(t);
      return;
    }
    const s = this._store.add(r.onDisposed(() => {
      this._extHostTerminals.delete(t), this._store.delete(s);
    }));
  }
  async _deserializeParentTerminal(t) {
    if (typeof t == "object" && "parentTerminal" in t) {
      const e = await this._extHostTerminals.get(t.parentTerminal.toString());
      return e ? {
        parentTerminal: e
      } : void 0;
    }
    return t;
  }
  async $show(t, e) {
    const n = await this._getTerminalInstance(t);
    n && (this._terminalService.setActiveInstance(n), n.target === Jb.Editor ? await this._terminalEditorService.revealActiveEditor(e) : await this._terminalGroupService.showPanel(!e));
  }
  async $hide(t) {
    const e = await this._getTerminalInstance(t),
      n = this._terminalService.activeInstance;
    n && n.instanceId === e?.instanceId && n.target !== Jb.Editor && this._terminalGroupService.hidePanel();
  }
  async $dispose(t) {
    (await this._getTerminalInstance(t))?.dispose(MG.Extension);
  }
  async $sendText(t, e, n) {
    await (await this._getTerminalInstance(t))?.sendText(e, n);
  }
  $sendProcessExit(t, e) {
    this._terminalProcessProxies.get(t)?.proxy.emitExit(e);
  }
  $startSendingDataEvents() {
    if (!this._dataEventTracker.value) {
      this._dataEventTracker.value = this._instantiationService.createInstance(X7c, (t, e) => {
        this._onTerminalData(t, e);
      });
      for (const t of this._terminalService.instances) for (const e of t.initialDataEvents || []) this._onTerminalData(t.instanceId, e);
    }
  }
  $stopSendingDataEvents() {
    this._dataEventTracker.clear();
  }
  $startSendingCommandEvents() {
    if (this._sendCommandEventListener.value) return;
    const t = this._terminalService.createOnInstanceCapabilityEvent(2, n => n.onCommandFinished),
      e = t.event(n => {
        this._onDidExecuteCommand(n.instance.instanceId, {
          commandLine: n.data.command,
          cwd: n.data.cwd,
          exitCode: n.data.exitCode,
          output: n.data.getOutput()
        });
      });
    this._sendCommandEventListener.value = bS(t, e);
  }
  $stopSendingCommandEvents() {
    this._sendCommandEventListener.clear();
  }
  $startLinkProvider() {
    this._linkProvider.value = this._terminalLinkProviderService.registerLinkProvider(new TwE(this._proxy));
  }
  $stopLinkProvider() {
    this._linkProvider.clear();
  }
  $registerProcessSupport(t) {
    this._terminalService.registerProcessSupport(t);
  }
  $registerCompletionProvider(t, e, ...n) {
    this._completionProviders.set(t, this._terminalCompletionService.registerTerminalCompletionProvider(e, t, {
      id: t,
      provideCompletions: async (i, r, s, o) => {
        const a = await this._proxy.$provideTerminalCompletions(t, {
          commandLine: i,
          cursorPosition: r,
          allowFallbackCompletions: s
        }, o);
        return {
          items: a?.items.map(l => ({
            ...l,
            provider: t
          })),
          resourceRequestConfig: a?.resourceRequestConfig
        };
      }
    }, ...n));
  }
  $unregisterCompletionProvider(t) {
    this._completionProviders.deleteAndDispose(t);
  }
  $registerProfileProvider(t, e) {
    this._profileProviders.set(t, this._terminalProfileService.registerTerminalProfileProvider(e, t, {
      createContributedTerminalProfile: async n => this._proxy.$createContributedProfileTerminal(t, n)
    }));
  }
  $unregisterProfileProvider(t) {
    this._profileProviders.deleteAndDispose(t);
  }
  async $registerQuickFixProvider(t, e) {
    this._quickFixProviders.set(t, this._terminalQuickFixService.registerQuickFixProvider(t, {
      provideTerminalQuickFixes: async (n, i, r, s) => {
        if (s.isCancellationRequested) return;
        r.outputMatcher?.length && r.outputMatcher.length > 40 && (r.outputMatcher.length = 40, this._logService.warn("Cannot exceed output matcher length of 40"));
        const o = n.command.match(r.commandLineMatcher);
        if (!o || !i) return;
        const a = r.outputMatcher;
        let l;
        if (a && (l = EwE(i, a)), !l) return;
        const c = {
          commandLineMatch: o,
          outputMatch: l,
          commandLine: n.command
        };
        if (c) {
          const u = await this._proxy.$provideTerminalQuickFixes(t, c, s);
          if (u && Array.isArray(u)) return u.map(d => $vb(t, e, d));
          if (u) return $vb(t, e, u);
        }
      }
    }));
  }
  $unregisterQuickFixProvider(t) {
    this._quickFixProviders.deleteAndDispose(t);
  }
  _onActiveTerminalChanged(t) {
    this._proxy.$acceptActiveTerminalChanged(t);
  }
  _onTerminalData(t, e) {
    this._proxy.$acceptTerminalProcessData(t, e);
  }
  _onDidExecuteCommand(t, e) {
    this._proxy.$acceptDidExecuteCommand(t, e);
  }
  _onTitleChanged(t, e) {
    this._proxy.$acceptTerminalTitleChange(t, e);
  }
  _onShellTypeChanged(t) {
    const e = this._terminalService.getInstanceFromId(t);
    e && this._proxy.$acceptTerminalShellType(t, e.shellType);
  }
  _onTerminalDisposed(t) {
    this._proxy.$acceptTerminalClosed(t.instanceId, t.exitCode, t.exitReason ?? MG.Unknown), this._terminalProcessProxies.deleteAndDispose(t.instanceId);
  }
  _onTerminalOpened(t) {
    const e = t.shellLaunchConfig.extHostTerminalId,
      n = {
        name: t.shellLaunchConfig.name,
        executable: t.shellLaunchConfig.executable,
        args: t.shellLaunchConfig.args,
        cwd: t.shellLaunchConfig.cwd,
        env: t.shellLaunchConfig.env,
        hideFromUser: t.shellLaunchConfig.hideFromUser,
        tabActions: t.shellLaunchConfig.tabActions
      };
    this._proxy.$acceptTerminalOpened(t.instanceId, e, t.title, n);
  }
  _onTerminalProcessIdReady(t) {
    t.processId !== void 0 && this._proxy.$acceptTerminalProcessId(t.instanceId, t.processId);
  }
  _onInstanceDimensionsChanged(t) {
    this._proxy.$acceptTerminalDimensions(t.instanceId, t.cols, t.rows);
  }
  _onInstanceMaximumDimensionsChanged(t) {
    this._proxy.$acceptTerminalMaximumDimensions(t.instanceId, t.maxCols, t.maxRows);
  }
  _onRequestStartExtensionTerminal(t) {
    const e = t.proxy,
      n = new Pt();
    n.add(e), this._terminalProcessProxies.set(e.instanceId, {
      proxy: e,
      dispose: () => n.dispose()
    });
    const i = t.cols && t.rows ? {
      columns: t.cols,
      rows: t.rows
    } : void 0;
    this._proxy.$startExtensionTerminal(e.instanceId, i).then(t.callback), n.add(e.onInput(r => this._proxy.$acceptProcessInput(e.instanceId, r))), n.add(e.onShutdown(r => this._proxy.$acceptProcessShutdown(e.instanceId, r))), n.add(e.onRequestCwd(() => this._proxy.$acceptProcessRequestCwd(e.instanceId))), n.add(e.onRequestInitialCwd(() => this._proxy.$acceptProcessRequestInitialCwd(e.instanceId))), n.add(e.onAcknowledgeDataEvent(r => this._proxy.$acceptProcessAckDataEvent(e.instanceId, r)));
  }
  $sendProcessData(t, e) {
    this._terminalProcessProxies.get(t)?.proxy.emitData(e);
  }
  $sendProcessDataBuffer(t, e) {
    this._terminalProcessProxies.get(t)?.proxy.emitData(e.toString());
  }
  $sendProcessReady(t, e, n, i) {
    this._terminalProcessProxies.get(t)?.proxy.emitReady(e, n, i);
  }
  $sendProcessProperty(t, e) {
    e.type === "title" && this._terminalService.getInstanceFromId(t)?.rename(e.value), this._terminalProcessProxies.get(t)?.proxy.emitProcessProperty(e);
  }
  $setEnvironmentVariableCollection(t, e, n, i) {
    if (n) {
      const r = {
        persistent: e,
        map: OAl(n),
        descriptionMap: FAl(i)
      };
      this._environmentVariableService.set(t, r);
    } else this._environmentVariableService.delete(t);
  }
};
jvb = Ae([Uv(hg.MainThreadTerminalService), F(1, uy), F(2, q7c), F(3, z7c), F(4, _n), F(5, mDn), F(6, Ni), F(7, hTe), F(8, Fh), F(9, IV), F(10, alt), F(11, mVe), F(12, OVs)], jvb);
var X7c = class extends at {
  constructor(t, e) {
    super(), this._callback = t, this._terminalService = e, this._instanceListeners = this._register(new ua()), this._register(this._bufferer = new wwE(this._callback));
    for (const n of this._terminalService.instances) this._registerInstance(n);
    this._register(this._terminalService.onDidCreateInstance(n => this._registerInstance(n))), this._register(this._terminalService.onDidDisposeInstance(n => {
      this._bufferer.stopBuffering(n.instanceId), this._instanceListeners.deleteAndDispose(n.instanceId);
    }));
  }
  _registerInstance(t) {
    this._instanceListeners.set(t.instanceId, this._bufferer.startBuffering(t.instanceId, t.onData));
  }
};
X7c = Ae([F(1, uy)], X7c);
var TwE = class {
  constructor(t) {
    this._proxy = t;
  }
  async provideLinks(t, e) {
    const n = this._proxy;
    return (await n.$provideLinks(t.instanceId, e)).map(r => ({
      id: r.id,
      startIndex: r.startIndex,
      length: r.length,
      label: r.label,
      activate: () => n.$activateLink(t.instanceId, r.id)
    }));
  }
};
function EwE(t, e) {
  const n = t.join(`
`).match(e.lineMatcher);
  return n ? {
    regexMatch: n,
    outputLines: t
  } : void 0;
}
function $vb(t, e, n) {
  let i = qU.TerminalCommand;
  return "uri" in n ? (n.uri = st.revive(n.uri), i = qU.Opener) : "id" in n && (i = qU.VscodeCommand), {
    id: t,
    type: i,
    source: e,
    ...n
  };
}
E(), qt(), E(), qt();
var Q7c;
(t => {
  function e(n, i = 0, r, s) {
    let o, a, l, c;
    const u = () => {
        l = void 0, p();
      },
      d = () => {
        c = void 0, p();
      },
      h = () => {
        l !== void 0 && (clearTimeout(l), l = void 0), c !== void 0 && (clearTimeout(c), c = void 0);
      },
      p = () => {
        if (!a || a.length === 0) {
          h();
          return;
        }
        const g = a;
        a = void 0, h(), f.fire(g);
      },
      f = new Ze({
        onWillAddFirstListener() {
          o = n(g => {
            a ? a.push(g) : (a = [g], c = setTimeout(d, r)), clearTimeout(l), l = setTimeout(u, i);
          });
        },
        onWillRemoveListener() {
          a && a.length > 0 && p();
        },
        onDidRemoveLastListener() {
          a = void 0, h(), o.dispose();
        }
      });
    return s?.add(f), f.event;
  }
  t.accumulateWithPeriodFlush = e;
})(Q7c || (Q7c = {})), Ve(), Sn(), xv(), ao();
var Hvb = class extends at {
  constructor(t, e, n) {
    super(), this._terminalService = e, this._instanceDataListeners = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostTerminalShellIntegration);
    for (const c of this._terminalService.instances) c.capabilities.get(2) && this._enableShellIntegration(c);
    const i = this._store.add(this._terminalService.createOnInstanceEvent(c => sn.map(sn.filter(c.capabilities.onDidAddCapabilityType, u => u === 2), () => c))).event;
    this._store.add(i(c => this._enableShellIntegration(c)));
    const r = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(0, c => c.onDidChangeCwd));
    this._store.add(r.event(c => {
      this._proxy.$cwdChange(c.instance.instanceId, this._convertCwdToUri(c.data));
    }));
    const s = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(5, c => c.onDidChangeEnv));
    this._store.add(s.event(c => {
      if (c.data.value && typeof c.data.value == "object") {
        const u = c.data.value,
          d = Object.keys(u),
          h = Object.values(u);
        this._proxy.$shellEnvChange(c.instance.instanceId, d, h, c.data.isTrusted);
      }
    }));
    const o = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(2, c => c.onCommandExecuted));
    let a;
    this._store.add(o.event(c => {
      if (c.data === a) return;
      a = c.data;
      const u = c.instance.instanceId;
      this._proxy.$shellExecutionStart(u, c.data.command, Wvb(c.data), c.data.isTrusted, this._convertCwdToUri(c.data.cwd)), this._instanceDataListeners.deleteAndDispose(u);
      const d = new Pt(),
        h = Q7c.accumulateWithPeriodFlush(c.instance.onData, 50, 250, d)(p => {
          const f = p.join(""),
            g = c.instance.xterm?.raw,
            _ = g?.cols || 80,
            b = g?.options.scrollback || 1e3,
            y = Math.min(b * _, 10 * _ * 24);
          if (f.length > y) {
            const k = f.substring(0, y) + `
[... ${f.length - y} bytes truncated to respect terminal scrollback settings ...]
`;
            this._proxy.$shellExecutionData(u, k);
          } else this._proxy.$shellExecutionData(u, f);
        });
      this._instanceDataListeners.set(u, bS(h, d));
    }));
    const l = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(2, c => c.onCommandFinished));
    this._store.add(l.event(c => {
      a = void 0;
      const u = c.instance.instanceId;
      this._instanceDataListeners.deleteAndDispose(u), this._proxy.$shellExecutionEnd(u, c.data.command, Wvb(c.data), c.data.isTrusted, c.data.exitCode);
    })), this._store.add(this._terminalService.onDidDisposeInstance(c => {
      this._instanceDataListeners.deleteAndDispose(c.instanceId), this._proxy.$closeTerminal(c.instanceId);
    }));
  }
  $executeCommand(t, e) {
    this._terminalService.getInstanceFromId(t)?.runCommand(e, !0);
  }
  _convertCwdToUri(t) {
    return t ? st.file(t) : void 0;
  }
  _enableShellIntegration(t) {
    this._proxy.$shellIntegrationChange(t.instanceId);
    const e = t.capabilities.get(0);
    e && this._proxy.$cwdChange(t.instanceId, this._convertCwdToUri(e.getCwd()));
  }
};
Hvb = Ae([Uv(hg.MainThreadTerminalShellIntegration), F(1, uy), F(2, cs)], Hvb);
function Wvb(t) {
  switch (t.commandLineConfidence) {
    case "high":
      return Izs.High;
    case "medium":
      return Izs.Medium;
    case "low":
    default:
      return Izs.Low;
  }
}
E(), jl();
var Gvb = class {
  constructor(t, e) {
    this._themeService = e, this._proxy = t.getProxy(kb.ExtHostTheming), this._themeChangeListener = this._themeService.onDidColorThemeChange(n => {
      this._proxy.$onColorThemeChange(this._themeService.getColorTheme().type);
    }), this._proxy.$onColorThemeChange(this._themeService.getColorTheme().type);
  }
  dispose() {
    this._themeChangeListener.dispose();
  }
};
Gvb = Ae([Uv(hg.MainThreadTheming), F(1, Ul)], Gvb), E(), Ve(), dk(), ho(), Gs(), Eo(), To(), id(), Xi(), Ynt(), YT();
var qvb = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.viewsService = e, this.notificationService = n, this.extensionService = i, this.logService = r, this._dataProviders = this._register(new ua()), this._dndControllers = new Map(), this._proxy = t.getProxy(kb.ExtHostTreeViews);
  }
  async $registerTreeViewDataProvider(t, e) {
    this.logService.trace("MainThreadTreeViews#$registerTreeViewDataProvider", t, e), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      const n = new xwE(t, this._proxy, this.notificationService),
        i = new Pt();
      this._dataProviders.set(t, {
        dataProvider: n,
        dispose: () => i.dispose()
      });
      const r = e.hasHandleDrag || e.hasHandleDrop ? new IwE(t, e.dropMimeTypes, e.dragMimeTypes, e.hasHandleDrag, this._proxy) : void 0,
        s = this.getTreeView(t);
      s ? (s.showCollapseAllAction = e.showCollapseAll, s.canSelectMany = e.canSelectMany, s.manuallyManageCheckboxes = e.manuallyManageCheckboxes, s.dragAndDropController = r, r && this._dndControllers.set(t, r), s.dataProvider = n, this.registerListeners(t, s, i), this._proxy.$setVisible(t, s.visible)) : this.notificationService.error("No view is registered with id: " + t);
    });
  }
  $reveal(t, e, n) {
    return this.logService.trace("MainThreadTreeViews#$reveal", t, e?.item, e?.parentChain, n), this.viewsService.openView(t, n.focus).then(() => {
      const i = this.getTreeView(t);
      if (i && e) return this.reveal(i, this._dataProviders.get(t).dataProvider, e.item, e.parentChain, n);
    });
  }
  $refresh(t, e) {
    this.logService.trace("MainThreadTreeViews#$refresh", t, e);
    const n = this.getTreeView(t),
      i = this._dataProviders.get(t);
    if (n && i) {
      const r = i.dataProvider.getItemsToRefresh(e);
      return n.refresh(r.items.length ? r.items : void 0, r.checkboxes.length ? r.checkboxes : void 0);
    }
    return Promise.resolve();
  }
  $setMessage(t, e) {
    this.logService.trace("MainThreadTreeViews#$setMessage", t, e.toString());
    const n = this.getTreeView(t);
    n && (n.message = e);
  }
  $setTitle(t, e, n) {
    this.logService.trace("MainThreadTreeViews#$setTitle", t, e, n);
    const i = this.getTreeView(t);
    i && (i.title = e, i.description = n);
  }
  $setBadge(t, e) {
    this.logService.trace("MainThreadTreeViews#$setBadge", t, e?.value, e?.tooltip);
    const n = this.getTreeView(t);
    n && (n.badge = e);
  }
  $resolveDropFileData(t, e, n) {
    const i = this._dndControllers.get(t);
    if (!i) throw new Error("Unknown tree");
    return i.resolveDropFileData(e, n);
  }
  async $disposeTree(t) {
    const e = this.getTreeView(t);
    e && (e.dataProvider = void 0), this._dataProviders.deleteAndDispose(t);
  }
  async reveal(t, e, n, i, r) {
    r = r || {
      select: !1,
      focus: !1
    };
    const s = G0(r.select) ? !1 : r.select,
      o = G0(r.focus) ? !1 : r.focus;
    let a = Math.min(ZR(r.expand) ? r.expand : r.expand === !0 ? 1 : 0, 3);
    e.isEmpty() && (await t.refresh());
    for (const c of i) {
      const u = e.getItem(c.handle);
      u && (await t.expand(u));
    }
    const l = e.getItem(n.handle);
    if (l) {
      await t.reveal(l), s && t.setSelection([l]), o === !1 ? t.setFocus() : o && t.setFocus(l);
      let c = [l];
      for (; c.length > 0 && a > 0; a--) await t.expand(c), c = c.reduce((u, d) => {
        const h = e.getItem(d.handle);
        return h && h.children && h.children.length && u.push(...h.children), u;
      }, []);
    }
  }
  registerListeners(t, e, n) {
    n.add(e.onDidExpandItem(i => this._proxy.$setExpanded(t, i.handle, !0))), n.add(e.onDidCollapseItem(i => this._proxy.$setExpanded(t, i.handle, !1))), n.add(e.onDidChangeSelectionAndFocus(i => this._proxy.$setSelectionAndFocus(t, i.selection.map(({
      handle: r
    }) => r), i.focus.handle))), n.add(e.onDidChangeVisibility(i => this._proxy.$setVisible(t, i))), n.add(e.onDidChangeCheckboxState(i => {
      this._proxy.$changeCheckboxState(t, i.map(r => ({
        treeItemHandle: r.handle,
        newState: r.checkbox?.isChecked ?? !1
      })));
    }));
  }
  getTreeView(t) {
    const e = Ui.as(uC.ViewsRegistry).getView(t);
    return e ? e.treeView : null;
  }
  dispose() {
    for (const t of this._dataProviders) {
      const e = this.getTreeView(t[0]);
      e && (e.dataProvider = void 0);
    }
    this._dataProviders.dispose(), this._dndControllers.clear(), super.dispose();
  }
};
qvb = Ae([Uv(hg.MainThreadTreeViews), F(1, bb), F(2, $r), F(3, nd), F(4, Ni)], qvb);
var IwE = class {
    constructor(t, e, n, i, r) {
      this.treeViewId = t, this.dropMimeTypes = e, this.dragMimeTypes = n, this.hasWillDrop = i, this._proxy = r, this.dataTransfersCache = new B7c();
    }
    async handleDrop(t, e, n, i, r, s) {
      const o = this.dataTransfersCache.add(t);
      try {
        const a = await pUn.fromList(t);
        return n.isCancellationRequested ? void 0 : await this._proxy.$handleDrop(this.treeViewId, o.id, a, e?.handle, n, i, r, s);
      } finally {
        o.dispose();
      }
    }
    async handleDrag(t, e, n) {
      if (!this.hasWillDrop) return;
      const i = await this._proxy.$handleDrag(this.treeViewId, t, e, n);
      if (!i) return;
      const r = new Mbn();
      return i.items.forEach(([s, o]) => {
        r.replace(s, zci(o.asString));
      }), r;
    }
    resolveDropFileData(t, e) {
      return this.dataTransfersCache.resolveFileData(t, e);
    }
  },
  xwE = class {
    constructor(t, e, n) {
      this.treeViewId = t, this._proxy = e, this.notificationService = n, this.itemsMap = new Map(), this.hasResolve = this._proxy.$hasResolve(this.treeViewId);
    }
    async getChildren(t) {
      return (await this.getChildrenBatch(t ? [t] : void 0))?.[0];
    }
    getChildrenBatch(t) {
      return t || this.itemsMap.clear(), this._proxy.$getChildren(this.treeViewId, t ? t.map(e => e.handle) : void 0).then(e => {
        const n = this.convertTransferChildren(t ?? [], e);
        return this.postGetChildren(n);
      }, e => (Oof.is(e) || this.notificationService.error(e), []));
    }
    convertTransferChildren(t, e) {
      const n = Array(t.length);
      if (e) for (const i of e) {
        const r = i[0];
        n[r] = i.slice(1);
      }
      return n;
    }
    getItemsToRefresh(t) {
      const e = [],
        n = [];
      if (t) for (const i of Object.keys(t)) {
        const r = this.getItem(i);
        if (r) {
          const s = t[i];
          if (r.checkbox?.isChecked !== s.checkbox?.isChecked && n.push(r), this.updateTreeItem(r, s), i === s.handle) e.push(r);else {
            this.itemsMap.delete(i), this.itemsMap.set(r.handle, r);
            const o = s.parentHandle ? this.itemsMap.get(s.parentHandle) : null;
            o && e.push(o);
          }
        }
      }
      return {
        items: e,
        checkboxes: n
      };
    }
    getItem(t) {
      return this.itemsMap.get(t);
    }
    isEmpty() {
      return this.itemsMap.size === 0;
    }
    async postGetChildren(t) {
      if (t === void 0) return;
      const e = [],
        n = await this.hasResolve;
      if (t) for (const i of t) {
        const r = [];
        if (e.push(r), !!i) for (const s of i) {
          const o = new oAn(s, n ? a => this._proxy.$resolve(this.treeViewId, s.handle, a) : void 0);
          this.itemsMap.set(s.handle, o), r.push(o);
        }
      }
      return e;
    }
    updateTreeItem(t, e) {
      if (e.children = e.children ? e.children : void 0, t) {
        const n = Tk([...Object.keys(t instanceof oAn ? t.asTreeItem() : t), ...Object.keys(e)]);
        for (const i of n) t[i] = e[i];
        t instanceof oAn && t.resetResolve();
      }
    }
  };
E(), Ve(), E(), kt();
var Krn = Qn("downloadService");
Sn();
var zvb = class extends at {
  constructor(t, e) {
    super(), this.downloadService = e;
  }
  $download(t, e) {
    return this.downloadService.download(st.revive(t), st.revive(e));
  }
};
zvb = Ae([Uv(hg.MainThreadDownloadService), F(1, Krn)], zvb), E(), EPe(), Ve(), E(), Lt(), Ve(), za(), Sn(), ur(), _d(), kt(), er(), EPe(), bd(), id(), M0(), Un(), sa(), ss(), Gu(), A_(), au(), qn(), Ns(), ds(), bi(), Gs(), Rk(), wr(), _a(), Ng();
var AwE = 300 * 1e3,
  RwE = 30 * 1e3,
  Z7c = "extensionUrlHandler.urlToHandle",
  PwE = "extensions.confirmedUriHandlerExtensionIds",
  Vvb = "extensionUrlHandler.confirmedExtensions",
  FVs = "anysphere.cursor-mcp",
  MwE = Ge.object({
    id: Ge.string(),
    owner: Ge.object({
      workspaceId: Ge.string()
    }),
    surface: Ge.enum(["mcp_process", "exthost"]).optional().catch(void 0)
  });
function Kvb(t) {
  return /^[a-z0-9][a-z0-9\-]*\.[a-z0-9][a-z0-9\-]*$/i.test(t);
}