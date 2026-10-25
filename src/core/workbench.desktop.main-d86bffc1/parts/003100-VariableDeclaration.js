var $5m = class {
    constructor(e, t) {
      this.ratio = e, this.height = t;
    }
    static store(e, t) {
      t.store("typeHierarchyPeekLayout", JSON.stringify(e), 0, 1);
    }
    static retrieve(e) {
      const t = e.get("typeHierarchyPeekLayout", 0, "{}"),
        n = {
          ratio: .7,
          height: 17
        };
      try {
        return {
          ...n,
          ...JSON.parse(t)
        };
      } catch {
        return n;
      }
    }
  },
  aDk = class extends qU {},
  alt = class extends KMe {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, {
        showFrame: !0,
        showArrow: !0,
        isResizeable: !0,
        isAccessible: !0
      }, u), this._where = t, this._direction = n, this._peekViewService = r, this._editorService = s, this._textModelService = o, this._storageService = a, this._menuService = c, this._contextKeyService = l, this._instantiationService = u, this._treeViewStates = new Map(), this._previewDisposable = new We(), this.create(), this._peekViewService.addExclusiveWidget(e, this), this._applyTheme(i.getColorTheme()), this._disposables.add(i.onDidColorThemeChange(this._applyTheme, this)), this._disposables.add(this._previewDisposable);
    }
    dispose() {
      $5m.store(this._layoutInfo, this._storageService), this._splitView.dispose(), this._tree.dispose(), this._editor.dispose(), super.dispose();
    }
    get direction() {
      return this._direction;
    }
    _applyTheme(e) {
      const t = e.getColor(f0e) || Ri.transparent;
      this.style({
        arrowColor: t,
        frameColor: t,
        headerBackgroundColor: e.getColor(DXe) || Ri.transparent,
        primaryHeadingColor: e.getColor(PXe),
        secondaryHeadingColor: e.getColor(LXe)
      });
    }
    _fillHead(e) {
      super._fillHead(e, !0);
      const t = this._menuService.createMenu(alt.TitleMenu, this._contextKeyService),
        n = () => {
          const i = HY(t.getActions());
          this._actionbarWidget.clear(), this._actionbarWidget.push(i, {
            label: !1,
            icon: !0
          });
        };
      this._disposables.add(t), this._disposables.add(t.onDidChange(n)), n();
    }
    _fillBody(e) {
      this._layoutInfo = $5m.retrieve(this._storageService), this._dim = new Pc(0, 0), this._parent = e, e.classList.add("type-hierarchy");
      const t = document.createElement("div");
      t.classList.add("message"), e.appendChild(t), this._message = t, this._message.tabIndex = 0;
      const n = document.createElement("div");
      n.classList.add("results"), e.appendChild(n), this._splitView = new $V(n, {
        orientation: Ap.HORIZONTAL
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
      this._editor = this._instantiationService.createInstance(M6, i, r, {}, this.editor);
      const s = document.createElement("div");
      s.classList.add("tree"), n.appendChild(s);
      const o = {
        sorter: new nDk(),
        accessibilityProvider: new oDk(() => this._direction),
        identityProvider: new iDk(() => this._direction),
        expandOnlyOnTwistieClick: !0,
        overrideStyles: {
          listBackground: gkn
        }
      };
      this._tree = this._instantiationService.createInstance(aDk, "TypeHierarchyPeek", s, new sDk(), [this._instantiationService.createInstance(U5m)], this._instantiationService.createInstance(tDk, () => this._direction), o), this._splitView.addView({
        onDidChange: It.None,
        element: i,
        minimumSize: 200,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._editor.layout({
            height: this._dim.height,
            width: a
          });
        }
      }, _R.Distribute), this._splitView.addView({
        onDidChange: It.None,
        element: s,
        minimumSize: 100,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._tree.layout(this._dim.height, a);
        }
      }, _R.Distribute), this._disposables.add(this._splitView.onDidSashChange(() => {
        this._dim.width && (this._layoutInfo.ratio = this._splitView.getViewSize(0) / this._dim.width);
      })), this._disposables.add(this._tree.onDidChangeFocus(this._updatePreview, this)), this._disposables.add(this._editor.onMouseDown(a => {
        const {
          event: c,
          target: l
        } = a;
        if (c.detail !== 2) return;
        const [u] = this._tree.getFocus();
        u && (this.dispose(), this._editorService.openEditor({
          resource: u.item.uri,
          options: {
            selection: l.range
          }
        }));
      })), this._disposables.add(this._tree.onMouseDblClick(a => {
        a.target !== k6e.Twistie && a.element && (this.dispose(), this._editorService.openEditor({
          resource: a.element.item.uri,
          options: {
            selection: a.element.item.selectionRange,
            pinned: !0
          }
        }));
      })), this._disposables.add(this._tree.onDidChangeSelection(a => {
        const [c] = a.elements;
        c && CV(a.browserEvent) && (this.dispose(), this._editorService.openEditor({
          resource: c.item.uri,
          options: {
            selection: c.item.selectionRange,
            pinned: !0
          }
        }));
      }));
    }
    async _updatePreview() {
      const [e] = this._tree.getFocus();
      if (!e) return;
      this._previewDisposable.clear();
      const t = Kmt(this._previewDisposable),
        n = {
          description: "type-hierarchy-decoration",
          stickiness: 1,
          className: "type-decoration",
          overviewRuler: {
            color: jS(Qhs),
            position: ME.Center
          }
        };
      let i;
      this._direction === "supertypes" ? i = e.parent ? e.parent.item.uri : e.model.root.uri : i = e.item.uri;
      const r = await this._textModelService.createModelReference(i);
      if (t.isCancellationRequested) {
        r.dispose();
        return;
      }
      this._editor.setModel(r.object.textEditorModel);
      const s = [];
      let o;
      const a = {
        uri: e.item.uri,
        range: e.item.selectionRange
      };
      if (a.uri.toString() === i.toString() && (s.push({
        range: a.range,
        options: n
      }), o = o ? _t.plusRange(a.range, o) : a.range), o) {
        this._editor.revealRangeInCenter(o, 1);
        const l = this._editor.createDecorationsCollection(s);
        this._previewDisposable.add(en(() => l.clear()));
      }
      this._previewDisposable.add(r);
      const c = this._direction === "supertypes" ? k(11398, null, e.model.root.name) : k(11399, null, e.model.root.name);
      this.setTitle(c);
    }
    showLoading() {
      this._parent.dataset.state = "loading", this.setTitle(k(11400, null)), this._show();
    }
    showMessage(e) {
      this._parent.dataset.state = "message", this.setTitle(""), this.setMetaTitle(""), this._message.innerText = e, this._show(), this._message.focus();
    }
    async showModel(e) {
      this._show();
      const t = this._treeViewStates.get(this._direction);
      await this._tree.setInput(e, t);
      const n = this._tree.getNode(e).children[0];
      await this._tree.expand(n.element), n.children.length === 0 ? this.showMessage(this._direction === "supertypes" ? k(11401, null, e.root.name) : k(11402, null, e.root.name)) : (this._parent.dataset.state = "data", (!t || this._tree.getFocus().length === 0) && this._tree.setFocus([n.children[0].element]), this._tree.domFocus(), this._updatePreview());
    }
    getModel() {
      return this._tree.getInput();
    }
    getFocused() {
      return this._tree.getFocus()[0];
    }
    async updateDirection(e) {
      const t = this._tree.getInput();
      t && e !== this._direction && (this._treeViewStates.set(this._direction, this._tree.getViewState()), this._direction = e, await this.showModel(t));
    }
    _show() {
      this._isShowing || (this.editor.revealLineInCenterIfOutsideViewport(this._where.lineNumber, 0), super.show(_t.fromPositions(this._where), this._layoutInfo.height));
    }
    _onWidth(e) {
      this._dim && this._doLayoutBody(this._dim.height, e);
    }
    _doLayoutBody(e, t) {
      (this._dim.height !== e || this._dim.width !== t) && (super._doLayoutBody(e, t), this._dim = new Pc(t, e), this._layoutInfo.height = this._viewZone ? this._viewZone.heightInLines : this._layoutInfo.height, this._splitView.layout(t), this._splitView.resizeView(0, t * this._layoutInfo.ratio));
    }
  };
alt.TitleMenu = new Le("typehierarchy/title"), alt = re([C(3, Gr), C(4, l9t), C(5, hn), C(6, wc), C(7, _n), C(8, hu), C(9, Tn), C(10, wt)], alt);
var FPa = new Mt("editorHasTypeHierarchyProvider", !1, k(11388, null)),
  fJn = new Mt("typeHierarchyVisible", !1, k(11389, null)),
  vJn = new Mt("typeHierarchyDirection", void 0, {
    type: "string",
    description: k(11390, null)
  });
function cDk(e) {
  return e === "subtypes" || e === "supertypes" ? e : "subtypes";
}
var pie = class {
  constructor(e, t, n, i, r) {
    this._editor = e, this._contextKeyService = t, this._storageService = n, this._editorService = i, this._instantiationService = r, this._disposables = new We(), this._sessionDisposables = new We(), this._ctxHasProvider = FPa.bindTo(this._contextKeyService), this._ctxIsVisible = fJn.bindTo(this._contextKeyService), this._ctxDirection = vJn.bindTo(this._contextKeyService), this._disposables.add(It.any(e.onDidChangeModel, e.onDidChangeModelLanguage, LWn.onDidChange)(() => {
      this._ctxHasProvider.set(e.hasModel() && LWn.has(e.getModel()));
    })), this._disposables.add(this._sessionDisposables);
  }
  static get(e) {
    return e.getContribution(pie.Id);
  }
  dispose() {
    this._disposables.dispose();
  }
  async startTypeHierarchyFromEditor() {
    if (this._sessionDisposables.clear(), !this._editor.hasModel()) return;
    const e = this._editor.getModel(),
      t = this._editor.getPosition();
    if (!LWn.has(e)) return;
    const n = new So(),
      i = vQo.create(e, t, n.token),
      r = cDk(this._storageService.get(pie._storageDirectionKey, 0, "subtypes"));
    this._showTypeHierarchyWidget(t, r, i, n);
  }
  _showTypeHierarchyWidget(e, t, n, i) {
    this._ctxIsVisible.set(!0), this._ctxDirection.set(t), It.any(this._editor.onDidChangeModel, this._editor.onDidChangeModelLanguage)(this.endTypeHierarchy, this, this._sessionDisposables), this._widget = this._instantiationService.createInstance(alt, this._editor, e, t), this._widget.showLoading(), this._sessionDisposables.add(this._widget.onDidClose(() => {
      this.endTypeHierarchy(), this._storageService.store(pie._storageDirectionKey, this._widget.direction, 0, 0);
    })), this._sessionDisposables.add({
      dispose() {
        i.dispose(!0);
      }
    }), this._sessionDisposables.add(this._widget), n.then(r => {
      if (i.token.isCancellationRequested) {
        r?.dispose();
        return;
      }
      r ? (this._sessionDisposables.add(r), this._widget.showModel(r)) : this._widget.showMessage(k(11391, null));
    }).catch(r => {
      if (Ia(r)) {
        this.endTypeHierarchy();
        return;
      }
      this._widget.showMessage(k(11392, null));
    });
  }
  async startTypeHierarchyFromTypeHierarchy() {
    if (!this._widget) return;
    const e = this._widget.getModel(),
      t = this._widget.getFocused();
    if (!t || !e) return;
    const n = await this._editorService.openCodeEditor({
      resource: t.item.uri
    }, this._editor);
    if (!n) return;
    const i = e.fork(t.item);
    this._sessionDisposables.clear(), pie.get(n)?._showTypeHierarchyWidget(_t.lift(i.root.selectionRange).getStartPosition(), this._widget.direction, Promise.resolve(i), new So());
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
pie.Id = "typeHierarchy", pie._storageDirectionKey = "typeHierarchy/defaultDirection", pie = re([C(1, Tn), C(2, _n), C(3, ic), C(4, wt)], pie), vp(pie.Id, pie, 0), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.showTypeHierarchy",
      title: De(11394, "Peek Type Hierarchy"),
      menu: {
        id: Le.EditorContextPeek,
        group: "navigation",
        order: 1e3,
        when: he.and(FPa, rF.notInPeekEditor)
      },
      precondition: he.and(FPa, rF.notInPeekEditor),
      f1: !0
    });
  }
  async runEditorCommand(t, n) {
    return pie.get(n)?.startTypeHierarchyFromEditor();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.showSupertypes",
      title: De(11395, "Show Supertypes"),
      icon: Oe.typeHierarchySuper,
      precondition: he.and(fJn, vJn.isEqualTo("subtypes")),
      keybinding: {
        weight: 200,
        primary: Me.Shift + Me.Alt + ve.KeyH
      },
      menu: {
        id: alt.TitleMenu,
        when: vJn.isEqualTo("subtypes"),
        order: 1
      }
    });
  }
  runEditorCommand(e, t) {
    return pie.get(t)?.showSupertypes();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.showSubtypes",
      title: De(11396, "Show Subtypes"),
      icon: Oe.typeHierarchySub,
      precondition: he.and(fJn, vJn.isEqualTo("supertypes")),
      keybinding: {
        weight: 200,
        primary: Me.Shift + Me.Alt + ve.KeyH
      },
      menu: {
        id: alt.TitleMenu,
        when: vJn.isEqualTo("supertypes"),
        order: 1
      }
    });
  }
  runEditorCommand(e, t) {
    return pie.get(t)?.showSubtypes();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.refocusTypeHierarchy",
      title: De(11397, "Refocus Type Hierarchy"),
      precondition: fJn,
      keybinding: {
        weight: 200,
        primary: Me.Shift + ve.Enter
      }
    });
  }
  async runEditorCommand(e, t) {
    return pie.get(t)?.startTypeHierarchyFromTypeHierarchy();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "editor.closeTypeHierarchy",
      title: k(11393, null),
      icon: Oe.close,
      precondition: fJn,
      keybinding: {
        weight: 210,
        primary: ve.Escape,
        when: he.not("config.editor.stablePeek")
      },
      menu: {
        id: alt.TitleMenu,
        order: 1e3
      }
    });
  }
  runEditorCommand(e, t) {
    return pie.get(t)?.endTypeHierarchy();
  }
}), I(), Ct(), we(), xzt(), ms(), pr(), I(), Jt(), Pve(), Cse(), ro(), Ky(), Ar(), rr(), Vp(), L_(), Ese(), ut(), Sn(), pN(), nt(), W_(), lo(), oc(), us();
var lDk = class {
    getKeyboardNavigationLabel(e) {
      return e instanceof Eee ? e.label : e.symbol.name;
    }
  },
  uDk = class {
    constructor(e) {
      this._ariaLabel = e;
    }
    getWidgetAriaLabel() {
      return this._ariaLabel;
    }
    getAriaLabel(e) {
      return e instanceof Eee ? e.label : Dzc(e.symbol.name, e.symbol.kind);
    }
  },
  dDk = class {
    getId(e) {
      return e.id;
    }
  },
  BPa = class {
    constructor(e) {
      this._instantiationService = e;
    }
    getDragURI(e) {
      const t = HXe.get(e)?.uri;
      if (!t) return null;
      if (e instanceof P6) {
        const n = hDk(t, e.symbol);
        return n.fsPath + (n.fragment ? "#" + n.fragment : "");
      } else return t.fsPath;
    }
    getDragLabel(e, t) {
      if (e.length !== 1) return;
      const n = e[0];
      return n instanceof P6 ? n.symbol.name : n.label;
    }
    onDragStart(e, t) {
      const i = e.elements[0];
      if (!i || !t.dataTransfer) return;
      const r = HXe.get(i)?.uri;
      if (!r) return;
      const s = i instanceof P6 ? [i] : Array.from(i.children.values());
      Cnl(s.map(o => ({
        name: o.symbol.name,
        fsPath: r.fsPath,
        range: o.symbol.range,
        kind: o.symbol.kind
      })), t), this._instantiationService.invokeFunction(o => eWe(o, s.map(a => ({
        resource: r,
        selection: a.symbol.range
      })), t));
    }
    onDragOver() {
      return !1;
    }
    drop() {}
    dispose() {}
  };
BPa = re([C(0, wt)], BPa);
function hDk(e, t) {
  return q3(e, t.range);
}
var OAr = class {
  constructor(e, t) {
    this.labelContainer = e, this.label = t;
  }
  dispose() {
    this.label.dispose();
  }
};
OAr.id = "DocumentSymbolGroupTemplate";
var FAr = class {
  constructor(e, t, n, i) {
    this.container = e, this.iconLabel = t, this.iconClass = n, this.decoration = i;
  }
};
FAr.id = "DocumentSymbolTemplate";
var pDk = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return e instanceof Eee ? OAr.id : FAr.id;
    }
  },
  mDk = class {
    constructor() {
      this.templateId = OAr.id;
    }
    renderTemplate(e) {
      const t = ze(".outline-element-label");
      return e.classList.add("outline-element"), Ze(e, t), new OAr(t, new nT(t));
    }
    renderElement(e, t, n) {
      n.label.set(e.element.label, LE(e.filterData));
    }
    disposeTemplate(e) {
      e.dispose();
    }
  },
  UPa = class {
    constructor(e, t, n, i) {
      this._renderMarker = e, this._configurationService = n, this._themeService = i, this.templateId = FAr.id;
    }
    renderTemplate(e) {
      e.classList.add("outline-element");
      const t = new oG(e, {
          supportHighlights: !0
        }),
        n = ze(".outline-element-icon"),
        i = ze(".outline-element-decoration");
      return e.prepend(n), e.appendChild(i), new FAr(e, t, n, i);
    }
    renderElement(e, t, n) {
      const {
          element: i
        } = e,
        r = ["nowrap"],
        s = {
          matches: LE(e.filterData),
          labelEscapeNewLines: !0,
          extraClasses: r,
          title: k(4979, null, i.symbol.name, Bas[i.symbol.kind])
        };
      this._configurationService.getValue("outline.icons") && (n.iconClass.className = "", n.iconClass.classList.add("outline-element-icon", "inline", ...Ft.asClassNameArray(XCe.toIcon(i.symbol.kind)))), i.symbol.tags.indexOf(1) >= 0 && (r.push("deprecated"), s.matches = []), n.iconLabel.setLabel(i.symbol.name, i.symbol.detail, s), this._renderMarker && this._renderMarkerInfo(i, n);
    }
    _renderMarkerInfo(e, t) {
      if (!e.marker) {
        xp(t.decoration), t.container.style.removeProperty("--outline-element-color");
        return;
      }
      const {
          count: n,
          topSev: i
        } = e.marker,
        r = this._themeService.getColorTheme().getColor(i === ac.Error ? N9e : Hbn),
        s = r ? r.toString() : "inherit",
        o = this._configurationService.getValue("problems.visibility"),
        a = this._configurationService.getValue("outline.problems.colors");
      if (!o || !a ? t.container.style.removeProperty("--outline-element-color") : t.container.style.setProperty("--outline-element-color", s), o === void 0) return;
      !this._configurationService.getValue("outline.problems.badges") || !o ? xp(t.decoration) : n > 0 ? (Jg(t.decoration), t.decoration.classList.remove("bubble"), t.decoration.innerText = n < 10 ? n.toString() : "+9", t.decoration.title = n === 1 ? k(4980, null) : k(4981, null, n), t.decoration.style.setProperty("--outline-element-color", s)) : (Jg(t.decoration), t.decoration.classList.add("bubble"), t.decoration.innerText = "\uEA71", t.decoration.title = k(4982, null), t.decoration.style.setProperty("--outline-element-color", s));
    }
    disposeTemplate(e) {
      e.iconLabel.dispose();
    }
  };
UPa = re([C(2, qt), C(3, Gr)], UPa);
var tDt = class {
  constructor(e, t) {
    this._prefix = e, this._textResourceConfigService = t;
  }
  filter(e) {
    const t = HXe.get(e);
    if (!(e instanceof P6)) return !0;
    const n = tDt.kindToConfigName[e.symbol.kind],
      i = `${this._prefix}.${n}`;
    return this._textResourceConfigService.getValue(t?.uri, i);
  }
};
tDt.kindToConfigName = Object.freeze({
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
}), tDt = re([C(1, Fv)], tDt);
var gDk = class {
  constructor() {
    this._collator = new k9e(rn, () => new Intl.Collator(void 0, {
      numeric: !0
    }));
  }
  compareByPosition(e, t) {
    return e instanceof Eee && t instanceof Eee ? e.order - t.order : e instanceof P6 && t instanceof P6 ? _t.compareRangesUsingStarts(e.symbol.range, t.symbol.range) || this._collator.value.compare(e.symbol.name, t.symbol.name) : 0;
  }
  compareByType(e, t) {
    return e instanceof Eee && t instanceof Eee ? e.order - t.order : e instanceof P6 && t instanceof P6 ? e.symbol.kind - t.symbol.kind || this._collator.value.compare(e.symbol.name, t.symbol.name) : 0;
  }
  compareByName(e, t) {
    return e instanceof Eee && t instanceof Eee ? e.order - t.order : e instanceof P6 && t instanceof P6 ? this._collator.value.compare(e.symbol.name, t.symbol.name) || _t.compareRangesUsingStarts(e.symbol.range, t.symbol.range) : 0;
  }
};
Dv(), Ese(), Lr(), gn(), ii(), L_(), nt(), rr(), kd(), Sn(), ut(), eSn(), W_(), Ui(), Ih();
var $Pa = class {
  constructor(e, t) {
    this._editor = e, this._textResourceConfigurationService = t, this._breadcrumbs = [];
  }
  getBreadcrumbElements() {
    return this._breadcrumbs;
  }
  clear() {
    this._breadcrumbs = [];
  }
  update(e, t) {
    const n = this._computeBreadcrumbs(e, t);
    this._breadcrumbs = n;
  }
  _computeBreadcrumbs(e, t) {
    let n = e.getItemEnclosingPosition(t);
    if (!n) return [];
    const i = [];
    for (; n;) {
      i.push(n);
      const s = n.parent;
      if (s instanceof HXe || s instanceof Eee && s.parent && s.parent.children.size === 1) break;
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
  _isFiltered(e) {
    if (!(e instanceof P6)) return !1;
    const t = `breadcrumbs.${tDt.kindToConfigName[e.symbol.kind]}`;
    let n;
    return this._editor && this._editor.getModel() && (n = this._editor.getModel().uri), !this._textResourceConfigurationService.getValue(n, t);
  }
};
$Pa = re([C(1, Fv)], $Pa);
var HPa = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this._editor = e, this._languageFeaturesService = i, this._codeEditorService = r, this._outlineModelService = s, this._configurationService = o, this._markerDecorationsService = a, this._disposables = new We(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._outlineDisposables = new We(), this.outlineKind = "documentSymbols", this._breadcrumbsDataSource = new $Pa(e, c);
    const u = new pDk(),
      h = [new mDk(), l.createInstance(UPa, !0, t)],
      p = {
        getChildren: y => y instanceof P6 || y instanceof Eee ? y.children.values() : y === this && this._outlineModel ? this._outlineModel.children.values() : []
      },
      g = new gDk(),
      f = c.getValue(e.getModel()?.uri, "outline.collapseItems"),
      v = {
        collapseByDefault: t === 2 || t === 1 && f === "alwaysCollapse",
        expandOnlyOnTwistieClick: !0,
        multipleSelectionSupport: !1,
        identityProvider: new dDk(),
        keyboardNavigationLabelProvider: new lDk(),
        accessibilityProvider: new uDk(k(4978, null)),
        filter: t === 1 ? l.createInstance(tDt, "outline") : t === 2 ? l.createInstance(tDt, "breadcrumbs") : void 0,
        dnd: l.createInstance(BPa)
      };
    this.config = {
      breadcrumbsDataSource: this._breadcrumbsDataSource,
      delegate: u,
      renderers: h,
      treeDataSource: p,
      comparator: g,
      options: v,
      quickPickDataSource: {
        getQuickPickElements: () => {
          throw new Error("not implemented");
        }
      }
    }, this._disposables.add(i.documentSymbolProvider.onDidChange(y => this._createOutline())), this._disposables.add(this._editor.onDidChangeModel(y => this._createOutline())), this._disposables.add(this._editor.onDidChangeModelLanguage(y => this._createOutline()));
    const b = new IE();
    this._disposables.add(b), this._disposables.add(this._editor.onDidChangeModelContent(y => {
      const w = this._editor.getModel();
      if (w) {
        const E = s.getDebounceValue(w);
        b.cancelAndSet(() => this._createOutline(y), E);
      }
    })), this._disposables.add(this._editor.onDidDispose(() => this._outlineDisposables.clear())), this._createOutline().finally(() => n.open());
  }
  get activeElement() {
    const e = this._editor.getPosition();
    if (!(!e || !this._outlineModel)) return this._outlineModel.getItemEnclosingPosition(e);
  }
  dispose() {
    this._disposables.dispose(), this._outlineDisposables.dispose();
  }
  get isEmpty() {
    return !this._outlineModel || Lve.empty(this._outlineModel);
  }
  get uri() {
    return this._outlineModel?.uri;
  }
  async reveal(e, t, n, i) {
    const r = HXe.get(e);
    !r || !(e instanceof P6) || (await this._codeEditorService.openCodeEditor({
      resource: r.uri,
      options: {
        ...t,
        selection: i ? e.symbol.range : _t.collapseToStart(e.symbol.selectionRange),
        selectionRevealType: 3
      }
    }, this._editor, n));
  }
  preview(e) {
    if (!(e instanceof P6)) return Ee.None;
    const {
      symbol: t
    } = e;
    this._editor.revealRangeInCenterIfOutsideViewport(t.range, 0);
    const n = this._editor.createDecorationsCollection([{
      range: t.range,
      options: {
        description: "document-symbols-outline-range-highlight",
        className: "rangeHighlight",
        isWholeLine: !0
      }
    }]);
    return en(() => n.clear());
  }
  captureViewState() {
    const e = this._editor.saveViewState();
    return en(() => {
      e && this._editor.restoreViewState(e);
    });
  }
  async _createOutline(e) {
    if (this._outlineDisposables.clear(), e || this._setOutlineModel(void 0), !this._editor.hasModel()) return;
    const t = this._editor.getModel();
    if (!this._languageFeaturesService.documentSymbolProvider.has(t)) return;
    const n = new So(),
      i = t.getVersionId(),
      r = new IE();
    this._outlineDisposables.add(r), this._outlineDisposables.add(en(() => n.dispose(!0)));
    try {
      const s = await this._outlineModelService.getOrCreate(t, n.token);
      if (n.token.isCancellationRequested) return;
      if (Lve.empty(s) || !this._editor.hasModel()) {
        this._setOutlineModel(s);
        return;
      }
      if (e && this._outlineModel && t.getLineCount() >= 25) {
        const o = Lve.size(s),
          a = t.getValueLength(),
          c = o / a,
          l = Lve.size(this._outlineModel),
          u = a - e.changes.reduce((p, g) => p + g.rangeLength, 0),
          h = l / u;
        if ((c <= h * .5 || c >= h * 1.5) && !(await Pk($l(2e3).then(() => !0), n.token, !1))) return;
      }
      this._applyMarkersToOutline(s), this._outlineDisposables.add(this._markerDecorationsService.onDidChangeMarker(o => {
        xc(s.uri, o.uri) && (this._applyMarkersToOutline(s), this._onDidChange.fire({}));
      })), this._outlineDisposables.add(this._configurationService.onDidChangeConfiguration(o => {
        if (o.affectsConfiguration("outline.problems.enabled") || o.affectsConfiguration("problems.visibility")) {
          const a = this._configurationService.getValue("problems.visibility"),
            c = this._configurationService.getValue("outline.problems.enabled");
          !a || !c ? s.updateMarker([]) : this._applyMarkersToOutline(s), this._onDidChange.fire({});
        }
        o.affectsConfiguration("outline") && this._onDidChange.fire({}), o.affectsConfiguration("breadcrumbs") && this._editor.hasModel() && (this._breadcrumbsDataSource.update(s, this._editor.getPosition()), this._onDidChange.fire({}));
      })), this._outlineDisposables.add(this._configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration("outline.icons") && this._onDidChange.fire({}), o.affectsConfiguration("outline") && this._onDidChange.fire({});
      })), this._outlineDisposables.add(this._editor.onDidChangeCursorPosition(o => {
        r.cancelAndSet(() => {
          !t.isDisposed() && i === t.getVersionId() && this._editor.hasModel() && (this._breadcrumbsDataSource.update(s, this._editor.getPosition()), this._onDidChange.fire({
            affectOnlyActiveElement: !0
          }));
        }, 150);
      })), this._setOutlineModel(s);
    } catch (s) {
      this._setOutlineModel(void 0), Vr(s);
    }
  }
  _applyMarkersToOutline(e) {
    const t = this._configurationService.getValue("problems.visibility"),
      n = this._configurationService.getValue("outline.problems.enabled");
    if (!e || !t || !n) return;
    const i = [];
    for (const [r, s] of this._markerDecorationsService.getLiveMarkers(e.uri)) (s.severity === ac.Error || s.severity === ac.Warning) && i.push({
      ...r,
      severity: s.severity
    });
    e.updateMarker(i);
  }
  _setOutlineModel(e) {
    const t = this._editor.getPosition();
    !t || !e ? (this._outlineModel = void 0, this._breadcrumbsDataSource.clear()) : (this._outlineModel?.merge(e) || (this._outlineModel = e), this._breadcrumbsDataSource.update(e, t)), this._onDidChange.fire({});
  }
};
HPa = re([C(3, sl), C(4, ic), C(5, Tse), C(6, qt), C(7, e5t), C(8, Fv), C(9, wt)], HPa);
var WPa = class {
  constructor(e) {
    const t = e.registerOutlineCreator(this);
    this.dispose = () => t.dispose();
  }
  matches(e) {
    const t = e.getControl();
    return Wp(t) || XP(t);
  }
  async createOutline(e, t, n) {
    const i = e.getControl();
    let r;
    if (Wp(i) ? r = i : XP(i) && (r = i.getModifiedEditor()), !r) return;
    const s = new L3(),
      o = r.invokeWithinContext(a => a.get(wt).createInstance(HPa, r, t, s));
    return await s.wait(), o;
  }
};