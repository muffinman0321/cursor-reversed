var M$c = class extends R$c {
    constructor() {
      super(...arguments), this._configurationGroups = [];
    }
    get configurationGroups() {
      return this._configurationGroups;
    }
    parse() {
      super.parse(), this._configurationGroups = sCb(this.settingsModel, (t, e) => e.length === 0);
    }
    isSettingsProperty(t, e) {
      return t === "settings" && e.length === 1;
    }
  },
  D$c = class extends at {
    constructor(t, e, n) {
      super(), this._mostCommonlyUsedSettingsKeys = t, this.target = e, this.configurationService = n, this._settingsByName = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(n.onDidChangeConfiguration(i => {
        i.source === 7 && (this.reset(), this._onDidChange.fire());
      }));
    }
    getContent(t = !1) {
      return (!this._content || t) && this.initialize(), this._content;
    }
    getContentWithoutMostCommonlyUsed(t = !1) {
      return (!this._contentWithoutMostCommonlyUsed || t) && this.initialize(), this._contentWithoutMostCommonlyUsed;
    }
    getSettingsGroups(t = !1) {
      return (!this._allSettingsGroups || t) && this.initialize(), this._allSettingsGroups;
    }
    initialize() {
      this._allSettingsGroups = this.parse(), this._content = this.toContent(this._allSettingsGroups, 0), this._contentWithoutMostCommonlyUsed = this.toContent(this._allSettingsGroups, 1);
    }
    reset() {
      this._content = void 0, this._contentWithoutMostCommonlyUsed = void 0, this._allSettingsGroups = void 0;
    }
    parse() {
      const t = this.getRegisteredGroups();
      return this.initAllSettingsMap(t), [this.getMostCommonlyUsedSettings(), ...t];
    }
    getRegisteredGroups() {
      const t = Ui.as(_p.Configuration).getConfigurations().slice(),
        e = this.removeEmptySettingsGroups(t.sort(this.compareConfigurationNodes).reduce((n, i, r, s) => this.parseConfig(i, n, s), []));
      return this.sortGroups(e);
    }
    sortGroups(t) {
      return t.forEach(e => {
        e.sections.forEach(n => {
          n.settings.sort((i, r) => i.key.localeCompare(r.key));
        });
      }), t;
    }
    initAllSettingsMap(t) {
      this._settingsByName = new Map();
      for (const e of t) for (const n of e.sections) for (const i of n.settings) this._settingsByName.set(i.key, i);
    }
    getMostCommonlyUsedSettings() {
      const t = xm(this._mostCommonlyUsedSettingsKeys.map(e => {
        const n = this._settingsByName.get(e);
        return n ? {
          description: n.description,
          key: n.key,
          value: n.value,
          keyRange: Sq,
          range: Sq,
          valueRange: Sq,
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
        range: Sq,
        title: D(12946, null),
        titleRange: Sq,
        sections: [{
          settings: t
        }]
      };
    }
    parseConfig(t, e, n, i, r) {
      r = r || {};
      let s = t.title;
      if (!s) {
        const o = n.find(a => a.id === t.id && a.title);
        o && (s = o.title);
      }
      if (s && (i ? i.sections[i.sections.length - 1].title = s : (i = e.find(o => o.title === s && o.extensionInfo?.id === t.extensionInfo?.id), i || (i = {
        sections: [{
          settings: []
        }],
        id: t.id || "",
        title: s || "",
        titleRange: Sq,
        order: t.order,
        range: Sq,
        extensionInfo: t.extensionInfo
      }, e.push(i)))), t.properties) {
        i || (i = {
          sections: [{
            settings: []
          }],
          id: t.id || "",
          title: t.id || "",
          titleRange: Sq,
          order: t.order,
          range: Sq,
          extensionInfo: t.extensionInfo
        }, e.push(i));
        const o = [];
        for (const a of [...i.sections[i.sections.length - 1].settings, ...this.parseSettings(t)]) r[a.key] || (o.push(a), r[a.key] = !0);
        o.length && (i.sections[i.sections.length - 1].settings = o);
      }
      return t.allOf?.forEach(o => this.parseConfig(o, e, n, i, r)), e;
    }
    removeEmptySettingsGroups(t) {
      const e = [];
      for (const n of t) n.sections = n.sections.filter(i => i.settings.length > 0), n.sections.length && e.push(n);
      return e;
    }
    parseSettings(t) {
      const e = [],
        n = t.properties,
        i = t.extensionInfo,
        r = t.extensionInfo?.id === t.id ? t.title : t.id;
      for (const s in n) {
        const o = n[s];
        if (this.matchesScope(o)) {
          const a = o.default;
          let l = o.markdownDescription || o.description || "";
          typeof l != "string" && (l = "");
          const c = l.split(`
`),
            u = fz.test(s) ? this.parseOverrideSettings(o.default) : [];
          let d;
          o.type === "array" && o.items && !Array.isArray(o.items) && o.items.type && (o.items.enum ? d = "enum" : Array.isArray(o.items.type) || (d = o.items.type));
          const h = o.type === "object" ? o.properties : void 0,
            p = o.type === "object" ? o.patternProperties : void 0,
            f = o.type === "object" ? o.additionalProperties : void 0;
          let g = o.enum,
            _ = o.markdownEnumDescriptions ?? o.enumDescriptions,
            b = !!o.markdownEnumDescriptions;
          d === "enum" && !Array.isArray(o.items) && (g = o.items.enum, _ = o.items.markdownEnumDescriptions ?? o.items.enumDescriptions, b = !!o.items.markdownEnumDescriptions);
          let y = !1;
          o.type === "object" && !o.additionalProperties && o.properties && Object.keys(o.properties).length && (y = Object.keys(o.properties).every(w => o.properties[w].type === "boolean"));
          let S = !1;
          fz.test(s) && (S = !0);
          let k;
          if (!S) {
            const w = o;
            w && w.defaultValueSource && (k = w.defaultValueSource);
          }
          !g && (o.enumItemLabels || _ || b) && console.error(`The setting ${s} has enum-related fields, but doesn't have an enum field. This setting may render improperly in the Settings editor.`), e.push({
            key: s,
            value: a,
            description: c,
            descriptionIsMarkdown: !!o.markdownDescription,
            range: Sq,
            keyRange: Sq,
            valueRange: Sq,
            descriptionRanges: [],
            overrides: u,
            scope: o.scope,
            type: o.type,
            arrayItemType: d,
            objectProperties: h,
            objectPatternProperties: p,
            objectAdditionalProperties: f,
            enum: g,
            enumDescriptions: _,
            enumDescriptionsAreMarkdown: b,
            enumItemLabels: o.enumItemLabels,
            uniqueItems: o.uniqueItems,
            tags: o.tags,
            disallowSyncIgnore: o.disallowSyncIgnore,
            restricted: o.restricted,
            extensionInfo: i,
            deprecationMessage: o.markdownDeprecationMessage || o.deprecationMessage,
            deprecationMessageIsMarkdown: !!o.markdownDeprecationMessage,
            validator: iCb(o),
            allKeysAreBoolean: y,
            editPresentation: o.editPresentation,
            order: o.order,
            nonLanguageSpecificDefaultValueSource: k,
            isLanguageTagSetting: S,
            categoryLabel: r
          });
        }
      }
      return e;
    }
    parseOverrideSettings(t) {
      return Object.keys(t).map(e => ({
        key: e,
        value: t[e],
        description: [],
        descriptionIsMarkdown: !1,
        range: Sq,
        keyRange: Sq,
        valueRange: Sq,
        descriptionRanges: [],
        overrides: []
      }));
    }
    matchesScope(t) {
      return t.scope ? this.target === 6 ? rjc.indexOf(t.scope) !== -1 : this.target === 5 ? tVi.indexOf(t.scope) !== -1 : !0 : !0;
    }
    compareConfigurationNodes(t, e) {
      if (typeof t.order != "number") return 1;
      if (typeof e.order != "number") return -1;
      if (t.order === e.order) {
        const n = t.title || "",
          i = e.title || "";
        return n.localeCompare(i);
      }
      return t.order - e.order;
    }
    toContent(t, e) {
      const n = new N$c();
      for (let i = e; i < t.length; i++) n.pushGroup(t[i], i === e, i === t.length - 1);
      return n.getContent();
    }
  },
  oCb = class extends A$c {
    constructor(t, e, n) {
      super(), this._uri = t, this.defaultSettings = n, this._onDidChangeGroups = this._register(new Ze()), this.onDidChangeGroups = this._onDidChangeGroups.event, this._register(n.onDidChange(() => this._onDidChangeGroups.fire())), this._model = e.object.textEditorModel, this._register(this.onWillDispose(() => e.dispose()));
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
      const t = [...this._currentResultGroups.values()].sort((o, a) => o.order - a.order),
        e = t.filter(o => o.result.filterMatches.length),
        n = this.settingsGroups.at(-1).range.endLineNumber + 2,
        {
          settingsGroups: i,
          matches: r
        } = this.writeResultGroups(e, n),
        s = this.collectMetadata(t);
      return t.length ? {
        allGroups: this.settingsGroups,
        filteredGroups: i,
        matches: r,
        metadata: s ?? void 0
      } : void 0;
    }
    writeResultGroups(t, e) {
      const n = e - 1,
        i = new N$c(n),
        r = [],
        s = [];
      t.length && (i.pushLine(","), t.forEach(d => {
        const h = this.getGroup(d);
        r.push(h), s.push(...this.writeSettingsGroupToBuilder(i, h, d.result.filterMatches));
      }));
      const o = i.getContent() + `
`,
        a = this._model.getLineCount(),
        l = new _u(e, 1, e, 1),
        c = {
          text: o,
          forceMoveMarkers: !0,
          range: new zt(e, 1, a, 1)
        };
      this._model.pushEditOperations([l], [c], () => [l]);
      const u = Math.min(e + 60, this._model.getLineCount());
      return this._model.tokenization.forceTokenization(u), {
        matches: s,
        settingsGroups: r
      };
    }
    writeSettingsGroupToBuilder(t, e, n) {
      return n = n.map(r => ({
        setting: r.setting,
        score: r.score,
        matchType: r.matchType,
        keyMatchScore: r.keyMatchScore,
        matches: r.matches && r.matches.map(s => new zt(s.startLineNumber - r.setting.range.startLineNumber, s.startColumn, s.endLineNumber - r.setting.range.startLineNumber, s.endColumn))
      })), t.pushGroup(e), n.map(r => r.matches || []).flatMap((r, s) => {
        const o = e.sections[0].settings[s];
        return r.map(a => new zt(a.startLineNumber + o.range.startLineNumber, a.startColumn, a.endLineNumber + o.range.startLineNumber, a.endColumn));
      });
    }
    copySetting(t) {
      return {
        description: t.description,
        scope: t.scope,
        type: t.type,
        enum: t.enum,
        enumDescriptions: t.enumDescriptions,
        key: t.key,
        value: t.value,
        range: t.range,
        overrides: [],
        overrideOf: t.overrideOf,
        tags: t.tags,
        deprecationMessage: t.deprecationMessage,
        keyRange: Sq,
        valueRange: Sq,
        descriptionIsMarkdown: void 0,
        descriptionRanges: []
      };
    }
    getPreference(t) {
      for (const e of this.settingsGroups) for (const n of e.sections) for (const i of n.settings) if (i.key === t) return i;
    }
    getGroup(t) {
      return {
        id: t.id,
        range: Sq,
        title: t.label,
        titleRange: Sq,
        sections: [{
          settings: t.result.filterMatches.map(e => this.copySetting(e.setting))
        }]
      };
    }
  },
  N$c = class {
    constructor(t = 0) {
      this._rangeOffset = t, this._contentByLines = [];
    }
    get lineCountWithOffset() {
      return this._contentByLines.length + this._rangeOffset;
    }
    get lastLine() {
      return this._contentByLines[this._contentByLines.length - 1] || "";
    }
    pushLine(...t) {
      this._contentByLines.push(...t);
    }
    pushGroup(t, e, n) {
      this._contentByLines.push(e ? "[{" : "{");
      const i = this._pushGroup(t, "  ");
      if (i) {
        const r = i.range.endLineNumber - this._rangeOffset,
          s = this._contentByLines[r - 2];
        this._contentByLines[r - 2] = s.substring(0, s.length - 1);
      }
      this._contentByLines.push(n ? "}]" : "},");
    }
    _pushGroup(t, e) {
      let n = null;
      const i = this.lineCountWithOffset + 1;
      for (const r of t.sections) {
        if (r.title) {
          const s = this.lineCountWithOffset + 1;
          this.addDescription([r.title], e, this._contentByLines), r.titleRange = {
            startLineNumber: s,
            startColumn: 1,
            endLineNumber: this.lineCountWithOffset,
            endColumn: this.lastLine.length
          };
        }
        if (r.settings.length) for (const s of r.settings) this.pushSetting(s, e), n = s;
      }
      return t.range = {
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
    pushSetting(t, e) {
      const n = this.lineCountWithOffset + 1;
      this.pushSettingDescription(t, e);
      let i = e;
      const r = JSON.stringify(t.key);
      i += r, t.keyRange = {
        startLineNumber: this.lineCountWithOffset + 1,
        startColumn: i.indexOf(t.key) + 1,
        endLineNumber: this.lineCountWithOffset + 1,
        endColumn: t.key.length
      }, i += ": ";
      const s = this.lineCountWithOffset + 1;
      this.pushValue(t, i, e), t.valueRange = {
        startLineNumber: s,
        startColumn: i.length + 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length + 1
      }, this._contentByLines[this._contentByLines.length - 1] += ",", this._contentByLines.push(""), t.range = {
        startLineNumber: n,
        startColumn: 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length
      };
    }
    pushSettingDescription(t, e) {
      const n = s => s.replace(/`#(.*)#`/g, (o, a) => `\`${a}\``);
      t.descriptionRanges = [];
      const i = e + "// ",
        r = t.deprecationMessage?.split(/\n/g) ?? [];
      for (let s of [...r, ...t.description]) s = n(s), this._contentByLines.push(i + s), t.descriptionRanges.push({
        startLineNumber: this.lineCountWithOffset,
        startColumn: this.lastLine.indexOf(s) + 1,
        endLineNumber: this.lineCountWithOffset,
        endColumn: this.lastLine.length
      });
      t.enum && t.enumDescriptions?.some(s => !!s) && t.enumDescriptions.forEach((s, o) => {
        const a = eKE(String(t.enum[o])),
          l = s ? `${a}: ${n(s)}` : a,
          c = l.split(/\n/g);
        c[0] = " - " + c[0], this._contentByLines.push(...c.map(u => `${e}// ${u}`)), t.descriptionRanges.push({
          startLineNumber: this.lineCountWithOffset,
          startColumn: this.lastLine.indexOf(l) + 1,
          endLineNumber: this.lineCountWithOffset,
          endColumn: this.lastLine.length
        });
      });
    }
    pushValue(t, e, n) {
      const i = JSON.stringify(t.value, null, n);
      if (i && typeof t.value == "object") {
        if (t.overrides && t.overrides.length) {
          this._contentByLines.push(e + " {");
          for (const o of t.overrides) this.pushSetting(o, n + n), this._contentByLines.pop();
          const r = t.overrides[t.overrides.length - 1],
            s = this._contentByLines[r.range.endLineNumber - 2];
          this._contentByLines[r.range.endLineNumber - 2] = s.substring(0, s.length - 1), this._contentByLines.push(n + "}");
        } else {
          const r = i.split(`
`);
          this._contentByLines.push(e + r[0]);
          for (let s = 1; s < r.length; s++) this._contentByLines.push(n + r[s]);
        }
      } else this._contentByLines.push(e + i);
    }
    addDescription(t, e, n) {
      for (const i of t) n.push(e + "// " + i);
    }
  },
  ZVE = class extends N$c {
    constructor(t = "	") {
      super(0), this.indent = t;
    }
    pushGroup(t) {
      this._pushGroup(t, this.indent);
    }
  },
  JVE = class extends at {
    constructor(t) {
      super(), this.defaultSettings = t, this._content = null, this._onDidContentChanged = this._register(new Ze()), this.onDidContentChanged = this._onDidContentChanged.event, this._register(t.onDidChange(() => {
        this._content = null, this._onDidContentChanged.fire();
      }));
    }
    get content() {
      if (this._content === null) {
        const t = new ZVE();
        t.pushLine("{");
        for (const e of this.defaultSettings.getRegisteredGroups()) t.pushGroup(e);
        t.pushLine("}"), this._content = t.getContent();
      }
      return this._content;
    }
  };
function eKE(t) {
  return t && t.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function aCb(t) {
  return "// " + D(12947, null) + `
` + t.getDefaultKeybindingsContent();
}
var L$c = class {
  constructor(t, e) {
    this._uri = t, this.keybindingService = e;
  }
  get uri() {
    return this._uri;
  }
  get content() {
    return this._content || (this._content = aCb(this.keybindingService)), this._content;
  }
  getPreference() {
    return null;
  }
  dispose() {}
};
L$c = Ae([F(1, Nl)], L$c), E(), vs(), Ri(), Lt(), kt(), v_(), BO(), E(), Lt(), ho(), Da(), Ri(), hF(), w8t(), ss(), mct(), nu(), E(), T0();
var WUn = class {
  constructor(t, e, n, i, r, s, o) {
    this._resolvedKeybindingItemBrand = void 0, this.resolvedKeybinding = t, this.chords = t ? gYs(t.getDispatchChords()) : [], t && this.chords.length === 0 && (this.chords = gYs(t.getSingleModifierDispatchChords())), this.bubble = e ? e.charCodeAt(0) === li.Caret : !1, this.command = this.bubble ? e.substr(1) : e, this.commandArgs = n, this.when = i, this.isDefault = r, this.extensionId = s, this.isBuiltinExtension = o;
  }
};
function gYs(t) {
  const e = [];
  for (let n = 0, i = t.length; n < i; n++) {
    const r = t[n];
    if (!r) return [];
    e.push(r);
  }
  return e;
}
E(), ho(), Fd(), ss();
function lCb(t, e) {
  const n = [],
    i = new Map(),
    r = (s, o) => {
      if (!i.has(s) && (i.set(s, !0), !(s[0] === "_" || s.indexOf("vscode.") === 0) && t.get(s) !== !0)) {
        if (!o) {
          const a = e.getCommand(s);
          if (a && typeof a.metadata == "object" && TC(a.metadata.args)) return;
        }
        n.push(s);
      }
    };
  for (const s of Gi.getMenuItems(Nt.CommandPalette)) lnt(s) && r(s.command.id, !0);
  for (const s of wW.getEditorActions()) r(s.id, !0);
  for (const s of e.getCommands().keys()) r(s, !1);
  return n;
}
Eo(), id(), M0(), Vi(), yX();
var O$c = "keybinding.entry.template",
  cCb = D(12931, null),
  uCb = D(12932, null),
  dCb = D(12933, null);
function tKE(t, e) {
  const n = e ? ` +when:${e}` : "";
  return `@command:${t}${n}`;
}
var nKE = abn(L1t, N1t, RRr),
  iKE = /@command:\s*([^\+]+)/i,
  rKE = /\+when:\s*(.+)/i,
  hCb = /@source:\s*(user|default|system|extension)/i,
  pCb = /@ext:\s*((".+")|([^\s]+))/i,
  sKE = /@keybinding:\s*((\".+\")|(\S+))/i,
  sIe = class extends w9e {
    constructor(t, e, n, i) {
      super(), this.keybindingsService = e, this.extensionService = n, this.workbenchCommandRegistry = i, this._keybindingItems = [], this._keybindingItemsSortedByPrecedence = [], this.modifierLabels = {
        ui: k8t.modifierLabels[t],
        aria: Aea.modifierLabels[t],
        user: j2r.modifierLabels[t]
      };
    }
    fetch(t, e = !1) {
      let n = e ? this._keybindingItemsSortedByPrecedence : this._keybindingItems;
      const i = iKE.exec(t);
      if (i && i[1]) {
        const r = i[1].trim();
        let s = n.filter(o => o.command === r);
        if (s.length) {
          const o = rKE.exec(t);
          if (o && o[1]) {
            const a = o[1].trim();
            s = this.filterByWhen(s, r, a);
          }
        }
        return s.map(o => ({
          id: sIe.getId(o),
          keybindingItem: o,
          templateId: O$c
        }));
      }
      if (hCb.test(t)) n = this.filterBySource(n, t), t = t.replace(hCb, "");else {
        const r = pCb.exec(t);
        if (r && (r[2] || r[3])) {
          const s = r[2] ? r[2].substring(1, r[2].length - 1) : r[3];
          n = this.filterByExtension(n, s), t = t.replace(pCb, "");
        } else {
          const s = sKE.exec(t);
          s && (s[2] || s[3]) && (t = s[2] || `"${s[3]}"`);
        }
      }
      return t = t.trim(), t ? this.filterByText(n, t) : n.map(r => ({
        id: sIe.getId(r),
        keybindingItem: r,
        templateId: O$c
      }));
    }
    filterBySource(t, e) {
      return /@source:\s*default/i.test(e) || /@source:\s*system/i.test(e) ? t.filter(n => n.source === cCb) : /@source:\s*user/i.test(e) ? t.filter(n => n.source === dCb) : /@source:\s*extension/i.test(e) ? t.filter(n => !Zo(n.source) || n.source === uCb) : t;
    }
    filterByExtension(t, e) {
      return e = e.toLowerCase().trim(), t.filter(n => !Zo(n.source) && (am.equals(n.source.identifier, e) || n.source.displayName?.toLowerCase() === e.toLowerCase()));
    }
    filterByText(t, e) {
      const n = e.charAt(0) === '"',
        i = e.charAt(e.length - 1) === '"',
        r = n && i;
      n && (e = e.substring(1)), i && (e = e.substring(0, e.length - 1)), e = e.trim();
      const s = [],
        o = e.split(" "),
        a = this.splitKeybindingWords(o);
      for (const l of t) {
        const c = new oKE(this.modifierLabels, l, e, o, a, r);
        (c.commandIdMatches || c.commandLabelMatches || c.commandDefaultLabelMatches || c.sourceMatches || c.whenMatches || c.keybindingMatches || c.extensionIdMatches || c.extensionLabelMatches) && s.push({
          id: sIe.getId(l),
          templateId: O$c,
          commandLabelMatches: c.commandLabelMatches || void 0,
          commandDefaultLabelMatches: c.commandDefaultLabelMatches || void 0,
          keybindingItem: l,
          keybindingMatches: c.keybindingMatches || void 0,
          commandIdMatches: c.commandIdMatches || void 0,
          sourceMatches: c.sourceMatches || void 0,
          whenMatches: c.whenMatches || void 0,
          extensionIdMatches: c.extensionIdMatches || void 0,
          extensionLabelMatches: c.extensionLabelMatches || void 0
        });
      }
      return s;
    }
    filterByWhen(t, e, n) {
      if (t.length === 0) return [];
      const i = t.filter(a => a.when === n);
      if (i.length) return i;
      const r = t[0].commandLabel,
        s = new WUn(void 0, e, null, ft.deserialize(n), !1, null, !1),
        o = new Map([[e, r]]);
      return [sIe.toKeybindingEntry(e, s, o, this.getExtensionsMapping())];
    }
    splitKeybindingWords(t) {
      const e = [];
      for (const n of t) e.push(...xm(n.split("+")));
      return e;
    }
    async resolve(t = new Map()) {
      const e = this.getExtensionsMapping();
      this._keybindingItemsSortedByPrecedence = [];
      const n = new Map();
      for (const r of this.keybindingsService.getKeybindings()) r.command && (this._keybindingItemsSortedByPrecedence.push(sIe.toKeybindingEntry(r.command, r, t, e)), n.set(r.command, !0));
      const i = this.keybindingsService.getDefaultKeybindings().map(r => r.command);
      for (const r of lCb(n, this.workbenchCommandRegistry)) {
        const s = new WUn(void 0, r, null, void 0, i.indexOf(r) === -1, null, !1);
        this._keybindingItemsSortedByPrecedence.push(sIe.toKeybindingEntry(r, s, t, e));
      }
      return this._keybindingItemsSortedByPrecedence = Tk(this._keybindingItemsSortedByPrecedence, r => sIe.getId(r)), this._keybindingItems = this._keybindingItemsSortedByPrecedence.slice(0).sort((r, s) => sIe.compareKeybindingData(r, s)), super.resolve();
    }
    static getId(t) {
      return t.command + (t?.keybinding?.getAriaLabel() ?? "") + t.when + (Zo(t.source) ? t.source : t.source.identifier.value);
    }
    getExtensionsMapping() {
      const t = new D4();
      for (const e of this.extensionService.extensions) t.set(e.identifier, e);
      return t;
    }
    static compareKeybindingData(t, e) {
      return t.keybinding && !e.keybinding ? -1 : e.keybinding && !t.keybinding ? 1 : t.commandLabel && !e.commandLabel ? -1 : e.commandLabel && !t.commandLabel ? 1 : t.commandLabel && e.commandLabel && t.commandLabel !== e.commandLabel ? t.commandLabel.localeCompare(e.commandLabel) : t.command === e.command ? t.keybindingItem.isDefault ? 1 : -1 : t.command.localeCompare(e.command);
    }
    static toKeybindingEntry(t, e, n, i) {
      const r = Gi.getCommand(t),
        s = n.get(t);
      let o = dCb;
      if (e.isDefault) {
        const a = e.extensionId ?? (e.resolvedKeybinding ? void 0 : r?.source?.id);
        o = a ? i.get(a) ?? uCb : cCb;
      }
      return {
        keybinding: e.resolvedKeybinding,
        keybindingItem: e,
        command: t,
        commandLabel: sIe.getCommandLabel(r, s),
        commandDefaultLabel: sIe.getCommandDefaultLabel(r),
        when: e.when ? e.when.serialize() : "",
        source: o
      };
    }
    static getCommandDefaultLabel(t) {
      if (!Eke.isDefaultVariant() && t && t.title && t.title.original) {
        const e = t.category ? t.category.original : void 0,
          n = t.title.original;
        return e ? D(12934, null, e, n) : n;
      }
      return null;
    }
    static getCommandLabel(t, e) {
      if (t) {
        const n = t.category ? typeof t.category == "string" ? t.category : t.category.value : void 0,
          i = typeof t.title == "string" ? t.title : t.title.value;
        return n ? D(12935, null, n, i) : i;
      }
      return e || "";
    }
  };
sIe = Ae([F(1, Nl), F(2, nd), F(3, yV)], sIe);
var oKE = class {
    constructor(t, e, n, i, r, s) {
      this.modifierLabels = t, this.commandIdMatches = null, this.commandLabelMatches = null, this.commandDefaultLabelMatches = null, this.sourceMatches = null, this.whenMatches = null, this.keybindingMatches = null, this.extensionIdMatches = null, this.extensionLabelMatches = null, s || (this.commandIdMatches = this.matches(n, e.command, abn(N1t, MRr), i), this.commandLabelMatches = e.commandLabel ? this.matches(n, e.commandLabel, (o, a) => N1t(o, e.commandLabel, !0), i) : null, this.commandDefaultLabelMatches = e.commandDefaultLabel ? this.matches(n, e.commandDefaultLabel, (o, a) => N1t(o, e.commandDefaultLabel, !0), i) : null, this.whenMatches = e.when ? this.matches(null, e.when, abn(N1t, MRr), i) : null, Zo(e.source) ? this.sourceMatches = this.matches(n, e.source, (o, a) => N1t(o, e.source, !0), i) : this.extensionLabelMatches = e.source.displayName ? this.matches(n, e.source.displayName, (o, a) => N1t(o, e.commandLabel, !0), i) : null), this.keybindingMatches = e.keybinding ? this.matchesKeybinding(e.keybinding, n, r, s) : null;
    }
    matches(t, e, n, i) {
      let r = t ? nKE(t, e) : null;
      return r || (r = this.matchesWords(i, e, n)), r && (r = this.filterAndSort(r)), r;
    }
    matchesWords(t, e, n) {
      let i = [];
      for (const r of t) {
        const s = n(r, e);
        if (s) i = [...(i || []), ...s];else {
          i = null;
          break;
        }
      }
      return i;
    }
    filterAndSort(t) {
      return Tk(t, e => e.start + "." + e.end).filter(e => !t.some(n => !(n.start === e.start && n.end === e.end) && n.start <= e.start && n.end >= e.end)).sort((e, n) => e.start - n.start);
    }
    matchesKeybinding(t, e, n, i) {
      const [r, s] = t.getChords(),
        o = t.getUserSettingsLabel(),
        a = t.getAriaLabel(),
        l = t.getLabel();
      if (o && uAe(e, o) === 0 || a && uAe(e, a) === 0 || l && uAe(e, l) === 0) return {
        firstPart: this.createCompleteMatch(r),
        chordPart: this.createCompleteMatch(s)
      };
      const c = {};
      let u = {};
      const d = [],
        h = [];
      let p = [],
        f = !0;
      for (let g = 0; g < n.length; g++) {
        const _ = n[g];
        let b = !1,
          y = !1;
        f = f && !c.keyCode;
        let S = !u.keyCode;
        if (f && (b = this.matchPart(r, c, _, i), c.keyCode)) {
          for (const k of p) h.indexOf(k) === -1 && d.splice(d.indexOf(k), 1);
          u = {}, p = [], S = !1;
        }
        S && (y = this.matchPart(s, u, _, i)), b && h.push(g), y && p.push(g), (b || y) && d.push(g), f = f && this.isModifier(_);
      }
      return d.length !== n.length || i && (!this.isCompleteMatch(r, c) || !NOe(u) && !this.isCompleteMatch(s, u)) ? null : this.hasAnyMatch(c) || this.hasAnyMatch(u) ? {
        firstPart: c,
        chordPart: u
      } : null;
    }
    matchPart(t, e, n, i) {
      let r = !1;
      return this.matchesMetaModifier(t, n) && (r = !0, e.metaKey = !0), this.matchesCtrlModifier(t, n) && (r = !0, e.ctrlKey = !0), this.matchesShiftModifier(t, n) && (r = !0, e.shiftKey = !0), this.matchesAltModifier(t, n) && (r = !0, e.altKey = !0), this.matchesKeyCode(t, n, i) && (e.keyCode = !0, r = !0), r;
    }
    matchesKeyCode(t, e, n) {
      if (!t) return !1;
      const i = t.keyAriaLabel || "";
      if (n || i.length === 1 || e.length === 1) {
        if (uAe(i, e) === 0) return !0;
      } else if (RRr(e, i)) return !0;
      return !1;
    }
    matchesMetaModifier(t, e) {
      return !t || !t.metaKey ? !1 : this.wordMatchesMetaModifier(e);
    }
    matchesCtrlModifier(t, e) {
      return !t || !t.ctrlKey ? !1 : this.wordMatchesCtrlModifier(e);
    }
    matchesShiftModifier(t, e) {
      return !t || !t.shiftKey ? !1 : this.wordMatchesShiftModifier(e);
    }
    matchesAltModifier(t, e) {
      return !t || !t.altKey ? !1 : this.wordMatchesAltModifier(e);
    }
    hasAnyMatch(t) {
      return !!t.altKey || !!t.ctrlKey || !!t.metaKey || !!t.shiftKey || !!t.keyCode;
    }
    isCompleteMatch(t, e) {
      return t ? !(!e.keyCode || t.metaKey && !e.metaKey || t.altKey && !e.altKey || t.ctrlKey && !e.ctrlKey || t.shiftKey && !e.shiftKey) : !0;
    }
    createCompleteMatch(t) {
      const e = {};
      return t && (e.keyCode = !0, t.metaKey && (e.metaKey = !0), t.altKey && (e.altKey = !0), t.ctrlKey && (e.ctrlKey = !0), t.shiftKey && (e.shiftKey = !0)), e;
    }
    isModifier(t) {
      return !!(this.wordMatchesAltModifier(t) || this.wordMatchesCtrlModifier(t) || this.wordMatchesMetaModifier(t) || this.wordMatchesShiftModifier(t));
    }
    wordMatchesAltModifier(t) {
      return !!(q0(this.modifierLabels.ui.altKey, t) || q0(this.modifierLabels.aria.altKey, t) || q0(this.modifierLabels.user.altKey, t) || q0(D(12936, null), t));
    }
    wordMatchesCtrlModifier(t) {
      return !!(q0(this.modifierLabels.ui.ctrlKey, t) || q0(this.modifierLabels.aria.ctrlKey, t) || q0(this.modifierLabels.user.ctrlKey, t));
    }
    wordMatchesMetaModifier(t) {
      return !!(q0(this.modifierLabels.ui.metaKey, t) || q0(this.modifierLabels.aria.metaKey, t) || q0(this.modifierLabels.user.metaKey, t) || q0(D(12937, null), t));
    }
    wordMatchesShiftModifier(t) {
      return !!(q0(this.modifierLabels.ui.shiftKey, t) || q0(this.modifierLabels.aria.shiftKey, t) || q0(this.modifierLabels.user.shiftKey, t));
    }
  },
  aKE = Xa("keybindings-editor-label-icon", yt.keyboard, D(12929, null)),
  wsn = class extends MA {
    constructor(t) {
      super(), this.searchOptions = null, this.resource = void 0, this.keybindingsModel = t.createInstance(sIe, Hf);
    }
    get typeId() {
      return wsn.ID;
    }
    getName() {
      return D(12930, null);
    }
    getIcon() {
      return aKE;
    }
    async resolve() {
      return this.keybindingsModel;
    }
    matches(t) {
      return t instanceof wsn;
    }
    dispose() {
      this.keybindingsModel.dispose(), super.dispose();
    }
  };
wsn.ID = "workbench.input.keybindings", wsn = Ae([F(0, _n)], wsn);
var lKE = `{
}`;
function cKE() {
  return {
    nameProvider: () => D(12938, null)
  };
}