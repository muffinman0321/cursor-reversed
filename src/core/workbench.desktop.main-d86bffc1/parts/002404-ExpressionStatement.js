QXo = re([C(1, KE), C(2, l0), C(3, pc), C(4, nr), C(5, N4)], QXo), I(), Lp();
var o3p = class {
  constructor(e, t) {
    this._clipboardService = t;
  }
  dispose() {}
  $readText() {
    return this._clipboardService.readText();
  }
  $writeText(e) {
    return this._clipboardService.writeText(e);
  }
};
o3p = re([Wg(zp.MainThreadClipboard), C(1, Fu)], o3p), I(), we(), f2(), wi(), mc(), Ir(), M8();
var a3p = class {
  constructor(e, t, n, i) {
    this._commandService = t, this._extensionService = n, this._workbenchCommandRegistry = i, this._commandRegistrations = new fo(), this._proxy = e.getProxy(og.ExtHostCommands), this._generateCommandsDocumentationRegistration = this._workbenchCommandRegistry.registerCommand("_generateCommandsDocumentation", () => this._generateCommandsDocumentation());
  }
  dispose() {
    this._commandRegistrations.dispose(), this._generateCommandsDocumentationRegistration.dispose();
  }
  async _generateCommandsDocumentation() {
    const e = await this._proxy.$getContributedCommandMetadata(),
      t = this._workbenchCommandRegistry.getCommands();
    for (const [i, r] of t) r.metadata && (e[i] = r.metadata);
    const n = [];
    for (const i in e) n.push("`" + i + "` - " + I5b(e[i]));
    console.log(n.join(`
`));
  }
  $registerCommand(e) {
    this._commandRegistrations.set(e, this._workbenchCommandRegistry.registerCommand(e, (t, ...n) => this._proxy.$executeContributedCommand(e, ...n).then(i => d$(i))));
  }
  $unregisterCommand(e) {
    this._commandRegistrations.deleteAndDispose(e);
  }
  $fireCommandActivationEvent(e) {
    const t = `onCommand:${e}`;
    this._extensionService.activationEventIsDone(t) || this._extensionService.activateByEvent(t);
  }
  async $executeCommand(e, t, n) {
    t instanceof xne && (t = t.value);
    for (let i = 0; i < t.length; i++) t[i] = d$(t[i]);
    if (n && t.length > 0 && !this._workbenchCommandRegistry.getCommand(e)) throw await this._extensionService.activateByEvent(`onCommand:${e}`), new Error("$executeCommand:retry");
    return this._commandService.executeCommand(e, ...t);
  }
  $getCommands() {
    return Promise.resolve([...this._workbenchCommandRegistry.getCommands().keys()]);
  }
};
a3p = re([Wg(zp.MainThreadCommands), C(1, Wn), C(2, Ua), C(3, f4)], a3p);
function I5b(e) {
  if (typeof e == "string") return e;
  {
    const n = [ns(e.description) ? e.description : e.description.original];
    if (n.push(`

`), e.args) for (const i of e.args) n.push(`* _${i.name}_ - ${i.description || ""}
`);
    return e.returns && n.push(`* _(returns)_ - ${e.returns}`), n.push(`

`), n.join("");
  }
}
I(), Qt(), A_(), pr(), _h(), di(), Sn(), tf();
var c3p = class {
  constructor(e, t, n, i) {
    this._workspaceContextService = t, this.configurationService = n, this._environmentService = i, this._extensionHostKind = e.extensionHostKind, this._remoteAuthority = e.remoteAuthority;
    const r = e.getProxy(og.ExtHostConfiguration);
    r.$initializeConfiguration(this._getConfigurationData()), this._configurationListener = n.onDidChangeConfiguration(s => {
      r.$acceptConfigurationChanged(this._getConfigurationData(), s.change);
    });
  }
  _getConfigurationData() {
    const e = {
        ...this.configurationService.getConfigurationData(),
        configurationScopes: []
      },
      t = e.defaults;
    return this.shouldForceGitEnabledDefault() && (e.defaults = {
      ...t,
      contents: {
        ...t.contents,
        git: {
          ...t.contents?.git,
          enabled: !0
        }
      },
      keys: t.keys.includes("git.enabled") ? t.keys : [...t.keys, "git.enabled"]
    }), (!this._environmentService.isBuilt || this._environmentService.isExtensionDevelopment) && (e.configurationScopes = h$g()), e;
  }
  shouldForceGitEnabledDefault() {
    return this._extensionHostKind === 3 ? yR(this._remoteAuthority ?? void 0) !== void 0 : this._extensionHostKind === 2 ? this._workspaceContextService.getWorkspace().folders.some(e => yR(e.uri.authority) !== void 0) : !1;
  }
  dispose() {
    this._configurationListener.dispose();
  }
  $updateConfigurationOption(e, t, n, i, r) {
    return i = {
      resource: i?.resource ? Ae.revive(i.resource) : void 0,
      overrideIdentifier: i?.overrideIdentifier
    }, this.writeConfiguration(e, t, n, i, r);
  }
  $removeConfigurationOption(e, t, n, i) {
    return n = {
      resource: n?.resource ? Ae.revive(n.resource) : void 0,
      overrideIdentifier: n?.overrideIdentifier
    }, this.writeConfiguration(e, t, void 0, n, i);
  }
  writeConfiguration(e, t, n, i, r) {
    e = e ?? this.deriveConfigurationTarget(t, i);
    const s = this.configurationService.inspect(t, i);
    switch (e) {
      case 8:
        return this._updateValue(t, n, e, s?.memory?.override, i, r);
      case 6:
        return this._updateValue(t, n, e, s?.workspaceFolder?.override, i, r);
      case 5:
        return this._updateValue(t, n, e, s?.workspace?.override, i, r);
      case 4:
        return this._updateValue(t, n, e, s?.userRemote?.override, i, r);
      default:
        return this._updateValue(t, n, e, s?.userLocal?.override, i, r);
    }
  }
  _updateValue(e, t, n, i, r, s) {
    return r = s === !0 ? r : s === !1 ? {
      resource: r.resource
    } : r.overrideIdentifier && i !== void 0 ? r : {
      resource: r.resource
    }, this.configurationService.updateValue(e, t, r, n, {
      donotNotifyError: !0
    });
  }
  deriveConfigurationTarget(e, t) {
    if (t.resource && this._workspaceContextService.getWorkbenchState() === 3) {
      const n = yn.as(gu.Configuration).getConfigurationProperties();
      if (n[e] && (n[e].scope === 5 || n[e].scope === 6)) return 6;
    }
    return 5;
  }
};
c3p = re([Wg(zp.MainThreadConfiguration), C(1, ei), C(2, qt), C(3, rv)], c3p), I(), tf(), I(), Qt();
function JXo(e) {
  const t = [];
  let n;
  try {
    const i = JSON.parse(e.arguments),
      r = i[i.length - 1];
    r && r.__$stack && (i.pop(), n = r.__$stack), t.push(...i);
  } catch {
    t.push("Unable to log remote console arguments", e.arguments);
  }
  return {
    args: t,
    stack: n
  };
}
function x5b(e) {
  if (!e) return e;
  const t = e.indexOf(`
`);
  return t === -1 ? e : e.substring(0, t);
}
function A5b(e, t) {
  const {
      args: n,
      stack: i
    } = JXo(e),
    r = typeof n[0] == "string" && n.length === 1;
  let s = x5b(i);
  s && (s = `(${s.trim()})`);
  let o = [];
  if (typeof n[0] == "string" ? s && r ? o = [`%c[${t}] %c${n[0]} %c${s}`, eJt("blue"), eJt(""), eJt("grey")] : o = [`%c[${t}] %c${n[0]}`, eJt("blue"), eJt(""), ...n.slice(1)] : o = [`%c[${t}]%`, eJt("blue"), ...n], s && !r && o.push(s), typeof console[e.severity] != "function") throw new Error("Unknown console method");
  console[e.severity].apply(console, o);
}
function eJt(e) {
  return `color: ${e}`;
}
I();
function R5b(e, t, n = null) {
  const i = JXo(t).args;
  let r = i.shift();
  if (typeof r == "string") switch (t.severity || (t.severity = "info"), n && (/^\[/.test(n) || (n = `[${n}]`), / $/.test(n) || (n = `${n} `), r = n + r), t.severity) {
    case "log":
    case "info":
      e.info(r, ...i);
      break;
    case "warn":
      e.warn(r, ...i);
      break;
    case "error":
      e.error(r, ...i);
      break;
  }
}
function M5b(e, t, n) {
  const i = JXo(t).args,
    r = i.shift();
  typeof r != "string" || t.severity !== "error" || (/^\[/.test(n) || (n = `[${n}]`), / $/.test(n) || (n = `${n} `), e.error(n + r, ...i));
}
I(), hi();
function tJt(e) {
  const t = e.isExtensionDevelopment;
  let n = !0;
  const i = e.extensionDevelopmentLocationURI;
  if (i) for (const a of i) a.scheme !== ft.file && (n = !1);
  const r = n && typeof e.debugExtensionHost.port == "number",
    s = n && !!e.debugExtensionHost.break,
    o = t && !!e.extensionTestsLocationURI && !e.debugExtensionHost.debugId;
  return {
    isExtensionDevHost: t,
    isExtensionDevDebug: r,
    isExtensionDevDebugBrk: s,
    isExtensionDevTestFromCli: o
  };
}
Xn();
var l3p = class {
  constructor(e, t, n) {
    this._environmentService = t, this._logService = n;
    const i = tJt(this._environmentService);
    this._isExtensionDevTestFromCli = i.isExtensionDevTestFromCli;
  }
  dispose() {}
  $logExtensionHostMessage(e) {
    if (this._isExtensionDevTestFromCli) R5b(this._logService, e);else {
      const t = e.extensionHostRole ? `Extension Host:${e.extensionHostRole}` : "Extension Host";
      M5b(this._logService, e, t), A5b(e, t);
    }
  }
};
l3p = re([Wg(zp.MainThreadConsole), C(1, rv), C(2, Gn)], l3p), I(), Qt(), Ct(), we(), OEe(), Lr(), gn(), ii();
var D5b = class {
    constructor(e, t) {
      this._proxy = e, this._handle = t, this._idPool = 0, this._requests = new Map(), this._resolver = new Map();
    }
    enqueue(e, t) {
      const n = ++this._idPool,
        i = new $p();
      this._requests.set(n, {
        id: n,
        uri: e
      }), this._resolver.set(n, i), this._processQueue();
      const r = t.onCancellationRequested(() => {
        this._requests.delete(n), this._resolver.delete(n), i.error(new Ml());
      });
      return i.p.finally(() => r.dispose());
    }
    _processQueue() {
      typeof this._timer != "number" && (this._timer = setTimeout(() => {
        const e = this._requests,
          t = this._resolver;
        this._proxy.$provideDecorations(this._handle, [...e.values()], ur.None).then(n => {
          for (const [i, r] of t) r.complete(n[i]);
        }), this._requests = new Map(), this._resolver = new Map(), this._timer = void 0;
      }, 0));
    }
  },
  u3p = class {
    constructor(e, t) {
      this._decorationsService = t, this._provider = new Map(), this._proxy = e.getProxy(og.ExtHostDecorations);
    }
    dispose() {
      this._provider.forEach(e => Oo(e)), this._provider.clear();
    }
    $registerDecorationProvider(e, t) {
      const n = new be(),
        i = new D5b(this._proxy, e),
        r = this._decorationsService.registerDecorationsProvider({
          label: t,
          onDidChange: n.event,
          provideDecorations: async (s, o) => {
            const a = await i.enqueue(s, o);
            if (!a) return;
            const [c, l, u, h] = a;
            return {
              weight: 10,
              bubble: c ?? !1,
              color: h?.id,
              tooltip: l,
              letter: u
            };
          }
        });
      this._provider.set(e, [n, r]);
    }
    $onDidChange(e, t) {
      const n = this._provider.get(e);
      if (n) {
        const [i] = n;
        i.fire(t && t.map(r => Ae.revive(r)));
      }
    }
    $unregisterDecorationProvider(e) {
      const t = this._provider.get(e);
      t && (Oo(t), this._provider.delete(e));
    }
  };
u3p = re([Wg(zp.MainThreadDecorations), C(1, _ae)], u3p), I(), W_(), Qt(), ul(), gn();
var P5b = 2e3;
function L5b(e, t) {
  const n = [];
  let i = [],
    r = 0;
  for (const s of e) {
    const o = Math.max(1, s[1].length);
    i.length > 0 && r + o > t && (n.push(i), i = [], r = 0), i.push(s), r += o;
  }
  return i.length > 0 && n.push(i), n;
}
var d3p = class {
  constructor(e, t, n) {
    this._markerService = t, this._uriIdentService = n, this._activeOwners = new Set(), this._isDisposed = !1, this._forwardQueue = new qre(), this._proxy = e.getProxy(og.ExtHostDiagnostics), this._markerListener = this._markerService.onMarkerChanged(this._forwardMarkers, this);
  }
  dispose() {
    this._isDisposed = !0, this._markerListener.dispose(), this._activeOwners.forEach(e => this._markerService.changeAll(e, [])), this._activeOwners.clear();
  }
  _forwardMarkers(e) {
    const t = [];
    for (const i of e) {
      const s = this._markerService.read({
        resource: i
      }).filter(o => !this._activeOwners.has(o.owner));
      t.push([i, s]);
    }
    if (t.length === 0) return;
    const n = L5b(t, P5b);
    if (n.length === 1 && this._forwardQueue.size === 0) {
      this._proxy.$acceptMarkersChange(n[0]);
      return;
    }
    this._forwardQueue.queue(async () => {
      for (const i of n) {
        if (await $l(0), this._isDisposed) return;
        this._proxy.$acceptMarkersChange(i);
      }
    });
  }
  $changeMany(e, t) {
    for (const n of t) {
      const [i, r] = n;
      if (r) for (const s of r) {
        if (s.relatedInformation) for (const o of s.relatedInformation) o.resource = Ae.revive(o.resource);
        s.code && typeof s.code != "string" && (s.code.target = Ae.revive(s.code.target));
      }
      this._markerService.changeOne(e, this._uriIdentService.asCanonicalUri(Ae.revive(i)), r);
    }
    this._activeOwners.add(e);
  }
  $clear(e) {
    this._markerService.changeAll(e, []), this._activeOwners.delete(e);
  }
};
d3p = re([Wg(zp.MainThreadDiagnostics), C(1, tT), C(2, xa)], d3p), I(), Qt(), jc();
var xvr = class {
  constructor(e, t) {
    this._fileDialogService = t;
  }
  dispose() {}
  async $showOpenDialog(e) {
    const t = xvr._convertOpenOptions(e);
    return t.defaultUri || (t.defaultUri = await this._fileDialogService.defaultFilePath()), Promise.resolve(this._fileDialogService.showOpenDialog(t));
  }
  async $showSaveDialog(e) {
    const t = xvr._convertSaveOptions(e);
    return t.defaultUri || (t.defaultUri = await this._fileDialogService.defaultFilePath()), Promise.resolve(this._fileDialogService.showSaveDialog(t));
  }
  static _convertOpenOptions(e) {
    const t = {
      openLabel: e?.openLabel || void 0,
      canSelectFiles: e?.canSelectFiles || !e?.canSelectFiles && !e?.canSelectFolders,
      canSelectFolders: e?.canSelectFolders,
      canSelectMany: e?.canSelectMany,
      defaultUri: e?.defaultUri ? Ae.revive(e.defaultUri) : void 0,
      title: e?.title || void 0,
      availableFileSystems: []
    };
    if (e?.filters) {
      t.filters = [];
      for (const [n, i] of Object.entries(e.filters)) t.filters.push({
        name: n,
        extensions: i
      });
    }
    return t;
  }
  static _convertSaveOptions(e) {
    const t = {
      defaultUri: e?.defaultUri ? Ae.revive(e.defaultUri) : void 0,
      saveLabel: e?.saveLabel || void 0,
      title: e?.title || void 0
    };
    if (e?.filters) {
      t.filters = [];
      for (const [n, i] of Object.entries(e.filters)) t.filters.push({
        name: n,
        extensions: i
      });
    }
    return t;
  }
};
xvr = re([Wg(zp.MainThreadDialogs), C(1, Uf)], xvr), I(), ii(), we(), Qt(), hR(), rr(), TD(), Gl(), El(), jl(), Lr();
var h3p = class {
  constructor(e, t, n, i, r) {
    this._textModelResolverService = t, this._languageService = n, this._modelService = i, this._editorWorkerService = r, this._resourceContentProvider = new fo(), this._pendingUpdate = new Map(), this._proxy = e.getProxy(og.ExtHostDocumentContentProviders);
  }
  dispose() {
    this._resourceContentProvider.dispose(), Oo(this._pendingUpdate.values());
  }
  $registerTextContentProvider(e, t) {
    const n = this._textModelResolverService.registerTextModelContentProvider(t, {
      provideTextContent: i => this._proxy.$provideTextDocumentContent(e, i).then(r => {
        if (typeof r == "string") {
          const s = r.substr(0, 1 + r.search(/\r?\n/)),
            o = this._languageService.createByFilepathOrFirstLine(i, s);
          return this._modelService.createModel(r, o, i);
        }
        return null;
      })
    });
    this._resourceContentProvider.set(e, n);
  }
  $unregisterTextContentProvider(e) {
    this._resourceContentProvider.deleteAndDispose(e);
  }
  async $onVirtualDocumentChange(e, t) {
    const n = this._modelService.getModel(Ae.revive(e));
    if (!n) return;
    this._pendingUpdate.get(n.id)?.cancel();
    const r = new So();
    this._pendingUpdate.set(n.id, r);
    try {
      const s = await this._editorWorkerService.computeMoreMinimalEdits(n.uri, [{
        text: t,
        range: n.getFullModelRange()
      }]);
      if (this._pendingUpdate.delete(n.id), r.token.isCancellationRequested) return;
      s && s.length > 0 && n.applyEdits(s.map(o => Iv.replace(_t.lift(o.range), o.text)));
    } catch (s) {
      Vr(s);
    }
  }
};
h3p = re([Wg(zp.MainThreadDocumentContentProviders), C(1, wc), C(2, gc), C(3, yc), C(4, ZC)], h3p), I(), GS(), we(), hi(), Qt(), Ab(), Gl(), jl(), Wi(), Dg(), jr(), Ui(), I(), nt(), Mn(), Ct(), gn(), br(), we(), Wi(), Lr(), gL(), ul(), I(), Xn(), we(), Sn(), l2();
var eZo = class extends Ee {
  constructor(e, t) {
    super(), this.logService = e, this.configurationService = t, this.participants = new hA();
  }
  addFileOperationParticipant(e) {
    const t = this.participants.push(e);
    return en(() => t());
  }
  async participate(e, t, n, i) {
    const r = this.configurationService.getValue("files.participants.timeout");
    if (!(typeof r != "number" || r <= 0)) for (const s of this.participants) try {
      await s.participate(e, t, n, r, i);
    } catch (o) {
      this.logService.warn(o);
    }
  }
  dispose() {
    this.participants.clear(), super.dispose();
  }
};
eZo = re([C(0, Gn), C(1, qt)], eZo), I(), gn(), Lr(), Xn(), bp(), we(), l2(), ii(), tr(), ut();
var tZo = class extends Ee {
  constructor(e, t) {
    super(), this.logService = e, this.progressService = t, this.saveParticipants = new hA();
  }
  get length() {
    return this.saveParticipants.size;
  }
  addSaveParticipant(e) {
    const t = this.saveParticipants.push(e);
    return en(() => t());
  }
  async participate(e, t, n, i) {
    const r = new So(i);
    e.model?.pushStackElement(), n.report({
      message: k(13491, null)
    });
    let s = !1;
    if (await this.progressService.withProgress({
      priority: Cy.URGENT,
      location: 15,
      cancellable: k(13492, null),
      delay: e.isDirty() ? 5e3 : 3e3
    }, async o => {
      const a = Array.from(this.saveParticipants).sort((c, l) => {
        const u = c.ordinal ?? 0,
          h = l.ordinal ?? 0;
        return u - h;
      });
      for (const c of a) {
        if (r.token.isCancellationRequested || e.isDisposed()) break;
        try {
          const l = c.participate(e, t, o, r.token);
          await Pk(l, r.token);
        } catch (l) {
          Ia(l) ? r.token.isCancellationRequested || (r.cancel(), s = !0) : this.logService.error(l);
        }
      }
    }, () => {
      r.cancel();
    }), e.model?.pushStackElement(), r.dispose(), s) throw new Ml();
  }
  dispose() {
    this.saveParticipants.clear(), super.dispose();
  }
};
tZo = re([C(0, Gn), C(1, Om)], tZo);
var RH = vn("workingCopyFileService"),
  nZo = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.fileService = e, this.workingCopyService = t, this.uriIdentityService = i, this._onWillRunWorkingCopyFileOperation = this._register(new Hvn()), this.onWillRunWorkingCopyFileOperation = this._onWillRunWorkingCopyFileOperation.event, this._onDidFailWorkingCopyFileOperation = this._register(new Hvn()), this.onDidFailWorkingCopyFileOperation = this._onDidFailWorkingCopyFileOperation.event, this._onDidRunWorkingCopyFileOperation = this._register(new Hvn()), this.onDidRunWorkingCopyFileOperation = this._onDidRunWorkingCopyFileOperation.event, this.correlationIds = 0, this.workingCopyProviders = [], this.fileOperationParticipants = this._register(n.createInstance(eZo)), this.saveParticipants = this._register(n.createInstance(tZo)), this._register(this.registerWorkingCopyProvider(r => this.workingCopyService.workingCopies.filter(s => this.fileService.hasProvider(r) ? this.uriIdentityService.extUri.isEqualOrParent(s.resource, r) : this.uriIdentityService.extUri.isEqual(s.resource, r))));
    }
    create(e, t, n) {
      return this.doCreateFileOrFolder(e, !0, t, n);
    }
    createFolder(e, t, n) {
      return this.doCreateFileOrFolder(e, !1, t, n);
    }
    async doCreateFileOrFolder(e, t, n, i) {
      if (e.length === 0) return [];
      if (t) {
        const c = (await Lm.settled(e.map(l => this.fileService.canCreateFile(l.resource, {
          overwrite: l.overwrite
        })))).find(l => l instanceof Error);
        if (c instanceof Error) throw c;
      }
      const r = e.map(a => ({
        target: a.resource
      }));
      await this.runFileOperationParticipants(r, 0, i, n);
      const s = {
        correlationId: this.correlationIds++,
        operation: 0,
        files: r
      };
      await this._onWillRunWorkingCopyFileOperation.fireAsync(s, ur.None);
      let o;
      try {
        t ? o = await Lm.settled(e.map(a => this.fileService.createFile(a.resource, a.contents, {
          overwrite: a.overwrite
        }))) : o = await Lm.settled(e.map(a => this.fileService.createFolder(a.resource)));
      } catch (a) {
        throw await this._onDidFailWorkingCopyFileOperation.fireAsync(s, ur.None), a;
      }
      return await this._onDidRunWorkingCopyFileOperation.fireAsync(s, ur.None), o;
    }
    async move(e, t, n) {
      return this.doMoveOrCopy(e, !0, t, n);
    }
    async copy(e, t, n) {
      return this.doMoveOrCopy(e, !1, t, n);
    }
    async doMoveOrCopy(e, t, n, i) {
      const r = [];
      for (const {
        file: {
          source: a,
          target: c
        },
        overwrite: l
      } of e) {
        const u = await (t ? this.fileService.canMove(a, c, l) : this.fileService.canCopy(a, c, l));
        if (u instanceof Error) throw u;
      }
      const s = e.map(a => a.file);
      await this.runFileOperationParticipants(s, t ? 2 : 3, i, n);
      const o = {
        correlationId: this.correlationIds++,
        operation: t ? 2 : 3,
        files: s
      };
      await this._onWillRunWorkingCopyFileOperation.fireAsync(o, ur.None);
      try {
        for (const {
          file: {
            source: a,
            target: c
          },
          overwrite: l
        } of e) {
          if (!this.uriIdentityService.extUri.isEqual(a, c)) {
            const u = t ? [...this.getDirty(a), ...this.getDirty(c)] : this.getDirty(c);
            await Lm.settled(u.map(h => h.revert({
              soft: !0
            })));
          }
          t ? r.push(await this.fileService.move(a, c, l)) : r.push(await this.fileService.copy(a, c, l));
        }
      } catch (a) {
        throw await this._onDidFailWorkingCopyFileOperation.fireAsync(o, ur.None), a;
      }
      return await this._onDidRunWorkingCopyFileOperation.fireAsync(o, ur.None), r;
    }
    async delete(e, t, n) {
      for (const s of e) {
        const o = await this.fileService.canDelete(s.resource, {
          recursive: s.recursive,
          useTrash: s.useTrash
        });
        if (o instanceof Error) throw o;
      }
      const i = e.map(s => ({
        target: s.resource
      }));
      await this.runFileOperationParticipants(i, 1, n, t);
      const r = {
        correlationId: this.correlationIds++,
        operation: 1,
        files: i
      };
      await this._onWillRunWorkingCopyFileOperation.fireAsync(r, ur.None);
      for (const s of e) {
        const o = this.getDirty(s.resource);
        await Lm.settled(o.map(a => a.revert({
          soft: !0
        })));
      }
      try {
        for (const s of e) await this.fileService.del(s.resource, {
          recursive: s.recursive,
          useTrash: s.useTrash
        });
      } catch (s) {
        throw await this._onDidFailWorkingCopyFileOperation.fireAsync(r, ur.None), s;
      }
      await this._onDidRunWorkingCopyFileOperation.fireAsync(r, ur.None);
    }
    addFileOperationParticipant(e) {
      return this.fileOperationParticipants.addFileOperationParticipant(e);
    }
    runFileOperationParticipants(e, t, n, i) {
      return this.fileOperationParticipants.participate(e, t, n, i);
    }
    get hasSaveParticipants() {
      return this.saveParticipants.length > 0;
    }
    addSaveParticipant(e) {
      return this.saveParticipants.addSaveParticipant(e);
    }
    runSaveParticipants(e, t, n, i) {
      return this.saveParticipants.participate(e, t, n, i);
    }
    registerWorkingCopyProvider(e) {
      const t = OKe(this.workingCopyProviders, e);
      return en(t);
    }
    getDirty(e) {
      const t = new Set();
      for (const n of this.workingCopyProviders) for (const i of n(e)) i.isDirty() && t.add(i);
      return Array.from(t);
    }
  };
nZo = re([C(0, Mi), C(1, VM), C(2, wt), C(3, xa)], nZo), un(RH, nZo, 1), ul(), Ct(), Tu(), lc(), ii();
var p3p = class {
    constructor(e, t = 1e3 * 60 * 3, n = 1024 * 1024 * 80, i = 50) {
      this._extUri = e, this._maxAge = t, this._maxLength = n, this._maxSize = i, this._data = new Array(), this._length = 0;
    }
    dispose() {
      this._data = Oo(this._data);
    }
    remove(e) {
      for (const t of [...this._data]) this._extUri.isEqualOrParent(t.uri, e) && t.dispose();
    }
    add(e, t, n = 0) {
      const i = () => {
          const o = this._data.indexOf(s);
          o >= 0 && (this._length -= n, t.dispose(), clearTimeout(r), this._data.splice(o, 1));
        },
        r = setTimeout(i, this._maxAge),
        s = {
          uri: e,
          length: n,
          dispose: i
        };
      this._data.push(s), this._length += n, this._cleanup();
    }
    _cleanup() {
      for (; this._length > this._maxLength;) this._data[0].dispose();
      const e = Math.ceil(this._maxSize * 1.2);
      this._data.length >= e && Oo(this._data.slice(0, e - this._maxSize));
    }
  },
  N5b = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._model = e, this._onIsCaughtUpWithContentChanges = t, this._proxy = n, this._textFileService = i, this._knownVersionId = this._model.getVersionId(), this._store.add(this._model.onDidChangeContent(s => {
        r(this._model) || (this._knownVersionId = s.versionId, this._proxy.$acceptModelChanged(this._model.uri, s, this._textFileService.isDirty(this._model.uri)), this.isCaughtUpWithContentChanges() && this._onIsCaughtUpWithContentChanges.fire(this._model.uri));
      }));
    }
    isCaughtUpWithContentChanges() {
      return this._model.getVersionId() === this._knownVersionId;
    }
  },
  iZo = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this._interceptModelContentChange = t, this._modelService = n, this._textFileService = i, this._fileService = r, this._textModelResolverService = s, this._environmentService = o, this._uriIdentityService = a, this._pathService = l, this._onIsCaughtUpWithContentChanges = this._store.add(new be()), this.onIsCaughtUpWithContentChanges = this._onIsCaughtUpWithContentChanges.event, this._modelTrackers = new $c(), this._modelReferenceCollection = this._store.add(new p3p(a.extUri)), this._proxy = e.getProxy(og.ExtHostDocuments), this._store.add(n.onModelLanguageChanged(this._onModelModeChanged, this)), this._store.add(i.files.onDidSave(u => {
        this._shouldHandleFileEvent(u.model.resource) && this._proxy.$acceptModelSaved(u.model.resource);
      })), this._store.add(i.files.onDidChangeDirty(u => {
        this._shouldHandleFileEvent(u.resource) && this._proxy.$acceptDirtyStateChanged(u.resource, u.isDirty());
      })), this._store.add(It.any(i.files.onDidChangeEncoding, i.untitled.onDidChangeEncoding)(u => {
        if (this._shouldHandleFileEvent(u.resource)) {
          const h = u.getEncoding();
          h && this._proxy.$acceptEncodingChanged(u.resource, h);
        }
      })), this._store.add(c.onDidRunWorkingCopyFileOperation(u => {
        const h = u.operation === 2;
        if (h || u.operation === 1) for (const p of u.files) {
          const g = h ? p.source : p.target;
          g && this._modelReferenceCollection.remove(g);
        }
      }));
    }
    dispose() {
      Oo(this._modelTrackers.values()), this._modelTrackers.clear(), super.dispose();
    }
    isCaughtUpWithContentChanges(e) {
      const t = this._modelTrackers.get(e);
      return t ? t.isCaughtUpWithContentChanges() : !0;
    }
    _shouldHandleFileEvent(e) {
      const t = this._modelService.getModel(e);
      return !!t && xMe(t);
    }
    handleModelAdded(e) {
      xMe(e) && this._modelTrackers.set(e.uri, new N5b(e, this._onIsCaughtUpWithContentChanges, this._proxy, this._textFileService, this._interceptModelContentChange));
    }
    _onModelModeChanged(e) {
      const {
        model: t
      } = e;
      this._modelTrackers.has(t.uri) && this._proxy.$acceptModelLanguageChanged(t.uri, t.getLanguageId());
    }
    handleModelRemoved(e) {
      this._modelTrackers.has(e) && (this._modelTrackers.get(e).dispose(), this._modelTrackers.delete(e));
    }
    async $trySaveDocument(e) {
      return !!(await this._textFileService.save(Ae.revive(e)));
    }
    async $tryOpenDocument(e, t) {
      const n = Ae.revive(e);
      if (!n.scheme || !(n.fsPath || n.authority)) throw new $T("Invalid uri. Scheme and authority or path must be set.");
      const i = this._uriIdentityService.asCanonicalUri(n);
      let r;
      switch (i.scheme) {
        case ft.untitled:
          r = this._handleUntitledScheme(i, t);
          break;
        case ft.file:
        default:
          r = this._handleAsResourceInput(i, t);
          break;
      }
      let s;
      try {
        s = await r;
      } catch (o) {
        throw new $T(`cannot open ${i.toString()}. Detail: ${Rg(o)}`);
      }
      if (s) {
        if (Sl.isEqual(s, i)) {
          if (this._modelTrackers.has(i)) return i;
          throw new $T(`cannot open ${i.toString()}. Detail: Documents above the size limit cannot be synchronized with extensions.`);
        } else throw new $T(`cannot open ${i.toString()}. Detail: Actual document opened as ${s.toString()}`);
      } else throw new $T(`cannot open ${i.toString()}`);
    }
    $tryCreateDocument(e) {
      return this._doCreateUntitled(void 0, e);
    }
    async _handleAsResourceInput(e, t) {
      if (t?.encoding) {
        const i = await this._textFileService.files.resolve(e, {
          encoding: t.encoding,
          reason: 2
        });
        if (i.isDirty()) throw new $T("Cannot re-open a dirty text document with different encoding. Save it first.");
        await i.setEncoding(t.encoding, 1);
      }
      const n = await this._textModelResolverService.createModelReference(e);
      return this._modelReferenceCollection.add(e, n, n.object.textEditorModel.getValueLength()), n.object.textEditorModel.uri;
    }
    async _handleUntitledScheme(e, t) {
      const n = rN(e, this._environmentService.remoteAuthority, this._pathService.defaultUriScheme);
      return (await this._fileService.exists(n)) ? Promise.reject(new Error("file already exists")) : await this._doCreateUntitled(e.path ? e : void 0, t);
    }
    async _doCreateUntitled(e, t) {
      const n = this._textFileService.untitled.create({
          associatedResource: e,
          languageId: t?.language,
          initialValue: t?.content,
          encoding: t?.encoding
        }),
        i = n.resource,
        r = await this._textModelResolverService.createModelReference(i);
      if (!this._modelTrackers.has(i)) throw r.dispose(), new Error(`expected URI ${i.toString()} to have come to LIFE`);
      return this._modelReferenceCollection.add(i, r, r.object.textEditorModel.getValueLength()), It.once(n.onDidRevert)(() => this._modelReferenceCollection.remove(i)), this._proxy.$acceptDirtyStateChanged(i, !0), i;
    }
  };
iZo = re([C(2, yc), C(3, tm), C(4, Mi), C(5, wc), C(6, nr), C(7, xa), C(8, RH), C(9, ql)], iZo), I(), Ct(), we(), Dv(), kd(), Ab(), Gl(), jl(), Wi(), I(), Ct(), we(), d1(), rr(), vf(), br(), wve();