var pp,
  Imh,
  nyn,
  Tna,
  Ena,
  vui,
  iyn,
  aSt,
  GI,
  _ui,
  O6e,
  VPr,
  q8t,
  Ina,
  bui,
  xna,
  yui,
  Ana,
  Rna,
  Pna,
  Mna,
  lSt,
  Sui,
  Qve,
  KPr,
  YPr,
  kui,
  CRe,
  XPr,
  ryn,
  wui,
  TRe,
  F6e,
  B6e,
  Cui,
  Tui,
  Eui,
  xmh,
  nit,
  Dna,
  QPr,
  ZPr,
  Nna,
  Amh,
  Rmh,
  JPr,
  Lna,
  Iui,
  LHe,
  Ona,
  cSt,
  Pmh,
  g2 = L({
    "listService.js"() {
      "use strict";

      E(), qn(), wph(), mRe(), Zta(), tyn(), Cna(), wmh(), bna(), qt(), Ve(), Lt(), ur(), Jf(), Vi(), A_(), wg(), kt(), nu(), To(), pM(), pp = Qn("listService"), Imh = class {
        constructor() {
          this.disposables = new Pt(), this.lists = [], this._lastFocusedWidget = void 0;
        }
        get lastFocusedList() {
          return this._lastFocusedWidget;
        }
        setLastFocusedList(t) {
          t !== this._lastFocusedWidget && (this._lastFocusedWidget?.getHTMLElement().classList.remove("last-focused"), this._lastFocusedWidget = t, this._lastFocusedWidget?.getHTMLElement().classList.add("last-focused"));
        }
        register(t, e) {
          if (this.lists.some(i => i.widget === t)) throw new Error("Cannot register the same widget multiple times");
          const n = {
            widget: t,
            extraContextKeys: e
          };
          return this.lists.push(n), Hte(t.getHTMLElement()) && this.setLastFocusedList(t), bS(t.onDidFocus(() => this.setLastFocusedList(t)), On(() => this.lists.splice(this.lists.indexOf(n), 1)), t.onDidDispose(() => {
            this.lists = this.lists.filter(i => i !== n), this._lastFocusedWidget === t && this.setLastFocusedList(void 0);
          }));
        }
        dispose() {
          this.disposables.dispose();
        }
      }, nyn = new pn("listScrollAtBoundary", "none"), Tna = ft.or(nyn.isEqualTo("top"), nyn.isEqualTo("both")), Ena = ft.or(nyn.isEqualTo("bottom"), nyn.isEqualTo("both")), vui = new pn("listFocus", !0), iyn = new pn("treestickyScrollFocused", !1), aSt = new pn("listSupportsMultiselect", !0), GI = ft.and(vui, ft.not(vni), iyn.negate()), _ui = new pn("listHasSelectionOrFocus", !1), O6e = new pn("listDoubleSelection", !1), VPr = new pn("listMultiSelection", !1), q8t = new pn("listSelectionNavigation", !1), Ina = new pn("listSupportsFind", !0), bui = new pn("treeElementCanCollapse", !1), xna = new pn("treeElementHasParent", !1), yui = new pn("treeElementCanExpand", !1), Ana = new pn("treeElementHasChild", !1), Rna = new pn("treeFindOpen", !1), Pna = "listTypeNavigationMode", Mna = "listAutomaticKeyboardNavigation", lSt = "workbench.list.multiSelectModifier", Sui = "workbench.list.openMode", Qve = "workbench.list.horizontalScrolling", KPr = "workbench.list.defaultFindMode", YPr = "workbench.list.typeNavigationMode", kui = "workbench.list.keyboardNavigation", CRe = "workbench.list.scrollByPage", XPr = "workbench.list.defaultFindMatchType", ryn = "workbench.tree.indent", wui = "workbench.tree.renderIndentGuides", TRe = "workbench.list.smoothScrolling", F6e = "workbench.list.mouseWheelScrollSensitivity", B6e = "workbench.list.fastScrollSensitivity", Cui = "workbench.tree.expandMode", Tui = "workbench.tree.enableStickyScroll", Eui = "workbench.tree.stickyScrollMaxItemCount", xmh = class extends at {
        constructor(t) {
          super(), this.configurationService = t, this.useAltAsMultipleSelectionModifier = NHe(t), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(t => {
            t.affectsConfiguration(lSt) && (this.useAltAsMultipleSelectionModifier = NHe(this.configurationService));
          }));
        }
        isSelectionSingleChangeEvent(t) {
          return this.useAltAsMultipleSelectionModifier ? t.browserEvent.altKey : Dch(t);
        }
        isSelectionRangeChangeEvent(t) {
          return Nch(t);
        }
      }, nit = class extends F6 {
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l) {
          const c = typeof r.horizontalScrolling < "u" ? r.horizontalScrolling : !!a.getValue(Qve),
            [u, d] = l.invokeFunction(zPr, r);
          super(t, e, n, i, {
            keyboardSupport: !1,
            ...u,
            horizontalScrolling: c
          }), this.disposables.add(d), this.contextKeyService = GPr(s, this), this.disposables.add(qPr(this.contextKeyService, this)), this.listSupportsMultiSelect = aSt.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(r.multipleSelectionSupport !== !1), q8t.bindTo(this.contextKeyService).set(!!r.selectionNavigation), this.listHasSelectionOrFocus = _ui.bindTo(this.contextKeyService), this.listDoubleSelection = O6e.bindTo(this.contextKeyService), this.listMultiSelection = VPr.bindTo(this.contextKeyService), this.horizontalScrolling = r.horizontalScrolling, this._useAltAsMultipleSelectionModifier = NHe(a), this.disposables.add(this.contextKeyService), this.disposables.add(o.register(this)), this.updateStyles(r.overrideStyles), this.disposables.add(this.onDidChangeSelection(() => {
            const p = this.getSelection(),
              f = this.getFocus();
            this.contextKeyService.bufferChangeEvents(() => {
              this.listHasSelectionOrFocus.set(p.length > 0 || f.length > 0), this.listMultiSelection.set(p.length > 1), this.listDoubleSelection.set(p.length === 2);
            });
          })), this.disposables.add(this.onDidChangeFocus(() => {
            const p = this.getSelection(),
              f = this.getFocus();
            this.listHasSelectionOrFocus.set(p.length > 0 || f.length > 0);
          })), this.disposables.add(a.onDidChangeConfiguration(p => {
            p.affectsConfiguration(lSt) && (this._useAltAsMultipleSelectionModifier = NHe(a));
            let f = {};
            if (p.affectsConfiguration(Qve) && this.horizontalScrolling === void 0) {
              const g = !!a.getValue(Qve);
              f = {
                ...f,
                horizontalScrolling: g
              };
            }
            if (p.affectsConfiguration(CRe)) {
              const g = !!a.getValue(CRe);
              f = {
                ...f,
                scrollByPage: g
              };
            }
            if (p.affectsConfiguration(TRe)) {
              const g = !!a.getValue(TRe);
              f = {
                ...f,
                smoothScrolling: g
              };
            }
            if (p.affectsConfiguration(F6e)) {
              const g = a.getValue(F6e);
              f = {
                ...f,
                mouseWheelScrollSensitivity: g
              };
            }
            if (p.affectsConfiguration(B6e)) {
              const g = a.getValue(B6e);
              f = {
                ...f,
                fastScrollSensitivity: g
              };
            }
            Object.keys(f).length > 0 && this.updateOptions(f);
          })), this.navigator = new Nna(this, {
            configurationService: a,
            ...r
          }), this.disposables.add(this.navigator);
        }
        updateOptions(t) {
          super.updateOptions(t), t.overrideStyles !== void 0 && this.updateStyles(t.overrideStyles), t.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!t.multipleSelectionSupport);
        }
        updateStyles(t) {
          this.style(t ? Y1t(t) : E8t);
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
      }, nit = Ae([F(5, Dr), F(6, pp), F(7, fi), F(8, _n)], nit), Dna = class extends B8t {
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l) {
          const c = typeof r.horizontalScrolling < "u" ? r.horizontalScrolling : !!a.getValue(Qve),
            [u, d] = l.invokeFunction(zPr, r);
          super(t, e, n, i, {
            keyboardSupport: !1,
            ...u,
            horizontalScrolling: c
          }), this.disposables = new Pt(), this.disposables.add(d), this.contextKeyService = GPr(s, this), this.disposables.add(qPr(this.contextKeyService, this.widget)), this.horizontalScrolling = r.horizontalScrolling, this.listSupportsMultiSelect = aSt.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(r.multipleSelectionSupport !== !1), q8t.bindTo(this.contextKeyService).set(!!r.selectionNavigation), this._useAltAsMultipleSelectionModifier = NHe(a), this.disposables.add(this.contextKeyService), this.disposables.add(o.register(this)), this.updateStyles(r.overrideStyles), this.disposables.add(a.onDidChangeConfiguration(p => {
            p.affectsConfiguration(lSt) && (this._useAltAsMultipleSelectionModifier = NHe(a));
            let f = {};
            if (p.affectsConfiguration(Qve) && this.horizontalScrolling === void 0) {
              const g = !!a.getValue(Qve);
              f = {
                ...f,
                horizontalScrolling: g
              };
            }
            if (p.affectsConfiguration(CRe)) {
              const g = !!a.getValue(CRe);
              f = {
                ...f,
                scrollByPage: g
              };
            }
            if (p.affectsConfiguration(TRe)) {
              const g = !!a.getValue(TRe);
              f = {
                ...f,
                smoothScrolling: g
              };
            }
            if (p.affectsConfiguration(F6e)) {
              const g = a.getValue(F6e);
              f = {
                ...f,
                mouseWheelScrollSensitivity: g
              };
            }
            if (p.affectsConfiguration(B6e)) {
              const g = a.getValue(B6e);
              f = {
                ...f,
                fastScrollSensitivity: g
              };
            }
            Object.keys(f).length > 0 && this.updateOptions(f);
          })), this.navigator = new Nna(this, {
            configurationService: a,
            ...r
          }), this.disposables.add(this.navigator);
        }
        updateOptions(t) {
          super.updateOptions(t), t.overrideStyles !== void 0 && this.updateStyles(t.overrideStyles), t.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!t.multipleSelectionSupport);
        }
        updateStyles(t) {
          this.style(t ? Y1t(t) : E8t);
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
      }, Dna = Ae([F(5, Dr), F(6, pp), F(7, fi), F(8, _n)], Dna), QPr = class extends oSt {
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l, c) {
          const u = typeof s.horizontalScrolling < "u" ? s.horizontalScrolling : !!l.getValue(Qve),
            [d, h] = c.invokeFunction(zPr, s);
          super(t, e, n, i, r, {
            keyboardSupport: !1,
            ...d,
            horizontalScrolling: u
          }), this.disposables.add(h), this.contextKeyService = GPr(o, this), this.disposables.add(qPr(this.contextKeyService, this)), this.listSupportsMultiSelect = aSt.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(s.multipleSelectionSupport !== !1), q8t.bindTo(this.contextKeyService).set(!!s.selectionNavigation), this.listHasSelectionOrFocus = _ui.bindTo(this.contextKeyService), this.listDoubleSelection = O6e.bindTo(this.contextKeyService), this.listMultiSelection = VPr.bindTo(this.contextKeyService), this.horizontalScrolling = s.horizontalScrolling, this._useAltAsMultipleSelectionModifier = NHe(l), this.disposables.add(this.contextKeyService), this.disposables.add(a.register(this)), this.updateStyles(s.overrideStyles), this.disposables.add(this.onDidChangeSelection(() => {
            const f = this.getSelection(),
              g = this.getFocus();
            this.contextKeyService.bufferChangeEvents(() => {
              this.listHasSelectionOrFocus.set(f.length > 0 || g.length > 0), this.listMultiSelection.set(f.length > 1), this.listDoubleSelection.set(f.length === 2);
            });
          })), this.disposables.add(this.onDidChangeFocus(() => {
            const f = this.getSelection(),
              g = this.getFocus();
            this.listHasSelectionOrFocus.set(f.length > 0 || g.length > 0);
          })), this.disposables.add(l.onDidChangeConfiguration(f => {
            f.affectsConfiguration(lSt) && (this._useAltAsMultipleSelectionModifier = NHe(l));
            let g = {};
            if (f.affectsConfiguration(Qve) && this.horizontalScrolling === void 0) {
              const _ = !!l.getValue(Qve);
              g = {
                ...g,
                horizontalScrolling: _
              };
            }
            if (f.affectsConfiguration(CRe)) {
              const _ = !!l.getValue(CRe);
              g = {
                ...g,
                scrollByPage: _
              };
            }
            if (f.affectsConfiguration(TRe)) {
              const _ = !!l.getValue(TRe);
              g = {
                ...g,
                smoothScrolling: _
              };
            }
            if (f.affectsConfiguration(F6e)) {
              const _ = l.getValue(F6e);
              g = {
                ...g,
                mouseWheelScrollSensitivity: _
              };
            }
            if (f.affectsConfiguration(B6e)) {
              const _ = l.getValue(B6e);
              g = {
                ...g,
                fastScrollSensitivity: _
              };
            }
            Object.keys(g).length > 0 && this.updateOptions(g);
          })), this.navigator = new Amh(this, {
            configurationService: l,
            ...s
          }), this.disposables.add(this.navigator);
        }
        updateOptions(t) {
          super.updateOptions(t), t.overrideStyles !== void 0 && this.updateStyles(t.overrideStyles), t.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!t.multipleSelectionSupport);
        }
        updateStyles(t) {
          this.style(t ? Y1t(t) : E8t);
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
      }, QPr = Ae([F(6, Dr), F(7, pp), F(8, fi), F(9, _n)], QPr), ZPr = class extends at {
        constructor(t, e) {
          super(), this.widget = t, this._onDidOpen = this._register(new Ze()), this.onDidOpen = this._onDidOpen.event, this._register(sn.filter(this.widget.onDidChangeSelection, n => r0e(n.browserEvent))(n => this.onSelectionFromKeyboard(n))), this._register(this.widget.onPointer(n => this.onPointer(n.element, n.browserEvent))), this._register(this.widget.onMouseDblClick(n => this.onMouseDblClick(n.element, n.browserEvent))), typeof e?.openOnSingleClick != "boolean" && e?.configurationService ? (this.openOnSingleClick = e?.configurationService.getValue(Sui) !== "doubleClick", this._register(e?.configurationService.onDidChangeConfiguration(n => {
            n.affectsConfiguration(Sui) && (this.openOnSingleClick = e?.configurationService.getValue(Sui) !== "doubleClick");
          }))) : this.openOnSingleClick = e?.openOnSingleClick ?? !0;
        }
        onSelectionFromKeyboard(t) {
          if (t.elements.length !== 1) return;
          const e = t.browserEvent,
            n = typeof e.preserveFocus == "boolean" ? e.preserveFocus : !0,
            i = typeof e.pinned == "boolean" ? e.pinned : !n;
          this._open(this.getSelectedElement(), n, i, !1, t.browserEvent);
        }
        onPointer(t, e) {
          if (!this.openOnSingleClick || e.detail === 2) return;
          const i = e.button === 1,
            r = !0,
            s = i,
            o = e.ctrlKey || e.metaKey || e.altKey;
          this._open(t, r, s, o, e);
        }
        onMouseDblClick(t, e) {
          if (!e) return;
          const n = e.target;
          if (n.classList.contains("monaco-tl-twistie") || n.classList.contains("monaco-icon-label") && n.classList.contains("folder-icon") && e.offsetX < 16) return;
          const r = !1,
            s = !0,
            o = e.ctrlKey || e.metaKey || e.altKey;
          this._open(t, r, s, o, e);
        }
        _open(t, e, n, i, r) {
          t && this._onDidOpen.fire({
            editorOptions: {
              preserveFocus: e,
              pinned: n,
              revealIfVisible: !0
            },
            sideBySide: i,
            element: t,
            browserEvent: r
          });
        }
      }, Nna = class extends ZPr {
        constructor(t, e) {
          super(t, e), this.widget = t;
        }
        getSelectedElement() {
          return this.widget.getSelectedElements()[0];
        }
      }, Amh = class extends ZPr {
        constructor(t, e) {
          super(t, e);
        }
        getSelectedElement() {
          return this.widget.getSelectedElements()[0];
        }
      }, Rmh = class extends ZPr {
        constructor(t, e) {
          super(t, e);
        }
        getSelectedElement() {
          return this.widget.getSelection()[0] ?? void 0;
        }
      }, JPr = class extends ghe {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l) {
          const {
            options: c,
            getTypeNavigationMode: u,
            disposable: d
          } = s.invokeFunction(gui, r);
          super(t, e, n, i, c), this.disposables.add(d), this.internals = new cSt(this, r, u, r.overrideStyles, o, a, l), this.disposables.add(this.internals);
        }
        updateOptions(t) {
          super.updateOptions(t), this.internals.updateOptions(t);
        }
      }, JPr = Ae([F(5, _n), F(6, Dr), F(7, pp), F(8, fi)], JPr), Lna = class extends _na {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l) {
          const {
            options: c,
            getTypeNavigationMode: u,
            disposable: d
          } = s.invokeFunction(gui, r);
          super(t, e, n, i, c), this.disposables.add(d), this.internals = new cSt(this, r, u, r.overrideStyles, o, a, l), this.disposables.add(this.internals);
        }
        updateOptions(t = {}) {
          super.updateOptions(t), t.overrideStyles && this.internals.updateStyleOverrides(t.overrideStyles), this.internals.updateOptions(t);
        }
      }, Lna = Ae([F(5, _n), F(6, Dr), F(7, pp), F(8, fi)], Lna), Iui = class extends R0e {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l, c) {
          const {
            options: u,
            getTypeNavigationMode: d,
            disposable: h
          } = o.invokeFunction(gui, s);
          super(t, e, n, i, r, u), this.disposables.add(h), this.internals = new cSt(this, s, d, s.overrideStyles, a, l, c), this.disposables.add(this.internals);
        }
        updateOptions(t = {}) {
          super.updateOptions(t), t.overrideStyles !== void 0 && this.internals.updateStyleOverrides(t.overrideStyles), this.internals.updateOptions(t);
        }
      }, Iui = Ae([F(6, _n), F(7, Dr), F(8, pp), F(9, fi)], Iui), LHe = class extends Mz {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l, c) {
          const {
            options: u,
            getTypeNavigationMode: d,
            disposable: h
          } = o.invokeFunction(gui, s);
          super(t, e, n, i, r, u), this.disposables.add(h), this.internals = new cSt(this, s, d, s.overrideStyles, a, l, c), this.disposables.add(this.internals);
        }
        updateOptions(t = {}) {
          super.updateOptions(t), t.overrideStyles && this.internals.updateStyleOverrides(t.overrideStyles), this.internals.updateOptions(t);
        }
      }, LHe = Ae([F(6, _n), F(7, Dr), F(8, pp), F(9, fi)], LHe), Ona = class extends Smh {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          const {
            options: d,
            getTypeNavigationMode: h,
            disposable: p
          } = a.invokeFunction(gui, o);
          super(t, e, n, i, r, s, d), this.disposables.add(p), this.internals = new cSt(this, o, h, o.overrideStyles, l, c, u), this.disposables.add(this.internals);
        }
        updateOptions(t) {
          super.updateOptions(t), this.internals.updateOptions(t);
        }
      }, Ona = Ae([F(7, _n), F(8, Dr), F(9, pp), F(10, fi)], Ona), cSt = class {
        constructor(t, e, n, i, r, s, o) {
          this.tree = t, this.disposables = new Pt(), this.contextKeyService = GPr(r, t), this.disposables.add(qPr(this.contextKeyService, t)), this.listSupportsMultiSelect = aSt.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(e.multipleSelectionSupport !== !1), q8t.bindTo(this.contextKeyService).set(!!e.selectionNavigation), this.listSupportFindWidget = Ina.bindTo(this.contextKeyService), this.listSupportFindWidget.set(e.findWidgetEnabled ?? !0), this.hasSelectionOrFocus = _ui.bindTo(this.contextKeyService), this.hasDoubleSelection = O6e.bindTo(this.contextKeyService), this.hasMultiSelection = VPr.bindTo(this.contextKeyService), this.treeElementCanCollapse = bui.bindTo(this.contextKeyService), this.treeElementHasParent = xna.bindTo(this.contextKeyService), this.treeElementCanExpand = yui.bindTo(this.contextKeyService), this.treeElementHasChild = Ana.bindTo(this.contextKeyService), this.treeFindOpen = Rna.bindTo(this.contextKeyService), this.treeStickyScrollFocused = iyn.bindTo(this.contextKeyService), this._useAltAsMultipleSelectionModifier = NHe(o), this.updateStyleOverrides(i);
          const l = () => {
              const u = t.getFocus()[0];
              if (!u) return;
              const d = t.getNode(u);
              this.treeElementCanCollapse.set(d.collapsible && !d.collapsed), this.treeElementHasParent.set(!!t.getParentElement(u)), this.treeElementCanExpand.set(d.collapsible && d.collapsed), this.treeElementHasChild.set(!!t.getFirstElementChild(u));
            },
            c = new Set();
          c.add(Pna), c.add(Mna), this.disposables.add(this.contextKeyService), this.disposables.add(s.register(t)), this.disposables.add(t.onDidChangeSelection(() => {
            const u = t.getSelection(),
              d = t.getFocus();
            this.contextKeyService.bufferChangeEvents(() => {
              this.hasSelectionOrFocus.set(u.length > 0 || d.length > 0), this.hasMultiSelection.set(u.length > 1), this.hasDoubleSelection.set(u.length === 2);
            });
          })), this.disposables.add(t.onDidChangeFocus(() => {
            const u = t.getSelection(),
              d = t.getFocus();
            this.hasSelectionOrFocus.set(u.length > 0 || d.length > 0), l();
          })), this.disposables.add(t.onDidChangeCollapseState(l)), this.disposables.add(t.onDidChangeModel(l)), this.disposables.add(t.onDidChangeFindOpenState(u => this.treeFindOpen.set(u))), this.disposables.add(t.onDidChangeStickyScrollFocused(u => this.treeStickyScrollFocused.set(u))), this.disposables.add(o.onDidChangeConfiguration(u => {
            let d = {};
            if (u.affectsConfiguration(lSt) && (this._useAltAsMultipleSelectionModifier = NHe(o)), u.affectsConfiguration(ryn)) {
              const h = o.getValue(ryn);
              d = {
                ...d,
                indent: h
              };
            }
            if (u.affectsConfiguration(wui) && e.renderIndentGuides === void 0) {
              const h = o.getValue(wui);
              d = {
                ...d,
                renderIndentGuides: h
              };
            }
            if (u.affectsConfiguration(TRe)) {
              const h = !!o.getValue(TRe);
              d = {
                ...d,
                smoothScrolling: h
              };
            }
            if (u.affectsConfiguration(KPr) || u.affectsConfiguration(kui)) {
              const h = Tmh(o);
              d = {
                ...d,
                defaultFindMode: h
              };
            }
            if (u.affectsConfiguration(YPr) || u.affectsConfiguration(kui)) {
              const h = n();
              d = {
                ...d,
                typeNavigationMode: h
              };
            }
            if (u.affectsConfiguration(XPr)) {
              const h = Emh(o);
              d = {
                ...d,
                defaultFindMatchType: h
              };
            }
            if (u.affectsConfiguration(Qve) && e.horizontalScrolling === void 0) {
              const h = !!o.getValue(Qve);
              d = {
                ...d,
                horizontalScrolling: h
              };
            }
            if (u.affectsConfiguration(CRe)) {
              const h = !!o.getValue(CRe);
              d = {
                ...d,
                scrollByPage: h
              };
            }
            if (u.affectsConfiguration(Cui) && e.expandOnlyOnTwistieClick === void 0 && (d = {
              ...d,
              expandOnlyOnTwistieClick: o.getValue(Cui) === "doubleClick"
            }), u.affectsConfiguration(Tui)) {
              const h = o.getValue(Tui);
              d = {
                ...d,
                enableStickyScroll: h
              };
            }
            if (u.affectsConfiguration(Eui)) {
              const h = Math.max(1, o.getValue(Eui));
              d = {
                ...d,
                stickyScrollMaxItemCount: h
              };
            }
            if (u.affectsConfiguration(F6e)) {
              const h = o.getValue(F6e);
              d = {
                ...d,
                mouseWheelScrollSensitivity: h
              };
            }
            if (u.affectsConfiguration(B6e)) {
              const h = o.getValue(B6e);
              d = {
                ...d,
                fastScrollSensitivity: h
              };
            }
            Object.keys(d).length > 0 && t.updateOptions(d);
          })), this.disposables.add(this.contextKeyService.onDidChangeContext(u => {
            u.affectsSome(c) && t.updateOptions({
              typeNavigationMode: n()
            });
          })), this.navigator = new Rmh(t, {
            configurationService: o,
            ...e
          }), this.disposables.add(this.navigator);
        }
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
        updateOptions(t) {
          t.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!t.multipleSelectionSupport);
        }
        updateStyleOverrides(t) {
          this.tree.style(t ? Y1t(t) : E8t);
        }
        dispose() {
          this.disposables.dispose();
        }
      }, cSt = Ae([F(4, Dr), F(5, pp), F(6, fi)], cSt), Pmh = Ui.as(_p.Configuration), Pmh.registerConfiguration({
        id: "workbench",
        order: 7,
        title: D(2079, null),
        type: "object",
        properties: {
          [lSt]: {
            type: "string",
            enum: ["ctrlCmd", "alt"],
            markdownEnumDescriptions: [D(2080, null), D(2081, null)],
            default: "ctrlCmd",
            description: D(2082, null)
          },
          [Sui]: {
            type: "string",
            enum: ["singleClick", "doubleClick"],
            default: "singleClick",
            description: D(2083, null)
          },
          [Qve]: {
            type: "boolean",
            default: !1,
            description: D(2084, null)
          },
          [CRe]: {
            type: "boolean",
            default: !1,
            description: D(2085, null)
          },
          [ryn]: {
            type: "number",
            default: 8,
            minimum: 4,
            maximum: 40,
            description: D(2086, null)
          },
          [wui]: {
            type: "string",
            enum: ["none", "onHover", "always"],
            default: "onHover",
            description: D(2087, null)
          },
          [TRe]: {
            type: "boolean",
            default: !1,
            description: D(2088, null)
          },
          [F6e]: {
            type: "number",
            default: 1,
            markdownDescription: D(2089, null)
          },
          [B6e]: {
            type: "number",
            default: 5,
            markdownDescription: D(2090, null)
          },
          [KPr]: {
            type: "string",
            enum: ["highlight", "filter"],
            enumDescriptions: [D(2091, null), D(2092, null)],
            default: "highlight",
            description: D(2093, null)
          },
          [kui]: {
            type: "string",
            enum: ["simple", "highlight", "filter"],
            enumDescriptions: [D(2094, null), D(2095, null), D(2096, null)],
            default: "highlight",
            description: D(2097, null),
            deprecated: !0,
            deprecationMessage: D(2098, null)
          },
          [XPr]: {
            type: "string",
            enum: ["fuzzy", "contiguous"],
            enumDescriptions: [D(2099, null), D(2100, null)],
            default: "fuzzy",
            description: D(2101, null)
          },
          [Cui]: {
            type: "string",
            enum: ["singleClick", "doubleClick"],
            default: "singleClick",
            description: D(2102, null)
          },
          [Tui]: {
            type: "boolean",
            default: !0,
            description: D(2103, null)
          },
          [Eui]: {
            type: "number",
            minimum: 1,
            default: 7,
            markdownDescription: D(2104, null, "`#workbench.tree.enableStickyScroll#`")
          },
          [YPr]: {
            type: "string",
            enum: ["automatic", "trigger"],
            default: "automatic",
            markdownDescription: D(2105, null)
          }
        }
      });
    }
  }),
  OHe,
  Mmh,
  z8t,
  Zve,
  uSt = L({
    "referencesModel.js"() {
      "use strict";

      E(), bi(), qt(), pbn(), Ve(), hu(), Rr(), Da(), Sz(), Js(), Lt(), OHe = class {
        constructor(t, e, n, i) {
          this.isProviderFirst = t, this.parent = e, this.link = n, this._rangeCallback = i, this.id = hbn.nextId();
        }
        get uri() {
          return this.link.uri;
        }
        get range() {
          return this._range ?? this.link.targetSelectionRange ?? this.link.range;
        }
        set range(t) {
          this._range = t, this._rangeCallback(this);
        }
        get ariaMessage() {
          const t = this.parent.getPreview(this)?.preview(this.range);
          return t ? D(1227, null, t.value, Ta(this.uri), this.range.startLineNumber, this.range.startColumn) : D(1226, null, Ta(this.uri), this.range.startLineNumber, this.range.startColumn);
        }
      }, Mmh = class {
        constructor(t) {
          this._modelReference = t;
        }
        dispose() {
          this._modelReference.dispose();
        }
        preview(t, e = 8) {
          const n = this._modelReference.object.textEditorModel;
          if (!n) return;
          const {
              startLineNumber: i,
              startColumn: r,
              endLineNumber: s,
              endColumn: o
            } = t,
            a = n.getWordUntilPosition({
              lineNumber: i,
              column: r - e
            }),
            l = new zt(i, a.startColumn, i, r),
            c = new zt(s, o, s, rI.MAX_SAFE_SMALL_INTEGER),
            u = n.getValueInRange(l).replace(/^\s+/, ""),
            d = n.getValueInRange(t),
            h = n.getValueInRange(c).replace(/\s+$/, "");
          return {
            value: u + d + h,
            highlight: {
              start: u.length,
              end: u.length + d.length
            }
          };
        }
      }, z8t = class {
        constructor(t, e) {
          this.parent = t, this.uri = e, this.children = [], this._previews = new od(), this._isDisposed = !1;
        }
        dispose() {
          this._isDisposed = !0, Bc(this._previews.values()), this._previews.clear();
        }
        getPreview(t) {
          return this._previews.get(t.uri);
        }
        get ariaMessage() {
          const t = this.children.length;
          return t === 1 ? D(1228, null, Ta(this.uri), this.uri.fsPath) : D(1229, null, t, Ta(this.uri), this.uri.fsPath);
        }
        async resolve(t) {
          if (this._isDisposed) return this;
          if (this._previews.size !== 0) return this;
          for (const e of this.children) {
            if (this._isDisposed) return this;
            if (!this._previews.has(e.uri)) try {
              const n = await t.createModelReference(e.uri);
              if (this._isDisposed) return n.dispose(), this;
              this._previews.set(e.uri, new Mmh(n));
            } catch (n) {
              this._isDisposed || Sr(n);
            }
          }
          return this;
        }
      }, Zve = class hso {
        constructor(e, n) {
          this.groups = [], this.references = [], this._onDidChangeReferenceRange = new Ze(), this.onDidChangeReferenceRange = this._onDidChangeReferenceRange.event, this._links = e, this._title = n;
          const [i] = e;
          e.sort(hso._compareReferences);
          let r;
          for (const s of e) if ((!r || !Iu.isEqual(r.uri, s.uri, !0)) && (r = new z8t(this, s.uri), this.groups.push(r)), r.children.length === 0 || hso._compareReferences(s, r.children[r.children.length - 1]) !== 0) {
            const o = new OHe(i === s, r, s, a => this._onDidChangeReferenceRange.fire(a));
            this.references.push(o), r.children.push(o);
          }
        }
        dispose() {
          Bc(this.groups), this._onDidChangeReferenceRange.dispose(), this.groups.length = 0;
        }
        clone() {
          return new hso(this._links, this._title);
        }
        get title() {
          return this._title;
        }
        get isEmpty() {
          return this.groups.length === 0;
        }
        get ariaMessage() {
          return this.isEmpty ? D(1230, null) : this.references.length === 1 ? D(1231, null, this.references[0].uri.fsPath) : this.groups.length === 1 ? D(1232, null, this.references.length, this.groups[0].uri.fsPath) : D(1233, null, this.references.length, this.groups.length);
        }
        nextOrPreviousReference(e, n) {
          const {
            parent: i
          } = e;
          let r = i.children.indexOf(e);
          const s = i.children.length,
            o = i.parent.groups.length;
          return o === 1 || n && r + 1 < s || !n && r > 0 ? (n ? r = (r + 1) % s : r = (r + s - 1) % s, i.children[r]) : (r = i.parent.groups.indexOf(i), n ? (r = (r + 1) % o, i.parent.groups[r].children[0]) : (r = (r + o - 1) % o, i.parent.groups[r].children[i.parent.groups[r].children.length - 1]));
        }
        nearestReference(e, n) {
          const i = this.references.map((r, s) => ({
            idx: s,
            prefixLen: xke(r.uri.toString(), e.toString()),
            offsetDist: Math.abs(r.range.startLineNumber - n.lineNumber) * 100 + Math.abs(r.range.startColumn - n.column)
          })).sort((r, s) => r.prefixLen > s.prefixLen ? -1 : r.prefixLen < s.prefixLen ? 1 : r.offsetDist < s.offsetDist ? -1 : r.offsetDist > s.offsetDist ? 1 : 0)[0];
          if (i) return this.references[i.idx];
        }
        referenceAt(e, n) {
          for (const i of this.references) if (i.uri.toString() === e.toString() && zt.containsPosition(i.range, n)) return i;
        }
        firstReference() {
          for (const e of this.references) if (e.isProviderFirst) return e;
          return this.references[0];
        }
        static _compareReferences(e, n) {
          return Iu.compare(e.uri, n.uri) || zt.compareRangesUsingStarts(e.range, n.range);
        }
      };
    }
  }),
  db1 = L({
    "referencesWidget.css"() {}
  }),
  hb1 = L({
    "countBadge.css"() {}
  }),
  eMr,
  Dmh = L({
    "countBadge.js"() {
      "use strict";

      E(), qn(), Da(), hb1(), Ve(), RW(), eMr = class extends at {
        constructor(t, e, n) {
          super(), this.options = e, this.styles = n, this.count = 0, this.hover = this._register(new ei()), this.element = gr(t, wi(".monaco-count-badge")), this._register(On(() => t.removeChild(this.element))), this.countFormat = this.options.countFormat || "{0}", this.titleFormat = this.options.titleFormat || "", this.setCount(this.options.count || 0), this.updateHover();
        }
        setCount(t) {
          this.count = t, this.render();
        }
        setCountFormat(t) {
          this.countFormat = t, this.render();
        }
        setTitleFormat(t) {
          this.titleFormat = t, this.updateHover(), this.render();
        }
        updateHover() {
          this.titleFormat !== "" && !this.hover.value ? this.hover.value = lB().setupDelayedHoverAtMouse(this.element, () => ({
            content: gY(this.titleFormat, this.count),
            appearance: {
              compact: !0
            }
          })) : this.titleFormat === "" && this.hover.value && (this.hover.value = void 0);
        }
        render() {
          this.element.textContent = gY(this.countFormat, this.count), this.element.style.backgroundColor = this.styles.badgeBackground ?? "", this.element.style.color = this.styles.badgeForeground ?? "", this.styles.badgeBorder && (this.element.style.border = `1px solid ${this.styles.badgeBorder}`);
        }
      };
    }
  }),
  iit,
  tMr = L({
    "highlightedLabel.js"() {
      "use strict";

      E(), qn(), RW(), lR(), AW(), Ve(), sp(), iit = class muy extends at {
        constructor(e, n) {
          super(), this.options = n, this.text = "", this.title = "", this.highlights = [], this.supportIcons = !1, this.didEverRender = !1, this.domNode = gr(e, wi("span.monaco-highlighted-label"));
        }
        get element() {
          return this.domNode;
        }
        set(e, n = [], i = "", r, s) {
          e || (e = "");
          const o = !!s;
          r && (e = muy.escapeNewLines(e, n)), !(this.didEverRender && this.text === e && this.title === i && this.supportIcons === o && Jh(this.highlights, n)) && (this.text = e, this.title = i, this.highlights = n, this.supportIcons = o, this.render());
        }
        render() {
          const e = [];
          let n = 0;
          for (const i of this.highlights) {
            if (i.end === i.start) continue;
            if (n < i.start) {
              const o = this.text.substring(n, i.start);
              this.supportIcons ? e.push(...O6(o)) : e.push(o), n = i.start;
            }
            const r = this.text.substring(n, i.end),
              s = wi("span.highlight", void 0, ...(this.supportIcons ? O6(r) : [r]));
            i.extraClasses && s.classList.add(...i.extraClasses), e.push(s), n = i.end;
          }
          if (n < this.text.length) {
            const i = this.text.substring(n);
            this.supportIcons ? e.push(...O6(i)) : e.push(i);
          }
          if (yE(this.domNode, ...e), this.options?.hoverDelegate?.showNativeHover) this.domNode.title = this.title;else if (!this.customHover && this.title !== "") {
            const i = this.options?.hoverDelegate ?? m2("mouse");
            this.customHover = this._register(lB().setupManagedHover(i, this.domNode, this.title));
          } else this.customHover && this.customHover.update(this.title);
          this.didEverRender = !0;
        }
        static escapeNewLines(e, n) {
          let i = 0,
            r = 0;
          return e.replace(/\r\n|\r|\n/g, (s, o) => {
            r = s === `\r
` ? -1 : 0, o += i;
            for (const a of n) a.end <= o || (a.start >= o && (a.start += r), a.end >= o && (a.end += r));
            return i += r, "\u23CE";
          });
        }
      };
    }
  }),
  pb1 = L({
    "iconlabel.css"() {}
  });