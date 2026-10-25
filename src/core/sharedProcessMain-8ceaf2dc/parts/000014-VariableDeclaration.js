var wg = K("policy"),
  uE = class extends $ {
    constructor() {
      super(...arguments), this.policyDefinitions = {}, this.policies = new Map(), this._onDidChange = this._register(new D()), this.onDidChange = this._onDidChange.event;
    }
    async updatePolicyDefinitions(e) {
      const t = Object.keys(this.policyDefinitions).length;
      return this.policyDefinitions = {
        ...e,
        ...this.policyDefinitions
      }, t !== Object.keys(this.policyDefinitions).length && (await this._updatePolicyDefinitions(this.policyDefinitions)), xr.reduce(this.policies.entries(), (i, [r, s]) => ({
        ...i,
        [r]: s
      }), {});
    }
    getPolicyValue(e) {
      return this.policies.get(e);
    }
    serialize() {
      return xr.reduce(Object.entries(this.policyDefinitions), (e, [t, i]) => ({
        ...e,
        [t]: {
          definition: i,
          value: this.policies.get(t)
        }
      }), {});
    }
  },
  Sg = class {
    constructor() {
      this.onDidChange = B.None, this.policyDefinitions = {};
    }
    async updatePolicyDefinitions() {
      return {};
    }
    getPolicyValue() {}
    serialize() {}
  },
  hE = class extends $ {
    constructor(e) {
      super(), this.logService = e, this._onDidChangeConfiguration = this._register(new D()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = qe.createEmptyModel(this.logService);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.resetConfigurationModel(), this._register($t.as(li.Configuration).onDidUpdateConfiguration(({
        properties: e,
        defaultsOverrides: t
      }) => this.onDidUpdateConfiguration(Array.from(e), t))), this.configurationModel;
    }
    reload() {
      return this.resetConfigurationModel(), this.configurationModel;
    }
    onDidUpdateConfiguration(e, t) {
      this.updateConfigurationModel(e, $t.as(li.Configuration).getConfigurationProperties()), this._onDidChangeConfiguration.fire({
        defaults: this.configurationModel,
        properties: e
      });
    }
    getConfigurationDefaultOverrides() {
      return {};
    }
    resetConfigurationModel() {
      this._configurationModel = qe.createEmptyModel(this.logService);
      const e = $t.as(li.Configuration).getConfigurationProperties();
      this.updateConfigurationModel(Object.keys(e), e);
    }
    updateConfigurationModel(e, t) {
      const i = this.getConfigurationDefaultOverrides();
      for (const r of e) {
        const s = i[r],
          n = t[r];
        s !== void 0 ? this._configurationModel.setValue(r, s) : n ? this._configurationModel.setValue(r, Di(n.default)) : this._configurationModel.removeValue(r);
      }
    }
  },
  dE = class {
    constructor() {
      this.onDidChangeConfiguration = B.None, this.configurationModel = qe.createEmptyModel(new K2());
    }
    async initialize() {
      return this.configurationModel;
    }
  },
  xl = class extends $ {
    constructor(e, t, i) {
      super(), this.defaultConfiguration = e, this.policyService = t, this.logService = i, this._onDidChangeConfiguration = this._register(new D()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = qe.createEmptyModel(this.logService), this.configurationRegistry = $t.as(li.Configuration);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.logService.trace("PolicyConfiguration#initialize"), this.update(await this.updatePolicyDefinitions(this.defaultConfiguration.configurationModel.keys), !1), this.update(await this.updatePolicyDefinitions(Object.keys(this.configurationRegistry.getExcludedConfigurationProperties())), !1), this._register(this.policyService.onDidChange(e => this.onDidChangePolicies(e))), this._register(this.defaultConfiguration.onDidChangeConfiguration(async ({
        properties: e
      }) => this.update(await this.updatePolicyDefinitions(e), !0))), this._configurationModel;
    }
    async updatePolicyDefinitions(e) {
      this.logService.trace("PolicyConfiguration#updatePolicyDefinitions", e);
      const t = {},
        i = [],
        r = this.configurationRegistry.getConfigurationProperties(),
        s = this.configurationRegistry.getExcludedConfigurationProperties();
      for (const n of e) {
        const o = r[n] ?? s[n];
        if (!o) {
          i.push(n);
          continue;
        }
        if (o.policy) {
          if (o.type !== "string" && o.type !== "number" && o.type !== "array" && o.type !== "object" && o.type !== "boolean") {
            this.logService.warn(`Policy ${o.policy.name} has unsupported type ${o.type}`);
            continue;
          }
          const {
            defaultValue: a,
            previewFeature: c
          } = o.policy;
          i.push(n), t[o.policy.name] = {
            type: o.type === "number" ? "number" : o.type === "boolean" ? "boolean" : "string",
            previewFeature: c,
            defaultValue: a
          };
        }
      }
      return bd(t) || (await this.policyService.updatePolicyDefinitions(t)), i;
    }
    onDidChangePolicies(e) {
      this.logService.trace("PolicyConfiguration#onDidChangePolicies", e);
      const t = this.configurationRegistry.getPolicyConfigurations(),
        i = Ir(e.map(r => t.get(r)));
      this.update(i, !0);
    }
    update(e, t) {
      this.logService.trace("PolicyConfiguration#update", e);
      const i = this.configurationRegistry.getConfigurationProperties(),
        r = this.configurationRegistry.getExcludedConfigurationProperties(),
        s = [],
        n = this._configurationModel.isEmpty();
      for (const o of e) {
        const a = i[o] ?? r[o],
          c = a?.policy?.name;
        if (c) {
          let l = this.policyService.getPolicyValue(c);
          if (Ce(l) && a.type !== "string") try {
            l = this.parse(l);
          } catch (h) {
            this.logService.error(`Error parsing policy value ${c}:`, Z(h));
            continue;
          }
          (n ? l !== void 0 : !ui(this._configurationModel.getValue(o), l)) && s.push([o, l]);
        } else this._configurationModel.getValue(o) !== void 0 && s.push([o, void 0]);
      }
      if (s.length) {
        this.logService.trace("PolicyConfiguration#changed", s);
        const o = this._configurationModel;
        this._configurationModel = qe.createEmptyModel(this.logService);
        for (const a of o.keys) this._configurationModel.setValue(a, o.getValue(a));
        for (const [a, c] of s) c === void 0 ? this._configurationModel.removeValue(a) : this._configurationModel.setValue(a, c);
        t && this._onDidChangeConfiguration.fire(this._configurationModel);
      }
    }
    parse(e) {
      let t = {},
        i = null,
        r = [];
      const s = [],
        n = [];
      function o(c) {
        if (Array.isArray(r)) r.push(c);else if (i !== null) {
          if (r[i] !== void 0) throw new Error(`Duplicate property found: ${i}`);
          r[i] = c;
        }
      }
      if (e && (Fo(e, {
        onObjectBegin: () => {
          const c = {};
          o(c), s.push(r), r = c, i = null;
        },
        onObjectProperty: c => {
          i = c;
        },
        onObjectEnd: () => {
          r = s.pop();
        },
        onArrayBegin: () => {
          const c = [];
          o(c), s.push(r), r = c, i = null;
        },
        onArrayEnd: () => {
          r = s.pop();
        },
        onLiteralValue: o,
        onError: (c, l, h) => {
          n.push({
            error: c,
            offset: l,
            length: h
          });
        }
      }), t = r[0] || {}), n.length > 0) throw new Error(n.map(c => Z(c.error)).join(`
`));
      return t;
    }
  };
xl = C([E(1, wg), E(2, se)], xl);
var fE = class extends $ {
    constructor(e, t, i, r) {
      super(), this.settingsResource = e, this.logService = r, this._onDidChangeConfiguration = this._register(new D()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.defaultConfiguration = this._register(new hE(r)), this.policyConfiguration = i instanceof Sg ? new dE() : this._register(new xl(this.defaultConfiguration, i, r)), this.userConfiguration = this._register(new aE(this.settingsResource, {}, mc, t, r)), this.configuration = new Il(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, qe.createEmptyModel(r), qe.createEmptyModel(r), qe.createEmptyModel(r), qe.createEmptyModel(r), new at(), qe.createEmptyModel(r), new at(), r), this.configurationEditing = new pE(e, t, this), this.reloadConfigurationScheduler = this._register(new Ri(() => this.reloadConfiguration(), 50)), this._register(this.defaultConfiguration.onDidChangeConfiguration(({
        defaults: s,
        properties: n
      }) => this.onDidDefaultConfigurationChange(s, n))), this._register(this.policyConfiguration.onDidChangeConfiguration(s => this.onDidPolicyConfigurationChange(s))), this._register(this.userConfiguration.onDidChange(() => this.reloadConfigurationScheduler.schedule()));
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    async initialize() {
      const [e, t, i] = await Promise.all([this.defaultConfiguration.initialize(), this.policyConfiguration.initialize(), this.userConfiguration.loadConfiguration()]);
      this.configuration = new Il(e, t, qe.createEmptyModel(this.logService), i, qe.createEmptyModel(this.logService), qe.createEmptyModel(this.logService), new at(), qe.createEmptyModel(this.logService), new at(), this.logService);
    }
    getConfigurationData() {
      return this.configuration.toData();
    }
    getValue(e, t) {
      const i = typeof e == "string" ? e : void 0,
        r = Zc(e) ? e : Zc(t) ? t : {};
      return this.configuration.getValue(i, r, void 0);
    }
    async updateValue(e, t, i, r, s) {
      const n = PS(i) ? i : Zc(i) ? {
          resource: i.resource,
          overrideIdentifiers: i.overrideIdentifier ? [i.overrideIdentifier] : void 0
        } : void 0,
        o = n ? r : i;
      if (o !== void 0 && o !== 3 && o !== 2) throw new Error(`Unable to write ${e} to target ${o}.`);
      n?.overrideIdentifiers && (n.overrideIdentifiers = ri(n.overrideIdentifiers), n.overrideIdentifiers = n.overrideIdentifiers.length ? n.overrideIdentifiers : void 0);
      const a = this.inspect(e, {
        resource: n?.resource,
        overrideIdentifier: n?.overrideIdentifiers ? n.overrideIdentifiers[0] : void 0
      });
      if (a.policyValue !== void 0) throw new Error(`Unable to write ${e} because it is configured in system policy.`);
      if (ui(t, a.defaultValue) && (t = void 0), n?.overrideIdentifiers?.length && n.overrideIdentifiers.length > 1) {
        const l = n.overrideIdentifiers.sort(),
          h = this.configuration.localUserConfiguration.overrides.find(d => br([...d.identifiers].sort(), l));
        h && (n.overrideIdentifiers = h.identifiers);
      }
      const c = n?.overrideIdentifiers?.length ? [FS(n.overrideIdentifiers), e] : [e];
      await this.configurationEditing.write(c, t), await this.reloadConfiguration();
    }
    inspect(e, t = {}) {
      return this.configuration.inspect(e, t, void 0);
    }
    keys() {
      return this.configuration.keys(void 0);
    }
    async reloadConfiguration() {
      const e = await this.userConfiguration.loadConfiguration();
      this.onDidChangeUserConfiguration(e);
    }
    onDidChangeUserConfiguration(e) {
      const t = this.configuration.toData(),
        i = this.configuration.compareAndUpdateLocalUserConfiguration(e);
      this.trigger(i, t, 2);
    }
    onDidDefaultConfigurationChange(e, t) {
      const i = this.configuration.toData(),
        r = this.configuration.compareAndUpdateDefaultConfiguration(e, t);
      this.trigger(r, i, 7);
    }
    onDidPolicyConfigurationChange(e) {
      const t = this.configuration.toData(),
        i = this.configuration.compareAndUpdatePolicyConfiguration(e);
      this.trigger(i, t, 7);
    }
    trigger(e, t, i) {
      const r = new lE(e, {
        data: t
      }, this.configuration, void 0, this.logService);
      r.source = i, this._onDidChangeConfiguration.fire(r);
    }
  },
  pE = class {
    constructor(e, t, i) {
      this.settingsResource = e, this.fileService = t, this.configurationService = i, this.queue = new Ds();
    }
    write(e, t) {
      return this.queue.queue(() => this.doWriteConfiguration(e, t));
    }
    async doWriteConfiguration(e, t) {
      let i;
      try {
        i = (await this.fileService.readFile(this.settingsResource)).value.toString();
      } catch (n) {
        if (n.fileOperationResult === 1) i = "{}";else throw n;
      }
      const r = [];
      if (Kr(i, r, {
        allowTrailingComma: !0,
        allowEmptyContent: !0
      }), r.length > 0) throw new Error("Unable to write into the settings file. Please open the file to correct errors/warnings in the file and try again.");
      const s = this.getEdits(i, e, t);
      i = G4(i, s), await this.fileService.writeFile(this.settingsResource, F.fromString(i));
    }
    getEdits(e, t, i) {
      const {
        tabSize: r,
        insertSpaces: s,
        eol: n
      } = this.formattingOptions;
      if (!t.length) {
        const o = JSON.stringify(i, null, s ? " ".repeat(r) : "	");
        return [{
          content: o,
          length: o.length,
          offset: 0
        }];
      }
      return B4(e, t, i, {
        tabSize: r,
        insertSpaces: s,
        eol: n
      });
    }
    get formattingOptions() {
      if (!this._formattingOptions) {
        let e = Jn === $i.Linux || Jn === $i.Macintosh ? `
` : `\r
`;
        const t = this.configurationService.getValue("files.eol", {
          overrideIdentifier: "jsonc"
        });
        t && typeof t == "string" && t !== "auto" && (e = t), this._formattingOptions = {
          eol: e,
          insertSpaces: !!this.configurationService.getValue("editor.insertSpaces", {
            overrideIdentifier: "jsonc"
          }),
          tabSize: this.configurationService.getValue("editor.tabSize", {
            overrideIdentifier: "jsonc"
          })
        };
      }
      return this._formattingOptions;
    }
  };
g();
var gE = "diagnosticsService",
  Eg = K(gE);
function bg(e) {
  return !!e.hostName && !!e.errorMessage;
}
g();
import * as mE from "fs";
import * as yt from "os";
g();
import { networkInterfaces as vE } from "os";
g();
var _E = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function yE(e) {
  return _E.test(e);
}
var st = [];
for (let e = 0; e < 256; e++) st.push(e.toString(16).padStart(2, "0"));
var wt = (function () {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
  const e = new Uint8Array(16);
  return function () {
    crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
    let i = 0,
      r = "";
    return r += st[e[i++]], r += st[e[i++]], r += st[e[i++]], r += st[e[i++]], r += "-", r += st[e[i++]], r += st[e[i++]], r += "-", r += st[e[i++]], r += st[e[i++]], r += "-", r += st[e[i++]], r += st[e[i++]], r += "-", r += st[e[i++]], r += st[e[i++]], r += st[e[i++]], r += st[e[i++]], r += st[e[i++]], r += st[e[i++]], r;
  };
})();
g();
import "os";
import { platform as wE } from "process";
import "child_process";
var Ig = new class {
    _isVirtualMachineMacAddress(e) {
      return this._virtualMachineOUIs || (this._virtualMachineOUIs = Wr.forStrings(), this._virtualMachineOUIs.set("00-50-56", !0), this._virtualMachineOUIs.set("00-0C-29", !0), this._virtualMachineOUIs.set("00-05-69", !0), this._virtualMachineOUIs.set("00-03-FF", !0), this._virtualMachineOUIs.set("00-1C-42", !0), this._virtualMachineOUIs.set("00-16-3E", !0), this._virtualMachineOUIs.set("08-00-27", !0), this._virtualMachineOUIs.set("00:50:56", !0), this._virtualMachineOUIs.set("00:0C:29", !0), this._virtualMachineOUIs.set("00:05:69", !0), this._virtualMachineOUIs.set("00:03:FF", !0), this._virtualMachineOUIs.set("00:1C:42", !0), this._virtualMachineOUIs.set("00:16:3E", !0), this._virtualMachineOUIs.set("08:00:27", !0)), !!this._virtualMachineOUIs.findSubstr(e);
    }
    value() {
      if (this._value === void 0) {
        let e = 0,
          t = 0;
        const i = vE();
        for (const r in i) {
          const s = i[r];
          if (s) for (const {
            mac: n,
            internal: o
          } of s) o || (t += 1, this._isVirtualMachineMacAddress(n.toUpperCase()) && (e += 1));
        }
        this._value = t > 0 ? e / t : 0;
      }
      return this._value;
    }
  }(),
  SE = {
    native: "%windir%\\System32",
    mixed: "%windir%\\sysnative\\cmd.exe /c %windir%\\System32",
    notdefined: ""
  },
  aR = {
    darwin: "ioreg -rd1 -c IOPlatformExpertDevice",
    win32: `${SE[EE()]}\\REG.exe QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`,
    linux: "( cat /var/lib/dbus/machine-id /etc/machine-id 2> /dev/null || hostname ) | head -n 1 || :",
    freebsd: "kenv -q smbios.system.uuid || sysctl -n kern.hostuuid"
  };
function EE() {
  return wE !== "win32" ? "notdefined" : process.arch === "ia32" && process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432") ? "mixed" : "native";
}
g();
import { exec as Wo } from "child_process";
function xg(e) {
  return new Promise((t, i) => {
    let r;
    const s = new Map();
    function n(c, l, h, d, f) {
      const p = s.get(l);
      if (c === e || p) {
        const m = {
          name: o(h),
          cmd: h,
          pid: c,
          ppid: l,
          load: d,
          mem: f
        };
        s.set(c, m), c === e && (r = m), p && (p.children || (p.children = []), p.children.push(m), p.children.length > 1 && (p.children = p.children.sort((v, w) => v.pid - w.pid)));
      }
    }
    function o(c) {
      const l = /--utility-sub-type=network/i,
        h = /--crashes-directory/i,
        d = /\\pipe\\winpty-control/i,
        f = /conhost\.exe.+--headless/i,
        p = /--type=([a-zA-Z-]+)/;
      if (h.exec(c)) return "electron-crash-reporter";
      if (d.exec(c)) return "winpty-agent";
      if (f.exec(c)) return "conpty-agent";
      let m = p.exec(c);
      if (m && m.length === 2) return m[1] === "renderer" ? "window" : m[1] === "utility" ? l.exec(c) ? "utility-network-service" : "utility-process" : m[1] === "extensionHost" ? "extension-host" : m[1] === "utilityHost" ? "utility-host" : m[1];
      const v = /[a-zA-Z-]+\.js/g;
      let w = "";
      do m = v.exec(c), m && (w += m + " "); while (m);
      return w && c.indexOf("node ") < 0 && c.indexOf("node.exe") < 0 ? `electron-nodejs (${w})` : c;
    }
    if (process.platform === "win32") {
      const c = l => l.indexOf("\\\\?\\") === 0 || l.indexOf("\\??\\") === 0 ? l.substring(4) : l.indexOf('"\\\\?\\') === 0 || l.indexOf('"\\??\\') === 0 ? '"' + l.substring(5) : l;
      import("@vscode/windows-process-tree").then(l => {
        l.getProcessList(e, h => {
          if (!h) {
            i(new Error(`Root process ${e} not found`));
            return;
          }
          l.getProcessCpuUsage(h, d => {
            const f = new Map();
            d.forEach(p => {
              const m = c(p.commandLine || "");
              f.set(p.pid, {
                name: o(m),
                cmd: m,
                pid: p.pid,
                ppid: p.ppid,
                load: p.cpu || 0,
                mem: p.memory || 0
              });
            }), r = f.get(e), r ? (f.forEach(p => {
              const m = f.get(p.ppid);
              m && (m.children || (m.children = []), m.children.push(p));
            }), f.forEach(p => {
              p.children && (p.children = p.children.sort((m, v) => m.pid - v.pid));
            }), t(r)) : i(new Error(`Root process ${e} not found`));
          });
        }, l.ProcessDataFlag.CommandLine | l.ProcessDataFlag.Memory);
      });
    } else {
      let c = function () {
        let l = [r];
        const h = [];
        for (; l.length;) {
          const f = l.shift();
          f && (h.push(f.pid), f.children && (l = l.concat(f.children)));
        }
        let d = JSON.stringify(Bi.asFileUri("vs/base/node/cpuUsage.sh").fsPath);
        d += " " + h.join(" "), Wo(d, {}, (f, p, m) => {
          if (f || m) i(f || new Error(m.toString()));else {
            const v = p.toString().split(`
`);
            for (let w = 0; w < h.length; w++) {
              const S = s.get(h[w]);
              S.load = parseFloat(v[w]);
            }
            if (!r) {
              i(new Error(`Root process ${e} not found`));
              return;
            }
            t(r);
          }
        });
      };
      var a = c;
      Wo("which ps", {}, (l, h, d) => {
        if (l || d) {
          if (process.platform !== "linux") i(l || new Error(d.toString()));else {
            const f = JSON.stringify(Bi.asFileUri("vs/base/node/ps.sh").fsPath);
            Wo(f, {}, (p, m, v) => {
              p || v ? i(p || new Error(v.toString())) : (Pg(m, n), c());
            });
          }
        } else {
          const f = h.toString().trim();
          Wo(`${f} -ax -o pid=,ppid=,pcpu=,pmem=,command=`, {
            maxBuffer: 1e3 * 1024,
            env: {
              LC_NUMERIC: "en_US.UTF-8"
            }
          }, (m, v, w) => {
            m || w && !w.includes("screen size is bogus") ? i(m || new Error(w.toString())) : (Pg(v, n), process.platform === "linux" ? c() : r ? t(r) : i(new Error(`Root process ${e} not found`)));
          });
        }
      });
    }
  });
}
function Pg(e, t) {
  const i = /^\s*([0-9]+)\s+([0-9]+)\s+([0-9]+\.[0-9]+)\s+([0-9]+\.[0-9]+)\s+(.+)$/,
    r = e.toString().split(`
`);
  for (const s of r) {
    const n = i.exec(s.trim());
    n && n.length === 6 && t(parseInt(n[1]), parseInt(n[2]), n[5], parseFloat(n[3]), parseFloat(n[4]));
  }
}
g();
var Vt = K("telemetryService"),
  Rg = K("customEndpointTelemetryService"),
  bE = "crashReporting",
  Vo = "crashReporting.enabled",
  kg = "telemetry.enableCrashReporter",
  Pl = "telemetry.enableTelemetry",
  lR = K("mainProcessPerformanceTelemetryService"),
  Tg = new Map();
async function Ag(e, t) {
  const i = `${e}::${t.join(":")}`,
    r = Tg.get(i);
  if (r) return r;
  const s = [{
      tag: "grunt.js",
      filePattern: /^gruntfile\.js$/i
    }, {
      tag: "gulp.js",
      filePattern: /^gulpfile\.js$/i
    }, {
      tag: "tsconfig.json",
      filePattern: /^tsconfig\.json$/i
    }, {
      tag: "package.json",
      filePattern: /^package\.json$/i
    }, {
      tag: "jsconfig.json",
      filePattern: /^jsconfig\.json$/i
    }, {
      tag: "tslint.json",
      filePattern: /^tslint\.json$/i
    }, {
      tag: "eslint.json",
      filePattern: /^eslint\.json$/i
    }, {
      tag: "tasks.json",
      filePattern: /^tasks\.json$/i
    }, {
      tag: "launch.json",
      filePattern: /^launch\.json$/i
    }, {
      tag: "mcp.json",
      filePattern: /^mcp\.json$/i
    }, {
      tag: "settings.json",
      filePattern: /^settings\.json$/i
    }, {
      tag: "webpack.config.js",
      filePattern: /^webpack\.config\.js$/i
    }, {
      tag: "project.json",
      filePattern: /^project\.json$/i
    }, {
      tag: "makefile",
      filePattern: /^makefile$/i
    }, {
      tag: "sln",
      filePattern: /^.+\.sln$/i
    }, {
      tag: "csproj",
      filePattern: /^.+\.csproj$/i
    }, {
      tag: "cmake",
      filePattern: /^.+\.cmake$/i
    }, {
      tag: "github-actions",
      filePattern: /^.+\.ya?ml$/i,
      relativePathPattern: /^\.github(?:\/|\\)workflows$/i
    }, {
      tag: "devcontainer.json",
      filePattern: /^devcontainer\.json$/i
    }, {
      tag: "dockerfile",
      filePattern: /^(dockerfile|docker\-compose\.ya?ml)$/i
    }, {
      tag: "cursorrules",
      filePattern: /^\.cursorrules$/i
    }],
    n = new Map(),
    o = new Map(),
    a = 2e4;
  function c(h, d, f, p) {
    const m = d.substring(h.length + 1);
    return tt.withAsyncBody(async v => {
      let w;
      p.readdirCount++;
      try {
        w = await re.readdir(d, {
          withFileTypes: !0
        });
      } catch {
        v();
        return;
      }
      if (p.count >= a) {
        p.count += w.length, p.maxReached = !0, v();
        return;
      }
      let S = w.length;
      if (S === 0) {
        v();
        return;
      }
      let x = w;
      p.count + w.length > a && (p.maxReached = !0, S = a - p.count, x = w.slice(0, S)), p.count += w.length;
      for (const k of x) if (k.isDirectory()) {
        if (f.includes(k.name) || (await c(h, q(d, k.name), f, p)), --S === 0) {
          v();
          return;
        }
      } else {
        const W = k.name.lastIndexOf(".");
        if (W >= 0) {
          const R = k.name.substring(W + 1);
          R && n.set(R, (n.get(R) ?? 0) + 1);
        }
        for (const R of s) R.relativePathPattern?.test(m) !== !1 && R.filePattern.test(k.name) && o.set(R.tag, (o.get(R.tag) ?? 0) + 1);
        if (--S === 0) {
          v();
          return;
        }
      }
    });
  }
  const l = tt.withAsyncBody(async h => {
    const d = {
        count: 0,
        maxReached: !1,
        readdirCount: 0
      },
      f = new tc(!0);
    await c(e, e, t, d);
    const p = await xE(e);
    h({
      configFiles: Rl(o),
      fileTypes: Rl(n),
      fileCount: d.count,
      maxFilesReached: d.maxReached,
      launchConfigFiles: p,
      totalScanTime: f.elapsed(),
      totalReaddirCount: d.readdirCount
    });
  });
  return Tg.set(i, l), l;
}
function Rl(e) {
  return Array.from(e.entries(), ([t, i]) => ({
    name: t,
    count: i
  })).sort((t, i) => i.count - t.count);
}
function IE() {
  const e = {
      os: `${yt.type()} ${yt.arch()} ${yt.release()}`,
      memory: `${(yt.totalmem() / js.GB).toFixed(2)}GB (${(yt.freemem() / js.GB).toFixed(2)}GB free)`,
      vmHint: `${Math.round(Ig.value() * 100)}%`
    },
    t = yt.cpus();
  return t && t.length > 0 && (e.cpus = `${t[0].model} (${t.length} x ${t[0].speed})`), e;
}
async function xE(e) {
  try {
    const t = new Map(),
      i = q(e, ".vscode", "launch.json"),
      r = await mE.promises.readFile(i),
      s = [],
      n = Kr(r.toString(), s);
    if (s.length) return console.log(`Unable to parse ${i}`), [];
    if (jr(n) === "object" && n.configurations) for (const o of n.configurations) {
      const a = o.type;
      a && (t.has(a) ? t.set(a, t.get(a) + 1) : t.set(a, 1));
    }
    return Rl(t);
  } catch {
    return [];
  }
}
var kl = class {
  constructor(e, t) {
    this.productService = t;
  }
  formatMachineInfo(e) {
    const t = [];
    return t.push(`OS Version:       ${e.os}`), t.push(`CPUs:             ${e.cpus}`), t.push(`Memory (System):  ${e.memory}`), t.push(`VM:               ${e.vmHint}`), t.join(`
`);
  }
  formatEnvironment(e) {
    const t = [];
    t.push(`Version:          ${this.productService.nameShort} ${this.productService.version} (${this.productService.commit || "Commit unknown"}, ${this.productService.date || "Date unknown"})`), t.push(`OS Version:       ${yt.type()} ${yt.arch()} ${yt.release()}`);
    const i = yt.cpus();
    return i && i.length > 0 && t.push(`CPUs:             ${i[0].model} (${i.length} x ${i[0].speed})`), t.push(`Memory (System):  ${(yt.totalmem() / js.GB).toFixed(2)}GB (${(yt.freemem() / js.GB).toFixed(2)}GB free)`), Ae || t.push(`Load (avg):       ${yt.loadavg().map(r => Math.round(r)).join(", ")}`), t.push(`VM:               ${Math.round(Ig.value() * 100)}%`), t.push(`Screen Reader:    ${e.screenReader ? "yes" : "no"}`), t.push(`Process Argv:     ${e.mainArguments.join(" ")}`), t.push(`GPU Status:       ${this.expandGPUFeatures(e.gpuFeatureStatus)}`), t.join(`
`);
  }
  async getPerformanceInfo(e, t) {
    return Promise.all([xg(e.mainPID), this.formatWorkspaceMetadata(e)]).then(async i => {
      let [r, s] = i,
        n = this.formatProcessList(e, r);
      return t.forEach(o => {
        if (bg(o)) n += `
${o.errorMessage}`, s += `
${o.errorMessage}`;else if (n += `

Remote: ${o.hostName}`, o.processes && (n += `
${this.formatProcessList(e, o.processes)}`), o.workspaceMetadata) {
          s += `
|  Remote: ${o.hostName}`;
          for (const a of Object.keys(o.workspaceMetadata)) {
            const c = o.workspaceMetadata[a];
            let l = `${c.fileCount} files`;
            c.maxFilesReached && (l = `more than ${l}`), s += `|    Folder (${a}): ${l}`, s += this.formatWorkspaceStats(c);
          }
        }
      }), {
        processInfo: n,
        workspaceInfo: s
      };
    });
  }
  async getSystemInfo(e, t) {
    const {
        memory: i,
        vmHint: r,
        os: s,
        cpus: n
      } = IE(),
      o = {
        os: s,
        memory: i,
        cpus: n,
        vmHint: r,
        processArgs: `${e.mainArguments.join(" ")}`,
        gpuStatus: e.gpuFeatureStatus,
        screenReader: `${e.screenReader ? "yes" : "no"}`,
        remoteData: t
      };
    return Ae || (o.load = `${yt.loadavg().map(a => Math.round(a)).join(", ")}`), Ze && (o.linuxEnv = {
      desktopSession: process.env.DESKTOP_SESSION,
      xdgSessionDesktop: process.env.XDG_SESSION_DESKTOP,
      xdgCurrentDesktop: process.env.XDG_CURRENT_DESKTOP,
      xdgSessionType: process.env.XDG_SESSION_TYPE
    }), Promise.resolve(o);
  }
  async getDiagnostics(e, t) {
    const i = [];
    return xg(e.mainPID).then(async r => (i.push(""), i.push(this.formatEnvironment(e)), i.push(""), i.push(this.formatProcessList(e, r)), e.windows.some(s => s.folderURIs && s.folderURIs.length > 0 && !s.remoteAuthority) && (i.push(""), i.push("Workspace Stats: "), i.push(await this.formatWorkspaceMetadata(e))), t.forEach(s => {
      if (bg(s)) i.push(`
${s.errorMessage}`);else if (i.push(`

`), i.push(`Remote:           ${s.hostName}`), i.push(this.formatMachineInfo(s.machineInfo)), s.processes && i.push(this.formatProcessList(e, s.processes)), s.workspaceMetadata) for (const n of Object.keys(s.workspaceMetadata)) {
        const o = s.workspaceMetadata[n];
        let a = `${o.fileCount} files`;
        o.maxFilesReached && (a = `more than ${a}`), i.push(`Folder (${n}): ${a}`), i.push(this.formatWorkspaceStats(o));
      }
    }), i.push(""), i.push(""), i.join(`
`)));
  }
  formatWorkspaceStats(e) {
    const t = [];
    let r = 0;
    const s = (c, l) => {
      const h = ` ${c}(${l})`;
      r + h.length > 60 ? (t.push(n), n = "|                 ", r = n.length) : r += h.length, n += h;
    };
    let n = "|      File types:";
    const o = 10,
      a = e.fileTypes.length > o ? o : e.fileTypes.length;
    for (let c = 0; c < a; c++) {
      const l = e.fileTypes[c];
      s(l.name, l.count);
    }
    if (t.push(n), e.configFiles.length >= 0 && (n = "|      Conf files:", r = 0, e.configFiles.forEach(c => {
      s(c.name, c.count);
    }), t.push(n)), e.launchConfigFiles.length > 0) {
      let c = "|      Launch Configs:";
      e.launchConfigFiles.forEach(l => {
        const h = l.count > 1 ? ` ${l.name}(${l.count})` : ` ${l.name}`;
        c += h;
      }), t.push(c);
    }
    return t.join(`
`);
  }
  expandGPUFeatures(e) {
    const t = Math.max(...Object.keys(e).map(i => i.length));
    return Object.keys(e).map(i => `${i}:  ${" ".repeat(t - i.length)}  ${e[i]}`).join(`
                  `);
  }
  formatWorkspaceMetadata(e) {
    const t = [],
      i = [];
    return e.windows.forEach(r => {
      r.folderURIs.length === 0 || r.remoteAuthority || (t.push(`|  Window (${r.title})`), r.folderURIs.forEach(s => {
        const n = P.revive(s);
        if (n.scheme === ne.file) {
          const o = n.fsPath;
          i.push(Ag(o, ["node_modules", ".git"]).then(a => {
            let c = `${a.fileCount} files`;
            a.maxFilesReached && (c = `more than ${c}`), t.push(`|    Folder (${gt(o)}): ${c}`), t.push(this.formatWorkspaceStats(a));
          }).catch(a => {
            t.push(`|      Error: Unable to collect workspace stats for folder ${o} (${a.toString()})`);
          }));
        } else t.push(`|    Folder (${n.toString()}): Workspace stats not available.`);
      }));
    }), Promise.all(i).then(r => t.join(`
`)).catch(r => `Unable to collect workspace stats: ${r}`);
  }
  formatProcessList(e, t) {
    const i = new Map();
    e.windows.forEach(s => i.set(s.pid, `window [${s.id}] (${s.title})`)), e.pidToNames.forEach(({
      pid: s,
      name: n
    }) => i.set(s, n));
    const r = [];
    return r.push("CPU %	Mem MB	   PID	Process"), t && this.formatProcessItem(e.mainPID, i, r, t, 0), r.join(`
`);
  }
  formatProcessItem(e, t, i, r, s) {
    const n = s === 0;
    let o;
    n ? o = r.pid === e ? `${this.productService.applicationName} main` : "remote agent" : t.has(r.pid) ? o = t.get(r.pid) : o = `${"  ".repeat(s)} ${r.name}`;
    const a = process.platform === "win32" ? r.mem : yt.totalmem() * (r.mem / 100);
    i.push(`${r.load.toFixed(0).padStart(5, " ")}	${(a / js.MB).toFixed(0).padStart(6, " ")}	${r.pid.toFixed(0).padStart(6, " ")}	${o}`), Array.isArray(r.children) && r.children.forEach(c => this.formatProcessItem(e, t, i, c, s + 1));
  }
  async getWorkspaceFileExtensions(e) {
    const t = new Set();
    for (const {
      uri: i
    } of e.folders) {
      const r = P.revive(i);
      if (r.scheme !== ne.file) continue;
      const s = r.fsPath;
      try {
        (await Ag(s, ["node_modules", ".git"])).fileTypes.forEach(o => t.add(o.name));
      } catch {}
    }
    return {
      extensions: [...t]
    };
  }
  async reportWorkspaceStats(e) {}
};
kl = C([E(0, Vt), E(1, be)], kl), g();
var Dg = K("downloadService");
g();
var Tl = class {
  constructor(e, t) {
    this.requestService = e, this.fileService = t;
  }
  async download(e, t, i = we.None) {
    if (e.scheme === ne.file || e.scheme === ne.vscodeRemote) {
      await this.fileService.copy(e, t);
      return;
    }
    const r = {
        type: "GET",
        url: e.toString(!0)
      },
      s = await this.requestService.request(r, i);
    if (s.res.statusCode === 200) await this.fileService.writeFile(t, s.stream);else {
      const n = await Gr(s);
      throw new Error(`Expected 200, got back ${s.res.statusCode} instead.

${n}`);
    }
  }
};
Tl = C([E(0, Br), E(1, ze)], Tl), g(), g(), g(), g();
var Cg = "extensions.user.cache",
  PE = "extensions.builtin.cache",
  Lg = "undefined_publisher",
  Yr = class {
    constructor(e) {
      this.value = e, this._lower = e.toLowerCase();
    }
    static equals(e, t) {
      if (typeof e > "u" || e === null) return typeof t > "u" || t === null;
      if (typeof t > "u" || t === null) return !1;
      if (typeof e == "string" || typeof t == "string") {
        const i = typeof e == "string" ? e : e.value,
          r = typeof t == "string" ? t : t.value;
        return Ei(i, r);
      }
      return e._lower === t._lower;
    }
    static toKey(e) {
      return typeof e == "string" ? e.toLowerCase() : e._lower;
    }
  },
  RE = class {
    constructor() {
      this._map = new Map();
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      this._map.delete(Yr.toKey(e));
    }
    get(e) {
      return this._map.get(Yr.toKey(e));
    }
    has(e) {
      return this._map.has(Yr.toKey(e));
    }
    set(e, t) {
      this._map.set(Yr.toKey(e), t);
    }
    values() {
      return this._map.values();
    }
    forEach(e) {
      this._map.forEach(e);
    }
    [Symbol.iterator]() {
      return this._map[Symbol.iterator]();
    }
  };
function Og(e) {
  return kE(e);
}
function kE(e) {
  return e.contributes && e.contributes.localizations ? e.contributes.localizations.length > 0 : !1;
}
function TE(e) {
  return e.map(t => {
    const [i, r] = t.split("@");
    return {
      proposalName: i,
      version: r ? parseInt(r) : void 0
    };
  });
}
function AE(e) {
  return e.map(t => t.split("@")[0]);
}
var uR = K("IBuiltinExtensionsScannerService");
g(), g();
function DE(e) {
  if (Yn === Ui.Linux && /^penguin(\.|$)/i.test(e)) return "chromebook";
}