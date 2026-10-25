var R6b = class {
  constructor(e) {
    this._callback = e, this._terminalBufferMap = new Map();
  }
  dispose() {
    for (const e of this._terminalBufferMap.values()) e.dispose();
  }
  startBuffering(e, t, n = 5) {
    const i = t(r => {
      const s = typeof r == "string" ? r : r.data;
      let o = this._terminalBufferMap.get(e);
      if (o) {
        o.data.push(s);
        return;
      }
      const a = nl(() => this.flushBuffer(e), n);
      o = {
        data: [s],
        timeout: a,
        dispose: () => {
          a.dispose(), this.flushBuffer(e), i.dispose();
        }
      }, this._terminalBufferMap.set(e, o);
    });
    return i;
  }
  stopBuffering(e) {
    this._terminalBufferMap.get(e)?.dispose();
  }
  flushBuffer(e) {
    const t = this._terminalBufferMap.get(e);
    t && (this._terminalBufferMap.delete(e), t.timeout.dispose(), this._callback(e, t.data.join("")));
  }
};
rg(), I(), Ct(), we(), rg();
var y_r = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instanceId = e, this._cols = t, this._rows = n, this._terminalService = i, this.id = 0, this.shouldPersist = !1, this._onProcessData = this._register(new be()), this.onProcessData = this._onProcessData.event, this._onProcessReady = this._register(new be()), this._onStart = this._register(new be()), this.onStart = this._onStart.event, this._onInput = this._register(new be()), this.onInput = this._onInput.event, this._onBinary = this._register(new be()), this.onBinary = this._onBinary.event, this._onResize = this._register(new be()), this.onResize = this._onResize.event, this._onAcknowledgeDataEvent = this._register(new be()), this.onAcknowledgeDataEvent = this._onAcknowledgeDataEvent.event, this._onShutdown = this._register(new be()), this.onShutdown = this._onShutdown.event, this._onRequestInitialCwd = this._register(new be()), this.onRequestInitialCwd = this._onRequestInitialCwd.event, this._onRequestCwd = this._register(new be()), this.onRequestCwd = this._onRequestCwd.event, this._onDidChangeProperty = this._register(new be()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new be()), this.onProcessExit = this._onProcessExit.event, this._pendingInitialCwdRequests = [], this._pendingCwdRequests = [];
  }
  get onProcessReady() {
    return this._onProcessReady.event;
  }
  emitData(e) {
    this._onProcessData.fire(e);
  }
  emitTitle(e) {
    this._onDidChangeProperty.fire({
      type: "title",
      value: e
    });
  }
  emitReady(e, t) {
    this._onProcessReady.fire({
      pid: e,
      cwd: t,
      windowsPty: void 0
    });
  }
  emitProcessProperty({
    type: e,
    value: t
  }) {
    switch (e) {
      case "cwd":
        this.emitCwd(t);
        break;
      case "initialCwd":
        this.emitInitialCwd(t);
        break;
      case "title":
        this.emitTitle(t);
        break;
      case "overrideDimensions":
        this.emitOverrideDimensions(t);
        break;
      case "resolvedShellLaunchConfig":
        this.emitResolvedShellLaunchConfig(t);
        break;
    }
  }
  emitExit(e) {
    this._onProcessExit.fire(e), this.dispose();
  }
  emitOverrideDimensions(e) {
    this._onDidChangeProperty.fire({
      type: "overrideDimensions",
      value: e
    });
  }
  emitResolvedShellLaunchConfig(e) {
    this._onDidChangeProperty.fire({
      type: "resolvedShellLaunchConfig",
      value: e
    });
  }
  emitInitialCwd(e) {
    for (; this._pendingInitialCwdRequests.length > 0;) this._pendingInitialCwdRequests.pop()(e);
  }
  emitCwd(e) {
    for (; this._pendingCwdRequests.length > 0;) this._pendingCwdRequests.pop()(e);
  }
  async start() {
    return this._terminalService.requestStartExtensionTerminal(this, this._cols, this._rows);
  }
  shutdown(e) {
    this._onShutdown.fire(e);
  }
  input(e) {
    this._onInput.fire(e);
  }
  sendSignal(e) {}
  resize(e, t) {
    this._onResize.fire({
      cols: e,
      rows: t
    });
  }
  clearBuffer() {}
  acknowledgeDataEvent(e) {
    this._onAcknowledgeDataEvent.fire(e);
  }
  async setUnicodeVersion(e) {}
  async processBinary(e) {
    this._onBinary.fire(e);
  }
  getInitialCwd() {
    return new Promise(e => {
      this._onRequestInitialCwd.fire(), this._pendingInitialCwdRequests.push(e);
    });
  }
  getCwd() {
    return new Promise(e => {
      this._onRequestCwd.fire(), this._pendingCwdRequests.push(e);
    });
  }
  async refreshProperty(e) {}
  async updateProperty(e, t) {}
};
y_r = re([C(3, Af)], y_r), z8n(), j8n(), fT(), Mp(), qn(), gn(), I(), nt();
var EQo = vn("terminalLinkProviderService");
I(), nt();
var IQo = vn("terminalQuickFixService"),
  AB = (e => (e[e.TerminalCommand = 0] = "TerminalCommand", e[e.Opener = 1] = "Opener", e[e.Port = 2] = "Port", e[e.VscodeCommand = 3] = "VscodeCommand", e))(AB || {});
I(), we(), ga(), Qt(), Sn(), Wi(), nt(), I(), ga(), qn(), I(), Ky();
var M6b = class {
    constructor(e) {
      this.completion = e, this.score = LV.Default, this.isInvalid = !1, this.textLabel = typeof e.label == "string" ? e.label : e.label?.label, this.labelLow = this.textLabel.toLowerCase();
    }
  },
  _m = (e => (e[e.File = 0] = "File", e[e.Folder = 1] = "Folder", e[e.Method = 2] = "Method", e[e.Alias = 3] = "Alias", e[e.Argument = 4] = "Argument", e[e.Option = 5] = "Option", e[e.OptionValue = 6] = "OptionValue", e[e.Flag = 7] = "Flag", e[e.InlineSuggestion = 100] = "InlineSuggestion", e[e.InlineSuggestionAlwaysOnTop = 101] = "InlineSuggestionAlwaysOnTop", e))(_m || {}),
  xQo = class extends M6b {
    constructor(e) {
      if (super(e), this.completion = e, this.underscorePenalty = 0, this.fileExtLow = "", this.labelLowExcludeFileExt = this.labelLow, this.labelLowNormalizedPath = this.labelLow, I5p(e)) {
        Ho && (this.labelLow = this.labelLow.replaceAll("/", "\\"));
        const t = this.labelLow.lastIndexOf(".");
        t > 0 && (this.labelLowExcludeFileExt = this.labelLow.substring(0, t), this.fileExtLow = this.labelLow.substring(t + 1));
      }
      (I5p(e) || e.kind === 1) && (Ho && (this.labelLowNormalizedPath = this.labelLow.replaceAll("\\", "/")), e.kind === 1 && (this.labelLowNormalizedPath = this.labelLowNormalizedPath.replace(/\/$/, "")), this.underscorePenalty = du(this.labelLowNormalizedPath).startsWith("_") ? 1 : 0);
    }
  };
function I5p(e) {
  return !!(e.kind === 0 || e.isFileOverride);
}
PW(), gn();
var S_r = vn("terminalCompletionService"),
  AQo = class extends Ee {
    constructor(e, t) {
      super(), this._configurationService = e, this._fileService = t, this._providers = new Map(), this._processEnv = oR;
    }
    get providers() {
      return this._providersGenerator();
    }
    *_providersGenerator() {
      for (const e of this._providers.values()) for (const t of e.values()) yield t;
    }
    set processEnv(e) {
      this._processEnv = e;
    }
    registerTerminalCompletionProvider(e, t, n, ...i) {
      let r = this._providers.get(e);
      return r || (r = new Map(), this._providers.set(e, r)), n.triggerCharacters = i, n.id = t, r.set(t, n), en(() => {
        const s = this._providers.get(e);
        s && (s.delete(t), s.size === 0 && this._providers.delete(e));
      });
    }
    async provideCompletions(e, t, n, i, r, s, o, a) {
      if (!this._providers || !this._providers.values || t < 0) return;
      let c;
      if (o) {
        const u = [];
        for (const h of this.providers) if (h.triggerCharacters) {
          for (const p of h.triggerCharacters) if (e.substring(0, t)?.endsWith(p)) {
            u.push(h);
            break;
          }
        }
        c = u;
      } else c = [...this._providers.values()].flatMap(u => [...u.values()]);
      if (a) return c = c.filter(u => u.isBuiltin), this._collectCompletions(c, i, e, t, n, r, s);
      const l = this._configurationService.getValue("terminal.integrated.suggest.providers");
      if (c = c.filter(u => {
        const h = u.id;
        return h && h in l && l[h] !== !1;
      }), !!c.length) return this._collectCompletions(c, i, e, t, n, r, s);
    }
    async _collectCompletions(e, t, n, i, r, s, o) {
      const a = e.map(async l => {
        if (l.shellTypes && !l.shellTypes.includes(t)) return;
        const u = await Promise.race([l.provideCompletions(n, i, r, o), $l(5e3)]);
        if (!u) return;
        const h = Array.isArray(u) ? u : u.items ?? [];
        if (t === "pwsh") for (const p of h) p.isFileOverride ??= p.kind === _m.Method && p.replacementIndex === 0;
        if (l.isBuiltin) for (const p of h) p.provider = l.id;
        if (Array.isArray(u)) return h;
        if (u.resourceRequestConfig) {
          const p = await this.resolveResources(u.resourceRequestConfig, n, i, l.id, s);
          p && h.push(...p);
        }
        return h;
      });
      return (await Promise.all(a)).filter(l => !!l).flat();
    }
    async resolveResources(e, t, n, i, r) {
      const s = e.pathSeparator === "\\";
      s && (t = t.replaceAll(/[\\/]/g, e.pathSeparator));
      const o = (e.foldersRequested || e.filesRequested) ?? !1,
        a = e.filesRequested ?? !1,
        c = e.fileExtensions ?? void 0,
        l = Ae.revive(e.cwd);
      if (!l || !o && !a) return;
      const u = [],
        h = t.substring(0, n),
        p = h.endsWith(" ") ? "" : h.split(/(?<!\\) /).at(-1) ?? "";
      let g;
      if (s) {
        let A = -1;
        for (let M = p.length - 1; M >= 0; M--) if (p[M] === "\\" && (M === p.length - 1 || p[M + 1] !== " ")) {
          A = M;
          break;
        }
        g = Math.max(A, p.lastIndexOf("/"));
      } else g = p.lastIndexOf(e.pathSeparator);
      let f = g === -1 ? "" : p.slice(0, g + 1);
      s && (f = f.replaceAll("/", "\\"));
      let v;
      const b = !!f.match(/^\.\.?[\\\/]/),
        y = !!f.match(/^~[\\\/]?/),
        w = s ? /^[a-zA-Z]:[\\\/]/.test(p) : p.startsWith(e.pathSeparator),
        E = y ? "tilde" : w ? "absolute" : "relative";
      switch (E) {
        case "tilde":
          {
            const A = this._getHomeDir(s, r);
            A && (v = Ae.joinPath(Ae.file(A), f.slice(1).replaceAll("\\ ", " "))), v || p.match(/^~[\\\/]$/) && (v = s ? "Home directory" : "$HOME");
            break;
          }
        case "absolute":
          {
            v = Ae.file(f.replaceAll("\\ ", " "));
            break;
          }
        case "relative":
          {
            v = l;
            break;
          }
      }
      if (!v) return;
      if (typeof v == "string") return u.push({
        label: f,
        provider: i,
        kind: _m.Folder,
        detail: v,
        replacementIndex: n - p.length,
        replacementLength: p.length
      }), u;
      const x = await this._fileService.resolve(v, {
        resolveSingleChildDescendants: !0
      });
      if (x?.children) {
        if (o) {
          let A;
          switch (E) {
            case "tilde":
              {
                A = f;
                break;
              }
            case "absolute":
              {
                A = f;
                break;
              }
            case "relative":
              {
                A = ".", f.length > 0 && (A = RQo(f, e, b));
                break;
              }
          }
          u.push({
            label: A,
            provider: i,
            kind: _m.Folder,
            detail: _Jt(v, e.pathSeparator, _m.Folder),
            replacementIndex: n - p.length,
            replacementLength: p.length
          });
        }
        for (const A of x.children) {
          let M;
          if (o && A.isDirectory ? M = _m.Folder : a && A.isFile && (M = _m.File), M === void 0) continue;
          let D = f;
          if (D.length > 0 && !D.endsWith(e.pathSeparator) && (D += e.pathSeparator), D += A.name, E === "relative" && (D = RQo(D, e, b)), A.isDirectory && !D.endsWith(e.pathSeparator) && (D += e.pathSeparator), A.isFile && c) {
            const L = A.name.split(".").length > 1 ? A.name.split(".").at(-1) : void 0;
            if (L && !c.includes(L)) continue;
          }
          u.push({
            label: D,
            provider: i,
            kind: M,
            detail: _Jt(A.resource, e.pathSeparator, M),
            replacementIndex: n - p.length,
            replacementLength: p.length
          });
        }
        if (E === "relative" && o && t.startsWith("cd ")) {
          const A = this._configurationService.getValue("terminal.integrated.suggest.cdPath");
          if (A === "absolute" || A === "relative") {
            const M = this._getEnvVar("CDPATH", r);
            if (M) {
              const D = M.split(s ? ";" : ":");
              for (const L of D) try {
                const O = await this._fileService.resolve(Ae.file(L), {
                  resolveSingleChildDescendants: !0
                });
                if (O?.children) for (const F of O.children) {
                  if (!F.isDirectory) continue;
                  const H = A === "relative",
                    B = _m.Folder,
                    G = H ? du(F.resource.fsPath) : _Jt(F.resource, e.pathSeparator, B),
                    j = H ? `CDPATH ${_Jt(F.resource, e.pathSeparator, B)}` : "CDPATH";
                  u.push({
                    label: G,
                    provider: i,
                    kind: B,
                    detail: j,
                    replacementIndex: n - p.length,
                    replacementLength: p.length
                  });
                }
              } catch {}
            }
          }
        }
        if (E === "relative" && o) {
          let A = `..${e.pathSeparator}`;
          f.length > 0 && (A = RQo(f + A, e, b));
          const M = Ae.joinPath(l, ".." + e.pathSeparator);
          u.push({
            label: A,
            provider: i,
            kind: _m.Folder,
            detail: _Jt(M, e.pathSeparator, _m.Folder),
            replacementIndex: n - p.length,
            replacementLength: p.length
          });
        }
        if (E === "relative" && !f.match(/[\\\/]/)) {
          let A;
          const M = this._getHomeDir(s, r);
          M && (A = Ae.joinPath(Ae.file(M), f.slice(1).replaceAll("\\ ", " "))), A || (A = s ? "Home directory" : "$HOME"), u.push({
            label: "~",
            provider: i,
            kind: _m.Folder,
            detail: typeof A == "string" ? A : _Jt(A, e.pathSeparator, _m.Folder),
            replacementIndex: n - p.length,
            replacementLength: p.length
          });
        }
        return u;
      }
    }
    _getEnvVar(e, t) {
      const n = t.get(5)?.env?.value;
      return n ? n[e] : this._processEnv[e];
    }
    _getHomeDir(e, t) {
      return e ? this._getEnvVar("USERPROFILE", t) : this._getEnvVar("HOME", t);
    }
  };
AQo = re([C(0, qt), C(1, Mi)], AQo);
function _Jt(e, t, n) {
  let i = e.fsPath;
  return n === _m.Folder && !i.endsWith(t) && (i += t), t === "\\" && i.match(/^[a-zA-Z]:\\/) && (i = `${i[0].toUpperCase()}:${i.slice(2)}`), i;
}
function RQo(e, t, n) {
  return n ? e : `.${t.pathSeparator}${e}`;
}
var x5p = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    this._extHostContext = e, this._terminalService = t, this._terminalLinkProviderService = n, this._terminalQuickFixService = i, this._instantiationService = r, this._environmentVariableService = s, this._logService = o, this._terminalProfileResolverService = a, this._terminalGroupService = l, this._terminalEditorService = u, this._terminalProfileService = h, this._terminalCompletionService = p, this._store = new We(), this._extHostTerminals = new Map(), this._terminalProcessProxies = this._store.add(new fo()), this._profileProviders = new fo(), this._completionProviders = new fo(), this._quickFixProviders = new fo(), this._dataEventTracker = this._store.add(new on()), this._sendCommandEventListener = this._store.add(new on()), this._linkProvider = this._store.add(new on()), this._os = dp, this._proxy = e.getProxy(og.ExtHostTerminalService), this._store.add(t.onDidCreateInstance(f => {
      this._onTerminalOpened(f), this._onInstanceDimensionsChanged(f);
    })), this._store.add(t.onDidDisposeInstance(f => this._onTerminalDisposed(f))), this._store.add(t.onAnyInstanceProcessIdReady(f => this._onTerminalProcessIdReady(f))), this._store.add(t.onDidChangeInstanceDimensions(f => this._onInstanceDimensionsChanged(f))), this._store.add(t.onAnyInstanceMaximumDimensionsChange(f => this._onInstanceMaximumDimensionsChanged(f))), this._store.add(t.onDidRequestStartExtensionTerminal(f => this._onRequestStartExtensionTerminal(f))), this._store.add(t.onDidChangeActiveInstance(f => this._onActiveTerminalChanged(f ? f.instanceId : null))), this._store.add(t.onAnyInstanceTitleChange(f => f && this._onTitleChanged(f.instanceId, f.title))), this._store.add(t.onAnyInstanceDataInput(f => this._proxy.$acceptTerminalInteraction(f.instanceId))), this._store.add(t.onAnyInstanceSelectionChange(f => this._proxy.$acceptTerminalSelection(f.instanceId, f.selection))), this._store.add(t.onAnyInstanceShellTypeChanged(f => this._onShellTypeChanged(f.instanceId)));
    for (const f of this._terminalService.instances) this._onTerminalOpened(f), f.processReady.then(() => this._onTerminalProcessIdReady(f)), f.shellType && this._proxy.$acceptTerminalShellType(f.instanceId, f.shellType);
    const g = this._terminalService.activeInstance;
    if (g && this._proxy.$acceptActiveTerminalChanged(g.instanceId), this._environmentVariableService.collections.size > 0) {
      const v = [...this._environmentVariableService.collections.entries()].map(b => [b[0], pdr(b[1].map)]);
      this._proxy.$initEnvironmentVariableCollections(v);
    }
    c.getEnvironment().then(async f => {
      this._os = f?.os || dp, this._updateDefaultProfile();
    }), this._store.add(this._terminalProfileService.onDidChangeAvailableProfiles(() => this._updateDefaultProfile()));
  }
  dispose() {
    this._store.dispose(), this._profileProviders.dispose(), this._completionProviders.dispose(), this._quickFixProviders.dispose();
  }
  async _updateDefaultProfile() {
    const e = this._extHostContext.remoteAuthority ?? void 0,
      t = this._terminalProfileResolverService.getDefaultProfile({
        remoteAuthority: e,
        os: this._os
      }),
      n = this._terminalProfileResolverService.getDefaultProfile({
        remoteAuthority: e,
        os: this._os,
        allowAutomationShell: !0
      });
    this._proxy.$acceptDefaultProfile(...(await Promise.all([t, n])));
  }
  async _getTerminalInstance(e) {
    return typeof e == "string" ? this._extHostTerminals.get(e) : this._terminalService.getInstanceFromId(e);
  }
  async $createTerminal(e, t) {
    const n = {
        name: t.name,
        executable: t.shellPath,
        args: t.shellArgs,
        cwd: typeof t.cwd == "string" ? t.cwd : Ae.revive(t.cwd),
        icon: t.icon,
        color: t.color,
        initialText: t.initialText,
        waitOnExit: t.waitOnExit,
        ignoreConfigurationCwd: !0,
        env: t.env,
        strictEnv: t.strictEnv,
        hideFromUser: t.hideFromUser,
        customPtyImplementation: t.isExtensionCustomPtyTerminal ? (o, a, c) => new y_r(o, a, c, this._terminalService) : void 0,
        extHostTerminalId: e,
        forceShellIntegration: t.forceShellIntegration,
        isFeatureTerminal: t.isFeatureTerminal,
        isExtensionOwnedTerminal: t.isExtensionOwnedTerminal,
        useShellEnvironment: t.useShellEnvironment,
        isTransient: t.isTransient,
        convertEol: t.convertEol,
        shellIntegrationNonce: t.shellIntegrationNonce,
        reconnectionProperties: t.metadata ? {
          ownerId: t.metadata?.conversationId || "cursor-agent-exec",
          data: t.metadata
        } : void 0
      },
      i = Lm.withAsyncBody(async o => {
        const a = await this._terminalService.createTerminal({
          config: n,
          location: await this._deserializeParentTerminal(t.location)
        });
        o(a);
      });
    this._extHostTerminals.set(e, i);
    const r = await i;
    if (r.isDisposed) {
      this._extHostTerminals.delete(e);
      return;
    }
    const s = this._store.add(r.onDisposed(() => {
      this._extHostTerminals.delete(e), this._store.delete(s);
    }));
  }
  async _deserializeParentTerminal(e) {
    if (typeof e == "object" && "parentTerminal" in e) {
      const t = await this._extHostTerminals.get(e.parentTerminal.toString());
      return t ? {
        parentTerminal: t
      } : void 0;
    }
    return e;
  }
  async $show(e, t) {
    const n = await this._getTerminalInstance(e);
    n && (this._terminalService.setActiveInstance(n), n.target === Mf.Editor ? await this._terminalEditorService.revealActiveEditor(t) : await this._terminalGroupService.showPanel(!t));
  }
  async $hide(e) {
    const t = await this._getTerminalInstance(e),
      n = this._terminalService.activeInstance;
    n && n.instanceId === t?.instanceId && n.target !== Mf.Editor && this._terminalGroupService.hidePanel();
  }
  async $dispose(e) {
    (await this._getTerminalInstance(e))?.dispose(rj.Extension);
  }
  async $sendText(e, t, n) {
    await (await this._getTerminalInstance(e))?.sendText(t, n);
  }
  $sendProcessExit(e, t) {
    this._terminalProcessProxies.get(e)?.proxy.emitExit(t);
  }
  $startSendingDataEvents() {
    if (!this._dataEventTracker.value) {
      this._dataEventTracker.value = this._instantiationService.createInstance(MQo, (e, t) => {
        this._onTerminalData(e, t);
      });
      for (const e of this._terminalService.instances) for (const t of e.initialDataEvents || []) this._onTerminalData(e.instanceId, t);
    }
  }
  $stopSendingDataEvents() {
    this._dataEventTracker.clear();
  }
  $startSendingCommandEvents() {
    if (this._sendCommandEventListener.value) return;
    const e = this._terminalService.createOnInstanceCapabilityEvent(2, n => n.onCommandFinished),
      t = e.event(n => {
        this._onDidExecuteCommand(n.instance.instanceId, {
          commandLine: n.data.command,
          cwd: n.data.cwd,
          exitCode: n.data.exitCode,
          output: n.data.getOutput()
        });
      });
    this._sendCommandEventListener.value = T_(e, t);
  }
  $stopSendingCommandEvents() {
    this._sendCommandEventListener.clear();
  }
  $startLinkProvider() {
    this._linkProvider.value = this._terminalLinkProviderService.registerLinkProvider(new D6b(this._proxy));
  }
  $stopLinkProvider() {
    this._linkProvider.clear();
  }
  $registerProcessSupport(e) {
    this._terminalService.registerProcessSupport(e);
  }
  $registerCompletionProvider(e, t, ...n) {
    this._completionProviders.set(e, this._terminalCompletionService.registerTerminalCompletionProvider(t, e, {
      id: e,
      provideCompletions: async (i, r, s, o) => {
        const a = await this._proxy.$provideTerminalCompletions(e, {
          commandLine: i,
          cursorPosition: r,
          allowFallbackCompletions: s
        }, o);
        return {
          items: a?.items.map(c => ({
            ...c,
            provider: e
          })),
          resourceRequestConfig: a?.resourceRequestConfig
        };
      }
    }, ...n));
  }
  $unregisterCompletionProvider(e) {
    this._completionProviders.deleteAndDispose(e);
  }
  $registerProfileProvider(e, t) {
    this._profileProviders.set(e, this._terminalProfileService.registerTerminalProfileProvider(t, e, {
      createContributedTerminalProfile: async n => this._proxy.$createContributedProfileTerminal(e, n)
    }));
  }
  $unregisterProfileProvider(e) {
    this._profileProviders.deleteAndDispose(e);
  }
  async $registerQuickFixProvider(e, t) {
    this._quickFixProviders.set(e, this._terminalQuickFixService.registerQuickFixProvider(e, {
      provideTerminalQuickFixes: async (n, i, r, s) => {
        if (s.isCancellationRequested) return;
        r.outputMatcher?.length && r.outputMatcher.length > 40 && (r.outputMatcher.length = 40, this._logService.warn("Cannot exceed output matcher length of 40"));
        const o = n.command.match(r.commandLineMatcher);
        if (!o || !i) return;
        const a = r.outputMatcher;
        let c;
        if (a && (c = P6b(i, a)), !c) return;
        const l = {
          commandLineMatch: o,
          outputMatch: c,
          commandLine: n.command
        };
        if (l) {
          const u = await this._proxy.$provideTerminalQuickFixes(e, l, s);
          if (u && Array.isArray(u)) return u.map(h => A5p(e, t, h));
          if (u) return A5p(e, t, u);
        }
      }
    }));
  }
  $unregisterQuickFixProvider(e) {
    this._quickFixProviders.deleteAndDispose(e);
  }
  _onActiveTerminalChanged(e) {
    this._proxy.$acceptActiveTerminalChanged(e);
  }
  _onTerminalData(e, t) {
    this._proxy.$acceptTerminalProcessData(e, t);
  }
  _onDidExecuteCommand(e, t) {
    this._proxy.$acceptDidExecuteCommand(e, t);
  }
  _onTitleChanged(e, t) {
    this._proxy.$acceptTerminalTitleChange(e, t);
  }
  _onShellTypeChanged(e) {
    const t = this._terminalService.getInstanceFromId(e);
    t && this._proxy.$acceptTerminalShellType(e, t.shellType);
  }
  _onTerminalDisposed(e) {
    this._proxy.$acceptTerminalClosed(e.instanceId, e.exitCode, e.exitReason ?? rj.Unknown), this._terminalProcessProxies.deleteAndDispose(e.instanceId);
  }
  _onTerminalOpened(e) {
    const t = e.shellLaunchConfig.extHostTerminalId,
      n = {
        name: e.shellLaunchConfig.name,
        executable: e.shellLaunchConfig.executable,
        args: e.shellLaunchConfig.args,
        cwd: e.shellLaunchConfig.cwd,
        env: e.shellLaunchConfig.env,
        hideFromUser: e.shellLaunchConfig.hideFromUser,
        tabActions: e.shellLaunchConfig.tabActions
      };
    this._proxy.$acceptTerminalOpened(e.instanceId, t, e.title, n);
  }
  _onTerminalProcessIdReady(e) {
    e.processId !== void 0 && this._proxy.$acceptTerminalProcessId(e.instanceId, e.processId);
  }
  _onInstanceDimensionsChanged(e) {
    this._proxy.$acceptTerminalDimensions(e.instanceId, e.cols, e.rows);
  }
  _onInstanceMaximumDimensionsChanged(e) {
    this._proxy.$acceptTerminalMaximumDimensions(e.instanceId, e.maxCols, e.maxRows);
  }
  _onRequestStartExtensionTerminal(e) {
    const t = e.proxy,
      n = new We();
    n.add(t), this._terminalProcessProxies.set(t.instanceId, {
      proxy: t,
      dispose: () => n.dispose()
    });
    const i = e.cols && e.rows ? {
      columns: e.cols,
      rows: e.rows
    } : void 0;
    this._proxy.$startExtensionTerminal(t.instanceId, i).then(e.callback), n.add(t.onInput(r => this._proxy.$acceptProcessInput(t.instanceId, r))), n.add(t.onShutdown(r => this._proxy.$acceptProcessShutdown(t.instanceId, r))), n.add(t.onRequestCwd(() => this._proxy.$acceptProcessRequestCwd(t.instanceId))), n.add(t.onRequestInitialCwd(() => this._proxy.$acceptProcessRequestInitialCwd(t.instanceId))), n.add(t.onAcknowledgeDataEvent(r => this._proxy.$acceptProcessAckDataEvent(t.instanceId, r)));
  }
  $sendProcessData(e, t) {
    this._terminalProcessProxies.get(e)?.proxy.emitData(t);
  }
  $sendProcessDataBuffer(e, t) {
    this._terminalProcessProxies.get(e)?.proxy.emitData(t.toString());
  }
  $sendProcessReady(e, t, n, i) {
    this._terminalProcessProxies.get(e)?.proxy.emitReady(t, n, i);
  }
  $sendProcessProperty(e, t) {
    t.type === "title" && this._terminalService.getInstanceFromId(e)?.rename(t.value), this._terminalProcessProxies.get(e)?.proxy.emitProcessProperty(t);
  }
  $setEnvironmentVariableCollection(e, t, n, i) {
    if (n) {
      const r = {
        persistent: t,
        map: Y4o(n),
        descriptionMap: X4o(i)
      };
      this._environmentVariableService.set(e, r);
    } else this._environmentVariableService.delete(e);
  }
};
x5p = re([Wg(zp.MainThreadTerminalService), C(1, Af), C(2, EQo), C(3, IQo), C(4, wt), C(5, eZt), C(6, Gn), C(7, lne), C(8, Jd), C(9, rP), C(10, a$e), C(11, Cye), C(12, S_r)], x5p);
var MQo = class extends Ee {
  constructor(e, t) {
    super(), this._callback = e, this._terminalService = t, this._instanceListeners = this._register(new fo()), this._register(this._bufferer = new R6b(this._callback));
    for (const n of this._terminalService.instances) this._registerInstance(n);
    this._register(this._terminalService.onDidCreateInstance(n => this._registerInstance(n))), this._register(this._terminalService.onDidDisposeInstance(n => {
      this._bufferer.stopBuffering(n.instanceId), this._instanceListeners.deleteAndDispose(n.instanceId);
    }));
  }
  _registerInstance(e) {
    this._instanceListeners.set(e.instanceId, this._bufferer.startBuffering(e.instanceId, e.onData));
  }
};
MQo = re([C(1, Af)], MQo);
var D6b = class {
  constructor(e) {
    this._proxy = e;
  }
  async provideLinks(e, t) {
    const n = this._proxy;
    return (await n.$provideLinks(e.instanceId, t)).map(r => ({
      id: r.id,
      startIndex: r.startIndex,
      length: r.length,
      label: r.label,
      activate: () => n.$activateLink(e.instanceId, r.id)
    }));
  }
};
function P6b(e, t) {
  const n = e.join(`
`).match(t.lineMatcher);
  return n ? {
    regexMatch: n,
    outputLines: e
  } : void 0;
}
function A5p(e, t, n) {
  let i = AB.TerminalCommand;
  return "uri" in n ? (n.uri = Ae.revive(n.uri), i = AB.Opener) : "id" in n && (i = AB.VscodeCommand), {
    id: e,
    type: i,
    source: t,
    ...n
  };
}
I(), Ct(), I(), Ct();
var DQo;
(e => {
  function t(n, i = 0, r, s) {
    let o, a, c, l;
    const u = () => {
        c = void 0, g();
      },
      h = () => {
        l = void 0, g();
      },
      p = () => {
        c !== void 0 && (clearTimeout(c), c = void 0), l !== void 0 && (clearTimeout(l), l = void 0);
      },
      g = () => {
        if (!a || a.length === 0) {
          p();
          return;
        }
        const v = a;
        a = void 0, p(), f.fire(v);
      },
      f = new be({
        onWillAddFirstListener() {
          o = n(v => {
            a ? a.push(v) : (a = [v], l = setTimeout(h, r)), clearTimeout(c), c = setTimeout(u, i);
          });
        },
        onWillRemoveListener() {
          a && a.length > 0 && g();
        },
        onDidRemoveLastListener() {
          a = void 0, p(), o.dispose();
        }
      });
    return s?.add(f), f.event;
  }
  e.accumulateWithPeriodFlush = t;
})(DQo || (DQo = {})), we(), Qt(), rg(), jr();
var R5p = class extends Ee {
  constructor(e, t, n) {
    super(), this._terminalService = t, this._instanceDataListeners = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostTerminalShellIntegration);
    for (const l of this._terminalService.instances) l.capabilities.get(2) && this._enableShellIntegration(l);
    const i = this._store.add(this._terminalService.createOnInstanceEvent(l => It.map(It.filter(l.capabilities.onDidAddCapabilityType, u => u === 2), () => l))).event;
    this._store.add(i(l => this._enableShellIntegration(l)));
    const r = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(0, l => l.onDidChangeCwd));
    this._store.add(r.event(l => {
      this._proxy.$cwdChange(l.instance.instanceId, this._convertCwdToUri(l.data));
    }));
    const s = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(5, l => l.onDidChangeEnv));
    this._store.add(s.event(l => {
      if (l.data.value && typeof l.data.value == "object") {
        const u = l.data.value,
          h = Object.keys(u),
          p = Object.values(u);
        this._proxy.$shellEnvChange(l.instance.instanceId, h, p, l.data.isTrusted);
      }
    }));
    const o = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(2, l => l.onCommandExecuted));
    let a;
    this._store.add(o.event(l => {
      if (l.data === a) return;
      a = l.data;
      const u = l.instance.instanceId;
      this._proxy.$shellExecutionStart(u, l.data.command, M5p(l.data), l.data.isTrusted, this._convertCwdToUri(l.data.cwd)), this._instanceDataListeners.deleteAndDispose(u);
      const h = new We(),
        p = DQo.accumulateWithPeriodFlush(l.instance.onData, 50, 250, h)(g => {
          const f = g.join(""),
            v = l.instance.xterm?.raw,
            b = v?.cols || 80,
            y = v?.options.scrollback || 1e3,
            w = Math.min(y * b, 10 * b * 24);
          if (f.length > w) {
            const x = f.substring(0, w) + `
[... ${f.length - w} bytes truncated to respect terminal scrollback settings ...]
`;
            this._proxy.$shellExecutionData(u, x);
          } else this._proxy.$shellExecutionData(u, f);
        });
      this._instanceDataListeners.set(u, T_(p, h));
    }));
    const c = this._store.add(this._terminalService.createOnInstanceCapabilityEvent(2, l => l.onCommandFinished));
    this._store.add(c.event(l => {
      a = void 0;
      const u = l.instance.instanceId;
      this._instanceDataListeners.deleteAndDispose(u), this._proxy.$shellExecutionEnd(u, l.data.command, M5p(l.data), l.data.isTrusted, l.data.exitCode);
    })), this._store.add(this._terminalService.onDidDisposeInstance(l => {
      this._instanceDataListeners.deleteAndDispose(l.instanceId), this._proxy.$closeTerminal(l.instanceId);
    }));
  }
  $executeCommand(e, t) {
    this._terminalService.getInstanceFromId(e)?.runCommand(t, !0);
  }
  _convertCwdToUri(e) {
    return e ? Ae.file(e) : void 0;
  }
  _enableShellIntegration(e) {
    this._proxy.$shellIntegrationChange(e.instanceId);
    const t = e.capabilities.get(0);
    t && this._proxy.$cwdChange(e.instanceId, this._convertCwdToUri(t.getCwd()));
  }
};
R5p = re([Wg(zp.MainThreadTerminalShellIntegration), C(1, Af), C(2, nr)], R5p);
function M5p(e) {
  switch (e.commandLineConfidence) {
    case "high":
      return pvr.High;
    case "medium":
      return pvr.Medium;
    case "low":
    default:
      return pvr.Low;
  }
}
I(), us();
var D5p = class {
  constructor(e, t) {
    this._themeService = t, this._proxy = e.getProxy(og.ExtHostTheming), this._themeChangeListener = this._themeService.onDidColorThemeChange(n => {
      this._proxy.$onColorThemeChange(this._themeService.getColorTheme().type);
    }), this._proxy.$onColorThemeChange(this._themeService.getColorTheme().type);
  }
  dispose() {
    this._themeChangeListener.dispose();
  }
};
D5p = re([Wg(zp.MainThreadTheming), C(1, Gr)], D5p), I(), we(), bd(), br(), tr(), Ir(), pr(), mc(), Xn(), Op();