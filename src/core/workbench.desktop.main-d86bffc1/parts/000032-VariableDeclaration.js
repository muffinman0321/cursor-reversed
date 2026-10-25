var hss,
  gu,
  xV,
  B3t,
  U3t,
  Ggt,
  fMe,
  vMe,
  eve,
  I9e,
  pss,
  mbn,
  HHc,
  mss,
  gss,
  _Me,
  IU,
  fss,
  $3t,
  _h = W({
    "configurationRegistry.js"() {
      "use strict";

      I(), br(), Ct(), Ir(), ut(), Sn(), F3(), pr(), we(), hss = (e => (e.Multiline = "multilineText", e.Singleline = "singlelineText", e))(hss || {}), gu = {
        Configuration: "base.contributions.configuration"
      }, xV = {
        properties: {},
        patternProperties: {}
      }, B3t = {
        properties: {},
        patternProperties: {}
      }, U3t = {
        properties: {},
        patternProperties: {}
      }, Ggt = {
        properties: {},
        patternProperties: {}
      }, fMe = {
        properties: {},
        patternProperties: {}
      }, vMe = {
        properties: {},
        patternProperties: {}
      }, eve = {
        properties: {},
        patternProperties: {}
      }, I9e = "vscode://schemas/settings/resourceLanguage", pss = "vscode://schemas/settings/configurationDefaults", mbn = yn.as(p2.JSONContribution), HHc = class extends Ee {
        constructor() {
          super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new be()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new be()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
            id: "defaultOverrides",
            title: k(1807, null),
            properties: {}
          }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
            properties: {},
            patternProperties: {},
            additionalProperties: !0,
            allowTrailingCommas: !0,
            allowComments: !0
          }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, mbn.registerSchema(I9e, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
        }
        registerConfiguration(e, t = !0) {
          return this.registerConfigurations([e], t), e;
        }
        registerConfigurations(e, t = !0) {
          const n = new Set();
          this.doRegisterConfigurations(e, t, n), mbn.registerSchema(I9e, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n
          });
        }
        deregisterConfigurations(e) {
          const t = new Set();
          this.doDeregisterConfigurations(e, t), mbn.registerSchema(I9e, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: t
          });
        }
        updateConfigurations({
          add: e,
          remove: t
        }) {
          const n = new Set();
          this.doDeregisterConfigurations(t, n), this.doRegisterConfigurations(e, !1, n), mbn.registerSchema(I9e, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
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
            overrides: i,
            source: r
          } of e) for (const s in i) {
            t.add(s);
            const o = this.configurationDefaultsOverrides.get(s) ?? this.configurationDefaultsOverrides.set(s, {
                configurationDefaultOverrides: []
              }).get(s),
              a = i[s];
            if (o.configurationDefaultOverrides.push({
              value: a,
              source: r
            }), IU.test(s)) {
              const c = this.mergeDefaultConfigurationsForOverrideIdentifier(s, a, r, o.configurationDefaultOverrideValue);
              if (!c) continue;
              o.configurationDefaultOverrideValue = c, this.updateDefaultOverrideProperty(s, c, r), n.push(...F3t(s));
            } else {
              const c = this.mergeDefaultConfigurationsForConfigurationProperty(s, a, r, o.configurationDefaultOverrideValue);
              if (!c) continue;
              o.configurationDefaultOverrideValue = c;
              const l = this.configurationProperties[s];
              l && (this.updatePropertyDefaultValue(s, l), this.updateSchema(s, l));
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
            const i = this.registeredConfigurationDefaults.indexOf(n);
            i !== -1 && this.registeredConfigurationDefaults.splice(i, 1);
          }
          for (const {
            overrides: n,
            source: i
          } of e) for (const r in n) {
            const s = this.configurationDefaultsOverrides.get(r);
            if (!s) continue;
            const o = s.configurationDefaultOverrides.findIndex(a => i ? a.source?.id === i.id : a.value === n[r]);
            if (o !== -1) {
              if (s.configurationDefaultOverrides.splice(o, 1), s.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(r), IU.test(r)) {
                let a;
                for (const c of s.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForOverrideIdentifier(r, c.value, c.source, a);
                a && !Ofe(a.value) ? (s.configurationDefaultOverrideValue = a, this.updateDefaultOverrideProperty(r, a, i)) : (this.configurationDefaultsOverrides.delete(r), delete this.configurationProperties[r], delete this.defaultLanguageConfigurationOverridesNode.properties[r]);
              } else {
                let a;
                for (const l of s.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForConfigurationProperty(r, l.value, l.source, a);
                s.configurationDefaultOverrideValue = a;
                const c = this.configurationProperties[r];
                c && (this.updatePropertyDefaultValue(r, c), this.updateSchema(r, c));
              }
              t.add(r);
            }
          }
          this.updateOverridePropertyPatternKey();
        }
        updateDefaultOverrideProperty(e, t, n) {
          const i = {
            type: "object",
            default: t.value,
            description: k(1808, null, IHc(e)),
            $ref: I9e,
            defaultDefaultValue: t.value,
            source: n,
            defaultValueSource: n
          };
          this.configurationProperties[e] = i, this.defaultLanguageConfigurationOverridesNode.properties[e] = i;
        }
        mergeDefaultConfigurationsForOverrideIdentifier(e, t, n, i) {
          const r = i?.value || {},
            s = i?.source ?? new Map();
          if (!(s instanceof Map)) {
            console.error("objectConfigurationSources is not a Map");
            return;
          }
          for (const o of Object.keys(t)) {
            const a = t[o];
            if (up(a) && (dm(r[o]) || up(r[o]))) {
              if (r[o] = {
                ...(r[o] ?? {}),
                ...a
              }, n) for (const l in a) s.set(`${o}.${l}`, n);
            } else r[o] = a, n ? s.set(o, n) : s.delete(o);
          }
          return {
            value: r,
            source: s
          };
        }
        mergeDefaultConfigurationsForConfigurationProperty(e, t, n, i) {
          const r = this.configurationProperties[e],
            s = i?.value ?? r?.defaultDefaultValue;
          let o = n;
          if (up(t) && (r !== void 0 && r.type === "object" || r === void 0 && (dm(s) || up(s)))) {
            if (o = i?.source ?? new Map(), !(o instanceof Map)) {
              console.error("defaultValueSource is not a Map");
              return;
            }
            for (const c in t) n && o.set(`${e}.${c}`, n);
            t = {
              ...(up(s) ? s : {}),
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
          e.forEach(i => {
            this.validateAndRegisterProperties(i, t, i.extensionInfo, i.restrictedProperties, void 0, n), this.configurationContributors.push(i), this.registerJSONConfiguration(i);
          });
        }
        doDeregisterConfigurations(e, t) {
          const n = i => {
            if (i.properties) for (const r in i.properties) {
              t.add(r);
              const s = this.configurationProperties[r];
              s?.policy?.name && this.policyConfigurations.delete(s.policy.name), delete this.configurationProperties[r], this.removeFromSchema(r, i.properties[r]);
            }
            i.allOf?.forEach(r => n(r));
          };
          for (const i of e) {
            n(i);
            const r = this.configurationContributors.indexOf(i);
            r !== -1 && this.configurationContributors.splice(r, 1);
          }
        }
        validateAndRegisterProperties(e, t = !0, n, i, r = 4, s) {
          r = wf(e.scope) ? r : e.scope;
          const o = e.properties;
          if (o) for (const c in o) {
            const l = o[c];
            if (t && BHc(c, l)) {
              delete o[c];
              continue;
            }
            l.source = n, l.defaultDefaultValue = o[c].default, this.updatePropertyDefaultValue(c, l), IU.test(c) ? l.scope = void 0 : (l.scope = wf(l.scope) ? r : l.scope, l.restricted = wf(l.restricted) ? !!i?.includes(c) : l.restricted);
            const u = o[c].hasOwnProperty("included") && !o[c].included,
              h = o[c].policy?.name;
            u ? (this.excludedConfigurationProperties[c] = o[c], h && (this.policyConfigurations.set(h, c), s.add(c)), delete o[c]) : (s.add(c), h && this.policyConfigurations.set(h, c), this.configurationProperties[c] = o[c], !o[c].deprecationMessage && o[c].markdownDeprecationMessage && (o[c].deprecationMessage = o[c].markdownDeprecationMessage));
          }
          const a = e.allOf;
          if (a) for (const c of a) this.validateAndRegisterProperties(c, t, n, i, r, s);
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
            const i = n.properties;
            if (i) for (const s in i) this.updateSchema(s, i[s]);
            n.allOf?.forEach(t);
          };
          t(e);
        }
        updateSchema(e, t) {
          switch (xV.properties[e] = t, t.scope) {
            case 1:
              B3t.properties[e] = t;
              break;
            case 2:
              Ggt.properties[e] = t;
              break;
            case 3:
              U3t.properties[e] = t;
              break;
            case 7:
              fMe.properties[e] = t;
              break;
            case 4:
              vMe.properties[e] = t;
              break;
            case 5:
              eve.properties[e] = t;
              break;
            case 6:
              eve.properties[e] = t, this.resourceLanguageSettingsSchema.properties[e] = t;
              break;
          }
        }
        removeFromSchema(e, t) {
          switch (delete xV.properties[e], t.scope) {
            case 1:
              delete B3t.properties[e];
              break;
            case 2:
              delete Ggt.properties[e];
              break;
            case 3:
              delete U3t.properties[e];
              break;
            case 7:
              delete fMe.properties[e];
              break;
            case 4:
              delete vMe.properties[e];
              break;
            case 5:
            case 6:
              delete eve.properties[e], delete this.resourceLanguageSettingsSchema.properties[e];
              break;
          }
        }
        updateOverridePropertyPatternKey() {
          for (const e of this.overrideIdentifiers.values()) {
            const t = `[${e}]`,
              n = {
                type: "object",
                description: k(1809, null),
                errorMessage: k(1810, null),
                $ref: I9e
              };
            this.updatePropertyDefaultValue(t, n), xV.properties[t] = n, B3t.properties[t] = n, U3t.properties[t] = n, Ggt.properties[t] = n, fMe.properties[t] = n, vMe.properties[t] = n, eve.properties[t] = n;
          }
        }
        registerOverridePropertyPatternKey() {
          const e = {
            type: "object",
            description: k(1811, null),
            errorMessage: k(1812, null),
            $ref: I9e
          };
          xV.patternProperties[_Me] = e, B3t.patternProperties[_Me] = e, U3t.patternProperties[_Me] = e, Ggt.patternProperties[_Me] = e, fMe.patternProperties[_Me] = e, vMe.patternProperties[_Me] = e, eve.patternProperties[_Me] = e, this._onDidSchemaChange.fire();
        }
        updatePropertyDefaultValue(e, t) {
          const n = this.configurationDefaultsOverrides.get(e)?.configurationDefaultOverrideValue;
          let i, r;
          n && (!t.disallowConfigurationDefault || !n.source) && (i = n.value, r = n.source), dm(i) && (i = t.defaultDefaultValue, r = void 0), dm(i) && (i = dss(t.type)), t.default = i, t.defaultValueSource = r;
        }
      }, mss = "\\[([^\\]]+)\\]", gss = new RegExp(mss, "g"), _Me = `^(${mss})+$`, IU = new RegExp(_Me), fss = "glob:", $3t = new HHc(), yn.add(gu.Configuration, $3t);
    }
  }),
  WHc,
  GHc,
  bMe,
  ky,
  Iki,
  jT = W({
    "modesRegistry.js"() {
      "use strict";

      I(), ut(), Ct(), pr(), we(), E6(), _h(), WHc = {
        ModesRegistry: "editor.modesRegistry"
      }, GHc = class extends Ee {
        constructor() {
          super(), this._onDidChangeLanguages = this._register(new be()), this.onDidChangeLanguages = this._onDidChangeLanguages.event, this._languages = [];
        }
        registerLanguage(e) {
          return this._languages.push(e), this._onDidChangeLanguages.fire(void 0), {
            dispose: () => {
              for (let t = 0, n = this._languages.length; t < n; t++) if (this._languages[t] === e) {
                this._languages.splice(t, 1);
                return;
              }
            }
          };
        }
        getLanguages() {
          return this._languages;
        }
      }, bMe = new GHc(), yn.add(WHc.ModesRegistry, bMe), ky = "plaintext", Iki = ".txt", bMe.registerLanguage({
        id: ky,
        extensions: [Iki],
        aliases: [k(883, null), "text"],
        mimetypes: [ab.text]
      }), yn.as(gu.Configuration).registerDefaultConfigurations([{
        overrides: {
          "[plaintext]": {
            "editor.unicodeHighlight.ambiguousCharacters": !1,
            "editor.unicodeHighlight.invisibleCharacters": !1
          },
          "[go]": {
            "editor.insertSpaces": !1
          },
          "[makefile]": {
            "editor.insertSpaces": !1
          },
          "[shellscript]": {
            "files.eol": `
`
          },
          "[yaml]": {
            "editor.insertSpaces": !0,
            "editor.tabSize": 2
          }
        }
      }]);
    }
  });
function jHc(e) {
  return e.filter(([t, n]) => t !== "" && n !== "");
}
var VHc,
  vss,
  qHc,
  zHc,
  p$g = W({
    "languageBracketsConfiguration.js"() {
      "use strict";

      I(), Kvn(), wki(), VHc = class {
        constructor(e, t) {
          this.languageId = e;
          const n = t.brackets ? jHc(t.brackets) : [],
            i = new RFt(o => {
              const a = new Set();
              return {
                info: new qHc(this, o, a),
                closing: a
              };
            }),
            r = new RFt(o => {
              const a = new Set(),
                c = new Set();
              return {
                info: new zHc(this, o, a, c),
                opening: a,
                openingColorized: c
              };
            });
          for (const [o, a] of n) {
            const c = i.get(o),
              l = r.get(a);
            c.closing.add(l.info), l.opening.add(c.info);
          }
          const s = t.colorizedBracketPairs ? jHc(t.colorizedBracketPairs) : n.filter(o => !(o[0] === "<" && o[1] === ">"));
          for (const [o, a] of s) {
            const c = i.get(o),
              l = r.get(a);
            c.closing.add(l.info), l.openingColorized.add(c.info), l.opening.add(c.info);
          }
          this._openingBrackets = new Map([...i.cachedValues].map(([o, a]) => [o, a.info])), this._closingBrackets = new Map([...r.cachedValues].map(([o, a]) => [o, a.info]));
        }
        get openingBrackets() {
          return [...this._openingBrackets.values()];
        }
        get closingBrackets() {
          return [...this._closingBrackets.values()];
        }
        getOpeningBracketInfo(e) {
          return this._openingBrackets.get(e);
        }
        getClosingBracketInfo(e) {
          return this._closingBrackets.get(e);
        }
        getBracketInfo(e) {
          return this.getOpeningBracketInfo(e) || this.getClosingBracketInfo(e);
        }
        getBracketRegExp(e) {
          const t = Array.from([...this._openingBrackets.keys(), ...this._closingBrackets.keys()]);
          return dbn(t, e);
        }
      }, vss = class {
        constructor(e, t) {
          this.config = e, this.bracketText = t;
        }
        get languageId() {
          return this.config.languageId;
        }
      }, qHc = class extends vss {
        constructor(e, t, n) {
          super(e, t), this.openedBrackets = n, this.isOpeningBracket = !0;
        }
      }, zHc = class extends vss {
        constructor(e, t, n, i) {
          super(e, t), this.openingBrackets = n, this.openingColorizedBrackets = i, this.isOpeningBracket = !1;
        }
        closes(e) {
          return e.config !== this.config ? !1 : this.openingBrackets.has(e);
        }
        closesColorized(e) {
          return e.config !== this.config ? !1 : this.openingColorizedBrackets.has(e);
        }
        getOpeningBrackets() {
          return [...this.openingBrackets];
        }
      };
    }
  });
function m$g(e, t, n, i) {
  let r = t.getLanguageConfiguration(e);
  if (!r) {
    if (!i.isRegisteredLanguageId(e)) return new gbn(e, {});
    r = new gbn(e, {});
  }
  const s = g$g(r.languageId, n),
    o = XHc([r.underlyingConfig, s]);
  return new gbn(r.languageId, o);
}
function g$g(e, t) {
  const n = t.getValue(Rki.brackets, {
      overrideIdentifier: e
    }),
    i = t.getValue(Rki.colorizedBracketPairs, {
      overrideIdentifier: e
    });
  return {
    brackets: KHc(n),
    colorizedBracketPairs: KHc(i)
  };
}
function KHc(e) {
  if (Array.isArray(e)) return e.map(t => {
    if (!(!Array.isArray(t) || t.length !== 2)) return [t[0], t[1]];
  }).filter(t => !!t);
}
function YHc(e, t, n) {
  const i = e.getLineContent(t);
  let r = M0(i);
  return r.length > n - 1 && (r = r.substring(0, n - 1)), r;
}
function XHc(e) {
  let t = {
    comments: void 0,
    brackets: void 0,
    wordPattern: void 0,
    indentationRules: void 0,
    onEnterRules: void 0,
    autoClosingPairs: void 0,
    surroundingPairs: void 0,
    autoCloseBefore: void 0,
    folding: void 0,
    colorizedBracketPairs: void 0,
    __electricCharacterSupport: void 0
  };
  for (const n of e) t = {
    comments: n.comments || t.comments,
    brackets: n.brackets || t.brackets,
    wordPattern: n.wordPattern || t.wordPattern,
    indentationRules: n.indentationRules || t.indentationRules,
    onEnterRules: n.onEnterRules || t.onEnterRules,
    autoClosingPairs: n.autoClosingPairs || t.autoClosingPairs,
    surroundingPairs: n.surroundingPairs || t.surroundingPairs,
    autoCloseBefore: n.autoCloseBefore || t.autoCloseBefore,
    folding: n.folding || t.folding,
    colorizedBracketPairs: n.colorizedBracketPairs || t.colorizedBracketPairs,
    __electricCharacterSupport: n.__electricCharacterSupport || t.__electricCharacterSupport
  };
  return t;
}