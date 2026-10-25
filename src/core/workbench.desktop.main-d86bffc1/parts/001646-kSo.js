function kSo(e) {
  const t = e?.top,
    n = e?.left,
    i = document.createElement("div");
  return i.style.position = "absolute", t !== null && (i.style.top = t ?? "0"), n !== null && (i.style.left = n ?? "0"), e?.bottom && (i.style.bottom = e.bottom), i.style.zIndex = e?.zIndex ?? "2552", i;
}
var HG,
  Nbe = W({
    "webConstants.js"() {
      "use strict";

      I(), HG = new Map();
    }
  }),
  Fv,
  Mnt,
  L_ = W({
    "textResourceConfiguration.js"() {
      "use strict";

      I(), nt(), Fv = vn("textResourceConfigurationService"), Mnt = vn("textResourcePropertiesService");
    }
  }),
  tph = {};
rc(tph, {
  EverythingProviderService: () => wSo,
  IEverythingProviderService: () => oH
});
var oH,
  wSo,
  yZ = W({
    "aiEverythingProviderService.js"() {
      "use strict";

      I(), gn(), Ct(), we(), Mn(), nt(), oH = vn("everythingProviderService"), wSo = class extends Ee {
        constructor() {
          super(), this._onDidChangeCommandProvider = this._register(new be()), this.onDidChangeCommandProvider = this._onDidChangeCommandProvider.event, this._commandProviderGeneration = 0, this._routerProvider = {
            supportedCommands: [],
            runCommand: (e, t, n) => {
              const i = this._commandMap.get(e);
              return i ? i.provider.runCommand(e, t, n) : Promise.resolve(void 0);
            }
          }, this._commandMap = new Map(), this._onlyLocalOverrideMap = new Map(), this._onlyLocalRouterProvider = {
            runCommand: (e, t) => {
              const n = this._onlyLocalOverrideMap.get(e);
              return n ? n.provider.runCommand(e, t) : this._onlyLocalProvider?.runCommand(e, t) ?? Promise.resolve(void 0);
            }
          };
        }
        _emitCommandProviderChanges(e, t, n) {
          for (const i of t) this._commandProviderGeneration++, this._onDidChangeCommandProvider.fire({
            providerId: e,
            command: i,
            state: n,
            generation: this._commandProviderGeneration
          });
        }
        registerEverythingProvider(e, t, n) {
          if (n.length === 0) throw new Error("EverythingProvider must declare at least one supported command");
          const i = new Set();
          for (const r of n) {
            if (i.has(r)) throw new Error(`EverythingProvider command '${r}' listed more than once in registration request`);
            i.add(r);
            const s = this._commandMap.get(r);
            if (s) throw new Error(`EverythingProvider command '${r}' already registered by provider ${s.providerId}`);
          }
          for (const r of n) this._commandMap.set(r, {
            providerId: e,
            provider: t
          });
          this._refreshRouter(), this._emitCommandProviderChanges(e, n, "registered");
        }
        unregisterEverythingProvider(e, t) {
          const n = [];
          for (const i of t) {
            const r = this._commandMap.get(i);
            r && r.providerId === e && (this._commandMap.delete(i), n.push(i));
          }
          this._refreshRouter(), this._emitCommandProviderChanges(e, n, "unregistered");
        }
        unregisterEverythingProviderById(e) {
          let t = !1;
          const n = [];
          for (const [i, r] of Array.from(this._commandMap.entries())) r.providerId === e && (this._commandMap.delete(i), t = !0, n.push(i));
          t && (this._refreshRouter(), this._emitCommandProviderChanges(e, n, "unregistered"));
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
        registerEverythingProviderAllLocal(e) {
          this._onlyLocalProvider = e;
        }
        unregisterEverythingProviderAllLocal() {
          this._onlyLocalProvider = void 0;
        }
        registerEverythingProviderAllLocalOverride(e, t, n) {
          if (n.length === 0) throw new Error("EverythingProviderAllLocal override must declare at least one supported command");
          const i = new Set();
          for (const r of n) {
            if (i.has(r)) throw new Error(`EverythingProviderAllLocal override command '${r}' listed more than once in registration request`);
            i.add(r);
            const s = this._onlyLocalOverrideMap.get(r);
            if (s) throw new Error(`EverythingProviderAllLocal override command '${r}' already registered by provider ${s.providerId}`);
          }
          for (const r of n) this._onlyLocalOverrideMap.set(r, {
            providerId: e,
            provider: t
          });
        }
        unregisterEverythingProviderAllLocalOverride(e, t) {
          for (const n of t) {
            const i = this._onlyLocalOverrideMap.get(n);
            i && i.providerId === e && this._onlyLocalOverrideMap.delete(n);
          }
        }
        async waitForEverythingProvider(e) {
          return this.provider ? this.provider : new Promise((t, n) => {
            const i = Date.now(),
              r = () => {
                if (this.provider) {
                  t(this.provider);
                  return;
                }
                if (Date.now() - i >= e) {
                  n(new Error("Timeout waiting for EverythingProvider"));
                  return;
                }
                setTimeout(r, 100);
              };
            r();
          });
        }
        async waitForOnlyLocalProvider(e) {
          return this.onlyLocalProvider ? this.onlyLocalProvider : new Promise((t, n) => {
            const i = Date.now(),
              r = () => {
                if (this.onlyLocalProvider) {
                  t(this.onlyLocalProvider);
                  return;
                }
                if (Date.now() - i >= e) {
                  n(new Error("Timeout waiting for OnlyLocalProvider"));
                  return;
                }
                setTimeout(r, 100);
              };
            r();
          });
        }
        async waitForCommandEverythingProvider(e, t) {
          const n = this._commandMap.get(t)?.provider;
          if (n) return n;
          if (e <= 0) throw new Error(`Timeout waiting for EverythingProvider with command '${t}'`);
          if (this._store.isDisposed) throw new Error(`EverythingProviderService is disposed; cannot wait for command '${t}'`);
          return new Promise((i, r) => {
            const s = new We(),
              o = () => {
                s.dispose();
              };
            s.add(this.onDidChangeCommandProvider(a => {
              if (a.command !== t || a.state !== "registered") return;
              const c = this._commandMap.get(t)?.provider;
              c && (o(), i(c));
            })), s.add(nl(() => {
              o(), r(new Error(`Timeout waiting for EverythingProvider with command '${t}'`));
            }, e));
          });
        }
      }, un(oH, wSo, 1);
    }
  });
function AZi(e) {
  switch (e) {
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
function Po_(e) {
  switch (e) {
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
function nph(e, t) {
  switch (e) {
    case dS.Windows:
      return t === "x64" ? "win32-x64" : t === "arm64" ? "win32-arm64" : "unknown";
    case dS.Linux:
      return t === "x64" ? "linux-x64" : t === "arm64" ? "linux-arm64" : t === "arm" ? "linux-armhf" : "unknown";
    case "alpine":
      return t === "x64" ? "alpine-x64" : t === "arm64" ? "alpine-arm64" : "unknown";
    case dS.Mac:
      return t === "x64" ? "darwin-x64" : t === "arm64" ? "darwin-arm64" : "unknown";
    case dS.Web:
      return "web";
  }
}
function nqt(e, t) {
  return t === "web" && !e.includes("web");
}
function RZi(e, t, n) {
  return nqt(t, n) ? !1 : e === "undefined" || e === "universal" ? !0 : e === "unknown" ? !1 : e === n;
}
function Lo_(e) {
  return e && typeof e == "object" && typeof e.id == "string" && (!e.uuid || typeof e.uuid == "string");
}
async function iph(e, t) {
  let n;
  try {
    n = await t.resolve(e);
  } catch (i) {
    if (i.fileOperationResult === 1) return 0;
    throw i;
  }
  return n.children ? (await Promise.all(n.children.map(r => iph(r.resource, t)))).reduce((r, s) => r + s, 0) : n.size ?? 0;
}
var Dnt,
  M0t,
  CSo,
  MZi,
  $Te,
  uBn,
  TSo,
  rph,
  l0,
  iqt,
  ESo,
  xF,
  KE,
  Pnt,
  ISo,
  rqt,
  DZi,
  c4,
  WM,
  xSo,
  ASo,
  RSo,
  D0t,
  MSo,
  Bg = W({
    "extensionManagement.js"() {
      "use strict";

      I(), qn(), ut(), nt(), Dnt = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$", M0t = new RegExp(Dnt), CSo = "__web_extension", MZi = "skipWalkthrough", $Te = "skipPublisherTrust", uBn = "extensionInstallSource", TSo = "dependecyOrPackExtensionInstall", rph = "clientTargetPlatform", l0 = vn("extensionGalleryService"), iqt = class extends Error {
        constructor(e, t) {
          super(e), this.code = t, this.name = t;
        }
      }, ESo = (e => (e.NotFound = "NotFound", e.Unsupported = "Unsupported", e.Deprecated = "Deprecated", e.Malicious = "Malicious", e.Incompatible = "Incompatible", e.IncompatibleApi = "IncompatibleApi", e.IncompatibleTargetPlatform = "IncompatibleTargetPlatform", e.ReleaseVersionNotFound = "ReleaseVersionNotFound", e.Invalid = "Invalid", e.Download = "Download", e.DownloadSignature = "DownloadSignature", e.DownloadFailedWriting = "DownloadFailedWriting", e.UpdateMetadata = "UpdateMetadata", e.Extract = "Extract", e.Scanning = "Scanning", e.ScanningExtension = "ScanningExtension", e.ReadRemoved = "ReadRemoved", e.UnsetRemoved = "UnsetRemoved", e.Delete = "Delete", e.Rename = "Rename", e.IntializeDefaultProfile = "IntializeDefaultProfile", e.AddToProfile = "AddToProfile", e.InstalledExtensionNotFound = "InstalledExtensionNotFound", e.PostInstall = "PostInstall", e.CorruptZip = "CorruptZip", e.IncompleteZip = "IncompleteZip", e.PackageNotSigned = "PackageNotSigned", e.SignatureVerificationInternal = "SignatureVerificationInternal", e.SignatureVerificationFailed = "SignatureVerificationFailed", e.NotAllowed = "NotAllowed", e.Gallery = "Gallery", e.Cancelled = "Cancelled", e.Unknown = "Unknown", e.Internal = "Internal", e))(ESo || {}), xF = class extends Error {
        constructor(e, t) {
          super(e), this.code = t, this.name = t;
        }
      }, KE = vn("extensionManagementService"), Pnt = "extensionsIdentifiers/disabled", ISo = "extensionsIdentifiers/enabled", rqt = vn("IGlobalExtensionEnablementService"), DZi = vn("IExtensionTipsService"), c4 = vn("IAllowedExtensionsService"), WM = De(1942, "Extensions"), xSo = De(1943, "Preferences"), ASo = "extensions.gallery.useUnpkgResourceApi", RSo = "extensions.requestTimeout", D0t = "extensions.allowed", MSo = "extensions.installCooldownHours";
    }
  }),
  sph,
  PZi,
  LZi = W({
    "localModeDataImport.js"() {
      "use strict";

      I(), nt(), sph = "cursor/localModeDataImport.completed", PZi = vn("localModeDataImportService");
    }
  }),
  P0t,
  sqt = W({
    "systemNotificationService.js"() {
      "use strict";

      I(), nt(), P0t = vn("systemNotificationRendererService");
    }
  }),
  oqt,
  aH,
  oph,
  SZ = W({
    "quickAccess.js"() {
      "use strict";

      I(), br(), we(), pr(), oqt = (e => (e[e.PRESERVE = 0] = "PRESERVE", e[e.LAST = 1] = "LAST", e))(oqt || {}), aH = {
        Quickaccess: "workbench.contributions.quickaccess"
      }, oph = class {
        constructor() {
          this.providers = [], this.defaultProvider = void 0;
        }
        registerQuickAccessProvider(e) {
          return e.prefix.length === 0 ? this.defaultProvider = e : this.providers.push(e), this.providers.sort((t, n) => n.prefix.length - t.prefix.length), en(() => {
            this.providers.splice(this.providers.indexOf(e), 1), this.defaultProvider === e && (this.defaultProvider = void 0);
          });
        }
        getQuickAccessProviders() {
          return id([this.defaultProvider, ...this.providers]);
        }
        getQuickAccessProvider(e) {
          return e && this.providers.find(n => e.startsWith(n.prefix)) || void 0 || this.defaultProvider;
        }
        clear() {
          const e = [...this.providers],
            t = this.defaultProvider;
          return this.providers = [], this.defaultProvider = void 0, () => {
            this.providers = e, this.defaultProvider = t;
          };
        }
      }, yn.add(aH.Quickaccess, new oph());
    }
  }),
  dBn,
  aph = W({
    "quickAccess.js"() {
      "use strict";

      I(), gn(), Lr(), Ct(), we(), nt(), SZ(), tc(), pr(), dBn = class extends Ee {
        constructor(e, t) {
          super(), this.quickInputService = e, this.instantiationService = t, this.registry = yn.as(aH.Quickaccess), this.mapProviderToDescriptor = new Map(), this.lastAcceptedPickerValues = new Map(), this.visibleQuickAccess = void 0;
        }
        pick(e = "", t) {
          return this.doShowOrPick(e, !0, t);
        }
        show(e = "", t) {
          this.doShowOrPick(e, !1, t);
        }
        doShowOrPick(e, t, n) {
          const [i, r] = this.getOrInstantiateProvider(e, n?.enabledProviderPrefixes),
            s = this.visibleQuickAccess,
            o = s?.descriptor;
          if (s && r && o === r) {
            e !== r.prefix && !n?.preserveValue && (s.picker.value = e), this.adjustValueSelection(s.picker, r, n);
            return;
          }
          if (r && !n?.preserveValue) {
            let g;
            if (s && o && o !== r) {
              const f = s.value.substr(o.prefix.length);
              f && (g = `${r.prefix}${f}`);
            }
            if (!g) {
              const f = i?.defaultFilterValue;
              f === oqt.LAST ? g = this.lastAcceptedPickerValues.get(r) : typeof f == "string" && (g = `${r.prefix}${f}`);
            }
            typeof g == "string" && (e = g);
          }
          const a = s?.picker?.valueSelection,
            c = s?.picker?.value,
            l = new We(),
            u = l.add(this.quickInputService.createQuickPick({
              useSeparators: !0
            }));
          u.value = e, this.adjustValueSelection(u, r, n), u.placeholder = n?.placeholder ?? r?.placeholder, u.quickNavigate = n?.quickNavigateConfiguration, u.hideInput = !!u.quickNavigate && !s, (typeof n?.itemActivation == "number" || n?.quickNavigateConfiguration) && (u.itemActivation = n?.itemActivation ?? rG.SECOND), u.contextKey = r?.contextKey, u.filterValue = g => g.substring(r ? r.prefix.length : 0);
          let h;
          t && (h = new $p(), l.add(It.once(u.onWillAccept)(g => {
            g.veto(), u.hide();
          }))), l.add(this.registerPickerListeners(u, i, r, e, n));
          const p = l.add(new So());
          if (i && l.add(i.provide(u, p.token, n?.providerOptions)), It.once(u.onDidHide)(() => {
            u.selectedItems.length === 0 && p.cancel(), l.dispose(), h?.complete(u.selectedItems.slice(0));
          }), u.show(), a && c === e && (u.valueSelection = a), t) return h?.p;
        }
        adjustValueSelection(e, t, n) {
          let i;
          n?.preserveValue ? i = [e.value.length, e.value.length] : i = [t?.prefix.length ?? 0, e.value.length], e.valueSelection = i;
        }
        registerPickerListeners(e, t, n, i, r) {
          const s = new We(),
            o = this.visibleQuickAccess = {
              picker: e,
              descriptor: n,
              value: i
            };
          return s.add(en(() => {
            o === this.visibleQuickAccess && (this.visibleQuickAccess = void 0);
          })), s.add(e.onDidChangeValue(a => {
            const [c] = this.getOrInstantiateProvider(a, r?.enabledProviderPrefixes);
            c !== t ? this.show(a, {
              enabledProviderPrefixes: r?.enabledProviderPrefixes,
              preserveValue: !0,
              providerOptions: r?.providerOptions
            }) : o.value = a;
          })), n && s.add(e.onDidAccept(() => {
            this.lastAcceptedPickerValues.set(n, e.value);
          })), s;
        }
        getOrInstantiateProvider(e, t) {
          const n = this.registry.getQuickAccessProvider(e);
          if (!n || t && !t?.includes(n.prefix)) return [void 0, void 0];
          let i = this.mapProviderToDescriptor.get(n);
          return i || (i = this.instantiationService.createInstance(n.ctor), this.mapProviderToDescriptor.set(n, i)), [i, n];
        }
      }, dBn = re([C(0, Vs), C(1, wt)], dBn);
    }
  });
function No_(e) {
  return !!e.forwardPort;
}
function NZi(e) {
  if (e.scheme !== "http" && e.scheme !== "https") return;
  const t = /^(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d+)$/.exec(e.authority);
  if (t) return {
    address: t[1],
    port: +t[2]
  };
}
function Oo_(e) {
  if (e.scheme !== "http" && e.scheme !== "https" || !e.query) return;
  const t = e.query.split("&");
  for (const n of t) {
    const i = n.split("=")[1];
    if (/^https?:/.exec(i)) {
      const r = NZi(Ae.parse(i));
      if (r) return r;
    }
  }
}
function C7e(e) {
  return cqt.indexOf(e) >= 0;
}
function aqt(e) {
  const t = e.scheme.toLowerCase();
  if (t !== "http" && t !== "https") return !1;
  try {
    const n = new URL(e.toString()).hostname.toLowerCase(),
      i = (n.startsWith("[") && n.endsWith("]") ? n.slice(1, -1) : n).replace(/\.$/, "");
    return C7e(i) || JLe(i) || i.endsWith(".localhost") || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(i);
  } catch {
    return !1;
  }
}
function Fo_(e) {
  try {
    if (!aqt(Ae.parse(e))) return;
    const t = new URL(e);
    return Number(t.port || (t.protocol === "https:" ? 443 : 80));
  } catch {
    return;
  }
}
function hBn(e) {
  try {
    const t = new URL(e),
      n = t.hostname.toLowerCase(),
      i = n.startsWith("[") && n.endsWith("]") ? n.slice(1, -1) : n;
    return JLe(i) ? (t.hostname = "localhost", t.toString()) : e;
  } catch {
    return e;
  }
}
function cph(e, t) {
  try {
    const n = Ae.parse(hBn(e.toString())).authority.toLowerCase(),
      i = Ae.parse(hBn(t)).authority.toLowerCase();
    return i.length > 0 && n === i;
  } catch {
    return !1;
  }
}
function JLe(e) {
  return pBn.indexOf(e) >= 0;
}
function Bo_(e, t, n, i) {
  if (n === Wl.Windows) return !1;
  if (n === Wl.Macintosh && JLe(t)) {
    const r = /(\d+)\.(\d+)\.(\d+)/g.exec(i);
    if (r?.length === 4 && parseInt(r[1]) >= 18) return !1;
  }
  return e < 1024;
}
var hL,
  Uo_,
  pB,
  Nte,
  Lnt,
  cqt,
  pBn,
  lph,
  OZi,
  B2 = W({
    "tunnel.js"() {
      "use strict";

      I(), Ct(), we(), qn(), Qt(), Sn(), nt(), Xn(), hL = vn("tunnelService"), Uo_ = vn("sharedTunnelsService"), pB = (e => (e.Http = "http", e.Https = "https", e))(pB || {}), Nte = (e => (e.ConstantPrivate = "constantPrivate", e.Private = "private", e.Public = "public", e))(Nte || {}), Lnt = (e => (e[e.Notify = 1] = "Notify", e[e.OpenBrowser = 2] = "OpenBrowser", e[e.OpenPreview = 3] = "OpenPreview", e[e.Silent = 4] = "Silent", e[e.Ignore = 5] = "Ignore", e[e.OpenBrowserOnce = 6] = "OpenBrowserOnce", e))(Lnt || {}), cqt = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"], pBn = ["0.0.0.0", "0:0:0:0:0:0:0:0", "::"], lph = class {
        constructor(e, t, n) {
          this.remoteAddress = e, this.localAddress = t, this._dispose = n, this._onDispose = new be(), this.onDidDispose = this._onDispose.event;
        }
        dispose() {
          return this._onDispose.fire(), this._dispose();
        }
      }, OZi = class extends Ee {
        constructor(e, t) {
          super(), this.logService = e, this.configurationService = t, this._onTunnelOpened = this._register(new be()), this.onTunnelOpened = this._onTunnelOpened.event, this._onTunnelClosed = this._register(new be()), this.onTunnelClosed = this._onTunnelClosed.event, this._onAddedTunnelProvider = this._register(new be()), this.onAddedTunnelProvider = this._onAddedTunnelProvider.event, this._tunnels = new Map(), this._canElevate = !1, this._canChangeProtocol = !0, this._privacyOptions = [], this._factoryInProgress = new Set();
        }
        get hasTunnelProvider() {
          return !!this._tunnelProvider;
        }
        get defaultTunnelHost() {
          const e = this.configurationService.getValue("remote.localPortHost");
          return !e || e === "localhost" ? "127.0.0.1" : "0.0.0.0";
        }
        setTunnelProvider(e) {
          return this._tunnelProvider = e, e ? (this._onAddedTunnelProvider.fire(), {
            dispose: () => {
              this._tunnelProvider === e && (this._tunnelProvider = void 0, this._canElevate = !1, this._privacyOptions = []);
            }
          }) : (this._canElevate = !1, this._privacyOptions = [], this._onAddedTunnelProvider.fire(), {
            dispose: () => {}
          });
        }
        setTunnelFeatures(e) {
          this._canElevate = e.elevation, this._privacyOptions = e.privacyOptions, this._canChangeProtocol = e.protocol;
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
          const e = [],
            t = Array.from(this._tunnels.values());
          for (const n of t) {
            const i = Array.from(n.values());
            for (const r of i) {
              const s = await r.value;
              s && typeof s != "string" && e.push(s);
            }
          }
          return e;
        }
        async dispose() {
          super.dispose();
          for (const e of this._tunnels.values()) {
            for (const {
              value: t
            } of e.values()) await t.then(n => typeof n != "string" ? n?.dispose() : void 0);
            e.clear();
          }
          this._tunnels.clear();
        }
        setEnvironmentTunnel(e, t, n, i, r) {
          this.addTunnelToMap(e, t, Promise.resolve({
            tunnelRemoteHost: e,
            tunnelRemotePort: t,
            localAddress: n,
            privacy: i,
            protocol: r,
            dispose: () => Promise.resolve()
          }));
        }
        async getExistingTunnel(e, t) {
          (JLe(e) || C7e(e)) && (e = cqt[0]);
          const n = this.getTunnelFromMap(e, t);
          if (n) return ++n.refcount, n.value;
        }
        openTunnel(e, t, n, i, r, s = !1, o, a) {
          this.logService.trace(`ForwardedPorts: (TunnelService) openTunnel request for ${t}:${n} on local port ${r}.`);
          const c = this._tunnelProvider ?? e;
          if (!c) return;
          if (t || (t = "localhost"), i || (i = this.defaultTunnelHost), this._tunnelProvider && this._factoryInProgress.has(n)) {
            this.logService.debug("ForwardedPorts: (TunnelService) Another call to create a tunnel with the same address has occurred before the last one completed. This call will be ignored.");
            return;
          }
          const l = this.retainOrCreateTunnel(c, t, n, i, r, s, o, a);
          return l ? l.then(u => {
            if (u) {
              if (typeof u == "string") return this.logService.trace("ForwardedPorts: (TunnelService) The tunnel provider returned an error when creating the tunnel."), this.removeEmptyOrErrorTunnelFromMap(t, n), u;
            } else {
              this.logService.trace("ForwardedPorts: (TunnelService) New tunnel is undefined."), this.removeEmptyOrErrorTunnelFromMap(t, n);
              return;
            }
            this.logService.trace("ForwardedPorts: (TunnelService) New tunnel established.");
            const h = this.makeTunnel(u);
            return (u.tunnelRemoteHost !== t || u.tunnelRemotePort !== n) && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Host or port mismatch."), o && u.privacy !== o && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Privacy mismatch."), this._onTunnelOpened.fire(h), h;
          }) : (this.logService.trace("ForwardedPorts: (TunnelService) Tunnel was not created."), l);
        }
        makeTunnel(e) {
          return {
            tunnelRemotePort: e.tunnelRemotePort,
            tunnelRemoteHost: e.tunnelRemoteHost,
            tunnelLocalPort: e.tunnelLocalPort,
            localAddress: e.localAddress,
            privacy: e.privacy,
            protocol: e.protocol,
            dispose: async () => {
              this.logService.trace(`ForwardedPorts: (TunnelService) dispose request for ${e.tunnelRemoteHost}:${e.tunnelRemotePort} `);
              const t = this._tunnels.get(e.tunnelRemoteHost);
              if (t) {
                const n = t.get(e.tunnelRemotePort);
                n && (n.refcount--, await this.tryDisposeTunnel(e.tunnelRemoteHost, e.tunnelRemotePort, n));
              }
            }
          };
        }
        async tryDisposeTunnel(e, t, n) {
          if (n.refcount <= 0) {
            this.logService.trace(`ForwardedPorts: (TunnelService) Tunnel is being disposed ${e}:${t}.`);
            const i = n.value.then(async r => {
              r && typeof r != "string" && (await r.dispose(!0), this._onTunnelClosed.fire({
                host: r.tunnelRemoteHost,
                port: r.tunnelRemotePort
              }));
            });
            return this._tunnels.has(e) && this._tunnels.get(e).delete(t), i;
          }
        }
        async closeTunnel(e, t) {
          this.logService.trace(`ForwardedPorts: (TunnelService) close request for ${e}:${t} `);
          const n = this._tunnels.get(e);
          if (n && n.has(t)) {
            const i = n.get(t);
            i.refcount = 0, await this.tryDisposeTunnel(e, t, i);
          }
        }
        addTunnelToMap(e, t, n) {
          this._tunnels.has(e) || this._tunnels.set(e, new Map()), this._tunnels.get(e).set(t, {
            refcount: 1,
            value: n
          });
        }
        async removeEmptyOrErrorTunnelFromMap(e, t) {
          const n = this._tunnels.get(e);
          if (n) {
            const i = n.get(t),
              r = i ? await i.value : void 0;
            (!r || typeof r == "string") && n.delete(t), n.size === 0 && this._tunnels.delete(e);
          }
        }
        getTunnelFromMap(e, t) {
          const n = [e];
          C7e(e) ? (n.push(...cqt), n.push(...pBn)) : JLe(e) && n.push(...pBn);
          const i = n.map(r => this._tunnels.get(r));
          for (const r of i) {
            const s = r?.get(t);
            if (s) return s;
          }
        }
        canTunnel(e) {
          return !!NZi(e);
        }
        createWithProvider(e, t, n, i, r, s, o) {
          this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel with provider ${t}:${n} on local port ${i}.`);
          const a = n;
          this._factoryInProgress.add(a);
          const c = i === void 0 ? n : i,
            l = {
              elevationRequired: r ? this.isPortPrivileged(c) : !1
            },
            u = {
              remoteAddress: {
                host: t,
                port: n
              },
              localAddressPort: i,
              privacy: s,
              public: s ? s !== "private" : void 0,
              protocol: o
            },
            h = e.forwardPort(u, l);
          return h ? (this.addTunnelToMap(t, n, h), h.finally(() => {
            this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created by provider."), this._factoryInProgress.delete(a);
          })) : this._factoryInProgress.delete(a), h;
        }
      }, OZi = re([C(0, Gn), C(1, qt)], OZi);
    }
  });
function mBn(e) {
  return e.type === "ready" ? e.update.productVersion || e.update.version : void 0;
}
var uph,
  GM,
  DSo,
  FZi,
  l4 = W({
    "update.js"() {
      "use strict";

      I(), Ir(), nt(), uph = {
        Uninitialized: {
          type: "uninitialized"
        },
        Disabled: e => ({
          type: "disabled",
          reason: e
        }),
        Idle: (e, t) => ({
          type: "idle",
          updateType: e,
          error: t
        }),
        CheckingForUpdates: e => ({
          type: "checking for updates",
          explicit: e
        }),
        AvailableForDownload: e => ({
          type: "available for download",
          update: e
        }),
        PackageUpdateAvailable: (e, t) => ({
          type: "available for download",
          update: e,
          packageManager: t
        }),
        Downloading: {
          type: "downloading"
        },
        Downloaded: e => ({
          type: "downloaded",
          update: e
        }),
        Updating: e => ({
          type: "updating",
          update: e
        }),
        Ready: e => ({
          type: "ready",
          update: e
        })
      }, GM = vn("updateService"), DSo = "cursor.update.events", FZi = "cursor.update.lastInstallFailed";
    }
  }),
  Hoe,
  Obe = W({
    "url.js"() {
      "use strict";

      I(), nt(), Hoe = vn("urlService");
    }
  });
function PSo(e, t = !1) {
  let n = 0;
  const i = e.length;
  let r = "",
    s = 0,
    o = 16,
    a = 0;
  function c(v) {
    let b = 0,
      y = 0;
    for (; b < v;) {
      const w = e.charCodeAt(n);
      if (w >= 48 && w <= 57) y = y * 16 + w - 48;else if (w >= 65 && w <= 70) y = y * 16 + w - 65 + 10;else if (w >= 97 && w <= 102) y = y * 16 + w - 97 + 10;else break;
      n++, b++;
    }
    return b < v && (y = -1), y;
  }
  function l(v) {
    n = v, r = "", s = 0, o = 16, a = 0;
  }
  function u() {
    const v = n;
    if (e.charCodeAt(n) === 48) n++;else for (n++; n < e.length && lqt(e.charCodeAt(n));) n++;
    if (n < e.length && e.charCodeAt(n) === 46) if (n++, n < e.length && lqt(e.charCodeAt(n))) for (n++; n < e.length && lqt(e.charCodeAt(n));) n++;else return a = 3, e.substring(v, n);
    let b = n;
    if (n < e.length && (e.charCodeAt(n) === 69 || e.charCodeAt(n) === 101)) if (n++, (n < e.length && e.charCodeAt(n) === 43 || e.charCodeAt(n) === 45) && n++, n < e.length && lqt(e.charCodeAt(n))) {
      for (n++; n < e.length && lqt(e.charCodeAt(n));) n++;
      b = n;
    } else a = 3;
    return e.substring(v, b);
  }
  function h() {
    let v = "",
      b = n;
    for (;;) {
      if (n >= i) {
        v += e.substring(b, n), a = 2;
        break;
      }
      const y = e.charCodeAt(n);
      if (y === 34) {
        v += e.substring(b, n), n++;
        break;
      }
      if (y === 92) {
        if (v += e.substring(b, n), n++, n >= i) {
          a = 2;
          break;
        }
        switch (e.charCodeAt(n++)) {
          case 34:
            v += '"';
            break;
          case 92:
            v += "\\";
            break;
          case 47:
            v += "/";
            break;
          case 98:
            v += "\b";
            break;
          case 102:
            v += "\f";
            break;
          case 110:
            v += `
`;
            break;
          case 114:
            v += "\r";
            break;
          case 116:
            v += "	";
            break;
          case 117:
            {
              const E = c(4);
              E >= 0 ? v += String.fromCharCode(E) : a = 4;
              break;
            }
          default:
            a = 5;
        }
        b = n;
        continue;
      }
      if (y >= 0 && y <= 31) if (BZi(y)) {
        v += e.substring(b, n), a = 2;
        break;
      } else a = 6;
      n++;
    }
    return v;
  }
  function p() {
    if (r = "", a = 0, s = n, n >= i) return s = i, o = 17;
    let v = e.charCodeAt(n);
    if (LSo(v)) {
      do n++, r += String.fromCharCode(v), v = e.charCodeAt(n); while (LSo(v));
      return o = 15;
    }
    if (BZi(v)) return n++, r += String.fromCharCode(v), v === 13 && e.charCodeAt(n) === 10 && (n++, r += `
`), o = 14;
    switch (v) {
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
        return n++, r = h(), o = 10;
      case 47:
        {
          const b = n - 1;
          if (e.charCodeAt(n + 1) === 47) {
            for (n += 2; n < i && !BZi(e.charCodeAt(n));) n++;
            return r = e.substring(b, n), o = 12;
          }
          if (e.charCodeAt(n + 1) === 42) {
            n += 2;
            const y = i - 1;
            let w = !1;
            for (; n < y;) {
              if (e.charCodeAt(n) === 42 && e.charCodeAt(n + 1) === 47) {
                n += 2, w = !0;
                break;
              }
              n++;
            }
            return w || (n++, a = 1), r = e.substring(b, n), o = 13;
          }
          return r += String.fromCharCode(v), n++, o = 16;
        }
      case 45:
        if (r += String.fromCharCode(v), n++, n === i || !lqt(e.charCodeAt(n))) return o = 16;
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
        for (; n < i && g(v);) n++, v = e.charCodeAt(n);
        if (s !== n) {
          switch (r = e.substring(s, n), r) {
            case "true":
              return o = 8;
            case "false":
              return o = 9;
            case "null":
              return o = 7;
          }
          return o = 16;
        }
        return r += String.fromCharCode(v), n++, o = 16;
    }
  }
  function g(v) {
    if (LSo(v) || BZi(v)) return !1;
    switch (v) {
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
    let v;
    do v = p(); while (v >= 12 && v <= 15);
    return v;
  }
  return {
    setPosition: l,
    getPosition: () => n,
    scan: t ? f : p,
    getToken: () => o,
    getTokenValue: () => r,
    getTokenOffset: () => s,
    getTokenLength: () => n - s,
    getTokenError: () => a
  };
}
function LSo(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function BZi(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function lqt(e) {
  return e >= 48 && e <= 57;
}