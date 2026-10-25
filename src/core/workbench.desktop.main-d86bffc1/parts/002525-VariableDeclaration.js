var Yia = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.editorGroupParent = e, this.editorPanesParent = t, this.groupView = n, this.layoutService = i, this.instantiationService = r, this.workspaceTrustService = o, this.logService = a, this.dialogService = c, this.hostService = l, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidChangeSizeConstraints = this._register(new be()), this.onDidChangeSizeConstraints = this._onDidChangeSizeConstraints.event, this._activeEditorPane = null, this.editorPanes = [], this.mapEditorPaneToPendingSetInput = new Map(), this.activeEditorPaneDisposables = this._register(new We()), this.editorPanesRegistry = yn.as(Bh.EditorPane), this.editorOperation = this._register(new kus(s)), this.registerListeners();
  }
  get minimumWidth() {
    return this._activeEditorPane?.minimumWidth ?? Aye.width;
  }
  get minimumHeight() {
    return this._activeEditorPane?.minimumHeight ?? Aye.height;
  }
  get maximumWidth() {
    return this._activeEditorPane?.maximumWidth ?? uEt.width;
  }
  get maximumHeight() {
    return this._activeEditorPane?.maximumHeight ?? uEt.height;
  }
  get activeEditorPane() {
    return this._activeEditorPane;
  }
  registerListeners() {
    this._register(this.workspaceTrustService.onDidChangeTrust(() => this.onDidChangeWorkspaceTrust()));
  }
  onDidChangeWorkspaceTrust() {
    const e = this._activeEditorPane?.input,
      t = this._activeEditorPane?.options;
    e?.hasCapability(16) && this.groupView.openEditor(e, t);
  }
  async openEditor(e, t, n, i = Object.create(null)) {
    try {
      return await this.doOpenEditor(this.getEditorPaneDescriptor(e), e, t, n, i);
    } catch (r) {
      return t?.ignoreError ? {
        error: r
      } : this.doShowError(r, e, t, n, i);
    }
  }
  async doShowError(e, t, n, i, r) {
    this.logService.error(e);
    let s = !1;
    if (n?.source === SR.USER && (!J9t(e) || e.allowDialog) && (s = await this.doShowErrorDialog(e, t)), s) return {
      error: e
    };
    const o = {
      ...n
    };
    return Ia(e) || (o.error = e), {
      ...(await this.doOpenEditor(TOe.DESCRIPTOR, t, o, i, r)),
      error: e
    };
  }
  async doShowErrorDialog(e, t) {
    let n = Ws.Error,
      i,
      r = Rg(e),
      s;
    J9t(e) && (s = e.actions, n = e.forceSeverity ?? Ws.Error, e.forceMessage && (i = e.message, r = void 0)), i || (i = k(3695, null, t.getName()));
    const o = [];
    if (s && s.length > 0) for (const u of s) o.push({
      label: u.label,
      run: () => u
    });else o.push({
      label: k(3696, null),
      run: () => {}
    });
    let a;
    o.length === 1 && (a = {
      run: () => {
        c = !0;
      }
    });
    let c = !1;
    const {
      result: l
    } = await this.dialogService.prompt({
      type: n,
      message: i,
      detail: r,
      buttons: o,
      cancelButton: a
    });
    if (l) {
      const u = l.run();
      u instanceof Promise && u.catch(h => this.dialogService.error(Rg(h))), c = !0;
    }
    return c;
  }
  async doOpenEditor(e, t, n, i, r = Object.create(null)) {
    const s = this.doShowEditorPane(e),
      o = mS(),
      {
        changed: a,
        cancelled: c
      } = await this.doSetInput(s, t, n, r);
    return !c && !n?.silentOpen && ((!n || !n.preserveFocus) && this.shouldRestoreFocus(o) ? s.focus() : i?.preserveWindowOrder || this.hostService.moveTop(dee(this.groupView.windowId, !0).window)), {
      pane: s,
      changed: a,
      cancelled: c
    };
  }
  shouldRestoreFocus(e) {
    if (!this.layoutService.isRestored() || !e) return !0;
    const t = mS();
    return !!(!t || t === e.ownerDocument.body || e === t || !C5(t) || lw(t, this.editorGroupParent));
  }
  getEditorPaneDescriptor(e) {
    return e.hasCapability(16) && !this.workspaceTrustService.isWorkspaceTrusted() ? BIe.DESCRIPTOR : al(this.editorPanesRegistry.getEditorPane(e));
  }
  doShowEditorPane(e) {
    if (this._activeEditorPane && e.describes(this._activeEditorPane)) return this._activeEditorPane;
    this.doHideActiveEditorPane();
    const t = this.doCreateEditorPane(e);
    this.doSetActiveEditorPane(t);
    const n = al(t.getContainer());
    return this.editorPanesParent.appendChild(n), Jg(n), t.setVisible(!0), this.pagePosition && t.layout(new Pc(this.pagePosition.width, this.pagePosition.height), {
      top: this.pagePosition.top,
      left: this.pagePosition.left
    }), this.boundarySashes && t.setBoundarySashes(this.boundarySashes), t;
  }
  doCreateEditorPane(e) {
    const t = this.doInstantiateEditorPane(e);
    if (!t.getContainer()) {
      const n = ze(".editor-instance");
      this.editorPanesParent.appendChild(n);
      try {
        t.create(n);
      } catch (i) {
        throw n.remove(), xp(n), i;
      }
    }
    return t;
  }
  doInstantiateEditorPane(e) {
    const t = this.editorPanes.find(i => e.describes(i));
    if (t) return t;
    const n = this._register(e.instantiate(this.instantiationService, this.groupView));
    return this.editorPanes.push(n), n;
  }
  doSetActiveEditorPane(e) {
    this._activeEditorPane = e, this.activeEditorPaneDisposables.clear(), e && (this.activeEditorPaneDisposables.add(e.onDidChangeSizeConstraints(t => this._onDidChangeSizeConstraints.fire(t))), this.activeEditorPaneDisposables.add(e.onDidFocus(() => this._onDidFocus.fire()))), this._onDidChangeSizeConstraints.fire(void 0);
  }
  async doSetInput(e, t, n, i) {
    let r = e.input?.matches(t);
    if (r && !n?.forceReload) return this.mapEditorPaneToPendingSetInput.has(e) && (await this.mapEditorPaneToPendingSetInput.get(e)), r = e.input?.matches(t), r && e.setOptions(n), {
      changed: !1,
      cancelled: !r
    };
    const s = this.editorOperation.start(this.layoutService.isRestored() ? 800 : 3200);
    let o = !1;
    try {
      e.clearInput();
      const a = e.setInput(t, n, i, s.token);
      this.mapEditorPaneToPendingSetInput.set(e, a), await a, s.isCurrent() || (o = !0);
    } catch (a) {
      if (!s.isCurrent()) o = !0;else throw a;
    } finally {
      s.isCurrent() && this.mapEditorPaneToPendingSetInput.delete(e), s.stop();
    }
    return {
      changed: !r,
      cancelled: o
    };
  }
  doHideActiveEditorPane() {
    if (!this._activeEditorPane) return;
    this.editorOperation.stop(), this.safeRun(() => this._activeEditorPane?.clearInput()), this.safeRun(() => this._activeEditorPane?.setVisible(!1)), this.mapEditorPaneToPendingSetInput.delete(this._activeEditorPane);
    const e = this._activeEditorPane.getContainer();
    e && (e.remove(), xp(e)), this.doSetActiveEditorPane(null);
  }
  closeEditor(e) {
    this._activeEditorPane?.input && e.matches(this._activeEditorPane.input) && this.doHideActiveEditorPane();
  }
  setVisible(e) {
    this.safeRun(() => this._activeEditorPane?.setVisible(e));
  }
  layout(e) {
    this.pagePosition = e, this.safeRun(() => this._activeEditorPane?.layout(new Pc(e.width, e.height), e));
  }
  setBoundarySashes(e) {
    this.boundarySashes = e, this.safeRun(() => this._activeEditorPane?.setBoundarySashes(e));
  }
  safeRun(e) {
    try {
      e();
    } catch (t) {
      this.logService.error(t);
    }
  }
};
Yia = re([C(3, Vc), C(4, wt), C(5, _2), C(6, oE), C(7, Gn), C(8, Mc), C(9, ec)], Yia), I(), Jt(), we(), Sn(), nt(), sd(), Vn(), us(), Nc(), My(), JG(), ep(), O$e(), I(), Jt(), ow(), yee(), I(), Jt(), cw(), kx(), br(), Ar(), Ct(), we();
var Xia = class {},
  f2y = class {
    constructor(e, t, n, i) {
      this._disposables = new We(), this._onDidSelectItem = new be(), this._onDidFocusItem = new be(), this._onDidChangeFocus = new be(), this.onDidSelectItem = this._onDidSelectItem.event, this.onDidFocusItem = this._onDidFocusItem.event, this.onDidChangeFocus = this._onDidChangeFocus.event, this._items = new Array(), this._nodes = new Array(), this._freeNodes = new Array(), this._enabled = !0, this._focusedItemIdx = -1, this._selectedItemIdx = -1, this._pendingDimLayout = this._disposables.add(new on()), this._pendingLayout = this._disposables.add(new on()), this._domNode = document.createElement("div"), this._domNode.className = "monaco-breadcrumbs", this._domNode.tabIndex = 0, this._domNode.setAttribute("role", "list"), this._scrollable = new JO(this._domNode, {
        vertical: 2,
        horizontal: 1,
        horizontalScrollbarSize: t,
        useShadows: !1,
        scrollYToX: !0
      }), this._separatorIcon = n, this._disposables.add(this._scrollable), this._disposables.add(Xp(this._domNode, "click", o => this._onClick(o))), e.appendChild(this._scrollable.getDomNode());
      const r = pS(this._domNode);
      this._style(r, i);
      const s = uw(this._domNode);
      this._disposables.add(s), this._disposables.add(s.onDidBlur(o => this._onDidChangeFocus.fire(!1))), this._disposables.add(s.onDidFocus(o => this._onDidChangeFocus.fire(!0)));
    }
    setHorizontalScrollbarSize(e) {
      this._scrollable.updateOptions({
        horizontalScrollbarSize: e
      });
    }
    dispose() {
      this._disposables.dispose(), this._onDidSelectItem.dispose(), this._onDidFocusItem.dispose(), this._onDidChangeFocus.dispose(), this._domNode.remove(), Oo(this._items), this._items.length = 0, this._nodes.length = 0, this._freeNodes.length = 0;
    }
    layout(e) {
      e && Pc.equals(e, this._dimension) || (e ? this._pendingDimLayout.value = this._updateDimensions(e) : this._pendingLayout.value = this._updateScrollbar());
    }
    _updateDimensions(e) {
      const t = new We();
      return t.add(b3t(Ii(this._domNode), () => {
        this._dimension = e, this._domNode.style.width = `${e.width}px`, this._domNode.style.height = `${e.height}px`, t.add(this._updateScrollbar());
      })), t;
    }
    _updateScrollbar() {
      return Z7c(Ii(this._domNode), () => {
        Z7c(Ii(this._domNode), () => {
          this._scrollable.setRevealOnScroll(!1), this._scrollable.scanDomNode(), this._scrollable.setRevealOnScroll(!0);
        });
      });
    }
    _style(e, t) {
      let n = "";
      t.breadcrumbsBackground && (n += `.monaco-breadcrumbs { background-color: ${t.breadcrumbsBackground}}`), t.breadcrumbsForeground && (n += `.monaco-breadcrumbs .monaco-breadcrumb-item { color: ${t.breadcrumbsForeground}}
`), t.breadcrumbsFocusForeground && (n += `.monaco-breadcrumbs .monaco-breadcrumb-item.focused { color: ${t.breadcrumbsFocusForeground}}
`), t.breadcrumbsFocusAndSelectionForeground && (n += `.monaco-breadcrumbs .monaco-breadcrumb-item.focused.selected { color: ${t.breadcrumbsFocusAndSelectionForeground}}
`), t.breadcrumbsHoverForeground && (n += `.monaco-breadcrumbs:not(.disabled	) .monaco-breadcrumb-item:hover:not(.focused):not(.selected) { color: ${t.breadcrumbsHoverForeground}}
`), e.innerText = n;
    }
    setEnabled(e) {
      this._enabled = e, this._domNode.classList.toggle("disabled", !this._enabled);
    }
    domFocus() {
      const e = this._focusedItemIdx >= 0 ? this._focusedItemIdx : this._items.length - 1;
      e >= 0 && e < this._items.length ? this._focus(e, void 0) : this._domNode.focus();
    }
    isDOMFocused() {
      return SM(this._domNode);
    }
    getFocused() {
      return this._items[this._focusedItemIdx];
    }
    setFocused(e, t) {
      this._focus(this._items.indexOf(e), t);
    }
    focusPrev(e) {
      this._focusedItemIdx > 0 && this._focus(this._focusedItemIdx - 1, e);
    }
    focusNext(e) {
      this._focusedItemIdx + 1 < this._nodes.length && this._focus(this._focusedItemIdx + 1, e);
    }
    _focus(e, t) {
      this._focusedItemIdx = -1;
      for (let n = 0; n < this._nodes.length; n++) {
        const i = this._nodes[n];
        n !== e ? i.classList.remove("focused") : (this._focusedItemIdx = n, i.classList.add("focused"), i.focus());
      }
      this._reveal(this._focusedItemIdx, !0), this._onDidFocusItem.fire({
        type: "focus",
        item: this._items[this._focusedItemIdx],
        node: this._nodes[this._focusedItemIdx],
        payload: t
      });
    }
    reveal(e) {
      const t = this._items.indexOf(e);
      t >= 0 && this._reveal(t, !1);
    }
    revealLast() {
      this._reveal(this._items.length - 1, !1);
    }
    _reveal(e, t) {
      if (e < 0 || e >= this._nodes.length) return;
      const n = this._nodes[e];
      if (!n) return;
      const {
          width: i
        } = this._scrollable.getScrollDimensions(),
        {
          scrollLeft: r
        } = this._scrollable.getScrollPosition();
      (!t || n.offsetLeft > r + i || n.offsetLeft < r) && (this._scrollable.setRevealOnScroll(!1), this._scrollable.setScrollPosition({
        scrollLeft: n.offsetLeft
      }), this._scrollable.setRevealOnScroll(!0));
    }
    getSelection() {
      return this._items[this._selectedItemIdx];
    }
    setSelection(e, t) {
      this._select(this._items.indexOf(e), t);
    }
    _select(e, t) {
      this._selectedItemIdx = -1;
      for (let n = 0; n < this._nodes.length; n++) {
        const i = this._nodes[n];
        n !== e ? i.classList.remove("selected") : (this._selectedItemIdx = n, i.classList.add("selected"));
      }
      this._onDidSelectItem.fire({
        type: "select",
        item: this._items[this._selectedItemIdx],
        node: this._nodes[this._selectedItemIdx],
        payload: t
      });
    }
    getItems() {
      return this._items;
    }
    setItems(e) {
      let t,
        n = [];
      try {
        t = b4g(this._items, e, (i, r) => i.equals(r)), n = this._items.splice(t, this._items.length - t, ...e.slice(t)), this._render(t), Oo(n), Oo(e.slice(0, t)), this._focus(-1, void 0);
      } catch (i) {
        const r = new Error(`BreadcrumbsItem#setItems: newItems: ${e.length}, prefix: ${t}, removed: ${n.length}`);
        throw r.name = i.name, r.stack = i.stack, r;
      }
    }
    _render(e) {
      let t = !1;
      for (; e < this._items.length && e < this._nodes.length; e++) {
        const n = this._items[e],
          i = this._nodes[e];
        this._renderItem(n, i), t = !0;
      }
      for (; e < this._nodes.length;) {
        const n = this._nodes.pop();
        n && (this._freeNodes.push(n), n.remove(), t = !0);
      }
      for (; e < this._items.length; e++) {
        const n = this._items[e],
          i = this._freeNodes.length > 0 ? this._freeNodes.pop() : document.createElement("div");
        i && (this._renderItem(n, i), this._domNode.appendChild(i), this._nodes.push(i), t = !0);
      }
      t && this.layout(void 0);
    }
    _renderItem(e, t) {
      Hd(t), t.className = "";
      try {
        e.render(t);
      } catch (i) {
        t.innerText = "<<RENDER ERROR>>", console.error(i);
      }
      t.tabIndex = -1, t.setAttribute("role", "listitem"), t.classList.add("monaco-breadcrumb-item");
      const n = ze(Ft.asCSSSelector(this._separatorIcon));
      t.appendChild(n);
    }
    _onClick(e) {
      if (this._enabled) for (let t = e.target; t; t = t.parentElement) {
        const n = this._nodes.indexOf(t);
        if (n >= 0) {
          this._focus(n, e), this._select(n, e);
          break;
        }
      }
    }
  };
Kft(), Ff(), br(), gn(), Si(), Ct(), Hr(), we(), Ui(), Qt(), rr(), Ese(), ut(), Uu(), ni(), Sn(), dn(), ka(), pN(), Wi(), nt(), ob(), xu(), Em(), tc(), rf(), hh(), Nc(), Gc(), $i(), TH(), I(), Ct(), ut(), _h(), nt(), pr();
var xOe = vn("IEditorBreadcrumbsService"),
  v2y = class {
    constructor() {
      this._map = new Map();
    }
    register(e, t) {
      if (this._map.has(e)) throw new Error(`group (${e}) has already a widget`);
      return this._map.set(e, t), {
        dispose: () => this._map.delete(e)
      };
    }
    getWidget(e) {
      return this._map.get(e);
    }
  },
  jz = class {
    constructor() {}
    static _stub(t) {
      return {
        bindTo(n) {
          const i = new be(),
            r = n.onDidChangeConfiguration(s => {
              s.affectsConfiguration(t) && i.fire(void 0);
            });
          return new class {
            constructor() {
              this.name = t, this.onDidChange = i.event;
            }
            getValue(s) {
              return s ? n.getValue(t, s) : n.getValue(t);
            }
            updateValue(s, o) {
              return o ? n.updateValue(t, s, o) : n.updateValue(t, s);
            }
            dispose() {
              r.dispose(), i.dispose();
            }
          }();
        }
      };
    }
  };
jz.IsEnabled = jz._stub("breadcrumbs.enabled"), jz.UseQuickPick = jz._stub("breadcrumbs.useQuickPick"), jz.FilePath = jz._stub("breadcrumbs.filePath"), jz.SymbolPath = jz._stub("breadcrumbs.symbolPath"), jz.SymbolSortOrder = jz._stub("breadcrumbs.symbolSortOrder"), jz.Icons = jz._stub("breadcrumbs.icons"), jz.TitleScrollbarSizing = jz._stub("workbench.editor.titleScrollbarSizing"), jz.FileExcludes = jz._stub("files.exclude");
var DWe = jz;
yn.as(gu.Configuration).registerConfiguration({
  id: "breadcrumbs",
  title: k(3297, null),
  order: 101,
  type: "object",
  properties: {
    "breadcrumbs.enabled": {
      description: k(3298, null),
      type: "boolean",
      default: !0
    },
    "breadcrumbs.filePath": {
      description: k(3299, null),
      type: "string",
      default: "on",
      enum: ["on", "off", "last"],
      enumDescriptions: [k(3300, null), k(3301, null), k(3302, null)]
    },
    "breadcrumbs.symbolPath": {
      description: k(3303, null),
      type: "string",
      default: "on",
      enum: ["on", "off", "last"],
      enumDescriptions: [k(3304, null), k(3305, null), k(3306, null)]
    },
    "breadcrumbs.symbolSortOrder": {
      description: k(3307, null),
      type: "string",
      default: "position",
      scope: 6,
      enum: ["position", "name", "type"],
      enumDescriptions: [k(3308, null), k(3309, null), k(3310, null)]
    },
    "breadcrumbs.icons": {
      description: k(3311, null),
      type: "boolean",
      default: !0
    },
    "breadcrumbs.showFiles": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3312, null)
    },
    "breadcrumbs.showModules": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3313, null)
    },
    "breadcrumbs.showNamespaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3314, null)
    },
    "breadcrumbs.showPackages": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3315, null)
    },
    "breadcrumbs.showClasses": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3316, null)
    },
    "breadcrumbs.showMethods": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3317, null)
    },
    "breadcrumbs.showProperties": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3318, null)
    },
    "breadcrumbs.showFields": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3319, null)
    },
    "breadcrumbs.showConstructors": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3320, null)
    },
    "breadcrumbs.showEnums": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3321, null)
    },
    "breadcrumbs.showInterfaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3322, null)
    },
    "breadcrumbs.showFunctions": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3323, null)
    },
    "breadcrumbs.showVariables": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3324, null)
    },
    "breadcrumbs.showConstants": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3325, null)
    },
    "breadcrumbs.showStrings": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3326, null)
    },
    "breadcrumbs.showNumbers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3327, null)
    },
    "breadcrumbs.showBooleans": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3328, null)
    },
    "breadcrumbs.showArrays": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3329, null)
    },
    "breadcrumbs.showObjects": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3330, null)
    },
    "breadcrumbs.showKeys": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3331, null)
    },
    "breadcrumbs.showNull": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3332, null)
    },
    "breadcrumbs.showEnumMembers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3333, null)
    },
    "breadcrumbs.showStructs": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3334, null)
    },
    "breadcrumbs.showEvents": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3335, null)
    },
    "breadcrumbs.showOperators": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3336, null)
    },
    "breadcrumbs.showTypeParameters": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(3337, null)
    }
  }
}), I(), Lr(), ii(), Ct(), we(), hi(), Ui(), Sn(), Wi(), di(), xzt(), Tu(), wF();
var rSr = class {
    constructor(e, t, n = !1, i = !1) {
      this.uri = e, this.kind = t, this.isWorktreesFolder = n, this.isPlansFolder = i;
    }
  },
  sSr = class {
    constructor(e, t) {
      this.element = e, this.outline = t;
    }
  },
  Zia = class {
    constructor(e, t, n, i, r, s) {
      this.resource = e, this.editor = t, this._workspaceService = i, this._outlineService = r, this._pathService = s, this._disposables = new We(), this._currentOutline = new on(), this._outlineDisposables = new We(), this._onDidUpdate = new be(), this.onDidUpdate = this._onDidUpdate.event, this._cfgFilePath = DWe.FilePath.bindTo(n), this._cfgSymbolPath = DWe.SymbolPath.bindTo(n), this._disposables.add(this._cfgFilePath.onDidChange(o => this._onDidUpdate.fire(this))), this._disposables.add(this._cfgSymbolPath.onDidChange(o => this._onDidUpdate.fire(this))), this._workspaceService.onDidChangeWorkspaceFolders(this._onDidChangeWorkspaceFolders, this, this._disposables), this._fileInfo = this._initFilePathInfo(e), t && (this._bindToEditor(t), this._disposables.add(r.onDidChange(() => this._bindToEditor(t))), this._disposables.add(t.onDidChangeControl(() => this._bindToEditor(t)))), this._onDidUpdate.fire(this);
    }
    dispose() {
      this._disposables.dispose(), this._cfgFilePath.dispose(), this._cfgSymbolPath.dispose(), this._currentOutline.dispose(), this._outlineDisposables.dispose(), this._onDidUpdate.dispose();
    }
    isRelative() {
      return !!this._fileInfo.folder;
    }
    getElements() {
      let e = [];
      if (this._cfgFilePath.getValue() === "on" ? e = e.concat(this._fileInfo.path) : this._cfgFilePath.getValue() === "last" && this._fileInfo.path.length > 0 && (e = e.concat(this._fileInfo.path.slice(-1))), this._cfgSymbolPath.getValue() === "off" || !this._currentOutline.value) return e;
      const t = this._currentOutline.value.config.breadcrumbsDataSource.getBreadcrumbElements();
      for (let n = this._cfgSymbolPath.getValue() === "last" && t.length > 0 ? t.length - 1 : 0; n < t.length; n++) e.push(new sSr(t[n], this._currentOutline.value));
      return t.length === 0 && !this._currentOutline.value.isEmpty && e.push(new sSr(this._currentOutline.value, this._currentOutline.value)), e;
    }
    _initFilePathInfo(e) {
      if (i9e(e, ft.untitled, ft.data)) return {
        folder: void 0,
        path: []
      };
      const t = {
          folder: this._workspaceService.getWorkspaceFolder(e) ?? void 0,
          path: []
        },
        r = !!e.path.replace(/\\/g, "/").match(/\/.cursor\/worktrees(?:\/|$)/);
      let s = null;
      if (r) {
        let p = e;
        for (; p && p.path !== "/";) {
          const g = p.path.replace(/\\/g, "/");
          if (g.endsWith("/.cursor/worktrees") || g === "/.cursor/worktrees") {
            s = p;
            break;
          }
          const f = p.path.length;
          if (p = fl(p), p.path.length === f) break;
        }
      }
      const o = Loe(this._pathService.userHome({
          preferLocal: !0
        })),
        a = Sl.isEqualOrParent(e, o) && e.path.toLowerCase().endsWith(".plan.md"),
        c = e.path.toLowerCase(),
        l = !a && c.includes("/.cursor/plans/");
      let u = null;
      a && (u = fl(e));
      let h = e;
      for (; h && h.path !== "/" && !(t.folder && xc(t.folder.uri, h));) {
        const p = s !== null && xc(h, s),
          g = u !== null && xc(h, u);
        if (t.path.unshift(new rSr(h, t.path.length === 0 ? Mg.FILE : Mg.FOLDER, p, g)), p || g) break;
        const f = h.path.length;
        if (h = fl(h), h.path.length === f) break;
      }
      return t.folder && this._workspaceService.getWorkbenchState() === 3 && t.path.unshift(new rSr(t.folder.uri, Mg.ROOT_FOLDER, !1, !1)), t;
    }
    _onDidChangeWorkspaceFolders() {
      this._fileInfo = this._initFilePathInfo(this.resource), this._onDidUpdate.fire(this);
    }
    _bindToEditor(e) {
      const t = new So();
      this._currentOutline.clear(), this._outlineDisposables.clear(), this._outlineDisposables.add(en(() => t.dispose(!0))), this._outlineService.createOutline(e, 2, t.token).then(n => {
        t.token.isCancellationRequested && (n?.dispose(), n = void 0), this._currentOutline.value = n, this._onDidUpdate.fire(this), n && this._outlineDisposables.add(n.onDidChange(() => this._onDidUpdate.fire(this)));
      }).catch(n => {
        this._onDidUpdate.fire(this), Vr(n);
      });
    }
  };
Zia = re([C(2, qt), C(3, ei), C(4, R1t), C(5, ql)], Zia), I(), Fnt(), ii(), Ct(), Ky(), ZD(), we(), ga(), Ui(), Qt(), Sn(), Wi(), nt(), Em(), oc(), di(), TH(), us(), ut(), $i(), L_(), hi();
var oSr = class {
  constructor(e, t, n, i, r) {
    this.resource = t, this._instantiationService = n, this._themeService = i, this._configurationService = r, this._disposables = new We(), this._fakeEvent = new UIEvent("fakeEvent"), this._onWillPickElement = new be(), this.onWillPickElement = this._onWillPickElement.event, this._previewDispoables = new on(), this._domNode = document.createElement("div"), this._domNode.className = "monaco-breadcrumbs-picker show-file-icons", e.appendChild(this._domNode);
  }
  dispose() {
    this._disposables.dispose(), this._previewDispoables.dispose(), this._onWillPickElement.dispose(), this._domNode.remove(), setTimeout(() => this._tree.dispose(), 0);
  }
  async show(e, t, n, i, r) {
    const o = this._themeService.getColorTheme().getColor(jss);
    this._arrow = document.createElement("div"), this._arrow.className = "arrow", this._arrow.style.borderColor = `transparent transparent ${o ? o.toString() : ""}`, this._domNode.appendChild(this._arrow), this._treeContainer = document.createElement("div"), this._treeContainer.style.background = o ? o.toString() : "", this._treeContainer.style.paddingTop = "2px", this._treeContainer.style.borderRadius = "3px", this._treeContainer.style.boxShadow = `0 0 8px 2px ${this._themeService.getColorTheme().getColor(ive)}`, this._treeContainer.style.border = `1px solid ${this._themeService.getColorTheme().getColor(D9e)}`, this._domNode.appendChild(this._treeContainer), this._layoutInfo = {
      maxHeight: t,
      width: n,
      arrowSize: i,
      arrowOffset: r,
      inputHeight: 0
    }, this._tree = this._createTree(this._treeContainer, e), this._disposables.add(this._tree.onDidOpen(async a => {
      const {
        element: c,
        editorOptions: l,
        sideBySide: u
      } = a;
      await this._revealElement(c, {
        ...l,
        preserveFocus: !1
      }, u);
    })), this._disposables.add(this._tree.onDidChangeFocus(a => {
      this._previewDispoables.value = this._previewElement(a.elements[0]);
    })), this._disposables.add(this._tree.onDidChangeContentHeight(() => {
      this._layout();
    })), this._domNode.focus();
    try {
      await this._setInput(e), this._layout();
    } catch (a) {
      Vr(a);
    }
  }
  _layout() {
    const e = 2 * this._layoutInfo.arrowSize,
      t = Math.min(this._layoutInfo.maxHeight - e, this._tree.contentHeight),
      n = t + e;
    this._domNode.style.height = `${n}px`, this._domNode.style.width = `${this._layoutInfo.width}px`, this._arrow.style.top = `-${2 * this._layoutInfo.arrowSize}px`, this._arrow.style.borderWidth = `${this._layoutInfo.arrowSize}px`, this._arrow.style.marginLeft = `${this._layoutInfo.arrowOffset}px`, this._treeContainer.style.height = `${t}px`, this._treeContainer.style.width = `${this._layoutInfo.width}px`, this._tree.layout(t, this._layoutInfo.width);
  }
  restoreViewState() {}
};
oSr = re([C(2, wt), C(3, Gr), C(4, qt)], oSr);
var _2y = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return "FileStat";
    }
  },
  b2y = class {
    getId(e) {
      return Ae.isUri(e) ? e.toString() : pBt(e) ? e.id : jCe(e) ? e.uri.toString() : e.resource.toString();
    }
  },
  Qia = class {
    constructor(e, t) {
      this._fileService = e, this._editorService = t;
    }
    hasChildren(e) {
      return Ae.isUri(e) || pBt(e) || jCe(e) || e.isDirectory;
    }
    async getChildren(e) {
      if (pBt(e)) return e.folders;
      let t;
      jCe(e) ? t = e.uri : Ae.isUri(e) ? t = e : t = e.resource;
      const i = (await this._fileService.resolve(t)).children ?? [];
      if (_o(t) === "plans" && _o(fl(t)) === ".cursor") {
        const o = this._editorService.getEditors(0).map(u => u.editor.resource).filter(u => u !== void 0 && u.scheme === ft.cursorPlan),
          a = [];
        for (const u of o) try {
          const h = await this._fileService.stat(u),
            p = {
              resource: u,
              name: _o(u),
              isFile: !0,
              isDirectory: !1,
              isSymbolicLink: !1,
              mtime: h.mtime,
              ctime: h.ctime,
              size: h.size,
              readonly: !1,
              locked: !1,
              children: void 0,
              etag: `${h.mtime}`
            };
          a.push(p);
        } catch {}
        const c = new Set(i.map(u => u.name)),
          l = a.filter(u => !c.has(u.name));
        return [...i, ...l];
      }
      return i;
    }
  };
Qia = re([C(0, Mi), C(1, hn)], Qia);
var Jia = class {
  constructor(e, t) {
    this._labels = e, this._configService = t, this.templateId = "FileStat";
  }
  renderTemplate(e) {
    return this._labels.create(e, {
      supportHighlights: !0
    });
  }
  renderElement(e, t, n) {
    const i = this._configService.getValue("explorer.decorations"),
      {
        element: r
      } = e;
    let s, o;
    jCe(r) ? (s = r.uri, o = Mg.ROOT_FOLDER) : (s = r.resource, o = r.isDirectory ? Mg.FOLDER : Mg.FILE), n.setFile(s, {
      fileKind: o,
      hidePath: !0,
      fileDecorations: i,
      matches: LE(e.filterData),
      extraClasses: ["picker-item"]
    });
  }
  disposeTemplate(e) {
    e.dispose();
  }
};
Jia = re([C(1, qt)], Jia);
var y2y = class {
    getKeyboardNavigationLabel(e) {
      return e.name;
    }
  },
  S2y = class {
    getWidgetAriaLabel() {
      return k(3349, null);
    }
    getAriaLabel(e) {
      return e.name;
    }
  },
  era = class {
    constructor(e, t) {
      this._workspaceService = e, this._cachedExpressions = new Map(), this._disposables = new We();
      const n = DWe.FileExcludes.bindTo(t),
        i = () => {
          e.getWorkspace().folders.forEach(r => {
            const s = n.getValue({
              resource: r.uri
            });
            if (!s) return;
            const o = {};
            for (const a in s) {
              if (typeof s[a] != "boolean") continue;
              const c = a.indexOf("**/") !== 0 ? su.join(r.uri.path, a) : a;
              o[c] = s[a];
            }
            this._cachedExpressions.set(r.uri.toString(), $oe(o));
          });
        };
      i(), this._disposables.add(n), this._disposables.add(n.onDidChange(i)), this._disposables.add(e.onDidChangeWorkspaceFolders(i));
    }
    dispose() {
      this._disposables.dispose();
    }
    filter(e, t) {
      if (jCe(e)) return !0;
      const n = this._workspaceService.getWorkspaceFolder(e.resource);
      return !n || !this._cachedExpressions.has(n.uri.toString()) ? !0 : !this._cachedExpressions.get(n.uri.toString())(Z5e(n.uri.path, e.resource.path), _o(e.resource));
    }
  };
era = re([C(0, ei), C(1, qt)], era);
var k2y = class {
    compare(e, t) {
      return jCe(e) && jCe(t) ? e.index - t.index : e.isDirectory === t.isDirectory ? eNe(e.name, t.name) : e.isDirectory ? -1 : 1;
    }
  },
  tra = class extends oSr {
    constructor(e, t, n, i, r, s, o) {
      super(e, t, n, i, r), this._workspaceService = s, this._editorService = o;
    }
    _createTree(e) {
      this._treeContainer.classList.add("file-icon-themable-tree"), this._treeContainer.classList.add("show-file-icons");
      const t = i => {
        this._treeContainer.classList.toggle("align-icons-and-twisties", i.hasFileIcons && !i.hasFolderIcons), this._treeContainer.classList.toggle("hide-arrows", i.hidesExplorerArrows === !0);
      };
      this._disposables.add(this._themeService.onDidFileIconThemeChange(t)), t(this._themeService.getFileIconTheme());
      const n = this._instantiationService.createInstance(CH, UEt);
      return this._disposables.add(n), this._instantiationService.createInstance(qU, "BreadcrumbsFilePicker", e, new _2y(), [this._instantiationService.createInstance(Jia, n)], this._instantiationService.createInstance(Qia), {
        multipleSelectionSupport: !1,
        sorter: new k2y(),
        filter: this._instantiationService.createInstance(era),
        identityProvider: new b2y(),
        keyboardNavigationLabelProvider: new y2y(),
        accessibilityProvider: this._instantiationService.createInstance(S2y),
        showNotFoundMessage: !1,
        overrideStyles: {
          listBackground: jss
        }
      });
    }
    async _setInput(e) {
      const {
        uri: t,
        kind: n
      } = e;
      let i;
      if (n === Mg.ROOT_FOLDER) i = this._workspaceService.getWorkspace();else if (t.scheme === ft.cursorPlan) {
        const o = this._workspaceService.getWorkspace();
        if (o.folders.length > 0) {
          const a = o.folders[0].uri;
          i = Ae.joinPath(a, ".cursor", "plans");
        } else i = fl(t);
      } else i = fl(t);
      const r = this._tree;
      await r.setInput(i);
      let s;
      for (const {
        element: o
      } of r.getNode().children) if (jCe(o) && xc(o.uri, t)) {
        s = o;
        break;
      } else if (xc(o.resource, t)) {
        s = o;
        break;
      }
      s && (r.reveal(s, .5), r.setFocus([s], this._fakeEvent)), r.domFocus();
    }
    _previewElement(e) {
      return Ee.None;
    }
    async _revealElement(e, t, n) {
      return !jCe(e) && e.isFile ? (this._onWillPickElement.fire(), await this._editorService.openEditor({
        resource: e.resource,
        options: t
      }, n ? cb : void 0), !0) : !1;
    }
  };
tra = re([C(2, wt), C(3, Gr), C(4, qt), C(5, ei), C(6, hn)], tra);
var nra = class {
  constructor(e, t, n) {
    this.comparator = e, this._order = n.getValue(t, "breadcrumbs.symbolSortOrder");
  }
  compare(e, t) {
    return this._order === "name" ? this.comparator.compareByName(e, t) : this._order === "type" ? this.comparator.compareByType(e, t) : this.comparator.compareByPosition(e, t);
  }
};
nra = re([C(2, Fv)], nra);