function Grs(t) {
  const e = t?.top,
    n = t?.left,
    i = document.createElement("div");
  return i.style.position = "absolute", e !== null && (i.style.top = e ?? "0"), n !== null && (i.style.left = n ?? "0"), t?.bottom && (i.style.bottom = t.bottom), i.style.zIndex = t?.zIndex ?? "2552", i;
}
var pV,
  Cbe = L({
    "webConstants.js"() {
      "use strict";

      E(), pV = new Map();
    }
  }),
  ew,
  AEi,
  mT = L({
    "textResourceConfiguration.js"() {
      "use strict";

      E(), kt(), ew = Qn("textResourceConfigurationService"), AEi = Qn("textResourcePropertiesService");
    }
  }),
  Vsf = {};
fa(Vsf, {
  EverythingProviderService: () => gil,
  IEverythingProviderService: () => vX
});
var vX,
  gil,
  Kae = L({
    "aiEverythingProviderService.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), Un(), kt(), vX = Qn("everythingProviderService"), gil = class extends at {
        constructor() {
          super(), this._onDidChangeCommandProvider = this._register(new Ze()), this.onDidChangeCommandProvider = this._onDidChangeCommandProvider.event, this._commandProviderGeneration = 0, this._routerProvider = {
            supportedCommands: [],
            runCommand: (t, e, n) => {
              const i = this._commandMap.get(t);
              return i ? i.provider.runCommand(t, e, n) : Promise.resolve(void 0);
            }
          }, this._commandMap = new Map(), this._onlyLocalOverrideMap = new Map(), this._onlyLocalRouterProvider = {
            runCommand: (t, e) => {
              const n = this._onlyLocalOverrideMap.get(t);
              return n ? n.provider.runCommand(t, e) : this._onlyLocalProvider?.runCommand(t, e) ?? Promise.resolve(void 0);
            }
          };
        }
        _emitCommandProviderChanges(t, e, n) {
          for (const i of e) this._commandProviderGeneration++, this._onDidChangeCommandProvider.fire({
            providerId: t,
            command: i,
            state: n,
            generation: this._commandProviderGeneration
          });
        }
        registerEverythingProvider(t, e, n) {
          if (n.length === 0) throw new Error("EverythingProvider must declare at least one supported command");
          const i = new Set();
          for (const r of n) {
            if (i.has(r)) throw new Error(`EverythingProvider command '${r}' listed more than once in registration request`);
            i.add(r);
            const s = this._commandMap.get(r);
            if (s) throw new Error(`EverythingProvider command '${r}' already registered by provider ${s.providerId}`);
          }
          for (const r of n) this._commandMap.set(r, {
            providerId: t,
            provider: e
          });
          this._refreshRouter(), this._emitCommandProviderChanges(t, n, "registered");
        }
        unregisterEverythingProvider(t, e) {
          const n = [];
          for (const i of e) {
            const r = this._commandMap.get(i);
            r && r.providerId === t && (this._commandMap.delete(i), n.push(i));
          }
          this._refreshRouter(), this._emitCommandProviderChanges(t, n, "unregistered");
        }
        unregisterEverythingProviderById(t) {
          let e = !1;
          const n = [];
          for (const [i, r] of Array.from(this._commandMap.entries())) r.providerId === t && (this._commandMap.delete(i), e = !0, n.push(i));
          e && (this._refreshRouter(), this._emitCommandProviderChanges(t, n, "unregistered"));
        }
        _refreshRouter() {
          if (this._commandMap.size === 0) {
            this.provider = void 0;
            return;
          }
          this._routerProvider = {
            supportedCommands: Array.from(this._commandMap.keys()),
            runCommand: this._routerProvider.runCommand
          }, this.provider = this._routerProvider;
        }
        get onlyLocalProvider() {
          if (this._onlyLocalProvider || this._onlyLocalOverrideMap.size > 0) return this._onlyLocalRouterProvider;
        }
        registerEverythingProviderAllLocal(t) {
          this._onlyLocalProvider = t;
        }
        unregisterEverythingProviderAllLocal() {
          this._onlyLocalProvider = void 0;
        }
        registerEverythingProviderAllLocalOverride(t, e, n) {
          if (n.length === 0) throw new Error("EverythingProviderAllLocal override must declare at least one supported command");
          const i = new Set();
          for (const r of n) {
            if (i.has(r)) throw new Error(`EverythingProviderAllLocal override command '${r}' listed more than once in registration request`);
            i.add(r);
            const s = this._onlyLocalOverrideMap.get(r);
            if (s) throw new Error(`EverythingProviderAllLocal override command '${r}' already registered by provider ${s.providerId}`);
          }
          for (const r of n) this._onlyLocalOverrideMap.set(r, {
            providerId: t,
            provider: e
          });
        }
        unregisterEverythingProviderAllLocalOverride(t, e) {
          for (const n of e) {
            const i = this._onlyLocalOverrideMap.get(n);
            i && i.providerId === t && this._onlyLocalOverrideMap.delete(n);
          }
        }
        async waitForEverythingProvider(t) {
          return this.provider ? this.provider : new Promise((e, n) => {
            const i = Date.now(),
              r = () => {
                if (this.provider) {
                  e(this.provider);
                  return;
                }
                if (Date.now() - i >= t) {
                  n(new Error("Timeout waiting for EverythingProvider"));
                  return;
                }
                setTimeout(r, 100);
              };
            r();
          });
        }
        async waitForOnlyLocalProvider(t) {
          return this.onlyLocalProvider ? this.onlyLocalProvider : new Promise((e, n) => {
            const i = Date.now(),
              r = () => {
                if (this.onlyLocalProvider) {
                  e(this.onlyLocalProvider);
                  return;
                }
                if (Date.now() - i >= t) {
                  n(new Error("Timeout waiting for OnlyLocalProvider"));
                  return;
                }
                setTimeout(r, 100);
              };
            r();
          });
        }
        async waitForCommandEverythingProvider(t, e) {
          const n = this._commandMap.get(e)?.provider;
          if (n) return n;
          if (t <= 0) throw new Error(`Timeout waiting for EverythingProvider with command '${e}'`);
          if (this._store.isDisposed) throw new Error(`EverythingProviderService is disposed; cannot wait for command '${e}'`);
          return new Promise((i, r) => {
            const s = new Pt(),
              o = () => {
                s.dispose();
              };
            s.add(this.onDidChangeCommandProvider(a => {
              if (a.command !== e || a.state !== "registered") return;
              const l = this._commandMap.get(e)?.provider;
              l && (o(), i(l));
            })), s.add($l(() => {
              o(), r(new Error(`Timeout waiting for EverythingProvider with command '${e}'`));
            }, t));
          });
        }
      }, Cn(vX, gil, 1);
    }
  });
function vil(t) {
  switch (t) {
    case "win32-x64":
      return "Windows 64 bit";
    case "win32-arm64":
      return "Windows ARM";
    case "linux-x64":
      return "Linux 64 bit";
    case "linux-arm64":
      return "Linux ARM 64";
    case "linux-armhf":
      return "Linux ARM";
    case "alpine-x64":
      return "Alpine Linux 64 bit";
    case "alpine-arm64":
      return "Alpine ARM 64";
    case "darwin-x64":
      return "Mac";
    case "darwin-arm64":
      return "Mac Silicon";
    case "web":
      return "Web";
    case "universal":
      return "universal";
    case "unknown":
      return "unknown";
    case "undefined":
      return "undefined";
  }
}
function kNk(t) {
  switch (t) {
    case "win32-x64":
      return "win32-x64";
    case "win32-arm64":
      return "win32-arm64";
    case "linux-x64":
      return "linux-x64";
    case "linux-arm64":
      return "linux-arm64";
    case "linux-armhf":
      return "linux-armhf";
    case "alpine-x64":
      return "alpine-x64";
    case "alpine-arm64":
      return "alpine-arm64";
    case "darwin-x64":
      return "darwin-x64";
    case "darwin-arm64":
      return "darwin-arm64";
    case "web":
      return "web";
    case "universal":
      return "universal";
    default:
      return "unknown";
  }
}
function Ksf(t, e) {
  switch (t) {
    case EC.Windows:
      return e === "x64" ? "win32-x64" : e === "arm64" ? "win32-arm64" : "unknown";
    case EC.Linux:
      return e === "x64" ? "linux-x64" : e === "arm64" ? "linux-arm64" : e === "arm" ? "linux-armhf" : "unknown";
    case "alpine":
      return e === "x64" ? "alpine-x64" : e === "arm64" ? "alpine-arm64" : "unknown";
    case EC.Mac:
      return e === "x64" ? "darwin-x64" : e === "arm64" ? "darwin-arm64" : "unknown";
    case EC.Web:
      return "web";
  }
}
function zxn(t, e) {
  return e === "web" && !t.includes("web");
}
function qrs(t, e, n) {
  return zxn(e, n) ? !1 : t === "undefined" || t === "universal" ? !0 : t === "unknown" ? !1 : t === n;
}
function wNk(t) {
  return t && typeof t == "object" && typeof t.id == "string" && (!t.uuid || typeof t.uuid == "string");
}
var nVt,
  iVt,
  _il,
  zrs,
  i4e,
  REi,
  bil,
  Ysf,
  $D,
  PEi,
  yil,
  GB,
  hL,
  UTt,
  Sil,
  Vxn,
  Xsf,
  Yae,
  Qsf,
  CNk,
  kil,
  wil,
  rVt,
  Cil,
  By = L({
    "extensionManagement.js"() {
      "use strict";

      E(), Ri(), Lt(), kt(), nVt = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$", iVt = new RegExp(nVt), _il = "__web_extension", zrs = "skipWalkthrough", i4e = "skipPublisherTrust", REi = "extensionInstallSource", bil = "dependecyOrPackExtensionInstall", Ysf = "clientTargetPlatform", $D = Qn("extensionGalleryService"), PEi = class extends Error {
        constructor(t, e) {
          super(t), this.code = e, this.name = e;
        }
      }, yil = (t => (t.NotFound = "NotFound", t.Unsupported = "Unsupported", t.Deprecated = "Deprecated", t.Malicious = "Malicious", t.Incompatible = "Incompatible", t.IncompatibleApi = "IncompatibleApi", t.IncompatibleTargetPlatform = "IncompatibleTargetPlatform", t.ReleaseVersionNotFound = "ReleaseVersionNotFound", t.Invalid = "Invalid", t.Download = "Download", t.DownloadSignature = "DownloadSignature", t.DownloadFailedWriting = "DownloadFailedWriting", t.UpdateMetadata = "UpdateMetadata", t.Extract = "Extract", t.Scanning = "Scanning", t.ScanningExtension = "ScanningExtension", t.ReadRemoved = "ReadRemoved", t.UnsetRemoved = "UnsetRemoved", t.Delete = "Delete", t.Rename = "Rename", t.IntializeDefaultProfile = "IntializeDefaultProfile", t.AddToProfile = "AddToProfile", t.InstalledExtensionNotFound = "InstalledExtensionNotFound", t.PostInstall = "PostInstall", t.CorruptZip = "CorruptZip", t.IncompleteZip = "IncompleteZip", t.PackageNotSigned = "PackageNotSigned", t.SignatureVerificationInternal = "SignatureVerificationInternal", t.SignatureVerificationFailed = "SignatureVerificationFailed", t.NotAllowed = "NotAllowed", t.Gallery = "Gallery", t.Cancelled = "Cancelled", t.Unknown = "Unknown", t.Internal = "Internal", t))(yil || {}), GB = class extends Error {
        constructor(t, e) {
          super(t), this.code = e, this.name = e;
        }
      }, hL = Qn("extensionManagementService"), UTt = "extensionsIdentifiers/disabled", Sil = "extensionsIdentifiers/enabled", Vxn = Qn("IGlobalExtensionEnablementService"), Xsf = Qn("IExtensionTipsService"), Yae = Qn("IAllowedExtensionsService"), Qsf = xt(1942, "Extensions"), CNk = xt(1943, "Preferences"), kil = "extensions.gallery.useUnpkgResourceApi", wil = "extensions.requestTimeout", rVt = "extensions.allowed", Cil = "extensions.installCooldownHours";
    }
  }),
  Til,
  MEi,
  DEi = L({
    "localModeDataImport.js"() {
      "use strict";

      E(), kt(), Til = "cursor/localModeDataImport.completed", MEi = Qn("localModeDataImportService");
    }
  }),
  jTt,
  sVt = L({
    "systemNotificationService.js"() {
      "use strict";

      E(), kt(), jTt = Qn("systemNotificationRendererService");
    }
  }),
  NEi,
  r4e,
  Zsf,
  qqe = L({
    "quickAccess.js"() {
      "use strict";

      E(), ho(), Ve(), To(), NEi = (t => (t[t.PRESERVE = 0] = "PRESERVE", t[t.LAST = 1] = "LAST", t))(NEi || {}), r4e = {
        Quickaccess: "workbench.contributions.quickaccess"
      }, Zsf = class {
        constructor() {
          this.providers = [], this.defaultProvider = void 0;
        }
        registerQuickAccessProvider(t) {
          return t.prefix.length === 0 ? this.defaultProvider = t : this.providers.push(t), this.providers.sort((e, n) => n.prefix.length - e.prefix.length), On(() => {
            this.providers.splice(this.providers.indexOf(t), 1), this.defaultProvider === t && (this.defaultProvider = void 0);
          });
        }
        getQuickAccessProviders() {
          return xm([this.defaultProvider, ...this.providers]);
        }
        getQuickAccessProvider(t) {
          return t && this.providers.find(n => t.startsWith(n.prefix)) || void 0 || this.defaultProvider;
        }
        clear() {
          const t = [...this.providers],
            e = this.defaultProvider;
          return this.providers = [], this.defaultProvider = void 0, () => {
            this.providers = t, this.defaultProvider = e;
          };
        }
      }, Ui.add(r4e.Quickaccess, new Zsf());
    }
  }),
  LEi,
  Jsf = L({
    "quickAccess.js"() {
      "use strict";

      E(), Xn(), fo(), qt(), Ve(), kt(), qqe(), Gu(), To(), LEi = class extends at {
        constructor(t, e) {
          super(), this.quickInputService = t, this.instantiationService = e, this.registry = Ui.as(r4e.Quickaccess), this.mapProviderToDescriptor = new Map(), this.lastAcceptedPickerValues = new Map(), this.visibleQuickAccess = void 0;
        }
        pick(t = "", e) {
          return this.doShowOrPick(t, !0, e);
        }
        show(t = "", e) {
          this.doShowOrPick(t, !1, e);
        }
        doShowOrPick(t, e, n) {
          const [i, r] = this.getOrInstantiateProvider(t, n?.enabledProviderPrefixes),
            s = this.visibleQuickAccess,
            o = s?.descriptor;
          if (s && r && o === r) {
            t !== r.prefix && !n?.preserveValue && (s.picker.value = t), this.adjustValueSelection(s.picker, r, n);
            return;
          }
          if (r && !n?.preserveValue) {
            let p;
            if (s && o && o !== r) {
              const f = s.value.substr(o.prefix.length);
              f && (p = `${r.prefix}${f}`);
            }
            if (!p) {
              const f = i?.defaultFilterValue;
              f === NEi.LAST ? p = this.lastAcceptedPickerValues.get(r) : typeof f == "string" && (p = `${r.prefix}${f}`);
            }
            typeof p == "string" && (t = p);
          }
          const a = s?.picker?.valueSelection,
            l = s?.picker?.value,
            c = new Pt(),
            u = c.add(this.quickInputService.createQuickPick({
              useSeparators: !0
            }));
          u.value = t, this.adjustValueSelection(u, r, n), u.placeholder = n?.placeholder ?? r?.placeholder, u.quickNavigate = n?.quickNavigateConfiguration, u.hideInput = !!u.quickNavigate && !s, (typeof n?.itemActivation == "number" || n?.quickNavigateConfiguration) && (u.itemActivation = n?.itemActivation ?? DW.SECOND), u.contextKey = r?.contextKey, u.filterValue = p => p.substring(r ? r.prefix.length : 0);
          let d;
          e && (d = new df(), c.add(sn.once(u.onWillAccept)(p => {
            p.veto(), u.hide();
          }))), c.add(this.registerPickerListeners(u, i, r, t, n));
          const h = c.add(new Al());
          if (i && c.add(i.provide(u, h.token, n?.providerOptions)), sn.once(u.onDidHide)(() => {
            u.selectedItems.length === 0 && h.cancel(), c.dispose(), d?.complete(u.selectedItems.slice(0));
          }), u.show(), a && l === t && (u.valueSelection = a), e) return d?.p;
        }
        adjustValueSelection(t, e, n) {
          let i;
          n?.preserveValue ? i = [t.value.length, t.value.length] : i = [e?.prefix.length ?? 0, t.value.length], t.valueSelection = i;
        }
        registerPickerListeners(t, e, n, i, r) {
          const s = new Pt(),
            o = this.visibleQuickAccess = {
              picker: t,
              descriptor: n,
              value: i
            };
          return s.add(On(() => {
            o === this.visibleQuickAccess && (this.visibleQuickAccess = void 0);
          })), s.add(t.onDidChangeValue(a => {
            const [l] = this.getOrInstantiateProvider(a, r?.enabledProviderPrefixes);
            l !== e ? this.show(a, {
              enabledProviderPrefixes: r?.enabledProviderPrefixes,
              preserveValue: !0,
              providerOptions: r?.providerOptions
            }) : o.value = a;
          })), n && s.add(t.onDidAccept(() => {
            this.lastAcceptedPickerValues.set(n, t.value);
          })), s;
        }
        getOrInstantiateProvider(t, e) {
          const n = this.registry.getQuickAccessProvider(t);
          if (!n || e && !e?.includes(n.prefix)) return [void 0, void 0];
          let i = this.mapProviderToDescriptor.get(n);
          return i || (i = this.instantiationService.createInstance(n.ctor), this.mapProviderToDescriptor.set(n, i)), [i, n];
        }
      }, LEi = Ae([F(0, Pl), F(1, _n)], LEi);
    }
  });
function TNk(t) {
  return !!t.forwardPort;
}
function Vrs(t) {
  if (t.scheme !== "http" && t.scheme !== "https") return;
  const e = /^(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d+)$/.exec(t.authority);
  if (e) return {
    address: e[1],
    port: +e[2]
  };
}
function ENk(t) {
  if (t.scheme !== "http" && t.scheme !== "https" || !t.query) return;
  const e = t.query.split("&");
  for (const n of e) {
    const i = n.split("=")[1];
    if (/^https?:/.exec(i)) {
      const r = Vrs(st.parse(i));
      if (r) return r;
    }
  }
}
function s4e(t) {
  return Xxn.indexOf(t) >= 0;
}
function Kxn(t) {
  const e = t.scheme.toLowerCase();
  if (e !== "http" && e !== "https") return !1;
  try {
    const n = new URL(t.toString()).hostname.toLowerCase(),
      i = (n.startsWith("[") && n.endsWith("]") ? n.slice(1, -1) : n).replace(/\.$/, "");
    return s4e(i) || TPe(i) || i.endsWith(".localhost") || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(i);
  } catch {
    return !1;
  }
}
function Yxn(t) {
  try {
    if (!Kxn(st.parse(t))) return;
    const e = new URL(t);
    return Number(e.port || (e.protocol === "https:" ? 443 : 80));
  } catch {
    return;
  }
}
function OEi(t) {
  try {
    const e = new URL(t),
      n = e.hostname.toLowerCase(),
      i = n.startsWith("[") && n.endsWith("]") ? n.slice(1, -1) : n;
    return TPe(i) ? (e.hostname = "localhost", e.toString()) : t;
  } catch {
    return t;
  }
}
function eof(t, e) {
  try {
    const n = st.parse(OEi(t.toString())).authority.toLowerCase(),
      i = st.parse(OEi(e)).authority.toLowerCase();
    return i.length > 0 && n === i;
  } catch {
    return !1;
  }
}
function TPe(t) {
  return FEi.indexOf(t) >= 0;
}
function INk(t, e, n, i) {
  if (n === Ju.Windows) return !1;
  if (n === Ju.Macintosh && TPe(e)) {
    const r = /(\d+)\.(\d+)\.(\d+)/g.exec(i);
    if (r?.length === 4 && parseInt(r[1]) >= 18) return !1;
  }
  return t < 1024;
}
var e5,
  xNk,
  lU,
  xpe,
  $Tt,
  Xxn,
  FEi,
  tof,
  Krs,
  PO = L({
    "tunnel.js"() {
      "use strict";

      E(), qt(), Ve(), Ri(), Sn(), ur(), kt(), Xi(), e5 = Qn("tunnelService"), xNk = Qn("sharedTunnelsService"), lU = (t => (t.Http = "http", t.Https = "https", t))(lU || {}), xpe = (t => (t.ConstantPrivate = "constantPrivate", t.Private = "private", t.Public = "public", t))(xpe || {}), $Tt = (t => (t[t.Notify = 1] = "Notify", t[t.OpenBrowser = 2] = "OpenBrowser", t[t.OpenPreview = 3] = "OpenPreview", t[t.Silent = 4] = "Silent", t[t.Ignore = 5] = "Ignore", t[t.OpenBrowserOnce = 6] = "OpenBrowserOnce", t))($Tt || {}), Xxn = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"], FEi = ["0.0.0.0", "0:0:0:0:0:0:0:0", "::"], tof = class {
        constructor(t, e, n) {
          this.remoteAddress = t, this.localAddress = e, this._dispose = n, this._onDispose = new Ze(), this.onDidDispose = this._onDispose.event;
        }
        dispose() {
          return this._onDispose.fire(), this._dispose();
        }
      }, Krs = class extends at {
        constructor(t, e) {
          super(), this.logService = t, this.configurationService = e, this._onTunnelOpened = this._register(new Ze()), this.onTunnelOpened = this._onTunnelOpened.event, this._onTunnelClosed = this._register(new Ze()), this.onTunnelClosed = this._onTunnelClosed.event, this._onAddedTunnelProvider = this._register(new Ze()), this.onAddedTunnelProvider = this._onAddedTunnelProvider.event, this._tunnels = new Map(), this._canElevate = !1, this._canChangeProtocol = !0, this._privacyOptions = [], this._factoryInProgress = new Set();
        }
        get hasTunnelProvider() {
          return !!this._tunnelProvider;
        }
        get defaultTunnelHost() {
          const t = this.configurationService.getValue("remote.localPortHost");
          return !t || t === "localhost" ? "127.0.0.1" : "0.0.0.0";
        }
        setTunnelProvider(t) {
          return this._tunnelProvider = t, t ? (this._onAddedTunnelProvider.fire(), {
            dispose: () => {
              this._tunnelProvider === t && (this._tunnelProvider = void 0, this._canElevate = !1, this._privacyOptions = []);
            }
          }) : (this._canElevate = !1, this._privacyOptions = [], this._onAddedTunnelProvider.fire(), {
            dispose: () => {}
          });
        }
        setTunnelFeatures(t) {
          this._canElevate = t.elevation, this._privacyOptions = t.privacyOptions, this._canChangeProtocol = t.protocol;
        }
        get canChangeProtocol() {
          return this._canChangeProtocol;
        }
        get canElevate() {
          return this._canElevate;
        }
        get canChangePrivacy() {
          return this._privacyOptions.length > 0;
        }
        get privacyOptions() {
          return this._privacyOptions;
        }
        get tunnels() {
          return this.getTunnels();
        }
        async getTunnels() {
          const t = [],
            e = Array.from(this._tunnels.values());
          for (const n of e) {
            const i = Array.from(n.values());
            for (const r of i) {
              const s = await r.value;
              s && typeof s != "string" && t.push(s);
            }
          }
          return t;
        }
        async dispose() {
          super.dispose();
          for (const t of this._tunnels.values()) {
            for (const {
              value: e
            } of t.values()) await e.then(n => typeof n != "string" ? n?.dispose() : void 0);
            t.clear();
          }
          this._tunnels.clear();
        }
        setEnvironmentTunnel(t, e, n, i, r) {
          this.addTunnelToMap(t, e, Promise.resolve({
            tunnelRemoteHost: t,
            tunnelRemotePort: e,
            localAddress: n,
            privacy: i,
            protocol: r,
            dispose: () => Promise.resolve()
          }));
        }
        async getExistingTunnel(t, e) {
          (TPe(t) || s4e(t)) && (t = Xxn[0]);
          const n = this.getTunnelFromMap(t, e);
          if (n) return ++n.refcount, n.value;
        }
        openTunnel(t, e, n, i, r, s = !1, o, a) {
          this.logService.trace(`ForwardedPorts: (TunnelService) openTunnel request for ${e}:${n} on local port ${r}.`);
          const l = this._tunnelProvider ?? t;
          if (!l) return;
          if (e || (e = "localhost"), i || (i = this.defaultTunnelHost), this._tunnelProvider && this._factoryInProgress.has(n)) {
            this.logService.debug("ForwardedPorts: (TunnelService) Another call to create a tunnel with the same address has occurred before the last one completed. This call will be ignored.");
            return;
          }
          const c = this.retainOrCreateTunnel(l, e, n, i, r, s, o, a);
          return c ? c.then(u => {
            if (u) {
              if (typeof u == "string") return this.logService.trace("ForwardedPorts: (TunnelService) The tunnel provider returned an error when creating the tunnel."), this.removeEmptyOrErrorTunnelFromMap(e, n), u;
            } else {
              this.logService.trace("ForwardedPorts: (TunnelService) New tunnel is undefined."), this.removeEmptyOrErrorTunnelFromMap(e, n);
              return;
            }
            this.logService.trace("ForwardedPorts: (TunnelService) New tunnel established.");
            const d = this.makeTunnel(u);
            return (u.tunnelRemoteHost !== e || u.tunnelRemotePort !== n) && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Host or port mismatch."), o && u.privacy !== o && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Privacy mismatch."), this._onTunnelOpened.fire(d), d;
          }) : (this.logService.trace("ForwardedPorts: (TunnelService) Tunnel was not created."), c);
        }
        makeTunnel(t) {
          return {
            tunnelRemotePort: t.tunnelRemotePort,
            tunnelRemoteHost: t.tunnelRemoteHost,
            tunnelLocalPort: t.tunnelLocalPort,
            localAddress: t.localAddress,
            privacy: t.privacy,
            protocol: t.protocol,
            dispose: async () => {
              this.logService.trace(`ForwardedPorts: (TunnelService) dispose request for ${t.tunnelRemoteHost}:${t.tunnelRemotePort} `);
              const e = this._tunnels.get(t.tunnelRemoteHost);
              if (e) {
                const n = e.get(t.tunnelRemotePort);
                n && (n.refcount--, await this.tryDisposeTunnel(t.tunnelRemoteHost, t.tunnelRemotePort, n));
              }
            }
          };
        }
        async tryDisposeTunnel(t, e, n) {
          if (n.refcount <= 0) {
            this.logService.trace(`ForwardedPorts: (TunnelService) Tunnel is being disposed ${t}:${e}.`);
            const i = n.value.then(async r => {
              r && typeof r != "string" && (await r.dispose(!0), this._onTunnelClosed.fire({
                host: r.tunnelRemoteHost,
                port: r.tunnelRemotePort
              }));
            });
            return this._tunnels.has(t) && this._tunnels.get(t).delete(e), i;
          }
        }
        async closeTunnel(t, e) {
          this.logService.trace(`ForwardedPorts: (TunnelService) close request for ${t}:${e} `);
          const n = this._tunnels.get(t);
          if (n && n.has(e)) {
            const i = n.get(e);
            i.refcount = 0, await this.tryDisposeTunnel(t, e, i);
          }
        }
        addTunnelToMap(t, e, n) {
          this._tunnels.has(t) || this._tunnels.set(t, new Map()), this._tunnels.get(t).set(e, {
            refcount: 1,
            value: n
          });
        }
        async removeEmptyOrErrorTunnelFromMap(t, e) {
          const n = this._tunnels.get(t);
          if (n) {
            const i = n.get(e),
              r = i ? await i.value : void 0;
            (!r || typeof r == "string") && n.delete(e), n.size === 0 && this._tunnels.delete(t);
          }
        }
        getTunnelFromMap(t, e) {
          const n = [t];
          s4e(t) ? (n.push(...Xxn), n.push(...FEi)) : TPe(t) && n.push(...FEi);
          const i = n.map(r => this._tunnels.get(r));
          for (const r of i) {
            const s = r?.get(e);
            if (s) return s;
          }
        }
        canTunnel(t) {
          return !!Vrs(t);
        }
        createWithProvider(t, e, n, i, r, s, o) {
          this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel with provider ${e}:${n} on local port ${i}.`);
          const a = n;
          this._factoryInProgress.add(a);
          const l = i === void 0 ? n : i,
            c = {
              elevationRequired: r ? this.isPortPrivileged(l) : !1
            },
            u = {
              remoteAddress: {
                host: e,
                port: n
              },
              localAddressPort: i,
              privacy: s,
              public: s ? s !== "private" : void 0,
              protocol: o
            },
            d = t.forwardPort(u, c);
          return d ? (this.addTunnelToMap(e, n, d), d.finally(() => {
            this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created by provider."), this._factoryInProgress.delete(a);
          })) : this._factoryInProgress.delete(a), d;
        }
      }, Krs = Ae([F(0, Ni), F(1, fi)], Krs);
    }
  });
function Qxn(t) {
  return t.type === "ready" ? t.update.productVersion || t.update.version : void 0;
}
var nof,
  pL,
  Eil,
  Yrs,
  g$ = L({
    "update.js"() {
      "use strict";

      E(), Eo(), kt(), nof = {
        Uninitialized: {
          type: "uninitialized"
        },
        Disabled: t => ({
          type: "disabled",
          reason: t
        }),
        Idle: (t, e) => ({
          type: "idle",
          updateType: t,
          error: e
        }),
        CheckingForUpdates: t => ({
          type: "checking for updates",
          explicit: t
        }),
        AvailableForDownload: t => ({
          type: "available for download",
          update: t
        }),
        PackageUpdateAvailable: (t, e) => ({
          type: "available for download",
          update: t,
          packageManager: e
        }),
        Downloading: {
          type: "downloading"
        },
        Downloaded: t => ({
          type: "downloaded",
          update: t
        }),
        Updating: t => ({
          type: "updating",
          update: t
        }),
        Ready: t => ({
          type: "ready",
          update: t
        })
      }, pL = Qn("updateService"), Eil = "cursor.update.events", Yrs = "cursor.update.lastInstallFailed";
    }
  }),
  Tbe,
  EPe = L({
    "url.js"() {
      "use strict";

      E(), kt(), Tbe = Qn("urlService");
    }
  });
function Iil(t, e = !1) {
  let n = 0;
  const i = t.length;
  let r = "",
    s = 0,
    o = 16,
    a = 0;
  function l(g) {
    let _ = 0,
      b = 0;
    for (; _ < g;) {
      const y = t.charCodeAt(n);
      if (y >= 48 && y <= 57) b = b * 16 + y - 48;else if (y >= 65 && y <= 70) b = b * 16 + y - 65 + 10;else if (y >= 97 && y <= 102) b = b * 16 + y - 97 + 10;else break;
      n++, _++;
    }
    return _ < g && (b = -1), b;
  }
  function c(g) {
    n = g, r = "", s = 0, o = 16, a = 0;
  }
  function u() {
    const g = n;
    if (t.charCodeAt(n) === 48) n++;else for (n++; n < t.length && Zxn(t.charCodeAt(n));) n++;
    if (n < t.length && t.charCodeAt(n) === 46) if (n++, n < t.length && Zxn(t.charCodeAt(n))) for (n++; n < t.length && Zxn(t.charCodeAt(n));) n++;else return a = 3, t.substring(g, n);
    let _ = n;
    if (n < t.length && (t.charCodeAt(n) === 69 || t.charCodeAt(n) === 101)) if (n++, (n < t.length && t.charCodeAt(n) === 43 || t.charCodeAt(n) === 45) && n++, n < t.length && Zxn(t.charCodeAt(n))) {
      for (n++; n < t.length && Zxn(t.charCodeAt(n));) n++;
      _ = n;
    } else a = 3;
    return t.substring(g, _);
  }
  function d() {
    let g = "",
      _ = n;
    for (;;) {
      if (n >= i) {
        g += t.substring(_, n), a = 2;
        break;
      }
      const b = t.charCodeAt(n);
      if (b === 34) {
        g += t.substring(_, n), n++;
        break;
      }
      if (b === 92) {
        if (g += t.substring(_, n), n++, n >= i) {
          a = 2;
          break;
        }
        switch (t.charCodeAt(n++)) {
          case 34:
            g += '"';
            break;
          case 92:
            g += "\\";
            break;
          case 47:
            g += "/";
            break;
          case 98:
            g += "\b";
            break;
          case 102:
            g += "\f";
            break;
          case 110:
            g += `
`;
            break;
          case 114:
            g += "\r";
            break;
          case 116:
            g += "	";
            break;
          case 117:
            {
              const S = l(4);
              S >= 0 ? g += String.fromCharCode(S) : a = 4;
              break;
            }
          default:
            a = 5;
        }
        _ = n;
        continue;
      }
      if (b >= 0 && b <= 31) if (Xrs(b)) {
        g += t.substring(_, n), a = 2;
        break;
      } else a = 6;
      n++;
    }
    return g;
  }
  function h() {
    if (r = "", a = 0, s = n, n >= i) return s = i, o = 17;
    let g = t.charCodeAt(n);
    if (xil(g)) {
      do n++, r += String.fromCharCode(g), g = t.charCodeAt(n); while (xil(g));
      return o = 15;
    }
    if (Xrs(g)) return n++, r += String.fromCharCode(g), g === 13 && t.charCodeAt(n) === 10 && (n++, r += `
`), o = 14;
    switch (g) {
      case 123:
        return n++, o = 1;
      case 125:
        return n++, o = 2;
      case 91:
        return n++, o = 3;
      case 93:
        return n++, o = 4;
      case 58:
        return n++, o = 6;
      case 44:
        return n++, o = 5;
      case 34:
        return n++, r = d(), o = 10;
      case 47:
        {
          const _ = n - 1;
          if (t.charCodeAt(n + 1) === 47) {
            for (n += 2; n < i && !Xrs(t.charCodeAt(n));) n++;
            return r = t.substring(_, n), o = 12;
          }
          if (t.charCodeAt(n + 1) === 42) {
            n += 2;
            const b = i - 1;
            let y = !1;
            for (; n < b;) {
              if (t.charCodeAt(n) === 42 && t.charCodeAt(n + 1) === 47) {
                n += 2, y = !0;
                break;
              }
              n++;
            }
            return y || (n++, a = 1), r = t.substring(_, n), o = 13;
          }
          return r += String.fromCharCode(g), n++, o = 16;
        }
      case 45:
        if (r += String.fromCharCode(g), n++, n === i || !Zxn(t.charCodeAt(n))) return o = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return r += u(), o = 11;
      default:
        for (; n < i && p(g);) n++, g = t.charCodeAt(n);
        if (s !== n) {
          switch (r = t.substring(s, n), r) {
            case "true":
              return o = 8;
            case "false":
              return o = 9;
            case "null":
              return o = 7;
          }
          return o = 16;
        }
        return r += String.fromCharCode(g), n++, o = 16;
    }
  }
  function p(g) {
    if (xil(g) || Xrs(g)) return !1;
    switch (g) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function f() {
    let g;
    do g = h(); while (g >= 12 && g <= 15);
    return g;
  }
  return {
    setPosition: c,
    getPosition: () => n,
    scan: e ? f : h,
    getToken: () => o,
    getTokenValue: () => r,
    getTokenOffset: () => s,
    getTokenLength: () => n - s,
    getTokenError: () => a
  };
}
function xil(t) {
  return t === 32 || t === 9 || t === 11 || t === 12 || t === 160 || t === 5760 || t >= 8192 && t <= 8203 || t === 8239 || t === 8287 || t === 12288 || t === 65279;
}
function Xrs(t) {
  return t === 10 || t === 13 || t === 8232 || t === 8233;
}
function Zxn(t) {
  return t >= 48 && t <= 57;
}