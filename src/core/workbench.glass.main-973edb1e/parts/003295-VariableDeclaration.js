var $zs = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.searchService = t, this.configurationService = e, this.instantiationService = n, this.logService = i, this.notebookSearchService = r, this.telemService = s, this.contextService = o, this.experimentService = a, this._searchQuery = null, this._replaceActive = !1, this._replaceString = null, this._replacePattern = null, this._preserveCase = !1, this._startStreamDelay = Promise.resolve(), this._resultQueue = [], this._onReplaceTermChanged = this._register(new Ze()), this.onReplaceTermChanged = this._onReplaceTermChanged.event, this._onSearchResultChanged = this._register(new Lse({
      merge: afb
    })), this.onSearchResultChanged = this._onSearchResultChanged.event, this.currentCancelTokenSource = null, this.searchCancelledForNewSearch = !1, this.location = tfb.PANEL, this._searchResult = this.instantiationService.createInstance(jBc, this), this._register(this._searchResult.onChange(l => this._onSearchResultChanged.fire(l))), this._id = KSE + Date.now().toString();
  }
  id() {
    return this._id;
  }
  isReplaceActive() {
    return this._replaceActive;
  }
  set replaceActive(t) {
    this._replaceActive = t;
  }
  get replacePattern() {
    return this._replacePattern;
  }
  get replaceString() {
    return this._replaceString || "";
  }
  set preserveCase(t) {
    this._preserveCase = t;
  }
  get preserveCase() {
    return this._preserveCase;
  }
  set replaceString(t) {
    this._replaceString = t, this._searchQuery && (this._replacePattern = new l1s(t, this._searchQuery.contentPattern)), this._onReplaceTermChanged.fire();
  }
  get searchResult() {
    return this._searchResult;
  }
  doSearch(t, e, n, i, r, s) {
    const o = async p => {
        e.fire(), this.onSearchProgress(p, i, !1), r?.(p);
      },
      a = p => {
        e.fire(), this.onSearchProgress(p, i, !0), r?.(p);
      },
      l = this.currentCancelTokenSource = new Al(s),
      c = this.notebookSearchService.notebookSearch(t, l.token, i, o),
      u = this.searchService.textSearchSplitSyncAsync(n, l.token, o, c.openFilesToScan, c.allScannedFiles),
      d = u.syncResults.results;
    return d.forEach(p => {
      p && a(p);
    }), {
      asyncResults: (async () => {
        const p = Date.now(),
          f = await u.asyncResults,
          g = await c.completeData,
          _ = Date.now() - p,
          b = {
            results: [...f.results, ...g.results],
            messages: [...f.messages, ...g.messages],
            limitHit: f.limitHit || g.limitHit,
            exit: f.exit,
            stats: f.stats
          };
        return this.logService.trace(`whole search time | ${_}ms`), b;
      })().finally(() => l.dispose(!0)),
      syncResults: d
    };
  }
  search(t, e, n) {
    this.cancelSearch(!0), this._searchQuery = t, this.searchConfig.searchOnType || this.searchResult.clear();
    const i = Date.now().toString();
    this._searchResult.query = this._searchQuery;
    const r = this._register(new Ze());
    this._replacePattern = new l1s(this.replaceString, this._searchQuery.contentPattern), this._startStreamDelay = new Promise(c => setTimeout(c, this.searchConfig.searchOnType && !t.useIndex ? 150 : 0));
    const s = this.doSearch(t, r, this._searchQuery, i, e, n),
      o = s.asyncResults,
      a = s.syncResults;
    e && a.forEach(c => {
      c && e(c);
    });
    const l = Date.now();
    return {
      asyncResults: o.then(c => (this.onSearchCompleted(c, Date.now() - l, i), c), c => {
        throw this.onSearchError(c, Date.now() - l), c;
      }),
      syncResults: a
    };
  }
  onSearchCompleted(t, e, n) {
    if (!this._searchQuery) throw new Error("onSearchCompleted must be called after a search is started");
    if (this._searchResult.add(this._resultQueue, n), this._resultQueue.length = 0, this.searchResult.setCachedSearchComplete(t), this.experimentService.checkFeatureGate("search_telemetry", {
      disableExposureLog: !1
    }) && this._searchQuery && this._searchQuery._reason === "searchView") {
      const i = this._searchResult.matches(),
        r = [];
      let s = 0;
      const o = 200;
      for (const a of i) {
        const l = a.matches(),
          c = o - s;
        if (c <= 0) break;
        const u = l.slice(0, c).map(d => {
          const h = d.range();
          return {
            lineNumber: h.startLineNumber,
            column: h.startColumn,
            matchText: d.text()
          };
        });
        r.push({
          filePath: this.contextService.asRelativePath(a.resource, !1),
          matchCount: a.count(),
          matches: u
        }), s += u.length;
      }
      this.telemService.recordCppSessionEvent({
        case: "searchEvent",
        query: this._searchQuery.contentPattern.pattern,
        resultCount: this._searchResult.count(),
        fileCount: this._searchResult.fileCount(),
        isRegex: this._searchQuery.contentPattern.isRegExp ?? !1,
        isCaseSensitive: this._searchQuery.contentPattern.isCaseSensitive ?? !1,
        isWholeWord: this._searchQuery.contentPattern.isWordMatch ?? !1,
        filesToInclude: this._searchQuery.includePattern ? Object.keys(this._searchQuery.includePattern).join(",") : void 0,
        filesToExclude: this._searchQuery.excludePattern ? Object.keys(this._searchQuery.excludePattern).join(",") : void 0,
        durationMs: e,
        results: r
      });
    }
    return t;
  }
  onSearchError(t, e) {
    Ra(t) && (this.onSearchCompleted(this.searchCancelledForNewSearch ? {
      exit: 1,
      results: [],
      messages: []
    } : void 0, e, ""), this.searchCancelledForNewSearch = !1);
  }
  onSearchProgress(t, e, n = !0) {
    t.resource && (this._resultQueue.push(t), n ? this._resultQueue.length && (this._searchResult.add(this._resultQueue, e, !0), this._resultQueue.length = 0) : this._startStreamDelay.then(() => {
      this._resultQueue.length && (this._searchResult.add(this._resultQueue, e, !0), this._resultQueue.length = 0);
    }));
  }
  get searchConfig() {
    return this.configurationService.getValue("search");
  }
  cancelSearch(t = !1) {
    return this.currentCancelTokenSource ? (this.searchCancelledForNewSearch = t, this.currentCancelTokenSource.cancel(), !0) : !1;
  }
  dispose() {
    this.cancelSearch(), this.searchResult.dispose(), super.dispose();
  }
};
$zs = Ae([F(0, WCe), F(1, fi), F(2, _n), F(3, Ni), F(4, zSE), F(5, Uae), F(6, kr), F(7, Pr)], $zs);
var _fb = class {
  constructor(t) {
    this.instantiationService = t, this._searchModel = null;
  }
  get searchModel() {
    return this._searchModel || (this._searchModel = this.instantiationService.createInstance($zs)), this._searchModel;
  }
  set searchModel(t) {
    this._searchModel?.dispose(), this._searchModel = t;
  }
};
_fb = Ae([F(0, _n)], _fb);
var $Bc = class {
  constructor(t) {
    this.instantiationService = t, this._searchModel = null;
  }
  get searchModel() {
    return this._searchModel || (this._searchModel = this.instantiationService.createInstance($zs)), this._searchModel;
  }
  set searchModel(t) {
    this._searchModel?.dispose(), this._searchModel = t;
  }
};
$Bc = Ae([F(0, _n)], $Bc), Cn(qSE, $Bc, 1), E(), sa(), kt(), E(), Lt(), d5(), Rr(), Eo(), Ve(), E(), kt(), To();
var wK;
(t => {
  t.ExtensionFeaturesRegistry = "workbench.registry.extensionFeatures";
})(wK || (wK = {}));
var HBc = Qn("IExtensionFeaturesManagementService"),
  nkE = class {
    constructor() {
      this.extensionFeatures = new Map();
    }
    registerExtensionFeature(t) {
      if (this.extensionFeatures.has(t.id)) throw new Error(`Extension feature with id '${t.id}' already exists`);
      return this.extensionFeatures.set(t.id, t), {
        dispose: () => this.extensionFeatures.delete(t.id)
      };
    }
    getExtensionFeature(t) {
      return this.extensionFeatures.get(t);
    }
    getExtensionFeatures() {
      return Array.from(this.extensionFeatures.values());
    }
  };
Ui.add(wK.ExtensionFeaturesRegistry, new nkE()), To(), US(), Rk();
var bfb = vI.registerExtensionPoint({
    extensionPoint: "jsonValidation",
    defaultExtensionKind: ["workspace", "web"],
    jsonSchema: {
      description: D(2933, null),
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
            description: D(2934, null),
            items: {
              type: ["string"]
            }
          },
          url: {
            description: D(2935, null),
            type: "string"
          }
        }
      }
    }
  }),
  ikE = class extends at {
    constructor() {
      super(), this._register(bfb.setHandler(t => {
        for (const e of t) {
          const n = e.value,
            i = e.collector,
            r = e.description.extensionLocation;
          if (!n || !Array.isArray(n)) {
            i.error(D(2936, null));
            return;
          }
          n.forEach(s => {
            if (!Zo(s.fileMatch) && !(Array.isArray(s.fileMatch) && s.fileMatch.every(Zo))) {
              i.error(D(2937, null));
              return;
            }
            const o = s.url;
            if (!Zo(o)) {
              i.error(D(2938, null));
              return;
            }
            if (o.startsWith("./")) try {
              const a = js(r, o);
              t2(a, r) || i.warn(D(2939, null, bfb.name, a.toString(), r.path));
            } catch (a) {
              i.error(D(2940, null, a.message));
            } else if (!/^[^:/?#]+:\/\//.test(o)) {
              i.error(D(2941, null));
              return;
            }
          });
        }
      }));
    }
  },
  rkE = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.jsonValidation;
    }
    render(t) {
      const e = t.contributes?.jsonValidation || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(2942, null), D(2943, null)],
        i = e.map(r => [new zg().appendMarkdown(`\`${Array.isArray(r.fileMatch) ? r.fileMatch.join(", ") : r.fileMatch}\``), r.url]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "jsonValidation",
  label: D(2944, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(rkE)
}), E(), Lt(), d5(), Ip(), pb(), To(), Ve(), US(), Rk();
var WBc = Ui.as(Iai.ColorContribution),
  Hzs = WBc.getColorReferenceSchema(),
  yfb = "^\\w+[.\\w+]*$",
  skE = vI.registerExtensionPoint({
    extensionPoint: "colors",
    jsonSchema: {
      description: D(13076, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: D(13077, null),
            pattern: yfb,
            patternErrorMessage: D(13078, null)
          },
          description: {
            type: "string",
            description: D(13079, null)
          },
          defaults: {
            type: "object",
            properties: {
              light: {
                description: D(13080, null),
                type: "string",
                anyOf: [Hzs, {
                  type: "string",
                  format: "color-hex"
                }]
              },
              dark: {
                description: D(13081, null),
                type: "string",
                anyOf: [Hzs, {
                  type: "string",
                  format: "color-hex"
                }]
              },
              highContrast: {
                description: D(13082, null),
                type: "string",
                anyOf: [Hzs, {
                  type: "string",
                  format: "color-hex"
                }]
              },
              highContrastLight: {
                description: D(13083, null),
                type: "string",
                anyOf: [Hzs, {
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
  okE = class extends at {
    constructor() {
      super(), this._register(skE.setHandler((t, e) => {
        for (const n of e.added) {
          const i = n.value,
            r = n.collector;
          if (!i || !Array.isArray(i)) {
            r.error(D(13084, null));
            return;
          }
          const s = (o, a) => o.length > 0 ? o[0] === "#" ? hs.Format.CSS.parseHex(o) : o : (r.error(D(13085, null, a)), hs.red);
          for (const o of i) {
            if (typeof o.id != "string" || o.id.length === 0) {
              r.error(D(13086, null));
              return;
            }
            if (!o.id.match(yfb)) {
              r.error(D(13087, null));
              return;
            }
            if (typeof o.description != "string" || o.id.length === 0) {
              r.error(D(13088, null));
              return;
            }
            const a = o.defaults;
            if (!a || typeof a != "object" || typeof a.light != "string" || typeof a.dark != "string") {
              r.error(D(13089, null));
              return;
            }
            if (a.highContrast && typeof a.highContrast != "string") {
              r.error(D(13090, null));
              return;
            }
            if (a.highContrastLight && typeof a.highContrastLight != "string") {
              r.error(D(13091, null));
              return;
            }
            WBc.registerColor(o.id, {
              light: s(a.light, "configuration.colors.defaults.light"),
              dark: s(a.dark, "configuration.colors.defaults.dark"),
              hcDark: s(a.highContrast ?? a.dark, "configuration.colors.defaults.highContrast"),
              hcLight: s(a.highContrastLight ?? a.light, "configuration.colors.defaults.highContrastLight")
            }, o.description);
          }
        }
        for (const n of e.removed) {
          const i = n.value;
          for (const r of i) WBc.deregisterColor(r.id);
        }
      }));
    }
  },
  akE = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.colors;
    }
    render(t) {
      const e = t.contributes?.colors || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(13092, null), D(13093, null), D(13094, null), D(13095, null), D(13096, null)],
        i = s => s[0] === "#" ? hs.fromHex(s) : void 0,
        r = e.sort((s, o) => s.id.localeCompare(o.id)).map(s => [new zg().appendMarkdown(`\`${s.id}\``), s.description, i(s.defaults.dark) ?? new zg().appendMarkdown(`\`${s.defaults.dark}\``), i(s.defaults.light) ?? new zg().appendMarkdown(`\`${s.defaults.light}\``), i(s.defaults.highContrast) ?? new zg().appendMarkdown(`\`${s.defaults.highContrast}\``)]);
      return {
        data: {
          headers: n,
          rows: r
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "colors",
  label: D(13097, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(akE)
}), E(), Lt(), d5(), v_(), To(), na(), Rr(), Gl(), Ve();
var Jqi = Ui.as(jJo.IconContribution),
  lkE = Jqi.getIconReferenceSchema(),
  Sfb = `^${ni.iconNameSegment}(-${ni.iconNameSegment})+$`,
  ckE = vI.registerExtensionPoint({
    extensionPoint: "icons",
    jsonSchema: {
      description: D(13157, null),
      type: "object",
      propertyNames: {
        pattern: Sfb,
        description: D(13158, null),
        patternErrorMessage: D(13159, null)
      },
      additionalProperties: {
        type: "object",
        properties: {
          description: {
            type: "string",
            description: D(13160, null)
          },
          default: {
            anyOf: [lkE, {
              type: "object",
              properties: {
                fontPath: {
                  description: D(13161, null),
                  type: "string"
                },
                fontCharacter: {
                  description: D(13162, null),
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
            description: D(13163, null)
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
  ukE = class extends at {
    constructor() {
      super(), this._register(ckE.setHandler((t, e) => {
        for (const n of e.added) {
          const i = n.value,
            r = n.collector;
          if (!i || typeof i != "object") {
            r.error(D(13164, null));
            return;
          }
          for (const s in i) {
            if (!s.match(Sfb)) {
              r.error(D(13165, null));
              return;
            }
            const o = i[s];
            if (typeof o.description != "string" || o.description.length === 0) {
              r.error(D(13166, null));
              return;
            }
            const a = o.default;
            if (typeof a == "string") Jqi.registerIcon(s, {
              id: a
            }, o.description);else if (typeof a == "object" && typeof a.fontPath == "string" && typeof a.fontCharacter == "string") {
              const l = ZL(a.fontPath).substring(1),
                c = dkE[l];
              if (!c) {
                r.warn(D(13167, null, l));
                return;
              }
              const u = n.description.extensionLocation,
                d = js(u, a.fontPath),
                h = hkE(n.description, a.fontPath),
                p = Jqi.registerIconFont(h, {
                  src: [{
                    location: d,
                    format: c
                  }]
                });
              if (!t2(d, u)) {
                r.warn(D(13168, null, d.path, u.path));
                return;
              }
              Jqi.registerIcon(s, {
                fontCharacter: a.fontCharacter,
                font: {
                  id: h,
                  definition: p
                }
              }, o.description);
            } else r.error(D(13169, null));
          }
        }
        for (const n of e.removed) {
          const i = n.value;
          for (const r in i) Jqi.deregisterIcon(r);
        }
      }));
    }
  },
  dkE = {
    ttf: "truetype",
    woff: "woff",
    woff2: "woff2"
  };
function hkE(t, e) {
  return Cd.join(t.identifier.value, e);
}
E(), Lt(), d5(), f3i(), Ve();
var u3t = fag(),
  pkE = vI.registerExtensionPoint({
    extensionPoint: "semanticTokenTypes",
    jsonSchema: {
      description: D(13234, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: D(13235, null),
            pattern: Pct,
            patternErrorMessage: D(13236, null)
          },
          superType: {
            type: "string",
            description: D(13237, null),
            pattern: Pct,
            patternErrorMessage: D(13238, null)
          },
          description: {
            type: "string",
            description: D(13239, null)
          }
        }
      }
    }
  }),
  mkE = vI.registerExtensionPoint({
    extensionPoint: "semanticTokenModifiers",
    jsonSchema: {
      description: D(13240, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: D(13241, null),
            pattern: Pct,
            patternErrorMessage: D(13242, null)
          },
          description: {
            description: D(13243, null)
          }
        }
      }
    }
  }),
  fkE = vI.registerExtensionPoint({
    extensionPoint: "semanticTokenScopes",
    jsonSchema: {
      description: D(13244, null),
      type: "array",
      items: {
        type: "object",
        properties: {
          language: {
            description: D(13245, null),
            type: "string"
          },
          scopes: {
            description: D(13246, null),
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
  gkE = class extends at {
    constructor() {
      super();
      function t(e, n, i) {
        if (typeof e.id != "string" || e.id.length === 0) return i.error(D(13247, null, n)), !1;
        if (!e.id.match(Pct)) return i.error(D(13248, null, n)), !1;
        const r = e.superType;
        return r && !r.match(Pct) ? (i.error(D(13249, null, n)), !1) : typeof e.description != "string" || e.id.length === 0 ? (i.error(D(13250, null, n)), !1) : !0;
      }
      this._register(pkE.setHandler((e, n) => {
        for (const i of n.added) {
          const r = i.value,
            s = i.collector;
          if (!r || !Array.isArray(r)) {
            s.error(D(13251, null));
            return;
          }
          for (const o of r) t(o, "semanticTokenType", s) && u3t.registerTokenType(o.id, o.description, o.superType);
        }
        for (const i of n.removed) {
          const r = i.value;
          for (const s of r) u3t.deregisterTokenType(s.id);
        }
      })), this._register(mkE.setHandler((e, n) => {
        for (const i of n.added) {
          const r = i.value,
            s = i.collector;
          if (!r || !Array.isArray(r)) {
            s.error(D(13252, null));
            return;
          }
          for (const o of r) t(o, "semanticTokenModifier", s) && u3t.registerTokenModifier(o.id, o.description);
        }
        for (const i of n.removed) {
          const r = i.value;
          for (const s of r) u3t.deregisterTokenModifier(s.id);
        }
      })), this._register(fkE.setHandler((e, n) => {
        for (const i of n.added) {
          const r = i.value,
            s = i.collector;
          if (!r || !Array.isArray(r)) {
            s.error(D(13253, null));
            return;
          }
          for (const o of r) {
            if (o.language && typeof o.language != "string") {
              s.error(D(13254, null));
              continue;
            }
            if (!o.scopes || typeof o.scopes != "object") {
              s.error(D(13255, null));
              continue;
            }
            for (const a in o.scopes) {
              const l = o.scopes[a];
              if (!Array.isArray(l) || l.some(c => typeof c != "string")) {
                s.error(D(13256, null));
                continue;
              }
              try {
                const c = u3t.parseTokenSelector(a, o.language);
                u3t.registerTokenStyleDefault(c, {
                  scopesToProbe: l.map(u => u.split(" "))
                });
              } catch {
                s.error(D(13257, null, a));
              }
            }
          }
        }
        for (const i of n.removed) {
          const r = i.value;
          for (const s of r) for (const o in s.scopes) {
            const a = s.scopes[o];
            try {
              const l = u3t.parseTokenSelector(o, s.language);
              u3t.registerTokenStyleDefault(l, {
                scopesToProbe: a.map(c => c.split(" "))
              });
            } catch {}
          }
        }
      }));
    }
  };
E(), Lt(), PM(), Eo(), Hyt(), vD(), Vp(), hW(), To(), id(), g3i(), zxt(), yy(), Ve();
function kfb(t) {
  if (!Array.isArray(t)) return !1;
  for (let e = 0, n = t.length; e < n; e++) if (typeof t[e] != "string") return !1;
  return !0;
}
function ezi(t) {
  return kfb(t) && t.length === 2;
}
var tzi = class extends at {
  constructor(t, e, n, i) {
    super(), this._languageService = t, this._extensionResourceLoaderService = e, this._extensionService = n, this._languageConfigurationService = i, this._done = new Map(), this._register(this._languageService.onDidRequestBasicLanguageFeatures(async r => {
      this._extensionService.whenInstalledExtensionsRegistered().then(() => {
        this._loadConfigurationsForMode(r);
      });
    })), this._register(this._languageService.onDidChange(() => {
      for (const [r] of this._done) this._loadConfigurationsForMode(r);
    }));
  }
  async _loadConfigurationsForMode(t) {
    const e = this._languageService.getConfigurationFiles(t),
      n = sR(e.map(r => r.toString()));
    if (this._done.get(t) === n) return;
    this._done.set(t, n);
    const i = await Promise.all(e.map(r => this._readConfigFile(r)));
    for (const r of i) this._handleConfig(t, r);
  }
  async _readConfigFile(t) {
    try {
      const e = await this._extensionResourceLoaderService.readExtensionResource(t),
        n = [];
      let i = VT(e, n);
      return n.length && console.error(D(5015, null, t.toString(), n.map(r => `[${r.offset}, ${r.length}] ${JXt(r.error)}`).join(`
`))), o4e(i) !== "object" && (console.error(D(5016, null, t.toString())), i = {}), i;
    } catch (e) {
      return console.error(e), {};
    }
  }
  static _extractValidCommentRule(t, e) {
    const n = e.comments;
    if (typeof n > "u") return;
    if (!Sg(n)) {
      console.warn(`[${t}]: language configuration: expected \`comments\` to be an object.`);
      return;
    }
    let i;
    if (typeof n.lineComment < "u") if (typeof n.lineComment == "string") i = i || {}, i.lineComment = n.lineComment;else if (Sg(n.lineComment)) {
      const r = n.lineComment;
      typeof r.comment == "string" ? (i = i || {}, i.lineComment = {
        comment: r.comment,
        noIndent: r.noIndent
      }) : console.warn(`[${t}]: language configuration: expected \`comments.lineComment.comment\` to be a string.`);
    } else console.warn(`[${t}]: language configuration: expected \`comments.lineComment\` to be a string or an object with comment property.`);
    return typeof n.blockComment < "u" && (ezi(n.blockComment) ? (i = i || {}, i.blockComment = n.blockComment) : console.warn(`[${t}]: language configuration: expected \`comments.blockComment\` to be an array of two strings.`)), i;
  }
  static _extractValidBrackets(t, e) {
    const n = e.brackets;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${t}]: language configuration: expected \`brackets\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (!ezi(o)) {
        console.warn(`[${t}]: language configuration: expected \`brackets[${r}]\` to be an array of two strings.`);
        continue;
      }
      i = i || [], i.push(o);
    }
    return i;
  }
  static _extractValidAutoClosingPairs(t, e) {
    const n = e.autoClosingPairs;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${t}]: language configuration: expected \`autoClosingPairs\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (Array.isArray(o)) {
        if (!ezi(o)) {
          console.warn(`[${t}]: language configuration: expected \`autoClosingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        i = i || [], i.push({
          open: o[0],
          close: o[1]
        });
      } else {
        if (!Sg(o)) {
          console.warn(`[${t}]: language configuration: expected \`autoClosingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        if (typeof o.open != "string") {
          console.warn(`[${t}]: language configuration: expected \`autoClosingPairs[${r}].open\` to be a string.`);
          continue;
        }
        if (typeof o.close != "string") {
          console.warn(`[${t}]: language configuration: expected \`autoClosingPairs[${r}].close\` to be a string.`);
          continue;
        }
        if (typeof o.notIn < "u" && !kfb(o.notIn)) {
          console.warn(`[${t}]: language configuration: expected \`autoClosingPairs[${r}].notIn\` to be a string array.`);
          continue;
        }
        i = i || [], i.push({
          open: o.open,
          close: o.close,
          notIn: o.notIn
        });
      }
    }
    return i;
  }
  static _extractValidSurroundingPairs(t, e) {
    const n = e.surroundingPairs;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${t}]: language configuration: expected \`surroundingPairs\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (Array.isArray(o)) {
        if (!ezi(o)) {
          console.warn(`[${t}]: language configuration: expected \`surroundingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        i = i || [], i.push({
          open: o[0],
          close: o[1]
        });
      } else {
        if (!Sg(o)) {
          console.warn(`[${t}]: language configuration: expected \`surroundingPairs[${r}]\` to be an array of two strings or an object.`);
          continue;
        }
        if (typeof o.open != "string") {
          console.warn(`[${t}]: language configuration: expected \`surroundingPairs[${r}].open\` to be a string.`);
          continue;
        }
        if (typeof o.close != "string") {
          console.warn(`[${t}]: language configuration: expected \`surroundingPairs[${r}].close\` to be a string.`);
          continue;
        }
        i = i || [], i.push({
          open: o.open,
          close: o.close
        });
      }
    }
    return i;
  }
  static _extractValidColorizedBracketPairs(t, e) {
    const n = e.colorizedBracketPairs;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${t}]: language configuration: expected \`colorizedBracketPairs\` to be an array.`);
      return;
    }
    const i = [];
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (!ezi(o)) {
        console.warn(`[${t}]: language configuration: expected \`colorizedBracketPairs[${r}]\` to be an array of two strings.`);
        continue;
      }
      i.push([o[0], o[1]]);
    }
    return i;
  }
  static _extractValidOnEnterRules(t, e) {
    const n = e.onEnterRules;
    if (typeof n > "u") return;
    if (!Array.isArray(n)) {
      console.warn(`[${t}]: language configuration: expected \`onEnterRules\` to be an array.`);
      return;
    }
    let i;
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      if (!Sg(o)) {
        console.warn(`[${t}]: language configuration: expected \`onEnterRules[${r}]\` to be an object.`);
        continue;
      }
      if (!Sg(o.action)) {
        console.warn(`[${t}]: language configuration: expected \`onEnterRules[${r}].action\` to be an object.`);
        continue;
      }
      let a;
      if (o.action.indent === "none") a = j3.None;else if (o.action.indent === "indent") a = j3.Indent;else if (o.action.indent === "indentOutdent") a = j3.IndentOutdent;else if (o.action.indent === "outdent") a = j3.Outdent;else {
        console.warn(`[${t}]: language configuration: expected \`onEnterRules[${r}].action.indent\` to be 'none', 'indent', 'indentOutdent' or 'outdent'.`);
        continue;
      }
      const l = {
        indentAction: a
      };
      o.action.appendText && (typeof o.action.appendText == "string" ? l.appendText = o.action.appendText : console.warn(`[${t}]: language configuration: expected \`onEnterRules[${r}].action.appendText\` to be undefined or a string.`)), o.action.removeText && (typeof o.action.removeText == "number" ? l.removeText = o.action.removeText : console.warn(`[${t}]: language configuration: expected \`onEnterRules[${r}].action.removeText\` to be undefined or a number.`));
      const c = this._parseRegex(t, `onEnterRules[${r}].beforeText`, o.beforeText);
      if (!c) continue;
      const u = {
        beforeText: c,
        action: l
      };
      if (o.afterText) {
        const d = this._parseRegex(t, `onEnterRules[${r}].afterText`, o.afterText);
        d && (u.afterText = d);
      }
      if (o.previousLineText) {
        const d = this._parseRegex(t, `onEnterRules[${r}].previousLineText`, o.previousLineText);
        d && (u.previousLineText = d);
      }
      i = i || [], i.push(u);
    }
    return i;
  }
  static extractValidConfig(t, e) {
    const n = this._extractValidCommentRule(t, e),
      i = this._extractValidBrackets(t, e),
      r = this._extractValidAutoClosingPairs(t, e),
      s = this._extractValidSurroundingPairs(t, e),
      o = this._extractValidColorizedBracketPairs(t, e),
      a = typeof e.autoCloseBefore == "string" ? e.autoCloseBefore : void 0,
      l = e.wordPattern ? this._parseRegex(t, "wordPattern", e.wordPattern) : void 0,
      c = e.indentationRules ? this._mapIndentationRules(t, e.indentationRules) : void 0;
    let u;
    if (e.folding) {
      const p = e.folding.markers,
        f = p && p.start ? this._parseRegex(t, "folding.markers.start", p.start) : void 0,
        g = p && p.end ? this._parseRegex(t, "folding.markers.end", p.end) : void 0,
        _ = f && g ? {
          start: f,
          end: g
        } : void 0;
      u = {
        offSide: e.folding.offSide,
        markers: _
      };
    }
    const d = this._extractValidOnEnterRules(t, e);
    return {
      comments: n,
      brackets: i,
      wordPattern: l,
      indentationRules: c,
      onEnterRules: d,
      autoClosingPairs: r,
      surroundingPairs: s,
      colorizedBracketPairs: o,
      autoCloseBefore: a,
      folding: u,
      __electricCharacterSupport: void 0
    };
  }
  _handleConfig(t, e) {
    const n = tzi.extractValidConfig(t, e);
    this._languageConfigurationService.register(t, n, 50);
  }
  static _parseRegex(t, e, n) {
    if (typeof n == "string") try {
      return new RegExp(n, "");
    } catch (i) {
      console.warn(`[${t}]: Invalid regular expression in \`${e}\`: `, i);
      return;
    }
    if (Sg(n)) {
      if (typeof n.pattern != "string") {
        console.warn(`[${t}]: language configuration: expected \`${e}.pattern\` to be a string.`);
        return;
      }
      if (typeof n.flags < "u" && typeof n.flags != "string") {
        console.warn(`[${t}]: language configuration: expected \`${e}.flags\` to be a string.`);
        return;
      }
      try {
        return new RegExp(n.pattern, n.flags);
      } catch (i) {
        console.warn(`[${t}]: Invalid regular expression in \`${e}\`: `, i);
        return;
      }
    }
    console.warn(`[${t}]: language configuration: expected \`${e}\` to be a string or an object.`);
  }
  static _mapIndentationRules(t, e) {
    const n = this._parseRegex(t, "indentationRules.increaseIndentPattern", e.increaseIndentPattern);
    if (!n) return;
    const i = this._parseRegex(t, "indentationRules.decreaseIndentPattern", e.decreaseIndentPattern);
    if (!i) return;
    const r = {
      increaseIndentPattern: n,
      decreaseIndentPattern: i
    };
    return e.indentNextLinePattern && (r.indentNextLinePattern = this._parseRegex(t, "indentationRules.indentNextLinePattern", e.indentNextLinePattern)), e.unIndentedLinePattern && (r.unIndentedLinePattern = this._parseRegex(t, "indentationRules.unIndentedLinePattern", e.unIndentedLinePattern)), r;
  }
};
tzi = Ae([F(0, Dh), F(1, qVe), F(2, nd), F(3, yA)], tzi);