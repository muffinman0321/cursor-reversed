function traverseNodes(e, a) {
  if (!e || typeof e != "object") return;
  const n = (...l) => {
      for (const m of l) isObject2(m) && o.push(m);
    },
    t = (...l) => {
      for (const m of l) if (isObject2(m)) for (const d in m) {
        const c = m[d];
        isObject2(c) && o.push(c);
      }
    },
    s = (...l) => {
      for (const m of l) if (Array.isArray(m)) for (const d of m) isObject2(d) && o.push(d);
    },
    r = l => {
      if (Array.isArray(l)) for (const m of l) isObject2(m) && o.push(m);else isObject2(l) && o.push(l);
    },
    o = [e];
  let i = o.pop();
  for (; i;) a(i) && (n(i.additionalItems, i.additionalProperties, i.not, i.contains, i.propertyNames, i.if, i.then, i.else, i.unevaluatedItems, i.unevaluatedProperties), t(i.definitions, i.$defs, i.properties, i.patternProperties, i.dependencies, i.dependentSchemas), s(i.anyOf, i.allOf, i.oneOf, i.prefixItems), r(i.items)), i = o.pop();
}
var Extensions = {
  JSONContribution: "base.contributions.json"
};
function normalizeId(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var JSONContributionRegistry = class extends Disposable {
    constructor() {
      super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new Emitter()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new Emitter()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
    }
    registerSchema(e, a, n) {
      const t = normalizeId(e);
      this.schemasById[t] = a, this._onDidChangeSchema.fire(e), n && n.add(toDisposable(() => {
        delete this.schemasById[t], this._onDidChangeSchema.fire(e);
      }));
    }
    registerSchemaAssociation(e, a) {
      const n = normalizeId(e);
      return this.schemaAssociations[n] || (this.schemaAssociations[n] = []), this.schemaAssociations[n].includes(a) || (this.schemaAssociations[n].push(a), this._onDidChangeSchemaAssociations.fire()), toDisposable(() => {
        const t = this.schemaAssociations[n];
        if (t) {
          const s = t.indexOf(a);
          s !== -1 && (t.splice(s, 1), t.length === 0 && delete this.schemaAssociations[n], this._onDidChangeSchemaAssociations.fire());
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
      const a = this.schemasById[e];
      return a ? getCompressedContent(a) : void 0;
    }
    hasSchemaContent(e) {
      return !!this.schemasById[e];
    }
    getSchemaAssociations() {
      return this.schemaAssociations;
    }
  },
  jsonContributionRegistry = new JSONContributionRegistry();
Registry.add(Extensions.JSONContribution, jsonContributionRegistry);
var Extensions2 = {
    Configuration: "base.contributions.configuration"
  },
  allSettings = {
    properties: {},
    patternProperties: {}
  },
  applicationSettings = {
    properties: {},
    patternProperties: {}
  },
  applicationMachineSettings = {
    properties: {},
    patternProperties: {}
  },
  machineSettings = {
    properties: {},
    patternProperties: {}
  },
  machineOverridableSettings = {
    properties: {},
    patternProperties: {}
  },
  windowSettings = {
    properties: {},
    patternProperties: {}
  },
  resourceSettings = {
    properties: {},
    patternProperties: {}
  },
  resourceLanguageSettingsSchemaId = "vscode://schemas/settings/resourceLanguage",
  contributionRegistry = Registry.as(Extensions.JSONContribution),
  ConfigurationRegistry = class extends Disposable {
    constructor() {
      super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new Emitter()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new Emitter()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
        id: "defaultOverrides",
        title: localize(1807, null),
        properties: {}
      }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
        properties: {},
        patternProperties: {},
        additionalProperties: !0,
        allowTrailingCommas: !0,
        allowComments: !0
      }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, contributionRegistry.registerSchema(resourceLanguageSettingsSchemaId, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
    }
    registerConfiguration(e, a = !0) {
      return this.registerConfigurations([e], a), e;
    }
    registerConfigurations(e, a = !0) {
      const n = new Set();
      this.doRegisterConfigurations(e, a, n), contributionRegistry.registerSchema(resourceLanguageSettingsSchemaId, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: n
      });
    }
    deregisterConfigurations(e) {
      const a = new Set();
      this.doDeregisterConfigurations(e, a), contributionRegistry.registerSchema(resourceLanguageSettingsSchemaId, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: a
      });
    }
    updateConfigurations({
      add: e,
      remove: a
    }) {
      const n = new Set();
      this.doDeregisterConfigurations(a, n), this.doRegisterConfigurations(e, !1, n), contributionRegistry.registerSchema(resourceLanguageSettingsSchemaId, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: n
      });
    }
    registerDefaultConfigurations(e) {
      const a = new Set();
      this.doRegisterDefaultConfigurations(e, a), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: a,
        defaultsOverrides: !0
      });
    }
    doRegisterDefaultConfigurations(e, a) {
      this.registeredConfigurationDefaults.push(...e);
      const n = [];
      for (const {
        overrides: t,
        source: s
      } of e) for (const r in t) {
        a.add(r);
        const o = this.configurationDefaultsOverrides.get(r) ?? this.configurationDefaultsOverrides.set(r, {
            configurationDefaultOverrides: []
          }).get(r),
          i = t[r];
        if (o.configurationDefaultOverrides.push({
          value: i,
          source: s
        }), OVERRIDE_PROPERTY_REGEX.test(r)) {
          const l = this.mergeDefaultConfigurationsForOverrideIdentifier(r, i, s, o.configurationDefaultOverrideValue);
          if (!l) continue;
          o.configurationDefaultOverrideValue = l, this.updateDefaultOverrideProperty(r, l, s), n.push(...overrideIdentifiersFromKey(r));
        } else {
          const l = this.mergeDefaultConfigurationsForConfigurationProperty(r, i, s, o.configurationDefaultOverrideValue);
          if (!l) continue;
          o.configurationDefaultOverrideValue = l;
          const m = this.configurationProperties[r];
          m && (this.updatePropertyDefaultValue(r, m), this.updateSchema(r, m));
        }
      }
      this.doRegisterOverrideIdentifiers(n);
    }
    deregisterDefaultConfigurations(e) {
      const a = new Set();
      this.doDeregisterDefaultConfigurations(e, a), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: a,
        defaultsOverrides: !0
      });
    }
    doDeregisterDefaultConfigurations(e, a) {
      for (const n of e) {
        const t = this.registeredConfigurationDefaults.indexOf(n);
        t !== -1 && this.registeredConfigurationDefaults.splice(t, 1);
      }
      for (const {
        overrides: n,
        source: t
      } of e) for (const s in n) {
        const r = this.configurationDefaultsOverrides.get(s);
        if (!r) continue;
        const o = r.configurationDefaultOverrides.findIndex(i => t ? i.source?.id === t.id : i.value === n[s]);
        if (o !== -1) {
          if (r.configurationDefaultOverrides.splice(o, 1), r.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(s), OVERRIDE_PROPERTY_REGEX.test(s)) {
            let i;
            for (const l of r.configurationDefaultOverrides) i = this.mergeDefaultConfigurationsForOverrideIdentifier(s, l.value, l.source, i);
            i && !isEmptyObject(i.value) ? (r.configurationDefaultOverrideValue = i, this.updateDefaultOverrideProperty(s, i, t)) : (this.configurationDefaultsOverrides.delete(s), delete this.configurationProperties[s], delete this.defaultLanguageConfigurationOverridesNode.properties[s]);
          } else {
            let i;
            for (const m of r.configurationDefaultOverrides) i = this.mergeDefaultConfigurationsForConfigurationProperty(s, m.value, m.source, i);
            r.configurationDefaultOverrideValue = i;
            const l = this.configurationProperties[s];
            l && (this.updatePropertyDefaultValue(s, l), this.updateSchema(s, l));
          }
          a.add(s);
        }
      }
      this.updateOverridePropertyPatternKey();
    }
    updateDefaultOverrideProperty(e, a, n) {
      const t = {
        type: "object",
        default: a.value,
        description: localize(1808, null, getLanguageTagSettingPlainKey(e)),
        $ref: resourceLanguageSettingsSchemaId,
        defaultDefaultValue: a.value,
        source: n,
        defaultValueSource: n
      };
      this.configurationProperties[e] = t, this.defaultLanguageConfigurationOverridesNode.properties[e] = t;
    }
    mergeDefaultConfigurationsForOverrideIdentifier(e, a, n, t) {
      const s = t?.value || {},
        r = t?.source ?? new Map();
      if (!(r instanceof Map)) {
        console.error("objectConfigurationSources is not a Map");
        return;
      }
      for (const o of Object.keys(a)) {
        const i = a[o];
        if (isObject(i) && (isUndefined(s[o]) || isObject(s[o]))) {
          if (s[o] = {
            ...(s[o] ?? {}),
            ...i
          }, n) for (const m in i) r.set(`${o}.${m}`, n);
        } else s[o] = i, n ? r.set(o, n) : r.delete(o);
      }
      return {
        value: s,
        source: r
      };
    }
    mergeDefaultConfigurationsForConfigurationProperty(e, a, n, t) {
      const s = this.configurationProperties[e],
        r = t?.value ?? s?.defaultDefaultValue;
      let o = n;
      if (isObject(a) && (s !== void 0 && s.type === "object" || s === void 0 && (isUndefined(r) || isObject(r)))) {
        if (o = t?.source ?? new Map(), !(o instanceof Map)) {
          console.error("defaultValueSource is not a Map");
          return;
        }
        for (const l in a) n && o.set(`${e}.${l}`, n);
        a = {
          ...(isObject(r) ? r : {}),
          ...a
        };
      }
      return {
        value: a,
        source: o
      };
    }
    deltaConfiguration(e) {
      let a = !1;
      const n = new Set();
      e.removedDefaults && (this.doDeregisterDefaultConfigurations(e.removedDefaults, n), a = !0), e.addedDefaults && (this.doRegisterDefaultConfigurations(e.addedDefaults, n), a = !0), e.removedConfigurations && this.doDeregisterConfigurations(e.removedConfigurations, n), e.addedConfigurations && this.doRegisterConfigurations(e.addedConfigurations, !1, n), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: n,
        defaultsOverrides: a
      });
    }
    notifyConfigurationSchemaUpdated(...e) {
      this._onDidSchemaChange.fire();
    }
    registerOverrideIdentifiers(e) {
      this.doRegisterOverrideIdentifiers(e), this._onDidSchemaChange.fire();
    }
    doRegisterOverrideIdentifiers(e) {
      for (const a of e) this.overrideIdentifiers.add(a);
      this.updateOverridePropertyPatternKey();
    }
    doRegisterConfigurations(e, a, n) {
      e.forEach(t => {
        this.validateAndRegisterProperties(t, a, t.extensionInfo, t.restrictedProperties, void 0, n), this.configurationContributors.push(t), this.registerJSONConfiguration(t);
      });
    }
    doDeregisterConfigurations(e, a) {
      const n = t => {
        if (t.properties) for (const s in t.properties) {
          a.add(s);
          const r = this.configurationProperties[s];
          r?.policy?.name && this.policyConfigurations.delete(r.policy.name), delete this.configurationProperties[s], this.removeFromSchema(s, t.properties[s]);
        }
        t.allOf?.forEach(s => n(s));
      };
      for (const t of e) {
        n(t);
        const s = this.configurationContributors.indexOf(t);
        s !== -1 && this.configurationContributors.splice(s, 1);
      }
    }
    validateAndRegisterProperties(e, a = !0, n, t, s = 4, r) {
      s = isUndefinedOrNull(e.scope) ? s : e.scope;
      const o = e.properties;
      if (o) for (const l in o) {
        const m = o[l];
        if (a && validateProperty(l, m)) {
          delete o[l];
          continue;
        }
        m.source = n, m.defaultDefaultValue = o[l].default, this.updatePropertyDefaultValue(l, m), OVERRIDE_PROPERTY_REGEX.test(l) ? m.scope = void 0 : (m.scope = isUndefinedOrNull(m.scope) ? s : m.scope, m.restricted = isUndefinedOrNull(m.restricted) ? !!t?.includes(l) : m.restricted);
        const d = o[l].hasOwnProperty("included") && !o[l].included,
          c = o[l].policy?.name;
        d ? (this.excludedConfigurationProperties[l] = o[l], c && (this.policyConfigurations.set(c, l), r.add(l)), delete o[l]) : (r.add(l), c && this.policyConfigurations.set(c, l), this.configurationProperties[l] = o[l], !o[l].deprecationMessage && o[l].markdownDeprecationMessage && (o[l].deprecationMessage = o[l].markdownDeprecationMessage));
      }
      const i = e.allOf;
      if (i) for (const l of i) this.validateAndRegisterProperties(l, a, n, t, s, r);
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
      for (const [a, n] of this.configurationDefaultsOverrides) n.configurationDefaultOverrideValue && e.set(a, n.configurationDefaultOverrideValue);
      return e;
    }
    registerJSONConfiguration(e) {
      const a = n => {
        const t = n.properties;
        if (t) for (const r in t) this.updateSchema(r, t[r]);
        n.allOf?.forEach(a);
      };
      a(e);
    }
    updateSchema(e, a) {
      switch (allSettings.properties[e] = a, a.scope) {
        case 1:
          applicationSettings.properties[e] = a;
          break;
        case 2:
          machineSettings.properties[e] = a;
          break;
        case 3:
          applicationMachineSettings.properties[e] = a;
          break;
        case 7:
          machineOverridableSettings.properties[e] = a;
          break;
        case 4:
          windowSettings.properties[e] = a;
          break;
        case 5:
          resourceSettings.properties[e] = a;
          break;
        case 6:
          resourceSettings.properties[e] = a, this.resourceLanguageSettingsSchema.properties[e] = a;
          break;
      }
    }
    removeFromSchema(e, a) {
      switch (delete allSettings.properties[e], a.scope) {
        case 1:
          delete applicationSettings.properties[e];
          break;
        case 2:
          delete machineSettings.properties[e];
          break;
        case 3:
          delete applicationMachineSettings.properties[e];
          break;
        case 7:
          delete machineOverridableSettings.properties[e];
          break;
        case 4:
          delete windowSettings.properties[e];
          break;
        case 5:
        case 6:
          delete resourceSettings.properties[e], delete this.resourceLanguageSettingsSchema.properties[e];
          break;
      }
    }
    updateOverridePropertyPatternKey() {
      for (const e of this.overrideIdentifiers.values()) {
        const a = `[${e}]`,
          n = {
            type: "object",
            description: localize(1809, null),
            errorMessage: localize(1810, null),
            $ref: resourceLanguageSettingsSchemaId
          };
        this.updatePropertyDefaultValue(a, n), allSettings.properties[a] = n, applicationSettings.properties[a] = n, applicationMachineSettings.properties[a] = n, machineSettings.properties[a] = n, machineOverridableSettings.properties[a] = n, windowSettings.properties[a] = n, resourceSettings.properties[a] = n;
      }
    }
    registerOverridePropertyPatternKey() {
      const e = {
        type: "object",
        description: localize(1811, null),
        errorMessage: localize(1812, null),
        $ref: resourceLanguageSettingsSchemaId
      };
      allSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, applicationSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, applicationMachineSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, machineSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, machineOverridableSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, windowSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, resourceSettings.patternProperties[OVERRIDE_PROPERTY_PATTERN] = e, this._onDidSchemaChange.fire();
    }
    updatePropertyDefaultValue(e, a) {
      const n = this.configurationDefaultsOverrides.get(e)?.configurationDefaultOverrideValue;
      let t, s;
      n && (!a.disallowConfigurationDefault || !n.source) && (t = n.value, s = n.source), isUndefined(t) && (t = a.defaultDefaultValue, s = void 0), isUndefined(t) && (t = getDefaultValue(a.type)), a.default = t, a.defaultValueSource = s;
    }
  },
  OVERRIDE_IDENTIFIER_PATTERN = "\\[([^\\]]+)\\]",
  OVERRIDE_IDENTIFIER_REGEX = new RegExp(OVERRIDE_IDENTIFIER_PATTERN, "g"),
  OVERRIDE_PROPERTY_PATTERN = `^(${OVERRIDE_IDENTIFIER_PATTERN})+$`,
  OVERRIDE_PROPERTY_REGEX = new RegExp(OVERRIDE_PROPERTY_PATTERN),
  GLOB_OVERRIDE_PREFIX = "glob:";
function isGlobOverrideIdentifier(e) {
  return e.startsWith(GLOB_OVERRIDE_PREFIX);
}
function getGlobPatternFromOverrideIdentifier(e) {
  return isGlobOverrideIdentifier(e) ? e.substring(GLOB_OVERRIDE_PREFIX.length) : null;
}
function overrideIdentifiersFromKey(e) {
  const a = [];
  if (OVERRIDE_PROPERTY_REGEX.test(e)) {
    let n = OVERRIDE_IDENTIFIER_REGEX.exec(e);
    for (; n?.length;) {
      const t = n[1].trim();
      t && a.push(t), n = OVERRIDE_IDENTIFIER_REGEX.exec(e);
    }
  }
  return distinct(a);
}
function getDefaultValue(e) {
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
var configurationRegistry = new ConfigurationRegistry();
Registry.add(Extensions2.Configuration, configurationRegistry);
function validateProperty(e, a) {
  return e.trim() ? OVERRIDE_PROPERTY_REGEX.test(e) ? localize(1814, null, e) : configurationRegistry.getConfigurationProperties()[e] !== void 0 ? localize(1815, null, e) : a.policy?.name && configurationRegistry.getPolicyConfigurations().get(a.policy?.name) !== void 0 ? localize(1816, null, e, a.policy?.name, configurationRegistry.getPolicyConfigurations().get(a.policy?.name)) : null : localize(1813, null);
}
function freeze(e) {
  return Object.isFrozen(e) ? e : deepFreeze(e);
}