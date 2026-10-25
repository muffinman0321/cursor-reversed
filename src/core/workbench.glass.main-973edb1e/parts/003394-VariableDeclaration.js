var E8e = Object.prototype.hasOwnProperty,
  ACb = "vs.editor.nullLanguage",
  FKE = class {
    constructor() {
      this._languageIdToLanguage = [], this._languageToLanguageId = new Map(), this._register(ACb, 0), this._register(oR, 1), this._nextLanguageId = 2;
    }
    _register(t, e) {
      this._languageIdToLanguage[e] = t, this._languageToLanguageId.set(t, e);
    }
    register(t) {
      if (this._languageToLanguageId.has(t)) return;
      const e = this._nextLanguageId++;
      this._register(t, e);
    }
    encodeLanguageId(t) {
      return this._languageToLanguageId.get(t) || 0;
    }
    decodeLanguageId(t) {
      return this._languageIdToLanguage[t] || ACb;
    }
  },
  RCb = class f_u extends at {
    constructor(e = !0, n = !1) {
      super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, f_u.instanceCount++, this._warnOnOverwrite = n, this.languageIdCodec = new FKE(), this._dynamicLanguages = [], this._languages = {}, this._mimeTypesMap = {}, this._nameMap = {}, this._lowercaseNameMap = {}, e && (this._initializeFromRegistry(), this._register(rHe.onDidChangeLanguages(i => {
        this._initializeFromRegistry();
      })));
    }
    dispose() {
      f_u.instanceCount--, super.dispose();
    }
    setDynamicLanguages(e) {
      this._dynamicLanguages = e, this._initializeFromRegistry();
    }
    _initializeFromRegistry() {
      this._languages = {}, this._mimeTypesMap = {}, this._nameMap = {}, this._lowercaseNameMap = {}, MKE();
      const e = [].concat(rHe.getLanguages()).concat(this._dynamicLanguages);
      this._registerLanguages(e);
    }
    registerLanguage(e) {
      return rHe.registerLanguage(e);
    }
    _registerLanguages(e) {
      for (const n of e) this._registerLanguage(n);
      this._mimeTypesMap = {}, this._nameMap = {}, this._lowercaseNameMap = {}, Object.keys(this._languages).forEach(n => {
        const i = this._languages[n];
        i.name && (this._nameMap[i.name] = i.identifier), i.aliases.forEach(r => {
          this._lowercaseNameMap[r.toLowerCase()] = i.identifier;
        }), i.mimetypes.forEach(r => {
          this._mimeTypesMap[r] = i.identifier;
        });
      }), Ui.as(_p.Configuration).registerOverrideIdentifiers(this.getRegisteredLanguageIds()), this._onDidChange.fire();
    }
    _registerLanguage(e) {
      const n = e.id;
      let i;
      E8e.call(this._languages, n) ? i = this._languages[n] : (this.languageIdCodec.register(n), i = {
        identifier: n,
        name: null,
        mimetypes: [],
        aliases: [],
        extensions: [],
        filenames: [],
        configurationFiles: [],
        icons: []
      }, this._languages[n] = i), this._mergeLanguage(i, e);
    }
    _mergeLanguage(e, n) {
      const i = n.id;
      let r = null;
      if (Array.isArray(n.mimetypes) && n.mimetypes.length > 0 && (e.mimetypes.push(...n.mimetypes), r = n.mimetypes[0]), r || (r = `text/x-${i}`, e.mimetypes.push(r)), Array.isArray(n.extensions)) {
        n.configuration ? e.extensions = n.extensions.concat(e.extensions) : e.extensions = e.extensions.concat(n.extensions);
        for (const a of n.extensions) bYs({
          id: i,
          mime: r,
          extension: a
        }, this._warnOnOverwrite);
      }
      if (Array.isArray(n.filenames)) for (const a of n.filenames) bYs({
        id: i,
        mime: r,
        filename: a
      }, this._warnOnOverwrite), e.filenames.push(a);
      if (Array.isArray(n.filenamePatterns)) for (const a of n.filenamePatterns) bYs({
        id: i,
        mime: r,
        filepattern: a
      }, this._warnOnOverwrite);
      if (typeof n.firstLine == "string" && n.firstLine.length > 0) {
        let a = n.firstLine;
        a.charAt(0) !== "^" && (a = "^" + a);
        try {
          const l = new RegExp(a);
          mXy(l) || bYs({
            id: i,
            mime: r,
            firstline: l
          }, this._warnOnOverwrite);
        } catch (l) {
          console.warn(`[${n.id}]: Invalid regular expression \`${a}\`: `, l);
        }
      }
      e.aliases.push(i);
      let s = null;
      if (typeof n.aliases < "u" && Array.isArray(n.aliases) && (n.aliases.length === 0 ? s = [null] : s = n.aliases), s !== null) for (const a of s) !a || a.length === 0 || e.aliases.push(a);
      const o = s !== null && s.length > 0;
      if (!(o && s[0] === null)) {
        const a = (o ? s[0] : null) || i;
        (o || !e.name) && (e.name = a);
      }
      n.configuration && e.configurationFiles.push(n.configuration), n.icon && e.icons.push(n.icon);
    }
    isRegisteredLanguageId(e) {
      return e ? E8e.call(this._languages, e) : !1;
    }
    getRegisteredLanguageIds() {
      return Object.keys(this._languages);
    }
    getSortedRegisteredLanguageNames() {
      const e = [];
      for (const n in this._nameMap) E8e.call(this._nameMap, n) && e.push({
        languageName: n,
        languageId: this._nameMap[n]
      });
      return e.sort((n, i) => uAe(n.languageName, i.languageName)), e;
    }
    getLanguageName(e) {
      return E8e.call(this._languages, e) ? this._languages[e].name : null;
    }
    getMimeType(e) {
      return E8e.call(this._languages, e) && this._languages[e].mimetypes[0] || null;
    }
    getExtensions(e) {
      return E8e.call(this._languages, e) ? this._languages[e].extensions : [];
    }
    getFilenames(e) {
      return E8e.call(this._languages, e) ? this._languages[e].filenames : [];
    }
    getIcon(e) {
      return E8e.call(this._languages, e) && this._languages[e].icons[0] || null;
    }
    getConfigurationFiles(e) {
      return E8e.call(this._languages, e) ? this._languages[e].configurationFiles || [] : [];
    }
    getLanguageIdByLanguageName(e) {
      const n = e.toLowerCase();
      return E8e.call(this._lowercaseNameMap, n) ? this._lowercaseNameMap[n] : null;
    }
    getLanguageIdByMimeType(e) {
      return e && E8e.call(this._mimeTypesMap, e) ? this._mimeTypesMap[e] : null;
    }
    guessLanguageIdByFilepathOrFirstLine(e, n) {
      return !e && !n ? [] : NKE(e, n);
    }
  };
RCb.instanceCount = 0;
var BKE = RCb;
Ey(), b4(), Qc();
var PCb = class g_u extends at {
  constructor(e = !1) {
    super(), this._onDidRequestBasicLanguageFeatures = this._register(new Ze()), this.onDidRequestBasicLanguageFeatures = this._onDidRequestBasicLanguageFeatures.event, this._onDidRequestRichLanguageFeatures = this._register(new Ze()), this.onDidRequestRichLanguageFeatures = this._onDidRequestRichLanguageFeatures.event, this._onDidChange = this._register(new Ze({
      leakWarningThreshold: 200
    })), this.onDidChange = this._onDidChange.event, this._requestedBasicLanguages = new Set(), this._requestedRichLanguages = new Set(), g_u.instanceCount++, this._registry = this._register(new BKE(!0, e)), this.languageIdCodec = this._registry.languageIdCodec, this._register(this._registry.onDidChange(() => this._onDidChange.fire()));
  }
  dispose() {
    g_u.instanceCount--, super.dispose();
  }
  registerLanguage(e) {
    return this._registry.registerLanguage(e);
  }
  isRegisteredLanguageId(e) {
    return this._registry.isRegisteredLanguageId(e);
  }
  getRegisteredLanguageIds() {
    return this._registry.getRegisteredLanguageIds();
  }
  getSortedRegisteredLanguageNames() {
    return this._registry.getSortedRegisteredLanguageNames();
  }
  getLanguageName(e) {
    return this._registry.getLanguageName(e);
  }
  getMimeType(e) {
    return this._registry.getMimeType(e);
  }
  getIcon(e) {
    return this._registry.getIcon(e);
  }
  getExtensions(e) {
    return this._registry.getExtensions(e);
  }
  getFilenames(e) {
    return this._registry.getFilenames(e);
  }
  getConfigurationFiles(e) {
    return this._registry.getConfigurationFiles(e);
  }
  getLanguageIdByLanguageName(e) {
    return this._registry.getLanguageIdByLanguageName(e);
  }
  getLanguageIdByMimeType(e) {
    return this._registry.getLanguageIdByMimeType(e);
  }
  guessLanguageIdByFilepathOrFirstLine(e, n) {
    return this._registry.guessLanguageIdByFilepathOrFirstLine(e, n).at(0) ?? null;
  }
  createById(e) {
    return new yYs(this.onDidChange, () => this._createAndGetLanguageIdentifier(e));
  }
  createByMimeType(e) {
    return new yYs(this.onDidChange, () => {
      const n = this.getLanguageIdByMimeType(e);
      return this._createAndGetLanguageIdentifier(n);
    });
  }
  createByFilepathOrFirstLine(e, n) {
    return new yYs(this.onDidChange, () => {
      const i = this.guessLanguageIdByFilepathOrFirstLine(e, n);
      return this._createAndGetLanguageIdentifier(i);
    });
  }
  createByLanguageNameOrFilepathOrFirstLine(e, n, i) {
    return new yYs(this.onDidChange, () => {
      let r = null;
      return e && (r = this.getLanguageIdByLanguageName(e)), r || (r = this.guessLanguageIdByFilepathOrFirstLine(n, i)), this._createAndGetLanguageIdentifier(r);
    });
  }
  _createAndGetLanguageIdentifier(e) {
    return (!e || !this.isRegisteredLanguageId(e)) && (e = oR), e;
  }
  requestBasicLanguageFeatures(e) {
    this._requestedBasicLanguages.has(e) || (this._requestedBasicLanguages.add(e), this._onDidRequestBasicLanguageFeatures.fire(e));
  }
  requestRichLanguageFeatures(e) {
    this._requestedRichLanguages.has(e) || (this._requestedRichLanguages.add(e), this.requestBasicLanguageFeatures(e), HI.getOrCreate(e), this._onDidRequestRichLanguageFeatures.fire(e));
  }
};
PCb.instanceCount = 0;
var UKE = PCb,
  yYs = class {
    constructor(t, e) {
      this._value = qv(this, t, () => e()), this.onDidChange = sn.fromObservable(this._value);
    }
    get languageId() {
      return this._value.get();
    }
  };
ur(), hb(), fs(), id(), d5(), Un(), Xi(), Ve(), To(), US(), ho(), Rk(), Eo();
var SYs = (t, e) => (n, i) => e(n, i, t),
  GUn = vI.registerExtensionPoint({
    extensionPoint: "languages",
    jsonSchema: {
      description: D(12892, null),
      type: "array",
      items: {
        type: "object",
        defaultSnippets: [{
          body: {
            id: "${1:languageId}",
            aliases: ["${2:label}"],
            extensions: ["${3:extension}"],
            configuration: "./language-configuration.json"
          }
        }],
        properties: {
          id: {
            description: D(12893, null),
            type: "string"
          },
          aliases: {
            description: D(12894, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          extensions: {
            description: D(12895, null),
            default: [".foo"],
            type: "array",
            items: {
              type: "string"
            }
          },
          filenames: {
            description: D(12896, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          filenamePatterns: {
            description: D(12897, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          mimetypes: {
            description: D(12898, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          firstLine: {
            description: D(12899, null),
            type: "string"
          },
          configuration: {
            description: D(12900, null),
            type: "string",
            default: "./language-configuration.json"
          },
          icon: {
            type: "object",
            description: D(12901, null),
            properties: {
              light: {
                description: D(12902, null),
                type: "string"
              },
              dark: {
                description: D(12903, null),
                type: "string"
              }
            }
          }
        }
      }
    },
    activationEventsGenerator: (t, e) => {
      for (const n of t) n.id && n.configuration && e.push(`onLanguage:${n.id}`);
    }
  }),
  jKE = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.languages;
    }
    render(t) {
      const e = t.contributes,
        n = e?.languages || [],
        i = [];
      for (const c of n) MCb(c) && i.push({
        id: c.id,
        name: (c.aliases || [])[0] || c.id,
        extensions: c.extensions || [],
        hasGrammar: !1,
        hasSnippets: !1
      });
      const r = cei(i, c => c.id);
      if ((e?.grammars || []).forEach(c => {
        if (!Zo(c.language)) return;
        let u = r[c.language];
        u ? u.hasGrammar = !0 : (u = {
          id: c.language,
          name: c.language,
          extensions: [],
          hasGrammar: !0,
          hasSnippets: !1
        }, r[u.id] = u, i.push(u));
      }), (e?.snippets || []).forEach(c => {
        if (!Zo(c.language)) return;
        let u = r[c.language];
        u ? u.hasSnippets = !0 : (u = {
          id: c.language,
          name: c.language,
          extensions: [],
          hasGrammar: !1,
          hasSnippets: !0
        }, r[u.id] = u, i.push(u));
      }), !i.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const a = [D(12904, null), D(12905, null), D(12906, null), D(12907, null), D(12908, null)],
        l = i.sort((c, u) => c.id.localeCompare(u.id)).map(c => [c.id, c.name, new zg().appendMarkdown(`${c.extensions.map(u => `\`${u}\``).join("&nbsp;")}`), c.hasGrammar ? "\u2714\uFE0E" : "\u2014", c.hasSnippets ? "\u2714\uFE0E" : "\u2014"]);
      return {
        data: {
          headers: a,
          rows: l
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "languages",
  label: D(12909, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(jKE)
});
var K$c = class extends UKE {
  constructor(t, e, n, i) {
    super(n.verbose || n.isExtensionDevelopment || !n.isBuilt), this.logService = i, this._configurationService = e, this._extensionService = t, this._register(GUn.setHandler(r => {
      const s = [];
      for (let o = 0, a = r.length; o < a; o++) {
        const l = r[o];
        if (!Array.isArray(l.value)) {
          l.collector.error(D(12910, null, GUn.name));
          continue;
        }
        for (let c = 0, u = l.value.length; c < u; c++) {
          const d = l.value[c];
          if (MCb(d, l.collector)) {
            let h;
            d.configuration && (h = js(l.description.extensionLocation, d.configuration)), s.push({
              id: d.id,
              extensions: d.extensions,
              filenames: d.filenames,
              filenamePatterns: d.filenamePatterns,
              firstLine: d.firstLine,
              aliases: d.aliases,
              mimetypes: d.mimetypes,
              configuration: h,
              icon: d.icon && {
                light: js(l.description.extensionLocation, d.icon.light),
                dark: js(l.description.extensionLocation, d.icon.dark)
              }
            });
          }
        }
      }
      this._registry.setDynamicLanguages(s);
    })), this.updateMime(), this._register(this._configurationService.onDidChangeConfiguration(r => {
      r.affectsConfiguration(Tmn) && this.updateMime();
    })), this._extensionService.whenInstalledExtensionsRegistered().then(() => {
      this.updateMime();
    }), this._register(this.onDidRequestRichLanguageFeatures(r => {
      this._extensionService.activateByEvent(`onLanguage:${r}`), this._extensionService.activateByEvent("onLanguage");
    }));
  }
  updateMime() {
    const t = this._configurationService.getValue();
    DKE(), t.files?.associations && Object.keys(t.files.associations).forEach(e => {
      const n = t.files.associations[e];
      if (typeof n != "string") {
        this.logService.warn(`Ignoring configured 'files.associations' for '${e}' because its type is not a string but '${typeof n}'`);
        return;
      }
      const i = this.getMimeType(n) || `text/x-${n}`;
      RKE({
        id: n,
        mime: i,
        filepattern: e
      });
    }), this._onDidChange.fire();
  }
};
K$c = Ae([SYs(0, nd), SYs(1, fi), SYs(2, oy), SYs(3, Ni)], K$c);
function kYs(t) {
  return typeof t > "u" ? !0 : Array.isArray(t) ? t.every(e => typeof e == "string") : !1;
}
function MCb(t, e) {
  return t ? typeof t.id != "string" ? (e?.error(D(12912, null, "id")), !1) : kYs(t.extensions) ? kYs(t.filenames) ? typeof t.firstLine < "u" && typeof t.firstLine != "string" ? (e?.error(D(12915, null, "firstLine")), !1) : typeof t.configuration < "u" && typeof t.configuration != "string" ? (e?.error(D(12916, null, "configuration")), !1) : kYs(t.aliases) ? kYs(t.mimetypes) ? typeof t.icon < "u" && (typeof t.icon != "object" || typeof t.icon.light != "string" || typeof t.icon.dark != "string") ? (e?.error(D(12919, null, "icon", "light", "dark")), !1) : !0 : (e?.error(D(12918, null, "mimetypes")), !1) : (e?.error(D(12917, null, "aliases")), !1) : (e?.error(D(12914, null, "filenames")), !1) : (e?.error(D(12913, null, "extensions")), !1) : (e?.error(D(12911, null, GUn.name)), !1);
}
Cn(Dh, K$c, 0), E(), Ep(), E(), qt(), Ve(), Ri(), $j(), Js(), AC(), Gxr(), b4(), Vp(), mT(), ur(), rB(), yy(), pAr(), Yi(), sp(), kt(), Xi();
function U3t(t) {
  return t.toString();
}
var $KE = class {
    constructor(t, e, n) {
      this.model = t, this._modelEventListeners = new Pt(), this.model = t, this._modelEventListeners.add(t.onWillDispose(() => e(t))), this._modelEventListeners.add(t.onDidChangeLanguage(i => n(t, i)));
    }
    dispose() {
      this._modelEventListeners.dispose();
    }
  },
  HKE = n_ || vr ? 1 : 2,
  WKE = class {
    constructor(t, e, n, i, r, s, o, a) {
      this.uri = t, this.initialUndoRedoSnapshot = e, this.time = n, this.sharesUndoRedoStack = i, this.heapSize = r, this.sha1 = s, this.versionId = o, this.alternativeVersionId = a;
    }
  },
  Gpt = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._configurationService = t, this._resourcePropertiesService = e, this._undoRedoService = n, this._instantiationService = i, this.logService = r, this._languageService = s, this._onModelAdded = this._register(new Ze()), this.onModelAdded = this._onModelAdded.event, this._onModelRemoved = this._register(new Ze()), this.onModelRemoved = this._onModelRemoved.event, this._onModelModeChanged = this._register(new Ze()), this.onModelLanguageChanged = this._onModelModeChanged.event, this._onModelSyncRequested = this._register(new Ze()), this.onModelSyncRequested = this._onModelSyncRequested.event, this._modelCreationOptionsByLanguageAndResource = Object.create(null), this._models = {}, this._disposedModels = new Map(), this._disposedModelsHeapSize = 0, this._register(this._configurationService.onDidChangeConfiguration(o => this._updateModelOptions(o))), this._updateModelOptions(void 0);
    }
    static _readModelOptions(t, e) {
      let n = wz.tabSize;
      if (t.editor && typeof t.editor.tabSize < "u") {
        const d = parseInt(t.editor.tabSize, 10);
        isNaN(d) || (n = d), n < 1 && (n = 1);
      }
      let i = "tabSize";
      if (t.editor && typeof t.editor.indentSize < "u" && t.editor.indentSize !== "tabSize") {
        const d = parseInt(t.editor.indentSize, 10);
        isNaN(d) || (i = Math.max(d, 1));
      }
      let r = wz.insertSpaces;
      t.editor && typeof t.editor.insertSpaces < "u" && (r = t.editor.insertSpaces === "false" ? !1 : !!t.editor.insertSpaces);
      let s = HKE;
      const o = t.eol;
      o === `\r
` ? s = 2 : o === `
` && (s = 1);
      let a = wz.trimAutoWhitespace;
      t.editor && typeof t.editor.trimAutoWhitespace < "u" && (a = t.editor.trimAutoWhitespace === "false" ? !1 : !!t.editor.trimAutoWhitespace);
      let l = wz.detectIndentation;
      t.editor && typeof t.editor.detectIndentation < "u" && (l = t.editor.detectIndentation === "false" ? !1 : !!t.editor.detectIndentation);
      let c = wz.largeFileOptimizations;
      t.editor && typeof t.editor.largeFileOptimizations < "u" && (c = t.editor.largeFileOptimizations === "false" ? !1 : !!t.editor.largeFileOptimizations);
      let u = wz.bracketPairColorizationOptions;
      return t.editor?.bracketPairColorization && typeof t.editor.bracketPairColorization == "object" && (u = {
        enabled: !!t.editor.bracketPairColorization.enabled,
        independentColorPoolPerBracketType: !!t.editor.bracketPairColorization.independentColorPoolPerBracketType
      }), {
        isForSimpleWidget: e,
        tabSize: n,
        indentSize: i,
        insertSpaces: r,
        detectIndentation: l,
        defaultEOL: s,
        trimAutoWhitespace: a,
        largeFileOptimizations: c,
        bracketPairColorizationOptions: u
      };
    }
    _getEOL(t, e) {
      if (t) return this._resourcePropertiesService.getEOL(t, e);
      const n = this._configurationService.getValue("files.eol", {
        overrideIdentifier: e
      });
      return n && typeof n == "string" && n !== "auto" ? n : Hf === Ju.Linux || Hf === Ju.Macintosh ? `
` : `\r
`;
    }
    _shouldRestoreUndoStack() {
      const t = this._configurationService.getValue("files.restoreUndoStack");
      return typeof t == "boolean" ? t : !0;
    }
    getCreationOptions(t, e, n) {
      const i = typeof t == "string" ? t : t.languageId;
      let r = this._modelCreationOptionsByLanguageAndResource[i + e];
      if (!r) {
        const s = this._configurationService.getValue("editor", {
            overrideIdentifier: i,
            resource: e
          }),
          o = this._getEOL(e, i);
        r = Gpt._readModelOptions({
          editor: s,
          eol: o
        }, n), this._modelCreationOptionsByLanguageAndResource[i + e] = r;
      }
      return r;
    }
    _updateModelOptions(t) {
      const e = this._modelCreationOptionsByLanguageAndResource;
      this._modelCreationOptionsByLanguageAndResource = Object.create(null);
      const n = Object.keys(this._models);
      for (let i = 0, r = n.length; i < r; i++) {
        const s = n[i],
          o = this._models[s],
          a = o.model.getLanguageId(),
          l = o.model.uri;
        if (t && !t.affectsConfiguration("editor", {
          overrideIdentifier: a,
          resource: l
        }) && !t.affectsConfiguration("files.eol", {
          overrideIdentifier: a,
          resource: l
        })) continue;
        const c = e[a + l],
          u = this.getCreationOptions(a, l, o.model.isForSimpleWidget);
        Gpt._setModelOptionsForModel(o.model, u, c);
      }
    }
    static _setModelOptionsForModel(t, e, n) {
      n && n.defaultEOL !== e.defaultEOL && t.getLineCount() === 1 && t.setEOL(e.defaultEOL === 1 ? 0 : 1), !(n && n.detectIndentation === e.detectIndentation && n.insertSpaces === e.insertSpaces && n.tabSize === e.tabSize && n.indentSize === e.indentSize && n.trimAutoWhitespace === e.trimAutoWhitespace && Jh(n.bracketPairColorizationOptions, e.bracketPairColorizationOptions)) && (e.detectIndentation ? (t.detectIndentation(e.insertSpaces, e.tabSize), t.updateOptions({
        trimAutoWhitespace: e.trimAutoWhitespace,
        bracketColorizationOptions: e.bracketPairColorizationOptions
      })) : t.updateOptions({
        insertSpaces: e.insertSpaces,
        tabSize: e.tabSize,
        indentSize: e.indentSize,
        trimAutoWhitespace: e.trimAutoWhitespace,
        bracketColorizationOptions: e.bracketPairColorizationOptions
      }));
    }
    _insertDisposedModel(t) {
      this._disposedModels.set(U3t(t.uri), t), this._disposedModelsHeapSize += t.heapSize;
    }
    _removeDisposedModel(t) {
      const e = this._disposedModels.get(U3t(t));
      return e && (this._disposedModelsHeapSize -= e.heapSize), this._disposedModels.delete(U3t(t)), e;
    }
    _ensureDisposedModelsHeapSize(t) {
      if (this._disposedModelsHeapSize > t) {
        const e = [];
        for (this._disposedModels.forEach(n => {
          n.sharesUndoRedoStack || e.push(n);
        }), e.sort((n, i) => n.time - i.time); e.length > 0 && this._disposedModelsHeapSize > t;) {
          const n = e.shift();
          this._removeDisposedModel(n.uri), n.initialUndoRedoSnapshot !== null && this._undoRedoService.restoreSnapshot(n.initialUndoRedoSnapshot);
        }
      }
    }
    _createModelData(t, e, n, i, r, s) {
      const o = this.getCreationOptions(e, n, i),
        a = this._instantiationService.createInstance(sB, t, e, o, n, r, s);
      if (n && this._disposedModels.has(U3t(n))) {
        const u = this._removeDisposedModel(n),
          d = this._undoRedoService.getElements(n),
          h = this._getSHA1Computer(),
          p = h.canComputeSHA1(a) ? h.computeSHA1(a) === u.sha1 : !1;
        if (p || u.sharesUndoRedoStack) {
          for (const f of d.past) knt(f) && f.matchesResource(n) && f.setModel(a);
          for (const f of d.future) knt(f) && f.matchesResource(n) && f.setModel(a);
          this._undoRedoService.setElementsValidFlag(n, !0, f => knt(f) && f.matchesResource(n)), p && (a._overwriteVersionId(u.versionId), a._overwriteAlternativeVersionId(u.alternativeVersionId), a._overwriteInitialUndoRedoSnapshot(u.initialUndoRedoSnapshot));
        } else u.initialUndoRedoSnapshot !== null && this._undoRedoService.restoreSnapshot(u.initialUndoRedoSnapshot);
      }
      const l = U3t(a.uri);
      if (this._models[l]) throw new Error("ModelService: Cannot add model because it already exists!");
      const c = new $KE(a, u => this._onWillDispose(u), (u, d) => this._onDidChangeLanguage(u, d));
      return this._models[l] = c, c;
    }
    updateModel(t, e) {
      const n = this.getCreationOptions(t.getLanguageId(), t.uri, t.isForSimpleWidget),
        {
          textBuffer: i,
          disposable: r
        } = RAr(e, n.defaultEOL);
      if (t.equalsTextBuffer(i)) {
        r.dispose();
        return;
      }
      t.pushStackElement(), t.pushEOL(i.getEOL() === `\r
` ? 1 : 0), t.pushEditOperations([], Gpt._computeEdits(t, i), () => []), t.pushStackElement(), r.dispose();
    }
    static _commonPrefix(t, e, n, i, r, s) {
      const o = Math.min(e, r);
      let a = 0;
      for (let l = 0; l < o && t.getLineContent(n + l) === i.getLineContent(s + l); l++) a++;
      return a;
    }
    static _commonSuffix(t, e, n, i, r, s) {
      const o = Math.min(e, r);
      let a = 0;
      for (let l = 0; l < o && t.getLineContent(n + e - l) === i.getLineContent(s + r - l); l++) a++;
      return a;
    }
    static _computeEdits(t, e) {
      const n = t.getLineCount(),
        i = e.getLineCount(),
        r = this._commonPrefix(t, n, 1, e, i, 1);
      if (n === i && r === n) return [];
      const s = this._commonSuffix(t, n - r, r, e, i - r, r);
      let o, a;
      return s > 0 ? (o = new zt(r + 1, 1, n - s + 1, 1), a = new zt(r + 1, 1, i - s + 1, 1)) : r > 0 ? (o = new zt(r, t.getLineMaxColumn(r), n, t.getLineMaxColumn(n)), a = new zt(r, 1 + e.getLineLength(r), i, 1 + e.getLineLength(i))) : (o = new zt(1, 1, n, t.getLineMaxColumn(n)), a = new zt(1, 1, i, 1 + e.getLineLength(i))), [Ak.replaceMove(o, e.getValueInRange(a, 0))];
    }
    createModel(t, e, n, i, r, s) {
      let o;
      return n?.scheme.endsWith("-anysphere") ? (i === void 0 && (i = !0), r === void 0 && (r = !0), s === void 0 && (s = r), i || this.logService.debug("Creating model with anysphere scheme that is not as a simple widget: ", n.toString()), r || this.logService.debug("Creating model with anysphere scheme and not skipping lsp sync: ", n.toString())) : (i === void 0 && (i = !1), r === void 0 && (r = !1), s === void 0 && (s = r)), e ? o = this._createModelData(t, e, n, i, r, s) : o = this._createModelData(t, oR, n, i, r, s), this._onModelAdded.fire(o.model), o.model;
    }
    destroyModel(t) {
      const e = this._models[U3t(t)];
      e && e.model.dispose();
    }
    getModels() {
      const t = [],
        e = Object.keys(this._models);
      for (let n = 0, i = e.length; n < i; n++) {
        const r = e[n];
        t.push(this._models[r].model);
      }
      return t;
    }
    getModel(t) {
      const e = U3t(t),
        n = this._models[e];
      return n ? n.model : null;
    }
    syncModelWithLSP(t) {
      t.syncedWithLSP || (t.skipLSPSync = !1, t.skipLSPRegistration = !1, this._languageService.requestRichLanguageFeatures(t.getLanguageId()), this._onModelSyncRequested.fire(t));
    }
    _schemaShouldMaintainUndoRedoElements(t) {
      return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote || t.scheme === Mt.vscodeUserData || t.scheme === Mt.vscodeNotebookCell || t.scheme === "fake-fs";
    }
    _onWillDispose(t) {
      const e = U3t(t.uri),
        n = this._models[e],
        i = this._undoRedoService.getUriComparisonKey(t.uri) !== t.uri.toString();
      let r = !1,
        s = 0;
      if (i || this._shouldRestoreUndoStack() && this._schemaShouldMaintainUndoRedoElements(t.uri)) {
        const l = this._undoRedoService.getElements(t.uri);
        if (l.past.length > 0 || l.future.length > 0) {
          for (const c of l.past) knt(c) && c.matchesResource(t.uri) && (r = !0, s += c.heapSize(t.uri), c.setModel(t.uri));
          for (const c of l.future) knt(c) && c.matchesResource(t.uri) && (r = !0, s += c.heapSize(t.uri), c.setModel(t.uri));
        }
      }
      const o = Gpt.MAX_MEMORY_FOR_CLOSED_FILES_UNDO_STACK,
        a = this._getSHA1Computer();
      if (r) {
        if (!i && (s > o || !a.canComputeSHA1(t))) {
          const l = n.model.getInitialUndoRedoSnapshot();
          l !== null && this._undoRedoService.restoreSnapshot(l);
        } else this._ensureDisposedModelsHeapSize(o - s), this._undoRedoService.setElementsValidFlag(t.uri, !1, l => knt(l) && l.matchesResource(t.uri)), this._insertDisposedModel(new WKE(t.uri, n.model.getInitialUndoRedoSnapshot(), Date.now(), i, s, a.computeSHA1(t), t.getVersionId(), t.getAlternativeVersionId()));
      } else if (!i) {
        const l = n.model.getInitialUndoRedoSnapshot();
        l !== null && this._undoRedoService.restoreSnapshot(l);
      }
      delete this._models[e], n.dispose(), delete this._modelCreationOptionsByLanguageAndResource[t.getLanguageId() + t.uri], this._onModelRemoved.fire(t);
    }
    _onDidChangeLanguage(t, e) {
      const n = e.oldLanguage,
        i = t.getLanguageId(),
        r = this.getCreationOptions(n, t.uri, t.isForSimpleWidget),
        s = this.getCreationOptions(i, t.uri, t.isForSimpleWidget);
      Gpt._setModelOptionsForModel(t, s, r), this._onModelModeChanged.fire({
        model: t,
        oldLanguageId: n
      });
    }
    _getSHA1Computer() {
      return new GKE();
    }
  };
Gpt.MAX_MEMORY_FOR_CLOSED_FILES_UNDO_STACK = 20 * 1024 * 1024, Gpt = Ae([F(0, fi), F(1, AEi), F(2, N8), F(3, _n), F(4, Ni), F(5, Dh)], Gpt);
var DCb = class nfy {
  canComputeSHA1(e) {
    return e.getValueLength() <= nfy.MAX_MODEL_SIZE;
  }
  computeSHA1(e) {
    const n = new Bse(),
      i = e.createSnapshot();
    let r;
    for (; r = i.read();) n.update(r);
    return n.digest();
  }
};
DCb.MAX_MODEL_SIZE = 10 * 1024 * 1024;
var GKE = DCb;
mT(), ur(), Un(), rB(), sh(), kt(), Xi(), Vp();
var Y$c = class extends Gpt {
  constructor(t, e, n, i, r, s, o) {
    super(t, e, n, r, s, o), this._pathService = i;
  }
  _schemaShouldMaintainUndoRedoElements(t) {
    return super._schemaShouldMaintainUndoRedoElements(t) || t.scheme === this._pathService.defaultUriScheme;
  }
};
Y$c = Ae([F(0, fi), F(1, AEi), F(2, N8), F(3, yd), F(4, _n), F(5, Ni), F(6, Dh)], Y$c), Cn(ld, Y$c, 1), Nrs(), E(), kt(), ds(), id(), qt(), Ve(), Xi(), Un(), Xn(), Vi(), bi(), yX();
var X$c = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._instantiationService = t, this._extensionService = e, this._logService = n, this._contextKeyService = i, this._workbenchCommandRegistry = r, this._extensionHostIsReady = !1, this._agentLayoutActionIdServerAllowlist = new Set(), this._agentLayoutActionIdServerDenylist = new Set(), this._onWillExecuteCommand = this._register(new Ze()), this.onWillExecuteCommand = this._onWillExecuteCommand.event, this._onDidExecuteCommand = this._register(new Ze()), this.onDidExecuteCommand = this._onDidExecuteCommand.event, this._extensionService.whenInstalledExtensionsRegistered().then(s => this._extensionHostIsReady = s), this._starActivation = null;
  }
  _activateStar() {
    return this._starActivation || (this._starActivation = Promise.race([this._extensionService.activateByEvent("*"), pd(3e4)])), this._starActivation;
  }
  _signalE2ECommandCompletion(t, e) {
    const n = globalThis,
      i = n && n.__e2eCommandSeqById;
    return !i || typeof i != "object" ? e : e.finally(() => {
      const r = globalThis,
        s = r && r.__e2eCommandSeqById;
      if (s && typeof s == "object") {
        const o = typeof s[t] == "number" ? s[t] : 0;
        s[t] = o + 1;
      }
    });
  }
  async executeCommand(t, ...e) {
    return this.executeCommandImpl(t, void 0, ...e);
  }
  async executeCommandWithAbortSignal(t, e, ...n) {
    return this.executeCommandImpl(t, e, ...n);
  }
  async executeCommandImpl(t, e, ...n) {
    e?.throwIfAborted(), this._logService.trace("CommandService#executeCommand", t);
    const i = `onCommand:${t}`;
    if (!!this.getCommand(t)) {
      if (this._extensionService.activationEventIsDone(i)) {
        const c = this._tryExecuteCommand(t, n, e);
        return this._signalE2ECommandCompletion(t, c);
      }
      if (!this._extensionHostIsReady) {
        this._extensionService.activateByEvent(i);
        const c = this._tryExecuteCommand(t, n, e);
        return this._signalE2ECommandCompletion(t, c);
      }
      await this._extensionService.activateByEvent(i, void 0, void 0, e);
      const l = this._tryExecuteCommand(t, n, e);
      return this._signalE2ECommandCompletion(t, l);
    }
    const s = sn.filter(sn.any(us.onDidRegisterCommand, this._workbenchCommandRegistry.onDidRegisterCommand), l => l === t),
      o = new Pt();
    try {
      await Promise.all([this._extensionService.activateByEvent(i, void 0, void 0, e), n$e(Promise.race([this._activateStar(), sn.toPromise(s, o)]), "Waiting for activation aborted", e)]);
    } finally {
      o.dispose();
    }
    const a = this._tryExecuteCommand(t, n, e);
    return this._signalE2ECommandCompletion(t, a);
  }
  _tryExecuteCommand(t, e, n) {
    n?.throwIfAborted();
    const i = this.getCommand(t);
    if (!i) return Promise.reject(new Error(`command '${t}' not found`));
    try {
      this._onWillExecuteCommand.fire({
        commandId: t,
        args: e
      });
      const r = this._instantiationService.invokeFunction(i.handler, ...e);
      return this._onDidExecuteCommand.fire({
        commandId: t,
        args: e
      }), n$e(Promise.resolve(r), "Command execution aborted", n);
    } catch (r) {
      return Promise.reject(r);
    }
  }
  getCommand(t) {
    return this._workbenchCommandRegistry.getCommand(t);
  }
};
X$c = Ae([F(0, _n), F(1, nd), F(2, Ni), F(3, Dr), F(4, yV)], X$c), Cn(sr, X$c, 1), E(), Lt(), Eo(), id(), DF(), er(), To(), bi(), ur(), HFi(), jl(), qt(), E(), Lt(), To(), hW(), v_();