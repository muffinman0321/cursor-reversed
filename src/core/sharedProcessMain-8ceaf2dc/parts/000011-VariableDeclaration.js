var li = {
    Configuration: "base.contributions.configuration"
  },
  Io = {
    properties: {},
    patternProperties: {}
  },
  xo = {
    properties: {},
    patternProperties: {}
  },
  Po = {
    properties: {},
    patternProperties: {}
  },
  Ro = {
    properties: {},
    patternProperties: {}
  },
  ko = {
    properties: {},
    patternProperties: {}
  },
  To = {
    properties: {},
    patternProperties: {}
  },
  qs = {
    properties: {},
    patternProperties: {}
  },
  fr = "vscode://schemas/settings/resourceLanguage",
  Ao = $t.as(Np.JSONContribution),
  OS = class extends $ {
    constructor() {
      super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new D()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new D()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
        id: "defaultOverrides",
        title: y(1807, null),
        properties: {}
      }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
        properties: {},
        patternProperties: {},
        additionalProperties: !0,
        allowTrailingCommas: !0,
        allowComments: !0
      }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, Ao.registerSchema(fr, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
    }
    registerConfiguration(e, t = !0) {
      return this.registerConfigurations([e], t), e;
    }
    registerConfigurations(e, t = !0) {
      const i = new Set();
      this.doRegisterConfigurations(e, t, i), Ao.registerSchema(fr, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: i
      });
    }
    deregisterConfigurations(e) {
      const t = new Set();
      this.doDeregisterConfigurations(e, t), Ao.registerSchema(fr, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: t
      });
    }
    updateConfigurations({
      add: e,
      remove: t
    }) {
      const i = new Set();
      this.doDeregisterConfigurations(t, i), this.doRegisterConfigurations(e, !1, i), Ao.registerSchema(fr, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: i
      });
    }
    registerDefaultConfigurations(e) {
      const t = new Set();
      this.doRegisterDefaultConfigurations(e, t), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: t,
        defaultsOverrides: !0
      });
    }
    doRegisterDefaultConfigurations(e, t) {
      this.registeredConfigurationDefaults.push(...e);
      const i = [];
      for (const {
        overrides: r,
        source: s
      } of e) for (const n in r) {
        t.add(n);
        const o = this.configurationDefaultsOverrides.get(n) ?? this.configurationDefaultsOverrides.set(n, {
            configurationDefaultOverrides: []
          }).get(n),
          a = r[n];
        if (o.configurationDefaultOverrides.push({
          value: a,
          source: s
        }), Ti.test(n)) {
          const c = this.mergeDefaultConfigurationsForOverrideIdentifier(n, a, s, o.configurationDefaultOverrideValue);
          if (!c) continue;
          o.configurationDefaultOverrideValue = c, this.updateDefaultOverrideProperty(n, c, s), i.push(...Hs(n));
        } else {
          const c = this.mergeDefaultConfigurationsForConfigurationProperty(n, a, s, o.configurationDefaultOverrideValue);
          if (!c) continue;
          o.configurationDefaultOverrideValue = c;
          const l = this.configurationProperties[n];
          l && (this.updatePropertyDefaultValue(n, l), this.updateSchema(n, l));
        }
      }
      this.doRegisterOverrideIdentifiers(i);
    }
    deregisterDefaultConfigurations(e) {
      const t = new Set();
      this.doDeregisterDefaultConfigurations(e, t), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: t,
        defaultsOverrides: !0
      });
    }
    doDeregisterDefaultConfigurations(e, t) {
      for (const i of e) {
        const r = this.registeredConfigurationDefaults.indexOf(i);
        r !== -1 && this.registeredConfigurationDefaults.splice(r, 1);
      }
      for (const {
        overrides: i,
        source: r
      } of e) for (const s in i) {
        const n = this.configurationDefaultsOverrides.get(s);
        if (!n) continue;
        const o = n.configurationDefaultOverrides.findIndex(a => r ? a.source?.id === r.id : a.value === i[s]);
        if (o !== -1) {
          if (n.configurationDefaultOverrides.splice(o, 1), n.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(s), Ti.test(s)) {
            let a;
            for (const c of n.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForOverrideIdentifier(s, c.value, c.source, a);
            a && !bd(a.value) ? (n.configurationDefaultOverrideValue = a, this.updateDefaultOverrideProperty(s, a, r)) : (this.configurationDefaultsOverrides.delete(s), delete this.configurationProperties[s], delete this.defaultLanguageConfigurationOverridesNode.properties[s]);
          } else {
            let a;
            for (const l of n.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForConfigurationProperty(s, l.value, l.source, a);
            n.configurationDefaultOverrideValue = a;
            const c = this.configurationProperties[s];
            c && (this.updatePropertyDefaultValue(s, c), this.updateSchema(s, c));
          }
          t.add(s);
        }
      }
      this.updateOverridePropertyPatternKey();
    }
    updateDefaultOverrideProperty(e, t, i) {
      const r = {
        type: "object",
        default: t.value,
        description: y(1808, null, kS(e)),
        $ref: fr,
        defaultDefaultValue: t.value,
        source: i,
        defaultValueSource: i
      };
      this.configurationProperties[e] = r, this.defaultLanguageConfigurationOverridesNode.properties[e] = r;
    }
    mergeDefaultConfigurationsForOverrideIdentifier(e, t, i, r) {
      const s = r?.value || {},
        n = r?.source ?? new Map();
      if (!(n instanceof Map)) {
        console.error("objectConfigurationSources is not a Map");
        return;
      }
      for (const o of Object.keys(t)) {
        const a = t[o];
        if (Ve(a) && (si(s[o]) || Ve(s[o]))) {
          if (s[o] = {
            ...(s[o] ?? {}),
            ...a
          }, i) for (const l in a) n.set(`${o}.${l}`, i);
        } else s[o] = a, i ? n.set(o, i) : n.delete(o);
      }
      return {
        value: s,
        source: n
      };
    }
    mergeDefaultConfigurationsForConfigurationProperty(e, t, i, r) {
      const s = this.configurationProperties[e],
        n = r?.value ?? s?.defaultDefaultValue;
      let o = i;
      if (Ve(t) && (s !== void 0 && s.type === "object" || s === void 0 && (si(n) || Ve(n)))) {
        if (o = r?.source ?? new Map(), !(o instanceof Map)) {
          console.error("defaultValueSource is not a Map");
          return;
        }
        for (const c in t) i && o.set(`${e}.${c}`, i);
        t = {
          ...(Ve(n) ? n : {}),
          ...t
        };
      }
      return {
        value: t,
        source: o
      };
    }
    deltaConfiguration(e) {
      let t = !1;
      const i = new Set();
      e.removedDefaults && (this.doDeregisterDefaultConfigurations(e.removedDefaults, i), t = !0), e.addedDefaults && (this.doRegisterDefaultConfigurations(e.addedDefaults, i), t = !0), e.removedConfigurations && this.doDeregisterConfigurations(e.removedConfigurations, i), e.addedConfigurations && this.doRegisterConfigurations(e.addedConfigurations, !1, i), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: i,
        defaultsOverrides: t
      });
    }
    notifyConfigurationSchemaUpdated(...e) {
      this._onDidSchemaChange.fire();
    }
    registerOverrideIdentifiers(e) {
      this.doRegisterOverrideIdentifiers(e), this._onDidSchemaChange.fire();
    }
    doRegisterOverrideIdentifiers(e) {
      for (const t of e) this.overrideIdentifiers.add(t);
      this.updateOverridePropertyPatternKey();
    }
    doRegisterConfigurations(e, t, i) {
      e.forEach(r => {
        this.validateAndRegisterProperties(r, t, r.extensionInfo, r.restrictedProperties, void 0, i), this.configurationContributors.push(r), this.registerJSONConfiguration(r);
      });
    }
    doDeregisterConfigurations(e, t) {
      const i = r => {
        if (r.properties) for (const s in r.properties) {
          t.add(s);
          const n = this.configurationProperties[s];
          n?.policy?.name && this.policyConfigurations.delete(n.policy.name), delete this.configurationProperties[s], this.removeFromSchema(s, r.properties[s]);
        }
        r.allOf?.forEach(s => i(s));
      };
      for (const r of e) {
        i(r);
        const s = this.configurationContributors.indexOf(r);
        s !== -1 && this.configurationContributors.splice(s, 1);
      }
    }
    validateAndRegisterProperties(e, t = !0, i, r, s = 4, n) {
      s = ot(e.scope) ? s : e.scope;
      const o = e.properties;
      if (o) for (const c in o) {
        const l = o[c];
        if (t && US(c, l)) {
          delete o[c];
          continue;
        }
        l.source = i, l.defaultDefaultValue = o[c].default, this.updatePropertyDefaultValue(c, l), Ti.test(c) ? l.scope = void 0 : (l.scope = ot(l.scope) ? s : l.scope, l.restricted = ot(l.restricted) ? !!r?.includes(c) : l.restricted);
        const h = o[c].hasOwnProperty("included") && !o[c].included,
          d = o[c].policy?.name;
        h ? (this.excludedConfigurationProperties[c] = o[c], d && (this.policyConfigurations.set(d, c), n.add(c)), delete o[c]) : (n.add(c), d && this.policyConfigurations.set(d, c), this.configurationProperties[c] = o[c], !o[c].deprecationMessage && o[c].markdownDeprecationMessage && (o[c].deprecationMessage = o[c].markdownDeprecationMessage));
      }
      const a = e.allOf;
      if (a) for (const c of a) this.validateAndRegisterProperties(c, t, i, r, s, n);
    }
    getConfigurations() {
      return this.configurationContributors;
    }
    getConfigurationProperties() {
      return this.configurationProperties;
    }
    getPolicyConfigurations() {
      return this.policyConfigurations;
    }
    getExcludedConfigurationProperties() {
      return this.excludedConfigurationProperties;
    }
    getRegisteredDefaultConfigurations() {
      return [...this.registeredConfigurationDefaults];
    }
    getConfigurationDefaultsOverrides() {
      const e = new Map();
      for (const [t, i] of this.configurationDefaultsOverrides) i.configurationDefaultOverrideValue && e.set(t, i.configurationDefaultOverrideValue);
      return e;
    }
    registerJSONConfiguration(e) {
      const t = i => {
        const r = i.properties;
        if (r) for (const n in r) this.updateSchema(n, r[n]);
        i.allOf?.forEach(t);
      };
      t(e);
    }
    updateSchema(e, t) {
      switch (Io.properties[e] = t, t.scope) {
        case 1:
          xo.properties[e] = t;
          break;
        case 2:
          Ro.properties[e] = t;
          break;
        case 3:
          Po.properties[e] = t;
          break;
        case 7:
          ko.properties[e] = t;
          break;
        case 4:
          To.properties[e] = t;
          break;
        case 5:
          qs.properties[e] = t;
          break;
        case 6:
          qs.properties[e] = t, this.resourceLanguageSettingsSchema.properties[e] = t;
          break;
      }
    }
    removeFromSchema(e, t) {
      switch (delete Io.properties[e], t.scope) {
        case 1:
          delete xo.properties[e];
          break;
        case 2:
          delete Ro.properties[e];
          break;
        case 3:
          delete Po.properties[e];
          break;
        case 7:
          delete ko.properties[e];
          break;
        case 4:
          delete To.properties[e];
          break;
        case 5:
        case 6:
          delete qs.properties[e], delete this.resourceLanguageSettingsSchema.properties[e];
          break;
      }
    }
    updateOverridePropertyPatternKey() {
      for (const e of this.overrideIdentifiers.values()) {
        const t = `[${e}]`,
          i = {
            type: "object",
            description: y(1809, null),
            errorMessage: y(1810, null),
            $ref: fr
          };
        this.updatePropertyDefaultValue(t, i), Io.properties[t] = i, xo.properties[t] = i, Po.properties[t] = i, Ro.properties[t] = i, ko.properties[t] = i, To.properties[t] = i, qs.properties[t] = i;
      }
    }
    registerOverridePropertyPatternKey() {
      const e = {
        type: "object",
        description: y(1811, null),
        errorMessage: y(1812, null),
        $ref: fr
      };
      Io.patternProperties[Hi] = e, xo.patternProperties[Hi] = e, Po.patternProperties[Hi] = e, Ro.patternProperties[Hi] = e, ko.patternProperties[Hi] = e, To.patternProperties[Hi] = e, qs.patternProperties[Hi] = e, this._onDidSchemaChange.fire();
    }
    updatePropertyDefaultValue(e, t) {
      const i = this.configurationDefaultsOverrides.get(e)?.configurationDefaultOverrideValue;
      let r, s;
      i && (!t.disallowConfigurationDefault || !i.source) && (r = i.value, s = i.source), si(r) && (r = t.defaultDefaultValue, s = void 0), si(r) && (r = MS(t.type)), t.default = r, t.defaultValueSource = s;
    }
  },
  Mp = "\\[([^\\]]+)\\]",
  Up = new RegExp(Mp, "g"),
  Hi = `^(${Mp})+$`,
  Ti = new RegExp(Hi),
  $p = "glob:";
function Wp(e) {
  return e.startsWith($p);
}
function NS(e) {
  return Wp(e) ? e.substring($p.length) : null;
}
function Hs(e) {
  const t = [];
  if (Ti.test(e)) {
    let i = Up.exec(e);
    for (; i?.length;) {
      const r = i[1].trim();
      r && t.push(r), i = Up.exec(e);
    }
  }
  return ri(t);
}
function FS(e) {
  return e.reduce((t, i) => `${t}[${i}]`, "");
}
function MS(e) {
  switch (Array.isArray(e) ? e[0] : e) {
    case "boolean":
      return !1;
    case "integer":
    case "number":
      return 0;
    case "string":
      return "";
    case "array":
      return [];
    case "object":
      return {};
    default:
      return null;
  }
}
var Do = new OS();
$t.add(li.Configuration, Do);
function US(e, t) {
  return e.trim() ? Ti.test(e) ? y(1814, null, e) : Do.getConfigurationProperties()[e] !== void 0 ? y(1815, null, e) : t.policy?.name && Do.getPolicyConfigurations().get(t.policy?.name) !== void 0 ? y(1816, null, e, t.policy?.name, Do.getPolicyConfigurations().get(t.policy?.name)) : null : y(1813, null);
}
var Br = K("requestService"),
  $S = class {
    constructor(e) {
      this.original = e;
    }
    toJSON() {
      if (!this.headers) {
        const e = Object.create(null);
        for (const t in this.original) t.toLowerCase() === "authorization" || t.toLowerCase() === "proxy-authorization" ? e[t] = "*****" : e[t] = this.original[t];
        this.headers = e;
      }
      return this.headers;
    }
  },
  WS = class extends $ {
    constructor(e) {
      super(), this.logService = e, this.counter = 0;
    }
    async logAndRequest(e, t) {
      const i = `#${++this.counter}: ${e.url}`;
      this.logService.trace(`${i} - begin`, e.type, new $S(e.headers ?? {}));
      try {
        const r = await t();
        return this.logService.trace(`${i} - end`, e.type, r.res.statusCode, r.res.headers), r;
      } catch (r) {
        throw this.logService.error(`${i} - error`, e.type, Z(r)), r;
      }
    }
  };
function tl(e) {
  return e.res.statusCode && e.res.statusCode >= 200 && e.res.statusCode < 300 || e.res.statusCode === 1223;
}
function Vp(e) {
  return e.res.statusCode === 204;
}
async function VS(e, t) {
  if (Vp(e)) return null;
  const i = await Dr(e.stream);
  return mf(t ?? {
    source: "http"
  }, () => i.toString());
}
async function Gr(e, t) {
  if (!tl(e)) throw new Error("Server returned " + e.res.statusCode);
  return VS(e, t);
}
async function Co(e, t) {
  if (!tl(e)) throw new Error("Server returned " + e.res.statusCode);
  if (Vp(e)) return null;
  const i = await Dr(e.stream),
    r = mf(t ?? {
      source: "http"
    }, () => i.toString());
  try {
    return JSON.parse(r);
  } catch (s) {
    throw s.message += `:
` + r, s;
  }
}
var il = [],
  Bp = void 0,
  Gp = void 0;
function BS(e = !0, t = !0) {
  if (Bp === e && Gp === t) return;
  Bp = e, Gp = t;
  const i = $t.as(li.Configuration),
    r = il;
  il = [{
    id: "http",
    order: 15,
    title: y(2221, null),
    type: "object",
    scope: 2,
    properties: {
      "http.useLocalProxyConfiguration": {
        type: "boolean",
        default: t,
        markdownDescription: y(2222, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: y(2223, null),
    type: "object",
    scope: 1,
    properties: {
      "http.electronFetch": {
        type: "boolean",
        default: !1,
        description: y(2224, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: y(2225, null),
    type: "object",
    scope: e ? 1 : 2,
    properties: {
      "http.proxy": {
        type: "string",
        pattern: "^(https?|socks|socks4a?|socks5h?)://([^:]*(:[^@]*)?@)?([^:]+|\\[[:0-9a-fA-F]+\\])(:\\d+)?/?$|^$",
        markdownDescription: y(2226, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyStrictSSL": {
        type: "boolean",
        default: !0,
        markdownDescription: y(2227, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyKerberosServicePrincipal": {
        type: "string",
        markdownDescription: y(2228, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.noProxy": {
        type: "array",
        items: {
          type: "string"
        },
        markdownDescription: y(2229, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyAuthorization": {
        type: ["null", "string"],
        default: null,
        markdownDescription: y(2230, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxySupport": {
        type: "string",
        enum: ["off", "on", "fallback", "override"],
        enumDescriptions: [y(2231, null), y(2232, null), y(2233, null), y(2234, null)],
        default: "override",
        markdownDescription: y(2235, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.systemCertificates": {
        type: "boolean",
        default: !0,
        markdownDescription: y(2236, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.experimental.systemCertificatesV2": {
        type: "boolean",
        tags: ["experimental"],
        default: !1,
        markdownDescription: y(2237, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.fetchAdditionalSupport": {
        type: "boolean",
        default: !0,
        markdownDescription: y(2238, null, "`#http.useLocalProxyConfiguration#`", "`#http.proxySupport#`", "`#http.systemCertificates#`"),
        restricted: !0
      }
    }
  }], i.updateConfigurations({
    add: il,
    remove: r
  });
}
BS(), g(), g(), g();
var Rt,
  rl = globalThis.vscode;
if (typeof rl < "u" && typeof rl.context < "u") {
  const e = rl.context.configuration();
  if (e) Rt = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
} else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
  if (Rt = globalThis._VSCODE_PRODUCT_JSON, pt.VSCODE_DEV, pt.VSCODE_DEV_ONBOARDING && Object.assign(Rt, {
    nameShort: `${Rt.nameShort} Onboarding`,
    nameLong: `${Rt.nameLong} Onboarding`,
    dataFolderName: `${Rt.dataFolderName}-onboarding`,
    serverDataFolderName: Rt.serverDataFolderName ? `${Rt.serverDataFolderName}-onboarding` : void 0
  }), !Rt.version) {
    const e = globalThis._VSCODE_PACKAGE_JSON;
    Object.assign(Rt, {
      version: e.version
    });
  }
} else Rt = {}, Object.keys(Rt).length === 0 && Object.assign(Rt, {
  version: "1.94.0-dev",
  nameShort: "Cursor Dev",
  nameLong: "Cursor Dev",
  applicationName: "cursor",
  dataFolderName: ".cursor",
  urlProtocol: "cursor",
  reportIssueUrl: "https://github.com/getcursor/cursor/issues/new",
  licenseName: "MIT",
  licenseUrl: "https://github.com/getcursor/cursor/",
  serverLicenseUrl: "https://github.com/getcursor/cursor/"
});
var Ai = Rt,
  qp = "update.releaseTrack",
  Hp = "update.releaseTrackOverride",
  GS = ["stable", "prerelease", "dev", "dogfood", "candidate"];
function zp(e) {
  for (const t of GS) if (e === t) return !0;
  return !1;
}
function qS(e) {
  const t = e.getValue(qp);
  return zp(t) ? t : "stable";
}
function HS(e = Ai) {
  return e.honorManagedReleaseTrackOverride === !0;
}
function zS(e, t = Ai) {
  if (!HS(t)) return;
  const i = e.getValue(Hp);
  return zp(i) ? i : void 0;
}
function KS(e, t = Ai) {
  return zS(e, t) ?? qS(e);
}
var jS = $t.as(li.Configuration);
jS.registerConfiguration({
  id: "update",
  order: 15,
  title: y(2610, null),
  type: "object",
  properties: {
    "update.mode": {
      type: "string",
      enum: ["none", "manual", "start", "default", "silentlyApplyOnQuit"],
      default: "default",
      scope: 1,
      markdownDescription: y(2611, null),
      tags: ["usesOnlineServices"],
      description: y(2612, null),
      enumDescriptions: [y(2613, null), y(2614, null), y(2615, null), y(2616, null), y(2617, null)],
      policy: {
        name: "UpdateMode",
        minimumVersion: "1.67"
      }
    },
    "update.channel": {
      type: "string",
      default: "default",
      scope: 1,
      description: y(2618, null),
      deprecationMessage: y(2619, null, "update.mode")
    },
    "update.enableWindowsBackgroundUpdates": {
      type: "boolean",
      default: !0,
      scope: 1,
      title: y(2620, null),
      description: y(2621, null),
      included: Ae && !oi
    },
    [qp]: {
      type: "string",
      default: "stable",
      scope: 1,
      description: y(2622, null)
    },
    [Hp]: {
      type: "string",
      default: "",
      scope: 1,
      description: y(2623, null)
    }
  }
}), g();
var Kp = "cursor.agentHost.updateMode",
  XS = ["default", "on", "none"];
function YS(e) {
  return XS.some(t => t === e);
}
function JS({
  updateMode: e,
  clientUpdateMode: t
}) {
  const i = YS(e) ? e : "default";
  return i === "on" ? !0 : i === "none" ? !1 : t !== "none";
}
$t.as(li.Configuration).registerConfiguration({
  id: "agentHost",
  title: y(1797, null),
  type: "object",
  properties: {
    [Kp]: {
      type: "string",
      enum: ["default", "on", "none"],
      default: "default",
      scope: 1,
      tags: ["usesOnlineServices"],
      description: y(1798, null),
      enumDescriptions: [y(1799, null), y(1800, null), y(1801, null)],
      policy: {
        name: "AgentHostUpdateMode",
        minimumVersion: "1.99"
      }
    }
  }
}), g();
var QS = "agentHostUpdaterRelay";
g();
import "crypto";
g();
var ZS = "agent-harness",
  e4 = "current",
  t4 = "cohort",
  i4 = "local";
function r4(e) {
  return `channels/${encodeURIComponent(e)}/latest.json`;
}
var sl = ["dogfood", "candidate", "stable"];
function s4(e) {
  return sl.find(t => t === e) ?? "other";
}
function n4(e) {
  return e.isBuilt ? sl.find(i => i === e.releaseTrack) ?? "stable" : i4;
}
var TP = {
    bytes: 64 * 1024,
    label: 200,
    publishedAt: 64,
    reason: 1e3,
    salt: 200
  },
  o4 = {
    manifestBytes: 1024 * 1024,
    files: 1024,
    fileBytes: 512 * 1024 * 1024,
    name: 255,
    label: 200,
    commit: 128,
    builtAt: 64,
    mainVersion: 64,
    kind: 32,
    list: 256,
    capability: 64,
    packDepth: 8,
    packBytes: 64 * 1024,
    requiredRevision: 1e6
  },
  a4 = 5,
  AP = a4 * 6e4;
g();
import * as nl from "path";
import { pathToFileURL as c4 } from "url";
var ol = "CURSOR_AGENT_HARNESS",
  l4 = "[AgentHostUpdater]",
  u4 = "CURSOR_AGENT_HARNESS_ROOT",
  zs = "CURSOR_AGENT_HARNESS_CDN",
  jp = "CURSOR_AGENT_HARNESS_CHANNEL",
  h4 = "CURSOR_AGENT_HARNESS_POLL_MS",
  CP = 300 * 1e3,
  d4 = 5 * 1e3,
  f4 = 15 * 1e3,
  p4 = {
    pollIntervalMs: {
      min: 60 * 1e3,
      max: 1440 * 60 * 1e3
    },
    requestIdleTimeoutMs: {
      min: 10 * 1e3,
      max: 300 * 1e3
    }
  };
function g4(e, t) {
  const {
    min: i,
    max: r
  } = p4[e];
  return typeof t == "number" && t > 0 ? Math.min(r, Math.max(i, Math.floor(t))) : void 0;
}
function m4(e) {
  const t = /^[a-z][a-z0-9+.-]+:/i.test(e) ? new URL(e) : c4(nl.resolve(e));
  if (!["http:", "https:", "file:"].includes(t.protocol)) throw new Error(`${e}: agent harness CDN must be http(s) or file`);
  return t.pathname.endsWith("/") || (t.pathname += "/"), t;
}
function v4(e, t) {
  const i = e[u4];
  return i === void 0 || i.trim() === "" ? nl.join(t, ZS) : nl.resolve(i);
}
function _4(e) {
  const t = e === void 0 ? NaN : Number(e);
  if (!(!Number.isFinite(t) || t <= 0)) return Math.max(d4, Math.floor(t));
}
function y4(e, t, i) {
  if (t.applicationName === "cursor-alpha") return "stable";
  try {
    return KS(e, t);
  } catch (r) {
    return i.warn(`${l4} could not read the release track, following stable: ${r instanceof Error ? r.message : String(r)}`), "stable";
  }
}
function w4(e) {
  const {
    env: t,
    isBuilt: i
  } = e;
  if (t[ol] === "0") return {
    kind: "off",
    level: "info",
    reason: `disabled by ${ol}=0`
  };
  const r = t[zs]?.trim() ? t[zs] : void 0,
    s = e.productCdnUrl?.trim() ? e.productCdnUrl : void 0,
    n = n4(e);
  if (r === void 0 && s !== void 0 && s4(n) === "other") return {
    kind: "off",
    level: "trace",
    reason: `${zs} unset, and agentHarnessCdnUrl serves the ${sl.join(", ")} release tracks only (this build follows ${n})`
  };
  const o = r ?? s;
  if (o === void 0) return {
    kind: "off",
    level: "trace",
    reason: `no agent harness CDN configured (${zs} unset, no agentHarnessCdnUrl in product.json)`
  };
  const a = r === void 0 ? "agentHarnessCdnUrl" : zs;
  let c;
  try {
    c = m4(o);
  } catch (h) {
    return {
      kind: "off",
      level: "warn",
      reason: h instanceof Error ? h.message : String(h)
    };
  }
  if (i && c.protocol !== "https:") return {
    kind: "off",
    level: "warn",
    reason: `${a}=${o} is ${c.protocol} \u2014 a built product polls an https: agent harness CDN or nothing (file: and directory CDNs are development-only)`
  };
  const l = t[jp] ?? n;
  return {
    kind: "on",
    rootDir: v4(t, e.userDataPath),
    baseUrl: c,
    pointerUrl: new URL(r4(l), c),
    channel: l,
    channelFrom: t[jp] === void 0 ? "release-track" : "env",
    pollIntervalMs: _4(t[h4]),
    initialDelayMs: f4,
    enabledOverride: t[ol] === "1"
  };
}
g(), g();
import "crypto";
import * as Xp from "fs";
import "path";
import { fileURLToPath as S4 } from "url";
g(), g();
var E4 = "module_publish_version",
  b4 = ["module_sequence"];
g(), g();
import "crypto";
import "fs";
import "path";
var WP = 30 * 6e4;
g();
import "crypto";
import "fs";
import "path";
var I4 = "manifest.sig",
  x4 = {
    bytes: 16 * 1024,
    signatures: 8,
    keyId: 64,
    algorithm: 64,
    signature: 256
  },
  qP = `${I4} is more than ${x4.bytes} bytes`;
g();
import "fs";
import "os";
import "path";
var Lo = 3600 * 1e3,
  jP = [[Lo, "lt_1h"], [6 * Lo, "lt_6h"], [24 * Lo, "lt_1d"], [168 * Lo, "lt_7d"]],
  Yp = String.raw`(?:[A-Za-z]:[\\/]|[\\/]|~[\\/])`,
  XP = new RegExp(String.raw`(['"])${Yp}[^'"]*\1`, "g"),
  YP = new RegExp(String.raw`(?<=^|[\s(=,])${Yp}[^\s'"]*`, "g"),
  JP = 3600 * 1e3,
  QP = new RegExp(`^(${e4}|${t4})\\.\\d+\\.[0-9a-z]+$`),
  ZP = 1024 * 1024 * 1024,
  P4 = async (e, {
    maxBytes: t
  }) => {
    if (e.protocol !== "file:") throw new Error(`${e.href}: only file: URLs are served from disk`);
    const i = S4(e),
      {
        size: r
      } = await Xp.promises.stat(i);
    if (r > t) throw new Error(`${e.href}: ${r} bytes, more than the ${t} accepted`);
    return Xp.promises.readFile(i);
  },
  R4 = 30 * 1e3,
  Jp = 8 * 1024;
function k4({
  maxBytes: e,
  requestIdleTimeoutMs: t
}) {
  return t + e * 1e3 / Jp;
}
function T4(e, t) {
  return async (i, {
    maxBytes: r,
    requestIdleTimeoutMs: s = R4
  }) => {
    if (i.protocol === "file:") return P4(i, {
      maxBytes: r
    });
    const n = new ge(),
      o = n.add(new Mt(t)),
      a = n.add(new Uf()),
      c = n.add(new Uf());
    let l;
    const h = m => {
        l ??= new Error(`${i.href}: ${m}`), o.cancel();
      },
      d = () => a.cancelAndSet(() => h(`no data for ${s / 1e3}s`), s),
      f = k4({
        maxBytes: r,
        requestIdleTimeoutMs: s
      });
    let p = 0;
    try {
      d(), c.cancelAndSet(() => h(`${p} of at most ${r} bytes in ${Math.round(f / 1e3)}s, under ${Jp / 1024} KiB/s`), f);
      const m = await vc(e.request({
        type: "GET",
        url: i.href,
        followRedirects: 0,
        disableCache: !0
      }, o.token), o.token);
      if (d(), !tl(m)) throw new Error(`HTTP ${m.res.statusCode}`);
      const v = Number(m.res.headers["content-length"]);
      if (v > r) throw new Error(`content-length ${v}, more than the ${r} bytes accepted`);
      return await vc(new Promise((w, S) => {
        const x = [];
        xs(m.stream, {
          onData: k => {
            if (p += k.byteLength, p > r) {
              h(`more than the ${r} bytes accepted`);
              return;
            }
            x.push(k), d();
          },
          onError: S,
          onEnd: () => w(F.concat(x).buffer)
        }, o.token);
      }), o.token);
    } catch (m) {
      throw o.cancel(), l ?? new Error(`${i.href}: ${m instanceof Error ? m.message : String(m)}`);
    } finally {
      n.dispose();
    }
  };
}
function A4(e, t, i = process.env) {
  const r = D4(e, i),
    s = e.get(Br);
  t.registerChannel(QS, {
    listen(n, o) {
      throw new Error(`Invalid listen: ${o}`);
    },
    async call(n, o, a, c = we.None) {
      if (o === "source") return r;
      if (o !== "fetch" || !Array.isArray(a) || typeof a[0] != "string" || typeof a[1] != "number" || a[1] > o4.fileBytes) throw new Error(`Invalid call: ${o}`);
      const l = new URL(a[0]);
      if (r === void 0 || !l.href.startsWith(r.baseUrl)) throw new Error(`${l.href}: not under the agent harness CDN this client follows`);
      return F.wrap(await T4(s, c)(l, {
        maxBytes: a[1],
        requestIdleTimeoutMs: g4("requestIdleTimeoutMs", a[2])
      }));
    }
  });
}
function D4(e, t) {
  const i = e.get(ut),
    r = i.getValue(Kp),
    s = i.getValue("update.mode");
  if (!JS({
    updateMode: r,
    clientUpdateMode: s
  })) return;
  const n = e.get(vt),
    o = e.get(be),
    a = w4({
      env: t,
      isBuilt: n.isBuilt,
      userDataPath: n.userDataPath,
      releaseTrack: y4(i, o, e.get(se)),
      productCdnUrl: o.agentHarnessCdnUrl
    });
  return a.kind === "on" ? {
    baseUrl: a.baseUrl.href,
    channel: a.channel
  } : void 0;
}
g();
var Qp = K("checksumService");
g();
import { createHash as C4 } from "crypto";
g();
var ze = K("fileService");
function qr(e) {
  return e.create === !0;
}
var Ct = (e => (e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink", e))(Ct || {}),
  Ks = (e => (e[e.Readonly = 1] = "Readonly", e[e.Locked = 2] = "Locked", e))(Ks || {});
function Wt(e) {
  return !!(e.capabilities & 2);
}
function al(e) {
  return !!(e.capabilities & 262144) && typeof e.readdirWithMetadata == "function";
}
var L4 = 4,
  cl = 2 * L4;
function ll(e) {
  return !!(e.capabilities & 8);
}
function Zp(e) {
  return !!(e.capabilities & 131072);
}
function zi(e) {
  return !!(e.capabilities & 4);
}
function ul(e) {
  return !!(e.capabilities & 16);
}
function hl(e) {
  return Wt(e) ? !!(e.capabilities & 16384) : !1;
}
function eg(e) {
  return Wt(e) ? !!(e.capabilities & 32768) : !1;
}
function O4(e) {
  return !!(e.capabilities & 65536);
}
var Ge = (e => (e.FileExists = "EntryExists", e.FileNotFound = "EntryNotFound", e.FileNotADirectory = "EntryNotADirectory", e.FileIsADirectory = "EntryIsADirectory", e.FileExceedsStorageQuota = "EntryExceedsStorageQuota", e.FileTooLarge = "EntryTooLarge", e.FileWriteLocked = "EntryWriteLocked", e.NoPermissions = "NoPermissions", e.Unavailable = "Unavailable", e.Unknown = "Unknown", e))(Ge || {}),
  dl = class Vv extends Error {
    constructor(t, i) {
      super(t), this.code = i;
    }
    static create(t, i) {
      const r = new Vv(t.toString(), i);
      return N4(r, i), r;
    }
  };
function Jt(e, t) {
  return dl.create(e, t);
}
function pr(e) {
  return e || Jt(y(2023, null), "Unknown");
}
function N4(e, t) {
  return e.name = t ? `${t} (FileSystemError)` : "FileSystemError", e;
}
function Oo(e) {
  if (!e) return "Unknown";
  if (e instanceof dl) return e.code;
  const t = /^(.+) \(FileSystemError\)$/.exec(e.name);
  if (!t) return "Unknown";
  switch (t[1]) {
    case "EntryExists":
      return "EntryExists";
    case "EntryIsADirectory":
      return "EntryIsADirectory";
    case "EntryNotADirectory":
      return "EntryNotADirectory";
    case "EntryNotFound":
      return "EntryNotFound";
    case "EntryTooLarge":
      return "EntryTooLarge";
    case "EntryWriteLocked":
      return "EntryWriteLocked";
    case "NoPermissions":
      return "NoPermissions";
    case "Unavailable":
      return "Unavailable";
  }
  return "Unknown";
}
function Xe(e) {
  if (e instanceof _t) return e.fileOperationResult;
  if (ii(e)) return 11;
  switch (Oo(e)) {
    case "EntryNotFound":
      return 1;
    case "EntryIsADirectory":
      return 0;
    case "EntryNotADirectory":
      return 9;
    case "EntryWriteLocked":
      return 5;
    case "NoPermissions":
      return 6;
    case "EntryExists":
      return 4;
    case "EntryTooLarge":
      return 7;
    default:
      return 10;
  }
}