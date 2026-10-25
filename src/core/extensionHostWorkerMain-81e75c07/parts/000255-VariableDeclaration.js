var ExtHostShare = _ExtHostShare,
  _ExtHostSpeech = class xs {
    constructor(a) {
      this.providers = new Map(), this.sessions = new Map(), this.synthesizers = new Map(), this.proxy = a.getProxy(MainContext.MainThreadSpeech);
    }
    async $createSpeechToTextSession(a, n, t) {
      const s = this.providers.get(a);
      if (!s) return;
      const r = new DisposableStore(),
        o = new CancellationTokenSource();
      this.sessions.set(n, o);
      const i = await s.provideSpeechToTextSession(o.token, t ? {
        language: t
      } : void 0);
      i && (r.add(i.onDidChange(l => {
        o.token.isCancellationRequested || this.proxy.$emitSpeechToTextEvent(n, l);
      })), r.add(o.token.onCancellationRequested(() => r.dispose())));
    }
    async $cancelSpeechToTextSession(a) {
      this.sessions.get(a)?.dispose(!0), this.sessions.delete(a);
    }
    async $createTextToSpeechSession(a, n, t) {
      const s = this.providers.get(a);
      if (!s) return;
      const r = new DisposableStore(),
        o = new CancellationTokenSource();
      this.sessions.set(n, o);
      const i = await s.provideTextToSpeechSession(o.token, t ? {
        language: t
      } : void 0);
      i && (this.synthesizers.set(n, i), r.add(i.onDidChange(l => {
        o.token.isCancellationRequested || this.proxy.$emitTextToSpeechEvent(n, l);
      })), r.add(o.token.onCancellationRequested(() => r.dispose())));
    }
    async $synthesizeSpeech(a, n) {
      this.synthesizers.get(a)?.synthesize(n);
    }
    async $cancelTextToSpeechSession(a) {
      this.sessions.get(a)?.dispose(!0), this.sessions.delete(a), this.synthesizers.delete(a);
    }
    async $createKeywordRecognitionSession(a, n) {
      const t = this.providers.get(a);
      if (!t) return;
      const s = new DisposableStore(),
        r = new CancellationTokenSource();
      this.sessions.set(n, r);
      const o = await t.provideKeywordRecognitionSession(r.token);
      o && (s.add(o.onDidChange(i => {
        r.token.isCancellationRequested || this.proxy.$emitKeywordRecognitionEvent(n, i);
      })), s.add(r.token.onCancellationRequested(() => s.dispose())));
    }
    async $cancelKeywordRecognitionSession(a) {
      this.sessions.get(a)?.dispose(!0), this.sessions.delete(a);
    }
    registerProvider(a, n, t) {
      const s = xs.ID_POOL++;
      return this.providers.set(s, t), this.proxy.$registerProvider(s, n, {
        extension: a,
        displayName: a.value
      }), toDisposable(() => {
        this.proxy.$unregisterProvider(s), this.providers.delete(s);
      });
    }
  };
_ExtHostSpeech.ID_POOL = 1;
var ExtHostSpeech = _ExtHostSpeech,
  __typeError5 = e => {
    throw TypeError(e);
  },
  __accessCheck3 = (e, a, n) => a.has(e) || __typeError5("Cannot " + n),
  __privateGet3 = (e, a, n) => (__accessCheck3(e, a, "read from private field"), n ? n.call(e) : a.get(e)),
  __privateAdd3 = (e, a, n) => a.has(e) ? __typeError5("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(e) : a.set(e, n),
  __privateSet3 = (e, a, n, t) => (__accessCheck3(e, a, "write to private field"), t ? t.call(e, n) : a.set(e, n), n),
  _proxy2,
  _commands,
  _ExtHostStatusBarEntry = class Wn {
    constructor(a, n, t, s, r, o = StatusBarAlignment.Left, i, l) {
      if (this._onDispose = l, __privateAdd3(this, _proxy2), __privateAdd3(this, _commands), this._disposed = !1, this._text = "", this._latestCommandRegistrationWasPublished = !1, this._staleCommandRegistrations = new DisposableStore(), __privateSet3(this, _proxy2, a), __privateSet3(this, _commands, n), r && s) {
        this._entryId = asStatusBarItemIdentifier(s.identifier, r);
        const m = t.get(this._entryId);
        m && (o = m.alignLeft ? StatusBarAlignment.Left : StatusBarAlignment.Right, i = m.priority, this._visible = !0, this.name = m.name, this.text = m.text, this.tooltip = m.tooltip, this.command = m.command, this.accessibilityInformation = m.accessibilityInformation);
      } else this._entryId = String(Wn.ID_GEN++);
      this._extension = s, this._id = r, this._alignment = o, this._priority = this.validatePriority(i);
    }
    validatePriority(a) {
      if (isNumber(a)) return a === Number.POSITIVE_INFINITY ? Number.MAX_VALUE : a === Number.NEGATIVE_INFINITY ? -Number.MAX_VALUE : a;
    }
    get id() {
      return this._id ?? this._extension.identifier.value;
    }
    get entryId() {
      return this._entryId;
    }
    get alignment() {
      return this._alignment;
    }
    get priority() {
      return this._priority;
    }
    get text() {
      return this._text;
    }
    get name() {
      return this._name;
    }
    get tooltip() {
      return this._tooltip;
    }
    get tooltip2() {
      return this._extension && checkProposedApiEnabled(this._extension, "statusBarItemTooltip"), this._tooltip2;
    }
    get color() {
      return this._color;
    }
    get backgroundColor() {
      return this._backgroundColor;
    }
    get command() {
      return this._command?.fromApi;
    }
    get accessibilityInformation() {
      return this._accessibilityInformation;
    }
    set text(a) {
      this._text = a, this.update();
    }
    set name(a) {
      this._name = a, this.update();
    }
    set tooltip(a) {
      this._tooltip = a, this.update();
    }
    set tooltip2(a) {
      this._extension && checkProposedApiEnabled(this._extension, "statusBarItemTooltip"), this._tooltip2 = a, this.update();
    }
    set color(a) {
      this._color = a, this.update();
    }
    set backgroundColor(a) {
      a && !Wn.ALLOWED_BACKGROUND_COLORS.has(a.id) && (a = void 0), this._backgroundColor = a, this.update();
    }
    set command(a) {
      this._command?.fromApi !== a && (this._latestCommandRegistration && (this._latestCommandRegistrationWasPublished ? this._staleCommandRegistrations.add(this._latestCommandRegistration) : this._latestCommandRegistration.dispose()), this._latestCommandRegistration = new DisposableStore(), this._latestCommandRegistrationWasPublished = !1, typeof a == "string" ? this._command = {
        fromApi: a,
        internal: __privateGet3(this, _commands).toInternal({
          title: "",
          command: a
        }, this._latestCommandRegistration)
      } : a ? this._command = {
        fromApi: a,
        internal: __privateGet3(this, _commands).toInternal(a, this._latestCommandRegistration)
      } : this._command = void 0, this.update());
    }
    set accessibilityInformation(a) {
      this._accessibilityInformation = a, this.update();
    }
    show() {
      this._visible = !0, this.update();
    }
    hide() {
      clearTimeout(this._timeoutHandle), this._visible = !1, __privateGet3(this, _proxy2).$disposeEntry(this._entryId);
    }
    update() {
      this._disposed || !this._visible || (clearTimeout(this._timeoutHandle), this._timeoutHandle = setTimeout(() => {
        this._timeoutHandle = void 0;
        let a;
        this._extension ? this._id ? a = `${this._extension.identifier.value}.${this._id}` : a = this._extension.identifier.value : a = this._id;
        let n;
        this._name ? n = this._name : n = localize(2926, null, this._extension.displayName || this._extension.name);
        let t = this._color;
        this._backgroundColor && (t = Wn.ALLOWED_BACKGROUND_COLORS.get(this._backgroundColor.id));
        let s, r;
        typeof this._tooltip2 == "function" ? (s = MarkdownString3.fromStrict(this._tooltip), r = !0) : (s = MarkdownString3.fromStrict(this._tooltip2 ?? this._tooltip), r = !1), __privateGet3(this, _proxy2).$setEntry(this._entryId, a, this._extension?.identifier.value, n, this._text, s, r, this._command?.internal, t, this._backgroundColor, this._alignment === StatusBarAlignment.Left, this._priority, this._accessibilityInformation), this._latestCommandRegistrationWasPublished = !0, this._staleCommandRegistrations.clear();
      }, 0));
    }
    dispose() {
      this.hide(), this._staleCommandRegistrations.dispose(), this._latestCommandRegistration?.dispose(), this._onDispose?.(), this._disposed = !0;
    }
  };
_proxy2 = new WeakMap(), _commands = new WeakMap(), _ExtHostStatusBarEntry.ID_GEN = 0, _ExtHostStatusBarEntry.ALLOWED_BACKGROUND_COLORS = new Map([["statusBarItem.errorBackground", new ThemeColor2("statusBarItem.errorForeground")], ["statusBarItem.warningBackground", new ThemeColor2("statusBarItem.warningForeground")]]);
var ExtHostStatusBarEntry = _ExtHostStatusBarEntry,
  StatusBarMessage = class {
    constructor(e) {
      this._messages = [], this._item = e.createStatusBarEntry(void 0, "status.extensionMessage", StatusBarAlignment.Left, Number.MIN_VALUE), this._item.name = localize(2927, null);
    }
    dispose() {
      this._messages.length = 0, this._item.dispose();
    }
    setMessage(e) {
      const a = {
        message: e
      };
      return this._messages.unshift(a), this._update(), new Disposable2(() => {
        const n = this._messages.indexOf(a);
        n >= 0 && (this._messages.splice(n, 1), this._update());
      });
    }
    _update() {
      this._messages.length > 0 ? (this._item.text = this._messages[0].message, this._item.show()) : this._item.hide();
    }
  },
  ExtHostStatusBar = class {
    constructor(e, a) {
      this._entries = new Map(), this._existingItems = new Map(), this._proxy = e.getProxy(MainContext.MainThreadStatusBar), this._commands = a, this._statusMessage = new StatusBarMessage(this);
    }
    $acceptStaticEntries(e) {
      for (const a of e) this._existingItems.set(a.entryId, a);
    }
    async $provideTooltip(e, a) {
      const n = this._entries.get(e);
      if (!n) return;
      const t = typeof n.tooltip2 == "function" ? await n.tooltip2(a) : n.tooltip2;
      return a.isCancellationRequested ? void 0 : MarkdownString3.fromStrict(t);
    }
    createStatusBarEntry(e, a, n, t) {
      const s = new ExtHostStatusBarEntry(this._proxy, this._commands, this._existingItems, e, a, n, t, () => this._entries.delete(s.entryId));
      return this._entries.set(s.entryId, s), s;
    }
    setStatusBarMessage(e, a) {
      const n = this._statusMessage.setMessage(e);
      let t;
      return typeof a == "number" ? t = setTimeout(() => n.dispose(), a) : typeof a < "u" && a.then(() => n.dispose(), () => n.dispose()), new Disposable2(() => {
        n.dispose(), clearTimeout(t);
      });
    }
  },
  ExtHostEditors = class extends Disposable {
    constructor(e, a) {
      super(), this._extHostDocumentsAndEditors = a, this._onDidChangeTextEditorSelection = this._register(new Emitter()), this._onDidChangeTextEditorOptions = this._register(new Emitter()), this._onDidChangeTextEditorVisibleRanges = this._register(new Emitter()), this._onDidChangeTextEditorViewColumn = this._register(new Emitter()), this._onDidChangeTextEditorDiffInformation = this._register(new Emitter()), this._onDidChangeActiveTextEditor = this._register(new Emitter()), this._onDidChangeVisibleTextEditors = this._register(new Emitter()), this.onDidChangeTextEditorSelection = this._onDidChangeTextEditorSelection.event, this.onDidChangeTextEditorOptions = this._onDidChangeTextEditorOptions.event, this.onDidChangeTextEditorVisibleRanges = this._onDidChangeTextEditorVisibleRanges.event, this.onDidChangeTextEditorViewColumn = this._onDidChangeTextEditorViewColumn.event, this.onDidChangeTextEditorDiffInformation = this._onDidChangeTextEditorDiffInformation.event, this.onDidChangeActiveTextEditor = this._onDidChangeActiveTextEditor.event, this.onDidChangeVisibleTextEditors = this._onDidChangeVisibleTextEditors.event, this._proxy = e.getProxy(MainContext.MainThreadTextEditors), this._register(this._extHostDocumentsAndEditors.onDidChangeVisibleTextEditors(n => this._onDidChangeVisibleTextEditors.fire(n))), this._register(this._extHostDocumentsAndEditors.onDidChangeActiveTextEditor(n => this._onDidChangeActiveTextEditor.fire(n)));
    }
    getActiveTextEditor() {
      return this._extHostDocumentsAndEditors.activeEditor();
    }
    getVisibleTextEditors(e) {
      const a = this._extHostDocumentsAndEditors.allEditors();
      return e ? a : a.map(n => n.value);
    }
    async showTextDocument(e, a, n) {
      let t;
      typeof a == "number" ? t = {
        position: ViewColumn2.from(a),
        preserveFocus: n
      } : typeof a == "object" ? t = {
        position: ViewColumn2.from(a.viewColumn),
        preserveFocus: a.preserveFocus,
        selection: typeof a.selection == "object" ? Range3.from(a.selection) : void 0,
        pinned: typeof a.preview == "boolean" ? !a.preview : void 0
      } : t = {
        preserveFocus: !1
      };
      const s = await this._proxy.$tryShowTextDocument(e.uri, t),
        r = s && this._extHostDocumentsAndEditors.getEditor(s);
      if (r) return r.value;
      throw s ? new Error(`Could NOT open editor for "${e.uri.toString()}" because another editor opened in the meantime.`) : new Error(`Could NOT open editor for "${e.uri.toString()}".`);
    }
    createTextEditorDecorationType(e, a) {
      return new TextEditorDecorationType(this._proxy, e, a).value;
    }
    $acceptEditorPropertiesChanged(e, a) {
      const n = this._extHostDocumentsAndEditors.getEditor(e);
      if (!n) throw new Error("unknown text editor");
      if (a.options && n._acceptOptions(a.options), a.selections) {
        const t = a.selections.selections.map(Selection2.to);
        n._acceptSelections(t);
      }
      if (a.visibleRanges) {
        const t = coalesce(a.visibleRanges.map(Range3.to));
        n._acceptVisibleRanges(t);
      }
      if (a.options && this._onDidChangeTextEditorOptions.fire({
        textEditor: n.value,
        options: {
          ...a.options,
          lineNumbers: TextEditorLineNumbersStyle2.to(a.options.lineNumbers)
        }
      }), a.selections) {
        const t = TextEditorSelectionChangeKind.fromValue(a.selections.source),
          s = a.selections.selections.map(Selection2.to);
        this._onDidChangeTextEditorSelection.fire({
          textEditor: n.value,
          selections: s,
          kind: t
        });
      }
      if (a.visibleRanges) {
        const t = coalesce(a.visibleRanges.map(Range3.to));
        this._onDidChangeTextEditorVisibleRanges.fire({
          textEditor: n.value,
          visibleRanges: t
        });
      }
    }
    $acceptEditorPositionData(e) {
      for (const a in e) {
        const n = this._extHostDocumentsAndEditors.getEditor(a);
        if (!n) throw new Error("Unknown text editor");
        const t = ViewColumn2.to(e[a]);
        n.value.viewColumn !== t && (n._acceptViewColumn(t), this._onDidChangeTextEditorViewColumn.fire({
          textEditor: n.value,
          viewColumn: t
        }));
      }
    }
    $acceptEditorDiffInformation(e, a) {
      const n = this._extHostDocumentsAndEditors.getEditor(e);
      if (!n) throw new Error("unknown text editor");
      if (!a) {
        n._acceptDiffInformation(void 0), this._onDidChangeTextEditorDiffInformation.fire({
          textEditor: n.value,
          diffInformation: void 0
        });
        return;
      }
      const t = this,
        s = a.map(r => {
          const o = URI.revive(r.original),
            i = URI.revive(r.modified),
            l = r.changes.map(m => {
              const [d, c, u, _] = m;
              let T;
              return d === c ? T = TextEditorChangeKind.Addition : u === _ ? T = TextEditorChangeKind.Deletion : T = TextEditorChangeKind.Modification, {
                original: {
                  startLineNumber: d,
                  endLineNumberExclusive: c
                },
                modified: {
                  startLineNumber: u,
                  endLineNumberExclusive: _
                },
                kind: T
              };
            });
          return Object.freeze({
            documentVersion: r.documentVersion,
            original: o,
            modified: i,
            changes: l,
            get isStale() {
              return t._extHostDocumentsAndEditors.getDocument(i)?.version !== r.documentVersion;
            }
          });
        });
      n._acceptDiffInformation(s), this._onDidChangeTextEditorDiffInformation.fire({
        textEditor: n.value,
        diffInformation: s
      });
    }
    getDiffInformation(e) {
      return Promise.resolve(this._proxy.$getDiffInformation(e));
    }
  },
  ExtHostTheming = class {
    constructor(e) {
      this._actual = new ColorTheme(ColorThemeKind.Dark), this._onDidChangeActiveColorTheme = new Emitter();
    }
    get activeColorTheme() {
      return this._actual;
    }
    $onColorThemeChange(e) {
      let a;
      switch (e) {
        case "light":
          a = ColorThemeKind.Light;
          break;
        case "hcDark":
          a = ColorThemeKind.HighContrast;
          break;
        case "hcLight":
          a = ColorThemeKind.HighContrastLight;
          break;
        default:
          a = ColorThemeKind.Dark;
      }
      this._actual = new ColorTheme(a), this._onDidChangeActiveColorTheme.fire(this._actual);
    }
    get onDidChangeActiveColorTheme() {
      return this._onDidChangeActiveColorTheme.event;
    }
  };
ExtHostTheming = __decorate([__param(0, IExtHostRpcService)], ExtHostTheming);
var IExtHostTimeline = createDecorator("IExtHostTimeline"),
  ExtHostTimeline = class {
    constructor(e, a) {
      this._providers = new Map(), this._itemsBySourceAndUriMap = new Map(), this._proxy = e.getProxy(MainContext.MainThreadTimeline), a.registerArgumentProcessor({
        processArgument: (n, t) => {
          if (n && n.$mid === MarshalledId.TimelineActionContext) if (this._providers.get(n.source) && t && isProposedApiEnabled(t, "timeline")) {
            const s = n.uri === void 0 ? void 0 : URI.revive(n.uri);
            return this._itemsBySourceAndUriMap.get(n.source)?.get(getUriKey(s))?.get(n.handle);
          } else return;
          return n;
        }
      });
    }
    async $getTimeline(e, a, n, t) {
      return this._providers.get(e)?.provider.provideTimeline(URI.revive(a), n, t);
    }
    registerTimelineProvider(e, a, n, t) {
      const s = new DisposableStore();
      let r = !1;
      const o = this.convertTimelineItem(a.id, t, s).bind(this);
      let i;
      a.onDidChange && (i = a.onDidChange(m => this._proxy.$emitTimelineChangeEvent({
        uri: void 0,
        reset: !0,
        ...m,
        id: a.id
      }), this));
      const l = this._itemsBySourceAndUriMap;
      return this.registerTimelineProviderCore({
        ...a,
        scheme: e,
        onDidChange: void 0,
        async provideTimeline(m, d, c) {
          d?.resetCache && (s.clear(), l.get(a.id)?.clear());
          const u = await a.provideTimeline(m, d, c);
          if (r || u === void 0 || u === null) return;
          const _ = o(m, d);
          return {
            ...u,
            source: a.id,
            items: u.items.map(_)
          };
        },
        dispose() {
          r = !0, l.delete(a.id), i?.dispose(), s.dispose();
        }
      }, n);
    }
    convertTimelineItem(e, a, n) {
      return (t, s) => {
        let r;
        if (s?.cacheResults) {
          let o = this._itemsBySourceAndUriMap.get(e);
          o === void 0 && (o = new Map(), this._itemsBySourceAndUriMap.set(e, o));
          const i = getUriKey(t);
          r = o.get(i), r === void 0 && (r = new Map(), o.set(i, r));
        }
        return o => {
          const {
              iconPath: i,
              ...l
            } = o,
            m = `${e}|${o.id ?? o.timestamp}`;
          r?.set(m, o);
          let d, c, u;
          o.iconPath && (i instanceof ThemeIcon2 ? u = {
            id: i.id,
            color: i.color
          } : URI.isUri(i) ? (d = i, c = i) : {
            light: d,
            dark: c
          } = i);
          let _;
          return MarkdownString2.isMarkdownString(l.tooltip) ? _ = MarkdownString3.from(l.tooltip) : isString(l.tooltip) ? _ = l.tooltip : MarkdownString2.isMarkdownString(l.detail) ? (console.warn("Using deprecated TimelineItem.detail, migrate to TimelineItem.tooltip"), _ = MarkdownString3.from(l.detail)) : isString(l.detail) && (console.warn("Using deprecated TimelineItem.detail, migrate to TimelineItem.tooltip"), _ = l.detail), {
            ...l,
            id: l.id ?? void 0,
            handle: m,
            source: e,
            command: o.command ? a.toInternal(o.command, n) : void 0,
            icon: d,
            iconDark: c,
            themeIcon: u,
            tooltip: _,
            accessibilityInformation: o.accessibilityInformation
          };
        };
      };
    }
    registerTimelineProviderCore(e, a) {
      if (this._providers.get(e.id)) throw new Error(`Timeline Provider ${e.id} already exists.`);
      return this._proxy.$registerTimelineProvider({
        id: e.id,
        label: e.label,
        scheme: e.scheme
      }), this._providers.set(e.id, {
        provider: e,
        extension: a
      }), toDisposable(() => {
        this._providers.delete(e.id), this._proxy.$unregisterTimelineProvider(e.id), e.dispose();
      });
    }
  };
function getUriKey(e) {
  return e?.toString();
}
var VIEWS_LOG_NAME = localize(4522, null),
  defaultViewIcon = registerIcon("default-view-icon", Codicon.window, localize(4523, null)),
  Extensions6;
(e => {
  e.ViewContainersRegistry = "workbench.registry.view.containers", e.ViewsRegistry = "workbench.registry.view";
})(Extensions6 || (Extensions6 = {}));
var ViewContainersRegistryImpl = class extends Disposable {
  constructor() {
    super(...arguments), this.registeredViewContainerDeletions = new Map(), this.viewContainerStatuses = new Map(), this._onDidChangeViewContainerStatus = this._register(new Emitter()), this.onDidChangeViewContainerStatus = this._onDidChangeViewContainerStatus.event, this._onDidRegister = this._register(new Emitter()), this.onDidRegister = this._onDidRegister.event, this._onDidDeregister = this._register(new Emitter()), this.onDidDeregister = this._onDidDeregister.event, this.viewContainers = new Map(), this.defaultViewContainers = [];
  }
  registerViewContainerDeletion(e, a) {
    this.registeredViewContainerDeletions.set(e, a);
  }
  hasViewContainerDeletion(e) {
    return this.registeredViewContainerDeletions.has(e);
  }
  getViewContainerDeletion(e) {
    return this.registeredViewContainerDeletions.get(e);
  }
  deregisterViewContainerDeletion(e) {
    this.registeredViewContainerDeletions.delete(e);
  }
  setViewContainerStatus(e, a) {
    const n = this.viewContainerStatuses.get(e);
    a === void 0 ? this.viewContainerStatuses.delete(e) : this.viewContainerStatuses.set(e, a), this._onDidChangeViewContainerStatus.fire({
      containerId: e,
      status: a,
      oldStatus: n
    });
  }
  getViewContainerStatus(e) {
    return this.viewContainerStatuses.get(e);
  }
  get all() {
    return [...this.viewContainers.values()].flat();
  }
  registerViewContainer(e, a, n) {
    const t = this.get(e.id);
    if (t) return t;
    const s = e;
    return s.openCommandActionDescriptor = n?.doNotRegisterOpenCommand ? void 0 : s.openCommandActionDescriptor ?? {
      id: s.id
    }, getOrSet(this.viewContainers, a, []).push(s), n?.isDefault && this.defaultViewContainers.push(s), this._onDidRegister.fire({
      viewContainer: s,
      viewContainerLocation: a
    }), s;
  }
  deregisterViewContainer(e) {
    for (const a of this.viewContainers.keys()) {
      const n = this.viewContainers.get(a),
        t = n?.indexOf(e);
      if (t !== -1) {
        n?.splice(t, 1), n.length === 0 && this.viewContainers.delete(a), this.viewContainerStatuses.delete(e.id), this.registeredViewContainerDeletions.delete(e.id), this._onDidDeregister.fire({
          viewContainer: e,
          viewContainerLocation: a
        });
        return;
      }
    }
  }
  get(e) {
    return this.all.filter(a => a.id === e)[0];
  }
  getViewContainers(e) {
    return [...(this.viewContainers.get(e) || [])];
  }
  getViewContainerLocation(e) {
    return [...this.viewContainers.keys()].filter(a => this.getViewContainers(a).filter(n => n?.id === e.id).length > 0)[0];
  }
  getDefaultViewContainer(e) {
    if (BACKGROUND_COMPOSER_STATE.isBcIdWindow && e === 0) {
      const a = this.get(BACKGROUND_AGENT_LEFT_SIDEBAR_CONTAINER_ID);
      if (a) return a;
    }
    return this.defaultViewContainers.find(a => this.getViewContainerLocation(a) === e);
  }
};
Registry.add(Extensions6.ViewContainersRegistry, new ViewContainersRegistryImpl());
function compareViewContentDescriptors(e, a) {
  const n = e.group ?? "9_more",
    t = a.group ?? "9_more";
  return n !== t ? n.localeCompare(t) : (e.order ?? 5) - (a.order ?? 5);
}
var ViewsRegistry = class extends Disposable {
  constructor() {
    super(...arguments), this._onViewsRegistered = this._register(new Emitter()), this.onViewsRegistered = this._onViewsRegistered.event, this._onViewsDeregistered = this._register(new Emitter()), this.onViewsDeregistered = this._onViewsDeregistered.event, this._onDidChangeContainer = this._register(new Emitter()), this.onDidChangeContainer = this._onDidChangeContainer.event, this._onDidChangeViewWelcomeContent = this._register(new Emitter()), this.onDidChangeViewWelcomeContent = this._onDidChangeViewWelcomeContent.event, this._viewContainers = [], this._views = new Map(), this._viewWelcomeContents = new SetMap();
  }
  registerViews(e, a) {
    this.registerViews2([{
      views: e,
      viewContainer: a
    }]);
  }
  registerViews2(e) {
    e.forEach(({
      views: a,
      viewContainer: n
    }) => this.addViews(a, n)), this._onViewsRegistered.fire(e);
  }
  deregisterViews(e, a) {
    const n = this.removeViews(e, a);
    n.length && this._onViewsDeregistered.fire({
      views: n,
      viewContainer: a
    });
  }
  moveViews(e, a) {
    for (const n of this._views.keys()) if (n !== a) {
      const t = this.removeViews(e, n);
      t.length && (this.addViews(t, a), this._onDidChangeContainer.fire({
        views: t,
        from: n,
        to: a
      }));
    }
  }
  getViews(e) {
    return this._views.get(e) || [];
  }
  getView(e) {
    for (const a of this._viewContainers) {
      const n = (this._views.get(a) || []).filter(t => t.id === e)[0];
      if (n) return n;
    }
    return null;
  }
  getViewContainer(e) {
    for (const a of this._viewContainers) if ((this._views.get(a) || []).filter(t => t.id === e)[0]) return a;
    return null;
  }
  registerViewWelcomeContent(e, a) {
    return this._viewWelcomeContents.add(e, a), this._onDidChangeViewWelcomeContent.fire(e), toDisposable(() => {
      this._viewWelcomeContents.delete(e, a), this._onDidChangeViewWelcomeContent.fire(e);
    });
  }
  registerViewWelcomeContent2(e, a) {
    const n = new Map();
    for (const [t, s] of a) this._viewWelcomeContents.add(e, s), n.set(t, toDisposable(() => {
      this._viewWelcomeContents.delete(e, s), this._onDidChangeViewWelcomeContent.fire(e);
    }));
    return this._onDidChangeViewWelcomeContent.fire(e), n;
  }
  getViewWelcomeContent(e) {
    const a = [];
    return this._viewWelcomeContents.forEach(e, n => a.push(n)), a.sort(compareViewContentDescriptors);
  }
  addViews(e, a) {
    let n = this._views.get(a);
    n || (n = [], this._views.set(a, n), this._viewContainers.push(a));
    for (const t of e) {
      if (this.getView(t.id) !== null) throw new Error(localize(4524, null, t.id));
      n.push(t);
    }
  }
  removeViews(e, a) {
    const n = this._views.get(a);
    if (!n) return [];
    const t = [],
      s = [];
    for (const r of n) e.includes(r) ? t.push(r) : s.push(r);
    return t.length && (s.length ? this._views.set(a, s) : (this._views.delete(a), this._viewContainers.splice(this._viewContainers.indexOf(a), 1))), t;
  }
};
Registry.add(Extensions6.ViewsRegistry, new ViewsRegistry());
var IViewDescriptorService = createDecorator("viewDescriptorService"),
  NoTreeViewError = class extends Error {
    constructor(e) {
      super(localize(4525, null, e)), this.name = "NoTreeViewError";
    }
    static is(e) {
      return !!e && e.name === "NoTreeViewError";
    }
  },
  TreeViewsDnDService = class {
    constructor() {
      this._dragOperations = new Map();
    }
    removeDragOperationTransfer(e) {
      if (e && this._dragOperations.has(e)) {
        const a = this._dragOperations.get(e);
        return this._dragOperations.delete(e), a;
      }
    }
    addDragOperationTransfer(e, a) {
      this._dragOperations.set(e, a);
    }
  };
function toTreeItemLabel(e, a) {
  if (isString(e)) return {
    label: e
  };
  if (e && typeof e == "object") {
    let n;
    if (Array.isArray(e.highlights) && (n = e.highlights.filter(t => t.length === 2 && typeof t[0] == "number" && typeof t[1] == "number"), n = n.length ? n : void 0), isString(e.label)) return {
      label: e.label,
      highlights: n
    };
    if (MarkdownString2.isMarkdownString(e.label)) return checkProposedApiEnabled(a, "treeItemMarkdownLabel"), {
      label: MarkdownString3.from(e.label),
      highlights: n
    };
  }
}