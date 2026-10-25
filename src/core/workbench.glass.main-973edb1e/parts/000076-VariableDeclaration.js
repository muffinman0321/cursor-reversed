var _p,
  Rte,
  Mfn,
  Dfn,
  nBt,
  E$e,
  I$e,
  RAe,
  btt,
  O4o,
  Vni,
  NEd,
  F4o,
  B4o,
  x$e,
  fz,
  U4o,
  Nfn,
  Jf = L({
    "configurationRegistry.js"() {
      "use strict";

      E(), ho(), qt(), Eo(), Lt(), ur(), hW(), To(), Ve(), _p = {
        Configuration: "base.contributions.configuration"
      }, Rte = {
        properties: {},
        patternProperties: {}
      }, Mfn = {
        properties: {},
        patternProperties: {}
      }, Dfn = {
        properties: {},
        patternProperties: {}
      }, nBt = {
        properties: {},
        patternProperties: {}
      }, E$e = {
        properties: {},
        patternProperties: {}
      }, I$e = {
        properties: {},
        patternProperties: {}
      }, RAe = {
        properties: {},
        patternProperties: {}
      }, btt = "vscode://schemas/settings/resourceLanguage", O4o = "vscode://schemas/settings/configurationDefaults", Vni = Ui.as(w8.JSONContribution), NEd = class extends at {
        constructor() {
          super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new Ze()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new Ze()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
            id: "defaultOverrides",
            title: D(1807, null),
            properties: {}
          }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
            properties: {},
            patternProperties: {},
            additionalProperties: !0,
            allowTrailingCommas: !0,
            allowComments: !0
          }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, Vni.registerSchema(btt, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
        }
        registerConfiguration(t, e = !0) {
          return this.registerConfigurations([t], e), t;
        }
        registerConfigurations(t, e = !0) {
          const n = new Set();
          this.doRegisterConfigurations(t, e, n), Vni.registerSchema(btt, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n
          });
        }
        deregisterConfigurations(t) {
          const e = new Set();
          this.doDeregisterConfigurations(t, e), Vni.registerSchema(btt, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: e
          });
        }
        updateConfigurations({
          add: t,
          remove: e
        }) {
          const n = new Set();
          this.doDeregisterConfigurations(e, n), this.doRegisterConfigurations(t, !1, n), Vni.registerSchema(btt, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n
          });
        }
        registerDefaultConfigurations(t) {
          const e = new Set();
          this.doRegisterDefaultConfigurations(t, e), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: e,
            defaultsOverrides: !0
          });
        }
        doRegisterDefaultConfigurations(t, e) {
          this.registeredConfigurationDefaults.push(...t);
          const n = [];
          for (const {
            overrides: i,
            source: r
          } of t) for (const s in i) {
            e.add(s);
            const o = this.configurationDefaultsOverrides.get(s) ?? this.configurationDefaultsOverrides.set(s, {
                configurationDefaultOverrides: []
              }).get(s),
              a = i[s];
            if (o.configurationDefaultOverrides.push({
              value: a,
              source: r
            }), fz.test(s)) {
              const l = this.mergeDefaultConfigurationsForOverrideIdentifier(s, a, r, o.configurationDefaultOverrideValue);
              if (!l) continue;
              o.configurationDefaultOverrideValue = l, this.updateDefaultOverrideProperty(s, l, r), n.push(...Pfn(s));
            } else {
              const l = this.mergeDefaultConfigurationsForConfigurationProperty(s, a, r, o.configurationDefaultOverrideValue);
              if (!l) continue;
              o.configurationDefaultOverrideValue = l;
              const c = this.configurationProperties[s];
              c && (this.updatePropertyDefaultValue(s, c), this.updateSchema(s, c));
            }
          }
          this.doRegisterOverrideIdentifiers(n);
        }
        deregisterDefaultConfigurations(t) {
          const e = new Set();
          this.doDeregisterDefaultConfigurations(t, e), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: e,
            defaultsOverrides: !0
          });
        }
        doDeregisterDefaultConfigurations(t, e) {
          for (const n of t) {
            const i = this.registeredConfigurationDefaults.indexOf(n);
            i !== -1 && this.registeredConfigurationDefaults.splice(i, 1);
          }
          for (const {
            overrides: n,
            source: i
          } of t) for (const r in n) {
            const s = this.configurationDefaultsOverrides.get(r);
            if (!s) continue;
            const o = s.configurationDefaultOverrides.findIndex(a => i ? a.source?.id === i.id : a.value === n[r]);
            if (o !== -1) {
              if (s.configurationDefaultOverrides.splice(o, 1), s.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(r), fz.test(r)) {
                let a;
                for (const l of s.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForOverrideIdentifier(r, l.value, l.source, a);
                a && !NOe(a.value) ? (s.configurationDefaultOverrideValue = a, this.updateDefaultOverrideProperty(r, a, i)) : (this.configurationDefaultsOverrides.delete(r), delete this.configurationProperties[r], delete this.defaultLanguageConfigurationOverridesNode.properties[r]);
              } else {
                let a;
                for (const c of s.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForConfigurationProperty(r, c.value, c.source, a);
                s.configurationDefaultOverrideValue = a;
                const l = this.configurationProperties[r];
                l && (this.updatePropertyDefaultValue(r, l), this.updateSchema(r, l));
              }
              e.add(r);
            }
          }
          this.updateOverridePropertyPatternKey();
        }
        updateDefaultOverrideProperty(t, e, n) {
          const i = {
            type: "object",
            default: e.value,
            description: D(1808, null, Xs1(t)),
            $ref: btt,
            defaultDefaultValue: e.value,
            source: n,
            defaultValueSource: n
          };
          this.configurationProperties[t] = i, this.defaultLanguageConfigurationOverridesNode.properties[t] = i;
        }
        mergeDefaultConfigurationsForOverrideIdentifier(t, e, n, i) {
          const r = i?.value || {},
            s = i?.source ?? new Map();
          if (!(s instanceof Map)) {
            console.error("objectConfigurationSources is not a Map");
            return;
          }
          for (const o of Object.keys(e)) {
            const a = e[o];
            if (Sg(a) && (Dv(r[o]) || Sg(r[o]))) {
              if (r[o] = {
                ...(r[o] ?? {}),
                ...a
              }, n) for (const c in a) s.set(`${o}.${c}`, n);
            } else r[o] = a, n ? s.set(o, n) : s.delete(o);
          }
          return {
            value: r,
            source: s
          };
        }
        mergeDefaultConfigurationsForConfigurationProperty(t, e, n, i) {
          const r = this.configurationProperties[t],
            s = i?.value ?? r?.defaultDefaultValue;
          let o = n;
          if (Sg(e) && (r !== void 0 && r.type === "object" || r === void 0 && (Dv(s) || Sg(s)))) {
            if (o = i?.source ?? new Map(), !(o instanceof Map)) {
              console.error("defaultValueSource is not a Map");
              return;
            }
            for (const l in e) n && o.set(`${t}.${l}`, n);
            e = {
              ...(Sg(s) ? s : {}),
              ...e
            };
          }
          return {
            value: e,
            source: o
          };
        }
        deltaConfiguration(t) {
          let e = !1;
          const n = new Set();
          t.removedDefaults && (this.doDeregisterDefaultConfigurations(t.removedDefaults, n), e = !0), t.addedDefaults && (this.doRegisterDefaultConfigurations(t.addedDefaults, n), e = !0), t.removedConfigurations && this.doDeregisterConfigurations(t.removedConfigurations, n), t.addedConfigurations && this.doRegisterConfigurations(t.addedConfigurations, !1, n), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
            properties: n,
            defaultsOverrides: e
          });
        }
        notifyConfigurationSchemaUpdated(...t) {
          this._onDidSchemaChange.fire();
        }
        registerOverrideIdentifiers(t) {
          this.doRegisterOverrideIdentifiers(t), this._onDidSchemaChange.fire();
        }
        doRegisterOverrideIdentifiers(t) {
          for (const e of t) this.overrideIdentifiers.add(e);
          this.updateOverridePropertyPatternKey();
        }
        doRegisterConfigurations(t, e, n) {
          t.forEach(i => {
            this.validateAndRegisterProperties(i, e, i.extensionInfo, i.restrictedProperties, void 0, n), this.configurationContributors.push(i), this.registerJSONConfiguration(i);
          });
        }
        doDeregisterConfigurations(t, e) {
          const n = i => {
            if (i.properties) for (const r in i.properties) {
              e.add(r);
              const s = this.configurationProperties[r];
              s?.policy?.name && this.policyConfigurations.delete(s.policy.name), delete this.configurationProperties[r], this.removeFromSchema(r, i.properties[r]);
            }
            i.allOf?.forEach(r => n(r));
          };
          for (const i of t) {
            n(i);
            const r = this.configurationContributors.indexOf(i);
            r !== -1 && this.configurationContributors.splice(r, 1);
          }
        }
        validateAndRegisterProperties(t, e = !0, n, i, r = 4, s) {
          r = G0(t.scope) ? r : t.scope;
          const o = t.properties;
          if (o) for (const l in o) {
            const c = o[l];
            if (e && PEd(l, c)) {
              delete o[l];
              continue;
            }
            c.source = n, c.defaultDefaultValue = o[l].default, this.updatePropertyDefaultValue(l, c), fz.test(l) ? c.scope = void 0 : (c.scope = G0(c.scope) ? r : c.scope, c.restricted = G0(c.restricted) ? !!i?.includes(l) : c.restricted);
            const u = o[l].hasOwnProperty("included") && !o[l].included,
              d = o[l].policy?.name;
            u ? (this.excludedConfigurationProperties[l] = o[l], d && (this.policyConfigurations.set(d, l), s.add(l)), delete o[l]) : (s.add(l), d && this.policyConfigurations.set(d, l), this.configurationProperties[l] = o[l], !o[l].deprecationMessage && o[l].markdownDeprecationMessage && (o[l].deprecationMessage = o[l].markdownDeprecationMessage));
          }
          const a = t.allOf;
          if (a) for (const l of a) this.validateAndRegisterProperties(l, e, n, i, r, s);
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
          const t = new Map();
          for (const [e, n] of this.configurationDefaultsOverrides) n.configurationDefaultOverrideValue && t.set(e, n.configurationDefaultOverrideValue);
          return t;
        }
        registerJSONConfiguration(t) {
          const e = n => {
            const i = n.properties;
            if (i) for (const s in i) this.updateSchema(s, i[s]);
            n.allOf?.forEach(e);
          };
          e(t);
        }
        updateSchema(t, e) {
          switch (Rte.properties[t] = e, e.scope) {
            case 1:
              Mfn.properties[t] = e;
              break;
            case 2:
              nBt.properties[t] = e;
              break;
            case 3:
              Dfn.properties[t] = e;
              break;
            case 7:
              E$e.properties[t] = e;
              break;
            case 4:
              I$e.properties[t] = e;
              break;
            case 5:
              RAe.properties[t] = e;
              break;
            case 6:
              RAe.properties[t] = e, this.resourceLanguageSettingsSchema.properties[t] = e;
              break;
          }
        }
        removeFromSchema(t, e) {
          switch (delete Rte.properties[t], e.scope) {
            case 1:
              delete Mfn.properties[t];
              break;
            case 2:
              delete nBt.properties[t];
              break;
            case 3:
              delete Dfn.properties[t];
              break;
            case 7:
              delete E$e.properties[t];
              break;
            case 4:
              delete I$e.properties[t];
              break;
            case 5:
            case 6:
              delete RAe.properties[t], delete this.resourceLanguageSettingsSchema.properties[t];
              break;
          }
        }
        updateOverridePropertyPatternKey() {
          for (const t of this.overrideIdentifiers.values()) {
            const e = `[${t}]`,
              n = {
                type: "object",
                description: D(1809, null),
                errorMessage: D(1810, null),
                $ref: btt
              };
            this.updatePropertyDefaultValue(e, n), Rte.properties[e] = n, Mfn.properties[e] = n, Dfn.properties[e] = n, nBt.properties[e] = n, E$e.properties[e] = n, I$e.properties[e] = n, RAe.properties[e] = n;
          }
        }
        registerOverridePropertyPatternKey() {
          const t = {
            type: "object",
            description: D(1811, null),
            errorMessage: D(1812, null),
            $ref: btt
          };
          Rte.patternProperties[x$e] = t, Mfn.patternProperties[x$e] = t, Dfn.patternProperties[x$e] = t, nBt.patternProperties[x$e] = t, E$e.patternProperties[x$e] = t, I$e.patternProperties[x$e] = t, RAe.patternProperties[x$e] = t, this._onDidSchemaChange.fire();
        }
        updatePropertyDefaultValue(t, e) {
          const n = this.configurationDefaultsOverrides.get(t)?.configurationDefaultOverrideValue;
          let i, r;
          n && (!e.disallowConfigurationDefault || !n.source) && (i = n.value, r = n.source), Dv(i) && (i = e.defaultDefaultValue, r = void 0), Dv(i) && (i = L4o(e.type)), e.default = i, e.defaultValueSource = r;
        }
      }, F4o = "\\[([^\\]]+)\\]", B4o = new RegExp(F4o, "g"), x$e = `^(${F4o})+$`, fz = new RegExp(x$e), U4o = "glob:", Nfn = new NEd(), Ui.add(_p.Configuration, Nfn);
    }
  });
function no1(t) {
  return t.getValue(j4o) !== !1;
}
function io1({
  settingEnabled: t,
  gateEnabled: e
}) {
  return t && e;
}
var j4o,
  LEd,
  OEd = L({
    "startupConnectTransportSetting.js"() {
      "use strict";

      E(), Lt(), Jf(), To(), j4o = "cursor.experimental.startupConnectTransport", LEd = "cursor.startupConnectTransport.gate", Ui.as(_p.Configuration).registerConfiguration({
        id: "cursorStartupConnectTransport",
        properties: {
          [j4o]: {
            type: "boolean",
            default: !0,
            scope: 1,
            included: !1,
            tags: ["experimental"],
            description: D(1845, null)
          }
        }
      });
    }
  });
function Dj(t, e) {
  if (!t) throw new Error(e);
}
function G0r(t) {
  if (typeof t != "number") throw new Error("invalid int 32: " + typeof t);
  if (!Number.isInteger(t) || t > $Ed || t < HEd) throw new Error("invalid int 32: " + t);
}
function $4o(t) {
  if (typeof t != "number") throw new Error("invalid uint 32: " + typeof t);
  if (!Number.isInteger(t) || t > jEd || t < 0) throw new Error("invalid uint 32: " + t);
}
function FEd(t) {
  if (typeof t != "number") throw new Error("invalid float 32: " + typeof t);
  if (Number.isFinite(t) && (t > BEd || t < UEd)) throw new Error("invalid float 32: " + t);
}
var BEd,
  UEd,
  jEd,
  $Ed,
  HEd,
  A$e = L({
    "assert.js"() {
      "use strict";

      E(), BEd = 34028234663852886e22, UEd = -34028234663852886e22, jEd = 4294967295, $Ed = 2147483647, HEd = -2147483648;
    }
  });
function WEd(t) {
  const e = t[H4o];
  return Dj(e, "missing enum type on enum object"), e;
}
function GEd(t, e, n, i) {
  t[H4o] = qEd(e, n.map(r => ({
    no: r.no,
    name: r.name,
    localName: t[r.no]
  })), i);
}
function qEd(t, e, n) {
  const i = Object.create(null),
    r = Object.create(null),
    s = [];
  for (const o of e) {
    const a = zEd(o);
    s.push(a), i[o.name] = a, r[o.no] = a;
  }
  return {
    typeName: t,
    values: s,
    findName(o) {
      return i[o];
    },
    findNumber(o) {
      return r[o];
    }
  };
}
function ro1(t, e, n) {
  const i = {};
  for (const r of e) {
    const s = zEd(r);
    i[s.localName] = s.no, i[s.no] = s.localName;
  }
  return GEd(i, t, e, n), i;
}
function zEd(t) {
  return "localName" in t ? t : {
    ...t,
    localName: t.name
  };
}
var H4o,
  W4o = L({
    "enum.js"() {
      "use strict";

      E(), A$e(), H4o = Symbol("@bufbuild/protobuf/enum-type");
    }
  }),
  Rm,
  Gde = L({
    "message.js"() {
      "use strict";

      E(), Rm = class {
        equals(t) {
          return this.getType().runtime.util.equals(this.getType(), this, t);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(t, e) {
          const n = this.getType(),
            i = n.runtime.bin,
            r = i.makeReadOptions(e);
          return i.readMessage(this, r.readerFactory(t), t.byteLength, r), this;
        }
        fromJson(t, e) {
          const n = this.getType(),
            i = n.runtime.json,
            r = i.makeReadOptions(e);
          return i.readMessage(n, t, r, this), this;
        }
        fromJsonString(t, e) {
          let n;
          try {
            n = JSON.parse(t);
          } catch (i) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${i instanceof Error ? i.message : String(i)}`);
          }
          return this.fromJson(n, e);
        }
        toBinary(t) {
          const e = this.getType(),
            n = e.runtime.bin,
            i = n.makeWriteOptions(t),
            r = i.writerFactory();
          return n.writeMessage(this, r, i), r.finish();
        }
        toJson(t) {
          const e = this.getType(),
            n = e.runtime.json,
            i = n.makeWriteOptions(t);
          return n.writeMessage(this, i);
        }
        toJsonString(t) {
          const e = this.toJson(t);
          return JSON.stringify(e, null, t?.prettySpaces ?? 0);
        }
        toJSON() {
          return this.toJson({
            emitDefaultValues: !0
          });
        }
        getType() {
          return Object.getPrototypeOf(this).constructor;
        }
      };
    }
  });
function so1(t, e, n, i) {
  const r = i?.localName ?? e.substring(e.lastIndexOf(".") + 1),
    s = {
      [r]: function (o) {
        t.util.initFields(this), t.util.initPartial(o, this);
      }
    }[r];
  return Object.setPrototypeOf(s.prototype, new Rm()), Object.assign(s, {
    runtime: t,
    typeName: e,
    fields: t.util.newFieldList(n),
    fromBinary(o, a) {
      return new s().fromBinary(o, a);
    },
    fromJson(o, a) {
      return new s().fromJson(o, a);
    },
    fromJsonString(o, a) {
      return new s().fromJsonString(o, a);
    },
    equals(o, a) {
      return t.util.equals(s, o, a);
    }
  }), s;
}
var oo1 = L({
  "message-type.js"() {
    "use strict";

    E(), Gde();
  }
});
function ao1() {
  let t = 0,
    e = 0;
  for (let i = 0; i < 28; i += 7) {
    let r = this.buf[this.pos++];
    if (t |= (r & 127) << i, (r & 128) == 0) return this.assertBounds(), [t, e];
  }
  let n = this.buf[this.pos++];
  if (t |= (n & 15) << 28, e = (n & 112) >> 4, (n & 128) == 0) return this.assertBounds(), [t, e];
  for (let i = 3; i <= 31; i += 7) {
    let r = this.buf[this.pos++];
    if (e |= (r & 127) << i, (r & 128) == 0) return this.assertBounds(), [t, e];
  }
  throw new Error("invalid varint");
}
function G4o(t, e, n) {
  for (let s = 0; s < 28; s = s + 7) {
    const o = t >>> s,
      a = !(!(o >>> 7) && e == 0),
      l = (a ? o | 128 : o) & 255;
    if (n.push(l), !a) return;
  }
  const i = t >>> 28 & 15 | (e & 7) << 4,
    r = e >> 3 != 0;
  if (n.push((r ? i | 128 : i) & 255), !!r) {
    for (let s = 3; s < 31; s = s + 7) {
      const o = e >>> s,
        a = !!(o >>> 7),
        l = (a ? o | 128 : o) & 255;
      if (n.push(l), !a) return;
    }
    n.push(e >>> 31 & 1);
  }
}
function VEd(t) {
  const e = t[0] === "-";
  e && (t = t.slice(1));
  const n = 1e6;
  let i = 0,
    r = 0;
  function s(o, a) {
    const l = Number(t.slice(o, a));
    r *= n, i = i * n + l, i >= Kni && (r = r + (i / Kni | 0), i = i % Kni);
  }
  return s(-24, -18), s(-18, -12), s(-12, -6), s(-6), e ? YEd(i, r) : q4o(i, r);
}
function lo1(t, e) {
  let n = q4o(t, e);
  const i = n.hi & 2147483648;
  i && (n = YEd(n.lo, n.hi));
  const r = KEd(n.lo, n.hi);
  return i ? "-" + r : r;
}
function KEd(t, e) {
  if ({
    lo: t,
    hi: e
  } = co1(t, e), e <= 2097151) return String(Kni * e + t);
  const n = t & 16777215,
    i = (t >>> 24 | e << 8) & 16777215,
    r = e >> 16 & 65535;
  let s = n + i * 6777216 + r * 6710656,
    o = i + r * 8147497,
    a = r * 2;
  const l = 1e7;
  return s >= l && (o += Math.floor(s / l), s %= l), o >= l && (a += Math.floor(o / l), o %= l), a.toString() + z4o(o) + z4o(s);
}
function co1(t, e) {
  return {
    lo: t >>> 0,
    hi: e >>> 0
  };
}
function q4o(t, e) {
  return {
    lo: t | 0,
    hi: e | 0
  };
}
function YEd(t, e) {
  return e = ~e, t ? t = ~t + 1 : e += 1, q4o(t, e);
}
function XEd(t, e) {
  if (t >= 0) {
    for (; t > 127;) e.push(t & 127 | 128), t = t >>> 7;
    e.push(t);
  } else {
    for (let n = 0; n < 9; n++) e.push(t & 127 | 128), t = t >> 7;
    e.push(1);
  }
}
function uo1() {
  let t = this.buf[this.pos++],
    e = t & 127;
  if ((t & 128) == 0) return this.assertBounds(), e;
  if (t = this.buf[this.pos++], e |= (t & 127) << 7, (t & 128) == 0) return this.assertBounds(), e;
  if (t = this.buf[this.pos++], e |= (t & 127) << 14, (t & 128) == 0) return this.assertBounds(), e;
  if (t = this.buf[this.pos++], e |= (t & 127) << 21, (t & 128) == 0) return this.assertBounds(), e;
  t = this.buf[this.pos++], e |= (t & 15) << 28;
  for (let n = 5; (t & 128) !== 0 && n < 10; n++) t = this.buf[this.pos++];
  if ((t & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), e >>> 0;
}
var Kni,
  z4o,
  QEd = L({
    "varint.js"() {
      "use strict";

      E(), Kni = 4294967296, z4o = t => {
        const e = String(t);
        return "0000000".slice(e.length) + e;
      };
    }
  });
function do1() {
  const t = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof t.getBigInt64 == "function" && typeof t.getBigUint64 == "function" && typeof t.setBigInt64 == "function" && typeof t.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const r = BigInt("-9223372036854775808"),
      s = BigInt("9223372036854775807"),
      o = BigInt("0"),
      a = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(l) {
        const c = typeof l == "bigint" ? l : BigInt(l);
        if (c > s || c < r) throw new Error(`int64 invalid: ${l}`);
        return c;
      },
      uParse(l) {
        const c = typeof l == "bigint" ? l : BigInt(l);
        if (c > a || c < o) throw new Error(`uint64 invalid: ${l}`);
        return c;
      },
      enc(l) {
        return t.setBigInt64(0, this.parse(l), !0), {
          lo: t.getInt32(0, !0),
          hi: t.getInt32(4, !0)
        };
      },
      uEnc(l) {
        return t.setBigInt64(0, this.uParse(l), !0), {
          lo: t.getInt32(0, !0),
          hi: t.getInt32(4, !0)
        };
      },
      dec(l, c) {
        return t.setInt32(0, l, !0), t.setInt32(4, c, !0), t.getBigInt64(0, !0);
      },
      uDec(l, c) {
        return t.setInt32(0, l, !0), t.setInt32(4, c, !0), t.getBigUint64(0, !0);
      }
    };
  }
  const n = r => Dj(/^-?[0-9]+$/.test(r), `int64 invalid: ${r}`),
    i = r => Dj(/^[0-9]+$/.test(r), `uint64 invalid: ${r}`);
  return {
    zero: "0",
    supported: !1,
    parse(r) {
      return typeof r != "string" && (r = r.toString()), n(r), r;
    },
    uParse(r) {
      return typeof r != "string" && (r = r.toString()), i(r), r;
    },
    enc(r) {
      return typeof r != "string" && (r = r.toString()), n(r), VEd(r);
    },
    uEnc(r) {
      return typeof r != "string" && (r = r.toString()), i(r), VEd(r);
    },
    dec(r, s) {
      return lo1(r, s);
    },
    uDec(r, s) {
      return KEd(r, s);
    }
  };
}
var X9,
  Obt = L({
    "proto-int64.js"() {
      "use strict";

      E(), A$e(), QEd(), X9 = do1();
    }
  }),
  Gc,
  Fbt,
  t6e = L({
    "scalar.js"() {
      "use strict";

      E(), Gc = (t => (t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64", t))(Gc || {}), Fbt = (t => (t[t.BIGINT = 0] = "BIGINT", t[t.STRING = 1] = "STRING", t))(Fbt || {});
    }
  });
function Bbt(t, e, n) {
  if (e === n) return !0;
  if (t == Gc.BYTES) {
    if (!(e instanceof Uint8Array) || !(n instanceof Uint8Array) || e.length !== n.length) return !1;
    for (let i = 0; i < e.length; i++) if (e[i] !== n[i]) return !1;
    return !0;
  }
  switch (t) {
    case Gc.UINT64:
    case Gc.FIXED64:
    case Gc.INT64:
    case Gc.SFIXED64:
    case Gc.SINT64:
      return e == n;
  }
  return !1;
}
function Lfn(t, e) {
  switch (t) {
    case Gc.BOOL:
      return !1;
    case Gc.UINT64:
    case Gc.FIXED64:
    case Gc.INT64:
    case Gc.SFIXED64:
    case Gc.SINT64:
      return e == 0 ? X9.zero : "0";
    case Gc.DOUBLE:
    case Gc.FLOAT:
      return 0;
    case Gc.BYTES:
      return new Uint8Array(0);
    case Gc.STRING:
      return "";
    default:
      return 0;
  }
}
function ZEd(t, e) {
  switch (t) {
    case Gc.BOOL:
      return e === !1;
    case Gc.STRING:
      return e === "";
    case Gc.BYTES:
      return e instanceof Uint8Array && !e.byteLength;
    default:
      return e == 0;
  }
}
var Ubt = L({
  "scalars.js"() {
    "use strict";

    E(), Obt(), t6e();
  }
});
function ho1(t, e, n, i) {
  let r;
  return {
    typeName: e,
    extendee: n,
    get field() {
      if (!r) {
        const s = typeof i == "function" ? i() : i;
        s.name = e.split(".").pop(), s.jsonName = `[${e}]`, r = t.util.newFieldList([s]).list()[0];
      }
      return r;
    },
    runtime: t
  };
}
function JEd(t) {
  const e = t.field.localName,
    n = Object.create(null);
  return n[e] = po1(t), [n, () => n[e]];
}
function po1(t) {
  const e = t.field;
  if (e.repeated) return [];
  if (e.default !== void 0) return e.default;
  switch (e.kind) {
    case "enum":
      return e.T.values[0].no;
    case "scalar":
      return Lfn(e.T, e.L);
    case "message":
      const n = e.T,
        i = new n();
      return n.fieldWrapper ? n.fieldWrapper.unwrapField(i) : i;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function mo1(t, e) {
  if (!e.repeated && (e.kind == "enum" || e.kind == "scalar")) {
    for (let n = t.length - 1; n >= 0; --n) if (t[n].no == e.no) return [t[n]];
    return [];
  }
  return t.filter(n => n.no === e.no);
}
var V4o = L({
    "extensions.js"() {
      "use strict";

      E(), Ubt();
    }
  }),
  R$e,
  Yni,
  jbt,
  q0r = L({
    "proto-base64.js"() {
      "use strict";

      E(), R$e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Yni = [];
      for (let t = 0; t < R$e.length; t++) Yni[R$e[t].charCodeAt(0)] = t;
      Yni[45] = R$e.indexOf("+"), Yni[95] = R$e.indexOf("/"), jbt = {
        dec(t) {
          let e = t.length * 3 / 4;
          t[t.length - 2] == "=" ? e -= 2 : t[t.length - 1] == "=" && (e -= 1);
          let n = new Uint8Array(e),
            i = 0,
            r = 0,
            s,
            o = 0;
          for (let a = 0; a < t.length; a++) {
            if (s = Yni[t.charCodeAt(a)], s === void 0) switch (t[a]) {
              case "=":
                r = 0;
              case `
`:
              case "\r":
              case "	":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (r) {
              case 0:
                o = s, r = 1;
                break;
              case 1:
                n[i++] = o << 2 | (s & 48) >> 4, o = s, r = 2;
                break;
              case 2:
                n[i++] = (o & 15) << 4 | (s & 60) >> 2, o = s, r = 3;
                break;
              case 3:
                n[i++] = (o & 3) << 6 | s, r = 0;
                break;
            }
          }
          if (r == 1) throw Error("invalid base64 string.");
          return n.subarray(0, i);
        },
        enc(t) {
          let e = "",
            n = 0,
            i,
            r = 0;
          for (let s = 0; s < t.length; s++) switch (i = t[s], n) {
            case 0:
              e += R$e[i >> 2], r = (i & 3) << 4, n = 1;
              break;
            case 1:
              e += R$e[r | i >> 4], r = (i & 15) << 2, n = 2;
              break;
            case 2:
              e += R$e[r | i >> 6], e += R$e[i & 63], n = 0;
              break;
          }
          return n && (e += R$e[r], e += "=", n == 1 && (e += "=")), e;
        }
      };
    }
  });
function fo1(t, e, n) {
  tId(e, t);
  const i = e.runtime.bin.makeReadOptions(n),
    r = mo1(t.getType().runtime.bin.listUnknownFields(t), e.field),
    [s, o] = JEd(e);
  for (const a of r) e.runtime.bin.readField(s, i.readerFactory(a.data), e.field, a.wireType, i);
  return o();
}
function go1(t, e, n, i) {
  tId(e, t);
  const r = e.runtime.bin.makeReadOptions(i),
    s = e.runtime.bin.makeWriteOptions(i);
  if (eId(t, e)) {
    const c = t.getType().runtime.bin.listUnknownFields(t).filter(u => u.no != e.field.no);
    t.getType().runtime.bin.discardUnknownFields(t);
    for (const u of c) t.getType().runtime.bin.onUnknownField(t, u.no, u.wireType, u.data);
  }
  const o = s.writerFactory();
  let a = e.field;
  !a.opt && !a.repeated && (a.kind == "enum" || a.kind == "scalar") && (a = {
    ...e.field,
    opt: !0
  }), e.runtime.bin.writeField(a, n, o, s);
  const l = r.readerFactory(o.finish());
  for (; l.pos < l.len;) {
    const [c, u] = l.tag(),
      d = l.skip(u, c);
    t.getType().runtime.bin.onUnknownField(t, c, u, d);
  }
}
function eId(t, e) {
  const n = t.getType();
  return e.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(t).find(i => i.no == e.field.no);
}
function tId(t, e) {
  Dj(t.extendee.typeName == e.getType().typeName, `extension ${t.typeName} can only be applied to message ${t.extendee.typeName}`);
}
var nId = L({
  "extension-accessor.js"() {
    "use strict";

    E(), A$e(), V4o();
  }
});
function iId(t, e) {
  const n = t.localName;
  if (t.repeated) return e[n].length > 0;
  if (t.oneof) return e[t.oneof.localName].case === n;
  switch (t.kind) {
    case "enum":
    case "scalar":
      return t.opt || t.req ? e[n] !== void 0 : t.kind == "enum" ? e[n] !== t.T.values[0].no : !ZEd(t.T, e[n]);
    case "message":
      return e[n] !== void 0;
    case "map":
      return Object.keys(e[n]).length > 0;
  }
}
function rId(t, e) {
  const n = t.localName,
    i = !t.opt && !t.req;
  if (t.repeated) e[n] = [];else if (t.oneof) e[t.oneof.localName] = {
    case: void 0
  };else switch (t.kind) {
    case "map":
      e[n] = {};
      break;
    case "enum":
      e[n] = i ? t.T.values[0].no : void 0;
      break;
    case "scalar":
      e[n] = i ? Lfn(t.T, t.L) : void 0;
      break;
    case "message":
      e[n] = void 0;
      break;
  }
}
var sId = L({
  "reflect.js"() {
    "use strict";

    E(), Ubt();
  }
});
function gz(t, e) {
  if (t === null || typeof t != "object" || !Object.getOwnPropertyNames(Rm.prototype).every(i => i in t && typeof t[i] == "function")) return !1;
  const n = t.getType();
  return n === null || typeof n != "function" || !("typeName" in n) || typeof n.typeName != "string" ? !1 : e === void 0 ? !0 : n.typeName == e.typeName;
}
var $bt = L({
  "is-message.js"() {
    "use strict";

    E(), Gde();
  }
});
function oId(t, e) {
  const n = gz(e);
  return !n && !t.fieldWrapper ? new t(e) : n || !t.fieldWrapper ? e : t.fieldWrapper.wrapField(e);
}
var vo1,
  K4o = L({
    "field-wrapper.js"() {
      "use strict";

      E(), t6e(), $bt(), vo1 = {
        "google.protobuf.DoubleValue": Gc.DOUBLE,
        "google.protobuf.FloatValue": Gc.FLOAT,
        "google.protobuf.Int64Value": Gc.INT64,
        "google.protobuf.UInt64Value": Gc.UINT64,
        "google.protobuf.Int32Value": Gc.INT32,
        "google.protobuf.UInt32Value": Gc.UINT32,
        "google.protobuf.BoolValue": Gc.BOOL,
        "google.protobuf.StringValue": Gc.STRING,
        "google.protobuf.BytesValue": Gc.BYTES
      };
    }
  });
function _o1(t) {
  return t ? {
    ...Q4o,
    ...t
  } : Q4o;
}
function bo1(t) {
  return t ? {
    ...Z4o,
    ...t
  } : Z4o;
}