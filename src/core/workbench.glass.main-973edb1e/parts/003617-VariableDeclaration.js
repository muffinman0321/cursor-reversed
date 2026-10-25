var Tfe = class {
  constructor(t, e, n, i, r) {
    this._editor = t, this._contextKeyService = e, this._storageService = n, this._editorService = i, this._instantiationService = r, this._dispoables = new Pt(), this._sessionDisposables = new Pt(), this._ctxIsVisible = sQi.bindTo(this._contextKeyService), this._ctxHasProvider = eeu.bindTo(this._contextKeyService), this._ctxDirection = oQi.bindTo(this._contextKeyService), this._dispoables.add(sn.any(t.onDidChangeModel, t.onDidChangeModelLanguage, _zi.onDidChange)(() => {
      this._ctxHasProvider.set(t.hasModel() && _zi.has(t.getModel()));
    })), this._dispoables.add(this._sessionDisposables);
  }
  static get(t) {
    return t.getContribution(Tfe.Id);
  }
  dispose() {
    this._ctxHasProvider.reset(), this._ctxIsVisible.reset(), this._dispoables.dispose();
  }
  async startCallHierarchyFromEditor() {
    if (this._sessionDisposables.clear(), !this._editor.hasModel()) return;
    const t = this._editor.getModel(),
      e = this._editor.getPosition();
    if (!_zi.has(t)) return;
    const n = new Al(),
      i = U7c.create(t, e, n.token),
      r = qEI(this._storageService.get(Tfe._StorageDirection, 0, "incomingCalls"));
    this._showCallHierarchyWidget(e, r, i, n);
  }
  async startCallHierarchyFromCallHierarchy() {
    if (!this._widget) return;
    const t = this._widget.getModel(),
      e = this._widget.getFocused();
    if (!e || !t) return;
    const n = await this._editorService.openCodeEditor({
      resource: e.item.uri
    }, this._editor);
    if (!n) return;
    const i = t.fork(e.item);
    this._sessionDisposables.clear(), Tfe.get(n)?._showCallHierarchyWidget(zt.lift(i.root.selectionRange).getStartPosition(), this._widget.direction, Promise.resolve(i), new Al());
  }
  _showCallHierarchyWidget(t, e, n, i) {
    this._ctxIsVisible.set(!0), this._ctxDirection.set(e), sn.any(this._editor.onDidChangeModel, this._editor.onDidChangeModelLanguage)(this.endCallHierarchy, this, this._sessionDisposables), this._widget = this._instantiationService.createInstance(hNt, this._editor, t, e), this._widget.showLoading(), this._sessionDisposables.add(this._widget.onDidClose(() => {
      this.endCallHierarchy(), this._storageService.store(Tfe._StorageDirection, this._widget.direction, 0, 0);
    })), this._sessionDisposables.add({
      dispose() {
        i.dispose(!0);
      }
    }), this._sessionDisposables.add(this._widget), n.then(r => {
      if (i.token.isCancellationRequested) {
        r?.dispose();
        return;
      }
      r ? (this._sessionDisposables.add(r), this._widget.showModel(r)) : this._widget.showMessage(D(4896, null));
    }).catch(r => {
      if (Ra(r)) {
        this.endCallHierarchy();
        return;
      }
      this._widget.showMessage(D(4897, null));
    });
  }
  showOutgoingCalls() {
    this._widget?.updateDirection("outgoingCalls"), this._ctxDirection.set("outgoingCalls");
  }
  showIncomingCalls() {
    this._widget?.updateDirection("incomingCalls"), this._ctxDirection.set("incomingCalls");
  }
  endCallHierarchy() {
    this._sessionDisposables.clear(), this._ctxIsVisible.set(!1), this._editor.focus();
  }
};
Tfe.Id = "callHierarchy", Tfe._StorageDirection = "callHierarchy/defaultDirection", Tfe = Ae([F(1, Dr), F(2, yi), F(3, Xu), F(4, _n)], Tfe), nv(Tfe.Id, Tfe, 0), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.showCallHierarchy",
      title: xt(4901, "Peek Call Hierarchy"),
      menu: {
        id: Nt.EditorContextPeek,
        group: "navigation",
        order: 1e3,
        when: ft.and(eeu, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated())
      },
      keybinding: {
        when: ui.editorTextFocus,
        weight: 200,
        primary: dt.Shift + dt.Alt + Xe.KeyH
      },
      precondition: ft.and(eeu, qj.notInPeekEditor),
      f1: !0
    });
  }
  async runEditorCommand(e, n) {
    return Tfe.get(n)?.startCallHierarchyFromEditor();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.showIncomingCalls",
      title: xt(4902, "Show Incoming Calls"),
      icon: Xa("callhierarchy-incoming", yt.callIncoming, D(4898, null)),
      precondition: ft.and(sQi, oQi.isEqualTo("outgoingCalls")),
      keybinding: {
        weight: 200,
        primary: dt.Shift + dt.Alt + Xe.KeyH
      },
      menu: {
        id: hNt.TitleMenu,
        when: oQi.isEqualTo("outgoingCalls"),
        order: 1
      }
    });
  }
  runEditorCommand(t, e) {
    return Tfe.get(e)?.showIncomingCalls();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.showOutgoingCalls",
      title: xt(4903, "Show Outgoing Calls"),
      icon: Xa("callhierarchy-outgoing", yt.callOutgoing, D(4899, null)),
      precondition: ft.and(sQi, oQi.isEqualTo("incomingCalls")),
      keybinding: {
        weight: 200,
        primary: dt.Shift + dt.Alt + Xe.KeyH
      },
      menu: {
        id: hNt.TitleMenu,
        when: oQi.isEqualTo("incomingCalls"),
        order: 1
      }
    });
  }
  runEditorCommand(t, e) {
    return Tfe.get(e)?.showOutgoingCalls();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.refocusCallHierarchy",
      title: xt(4904, "Refocus Call Hierarchy"),
      precondition: sQi,
      keybinding: {
        weight: 200,
        primary: dt.Shift + Xe.Enter
      }
    });
  }
  async runEditorCommand(t, e) {
    return Tfe.get(e)?.startCallHierarchyFromCallHierarchy();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.closeCallHierarchy",
      title: D(4900, null),
      icon: yt.close,
      precondition: sQi,
      keybinding: {
        weight: 210,
        primary: Xe.Escape,
        when: ft.not("config.editor.stablePeek")
      },
      menu: {
        id: hNt.TitleMenu,
        order: 1e3
      }
    });
  }
  runEditorCommand(t, e) {
    return Tfe.get(e)?.endCallHierarchy();
  }
}), E(), fo(), vs(), bi(), qt(), Oa(), Ve(), Fd(), lf(), Js(), Yve(), Lt(), ss(), Vi(), kt(), er(), E(), qn(), wRe(), DHe(), fo(), pb(), qt(), Ve(), A0e(), Js(), Jw(), Pm(), Yve(), Lt(), RC(), ss(), Vi(), kt(), g2(), er(), jl(), E(), fo(), hF(), rit(), Ey(), Da(), Js(), Lt(), na();
var IZs = class {
    constructor(t, e, n) {
      this.item = t, this.model = e, this.parent = n;
    }
    static compare(t, e) {
      let n = cZ(t.item.uri.toString(), e.item.uri.toString());
      return n === 0 && (n = zt.compareRangesUsingStarts(t.item.range, e.item.range)), n;
    }
  },
  zEI = class {
    constructor(t) {
      this.getDirection = t;
    }
    hasChildren() {
      return !0;
    }
    async getChildren(t) {
      if (t instanceof j7c) return t.roots.map(i => new IZs(i, t, void 0));
      const {
        model: e,
        item: n
      } = t;
      return this.getDirection() === "supertypes" ? (await e.provideSupertypes(n, Qs.None)).map(i => new IZs(i, e, t)) : (await e.provideSubtypes(n, Qs.None)).map(i => new IZs(i, e, t));
    }
  },
  VEI = class {
    compare(t, e) {
      return IZs.compare(t, e);
    }
  },
  KEI = class {
    constructor(t) {
      this.getDirection = t;
    }
    getId(t) {
      let e = this.getDirection() + JSON.stringify(t.item.uri) + JSON.stringify(t.item.range);
      return t.parent && (e += this.getId(t.parent)), e;
    }
  },
  YEI = class {
    constructor(t, e) {
      this.icon = t, this.label = e;
    }
  },
  S5b = class cgy {
    constructor() {
      this.templateId = cgy.id;
    }
    renderTemplate(e) {
      e.classList.add("typehierarchy-element");
      const n = document.createElement("div");
      e.appendChild(n);
      const i = new ERe(e, {
        supportHighlights: !0
      });
      return new YEI(n, i);
    }
    renderElement(e, n, i) {
      const {
          element: r,
          filterData: s
        } = e,
        o = r.item.tags?.includes(1);
      i.icon.classList.add("inline", ...ni.asClassNameArray(hHe.toIcon(r.item.kind))), i.label.setLabel(r.item.name, r.item.detail, {
        labelEscapeNewLines: !0,
        matches: _0e(s),
        strikethrough: o
      });
    }
    disposeTemplate(e) {
      e.label.dispose();
    }
  };
S5b.id = "TypeRenderer";
var k5b = S5b,
  XEI = class {
    getHeight(t) {
      return 22;
    }
    getTemplateId(t) {
      return k5b.id;
    }
  },
  QEI = class {
    constructor(t) {
      this.getDirection = t;
    }
    getWidgetAriaLabel() {
      return D(11403, null);
    }
    getAriaLabel(t) {
      return this.getDirection() === "supertypes" ? D(11404, null, t.item.name) : D(11405, null, t.item.name);
    }
  };
$o();
var w5b = class {
    constructor(t, e) {
      this.ratio = t, this.height = e;
    }
    static store(t, e) {
      e.store("typeHierarchyPeekLayout", JSON.stringify(t), 0, 1);
    }
    static retrieve(t) {
      const e = t.get("typeHierarchyPeekLayout", 0, "{}"),
        n = {
          ratio: .7,
          height: 17
        };
      try {
        return {
          ...n,
          ...JSON.parse(e)
        };
      } catch {
        return n;
      }
    }
  },
  ZEI = class extends LHe {},
  pNt = class extends Znt {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(t, {
        showFrame: !0,
        showArrow: !0,
        isResizeable: !0,
        isAccessible: !0
      }, u), this._where = e, this._direction = n, this._peekViewService = r, this._editorService = s, this._textModelService = o, this._storageService = a, this._menuService = l, this._contextKeyService = c, this._instantiationService = u, this._treeViewStates = new Map(), this._previewDisposable = new Pt(), this.create(), this._peekViewService.addExclusiveWidget(t, this), this._applyTheme(i.getColorTheme()), this._disposables.add(i.onDidColorThemeChange(this._applyTheme, this)), this._disposables.add(this._previewDisposable);
    }
    dispose() {
      w5b.store(this._layoutInfo, this._storageService), this._splitView.dispose(), this._tree.dispose(), this._editor.dispose(), super.dispose();
    }
    get direction() {
      return this._direction;
    }
    _applyTheme(t) {
      const e = t.getColor(Ybn) || hs.transparent;
      this.style({
        arrowColor: e,
        frameColor: e,
        headerBackgroundColor: t.getColor(L8t) || hs.transparent,
        primaryHeadingColor: t.getColor(O8t),
        secondaryHeadingColor: t.getColor(F8t)
      });
    }
    _fillHead(t) {
      super._fillHead(t, !0);
      const e = this._menuService.createMenu(pNt.TitleMenu, this._contextKeyService),
        n = () => {
          const i = Vnt(e.getActions());
          this._actionbarWidget.clear(), this._actionbarWidget.push(i, {
            label: !1,
            icon: !0
          });
        };
      this._disposables.add(e), this._disposables.add(e.onDidChange(n)), n();
    }
    _fillBody(t) {
      this._layoutInfo = w5b.retrieve(this._storageService), this._dim = new ed(0, 0), this._parent = t, t.classList.add("type-hierarchy");
      const e = document.createElement("div");
      e.classList.add("message"), t.appendChild(e), this._message = e, this._message.tabIndex = 0;
      const n = document.createElement("div");
      n.classList.add("results"), t.appendChild(n), this._splitView = new kRe(n, {
        orientation: D_.HORIZONTAL
      });
      const i = document.createElement("div");
      i.classList.add("editor"), n.appendChild(i);
      const r = {
        scrollBeyondLastLine: !1,
        scrollbar: {
          verticalScrollbarSize: 14,
          horizontal: "auto",
          useShadows: !0,
          verticalHasArrows: !1,
          horizontalHasArrows: !1,
          alwaysConsumeMouseWheel: !1
        },
        overviewRulerLanes: 2,
        fixedOverflowWidgets: !0,
        minimap: {
          enabled: !1
        }
      };
      this._editor = this._instantiationService.createInstance(Kve, i, r, {}, this.editor);
      const s = document.createElement("div");
      s.classList.add("tree"), n.appendChild(s);
      const o = {
        sorter: new VEI(),
        accessibilityProvider: new QEI(() => this._direction),
        identityProvider: new KEI(() => this._direction),
        expandOnlyOnTwistieClick: !0,
        overrideStyles: {
          listBackground: RPr
        }
      };
      this._tree = this._instantiationService.createInstance(ZEI, "TypeHierarchyPeek", s, new XEI(), [this._instantiationService.createInstance(k5b)], this._instantiationService.createInstance(zEI, () => this._direction), o), this._splitView.addView({
        onDidChange: sn.None,
        element: i,
        minimumSize: 200,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._editor.layout({
            height: this._dim.height,
            width: a
          });
        }
      }, B8.Distribute), this._splitView.addView({
        onDidChange: sn.None,
        element: s,
        minimumSize: 100,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._tree.layout(this._dim.height, a);
        }
      }, B8.Distribute), this._disposables.add(this._splitView.onDidSashChange(() => {
        this._dim.width && (this._layoutInfo.ratio = this._splitView.getViewSize(0) / this._dim.width);
      })), this._disposables.add(this._tree.onDidChangeFocus(this._updatePreview, this)), this._disposables.add(this._editor.onMouseDown(a => {
        const {
          event: l,
          target: c
        } = a;
        if (l.detail !== 2) return;
        const [u] = this._tree.getFocus();
        u && (this.dispose(), this._editorService.openEditor({
          resource: u.item.uri,
          options: {
            selection: c.range
          }
        }));
      })), this._disposables.add(this._tree.onMouseDblClick(a => {
        a.target !== eit.Twistie && a.element && (this.dispose(), this._editorService.openEditor({
          resource: a.element.item.uri,
          options: {
            selection: a.element.item.selectionRange,
            pinned: !0
          }
        }));
      })), this._disposables.add(this._tree.onDidChangeSelection(a => {
        const [l] = a.elements;
        l && r0e(a.browserEvent) && (this.dispose(), this._editorService.openEditor({
          resource: l.item.uri,
          options: {
            selection: l.item.selectionRange,
            pinned: !0
          }
        }));
      }));
    }
    async _updatePreview() {
      const [t] = this._tree.getFocus();
      if (!t) return;
      this._previewDisposable.clear();
      const e = z4t(this._previewDisposable),
        n = {
          description: "type-hierarchy-decoration",
          stickiness: 1,
          className: "type-decoration",
          overviewRuler: {
            color: jI(Vta),
            position: aO.Center
          }
        };
      let i;
      this._direction === "supertypes" ? i = t.parent ? t.parent.item.uri : t.model.root.uri : i = t.item.uri;
      const r = await this._textModelService.createModelReference(i);
      if (e.isCancellationRequested) {
        r.dispose();
        return;
      }
      this._editor.setModel(r.object.textEditorModel);
      const s = [];
      let o;
      const a = {
        uri: t.item.uri,
        range: t.item.selectionRange
      };
      if (a.uri.toString() === i.toString() && (s.push({
        range: a.range,
        options: n
      }), o = o ? zt.plusRange(a.range, o) : a.range), o) {
        this._editor.revealRangeInCenter(o, 1);
        const c = this._editor.createDecorationsCollection(s);
        this._previewDisposable.add(On(() => c.clear()));
      }
      this._previewDisposable.add(r);
      const l = this._direction === "supertypes" ? D(11398, null, t.model.root.name) : D(11399, null, t.model.root.name);
      this.setTitle(l);
    }
    showLoading() {
      this._parent.dataset.state = "loading", this.setTitle(D(11400, null)), this._show();
    }
    showMessage(t) {
      this._parent.dataset.state = "message", this.setTitle(""), this.setMetaTitle(""), this._message.innerText = t, this._show(), this._message.focus();
    }
    async showModel(t) {
      this._show();
      const e = this._treeViewStates.get(this._direction);
      await this._tree.setInput(t, e);
      const n = this._tree.getNode(t).children[0];
      await this._tree.expand(n.element), n.children.length === 0 ? this.showMessage(this._direction === "supertypes" ? D(11401, null, t.root.name) : D(11402, null, t.root.name)) : (this._parent.dataset.state = "data", (!e || this._tree.getFocus().length === 0) && this._tree.setFocus([n.children[0].element]), this._tree.domFocus(), this._updatePreview());
    }
    getModel() {
      return this._tree.getInput();
    }
    getFocused() {
      return this._tree.getFocus()[0];
    }
    async updateDirection(t) {
      const e = this._tree.getInput();
      e && t !== this._direction && (this._treeViewStates.set(this._direction, this._tree.getViewState()), this._direction = t, await this.showModel(e));
    }
    _show() {
      this._isShowing || (this.editor.revealLineInCenterIfOutsideViewport(this._where.lineNumber, 0), super.show(zt.fromPositions(this._where), this._layoutInfo.height));
    }
    _onWidth(t) {
      this._dim && this._doLayoutBody(this._dim.height, t);
    }
    _doLayoutBody(t, e) {
      (this._dim.height !== t || this._dim.width !== e) && (super._doLayoutBody(t, e), this._dim = new ed(e, t), this._layoutInfo.height = this._viewZone ? this._viewZone.heightInLines : this._layoutInfo.height, this._splitView.layout(e), this._splitView.resizeView(0, e * this._layoutInfo.ratio));
    }
  };
pNt.TitleMenu = new Nt("typehierarchy/title"), pNt = Ae([F(3, Ul), F(4, hui), F(5, mr), F(6, zh), F(7, yi), F(8, Db), F(9, Dr), F(10, _n)], pNt);
var teu = new pn("editorHasTypeHierarchyProvider", !1, D(11388, null)),
  aQi = new pn("typeHierarchyVisible", !1, D(11389, null)),
  lQi = new pn("typeHierarchyDirection", void 0, {
    type: "string",
    description: D(11390, null)
  });
function JEI(t) {
  return t === "subtypes" || t === "supertypes" ? t : "subtypes";
}
var Efe = class {
  constructor(t, e, n, i, r) {
    this._editor = t, this._contextKeyService = e, this._storageService = n, this._editorService = i, this._instantiationService = r, this._disposables = new Pt(), this._sessionDisposables = new Pt(), this._ctxHasProvider = teu.bindTo(this._contextKeyService), this._ctxIsVisible = aQi.bindTo(this._contextKeyService), this._ctxDirection = lQi.bindTo(this._contextKeyService), this._disposables.add(sn.any(t.onDidChangeModel, t.onDidChangeModelLanguage, yzi.onDidChange)(() => {
      this._ctxHasProvider.set(t.hasModel() && yzi.has(t.getModel()));
    })), this._disposables.add(this._sessionDisposables);
  }
  static get(t) {
    return t.getContribution(Efe.Id);
  }
  dispose() {
    this._disposables.dispose();
  }
  async startTypeHierarchyFromEditor() {
    if (this._sessionDisposables.clear(), !this._editor.hasModel()) return;
    const t = this._editor.getModel(),
      e = this._editor.getPosition();
    if (!yzi.has(t)) return;
    const n = new Al(),
      i = j7c.create(t, e, n.token),
      r = JEI(this._storageService.get(Efe._storageDirectionKey, 0, "subtypes"));
    this._showTypeHierarchyWidget(e, r, i, n);
  }
  _showTypeHierarchyWidget(t, e, n, i) {
    this._ctxIsVisible.set(!0), this._ctxDirection.set(e), sn.any(this._editor.onDidChangeModel, this._editor.onDidChangeModelLanguage)(this.endTypeHierarchy, this, this._sessionDisposables), this._widget = this._instantiationService.createInstance(pNt, this._editor, t, e), this._widget.showLoading(), this._sessionDisposables.add(this._widget.onDidClose(() => {
      this.endTypeHierarchy(), this._storageService.store(Efe._storageDirectionKey, this._widget.direction, 0, 0);
    })), this._sessionDisposables.add({
      dispose() {
        i.dispose(!0);
      }
    }), this._sessionDisposables.add(this._widget), n.then(r => {
      if (i.token.isCancellationRequested) {
        r?.dispose();
        return;
      }
      r ? (this._sessionDisposables.add(r), this._widget.showModel(r)) : this._widget.showMessage(D(11391, null));
    }).catch(r => {
      if (Ra(r)) {
        this.endTypeHierarchy();
        return;
      }
      this._widget.showMessage(D(11392, null));
    });
  }
  async startTypeHierarchyFromTypeHierarchy() {
    if (!this._widget) return;
    const t = this._widget.getModel(),
      e = this._widget.getFocused();
    if (!e || !t) return;
    const n = await this._editorService.openCodeEditor({
      resource: e.item.uri
    }, this._editor);
    if (!n) return;
    const i = t.fork(e.item);
    this._sessionDisposables.clear(), Efe.get(n)?._showTypeHierarchyWidget(zt.lift(i.root.selectionRange).getStartPosition(), this._widget.direction, Promise.resolve(i), new Al());
  }
  showSupertypes() {
    this._widget?.updateDirection("supertypes"), this._ctxDirection.set("supertypes");
  }
  showSubtypes() {
    this._widget?.updateDirection("subtypes"), this._ctxDirection.set("subtypes");
  }
  endTypeHierarchy() {
    this._sessionDisposables.clear(), this._ctxIsVisible.set(!1), this._editor.focus();
  }
};
Efe.Id = "typeHierarchy", Efe._storageDirectionKey = "typeHierarchy/defaultDirection", Efe = Ae([F(1, Dr), F(2, yi), F(3, Xu), F(4, _n)], Efe), nv(Efe.Id, Efe, 0), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.showTypeHierarchy",
      title: xt(11394, "Peek Type Hierarchy"),
      menu: {
        id: Nt.EditorContextPeek,
        group: "navigation",
        order: 1e3,
        when: ft.and(teu, qj.notInPeekEditor)
      },
      precondition: ft.and(teu, qj.notInPeekEditor),
      f1: !0
    });
  }
  async runEditorCommand(e, n) {
    return Efe.get(n)?.startTypeHierarchyFromEditor();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.showSupertypes",
      title: xt(11395, "Show Supertypes"),
      icon: yt.typeHierarchySuper,
      precondition: ft.and(aQi, lQi.isEqualTo("subtypes")),
      keybinding: {
        weight: 200,
        primary: dt.Shift + dt.Alt + Xe.KeyH
      },
      menu: {
        id: pNt.TitleMenu,
        when: lQi.isEqualTo("subtypes"),
        order: 1
      }
    });
  }
  runEditorCommand(t, e) {
    return Efe.get(e)?.showSupertypes();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.showSubtypes",
      title: xt(11396, "Show Subtypes"),
      icon: yt.typeHierarchySub,
      precondition: ft.and(aQi, lQi.isEqualTo("supertypes")),
      keybinding: {
        weight: 200,
        primary: dt.Shift + dt.Alt + Xe.KeyH
      },
      menu: {
        id: pNt.TitleMenu,
        when: lQi.isEqualTo("supertypes"),
        order: 1
      }
    });
  }
  runEditorCommand(t, e) {
    return Efe.get(e)?.showSubtypes();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.refocusTypeHierarchy",
      title: xt(11397, "Refocus Type Hierarchy"),
      precondition: aQi,
      keybinding: {
        weight: 200,
        primary: dt.Shift + Xe.Enter
      }
    });
  }
  async runEditorCommand(t, e) {
    return Efe.get(e)?.startTypeHierarchyFromTypeHierarchy();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "editor.closeTypeHierarchy",
      title: D(11393, null),
      icon: yt.close,
      precondition: aQi,
      keybinding: {
        weight: 210,
        primary: Xe.Escape,
        when: ft.not("config.editor.stablePeek")
      },
      menu: {
        id: pNt.TitleMenu,
        order: 1e3
      }
    });
  }
  runEditorCommand(t, e) {
    return Efe.get(e)?.endTypeHierarchy();
  }
}), E(), qt(), Ve(), Hcs(), sa(), To(), E(), qn(), tMr(), rit(), Ns(), hF(), na(), Js(), Ey(), mT(), Jve(), pPr(), Lt(), ur(), dO(), kt(), oT(), kc(), Ip(), jl(), PTe();
var eII = class {
    getKeyboardNavigationLabel(t) {
      return t instanceof ine ? t.label : t.symbol.name;
    }
  },
  tII = class {
    constructor(t) {
      this._ariaLabel = t;
    }
    getWidgetAriaLabel() {
      return this._ariaLabel;
    }
    getAriaLabel(t) {
      return t instanceof ine ? t.label : Gnh(t.symbol.name, t.symbol.kind);
    }
  },
  nII = class {
    getId(t) {
      return t.id;
    }
  },
  neu = class {
    constructor(t) {
      this._instantiationService = t;
    }
    getDragURI(t) {
      const e = dSt.get(t)?.uri;
      if (!e) return null;
      if (t instanceof U8) {
        const n = iII(e, t.symbol);
        return n.fsPath + (n.fragment ? "#" + n.fragment : "");
      } else return e.fsPath;
    }
    getDragLabel(t, e) {
      if (t.length !== 1) return;
      const n = t[0];
      return n instanceof U8 ? n.symbol.name : n.label;
    }
    onDragStart(t, e) {
      const i = t.elements[0];
      if (!i || !e.dataTransfer) return;
      const r = dSt.get(i)?.uri;
      if (!r) return;
      const s = i instanceof U8 ? [i] : Array.from(i.children.values());
      Ndh(s.map(o => ({
        name: o.symbol.name,
        fsPath: r.fsPath,
        range: o.symbol.range,
        kind: o.symbol.kind
      })), e), this._instantiationService.invokeFunction(o => LMn(o, s.map(a => ({
        resource: r,
        selection: a.symbol.range
      })), e));
    }
    onDragOver() {
      return !1;
    }
    drop() {}
    dispose() {}
  };
neu = Ae([F(0, _n)], neu);
function iII(t, e) {
  return PZ(t, e.range);
}
var xZs = class {
  constructor(t, e) {
    this.labelContainer = t, this.label = e;
  }
  dispose() {
    this.label.dispose();
  }
};
xZs.id = "DocumentSymbolGroupTemplate";
var AZs = class {
  constructor(t, e, n, i) {
    this.container = t, this.iconLabel = e, this.iconClass = n, this.decoration = i;
  }
};
AZs.id = "DocumentSymbolTemplate";
var rII = class {
    getHeight(t) {
      return 22;
    }
    getTemplateId(t) {
      return t instanceof ine ? xZs.id : AZs.id;
    }
  },
  sII = class {
    constructor() {
      this.templateId = xZs.id;
    }
    renderTemplate(t) {
      const e = wi(".outline-element-label");
      return t.classList.add("outline-element"), gr(t, e), new xZs(e, new iit(e));
    }
    renderElement(t, e, n) {
      n.label.set(t.element.label, _0e(t.filterData));
    }
    disposeTemplate(t) {
      t.dispose();
    }
  },
  ieu = class {
    constructor(t, e, n, i) {
      this._renderMarker = t, this._configurationService = n, this._themeService = i, this.templateId = AZs.id;
    }
    renderTemplate(t) {
      t.classList.add("outline-element");
      const e = new ERe(t, {
          supportHighlights: !0
        }),
        n = wi(".outline-element-icon"),
        i = wi(".outline-element-decoration");
      return t.prepend(n), t.appendChild(i), new AZs(t, e, n, i);
    }
    renderElement(t, e, n) {
      const {
          element: i
        } = t,
        r = ["nowrap"],
        s = {
          matches: _0e(t.filterData),
          labelEscapeNewLines: !0,
          extraClasses: r,
          title: D(4979, null, i.symbol.name, vXo[i.symbol.kind])
        };
      this._configurationService.getValue("outline.icons") && (n.iconClass.className = "", n.iconClass.classList.add("outline-element-icon", "inline", ...ni.asClassNameArray(hHe.toIcon(i.symbol.kind)))), i.symbol.tags.indexOf(1) >= 0 && (r.push("deprecated"), s.matches = []), n.iconLabel.setLabel(i.symbol.name, i.symbol.detail, s), this._renderMarker && this._renderMarkerInfo(i, n);
    }
    _renderMarkerInfo(t, e) {
      if (!t.marker) {
        P1(e.decoration), e.container.style.removeProperty("--outline-element-color");
        return;
      }
      const {
          count: n,
          topSev: i
        } = t.marker,
        r = this._themeService.getColorTheme().getColor(i === Qu.Error ? Jyt : Fxr),
        s = r ? r.toString() : "inherit",
        o = this._configurationService.getValue("problems.visibility"),
        a = this._configurationService.getValue("outline.problems.colors");
      if (!o || !a ? e.container.style.removeProperty("--outline-element-color") : e.container.style.setProperty("--outline-element-color", s), o === void 0) return;
      !this._configurationService.getValue("outline.problems.badges") || !o ? P1(e.decoration) : n > 0 ? (bw(e.decoration), e.decoration.classList.remove("bubble"), e.decoration.innerText = n < 10 ? n.toString() : "+9", e.decoration.title = n === 1 ? D(4980, null) : D(4981, null, n), e.decoration.style.setProperty("--outline-element-color", s)) : (bw(e.decoration), e.decoration.classList.add("bubble"), e.decoration.innerText = "\uEA71", e.decoration.title = D(4982, null), e.decoration.style.setProperty("--outline-element-color", s));
    }
    disposeTemplate(t) {
      t.iconLabel.dispose();
    }
  };
ieu = Ae([F(2, fi), F(3, Ul)], ieu);
var bon = class {
  constructor(t, e) {
    this._prefix = t, this._textResourceConfigService = e;
  }
  filter(t) {
    const e = dSt.get(t);
    if (!(t instanceof U8)) return !0;
    const n = bon.kindToConfigName[t.symbol.kind],
      i = `${this._prefix}.${n}`;
    return this._textResourceConfigService.getValue(e?.uri, i);
  }
};
bon.kindToConfigName = Object.freeze({
  0: "showFiles",
  1: "showModules",
  2: "showNamespaces",
  3: "showPackages",
  4: "showClasses",
  5: "showMethods",
  6: "showProperties",
  7: "showFields",
  8: "showConstructors",
  9: "showEnums",
  10: "showInterfaces",
  11: "showFunctions",
  12: "showVariables",
  13: "showConstants",
  14: "showStrings",
  15: "showNumbers",
  16: "showBooleans",
  17: "showArrays",
  18: "showObjects",
  19: "showKeys",
  20: "showNull",
  21: "showEnumMembers",
  22: "showStructs",
  23: "showEvents",
  24: "showOperators",
  25: "showTypeParameters"
}), bon = Ae([F(1, ew)], bon);
var oII = class {
  constructor() {
    this._collator = new Fyt(Ut, () => new Intl.Collator(void 0, {
      numeric: !0
    }));
  }
  compareByPosition(t, e) {
    return t instanceof ine && e instanceof ine ? t.order - e.order : t instanceof U8 && e instanceof U8 ? zt.compareRangesUsingStarts(t.symbol.range, e.symbol.range) || this._collator.value.compare(t.symbol.name, e.symbol.name) : 0;
  }
  compareByType(t, e) {
    return t instanceof ine && e instanceof ine ? t.order - e.order : t instanceof U8 && e instanceof U8 ? t.symbol.kind - e.symbol.kind || this._collator.value.compare(t.symbol.name, e.symbol.name) : 0;
  }
  compareByName(t, e) {
    return t instanceof ine && e instanceof ine ? t.order - e.order : t instanceof U8 && e instanceof U8 ? this._collator.value.compare(t.symbol.name, e.symbol.name) || zt.compareRangesUsingStarts(t.symbol.range, e.symbol.range) : 0;
  }
};
A0(), Jve(), fo(), Xn(), bi(), mT(), kt(), Js(), lf(), ur(), Lt(), jli(), oT(), Rr(), Bf();
var reu = class {
  constructor(t, e) {
    this._editor = t, this._textResourceConfigurationService = e, this._breadcrumbs = [];
  }
  getBreadcrumbElements() {
    return this._breadcrumbs;
  }
  clear() {
    this._breadcrumbs = [];
  }
  update(t, e) {
    const n = this._computeBreadcrumbs(t, e);
    this._breadcrumbs = n;
  }
  _computeBreadcrumbs(t, e) {
    let n = t.getItemEnclosingPosition(e);
    if (!n) return [];
    const i = [];
    for (; n;) {
      i.push(n);
      const s = n.parent;
      if (s instanceof dSt || s instanceof ine && s.parent && s.parent.children.size === 1) break;
      n = s;
    }
    const r = [];
    for (let s = i.length - 1; s >= 0; s--) {
      const o = i[s];
      if (this._isFiltered(o)) break;
      r.push(o);
    }
    return r.length === 0 ? [] : r;
  }
  _isFiltered(t) {
    if (!(t instanceof U8)) return !1;
    const e = `breadcrumbs.${bon.kindToConfigName[t.symbol.kind]}`;
    let n;
    return this._editor && this._editor.getModel() && (n = this._editor.getModel().uri), !this._textResourceConfigurationService.getValue(n, e);
  }
};
reu = Ae([F(1, ew)], reu);