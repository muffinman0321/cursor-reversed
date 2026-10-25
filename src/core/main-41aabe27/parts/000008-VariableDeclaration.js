var Qr,
  ip,
  ap,
  op,
  cp,
  lp,
  dp,
  Xl,
  Ya,
  up,
  T3,
  d0,
  u0,
  fa,
  Ni,
  m0,
  mp,
  _a = g({
    "configurationRegistry.js"() {
      "use strict";

      p(), $n(), re(), tt(), Le(), ot(), X3e(), ci(), j(), Qr = {
        Configuration: "base.contributions.configuration"
      }, ip = {
        properties: {},
        patternProperties: {}
      }, ap = {
        properties: {},
        patternProperties: {}
      }, op = {
        properties: {},
        patternProperties: {}
      }, cp = {
        properties: {},
        patternProperties: {}
      }, lp = {
        properties: {},
        patternProperties: {}
      }, dp = {
        properties: {},
        patternProperties: {}
      }, Xl = {
        properties: {},
        patternProperties: {}
      }, Ya = "vscode://schemas/settings/resourceLanguage", up = hr.as(l0.JSONContribution), T3 = class extends Y {
        constructor() {
          super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new N()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new N()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
            id: "defaultOverrides",
            title: E(1807, null),
            properties: {}
          }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
            properties: {},
            patternProperties: {},
            additionalProperties: !0,
            allowTrailingCommas: !0,
            allowComments: !0
          }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, up.registerSchema(Ya, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
        }
        registerConfiguration(e, t = !0) {
          return this.registerConfigurations([e], t), e;
        }
        registerConfigurations(e, t = !0) {
          const n = new Set();
          this.doRegisterConfigurations(e, t, n), up.registerSchema(Ya, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n
          });
        }
        deregisterConfigurations(e) {
          const t = new Set();
          this.doDeregisterConfigurations(e, t), up.registerSchema(Ya, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: t
          });
        }
        updateConfigurations({
          add: e,
          remove: t
        }) {
          const n = new Set();
          this.doDeregisterConfigurations(t, n), this.doRegisterConfigurations(e, !1, n), up.registerSchema(Ya, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n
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
          const n = [];
          for (const {
            overrides: r,
            source: s
          } of e) for (const i in r) {
            t.add(i);
            const a = this.configurationDefaultsOverrides.get(i) ?? this.configurationDefaultsOverrides.set(i, {
                configurationDefaultOverrides: []
              }).get(i),
              o = r[i];
            if (a.configurationDefaultOverrides.push({
              value: o,
              source: s
            }), Ni.test(i)) {
              const l = this.mergeDefaultConfigurationsForOverrideIdentifier(i, o, s, a.configurationDefaultOverrideValue);
              if (!l) continue;
              a.configurationDefaultOverrideValue = l, this.updateDefaultOverrideProperty(i, l, s), n.push(...sp(i));
            } else {
              const l = this.mergeDefaultConfigurationsForConfigurationProperty(i, o, s, a.configurationDefaultOverrideValue);
              if (!l) continue;
              a.configurationDefaultOverrideValue = l;
              const d = this.configurationProperties[i];
              d && (this.updatePropertyDefaultValue(i, d), this.updateSchema(i, d));
            }
          }
          this.doRegisterOverrideIdentifiers(n);
        }
        deregisterDefaultConfigurations(e) {
          const t = new Set();
          this.doDeregisterDefaultConfigurations(e, t), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: t,
            defaultsOverrides: !0
          });
        }
        doDeregisterDefaultConfigurations(e, t) {
          for (const n of e) {
            const r = this.registeredConfigurationDefaults.indexOf(n);
            r !== -1 && this.registeredConfigurationDefaults.splice(r, 1);
          }
          for (const {
            overrides: n,
            source: r
          } of e) for (const s in n) {
            const i = this.configurationDefaultsOverrides.get(s);
            if (!i) continue;
            const a = i.configurationDefaultOverrides.findIndex(o => r ? o.source?.id === r.id : o.value === n[s]);
            if (a !== -1) {
              if (i.configurationDefaultOverrides.splice(a, 1), i.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(s), Ni.test(s)) {
                let o;
                for (const l of i.configurationDefaultOverrides) o = this.mergeDefaultConfigurationsForOverrideIdentifier(s, l.value, l.source, o);
                o && !sF(o.value) ? (i.configurationDefaultOverrideValue = o, this.updateDefaultOverrideProperty(s, o, r)) : (this.configurationDefaultsOverrides.delete(s), delete this.configurationProperties[s], delete this.defaultLanguageConfigurationOverridesNode.properties[s]);
              } else {
                let o;
                for (const d of i.configurationDefaultOverrides) o = this.mergeDefaultConfigurationsForConfigurationProperty(s, d.value, d.source, o);
                i.configurationDefaultOverrideValue = o;
                const l = this.configurationProperties[s];
                l && (this.updatePropertyDefaultValue(s, l), this.updateSchema(s, l));
              }
              t.add(s);
            }
          }
          this.updateOverridePropertyPatternKey();
        }
        updateDefaultOverrideProperty(e, t, n) {
          const r = {
            type: "object",
            default: t.value,
            description: E(1808, null, K3e(e)),
            $ref: Ya,
            defaultDefaultValue: t.value,
            source: n,
            defaultValueSource: n
          };
          this.configurationProperties[e] = r, this.defaultLanguageConfigurationOverridesNode.properties[e] = r;
        }
        mergeDefaultConfigurationsForOverrideIdentifier(e, t, n, r) {
          const s = r?.value || {},
            i = r?.source ?? new Map();
          if (!(i instanceof Map)) {
            console.error("objectConfigurationSources is not a Map");
            return;
          }
          for (const a of Object.keys(t)) {
            const o = t[a];
            if (Un(o) && (pa(s[a]) || Un(s[a]))) {
              if (s[a] = {
                ...(s[a] ?? {}),
                ...o
              }, n) for (const d in o) i.set(`${a}.${d}`, n);
            } else s[a] = o, n ? i.set(a, n) : i.delete(a);
          }
          return {
            value: s,
            source: i
          };
        }
        mergeDefaultConfigurationsForConfigurationProperty(e, t, n, r) {
          const s = this.configurationProperties[e],
            i = r?.value ?? s?.defaultDefaultValue;
          let a = n;
          if (Un(t) && (s !== void 0 && s.type === "object" || s === void 0 && (pa(i) || Un(i)))) {
            if (a = r?.source ?? new Map(), !(a instanceof Map)) {
              console.error("defaultValueSource is not a Map");
              return;
            }
            for (const l in t) n && a.set(`${e}.${l}`, n);
            t = {
              ...(Un(i) ? i : {}),
              ...t
            };
          }
          return {
            value: t,
            source: a
          };
        }
        deltaConfiguration(e) {
          let t = !1;
          const n = new Set();
          e.removedDefaults && (this.doDeregisterDefaultConfigurations(e.removedDefaults, n), t = !0), e.addedDefaults && (this.doRegisterDefaultConfigurations(e.addedDefaults, n), t = !0), e.removedConfigurations && this.doDeregisterConfigurations(e.removedConfigurations, n), e.addedConfigurations && this.doRegisterConfigurations(e.addedConfigurations, !1, n), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n,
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
        doRegisterConfigurations(e, t, n) {
          e.forEach(r => {
            this.validateAndRegisterProperties(r, t, r.extensionInfo, r.restrictedProperties, void 0, n), this.configurationContributors.push(r), this.registerJSONConfiguration(r);
          });
        }
        doDeregisterConfigurations(e, t) {
          const n = r => {
            if (r.properties) for (const s in r.properties) {
              t.add(s);
              const i = this.configurationProperties[s];
              i?.policy?.name && this.policyConfigurations.delete(i.policy.name), delete this.configurationProperties[s], this.removeFromSchema(s, r.properties[s]);
            }
            r.allOf?.forEach(s => n(s));
          };
          for (const r of e) {
            n(r);
            const s = this.configurationContributors.indexOf(r);
            s !== -1 && this.configurationContributors.splice(s, 1);
          }
        }
        validateAndRegisterProperties(e, t = !0, n, r, s = 4, i) {
          s = yr(e.scope) ? s : e.scope;
          const a = e.properties;
          if (a) for (const l in a) {
            const d = a[l];
            if (t && t6e(l, d)) {
              delete a[l];
              continue;
            }
            d.source = n, d.defaultDefaultValue = a[l].default, this.updatePropertyDefaultValue(l, d), Ni.test(l) ? d.scope = void 0 : (d.scope = yr(d.scope) ? s : d.scope, d.restricted = yr(d.restricted) ? !!r?.includes(l) : d.restricted);
            const u = a[l].hasOwnProperty("included") && !a[l].included,
              m = a[l].policy?.name;
            u ? (this.excludedConfigurationProperties[l] = a[l], m && (this.policyConfigurations.set(m, l), i.add(l)), delete a[l]) : (i.add(l), m && this.policyConfigurations.set(m, l), this.configurationProperties[l] = a[l], !a[l].deprecationMessage && a[l].markdownDeprecationMessage && (a[l].deprecationMessage = a[l].markdownDeprecationMessage));
          }
          const o = e.allOf;
          if (o) for (const l of o) this.validateAndRegisterProperties(l, t, n, r, s, i);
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
          for (const [t, n] of this.configurationDefaultsOverrides) n.configurationDefaultOverrideValue && e.set(t, n.configurationDefaultOverrideValue);
          return e;
        }
        registerJSONConfiguration(e) {
          const t = n => {
            const r = n.properties;
            if (r) for (const i in r) this.updateSchema(i, r[i]);
            n.allOf?.forEach(t);
          };
          t(e);
        }
        updateSchema(e, t) {
          switch (ip.properties[e] = t, t.scope) {
            case 1:
              ap.properties[e] = t;
              break;
            case 2:
              cp.properties[e] = t;
              break;
            case 3:
              op.properties[e] = t;
              break;
            case 7:
              lp.properties[e] = t;
              break;
            case 4:
              dp.properties[e] = t;
              break;
            case 5:
              Xl.properties[e] = t;
              break;
            case 6:
              Xl.properties[e] = t, this.resourceLanguageSettingsSchema.properties[e] = t;
              break;
          }
        }
        removeFromSchema(e, t) {
          switch (delete ip.properties[e], t.scope) {
            case 1:
              delete ap.properties[e];
              break;
            case 2:
              delete cp.properties[e];
              break;
            case 3:
              delete op.properties[e];
              break;
            case 7:
              delete lp.properties[e];
              break;
            case 4:
              delete dp.properties[e];
              break;
            case 5:
            case 6:
              delete Xl.properties[e], delete this.resourceLanguageSettingsSchema.properties[e];
              break;
          }
        }
        updateOverridePropertyPatternKey() {
          for (const e of this.overrideIdentifiers.values()) {
            const t = `[${e}]`,
              n = {
                type: "object",
                description: E(1809, null),
                errorMessage: E(1810, null),
                $ref: Ya
              };
            this.updatePropertyDefaultValue(t, n), ip.properties[t] = n, ap.properties[t] = n, op.properties[t] = n, cp.properties[t] = n, lp.properties[t] = n, dp.properties[t] = n, Xl.properties[t] = n;
          }
        }
        registerOverridePropertyPatternKey() {
          const e = {
            type: "object",
            description: E(1811, null),
            errorMessage: E(1812, null),
            $ref: Ya
          };
          ip.patternProperties[fa] = e, ap.patternProperties[fa] = e, op.patternProperties[fa] = e, cp.patternProperties[fa] = e, lp.patternProperties[fa] = e, dp.patternProperties[fa] = e, Xl.patternProperties[fa] = e, this._onDidSchemaChange.fire();
        }
        updatePropertyDefaultValue(e, t) {
          const n = this.configurationDefaultsOverrides.get(e)?.configurationDefaultOverrideValue;
          let r, s;
          n && (!t.disallowConfigurationDefault || !n.source) && (r = n.value, s = n.source), pa(r) && (r = t.defaultDefaultValue, s = void 0), pa(r) && (r = e6e(t.type)), t.default = r, t.defaultValueSource = s;
        }
      }, d0 = "\\[([^\\]]+)\\]", u0 = new RegExp(d0, "g"), fa = `^(${d0})+$`, Ni = new RegExp(fa), m0 = "glob:", mp = new T3(), hr.add(Qr.Configuration, mp);
    }
  }),
  Zr,
  ST,
  Qn,
  Ja = g({
    "product.js"() {
      "use strict";

      if (p(), Ii(), ST = globalThis.vscode, typeof ST < "u" && typeof ST.context < "u") {
        const e = ST.context.configuration();
        if (e) Zr = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
      } else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
        if (Zr = globalThis._VSCODE_PRODUCT_JSON, Ms.VSCODE_DEV, Ms.VSCODE_DEV_ONBOARDING && Object.assign(Zr, {
          nameShort: `${Zr.nameShort} Onboarding`,
          nameLong: `${Zr.nameLong} Onboarding`,
          dataFolderName: `${Zr.dataFolderName}-onboarding`,
          serverDataFolderName: Zr.serverDataFolderName ? `${Zr.serverDataFolderName}-onboarding` : void 0
        }), !Zr.version) {
          const e = globalThis._VSCODE_PACKAGE_JSON;
          Object.assign(Zr, {
            version: e.version
          });
        }
      } else Zr = {}, Object.keys(Zr).length === 0 && Object.assign(Zr, {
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
      Qn = Zr;
    }
  });
function k3(e) {
  for (const t of S3) if (e === t) return !0;
  return !1;
}
function n6e(e) {
  const t = e.getValue(wT);
  return k3(t) ? t : "stable";
}
function r6e(e = Qn) {
  return e.honorManagedReleaseTrackOverride === !0;
}
function s6e(e, t = Qn) {
  if (!r6e(t)) return;
  const n = e.getValue(ET);
  return k3(n) ? n : void 0;
}
function yT(e, t = Qn) {
  return s6e(e, t) ?? n6e(e);
}
var wT,
  ET,
  S3,
  pp = g({
    "updateReleaseTrack.js"() {
      "use strict";

      p(), Ja(), wT = "update.releaseTrack", ET = "update.releaseTrackOverride", S3 = ["stable", "prerelease", "dev", "dogfood", "candidate"];
    }
  }),
  y3,
  i6e = g({
    "update.config.contribution.js"() {
      "use strict";

      p(), oe(), Le(), _a(), ci(), pp(), y3 = hr.as(Qr.Configuration), y3.registerConfiguration({
        id: "update",
        order: 15,
        title: E(2610, null),
        type: "object",
        properties: {
          "update.mode": {
            type: "string",
            enum: ["none", "manual", "start", "default", "silentlyApplyOnQuit"],
            default: "default",
            scope: 1,
            markdownDescription: E(2611, null),
            tags: ["usesOnlineServices"],
            description: E(2612, null),
            enumDescriptions: [E(2613, null), E(2614, null), E(2615, null), E(2616, null), E(2617, null)],
            policy: {
              name: "UpdateMode",
              minimumVersion: "1.67"
            }
          },
          "update.channel": {
            type: "string",
            default: "default",
            scope: 1,
            description: E(2618, null),
            deprecationMessage: E(2619, null, "update.mode")
          },
          "update.enableWindowsBackgroundUpdates": {
            type: "boolean",
            default: !0,
            scope: 1,
            title: E(2620, null),
            description: E(2621, null),
            included: ee && !ni
          },
          [wT]: {
            type: "string",
            default: "stable",
            scope: 1,
            description: E(2622, null)
          },
          [ET]: {
            type: "string",
            default: "",
            scope: 1,
            description: E(2623, null)
          }
        }
      });
    }
  });
function a6e(e) {
  return w3.some(t => t === e);
}
function o6e({
  updateMode: e,
  clientUpdateMode: t
}) {
  const n = a6e(e) ? e : "default";
  return n === "on" ? !0 : n === "none" ? !1 : t !== "none";
}
var hp,
  w3,
  E3 = g({
    "agentHostUpdate.config.contribution.js"() {
      "use strict";

      p(), Le(), _a(), ci(), hp = "cursor.agentHost.updateMode", w3 = ["default", "on", "none"], hr.as(Qr.Configuration).registerConfiguration({
        id: "agentHost",
        title: E(1797, null),
        type: "object",
        properties: {
          [hp]: {
            type: "string",
            enum: ["default", "on", "none"],
            default: "default",
            scope: 1,
            tags: ["usesOnlineServices"],
            description: E(1798, null),
            enumDescriptions: [E(1799, null), E(1800, null), E(1801, null)],
            policy: {
              name: "AgentHostUpdateMode",
              minimumVersion: "1.99"
            }
          }
        }
      });
    }
  });
function Xa(e) {
  return e === 47 || e === 92;
}
function Ql(e) {
  return e.replace(/[\\/]/g, Ue.sep);
}
function c6e(e) {
  return e.indexOf("/") === -1 && (e = Ql(e)), /^[a-zA-Z]:(\/|$)/.test(e) && (e = "/" + e), e;
}
function b3(e, t = Ue.sep) {
  if (!e) return "";
  const n = e.length,
    r = e.charCodeAt(0);
  if (Xa(r)) {
    if (Xa(e.charCodeAt(1)) && !Xa(e.charCodeAt(2))) {
      let i = 3;
      const a = i;
      for (; i < n && !Xa(e.charCodeAt(i)); i++);
      if (a !== i && !Xa(e.charCodeAt(i + 1))) {
        for (i += 1; i < n; i++) if (Xa(e.charCodeAt(i))) return e.slice(0, i + 1).replace(/[\\/]/g, t);
      }
    }
    return t;
  } else if (p0(r) && e.charCodeAt(1) === 58) return Xa(e.charCodeAt(2)) ? e.slice(0, 2) + t : e.slice(0, 2);
  let s = e.indexOf("://");
  if (s !== -1) {
    for (s += 3; s < n; s++) if (Xa(e.charCodeAt(s))) return e.slice(0, s + 1);
  }
  return "";
}
function l6e(e) {
  if (!ee || !e || e.length < 5) return !1;
  let t = e.charCodeAt(0);
  if (t !== 92 || (t = e.charCodeAt(1), t !== 92)) return !1;
  let n = 2;
  const r = n;
  for (; n < e.length && (t = e.charCodeAt(n), t !== 92); n++);
  return !(r === n || (t = e.charCodeAt(n + 1), isNaN(t) || t === 92));
}
function d6e(e, t = ee) {
  const n = t ? C3 : I3;
  return !(!e || e.length === 0 || /^\s+$/.test(e) || (n.lastIndex = 0, n.test(e)) || t && A3.test(e) || e === "." || e === ".." || t && e[e.length - 1] === "." || t && e.length !== e.trim().length || e.length > 255);
}
function gp(e, t, n) {
  const r = e === t;
  return !n || r ? r : !e || !t ? !1 : Pi(e, t);
}
function u6e(e, t, n) {
  return n === 0 ? !0 : e.charCodeAt(0) !== t.charCodeAt(0) ? !1 : n === 1 ? !0 : e.charCodeAt(n - 1) !== t.charCodeAt(n - 1) ? !1 : e.startsWith(t);
}
function m6e(e, t, n) {
  for (let r = 0; r < n; r++) {
    let s = e.charCodeAt(r),
      i = t.charCodeAt(r);
    if (s !== i) {
      if (s >= 128 || i >= 128) return ac(e, t, r, n, r, n) === 0;
      if (s >= 97 && s <= 122 && (s -= 32), i >= 97 && i <= 122 && (i -= 32), s !== i) return !1;
    }
  }
  return !0;
}
function Di(e, t, n, r = Fn) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const s = e.length,
    i = t.length;
  if (i > s) return !1;
  const a = r.charCodeAt(0),
    o = t.charCodeAt(i - 1) === a;
  if (i < s && !o && e.charCodeAt(i) !== a) return !1;
  if (n) {
    if (!m6e(e, t, i)) return !1;
  } else if (!u6e(e, t, i)) return !1;
  return i === s || o ? !0 : e.charCodeAt(i) === a;
}
function p0(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function h0(e, t) {
  return ee && e.endsWith(":") && (e += Fn), Xm(e) || (e = L(t, e)), e = ln(e), g0(e);
}
function g0(e) {
  return ee ? (e = ic(e, Fn), e.endsWith(":") && (e += Fn)) : (e = ic(e, Fn), e || (e = Fn)), e;
}
function p6e(e) {
  const t = ln(e);
  return ee ? e.length > 3 ? !1 : R3(t) && (e.length === 2 || t.charCodeAt(2) === 92) : t === Ue.sep;
}
function R3(e, t = ee) {
  return t ? p0(e.charCodeAt(0)) && e.charCodeAt(1) === 58 : !1;
}
function bT(e) {
  const t = e.split(":");
  let n, r, s;
  for (const i of t) {
    const a = Number(i);
    aT(a) ? r === void 0 ? r = a : s === void 0 && (s = a) : n = n ? [n, i].join(":") : i;
  }
  if (!n) throw new Error("Format for `--goto` should be: `FILE:LINE(:COLUMN)`");
  return {
    path: n,
    line: r !== void 0 ? r : void 0,
    column: s !== void 0 ? s : r !== void 0 ? 1 : void 0
  };
}
function lc(e, t, n = 8) {
  let r = "";
  for (let i = 0; i < n; i++) {
    let a;
    i === 0 && ee && !t && (n === 3 || n === 4) ? a = P3 : a = M3, r += a.charAt(Math.floor(Math.random() * a.length));
  }
  let s;
  return t ? s = `${t}-${r}` : s = r, e ? L(e, s) : s;
}
var C3,
  I3,
  A3,
  M3,
  P3,
  Er = g({
    "extpath.js"() {
      "use strict";

      p(), be(), oe(), Hn(), tt(), C3 = /[\\/:\*\?"<>\|]/g, I3 = /[/]/g, A3 = /^(con|prn|aux|clock\$|nul|lpt[0-9]|com[0-9])(\.(.*?))?$/i, M3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", P3 = "BDEFGHIJKMOQRSTUVWXYZbdefghijkmoqrstuvwxyz0123456789";
    }
  });
function ms(e) {
  return vT(e, !0);
}
var fp,
  rt,
  yt,
  f0,
  _0,
  v0,
  h6e,
  g6e,
  Oi,
  N3,
  D3,
  De,
  T0,
  f6e,
  _6e,
  O3,
  Wr,
  k0,
  L3,
  v6e,
  U3,
  Ft = g({
    "resources.js"() {
      "use strict";

      p(), Er(), $e(), be(), oe(), Hn(), Se(), fp = class {
        constructor(e) {
          this._ignorePathCasing = e;
        }
        compare(e, t, n = !1) {
          return e === t ? 0 : KR(this.getComparisonKey(e, n), this.getComparisonKey(t, n));
        }
        isEqual(e, t, n = !1) {
          return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, n) === this.getComparisonKey(t, n);
        }
        getComparisonKey(e, t = !1) {
          return e.with({
            path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
            fragment: t ? null : void 0
          }).toString();
        }
        ignorePathCasing(e) {
          return this._ignorePathCasing(e);
        }
        isEqualOrParent(e, t, n = !1) {
          if (e.scheme === t.scheme) {
            if (e.scheme === $.file) return Di(ms(e), ms(t), this._ignorePathCasing(e)) && e.query === t.query && (n || e.fragment === t.fragment);
            if (Wr(e.authority, t.authority)) return Di(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (n || e.fragment === t.fragment);
          }
          return !1;
        }
        joinPath(e, ...t) {
          return F.joinPath(e, ...t);
        }
        basenameOrAuthority(e) {
          return Oi(e) || e.authority;
        }
        basename(e) {
          return Ue.basename(e.path);
        }
        extname(e) {
          return Ue.extname(e.path);
        }
        dirname(e) {
          if (e.path.length === 0) return e;
          let t;
          return e.scheme === $.file ? t = F.file(it(ms(e))).path : (t = Ue.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
            path: t
          });
        }
        normalizePath(e) {
          if (!e.path.length) return e;
          let t;
          return e.scheme === $.file ? t = F.file(ln(ms(e))).path : t = Ue.normalize(e.path), e.with({
            path: t
          });
        }
        relativePath(e, t) {
          if (e.scheme !== t.scheme || !Wr(e.authority, t.authority)) return;
          if (e.scheme === $.file) {
            const s = MF(ms(e), ms(t));
            return ee ? Ql(s) : s;
          }
          let n = e.path || "/";
          const r = t.path || "/";
          if (this._ignorePathCasing(e)) {
            let s = 0;
            for (const i = Math.min(n.length, r.length); s < i && !(n.charCodeAt(s) !== r.charCodeAt(s) && n.charAt(s).toLowerCase() !== r.charAt(s).toLowerCase()); s++);
            n = r.substr(0, s) + n.substr(s);
          }
          return Ue.relative(n, r);
        }
        resolvePath(e, t) {
          if (e.scheme === $.file) {
            const n = F.file(xn(ms(e), t));
            return e.with({
              authority: n.authority,
              path: n.path
            });
          }
          return t = c6e(t), e.with({
            path: Ue.resolve(e.path, t)
          });
        }
        isAbsolutePath(e) {
          return !!e.path && e.path[0] === "/";
        }
        isEqualAuthority(e, t) {
          return e === t || e !== void 0 && t !== void 0 && Pi(e, t);
        }
        hasTrailingPathSeparator(e, t = Fn) {
          if (e.scheme === $.file) {
            const n = ms(e);
            return n.length > b3(n).length && n[n.length - 1] === t;
          } else {
            const n = e.path;
            return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
          }
        }
        removeTrailingPathSeparator(e, t = Fn) {
          return k0(e, t) ? e.with({
            path: e.path.substr(0, e.path.length - 1)
          }) : e;
        }
        addTrailingPathSeparator(e, t = Fn) {
          let n = !1;
          if (e.scheme === $.file) {
            const r = ms(e);
            n = r !== void 0 && r.length === b3(r).length && r[r.length - 1] === t;
          } else {
            t = "/";
            const r = e.path;
            n = r.length === 1 && r.charCodeAt(r.length - 1) === 47;
          }
          return !n && !k0(e, t) ? e.with({
            path: e.path + "/"
          }) : e;
        }
      }, rt = new fp(() => !1), yt = new fp(e => e.scheme === $.file ? !Be : !0), f0 = new fp(e => !0), _0 = rt.isEqual.bind(rt), v0 = rt.isEqualOrParent.bind(rt), h6e = rt.getComparisonKey.bind(rt), g6e = rt.basenameOrAuthority.bind(rt), Oi = rt.basename.bind(rt), N3 = rt.extname.bind(rt), D3 = rt.dirname.bind(rt), De = rt.joinPath.bind(rt), T0 = rt.normalizePath.bind(rt), f6e = rt.relativePath.bind(rt), _6e = rt.resolvePath.bind(rt), O3 = rt.isAbsolutePath.bind(rt), Wr = rt.isEqualAuthority.bind(rt), k0 = rt.hasTrailingPathSeparator.bind(rt), L3 = rt.removeTrailingPathSeparator.bind(rt), v6e = rt.addTrailingPathSeparator.bind(rt), (e => {
        e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
        function t(n) {
          const r = new Map();
          n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(a => {
            const [o, l] = a.split(":");
            o && l && r.set(o, l);
          });
          const i = n.path.substring(0, n.path.indexOf(";"));
          return i && r.set(e.META_DATA_MIME, i), r;
        }
        e.parseMetaData = t;
      })(U3 || (U3 = {}));
    }
  }),
  x3,
  T6e = g({
    "symbols.js"() {
      "use strict";

      p(), x3 = Symbol("MicrotaskDelay");
    }
  });
function F3(e) {
  return !!e && typeof e.then == "function";
}
function Zl(e) {
  const t = new pr(),
    n = e(t.token);
  let r = !1;
  const s = new Promise((i, a) => {
    const o = t.token.onCancellationRequested(() => {
      r = !0, o.dispose(), a(new ct());
    });
    Promise.resolve(n).then(l => {
      o.dispose(), t.dispose(), r ? DR(l) && l.dispose() : i(l);
    }, l => {
      o.dispose(), t.dispose(), a(l);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(i, a) {
      return s.then(i, a);
    }
    catch(i) {
      return this.then(void 0, i);
    }
    finally(i) {
      return s.finally(i);
    }
  }();
}
function W3(e, t) {
  return new Promise((n, r) => {
    const s = t.onCancellationRequested(() => {
      s.dispose(), r(new ct());
    });
    e.then(n, r).finally(() => s.dispose());
  });
}
function S0(e, t, n) {
  let r;
  const s = setTimeout(() => {
    r?.(void 0), n?.();
  }, t);
  return Promise.race([e.finally(() => clearTimeout(s)), new Promise(i => r = i)]);
}
function RT() {
  let e, t;
  return {
    promise: new Promise((r, s) => {
      e = r, t = s;
    }),
    resolve: e,
    reject: t
  };
}
function Rn(e, t) {
  return t ? new Promise((n, r) => {
    const s = setTimeout(() => {
        i.dispose(), n();
      }, e),
      i = t.onCancellationRequested(() => {
        clearTimeout(s), i.dispose(), r(new ct());
      });
  }) : Zl(n => Rn(e, n));
}
function Wn(e, t = 0, n) {
  const r = setTimeout(() => {
      e(), n && s.dispose();
    }, t),
    s = ge(() => {
      clearTimeout(r), n?.delete(s);
    });
  return n?.add(s), s;
}
function k6e(e, t = r => !!r, n = null) {
  let r = 0;
  const s = e.length,
    i = () => {
      if (r >= s) return Promise.resolve(n);
      const a = e[r++];
      return Promise.resolve(a()).then(l => t(l) ? Promise.resolve(l) : i());
    };
  return i();
}
async function S6e(e, t, n) {
  let r;
  for (let s = 0; s < n; s++) try {
    return await e();
  } catch (i) {
    r = i, await Rn(t);
  }
  throw r;
}