var fu,
  Xrl,
  _9t,
  Aps,
  Rps,
  Skn,
  b9t,
  FXe,
  QC,
  kkn,
  v0e,
  aTi,
  vvt,
  Mps,
  wkn,
  Dps,
  Ckn,
  Pps,
  Lps,
  Nps,
  Ops,
  BXe,
  Tkn,
  wse,
  cTi,
  lTi,
  Ekn,
  Mve,
  uTi,
  y9t,
  Ikn,
  Dve,
  _0e,
  b0e,
  xkn,
  Akn,
  Rkn,
  Zrl,
  WV,
  dTi,
  C6e,
  hTi,
  Fps,
  Qrl,
  Jrl,
  XMe,
  S9t,
  k9t,
  qU,
  _vt,
  UXe,
  esl,
  Em = W({
    "listService.js"() {
      "use strict";

      I(), Jt(), qil(), NV(), ips(), Bue(), Tps(), Vrl(), yps(), Ct(), we(), ut(), Sn(), _h(), dn(), sf(), ka(), nt(), ao(), pr(), rf(), fu = vn("listService"), Xrl = class {
        constructor() {
          this.disposables = new We(), this.lists = [], this._lastFocusedWidget = void 0;
        }
        get lastFocusedList() {
          return this._lastFocusedWidget;
        }
        setLastFocusedList(e) {
          e !== this._lastFocusedWidget && (this._lastFocusedWidget?.getHTMLElement().classList.remove("last-focused"), this._lastFocusedWidget = e, this._lastFocusedWidget?.getHTMLElement().classList.add("last-focused"));
        }
        register(e, t) {
          if (this.lists.some(i => i.widget === e)) throw new Error("Cannot register the same widget multiple times");
          const n = {
            widget: e,
            extraContextKeys: t
          };
          return this.lists.push(n), yD(e.getHTMLElement()) && this.setLastFocusedList(e), T_(e.onDidFocus(() => this.setLastFocusedList(e)), en(() => this.lists.splice(this.lists.indexOf(n), 1)), e.onDidDispose(() => {
            this.lists = this.lists.filter(i => i !== n), this._lastFocusedWidget === e && this.setLastFocusedList(void 0);
          }));
        }
        dispose() {
          this.disposables.dispose();
        }
      }, _9t = new Mt("listScrollAtBoundary", "none"), Aps = he.or(_9t.isEqualTo("top"), _9t.isEqualTo("both")), Rps = he.or(_9t.isEqualTo("bottom"), _9t.isEqualTo("both")), Skn = new Mt("listFocus", !0), b9t = new Mt("treestickyScrollFocused", !1), FXe = new Mt("listSupportsMultiselect", !0), QC = he.and(Skn, he.not(QP), b9t.negate()), kkn = new Mt("listHasSelectionOrFocus", !1), v0e = new Mt("listDoubleSelection", !1), aTi = new Mt("listMultiSelection", !1), vvt = new Mt("listSelectionNavigation", !1), Mps = new Mt("listSupportsFind", !0), wkn = new Mt("treeElementCanCollapse", !1), Dps = new Mt("treeElementHasParent", !1), Ckn = new Mt("treeElementCanExpand", !1), Pps = new Mt("treeElementHasChild", !1), Lps = new Mt("treeFindOpen", !1), Nps = "listTypeNavigationMode", Ops = "listAutomaticKeyboardNavigation", BXe = "workbench.list.multiSelectModifier", Tkn = "workbench.list.openMode", wse = "workbench.list.horizontalScrolling", cTi = "workbench.list.defaultFindMode", lTi = "workbench.list.typeNavigationMode", Ekn = "workbench.list.keyboardNavigation", Mve = "workbench.list.scrollByPage", uTi = "workbench.list.defaultFindMatchType", y9t = "workbench.tree.indent", Ikn = "workbench.tree.renderIndentGuides", Dve = "workbench.list.smoothScrolling", _0e = "workbench.list.mouseWheelScrollSensitivity", b0e = "workbench.list.fastScrollSensitivity", xkn = "workbench.tree.expandMode", Akn = "workbench.tree.enableStickyScroll", Rkn = "workbench.tree.stickyScrollMaxItemCount", Zrl = class extends Ee {
        constructor(e) {
          super(), this.configurationService = e, this.useAltAsMultipleSelectionModifier = YMe(e), this.registerListeners();
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(e => {
            e.affectsConfiguration(BXe) && (this.useAltAsMultipleSelectionModifier = YMe(this.configurationService));
          }));
        }
        isSelectionSingleChangeEvent(e) {
          return this.useAltAsMultipleSelectionModifier ? e.browserEvent.altKey : Cel(e);
        }
        isSelectionRangeChangeEvent(e) {
          return Tel(e);
        }
      }, WV = class extends gR {
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c) {
          const l = typeof r.horizontalScrolling < "u" ? r.horizontalScrolling : !!a.getValue(wse),
            [u, h] = c.invokeFunction(oTi, r);
          super(e, t, n, i, {
            keyboardSupport: !1,
            ...u,
            horizontalScrolling: l
          }), this.disposables.add(h), this.contextKeyService = rTi(s, this), this.disposables.add(sTi(this.contextKeyService, this)), this.listSupportsMultiSelect = FXe.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(r.multipleSelectionSupport !== !1), vvt.bindTo(this.contextKeyService).set(!!r.selectionNavigation), this.listHasSelectionOrFocus = kkn.bindTo(this.contextKeyService), this.listDoubleSelection = v0e.bindTo(this.contextKeyService), this.listMultiSelection = aTi.bindTo(this.contextKeyService), this.horizontalScrolling = r.horizontalScrolling, this._useAltAsMultipleSelectionModifier = YMe(a), this.disposables.add(this.contextKeyService), this.disposables.add(o.register(this)), this.updateStyles(r.overrideStyles), this.disposables.add(this.onDidChangeSelection(() => {
            const g = this.getSelection(),
              f = this.getFocus();
            this.contextKeyService.bufferChangeEvents(() => {
              this.listHasSelectionOrFocus.set(g.length > 0 || f.length > 0), this.listMultiSelection.set(g.length > 1), this.listDoubleSelection.set(g.length === 2);
            });
          })), this.disposables.add(this.onDidChangeFocus(() => {
            const g = this.getSelection(),
              f = this.getFocus();
            this.listHasSelectionOrFocus.set(g.length > 0 || f.length > 0);
          })), this.disposables.add(a.onDidChangeConfiguration(g => {
            g.affectsConfiguration(BXe) && (this._useAltAsMultipleSelectionModifier = YMe(a));
            let f = {};
            if (g.affectsConfiguration(wse) && this.horizontalScrolling === void 0) {
              const v = !!a.getValue(wse);
              f = {
                ...f,
                horizontalScrolling: v
              };
            }
            if (g.affectsConfiguration(Mve)) {
              const v = !!a.getValue(Mve);
              f = {
                ...f,
                scrollByPage: v
              };
            }
            if (g.affectsConfiguration(Dve)) {
              const v = !!a.getValue(Dve);
              f = {
                ...f,
                smoothScrolling: v
              };
            }
            if (g.affectsConfiguration(_0e)) {
              const v = a.getValue(_0e);
              f = {
                ...f,
                mouseWheelScrollSensitivity: v
              };
            }
            if (g.affectsConfiguration(b0e)) {
              const v = a.getValue(b0e);
              f = {
                ...f,
                fastScrollSensitivity: v
              };
            }
            Object.keys(f).length > 0 && this.updateOptions(f);
          })), this.navigator = new Fps(this, {
            configurationService: a,
            ...r
          }), this.disposables.add(this.navigator);
        }
        updateOptions(e) {
          super.updateOptions(e), e.overrideStyles !== void 0 && this.updateStyles(e.overrideStyles), e.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!e.multipleSelectionSupport);
        }
        updateStyles(e) {
          this.style(e ? h0e(e) : ivt);
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
      }, WV = re([C(5, Tn), C(6, fu), C(7, qt), C(8, wt)], WV), dTi = class extends uvt {
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c) {
          const l = typeof r.horizontalScrolling < "u" ? r.horizontalScrolling : !!a.getValue(wse),
            [u, h] = c.invokeFunction(oTi, r);
          super(e, t, n, i, {
            keyboardSupport: !1,
            ...u,
            horizontalScrolling: l
          }), this.disposables = new We(), this.disposables.add(h), this.contextKeyService = rTi(s, this), this.disposables.add(sTi(this.contextKeyService, this.widget)), this.horizontalScrolling = r.horizontalScrolling, this.listSupportsMultiSelect = FXe.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(r.multipleSelectionSupport !== !1), vvt.bindTo(this.contextKeyService).set(!!r.selectionNavigation), this._useAltAsMultipleSelectionModifier = YMe(a), this.disposables.add(this.contextKeyService), this.disposables.add(o.register(this)), this.updateStyles(r.overrideStyles), this.disposables.add(a.onDidChangeConfiguration(g => {
            g.affectsConfiguration(BXe) && (this._useAltAsMultipleSelectionModifier = YMe(a));
            let f = {};
            if (g.affectsConfiguration(wse) && this.horizontalScrolling === void 0) {
              const v = !!a.getValue(wse);
              f = {
                ...f,
                horizontalScrolling: v
              };
            }
            if (g.affectsConfiguration(Mve)) {
              const v = !!a.getValue(Mve);
              f = {
                ...f,
                scrollByPage: v
              };
            }
            if (g.affectsConfiguration(Dve)) {
              const v = !!a.getValue(Dve);
              f = {
                ...f,
                smoothScrolling: v
              };
            }
            if (g.affectsConfiguration(_0e)) {
              const v = a.getValue(_0e);
              f = {
                ...f,
                mouseWheelScrollSensitivity: v
              };
            }
            if (g.affectsConfiguration(b0e)) {
              const v = a.getValue(b0e);
              f = {
                ...f,
                fastScrollSensitivity: v
              };
            }
            Object.keys(f).length > 0 && this.updateOptions(f);
          })), this.navigator = new Fps(this, {
            configurationService: a,
            ...r
          }), this.disposables.add(this.navigator);
        }
        updateOptions(e) {
          super.updateOptions(e), e.overrideStyles !== void 0 && this.updateStyles(e.overrideStyles), e.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!e.multipleSelectionSupport);
        }
        updateStyles(e) {
          this.style(e ? h0e(e) : ivt);
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
      }, dTi = re([C(5, Tn), C(6, fu), C(7, qt), C(8, wt)], dTi), C6e = class extends NXe {
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c, l) {
          const u = typeof s.horizontalScrolling < "u" ? s.horizontalScrolling : !!c.getValue(wse),
            [h, p] = l.invokeFunction(oTi, s);
          super(e, t, n, i, r, {
            keyboardSupport: !1,
            ...h,
            horizontalScrolling: u
          }), this.disposables.add(p), this.contextKeyService = rTi(o, this), this.disposables.add(sTi(this.contextKeyService, this)), this.listSupportsMultiSelect = FXe.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(s.multipleSelectionSupport !== !1), vvt.bindTo(this.contextKeyService).set(!!s.selectionNavigation), this.listHasSelectionOrFocus = kkn.bindTo(this.contextKeyService), this.listDoubleSelection = v0e.bindTo(this.contextKeyService), this.listMultiSelection = aTi.bindTo(this.contextKeyService), this.horizontalScrolling = s.horizontalScrolling, this._useAltAsMultipleSelectionModifier = YMe(c), this.disposables.add(this.contextKeyService), this.disposables.add(a.register(this)), this.updateStyles(s.overrideStyles), this.disposables.add(this.onDidChangeSelection(() => {
            const f = this.getSelection(),
              v = this.getFocus();
            this.contextKeyService.bufferChangeEvents(() => {
              this.listHasSelectionOrFocus.set(f.length > 0 || v.length > 0), this.listMultiSelection.set(f.length > 1), this.listDoubleSelection.set(f.length === 2);
            });
          })), this.disposables.add(this.onDidChangeFocus(() => {
            const f = this.getSelection(),
              v = this.getFocus();
            this.listHasSelectionOrFocus.set(f.length > 0 || v.length > 0);
          })), this.disposables.add(c.onDidChangeConfiguration(f => {
            f.affectsConfiguration(BXe) && (this._useAltAsMultipleSelectionModifier = YMe(c));
            let v = {};
            if (f.affectsConfiguration(wse) && this.horizontalScrolling === void 0) {
              const b = !!c.getValue(wse);
              v = {
                ...v,
                horizontalScrolling: b
              };
            }
            if (f.affectsConfiguration(Mve)) {
              const b = !!c.getValue(Mve);
              v = {
                ...v,
                scrollByPage: b
              };
            }
            if (f.affectsConfiguration(Dve)) {
              const b = !!c.getValue(Dve);
              v = {
                ...v,
                smoothScrolling: b
              };
            }
            if (f.affectsConfiguration(_0e)) {
              const b = c.getValue(_0e);
              v = {
                ...v,
                mouseWheelScrollSensitivity: b
              };
            }
            if (f.affectsConfiguration(b0e)) {
              const b = c.getValue(b0e);
              v = {
                ...v,
                fastScrollSensitivity: b
              };
            }
            Object.keys(v).length > 0 && this.updateOptions(v);
          })), this.navigator = new Qrl(this, {
            configurationService: c,
            ...s
          }), this.disposables.add(this.navigator);
        }
        updateOptions(e) {
          super.updateOptions(e), e.overrideStyles !== void 0 && this.updateStyles(e.overrideStyles), e.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!e.multipleSelectionSupport);
        }
        updateStyles(e) {
          this.style(e ? h0e(e) : ivt);
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
      }, C6e = re([C(6, Tn), C(7, fu), C(8, qt), C(9, wt)], C6e), hTi = class extends Ee {
        constructor(e, t) {
          super(), this.widget = e, this._onDidOpen = this._register(new be()), this.onDidOpen = this._onDidOpen.event, this._register(It.filter(this.widget.onDidChangeSelection, n => CV(n.browserEvent))(n => this.onSelectionFromKeyboard(n))), this._register(this.widget.onPointer(n => this.onPointer(n.element, n.browserEvent))), this._register(this.widget.onMouseDblClick(n => this.onMouseDblClick(n.element, n.browserEvent))), typeof t?.openOnSingleClick != "boolean" && t?.configurationService ? (this.openOnSingleClick = t?.configurationService.getValue(Tkn) !== "doubleClick", this._register(t?.configurationService.onDidChangeConfiguration(n => {
            n.affectsConfiguration(Tkn) && (this.openOnSingleClick = t?.configurationService.getValue(Tkn) !== "doubleClick");
          }))) : this.openOnSingleClick = t?.openOnSingleClick ?? !0;
        }
        onSelectionFromKeyboard(e) {
          if (e.elements.length !== 1) return;
          const t = e.browserEvent,
            n = typeof t.preserveFocus == "boolean" ? t.preserveFocus : !0,
            i = typeof t.pinned == "boolean" ? t.pinned : !n;
          this._open(this.getSelectedElement(), n, i, !1, e.browserEvent);
        }
        onPointer(e, t) {
          if (!this.openOnSingleClick || t.detail === 2) return;
          const i = t.button === 1,
            r = !0,
            s = i,
            o = t.ctrlKey || t.metaKey || t.altKey;
          this._open(e, r, s, o, t);
        }
        onMouseDblClick(e, t) {
          if (!t) return;
          const n = t.target;
          if (n.classList.contains("monaco-tl-twistie") || n.classList.contains("monaco-icon-label") && n.classList.contains("folder-icon") && t.offsetX < 16) return;
          const r = !1,
            s = !0,
            o = t.ctrlKey || t.metaKey || t.altKey;
          this._open(e, r, s, o, t);
        }
        _open(e, t, n, i, r) {
          e && this._onDidOpen.fire({
            editorOptions: {
              preserveFocus: t,
              pinned: n,
              revealIfVisible: !0
            },
            sideBySide: i,
            element: e,
            browserEvent: r
          });
        }
      }, Fps = class extends hTi {
        constructor(e, t) {
          super(e, t), this.widget = e;
        }
        getSelectedElement() {
          return this.widget.getSelectedElements()[0];
        }
      }, Qrl = class extends hTi {
        constructor(e, t) {
          super(e, t);
        }
        getSelectedElement() {
          return this.widget.getSelectedElements()[0];
        }
      }, Jrl = class extends hTi {
        constructor(e, t) {
          super(e, t);
        }
        getSelectedElement() {
          return this.widget.getSelection()[0] ?? void 0;
        }
      }, XMe = class extends Tee {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c) {
          const {
            options: l,
            getTypeNavigationMode: u,
            disposable: h
          } = s.invokeFunction(ykn, r);
          super(e, t, n, i, l), this.disposables.add(h), this.internals = new UXe(this, r, u, r.overrideStyles, o, a, c), this.disposables.add(this.internals);
        }
        updateOptions(e) {
          super.updateOptions(e), this.internals.updateOptions(e);
        }
      }, XMe = re([C(5, wt), C(6, Tn), C(7, fu), C(8, qt)], XMe), S9t = class extends bps {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c) {
          const {
            options: l,
            getTypeNavigationMode: u,
            disposable: h
          } = s.invokeFunction(ykn, r);
          super(e, t, n, i, l), this.disposables.add(h), this.internals = new UXe(this, r, u, r.overrideStyles, o, a, c), this.disposables.add(this.internals);
        }
        updateOptions(e = {}) {
          super.updateOptions(e), e.overrideStyles && this.internals.updateStyleOverrides(e.overrideStyles), this.internals.updateOptions(e);
        }
      }, S9t = re([C(5, wt), C(6, Tn), C(7, fu), C(8, qt)], S9t), k9t = class extends Uue {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c, l) {
          const {
            options: u,
            getTypeNavigationMode: h,
            disposable: p
          } = o.invokeFunction(ykn, s);
          super(e, t, n, i, r, u), this.disposables.add(p), this.internals = new UXe(this, s, h, s.overrideStyles, a, c, l), this.disposables.add(this.internals);
        }
        updateOptions(e = {}) {
          super.updateOptions(e), e.overrideStyles !== void 0 && this.internals.updateStyleOverrides(e.overrideStyles), this.internals.updateOptions(e);
        }
      }, k9t = re([C(6, wt), C(7, Tn), C(8, fu), C(9, qt)], k9t), qU = class extends jU {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c, l) {
          const {
            options: u,
            getTypeNavigationMode: h,
            disposable: p
          } = o.invokeFunction(ykn, s);
          super(e, t, n, i, r, u), this.disposables.add(p), this.internals = new UXe(this, s, h, s.overrideStyles, a, c, l), this.disposables.add(this.internals);
        }
        updateOptions(e = {}) {
          super.updateOptions(e), e.overrideStyles && this.internals.updateStyleOverrides(e.overrideStyles), this.internals.updateOptions(e);
        }
      }, qU = re([C(6, wt), C(7, Tn), C(8, fu), C(9, qt)], qU), _vt = class extends Grl {
        get contextKeyService() {
          return this.internals.contextKeyService;
        }
        get useAltAsMultipleSelectionModifier() {
          return this.internals.useAltAsMultipleSelectionModifier;
        }
        get onDidOpen() {
          return this.internals.onDidOpen;
        }
        constructor(e, t, n, i, r, s, o, a, c, l, u) {
          const {
            options: h,
            getTypeNavigationMode: p,
            disposable: g
          } = a.invokeFunction(ykn, o);
          super(e, t, n, i, r, s, h), this.disposables.add(g), this.internals = new UXe(this, o, p, o.overrideStyles, c, l, u), this.disposables.add(this.internals);
        }
        updateOptions(e) {
          super.updateOptions(e), this.internals.updateOptions(e);
        }
      }, _vt = re([C(7, wt), C(8, Tn), C(9, fu), C(10, qt)], _vt), UXe = class {
        constructor(e, t, n, i, r, s, o) {
          this.tree = e, this.disposables = new We(), this.contextKeyService = rTi(r, e), this.disposables.add(sTi(this.contextKeyService, e)), this.listSupportsMultiSelect = FXe.bindTo(this.contextKeyService), this.listSupportsMultiSelect.set(t.multipleSelectionSupport !== !1), vvt.bindTo(this.contextKeyService).set(!!t.selectionNavigation), this.listSupportFindWidget = Mps.bindTo(this.contextKeyService), this.listSupportFindWidget.set(t.findWidgetEnabled ?? !0), this.hasSelectionOrFocus = kkn.bindTo(this.contextKeyService), this.hasDoubleSelection = v0e.bindTo(this.contextKeyService), this.hasMultiSelection = aTi.bindTo(this.contextKeyService), this.treeElementCanCollapse = wkn.bindTo(this.contextKeyService), this.treeElementHasParent = Dps.bindTo(this.contextKeyService), this.treeElementCanExpand = Ckn.bindTo(this.contextKeyService), this.treeElementHasChild = Pps.bindTo(this.contextKeyService), this.treeFindOpen = Lps.bindTo(this.contextKeyService), this.treeStickyScrollFocused = b9t.bindTo(this.contextKeyService), this._useAltAsMultipleSelectionModifier = YMe(o), this.updateStyleOverrides(i);
          const c = () => {
              const u = e.getFocus()[0];
              if (!u) return;
              const h = e.getNode(u);
              this.treeElementCanCollapse.set(h.collapsible && !h.collapsed), this.treeElementHasParent.set(!!e.getParentElement(u)), this.treeElementCanExpand.set(h.collapsible && h.collapsed), this.treeElementHasChild.set(!!e.getFirstElementChild(u));
            },
            l = new Set();
          l.add(Nps), l.add(Ops), this.disposables.add(this.contextKeyService), this.disposables.add(s.register(e)), this.disposables.add(e.onDidChangeSelection(() => {
            const u = e.getSelection(),
              h = e.getFocus();
            this.contextKeyService.bufferChangeEvents(() => {
              this.hasSelectionOrFocus.set(u.length > 0 || h.length > 0), this.hasMultiSelection.set(u.length > 1), this.hasDoubleSelection.set(u.length === 2);
            });
          })), this.disposables.add(e.onDidChangeFocus(() => {
            const u = e.getSelection(),
              h = e.getFocus();
            this.hasSelectionOrFocus.set(u.length > 0 || h.length > 0), c();
          })), this.disposables.add(e.onDidChangeCollapseState(c)), this.disposables.add(e.onDidChangeModel(c)), this.disposables.add(e.onDidChangeFindOpenState(u => this.treeFindOpen.set(u))), this.disposables.add(e.onDidChangeStickyScrollFocused(u => this.treeStickyScrollFocused.set(u))), this.disposables.add(o.onDidChangeConfiguration(u => {
            let h = {};
            if (u.affectsConfiguration(BXe) && (this._useAltAsMultipleSelectionModifier = YMe(o)), u.affectsConfiguration(y9t)) {
              const p = o.getValue(y9t);
              h = {
                ...h,
                indent: p
              };
            }
            if (u.affectsConfiguration(Ikn) && t.renderIndentGuides === void 0) {
              const p = o.getValue(Ikn);
              h = {
                ...h,
                renderIndentGuides: p
              };
            }
            if (u.affectsConfiguration(Dve)) {
              const p = !!o.getValue(Dve);
              h = {
                ...h,
                smoothScrolling: p
              };
            }
            if (u.affectsConfiguration(cTi) || u.affectsConfiguration(Ekn)) {
              const p = Krl(o);
              h = {
                ...h,
                defaultFindMode: p
              };
            }
            if (u.affectsConfiguration(lTi) || u.affectsConfiguration(Ekn)) {
              const p = n();
              h = {
                ...h,
                typeNavigationMode: p
              };
            }
            if (u.affectsConfiguration(uTi)) {
              const p = Yrl(o);
              h = {
                ...h,
                defaultFindMatchType: p
              };
            }
            if (u.affectsConfiguration(wse) && t.horizontalScrolling === void 0) {
              const p = !!o.getValue(wse);
              h = {
                ...h,
                horizontalScrolling: p
              };
            }
            if (u.affectsConfiguration(Mve)) {
              const p = !!o.getValue(Mve);
              h = {
                ...h,
                scrollByPage: p
              };
            }
            if (u.affectsConfiguration(xkn) && t.expandOnlyOnTwistieClick === void 0 && (h = {
              ...h,
              expandOnlyOnTwistieClick: o.getValue(xkn) === "doubleClick"
            }), u.affectsConfiguration(Akn)) {
              const p = o.getValue(Akn);
              h = {
                ...h,
                enableStickyScroll: p
              };
            }
            if (u.affectsConfiguration(Rkn)) {
              const p = Math.max(1, o.getValue(Rkn));
              h = {
                ...h,
                stickyScrollMaxItemCount: p
              };
            }
            if (u.affectsConfiguration(_0e)) {
              const p = o.getValue(_0e);
              h = {
                ...h,
                mouseWheelScrollSensitivity: p
              };
            }
            if (u.affectsConfiguration(b0e)) {
              const p = o.getValue(b0e);
              h = {
                ...h,
                fastScrollSensitivity: p
              };
            }
            Object.keys(h).length > 0 && e.updateOptions(h);
          })), this.disposables.add(this.contextKeyService.onDidChangeContext(u => {
            u.affectsSome(l) && e.updateOptions({
              typeNavigationMode: n()
            });
          })), this.navigator = new Jrl(e, {
            configurationService: o,
            ...t
          }), this.disposables.add(this.navigator);
        }
        get onDidOpen() {
          return this.navigator.onDidOpen;
        }
        get useAltAsMultipleSelectionModifier() {
          return this._useAltAsMultipleSelectionModifier;
        }
        updateOptions(e) {
          e.multipleSelectionSupport !== void 0 && this.listSupportsMultiSelect.set(!!e.multipleSelectionSupport);
        }
        updateStyleOverrides(e) {
          this.tree.style(e ? h0e(e) : ivt);
        }
        dispose() {
          this.disposables.dispose();
        }
      }, UXe = re([C(4, Tn), C(5, fu), C(6, qt)], UXe), esl = yn.as(gu.Configuration), esl.registerConfiguration({
        id: "workbench",
        order: 7,
        title: k(2079, null),
        type: "object",
        properties: {
          [BXe]: {
            type: "string",
            enum: ["ctrlCmd", "alt"],
            markdownEnumDescriptions: [k(2080, null), k(2081, null)],
            default: "ctrlCmd",
            description: k(2082, null)
          },
          [Tkn]: {
            type: "string",
            enum: ["singleClick", "doubleClick"],
            default: "singleClick",
            description: k(2083, null)
          },
          [wse]: {
            type: "boolean",
            default: !1,
            description: k(2084, null)
          },
          [Mve]: {
            type: "boolean",
            default: !1,
            description: k(2085, null)
          },
          [y9t]: {
            type: "number",
            default: 8,
            minimum: 4,
            maximum: 40,
            description: k(2086, null)
          },
          [Ikn]: {
            type: "string",
            enum: ["none", "onHover", "always"],
            default: "onHover",
            description: k(2087, null)
          },
          [Dve]: {
            type: "boolean",
            default: !1,
            description: k(2088, null)
          },
          [_0e]: {
            type: "number",
            default: 1,
            markdownDescription: k(2089, null)
          },
          [b0e]: {
            type: "number",
            default: 5,
            markdownDescription: k(2090, null)
          },
          [cTi]: {
            type: "string",
            enum: ["highlight", "filter"],
            enumDescriptions: [k(2091, null), k(2092, null)],
            default: "highlight",
            description: k(2093, null)
          },
          [Ekn]: {
            type: "string",
            enum: ["simple", "highlight", "filter"],
            enumDescriptions: [k(2094, null), k(2095, null), k(2096, null)],
            default: "highlight",
            description: k(2097, null),
            deprecated: !0,
            deprecationMessage: k(2098, null)
          },
          [uTi]: {
            type: "string",
            enum: ["fuzzy", "contiguous"],
            enumDescriptions: [k(2099, null), k(2100, null)],
            default: "fuzzy",
            description: k(2101, null)
          },
          [xkn]: {
            type: "string",
            enum: ["singleClick", "doubleClick"],
            default: "singleClick",
            description: k(2102, null)
          },
          [Akn]: {
            type: "boolean",
            default: !0,
            description: k(2103, null)
          },
          [Rkn]: {
            type: "number",
            minimum: 1,
            default: 7,
            markdownDescription: k(2104, null, "`#workbench.tree.enableStickyScroll#`")
          },
          [lTi]: {
            type: "string",
            enum: ["automatic", "trigger"],
            default: "automatic",
            markdownDescription: k(2105, null)
          }
        }
      });
    }
  }),
  ZMe,
  tsl,
  bvt,
  GY,
  $Xe = W({
    "referencesModel.js"() {
      "use strict";

      I(), ii(), Ct(), I5t(), we(), lc(), Ui(), Ls(), aN(), rr(), ut(), ZMe = class {
        constructor(e, t, n, i) {
          this.isProviderFirst = e, this.parent = t, this.link = n, this._rangeCallback = i, this.id = E5t.nextId();
        }
        get uri() {
          return this.link.uri;
        }
        get range() {
          return this._range ?? this.link.targetSelectionRange ?? this.link.range;
        }
        set range(e) {
          this._range = e, this._rangeCallback(this);
        }
        get ariaMessage() {
          const e = this.parent.getPreview(this)?.preview(this.range);
          return e ? k(1227, null, e.value, _o(this.uri), this.range.startLineNumber, this.range.startColumn) : k(1226, null, _o(this.uri), this.range.startLineNumber, this.range.startColumn);
        }
      }, tsl = class {
        constructor(e) {
          this._modelReference = e;
        }
        dispose() {
          this._modelReference.dispose();
        }
        preview(e, t = 8) {
          const n = this._modelReference.object.textEditorModel;
          if (!n) return;
          const {
              startLineNumber: i,
              startColumn: r,
              endLineNumber: s,
              endColumn: o
            } = e,
            a = n.getWordUntilPosition({
              lineNumber: i,
              column: r - t
            }),
            c = new _t(i, a.startColumn, i, r),
            l = new _t(s, o, s, Sy.MAX_SAFE_SMALL_INTEGER),
            u = n.getValueInRange(c).replace(/^\s+/, ""),
            h = n.getValueInRange(e),
            p = n.getValueInRange(l).replace(/\s+$/, "");
          return {
            value: u + h + p,
            highlight: {
              start: u.length,
              end: u.length + h.length
            }
          };
        }
      }, bvt = class {
        constructor(e, t) {
          this.parent = e, this.uri = t, this.children = [], this._previews = new $c(), this._isDisposed = !1;
        }
        dispose() {
          this._isDisposed = !0, Oo(this._previews.values()), this._previews.clear();
        }
        getPreview(e) {
          return this._previews.get(e.uri);
        }
        get ariaMessage() {
          const e = this.children.length;
          return e === 1 ? k(1228, null, _o(this.uri), this.uri.fsPath) : k(1229, null, e, _o(this.uri), this.uri.fsPath);
        }
        async resolve(e) {
          if (this._isDisposed) return this;
          if (this._previews.size !== 0) return this;
          for (const t of this.children) {
            if (this._isDisposed) return this;
            if (!this._previews.has(t.uri)) try {
              const n = await e.createModelReference(t.uri);
              if (this._isDisposed) return n.dispose(), this;
              this._previews.set(t.uri, new tsl(n));
            } catch (n) {
              this._isDisposed || Vr(n);
            }
          }
          return this;
        }
      }, GY = class _Pr {
        constructor(t, n) {
          this.groups = [], this.references = [], this._onDidChangeReferenceRange = new be(), this.onDidChangeReferenceRange = this._onDidChangeReferenceRange.event, this._links = t, this._title = n;
          const [i] = t;
          t.sort(_Pr._compareReferences);
          let r;
          for (const s of t) if ((!r || !Sl.isEqual(r.uri, s.uri, !0)) && (r = new bvt(this, s.uri), this.groups.push(r)), r.children.length === 0 || _Pr._compareReferences(s, r.children[r.children.length - 1]) !== 0) {
            const o = new ZMe(i === s, r, s, a => this._onDidChangeReferenceRange.fire(a));
            this.references.push(o), r.children.push(o);
          }
        }
        dispose() {
          Oo(this.groups), this._onDidChangeReferenceRange.dispose(), this.groups.length = 0;
        }
        clone() {
          return new _Pr(this._links, this._title);
        }
        get title() {
          return this._title;
        }
        get isEmpty() {
          return this.groups.length === 0;
        }
        get ariaMessage() {
          return this.isEmpty ? k(1230, null) : this.references.length === 1 ? k(1231, null, this.references[0].uri.fsPath) : this.groups.length === 1 ? k(1232, null, this.references.length, this.groups[0].uri.fsPath) : k(1233, null, this.references.length, this.groups.length);
        }
        nextOrPreviousReference(t, n) {
          const {
            parent: i
          } = t;
          let r = i.children.indexOf(t);
          const s = i.children.length,
            o = i.parent.groups.length;
          return o === 1 || n && r + 1 < s || !n && r > 0 ? (n ? r = (r + 1) % s : r = (r + s - 1) % s, i.children[r]) : (r = i.parent.groups.indexOf(i), n ? (r = (r + 1) % o, i.parent.groups[r].children[0]) : (r = (r + o - 1) % o, i.parent.groups[r].children[i.parent.groups[r].children.length - 1]));
        }
        nearestReference(t, n) {
          const i = this.references.map((r, s) => ({
            idx: s,
            prefixLen: Vre(r.uri.toString(), t.toString()),
            offsetDist: Math.abs(r.range.startLineNumber - n.lineNumber) * 100 + Math.abs(r.range.startColumn - n.column)
          })).sort((r, s) => r.prefixLen > s.prefixLen ? -1 : r.prefixLen < s.prefixLen ? 1 : r.offsetDist < s.offsetDist ? -1 : r.offsetDist > s.offsetDist ? 1 : 0)[0];
          if (i) return this.references[i.idx];
        }
        referenceAt(t, n) {
          for (const i of this.references) if (i.uri.toString() === t.toString() && _t.containsPosition(i.range, n)) return i;
        }
        firstReference() {
          for (const t of this.references) if (t.isProviderFirst) return t;
          return this.references[0];
        }
        static _compareReferences(t, n) {
          return Sl.compare(t.uri, n.uri) || _t.compareRangesUsingStarts(t.range, n.range);
        }
      };
    }
  }),
  fYg = W({
    "referencesWidget.css"() {}
  }),
  vYg = W({
    "countBadge.css"() {}
  }),
  $ue,
  QMe = W({
    "countBadge.js"() {
      "use strict";

      I(), Jt(), Ls(), vYg(), we(), BU(), $ue = class extends Ee {
        constructor(e, t, n) {
          super(), this.options = t, this.styles = n, this.count = 0, this.hover = this._register(new on()), this.element = Ze(e, ze(".monaco-count-badge")), this._register(en(() => e.removeChild(this.element))), this.countFormat = this.options.countFormat || "{0}", this.titleFormat = this.options.titleFormat || "", this.setCount(this.options.count || 0), this.updateHover();
        }
        setCount(e) {
          this.count = e, this.render();
        }
        setCountFormat(e) {
          this.countFormat = e, this.render();
        }
        setTitleFormat(e) {
          this.titleFormat = e, this.updateHover(), this.render();
        }
        updateHover() {
          this.titleFormat !== "" && !this.hover.value ? this.hover.value = tF().setupDelayedHoverAtMouse(this.element, () => ({
            content: GO(this.titleFormat, this.count),
            appearance: {
              compact: !0
            }
          })) : this.titleFormat === "" && this.hover.value && (this.hover.value = void 0);
        }
        render() {
          this.element.textContent = GO(this.countFormat, this.count), this.element.style.backgroundColor = this.styles.badgeBackground ?? "", this.element.style.color = this.styles.badgeForeground ?? "", this.styles.badgeBorder && (this.element.style.border = `1px solid ${this.styles.badgeBorder}`);
        }
      };
    }
  }),
  nT,
  Pve = W({
    "highlightedLabel.js"() {
      "use strict";

      I(), Jt(), BU(), Ff(), NE(), we(), bu(), nT = class GYm extends Ee {
        constructor(t, n) {
          super(), this.options = n, this.text = "", this.title = "", this.highlights = [], this.supportIcons = !1, this.didEverRender = !1, this.domNode = Ze(t, ze("span.monaco-highlighted-label"));
        }
        get element() {
          return this.domNode;
        }
        set(t, n = [], i = "", r, s) {
          t || (t = "");
          const o = !!s;
          r && (t = GYm.escapeNewLines(t, n)), !(this.didEverRender && this.text === t && this.title === i && this.supportIcons === o && Wd(this.highlights, n)) && (this.text = t, this.title = i, this.highlights = n, this.supportIcons = o, this.render());
        }
        render() {
          const t = [];
          let n = 0;
          for (const i of this.highlights) {
            if (i.end === i.start) continue;
            if (n < i.start) {
              const o = this.text.substring(n, i.start);
              this.supportIcons ? t.push(...bS(o)) : t.push(o), n = i.start;
            }
            const r = this.text.substring(n, i.end),
              s = ze("span.highlight", void 0, ...(this.supportIcons ? bS(r) : [r]));
            i.extraClasses && s.classList.add(...i.extraClasses), t.push(s), n = i.end;
          }
          if (n < this.text.length) {
            const i = this.text.substring(n);
            this.supportIcons ? t.push(...bS(i)) : t.push(i);
          }
          if (Cp(this.domNode, ...t), this.options?.hoverDelegate?.showNativeHover) this.domNode.title = this.title;else if (!this.customHover && this.title !== "") {
            const i = this.options?.hoverDelegate ?? dh("mouse");
            this.customHover = this._register(tF().setupManagedHover(i, this.domNode, this.title));
          } else this.customHover && this.customHover.update(this.title);
          this.didEverRender = !0;
        }
        static escapeNewLines(t, n) {
          let i = 0,
            r = 0;
          return t.replace(/\r\n|\r|\n/g, (s, o) => {
            r = s === `\r
` ? -1 : 0, o += i;
            for (const a of n) a.end <= o || (a.start >= o && (a.start += r), a.end >= o && (a.end += r));
            return i += r, "\u23CE";
          });
        }
      };
    }
  }),
  _Yg = W({
    "iconlabel.css"() {}
  });