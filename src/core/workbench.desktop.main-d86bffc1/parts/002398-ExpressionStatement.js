yn.add(XOp.ExtensionsRegistry, new fBb());
var Iw = yn.as(XOp.ExtensionsRegistry);
tXo.registerSchema(YOp, iXo), tXo.registerSchema(Rnh, {
  properties: {
    extensionEnabledApiProposals: {
      description: k(12786, null),
      type: "object",
      properties: {},
      additionalProperties: {
        anyOf: [{
          type: "array",
          uniqueItems: !0,
          items: {
            type: "string",
            enum: Object.keys(YIt),
            markdownEnumDescriptions: Object.values(YIt).map(e => e.proposal)
          }
        }]
      }
    }
  }
}), Ui(), Ir(), we(), I(), nt(), pr();
var TL;
(e => {
  e.ExtensionFeaturesRegistry = "workbench.registry.extensionFeatures";
})(TL || (TL = {}));
var _Ie = vn("IExtensionFeaturesManagementService"),
  vBb = class {
    constructor() {
      this.extensionFeatures = new Map();
    }
    registerExtensionFeature(e) {
      if (this.extensionFeatures.has(e.id)) throw new Error(`Extension feature with id '${e.id}' already exists`);
      return this.extensionFeatures.set(e.id, e), {
        dispose: () => this.extensionFeatures.delete(e.id)
      };
    }
    getExtensionFeature(e) {
      return this.extensionFeatures.get(e);
    }
    getExtensionFeatures() {
      return Array.from(this.extensionFeatures.values());
    }
  };
yn.add(TL.ExtensionFeaturesRegistry, new vBb()), pr(), wm(), kg();
var ZOp = Iw.registerExtensionPoint({
    extensionPoint: "jsonValidation",
    defaultExtensionKind: ["workspace", "web"],
    jsonSchema: {
      description: k(2933, null),
      type: "array",
      defaultSnippets: [{
        body: [{
          fileMatch: "${1:file.json}",
          url: "${2:url}"
        }]
      }],
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            fileMatch: "${1:file.json}",
            url: "${2:url}"
          }
        }],
        properties: {
          fileMatch: {
            type: ["string", "array"],
            description: k(2934, null),
            items: {
              type: ["string"]
            }
          },
          url: {
            description: k(2935, null),
            type: "string"
          }
        }
      }
    }
  }),
  _Bb = class extends Ee {
    constructor() {
      super(), this._register(ZOp.setHandler(e => {
        for (const t of e) {
          const n = t.value,
            i = t.collector,
            r = t.description.extensionLocation;
          if (!n || !Array.isArray(n)) {
            i.error(k(2936, null));
            return;
          }
          n.forEach(s => {
            if (!ns(s.fileMatch) && !(Array.isArray(s.fileMatch) && s.fileMatch.every(ns))) {
              i.error(k(2937, null));
              return;
            }
            const o = s.url;
            if (!ns(o)) {
              i.error(k(2938, null));
              return;
            }
            if (o.startsWith("./")) try {
              const a = Zr(r, o);
              P3(a, r) || i.warn(k(2939, null, ZOp.name, a.toString(), r.path));
            } catch (a) {
              i.error(k(2940, null, a.message));
            } else if (!/^[^:/?#]+:\/\//.test(o)) {
              i.error(k(2941, null));
              return;
            }
          });
        }
      }));
    }
  },
  bBb = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.jsonValidation;
    }
    render(e) {
      const t = e.contributes?.jsonValidation || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(2942, null), k(2943, null)],
        i = t.map(r => [new Lc().appendMarkdown(`\`${Array.isArray(r.fileMatch) ? r.fileMatch.join(", ") : r.fileMatch}\``), r.url]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "jsonValidation",
  label: k(2944, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(bBb)
}), I(), ut(), oc(), Tm(), pr(), we(), wm(), kg();
var rXo = yn.as(Ibn.ColorContribution),
  Qfr = rXo.getColorReferenceSchema(),
  QOp = "^\\w+[.\\w+]*$",
  yBb = Iw.registerExtensionPoint({
    extensionPoint: "colors",
    jsonSchema: {
      description: k(13076, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: k(13077, null),
            pattern: QOp,
            patternErrorMessage: k(13078, null)
          },
          description: {
            type: "string",
            description: k(13079, null)
          },
          defaults: {
            type: "object",
            properties: {
              light: {
                description: k(13080, null),
                type: "string",
                anyOf: [Qfr, {
                  type: "string",
                  format: "color-hex"
                }]
              },
              dark: {
                description: k(13081, null),
                type: "string",
                anyOf: [Qfr, {
                  type: "string",
                  format: "color-hex"
                }]
              },
              highContrast: {
                description: k(13082, null),
                type: "string",
                anyOf: [Qfr, {
                  type: "string",
                  format: "color-hex"
                }]
              },
              highContrastLight: {
                description: k(13083, null),
                type: "string",
                anyOf: [Qfr, {
                  type: "string",
                  format: "color-hex"
                }]
              }
            },
            required: ["light", "dark"]
          }
        }
      }
    }
  }),
  SBb = class extends Ee {
    constructor() {
      super(), this._register(yBb.setHandler((e, t) => {
        for (const n of t.added) {
          const i = n.value,
            r = n.collector;
          if (!i || !Array.isArray(i)) {
            r.error(k(13084, null));
            return;
          }
          const s = (o, a) => o.length > 0 ? o[0] === "#" ? Ri.Format.CSS.parseHex(o) : o : (r.error(k(13085, null, a)), Ri.red);
          for (const o of i) {
            if (typeof o.id != "string" || o.id.length === 0) {
              r.error(k(13086, null));
              return;
            }
            if (!o.id.match(QOp)) {
              r.error(k(13087, null));
              return;
            }
            if (typeof o.description != "string" || o.id.length === 0) {
              r.error(k(13088, null));
              return;
            }
            const a = o.defaults;
            if (!a || typeof a != "object" || typeof a.light != "string" || typeof a.dark != "string") {
              r.error(k(13089, null));
              return;
            }
            if (a.highContrast && typeof a.highContrast != "string") {
              r.error(k(13090, null));
              return;
            }
            if (a.highContrastLight && typeof a.highContrastLight != "string") {
              r.error(k(13091, null));
              return;
            }
            rXo.registerColor(o.id, {
              light: s(a.light, "configuration.colors.defaults.light"),
              dark: s(a.dark, "configuration.colors.defaults.dark"),
              hcDark: s(a.highContrast ?? a.dark, "configuration.colors.defaults.highContrast"),
              hcLight: s(a.highContrastLight ?? a.light, "configuration.colors.defaults.highContrastLight")
            }, o.description);
          }
        }
        for (const n of t.removed) {
          const i = n.value;
          for (const r of i) rXo.deregisterColor(r.id);
        }
      }));
    }
  },
  kBb = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.colors;
    }
    render(e) {
      const t = e.contributes?.colors || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(13092, null), k(13093, null), k(13094, null), k(13095, null), k(13096, null)],
        i = s => s[0] === "#" ? Ri.fromHex(s) : void 0,
        r = t.sort((s, o) => s.id.localeCompare(o.id)).map(s => [new Lc().appendMarkdown(`\`${s.id}\``), s.description, i(s.defaults.dark) ?? new Lc().appendMarkdown(`\`${s.defaults.dark}\``), i(s.defaults.light) ?? new Lc().appendMarkdown(`\`${s.defaults.light}\``), i(s.defaults.highContrast) ?? new Lc().appendMarkdown(`\`${s.defaults.highContrast}\``)]);
      return {
        data: {
          headers: n,
          rows: r
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "colors",
  label: k(13097, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(kBb)
}), I(), ut(), hh(), pr(), Ar(), Ui(), ga(), we();
var zHn = yn.as(gds.IconContribution),
  wBb = zHn.getIconReferenceSchema(),
  JOp = `^${Ft.iconNameSegment}(-${Ft.iconNameSegment})+$`,
  CBb = Iw.registerExtensionPoint({
    extensionPoint: "icons",
    jsonSchema: {
      description: k(13157, null),
      type: "object",
      propertyNames: {
        pattern: JOp,
        description: k(13158, null),
        patternErrorMessage: k(13159, null)
      },
      additionalProperties: {
        type: "object",
        properties: {
          description: {
            type: "string",
            description: k(13160, null)
          },
          default: {
            anyOf: [wBb, {
              type: "object",
              properties: {
                fontPath: {
                  description: k(13161, null),
                  type: "string"
                },
                fontCharacter: {
                  description: k(13162, null),
                  type: "string"
                }
              },
              required: ["fontPath", "fontCharacter"],
              defaultSnippets: [{
                body: {
                  fontPath: "${1:myiconfont.woff}",
                  fontCharacter: "${2:\\\\E001}"
                }
              }]
            }],
            description: k(13163, null)
          }
        },
        required: ["description", "default"],
        defaultSnippets: [{
          body: {
            description: "${1:my icon}",
            default: {
              fontPath: "${2:myiconfont.woff}",
              fontCharacter: "${3:\\\\E001}"
            }
          }
        }]
      },
      defaultSnippets: [{
        body: {
          "${1:my-icon-id}": {
            description: "${2:my icon}",
            default: {
              fontPath: "${3:myiconfont.woff}",
              fontCharacter: "${4:\\\\E001}"
            }
          }
        }
      }]
    }
  }),
  TBb = class extends Ee {
    constructor() {
      super(), this._register(CBb.setHandler((e, t) => {
        for (const n of t.added) {
          const i = n.value,
            r = n.collector;
          if (!i || typeof i != "object") {
            r.error(k(13164, null));
            return;
          }
          for (const s in i) {
            if (!s.match(JOp)) {
              r.error(k(13165, null));
              return;
            }
            const o = i[s];
            if (typeof o.description != "string" || o.description.length === 0) {
              r.error(k(13166, null));
              return;
            }
            const a = o.default;
            if (typeof a == "string") zHn.registerIcon(s, {
              id: a
            }, o.description);else if (typeof a == "object" && typeof a.fontPath == "string" && typeof a.fontCharacter == "string") {
              const c = fD(a.fontPath).substring(1),
                l = EBb[c];
              if (!l) {
                r.warn(k(13167, null, c));
                return;
              }
              const u = n.description.extensionLocation,
                h = Zr(u, a.fontPath),
                p = IBb(n.description, a.fontPath),
                g = zHn.registerIconFont(p, {
                  src: [{
                    location: h,
                    format: l
                  }]
                });
              if (!P3(h, u)) {
                r.warn(k(13168, null, h.path, u.path));
                return;
              }
              zHn.registerIcon(s, {
                fontCharacter: a.fontCharacter,
                font: {
                  id: p,
                  definition: g
                }
              }, o.description);
            } else r.error(k(13169, null));
          }
        }
        for (const n of t.removed) {
          const i = n.value;
          for (const r in i) zHn.deregisterIcon(r);
        }
      }));
    }
  },
  EBb = {
    ttf: "truetype",
    woff: "woff",
    woff2: "woff2"
  };
function IBb(e, t) {
  return su.join(e.identifier.value, t);
}
I(), ut(), I(), gn(), Tm(), Ct(), we(), ut(), F3(), pr();
var xBb = "*",
  eFp = ":",
  tFp = ".",
  Jfr = "\\w+[-_\\w+]*",
  lot = `^${Jfr}$`,
  ABb = `^(${Jfr}|\\*)(\\${tFp}${Jfr})*(${eFp}${Jfr})?$`,
  RBb = "^(\\s*(italic|bold|underline|strikethrough))*\\s*$",
  iOe = class {
    constructor(e, t, n, i, r) {
      this.foreground = e, this.bold = t, this.underline = n, this.strikethrough = i, this.italic = r;
    }
  };
(e => {
  function t(a) {
    return {
      _foreground: a.foreground === void 0 ? null : Ri.Format.CSS.formatHexA(a.foreground, !0),
      _bold: a.bold === void 0 ? null : a.bold,
      _underline: a.underline === void 0 ? null : a.underline,
      _italic: a.italic === void 0 ? null : a.italic,
      _strikethrough: a.strikethrough === void 0 ? null : a.strikethrough
    };
  }
  e.toJSONObject = t;
  function n(a) {
    if (a) {
      const c = u => typeof u == "boolean" ? u : void 0,
        l = u => typeof u == "string" ? Ri.fromHex(u) : void 0;
      return new e(l(a._foreground), c(a._bold), c(a._underline), c(a._strikethrough), c(a._italic));
    }
  }
  e.fromJSONObject = n;
  function i(a, c) {
    return a === c ? !0 : a !== void 0 && c !== void 0 && (a.foreground instanceof Ri ? a.foreground.equals(c.foreground) : c.foreground === void 0) && a.bold === c.bold && a.underline === c.underline && a.strikethrough === c.strikethrough && a.italic === c.italic;
  }
  e.equals = i;
  function r(a) {
    return a instanceof e;
  }
  e.is = r;
  function s(a) {
    return new e(a.foreground, a.bold, a.underline, a.strikethrough, a.italic);
  }
  e.fromData = s;
  function o(a, c, l, u, h, p) {
    let g;
    if (a !== void 0 && (g = Ri.fromHex(a)), c !== void 0) {
      l = p = u = h = !1;
      const f = /italic|bold|underline|strikethrough/g;
      let v;
      for (; v = f.exec(c);) switch (v[0]) {
        case "bold":
          l = !0;
          break;
        case "italic":
          p = !0;
          break;
        case "underline":
          u = !0;
          break;
        case "strikethrough":
          h = !0;
          break;
      }
    }
    return new e(g, l, u, h, p);
  }
  e.fromSettings = o;
})(iOe || (iOe = {}));
var KHn;
(e => {
  function t(s, o) {
    if (o && typeof o._selector == "string" && o._style) {
      const a = iOe.fromJSONObject(o._style);
      if (a) try {
        return {
          selector: s.parseTokenSelector(o._selector),
          style: a
        };
      } catch {}
    }
  }
  e.fromJSONObject = t;
  function n(s) {
    return {
      _selector: s.selector.id,
      _style: iOe.toJSONObject(s.style)
    };
  }
  e.toJSONObject = n;
  function i(s, o) {
    return s === o ? !0 : s !== void 0 && o !== void 0 && s.selector && o.selector && s.selector.id === o.selector.id && iOe.equals(s.style, o.style);
  }
  e.equals = i;
  function r(s) {
    return s && s.selector && typeof s.selector.id == "string" && iOe.is(s.style);
  }
  e.is = r;
})(KHn || (KHn = {}));
var MBb = {
    TokenClassificationContribution: "base.contributions.tokenClassification"
  },
  DBb = class extends Ee {
    constructor() {
      super(), this._onDidChangeSchema = this._register(new be()), this.onDidChangeSchema = this._onDidChangeSchema.event, this.currentTypeNumber = 0, this.currentModifierBit = 1, this.tokenStylingDefaultRules = [], this.tokenStylingSchema = {
        type: "object",
        properties: {},
        patternProperties: {
          [ABb]: oXo()
        },
        additionalProperties: !1,
        definitions: {
          style: {
            type: "object",
            description: k(2547, null),
            properties: {
              foreground: {
                type: "string",
                description: k(2548, null),
                format: "color-hex",
                default: "#ff0000"
              },
              background: {
                type: "string",
                deprecationMessage: k(2549, null)
              },
              fontStyle: {
                type: "string",
                description: k(2550, null),
                pattern: RBb,
                patternErrorMessage: k(2551, null),
                defaultSnippets: [{
                  label: k(2552, null),
                  bodyText: '""'
                }, {
                  body: "italic"
                }, {
                  body: "bold"
                }, {
                  body: "underline"
                }, {
                  body: "strikethrough"
                }, {
                  body: "italic bold"
                }, {
                  body: "italic underline"
                }, {
                  body: "italic strikethrough"
                }, {
                  body: "bold underline"
                }, {
                  body: "bold strikethrough"
                }, {
                  body: "underline strikethrough"
                }, {
                  body: "italic bold underline"
                }, {
                  body: "italic bold strikethrough"
                }, {
                  body: "italic underline strikethrough"
                }, {
                  body: "bold underline strikethrough"
                }, {
                  body: "italic bold underline strikethrough"
                }]
              },
              bold: {
                type: "boolean",
                description: k(2553, null)
              },
              italic: {
                type: "boolean",
                description: k(2554, null)
              },
              underline: {
                type: "boolean",
                description: k(2555, null)
              },
              strikethrough: {
                type: "boolean",
                description: k(2556, null)
              }
            },
            defaultSnippets: [{
              body: {
                foreground: "${1:#FF0000}",
                fontStyle: "${2:bold}"
              }
            }]
          }
        }
      }, this.tokenTypeById = Object.create(null), this.tokenModifierById = Object.create(null), this.typeHierarchy = Object.create(null);
    }
    registerTokenType(e, t, n, i) {
      if (!e.match(lot)) throw new Error("Invalid token type id.");
      if (n && !n.match(lot)) throw new Error("Invalid token super type id.");
      const s = {
        num: this.currentTypeNumber++,
        id: e,
        superType: n,
        description: t,
        deprecationMessage: i
      };
      this.tokenTypeById[e] = s;
      const o = oXo(t, i);
      this.tokenStylingSchema.properties[e] = o, this.typeHierarchy = Object.create(null);
    }
    registerTokenModifier(e, t, n) {
      if (!e.match(lot)) throw new Error("Invalid token modifier id.");
      const i = this.currentModifierBit;
      this.currentModifierBit = this.currentModifierBit * 2;
      const r = {
        num: i,
        id: e,
        description: t,
        deprecationMessage: n
      };
      this.tokenModifierById[e] = r, this.tokenStylingSchema.properties[`*.${e}`] = oXo(t, n);
    }
    parseTokenSelector(e, t) {
      const n = sXo(e, t);
      return n.type ? {
        match: (i, r, s) => {
          let o = 0;
          if (n.language !== void 0) {
            if (n.language !== s) return -1;
            o += 10;
          }
          if (n.type !== xBb) {
            const c = this.getTypeHierarchy(i).indexOf(n.type);
            if (c === -1) return -1;
            o += 100 - c;
          }
          for (const a of n.modifiers) if (r.indexOf(a) === -1) return -1;
          return o + n.modifiers.length * 100;
        },
        id: `${[n.type, ...n.modifiers.sort()].join(".")}${n.language !== void 0 ? ":" + n.language : ""}`
      } : {
        match: () => -1,
        id: "$invalid"
      };
    }
    registerTokenStyleDefault(e, t) {
      this.tokenStylingDefaultRules.push({
        selector: e,
        defaults: t
      });
    }
    deregisterTokenStyleDefault(e) {
      const t = e.id;
      this.tokenStylingDefaultRules = this.tokenStylingDefaultRules.filter(n => n.selector.id !== t);
    }
    deregisterTokenType(e) {
      delete this.tokenTypeById[e], delete this.tokenStylingSchema.properties[e], this.typeHierarchy = Object.create(null);
    }
    deregisterTokenModifier(e) {
      delete this.tokenModifierById[e], delete this.tokenStylingSchema.properties[`*.${e}`];
    }
    getTokenTypes() {
      return Object.keys(this.tokenTypeById).map(e => this.tokenTypeById[e]);
    }
    getTokenModifiers() {
      return Object.keys(this.tokenModifierById).map(e => this.tokenModifierById[e]);
    }
    getTokenStylingSchema() {
      return this.tokenStylingSchema;
    }
    getTokenStylingDefaultRules() {
      return this.tokenStylingDefaultRules;
    }
    getTypeHierarchy(e) {
      let t = this.typeHierarchy[e];
      if (!t) {
        this.typeHierarchy[e] = t = [e];
        let n = this.tokenTypeById[e];
        for (; n && n.superType;) t.push(n.superType), n = this.tokenTypeById[n.superType];
      }
      return t;
    }
    toString() {
      const e = (t, n) => {
        const i = t.indexOf(".") === -1 ? 0 : 1,
          r = n.indexOf(".") === -1 ? 0 : 1;
        return i !== r ? i - r : t.localeCompare(n);
      };
      return Object.keys(this.tokenTypeById).sort(e).map(t => `- \`${t}\`: ${this.tokenTypeById[t].description}`).join(`
`);
    }
  },
  nFp = eFp.charCodeAt(0),
  PBb = tFp.charCodeAt(0);
function sXo(e, t) {
  let n = e.length,
    i = t;
  const r = [];
  for (let o = n - 1; o >= 0; o--) {
    const a = e.charCodeAt(o);
    if (a === nFp || a === PBb) {
      const c = e.substring(o + 1, n);
      n = o, a === nFp ? i = c : r.push(c);
    }
  }
  return {
    type: e.substring(0, n),
    modifiers: r,
    language: i
  };
}
var evr = LBb();
yn.add(MBb.TokenClassificationContribution, evr);
function LBb() {
  const e = new DBb();
  function t(i, r, s = [], o, a) {
    return e.registerTokenType(i, r, o, a), s && n(i, s), i;
  }
  function n(i, r) {
    try {
      const s = e.parseTokenSelector(i);
      e.registerTokenStyleDefault(s, {
        scopesToProbe: r
      });
    } catch (s) {
      console.log(s);
    }
  }
  return t("comment", k(2557, null), [["comment"]]), t("string", k(2558, null), [["string"]]), t("keyword", k(2559, null), [["keyword.control"]]), t("number", k(2560, null), [["constant.numeric"]]), t("regexp", k(2561, null), [["constant.regexp"]]), t("operator", k(2562, null), [["keyword.operator"]]), t("namespace", k(2563, null), [["entity.name.namespace"]]), t("type", k(2564, null), [["entity.name.type"], ["support.type"]]), t("struct", k(2565, null), [["entity.name.type.struct"]]), t("class", k(2566, null), [["entity.name.type.class"], ["support.class"]]), t("interface", k(2567, null), [["entity.name.type.interface"]]), t("enum", k(2568, null), [["entity.name.type.enum"]]), t("typeParameter", k(2569, null), [["entity.name.type.parameter"]]), t("function", k(2570, null), [["entity.name.function"], ["support.function"]]), t("member", k(2571, null), [], "method", "Deprecated use `method` instead"), t("method", k(2572, null), [["entity.name.function.member"], ["support.function"]]), t("macro", k(2573, null), [["entity.name.function.preprocessor"]]), t("variable", k(2574, null), [["variable.other.readwrite"], ["entity.name.variable"]]), t("parameter", k(2575, null), [["variable.parameter"]]), t("property", k(2576, null), [["variable.other.property"]]), t("enumMember", k(2577, null), [["variable.other.enummember"]]), t("event", k(2578, null), [["variable.other.event"]]), t("decorator", k(2579, null), [["entity.name.decorator"], ["entity.name.function"]]), t("label", k(2580, null), void 0), e.registerTokenModifier("declaration", k(2581, null), void 0), e.registerTokenModifier("documentation", k(2582, null), void 0), e.registerTokenModifier("static", k(2583, null), void 0), e.registerTokenModifier("abstract", k(2584, null), void 0), e.registerTokenModifier("deprecated", k(2585, null), void 0), e.registerTokenModifier("modification", k(2586, null), void 0), e.registerTokenModifier("async", k(2587, null), void 0), e.registerTokenModifier("readonly", k(2588, null), void 0), n("variable.readonly", [["variable.other.constant"]]), n("property.readonly", [["variable.other.constant.property"]]), n("type.defaultLibrary", [["support.type"]]), n("class.defaultLibrary", [["support.class"]]), n("interface.defaultLibrary", [["support.class"]]), n("variable.defaultLibrary", [["support.variable"], ["support.other.variable"]]), n("variable.defaultLibrary.readonly", [["support.constant"]]), n("property.defaultLibrary", [["support.variable.property"]]), n("property.defaultLibrary.readonly", [["support.constant.property"]]), n("function.defaultLibrary", [["support.function"]]), n("member.defaultLibrary", [["support.function"]]), e;
}
function iFp() {
  return evr;
}
function oXo(e, t) {
  return {
    description: e,
    deprecationMessage: t,
    defaultSnippets: [{
      body: "${1:#ff0000}"
    }],
    anyOf: [{
      type: "string",
      format: "color-hex"
    }, {
      $ref: "#/definitions/style"
    }]
  };
}
var tvr = "vscode://schemas/token-styling",
  rFp = yn.as(p2.JSONContribution);
rFp.registerSchema(tvr, evr.getTokenStylingSchema());
var sFp = new sc(() => rFp.notifySchemaChanged(tvr), 200);
evr.onDidChangeSchema(() => {
  sFp.isScheduled() || sFp.schedule();
}), we();
var uot = iFp(),
  NBb = Iw.registerExtensionPoint({
    extensionPoint: "semanticTokenTypes",
    jsonSchema: {
      description: k(13234, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: k(13235, null),
            pattern: lot,
            patternErrorMessage: k(13236, null)
          },
          superType: {
            type: "string",
            description: k(13237, null),
            pattern: lot,
            patternErrorMessage: k(13238, null)
          },
          description: {
            type: "string",
            description: k(13239, null)
          }
        }
      }
    }
  }),
  OBb = Iw.registerExtensionPoint({
    extensionPoint: "semanticTokenModifiers",
    jsonSchema: {
      description: k(13240, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: k(13241, null),
            pattern: lot,
            patternErrorMessage: k(13242, null)
          },
          description: {
            description: k(13243, null)
          }
        }
      }
    }
  }),
  FBb = Iw.registerExtensionPoint({
    extensionPoint: "semanticTokenScopes",
    jsonSchema: {
      description: k(13244, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          language: {
            description: k(13245, null),
            type: "string"
          },
          scopes: {
            description: k(13246, null),
            type: "object",
            additionalProperties: {
              type: "array",
              items: {
                type: "string"
              }
            }
          }
        }
      }
    }
  }),
  BBb = class extends Ee {
    constructor() {
      super();
      function e(t, n, i) {
        if (typeof t.id != "string" || t.id.length === 0) return i.error(k(13247, null, n)), !1;
        if (!t.id.match(lot)) return i.error(k(13248, null, n)), !1;
        const r = t.superType;
        return r && !r.match(lot) ? (i.error(k(13249, null, n)), !1) : typeof t.description != "string" || t.id.length === 0 ? (i.error(k(13250, null, n)), !1) : !0;
      }
      this._register(NBb.setHandler((t, n) => {
        for (const i of n.added) {
          const r = i.value,
            s = i.collector;
          if (!r || !Array.isArray(r)) {
            s.error(k(13251, null));
            return;
          }
          for (const o of r) e(o, "semanticTokenType", s) && uot.registerTokenType(o.id, o.description, o.superType);
        }
        for (const i of n.removed) {
          const r = i.value;
          for (const s of r) uot.deregisterTokenType(s.id);
        }
      })), this._register(OBb.setHandler((t, n) => {
        for (const i of n.added) {
          const r = i.value,
            s = i.collector;
          if (!r || !Array.isArray(r)) {
            s.error(k(13252, null));
            return;
          }
          for (const o of r) e(o, "semanticTokenModifier", s) && uot.registerTokenModifier(o.id, o.description);
        }
        for (const i of n.removed) {
          const r = i.value;
          for (const s of r) uot.deregisterTokenModifier(s.id);
        }
      })), this._register(FBb.setHandler((t, n) => {
        for (const i of n.added) {
          const r = i.value,
            s = i.collector;
          if (!r || !Array.isArray(r)) {
            s.error(k(13253, null));
            return;
          }
          for (const o of r) {
            if (o.language && typeof o.language != "string") {
              s.error(k(13254, null));
              continue;
            }
            if (!o.scopes || typeof o.scopes != "object") {
              s.error(k(13255, null));
              continue;
            }
            for (const a in o.scopes) {
              const c = o.scopes[a];
              if (!Array.isArray(c) || c.some(l => typeof l != "string")) {
                s.error(k(13256, null));
                continue;
              }
              try {
                const l = uot.parseTokenSelector(a, o.language);
                uot.registerTokenStyleDefault(l, {
                  scopesToProbe: c.map(u => u.split(" "))
                });
              } catch {
                s.error(k(13257, null, a));
              }
            }
          }
        }
        for (const i of n.removed) {
          const r = i.value;
          for (const s of r) for (const o in s.scopes) {
            const a = s.scopes[o];
            try {
              const c = uot.parseTokenSelector(o, s.language);
              uot.registerTokenStyleDefault(c, {
                scopesToProbe: a.map(l => l.split(" "))
              });
            } catch {}
          }
        }
      }));
    }
  };
I(), ut(), YE(), Ir(), fYe(), VT(), El(), F3(), pr(), mc(), I(), ut();
function XIt(e) {
  switch (e) {
    case 1:
      return k(114, null);
    case 2:
      return k(115, null);
    case 3:
      return k(116, null);
    case 4:
      return k(117, null);
    case 5:
      return k(118, null);
    case 6:
      return k(119, null);
    case 7:
      return k(120, null);
    case 8:
      return k(121, null);
    case 9:
      return k(122, null);
    default:
      return "";
  }
}
I(), qn(), Ls(), Qt(), nt(), I(), Fo(), eo();
async function oFp(e, t, n) {
  let i = n && n.get("storage.serviceMachineId", -1) || null;
  if (i) return i;
  try {
    const s = (await t.readFile(e.serviceMachineIdResource)).value.toString();
    i = Kbn(s) ? s : null;
  } catch {
    i = null;
  }
  if (!i) {
    i = zn();
    try {
      await t.writeFile(e.serviceMachineIdResource, Ai.fromString(i));
    } catch {}
  }
  return n?.store("storage.serviceMachineId", i, -1, 1), i;
}
_4(), hi(), I(), nt();
var aSe = vn("IExtensionGalleryManifestService"),
  YHn = "extensions.gallery.serviceUrl";
function bIe(e, t) {
  const [n, i] = t.split("/");
  for (const r of e.resources) {
    const [s, o] = r.type.split("/");
    if (s === n) {
      if (!i || o === i) return r.id;
      break;
    }
  }
}
we();
var UBb = "/web-extension-resource/",
  dot = vn("extensionResourceLoaderService"),
  $Bb = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._fileService = e, this._storageService = t, this._productService = n, this._environmentService = i, this._configurationService = r, this._extensionGalleryManifestService = s, this._logService = o, this._initPromise = this._init();
    }
    async _init() {
      try {
        const e = await this._extensionGalleryManifestService.getExtensionGalleryManifest();
        this.resolve(e), this._register(this._extensionGalleryManifestService.onDidChangeExtensionGalleryManifest(() => this.resolve(e)));
      } catch (e) {
        this._logService.error(e);
      }
    }
    resolve(e) {
      this._extensionGalleryResourceUrlTemplate = e ? bIe(e, "ExtensionResourceUriTemplate") : void 0, this._extensionGalleryAuthority = this._extensionGalleryResourceUrlTemplate ? this._getExtensionGalleryAuthority(Ae.parse(this._extensionGalleryResourceUrlTemplate)) : void 0;
    }
    async supportsExtensionGalleryResources() {
      return await this._initPromise, this._extensionGalleryResourceUrlTemplate !== void 0;
    }
    async getExtensionGalleryResourceURL({
      publisher: e,
      name: t,
      version: n,
      targetPlatform: i
    }, r) {
      if (await this._initPromise, this._extensionGalleryResourceUrlTemplate) {
        const s = Ae.parse(Qmt(this._extensionGalleryResourceUrlTemplate, {
          publisher: e,
          name: t,
          version: i !== void 0 && i !== "undefined" && i !== "unknown" && i !== "universal" ? `${n}+${i}` : n,
          path: "extension"
        }));
        return this._isWebExtensionResourceEndPoint(s) ? s.with({
          scheme: NCe.getPreferredWebSchema()
        }) : s;
      }
    }
    async isExtensionGalleryResource(e) {
      return await this._initPromise, !!this._extensionGalleryAuthority && this._extensionGalleryAuthority === this._getExtensionGalleryAuthority(e);
    }
    async getExtensionGalleryRequestHeaders() {
      const e = {
        "X-Client-Name": `${this._productService.applicationName}${Fl ? "-web" : ""}`,
        "X-Client-Version": this._productService.version
      };
      return E1t(this._productService, this._environmentService) && S9n(this._configurationService) === 3 && (e["X-Machine-Id"] = await this._getServiceMachineId()), this._productService.commit && (e["X-Client-Commit"] = this._productService.commit), e;
    }
    _getServiceMachineId() {
      return this._serviceMachineIdPromise || (this._serviceMachineIdPromise = oFp(this._environmentService, this._fileService, this._storageService)), this._serviceMachineIdPromise;
    }
    _getExtensionGalleryAuthority(e) {
      if (this._isWebExtensionResourceEndPoint(e)) return e.authority;
      const t = e.authority.indexOf(".");
      return t !== -1 ? e.authority.substring(t + 1) : void 0;
    }
    _isWebExtensionResourceEndPoint(e) {
      const t = e.path,
        n = NCe.getServerRootPath();
      return t.startsWith(n) && t.startsWith(UBb, n.length);
    }
  };
t_(), we();
function aFp(e) {
  if (!Array.isArray(e)) return !1;
  for (let t = 0, n = e.length; t < n; t++) if (typeof e[t] != "string") return !1;
  return !0;
}
function XHn(e) {
  return aFp(e) && e.length === 2;
}