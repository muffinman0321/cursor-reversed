var e$c = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(), this.editorGroupParent = t, this.editorPanesParent = e, this.groupView = n, this.layoutService = i, this.instantiationService = r, this.workspaceTrustService = o, this.logService = a, this.dialogService = l, this.hostService = c, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidChangeSizeConstraints = this._register(new Ze()), this.onDidChangeSizeConstraints = this._onDidChangeSizeConstraints.event, this._activeEditorPane = null, this.editorPanes = [], this.mapEditorPaneToPendingSetInput = new Map(), this.activeEditorPaneDisposables = this._register(new Pt()), this.editorPanesRegistry = Ui.as(Vv.EditorPane), this.editorOperation = this._register(new $ah(s)), this.registerListeners();
  }
  get minimumWidth() {
    return this._activeEditorPane?.minimumWidth ?? TMe.width;
  }
  get minimumHeight() {
    return this._activeEditorPane?.minimumHeight ?? TMe.height;
  }
  get maximumWidth() {
    return this._activeEditorPane?.maximumWidth ?? aXt.width;
  }
  get maximumHeight() {
    return this._activeEditorPane?.maximumHeight ?? aXt.height;
  }
  get activeEditorPane() {
    return this._activeEditorPane;
  }
  registerListeners() {
    this._register(this.workspaceTrustService.onDidChangeTrust(() => this.onDidChangeWorkspaceTrust()));
  }
  onDidChangeWorkspaceTrust() {
    const t = this._activeEditorPane?.input,
      e = this._activeEditorPane?.options;
    t?.hasCapability(16) && this.groupView.openEditor(t, e);
  }
  async openEditor(t, e, n, i = Object.create(null)) {
    try {
      return await this.doOpenEditor(this.getEditorPaneDescriptor(t), t, e, n, i);
    } catch (r) {
      return e?.ignoreError ? {
        error: r
      } : this.doShowError(r, t, e, n, i);
    }
  }
  async doShowError(t, e, n, i, r) {
    this.logService.error(t);
    let s = !1;
    if (n?.source === pO.USER && (!Dui(t) || t.allowDialog) && (s = await this.doShowErrorDialog(t, e)), s) return {
      error: t
    };
    const o = {
      ...n
    };
    return Ra(t) || (o.error = t), {
      ...(await this.doOpenEditor(hQe.DESCRIPTOR, e, o, i, r)),
      error: t
    };
  }
  async doShowErrorDialog(t, e) {
    let n = Wa.Error,
      i,
      r = Gg(t),
      s;
    Dui(t) && (s = t.actions, n = t.forceSeverity ?? Wa.Error, t.forceMessage && (i = t.message, r = void 0)), i || (i = D(3695, null, e.getName()));
    const o = [];
    if (s && s.length > 0) for (const u of s) o.push({
      label: u.label,
      run: () => u
    });else o.push({
      label: D(3696, null),
      run: () => {}
    });
    let a;
    o.length === 1 && (a = {
      run: () => {
        l = !0;
      }
    });
    let l = !1;
    const {
      result: c
    } = await this.dialogService.prompt({
      type: n,
      message: i,
      detail: r,
      buttons: o,
      cancelButton: a
    });
    if (c) {
      const u = c.run();
      u instanceof Promise && u.catch(d => this.dialogService.error(Gg(d))), l = !0;
    }
    return l;
  }
  async doOpenEditor(t, e, n, i, r = Object.create(null)) {
    const s = this.doShowEditorPane(t),
      o = Y0(),
      {
        changed: a,
        cancelled: l
      } = await this.doSetInput(s, e, n, r);
    return !l && !n?.silentOpen && ((!n || !n.preserveFocus) && this.shouldRestoreFocus(o) ? s.focus() : i?.preserveWindowOrder || this.hostService.moveTop(the(this.groupView.windowId, !0).window)), {
      pane: s,
      changed: a,
      cancelled: l
    };
  }
  shouldRestoreFocus(t) {
    if (!this.layoutService.isRestored() || !t) return !0;
    const e = Y0();
    return !!(!e || e === t.ownerDocument.body || t === e || !Gte(e) || iI(e, this.editorGroupParent));
  }
  getEditorPaneDescriptor(t) {
    return t.hasCapability(16) && !this.workspaceTrustService.isWorkspaceTrusted() ? C8e.DESCRIPTOR : Pd(this.editorPanesRegistry.getEditorPane(t));
  }
  doShowEditorPane(t) {
    if (this._activeEditorPane && t.describes(this._activeEditorPane)) return this._activeEditorPane;
    this.doHideActiveEditorPane();
    const e = this.doCreateEditorPane(t);
    this.doSetActiveEditorPane(e);
    const n = Pd(e.getContainer());
    return this.editorPanesParent.appendChild(n), bw(n), e.setVisible(!0), this.pagePosition && e.layout(new ed(this.pagePosition.width, this.pagePosition.height), {
      top: this.pagePosition.top,
      left: this.pagePosition.left
    }), this.boundarySashes && e.setBoundarySashes(this.boundarySashes), e;
  }
  doCreateEditorPane(t) {
    const e = this.doInstantiateEditorPane(t);
    if (!e.getContainer()) {
      const n = wi(".editor-instance");
      this.editorPanesParent.appendChild(n);
      try {
        e.create(n);
      } catch (i) {
        throw n.remove(), P1(n), i;
      }
    }
    return e;
  }
  doInstantiateEditorPane(t) {
    const e = this.editorPanes.find(i => t.describes(i));
    if (e) return e;
    const n = this._register(t.instantiate(this.instantiationService, this.groupView));
    return this.editorPanes.push(n), n;
  }
  doSetActiveEditorPane(t) {
    this._activeEditorPane = t, this.activeEditorPaneDisposables.clear(), t && (this.activeEditorPaneDisposables.add(t.onDidChangeSizeConstraints(e => this._onDidChangeSizeConstraints.fire(e))), this.activeEditorPaneDisposables.add(t.onDidFocus(() => this._onDidFocus.fire()))), this._onDidChangeSizeConstraints.fire(void 0);
  }
  async doSetInput(t, e, n, i) {
    let r = t.input?.matches(e);
    if (r && !n?.forceReload) return this.mapEditorPaneToPendingSetInput.has(t) && (await this.mapEditorPaneToPendingSetInput.get(t)), r = t.input?.matches(e), r && t.setOptions(n), {
      changed: !1,
      cancelled: !r
    };
    const s = this.editorOperation.start(this.layoutService.isRestored() ? 800 : 3200);
    let o = !1;
    try {
      t.clearInput();
      const a = t.setInput(e, n, i, s.token);
      this.mapEditorPaneToPendingSetInput.set(t, a), await a, s.isCurrent() || (o = !0);
    } catch (a) {
      if (!s.isCurrent()) o = !0;else throw a;
    } finally {
      s.isCurrent() && this.mapEditorPaneToPendingSetInput.delete(t), s.stop();
    }
    return {
      changed: !r,
      cancelled: o
    };
  }
  doHideActiveEditorPane() {
    if (!this._activeEditorPane) return;
    this.editorOperation.stop(), this.safeRun(() => this._activeEditorPane?.clearInput()), this.safeRun(() => this._activeEditorPane?.setVisible(!1)), this.mapEditorPaneToPendingSetInput.delete(this._activeEditorPane);
    const t = this._activeEditorPane.getContainer();
    t && (t.remove(), P1(t)), this.doSetActiveEditorPane(null);
  }
  closeEditor(t) {
    this._activeEditorPane?.input && t.matches(this._activeEditorPane.input) && this.doHideActiveEditorPane();
  }
  setVisible(t) {
    this.safeRun(() => this._activeEditorPane?.setVisible(t));
  }
  layout(t) {
    this.pagePosition = t, this.safeRun(() => this._activeEditorPane?.layout(new ed(t.width, t.height), t));
  }
  setBoundarySashes(t) {
    this.boundarySashes = t, this.safeRun(() => this._activeEditorPane?.setBoundarySashes(t));
  }
  safeRun(t) {
    try {
      t();
    } catch (e) {
      this.logService.error(e);
    }
  }
};
e$c = Ae([F(3, Td), F(4, _n), F(5, Jte), F(6, NM), F(7, Ni), F(8, ud), F(9, Ec)], e$c), E(), qn(), Ve(), ur(), kt(), wu(), er(), jl(), cd(), L2(), nme(), Iv(), Ult(), E(), qn(), l2(), Fli(), E(), qn(), B3(), aB(), ho(), na(), qt(), Ve();
var t$c = class {},
  SVE = class {
    constructor(t, e, n, i) {
      this._disposables = new Pt(), this._onDidSelectItem = new Ze(), this._onDidFocusItem = new Ze(), this._onDidChangeFocus = new Ze(), this.onDidSelectItem = this._onDidSelectItem.event, this.onDidFocusItem = this._onDidFocusItem.event, this.onDidChangeFocus = this._onDidChangeFocus.event, this._items = new Array(), this._nodes = new Array(), this._freeNodes = new Array(), this._enabled = !0, this._focusedItemIdx = -1, this._selectedItemIdx = -1, this._pendingDimLayout = this._disposables.add(new ei()), this._pendingLayout = this._disposables.add(new ei()), this._domNode = document.createElement("div"), this._domNode.className = "monaco-breadcrumbs", this._domNode.tabIndex = 0, this._domNode.setAttribute("role", "list"), this._scrollable = new f0e(this._domNode, {
        vertical: 2,
        horizontal: 1,
        horizontalScrollbarSize: e,
        useShadows: !1,
        scrollYToX: !0
      }), this._separatorIcon = n, this._disposables.add(this._scrollable), this._disposables.add(X0(this._domNode, "click", o => this._onClick(o))), t.appendChild(this._scrollable.getDomNode());
      const r = mP(this._domNode);
      this._style(r, i);
      const s = U3(this._domNode);
      this._disposables.add(s), this._disposables.add(s.onDidBlur(o => this._onDidChangeFocus.fire(!1))), this._disposables.add(s.onDidFocus(o => this._onDidChangeFocus.fire(!0)));
    }
    setHorizontalScrollbarSize(t) {
      this._scrollable.updateOptions({
        horizontalScrollbarSize: t
      });
    }
    dispose() {
      this._disposables.dispose(), this._onDidSelectItem.dispose(), this._onDidFocusItem.dispose(), this._onDidChangeFocus.dispose(), this._domNode.remove(), Bc(this._items), this._items.length = 0, this._nodes.length = 0, this._freeNodes.length = 0;
    }
    layout(t) {
      t && ed.equals(t, this._dimension) || (t ? this._pendingDimLayout.value = this._updateDimensions(t) : this._pendingLayout.value = this._updateScrollbar());
    }
    _updateDimensions(t) {
      const e = new Pt();
      return e.add(xXd(Qr(this._domNode), () => {
        this._dimension = t, this._domNode.style.width = `${t.width}px`, this._domNode.style.height = `${t.height}px`, e.add(this._updateScrollbar());
      })), e;
    }
    _updateScrollbar() {
      return IXd(Qr(this._domNode), () => {
        IXd(Qr(this._domNode), () => {
          this._scrollable.setRevealOnScroll(!1), this._scrollable.scanDomNode(), this._scrollable.setRevealOnScroll(!0);
        });
      });
    }
    _style(t, e) {
      let n = "";
      e.breadcrumbsBackground && (n += `.monaco-breadcrumbs { background-color: ${e.breadcrumbsBackground}}`), e.breadcrumbsForeground && (n += `.monaco-breadcrumbs .monaco-breadcrumb-item { color: ${e.breadcrumbsForeground}}
`), e.breadcrumbsFocusForeground && (n += `.monaco-breadcrumbs .monaco-breadcrumb-item.focused { color: ${e.breadcrumbsFocusForeground}}
`), e.breadcrumbsFocusAndSelectionForeground && (n += `.monaco-breadcrumbs .monaco-breadcrumb-item.focused.selected { color: ${e.breadcrumbsFocusAndSelectionForeground}}
`), e.breadcrumbsHoverForeground && (n += `.monaco-breadcrumbs:not(.disabled	) .monaco-breadcrumb-item:hover:not(.focused):not(.selected) { color: ${e.breadcrumbsHoverForeground}}
`), t.innerText = n;
    }
    setEnabled(t) {
      this._enabled = t, this._domNode.classList.toggle("disabled", !this._enabled);
    }
    domFocus() {
      const t = this._focusedItemIdx >= 0 ? this._focusedItemIdx : this._items.length - 1;
      t >= 0 && t < this._items.length ? this._focus(t, void 0) : this._domNode.focus();
    }
    isDOMFocused() {
      return ooe(this._domNode);
    }
    getFocused() {
      return this._items[this._focusedItemIdx];
    }
    setFocused(t, e) {
      this._focus(this._items.indexOf(t), e);
    }
    focusPrev(t) {
      this._focusedItemIdx > 0 && this._focus(this._focusedItemIdx - 1, t);
    }
    focusNext(t) {
      this._focusedItemIdx + 1 < this._nodes.length && this._focus(this._focusedItemIdx + 1, t);
    }
    _focus(t, e) {
      this._focusedItemIdx = -1;
      for (let n = 0; n < this._nodes.length; n++) {
        const i = this._nodes[n];
        n !== t ? i.classList.remove("focused") : (this._focusedItemIdx = n, i.classList.add("focused"), i.focus());
      }
      this._reveal(this._focusedItemIdx, !0), this._onDidFocusItem.fire({
        type: "focus",
        item: this._items[this._focusedItemIdx],
        node: this._nodes[this._focusedItemIdx],
        payload: e
      });
    }
    reveal(t) {
      const e = this._items.indexOf(t);
      e >= 0 && this._reveal(e, !1);
    }
    revealLast() {
      this._reveal(this._items.length - 1, !1);
    }
    _reveal(t, e) {
      if (t < 0 || t >= this._nodes.length) return;
      const n = this._nodes[t];
      if (!n) return;
      const {
          width: i
        } = this._scrollable.getScrollDimensions(),
        {
          scrollLeft: r
        } = this._scrollable.getScrollPosition();
      (!e || n.offsetLeft > r + i || n.offsetLeft < r) && (this._scrollable.setRevealOnScroll(!1), this._scrollable.setScrollPosition({
        scrollLeft: n.offsetLeft
      }), this._scrollable.setRevealOnScroll(!0));
    }
    getSelection() {
      return this._items[this._selectedItemIdx];
    }
    setSelection(t, e) {
      this._select(this._items.indexOf(t), e);
    }
    _select(t, e) {
      this._selectedItemIdx = -1;
      for (let n = 0; n < this._nodes.length; n++) {
        const i = this._nodes[n];
        n !== t ? i.classList.remove("selected") : (this._selectedItemIdx = n, i.classList.add("selected"));
      }
      this._onDidSelectItem.fire({
        type: "select",
        item: this._items[this._selectedItemIdx],
        node: this._nodes[this._selectedItemIdx],
        payload: e
      });
    }
    getItems() {
      return this._items;
    }
    setItems(t) {
      let e,
        n = [];
      try {
        e = XYy(this._items, t, (i, r) => i.equals(r)), n = this._items.splice(e, this._items.length - e, ...t.slice(e)), this._render(e), Bc(n), Bc(t.slice(0, e)), this._focus(-1, void 0);
      } catch (i) {
        const r = new Error(`BreadcrumbsItem#setItems: newItems: ${t.length}, prefix: ${e}, removed: ${n.length}`);
        throw r.name = i.name, r.stack = i.stack, r;
      }
    }
    _render(t) {
      let e = !1;
      for (; t < this._items.length && t < this._nodes.length; t++) {
        const n = this._items[t],
          i = this._nodes[t];
        this._renderItem(n, i), e = !0;
      }
      for (; t < this._nodes.length;) {
        const n = this._nodes.pop();
        n && (this._freeNodes.push(n), n.remove(), e = !0);
      }
      for (; t < this._items.length; t++) {
        const n = this._items[t],
          i = this._freeNodes.length > 0 ? this._freeNodes.pop() : document.createElement("div");
        i && (this._renderItem(n, i), this._domNode.appendChild(i), this._nodes.push(i), e = !0);
      }
      e && this.layout(void 0);
    }
    _renderItem(t, e) {
      ay(e), e.className = "";
      try {
        t.render(e);
      } catch (i) {
        e.innerText = "<<RENDER ERROR>>", console.error(i);
      }
      e.tabIndex = -1, e.setAttribute("role", "listitem"), e.classList.add("monaco-breadcrumb-item");
      const n = wi(ni.asCSSSelector(this._separatorIcon));
      e.appendChild(n);
    }
    _onClick(t) {
      if (this._enabled) for (let e = t.target; e; e = e.parentElement) {
        const n = this._nodes.indexOf(e);
        if (n >= 0) {
          this._focus(n, t), this._select(n, t);
          break;
        }
      }
    }
  };
ybn(), lR(), ho(), Xn(), vs(), qt(), Oa(), Ve(), Rr(), Sn(), Js(), Jve(), Lt(), Wm(), ss(), ur(), Vi(), wg(), dO(), fs(), kt(), NT(), Xf(), g2(), Gu(), pM(), v_(), cd(), Nd(), $o(), PTe(), BXt(), E(), fo(), bi(), qt(), Ve(), Yi(), Rr(), ur(), fs(), wr(), Hcs(), sh(), BB();
var oYs = class {
    constructor(t, e, n = !1, i = !1) {
      this.uri = t, this.kind = e, this.isWorktreesFolder = n, this.isPlansFolder = i;
    }
  },
  aYs = class {
    constructor(t, e) {
      this.element = t, this.outline = e;
    }
  },
  n$c = class {
    constructor(t, e, n, i, r, s) {
      this.resource = t, this.editor = e, this._workspaceService = i, this._outlineService = r, this._pathService = s, this._disposables = new Pt(), this._currentOutline = new ei(), this._outlineDisposables = new Pt(), this._onDidUpdate = new Ze(), this.onDidUpdate = this._onDidUpdate.event, this._cfgFilePath = kpt.FilePath.bindTo(n), this._cfgSymbolPath = kpt.SymbolPath.bindTo(n), this._disposables.add(this._cfgFilePath.onDidChange(o => this._onDidUpdate.fire(this))), this._disposables.add(this._cfgSymbolPath.onDidChange(o => this._onDidUpdate.fire(this))), this._workspaceService.onDidChangeWorkspaceFolders(this._onDidChangeWorkspaceFolders, this, this._disposables), this._fileInfo = this._initFilePathInfo(t), e && (this._bindToEditor(e), this._disposables.add(r.onDidChange(() => this._bindToEditor(e))), this._disposables.add(e.onDidChangeControl(() => this._bindToEditor(e)))), this._onDidUpdate.fire(this);
    }
    dispose() {
      this._disposables.dispose(), this._cfgFilePath.dispose(), this._cfgSymbolPath.dispose(), this._currentOutline.dispose(), this._outlineDisposables.dispose(), this._onDidUpdate.dispose();
    }
    isRelative() {
      return !!this._fileInfo.folder;
    }
    getElements() {
      let t = [];
      if (this._cfgFilePath.getValue() === "on" ? t = t.concat(this._fileInfo.path) : this._cfgFilePath.getValue() === "last" && this._fileInfo.path.length > 0 && (t = t.concat(this._fileInfo.path.slice(-1))), this._cfgSymbolPath.getValue() === "off" || !this._currentOutline.value) return t;
      const e = this._currentOutline.value.config.breadcrumbsDataSource.getBreadcrumbElements();
      for (let n = this._cfgSymbolPath.getValue() === "last" && e.length > 0 ? e.length - 1 : 0; n < e.length; n++) t.push(new aYs(e[n], this._currentOutline.value));
      return e.length === 0 && !this._currentOutline.value.isEmpty && t.push(new aYs(this._currentOutline.value, this._currentOutline.value)), t;
    }
    _initFilePathInfo(t) {
      if (Jet(t, Mt.untitled, Mt.data)) return {
        folder: void 0,
        path: []
      };
      const e = {
          folder: this._workspaceService.getWorkspaceFolder(t) ?? void 0,
          path: []
        },
        r = !!t.path.replace(/\\/g, "/").match(/\/.cursor\/worktrees(?:\/|$)/);
      let s = null;
      if (r) {
        let h = t;
        for (; h && h.path !== "/";) {
          const p = h.path.replace(/\\/g, "/");
          if (p.endsWith("/.cursor/worktrees") || p === "/.cursor/worktrees") {
            s = h;
            break;
          }
          const f = h.path.length;
          if (h = Dc(h), h.path.length === f) break;
        }
      }
      const o = fbe(this._pathService.userHome({
          preferLocal: !0
        })),
        a = Iu.isEqualOrParent(t, o) && t.path.toLowerCase().endsWith(".plan.md"),
        l = t.path.toLowerCase(),
        c = !a && l.includes("/.cursor/plans/");
      let u = null;
      a && (u = Dc(t));
      let d = t;
      for (; d && d.path !== "/" && !(e.folder && Xc(e.folder.uri, d));) {
        const h = s !== null && Xc(d, s),
          p = u !== null && Xc(d, u);
        if (e.path.unshift(new oYs(d, e.path.length === 0 ? Ek.FILE : Ek.FOLDER, h, p)), h || p) break;
        const f = d.path.length;
        if (d = Dc(d), d.path.length === f) break;
      }
      return e.folder && this._workspaceService.getWorkbenchState() === 3 && e.path.unshift(new oYs(e.folder.uri, Ek.ROOT_FOLDER, !1, !1)), e;
    }
    _onDidChangeWorkspaceFolders() {
      this._fileInfo = this._initFilePathInfo(this.resource), this._onDidUpdate.fire(this);
    }
    _bindToEditor(t) {
      const e = new Al();
      this._currentOutline.clear(), this._outlineDisposables.clear(), this._outlineDisposables.add(On(() => e.dispose(!0))), this._outlineService.createOutline(t, 2, e.token).then(n => {
        e.token.isCancellationRequested && (n?.dispose(), n = void 0), this._currentOutline.value = n, this._onDidUpdate.fire(this), n && this._outlineDisposables.add(n.onDidChange(() => this._onDidUpdate.fire(this)));
      }).catch(n => {
        this._onDidUpdate.fire(this), Sr(n);
      });
    }
  };
n$c = Ae([F(2, fi), F(3, kr), F(4, dAi), F(5, yd)], n$c), E(), eAn(), bi(), qt(), hF(), WB(), Ve(), Gl(), Rr(), Sn(), ur(), fs(), kt(), g2(), Ip(), wr(), BXt(), jl(), Lt(), $o(), mT(), Yi();
var lYs = class {
  constructor(t, e, n, i, r) {
    this.resource = e, this._instantiationService = n, this._themeService = i, this._configurationService = r, this._disposables = new Pt(), this._fakeEvent = new UIEvent("fakeEvent"), this._onWillPickElement = new Ze(), this.onWillPickElement = this._onWillPickElement.event, this._previewDispoables = new ei(), this._domNode = document.createElement("div"), this._domNode.className = "monaco-breadcrumbs-picker show-file-icons", t.appendChild(this._domNode);
  }
  dispose() {
    this._disposables.dispose(), this._previewDispoables.dispose(), this._onWillPickElement.dispose(), this._domNode.remove(), setTimeout(() => this._tree.dispose(), 0);
  }
  async show(t, e, n, i, r) {
    const o = this._themeService.getColorTheme().getColor(HKo);
    this._arrow = document.createElement("div"), this._arrow.className = "arrow", this._arrow.style.borderColor = `transparent transparent ${o ? o.toString() : ""}`, this._domNode.appendChild(this._arrow), this._treeContainer = document.createElement("div"), this._treeContainer.style.background = o ? o.toString() : "", this._treeContainer.style.paddingTop = "2px", this._treeContainer.style.borderRadius = "3px", this._treeContainer.style.boxShadow = `0 0 8px 2px ${this._themeService.getColorTheme().getColor(ZAe)}`, this._treeContainer.style.border = `1px solid ${this._themeService.getColorTheme().getColor(Yyt)}`, this._domNode.appendChild(this._treeContainer), this._layoutInfo = {
      maxHeight: e,
      width: n,
      arrowSize: i,
      arrowOffset: r,
      inputHeight: 0
    }, this._tree = this._createTree(this._treeContainer, t), this._disposables.add(this._tree.onDidOpen(async a => {
      const {
        element: l,
        editorOptions: c,
        sideBySide: u
      } = a;
      await this._revealElement(l, {
        ...c,
        preserveFocus: !1
      }, u);
    })), this._disposables.add(this._tree.onDidChangeFocus(a => {
      this._previewDispoables.value = this._previewElement(a.elements[0]);
    })), this._disposables.add(this._tree.onDidChangeContentHeight(() => {
      this._layout();
    })), this._domNode.focus();
    try {
      await this._setInput(t), this._layout();
    } catch (a) {
      Sr(a);
    }
  }
  _layout() {
    const t = 2 * this._layoutInfo.arrowSize,
      e = Math.min(this._layoutInfo.maxHeight - t, this._tree.contentHeight),
      n = e + t;
    this._domNode.style.height = `${n}px`, this._domNode.style.width = `${this._layoutInfo.width}px`, this._arrow.style.top = `-${2 * this._layoutInfo.arrowSize}px`, this._arrow.style.borderWidth = `${this._layoutInfo.arrowSize}px`, this._arrow.style.marginLeft = `${this._layoutInfo.arrowOffset}px`, this._treeContainer.style.height = `${e}px`, this._treeContainer.style.width = `${this._layoutInfo.width}px`, this._tree.layout(e, this._layoutInfo.width);
  }
  restoreViewState() {}
};
lYs = Ae([F(2, _n), F(3, Ul), F(4, fi)], lYs);
var kVE = class {
    getHeight(t) {
      return 22;
    }
    getTemplateId(t) {
      return "FileStat";
    }
  },
  wVE = class {
    getId(t) {
      return st.isUri(t) ? t.toString() : Emn(t) ? t.id : zOe(t) ? t.uri.toString() : t.resource.toString();
    }
  },
  i$c = class {
    constructor(t, e) {
      this._fileService = t, this._editorService = e;
    }
    hasChildren(t) {
      return st.isUri(t) || Emn(t) || zOe(t) || t.isDirectory;
    }
    async getChildren(t) {
      if (Emn(t)) return t.folders;
      let e;
      zOe(t) ? e = t.uri : st.isUri(t) ? e = t : e = t.resource;
      const i = (await this._fileService.resolve(e)).children ?? [];
      if (Ta(e) === "plans" && Ta(Dc(e)) === ".cursor") {
        const o = this._editorService.getEditors(0).map(u => u.editor.resource).filter(u => u !== void 0 && u.scheme === Mt.cursorPlan),
          a = [];
        for (const u of o) try {
          const d = await this._fileService.stat(u),
            h = {
              resource: u,
              name: Ta(u),
              isFile: !0,
              isDirectory: !1,
              isSymbolicLink: !1,
              mtime: d.mtime,
              ctime: d.ctime,
              size: d.size,
              readonly: !1,
              locked: !1,
              children: void 0,
              etag: `${d.mtime}`
            };
          a.push(h);
        } catch {}
        const l = new Set(i.map(u => u.name)),
          c = a.filter(u => !l.has(u.name));
        return [...i, ...c];
      }
      return i;
    }
  };
i$c = Ae([F(0, Vr), F(1, mr)], i$c);
var r$c = class {
  constructor(t, e) {
    this._labels = t, this._configService = e, this.templateId = "FileStat";
  }
  renderTemplate(t) {
    return this._labels.create(t, {
      supportHighlights: !0
    });
  }
  renderElement(t, e, n) {
    const i = this._configService.getValue("explorer.decorations"),
      {
        element: r
      } = t;
    let s, o;
    zOe(r) ? (s = r.uri, o = Ek.ROOT_FOLDER) : (s = r.resource, o = r.isDirectory ? Ek.FOLDER : Ek.FILE), n.setFile(s, {
      fileKind: o,
      hidePath: !0,
      fileDecorations: i,
      matches: _0e(t.filterData),
      extraClasses: ["picker-item"]
    });
  }
  disposeTemplate(t) {
    t.dispose();
  }
};
r$c = Ae([F(1, fi)], r$c);
var CVE = class {
    getKeyboardNavigationLabel(t) {
      return t.name;
    }
  },
  TVE = class {
    getWidgetAriaLabel() {
      return D(3349, null);
    }
    getAriaLabel(t) {
      return t.name;
    }
  },
  s$c = class {
    constructor(t, e) {
      this._workspaceService = t, this._cachedExpressions = new Map(), this._disposables = new Pt();
      const n = kpt.FileExcludes.bindTo(e),
        i = () => {
          t.getWorkspace().folders.forEach(r => {
            const s = n.getValue({
              resource: r.uri
            });
            if (!s) return;
            const o = {};
            for (const a in s) {
              if (typeof s[a] != "boolean") continue;
              const l = a.indexOf("**/") !== 0 ? Cd.join(r.uri.path, a) : a;
              o[l] = s[a];
            }
            this._cachedExpressions.set(r.uri.toString(), ACe(o));
          });
        };
      i(), this._disposables.add(n), this._disposables.add(n.onDidChange(i)), this._disposables.add(t.onDidChangeWorkspaceFolders(i));
    }
    dispose() {
      this._disposables.dispose();
    }
    filter(t, e) {
      if (zOe(t)) return !0;
      const n = this._workspaceService.getWorkspaceFolder(t.resource);
      return !n || !this._cachedExpressions.has(n.uri.toString()) ? !0 : !this._cachedExpressions.get(n.uri.toString())(lAe(n.uri.path, t.resource.path), Ta(t.resource));
    }
  };
s$c = Ae([F(0, kr), F(1, fi)], s$c);
var EVE = class {
    compare(t, e) {
      return zOe(t) && zOe(e) ? t.index - e.index : t.isDirectory === e.isDirectory ? yat(t.name, e.name) : t.isDirectory ? -1 : 1;
    }
  },
  o$c = class extends lYs {
    constructor(t, e, n, i, r, s, o) {
      super(t, e, n, i, r), this._workspaceService = s, this._editorService = o;
    }
    _createTree(t) {
      this._treeContainer.classList.add("file-icon-themable-tree"), this._treeContainer.classList.add("show-file-icons");
      const e = i => {
        this._treeContainer.classList.toggle("align-icons-and-twisties", i.hasFileIcons && !i.hasFolderIcons), this._treeContainer.classList.toggle("hide-arrows", i.hidesExplorerArrows === !0);
      };
      this._disposables.add(this._themeService.onDidFileIconThemeChange(e)), e(this._themeService.getFileIconTheme());
      const n = this._instantiationService.createInstance(kct, uDn);
      return this._disposables.add(n), this._instantiationService.createInstance(LHe, "BreadcrumbsFilePicker", t, new kVE(), [this._instantiationService.createInstance(r$c, n)], this._instantiationService.createInstance(i$c), {
        multipleSelectionSupport: !1,
        sorter: new EVE(),
        filter: this._instantiationService.createInstance(s$c),
        identityProvider: new wVE(),
        keyboardNavigationLabelProvider: new CVE(),
        accessibilityProvider: this._instantiationService.createInstance(TVE),
        showNotFoundMessage: !1,
        overrideStyles: {
          listBackground: HKo
        }
      });
    }
    async _setInput(t) {
      const {
        uri: e,
        kind: n
      } = t;
      let i;
      if (n === Ek.ROOT_FOLDER) i = this._workspaceService.getWorkspace();else if (e.scheme === Mt.cursorPlan) {
        const o = this._workspaceService.getWorkspace();
        if (o.folders.length > 0) {
          const a = o.folders[0].uri;
          i = st.joinPath(a, ".cursor", "plans");
        } else i = Dc(e);
      } else i = Dc(e);
      const r = this._tree;
      await r.setInput(i);
      let s;
      for (const {
        element: o
      } of r.getNode().children) if (zOe(o) && Xc(o.uri, e)) {
        s = o;
        break;
      } else if (Xc(o.resource, e)) {
        s = o;
        break;
      }
      s && (r.reveal(s, .5), r.setFocus([s], this._fakeEvent)), r.domFocus();
    }
    _previewElement(t) {
      return at.None;
    }
    async _revealElement(t, e, n) {
      return !zOe(t) && t.isFile ? (this._onWillPickElement.fire(), await this._editorService.openEditor({
        resource: t.resource,
        options: e
      }, n ? _2 : void 0), !0) : !1;
    }
  };
o$c = Ae([F(2, _n), F(3, Ul), F(4, fi), F(5, kr), F(6, mr)], o$c);
var a$c = class {
  constructor(t, e, n) {
    this.comparator = t, this._order = n.getValue(e, "breadcrumbs.symbolSortOrder");
  }
  compare(t, e) {
    return this._order === "name" ? this.comparator.compareByName(t, e) : this._order === "type" ? this.comparator.compareByType(t, e) : this.comparator.compareByPosition(t, e);
  }
};
a$c = Ae([F(2, ew)], a$c);
var IVE = class extends lYs {
  _createTree(t, e) {
    const {
      config: n
    } = e.outline;
    return this._instantiationService.createInstance(Iui, "BreadcrumbsOutlinePicker", t, n.delegate, n.renderers, n.treeDataSource, {
      ...n.options,
      sorter: this._instantiationService.createInstance(a$c, n.comparator, void 0),
      collapseByDefault: !0,
      expandOnlyOnTwistieClick: !0,
      multipleSelectionSupport: !1,
      showNotFoundMessage: !1
    });
  }
  _setInput(t) {
    const e = t.outline.captureViewState();
    this.restoreViewState = () => {
      e.dispose();
    };
    const n = this._tree;
    return n.setInput(t.outline), t.element !== t.outline && (n.reveal(t.element, .5), n.setFocus([t.element], this._fakeEvent)), n.domFocus(), Promise.resolve();
  }
  _previewElement(t) {
    return this._tree.getInput().preview(t);
  }
  async _revealElement(t, e, n) {
    return this._onWillPickElement.fire(), await this._tree.getInput().reveal(t, e, n, !1), !0;
  }
};
function Fwb(t, e) {
  if (t.element === e.element) return !0;
  if (t.outline !== e.outline || !(t.element instanceof U8) || !(e.element instanceof U8)) return !1;
  const n = t.element.symbol,
    i = e.element.symbol;
  return t.element.id === e.element.id && n.name === i.name && n.detail === i.detail && n.kind === i.kind && dm(n.tags, i.tags) && zt.equalsRange(n.range, i.range) && zt.equalsRange(n.selectionRange, i.selectionRange) && t.element.marker?.count === e.element.marker?.count && t.element.marker?.topSev === e.element.marker?.topSev;
}
var LUn = class extends t$c {
  constructor(t, e, n, i) {
    super(), this.model = t, this.element = e, this.options = n, this._instantiationService = i, this._disposables = new Pt();
  }
  dispose() {
    this._disposables.dispose();
  }
  equals(t) {
    return t instanceof LUn ? Fwb(this.element, t.element) && this.options.showFileIcons === t.options.showFileIcons && this.options.showSymbolIcons === t.options.showSymbolIcons : !1;
  }
  render(t) {
    const {
      element: e,
      outline: n
    } = this.element;
    if (e === n) {
      const o = wi("span", void 0, "\u2026");
      t.appendChild(o);
      return;
    }
    const i = n.config.delegate.getTemplateId(e),
      r = n.config.renderers.find(o => o.templateId === i);
    if (!r) {
      t.innerText = "<<NO RENDERER>>";
      return;
    }
    const s = r.renderTemplate(t);
    r.renderElement({
      element: e,
      children: [],
      depth: 0,
      visibleChildrenCount: 0,
      visibleChildIndex: 0,
      collapsible: !1,
      collapsed: !1,
      visible: !0,
      filterData: void 0
    }, 0, s, void 0), this._disposables.add(On(() => {
      r.disposeTemplate(s);
    })), e instanceof U8 && n.uri && this._disposables.add(this._instantiationService.invokeFunction(o => Bwb(o, t, e.symbol.name, {
      symbol: e.symbol,
      uri: n.uri
    }, this.model, this.options.dragEditor)));
  }
};
LUn = Ae([F(3, _n)], LUn);
var vVi = class extends t$c {
  constructor(t, e, n, i, r, s) {
    super(), this.model = t, this.element = e, this.options = n, this._labels = i, this._hoverDelegate = r, this._instantiationService = s, this._disposables = new Pt();
  }
  dispose() {
    this._disposables.dispose();
  }
  equals(t) {
    return t instanceof vVi ? Iu.isEqual(this.element.uri, t.element.uri) && this.options.showFileIcons === t.options.showFileIcons && this.options.showSymbolIcons === t.options.showSymbolIcons && this.element.isWorktreesFolder === t.element.isWorktreesFolder && this.element.isPlansFolder === t.element.isPlansFolder : !1;
  }
  render(t) {
    const e = this._labels.create(t, {
      hoverDelegate: this._hoverDelegate
    });
    this.element.isPlansFolder ? e.setResource({
      resource: this.element.uri,
      name: "Plans"
    }, {
      hideIcon: this.element.kind === Ek.FOLDER || !this.options.showFileIcons,
      fileKind: this.element.kind,
      fileDecorations: {
        colors: this.options.showDecorationColors,
        badges: !1
      }
    }) : e.setFile(this.element.uri, {
      hidePath: !0,
      hideIcon: this.element.kind === Ek.FOLDER || !this.options.showFileIcons,
      fileKind: this.element.kind,
      fileDecorations: {
        colors: this.options.showDecorationColors,
        badges: !1
      }
    }), t.classList.add(Ek[this.element.kind].toLowerCase()), this._disposables.add(e), this.element.isWorktreesFolder ? t.setAttribute("data-worktrees-folder", "true") : t.removeAttribute("data-worktrees-folder"), this.element.isPlansFolder ? t.setAttribute("data-plans-folder", "true") : t.removeAttribute("data-plans-folder"), this._disposables.add(this._instantiationService.invokeFunction(n => Bwb(n, t, Ta(this.element.uri), this.element.uri, this.model, this.options.dragEditor)));
  }
};
vVi = Ae([F(5, _n)], vVi);
function Bwb(t, e, n, i, r, s) {
  const o = t.get(_n);
  return e.draggable = !0, new loe(e, {
    onDragStart: a => {
      a.dataTransfer && (a.dataTransfer.effectAllowed = "copyMove", o.invokeFunction(l => {
        st.isUri(i) ? LMn(l, [i], a) : (LMn(l, [{
          resource: i.uri,
          selection: i.symbol.range
        }], a), Ndh([{
          name: i.symbol.name,
          fsPath: i.uri.fsPath,
          range: i.symbol.range,
          kind: i.symbol.kind
        }], a)), s && r.editor && r.editor?.input && TD.getInstance().setData([new TR({
          editor: r.editor.input,
          groupId: r.editor.group.id
        })], TR.prototype);
      }), bbn(a, e, n));
    }
  });
}