var xkE = t => D(1944, null, t),
  Rfb = D(1945, null, "anysphere.csharp"),
  VBc = class {
    constructor(t, e, n) {
      this.logger = t, this.extensionManagementService = e, this.extensionGalleryService = n;
    }
    get location() {}
    async listExtensions(t, e, n) {
      let i = await this.extensionManagementService.getInstalled(1, n);
      const r = pUa.map(o => o.toLowerCase());
      if (e && e !== "") {
        if (r.indexOf(e.toLowerCase()) < 0) {
          this.logger.info("Invalid category please enter a valid category. To list valid categories run --category without a category specified");
          return;
        }
        i = i.filter(o => o.manifest.categories ? o.manifest.categories.map(l => l.toLowerCase()).indexOf(e.toLowerCase()) > -1 : !1);
      } else if (e === "") {
        this.logger.info("Possible Categories: "), r.forEach(o => {
          this.logger.info(o);
        });
        return;
      }
      this.location && this.logger.info(D(1946, null, this.location)), i = i.sort((o, a) => o.identifier.id.localeCompare(a.identifier.id));
      let s;
      for (const o of i) s !== o.identifier.id && (s = o.identifier.id, this.logger.info(t ? `${s}@${o.manifest.version}` : s));
    }
    async installExtensions(t, e, n, i) {
      const r = [];
      try {
        t.length && this.logger.info(this.location ? D(1947, null, this.location) : D(1948, null));
        const s = [],
          o = [],
          a = (c, u, d) => {
            o.push({
              id: c,
              version: u !== "prerelease" ? u : void 0,
              installOptions: {
                ...n,
                isBuiltin: d,
                installPreReleaseVersion: u === "prerelease" || n.installPreReleaseVersion
              }
            });
          };
        for (const c of t) if (c instanceof st) s.push({
          vsix: c,
          installOptions: n
        });else {
          const [u, d] = xpl(c);
          a(u, d, !1);
        }
        for (const c of e) if (c instanceof st) s.push({
          vsix: c,
          installOptions: {
            ...n,
            isBuiltin: !0,
            donotIncludePackAndDependencies: !0
          }
        });else {
          const [u, d] = xpl(c);
          a(u, d, !0);
        }
        const l = await this.extensionManagementService.getInstalled(void 0, n.profileLocation);
        if (s.length && (await Promise.all(s.map(async ({
          vsix: c,
          installOptions: u
        }) => {
          try {
            await this.installVSIX(c, u, i, l);
          } catch (d) {
            this.logger.error(d), r.push(c.toString());
          }
        }))), o.length) {
          const c = await this.installGalleryExtensions(o, l, i);
          r.push(...c);
        }
      } catch (s) {
        throw this.logger.error(D(1949, null, sg(s))), s;
      }
      if (r.length) throw new Error(D(1950, null, r.join(", ")));
    }
    async updateExtensions(t) {
      const e = await this.extensionManagementService.getInstalled(1, t),
        n = [];
      for (const o of e) o.identifier.uuid && n.push({
        ...o.identifier,
        preRelease: o.preRelease
      });
      this.logger.trace(D(1951, null, n.length));
      const i = await this.extensionGalleryService.getExtensions(n, {
          compatible: !0
        }, Qs.None),
        r = [];
      for (const o of i) for (const a of e) Yc(a.identifier, o.identifier) && tQt(o.version, a.manifest.version) && r.push({
        extension: o,
        options: {
          operation: 3,
          installPreReleaseVersion: a.preRelease,
          profileLocation: t,
          isApplicationScoped: a.isApplicationScoped
        }
      });
      if (!r.length) {
        this.logger.info(D(1952, null));
        return;
      }
      this.logger.info(D(1953, null, r.map(o => o.extension.identifier.id).join(", ")));
      const s = await this.extensionManagementService.installGalleryExtensions(r);
      for (const o of s) o.error ? this.logger.error(D(1954, null, o.identifier.id, sg(o.error))) : this.logger.info(D(1955, null, o.identifier.id, o.local?.manifest.version));
    }
    async installGalleryExtensions(t, e, n) {
      if (t = t.filter(o => {
        const {
            id: a,
            version: l,
            installOptions: c
          } = o,
          u = e.find(d => Yc(d.identifier, {
            id: a
          }));
        if (u) {
          if (!n && (!l || l === "prerelease" && u.preRelease)) return this.logger.info(D(1956, null, a, u.manifest.version, a)), !1;
          if (l && u.manifest.version === l) return this.logger.info(D(1957, null, `${a}@${l}`)), !1;
          u.preRelease && l !== "prerelease" && (c.preRelease = !1);
        }
        return !0;
      }), !t.length) return [];
      const i = [],
        r = [],
        s = await this.getGalleryExtensions(t);
      if (await Promise.all(t.map(async ({
        id: o,
        version: a,
        installOptions: l
      }) => {
        const c = s.get(o.toLowerCase());
        if (!c) {
          this.logger.error(`${xkE(a ? `${o}@${a}` : o)}
${Rfb}`), i.push(o);
          return;
        }
        try {
          const d = await this.extensionGalleryService.getManifest(c, Qs.None);
          if (d && !this.validateExtensionKind(d)) return;
        } catch (d) {
          this.logger.error(d.message || d.stack || d), i.push(o);
          return;
        }
        const u = e.find(d => Yc(d.identifier, c.identifier));
        if (u) {
          if (c.version === u.manifest.version) {
            this.logger.info(D(1958, null, a ? `${o}@${a}` : o));
            return;
          }
          this.logger.info(D(1959, null, o, c.version));
        }
        l.isBuiltin ? this.logger.info(a ? D(1960, null, o, a) : D(1961, null, o)) : this.logger.info(a ? D(1962, null, o, a) : D(1963, null, o)), r.push({
          extension: c,
          options: {
            ...l,
            installGivenVersion: !!a,
            isApplicationScoped: l.isApplicationScoped || u?.isApplicationScoped
          }
        });
      })), r.length) {
        const o = await this.extensionManagementService.installGalleryExtensions(r);
        for (const a of o) a.error ? (this.logger.error(D(1964, null, a.identifier.id, sg(a.error))), i.push(a.identifier.id)) : this.logger.info(D(1965, null, a.identifier.id, a.local?.manifest.version));
      }
      return i;
    }
    async installVSIX(t, e, n, i) {
      const r = await this.extensionManagementService.getManifest(t);
      if (!r) throw new Error("Invalid vsix");
      if (await this.validateVSIX(r, n, e.profileLocation, i)) try {
        await this.extensionManagementService.install(t, {
          ...e,
          installGivenVersion: !0
        }), this.logger.info(D(1966, null, Ta(t)));
      } catch (o) {
        if (Ra(o)) this.logger.info(D(1967, null, Ta(t)));else throw o;
      }
    }
    async getGalleryExtensions(t) {
      const e = new Map(),
        n = t.some(r => r.installOptions.installPreReleaseVersion),
        i = await this.extensionManagementService.getTargetPlatform();
      for (const r of t) if (iVt.test(r.id)) {
        const s = await this.extensionGalleryService.getExtensions([{
          ...r,
          preRelease: n
        }], {
          targetPlatform: i
        }, Qs.None);
        for (const o of s) e.set(o.identifier.id.toLowerCase(), o), e.set(r.id.toLowerCase(), o);
      }
      return e;
    }
    validateExtensionKind(t) {
      return !0;
    }
    async validateVSIX(t, e, n, i) {
      if (!e) {
        const r = {
            id: CG(t.publisher, t.name)
          },
          s = i.find(o => Yc(r, o.identifier) && tQt(o.manifest.version, t.version));
        if (s) return this.logger.info(D(1968, null, s.identifier.id, s.manifest.version, t.version)), !1;
      }
      return this.validateExtensionKind(t);
    }
    async uninstallExtensions(t, e, n) {
      const i = async s => {
          if (s instanceof st) {
            const o = await this.extensionManagementService.getManifest(s);
            return CEt(o.publisher, o.name);
          }
          return s;
        },
        r = [];
      for (const s of t) {
        const o = await i(s),
          l = (await this.extensionManagementService.getInstalled(void 0, n)).filter(c => Yc(c.identifier, {
            id: o
          }));
        if (!l.length) throw new Error(`${this.notInstalled(o)}
${Rfb}`);
        if (l.some(c => c.type === 0)) {
          this.logger.info(D(1969, null, o));
          return;
        }
        if (!e && l.some(c => c.isBuiltin)) {
          this.logger.info(D(1970, null, o));
          return;
        }
        this.logger.info(D(1971, null, o));
        for (const c of l) await this.extensionManagementService.uninstall(c, {
          profileLocation: n
        }), r.push(c);
        this.location ? this.logger.info(D(1972, null, o, this.location)) : this.logger.info(D(1973, null, o));
      }
    }
    async locateExtension(t) {
      const e = await this.extensionManagementService.getInstalled();
      t.forEach(n => {
        e.forEach(i => {
          if (i.identifier.id === n && i.location.scheme === Mt.file) {
            this.logger.info(i.location.fsPath);
            return;
          }
        });
      });
    }
    notInstalled(t) {
      return this.location ? D(1974, null, t, this.location) : D(1975, null, t);
    }
  };
VBc = Ae([F(1, hL), F(2, $D)], VBc), n5(), kt(), IW(), Xf(), Xi(), kc(), PO(), ao(), FA(), NTe(), us.registerCommand("_remoteCLI.openExternal", function (t, e) {
  const n = t.get(oc),
    i = Zo(e) ? e : st.revive(e),
    r = t.get(cs);
  let s = !0;
  if (r.isGlass) try {
    s = !Kxn(Zo(i) ? st.parse(i) : i);
  } catch {}
  return n.open(i, {
    openExternal: s,
    allowTunneling: !0
  });
}), us.registerCommand("_remoteCLI.windowOpen", function (t, e, n) {
  const i = t.get(sr);
  return e.length ? i.executeCommand("_files.windowOpen", e, n) : i.executeCommand("_files.newWindow", n);
}), us.registerCommand("_remoteCLI.getSystemStatus", function (t) {
  return t.get(sr).executeCommand("_issues.getSystemStatus");
}), us.registerCommand("_remoteCLI.manageExtensions", async function (t, e) {
  const n = t.get(_n),
    r = t.get(i9e).remoteExtensionManagementServer?.extensionManagementService;
  if (!r) return;
  const s = [],
    o = new class extends ODo {
      log(l, c) {
        s.push(c);
      }
    }(),
    a = n.createChild(new EW([hL, r]));
  try {
    const l = a.createInstance(KBc, o);
    if (e.list) await l.listExtensions(!!e.list.showVersions, e.list.category, void 0);else {
      const c = u => u.map(d => Zo(d) ? d : st.revive(d));
      if (Array.isArray(e.install) && e.install.length) try {
        await l.installExtensions(c(e.install), [], {
          isMachineScoped: !0
        }, !!e.force);
      } catch (u) {
        s.push(u.message);
      }
      if (Array.isArray(e.uninstall) && e.uninstall.length) try {
        await l.uninstallExtensions(c(e.uninstall), !!e.force, void 0);
      } catch (u) {
        s.push(u.message);
      }
    }
    return s.join(`
`);
  } finally {
    a.dispose();
  }
});
var KBc = class extends VBc {
  constructor(t, e, n, i, r, s) {
    super(t, e, n), this._extensionManifestPropertiesService = s;
    const o = r.remoteAuthority;
    this._location = o ? i.getHostLabel(Mt.vscodeRemote, o) : void 0;
  }
  get location() {
    return this._location;
  }
  validateExtensionKind(t) {
    return !this._extensionManifestPropertiesService.canExecuteOnWorkspace(t) && !(ih && this._extensionManifestPropertiesService.canExecuteOnWeb(t)) ? (this.logger.info(D(2732, null, CEt(t.publisher, t.name))), !1) : !0;
  }
};
KBc = Ae([F(1, hL), F(2, $D), F(3, Kp), F(4, cs), F(5, gye)], KBc), E(), M_();
var Pfb = class {
  constructor(t, e) {
    this._clipboardService = e;
  }
  dispose() {}
  $readText() {
    return this._clipboardService.readText();
  }
  $writeText(t) {
    return this._clipboardService.writeText(t);
  }
};
Pfb = Ae([Uv(hg.MainThreadClipboard), F(1, Wf)], Pfb), E(), Ve(), uz(), ds(), id(), Eo(), yX();
var Mfb = class {
  constructor(t, e, n, i) {
    this._commandService = e, this._extensionService = n, this._workbenchCommandRegistry = i, this._commandRegistrations = new ua(), this._proxy = t.getProxy(kb.ExtHostCommands), this._generateCommandsDocumentationRegistration = this._workbenchCommandRegistry.registerCommand("_generateCommandsDocumentation", () => this._generateCommandsDocumentation());
  }
  dispose() {
    this._commandRegistrations.dispose(), this._generateCommandsDocumentationRegistration.dispose();
  }
  async _generateCommandsDocumentation() {
    const t = await this._proxy.$getContributedCommandMetadata(),
      e = this._workbenchCommandRegistry.getCommands();
    for (const [i, r] of e) r.metadata && (t[i] = r.metadata);
    const n = [];
    for (const i in t) n.push("`" + i + "` - " + AkE(t[i]));
    console.log(n.join(`
`));
  }
  $registerCommand(t) {
    this._commandRegistrations.set(t, this._workbenchCommandRegistry.registerCommand(t, (e, ...n) => this._proxy.$executeContributedCommand(t, ...n).then(i => _Y(i))));
  }
  $unregisterCommand(t) {
    this._commandRegistrations.deleteAndDispose(t);
  }
  $fireCommandActivationEvent(t) {
    const e = `onCommand:${t}`;
    this._extensionService.activationEventIsDone(e) || this._extensionService.activateByEvent(e);
  }
  async $executeCommand(t, e, n) {
    e instanceof eIe && (e = e.value);
    for (let i = 0; i < e.length; i++) e[i] = _Y(e[i]);
    if (n && e.length > 0 && !this._workbenchCommandRegistry.getCommand(t)) throw await this._extensionService.activateByEvent(`onCommand:${t}`), new Error("$executeCommand:retry");
    return this._commandService.executeCommand(t, ...e);
  }
  $getCommands() {
    return Promise.resolve([...this._workbenchCommandRegistry.getCommands().keys()]);
  }
};
Mfb = Ae([Uv(hg.MainThreadCommands), F(1, sr), F(2, nd), F(3, yV)], Mfb);
function AkE(t) {
  if (typeof t == "string") return t;
  {
    const n = [Zo(t.description) ? t.description : t.description.original];
    if (n.push(`

`), t.args) for (const i of t.args) n.push(`* _${i.name}_ - ${i.description || ""}
`);
    return t.returns && n.push(`* _(returns)_ - ${t.returns}`), n.push(`

`), n.join("");
  }
}
E(), Sn(), mp(), To(), Jf(), wr(), ur(), hb();
var Dfb = class {
  constructor(t, e, n, i) {
    this._workspaceContextService = e, this.configurationService = n, this._environmentService = i, this._extensionHostKind = t.extensionHostKind, this._remoteAuthority = t.remoteAuthority;
    const r = t.getProxy(kb.ExtHostConfiguration);
    r.$initializeConfiguration(this._getConfigurationData()), this._configurationListener = n.onDidChangeConfiguration(s => {
      r.$acceptConfigurationChanged(this._getConfigurationData(), s.change);
    });
  }
  _getConfigurationData() {
    const t = {
        ...this.configurationService.getConfigurationData(),
        configurationScopes: []
      },
      e = t.defaults;
    return this.shouldForceGitEnabledDefault() && (t.defaults = {
      ...e,
      contents: {
        ...e.contents,
        git: {
          ...e.contents?.git,
          enabled: !0
        }
      },
      keys: e.keys.includes("git.enabled") ? e.keys : [...e.keys, "git.enabled"]
    }), (!this._environmentService.isBuilt || this._environmentService.isExtensionDevelopment) && (t.configurationScopes = to1()), t;
  }
  shouldForceGitEnabledDefault() {
    return this._extensionHostKind === 3 ? v2(this._remoteAuthority ?? void 0) !== void 0 : this._extensionHostKind === 2 ? this._workspaceContextService.getWorkspace().folders.some(t => v2(t.uri.authority) !== void 0) : !1;
  }
  dispose() {
    this._configurationListener.dispose();
  }
  $updateConfigurationOption(t, e, n, i, r) {
    return i = {
      resource: i?.resource ? st.revive(i.resource) : void 0,
      overrideIdentifier: i?.overrideIdentifier
    }, this.writeConfiguration(t, e, n, i, r);
  }
  $removeConfigurationOption(t, e, n, i) {
    return n = {
      resource: n?.resource ? st.revive(n.resource) : void 0,
      overrideIdentifier: n?.overrideIdentifier
    }, this.writeConfiguration(t, e, void 0, n, i);
  }
  writeConfiguration(t, e, n, i, r) {
    t = t ?? this.deriveConfigurationTarget(e, i);
    const s = this.configurationService.inspect(e, i);
    switch (t) {
      case 8:
        return this._updateValue(e, n, t, s?.memory?.override, i, r);
      case 6:
        return this._updateValue(e, n, t, s?.workspaceFolder?.override, i, r);
      case 5:
        return this._updateValue(e, n, t, s?.workspace?.override, i, r);
      case 4:
        return this._updateValue(e, n, t, s?.userRemote?.override, i, r);
      default:
        return this._updateValue(e, n, t, s?.userLocal?.override, i, r);
    }
  }
  _updateValue(t, e, n, i, r, s) {
    return r = s === !0 ? r : s === !1 ? {
      resource: r.resource
    } : r.overrideIdentifier && i !== void 0 ? r : {
      resource: r.resource
    }, this.configurationService.updateValue(t, e, r, n, {
      donotNotifyError: !0
    });
  }
  deriveConfigurationTarget(t, e) {
    if (e.resource && this._workspaceContextService.getWorkbenchState() === 3) {
      const n = Ui.as(_p.Configuration).getConfigurationProperties();
      if (n[t] && (n[t].scope === 5 || n[t].scope === 6)) return 6;
    }
    return 5;
  }
};
Dfb = Ae([Uv(hg.MainThreadConfiguration), F(1, kr), F(2, fi), F(3, oy)], Dfb), E(), hb(), E(), Sn();
function YBc(t) {
  const e = [];
  let n;
  try {
    const i = JSON.parse(t.arguments),
      r = i[i.length - 1];
    r && r.__$stack && (i.pop(), n = r.__$stack), e.push(...i);
  } catch {
    e.push("Unable to log remote console arguments", t.arguments);
  }
  return {
    args: e,
    stack: n
  };
}
function RkE(t) {
  if (!t) return t;
  const e = t.indexOf(`
`);
  return e === -1 ? t : t.substring(0, e);
}
function PkE(t, e) {
  const {
      args: n,
      stack: i
    } = YBc(t),
    r = typeof n[0] == "string" && n.length === 1;
  let s = RkE(i);
  s && (s = `(${s.trim()})`);
  let o = [];
  if (typeof n[0] == "string" ? s && r ? o = [`%c[${e}] %c${n[0]} %c${s}`, nUn("blue"), nUn(""), nUn("grey")] : o = [`%c[${e}] %c${n[0]}`, nUn("blue"), nUn(""), ...n.slice(1)] : o = [`%c[${e}]%`, nUn("blue"), ...n], s && !r && o.push(s), typeof console[t.severity] != "function") throw new Error("Unknown console method");
  console[t.severity].apply(console, o);
}
function nUn(t) {
  return `color: ${t}`;
}
E();
function MkE(t, e, n = null) {
  const i = YBc(e).args;
  let r = i.shift();
  if (typeof r == "string") switch (e.severity || (e.severity = "info"), n && (/^\[/.test(n) || (n = `[${n}]`), / $/.test(n) || (n = `${n} `), r = n + r), e.severity) {
    case "log":
    case "info":
      t.info(r, ...i);
      break;
    case "warn":
      t.warn(r, ...i);
      break;
    case "error":
      t.error(r, ...i);
      break;
  }
}
function DkE(t, e, n) {
  const i = YBc(e).args,
    r = i.shift();
  typeof r != "string" || e.severity !== "error" || (/^\[/.test(n) || (n = `[${n}]`), / $/.test(n) || (n = `${n} `), t.error(n + r, ...i));
}
E(), Yi();
function iUn(t) {
  const e = t.isExtensionDevelopment;
  let n = !0;
  const i = t.extensionDevelopmentLocationURI;
  if (i) for (const a of i) a.scheme !== Mt.file && (n = !1);
  const r = n && typeof t.debugExtensionHost.port == "number",
    s = n && !!t.debugExtensionHost.break,
    o = e && !!t.extensionTestsLocationURI && !t.debugExtensionHost.debugId;
  return {
    isExtensionDevHost: e,
    isExtensionDevDebug: r,
    isExtensionDevDebugBrk: s,
    isExtensionDevTestFromCli: o
  };
}
Xi();
var Nfb = class {
  constructor(t, e, n) {
    this._environmentService = e, this._logService = n;
    const i = iUn(this._environmentService);
    this._isExtensionDevTestFromCli = i.isExtensionDevTestFromCli;
  }
  dispose() {}
  $logExtensionHostMessage(t) {
    if (this._isExtensionDevTestFromCli) MkE(this._logService, t);else {
      const e = t.extensionHostRole ? `Extension Host:${t.extensionHostRole}` : "Extension Host";
      DkE(this._logService, t, e), PkE(t, e);
    }
  }
};
Nfb = Ae([Uv(hg.MainThreadConsole), F(1, oy), F(2, Ni)], Nfb), E(), Sn(), qt(), Ve(), n9e(), fo(), Xn(), bi();
var NkE = class {
    constructor(t, e) {
      this._proxy = t, this._handle = e, this._idPool = 0, this._requests = new Map(), this._resolver = new Map();
    }
    enqueue(t, e) {
      const n = ++this._idPool,
        i = new df();
      this._requests.set(n, {
        id: n,
        uri: t
      }), this._resolver.set(n, i), this._processQueue();
      const r = e.onCancellationRequested(() => {
        this._requests.delete(n), this._resolver.delete(n), i.error(new Mc());
      });
      return i.p.finally(() => r.dispose());
    }
    _processQueue() {
      typeof this._timer != "number" && (this._timer = setTimeout(() => {
        const t = this._requests,
          e = this._resolver;
        this._proxy.$provideDecorations(this._handle, [...t.values()], Qs.None).then(n => {
          for (const [i, r] of e) r.complete(n[i]);
        }), this._requests = new Map(), this._resolver = new Map(), this._timer = void 0;
      }, 0));
    }
  },
  Lfb = class {
    constructor(t, e) {
      this._decorationsService = e, this._provider = new Map(), this._proxy = t.getProxy(kb.ExtHostDecorations);
    }
    dispose() {
      this._provider.forEach(t => Bc(t)), this._provider.clear();
    }
    $registerDecorationProvider(t, e) {
      const n = new Ze(),
        i = new NkE(this._proxy, t),
        r = this._decorationsService.registerDecorationsProvider({
          label: e,
          onDidChange: n.event,
          provideDecorations: async (s, o) => {
            const a = await i.enqueue(s, o);
            if (!a) return;
            const [l, c, u, d] = a;
            return {
              weight: 10,
              bubble: l ?? !1,
              color: d?.id,
              tooltip: c,
              letter: u
            };
          }
        });
      this._provider.set(t, [n, r]);
    }
    $onDidChange(t, e) {
      const n = this._provider.get(t);
      if (n) {
        const [i] = n;
        i.fire(e && e.map(r => st.revive(r)));
      }
    }
    $unregisterDecorationProvider(t) {
      const e = this._provider.get(t);
      e && (Bc(e), this._provider.delete(t));
    }
  };
Lfb = Ae([Uv(hg.MainThreadDecorations), F(1, Zbe)], Lfb), E(), oT(), Sn(), zp(), Xn();
var LkE = 2e3;
function OkE(t, e) {
  const n = [];
  let i = [],
    r = 0;
  for (const s of t) {
    const o = Math.max(1, s[1].length);
    i.length > 0 && r + o > e && (n.push(i), i = [], r = 0), i.push(s), r += o;
  }
  return i.length > 0 && n.push(i), n;
}
var Ofb = class {
  constructor(t, e, n) {
    this._markerService = e, this._uriIdentService = n, this._activeOwners = new Set(), this._isDisposed = !1, this._forwardQueue = new Rke(), this._proxy = t.getProxy(kb.ExtHostDiagnostics), this._markerListener = this._markerService.onMarkerChanged(this._forwardMarkers, this);
  }
  dispose() {
    this._isDisposed = !0, this._markerListener.dispose(), this._activeOwners.forEach(t => this._markerService.changeAll(t, [])), this._activeOwners.clear();
  }
  _forwardMarkers(t) {
    const e = [];
    for (const i of t) {
      const s = this._markerService.read({
        resource: i
      }).filter(o => !this._activeOwners.has(o.owner));
      e.push([i, s]);
    }
    if (e.length === 0) return;
    const n = OkE(e, LkE);
    if (n.length === 1 && this._forwardQueue.size === 0) {
      this._proxy.$acceptMarkersChange(n[0]);
      return;
    }
    this._forwardQueue.queue(async () => {
      for (const i of n) {
        if (await pd(0), this._isDisposed) return;
        this._proxy.$acceptMarkersChange(i);
      }
    });
  }
  $changeMany(t, e) {
    for (const n of e) {
      const [i, r] = n;
      if (r) for (const s of r) {
        if (s.relatedInformation) for (const o of s.relatedInformation) o.resource = st.revive(o.resource);
        s.code && typeof s.code != "string" && (s.code.target = st.revive(s.code.target));
      }
      this._markerService.changeOne(t, this._uriIdentService.asCanonicalUri(st.revive(i)), r);
    }
    this._activeOwners.add(t);
  }
  $clear(t) {
    this._markerService.changeAll(t, []), this._activeOwners.delete(t);
  }
};
Ofb = Ae([Uv(hg.MainThreadDiagnostics), F(1, q3), F(2, rh)], Ofb), E(), Sn(), _d();
var Yzs = class {
  constructor(t, e) {
    this._fileDialogService = e;
  }
  dispose() {}
  async $showOpenDialog(t) {
    const e = Yzs._convertOpenOptions(t);
    return e.defaultUri || (e.defaultUri = await this._fileDialogService.defaultFilePath()), Promise.resolve(this._fileDialogService.showOpenDialog(e));
  }
  async $showSaveDialog(t) {
    const e = Yzs._convertSaveOptions(t);
    return e.defaultUri || (e.defaultUri = await this._fileDialogService.defaultFilePath()), Promise.resolve(this._fileDialogService.showSaveDialog(e));
  }
  static _convertOpenOptions(t) {
    const e = {
      openLabel: t?.openLabel || void 0,
      canSelectFiles: t?.canSelectFiles || !t?.canSelectFiles && !t?.canSelectFolders,
      canSelectFolders: t?.canSelectFolders,
      canSelectMany: t?.canSelectMany,
      defaultUri: t?.defaultUri ? st.revive(t.defaultUri) : void 0,
      title: t?.title || void 0,
      availableFileSystems: []
    };
    if (t?.filters) {
      e.filters = [];
      for (const [n, i] of Object.entries(t.filters)) e.filters.push({
        name: n,
        extensions: i
      });
    }
    return e;
  }
  static _convertSaveOptions(t) {
    const e = {
      defaultUri: t?.defaultUri ? st.revive(t.defaultUri) : void 0,
      saveLabel: t?.saveLabel || void 0,
      title: t?.title || void 0
    };
    if (t?.filters) {
      e.filters = [];
      for (const [n, i] of Object.entries(t.filters)) e.filters.push({
        name: n,
        extensions: i
      });
    }
    return e;
  }
};
Yzs = Ae([Uv(hg.MainThreadDialogs), F(1, Zy)], Yzs), E(), bi(), Ve(), Sn(), $j(), Js(), PW(), Ep(), Vp(), Pm(), fo();
var Ffb = class {
  constructor(t, e, n, i, r) {
    this._textModelResolverService = e, this._languageService = n, this._modelService = i, this._editorWorkerService = r, this._resourceContentProvider = new ua(), this._pendingUpdate = new Map(), this._proxy = t.getProxy(kb.ExtHostDocumentContentProviders);
  }
  dispose() {
    this._resourceContentProvider.dispose(), Bc(this._pendingUpdate.values());
  }
  $registerTextContentProvider(t, e) {
    const n = this._textModelResolverService.registerTextModelContentProvider(e, {
      provideTextContent: i => this._proxy.$provideTextDocumentContent(t, i).then(r => {
        if (typeof r == "string") {
          const s = r.substr(0, 1 + r.search(/\r?\n/)),
            o = this._languageService.createByFilepathOrFirstLine(i, s);
          return this._modelService.createModel(r, o, i);
        }
        return null;
      })
    });
    this._resourceContentProvider.set(t, n);
  }
  $unregisterTextContentProvider(t) {
    this._resourceContentProvider.deleteAndDispose(t);
  }
  async $onVirtualDocumentChange(t, e) {
    const n = this._modelService.getModel(st.revive(t));
    if (!n) return;
    this._pendingUpdate.get(n.id)?.cancel();
    const r = new Al();
    this._pendingUpdate.set(n.id, r);
    try {
      const s = await this._editorWorkerService.computeMoreMinimalEdits(n.uri, [{
        text: e,
        range: n.getFullModelRange()
      }]);
      if (this._pendingUpdate.delete(n.id), r.token.isCancellationRequested) return;
      s && s.length > 0 && n.applyEdits(s.map(o => Ak.replace(zt.lift(o.range), o.text)));
    } catch (s) {
      Sr(s);
    }
  }
};
Ffb = Ae([Uv(hg.MainThreadDocumentContentProviders), F(1, zh), F(2, Dh), F(3, ld), F(4, CD)], Ffb), E(), nT(), Ve(), Yi(), Sn(), Jw(), Ep(), Pm(), fs(), y_(), ao(), Rr(), Hle(), zp(), qt(), sh(), hu(), bi();
var FkE = class {
    constructor(t, e = 1e3 * 60 * 3, n = 1024 * 1024 * 80, i = 50) {
      this._extUri = t, this._maxAge = e, this._maxLength = n, this._maxSize = i, this._data = new Array(), this._length = 0;
    }
    dispose() {
      this._data = Bc(this._data);
    }
    remove(t) {
      for (const e of [...this._data]) this._extUri.isEqualOrParent(e.uri, t) && e.dispose();
    }
    add(t, e, n = 0) {
      const i = () => {
          const o = this._data.indexOf(s);
          o >= 0 && (this._length -= n, e.dispose(), clearTimeout(r), this._data.splice(o, 1));
        },
        r = setTimeout(i, this._maxAge),
        s = {
          uri: t,
          length: n,
          dispose: i
        };
      this._data.push(s), this._length += n, this._cleanup();
    }
    _cleanup() {
      for (; this._length > this._maxLength;) this._data[0].dispose();
      const t = Math.ceil(this._maxSize * 1.2);
      this._data.length >= t && Bc(this._data.slice(0, t - this._maxSize));
    }
  },
  BkE = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._model = t, this._onIsCaughtUpWithContentChanges = e, this._proxy = n, this._textFileService = i, this._knownVersionId = this._model.getVersionId(), this._store.add(this._model.onDidChangeContent(s => {
        r(this._model) || (this._knownVersionId = s.versionId, this._proxy.$acceptModelChanged(this._model.uri, s, this._textFileService.isDirty(this._model.uri)), this.isCaughtUpWithContentChanges() && this._onIsCaughtUpWithContentChanges.fire(this._model.uri));
      }));
    }
    isCaughtUpWithContentChanges() {
      return this._model.getVersionId() === this._knownVersionId;
    }
  },
  XBc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this._interceptModelContentChange = e, this._modelService = n, this._textFileService = i, this._fileService = r, this._textModelResolverService = s, this._environmentService = o, this._uriIdentityService = a, this._pathService = c, this._onIsCaughtUpWithContentChanges = this._store.add(new Ze()), this.onIsCaughtUpWithContentChanges = this._onIsCaughtUpWithContentChanges.event, this._modelTrackers = new od(), this._modelReferenceCollection = this._store.add(new FkE(a.extUri)), this._proxy = t.getProxy(kb.ExtHostDocuments), this._store.add(n.onModelLanguageChanged(this._onModelModeChanged, this)), this._store.add(i.files.onDidSave(u => {
        this._shouldHandleFileEvent(u.model.resource) && this._proxy.$acceptModelSaved(u.model.resource);
      })), this._store.add(i.files.onDidChangeDirty(u => {
        this._shouldHandleFileEvent(u.resource) && this._proxy.$acceptDirtyStateChanged(u.resource, u.isDirty());
      })), this._store.add(sn.any(i.files.onDidChangeEncoding, i.untitled.onDidChangeEncoding)(u => {
        if (this._shouldHandleFileEvent(u.resource)) {
          const d = u.getEncoding();
          d && this._proxy.$acceptEncodingChanged(u.resource, d);
        }
      })), this._store.add(l.onDidRunWorkingCopyFileOperation(u => {
        const d = u.operation === 2;
        if (d || u.operation === 1) for (const h of u.files) {
          const p = d ? h.source : h.target;
          p && this._modelReferenceCollection.remove(p);
        }
      }));
    }
    dispose() {
      Bc(this._modelTrackers.values()), this._modelTrackers.clear(), super.dispose();
    }
    isCaughtUpWithContentChanges(t) {
      const e = this._modelTrackers.get(t);
      return e ? e.isCaughtUpWithContentChanges() : !0;
    }
    _shouldHandleFileEvent(t) {
      const e = this._modelService.getModel(t);
      return !!e && cHe(e);
    }
    handleModelAdded(t) {
      cHe(t) && this._modelTrackers.set(t.uri, new BkE(t, this._onIsCaughtUpWithContentChanges, this._proxy, this._textFileService, this._interceptModelContentChange));
    }
    _onModelModeChanged(t) {
      const {
        model: e
      } = t;
      this._modelTrackers.has(e.uri) && this._proxy.$acceptModelLanguageChanged(e.uri, e.getLanguageId());
    }
    handleModelRemoved(t) {
      this._modelTrackers.has(t) && (this._modelTrackers.get(t).dispose(), this._modelTrackers.delete(t));
    }
    async $trySaveDocument(t) {
      return !!(await this._textFileService.save(st.revive(t)));
    }
    async $tryOpenDocument(t, e) {
      const n = st.revive(t);
      if (!n.scheme || !(n.fsPath || n.authority)) throw new uD("Invalid uri. Scheme and authority or path must be set.");
      const i = this._uriIdentityService.asCanonicalUri(n);
      let r;
      switch (i.scheme) {
        case Mt.untitled:
          r = this._handleUntitledScheme(i, e);
          break;
        case Mt.file:
        default:
          r = this._handleAsResourceInput(i, e);
          break;
      }
      let s;
      try {
        s = await r;
      } catch (o) {
        throw new uD(`cannot open ${i.toString()}. Detail: ${Gg(o)}`);
      }
      if (s) {
        if (Iu.isEqual(s, i)) {
          if (this._modelTrackers.has(i)) return i;
          throw new uD(`cannot open ${i.toString()}. Detail: Documents above the size limit cannot be synchronized with extensions.`);
        } else throw new uD(`cannot open ${i.toString()}. Detail: Actual document opened as ${s.toString()}`);
      } else throw new uD(`cannot open ${i.toString()}`);
    }
    $tryCreateDocument(t) {
      return this._doCreateUntitled(void 0, t);
    }
    async _handleAsResourceInput(t, e) {
      if (e?.encoding) {
        const i = await this._textFileService.files.resolve(t, {
          encoding: e.encoding,
          reason: 2
        });
        if (i.isDirty()) throw new uD("Cannot re-open a dirty text document with different encoding. Save it first.");
        await i.setEncoding(e.encoding, 1);
      }
      const n = await this._textModelResolverService.createModelReference(t);
      return this._modelReferenceCollection.add(t, n, n.object.textEditorModel.getValueLength()), n.object.textEditorModel.uri;
    }
    async _handleUntitledScheme(t, e) {
      const n = A6(t, this._environmentService.remoteAuthority, this._pathService.defaultUriScheme);
      return (await this._fileService.exists(n)) ? Promise.reject(new Error("file already exists")) : await this._doCreateUntitled(t.path ? t : void 0, e);
    }
    async _doCreateUntitled(t, e) {
      const n = this._textFileService.untitled.create({
          associatedResource: t,
          languageId: e?.language,
          initialValue: e?.content,
          encoding: e?.encoding
        }),
        i = n.resource,
        r = await this._textModelResolverService.createModelReference(i);
      if (!this._modelTrackers.has(i)) throw r.dispose(), new Error(`expected URI ${i.toString()} to have come to LIFE`);
      return this._modelReferenceCollection.add(i, r, r.object.textEditorModel.getValueLength()), sn.once(n.onDidRevert)(() => this._modelReferenceCollection.remove(i)), this._proxy.$acceptDirtyStateChanged(i, !0), i;
    }
  };
XBc = Ae([F(2, ld), F(3, lv), F(4, Vr), F(5, zh), F(6, cs), F(7, rh), F(8, NX), F(9, yd)], XBc), E(), qt(), Ve(), A0(), lf(), Jw(), Ep(), Pm(), fs(), E(), qt(), Ve(), u2(), Js(), wy(), tCe(), ho(), M6e(), P6e();