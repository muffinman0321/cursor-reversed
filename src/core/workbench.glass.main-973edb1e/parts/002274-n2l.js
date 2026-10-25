function n2l(t, e) {
  let n = t.length,
    i = e;
  const r = [];
  for (let o = n - 1; o >= 0; o--) {
    const a = t.charCodeAt(o);
    if (a === o2l || a === Sag) {
      const l = t.substring(o + 1, n);
      n = o, a === o2l ? i = l : r.push(l);
    }
  }
  return {
    type: t.substring(0, n),
    modifiers: r,
    language: i
  };
}
function mA0() {
  const t = new yag();
  function e(i, r, s = [], o, a) {
    return t.registerTokenType(i, r, o, a), s && n(i, s), i;
  }
  function n(i, r) {
    try {
      const s = t.parseTokenSelector(i);
      t.registerTokenStyleDefault(s, {
        scopesToProbe: r
      });
    } catch (s) {
      console.log(s);
    }
  }
  return e("comment", D(2557, null), [["comment"]]), e("string", D(2558, null), [["string"]]), e("keyword", D(2559, null), [["keyword.control"]]), e("number", D(2560, null), [["constant.numeric"]]), e("regexp", D(2561, null), [["constant.regexp"]]), e("operator", D(2562, null), [["keyword.operator"]]), e("namespace", D(2563, null), [["entity.name.namespace"]]), e("type", D(2564, null), [["entity.name.type"], ["support.type"]]), e("struct", D(2565, null), [["entity.name.type.struct"]]), e("class", D(2566, null), [["entity.name.type.class"], ["support.class"]]), e("interface", D(2567, null), [["entity.name.type.interface"]]), e("enum", D(2568, null), [["entity.name.type.enum"]]), e("typeParameter", D(2569, null), [["entity.name.type.parameter"]]), e("function", D(2570, null), [["entity.name.function"], ["support.function"]]), e("member", D(2571, null), [], "method", "Deprecated use `method` instead"), e("method", D(2572, null), [["entity.name.function.member"], ["support.function"]]), e("macro", D(2573, null), [["entity.name.function.preprocessor"]]), e("variable", D(2574, null), [["variable.other.readwrite"], ["entity.name.variable"]]), e("parameter", D(2575, null), [["variable.parameter"]]), e("property", D(2576, null), [["variable.other.property"]]), e("enumMember", D(2577, null), [["variable.other.enummember"]]), e("event", D(2578, null), [["variable.other.event"]]), e("decorator", D(2579, null), [["entity.name.decorator"], ["entity.name.function"]]), e("label", D(2580, null), void 0), t.registerTokenModifier("declaration", D(2581, null), void 0), t.registerTokenModifier("documentation", D(2582, null), void 0), t.registerTokenModifier("static", D(2583, null), void 0), t.registerTokenModifier("abstract", D(2584, null), void 0), t.registerTokenModifier("deprecated", D(2585, null), void 0), t.registerTokenModifier("modification", D(2586, null), void 0), t.registerTokenModifier("async", D(2587, null), void 0), t.registerTokenModifier("readonly", D(2588, null), void 0), n("variable.readonly", [["variable.other.constant"]]), n("property.readonly", [["variable.other.constant.property"]]), n("type.defaultLibrary", [["support.type"]]), n("class.defaultLibrary", [["support.class"]]), n("interface.defaultLibrary", [["support.class"]]), n("variable.defaultLibrary", [["support.variable"], ["support.other.variable"]]), n("variable.defaultLibrary.readonly", [["support.constant"]]), n("property.defaultLibrary", [["support.variable.property"]]), n("property.defaultLibrary.readonly", [["support.constant.property"]]), n("function.defaultLibrary", [["support.function"]]), n("member.defaultLibrary", [["support.function"]]), t;
}
function fag() {
  return p3i;
}
function i2l(t, e) {
  return {
    description: t,
    deprecationMessage: e,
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
var gag,
  r2l,
  s2l,
  d3i,
  Pct,
  vag,
  _ag,
  O9e,
  h3i,
  bag,
  yag,
  o2l,
  Sag,
  p3i,
  m3i,
  a2l,
  l2l,
  f3i = L({
    "tokenClassificationRegistry.js"() {
      "use strict";

      E(), Xn(), pb(), qt(), Ve(), Lt(), hW(), To(), gag = "*", r2l = ":", s2l = ".", d3i = "\\w+[-_\\w+]*", Pct = `^${d3i}$`, vag = `^(${d3i}|\\*)(\\${s2l}${d3i})*(${r2l}${d3i})?$`, _ag = "^(\\s*(italic|bold|underline|strikethrough))*\\s*$", O9e = class {
        constructor(t, e, n, i, r) {
          this.foreground = t, this.bold = e, this.underline = n, this.strikethrough = i, this.italic = r;
        }
      }, (t => {
        function e(a) {
          return {
            _foreground: a.foreground === void 0 ? null : hs.Format.CSS.formatHexA(a.foreground, !0),
            _bold: a.bold === void 0 ? null : a.bold,
            _underline: a.underline === void 0 ? null : a.underline,
            _italic: a.italic === void 0 ? null : a.italic,
            _strikethrough: a.strikethrough === void 0 ? null : a.strikethrough
          };
        }
        t.toJSONObject = e;
        function n(a) {
          if (a) {
            const l = u => typeof u == "boolean" ? u : void 0,
              c = u => typeof u == "string" ? hs.fromHex(u) : void 0;
            return new t(c(a._foreground), l(a._bold), l(a._underline), l(a._strikethrough), l(a._italic));
          }
        }
        t.fromJSONObject = n;
        function i(a, l) {
          return a === l ? !0 : a !== void 0 && l !== void 0 && (a.foreground instanceof hs ? a.foreground.equals(l.foreground) : l.foreground === void 0) && a.bold === l.bold && a.underline === l.underline && a.strikethrough === l.strikethrough && a.italic === l.italic;
        }
        t.equals = i;
        function r(a) {
          return a instanceof t;
        }
        t.is = r;
        function s(a) {
          return new t(a.foreground, a.bold, a.underline, a.strikethrough, a.italic);
        }
        t.fromData = s;
        function o(a, l, c, u, d, h) {
          let p;
          if (a !== void 0 && (p = hs.fromHex(a)), l !== void 0) {
            c = h = u = d = !1;
            const f = /italic|bold|underline|strikethrough/g;
            let g;
            for (; g = f.exec(l);) switch (g[0]) {
              case "bold":
                c = !0;
                break;
              case "italic":
                h = !0;
                break;
              case "underline":
                u = !0;
                break;
              case "strikethrough":
                d = !0;
                break;
            }
          }
          return new t(p, c, u, d, h);
        }
        t.fromSettings = o;
      })(O9e || (O9e = {})), (t => {
        function e(s, o) {
          if (o && typeof o._selector == "string" && o._style) {
            const a = O9e.fromJSONObject(o._style);
            if (a) try {
              return {
                selector: s.parseTokenSelector(o._selector),
                style: a
              };
            } catch {}
          }
        }
        t.fromJSONObject = e;
        function n(s) {
          return {
            _selector: s.selector.id,
            _style: O9e.toJSONObject(s.style)
          };
        }
        t.toJSONObject = n;
        function i(s, o) {
          return s === o ? !0 : s !== void 0 && o !== void 0 && s.selector && o.selector && s.selector.id === o.selector.id && O9e.equals(s.style, o.style);
        }
        t.equals = i;
        function r(s) {
          return s && s.selector && typeof s.selector.id == "string" && O9e.is(s.style);
        }
        t.is = r;
      })(h3i || (h3i = {})), bag = {
        TokenClassificationContribution: "base.contributions.tokenClassification"
      }, yag = class extends at {
        constructor() {
          super(), this._onDidChangeSchema = this._register(new Ze()), this.onDidChangeSchema = this._onDidChangeSchema.event, this.currentTypeNumber = 0, this.currentModifierBit = 1, this.tokenStylingDefaultRules = [], this.tokenStylingSchema = {
            type: "object",
            properties: {},
            patternProperties: {
              [vag]: i2l()
            },
            additionalProperties: !1,
            definitions: {
              style: {
                type: "object",
                description: D(2547, null),
                properties: {
                  foreground: {
                    type: "string",
                    description: D(2548, null),
                    format: "color-hex",
                    default: "#ff0000"
                  },
                  background: {
                    type: "string",
                    deprecationMessage: D(2549, null)
                  },
                  fontStyle: {
                    type: "string",
                    description: D(2550, null),
                    pattern: _ag,
                    patternErrorMessage: D(2551, null),
                    defaultSnippets: [{
                      label: D(2552, null),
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
                    description: D(2553, null)
                  },
                  italic: {
                    type: "boolean",
                    description: D(2554, null)
                  },
                  underline: {
                    type: "boolean",
                    description: D(2555, null)
                  },
                  strikethrough: {
                    type: "boolean",
                    description: D(2556, null)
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
        registerTokenType(t, e, n, i) {
          if (!t.match(Pct)) throw new Error("Invalid token type id.");
          if (n && !n.match(Pct)) throw new Error("Invalid token super type id.");
          const s = {
            num: this.currentTypeNumber++,
            id: t,
            superType: n,
            description: e,
            deprecationMessage: i
          };
          this.tokenTypeById[t] = s;
          const o = i2l(e, i);
          this.tokenStylingSchema.properties[t] = o, this.typeHierarchy = Object.create(null);
        }
        registerTokenModifier(t, e, n) {
          if (!t.match(Pct)) throw new Error("Invalid token modifier id.");
          const i = this.currentModifierBit;
          this.currentModifierBit = this.currentModifierBit * 2;
          const r = {
            num: i,
            id: t,
            description: e,
            deprecationMessage: n
          };
          this.tokenModifierById[t] = r, this.tokenStylingSchema.properties[`*.${t}`] = i2l(e, n);
        }
        parseTokenSelector(t, e) {
          const n = n2l(t, e);
          return n.type ? {
            match: (i, r, s) => {
              let o = 0;
              if (n.language !== void 0) {
                if (n.language !== s) return -1;
                o += 10;
              }
              if (n.type !== gag) {
                const l = this.getTypeHierarchy(i).indexOf(n.type);
                if (l === -1) return -1;
                o += 100 - l;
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
        registerTokenStyleDefault(t, e) {
          this.tokenStylingDefaultRules.push({
            selector: t,
            defaults: e
          });
        }
        deregisterTokenStyleDefault(t) {
          const e = t.id;
          this.tokenStylingDefaultRules = this.tokenStylingDefaultRules.filter(n => n.selector.id !== e);
        }
        deregisterTokenType(t) {
          delete this.tokenTypeById[t], delete this.tokenStylingSchema.properties[t], this.typeHierarchy = Object.create(null);
        }
        deregisterTokenModifier(t) {
          delete this.tokenModifierById[t], delete this.tokenStylingSchema.properties[`*.${t}`];
        }
        getTokenTypes() {
          return Object.keys(this.tokenTypeById).map(t => this.tokenTypeById[t]);
        }
        getTokenModifiers() {
          return Object.keys(this.tokenModifierById).map(t => this.tokenModifierById[t]);
        }
        getTokenStylingSchema() {
          return this.tokenStylingSchema;
        }
        getTokenStylingDefaultRules() {
          return this.tokenStylingDefaultRules;
        }
        getTypeHierarchy(t) {
          let e = this.typeHierarchy[t];
          if (!e) {
            this.typeHierarchy[t] = e = [t];
            let n = this.tokenTypeById[t];
            for (; n && n.superType;) e.push(n.superType), n = this.tokenTypeById[n.superType];
          }
          return e;
        }
        toString() {
          const t = (e, n) => {
            const i = e.indexOf(".") === -1 ? 0 : 1,
              r = n.indexOf(".") === -1 ? 0 : 1;
            return i !== r ? i - r : e.localeCompare(n);
          };
          return Object.keys(this.tokenTypeById).sort(t).map(e => `- \`${e}\`: ${this.tokenTypeById[e].description}`).join(`
`);
        }
      }, o2l = r2l.charCodeAt(0), Sag = s2l.charCodeAt(0), p3i = mA0(), Ui.add(bag.TokenClassificationContribution, p3i), m3i = "vscode://schemas/token-styling", a2l = Ui.as(w8.JSONContribution), a2l.registerSchema(m3i, p3i.getTokenStylingSchema()), l2l = new Wu(() => a2l.notifySchemaChanged(m3i), 200), p3i.onDidChangeSchema(() => {
        l2l.isScheduled() || l2l.schedule();
      });
    }
  });
function JXt(t) {
  switch (t) {
    case 1:
      return D(114, null);
    case 2:
      return D(115, null);
    case 3:
      return D(116, null);
    case 4:
      return D(117, null);
    case 5:
      return D(118, null);
    case 6:
      return D(119, null);
    case 7:
      return D(120, null);
    case 8:
      return D(121, null);
    case 9:
      return D(122, null);
    default:
      return "";
  }
}
var g3i = L({
  "jsonErrorMessages.js"() {
    "use strict";

    E(), Lt();
  }
});
async function kag(t, e, n) {
  let i = n && n.get("storage.serviceMachineId", -1) || null;
  if (i) return i;
  try {
    const s = (await e.readFile(t.serviceMachineIdResource)).value.toString();
    i = A9t(s) ? s : null;
  } catch {
    i = null;
  }
  if (!i) {
    i = xi();
    try {
      await e.writeFile(t.serviceMachineIdResource, Ar.fromString(i));
    } catch {}
  }
  return n?.store("storage.serviceMachineId", i, -1, 1), i;
}
var wag = L({
  "serviceMachineId.js"() {
    "use strict";

    E(), za(), ta();
  }
});
function GVe(t, e) {
  const [n, i] = e.split("/");
  for (const r of t.resources) {
    const [s, o] = r.type.split("/");
    if (s === n) {
      if (!i || o === i) return r.id;
      break;
    }
  }
}
var Gxt,
  NDn,
  qxt = L({
    "extensionGalleryManifest.js"() {
      "use strict";

      E(), kt(), Gxt = Qn("IExtensionGalleryManifestService"), NDn = "extensions.gallery.serviceUrl";
    }
  }),
  Cag,
  qVe,
  Tag,
  zxt = L({
    "extensionResourceLoader.js"() {
      "use strict";

      E(), Ri(), Da(), Sn(), kt(), wag(), wV(), Yi(), qxt(), Ve(), Cag = "/web-extension-resource/", qVe = Qn("extensionResourceLoaderService"), Tag = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this._fileService = t, this._storageService = e, this._productService = n, this._environmentService = i, this._configurationService = r, this._extensionGalleryManifestService = s, this._logService = o, this._initPromise = this._init();
        }
        async _init() {
          try {
            const t = await this._extensionGalleryManifestService.getExtensionGalleryManifest();
            this.resolve(t), this._register(this._extensionGalleryManifestService.onDidChangeExtensionGalleryManifest(() => this.resolve(t)));
          } catch (t) {
            this._logService.error(t);
          }
        }
        resolve(t) {
          this._extensionGalleryResourceUrlTemplate = t ? GVe(t, "ExtensionResourceUriTemplate") : void 0, this._extensionGalleryAuthority = this._extensionGalleryResourceUrlTemplate ? this._getExtensionGalleryAuthority(st.parse(this._extensionGalleryResourceUrlTemplate)) : void 0;
        }
        async supportsExtensionGalleryResources() {
          return await this._initPromise, this._extensionGalleryResourceUrlTemplate !== void 0;
        }
        async getExtensionGalleryResourceURL({
          publisher: t,
          name: e,
          version: n,
          targetPlatform: i
        }, r) {
          if (await this._initPromise, this._extensionGalleryResourceUrlTemplate) {
            const s = st.parse(X4t(this._extensionGalleryResourceUrlTemplate, {
              publisher: t,
              name: e,
              version: i !== void 0 && i !== "undefined" && i !== "unknown" && i !== "universal" ? `${n}+${i}` : n,
              path: "extension"
            }));
            return this._isWebExtensionResourceEndPoint(s) ? s.with({
              scheme: BOe.getPreferredWebSchema()
            }) : s;
          }
        }
        async isExtensionGalleryResource(t) {
          return await this._initPromise, !!this._extensionGalleryAuthority && this._extensionGalleryAuthority === this._getExtensionGalleryAuthority(t);
        }
        async getExtensionGalleryRequestHeaders() {
          const t = {
            "X-Client-Name": `${this._productService.applicationName}${ih ? "-web" : ""}`,
            "X-Client-Version": this._productService.version
          };
          return pKt(this._productService, this._environmentService) && xcs(this._configurationService) === 3 && (t["X-Machine-Id"] = await this._getServiceMachineId()), this._productService.commit && (t["X-Client-Commit"] = this._productService.commit), t;
        }
        _getServiceMachineId() {
          return this._serviceMachineIdPromise || (this._serviceMachineIdPromise = kag(this._environmentService, this._fileService, this._storageService)), this._serviceMachineIdPromise;
        }
        _getExtensionGalleryAuthority(t) {
          if (this._isWebExtensionResourceEndPoint(t)) return t.authority;
          const e = t.authority.indexOf(".");
          return e !== -1 ? t.authority.substring(e + 1) : void 0;
        }
        _isWebExtensionResourceEndPoint(t) {
          const e = t.path,
            n = BOe.getServerRootPath();
          return e.startsWith(n) && e.startsWith(Cag, n.length);
        }
      };
    }
  });
function fA0(t, e) {
  return t.allowMultipleAPIAcquire === e.allowMultipleAPIAcquire && t.allowScripts === e.allowScripts && t.allowForms === e.allowForms && t.forwardUntrustedKeypressEvents === e.forwardUntrustedKeypressEvents && dm(t.localResourceRoots, e.localResourceRoots, Xc) && dm(t.portMapping, e.portMapping, (n, i) => n.extensionHostPort === i.extensionHostPort && n.webviewPort === i.webviewPort) && gA0(t, e);
}
function gA0(t, e) {
  return t.enableCommandUris === e.enableCommandUris ? !0 : Array.isArray(t.enableCommandUris) && Array.isArray(e.enableCommandUris) ? dm(t.enableCommandUris, e.enableCommandUris) : !1;
}