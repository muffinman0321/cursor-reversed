var XSa = class extends WV {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, t, i, r, o, s, a, c, l), this.listUser = e, this.notebookOptions = n, this._previousFocusedElements = [], this._localDisposableStore = new We(), this._viewModelStore = new We(), this._onDidRemoveOutputs = this._localDisposableStore.add(new be()), this.onDidRemoveOutputs = this._onDidRemoveOutputs.event, this._onDidHideOutputs = this._localDisposableStore.add(new be()), this.onDidHideOutputs = this._onDidHideOutputs.event, this._onDidRemoveCellsFromView = this._localDisposableStore.add(new be()), this.onDidRemoveCellsFromView = this._onDidRemoveCellsFromView.event, this._viewModel = null, this._hiddenRangeIds = [], this.hiddenRangesPrefixSum = null, this._onDidChangeVisibleRanges = this._localDisposableStore.add(new be()), this.onDidChangeVisibleRanges = this._onDidChangeVisibleRanges.event, this._visibleRanges = [], this._isDisposed = !1, this._isInLayout = !1, this._webviewElement = null, R9.bindTo(this.contextKeyService).set(!0), this._previousFocusedElements = this.getFocusedElements(), this._localDisposableStore.add(this.onDidChangeFocus(y => {
      this._previousFocusedElements.forEach(w => {
        y.elements.indexOf(w) < 0 && w.onDeselect();
      }), this._previousFocusedElements = y.elements;
    }));
    const h = QVt.bindTo(s);
    h.set("none");
    const p = Hhh.bindTo(s);
    p.set("none");
    const g = this._localDisposableStore.add(new on()),
      f = this._localDisposableStore.add(new on());
    this._notebookCellAnchor = new oJS(u, c, this.onDidScroll);
    const v = y => {
      switch (y.cursorAtBoundary()) {
        case wye.Both:
          h.set("both");
          break;
        case wye.Top:
          h.set("top");
          break;
        case wye.Bottom:
          h.set("bottom");
          break;
        default:
          h.set("none");
          break;
      }
      switch (y.cursorAtLineBoundary()) {
        case LEe.Both:
          p.set("both");
          break;
        case LEe.Start:
          p.set("start");
          break;
        case LEe.End:
          p.set("end");
          break;
        default:
          p.set("none");
          break;
      }
    };
    this._localDisposableStore.add(this.onDidChangeFocus(y => {
      if (y.elements.length) {
        const w = y.elements[0];
        g.value = w.onDidChangeState(E => {
          E.selectionChanged && v(w);
        }), f.value = w.onDidChangeEditorAttachState(() => {
          w.editorAttached && v(w);
        }), v(w);
        return;
      }
      h.set("none");
    }));
    const b = () => {
      if (!this.view.length) return;
      const y = this.getViewScrollTop(),
        w = this.getViewScrollBottom();
      if (y >= w) return;
      const E = H_(this.view.indexAt(y), 0, this.view.length - 1),
        x = this.view.element(E),
        A = this._viewModel.getCellIndex(x),
        M = H_(this.view.indexAt(w), 0, this.view.length - 1),
        D = this.view.element(M),
        L = this._viewModel.getCellIndex(D);
      L - A === M - E ? this.visibleRanges = [{
        start: A,
        end: L + 1
      }] : this.visibleRanges = this._getVisibleRangesFromIndex(E, A, M, L);
    };
    this._localDisposableStore.add(this.view.onDidChangeContentHeight(() => {
      this._isInLayout && E_(Ii(t), () => {
        b();
      }), b();
    })), this._localDisposableStore.add(this.view.onDidScroll(() => {
      this._isInLayout && E_(Ii(t), () => {
        b();
      }), b();
    }));
  }
  get onWillScroll() {
    return this.view.onWillScroll;
  }
  get rowsContainer() {
    return this.view.containerDomNode;
  }
  get scrollableElement() {
    return this.view.scrollableElementDomNode;
  }
  get viewModel() {
    return this._viewModel;
  }
  get visibleRanges() {
    return this._visibleRanges;
  }
  set visibleRanges(e) {
    L7_(this._visibleRanges, e) || (this._visibleRanges = e, this._onDidChangeVisibleRanges.fire());
  }
  get isDisposed() {
    return this._isDisposed;
  }
  get webviewElement() {
    return this._webviewElement;
  }
  get inRenderingTransaction() {
    return this.view.inRenderingTransaction;
  }
  createListView(e, t, n, i) {
    const r = new sJS(e, t, n, i);
    return this.viewZones = new aJS(r, this), this.cellOverlays = new uJS(r), r;
  }
  _getView() {
    return this.view;
  }
  attachWebview(e) {
    e.style.top = `-${IYn}px`, this.rowsContainer.insertAdjacentElement("afterbegin", e), this._webviewElement = new KW(e);
  }
  elementAt(e) {
    if (!this.view.length) return;
    const t = this.view.indexAt(e),
      n = H_(t, 0, this.view.length - 1);
    return this.element(n);
  }
  elementHeight(e) {
    const t = this._getViewIndexUpperBound(e);
    if (t === void 0 || t < 0 || t >= this.length) throw this._getViewIndexUpperBound(e), new c0e(this.listUser, `Invalid index ${t}`);
    return this.view.elementHeight(t);
  }
  detachViewModel() {
    this._viewModelStore.clear(), this._viewModel = null, this.hiddenRangesPrefixSum = null;
  }
  attachViewModel(e) {
    this._viewModel = e, this._viewModelStore.add(e.onDidChangeViewCells(r => {
      if (this._isDisposed) return;
      this.viewZones.onCellsChanged(r), this.cellOverlays.onCellsChanged(r);
      const s = this._hiddenRangeIds.map(u => this._viewModel.getTrackedRange(u)).filter(u => u !== null),
        o = YSa(this._viewModel.viewCells, s),
        a = [],
        c = new Set();
      for (let u = 0; u < this.length; u++) a.push(this.element(u)), c.add(this.element(u).uri.toString());
      const l = uSo(a, o, u => c.has(u.uri.toString()));
      r.synchronous ? this._updateElementsInWebview(l) : this._viewModelStore.add(E_(Ii(this.rowsContainer), () => {
        this._isDisposed || this._updateElementsInWebview(l);
      }));
    })), this._viewModelStore.add(e.onDidChangeSelection(r => {
      if (r === "view") return;
      const s = cne(e.getSelections()).map(a => e.cellAt(a)).filter(a => !!a).map(a => this._getViewIndexUpperBound(a));
      this.setSelection(s, void 0, !0);
      const o = cne([e.getFocus()]).map(a => e.cellAt(a)).filter(a => !!a).map(a => this._getViewIndexUpperBound(a));
      o.length && this.setFocus(o, void 0, !0);
    }));
    const t = e.getHiddenRanges();
    this.setHiddenAreas(t, !1);
    const n = D$e(t),
      i = e.viewCells.slice(0);
    n.reverse().forEach(r => {
      const s = i.splice(r.start, r.end - r.start + 1);
      this._onDidRemoveCellsFromView.fire(s);
    }), this.splice2(0, 0, i);
  }
  _updateElementsInWebview(e) {
    e.reverse().forEach(t => {
      const n = [],
        i = [],
        r = [];
      for (let s = t.start; s < t.start + t.deleteCount; s++) {
        const o = this.element(s);
        o.cellKind === eu.Code ? this._viewModel.hasCell(o) ? n.push(...o?.outputsViewModels) : i.push(...o?.outputsViewModels) : r.push(o);
      }
      this.splice2(t.start, t.deleteCount, t.toInsert), this._onDidHideOutputs.fire(n), this._onDidRemoveOutputs.fire(i), this._onDidRemoveCellsFromView.fire(r);
    });
  }
  clear() {
    super.splice(0, this.length);
  }
  setHiddenAreas(e, t) {
    if (!this._viewModel) return !1;
    const n = D$e(e),
      i = this._hiddenRangeIds.map(s => this._viewModel.getTrackedRange(s)).filter(s => s !== null);
    if (n.length === i.length) {
      let s = !1;
      for (let o = 0; o < n.length; o++) if (!(n[o].start === i[o].start && n[o].end === i[o].end)) {
        s = !0;
        break;
      }
      if (!s) return this._updateHiddenRangePrefixSum(n), this.viewZones.onHiddenRangesChange(), this.viewZones.layout(), this.cellOverlays.onHiddenRangesChange(), this.cellOverlays.layout(), !1;
    }
    this._hiddenRangeIds.forEach(s => this._viewModel.setTrackedRange(s, null, 3));
    const r = n.map(s => this._viewModel.setTrackedRange(null, s, 3)).filter(s => s !== null);
    return this._hiddenRangeIds = r, this._updateHiddenRangePrefixSum(n), this.viewZones.onHiddenRangesChange(), this.cellOverlays.onHiddenRangesChange(), t && this.updateHiddenAreasInView(i, n), this.viewZones.layout(), this.cellOverlays.layout(), !0;
  }
  _updateHiddenRangePrefixSum(e) {
    let t = 0,
      n = 0;
    const i = [];
    for (; n < e.length;) {
      for (let s = t; s < e[n].start - 1; s++) i.push(1);
      i.push(e[n].end - e[n].start + 1 + 1), t = e[n].end + 1, n++;
    }
    for (let s = t; s < this._viewModel.length; s++) i.push(1);
    const r = new Uint32Array(i.length);
    for (let s = 0; s < i.length; s++) r[s] = i[s];
    this.hiddenRangesPrefixSum = new QBt(r);
  }
  updateHiddenAreasInView(e, t) {
    const n = YSa(this._viewModel.viewCells, e),
      i = new Set();
    n.forEach(o => {
      i.add(o.uri.toString());
    });
    const r = YSa(this._viewModel.viewCells, t),
      s = uSo(n, r, o => i.has(o.uri.toString()));
    this._updateElementsInWebview(s);
  }
  splice2(e, t, n = []) {
    if (e < 0 || e > this.view.length) return;
    const i = SM(this.rowsContainer);
    super.splice(e, t, n), i && this.domFocus();
    const r = [];
    this.getSelectedElements().forEach(s => {
      this._viewModel.hasCell(s) && r.push(s.handle);
    }), !r.length && this._viewModel.viewCells.length && this._viewModel.updateSelectionsState({
      kind: s_.Index,
      focus: {
        start: 0,
        end: 1
      },
      selections: [{
        start: 0,
        end: 1
      }]
    }), this.viewZones.layout(), this.cellOverlays.layout();
  }
  getModelIndex(e) {
    const t = this.indexOf(e);
    return this.getModelIndex2(t);
  }
  getModelIndex2(e) {
    return this.hiddenRangesPrefixSum ? this.hiddenRangesPrefixSum.getPrefixSum(e - 1) : e;
  }
  getViewIndex(e) {
    const t = this._viewModel.getCellIndex(e);
    return this.getViewIndex2(t);
  }
  getViewIndex2(e) {
    if (!this.hiddenRangesPrefixSum) return e;
    const t = this.hiddenRangesPrefixSum.getIndexOf(e);
    return t.remainder !== 0 ? e >= this.hiddenRangesPrefixSum.getTotalSum() ? this._clampViewIndexToRendered(e - (this.hiddenRangesPrefixSum.getTotalSum() - this.hiddenRangesPrefixSum.getCount())) : void 0 : t.index;
  }
  _clampViewIndexToRendered(e) {
    return Math.min(e, Math.max(0, this.length - 1));
  }
  convertModelIndexToViewIndex(e) {
    return this.hiddenRangesPrefixSum ? e >= this.hiddenRangesPrefixSum.getTotalSum() ? Math.min(this.length, this.hiddenRangesPrefixSum.getTotalSum()) : this.hiddenRangesPrefixSum.getIndexOf(e).index : e;
  }
  modelIndexIsVisible(e) {
    return this.hiddenRangesPrefixSum && this.hiddenRangesPrefixSum.getIndexOf(e).remainder !== 0 ? e >= this.hiddenRangesPrefixSum.getTotalSum() : !0;
  }
  _getVisibleRangesFromIndex(e, t, n, i) {
    const r = [],
      s = [];
    let o = e,
      a = t;
    for (; o <= n;) {
      const c = this.hiddenRangesPrefixSum.getPrefixSum(o);
      c === a + 1 ? (r.length && (r[r.length - 1] === a - 1 ? s.push({
        start: r[r.length - 1],
        end: a + 1
      }) : s.push({
        start: r[r.length - 1],
        end: r[r.length - 1] + 1
      })), r.push(a), o++, a++) : (r.length && (r[r.length - 1] === a - 1 ? s.push({
        start: r[r.length - 1],
        end: a + 1
      }) : s.push({
        start: r[r.length - 1],
        end: r[r.length - 1] + 1
      })), r.push(a), o++, a = c);
    }
    return r.length && s.push({
      start: r[r.length - 1],
      end: r[r.length - 1] + 1
    }), D$e(s);
  }
  getVisibleRangesPlusViewportAboveAndBelow() {
    if (this.view.length <= 0) return [];
    const e = Math.max(this.getViewScrollTop() - this.renderHeight, 0),
      t = this.view.indexAt(e),
      n = this.view.element(t),
      i = this._viewModel.getCellIndex(n),
      r = H_(this.getViewScrollBottom() + this.renderHeight, 0, this.scrollHeight),
      s = H_(this.view.indexAt(r), 0, this.view.length - 1),
      o = this.view.element(s),
      a = this._viewModel.getCellIndex(o);
    return a - i === s - t ? [{
      start: i,
      end: a
    }] : this._getVisibleRangesFromIndex(t, i, s, a);
  }
  _getViewIndexUpperBound(e) {
    if (!this._viewModel) return -1;
    const t = this._viewModel.getCellIndex(e);
    if (t === -1) return -1;
    if (!this.hiddenRangesPrefixSum) return t;
    const n = this.hiddenRangesPrefixSum.getIndexOf(t);
    return n.remainder !== 0 && t >= this.hiddenRangesPrefixSum.getTotalSum() ? this._clampViewIndexToRendered(t - (this.hiddenRangesPrefixSum.getTotalSum() - this.hiddenRangesPrefixSum.getCount())) : n.index;
  }
  _getViewIndexUpperBound2(e) {
    if (!this.hiddenRangesPrefixSum) return e;
    const t = this.hiddenRangesPrefixSum.getIndexOf(e);
    return t.remainder !== 0 && e >= this.hiddenRangesPrefixSum.getTotalSum() ? this._clampViewIndexToRendered(e - (this.hiddenRangesPrefixSum.getTotalSum() - this.hiddenRangesPrefixSum.getCount())) : t.index;
  }
  focusElement(e) {
    const t = this._getViewIndexUpperBound(e);
    if (t >= 0 && this._viewModel) {
      const n = this.element(t).handle;
      this._viewModel.updateSelectionsState({
        kind: s_.Handle,
        primary: n,
        selections: [n]
      }, "view"), this.setFocus([t], void 0, !1);
    }
  }
  selectElements(e) {
    const t = e.map(n => this._getViewIndexUpperBound(n)).filter(n => n >= 0);
    this.setSelection(t);
  }
  getCellViewScrollTop(e) {
    const t = this._getViewIndexUpperBound(e);
    if (t === void 0 || t < 0 || t >= this.length) throw new c0e(this.listUser, `Invalid index ${t}`);
    return this.view.elementTop(t);
  }
  getCellViewScrollBottom(e) {
    const t = this._getViewIndexUpperBound(e);
    if (t === void 0 || t < 0 || t >= this.length) throw new c0e(this.listUser, `Invalid index ${t}`);
    const n = this.view.elementTop(t),
      i = this.view.elementHeight(t);
    return n + i;
  }
  setFocus(e, t, n) {
    if (n) {
      super.setFocus(e, t);
      return;
    }
    if (e.length) {
      if (this._viewModel) {
        const i = this.element(e[0]).handle;
        this._viewModel.updateSelectionsState({
          kind: s_.Handle,
          primary: i,
          selections: this.getSelection().map(r => this.element(r).handle)
        }, "view");
      }
    } else if (this._viewModel) {
      if (this.length) return;
      this._viewModel.updateSelectionsState({
        kind: s_.Handle,
        primary: null,
        selections: []
      }, "view");
    }
    super.setFocus(e, t);
  }
  setSelection(e, t, n) {
    if (n) {
      super.setSelection(e, t);
      return;
    }
    e.length ? this._viewModel && this._viewModel.updateSelectionsState({
      kind: s_.Handle,
      primary: this.getFocusedElements()[0]?.handle ?? null,
      selections: e.map(i => this.element(i)).map(i => i.handle)
    }, "view") : this._viewModel && this._viewModel.updateSelectionsState({
      kind: s_.Handle,
      primary: this.getFocusedElements()[0]?.handle ?? null,
      selections: []
    }, "view"), super.setSelection(e, t);
  }
  revealCells(e) {
    const t = this._getViewIndexUpperBound2(e.start);
    if (t < 0) return;
    const n = this._getViewIndexUpperBound2(e.end - 1),
      i = this.getViewScrollTop(),
      r = this.getViewScrollBottom(),
      s = this.view.elementTop(t);
    if (s >= i && s < r) {
      const o = this.view.elementTop(n),
        a = this.view.elementHeight(n);
      if (o + a <= r) return;
      if (o >= r) return this._revealInternal(n, !1, 2);
      if (o < r) return o + a - r < s - i ? this.view.setScrollTop(i + o + a - r) : this._revealInternal(t, !1, 0);
    }
    this._revealInViewWithMinimalScrolling(t);
  }
  _revealInViewWithMinimalScrolling(e, t) {
    const n = this.view.firstMostlyVisibleIndex,
      i = this.view.elementHeight(e);
    e <= n || !t && i >= this.view.renderHeight ? this._revealInternal(e, !0, 0) : this._revealInternal(e, !0, 2, t);
  }
  scrollToBottom() {
    const e = this.view.scrollHeight,
      t = this.getViewScrollTop(),
      n = this.getViewScrollBottom();
    this.view.setScrollTop(e - (n - t));
  }
  async revealCell(e, t) {
    const n = this._getViewIndexUpperBound(e);
    if (!(n < 0)) {
      switch (t) {
        case 2:
          this._revealInternal(n, !1, 0);
          break;
        case 3:
          this._revealInternal(n, !1, 1);
          break;
        case 4:
          this._revealInternal(n, !0, 1);
          break;
        case 5:
          this._revealInternal(n, !0, 3);
          break;
        case 6:
          this._revealInViewWithMinimalScrolling(n, !0);
          break;
        case 1:
          this._revealInViewWithMinimalScrolling(n);
          break;
      }
      if ((e.getEditState() === X_.Editing || t === 6 && e.cellKind === eu.Code) && !e.editorAttached) return xYn(e);
    }
  }
  _revealInternal(e, t, n, i) {
    if (e >= this.view.length) return;
    const r = this.getViewScrollTop(),
      s = this.getViewScrollBottom(),
      o = this.view.elementTop(e),
      a = this.view.elementHeight(e) + o;
    if (!(t && o >= r && a < s)) switch (n) {
      case 0:
        this.view.setScrollTop(o), this.view.setScrollTop(this.view.elementTop(e));
        break;
      case 1:
      case 3:
        {
          this.view.setScrollTop(o - this.view.renderHeight / 2);
          const c = this.view.elementTop(e),
            l = this.view.elementHeight(e),
            u = this.getViewScrollBottom() - this.getViewScrollTop();
          l >= u ? this.view.setScrollTop(c) : n === 1 ? this.view.setScrollTop(c + l / 2 - u / 2) : n === 3 && this.view.setScrollTop(c - u / 5);
        }
        break;
      case 2:
        if (i) {
          const c = this.viewModel?.layoutInfo?.fontInfo.lineHeight ?? 15,
            l = this.notebookOptions.getLayoutConfiguration().cellTopMargin + this.notebookOptions.getLayoutConfiguration().editorTopPadding,
            u = o + c + l;
          if (u < s) return;
          this.view.setScrollTop(this.scrollTop + (u - s));
          break;
        }
        this.view.setScrollTop(this.scrollTop + (a - s)), this.view.setScrollTop(this.scrollTop + (this.view.elementTop(e) + this.view.elementHeight(e) - this.getViewScrollBottom()));
        break;
      default:
        break;
    }
  }
  async revealRangeInCell(e, t, n) {
    const i = this._getViewIndexUpperBound(e);
    if (!(i < 0)) switch (n) {
      case PEe.Default:
        return this._revealRangeInternalAsync(i, t);
      case PEe.Center:
        return this._revealRangeInCenterInternalAsync(i, t);
      case PEe.CenterIfOutsideViewport:
        return this._revealRangeInCenterIfOutsideViewportInternalAsync(i, t);
    }
  }
  async _revealRangeInternalAsync(e, t) {
    const n = this.getViewScrollTop(),
      i = this.getViewScrollBottom(),
      r = this.view.elementTop(e),
      s = this.view.element(e);
    if (s.editorAttached) this._revealRangeCommon(e, t);else {
      const o = this.view.elementHeight(e);
      let a;
      return r + o <= n ? (this.view.setScrollTop(r), a = "top") : r >= i && (this.view.setScrollTop(r - this.view.renderHeight / 2), a = "bottom"), new Promise((l, u) => {
        It.once(s.onDidChangeEditorAttachState)(() => {
          s.editorAttached ? l() : u();
        });
      }).then(() => {
        this._revealRangeCommon(e, t, a);
      });
    }
  }
  async _revealRangeInCenterInternalAsync(e, t) {
    const n = (o, a) => {
        const c = this.view.element(o),
          l = c.getPositionScrollTopOffset(a),
          u = this.view.elementTop(o) + l;
        this.view.setScrollTop(u - this.view.renderHeight / 2), c.revealRangeInCenter(a);
      },
      r = this.view.elementTop(e);
    this.view.setScrollTop(r - this.view.renderHeight / 2);
    const s = this.view.element(e);
    if (s.editorAttached) n(e, t);else return xYn(s).then(() => n(e, t));
  }
  async _revealRangeInCenterIfOutsideViewportInternalAsync(e, t) {
    const n = (l, u) => {
        const h = this.view.element(l),
          p = h.getPositionScrollTopOffset(u),
          g = this.view.elementTop(l) + p;
        this.view.setScrollTop(g - this.view.renderHeight / 2), h.revealRangeInCenter(u);
      },
      i = this.getViewScrollTop(),
      r = this.getViewScrollBottom(),
      o = this.view.elementTop(e),
      a = this.view.element(e),
      c = o + a.getPositionScrollTopOffset(t);
    if (c < i || c > r) {
      this.view.setScrollTop(c - this.view.renderHeight / 2);
      const l = this.view.elementTop(e) + a.getPositionScrollTopOffset(t);
      if (this.view.setScrollTop(l - this.view.renderHeight / 2), !a.editorAttached) return xYn(a).then(() => n(e, t));
    } else if (a.editorAttached) a.revealRangeInCenter(t);else return xYn(a).then(() => n(e, t));
  }
  _revealRangeCommon(e, t, n) {
    const i = this.view.element(e),
      r = this.getViewScrollTop(),
      s = this.getViewScrollBottom(),
      o = i.getPositionScrollTopOffset(t),
      a = this.view.elementHeight(e);
    if (o >= a) {
      const u = i.layoutInfo.totalHeight;
      this.updateElementHeight(e, u);
    }
    const l = this.view.elementTop(e) + o;
    l < r ? this.view.setScrollTop(l - 30) : l > s ? this.view.setScrollTop(r + l - s + 30) : n === "bottom" ? this.view.setScrollTop(r + l - s + 30) : n === "top" && this.view.setScrollTop(l - 30);
  }
  revealCellOffsetInCenter(e, t) {
    const n = this._getViewIndexUpperBound(e);
    if (n >= 0) {
      const i = this.view.element(n),
        r = this.view.elementTop(n);
      if (i instanceof FQ) return this._revealInCenterIfOutsideViewport(n);
      {
        const s = i.layoutInfo.outputContainerOffset + Math.min(t, i.layoutInfo.outputTotalHeight);
        this.view.setScrollTop(r - this.view.renderHeight / 2), this.view.setScrollTop(r + s - this.view.renderHeight / 2);
      }
    }
  }
  revealOffsetInCenterIfOutsideViewport(e) {
    const t = this.getViewScrollTop(),
      n = this.getViewScrollBottom();
    if (e < t || e > n) {
      const i = Math.max(0, e - this.view.renderHeight / 2);
      this.view.setScrollTop(i);
    }
  }
  _revealInCenterIfOutsideViewport(e) {
    this._revealInternal(e, !0, 1);
  }
  domElementOfElement(e) {
    const t = this._getViewIndexUpperBound(e);
    return t >= 0 && t < this.length ? this.view.domElement(t) : null;
  }
  focusView() {
    this.view.domNode.focus();
  }
  triggerScrollFromMouseWheelEvent(e) {
    this.view.delegateScrollFromMouseWheelEvent(e);
  }
  delegateVerticalScrollbarPointerDown(e) {
    this.view.delegateVerticalScrollbarPointerDown(e);
  }
  isElementAboveViewport(e) {
    return this.view.elementTop(e) + this.view.elementHeight(e) < this.scrollTop;
  }
  updateElementHeight2(e, t, n = null) {
    const i = this._getViewIndexUpperBound(e);
    if (i === void 0 || i < 0 || i >= this.length) return;
    if (this.isElementAboveViewport(i)) {
      const a = this.elementHeight(e) - t;
      this._webviewElement && It.once(this.view.onWillScroll)(() => {
        const c = parseInt(this._webviewElement.domNode.style.top, 10);
        hJS(this._webviewElement.domNode) ? this._webviewElement.setTop(c - a) : this._webviewElement.setTop(-IYn);
      }), this.view.updateElementHeight(i, t, n), this.viewZones.layout(), this.cellOverlays.layout();
      return;
    }
    if (n !== null) {
      this.view.updateElementHeight(i, t, n), this.viewZones.layout(), this.cellOverlays.layout();
      return;
    }
    const r = this.getFocus(),
      s = r.length ? r[0] : null;
    if (s) {
      const o = t - this.view.elementHeight(i);
      if (this._notebookCellAnchor.shouldAnchor(this.view, s, o, this.element(i))) {
        this.view.updateElementHeight(i, t, s), this.viewZones.layout(), this.cellOverlays.layout();
        return;
      }
    }
    this.view.updateElementHeight(i, t, null), this.viewZones.layout(), this.cellOverlays.layout();
  }
  changeViewZones(e) {
    this.viewZones.changeViewZones(e) && this.viewZones.layout();
  }
  changeCellOverlays(e) {
    this.cellOverlays.changeCellOverlays(e) && this.cellOverlays.layout();
  }
  getViewZoneLayoutInfo(e) {
    return this.viewZones.getViewZoneLayoutInfo(e);
  }
  domFocus() {
    const e = this.getFocusedElements()[0],
      t = e && this.domElementOfElement(e);
    this.view.domNode.ownerDocument.activeElement && t && t.contains(this.view.domNode.ownerDocument.activeElement) || !Di && this.view.domNode.ownerDocument.activeElement && uue(this.view.domNode.ownerDocument.activeElement, "context-view") || super.domFocus();
  }
  focusContainer(e) {
    e && (this._viewModel?.updateSelectionsState({
      kind: s_.Handle,
      primary: null,
      selections: []
    }, "view"), this.setFocus([], void 0, !0), this.setSelection([], void 0, !0)), super.domFocus();
  }
  getViewScrollTop() {
    return this.view.getScrollTop();
  }
  getViewScrollBottom() {
    return this.getViewScrollTop() + this.view.renderHeight;
  }
  setCellEditorSelection(e, t) {
    const n = e;
    n.editorAttached ? n.setSelection(t) : xYn(n).then(() => {
      n.setSelection(t);
    });
  }
  style(e) {
    const t = this.view.domId;
    this.styleElement || (this.styleElement = pS(this.view.domNode));
    const n = t && `.${t}`,
      i = [];
    e.listBackground && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows { background: ${e.listBackground}; }`), e.listFocusBackground && (i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { background-color: ${e.listFocusBackground}; }`), i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused:hover { background-color: ${e.listFocusBackground}; }`)), e.listFocusForeground && i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { color: ${e.listFocusForeground}; }`), e.listActiveSelectionBackground && (i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { background-color: ${e.listActiveSelectionBackground}; }`), i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected:hover { background-color: ${e.listActiveSelectionBackground}; }`)), e.listActiveSelectionForeground && i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { color: ${e.listActiveSelectionForeground}; }`), e.listFocusAndSelectionBackground && i.push(`
				.monaco-drag-image${n},
				.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected.focused { background-color: ${e.listFocusAndSelectionBackground}; }
			`), e.listFocusAndSelectionForeground && i.push(`
				.monaco-drag-image${n},
				.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected.focused { color: ${e.listFocusAndSelectionForeground}; }
			`), e.listInactiveFocusBackground && (i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { background-color:  ${e.listInactiveFocusBackground}; }`), i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused:hover { background-color:  ${e.listInactiveFocusBackground}; }`)), e.listInactiveSelectionBackground && (i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { background-color:  ${e.listInactiveSelectionBackground}; }`), i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected:hover { background-color:  ${e.listInactiveSelectionBackground}; }`)), e.listInactiveSelectionForeground && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { color: ${e.listInactiveSelectionForeground}; }`), e.listHoverBackground && i.push(`.monaco-list${n}:not(.drop-target) > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row:hover:not(.selected):not(.focused) { background-color:  ${e.listHoverBackground}; }`), e.listHoverForeground && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row:hover:not(.selected):not(.focused) { color:  ${e.listHoverForeground}; }`), e.listSelectionOutline && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { outline: 1px dotted ${e.listSelectionOutline}; outline-offset: -1px; }`), e.listFocusOutline && i.push(`
				.monaco-drag-image${n},
				.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }
			`), e.listInactiveFocusOutline && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { outline: 1px dotted ${e.listInactiveFocusOutline}; outline-offset: -1px; }`), e.listHoverOutline && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row:hover { outline: 1px dashed ${e.listHoverOutline}; outline-offset: -1px; }`), e.listDropOverBackground && i.push(`
				.monaco-list${n}.drop-target,
				.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows.drop-target,
				.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-row.drop-target { background-color: ${e.listDropOverBackground} !important; color: inherit !important; }
			`);
    const r = i.join(`
`);
    r !== this.styleElement.textContent && (this.styleElement.textContent = r);
  }
  getRenderHeight() {
    return this.view.renderHeight;
  }
  getScrollHeight() {
    return this.view.scrollHeight;
  }
  layout(e, t) {
    this._isInLayout = !0, super.layout(e, t), this.renderHeight === 0 ? this.view.domNode.style.visibility = "hidden" : this.view.domNode.style.visibility = "initial", this._isInLayout = !1;
  }
  dispose() {
    this._isDisposed = !0, this._viewModelStore.dispose(), this._localDisposableStore.dispose(), this._notebookCellAnchor.dispose(), this.viewZones.dispose(), this.cellOverlays.dispose(), super.dispose(), this._previousFocusedElements = [], this._viewModel = null, this._hiddenRangeIds = [], this.hiddenRangesPrefixSum = null, this._visibleRanges = [];
  }
};
XSa = re([C(7, fu), C(8, qt), C(9, wt), C(10, ET)], XSa);
var pJS = class extends Ee {
  constructor(e) {
    super(), this.list = e;
  }
  getViewIndex(e) {
    return this.list.getViewIndex(e) ?? -1;
  }
  getViewHeight(e) {
    return this.list.viewModel ? this.list.elementHeight(e) : -1;
  }
  getCellRangeFromViewRange(e, t) {
    if (!this.list.viewModel) return;
    const n = this.list.getModelIndex2(e);
    if (n === void 0) throw new Error(`startIndex ${e} out of boundary`);
    if (t >= this.list.length) {
      const i = this.list.viewModel.length;
      return {
        start: n,
        end: i
      };
    } else {
      const i = this.list.getModelIndex2(t);
      if (i === void 0) throw new Error(`endIndex ${t} out of boundary`);
      return {
        start: n,
        end: i
      };
    }
  }
  getCellsFromViewRange(e, t) {
    if (!this.list.viewModel) return [];
    const n = this.getCellRangeFromViewRange(e, t);
    return n ? this.list.viewModel.getCellsInRange(n) : [];
  }
  getCellsInRange(e) {
    return this.list.viewModel?.getCellsInRange(e) ?? [];
  }
  getVisibleRangesPlusViewportAboveAndBelow() {
    return this.list?.getVisibleRangesPlusViewportAboveAndBelow() ?? [];
  }
};
function xYn(e) {
  return new Promise((t, n) => {
    It.once(e.onDidChangeEditorAttachState)(() => e.editorAttached ? t() : n());
  });
}
I(), Jt(), br(), HT(), gn(), Fo(), Ct(), E6(), hi(), bu(), ga(), qn(), Ui(), Qt(), eo(), Vp(), El(), ZYe(), ut(), ni(), Sn(), dn(), ka(), jc(), Wi(), lo(), Vn(), oc(), us(), di(), OC(), Kg(), I();