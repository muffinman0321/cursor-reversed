var hU = y((r0e, Co) => {
  var Hb = require("fs"),
    u0 = require("path"),
    fre = require("os"),
    hre = require("crypto"),
    mre = pU(),
    l0 = mre.version,
    Hre = /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/mg;
  function gre(r) {
    let e = {},
      t = r.toString();
    t = t.replace(/\r\n?/mg, `
`);
    let n;
    for (; (n = Hre.exec(t)) != null;) {
      let i = n[1],
        o = n[2] || "";
      o = o.trim();
      let s = o[0];
      o = o.replace(/^(['"`])([\s\S]*)\1$/mg, "$2"), s === '"' && (o = o.replace(/\\n/g, `
`), o = o.replace(/\\r/g, "\r")), e[i] = o;
    }
    return e;
  }
  function yre(r) {
    let e = fU(r),
      t = Nt.configDotenv({
        path: e
      });
    if (!t.parsed) {
      let s = new Error(`MISSING_DATA: Cannot parse ${e} for an unknown reason`);
      throw s.code = "MISSING_DATA", s;
    }
    let n = dU(r).split(","),
      i = n.length,
      o;
    for (let s = 0; s < i; s++) try {
      let a = n[s].trim(),
        c = Ire(t, a);
      o = Nt.decrypt(c.ciphertext, c.key);
      break;
    } catch (a) {
      if (s + 1 >= i) throw a;
    }
    return Nt.parse(o);
  }
  function bre(r) {
    console.log(`[dotenv@${l0}][INFO] ${r}`);
  }
  function vre(r) {
    console.log(`[dotenv@${l0}][WARN] ${r}`);
  }
  function gb(r) {
    console.log(`[dotenv@${l0}][DEBUG] ${r}`);
  }
  function dU(r) {
    return r && r.DOTENV_KEY && r.DOTENV_KEY.length > 0 ? r.DOTENV_KEY : process.env.DOTENV_KEY && process.env.DOTENV_KEY.length > 0 ? process.env.DOTENV_KEY : "";
  }
  function Ire(r, e) {
    let t;
    try {
      t = new URL(e);
    } catch (a) {
      if (a.code === "ERR_INVALID_URL") {
        let c = new Error("INVALID_DOTENV_KEY: Wrong format. Must be in valid uri format like dotenv://:key_1234@dotenv.org/vault/.env.vault?environment=development");
        throw c.code = "INVALID_DOTENV_KEY", c;
      }
      throw a;
    }
    let n = t.password;
    if (!n) {
      let a = new Error("INVALID_DOTENV_KEY: Missing key part");
      throw a.code = "INVALID_DOTENV_KEY", a;
    }
    let i = t.searchParams.get("environment");
    if (!i) {
      let a = new Error("INVALID_DOTENV_KEY: Missing environment part");
      throw a.code = "INVALID_DOTENV_KEY", a;
    }
    let o = `DOTENV_VAULT_${i.toUpperCase()}`,
      s = r.parsed[o];
    if (!s) {
      let a = new Error(`NOT_FOUND_DOTENV_ENVIRONMENT: Cannot locate environment ${o} in your .env.vault file.`);
      throw a.code = "NOT_FOUND_DOTENV_ENVIRONMENT", a;
    }
    return {
      ciphertext: s,
      key: n
    };
  }
  function fU(r) {
    let e = null;
    if (r && r.path && r.path.length > 0) {
      if (Array.isArray(r.path)) for (let t of r.path) Hb.existsSync(t) && (e = t.endsWith(".vault") ? t : `${t}.vault`);else e = r.path.endsWith(".vault") ? r.path : `${r.path}.vault`;
    } else e = u0.resolve(process.cwd(), ".env.vault");
    return Hb.existsSync(e) ? e : null;
  }
  function wre(r) {
    return r[0] === "~" ? u0.join(fre.homedir(), r.slice(1)) : r;
  }
  function Are(r) {
    bre("Loading env from encrypted .env.vault");
    let e = Nt._parseVault(r),
      t = process.env;
    return r && r.processEnv != null && (t = r.processEnv), Nt.populate(t, e, r), {
      parsed: e
    };
  }
  function _re(r) {
    let e = u0.resolve(process.cwd(), ".env"),
      t = "utf8",
      n = !!(r && r.debug);
    if (r) {
      if (r.path != null) {
        let i = r.path;
        if (Array.isArray(i)) {
          for (let o of r.path) if (Hb.existsSync(o)) {
            i = o;
            break;
          }
        }
        e = wre(i);
      }
      r.encoding != null ? t = r.encoding : n && gb("No encoding is specified. UTF-8 is used by default");
    }
    try {
      let i = Nt.parse(Hb.readFileSync(e, {
          encoding: t
        })),
        o = process.env;
      return r && r.processEnv != null && (o = r.processEnv), Nt.populate(o, i, r), {
        parsed: i
      };
    } catch (i) {
      return n && gb(`Failed to load ${e} ${i.message}`), {
        error: i
      };
    }
  }
  function Sre(r) {
    if (dU(r).length === 0) return Nt.configDotenv(r);
    let e = fU(r);
    return e ? Nt._configVault(r) : (vre(`You set DOTENV_KEY but you are missing a .env.vault file at ${e}. Did you forget to build it?`), Nt.configDotenv(r));
  }
  function Ere(r, e) {
    let t = Buffer.from(e.slice(-64), "hex"),
      n = Buffer.from(r, "base64"),
      i = n.subarray(0, 12),
      o = n.subarray(-16);
    n = n.subarray(12, -16);
    try {
      let s = hre.createDecipheriv("aes-256-gcm", t, i);
      return s.setAuthTag(o), `${s.update(n)}${s.final()}`;
    } catch (s) {
      let a = s instanceof RangeError,
        c = s.message === "Invalid key length",
        u = s.message === "Unsupported state or unable to authenticate data";
      if (a || c) {
        let l = new Error("INVALID_DOTENV_KEY: It must be 64 characters long (or more)");
        throw l.code = "INVALID_DOTENV_KEY", l;
      } else if (u) {
        let l = new Error("DECRYPTION_FAILED: Please check your DOTENV_KEY");
        throw l.code = "DECRYPTION_FAILED", l;
      } else throw s;
    }
  }
  function Pre(r, e, t = {}) {
    let n = !!(t && t.debug),
      i = !!(t && t.override);
    if (typeof e != "object") {
      let o = new Error("OBJECT_REQUIRED: Please check the processEnv argument being passed to populate");
      throw o.code = "OBJECT_REQUIRED", o;
    }
    for (let o of Object.keys(e)) Object.prototype.hasOwnProperty.call(r, o) ? (i === !0 && (r[o] = e[o]), n && gb(i === !0 ? `"${o}" is already defined and WAS overwritten` : `"${o}" is already defined and was NOT overwritten`)) : r[o] = e[o];
  }
  var Nt = {
    configDotenv: _re,
    _configVault: Are,
    _parseVault: yre,
    config: Sre,
    decrypt: Ere,
    parse: gre,
    populate: Pre
  };
  Co.exports.configDotenv = Nt.configDotenv;
  Co.exports._configVault = Nt._configVault;
  Co.exports._parseVault = Nt._parseVault;
  Co.exports.config = Nt.config;
  Co.exports.decrypt = Nt.decrypt;
  Co.exports.parse = Nt.parse;
  Co.exports.populate = Nt.populate;
  Co.exports = Nt;
});
var v0 = y(Us => {
  "use strict";

  Object.defineProperty(Us, "__esModule", {
    value: !0
  });
  Us.TargetPopulation = Us.Filters = Us.VSCodeFilterProvider = void 0;
  var Nb = require("vscode"),
    b0 = class r {
      constructor(e, t, n) {
        this.extensionName = e, this.extensionVersion = t, this.targetPopulation = n;
      }
      static trimVersionSuffix(e) {
        let t = /\-[a-zA-Z0-9]+$/;
        return e.split(t)[0];
      }
      getFilterValue(e) {
        switch (e) {
          case zi.ApplicationVersion:
            return r.trimVersionSuffix(Nb.version);
          case zi.Build:
            return Nb.env.appName;
          case zi.ClientId:
            return Nb.env.machineId;
          case zi.ExtensionName:
            return this.extensionName;
          case zi.ExtensionVersion:
            return r.trimVersionSuffix(this.extensionVersion);
          case zi.Language:
            return Nb.env.language;
          case zi.TargetPopulation:
            return this.targetPopulation;
          default:
            return "";
        }
      }
      getFilters() {
        let e = new Map(),
          t = Object.values(zi);
        for (let n of t) e.set(n, this.getFilterValue(n));
        return e;
      }
    };
  Us.VSCodeFilterProvider = b0;
  var zi;
  (function (r) {
    r.Market = "X-MSEdge-Market", r.CorpNet = "X-FD-Corpnet", r.ApplicationVersion = "X-VSCode-AppVersion", r.Build = "X-VSCode-Build", r.ClientId = "X-MSEdge-ClientId", r.ExtensionName = "X-VSCode-ExtensionName", r.ExtensionVersion = "X-VSCode-ExtensionVersion", r.Language = "X-VSCode-Language", r.TargetPopulation = "X-VSCode-TargetPopulation";
  })(zi || (Us.Filters = zi = {}));
  var YU;
  (function (r) {
    r.Team = "team", r.Internal = "internal", r.Insiders = "insider", r.Public = "public";
  })(YU || (Us.TargetPopulation = YU = {}));
});
var QU = y(Fb => {
  "use strict";

  Object.defineProperty(Fb, "__esModule", {
    value: !0
  });
  Fb.BaseFeatureProvider = void 0;
  var I0 = class {
    constructor(e) {
      this.telemetry = e, this.isFetching = !1;
    }
    async getFeatures() {
      if (this.isFetching && this.fetchPromise) return this.fetchPromise;
      this.fetchPromise = this.fetch();
      let e = await this.fetchPromise;
      return this.isFetching = !1, this.fetchPromise = void 0, e;
    }
  };
  Fb.BaseFeatureProvider = I0;
});
var ZU = y(Bb => {
  "use strict";

  Object.defineProperty(Bb, "__esModule", {
    value: !0
  });
  Bb.FilteredFeatureProvider = void 0;
  var Vre = QU(),
    w0 = class extends Vre.BaseFeatureProvider {
      constructor(e, t) {
        super(e), this.telemetry = e, this.filterProviders = t, this.cachedTelemetryEvents = [];
      }
      getFilters() {
        let e = new Map();
        for (let t of this.filterProviders) {
          let n = t.getFilters();
          for (let i of n.keys()) {
            let o = n.get(i);
            e.set(i, o);
          }
        }
        return e;
      }
      PostEventToTelemetry(e) {
        if (this.cachedTelemetryEvents.includes(e)) return;
        let t = JSON.stringify(e);
        this.telemetry.postEvent("report-headers", new Map([["ABExp.headers", t]])), this.cachedTelemetryEvents.push(e);
      }
    };
  Bb.FilteredFeatureProvider = w0;
});
var e2 = y(Ws => {
  "use strict";

  Object.defineProperty(Ws, "__esModule", {
    value: !0
  });
  Ws.TasApiFeatureProvider = Ws.TASAPI_FETCHERROR_EVENTNAME = void 0;
  var qre = ZU();
  Ws.TASAPI_FETCHERROR_EVENTNAME = "call-tas-error";
  var A0 = "ErrorType",
    _0 = class extends qre.FilteredFeatureProvider {
      constructor(e, t, n) {
        super(t, n), this.httpClient = e, this.telemetry = t, this.filterProviders = n;
      }
      async fetch() {
        let e = this.getFilters(),
          t = {};
        for (let a of e.keys()) {
          let c = e.get(a);
          t[a] = c;
        }
        let n;
        try {
          n = await this.httpClient.get({
            headers: t
          });
        } catch (a) {
          let c = a,
            u = new Map();
          c.responseReceived && !c.responseOk ? u.set(A0, "ServerError") : c.responseReceived === !1 ? u.set(A0, "NoResponse") : u.set(A0, "GenericError"), this.telemetry.postEvent(Ws.TASAPI_FETCHERROR_EVENTNAME, u);
        }
        if (!n) throw Error(Ws.TASAPI_FETCHERROR_EVENTNAME);
        e.keys.length > 0 && this.PostEventToTelemetry(t);
        let i = n.data,
          o = i.Configs,
          s = [];
        for (let a of o) if (a.Parameters) for (let c of Object.keys(a.Parameters)) {
          let u = c + (a.Parameters[c] ? "" : "cf");
          s.includes(u) || s.push(u);
        }
        return {
          features: s,
          assignmentContext: i.AssignmentContext,
          configs: o
        };
      }
    };
  Ws.TasApiFeatureProvider = _0;
});
var t2 = y(Jl => {
  "use strict";

  Object.defineProperty(Jl, "__esModule", {
    value: !0
  });
  Jl.HttpClient = Jl.FetchError = void 0;
  var zl = class extends Error {
    constructor(e, t, n) {
      super(e), this.responseReceived = t, this.responseOk = n;
    }
  };
  Jl.FetchError = zl;
  var S0 = class {
    constructor(e) {
      this.endpoint = e;
    }
    async get(e) {
      let t = await fetch(this.endpoint, {
        method: "GET",
        headers: e?.headers
      });
      if (!t) throw new zl("No response received", !1);
      if (!t.ok) throw new zl("Response not ok", !0, !1);
      let n = await t.json();
      if (!n) throw new zl("No data received", !1);
      return {
        data: n
      };
    }
  };
  Jl.HttpClient = S0;
});
var r2 = y(Ub => {
  "use strict";

  Object.defineProperty(Ub, "__esModule", {
    value: !0
  });
  Ub.MemoryKeyValueStorage = void 0;
  var E0 = class {
    constructor() {
      this.storage = new Map();
    }
    async getValue(e, t) {
      return this.storage.has(e) ? await Promise.resolve(this.storage.get(e)) : await Promise.resolve(t || void 0);
    }
    setValue(e, t) {
      this.storage.set(e, t);
    }
  };
  Ub.MemoryKeyValueStorage = E0;
});
var n2 = y(Wb => {
  "use strict";

  Object.defineProperty(Wb, "__esModule", {
    value: !0
  });
  Wb.ExperimentationServiceBase = void 0;
  var Gre = r2(),
    P0 = class {
      get features() {
        return this._features;
      }
      set features(e) {
        this._features = e, this.telemetry && this.telemetry.setSharedProperty(this.assignmentContextTelemetryPropertyName, this.features.assignmentContext);
      }
      constructor(e, t, n, i, o) {
        this.telemetry = e, this.assignmentContextTelemetryPropertyName = t, this.telemetryEventName = n, this.storageKey = i, this.storage = o, this.featuresConsumed = !1, this.cachedTelemetryEvents = [], this._features = {
          features: [],
          assignmentContext: "",
          configs: []
        }, this.storageKey || (this.storageKey = "ABExp.Features"), this.storage || (o = new Gre.MemoryKeyValueStorage()), this.loadCachePromise = this.loadCachedFeatureData(), this.initializePromise = this.loadCachePromise, this.initialFetch = new Promise((s, a) => {
          this.resolveInitialFetchPromise = s;
        });
      }
      async getFeaturesAsync(e = !1) {
        if (this.fetchPromise != null) {
          try {
            await this.fetchPromise;
          } catch {}
          return this.features;
        }
        if (!this.featureProviders || this.featureProviders.length === 0) return Promise.resolve({
          features: [],
          assignmentContext: "",
          configs: []
        });
        try {
          this.fetchPromise = Promise.all(this.featureProviders.map(async n => await n.getFeatures()));
          let t = await this.fetchPromise;
          this.updateFeatures(t, e);
        } catch {}
        return this.fetchPromise = void 0, this.resolveInitialFetchPromise && (this.resolveInitialFetchPromise(), this.resolveInitialFetchPromise = void 0), this.features;
      }
      updateFeatures(e, t = !1) {
        let n = {
          features: [],
          assignmentContext: "",
          configs: []
        };
        for (let i of e) {
          for (let o of i.features) n.features.includes(o) || n.features.push(o);
          for (let o of i.configs) {
            let s = n.configs.find(a => a.Id === o.Id);
            s ? s.Parameters = Object.assign(Object.assign({}, s.Parameters), o.Parameters) : n.configs.push(o);
          }
          n.assignmentContext += i.assignmentContext;
        }
        (t || !this.featuresConsumed) && (this.features = n), this.storage && this.storage.setValue(this.storageKey, n);
      }
      async loadCachedFeatureData() {
        let e;
        this.storage && (e = await this.storage.getValue(this.storageKey), e !== void 0 && e.configs === void 0 && (e.configs = [])), this.features.features.length === 0 && (this.features = e || {
          features: [],
          assignmentContext: "",
          configs: []
        });
      }
      isFlightEnabled(e) {
        return this.featuresConsumed = !0, this.PostEventToTelemetry(e), this.features.features.includes(e);
      }
      async isCachedFlightEnabled(e) {
        return await this.loadCachePromise, this.featuresConsumed = !0, this.PostEventToTelemetry(e), this.features.features.includes(e);
      }
      async isFlightEnabledAsync(e) {
        let t = await this.getFeaturesAsync(!0);
        return this.featuresConsumed = !0, this.PostEventToTelemetry(e), t.features.includes(e);
      }
      getTreatmentVariable(e, t) {
        this.featuresConsumed = !0, this.PostEventToTelemetry(`${e}.${t}`);
        let n = this.features.configs.find(i => i.Id === e);
        return n?.Parameters[t];
      }
      async getTreatmentVariableAsync(e, t, n) {
        if (n) {
          let i = this.featuresConsumed,
            o = this.getTreatmentVariable(e, t);
          if (o === void 0) this.featuresConsumed = i;else return o;
        }
        return await this.getFeaturesAsync(!0), this.getTreatmentVariable(e, t);
      }
      PostEventToTelemetry(e) {
        this.cachedTelemetryEvents.includes(e) || (this.telemetry.postEvent(this.telemetryEventName, new Map([["ABExp.queriedFeature", e]])), this.cachedTelemetryEvents.push(e));
      }
      invokeInit() {
        this.init();
      }
      addFeatureProvider(...e) {
        if (!(e == null || this.featureProviders == null)) for (let t of e) this.featureProviders.push(t);
      }
    };
  Wb.ExperimentationServiceBase = P0;
});
var i2 = y(jb => {
  "use strict";

  Object.defineProperty(jb, "__esModule", {
    value: !0
  });
  jb.PollingService = void 0;
  var C0 = class {
    constructor(e) {
      this.fetchInterval = e;
    }
    StopPolling() {
      clearInterval(this.intervalHandle), this.intervalHandle = void 0;
    }
    OnPollTick(e) {
      this.onTick = e;
    }
    StartPolling(e = !1) {
      this.intervalHandle && this.StopPolling(), this.onTick != null && (e && this.onTick().then(() => {}).catch(() => {}), this.intervalHandle = setInterval(async () => {
        await this.onTick();
      }, this.fetchInterval), this.intervalHandle.unref && this.intervalHandle.unref());
    }
  };
  jb.PollingService = C0;
});
var o2 = y(Vb => {
  "use strict";

  Object.defineProperty(Vb, "__esModule", {
    value: !0
  });
  Vb.ExperimentationServiceAutoPolling = void 0;
  var Kre = n2(),
    Xre = i2(),
    x0 = class extends Kre.ExperimentationServiceBase {
      constructor(e, t, n, i, o, s, a) {
        if (super(e, i, o, s, a), this.telemetry = e, this.filterProviders = t, this.refreshRateMs = n, this.assignmentContextTelemetryPropertyName = i, this.telemetryEventName = o, this.storageKey = s, this.storage = a, n < 1e3 && n !== 0) throw new Error("The minimum refresh rate for polling is 1000 ms (1 second). If you wish to deactivate this auto-polling use value of 0.");
        n > 0 && (this.pollingService = new Xre.PollingService(n), this.pollingService.OnPollTick(async () => {
          await super.getFeaturesAsync();
        }));
      }
      init() {
        this.pollingService ? this.pollingService.StartPolling(!0) : super.getFeaturesAsync();
      }
      async getFeaturesAsync(e = !1) {
        if (this.pollingService) {
          this.pollingService.StopPolling();
          let t = await super.getFeaturesAsync(e);
          return this.pollingService.StartPolling(), t;
        } else return await super.getFeaturesAsync(e);
      }
    };
  Vb.ExperimentationServiceAutoPolling = x0;
});
var s2 = y(Gb => {
  "use strict";

  Object.defineProperty(Gb, "__esModule", {
    value: !0
  });
  Gb.ExperimentationService = void 0;
  var zre = e2(),
    Jre = t2(),
    Yre = o2(),
    qb = class extends Yre.ExperimentationServiceAutoPolling {
      constructor(e) {
        super(e.telemetry, e.filterProviders || [], e.refetchInterval != null ? e.refetchInterval : 0, e.assignmentContextTelemetryPropertyName, e.telemetryEventName, e.storageKey, e.keyValueStorage), this.options = e, this.invokeInit();
      }
      init() {
        this.featureProviders = [], this.addFeatureProvider(new zre.TasApiFeatureProvider(new Jre.HttpClient(this.options.endpoint), this.telemetry, this.filterProviders)), super.init();
      }
    };
  Gb.ExperimentationService = qb;
  qb.REFRESH_RATE_IN_MINUTES = 30;
});
var a2 = y(Kb => {
  "use strict";

  Object.defineProperty(Kb, "__esModule", {
    value: !0
  });
  Kb.ExperimentationService = void 0;
  var Qre = s2();
  Object.defineProperty(Kb, "ExperimentationService", {
    enumerable: !0,
    get: function () {
      return Qre.ExperimentationService;
    }
  });
});
var c2 = y(Xb => {
  "use strict";

  Object.defineProperty(Xb, "__esModule", {
    value: !0
  });
  Xb.MementoKeyValueStorage = void 0;
  var D0 = class {
    constructor(e) {
      this.mementoGlobalStorage = e;
    }
    async getValue(e, t) {
      return (await this.mementoGlobalStorage.get(e)) || t;
    }
    setValue(e, t) {
      this.mementoGlobalStorage.update(e, t);
    }
  };
  Xb.MementoKeyValueStorage = D0;
});
var u2 = y(T0 => {
  "use strict";

  Object.defineProperty(T0, "__esModule", {
    value: !0
  });
  var L0 = class {
    constructor() {
      this.initializePromise = Promise.resolve(), this.initialFetch = Promise.resolve();
    }
    isFlightEnabled(e) {
      return !1;
    }
    isCachedFlightEnabled(e) {
      return Promise.resolve(!1);
    }
    isFlightEnabledAsync(e) {
      return Promise.resolve(!1);
    }
    getTreatmentVariable(e, t) {}
    getTreatmentVariableAsync(e, t) {
      return Promise.resolve(void 0);
    }
  };
  T0.default = L0;
});
var p2 = y(Yl => {
  "use strict";

  Object.defineProperty(Yl, "__esModule", {
    value: !0
  });
  Yl.getExperimentationServiceAsync = Yl.getExperimentationService = void 0;
  var Zre = v0(),
    ene = a2(),
    $0 = require("vscode"),
    tne = c2(),
    rne = u2(),
    nne = "https://default.exp-tas.com/vscode/ab",
    ine = "query-expfeature",
    one = "abexp.assignmentcontext",
    sne = "VSCode.ABExp.FeatureData",
    ane = 1e3 * 60 * 30;
  function l2(r, e, t, n, i, ...o) {
    if (!i) throw new Error("Memento storage was not provided.");
    let s = $0.workspace.getConfiguration("telemetry");
    if (!($0.env.isTelemetryEnabled === void 0 ? s.get("enableTelemetry", !0) : $0.env.isTelemetryEnabled)) return new rne.default();
    let u = [new Zre.VSCodeFilterProvider(r, e, t), ...o],
      l = new tne.MementoKeyValueStorage(i);
    return new ene.ExperimentationService({
      filterProviders: u,
      telemetry: n,
      storageKey: sne,
      keyValueStorage: l,
      featuresTelemetryPropertyName: "",
      assignmentContextTelemetryPropertyName: one,
      telemetryEventName: ine,
      endpoint: nne,
      refetchInterval: ane
    });
  }
  Yl.getExperimentationService = l2;
  async function cne(r, e, t, n, i, ...o) {
    let s = l2(r, e, t, n, i, ...o);
    return await s.initializePromise, s;
  }
  Yl.getExperimentationServiceAsync = cne;
});
var f2 = y(js => {
  "use strict";

  Object.defineProperty(js, "__esModule", {
    value: !0
  });
  js.TargetPopulation = js.getExperimentationServiceAsync = js.getExperimentationService = void 0;
  var d2 = p2();
  Object.defineProperty(js, "getExperimentationService", {
    enumerable: !0,
    get: function () {
      return d2.getExperimentationService;
    }
  });
  Object.defineProperty(js, "getExperimentationServiceAsync", {
    enumerable: !0,
    get: function () {
      return d2.getExperimentationServiceAsync;
    }
  });
  var une = v0();
  Object.defineProperty(js, "TargetPopulation", {
    enumerable: !0,
    get: function () {
      return une.TargetPopulation;
    }
  });
});