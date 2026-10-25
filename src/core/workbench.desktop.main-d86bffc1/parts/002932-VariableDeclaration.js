var yek = class {
    constructor(e, t) {
      this.viewModel = e, this.deltaScrollVertical = t;
    }
    getId() {
      return this.viewModel;
    }
  },
  zTr = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._container = e, this._overflowWidgetsDomNode = t, this._workbenchUIElementFactory = n, this._instantiationService = i, this._viewModel = Qo(this, void 0), this._collapsed = Os(this, a => this._viewModel.read(a)?.collapsed.read(a)), this._editorContentHeight = Qo(this, 500), this._modifiedContentWidth = Qo(this, 0), this._modifiedWidth = Qo(this, 0), this._originalContentWidth = Qo(this, 0), this._originalWidth = Qo(this, 0), this._elements = _u("div.multiDiffEntry", [_u("div.header@header", [_u("div.header-content", [_u("div.collapse-button@collapseButton"), _u("div.file-path", [_u("div.title.modified.show-file-icons@primaryPath", []), _u("div.status.deleted@status", ["R"]), _u("div.title.original.show-file-icons@secondaryPath", [])]), _u("div.actions@actions")])]), _u("div.editorParent", [_u("div.editorContainer@editor")])]), this._dataStore = this._register(new We()), this._headerHeight = 40, this._lastScrollTop = -1, this._isSettingScrollTop = !1, this._resourceLabel = this._workbenchUIElementFactory.createResourceLabel ? this._register(this._workbenchUIElementFactory.createResourceLabel(this._elements.primaryPath)) : void 0, this._resourceLabel2 = this._workbenchUIElementFactory.createResourceLabel ? this._register(this._workbenchUIElementFactory.createResourceLabel(this._elements.secondaryPath)) : void 0, this.editor = this._register(this._instantiationService.createInstance(hN, this._elements.editor, {
        overflowWidgetsDomNode: this._overflowWidgetsDomNode,
        ...(this._workbenchUIElementFactory.disableContextMenu ? {
          contextmenu: !1
        } : {})
      }, {
        originalEditor: {
          contributions: []
        },
        modifiedEditor: {
          contributions: this._workbenchUIElementFactory.disableGoToDefinitionInModifiedEditor ? YC.getEditorContributions().filter(a => a.id !== "editor.contrib.gotodefinitionatposition") : YC.getEditorContributions(),
          isMultiDiffEditor: !0
        }
      })), this.isModifedFocused = fR(this.editor.getModifiedEditor()).isFocused, this.isOriginalFocused = fR(this.editor.getOriginalEditor()).isFocused, this.isFocused = Os(this, a => this.isModifedFocused.read(a) || this.isOriginalFocused.read(a)), this._outerEditorHeight = this._headerHeight, this.contentHeight = Os(this, a => (this._collapsed.read(a) ? 0 : this._editorContentHeight.read(a)) + this._outerEditorHeight), this.maxScroll = Os(this, a => {
        const c = this._modifiedContentWidth.read(a) - this._modifiedWidth.read(a),
          l = this._originalContentWidth.read(a) - this._originalWidth.read(a);
        return c > l ? {
          maxScroll: c,
          width: this._modifiedWidth.read(a)
        } : {
          maxScroll: l,
          width: this._originalWidth.read(a)
        };
      });
      const s = new Kx(this._elements.collapseButton, {});
      this._register(Kc(a => {
        s.element.className = "", s.icon = this._collapsed.read(a) ? Oe.chevronRight : Oe.chevronDown;
      })), this._register(s.onDidClick(() => {
        this._viewModel.get()?.collapsed.set(!this._collapsed.get(), void 0);
      })), this._register(Kc(a => {
        this._elements.editor.style.display = this._collapsed.read(a) ? "none" : "block";
      })), this._register(this.editor.getModifiedEditor().onDidLayoutChange(a => {
        const c = this.editor.getModifiedEditor().getLayoutInfo().contentWidth;
        this._modifiedWidth.set(c, void 0);
      })), this._register(this.editor.getOriginalEditor().onDidLayoutChange(a => {
        const c = this.editor.getOriginalEditor().getLayoutInfo().contentWidth;
        this._originalWidth.set(c, void 0);
      })), this._register(this.editor.onDidContentSizeChange(a => {
        B_n(c => {
          this._editorContentHeight.set(a.contentHeight, c), this._modifiedContentWidth.set(this.editor.getModifiedEditor().getContentWidth(), c), this._originalContentWidth.set(this.editor.getOriginalEditor().getContentWidth(), c);
        });
      })), this._register(this.editor.getOriginalEditor().onDidScrollChange(a => {
        if (this._isSettingScrollTop || !a.scrollTopChanged || !this._data) return;
        const c = a.scrollTop - this._lastScrollTop;
        this._data.deltaScrollVertical(c);
      })), this._register(Kc(a => {
        const c = this._viewModel.read(a)?.isActive.read(a);
        this._elements.root.classList.toggle("active", c);
      })), this._container.appendChild(this._elements.root), this._contextKeyService = this._register(r.createScoped(this._elements.actions));
      const o = this._register(this._instantiationService.createChild(new wy([Tn, this._contextKeyService])));
      this._register(o.createInstance(UV, this._elements.actions, Le.MultiDiffEditorFileToolbar, {
        actionRunner: this._register(new lhs(() => this._viewModel.get()?.modifiedUri)),
        menuOptions: {
          shouldForwardArgs: !0
        },
        toolbarOptions: {
          primaryGroup: a => a.startsWith("navigation")
        },
        actionViewItemProvider: (a, c) => ED(o, a, c)
      }));
    }
    setScrollLeft(e) {
      this._modifiedContentWidth.get() - this._modifiedWidth.get() > this._originalContentWidth.get() - this._originalWidth.get() ? this.editor.getModifiedEditor().setScrollLeft(e) : this.editor.getOriginalEditor().setScrollLeft(e);
    }
    setData(e) {
      this._data = e;
      function t(i) {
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
      if (!e) {
        B_n(i => {
          this._viewModel.set(void 0, i), this.editor.setDiffModel(null, i), this._dataStore.clear();
        });
        return;
      }
      const n = e.viewModel.documentDiffItem;
      if (B_n(i => {
        this._resourceLabel?.setUri(e.viewModel.modifiedUri ?? e.viewModel.originalUri, {
          strikethrough: e.viewModel.modifiedUri === void 0
        });
        let r = !1,
          s = !1,
          o = !1,
          a = "";
        e.viewModel.modifiedUri && e.viewModel.originalUri && e.viewModel.modifiedUri.path !== e.viewModel.originalUri.path ? (a = "R", r = !0) : e.viewModel.modifiedUri ? e.viewModel.originalUri || (a = "A", o = !0) : (a = "D", s = !0), this._elements.status.classList.toggle("renamed", r), this._elements.status.classList.toggle("deleted", s), this._elements.status.classList.toggle("added", o), this._elements.status.innerText = a, this._resourceLabel2?.setUri(r ? e.viewModel.originalUri : void 0, {
          strikethrough: !0
        }), this._dataStore.clear(), this._viewModel.set(e.viewModel, i), this.editor.setDiffModel(e.viewModel.diffEditorViewModelRef, i), this.editor.updateOptions(t(n.options ?? {}));
      }), n.onOptionsDidChange && this._dataStore.add(n.onOptionsDidChange(() => {
        this.editor.updateOptions(t(n.options ?? {}));
      })), e.viewModel.isAlive.recomputeInitiallyAndOnChange(this._dataStore, i => {
        i || this.setData(void 0);
      }), e.viewModel.documentDiffItem.contextKeys) for (const [i, r] of Object.entries(e.viewModel.documentDiffItem.contextKeys)) this._contextKeyService.createKey(i, r);
    }
    render(e, t, n, i) {
      this._elements.root.style.visibility = "visible", this._elements.root.style.top = `${e.start}px`, this._elements.root.style.height = `${e.length}px`, this._elements.root.style.width = `${t}px`, this._elements.root.style.position = "absolute";
      const r = e.length - this._headerHeight,
        s = Math.max(0, Math.min(i.start - e.start, r));
      this._elements.header.style.transform = `translateY(${s}px)`, B_n(o => {
        this.editor.layout({
          width: t - 16 - 2,
          height: e.length - this._outerEditorHeight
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
zTr = re([C(3, wt), C(4, Tn)], zTr), I(), Jt(), kx(), br(), HT(), ii(), we(), Ya(), A5(), ut(), dn(), nt(), XC(), uR(), vf(), wd(), Rue(), I();
var Sek = class {
    constructor(e) {
      this._create = e, this._unused = new Set(), this._used = new Set(), this._itemData = new Map();
    }
    getUnusedObj(e) {
      let t;
      if (this._unused.size === 0) t = this._create(e), this._itemData.set(t, e);else {
        const i = [...this._unused.values()];
        t = i.find(r => this._itemData.get(r).getId() === e.getId()) ?? i[0], this._unused.delete(t), this._itemData.set(t, e), t.setData(e);
      }
      this._used.add(t);
      const n = () => {
        this._used.delete(t), this._unused.size > 5 ? t.dispose() : this._unused.add(t);
      };
      return {
        object: t,
        dispose: n,
        [Symbol.dispose]: n
      };
    }
    dispose() {
      for (const e of this._used) e.dispose();
      for (const e of this._unused) e.dispose();
      this._used.clear(), this._unused.clear();
    }
  },
  Gka = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._element = e, this._dimension = t, this._viewModel = n, this._workbenchUIElementFactory = i, this._parentContextKeyService = r, this._parentInstantiationService = s, this._scrollableElements = _u("div.scrollContent", [_u("div@content", {
        style: {
          overflow: "hidden"
        }
      }), _u("div.monaco-editor@overflowWidgetsDomNode", {})]), this._scrollable = this._register(new cve({
        forceIntegerValues: !1,
        scheduleAtNextAnimationFrame: c => E_(Ii(this._element), c),
        smoothScrollDuration: 100
      })), this._scrollableElement = this._register(new a5t(this._scrollableElements.root, {
        vertical: u1.Auto,
        horizontal: u1.Auto,
        useShadows: !1
      }, this._scrollable)), this._elements = _u("div.monaco-component.multiDiffEditor", {}, [_u("div", {}, [this._scrollableElement.getDomNode()]), _u("div.placeholder@placeholder", {}, [_u("div")])]), this._sizeObserver = this._register(new pds(this._element, void 0)), this._objectPool = this._register(new Sek(c => {
        const l = this._instantiationService.createInstance(zTr, this._scrollableElements.content, this._scrollableElements.overflowWidgetsDomNode, this._workbenchUIElementFactory);
        return l.setData(c), l;
      })), this.scrollTop = Yp(this, this._scrollableElement.onScroll, () => this._scrollableElement.getScrollPosition().scrollTop), this.scrollLeft = Yp(this, this._scrollableElement.onScroll, () => this._scrollableElement.getScrollPosition().scrollLeft), this._viewItemsInfo = lee(this, (c, l) => {
        const u = this._viewModel.read(c);
        if (!u) return {
          items: [],
          getItem: f => {
            throw new ld();
          }
        };
        const h = u.items.read(c),
          p = new Map();
        return {
          items: h.map(f => {
            const v = l.add(new wek(f, this._objectPool, this.scrollLeft, y => {
                this._scrollableElement.setScrollPosition({
                  scrollTop: this._scrollableElement.getScrollPosition().scrollTop + y
                });
              })),
              b = this._lastDocStates?.[v.getKey()];
            return b && Gh(y => {
              v.setViewState(b, y);
            }), p.set(f, v), v;
          }),
          getItem: f => p.get(f)
        };
      }), this._viewItems = this._viewItemsInfo.map(this, c => c.items), this._spaceBetweenPx = 0, this._totalHeight = this._viewItems.map(this, (c, l) => c.reduce((u, h) => u + h.contentHeight.read(l) + this._spaceBetweenPx, 0)), this.activeControl = Os(this, c => {
        const l = this._viewModel.read(c)?.activeDiffItem.read(c);
        return l ? this._viewItemsInfo.read(c).getItem(l).template.read(c)?.editor : void 0;
      }), this._contextKeyService = this._register(this._parentContextKeyService.createScoped(this._element)), this._instantiationService = this._register(this._parentInstantiationService.createChild(new wy([Tn, this._contextKeyService]))), this._lastDocStates = {}, this._register(aw((c, l) => {
        const u = this._viewModel.read(c);
        if (u && u.contextKeys) for (const [h, p] of Object.entries(u.contextKeys)) {
          const g = this._contextKeyService.createKey(h, void 0);
          g.set(p), l.add(en(() => g.reset()));
        }
      }));
      const o = this._parentContextKeyService.createKey(mn.multiDiffEditorAllCollapsed.key, !1);
      this._register(Kc(c => {
        const l = this._viewModel.read(c);
        if (l) {
          const u = l.items.read(c).every(h => h.collapsed.read(c));
          o.set(u);
        }
      })), this._register(Kc(c => {
        const l = this._dimension.read(c);
        this._sizeObserver.observe(l);
      }));
      const a = Os(c => {
        if (this._viewItems.read(c).length > 0) return;
        const u = this._viewModel.read(c);
        return !u || u.isLoading.read(c) ? "" : k(267, null);
      });
      this._register(Kc(c => {
        const l = a.read(c);
        this._elements.placeholder.innerText = l ?? "", this._elements.placeholder.classList.toggle("visible", !!l);
      })), this._scrollableElements.content.style.position = "relative", this._register(Kc(c => {
        const l = this._sizeObserver.height.read(c);
        this._scrollableElements.root.style.height = `${l}px`;
        const u = this._totalHeight.read(c);
        this._scrollableElements.content.style.height = `${u}px`;
        const h = this._sizeObserver.width.read(c);
        let p = h;
        const g = this._viewItems.read(c),
          f = Hes(g, OP(v => v.maxScroll.read(c).maxScroll, b5));
        if (f) {
          const v = f.maxScroll.read(c);
          p = h + v.maxScroll;
        }
        this._scrollableElement.setScrollDimensions({
          width: h,
          height: l,
          scrollHeight: u,
          scrollWidth: p
        });
      })), e.replaceChildren(this._elements.root), this._register(en(() => {
        e.replaceChildren();
      })), this._register(this._register(Kc(c => {
        B_n(l => {
          this.render(c);
        });
      })));
    }
    setScrollState(e) {
      this._scrollableElement.setScrollPosition({
        scrollLeft: e.left,
        scrollTop: e.top
      });
    }
    reveal(e, t) {
      const n = this._viewItems.get(),
        i = n.findIndex(c => c.viewModel.originalUri?.toString() === e.original?.toString() && c.viewModel.modifiedUri?.toString() === e.modified?.toString());
      if (i === -1) throw new ld("Resource not found in diff editor");
      const r = n[i];
      this._viewModel.get().activeDiffItem.setCache(r.viewModel, void 0);
      let s = 0;
      for (let c = 0; c < i; c++) s += n[c].contentHeight.get() + this._spaceBetweenPx;
      this._scrollableElement.setScrollPosition({
        scrollTop: s
      });
      const o = r.template.get()?.editor,
        a = "original" in e ? o?.getOriginalEditor() : o?.getModifiedEditor();
      a && t?.range && (a.revealRangeInCenter(t.range), kek(a, t.range));
    }
    getViewState() {
      return {
        scrollState: {
          top: this.scrollTop.get(),
          left: this.scrollLeft.get()
        },
        docStates: Object.fromEntries(this._viewItems.get().map(e => [e.getKey(), e.getViewState()]))
      };
    }
    setViewState(e) {
      this.setScrollState(e.scrollState), this._lastDocStates = e.docStates, Gh(t => {
        if (e.docStates) for (const n of this._viewItems.get()) {
          const i = e.docStates[n.getKey()];
          i && n.setViewState(i, t);
        }
      });
    }
    findDocumentDiffItem(e) {
      return this._viewItems.get().find(n => n.viewModel.diffEditorViewModel.model.modified.uri.toString() === e.toString() || n.viewModel.diffEditorViewModel.model.original.uri.toString() === e.toString())?.viewModel.documentDiffItem;
    }
    tryGetCodeEditor(e) {
      const t = this._viewItems.get().find(i => i.viewModel.diffEditorViewModel.model.modified.uri.toString() === e.toString() || i.viewModel.diffEditorViewModel.model.original.uri.toString() === e.toString()),
        n = t?.template.get()?.editor;
      if (n) return t.viewModel.diffEditorViewModel.model.modified.uri.toString() === e.toString() ? {
        diffEditor: n,
        editor: n.getModifiedEditor()
      } : {
        diffEditor: n,
        editor: n.getOriginalEditor()
      };
    }
    render(e) {
      const t = this.scrollTop.read(e);
      let n = 0,
        i = 0,
        r = 0;
      const s = this._sizeObserver.height.read(e),
        o = Oh.ofStartAndLength(t, s),
        a = this._sizeObserver.width.read(e);
      for (const c of this._viewItems.read(e)) {
        const l = c.contentHeight.read(e),
          u = Math.min(l, s),
          h = Oh.ofStartAndLength(i, u),
          p = Oh.ofStartAndLength(r, l);
        if (p.isBefore(o)) n -= l - u, c.hide();else if (p.isAfter(o)) c.hide();else {
          const g = Math.max(0, Math.min(o.start - p.start, l - u));
          n -= g;
          const f = Oh.ofStartAndLength(t + n, s);
          c.render(h, g, a, f);
        }
        i += u + this._spaceBetweenPx, r += l + this._spaceBetweenPx;
      }
      this._scrollableElements.content.style.transform = `translateY(${-(t + n)}px)`;
    }
  };
Gka = re([C(4, Tn), C(5, wt)], Gka);
function kek(e, t) {
  const n = e.getModel(),
    i = e.createDecorationsCollection([{
      range: t,
      options: {
        description: "symbol-navigate-action-highlight",
        className: "symbolHighlight"
      }
    }]);
  setTimeout(() => {
    e.getModel() === n && i.clear();
  }, 350);
}
var wek = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.viewModel = e, this._objectPool = t, this._scrollLeft = n, this._deltaScrollVertical = i, this._templateRef = this._register(d3t(this, void 0)), this.contentHeight = Os(this, r => this._templateRef.read(r)?.object.contentHeight?.read(r) ?? this.viewModel.lastTemplateData.read(r).contentHeight), this.maxScroll = Os(this, r => this._templateRef.read(r)?.object.maxScroll.read(r) ?? {
        maxScroll: 0,
        scrollWidth: 0
      }), this.template = Os(this, r => this._templateRef.read(r)?.object), this._isHidden = Qo(this, !1), this._isFocused = Os(this, r => this.template.read(r)?.isFocused.read(r) ?? !1), this.viewModel.setIsFocused(this._isFocused, void 0), this._register(Kc(r => {
        const s = this._scrollLeft.read(r);
        this._templateRef.read(r)?.object.setScrollLeft(s);
      })), this._register(Kc(r => {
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
      return Gh(e => {
        this._updateTemplateData(e);
      }), {
        collapsed: this.viewModel.collapsed.get(),
        selections: this.viewModel.lastTemplateData.get().selections
      };
    }
    setViewState(e, t) {
      this.viewModel.collapsed.set(e.collapsed, t), this._updateTemplateData(t);
      const n = this.viewModel.lastTemplateData.get(),
        i = e.selections?.map(Ja.liftSelection);
      this.viewModel.lastTemplateData.set({
        ...n,
        selections: i
      }, t);
      const r = this._templateRef.get();
      r && i && r.object.editor.setSelections(i);
    }
    _updateTemplateData(e) {
      const t = this._templateRef.get();
      t && this.viewModel.lastTemplateData.set({
        contentHeight: t.object.contentHeight.get(),
        selections: t.object.editor.getSelections() ?? void 0
      }, e);
    }
    _clear() {
      const e = this._templateRef.get();
      e && Gh(t => {
        this._updateTemplateData(t), e.object.hide(), this._templateRef.set(void 0, t);
      });
    }
    hide() {
      this._isHidden.set(!0, void 0);
    }
    render(e, t, n, i) {
      this._isHidden.set(!1, void 0);
      let r = this._templateRef.get();
      if (!r) {
        r = this._objectPool.getUnusedObj(new yek(this.viewModel, this._deltaScrollVertical)), this._templateRef.set(r, void 0);
        const s = this.viewModel.lastTemplateData.get().selections;
        s && r.object.editor.setSelections(s);
      }
      r.object.render(e, n, t, i);
    }
  },
  KTr = class extends Ee {
    constructor(e, t, n) {
      super(), this._element = e, this._workbenchUIElementFactory = t, this._instantiationService = n, this._dimension = Qo(this, void 0), this._viewModel = Qo(this, void 0), this._widgetImpl = lee(this, (i, r) => (Eue(zTr, i), r.add(this._instantiationService.createInstance(Eue(Gka, i), this._element, this._dimension, this._viewModel, this._workbenchUIElementFactory)))), this._activeControl = Os(this, i => this._widgetImpl.read(i).activeControl.read(i)), this.onDidChangeActiveControl = It.fromObservableLight(this._activeControl), this._register(f9e(this._widgetImpl));
    }
    reveal(e, t) {
      this._widgetImpl.get().reveal(e, t);
    }
    createViewModel(e) {
      return new A3p(e, this._instantiationService);
    }
    setViewModel(e) {
      this._viewModel.set(e, void 0);
    }
    layout(e) {
      this._dimension.set(e, void 0);
    }
    getActiveControl() {
      return this._activeControl.get();
    }
    getViewState() {
      return this._widgetImpl.get().getViewState();
    }
    setViewState(e) {
      this._widgetImpl.get().setViewState(e);
    }
    tryGetCodeEditor(e) {
      return this._widgetImpl.get().tryGetCodeEditor(e);
    }
    findDocumentDiffItem(e) {
      return this._widgetImpl.get().findDocumentDiffItem(e);
    }
  };
KTr = re([C(2, wt)], KTr), TH(), iBn(), ut(), hi(), VD(), Ya();
var Znn = class extends jx {
  constructor(e, t, n, i, r, s, o, a) {
    super(Znn.ID, e, n, o), this.instantiationService = t, this._parentContextKeyService = i, this.notebookEditorWorkerService = r, this.configurationService = s, this.notebookService = a, this.modelSpecificResources = this._register(new We()), this._notebookOptions = t.createInstance(qRt, this.window, !1, void 0), this._register(this._notebookOptions), this.ctxAllCollapsed = this._parentContextKeyService.createKey(mQS.key, !1), this.ctxHasUnchangedCells = this._parentContextKeyService.createKey(kYn.key, !1), this.ctxHiddenUnchangedCells = this._parentContextKeyService.createKey(NSa.key, !0);
  }
  get textModel() {
    return this._model?.modified.notebook;
  }
  get notebookOptions() {
    return this._notebookOptions;
  }
  get fontInfo() {
    return this._fontInfo || (this._fontInfo = this.createFontInfo()), this._fontInfo;
  }
  layout(e, t) {
    this._multiDiffEditorWidget.layout(e);
  }
  createFontInfo() {
    const e = this.configurationService.getValue("editor");
    return hve.readFontInfo(this.window, Tue.createFromRawSettings(e, M5.getInstance(this.window).value));
  }
  createEditor(e) {
    this._multiDiffEditorWidget = this._register(this.instantiationService.createInstance(KTr, e, this.instantiationService.createInstance(jka))), this._register(this._multiDiffEditorWidget.onDidChangeActiveControl(() => {
      this._onDidChangeControl.fire();
    }));
  }
  async setInput(e, t, n, i) {
    super.setInput(e, t, n, i);
    const r = await e.resolve();
    this._model !== r && (this._detachModel(), this._model = r);
    const s = this.modelSpecificResources.add(new bTm()),
      o = this.instantiationService.createInstance(qTr, this.fontInfo.lineHeight);
    this.viewModel = this.modelSpecificResources.add(new CEm(r, this.notebookEditorWorkerService, this.configurationService, s, this.notebookService, o, void 0, !0)), await this.viewModel.computeDiff(this.modelSpecificResources.add(new So()).token), this.ctxHasUnchangedCells.set(this.viewModel.hasUnchangedCells), this.ctxHasUnchangedCells.set(this.viewModel.hasUnchangedCells);
    const a = this.modelSpecificResources.add(nTr.createInput(this.viewModel, this.instantiationService));
    this.widgetViewModel = this.modelSpecificResources.add(await a.getViewModel());
    const c = new WeakSet();
    this.modelSpecificResources.add(Kc(l => {
      if (!this.widgetViewModel || !this.viewModel) return;
      const u = this.widgetViewModel.items.read(l),
        h = this.viewModel.value;
      u.length === h.length && Gh(p => {
        u.forEach(g => {
          if (c.has(g)) return;
          c.add(g);
          const f = h.find(v => v.modifiedUri?.toString() === g.modifiedUri?.toString() && v.originalUri?.toString() === g.originalUri?.toString());
          f && f.type === "unchanged" && g.collapsed.set(!0, p);
        });
      });
    })), this._multiDiffEditorWidget.setViewModel(this.widgetViewModel);
  }
  _detachModel() {
    this.viewModel = void 0, this.modelSpecificResources.clear();
  }
  _generateFontFamily() {
    return this.fontInfo.fontFamily ?? '"SF Mono", Monaco, Menlo, Consolas, "Ubuntu Mono", "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace';
  }
  setOptions(e) {
    super.setOptions(e);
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
  clearInput() {
    super.clearInput(), this._multiDiffEditorWidget.setViewModel(void 0), this.modelSpecificResources.clear(), this.viewModel = void 0, this.widgetViewModel = void 0;
  }
  expandAll() {
    this.widgetViewModel && (this.widgetViewModel.expandAll(), this.ctxAllCollapsed.set(!1));
  }
  collapseAll() {
    this.widgetViewModel && (this.widgetViewModel.collapseAll(), this.ctxAllCollapsed.set(!0));
  }
  hideUnchanged() {
    this.viewModel && (this.viewModel.includeUnchanged = !1, this.ctxHiddenUnchangedCells.set(!0));
  }
  showUnchanged() {
    this.viewModel && (this.viewModel.includeUnchanged = !0, this.ctxHiddenUnchangedCells.set(!1));
  }
  getDiffElementViewModel(e) {
    if (e.scheme === ft.vscodeNotebookCellOutput || e.scheme === ft.vscodeNotebookCellOutputDiff || e.scheme === ft.vscodeNotebookCellMetadata || e.scheme === ft.vscodeNotebookCellMetadataDiff) {
      const t = vm.parseCellPropertyUri(e, e.scheme);
      t && (e = vm.generate(t.notebook, t.handle));
    }
    return e.scheme === ft.vscodeNotebookMetadata ? this.viewModel?.items.find(t => t.type === "modifiedMetadata" || t.type === "unchangedMetadata") : this.viewModel?.items.find(t => {
      switch (t.type) {
        case "delete":
          return t.original?.uri.toString() === e.toString();
        case "insert":
          return t.modified?.uri.toString() === e.toString();
        case "modified":
        case "unchanged":
          return t.modified?.uri.toString() === e.toString() || t.original?.uri.toString() === e.toString();
        default:
          return;
      }
    });
  }
};
Znn.ID = IF, Znn = re([C(1, wt), C(2, Gr), C(3, Tn), C(4, VTr), C(5, qt), C(6, _n), C(7, P_)], Znn);
var jka = class {
  constructor(e, t, n) {
    this._instantiationService = e, this.notebookDocumentService = t, this.notebookService = n;
  }
  createResourceLabel(e) {
    const t = this._instantiationService.createInstance(rst, e, {}),
      n = this;
    return {
      setUri(i, r = {}) {
        if (!i) t.element.clear();else {
          let s = "",
            o = "",
            a;
          if (i.scheme === ft.vscodeNotebookCell) {
            const c = i.scheme === ft.vscodeNotebookCell ? n.notebookDocumentService.getNotebook(i) : void 0,
              l = ft.vscodeNotebookCell ? n.notebookDocumentService.getNotebook(i)?.getCellIndex(i) : void 0;
            if (c && l !== void 0) {
              s = k(8143, null, `${l + 1}`);
              const u = c ? n.notebookService.getNotebookTextModel(c?.uri) : void 0,
                h = u && l !== void 0 ? u.cells[l].language : void 0;
              a = h ? qWt(h) : void 0;
            }
          } else i.scheme === ft.vscodeNotebookCellMetadata || i.scheme === ft.vscodeNotebookCellMetadataDiff ? o = k(8144, null) : (i.scheme === ft.vscodeNotebookCellOutput || i.scheme === ft.vscodeNotebookCellOutputDiff) && (o = k(8145, null));
          t.element.setResource({
            name: s,
            description: o
          }, {
            strikethrough: r.strikethrough,
            forceLabel: !0,
            hideIcon: !a,
            extraClasses: a
          });
        }
      },
      dispose() {
        t.dispose();
      }
    };
  }
};
jka = re([C(0, wt), C(1, nBn), C(2, P_)], jka), I(), ut(), $i(), kd(), dn();
var Cek = class {
  constructor() {
    this.priority = 105, this.name = "notebook", this.when = he.and(dv, eK.negate()), this.type = "help";
  }
  getProvider(e) {
    const t = e.get(ic).getActiveCodeEditor() || e.get(ic).getFocusedCodeEditor() || e.get(hn).activeEditorPane;
    if (t) return Eek(e, t);
  }
};
function Tek() {
  return [k(8214, null), k(8215, null, "<keybinding:notebook.cell.edit>"), k(8216, null, "<keybinding:notebook.cell.quitEdit>"), k(8217, null, "<keybinding:notebook.cell.focusInOutput>"), k(8218, null, "<keybinding:notebook.focusNextEditor>"), k(8219, null, "<keybinding:notebook.focusPreviousEditor>"), k(8220, null), k(8221, null, "<keybinding:notebook.cell.executeAndFocusContainer>"), k(8222, null, "<keybinding:notebook.cell.insertCodeCellAbove>", "<keybinding:notebook.cell.insertCodeCellBelow>"), k(8223, null)].join(`
`);
}
function Eek(e, t) {
  const n = Tek();
  return new qpe("notebook", {
    type: "help"
  }, () => n, () => t.focus(), "accessibility.verbosity.notebook");
}
I(), dn(), Kg(), $i(), sf();
var Iek = class {
  constructor() {
    this.priority = 100, this.name = "notebook", this.type = "view", this.when = he.and(R9, VU.toNegated());
  }
  getProvider(e) {
    const t = e.get(hn);
    return xek(t);
  }
};
function xek(e) {
  const t = e.activeEditorPane,
    n = zv(t),
    i = n?.getViewModel(),
    r = i?.getSelections(),
    s = i?.notebookDocument;
  if (!r || !s || !n?.textModel) return;
  const o = i.viewCells[r[0].start],
    a = MSa(s, o);
  if (a) return new qpe("notebook", {
    type: "view"
  }, () => a, () => {
    n?.setFocus(r[0]), n.focus();
  }, "accessibility.verbosity.notebook");
}
I(), Jt(), zo(), gn(), Ct(), we(), Ui(), eo(), L_(), ut(), dn(), Wi(), nt(), Vn(), us(), BA(), Nc(), dd(), ZZ(), I();
var Aek = class {
  constructor() {
    this._marks = {};
  }
  get value() {
    return {
      ...this._marks
    };
  }
  mark(e) {
    if (this._marks[e]) {
      console.error(`Skipping overwrite of notebook perf value: ${e}`);
      return;
    }
    this._marks[e] = Date.now();
  }
};
Gc(), $i(), bp(), I(), ut(), zo(), gn(), Jt(), Ct(), YE(), ka(), we(), I(), ut(), Bg();
var IEm = "vscode://schemas/extensions",
  Rek = {
    id: IEm,
    allowComments: !0,
    allowTrailingCommas: !0,
    type: "object",
    title: k(6835, null),
    additionalProperties: !1,
    properties: {
      recommendations: {
        type: "array",
        description: k(6836, null),
        items: {
          type: "string",
          pattern: Dnt,
          errorMessage: k(6837, null)
        }
      },
      unwantedRecommendations: {
        type: "array",
        description: k(6838, null),
        items: {
          type: "string",
          pattern: Dnt,
          errorMessage: k(6839, null)
        }
      }
    }
  },
  xEm = ["{", "	// See https://go.microsoft.com/fwlink/?LinkId=827846 to learn about workspace recommendations.", "	// Extension identifier format: ${publisher}.${name}. Example: vscode.csharp", "", "	// List of extensions which should be recommended for users of this workspace.", '	"recommendations": [', "		", "	],", "	// List of extensions recommended by VS Code that should not be recommended for users of this workspace.", '	"unwantedRecommendations": [', "		", "	]", "}"].join(`
`);
Bg(), ES(), Xw(), V_(), nt(), Wi(), di(), Ul(), mc(), Qt(), wi(), Sn(), us(), Ar(), oc(), mpe(), jl(), dn(), ni(), DXt(), tr(), lo(), $i(), tc(), Lr(), gS(), w4(), xu(), Dg(), Xa(), jc(), bp(), OE(), ii(), Xn(), I(), Si(), ut(), hh();
var Mek = Fi("extensions-view-icon", Oe.extensions, k(6635, null)),
  AEm = Fi("extensions-manage", Oe.gear, k(6636, null)),
  Dek = Fi("extensions-clear-search-results", Oe.clearAll, k(6637, null)),
  Pek = Fi("extensions-refresh", Oe.refresh, k(6638, null)),
  REm = Fi("extensions-filter", Oe.filter, k(6639, null)),
  Lek = Fi("extensions-install-local-in-remote", Oe.cloudDownload, k(6640, null)),
  MEm = Fi("extensions-install-workspace-recommended", Oe.cloudDownload, k(6641, null)),
  Nek = Fi("extensions-configure-recommended", Oe.pencil, k(6642, null)),
  XxC = Fi("extensions-sync-enabled", Oe.sync, k(6643, null)),
  ZxC = Fi("extensions-sync-ignored", Oe.syncIgnored, k(6644, null)),
  Oek = Fi("extensions-remote", Oe.remote, k(6645, null)),
  DEm = Fi("extensions-install-count", Oe.cloudDownload, k(6646, null)),
  PEm = Fi("extensions-private", Oe.lock, k(6647, null)),
  Fek = Fi("extensions-rating", Oe.star, k(6648, null)),
  LEm = Fi("extensions-pre-release", Oe.versions, k(6649, null)),
  YTr = Fi("extensions-sponsor", Oe.heartFilled, k(6650, null)),
  XTr = Fi("extensions-star-full", Oe.starFull, k(6651, null)),
  Bek = Fi("extensions-star-half", Oe.starHalf, k(6652, null)),
  Vka = Fi("extensions-star-empty", Oe.starEmpty, k(6653, null)),
  YSe = Fi("extensions-error-message", Oe.error, k(6654, null)),
  zN = Fi("extensions-warning-message", Oe.warning, k(6655, null)),
  UQ = Fi("extensions-info-message", Oe.info, k(6656, null)),
  zRt = Fi("extension-workspace-trust", Oe.shield, k(6657, null)),
  Uek = Fi("extension-activation-time", Oe.history, k(6658, null));
qn(), OC(), Hhe(), kg(), C6(), QS(), Ir(), pr(), l4(), d0e();