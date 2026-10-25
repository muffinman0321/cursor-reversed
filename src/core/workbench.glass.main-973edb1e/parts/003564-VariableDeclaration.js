var k1I = class {
    constructor(t, e) {
      this.viewModel = t, this.deltaScrollVertical = e;
    }
    getId() {
      return this.viewModel;
    }
  },
  RQs = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._container = t, this._overflowWidgetsDomNode = e, this._workbenchUIElementFactory = n, this._instantiationService = i, this._viewModel = Sc(this, void 0), this._collapsed = ea(this, a => this._viewModel.read(a)?.collapsed.read(a)), this._editorContentHeight = Sc(this, 500), this._modifiedContentWidth = Sc(this, 0), this._modifiedWidth = Sc(this, 0), this._originalContentWidth = Sc(this, 0), this._originalWidth = Sc(this, 0), this._elements = wv("div.multiDiffEntry", [wv("div.header@header", [wv("div.header-content", [wv("div.collapse-button@collapseButton"), wv("div.file-path", [wv("div.title.modified.show-file-icons@primaryPath", []), wv("div.status.deleted@status", ["R"]), wv("div.title.original.show-file-icons@secondaryPath", [])]), wv("div.actions@actions")])]), wv("div.editorParent", [wv("div.editorContainer@editor")])]), this._dataStore = this._register(new Pt()), this._headerHeight = 40, this._lastScrollTop = -1, this._isSettingScrollTop = !1, this._resourceLabel = this._workbenchUIElementFactory.createResourceLabel ? this._register(this._workbenchUIElementFactory.createResourceLabel(this._elements.primaryPath)) : void 0, this._resourceLabel2 = this._workbenchUIElementFactory.createResourceLabel ? this._register(this._workbenchUIElementFactory.createResourceLabel(this._elements.secondaryPath)) : void 0, this.editor = this._register(this._instantiationService.createInstance(RZ, this._elements.editor, {
        overflowWidgetsDomNode: this._overflowWidgetsDomNode,
        ...(this._workbenchUIElementFactory.disableContextMenu ? {
          contextmenu: !1
        } : {})
      }, {
        originalEditor: {
          contributions: []
        },
        modifiedEditor: {
          contributions: this._workbenchUIElementFactory.disableGoToDefinitionInModifiedEditor ? wW.getEditorContributions().filter(a => a.id !== "editor.contrib.gotodefinitionatposition") : wW.getEditorContributions(),
          isMultiDiffEditor: !0
        }
      })), this.isModifedFocused = G3(this.editor.getModifiedEditor()).isFocused, this.isOriginalFocused = G3(this.editor.getOriginalEditor()).isFocused, this.isFocused = ea(this, a => this.isModifedFocused.read(a) || this.isOriginalFocused.read(a)), this._outerEditorHeight = this._headerHeight, this.contentHeight = ea(this, a => (this._collapsed.read(a) ? 0 : this._editorContentHeight.read(a)) + this._outerEditorHeight), this.maxScroll = ea(this, a => {
        const l = this._modifiedContentWidth.read(a) - this._modifiedWidth.read(a),
          c = this._originalContentWidth.read(a) - this._originalWidth.read(a);
        return l > c ? {
          maxScroll: l,
          width: this._modifiedWidth.read(a)
        } : {
          maxScroll: c,
          width: this._originalWidth.read(a)
        };
      });
      const s = new yRe(this._elements.collapseButton, {});
      this._register(eh(a => {
        s.element.className = "", s.icon = this._collapsed.read(a) ? yt.chevronRight : yt.chevronDown;
      })), this._register(s.onDidClick(() => {
        this._viewModel.get()?.collapsed.set(!this._collapsed.get(), void 0);
      })), this._register(eh(a => {
        this._elements.editor.style.display = this._collapsed.read(a) ? "none" : "block";
      })), this._register(this.editor.getModifiedEditor().onDidLayoutChange(a => {
        const l = this.editor.getModifiedEditor().getLayoutInfo().contentWidth;
        this._modifiedWidth.set(l, void 0);
      })), this._register(this.editor.getOriginalEditor().onDidLayoutChange(a => {
        const l = this.editor.getOriginalEditor().getLayoutInfo().contentWidth;
        this._originalWidth.set(l, void 0);
      })), this._register(this.editor.onDidContentSizeChange(a => {
        zoi(l => {
          this._editorContentHeight.set(a.contentHeight, l), this._modifiedContentWidth.set(this.editor.getModifiedEditor().getContentWidth(), l), this._originalContentWidth.set(this.editor.getOriginalEditor().getContentWidth(), l);
        });
      })), this._register(this.editor.getOriginalEditor().onDidScrollChange(a => {
        if (this._isSettingScrollTop || !a.scrollTopChanged || !this._data) return;
        const l = a.scrollTop - this._lastScrollTop;
        this._data.deltaScrollVertical(l);
      })), this._register(eh(a => {
        const l = this._viewModel.read(a)?.isActive.read(a);
        this._elements.root.classList.toggle("active", l);
      })), this._container.appendChild(this._elements.root), this._contextKeyService = this._register(r.createScoped(this._elements.actions));
      const o = this._register(this._instantiationService.createChild(new EW([Dr, this._contextKeyService])));
      this._register(o.createInstance(Q1t, this._elements.actions, Nt.MultiDiffEditorFileToolbar, {
        actionRunner: this._register(new Lea(() => this._viewModel.get()?.modifiedUri)),
        menuOptions: {
          shouldForwardArgs: !0
        },
        toolbarOptions: {
          primaryGroup: a => a.startsWith("navigation")
        },
        actionViewItemProvider: (a, l) => vRe(o, a, l)
      }));
    }
    setScrollLeft(t) {
      this._modifiedContentWidth.get() - this._modifiedWidth.get() > this._originalContentWidth.get() - this._originalWidth.get() ? this.editor.getModifiedEditor().setScrollLeft(t) : this.editor.getOriginalEditor().setScrollLeft(t);
    }
    setData(t) {
      this._data = t;
      function e(i) {
        return {
          ...i,
          scrollBeyondLastLine: !1,
          hideUnchangedRegions: {
            enabled: !0
          },
          scrollbar: {
            vertical: "hidden",
            horizontal: "hidden",
            handleMouseWheel: !1,
            useShadows: !1
          },
          renderOverviewRuler: !1,
          fixedOverflowWidgets: !0,
          overviewRulerBorder: !1
        };
      }
      if (!t) {
        zoi(i => {
          this._viewModel.set(void 0, i), this.editor.setDiffModel(null, i), this._dataStore.clear();
        });
        return;
      }
      const n = t.viewModel.documentDiffItem;
      if (zoi(i => {
        this._resourceLabel?.setUri(t.viewModel.modifiedUri ?? t.viewModel.originalUri, {
          strikethrough: t.viewModel.modifiedUri === void 0
        });
        let r = !1,
          s = !1,
          o = !1,
          a = "";
        t.viewModel.modifiedUri && t.viewModel.originalUri && t.viewModel.modifiedUri.path !== t.viewModel.originalUri.path ? (a = "R", r = !0) : t.viewModel.modifiedUri ? t.viewModel.originalUri || (a = "A", o = !0) : (a = "D", s = !0), this._elements.status.classList.toggle("renamed", r), this._elements.status.classList.toggle("deleted", s), this._elements.status.classList.toggle("added", o), this._elements.status.innerText = a, this._resourceLabel2?.setUri(r ? t.viewModel.originalUri : void 0, {
          strikethrough: !0
        }), this._dataStore.clear(), this._viewModel.set(t.viewModel, i), this.editor.setDiffModel(t.viewModel.diffEditorViewModelRef, i), this.editor.updateOptions(e(n.options ?? {}));
      }), n.onOptionsDidChange && this._dataStore.add(n.onOptionsDidChange(() => {
        this.editor.updateOptions(e(n.options ?? {}));
      })), t.viewModel.isAlive.recomputeInitiallyAndOnChange(this._dataStore, i => {
        i || this.setData(void 0);
      }), t.viewModel.documentDiffItem.contextKeys) for (const [i, r] of Object.entries(t.viewModel.documentDiffItem.contextKeys)) this._contextKeyService.createKey(i, r);
    }
    render(t, e, n, i) {
      this._elements.root.style.visibility = "visible", this._elements.root.style.top = `${t.start}px`, this._elements.root.style.height = `${t.length}px`, this._elements.root.style.width = `${e}px`, this._elements.root.style.position = "absolute";
      const r = t.length - this._headerHeight,
        s = Math.max(0, Math.min(i.start - t.start, r));
      this._elements.header.style.transform = `translateY(${s}px)`, zoi(o => {
        this.editor.layout({
          width: e - 16 - 2,
          height: t.length - this._outerEditorHeight
        });
      });
      try {
        this._isSettingScrollTop = !0, this._lastScrollTop = n, this.editor.getOriginalEditor().setScrollTop(n);
      } finally {
        this._isSettingScrollTop = !1;
      }
      this._elements.header.classList.toggle("shadow", s > 0 || n > 0), this._elements.header.classList.toggle("collapsed", s === r);
    }
    hide() {
      this._elements.root.style.top = "-100000px", this._elements.root.style.visibility = "hidden";
    }
  };
RQs = Ae([F(3, _n), F(4, Dr)], RQs), E(), qn(), aB(), ho(), p4(), bi(), Ve(), Qc(), Xte(), Lt(), Vi(), kt(), IW(), $3(), wy(), hf(), y0e(), E();
var w1I = class {
    constructor(t) {
      this._create = t, this._unused = new Set(), this._used = new Set(), this._itemData = new Map();
    }
    getUnusedObj(t) {
      let e;
      if (this._unused.size === 0) e = this._create(t), this._itemData.set(e, t);else {
        const i = [...this._unused.values()];
        e = i.find(r => this._itemData.get(r).getId() === t.getId()) ?? i[0], this._unused.delete(e), this._itemData.set(e, t), e.setData(t);
      }
      this._used.add(e);
      const n = () => {
        this._used.delete(e), this._unused.size > 5 ? e.dispose() : this._unused.add(e);
      };
      return {
        object: e,
        dispose: n,
        [Symbol.dispose]: n
      };
    }
    dispose() {
      for (const t of this._used) t.dispose();
      for (const t of this._unused) t.dispose();
      this._used.clear(), this._unused.clear();
    }
  },
  zXc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._element = t, this._dimension = e, this._viewModel = n, this._workbenchUIElementFactory = i, this._parentContextKeyService = r, this._parentInstantiationService = s, this._scrollableElements = wv("div.scrollContent", [wv("div@content", {
        style: {
          overflow: "hidden"
        }
      }), wv("div.monaco-editor@overflowWidgetsDomNode", {})]), this._scrollable = this._register(new S6e({
        forceIntegerValues: !1,
        scheduleAtNextAnimationFrame: l => sT(Qr(this._element), l),
        smoothScrollDuration: 100
      })), this._scrollableElement = this._register(new Vli(this._scrollableElements.root, {
        vertical: oO.Auto,
        horizontal: oO.Auto,
        useShadows: !1
      }, this._scrollable)), this._elements = wv("div.monaco-component.multiDiffEditor", {}, [wv("div", {}, [this._scrollableElement.getDomNode()]), wv("div.placeholder@placeholder", {}, [wv("div")])]), this._sizeObserver = this._register(new BJo(this._element, void 0)), this._objectPool = this._register(new w1I(l => {
        const c = this._instantiationService.createInstance(RQs, this._scrollableElements.content, this._scrollableElements.overflowWidgetsDomNode, this._workbenchUIElementFactory);
        return c.setData(l), c;
      })), this.scrollTop = qv(this, this._scrollableElement.onScroll, () => this._scrollableElement.getScrollPosition().scrollTop), this.scrollLeft = qv(this, this._scrollableElement.onScroll, () => this._scrollableElement.getScrollPosition().scrollLeft), this._viewItemsInfo = Jde(this, (l, c) => {
        const u = this._viewModel.read(l);
        if (!u) return {
          items: [],
          getItem: f => {
            throw new Ph();
          }
        };
        const d = u.items.read(l),
          h = new Map();
        return {
          items: d.map(f => {
            const g = c.add(new T1I(f, this._objectPool, this.scrollLeft, b => {
                this._scrollableElement.setScrollPosition({
                  scrollTop: this._scrollableElement.getScrollPosition().scrollTop + b
                });
              })),
              _ = this._lastDocStates?.[g.getKey()];
            return _ && vf(b => {
              g.setViewState(_, b);
            }), h.set(f, g), g;
          }),
          getItem: f => h.get(f)
        };
      }), this._viewItems = this._viewItemsInfo.map(this, l => l.items), this._spaceBetweenPx = 0, this._totalHeight = this._viewItems.map(this, (l, c) => l.reduce((u, d) => u + d.contentHeight.read(c) + this._spaceBetweenPx, 0)), this.activeControl = ea(this, l => {
        const c = this._viewModel.read(l)?.activeDiffItem.read(l);
        return c ? this._viewItemsInfo.read(l).getItem(c).template.read(l)?.editor : void 0;
      }), this._contextKeyService = this._register(this._parentContextKeyService.createScoped(this._element)), this._instantiationService = this._register(this._parentInstantiationService.createChild(new EW([Dr, this._contextKeyService]))), this._lastDocStates = {}, this._register(BI((l, c) => {
        const u = this._viewModel.read(l);
        if (u && u.contextKeys) for (const [d, h] of Object.entries(u.contextKeys)) {
          const p = this._contextKeyService.createKey(d, void 0);
          p.set(h), c.add(On(() => p.reset()));
        }
      }));
      const o = this._parentContextKeyService.createKey(ui.multiDiffEditorAllCollapsed.key, !1);
      this._register(eh(l => {
        const c = this._viewModel.read(l);
        if (c) {
          const u = c.items.read(l).every(d => d.collapsed.read(l));
          o.set(u);
        }
      })), this._register(eh(l => {
        const c = this._dimension.read(l);
        this._sizeObserver.observe(c);
      }));
      const a = ea(l => {
        if (this._viewItems.read(l).length > 0) return;
        const u = this._viewModel.read(l);
        return !u || u.isLoading.read(l) ? "" : D(267, null);
      });
      this._register(eh(l => {
        const c = a.read(l);
        this._elements.placeholder.innerText = c ?? "", this._elements.placeholder.classList.toggle("visible", !!c);
      })), this._scrollableElements.content.style.position = "relative", this._register(eh(l => {
        const c = this._sizeObserver.height.read(l);
        this._scrollableElements.root.style.height = `${c}px`;
        const u = this._totalHeight.read(l);
        this._scrollableElements.content.style.height = `${u}px`;
        const d = this._sizeObserver.width.read(l);
        let h = d;
        const p = this._viewItems.read(l),
          f = RPo(p, x6(g => g.maxScroll.read(l).maxScroll, Ij));
        if (f) {
          const g = f.maxScroll.read(l);
          h = d + g.maxScroll;
        }
        this._scrollableElement.setScrollDimensions({
          width: d,
          height: c,
          scrollHeight: u,
          scrollWidth: h
        });
      })), t.replaceChildren(this._elements.root), this._register(On(() => {
        t.replaceChildren();
      })), this._register(this._register(eh(l => {
        zoi(c => {
          this.render(l);
        });
      })));
    }
    setScrollState(t) {
      this._scrollableElement.setScrollPosition({
        scrollLeft: t.left,
        scrollTop: t.top
      });
    }
    reveal(t, e) {
      const n = this._viewItems.get(),
        i = n.findIndex(l => l.viewModel.originalUri?.toString() === t.original?.toString() && l.viewModel.modifiedUri?.toString() === t.modified?.toString());
      if (i === -1) throw new Ph("Resource not found in diff editor");
      const r = n[i];
      this._viewModel.get().activeDiffItem.setCache(r.viewModel, void 0);
      let s = 0;
      for (let l = 0; l < i; l++) s += n[l].contentHeight.get() + this._spaceBetweenPx;
      this._scrollableElement.setScrollPosition({
        scrollTop: s
      });
      const o = r.template.get()?.editor,
        a = "original" in t ? o?.getOriginalEditor() : o?.getModifiedEditor();
      a && e?.range && (a.revealRangeInCenter(e.range), C1I(a, e.range));
    }
    getViewState() {
      return {
        scrollState: {
          top: this.scrollTop.get(),
          left: this.scrollLeft.get()
        },
        docStates: Object.fromEntries(this._viewItems.get().map(t => [t.getKey(), t.getViewState()]))
      };
    }
    setViewState(t) {
      this.setScrollState(t.scrollState), this._lastDocStates = t.docStates, vf(e => {
        if (t.docStates) for (const n of this._viewItems.get()) {
          const i = t.docStates[n.getKey()];
          i && n.setViewState(i, e);
        }
      });
    }
    findDocumentDiffItem(t) {
      return this._viewItems.get().find(n => n.viewModel.diffEditorViewModel.model.modified.uri.toString() === t.toString() || n.viewModel.diffEditorViewModel.model.original.uri.toString() === t.toString())?.viewModel.documentDiffItem;
    }
    tryGetCodeEditor(t) {
      const e = this._viewItems.get().find(i => i.viewModel.diffEditorViewModel.model.modified.uri.toString() === t.toString() || i.viewModel.diffEditorViewModel.model.original.uri.toString() === t.toString()),
        n = e?.template.get()?.editor;
      if (n) return e.viewModel.diffEditorViewModel.model.modified.uri.toString() === t.toString() ? {
        diffEditor: n,
        editor: n.getModifiedEditor()
      } : {
        diffEditor: n,
        editor: n.getOriginalEditor()
      };
    }
    render(t) {
      const e = this.scrollTop.read(t);
      let n = 0,
        i = 0,
        r = 0;
      const s = this._sizeObserver.height.read(t),
        o = km.ofStartAndLength(e, s),
        a = this._sizeObserver.width.read(t);
      for (const l of this._viewItems.read(t)) {
        const c = l.contentHeight.read(t),
          u = Math.min(c, s),
          d = km.ofStartAndLength(i, u),
          h = km.ofStartAndLength(r, c);
        if (h.isBefore(o)) n -= c - u, l.hide();else if (h.isAfter(o)) l.hide();else {
          const p = Math.max(0, Math.min(o.start - h.start, c - u));
          n -= p;
          const f = km.ofStartAndLength(e + n, s);
          l.render(d, p, a, f);
        }
        i += u + this._spaceBetweenPx, r += c + this._spaceBetweenPx;
      }
      this._scrollableElements.content.style.transform = `translateY(${-(e + n)}px)`;
    }
  };
zXc = Ae([F(4, Dr), F(5, _n)], zXc);
function C1I(t, e) {
  const n = t.getModel(),
    i = t.createDecorationsCollection([{
      range: e,
      options: {
        description: "symbol-navigate-action-highlight",
        className: "symbolHighlight"
      }
    }]);
  setTimeout(() => {
    t.getModel() === n && i.clear();
  }, 350);
}
var T1I = class extends at {
    constructor(t, e, n, i) {
      super(), this.viewModel = t, this._objectPool = e, this._scrollLeft = n, this._deltaScrollVertical = i, this._templateRef = this._register(Voi(this, void 0)), this.contentHeight = ea(this, r => this._templateRef.read(r)?.object.contentHeight?.read(r) ?? this.viewModel.lastTemplateData.read(r).contentHeight), this.maxScroll = ea(this, r => this._templateRef.read(r)?.object.maxScroll.read(r) ?? {
        maxScroll: 0,
        scrollWidth: 0
      }), this.template = ea(this, r => this._templateRef.read(r)?.object), this._isHidden = Sc(this, !1), this._isFocused = ea(this, r => this.template.read(r)?.isFocused.read(r) ?? !1), this.viewModel.setIsFocused(this._isFocused, void 0), this._register(eh(r => {
        const s = this._scrollLeft.read(r);
        this._templateRef.read(r)?.object.setScrollLeft(s);
      })), this._register(eh(r => {
        const s = this._templateRef.read(r);
        !s || !this._isHidden.read(r) || s.object.isFocused.read(r) || this._clear();
      }));
    }
    dispose() {
      this._clear(), super.dispose();
    }
    toString() {
      return `VirtualViewItem(${this.viewModel.documentDiffItem.modified?.uri.toString()})`;
    }
    getKey() {
      return this.viewModel.getKey();
    }
    getViewState() {
      return vf(t => {
        this._updateTemplateData(t);
      }), {
        collapsed: this.viewModel.collapsed.get(),
        selections: this.viewModel.lastTemplateData.get().selections
      };
    }
    setViewState(t, e) {
      this.viewModel.collapsed.set(t.collapsed, e), this._updateTemplateData(e);
      const n = this.viewModel.lastTemplateData.get(),
        i = t.selections?.map(_u.liftSelection);
      this.viewModel.lastTemplateData.set({
        ...n,
        selections: i
      }, e);
      const r = this._templateRef.get();
      r && i && r.object.editor.setSelections(i);
    }
    _updateTemplateData(t) {
      const e = this._templateRef.get();
      e && this.viewModel.lastTemplateData.set({
        contentHeight: e.object.contentHeight.get(),
        selections: e.object.editor.getSelections() ?? void 0
      }, t);
    }
    _clear() {
      const t = this._templateRef.get();
      t && vf(e => {
        this._updateTemplateData(e), t.object.hide(), this._templateRef.set(void 0, e);
      });
    }
    hide() {
      this._isHidden.set(!0, void 0);
    }
    render(t, e, n, i) {
      this._isHidden.set(!1, void 0);
      let r = this._templateRef.get();
      if (!r) {
        r = this._objectPool.getUnusedObj(new k1I(this.viewModel, this._deltaScrollVertical)), this._templateRef.set(r, void 0);
        const s = this.viewModel.lastTemplateData.get().selections;
        s && r.object.editor.setSelections(s);
      }
      r.object.render(t, n, e, i);
    }
  },
  VXc = class extends at {
    constructor(t, e, n) {
      super(), this._element = t, this._workbenchUIElementFactory = e, this._instantiationService = n, this._dimension = Sc(this, void 0), this._viewModel = Sc(this, void 0), this._widgetImpl = Jde(this, (i, r) => (g0e(RQs, i), r.add(this._instantiationService.createInstance(g0e(zXc, i), this._element, this._dimension, this._viewModel, this._workbenchUIElementFactory)))), this._activeControl = ea(this, i => this._widgetImpl.read(i).activeControl.read(i)), this.onDidChangeActiveControl = sn.fromObservableLight(this._activeControl), this._register(Rve(this._widgetImpl));
    }
    reveal(t, e) {
      this._widgetImpl.get().reveal(t, e);
    }
    createViewModel(t) {
      return new Zfb(t, this._instantiationService);
    }
    setViewModel(t) {
      this._viewModel.set(t, void 0);
    }
    layout(t) {
      this._dimension.set(t, void 0);
    }
    getActiveControl() {
      return this._activeControl.get();
    }
    getViewState() {
      return this._widgetImpl.get().getViewState();
    }
    setViewState(t) {
      this._widgetImpl.get().setViewState(t);
    }
    tryGetCodeEditor(t) {
      return this._widgetImpl.get().tryGetCodeEditor(t);
    }
    findDocumentDiffItem(t) {
      return this._widgetImpl.get().findDocumentDiffItem(t);
    }
  };
VXc = Ae([F(2, _n)], VXc), mT(), kt(), er(), jl(), BXt(), RXt(), Nd(), $o(), Js(), sb();
var mIe = class extends AVe {
  constructor(t, e, n, i, r, s, o, a) {
    super(mIe.ID, t, "multiDiffEditor", e, i, o, n, r, s), this.editorProgressService = a, this._multiDiffEditorWidget = void 0;
  }
  get viewModel() {
    return this._viewModel;
  }
  createEditor(t) {
    this._multiDiffEditorWidget = this._register(this.instantiationService.createInstance(VXc, t, this.instantiationService.createInstance(KXc))), this._register(this._multiDiffEditorWidget.onDidChangeActiveControl(() => {
      this._onDidChangeControl.fire();
    }));
  }
  async setInput(t, e, n, i) {
    if (await super.setInput(t, e, n, i), t.isDisposed() || i.isCancellationRequested) return;
    try {
      this._viewModel = await t.getViewModel();
    } catch (s) {
      if (Ra(s) || t.isDisposed()) return;
      throw s;
    }
    if (t.isDisposed() || i.isCancellationRequested) return;
    this._multiDiffEditorWidget.setViewModel(this._viewModel);
    const r = this.loadEditorViewState(t, n);
    r && this._multiDiffEditorWidget.setViewState(r), this._applyOptions(e);
  }
  setOptions(t) {
    this._applyOptions(t);
  }
  _applyOptions(t) {
    const e = t?.viewState;
    !e || !e.revealData || this._multiDiffEditorWidget?.reveal(e.revealData.resource, {
      range: e.revealData.range ? zt.lift(e.revealData.range) : void 0,
      highlight: !0
    });
  }
  async clearInput() {
    await super.clearInput(), this._multiDiffEditorWidget.setViewModel(void 0);
  }
  layout(t) {
    this._multiDiffEditorWidget.layout(t);
  }
  getControl() {
    return this._multiDiffEditorWidget.getActiveControl();
  }
  focus() {
    super.focus(), this._multiDiffEditorWidget?.getActiveControl()?.focus();
  }
  hasFocus() {
    return this._multiDiffEditorWidget?.getActiveControl()?.hasTextFocus() || super.hasFocus();
  }
  computeEditorViewState(t) {
    return this._multiDiffEditorWidget.getViewState();
  }
  tracksEditorViewState(t) {
    return t instanceof uQ;
  }
  toEditorViewStateResource(t) {
    return t.resource;
  }
  tryGetCodeEditor(t) {
    return this._multiDiffEditorWidget.tryGetCodeEditor(t);
  }
  findDocumentDiffItem(t) {
    const e = this._multiDiffEditorWidget.findDocumentDiffItem(t);
    return e ? e.multiDiffEditorItem : void 0;
  }
  async showWhile(t) {
    return this.editorProgressService.showWhile(t);
  }
};
mIe.ID = "multiDiffEditor", mIe = Ae([F(1, _n), F(2, Ul), F(3, yi), F(4, mr), F(5, wa), F(6, ew), F(7, Jte)], mIe);
var KXc = class {
  constructor(t) {
    this._instantiationService = t;
  }
  createResourceLabel(t) {
    const e = this._instantiationService.createInstance(wDi, t, {});
    return {
      setUri(n, i = {}) {
        n ? e.element.setFile(n, {
          strikethrough: i.strikethrough
        }) : e.element.clear();
      },
      dispose() {
        e.dispose();
      }
    };
  }
};
KXc = Ae([F(0, _n)], KXc), E(), vs(), Lt(), ss(), Vi(), g2(), fDi(), Nd(), $o(), ug();
var E1I = class extends ln {
    constructor() {
      super({
        id: "multiDiffEditor.goToFile",
        title: xt(7854, "Open File"),
        icon: yt.goToFile,
        precondition: X4.isEqualTo(mIe.ID),
        menu: {
          when: X4.isEqualTo(mIe.ID),
          id: Nt.MultiDiffEditorFileToolbar,
          order: 22,
          group: "navigation"
        }
      });
    }
    async run(t, ...e) {
      const n = e[0],
        i = t.get(mr),
        r = i.activeEditorPane;
      let s;
      if (!(r instanceof mIe)) return;
      const o = r.tryGetCodeEditor(n);
      o && (s = o.editor.getSelections() ?? void 0);
      let a = n;
      const l = r.findDocumentDiffItem(n);
      l && l.goToFileUri && (a = l.goToFileUri), await i.openEditor({
        resource: a,
        options: {
          selection: s?.[0],
          selectionRevealType: 1
        }
      });
    }
  },
  I1I = class extends ln {
    constructor() {
      super({
        id: "multiDiffEditor.collapseAll",
        title: xt(7855, "Collapse All Diffs"),
        icon: yt.collapseAll,
        precondition: ft.and(ft.equals("activeEditor", mIe.ID), ft.not("multiDiffEditorAllCollapsed")),
        menu: {
          when: ft.and(ft.equals("activeEditor", mIe.ID), ft.not("multiDiffEditorAllCollapsed")),
          id: Nt.EditorTitle,
          group: "navigation",
          order: 100
        },
        f1: !0
      });
    }
    async run(t, ...e) {
      const i = l7(e, t.get(mr), t.get(wa), t.get(pp)).groupedEditors[0];
      if (!i) return;
      const r = i.editors[0];
      r instanceof uQ && (await r.getViewModel()).collapseAll();
    }
  },
  x1I = class extends ln {
    constructor() {
      super({
        id: "multiDiffEditor.expandAll",
        title: xt(7856, "Expand All Diffs"),
        icon: yt.expandAll,
        precondition: ft.and(ft.equals("activeEditor", mIe.ID), ft.has("multiDiffEditorAllCollapsed")),
        menu: {
          when: ft.and(ft.equals("activeEditor", mIe.ID), ft.has("multiDiffEditorAllCollapsed")),
          id: Nt.EditorTitle,
          group: "navigation",
          order: 100
        },
        f1: !0
      });
    }
    async run(t, ...e) {
      const i = l7(e, t.get(mr), t.get(wa), t.get(pp)).groupedEditors[0];
      if (!i) return;
      const r = i.editors[0];
      r instanceof uQ && (await r.getViewModel()).expandAll();
    }
  };
w3i(), Un(), E(), Ve(), Qc(), Sn(), Lt(), ss(), kt(), $o(), gL(), w3i();
var mmt = class {
  constructor(t, e) {
    this._scmService = t, this._activityService = e;
  }
  static getMultiDiffSourceUri(t, e) {
    return st.from({
      scheme: mmt._scheme,
      query: JSON.stringify({
        repositoryUri: t,
        groupId: e
      })
    });
  }
  static parseUri(t) {
    if (t.scheme !== mmt._scheme) return;
    let e;
    try {
      e = JSON.parse(t.query);
    } catch {
      return;
    }
    if (typeof e != "object" || e === null) return;
    const {
      repositoryUri: n,
      groupId: i
    } = e;
    if (!(typeof n != "string" || typeof i != "string")) return {
      repositoryUri: st.parse(n),
      groupId: i
    };
  }
  canHandleUri(t) {
    return mmt.parseUri(t) !== void 0;
  }
  async resolveDiffSource(t) {
    const {
        repositoryUri: e,
        groupId: n
      } = mmt.parseUri(t),
      i = await Myt(qv(this, this._scmService.onDidAddRepository, () => [...this._scmService.repositories].find(a => a.provider.rootUri?.toString() === e.toString()))),
      r = await Myt(qv(this, i.provider.onDidChangeResourceGroups, () => i.provider.groups.find(a => a.id === n))),
      o = qv(this._activityService.onDidChangeActivity, () => [...this._activityService.getViewContainerActivities("workbench.view.scm")]).map(a => !a.some(l => l.badge instanceof Bqi));
    return await Myt(o, a => a), new A1I(r, i);
  }
};
mmt._scheme = "scm-multi-diff-source", mmt = Ae([F(0, OC), F(1, Ere)], mmt);
var A1I = class {
    constructor(t, e) {
      this._group = t, this._repository = e, this._resources = qv(this._group.onDidChangeResources, () => this._group.resources.map(n => new BDn(n.multiDiffEditorOriginalUri, n.multiDiffEditorModifiedUri, n.sourceUri))), this.resources = new Nvn(this._resources), this.contextKeys = {
        scmResourceGroup: this._group.id,
        scmProvider: this._repository.provider.contextValue
      };
    }
  },
  cXi = class extends at {
    constructor(t, e) {
      super(), this._register(e.registerResolver(t.createInstance(mmt)));
    }
  };
cXi.ID = "workbench.contrib.scmMultiDiffSourceResolver", cXi = Ae([F(0, _n), F(1, k3i)], cXi);
var R1I = class Vfy extends ln {
  static async openMultiFileDiffEditor(e, n, i, r, s) {
    if (!i) return;
    const o = mmt.getMultiDiffSourceUri(i.toString(), r);
    return await e.openEditor({
      label: n,
      multiDiffSource: o,
      options: s
    });
  }
  constructor() {
    super({
      id: "_workbench.openScmMultiDiffEditor",
      title: xt(7862, "Open Changes"),
      f1: !1
    });
  }
  async run(e, n) {
    const i = e.get(mr);
    await Vfy.openMultiFileDiffEditor(i, n.title, st.revive(n.repositoryUri), n.resourceGroupId);
  }
};
Ht(E1I), Ht(I1I), Ht(x1I), Ui.as(_p.Configuration).registerConfiguration({
  properties: {
    "multiDiffEditor.experimental.enabled": {
      type: "boolean",
      default: !0,
      description: "Enable experimental multi diff editor."
    }
  }
}), Cn(k3i, Uag, 1), Wo(hzi.ID, hzi, Ho.BlockStartup), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(mIe, mIe.ID, D(7858, null)), [new qp(uQ)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(uQ.ID, S0E), Ht(R1I), Wo(cXi.ID, cXi, Ho.BlockStartup), E(), sp(), Lt(), ss(), ds(), Xi(), Gs();
var P1I = class extends ln {
  constructor() {
    super({
      id: "runCommands",
      title: xt(5086, "Run Commands"),
      f1: !1,
      metadata: {
        description: D(5082, null),
        args: [{
          name: "args",
          schema: {
            type: "object",
            required: ["commands"],
            properties: {
              commands: {
                type: "array",
                description: D(5083, null),
                items: {
                  anyOf: [{
                    $ref: "vscode://schemas/keybindings#/definitions/commandNames"
                  }, {
                    type: "string"
                  }, {
                    type: "object",
                    required: ["command"],
                    properties: {
                      command: {
                        anyOf: [{
                          $ref: "vscode://schemas/keybindings#/definitions/commandNames"
                        }, {
                          type: "string"
                        }]
                      }
                    },
                    $ref: "vscode://schemas/keybindings#/definitions/commandsSchemas"
                  }]
                }
              }
            }
          }
        }]
      }
    });
  }
  async run(t, e) {
    const n = t.get($r);
    if (!this._isCommandArgs(e)) {
      n.error(D(5084, null));
      return;
    }
    if (e.commands.length === 0) {
      n.warn(D(5085, null));
      return;
    }
    const i = t.get(sr),
      r = t.get(Ni);
    let s = 0;
    try {
      for (; s < e.commands.length; ++s) {
        const o = e.commands[s];
        r.debug(`runCommands: executing ${s}-th command: ${Kai(o)}`), await this._runCommand(i, o), r.debug(`runCommands: executed ${s}-th command`);
      }
    } catch (o) {
      r.debug(`runCommands: executing ${s}-th command resulted in an error: ${o instanceof Error ? o.message : Kai(o)}`), n.error(o);
    }
  }
  _isCommandArgs(t) {
    if (!t || typeof t != "object" || !("commands" in t) || !Array.isArray(t.commands)) return !1;
    for (const e of t.commands) if (typeof e != "string" && !(typeof e == "object" && typeof e.command == "string")) return !1;
    return !0;
  }
  _runCommand(t, e) {
    let n, i;
    return typeof e == "string" ? n = e : (n = e.command, i = e.args), i === void 0 ? t.executeCommand(n) : Array.isArray(i) ? t.executeCommand(n, ...i) : t.executeCommand(n, i);
  }
};
Ht(P1I), E(), Sn(), Lt(), ss(), ds(), Gu(), To(), EPe(), sa(), E(), Ve(), kc(), _le();
var uXi = class extends at {
  constructor(t, e) {
    super(), e.options?.resolveExternalUri && this._register(t.registerExternalUriResolver({
      resolveExternalUri: async n => ({
        resolved: await e.options.resolveExternalUri(n),
        dispose: () => {}
      })
    }));
  }
};
uXi.ID = "workbench.contrib.externalUriResolver", uXi = Ae([F(0, oc), F(1, wX)], uXi), ARi(), E(), qt(), PM(), fs(), er(), za(), ARi(), Eo(), kt();
var M1I = "trustedDomains",
  D1I = {
    type: R6.File,
    ctime: Date.now(),
    mtime: Date.now(),
    size: 0
  },
  FNb = `// Links matching one or more entries in the list below can be opened without link protection.
// The following examples show what entries can look like:
// - "https://microsoft.com": Matches this specific domain using https
// - "https://microsoft.com:8080": Matches this specific domain on this port using https
// - "https://microsoft.com:*": Matches this specific domain on any port using https
// - "https://microsoft.com/foo": Matches https://microsoft.com/foo and https://microsoft.com/foo/bar,
//   but not https://microsoft.com/foobar or https://microsoft.com/bar
// - "https://*.microsoft.com": Match all domains ending in "microsoft.com" using https
// - "microsoft.com": Match this specific domain using either http or https
// - "*.microsoft.com": Match all domains ending in "microsoft.com" using either http or https
// - "http://192.168.0.1: Matches this specific IP using http
// - "http://192.168.0.*: Matches all IP's with this prefix using http
// - "*": Match all domains using either http or https
//
`,
  BNb = `//
// You can use the "Manage Trusted Domains" command to open this file.
// Save this file to apply the trusted domains rules.
`,
  N1I = `[
	// "https://microsoft.com"
]`;
function L1I(t, e, n) {
  let i = FNb;
  return t.length > 0 ? (i += `// By default, VS Code trusts "localhost" as well as the following domains:
`, t.forEach(r => {
    i += `// - "${r}"
`;
  })) : i += `// By default, VS Code trusts "localhost".
`, i += BNb, i += n ? `
// Currently configuring trust for ${n}
` : "", e.length === 0 ? i += N1I : i += JSON.stringify(e, null, 2), i;
}