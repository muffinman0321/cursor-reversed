var A0e = class extends pe {
    constructor() {
      super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new w()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new w()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
    }
    registerSchema(e, n, a) {
      const r = tV(e);
      this.schemasById[r] = n, this._onDidChangeSchema.fire(e), a && a.add(de(() => {
        delete this.schemasById[r], this._onDidChangeSchema.fire(e);
      }));
    }
    registerSchemaAssociation(e, n) {
      const a = tV(e);
      return this.schemaAssociations[a] || (this.schemaAssociations[a] = []), this.schemaAssociations[a].includes(n) || (this.schemaAssociations[a].push(n), this._onDidChangeSchemaAssociations.fire()), de(() => {
        const r = this.schemaAssociations[a];
        if (r) {
          const s = r.indexOf(n);
          s !== -1 && (r.splice(s, 1), r.length === 0 && delete this.schemaAssociations[a], this._onDidChangeSchemaAssociations.fire());
        }
      });
    }
    notifySchemaChanged(e) {
      this._onDidChangeSchema.fire(e);
    }
    getSchemaContributions() {
      return {
        schemas: this.schemasById
      };
    }
    getSchemaContent(e) {
      const n = this.schemasById[e];
      return n ? C0e(n) : void 0;
    }
    hasSchemaContent(e) {
      return !!this.schemasById[e];
    }
    getSchemaAssociations() {
      return this.schemaAssociations;
    }
  },
  N0e = new A0e();
Ya.add(xS.JSONContribution, N0e);
var nu = {
    Configuration: "base.contributions.configuration"
  },
  BS = {
    properties: {},
    patternProperties: {}
  },
  FS = {
    properties: {},
    patternProperties: {}
  },
  qS = {
    properties: {},
    patternProperties: {}
  },
  HS = {
    properties: {},
    patternProperties: {}
  },
  VS = {
    properties: {},
    patternProperties: {}
  },
  WS = {
    properties: {},
    patternProperties: {}
  },
  vT = {
    properties: {},
    patternProperties: {}
  },
  Sm = "vscode://schemas/settings/resourceLanguage",
  KS = Ya.as(xS.JSONContribution),
  M0e = class extends pe {
    constructor() {
      super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new w()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new w()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
        id: "defaultOverrides",
        title: h(1807, null),
        properties: {}
      }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
        properties: {},
        patternProperties: {},
        additionalProperties: !0,
        allowTrailingCommas: !0,
        allowComments: !0
      }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, KS.registerSchema(Sm, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
    }
    registerConfiguration(e, n = !0) {
      return this.registerConfigurations([e], n), e;
    }
    registerConfigurations(e, n = !0) {
      const a = new Set();
      this.doRegisterConfigurations(e, n, a), KS.registerSchema(Sm, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: a
      });
    }
    deregisterConfigurations(e) {
      const n = new Set();
      this.doDeregisterConfigurations(e, n), KS.registerSchema(Sm, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: n
      });
    }
    updateConfigurations({
      add: e,
      remove: n
    }) {
      const a = new Set();
      this.doDeregisterConfigurations(n, a), this.doRegisterConfigurations(e, !1, a), KS.registerSchema(Sm, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: a
      });
    }
    registerDefaultConfigurations(e) {
      const n = new Set();
      this.doRegisterDefaultConfigurations(e, n), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: n,
        defaultsOverrides: !0
      });
    }
    doRegisterDefaultConfigurations(e, n) {
      this.registeredConfigurationDefaults.push(...e);
      const a = [];
      for (const {
        overrides: r,
        source: s
      } of e) for (const o in r) {
        n.add(o);
        const i = this.configurationDefaultsOverrides.get(o) ?? this.configurationDefaultsOverrides.set(o, {
            configurationDefaultOverrides: []
          }).get(o),
          l = r[o];
        if (i.configurationDefaultOverrides.push({
          value: l,
          source: s
        }), Ys.test(o)) {
          const m = this.mergeDefaultConfigurationsForOverrideIdentifier(o, l, s, i.configurationDefaultOverrideValue);
          if (!m) continue;
          i.configurationDefaultOverrideValue = m, this.updateDefaultOverrideProperty(o, m, s), a.push(...hT(o));
        } else {
          const m = this.mergeDefaultConfigurationsForConfigurationProperty(o, l, s, i.configurationDefaultOverrideValue);
          if (!m) continue;
          i.configurationDefaultOverrideValue = m;
          const d = this.configurationProperties[o];
          d && (this.updatePropertyDefaultValue(o, d), this.updateSchema(o, d));
        }
      }
      this.doRegisterOverrideIdentifiers(a);
    }
    deregisterDefaultConfigurations(e) {
      const n = new Set();
      this.doDeregisterDefaultConfigurations(e, n), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: n,
        defaultsOverrides: !0
      });
    }
    doDeregisterDefaultConfigurations(e, n) {
      for (const a of e) {
        const r = this.registeredConfigurationDefaults.indexOf(a);
        r !== -1 && this.registeredConfigurationDefaults.splice(r, 1);
      }
      for (const {
        overrides: a,
        source: r
      } of e) for (const s in a) {
        const o = this.configurationDefaultsOverrides.get(s);
        if (!o) continue;
        const i = o.configurationDefaultOverrides.findIndex(l => r ? l.source?.id === r.id : l.value === a[s]);
        if (i !== -1) {
          if (o.configurationDefaultOverrides.splice(i, 1), o.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(s), Ys.test(s)) {
            let l;
            for (const m of o.configurationDefaultOverrides) l = this.mergeDefaultConfigurationsForOverrideIdentifier(s, m.value, m.source, l);
            l && !EB(l.value) ? (o.configurationDefaultOverrideValue = l, this.updateDefaultOverrideProperty(s, l, r)) : (this.configurationDefaultsOverrides.delete(s), delete this.configurationProperties[s], delete this.defaultLanguageConfigurationOverridesNode.properties[s]);
          } else {
            let l;
            for (const d of o.configurationDefaultOverrides) l = this.mergeDefaultConfigurationsForConfigurationProperty(s, d.value, d.source, l);
            o.configurationDefaultOverrideValue = l;
            const m = this.configurationProperties[s];
            m && (this.updatePropertyDefaultValue(s, m), this.updateSchema(s, m));
          }
          n.add(s);
        }
      }
      this.updateOverridePropertyPatternKey();
    }
    updateDefaultOverrideProperty(e, n, a) {
      const r = {
        type: "object",
        default: n.value,
        description: h(1808, null, y0e(e)),
        $ref: Sm,
        defaultDefaultValue: n.value,
        source: a,
        defaultValueSource: a
      };
      this.configurationProperties[e] = r, this.defaultLanguageConfigurationOverridesNode.properties[e] = r;
    }
    mergeDefaultConfigurationsForOverrideIdentifier(e, n, a, r) {
      const s = r?.value || {},
        o = r?.source ?? new Map();
      if (!(o instanceof Map)) {
        console.error("objectConfigurationSources is not a Map");
        return;
      }
      for (const i of Object.keys(n)) {
        const l = n[i];
        if (Hn(l) && (Sp(s[i]) || Hn(s[i]))) {
          if (s[i] = {
            ...(s[i] ?? {}),
            ...l
          }, a) for (const d in l) o.set(`${i}.${d}`, a);
        } else s[i] = l, a ? o.set(i, a) : o.delete(i);
      }
      return {
        value: s,
        source: o
      };
    }
    mergeDefaultConfigurationsForConfigurationProperty(e, n, a, r) {
      const s = this.configurationProperties[e],
        o = r?.value ?? s?.defaultDefaultValue;
      let i = a;
      if (Hn(n) && (s !== void 0 && s.type === "object" || s === void 0 && (Sp(o) || Hn(o)))) {
        if (i = r?.source ?? new Map(), !(i instanceof Map)) {
          console.error("defaultValueSource is not a Map");
          return;
        }
        for (const m in n) a && i.set(`${e}.${m}`, a);
        n = {
          ...(Hn(o) ? o : {}),
          ...n
        };
      }
      return {
        value: n,
        source: i
      };
    }
    deltaConfiguration(e) {
      let n = !1;
      const a = new Set();
      e.removedDefaults && (this.doDeregisterDefaultConfigurations(e.removedDefaults, a), n = !0), e.addedDefaults && (this.doRegisterDefaultConfigurations(e.addedDefaults, a), n = !0), e.removedConfigurations && this.doDeregisterConfigurations(e.removedConfigurations, a), e.addedConfigurations && this.doRegisterConfigurations(e.addedConfigurations, !1, a), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: a,
        defaultsOverrides: n
      });
    }
    notifyConfigurationSchemaUpdated(...e) {
      this._onDidSchemaChange.fire();
    }
    registerOverrideIdentifiers(e) {
      this.doRegisterOverrideIdentifiers(e), this._onDidSchemaChange.fire();
    }
    doRegisterOverrideIdentifiers(e) {
      for (const n of e) this.overrideIdentifiers.add(n);
      this.updateOverridePropertyPatternKey();
    }
    doRegisterConfigurations(e, n, a) {
      e.forEach(r => {
        this.validateAndRegisterProperties(r, n, r.extensionInfo, r.restrictedProperties, void 0, a), this.configurationContributors.push(r), this.registerJSONConfiguration(r);
      });
    }
    doDeregisterConfigurations(e, n) {
      const a = r => {
        if (r.properties) for (const s in r.properties) {
          n.add(s);
          const o = this.configurationProperties[s];
          o?.policy?.name && this.policyConfigurations.delete(o.policy.name), delete this.configurationProperties[s], this.removeFromSchema(s, r.properties[s]);
        }
        r.allOf?.forEach(s => a(s));
      };
      for (const r of e) {
        a(r);
        const s = this.configurationContributors.indexOf(r);
        s !== -1 && this.configurationContributors.splice(s, 1);
      }
    }
    validateAndRegisterProperties(e, n = !0, a, r, s = 4, o) {
      s = pa(e.scope) ? s : e.scope;
      const i = e.properties;
      if (i) for (const m in i) {
        const d = i[m];
        if (n && b0e(m, d)) {
          delete i[m];
          continue;
        }
        d.source = a, d.defaultDefaultValue = i[m].default, this.updatePropertyDefaultValue(m, d), Ys.test(m) ? d.scope = void 0 : (d.scope = pa(d.scope) ? s : d.scope, d.restricted = pa(d.restricted) ? !!r?.includes(m) : d.restricted);
        const u = i[m].hasOwnProperty("included") && !i[m].included,
          p = i[m].policy?.name;
        u ? (this.excludedConfigurationProperties[m] = i[m], p && (this.policyConfigurations.set(p, m), o.add(m)), delete i[m]) : (o.add(m), p && this.policyConfigurations.set(p, m), this.configurationProperties[m] = i[m], !i[m].deprecationMessage && i[m].markdownDeprecationMessage && (i[m].deprecationMessage = i[m].markdownDeprecationMessage));
      }
      const l = e.allOf;
      if (l) for (const m of l) this.validateAndRegisterProperties(m, n, a, r, s, o);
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
      for (const [n, a] of this.configurationDefaultsOverrides) a.configurationDefaultOverrideValue && e.set(n, a.configurationDefaultOverrideValue);
      return e;
    }
    registerJSONConfiguration(e) {
      const n = a => {
        const r = a.properties;
        if (r) for (const o in r) this.updateSchema(o, r[o]);
        a.allOf?.forEach(n);
      };
      n(e);
    }
    updateSchema(e, n) {
      switch (BS.properties[e] = n, n.scope) {
        case 1:
          FS.properties[e] = n;
          break;
        case 2:
          HS.properties[e] = n;
          break;
        case 3:
          qS.properties[e] = n;
          break;
        case 7:
          VS.properties[e] = n;
          break;
        case 4:
          WS.properties[e] = n;
          break;
        case 5:
          vT.properties[e] = n;
          break;
        case 6:
          vT.properties[e] = n, this.resourceLanguageSettingsSchema.properties[e] = n;
          break;
      }
    }
    removeFromSchema(e, n) {
      switch (delete BS.properties[e], n.scope) {
        case 1:
          delete FS.properties[e];
          break;
        case 2:
          delete HS.properties[e];
          break;
        case 3:
          delete qS.properties[e];
          break;
        case 7:
          delete VS.properties[e];
          break;
        case 4:
          delete WS.properties[e];
          break;
        case 5:
        case 6:
          delete vT.properties[e], delete this.resourceLanguageSettingsSchema.properties[e];
          break;
      }
    }
    updateOverridePropertyPatternKey() {
      for (const e of this.overrideIdentifiers.values()) {
        const n = `[${e}]`,
          a = {
            type: "object",
            description: h(1809, null),
            errorMessage: h(1810, null),
            $ref: Sm
          };
        this.updatePropertyDefaultValue(n, a), BS.properties[n] = a, FS.properties[n] = a, qS.properties[n] = a, HS.properties[n] = a, VS.properties[n] = a, WS.properties[n] = a, vT.properties[n] = a;
      }
    }
    registerOverridePropertyPatternKey() {
      const e = {
        type: "object",
        description: h(1811, null),
        errorMessage: h(1812, null),
        $ref: Sm
      };
      BS.patternProperties[zi] = e, FS.patternProperties[zi] = e, qS.patternProperties[zi] = e, HS.patternProperties[zi] = e, VS.patternProperties[zi] = e, WS.patternProperties[zi] = e, vT.patternProperties[zi] = e, this._onDidSchemaChange.fire();
    }
    updatePropertyDefaultValue(e, n) {
      const a = this.configurationDefaultsOverrides.get(e)?.configurationDefaultOverrideValue;
      let r, s;
      a && (!n.disallowConfigurationDefault || !a.source) && (r = a.value, s = a.source), Sp(r) && (r = n.defaultDefaultValue, s = void 0), Sp(r) && (r = P0e(n.type)), n.default = r, n.defaultValueSource = s;
    }
  },
  rV = "\\[([^\\]]+)\\]",
  sV = new RegExp(rV, "g"),
  zi = `^(${rV})+$`,
  Ys = new RegExp(zi),
  oV = "glob:";
function iV(e) {
  return e.startsWith(oV);
}
function O0e(e) {
  return iV(e) ? e.substring(oV.length) : null;
}
function hT(e) {
  const n = [];
  if (Ys.test(e)) {
    let a = sV.exec(e);
    for (; a?.length;) {
      const r = a[1].trim();
      r && n.push(r), a = sV.exec(e);
    }
  }
  return Mc(n);
}
function P0e(e) {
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
var $S = new M0e();
Ya.add(nu.Configuration, $S);
function b0e(e, n) {
  return e.trim() ? Ys.test(e) ? h(1814, null, e) : $S.getConfigurationProperties()[e] !== void 0 ? h(1815, null, e) : n.policy?.name && $S.getPolicyConfigurations().get(n.policy?.name) !== void 0 ? h(1816, null, e, n.policy?.name, $S.getPolicyConfigurations().get(n.policy?.name)) : null : h(1813, null);
}
function fT(e) {
  return Object.isFrozen(e) ? e : QF(e);
}