var ama = class extends oma {
    constructor() {
      super(...arguments), this._configurationGroups = [];
    }
    get configurationGroups() {
      return this._configurationGroups;
    }
    parse() {
      super.parse(), this._configurationGroups = Ofm(this.settingsModel, (e, t) => t.length === 0);
    }
    isSettingsProperty(e, t) {
      return e === "settings" && t.length === 1;
    }
  },
  cma = class extends Ee {
    constructor(e, t, n) {
      super(), this._mostCommonlyUsedSettingsKeys = e, this.target = t, this.configurationService = n, this._settingsByName = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(n.onDidChangeConfiguration(i => {
        i.source === 7 && (this.reset(), this._onDidChange.fire());
      }));
    }
    getContent(e = !1) {
      return (!this._content || e) && this.initialize(), this._content;
    }
    getContentWithoutMostCommonlyUsed(e = !1) {
      return (!this._contentWithoutMostCommonlyUsed || e) && this.initialize(), this._contentWithoutMostCommonlyUsed;
    }
    getSettingsGroups(e = !1) {
      return (!this._allSettingsGroups || e) && this.initialize(), this._allSettingsGroups;
    }
    initialize() {
      this._allSettingsGroups = this.parse(), this._content = this.toContent(this._allSettingsGroups, 0), this._contentWithoutMostCommonlyUsed = this.toContent(this._allSettingsGroups, 1);
    }
    reset() {
      this._content = void 0, this._contentWithoutMostCommonlyUsed = void 0, this._allSettingsGroups = void 0;
    }
    parse() {
      const e = this.getRegisteredGroups();
      return this.initAllSettingsMap(e), [this.getMostCommonlyUsedSettings(), ...e];
    }
    getRegisteredGroups() {
      const e = yn.as(gu.Configuration).getConfigurations().slice(),
        t = this.removeEmptySettingsGroups(e.sort(this.compareConfigurationNodes).reduce((n, i, r, s) => this.parseConfig(i, n, s), []));
      return this.sortGroups(t);
    }
    sortGroups(e) {
      return e.forEach(t => {
        t.sections.forEach(n => {
          n.settings.sort((i, r) => i.key.localeCompare(r.key));
        });
      }), e;
    }
    initAllSettingsMap(e) {
      this._settingsByName = new Map();
      for (const t of e) for (const n of t.sections) for (const i of n.settings) this._settingsByName.set(i.key, i);
    }
    getMostCommonlyUsedSettings() {
      const e = id(this._mostCommonlyUsedSettingsKeys.map(t => {
        const n = this._settingsByName.get(t);
        return n ? {
          description: n.description,
          key: n.key,
          value: n.value,
          keyRange: ML,
          range: ML,
          valueRange: ML,
          overrides: [],
          scope: 5,
          type: n.type,
          enum: n.enum,
          enumDescriptions: n.enumDescriptions,
          descriptionRanges: []
        } : null;
      }));
      return {
        id: "mostCommonlyUsed",
        range: ML,
        title: k(12946, null),
        titleRange: ML,
        sections: [{
          settings: e
        }]
      };
    }
    parseConfig(e, t, n, i, r) {
      r = r || {};
      let s = e.title;
      if (!s) {
        const o = n.find(a => a.id === e.id && a.title);
        o && (s = o.title);
      }
      if (s && (i ? i.sections[i.sections.length - 1].title = s : (i = t.find(o => o.title === s && o.extensionInfo?.id === e.extensionInfo?.id), i || (i = {
        sections: [{
          settings: []
        }],
        id: e.id || "",
        title: s || "",
        titleRange: ML,
        order: e.order,
        range: ML,
        extensionInfo: e.extensionInfo
      }, t.push(i)))), e.properties) {
        i || (i = {
          sections: [{
            settings: []
          }],
          id: e.id || "",
          title: e.id || "",
          titleRange: ML,
          order: e.order,
          range: ML,
          extensionInfo: e.extensionInfo
        }, t.push(i));
        const o = [];
        for (const a of [...i.sections[i.sections.length - 1].settings, ...this.parseSettings(e)]) r[a.key] || (o.push(a), r[a.key] = !0);
        o.length && (i.sections[i.sections.length - 1].settings = o);
      }
      return e.allOf?.forEach(o => this.parseConfig(o, t, n, i, r)), t;
    }
    removeEmptySettingsGroups(e) {
      const t = [];
      for (const n of e) n.sections = n.sections.filter(i => i.settings.length > 0), n.sections.length && t.push(n);
      return t;
    }
    parseSettings(e) {
      const t = [],
        n = e.properties,
        i = e.extensionInfo,
        r = e.extensionInfo?.id === e.id ? e.title : e.id;
      for (const s in n) {
        const o = n[s];
        if (this.matchesScope(o)) {
          const a = o.default;
          let c = o.markdownDescription || o.description || "";
          typeof c != "string" && (c = "");
          const l = c.split(`
`),
            u = IU.test(s) ? this.parseOverrideSettings(o.default) : [];
          let h;
          o.type === "array" && o.items && !Array.isArray(o.items) && o.items.type && (o.items.enum ? h = "enum" : Array.isArray(o.items.type) || (h = o.items.type));
          const p = o.type === "object" ? o.properties : void 0,
            g = o.type === "object" ? o.patternProperties : void 0,
            f = o.type === "object" ? o.additionalProperties : void 0;
          let v = o.enum,
            b = o.markdownEnumDescriptions ?? o.enumDescriptions,
            y = !!o.markdownEnumDescriptions;
          h === "enum" && !Array.isArray(o.items) && (v = o.items.enum, b = o.items.markdownEnumDescriptions ?? o.items.enumDescriptions, y = !!o.items.markdownEnumDescriptions);
          let w = !1;
          o.type === "object" && !o.additionalProperties && o.properties && Object.keys(o.properties).length && (w = Object.keys(o.properties).every(A => o.properties[A].type === "boolean"));
          let E = !1;
          IU.test(s) && (E = !0);
          let x;
          if (!E) {
            const A = o;
            A && A.defaultValueSource && (x = A.defaultValueSource);
          }
          !v && (o.enumItemLabels || b || y) && console.error(`The setting ${s} has enum-related fields, but doesn't have an enum field. This setting may render improperly in the Settings editor.`), t.push({
            key: s,
            value: a,
            description: l,
            descriptionIsMarkdown: !!o.markdownDescription,
            range: ML,
            keyRange: ML,
            valueRange: ML,
            descriptionRanges: [],
            overrides: u,
            scope: o.scope,
            type: o.type,
            arrayItemType: h,
            objectProperties: p,
            objectPatternProperties: g,
            objectAdditionalProperties: f,
            enum: v,
            enumDescriptions: b,
            enumDescriptionsAreMarkdown: y,
            enumItemLabels: o.enumItemLabels,
            uniqueItems: o.uniqueItems,
            tags: o.tags,
            disallowSyncIgnore: o.disallowSyncIgnore,
            restricted: o.restricted,
            extensionInfo: i,
            deprecationMessage: o.markdownDeprecationMessage || o.deprecationMessage,
            deprecationMessageIsMarkdown: !!o.markdownDeprecationMessage,
            validator: Pfm(o),
            allKeysAreBoolean: w,
            editPresentation: o.editPresentation,
            order: o.order,
            nonLanguageSpecificDefaultValueSource: x,
            isLanguageTagSetting: E,
            categoryLabel: r
          });
        }
      }
      return t;
    }
    parseOverrideSettings(e) {
      return Object.keys(e).map(t => ({
        key: t,
        value: e[t],
        description: [],
        descriptionIsMarkdown: !1,
        range: ML,
        keyRange: ML,
        valueRange: ML,
        descriptionRanges: [],
        overrides: []
      }));
    }
    matchesScope(e) {
      return e.scope ? this.target === 6 ? Byr.indexOf(e.scope) !== -1 : this.target === 5 ? JJt.indexOf(e.scope) !== -1 : !0 : !0;
    }
    compareConfigurationNodes(e, t) {
      if (typeof e.order != "number") return 1;
      if (typeof t.order != "number") return -1;
      if (e.order === t.order) {
        const n = e.title || "",
          i = t.title || "";
        return n.localeCompare(i);
      }
      return e.order - t.order;
    }
    toContent(e, t) {
      const n = new lma();
      for (let i = t; i < e.length; i++) n.pushGroup(e[i], i === t, i === e.length - 1);
      return n.getContent();
    }
  },
  Ffm = class extends sma {
    constructor(e, t, n) {
      super(), this._uri = e, this.defaultSettings = n, this._onDidChangeGroups = this._register(new be()), this.onDidChangeGroups = this._onDidChangeGroups.event, this._register(n.onDidChange(() => this._onDidChangeGroups.fire())), this._model = t.object.textEditorModel, this._register(this.onWillDispose(() => t.dispose()));
    }
    get uri() {
      return this._uri;
    }
    get target() {
      return this.defaultSettings.target;
    }
    get settingsGroups() {
      return this.defaultSettings.getSettingsGroups();
    }
    get filterGroups() {
      return this.settingsGroups.slice(1);
    }
    update() {
      if (this._model.isDisposed()) return;
      const e = [...this._currentResultGroups.values()].sort((o, a) => o.order - a.order),
        t = e.filter(o => o.result.filterMatches.length),
        n = this.settingsGroups.at(-1).range.endLineNumber + 2,
        {
          settingsGroups: i,
          matches: r
        } = this.writeResultGroups(t, n),
        s = this.collectMetadata(e);
      return e.length ? {
        allGroups: this.settingsGroups,
        filteredGroups: i,
        matches: r,
        metadata: s ?? void 0
      } : void 0;
    }
    writeResultGroups(e, t) {
      const n = t - 1,
        i = new lma(n),
        r = [],
        s = [];
      e.length && (i.pushLine(","), e.forEach(h => {
        const p = this.getGroup(h);
        r.push(p), s.push(...this.writeSettingsGroupToBuilder(i, p, h.result.filterMatches));
      }));
      const o = i.getContent() + `
`,
        a = this._model.getLineCount(),
        c = new Ja(t, 1, t, 1),
        l = {
          text: o,
          forceMoveMarkers: !0,
          range: new _t(t, 1, a, 1)
        };
      this._model.pushEditOperations([c], [l], () => [c]);
      const u = Math.min(t + 60, this._model.getLineCount());
      return this._model.tokenization.forceTokenization(u), {
        matches: s,
        settingsGroups: r
      };
    }
    writeSettingsGroupToBuilder(e, t, n) {
      return n = n.map(r => ({
        setting: r.setting,
        score: r.score,
        matchType: r.matchType,
        keyMatchScore: r.keyMatchScore,
        matches: r.matches && r.matches.map(s => new _t(s.startLineNumber - r.setting.range.startLineNumber, s.startColumn, s.endLineNumber - r.setting.range.startLineNumber, s.endColumn))
      })), e.pushGroup(t), n.map(r => r.matches || []).flatMap((r, s) => {
        const o = t.sections[0].settings[s];
        return r.map(a => new _t(a.startLineNumber + o.range.startLineNumber, a.startColumn, a.endLineNumber + o.range.startLineNumber, a.endColumn));
      });
    }
    copySetting(e) {
      return {
        description: e.description,
        scope: e.scope,
        type: e.type,
        enum: e.enum,
        enumDescriptions: e.enumDescriptions,
        key: e.key,
        value: e.value,
        range: e.range,
        overrides: [],
        overrideOf: e.overrideOf,
        tags: e.tags,
        deprecationMessage: e.deprecationMessage,
        keyRange: ML,
        valueRange: ML,
        descriptionIsMarkdown: void 0,
        descriptionRanges: []
      };
    }
    getPreference(e) {
      for (const t of this.settingsGroups) for (const n of t.sections) for (const i of n.settings) if (i.key === e) return i;
    }
    getGroup(e) {
      return {
        id: e.id,
        range: ML,
        title: e.label,
        titleRange: ML,
        sections: [{
          settings: e.result.filterMatches.map(t => this.copySetting(t.setting))
        }]
      };
    }
  },
  lma = class {
    constructor(e = 0) {
      this._rangeOffset = e, this._contentByLines = [];
    }
    get lineCountWithOffset() {
      return this._contentByLines.length + this._rangeOffset;
    }
    get lastLine() {
      return this._contentByLines[this._contentByLines.length - 1] || "";
    }
    pushLine(...e) {
      this._contentByLines.push(...e);
    }
    pushGroup(e, t, n) {
      this._contentByLines.push(t ? "[{" : "{");
      const i = this._pushGroup(e, "  ");
      if (i) {
        const r = i.range.endLineNumber - this._rangeOffset,
          s = this._contentByLines[r - 2];
        this._contentByLines[r - 2] = s.substring(0, s.length - 1);
      }
      this._contentByLines.push(n ? "}]" : "},");
    }
    _pushGroup(e, t) {
      let n = null;
      const i = this.lineCountWithOffset + 1;
      for (const r of e.sections) {
        if (r.title) {
          const s = this.lineCountWithOffset + 1;
          this.addDescription([r.title], t, this._contentByLines), r.titleRange = {
            startLineNumber: s,
            startColumn: 1,
            endLineNumber: this.lineCountWithOffset,
            endColumn: this.lastLine.length
          };
        }
        if (r.settings.length) for (const s of r.settings) this.pushSetting(s, t), n = s;
      }
      return e.range = {
        startLineNumber: i,
        startColumn: 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length
      }, n;
    }
    getContent() {
      return this._contentByLines.join(`
`);
    }
    pushSetting(e, t) {
      const n = this.lineCountWithOffset + 1;
      this.pushSettingDescription(e, t);
      let i = t;
      const r = JSON.stringify(e.key);
      i += r, e.keyRange = {
        startLineNumber: this.lineCountWithOffset + 1,
        startColumn: i.indexOf(e.key) + 1,
        endLineNumber: this.lineCountWithOffset + 1,
        endColumn: e.key.length
      }, i += ": ";
      const s = this.lineCountWithOffset + 1;
      this.pushValue(e, i, t), e.valueRange = {
        startLineNumber: s,
        startColumn: i.length + 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length + 1
      }, this._contentByLines[this._contentByLines.length - 1] += ",", this._contentByLines.push(""), e.range = {
        startLineNumber: n,
        startColumn: 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length
      };
    }
    pushSettingDescription(e, t) {
      const n = s => s.replace(/`#(.*)#`/g, (o, a) => `\`${a}\``);
      e.descriptionRanges = [];
      const i = t + "// ",
        r = e.deprecationMessage?.split(/\n/g) ?? [];
      for (let s of [...r, ...e.description]) s = n(s), this._contentByLines.push(i + s), e.descriptionRanges.push({
        startLineNumber: this.lineCountWithOffset,
        startColumn: this.lastLine.indexOf(s) + 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length
      });
      e.enum && e.enumDescriptions?.some(s => !!s) && e.enumDescriptions.forEach((s, o) => {
        const a = ZOS(String(e.enum[o])),
          c = s ? `${a}: ${n(s)}` : a,
          l = c.split(/\n/g);
        l[0] = " - " + l[0], this._contentByLines.push(...l.map(u => `${t}// ${u}`)), e.descriptionRanges.push({
          startLineNumber: this.lineCountWithOffset,
          startColumn: this.lastLine.indexOf(c) + 1,
          endLineNumber: this.lineCountWithOffset,
          endColumn: this.lastLine.length
        });
      });
    }
    pushValue(e, t, n) {
      const i = JSON.stringify(e.value, null, n);
      if (i && typeof e.value == "object") {
        if (e.overrides && e.overrides.length) {
          this._contentByLines.push(t + " {");
          for (const o of e.overrides) this.pushSetting(o, n + n), this._contentByLines.pop();
          const r = e.overrides[e.overrides.length - 1],
            s = this._contentByLines[r.range.endLineNumber - 2];
          this._contentByLines[r.range.endLineNumber - 2] = s.substring(0, s.length - 1), this._contentByLines.push(n + "}");
        } else {
          const r = i.split(`
`);
          this._contentByLines.push(t + r[0]);
          for (let s = 1; s < r.length; s++) this._contentByLines.push(n + r[s]);
        }
      } else this._contentByLines.push(t + i);
    }
    addDescription(e, t, n) {
      for (const i of e) n.push(t + "// " + i);
    }
  },
  YOS = class extends lma {
    constructor(e = "	") {
      super(0), this.indent = e;
    }
    pushGroup(e) {
      this._pushGroup(e, this.indent);
    }
  },
  XOS = class extends Ee {
    constructor(e) {
      super(), this.defaultSettings = e, this._content = null, this._onDidContentChanged = this._register(new be()), this.onDidContentChanged = this._onDidContentChanged.event, this._register(e.onDidChange(() => {
        this._content = null, this._onDidContentChanged.fire();
      }));
    }
    get content() {
      if (this._content === null) {
        const e = new YOS();
        e.pushLine("{");
        for (const t of this.defaultSettings.getRegisteredGroups()) e.pushGroup(t);
        e.pushLine("}"), this._content = e.getContent();
      }
      return this._content;
    }
  };
function ZOS(e) {
  return e && e.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function Bfm(e) {
  return "// " + k(12947, null) + `
` + e.getDefaultKeybindingsContent();
}
var uma = class {
  constructor(e, t) {
    this._uri = e, this.keybindingService = t;
  }
  get uri() {
    return this._uri;
  }
  get content() {
    return this._content || (this._content = Bfm(this.keybindingService)), this._content;
  }
  getPreference() {
    return null;
  }
  dispose() {}
};
uma = re([C(1, Yr)], uma), I(), Si(), qn(), ut(), nt(), hh(), Bx(), I(), ut(), br(), Ls(), qn(), Ky(), tvt(), ni(), YEe(), ao(), I(), jy();
var Wtn = class {
  constructor(e, t, n, i, r, s, o) {
    this._resolvedKeybindingItemBrand = void 0, this.resolvedKeybinding = e, this.chords = e ? y0r(e.getDispatchChords()) : [], e && this.chords.length === 0 && (this.chords = y0r(e.getSingleModifierDispatchChords())), this.bubble = t ? t.charCodeAt(0) === Cn.Caret : !1, this.command = this.bubble ? t.substr(1) : t, this.commandArgs = n, this.when = i, this.isDefault = r, this.extensionId = s, this.isBuiltinExtension = o;
  }
};
function y0r(e) {
  const t = [];
  for (let n = 0, i = e.length; n < i; n++) {
    const r = e[n];
    if (!r) return [];
    t.push(r);
  }
  return t;
}
I(), br(), Cc(), ni();
function Ufm(e, t) {
  const n = [],
    i = new Map(),
    r = (s, o) => {
      if (!i.has(s) && (i.set(s, !0), !(s[0] === "_" || s.indexOf("vscode.") === 0) && e.get(s) !== !0)) {
        if (!o) {
          const a = t.getCommand(s);
          if (a && typeof a.metadata == "object" && iy(a.metadata.args)) return;
        }
        n.push(s);
      }
    };
  for (const s of Fn.getMenuItems(Le.CommandPalette)) $Ce(s) && r(s.command.id, !0);
  for (const s of YC.getEditorActions()) r(s.id, !0);
  for (const s of t.getCommands().keys()) r(s, !1);
  return n;
}
Ir(), mc(), V_(), dn(), M8();
var Hat = "keybinding.entry.template",
  $fm = k(12931, null),
  Hfm = k(12932, null),
  Wfm = k(12933, null);
function QOS(e, t) {
  const n = t ? ` +when:${t}` : "";
  return `@command:${e}${n}`;
}
var JOS = S5t(lXe, HMe, cXe),
  eFS = /@command:\s*([^\+]+)/i,
  tFS = /\+when:\s*(.+)/i,
  Gfm = /@source:\s*(user|default|system|extension)/i,
  jfm = /@ext:\s*((".+")|([^\s]+))/i,
  nFS = /@keybinding:\s*((\".+\")|(\S+))/i,
  bme = class extends xpe {
    constructor(e, t, n, i) {
      super(), this.keybindingsService = t, this.extensionService = n, this.workbenchCommandRegistry = i, this._keybindingItems = [], this._keybindingItemsSortedByPrecedence = [], this.modifierLabels = {
        ui: evt.modifierLabels[e],
        aria: rhs.modifierLabels[e],
        user: _1i.modifierLabels[e]
      };
    }
    fetch(e, t = !1) {
      let n = t ? this._keybindingItemsSortedByPrecedence : this._keybindingItems;
      const i = eFS.exec(e);
      if (i && i[1]) {
        const r = i[1].trim();
        let s = n.filter(o => o.command === r);
        if (s.length) {
          const o = tFS.exec(e);
          if (o && o[1]) {
            const a = o[1].trim();
            s = this.filterByWhen(s, r, a);
          }
        }
        return s.map(o => ({
          id: bme.getId(o),
          keybindingItem: o,
          templateId: Hat
        }));
      }
      if (Gfm.test(e)) n = this.filterBySource(n, e), e = e.replace(Gfm, "");else {
        const r = jfm.exec(e);
        if (r && (r[2] || r[3])) {
          const s = r[2] ? r[2].substring(1, r[2].length - 1) : r[3];
          n = this.filterByExtension(n, s), e = e.replace(jfm, "");
        } else {
          const s = nFS.exec(e);
          s && (s[2] || s[3]) && (e = s[2] || `"${s[3]}"`);
        }
      }
      return e = e.trim(), e ? this.filterByText(n, e) : n.map(r => ({
        id: bme.getId(r),
        keybindingItem: r,
        templateId: Hat
      }));
    }
    filterBySource(e, t) {
      return /@source:\s*default/i.test(t) || /@source:\s*system/i.test(t) ? e.filter(n => n.source === $fm) : /@source:\s*user/i.test(t) ? e.filter(n => n.source === Wfm) : /@source:\s*extension/i.test(t) ? e.filter(n => !ns(n.source) || n.source === Hfm) : e;
    }
    filterByExtension(e, t) {
      return t = t.toLowerCase().trim(), e.filter(n => !ns(n.source) && (Bu.equals(n.source.identifier, t) || n.source.displayName?.toLowerCase() === t.toLowerCase()));
    }
    filterByText(e, t) {
      const n = t.charAt(0) === '"',
        i = t.charAt(t.length - 1) === '"',
        r = n && i;
      n && (t = t.substring(1)), i && (t = t.substring(0, t.length - 1)), t = t.trim();
      const s = [],
        o = t.split(" "),
        a = this.splitKeybindingWords(o);
      for (const c of e) {
        const l = new iFS(this.modifierLabels, c, t, o, a, r);
        (l.commandIdMatches || l.commandLabelMatches || l.commandDefaultLabelMatches || l.sourceMatches || l.whenMatches || l.keybindingMatches || l.extensionIdMatches || l.extensionLabelMatches) && s.push({
          id: bme.getId(c),
          templateId: Hat,
          commandLabelMatches: l.commandLabelMatches || void 0,
          commandDefaultLabelMatches: l.commandDefaultLabelMatches || void 0,
          keybindingItem: c,
          keybindingMatches: l.keybindingMatches || void 0,
          commandIdMatches: l.commandIdMatches || void 0,
          sourceMatches: l.sourceMatches || void 0,
          whenMatches: l.whenMatches || void 0,
          extensionIdMatches: l.extensionIdMatches || void 0,
          extensionLabelMatches: l.extensionLabelMatches || void 0
        });
      }
      return s;
    }
    filterByWhen(e, t, n) {
      if (e.length === 0) return [];
      const i = e.filter(a => a.when === n);
      if (i.length) return i;
      const r = e[0].commandLabel,
        s = new Wtn(void 0, t, null, he.deserialize(n), !1, null, !1),
        o = new Map([[t, r]]);
      return [bme.toKeybindingEntry(t, s, o, this.getExtensionsMapping())];
    }
    splitKeybindingWords(e) {
      const t = [];
      for (const n of e) t.push(...id(n.split("+")));
      return t;
    }
    async resolve(e = new Map()) {
      const t = this.getExtensionsMapping();
      this._keybindingItemsSortedByPrecedence = [];
      const n = new Map();
      for (const r of this.keybindingsService.getKeybindings()) r.command && (this._keybindingItemsSortedByPrecedence.push(bme.toKeybindingEntry(r.command, r, e, t)), n.set(r.command, !0));
      const i = this.keybindingsService.getDefaultKeybindings().map(r => r.command);
      for (const r of Ufm(n, this.workbenchCommandRegistry)) {
        const s = new Wtn(void 0, r, null, void 0, i.indexOf(r) === -1, null, !1);
        this._keybindingItemsSortedByPrecedence.push(bme.toKeybindingEntry(r, s, e, t));
      }
      return this._keybindingItemsSortedByPrecedence = eg(this._keybindingItemsSortedByPrecedence, r => bme.getId(r)), this._keybindingItems = this._keybindingItemsSortedByPrecedence.slice(0).sort((r, s) => bme.compareKeybindingData(r, s)), super.resolve();
    }
    static getId(e) {
      return e.command + (e?.keybinding?.getAriaLabel() ?? "") + e.when + (ns(e.source) ? e.source : e.source.identifier.value);
    }
    getExtensionsMapping() {
      const e = new CN();
      for (const t of this.extensionService.extensions) e.set(t.identifier, t);
      return e;
    }
    static compareKeybindingData(e, t) {
      return e.keybinding && !t.keybinding ? -1 : t.keybinding && !e.keybinding ? 1 : e.commandLabel && !t.commandLabel ? -1 : t.commandLabel && !e.commandLabel ? 1 : e.commandLabel && t.commandLabel && e.commandLabel !== t.commandLabel ? e.commandLabel.localeCompare(t.commandLabel) : e.command === t.command ? e.keybindingItem.isDefault ? 1 : -1 : e.command.localeCompare(t.command);
    }
    static toKeybindingEntry(e, t, n, i) {
      const r = Fn.getCommand(e),
        s = n.get(e);
      let o = Wfm;
      if (t.isDefault) {
        const a = t.extensionId ?? (t.resolvedKeybinding ? void 0 : r?.source?.id);
        o = a ? i.get(a) ?? Hfm : $fm;
      }
      return {
        keybinding: t.resolvedKeybinding,
        keybindingItem: t,
        command: e,
        commandLabel: bme.getCommandLabel(r, s),
        commandDefaultLabel: bme.getCommandDefaultLabel(r),
        when: t.when ? t.when.serialize() : "",
        source: o
      };
    }
    static getCommandDefaultLabel(e) {
      if (!Jle.isDefaultVariant() && e && e.title && e.title.original) {
        const t = e.category ? e.category.original : void 0,
          n = e.title.original;
        return t ? k(12934, null, t, n) : n;
      }
      return null;
    }
    static getCommandLabel(e, t) {
      if (e) {
        const n = e.category ? typeof e.category == "string" ? e.category : e.category.value : void 0,
          i = typeof e.title == "string" ? e.title : e.title.value;
        return n ? k(12935, null, n, i) : i;
      }
      return t || "";
    }
  };
bme = re([C(1, Yr), C(2, Ua), C(3, f4)], bme);
var iFS = class {
    constructor(e, t, n, i, r, s) {
      this.modifierLabels = e, this.commandIdMatches = null, this.commandLabelMatches = null, this.commandDefaultLabelMatches = null, this.sourceMatches = null, this.whenMatches = null, this.keybindingMatches = null, this.extensionIdMatches = null, this.extensionLabelMatches = null, s || (this.commandIdMatches = this.matches(n, t.command, S5t(HMe, m0i), i), this.commandLabelMatches = t.commandLabel ? this.matches(n, t.commandLabel, (o, a) => HMe(o, t.commandLabel, !0), i) : null, this.commandDefaultLabelMatches = t.commandDefaultLabel ? this.matches(n, t.commandDefaultLabel, (o, a) => HMe(o, t.commandDefaultLabel, !0), i) : null, this.whenMatches = t.when ? this.matches(null, t.when, S5t(HMe, m0i), i) : null, ns(t.source) ? this.sourceMatches = this.matches(n, t.source, (o, a) => HMe(o, t.source, !0), i) : this.extensionLabelMatches = t.source.displayName ? this.matches(n, t.source.displayName, (o, a) => HMe(o, t.commandLabel, !0), i) : null), this.keybindingMatches = t.keybinding ? this.matchesKeybinding(t.keybinding, n, r, s) : null;
    }
    matches(e, t, n, i) {
      let r = e ? JOS(e, t) : null;
      return r || (r = this.matchesWords(i, t, n)), r && (r = this.filterAndSort(r)), r;
    }
    matchesWords(e, t, n) {
      let i = [];
      for (const r of e) {
        const s = n(r, t);
        if (s) i = [...(i || []), ...s];else {
          i = null;
          break;
        }
      }
      return i;
    }
    filterAndSort(e) {
      return eg(e, t => t.start + "." + t.end).filter(t => !e.some(n => !(n.start === t.start && n.end === t.end) && n.start <= t.start && n.end >= t.end)).sort((t, n) => t.start - n.start);
    }
    matchesKeybinding(e, t, n, i) {
      const [r, s] = e.getChords(),
        o = e.getUserSettingsLabel(),
        a = e.getAriaLabel(),
        c = e.getLabel();
      if (o && Ufe(t, o) === 0 || a && Ufe(t, a) === 0 || c && Ufe(t, c) === 0) return {
        firstPart: this.createCompleteMatch(r),
        chordPart: this.createCompleteMatch(s)
      };
      const l = {};
      let u = {};
      const h = [],
        p = [];
      let g = [],
        f = !0;
      for (let v = 0; v < n.length; v++) {
        const b = n[v];
        let y = !1,
          w = !1;
        f = f && !l.keyCode;
        let E = !u.keyCode;
        if (f && (y = this.matchPart(r, l, b, i), l.keyCode)) {
          for (const x of g) p.indexOf(x) === -1 && h.splice(h.indexOf(x), 1);
          u = {}, g = [], E = !1;
        }
        E && (w = this.matchPart(s, u, b, i)), y && p.push(v), w && g.push(v), (y || w) && h.push(v), f = f && this.isModifier(b);
      }
      return h.length !== n.length || i && (!this.isCompleteMatch(r, l) || !Ofe(u) && !this.isCompleteMatch(s, u)) ? null : this.hasAnyMatch(l) || this.hasAnyMatch(u) ? {
        firstPart: l,
        chordPart: u
      } : null;
    }
    matchPart(e, t, n, i) {
      let r = !1;
      return this.matchesMetaModifier(e, n) && (r = !0, t.metaKey = !0), this.matchesCtrlModifier(e, n) && (r = !0, t.ctrlKey = !0), this.matchesShiftModifier(e, n) && (r = !0, t.shiftKey = !0), this.matchesAltModifier(e, n) && (r = !0, t.altKey = !0), this.matchesKeyCode(e, n, i) && (t.keyCode = !0, r = !0), r;
    }
    matchesKeyCode(e, t, n) {
      if (!e) return !1;
      const i = e.keyAriaLabel || "";
      if (n || i.length === 1 || t.length === 1) {
        if (Ufe(i, t) === 0) return !0;
      } else if (cXe(t, i)) return !0;
      return !1;
    }
    matchesMetaModifier(e, t) {
      return !e || !e.metaKey ? !1 : this.wordMatchesMetaModifier(t);
    }
    matchesCtrlModifier(e, t) {
      return !e || !e.ctrlKey ? !1 : this.wordMatchesCtrlModifier(t);
    }
    matchesShiftModifier(e, t) {
      return !e || !e.shiftKey ? !1 : this.wordMatchesShiftModifier(t);
    }
    matchesAltModifier(e, t) {
      return !e || !e.altKey ? !1 : this.wordMatchesAltModifier(t);
    }
    hasAnyMatch(e) {
      return !!e.altKey || !!e.ctrlKey || !!e.metaKey || !!e.shiftKey || !!e.keyCode;
    }
    isCompleteMatch(e, t) {
      return e ? !(!t.keyCode || e.metaKey && !t.metaKey || e.altKey && !t.altKey || e.ctrlKey && !t.ctrlKey || e.shiftKey && !t.shiftKey) : !0;
    }
    createCompleteMatch(e) {
      const t = {};
      return e && (t.keyCode = !0, e.metaKey && (t.metaKey = !0), e.altKey && (t.altKey = !0), e.ctrlKey && (t.ctrlKey = !0), e.shiftKey && (t.shiftKey = !0)), t;
    }
    isModifier(e) {
      return !!(this.wordMatchesAltModifier(e) || this.wordMatchesCtrlModifier(e) || this.wordMatchesMetaModifier(e) || this.wordMatchesShiftModifier(e));
    }
    wordMatchesAltModifier(e) {
      return !!(jb(this.modifierLabels.ui.altKey, e) || jb(this.modifierLabels.aria.altKey, e) || jb(this.modifierLabels.user.altKey, e) || jb(k(12936, null), e));
    }
    wordMatchesCtrlModifier(e) {
      return !!(jb(this.modifierLabels.ui.ctrlKey, e) || jb(this.modifierLabels.aria.ctrlKey, e) || jb(this.modifierLabels.user.ctrlKey, e));
    }
    wordMatchesMetaModifier(e) {
      return !!(jb(this.modifierLabels.ui.metaKey, e) || jb(this.modifierLabels.aria.metaKey, e) || jb(this.modifierLabels.user.metaKey, e) || jb(k(12937, null), e));
    }
    wordMatchesShiftModifier(e) {
      return !!(jb(this.modifierLabels.ui.shiftKey, e) || jb(this.modifierLabels.aria.shiftKey, e) || jb(this.modifierLabels.user.shiftKey, e));
    }
  },
  rFS = Fi("keybindings-editor-label-icon", Oe.keyboard, k(12929, null)),
  jOe = class extends p0 {
    constructor(e) {
      super(), this.searchOptions = null, this.resource = void 0, this.keybindingsModel = e.createInstance(bme, dp);
    }
    get typeId() {
      return jOe.ID;
    }
    getName() {
      return k(12930, null);
    }
    getIcon() {
      return rFS;
    }
    async resolve() {
      return this.keybindingsModel;
    }
    matches(e) {
      return e instanceof jOe;
    }
    dispose() {
      this.keybindingsModel.dispose(), super.dispose();
    }
  };
jOe.ID = "workbench.input.keybindings", jOe = re([C(0, wt)], jOe);
var sFS = `{
}`;
function Vfm() {
  return {
    nameProvider: () => k(12938, null)
  };
}