var Wde = e => {
    throw TypeError(e);
  },
  Kde = (e, n, a) => n.has(e) || Wde("Cannot " + a),
  SI = (e, n, a) => (Kde(e, n, "read from private field"), a ? a.call(e) : n.get(e)),
  $de = (e, n, a) => n.has(e) ? Wde("Cannot add the same private member more than once") : n instanceof WeakSet ? n.add(e) : n.set(e, a),
  zde = (e, n, a, r) => (Kde(e, n, "write to private field"), r ? r.call(e, a) : n.set(e, a), a),
  ok,
  ik,
  nx = class tA {
    constructor(n, a, r, s, o, i = im.Left, l, m) {
      if (this._onDispose = m, $de(this, ok), $de(this, ik), this._disposed = !1, this._text = "", this._latestCommandRegistrationWasPublished = !1, this._staleCommandRegistrations = new ke(), zde(this, ok, n), zde(this, ik, a), o && s) {
        this._entryId = mNe(s.identifier, o);
        const d = r.get(this._entryId);
        d && (i = d.alignLeft ? im.Left : im.Right, l = d.priority, this._visible = !0, this.name = d.name, this.text = d.text, this.tooltip = d.tooltip, this.command = d.command, this.accessibilityInformation = d.accessibilityInformation);
      } else this._entryId = String(tA.ID_GEN++);
      this._extension = s, this._id = o, this._alignment = i, this._priority = this.validatePriority(l);
    }
    validatePriority(n) {
      if (Ht(n)) return n === Number.POSITIVE_INFINITY ? Number.MAX_VALUE : n === Number.NEGATIVE_INFINITY ? -Number.MAX_VALUE : n;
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
      return this._extension && Q(this._extension, "statusBarItemTooltip"), this._tooltip2;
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
    set text(n) {
      this._text = n, this.update();
    }
    set name(n) {
      this._name = n, this.update();
    }
    set tooltip(n) {
      this._tooltip = n, this.update();
    }
    set tooltip2(n) {
      this._extension && Q(this._extension, "statusBarItemTooltip"), this._tooltip2 = n, this.update();
    }
    set color(n) {
      this._color = n, this.update();
    }
    set backgroundColor(n) {
      n && !tA.ALLOWED_BACKGROUND_COLORS.has(n.id) && (n = void 0), this._backgroundColor = n, this.update();
    }
    set command(n) {
      this._command?.fromApi !== n && (this._latestCommandRegistration && (this._latestCommandRegistrationWasPublished ? this._staleCommandRegistrations.add(this._latestCommandRegistration) : this._latestCommandRegistration.dispose()), this._latestCommandRegistration = new ke(), this._latestCommandRegistrationWasPublished = !1, typeof n == "string" ? this._command = {
        fromApi: n,
        internal: SI(this, ik).toInternal({
          title: "",
          command: n
        }, this._latestCommandRegistration)
      } : n ? this._command = {
        fromApi: n,
        internal: SI(this, ik).toInternal(n, this._latestCommandRegistration)
      } : this._command = void 0, this.update());
    }
    set accessibilityInformation(n) {
      this._accessibilityInformation = n, this.update();
    }
    show() {
      this._visible = !0, this.update();
    }
    hide() {
      clearTimeout(this._timeoutHandle), this._visible = !1, SI(this, ok).$disposeEntry(this._entryId);
    }
    update() {
      this._disposed || !this._visible || (clearTimeout(this._timeoutHandle), this._timeoutHandle = setTimeout(() => {
        this._timeoutHandle = void 0;
        let n;
        this._extension ? this._id ? n = `${this._extension.identifier.value}.${this._id}` : n = this._extension.identifier.value : n = this._id;
        let a;
        this._name ? a = this._name : a = h(2926, null, this._extension.displayName || this._extension.name);
        let r = this._color;
        this._backgroundColor && (r = tA.ALLOWED_BACKGROUND_COLORS.get(this._backgroundColor.id));
        let s, o;
        typeof this._tooltip2 == "function" ? (s = fn.fromStrict(this._tooltip), o = !0) : (s = fn.fromStrict(this._tooltip2 ?? this._tooltip), o = !1), SI(this, ok).$setEntry(this._entryId, n, this._extension?.identifier.value, a, this._text, s, o, this._command?.internal, r, this._backgroundColor, this._alignment === im.Left, this._priority, this._accessibilityInformation), this._latestCommandRegistrationWasPublished = !0, this._staleCommandRegistrations.clear();
      }, 0));
    }
    dispose() {
      this.hide(), this._staleCommandRegistrations.dispose(), this._latestCommandRegistration?.dispose(), this._onDispose?.(), this._disposed = !0;
    }
  };
ok = new WeakMap(), ik = new WeakMap(), nx.ID_GEN = 0, nx.ALLOWED_BACKGROUND_COLORS = new Map([["statusBarItem.errorBackground", new C_("statusBarItem.errorForeground")], ["statusBarItem.warningBackground", new C_("statusBarItem.warningForeground")]]);
var Rmt = nx,
  Smt = class {
    constructor(e) {
      this._messages = [], this._item = e.createStatusBarEntry(void 0, "status.extensionMessage", im.Left, Number.MIN_VALUE), this._item.name = h(2927, null);
    }
    dispose() {
      this._messages.length = 0, this._item.dispose();
    }
    setMessage(e) {
      const n = {
        message: e
      };
      return this._messages.unshift(n), this._update(), new Xe(() => {
        const a = this._messages.indexOf(n);
        a >= 0 && (this._messages.splice(a, 1), this._update());
      });
    }
    _update() {
      this._messages.length > 0 ? (this._item.text = this._messages[0].message, this._item.show()) : this._item.hide();
    }
  },
  ymt = class {
    constructor(e, n) {
      this._entries = new Map(), this._existingItems = new Map(), this._proxy = e.getProxy(Te.MainThreadStatusBar), this._commands = n, this._statusMessage = new Smt(this);
    }
    $acceptStaticEntries(e) {
      for (const n of e) this._existingItems.set(n.entryId, n);
    }
    async $provideTooltip(e, n) {
      const a = this._entries.get(e);
      if (!a) return;
      const r = typeof a.tooltip2 == "function" ? await a.tooltip2(n) : a.tooltip2;
      return n.isCancellationRequested ? void 0 : fn.fromStrict(r);
    }
    createStatusBarEntry(e, n, a, r) {
      const s = new Rmt(this._proxy, this._commands, this._existingItems, e, n, a, r, () => this._entries.delete(s.entryId));
      return this._entries.set(s.entryId, s), s;
    }
    setStatusBarMessage(e, n) {
      const a = this._statusMessage.setMessage(e);
      let r;
      return typeof n == "number" ? r = setTimeout(() => a.dispose(), n) : typeof n < "u" && n.then(() => a.dispose(), () => a.dispose()), new Xe(() => {
        a.dispose(), clearTimeout(r);
      });
    }
  };
T();
var Cmt = class extends pe {
  constructor(e, n) {
    super(), this._extHostDocumentsAndEditors = n, this._onDidChangeTextEditorSelection = this._register(new w()), this._onDidChangeTextEditorOptions = this._register(new w()), this._onDidChangeTextEditorVisibleRanges = this._register(new w()), this._onDidChangeTextEditorViewColumn = this._register(new w()), this._onDidChangeTextEditorDiffInformation = this._register(new w()), this._onDidChangeActiveTextEditor = this._register(new w()), this._onDidChangeVisibleTextEditors = this._register(new w()), this.onDidChangeTextEditorSelection = this._onDidChangeTextEditorSelection.event, this.onDidChangeTextEditorOptions = this._onDidChangeTextEditorOptions.event, this.onDidChangeTextEditorVisibleRanges = this._onDidChangeTextEditorVisibleRanges.event, this.onDidChangeTextEditorViewColumn = this._onDidChangeTextEditorViewColumn.event, this.onDidChangeTextEditorDiffInformation = this._onDidChangeTextEditorDiffInformation.event, this.onDidChangeActiveTextEditor = this._onDidChangeActiveTextEditor.event, this.onDidChangeVisibleTextEditors = this._onDidChangeVisibleTextEditors.event, this._proxy = e.getProxy(Te.MainThreadTextEditors), this._register(this._extHostDocumentsAndEditors.onDidChangeVisibleTextEditors(a => this._onDidChangeVisibleTextEditors.fire(a))), this._register(this._extHostDocumentsAndEditors.onDidChangeActiveTextEditor(a => this._onDidChangeActiveTextEditor.fire(a)));
  }
  getActiveTextEditor() {
    return this._extHostDocumentsAndEditors.activeEditor();
  }
  getVisibleTextEditors(e) {
    const n = this._extHostDocumentsAndEditors.allEditors();
    return e ? n : n.map(a => a.value);
  }
  async showTextDocument(e, n, a) {
    let r;
    typeof n == "number" ? r = {
      position: Ma.from(n),
      preserveFocus: a
    } : typeof n == "object" ? r = {
      position: Ma.from(n.viewColumn),
      preserveFocus: n.preserveFocus,
      selection: typeof n.selection == "object" ? se.from(n.selection) : void 0,
      pinned: typeof n.preview == "boolean" ? !n.preview : void 0
    } : r = {
      preserveFocus: !1
    };
    const s = await this._proxy.$tryShowTextDocument(e.uri, r),
      o = s && this._extHostDocumentsAndEditors.getEditor(s);
    if (o) return o.value;
    throw s ? new Error(`Could NOT open editor for "${e.uri.toString()}" because another editor opened in the meantime.`) : new Error(`Could NOT open editor for "${e.uri.toString()}".`);
  }
  createTextEditorDecorationType(e, n) {
    return new wxe(this._proxy, e, n).value;
  }
  $acceptEditorPropertiesChanged(e, n) {
    const a = this._extHostDocumentsAndEditors.getEditor(e);
    if (!a) throw new Error("unknown text editor");
    if (n.options && a._acceptOptions(n.options), n.selections) {
      const r = n.selections.selections.map(qs.to);
      a._acceptSelections(r);
    }
    if (n.visibleRanges) {
      const r = ka(n.visibleRanges.map(se.to));
      a._acceptVisibleRanges(r);
    }
    if (n.options && this._onDidChangeTextEditorOptions.fire({
      textEditor: a.value,
      options: {
        ...n.options,
        lineNumbers: Pd.to(n.options.lineNumbers)
      }
    }), n.selections) {
      const r = f_.fromValue(n.selections.source),
        s = n.selections.selections.map(qs.to);
      this._onDidChangeTextEditorSelection.fire({
        textEditor: a.value,
        selections: s,
        kind: r
      });
    }
    if (n.visibleRanges) {
      const r = ka(n.visibleRanges.map(se.to));
      this._onDidChangeTextEditorVisibleRanges.fire({
        textEditor: a.value,
        visibleRanges: r
      });
    }
  }
  $acceptEditorPositionData(e) {
    for (const n in e) {
      const a = this._extHostDocumentsAndEditors.getEditor(n);
      if (!a) throw new Error("Unknown text editor");
      const r = Ma.to(e[n]);
      a.value.viewColumn !== r && (a._acceptViewColumn(r), this._onDidChangeTextEditorViewColumn.fire({
        textEditor: a.value,
        viewColumn: r
      }));
    }
  }
  $acceptEditorDiffInformation(e, n) {
    const a = this._extHostDocumentsAndEditors.getEditor(e);
    if (!a) throw new Error("unknown text editor");
    if (!n) {
      a._acceptDiffInformation(void 0), this._onDidChangeTextEditorDiffInformation.fire({
        textEditor: a.value,
        diffInformation: void 0
      });
      return;
    }
    const r = this,
      s = n.map(o => {
        const i = A.revive(o.original),
          l = A.revive(o.modified),
          m = o.changes.map(d => {
            const [u, p, _, g] = d;
            let v;
            return u === p ? v = E_.Addition : _ === g ? v = E_.Deletion : v = E_.Modification, {
              original: {
                startLineNumber: u,
                endLineNumberExclusive: p
              },
              modified: {
                startLineNumber: _,
                endLineNumberExclusive: g
              },
              kind: v
            };
          });
        return Object.freeze({
          documentVersion: o.documentVersion,
          original: i,
          modified: l,
          changes: m,
          get isStale() {
            return r._extHostDocumentsAndEditors.getDocument(l)?.version !== o.documentVersion;
          }
        });
      });
    a._acceptDiffInformation(s), this._onDidChangeTextEditorDiffInformation.fire({
      textEditor: a.value,
      diffInformation: s
    });
  }
  getDiffInformation(e) {
    return Promise.resolve(this._proxy.$getDiffInformation(e));
  }
};
T();
var ax = class {
  constructor(e) {
    this._actual = new LE(um.Dark), this._onDidChangeActiveColorTheme = new w();
  }
  get activeColorTheme() {
    return this._actual;
  }
  $onColorThemeChange(e) {
    let n;
    switch (e) {
      case "light":
        n = um.Light;
        break;
      case "hcDark":
        n = um.HighContrast;
        break;
      case "hcLight":
        n = um.HighContrastLight;
        break;
      default:
        n = um.Dark;
    }
    this._actual = new LE(n), this._onDidChangeActiveColorTheme.fire(this._actual);
  }
  get onDidChangeActiveColorTheme() {
    return this._onDidChangeActiveColorTheme.event;
  }
};
ax = J([L(0, ze)], ax), T();
var gEt = _e("IExtHostTimeline"),
  Imt = class {
    constructor(e, n) {
      this._providers = new Map(), this._itemsBySourceAndUriMap = new Map(), this._proxy = e.getProxy(Te.MainThreadTimeline), n.registerArgumentProcessor({
        processArgument: (a, r) => {
          if (a && a.$mid === Vn.TimelineActionContext) if (this._providers.get(a.source) && r && rt(r, "timeline")) {
            const s = a.uri === void 0 ? void 0 : A.revive(a.uri);
            return this._itemsBySourceAndUriMap.get(a.source)?.get(Yde(s))?.get(a.handle);
          } else return;
          return a;
        }
      });
    }
    async $getTimeline(e, n, a, r) {
      return this._providers.get(e)?.provider.provideTimeline(A.revive(n), a, r);
    }
    registerTimelineProvider(e, n, a, r) {
      const s = new ke();
      let o = !1;
      const i = this.convertTimelineItem(n.id, r, s).bind(this);
      let l;
      n.onDidChange && (l = n.onDidChange(d => this._proxy.$emitTimelineChangeEvent({
        uri: void 0,
        reset: !0,
        ...d,
        id: n.id
      }), this));
      const m = this._itemsBySourceAndUriMap;
      return this.registerTimelineProviderCore({
        ...n,
        scheme: e,
        onDidChange: void 0,
        async provideTimeline(d, u, p) {
          u?.resetCache && (s.clear(), m.get(n.id)?.clear());
          const _ = await n.provideTimeline(d, u, p);
          if (o || _ === void 0 || _ === null) return;
          const g = i(d, u);
          return {
            ..._,
            source: n.id,
            items: _.items.map(g)
          };
        },
        dispose() {
          o = !0, m.delete(n.id), l?.dispose(), s.dispose();
        }
      }, a);
    }
    convertTimelineItem(e, n, a) {
      return (r, s) => {
        let o;
        if (s?.cacheResults) {
          let i = this._itemsBySourceAndUriMap.get(e);
          i === void 0 && (i = new Map(), this._itemsBySourceAndUriMap.set(e, i));
          const l = Yde(r);
          o = i.get(l), o === void 0 && (o = new Map(), i.set(l, o));
        }
        return i => {
          const {
              iconPath: l,
              ...m
            } = i,
            d = `${e}|${i.id ?? i.timestamp}`;
          o?.set(d, i);
          let u, p, _;
          i.iconPath && (l instanceof gt ? _ = {
            id: l.id,
            color: l.color
          } : A.isUri(l) ? (u = l, p = l) : {
            light: u,
            dark: p
          } = l);
          let g;
          return At.isMarkdownString(m.tooltip) ? g = fn.from(m.tooltip) : Ke(m.tooltip) ? g = m.tooltip : At.isMarkdownString(m.detail) ? (console.warn("Using deprecated TimelineItem.detail, migrate to TimelineItem.tooltip"), g = fn.from(m.detail)) : Ke(m.detail) && (console.warn("Using deprecated TimelineItem.detail, migrate to TimelineItem.tooltip"), g = m.detail), {
            ...m,
            id: m.id ?? void 0,
            handle: d,
            source: e,
            command: i.command ? n.toInternal(i.command, a) : void 0,
            icon: u,
            iconDark: p,
            themeIcon: _,
            tooltip: g,
            accessibilityInformation: i.accessibilityInformation
          };
        };
      };
    }
    registerTimelineProviderCore(e, n) {
      if (this._providers.get(e.id)) throw new Error(`Timeline Provider ${e.id} already exists.`);
      return this._proxy.$registerTimelineProvider({
        id: e.id,
        label: e.label,
        scheme: e.scheme
      }), this._providers.set(e.id, {
        provider: e,
        extension: n
      }), de(() => {
        this._providers.delete(e.id), this._proxy.$unregisterTimelineProvider(e.id), e.dispose();
      });
    }
  };
function Yde(e) {
  return e?.toString();
}
T(), T();
var kEt = h(4522, null),
  vEt = bT("default-view-icon", Ne.window, h(4523, null)),
  yI;
(e => {
  e.ViewContainersRegistry = "workbench.registry.view.containers", e.ViewsRegistry = "workbench.registry.view";
})(yI || (yI = {}));
var Amt = class extends pe {
  constructor() {
    super(...arguments), this.registeredViewContainerDeletions = new Map(), this.viewContainerStatuses = new Map(), this._onDidChangeViewContainerStatus = this._register(new w()), this.onDidChangeViewContainerStatus = this._onDidChangeViewContainerStatus.event, this._onDidRegister = this._register(new w()), this.onDidRegister = this._onDidRegister.event, this._onDidDeregister = this._register(new w()), this.onDidDeregister = this._onDidDeregister.event, this.viewContainers = new Map(), this.defaultViewContainers = [];
  }
  registerViewContainerDeletion(e, n) {
    this.registeredViewContainerDeletions.set(e, n);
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
  setViewContainerStatus(e, n) {
    const a = this.viewContainerStatuses.get(e);
    n === void 0 ? this.viewContainerStatuses.delete(e) : this.viewContainerStatuses.set(e, n), this._onDidChangeViewContainerStatus.fire({
      containerId: e,
      status: n,
      oldStatus: a
    });
  }
  getViewContainerStatus(e) {
    return this.viewContainerStatuses.get(e);
  }
  get all() {
    return [...this.viewContainers.values()].flat();
  }
  registerViewContainer(e, n, a) {
    const r = this.get(e.id);
    if (r) return r;
    const s = e;
    return s.openCommandActionDescriptor = a?.doNotRegisterOpenCommand ? void 0 : s.openCommandActionDescriptor ?? {
      id: s.id
    }, lve(this.viewContainers, n, []).push(s), a?.isDefault && this.defaultViewContainers.push(s), this._onDidRegister.fire({
      viewContainer: s,
      viewContainerLocation: n
    }), s;
  }
  deregisterViewContainer(e) {
    for (const n of this.viewContainers.keys()) {
      const a = this.viewContainers.get(n),
        r = a?.indexOf(e);
      if (r !== -1) {
        a?.splice(r, 1), a.length === 0 && this.viewContainers.delete(n), this.viewContainerStatuses.delete(e.id), this.registeredViewContainerDeletions.delete(e.id), this._onDidDeregister.fire({
          viewContainer: e,
          viewContainerLocation: n
        });
        return;
      }
    }
  }
  get(e) {
    return this.all.filter(n => n.id === e)[0];
  }
  getViewContainers(e) {
    return [...(this.viewContainers.get(e) || [])];
  }
  getViewContainerLocation(e) {
    return [...this.viewContainers.keys()].filter(n => this.getViewContainers(n).filter(a => a?.id === e.id).length > 0)[0];
  }
  getDefaultViewContainer(e) {
    if (IVe.isBcIdWindow && e === 0) {
      const n = this.get(SVe);
      if (n) return n;
    }
    return this.defaultViewContainers.find(n => this.getViewContainerLocation(n) === e);
  }
};
Ya.add(yI.ViewContainersRegistry, new Amt());
function Nmt(e, n) {
  const a = e.group ?? "9_more",
    r = n.group ?? "9_more";
  return a !== r ? a.localeCompare(r) : (e.order ?? 5) - (n.order ?? 5);
}
var Mmt = class extends pe {
  constructor() {
    super(...arguments), this._onViewsRegistered = this._register(new w()), this.onViewsRegistered = this._onViewsRegistered.event, this._onViewsDeregistered = this._register(new w()), this.onViewsDeregistered = this._onViewsDeregistered.event, this._onDidChangeContainer = this._register(new w()), this.onDidChangeContainer = this._onDidChangeContainer.event, this._onDidChangeViewWelcomeContent = this._register(new w()), this.onDidChangeViewWelcomeContent = this._onDidChangeViewWelcomeContent.event, this._viewContainers = [], this._views = new Map(), this._viewWelcomeContents = new vB();
  }
  registerViews(e, n) {
    this.registerViews2([{
      views: e,
      viewContainer: n
    }]);
  }
  registerViews2(e) {
    e.forEach(({
      views: n,
      viewContainer: a
    }) => this.addViews(n, a)), this._onViewsRegistered.fire(e);
  }
  deregisterViews(e, n) {
    const a = this.removeViews(e, n);
    a.length && this._onViewsDeregistered.fire({
      views: a,
      viewContainer: n
    });
  }
  moveViews(e, n) {
    for (const a of this._views.keys()) if (a !== n) {
      const r = this.removeViews(e, a);
      r.length && (this.addViews(r, n), this._onDidChangeContainer.fire({
        views: r,
        from: a,
        to: n
      }));
    }
  }
  getViews(e) {
    return this._views.get(e) || [];
  }
  getView(e) {
    for (const n of this._viewContainers) {
      const a = (this._views.get(n) || []).filter(r => r.id === e)[0];
      if (a) return a;
    }
    return null;
  }
  getViewContainer(e) {
    for (const n of this._viewContainers) if ((this._views.get(n) || []).filter(r => r.id === e)[0]) return n;
    return null;
  }
  registerViewWelcomeContent(e, n) {
    return this._viewWelcomeContents.add(e, n), this._onDidChangeViewWelcomeContent.fire(e), de(() => {
      this._viewWelcomeContents.delete(e, n), this._onDidChangeViewWelcomeContent.fire(e);
    });
  }
  registerViewWelcomeContent2(e, n) {
    const a = new Map();
    for (const [r, s] of n) this._viewWelcomeContents.add(e, s), a.set(r, de(() => {
      this._viewWelcomeContents.delete(e, s), this._onDidChangeViewWelcomeContent.fire(e);
    }));
    return this._onDidChangeViewWelcomeContent.fire(e), a;
  }
  getViewWelcomeContent(e) {
    const n = [];
    return this._viewWelcomeContents.forEach(e, a => n.push(a)), n.sort(Nmt);
  }
  addViews(e, n) {
    let a = this._views.get(n);
    a || (a = [], this._views.set(n, a), this._viewContainers.push(n));
    for (const r of e) {
      if (this.getView(r.id) !== null) throw new Error(h(4524, null, r.id));
      a.push(r);
    }
  }
  removeViews(e, n) {
    const a = this._views.get(n);
    if (!a) return [];
    const r = [],
      s = [];
    for (const o of a) e.includes(o) ? r.push(o) : s.push(o);
    return r.length && (s.length ? this._views.set(n, s) : (this._views.delete(n), this._viewContainers.splice(this._viewContainers.indexOf(n), 1))), r;
  }
};
Ya.add(yI.ViewsRegistry, new Mmt());
var hEt = _e("viewDescriptorService"),
  ni = class extends Error {
    constructor(e) {
      super(h(4525, null, e)), this.name = "NoTreeViewError";
    }
    static is(e) {
      return !!e && e.name === "NoTreeViewError";
    }
  };
T();
var Omt = class {
  constructor() {
    this._dragOperations = new Map();
  }
  removeDragOperationTransfer(e) {
    if (e && this._dragOperations.has(e)) {
      const n = this._dragOperations.get(e);
      return this._dragOperations.delete(e), n;
    }
  }
  addDragOperationTransfer(e, n) {
    this._dragOperations.set(e, n);
  }
};
function jde(e, n) {
  if (Ke(e)) return {
    label: e
  };
  if (e && typeof e == "object") {
    let a;
    if (Array.isArray(e.highlights) && (a = e.highlights.filter(r => r.length === 2 && typeof r[0] == "number" && typeof r[1] == "number"), a = a.length ? a : void 0), Ke(e.label)) return {
      label: e.label,
      highlights: a
    };
    if (At.isMarkdownString(e.label)) return Q(n, "treeItemMarkdownLabel"), {
      label: fn.from(e.label),
      highlights: a
    };
  }
}