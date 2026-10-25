var FGn = class {
  constructor(e, t, n, i, r, s, o) {
    this.keybindingService = e, this.contextKeyService = t, this.contextMenuService = n, this.container = i, this.actionHandler = r, this.maxActions = s, this.supportDropdowns = o, this._buttonElements = [], this._toDispose = new We(), this._actions = [];
  }
  setActions(e, t = !1) {
    this._toDispose.clear(), this._buttonElements.forEach(r => r.remove()), this._buttonElements = [];
    const n = e.getActions({
      shouldForwardArgs: !0
    });
    let i = !t;
    for (const r of n) {
      const [, s] = r;
      this._actions = s;
      for (const o of s) {
        const a = this.supportDropdowns && o instanceof d2 ? o.actions : [],
          c = a.length ? a[0] : o;
        let l = this.keybindingService.lookupKeybinding(c.id, this.contextKeyService)?.getLabel();
        !l && i && (l = this.keybindingService.lookupKeybinding("editor.action.submitComment", this.contextKeyService)?.getLabel());
        const u = l ? `${c.label} (${l})` : c.label,
          h = this.actionHandler,
          p = a.length ? new tHn(this.container, {
            contextMenuProvider: this.contextMenuService,
            actions: a,
            actionRunner: this._toDispose.add(new class extends fA {
              async runAction(g, f) {
                return h(g);
              }
            }()),
            secondary: !i,
            title: u,
            addPrimaryActionToDropdown: !1,
            ...RI
          }) : new Kx(this.container, {
            secondary: !i,
            title: u,
            ...RI
          });
        if (i = !1, this._buttonElements.push(p.element), this._toDispose.add(p), this._toDispose.add(p.onDidClick(() => this.actionHandler(c))), p.enabled = c.enabled, p.label = c.label, this.maxActions !== void 0 && this._buttonElements.length >= this.maxActions) {
          console.warn("An extension has contributed more than the allowable number of actions to a comments menu.");
          return;
        }
      }
    }
  }
  triggerDefaultAction() {
    if (this._actions.length) {
      const e = this._actions[0];
      if (e.enabled) return this.actionHandler(e);
    }
  }
  dispose() {
    this._toDispose.dispose();
  }
};
I(), Cc(), kd(), KP(), dn(), nt(), wi(), I(), ut(), Lr(), we(), dn(), D1t(), Si(), Cc(), wd(), Hr(), ao(), hR(), vf(), ya(), rr(), ni(), Ir(), tg(), zo(), Ar(), qn();
var jWp = new Mt("editorDictation.inProgress", !1),
  VWp = De(4945, "Voice"),
  Jxy = class extends bx {
    constructor() {
      super({
        id: "workbench.action.editorDictation.start",
        title: De(4946, "Start Dictation in Editor"),
        category: VWp,
        precondition: he.and(wAo, CAo.toNegated(), mn.readOnly.toNegated()),
        f1: !0,
        keybinding: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyV,
          weight: 200,
          secondary: Ho ? [Me.Alt | ve.Backquote] : void 0
        }
      });
    }
    runEditorCommand(e, t) {
      const i = e.get(Yr).enableKeybindingHoldMode(this.desc.id);
      if (i) {
        let r = !1;
        const s = setTimeout(() => {
          r = !0;
        }, 500);
        i.finally(() => {
          clearTimeout(s), r && Xae.get(t)?.stop();
        });
      }
      Xae.get(t)?.start();
    }
  },
  qWp = class XQm extends bx {
    constructor() {
      super({
        id: XQm.ID,
        title: De(4947, "Stop Dictation in Editor"),
        category: VWp,
        precondition: jWp,
        f1: !0,
        keybinding: {
          primary: ve.Escape,
          weight: 300
        }
      });
    }
    runEditorCommand(t, n) {
      Xae.get(n)?.stop();
    }
  };
qWp.ID = "workbench.action.editorDictation.stop";
var $ta = qWp,
  eAy = class extends Ee {
    constructor(e, t) {
      super(), this.editor = e, this.suppressMouseDown = !0, this.allowEditorOverflow = !0, this.domNode = document.createElement("div");
      const n = this._register(new pm(this.domNode)),
        i = t.lookupKeybinding($ta.ID)?.getLabel();
      n.push(uh({
        id: $ta.ID,
        label: i ? k(4943, null, i) : k(4944, null),
        class: Ft.asClassName(Oe.micFilled),
        run: () => Xae.get(e)?.stop()
      }), {
        icon: !0,
        label: !1,
        keybinding: i
      }), this.domNode.classList.add("editor-dictation-widget"), this.domNode.appendChild(n.domNode);
    }
    getId() {
      return "editorDictation";
    }
    getDomNode() {
      return this.domNode;
    }
    getPosition() {
      if (!this.editor.hasModel()) return null;
      const e = this.editor.getSelection();
      return {
        position: e.getPosition(),
        preference: [e.getPosition().equals(e.getStartPosition()) ? 1 : 2, 0]
      };
    }
    beforeRender() {
      const e = this.editor.getOption(68),
        t = this.editor.getLayoutInfo().contentWidth * .7;
      return this.domNode.style.setProperty("--vscode-editor-dictation-widget-height", `${e}px`), this.domNode.style.setProperty("--vscode-editor-dictation-widget-width", `${t}px`), null;
    }
    show() {
      this.editor.addContentWidget(this);
    }
    layout() {
      this.editor.layoutContentWidget(this);
    }
    active() {
      this.domNode.classList.add("recording");
    }
    hide() {
      this.domNode.classList.remove("recording"), this.editor.removeContentWidget(this);
    }
  },
  Xae = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.editor = e, this.speechService = t, this.sessionDisposables = this._register(new on()), this.widget = this._register(new eAy(this.editor, i)), this.editorDictationInProgress = jWp.bindTo(n);
    }
    static get(e) {
      return e.getContribution(Xae.ID);
    }
    async start() {
      const e = new We();
      this.sessionDisposables.value = e, this.widget.show(), e.add(en(() => this.widget.hide())), this.editorDictationInProgress.set(!0), e.add(en(() => this.editorDictationInProgress.reset()));
      const t = this.editor.createDecorationsCollection();
      e.add(en(() => t.clear())), e.add(this.editor.onDidChangeCursorPosition(() => this.widget.layout()));
      let n,
        i = 0;
      const r = (a, c) => {
          n || (n = al(this.editor.getPosition()));
          const l = new Yn(n.lineNumber, n.column + a.length);
          this.editor.executeEdits(Xae.ID, [Iv.replace(_t.fromPositions(n, n.with(void 0, n.column + i)), a)], [Ja.fromPositions(l)]), c ? t.set([{
            range: _t.fromPositions(n, n.with(void 0, n.column + a.length)),
            options: {
              description: "editor-dictation-preview",
              inlineClassName: "ghost-text-decoration-preview"
            }
          }]) : t.clear(), i = a.length, c || (n = void 0, i = 0), this.editor.revealPositionInCenterIfOutsideViewport(l);
        },
        s = new So();
      e.add(en(() => s.dispose(!0)));
      const o = await this.speechService.createSpeechToTextSession(s.token, "editor");
      e.add(o.onDidChange(a => {
        if (!s.token.isCancellationRequested) switch (a.status) {
          case cEe.Started:
            this.widget.active();
            break;
          case cEe.Stopped:
            e.dispose();
            break;
          case cEe.Recognizing:
            {
              if (!a.text) return;
              r(a.text, !0);
              break;
            }
          case cEe.Recognized:
            {
              if (!a.text) return;
              r(`${a.text} `, !1);
              break;
            }
        }
      }));
    }
    stop() {
      this.sessionDisposables.clear();
    }
  };
Xae.ID = "editorDictation", Xae = re([C(1, Mzt), C(2, Tn), C(3, Yr)], Xae), vp(Xae.ID, Xae, 4), Ye(Jxy), Ye($ta), I(), Hr(), dn(), I(), nt();
var xIe = vn("snippetService");
I(), we(), Ui(), Ls(), El(), ut(), tf(), Wi(), Nd(), Xn(), di(), I(), YE(), ut(), ga(), Ui(), Ir(), Ag(), Jt();
var tAy = class {
    constructor(e) {
      this.isBogous = !1, this.isTrivial = !1, this.usesClipboardVariable = !1, this.usesSelectionVariable = !1, this.codeSnippet = e;
      const t = new Lae().parse(e, !1),
        n = new Map();
      let i = 0;
      for (const s of t.placeholders) i = Math.max(i, s.index);
      if (t.placeholders.length === 0) this.isTrivial = !0;else if (i === 0) {
        const s = t.children.at(-1);
        this.isTrivial = s instanceof Wpe && s.isFinalTabstop;
      }
      const r = [...t.children];
      for (; r.length > 0;) {
        const s = r.shift();
        if (s instanceof Sgr) {
          if (s.children.length === 0 && !NEb[s.name]) {
            const o = n.has(s.name) ? n.get(s.name) : ++i;
            n.set(s.name, o);
            const a = new Wpe(o).appendChild(new hQ(s.name));
            t.replace(s, [a]), this.isBogous = !0;
          }
          switch (s.name) {
            case "CLIPBOARD":
              this.usesClipboardVariable = !0;
              break;
            case "SELECTION":
            case "TM_SELECTED_TEXT":
              this.usesSelectionVariable = !0;
              break;
          }
        } else r.push(...s.children);
      }
      this.isBogous && (this.codeSnippet = t.toTextmateString());
    }
  },
  Hta = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.isFileTemplate = e, this.scopes = t, this.name = n, this.prefix = i, this.description = r, this.body = s, this.source = o, this.snippetSource = a, this.snippetIdentifier = c, this.extensionId = l, this.prefixLow = i.toLowerCase(), this._bodyInsights = new k9e(ua(), () => new tAy(this.body));
    }
    get codeSnippet() {
      return this._bodyInsights.value.codeSnippet;
    }
    get isBogous() {
      return this._bodyInsights.value.isBogous;
    }
    get isTrivial() {
      return this._bodyInsights.value.isTrivial;
    }
    get needsClipboard() {
      return this._bodyInsights.value.usesClipboardVariable;
    }
    get usesSelection() {
      return this._bodyInsights.value.usesSelectionVariable;
    }
  };
function nAy(e) {
  return up(e) && !!e.body;
}
var Wta = class {
  constructor(e, t, n, i, r, s) {
    this.source = e, this.location = t, this.defaultScopes = n, this._extension = i, this._fileService = r, this._extensionResourceLoaderService = s, this.data = [], this.isGlobalSnippets = fD(t.path) === ".code-snippets", this.isUserSnippets = !this._extension;
  }
  select(e, t) {
    this.isGlobalSnippets || !this.isUserSnippets ? this._scopeSelect(e, t) : this._filepathSelect(e, t);
  }
  _filepathSelect(e, t) {
    e + ".json" === du(this.location.path) && t.push(...this.data);
  }
  _scopeSelect(e, t) {
    for (const i of this.data) {
      const r = i.scopes.length;
      if (r === 0) t.push(i);else for (let s = 0; s < r; s++) if (i.scopes[s] === e) {
        t.push(i);
        break;
      }
    }
    const n = e.lastIndexOf(".");
    n >= 0 && this._scopeSelect(e.substring(0, n), t);
  }
  async _load() {
    return this._extension ? this._extensionResourceLoaderService.readExtensionResource(this.location) : (await this._fileService.readFile(this.location)).value.toString();
  }
  load() {
    return this._loadPromise || (this._loadPromise = Promise.resolve(this._load()).then(e => {
      const t = jk(e);
      if (HTe(t) === "object") for (const [n, i] of Object.entries(t)) if (nAy(i)) this._parseSnippet(n, i, this.data);else for (const [r, s] of Object.entries(i)) this._parseSnippet(r, s, this.data);
      return this;
    })), this._loadPromise;
  }
  reset() {
    this._loadPromise = void 0, this.data.length = 0;
  }
  _parseSnippet(e, t, n) {
    let {
      isFileTemplate: i,
      prefix: r,
      body: s,
      description: o
    } = t;
    if (r || (r = ""), Array.isArray(s) && (s = s.join(`
`)), typeof s != "string") return;
    Array.isArray(o) && (o = o.join(`
`));
    let a;
    this.defaultScopes ? a = this.defaultScopes : typeof t.scope == "string" ? a = t.scope.split(",").map(l => l.trim()).filter(Boolean) : a = [];
    let c;
    this._extension ? c = this._extension.displayName || this._extension.name : this.source === 2 ? c = k(9713, null) : this.isGlobalSnippets ? c = k(9714, null) : c = k(9715, null);
    for (const l of ba.wrap(r)) n.push(new Hta(!!i, a, e, l, o, s, c, this.source, this._extension ? `${VO(this._extension.extensionLocation, this.location)}/${e}` : `${du(this.location.path)}/${e}`, this._extension?.identifier));
  }
};
I(), ut(), I(), ZD(), E6(), hi(), ga(), Ui(), Ls(), jT();
var $ot = [],
  Gta = [],
  jta = [];
function tyr(e, t = !1) {
  zWp(e, !1, t);
}
function iAy(e) {
  zWp(e, !0, !1);
}
function zWp(e, t, n) {
  const i = rAy(e, t);
  $ot.push(i), i.userConfigured ? jta.push(i) : Gta.push(i), n && !i.userConfigured && $ot.forEach(r => {
    r.mime === i.mime || r.userConfigured || (i.extension && r.extension === i.extension && console.warn(`Overwriting extension <<${i.extension}>> to now point to mime <<${i.mime}>>`), i.filename && r.filename === i.filename && console.warn(`Overwriting filename <<${i.filename}>> to now point to mime <<${i.mime}>>`), i.filepattern && r.filepattern === i.filepattern && console.warn(`Overwriting filepattern <<${i.filepattern}>> to now point to mime <<${i.mime}>>`), i.firstline && r.firstline === i.firstline && console.warn(`Overwriting firstline <<${i.firstline}>> to now point to mime <<${i.mime}>>`));
  });
}
function rAy(e, t) {
  return {
    id: e.id,
    mime: e.mime,
    filename: e.filename,
    extension: e.extension,
    filepattern: e.filepattern,
    firstline: e.firstline,
    userConfigured: t,
    filenameLowercase: e.filename ? e.filename.toLowerCase() : void 0,
    extensionLowercase: e.extension ? e.extension.toLowerCase() : void 0,
    filepatternLowercase: e.filepattern ? $oe(e.filepattern.toLowerCase()) : void 0,
    filepatternOnPath: e.filepattern ? e.filepattern.indexOf(su.sep) >= 0 : !1
  };
}
function sAy() {
  $ot = $ot.filter(e => e.userConfigured), Gta = [];
}
function oAy() {
  $ot = $ot.filter(e => !e.userConfigured), jta = [];
}
function aAy(e, t) {
  return KWp(e, t).map(n => n.mime);
}
function cAy(e, t) {
  return KWp(e, t).map(n => n.id);
}
function KWp(e, t) {
  let n;
  if (e) switch (e.scheme) {
    case ft.file:
      n = e.fsPath;
      break;
    case ft.data:
      {
        n = QKe.parseMetaData(e).get(QKe.META_DATA_LABEL);
        break;
      }
    case ft.vscodeNotebookCell:
      n = void 0;
      break;
    default:
      n = e.path;
  }
  if (!n) return [{
    id: "unknown",
    mime: ab.unknown
  }];
  n = n.toLowerCase();
  const i = du(n),
    r = YWp(n, i, jta);
  if (r) return [r, {
    id: ky,
    mime: ab.text
  }];
  const s = YWp(n, i, Gta);
  if (s) return [s, {
    id: ky,
    mime: ab.text
  }];
  if (t) {
    const o = lAy(t);
    if (o) return [o, {
      id: ky,
      mime: ab.text
    }];
  }
  return [{
    id: "unknown",
    mime: ab.unknown
  }];
}
function YWp(e, t, n) {
  let i, r, s;
  for (let o = n.length - 1; o >= 0; o--) {
    const a = n[o];
    if (t === a.filenameLowercase) {
      i = a;
      break;
    }
    if (a.filepattern && (!r || a.filepattern.length > r.filepattern.length)) {
      const c = a.filepatternOnPath ? e : t;
      a.filepatternLowercase?.(c) && (r = a);
    }
    a.extension && (!s || a.extension.length > s.extension.length) && t.endsWith(a.extensionLowercase) && (s = a);
  }
  if (i) return i;
  if (r) return r;
  if (s) return s;
}
function lAy(e) {
  if (m4c(e) && (e = e.substr(1)), e.length > 0) for (let t = $ot.length - 1; t >= 0; t--) {
    const n = $ot[t];
    if (!n.firstline) continue;
    const i = e.match(n.firstline);
    if (i && i.length > 0) return n;
  }
}
Ui(), El(), I(), Ct(), we(), I(), Ct(), we(), Ls(), jT(), _h(), pr();
var AIe = Object.prototype.hasOwnProperty,
  XWp = "vs.editor.nullLanguage",
  uAy = class {
    constructor() {
      this._languageIdToLanguage = [], this._languageToLanguageId = new Map(), this._register(XWp, 0), this._register(ky, 1), this._nextLanguageId = 2;
    }
    _register(e, t) {
      this._languageIdToLanguage[t] = e, this._languageToLanguageId.set(e, t);
    }
    register(e) {
      if (this._languageToLanguageId.has(e)) return;
      const t = this._nextLanguageId++;
      this._register(e, t);
    }
    encodeLanguageId(e) {
      return this._languageToLanguageId.get(e) || 0;
    }
    decodeLanguageId(e) {
      return this._languageIdToLanguage[e] || XWp;
    }
  },
  ZWp = class c8a extends Ee {
    constructor(t = !0, n = !1) {
      super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, c8a.instanceCount++, this._warnOnOverwrite = n, this.languageIdCodec = new uAy(), this._dynamicLanguages = [], this._languages = {}, this._mimeTypesMap = {}, this._nameMap = {}, this._lowercaseNameMap = {}, t && (this._initializeFromRegistry(), this._register(bMe.onDidChangeLanguages(i => {
        this._initializeFromRegistry();
      })));
    }
    dispose() {
      c8a.instanceCount--, super.dispose();
    }
    setDynamicLanguages(t) {
      this._dynamicLanguages = t, this._initializeFromRegistry();
    }
    _initializeFromRegistry() {
      this._languages = {}, this._mimeTypesMap = {}, this._nameMap = {}, this._lowercaseNameMap = {}, sAy();
      const t = [].concat(bMe.getLanguages()).concat(this._dynamicLanguages);
      this._registerLanguages(t);
    }
    registerLanguage(t) {
      return bMe.registerLanguage(t);
    }
    _registerLanguages(t) {
      for (const n of t) this._registerLanguage(n);
      this._mimeTypesMap = {}, this._nameMap = {}, this._lowercaseNameMap = {}, Object.keys(this._languages).forEach(n => {
        const i = this._languages[n];
        i.name && (this._nameMap[i.name] = i.identifier), i.aliases.forEach(r => {
          this._lowercaseNameMap[r.toLowerCase()] = i.identifier;
        }), i.mimetypes.forEach(r => {
          this._mimeTypesMap[r] = i.identifier;
        });
      }), yn.as(gu.Configuration).registerOverrideIdentifiers(this.getRegisteredLanguageIds()), this._onDidChange.fire();
    }
    _registerLanguage(t) {
      const n = t.id;
      let i;
      AIe.call(this._languages, n) ? i = this._languages[n] : (this.languageIdCodec.register(n), i = {
        identifier: n,
        name: null,
        mimetypes: [],
        aliases: [],
        extensions: [],
        filenames: [],
        configurationFiles: [],
        icons: []
      }, this._languages[n] = i), this._mergeLanguage(i, t);
    }
    _mergeLanguage(t, n) {
      const i = n.id;
      let r = null;
      if (Array.isArray(n.mimetypes) && n.mimetypes.length > 0 && (t.mimetypes.push(...n.mimetypes), r = n.mimetypes[0]), r || (r = `text/x-${i}`, t.mimetypes.push(r)), Array.isArray(n.extensions)) {
        n.configuration ? t.extensions = n.extensions.concat(t.extensions) : t.extensions = t.extensions.concat(n.extensions);
        for (const a of n.extensions) tyr({
          id: i,
          mime: r,
          extension: a
        }, this._warnOnOverwrite);
      }
      if (Array.isArray(n.filenames)) for (const a of n.filenames) tyr({
        id: i,
        mime: r,
        filename: a
      }, this._warnOnOverwrite), t.filenames.push(a);
      if (Array.isArray(n.filenamePatterns)) for (const a of n.filenamePatterns) tyr({
        id: i,
        mime: r,
        filepattern: a
      }, this._warnOnOverwrite);
      if (typeof n.firstLine == "string" && n.firstLine.length > 0) {
        let a = n.firstLine;
        a.charAt(0) !== "^" && (a = "^" + a);
        try {
          const c = new RegExp(a);
          $4g(c) || tyr({
            id: i,
            mime: r,
            firstline: c
          }, this._warnOnOverwrite);
        } catch (c) {
          console.warn(`[${n.id}]: Invalid regular expression \`${a}\`: `, c);
        }
      }
      t.aliases.push(i);
      let s = null;
      if (typeof n.aliases < "u" && Array.isArray(n.aliases) && (n.aliases.length === 0 ? s = [null] : s = n.aliases), s !== null) for (const a of s) !a || a.length === 0 || t.aliases.push(a);
      const o = s !== null && s.length > 0;
      if (!(o && s[0] === null)) {
        const a = (o ? s[0] : null) || i;
        (o || !t.name) && (t.name = a);
      }
      n.configuration && t.configurationFiles.push(n.configuration), n.icon && t.icons.push(n.icon);
    }
    isRegisteredLanguageId(t) {
      return t ? AIe.call(this._languages, t) : !1;
    }
    getRegisteredLanguageIds() {
      return Object.keys(this._languages);
    }
    getSortedRegisteredLanguageNames() {
      const t = [];
      for (const n in this._nameMap) AIe.call(this._nameMap, n) && t.push({
        languageName: n,
        languageId: this._nameMap[n]
      });
      return t.sort((n, i) => Ufe(n.languageName, i.languageName)), t;
    }
    getLanguageName(t) {
      return AIe.call(this._languages, t) ? this._languages[t].name : null;
    }
    getMimeType(t) {
      return AIe.call(this._languages, t) && this._languages[t].mimetypes[0] || null;
    }
    getExtensions(t) {
      return AIe.call(this._languages, t) ? this._languages[t].extensions : [];
    }
    getFilenames(t) {
      return AIe.call(this._languages, t) ? this._languages[t].filenames : [];
    }
    getIcon(t) {
      return AIe.call(this._languages, t) && this._languages[t].icons[0] || null;
    }
    getConfigurationFiles(t) {
      return AIe.call(this._languages, t) ? this._languages[t].configurationFiles || [] : [];
    }
    getLanguageIdByLanguageName(t) {
      const n = t.toLowerCase();
      return AIe.call(this._lowercaseNameMap, n) ? this._lowercaseNameMap[n] : null;
    }
    getLanguageIdByMimeType(t) {
      return t && AIe.call(this._mimeTypesMap, t) ? this._mimeTypesMap[t] : null;
    }
    guessLanguageIdByFilepathOrFirstLine(t, n) {
      return !t && !n ? [] : cAy(t, n);
    }
  };
ZWp.instanceCount = 0;
var dAy = ZWp;
Vp(), jT(), Ya();
var QWp = class l8a extends Ee {
  constructor(t = !1) {
    super(), this._onDidRequestBasicLanguageFeatures = this._register(new be()), this.onDidRequestBasicLanguageFeatures = this._onDidRequestBasicLanguageFeatures.event, this._onDidRequestRichLanguageFeatures = this._register(new be()), this.onDidRequestRichLanguageFeatures = this._onDidRequestRichLanguageFeatures.event, this._onDidChange = this._register(new be({
      leakWarningThreshold: 200
    })), this.onDidChange = this._onDidChange.event, this._requestedBasicLanguages = new Set(), this._requestedRichLanguages = new Set(), l8a.instanceCount++, this._registry = this._register(new dAy(!0, t)), this.languageIdCodec = this._registry.languageIdCodec, this._register(this._registry.onDidChange(() => this._onDidChange.fire()));
  }
  dispose() {
    l8a.instanceCount--, super.dispose();
  }
  registerLanguage(t) {
    return this._registry.registerLanguage(t);
  }
  isRegisteredLanguageId(t) {
    return this._registry.isRegisteredLanguageId(t);
  }
  getRegisteredLanguageIds() {
    return this._registry.getRegisteredLanguageIds();
  }
  getSortedRegisteredLanguageNames() {
    return this._registry.getSortedRegisteredLanguageNames();
  }
  getLanguageName(t) {
    return this._registry.getLanguageName(t);
  }
  getMimeType(t) {
    return this._registry.getMimeType(t);
  }
  getIcon(t) {
    return this._registry.getIcon(t);
  }
  getExtensions(t) {
    return this._registry.getExtensions(t);
  }
  getFilenames(t) {
    return this._registry.getFilenames(t);
  }
  getConfigurationFiles(t) {
    return this._registry.getConfigurationFiles(t);
  }
  getLanguageIdByLanguageName(t) {
    return this._registry.getLanguageIdByLanguageName(t);
  }
  getLanguageIdByMimeType(t) {
    return this._registry.getLanguageIdByMimeType(t);
  }
  guessLanguageIdByFilepathOrFirstLine(t, n) {
    return this._registry.guessLanguageIdByFilepathOrFirstLine(t, n).at(0) ?? null;
  }
  createById(t) {
    return new nyr(this.onDidChange, () => this._createAndGetLanguageIdentifier(t));
  }
  createByMimeType(t) {
    return new nyr(this.onDidChange, () => {
      const n = this.getLanguageIdByMimeType(t);
      return this._createAndGetLanguageIdentifier(n);
    });
  }
  createByFilepathOrFirstLine(t, n) {
    return new nyr(this.onDidChange, () => {
      const i = this.guessLanguageIdByFilepathOrFirstLine(t, n);
      return this._createAndGetLanguageIdentifier(i);
    });
  }
  createByLanguageNameOrFilepathOrFirstLine(t, n, i) {
    return new nyr(this.onDidChange, () => {
      let r = null;
      return t && (r = this.getLanguageIdByLanguageName(t)), r || (r = this.guessLanguageIdByFilepathOrFirstLine(n, i)), this._createAndGetLanguageIdentifier(r);
    });
  }
  _createAndGetLanguageIdentifier(t) {
    return (!t || !this.isRegisteredLanguageId(t)) && (t = ky), t;
  }
  requestBasicLanguageFeatures(t) {
    this._requestedBasicLanguages.has(t) || (this._requestedBasicLanguages.add(t), this._onDidRequestBasicLanguageFeatures.fire(t));
  }
  requestRichLanguageFeatures(t) {
    this._requestedRichLanguages.has(t) || (this._requestedRichLanguages.add(t), this.requestBasicLanguageFeatures(t), qy.getOrCreate(t), this._onDidRequestRichLanguageFeatures.fire(t));
  }
};
QWp.instanceCount = 0;
var hAy = QWp,
  nyr = class {
    constructor(e, t) {
      this._value = Yp(this, e, () => t()), this.onDidChange = It.fromObservable(this._value);
    }
    get languageId() {
      return this._value.get();
    }
  };
Sn(), tf(), Wi(), mc(), Mn(), Xn(), we(), pr(), wm(), br(), kg(), Ir();
var iyr = (e, t) => (n, i) => t(n, i, e),
  BJt = Iw.registerExtensionPoint({
    extensionPoint: "languages",
    jsonSchema: {
      description: k(12892, null),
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
            description: k(12893, null),
            type: "string"
          },
          aliases: {
            description: k(12894, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          extensions: {
            description: k(12895, null),
            default: [".foo"],
            type: "array",
            items: {
              type: "string"
            }
          },
          filenames: {
            description: k(12896, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          filenamePatterns: {
            description: k(12897, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          mimetypes: {
            description: k(12898, null),
            type: "array",
            items: {
              type: "string"
            }
          },
          firstLine: {
            description: k(12899, null),
            type: "string"
          },
          configuration: {
            description: k(12900, null),
            type: "string",
            default: "./language-configuration.json"
          },
          icon: {
            type: "object",
            description: k(12901, null),
            properties: {
              light: {
                description: k(12902, null),
                type: "string"
              },
              dark: {
                description: k(12903, null),
                type: "string"
              }
            }
          }
        }
      }
    },
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.id && n.configuration && t.push(`onLanguage:${n.id}`);
    }
  }),
  pAy = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.languages;
    }
    render(e) {
      const t = e.contributes,
        n = t?.languages || [],
        i = [];
      for (const l of n) JWp(l) && i.push({
        id: l.id,
        name: (l.aliases || [])[0] || l.id,
        extensions: l.extensions || [],
        hasGrammar: !1,
        hasSnippets: !1
      });
      const r = Nvn(i, l => l.id);
      if ((t?.grammars || []).forEach(l => {
        if (!ns(l.language)) return;
        let u = r[l.language];
        u ? u.hasGrammar = !0 : (u = {
          id: l.language,
          name: l.language,
          extensions: [],
          hasGrammar: !0,
          hasSnippets: !1
        }, r[u.id] = u, i.push(u));
      }), (t?.snippets || []).forEach(l => {
        if (!ns(l.language)) return;
        let u = r[l.language];
        u ? u.hasSnippets = !0 : (u = {
          id: l.language,
          name: l.language,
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
      const a = [k(12904, null), k(12905, null), k(12906, null), k(12907, null), k(12908, null)],
        c = i.sort((l, u) => l.id.localeCompare(u.id)).map(l => [l.id, l.name, new Lc().appendMarkdown(`${l.extensions.map(u => `\`${u}\``).join("&nbsp;")}`), l.hasGrammar ? "\u2714\uFE0E" : "\u2014", l.hasSnippets ? "\u2714\uFE0E" : "\u2014"]);
      return {
        data: {
          headers: a,
          rows: c
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "languages",
  label: k(12909, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(pAy)
});
var Vta = class extends hAy {
  constructor(e, t, n, i) {
    super(n.verbose || n.isExtensionDevelopment || !n.isBuilt), this.logService = i, this._configurationService = t, this._extensionService = e, this._register(BJt.setHandler(r => {
      const s = [];
      for (let o = 0, a = r.length; o < a; o++) {
        const c = r[o];
        if (!Array.isArray(c.value)) {
          c.collector.error(k(12910, null, BJt.name));
          continue;
        }
        for (let l = 0, u = c.value.length; l < u; l++) {
          const h = c.value[l];
          if (JWp(h, c.collector)) {
            let p;
            h.configuration && (p = Zr(c.description.extensionLocation, h.configuration)), s.push({
              id: h.id,
              extensions: h.extensions,
              filenames: h.filenames,
              filenamePatterns: h.filenamePatterns,
              firstLine: h.firstLine,
              aliases: h.aliases,
              mimetypes: h.mimetypes,
              configuration: p,
              icon: h.icon && {
                light: Zr(c.description.extensionLocation, h.icon.light),
                dark: Zr(c.description.extensionLocation, h.icon.dark)
              }
            });
          }
        }
      }
      this._registry.setDynamicLanguages(s);
    })), this.updateMime(), this._register(this._configurationService.onDidChangeConfiguration(r => {
      r.affectsConfiguration(hBt) && this.updateMime();
    })), this._extensionService.whenInstalledExtensionsRegistered().then(() => {
      this.updateMime();
    }), this._register(this.onDidRequestRichLanguageFeatures(r => {
      this._extensionService.activateByEvent(`onLanguage:${r}`), this._extensionService.activateByEvent("onLanguage");
    }));
  }
  updateMime() {
    const e = this._configurationService.getValue();
    oAy(), e.files?.associations && Object.keys(e.files.associations).forEach(t => {
      const n = e.files.associations[t];
      if (typeof n != "string") {
        this.logService.warn(`Ignoring configured 'files.associations' for '${t}' because its type is not a string but '${typeof n}'`);
        return;
      }
      const i = this.getMimeType(n) || `text/x-${n}`;
      iAy({
        id: n,
        mime: i,
        filepattern: t
      });
    }), this._onDidChange.fire();
  }
};
Vta = re([iyr(0, Ua), iyr(1, qt), iyr(2, rv), iyr(3, Gn)], Vta);
function ryr(e) {
  return typeof e > "u" ? !0 : Array.isArray(e) ? e.every(t => typeof t == "string") : !1;
}
function JWp(e, t) {
  return e ? typeof e.id != "string" ? (t?.error(k(12912, null, "id")), !1) : ryr(e.extensions) ? ryr(e.filenames) ? typeof e.firstLine < "u" && typeof e.firstLine != "string" ? (t?.error(k(12915, null, "firstLine")), !1) : typeof e.configuration < "u" && typeof e.configuration != "string" ? (t?.error(k(12916, null, "configuration")), !1) : ryr(e.aliases) ? ryr(e.mimetypes) ? typeof e.icon < "u" && (typeof e.icon != "object" || typeof e.icon.light != "string" || typeof e.icon.dark != "string") ? (t?.error(k(12919, null, "icon", "light", "dark")), !1) : !0 : (t?.error(k(12918, null, "mimetypes")), !1) : (t?.error(k(12917, null, "aliases")), !1) : (t?.error(k(12914, null, "filenames")), !1) : (t?.error(k(12913, null, "extensions")), !1) : (t?.error(k(12911, null, BJt.name)), !1);
}
un(gc, Vta, 0), I(), kg(), Ls(), ya(), rr(), El(), ut(), Ky(), sR(), VT(), wi();
var eGp = "_snippet.markAsUsed",
  mAy = 200;
xi.registerCommand(eGp, (e, ...t) => {
  const n = e.get(xIe),
    [i] = t;
  i instanceof Hta && n.updateUsageTimestamp(i);
});