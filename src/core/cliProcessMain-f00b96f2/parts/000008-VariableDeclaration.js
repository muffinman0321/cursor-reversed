var di = {
    Configuration: "base.contributions.configuration"
  },
  Ys = {
    properties: {},
    patternProperties: {}
  },
  Zs = {
    properties: {},
    patternProperties: {}
  },
  en = {
    properties: {},
    patternProperties: {}
  },
  tn = {
    properties: {},
    patternProperties: {}
  },
  rn = {
    properties: {},
    patternProperties: {}
  },
  sn = {
    properties: {},
    patternProperties: {}
  },
  qr = {
    properties: {},
    patternProperties: {}
  },
  Oi = "vscode://schemas/settings/resourceLanguage",
  nn = Ft.as(mu.JSONContribution),
  yg = class extends Q {
    constructor() {
      super(), this.registeredConfigurationDefaults = [], this.overrideIdentifiers = new Set(), this._onDidSchemaChange = this._register(new M()), this.onDidSchemaChange = this._onDidSchemaChange.event, this._onDidUpdateConfiguration = this._register(new M()), this.onDidUpdateConfiguration = this._onDidUpdateConfiguration.event, this.configurationDefaultsOverrides = new Map(), this.defaultLanguageConfigurationOverridesNode = {
        id: "defaultOverrides",
        title: m(1807, null),
        properties: {}
      }, this.configurationContributors = [this.defaultLanguageConfigurationOverridesNode], this.resourceLanguageSettingsSchema = {
        properties: {},
        patternProperties: {},
        additionalProperties: !0,
        allowTrailingCommas: !0,
        allowComments: !0
      }, this.configurationProperties = {}, this.policyConfigurations = new Map(), this.excludedConfigurationProperties = {}, nn.registerSchema(Oi, this.resourceLanguageSettingsSchema), this.registerOverridePropertyPatternKey();
    }
    registerConfiguration(e, t = !0) {
      return this.registerConfigurations([e], t), e;
    }
    registerConfigurations(e, t = !0) {
      const i = new Set();
      this.doRegisterConfigurations(e, t, i), nn.registerSchema(Oi, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: i
      });
    }
    deregisterConfigurations(e) {
      const t = new Set();
      this.doDeregisterConfigurations(e, t), nn.registerSchema(Oi, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
        properties: t
      });
    }
    updateConfigurations({
      add: e,
      remove: t
    }) {
      const i = new Set();
      this.doDeregisterConfigurations(t, i), this.doRegisterConfigurations(e, !1, i), nn.registerSchema(Oi, this.resourceLanguageSettingsSchema), this._onDidSchemaChange.fire(), this._onDidUpdateConfiguration.fire({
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
        }), Zt.test(n)) {
          const l = this.mergeDefaultConfigurationsForOverrideIdentifier(n, a, s, o.configurationDefaultOverrideValue);
          if (!l) continue;
          o.configurationDefaultOverrideValue = l, this.updateDefaultOverrideProperty(n, l, s), i.push(...zr(n));
        } else {
          const l = this.mergeDefaultConfigurationsForConfigurationProperty(n, a, s, o.configurationDefaultOverrideValue);
          if (!l) continue;
          o.configurationDefaultOverrideValue = l;
          const c = this.configurationProperties[n];
          c && (this.updatePropertyDefaultValue(n, c), this.updateSchema(n, c));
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
          if (n.configurationDefaultOverrides.splice(o, 1), n.configurationDefaultOverrides.length === 0 && this.configurationDefaultsOverrides.delete(s), Zt.test(s)) {
            let a;
            for (const l of n.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForOverrideIdentifier(s, l.value, l.source, a);
            a && !Zl(a.value) ? (n.configurationDefaultOverrideValue = a, this.updateDefaultOverrideProperty(s, a, r)) : (this.configurationDefaultsOverrides.delete(s), delete this.configurationProperties[s], delete this.defaultLanguageConfigurationOverridesNode.properties[s]);
          } else {
            let a;
            for (const c of n.configurationDefaultOverrides) a = this.mergeDefaultConfigurationsForConfigurationProperty(s, c.value, c.source, a);
            n.configurationDefaultOverrideValue = a;
            const l = this.configurationProperties[s];
            l && (this.updatePropertyDefaultValue(s, l), this.updateSchema(s, l));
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
        description: m(1808, null, sg(e)),
        $ref: Oi,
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
        if (Ne(a) && (_t(s[o]) || Ne(s[o]))) {
          if (s[o] = {
            ...(s[o] ?? {}),
            ...a
          }, i) for (const c in a) n.set(`${o}.${c}`, i);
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
      if (Ne(t) && (s !== void 0 && s.type === "object" || s === void 0 && (_t(n) || Ne(n)))) {
        if (o = r?.source ?? new Map(), !(o instanceof Map)) {
          console.error("defaultValueSource is not a Map");
          return;
        }
        for (const l in t) i && o.set(`${e}.${l}`, i);
        t = {
          ...(Ne(n) ? n : {}),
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
      s = Ze(e.scope) ? s : e.scope;
      const o = e.properties;
      if (o) for (const l in o) {
        const c = o[l];
        if (t && Sg(l, c)) {
          delete o[l];
          continue;
        }
        c.source = i, c.defaultDefaultValue = o[l].default, this.updatePropertyDefaultValue(l, c), Zt.test(l) ? c.scope = void 0 : (c.scope = Ze(c.scope) ? s : c.scope, c.restricted = Ze(c.restricted) ? !!r?.includes(l) : c.restricted);
        const h = o[l].hasOwnProperty("included") && !o[l].included,
          f = o[l].policy?.name;
        h ? (this.excludedConfigurationProperties[l] = o[l], f && (this.policyConfigurations.set(f, l), n.add(l)), delete o[l]) : (n.add(l), f && this.policyConfigurations.set(f, l), this.configurationProperties[l] = o[l], !o[l].deprecationMessage && o[l].markdownDeprecationMessage && (o[l].deprecationMessage = o[l].markdownDeprecationMessage));
      }
      const a = e.allOf;
      if (a) for (const l of a) this.validateAndRegisterProperties(l, t, i, r, s, n);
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
      switch (Ys.properties[e] = t, t.scope) {
        case 1:
          Zs.properties[e] = t;
          break;
        case 2:
          tn.properties[e] = t;
          break;
        case 3:
          en.properties[e] = t;
          break;
        case 7:
          rn.properties[e] = t;
          break;
        case 4:
          sn.properties[e] = t;
          break;
        case 5:
          qr.properties[e] = t;
          break;
        case 6:
          qr.properties[e] = t, this.resourceLanguageSettingsSchema.properties[e] = t;
          break;
      }
    }
    removeFromSchema(e, t) {
      switch (delete Ys.properties[e], t.scope) {
        case 1:
          delete Zs.properties[e];
          break;
        case 2:
          delete tn.properties[e];
          break;
        case 3:
          delete en.properties[e];
          break;
        case 7:
          delete rn.properties[e];
          break;
        case 4:
          delete sn.properties[e];
          break;
        case 5:
        case 6:
          delete qr.properties[e], delete this.resourceLanguageSettingsSchema.properties[e];
          break;
      }
    }
    updateOverridePropertyPatternKey() {
      for (const e of this.overrideIdentifiers.values()) {
        const t = `[${e}]`,
          i = {
            type: "object",
            description: m(1809, null),
            errorMessage: m(1810, null),
            $ref: Oi
          };
        this.updatePropertyDefaultValue(t, i), Ys.properties[t] = i, Zs.properties[t] = i, en.properties[t] = i, tn.properties[t] = i, rn.properties[t] = i, sn.properties[t] = i, qr.properties[t] = i;
      }
    }
    registerOverridePropertyPatternKey() {
      const e = {
        type: "object",
        description: m(1811, null),
        errorMessage: m(1812, null),
        $ref: Oi
      };
      Ys.patternProperties[pi] = e, Zs.patternProperties[pi] = e, en.patternProperties[pi] = e, tn.patternProperties[pi] = e, rn.patternProperties[pi] = e, sn.patternProperties[pi] = e, qr.patternProperties[pi] = e, this._onDidSchemaChange.fire();
    }
    updatePropertyDefaultValue(e, t) {
      const i = this.configurationDefaultsOverrides.get(e)?.configurationDefaultOverrideValue;
      let r, s;
      i && (!t.disallowConfigurationDefault || !i.source) && (r = i.value, s = i.source), _t(r) && (r = t.defaultDefaultValue, s = void 0), _t(r) && (r = Eg(t.type)), t.default = r, t.defaultValueSource = s;
    }
  },
  yu = "\\[([^\\]]+)\\]",
  wu = new RegExp(yu, "g"),
  pi = `^(${yu})+$`,
  Zt = new RegExp(pi),
  _u = "glob:";
function Eu(e) {
  return e.startsWith(_u);
}
function wg(e) {
  return Eu(e) ? e.substring(_u.length) : null;
}
function zr(e) {
  const t = [];
  if (Zt.test(e)) {
    let i = wu.exec(e);
    for (; i?.length;) {
      const r = i[1].trim();
      r && t.push(r), i = wu.exec(e);
    }
  }
  return $t(t);
}
function _g(e) {
  return e.reduce((t, i) => `${t}[${i}]`, "");
}
function Eg(e) {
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
var on = new yg();
Ft.add(di.Configuration, on);
function Sg(e, t) {
  return e.trim() ? Zt.test(e) ? m(1814, null, e) : on.getConfigurationProperties()[e] !== void 0 ? m(1815, null, e) : t.policy?.name && on.getPolicyConfigurations().get(t.policy?.name) !== void 0 ? m(1816, null, e, t.policy?.name, on.getPolicyConfigurations().get(t.policy?.name)) : null : m(1813, null);
}
b();
var Gr = "**",
  Su = "/",
  an = "[/\\\\]",
  ln = "[^/\\\\]",
  bg = /\//g;
function bu(e, t) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${ln}*?`;
    default:
      return `(?:${an}|${ln}+${an}${t ? `|${an}${ln}+` : ""})*?`;
  }
}
function xu(e, t) {
  if (!e) return [];
  const i = [];
  let r = !1,
    s = !1,
    n = "";
  for (const o of e) {
    switch (o) {
      case t:
        if (!r && !s) {
          i.push(n), n = "";
          continue;
        }
        break;
      case "{":
        r = !0;
        break;
      case "}":
        r = !1;
        break;
      case "[":
        s = !0;
        break;
      case "]":
        s = !1;
        break;
    }
    n += o;
  }
  return n && i.push(n), i;
}
function Iu(e) {
  if (!e) return "";
  let t = "";
  const i = xu(e, Su);
  if (i.every(r => r === Gr)) t = ".*";else {
    let r = !1;
    i.forEach((s, n) => {
      if (s === Gr) {
        if (r) return;
        t += bu(2, n === i.length - 1);
      } else {
        let o = !1,
          a = "",
          l = !1,
          c = "";
        for (const h of s) {
          if (h !== "}" && o) {
            a += h;
            continue;
          }
          if (l && (h !== "]" || !c)) {
            let f;
            h === "-" ? f = h : (h === "^" || h === "!") && !c ? f = "^" : h === Su ? f = "" : f = er(h), c += f;
            continue;
          }
          switch (h) {
            case "{":
              o = !0;
              continue;
            case "[":
              l = !0;
              continue;
            case "}":
              {
                const d = `(?:${xu(a, ",").map(p => Iu(p)).join("|")})`;
                t += d, o = !1, a = "";
                break;
              }
            case "]":
              {
                t += "[" + c + "]", l = !1, c = "";
                break;
              }
            case "?":
              t += ln;
              continue;
            case "*":
              t += bu(1);
              continue;
            default:
              t += er(h);
          }
        }
        n < i.length - 1 && (i[n + 1] !== Gr || n + 2 < i.length) && (t += an);
      }
      r = s === Gr;
    });
  }
  return t;
}
var xg = /^\*\*\/\*\.[\w\.-]+$/,
  Ig = /^\*\*\/([\w\.-]+)\/?$/,
  Pg = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/,
  Rg = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/,
  Ag = /^\*\*((\/[\w\.-]+)+)\/?$/,
  kg = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/,
  Pu = new Rs(1e4),
  Ru = function () {
    return !1;
  },
  Mt = function () {
    return null;
  };
function Po(e, t) {
  if (!e) return Mt;
  let i;
  typeof e != "string" ? i = e.pattern : i = e, i = i.trim();
  const r = t.ignoreCase ?? !1,
    s = t.ignoreCase ?? !tt,
    n = {
      ...t,
      equals: r ? jt : (c, h) => c === h,
      endsWith: r ? B1 : (c, h) => c.endsWith(h),
      isEqualOrParent: (c, h) => Ht(c, h, s)
    },
    o = `${r ? i.toLowerCase() : i}_${!!t.trimForExclusions}_${r}`;
  let a = Pu.get(o);
  if (a) return Au(a, e, n);
  let l;
  return xg.test(i) ? a = Lg(i.substring(4), i, n) : (l = Ig.exec(Ro(i, n))) ? a = Tg(l[1], i, n) : (t.trimForExclusions ? Rg : Pg).test(i) ? a = Cg(i, n) : (l = Ag.exec(Ro(i, n))) ? a = ku(l[1].substring(1), i, !0, n) : (l = kg.exec(Ro(i, n))) ? a = ku(l[1], i, !1, n) : a = Og(i, n), Pu.set(o, a), Au(a, e, n);
}
function Dg(e, t) {
  const i = t.length;
  if (i === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const r = it.charCodeAt(0),
    s = t.charCodeAt(i - 1) === r;
  let n = !0;
  for (let o = 0; o < i; o++) if (t.charCodeAt(o) > 127) {
    n = !1;
    break;
  }
  if (n) {
    const o = t.toLowerCase(),
      a = h => h >= 65 && h <= 90 ? h + 32 : h,
      l = a(o.charCodeAt(0)),
      c = i > 1 ? a(o.charCodeAt(i - 1)) : l;
    return {
      ...e,
      isEqualOrParent(h, f) {
        if (h.length < i) return !1;
        if (h.length > i) {
          const p = s ? i - 1 : i;
          if (h.charCodeAt(p) !== r) return !1;
        }
        let d = h.charCodeAt(0);
        if (d !== l) {
          if (d > 127) return Ht(h, t, !0);
          if (d = a(d), d !== l) return !1;
        }
        if (i > 1) {
          let p = h.charCodeAt(i - 1);
          if (p !== c) {
            if (p > 127) return Ht(h, t, !0);
            if (p = a(p), p !== c) return !1;
          }
        }
        for (let p = 0; p < i; p++) {
          const v = h.charCodeAt(p),
            y = o.charCodeAt(p);
          if (v === y) continue;
          if (v > 127) return Ht(h, t, !0);
          let E = v;
          if (E >= 65 && E <= 90 && (E += 32), E !== y) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(o, a) {
      return Ht(o, t, !0);
    }
  };
}
function Au(e, t, i) {
  if (typeof t == "string") return e;
  const r = t.base,
    s = r.length,
    o = i.ignoreCase ?? !tt ? Dg(i, r) : i,
    a = it.charCodeAt(0),
    l = function (c, h) {
      if (!o.isEqualOrParent(c, r)) return null;
      let f = s;
      for (; f < c.length && c.charCodeAt(f) === a;) f++;
      return e(c.substring(f), h);
    };
  return l.allBasenames = e.allBasenames, l.allPaths = e.allPaths, l.basenames = e.basenames, l.patterns = e.patterns, l;
}
function Ro(e, t) {
  return t.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function Lg(e, t, i) {
  return function (r, s) {
    return typeof r == "string" && i.endsWith(r, e) ? t : null;
  };
}
function Tg(e, t, i) {
  const r = `/${e}`,
    s = `\\${e}`,
    n = function (a, l) {
      return typeof a != "string" ? null : l ? i.equals(l, e) ? t : null : i.equals(a, e) || i.endsWith(a, r) || i.endsWith(a, s) ? t : null;
    },
    o = [e];
  return n.basenames = o, n.patterns = [t], n.allBasenames = o, n;
}
function Cg(e, t) {
  const i = Du(e.slice(1, -1).split(",").map(a => Po(a, t)).filter(a => a !== Mt), e),
    r = i.length;
  if (!r) return Mt;
  if (r === 1) return i[0];
  const s = function (a, l) {
      for (let c = 0, h = i.length; c < h; c++) if (i[c](a, l)) return e;
      return null;
    },
    n = i.find(a => !!a.allBasenames);
  n && (s.allBasenames = n.allBasenames);
  const o = i.reduce((a, l) => l.allPaths ? a.concat(l.allPaths) : a, []);
  return o.length && (s.allPaths = o), s;
}
function ku(e, t, i, r) {
  const s = it === ce.sep,
    n = s ? e : e.replace(bg, it),
    o = it + n,
    a = ce.sep + e;
  let l;
  return i ? l = function (c, h) {
    return typeof c == "string" && (r.equals(c, n) || r.endsWith(c, o) || !s && (r.equals(c, e) || r.endsWith(c, a))) ? t : null;
  } : l = function (c, h) {
    return typeof c == "string" && (r.equals(c, n) || !s && r.equals(c, e)) ? t : null;
  }, l.allPaths = [(i ? "*/" : "./") + e], l;
}
function Og(e, t) {
  try {
    const i = new RegExp(`^${Iu(e)}$`, t.ignoreCase ? "i" : void 0);
    return function (r) {
      return i.lastIndex = 0, typeof r == "string" && i.test(r) ? e : null;
    };
  } catch {
    return Mt;
  }
}
function Ug(e, t, i) {
  return !e || typeof t != "string" ? !1 : typeof i == "function" ? Ao(e)(t, void 0, i) : Ao(e, i)(t);
}
function Ao(e, t = {}) {
  if (!e) return Ru;
  if (typeof e == "string" || Ng(e)) {
    const i = Po(e, t);
    if (i === Mt) return Ru;
    const r = function (s, n) {
      return !!i(s, n);
    };
    return i.allBasenames && (r.allBasenames = i.allBasenames), i.allPaths && (r.allPaths = i.allPaths), r;
  }
  return Fg(e, t);
}
function Ng(e) {
  const t = e;
  return t ? typeof t.base == "string" && typeof t.pattern == "string" : !1;
}
function Fg(e, t) {
  const i = Du(Object.getOwnPropertyNames(e).map(a => Mg(a, e[a], t)).filter(a => a !== Mt)),
    r = i.length;
  if (!r) return Mt;
  if (!i.some(a => !!a.requiresSiblings)) {
    if (r === 1) return i[0];
    const a = function (h, f) {
        for (let d = 0, p = i.length; d < p; d++) {
          const v = i[d](h, f);
          if (typeof v == "string") return v;
        }
        return null;
      },
      l = i.find(h => !!h.allBasenames);
    l && (a.allBasenames = l.allBasenames);
    const c = i.reduce((h, f) => f.allPaths ? h.concat(f.allPaths) : h, []);
    return c.length && (a.allPaths = c), a;
  }
  const s = function (a, l, c) {
      let h, f;
      for (let d = 0, p = i.length; d < p; d++) {
        const v = i[d];
        v.requiresSiblings && c && (l || (l = Pt(a)), h || (h = l.substr(0, l.length - F1(a).length)));
        const y = v(a, l, h, c);
        if (typeof y == "string") return y;
        tu(y) && (f || (f = []), f.push(y));
      }
      return f ? (async () => {
        for (const d of f) {
          const p = await d;
          if (typeof p == "string") return p;
        }
        return null;
      })() : null;
    },
    n = i.find(a => !!a.allBasenames);
  n && (s.allBasenames = n.allBasenames);
  const o = i.reduce((a, l) => l.allPaths ? a.concat(l.allPaths) : a, []);
  return o.length && (s.allPaths = o), s;
}
function Mg(e, t, i) {
  if (t === !1) return Mt;
  const r = Po(e, i);
  if (r === Mt) return Mt;
  if (typeof t == "boolean") return r;
  if (t) {
    const s = t.when;
    if (typeof s == "string") {
      const n = (o, a, l, c) => {
        if (!c || !r(o, a)) return null;
        const h = s.replace("$(basename)", () => l),
          f = c(h);
        return tu(f) ? f.then(d => d ? e : null) : f ? e : null;
      };
      return n.requiresSiblings = !0, n;
    }
  }
  return r;
}
function Du(e, t) {
  const i = e.filter(a => !!a.basenames);
  if (i.length < 2) return e;
  const r = i.reduce((a, l) => {
    const c = l.basenames;
    return c ? a.concat(c) : a;
  }, []);
  let s;
  if (t) {
    s = [];
    for (let a = 0, l = r.length; a < l; a++) s.push(t);
  } else s = i.reduce((a, l) => {
    const c = l.patterns;
    return c ? a.concat(c) : a;
  }, []);
  const n = function (a, l) {
    if (typeof a != "string") return null;
    if (!l) {
      let h;
      for (h = a.length; h > 0; h--) {
        const f = a.charCodeAt(h - 1);
        if (f === 47 || f === 92) break;
      }
      l = a.substr(h);
    }
    const c = r.indexOf(l);
    return c !== -1 ? s[c] : null;
  };
  n.basenames = r, n.patterns = s, n.allBasenames = r;
  const o = e.filter(a => !a.basenames);
  return o.push(n), o;
}
function Lu(e, t) {
  return Hi(e, t, (i, r) => typeof i == "string" && typeof r == "string" ? i === r : typeof i != "string" && typeof r != "string" ? i.base === r.base && i.pattern === r.pattern : !1);
}
function Kr(e) {
  return Object.isFrozen(e) ? e : hg(e);
}