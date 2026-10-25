var PTr = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.notebookEditor = e, this.element = t, this._contextKeyService = n, this._notebookExecutionStateService = i, this.elementDisposables = this._register(new We()), this._contextKeyService.bufferChangeEvents(() => {
      this.cellType = NQ.bindTo(this._contextKeyService), this.cellEditable = eie.bindTo(this._contextKeyService), this.cellFocused = fSa.bindTo(this._contextKeyService), this.cellEditorFocused = sct.bindTo(this._contextKeyService), this.markdownEditMode = fYn.bindTo(this._contextKeyService), this.cellRunState = aTr.bindTo(this._contextKeyService), this.cellExecuting = T1m.bindTo(this._contextKeyService), this.cellHasOutputs = BGe.bindTo(this._contextKeyService), this.cellContentCollapsed = cTr.bindTo(this._contextKeyService), this.cellOutputCollapsed = _Sa.bindTo(this._contextKeyService), this.cellLineNumbers = vSa.bindTo(this._contextKeyService), this.cellGeneratedByChat = tZS.bindTo(this._contextKeyService), this.cellResource = eZS.bindTo(this._contextKeyService), this.cellHasErrorDiagnostics = bSa.bindTo(this._contextKeyService), t && this.updateForElement(t);
    }), this._register(this._notebookExecutionStateService.onDidChangeExecution(r => {
      r.type === Wz.cell && this.element && r.affectsCell(this.element.uri) && this.updateForExecutionState();
    }));
  }
  updateForElement(e) {
    this.elementDisposables.clear(), this.element = e, e && (this.elementDisposables.add(e.onDidChangeState(t => this.onDidChangeState(t))), e instanceof OQ && (this.elementDisposables.add(e.onDidChangeOutputs(() => this.updateForOutputs())), this.elementDisposables.add(Kc(t => {
      this.cellHasErrorDiagnostics.set(!!t.readObservable(e.executionErrorDiagnostic));
    }))), this.elementDisposables.add(this.notebookEditor.onDidChangeActiveCell(() => this.updateForFocusState())), this.element instanceof FQ ? this.cellType.set("markup") : this.element instanceof OQ && this.cellType.set("code"), this._contextKeyService.bufferChangeEvents(() => {
      this.updateForFocusState(), this.updateForExecutionState(), this.updateForEditState(), this.updateForCollapseState(), this.updateForOutputs(), this.cellGeneratedByChat.set(!1), this.cellLineNumbers.set(this.element.lineNumbers), this.cellResource.set(this.element.uri.toString());
    }));
  }
  onDidChangeState(e) {
    this._contextKeyService.bufferChangeEvents(() => {
      e.internalMetadataChanged && this.updateForExecutionState(), e.editStateChanged && this.updateForEditState(), e.focusModeChanged && this.updateForFocusState(), e.cellLineNumberChanged && this.cellLineNumbers.set(this.element.lineNumbers), (e.inputCollapsedChanged || e.outputCollapsedChanged) && this.updateForCollapseState();
    });
  }
  updateForFocusState() {
    if (!this.element) return;
    const e = this.notebookEditor.getActiveCell();
    this.cellFocused.set(this.notebookEditor.getActiveCell() === this.element), e === this.element ? this.cellEditorFocused.set(this.element.focusMode === Qw.Editor) : this.cellEditorFocused.set(!1);
  }
  updateForExecutionState() {
    if (!this.element) return;
    const e = this.element.internalMetadata;
    this.cellEditable.set(!this.notebookEditor.isReadOnly);
    const t = this._notebookExecutionStateService.getCellExecution(this.element.uri);
    this.element instanceof FQ ? (this.cellRunState.reset(), this.cellExecuting.reset()) : t?.state === R1.Executing ? (this.cellRunState.set("executing"), this.cellExecuting.set(!0)) : t?.state === R1.Pending || t?.state === R1.Unconfirmed ? (this.cellRunState.set("pending"), this.cellExecuting.set(!0)) : e.lastRunSuccess === !0 ? (this.cellRunState.set("succeeded"), this.cellExecuting.set(!1)) : e.lastRunSuccess === !1 ? (this.cellRunState.set("failed"), this.cellExecuting.set(!1)) : (this.cellRunState.set("idle"), this.cellExecuting.set(!1));
  }
  updateForEditState() {
    this.element && (this.element instanceof FQ ? this.markdownEditMode.set(this.element.getEditState() === X_.Editing) : this.markdownEditMode.set(!1));
  }
  updateForCollapseState() {
    this.element && (this.cellContentCollapsed.set(!!this.element.isInputCollapsed), this.cellOutputCollapsed.set(!!this.element.isOutputCollapsed));
  }
  updateForOutputs() {
    this.element instanceof OQ ? this.cellHasOutputs.set(this.element.outputsViewModels.length > 0) : this.cellHasOutputs.set(!1);
  }
};
PTr = re([C(2, Tn), C(3, ET)], PTr), I(), Jt(), gn(), we(), qn(), Kg(), dd(), DEe();
var nJS = ze,
  WTm = "cell-dragging",
  zSa = "global-drag-active",
  GTm = class extends tie {
    constructor(e) {
      super(), this.container = e;
    }
    didRenderCell(e) {
      this.update(e);
    }
    updateState(e, t) {
      t.dragStateChanged && this.update(e);
    }
    update(e) {
      this.container.classList.toggle(WTm, e.dragging);
    }
  },
  iJS = class extends Ee {
    constructor(e, t) {
      super(), this.notebookEditor = e, this.notebookListContainer = t, this.draggedCells = [], this.isScrolling = !1, this.listOnWillScrollListener = this._register(new on()), this.listInsertionIndicator = Ze(t, nJS(".cell-list-insertion-indicator")), this._register(Yt(t.ownerDocument.body, On.DRAG_START, this.onGlobalDragStart.bind(this), !0)), this._register(Yt(t.ownerDocument.body, On.DRAG_END, this.onGlobalDragEnd.bind(this), !0));
      const n = (i, r, s = !1) => {
        this._register(Yt(e.getDomNode(), i, o => {
          const a = this.toCellDragEvent(o);
          a && r(a);
        }, s));
      };
      n(On.DRAG_OVER, i => {
        this.currentDraggedCell && (i.browserEvent.preventDefault(), this.onCellDragover(i));
      }, !0), n(On.DROP, i => {
        this.currentDraggedCell && (i.browserEvent.preventDefault(), this.onCellDrop(i));
      }), n(On.DRAG_LEAVE, i => {
        i.browserEvent.preventDefault(), this.onCellDragLeave(i);
      }), this.scrollingDelayer = this._register(new bg(200));
    }
    setList(e) {
      this.list = e, this.listOnWillScrollListener.value = this.list.onWillScroll(t => {
        t.scrollTopChanged && (this.setInsertIndicatorVisibility(!1), this.isScrolling = !0, this.scrollingDelayer.trigger(() => {
          this.isScrolling = !1;
        }));
      });
    }
    setInsertIndicatorVisibility(e) {
      this.listInsertionIndicator.style.opacity = e ? "1" : "0";
    }
    toCellDragEvent(e) {
      const t = this.notebookListContainer.getBoundingClientRect().top,
        n = this.list.scrollTop + e.clientY - t,
        i = this.list.elementAt(n);
      if (!i) return;
      const r = this.list.getCellViewScrollTop(i),
        s = this.list.elementHeight(i),
        a = (n - r) / s;
      return {
        browserEvent: e,
        draggedOverCell: i,
        cellTop: r,
        cellHeight: s,
        dragPosRatio: a
      };
    }
    clearGlobalDragState() {
      this.notebookEditor.getDomNode().classList.remove(zSa);
    }
    onGlobalDragStart() {
      this.notebookEditor.getDomNode().classList.add(zSa);
    }
    onGlobalDragEnd() {
      this.notebookEditor.getDomNode().classList.remove(zSa);
    }
    onCellDragover(e) {
      if (!e.browserEvent.dataTransfer) return;
      if (!this.currentDraggedCell) {
        e.browserEvent.dataTransfer.dropEffect = "none";
        return;
      }
      if (this.isScrolling || this.currentDraggedCell === e.draggedOverCell) {
        this.setInsertIndicatorVisibility(!1);
        return;
      }
      const t = this.getDropInsertDirection(e.dragPosRatio),
        n = t === "above" ? e.cellTop : e.cellTop + e.cellHeight;
      this.updateInsertIndicator(t, n);
    }
    updateInsertIndicator(e, t) {
      const {
          bottomToolbarGap: n
        } = this.notebookEditor.notebookOptions.computeBottomToolbarDimensions(this.notebookEditor.textModel?.viewType),
        i = t - this.list.scrollTop + n / 2;
      i >= 0 ? (this.listInsertionIndicator.style.top = `${i}px`, this.setInsertIndicatorVisibility(!0)) : this.setInsertIndicatorVisibility(!1);
    }
    getDropInsertDirection(e) {
      return e < .5 ? "above" : "below";
    }
    onCellDrop(e) {
      const t = this.currentDraggedCell;
      if (this.isScrolling || this.currentDraggedCell === e.draggedOverCell) return;
      this.dragCleanup();
      const n = this.getDropInsertDirection(e.dragPosRatio);
      this._dropImpl(t, n, e.browserEvent, e.draggedOverCell);
    }
    getCellRangeAroundDragTarget(e) {
      const t = this.notebookEditor.getSelections(),
        i = yUn(this.notebookEditor, t).find(r => r.start <= e && e < r.end);
      return i || {
        start: e,
        end: e + 1
      };
    }
    _dropImpl(e, t, n, i) {
      const r = this.list.getCellViewScrollTop(i),
        s = this.list.elementHeight(i),
        o = t === "above" ? r : r + s,
        {
          bottomToolbarGap: a
        } = this.notebookEditor.notebookOptions.computeBottomToolbarDimensions(this.notebookEditor.textModel?.viewType),
        c = o - this.list.scrollTop + a / 2,
        l = this.notebookEditor.getDomNode().getBoundingClientRect().height;
      if (c < 0 || c > l) return;
      const u = n.ctrlKey && !Di || n.altKey && Di;
      if (!this.notebookEditor.hasModel()) return;
      const h = this.notebookEditor.textModel;
      if (u) {
        const p = this.notebookEditor.getCellIndex(e),
          g = this.getCellRangeAroundDragTarget(p);
        let f = this.notebookEditor.getCellIndex(i);
        if (t === "below") {
          const y = this.notebookEditor.getCellIndex(i);
          f = this.notebookEditor.getNextVisibleCellIndex(y);
        }
        let v, b;
        if (f <= g.start) v = {
          start: f,
          end: f + g.end - g.start
        }, b = {
          start: f + p - g.start,
          end: f + p - g.start + 1
        };else {
          const y = f - g.start;
          v = {
            start: g.start + y,
            end: g.end + y
          }, b = {
            start: p + y,
            end: p + y + 1
          };
        }
        h.applyEdits([{
          editType: 1,
          index: f,
          count: 0,
          cells: cne([g]).map(y => LRt(this.notebookEditor.cellAt(y).model))
        }], !0, {
          kind: s_.Index,
          focus: this.notebookEditor.getFocus(),
          selections: this.notebookEditor.getSelections()
        }, () => ({
          kind: s_.Index,
          focus: b,
          selections: [v]
        }), void 0, !0), this.notebookEditor.revealCellRangeInView(v);
      } else rJS(this.notebookEditor, e, t, i);
    }
    onCellDragLeave(e) {
      (!e.browserEvent.relatedTarget || !lw(e.browserEvent.relatedTarget, this.notebookEditor.getDomNode())) && this.setInsertIndicatorVisibility(!1);
    }
    dragCleanup() {
      this.currentDraggedCell && (this.draggedCells.forEach(e => e.dragging = !1), this.currentDraggedCell = void 0, this.draggedCells = []), this.setInsertIndicatorVisibility(!1);
    }
    registerDragHandle(e, t, n, i) {
      const r = e.container;
      for (const a of n) a.setAttribute("draggable", "true");
      const s = () => {
        !this.notebookEditor.notebookOptions.getDisplayOptions().dragAndDropEnabled || this.notebookEditor.isReadOnly || (r.classList.remove(WTm), this.dragCleanup());
      };
      for (const a of n) e.templateDisposables.add(Yt(a, On.DRAG_END, s));
      const o = a => {
        if (!a.dataTransfer || !this.notebookEditor.notebookOptions.getDisplayOptions().dragAndDropEnabled || this.notebookEditor.isReadOnly) return;
        this.currentDraggedCell = e.currentRenderedCell, this.draggedCells = this.notebookEditor.getSelections().map(l => this.notebookEditor.getCellsInRange(l)).flat(), this.draggedCells.forEach(l => l.dragging = !0);
        const c = i();
        t.parentElement.appendChild(c), a.dataTransfer.setDragImage(c, 0, 0), setTimeout(() => c.remove(), 0);
      };
      for (const a of n) e.templateDisposables.add(Yt(a, On.DRAG_START, o));
    }
    startExplicitDrag(e, t) {
      !this.notebookEditor.notebookOptions.getDisplayOptions().dragAndDropEnabled || this.notebookEditor.isReadOnly || (this.currentDraggedCell = e, this.setInsertIndicatorVisibility(!0));
    }
    explicitDrag(e, t) {
      if (!this.notebookEditor.notebookOptions.getDisplayOptions().dragAndDropEnabled || this.notebookEditor.isReadOnly) return;
      const n = this.list.elementAt(t);
      if (n && n !== e) {
        const c = this.list.getCellViewScrollTop(n),
          l = this.list.elementHeight(n),
          u = this.getExplicitDragDropDirection(t, c, l),
          h = u === "above" ? c : c + l;
        this.updateInsertIndicator(u, h);
      }
      if (this.currentDraggedCell !== e) return;
      const i = this.notebookEditor.getDomNode().getBoundingClientRect(),
        r = t - this.list.scrollTop,
        s = .2,
        o = 20,
        a = r / i.height;
      a < s ? this.list.scrollTop -= o * (1 - a / s) : a > 1 - s && (this.list.scrollTop += o * (1 - (1 - a) / s));
    }
    endExplicitDrag(e) {
      this.setInsertIndicatorVisibility(!1);
    }
    explicitDrop(e, t) {
      this.currentDraggedCell = void 0, this.setInsertIndicatorVisibility(!1);
      const n = this.list.elementAt(t.dragOffsetY);
      if (!n || n === e) return;
      const i = this.list.getCellViewScrollTop(n),
        r = this.list.elementHeight(n),
        s = this.getExplicitDragDropDirection(t.dragOffsetY, i, r);
      this._dropImpl(e, s, t, n);
    }
    getExplicitDragDropDirection(e, t, n) {
      const r = (e - t) / n;
      return this.getDropInsertDirection(r);
    }
    dispose() {
      this.notebookEditor = null, super.dispose();
    }
  };
function rJS(e, t, n, i) {
  const r = e.getCellIndex(t);
  let s = e.getCellIndex(i);
  if (typeof r != "number" || typeof s != "number") return;
  n === "below" && (s = e.getNextVisibleCellIndex(s) ?? s);
  let o = e.getSelections();
  o.length || (o = [e.getFocus()]);
  let a = e.getFocus().start;
  o.some(b => b.start <= r && b.end > r) || (o = [{
    start: r,
    end: r + 1
  }], a = r);
  const c = o.find(b => b.start <= s && b.end > s);
  c && (s = c.start);
  let l = 0,
    u = s,
    h = s;
  o.sort((b, y) => y.start - b.start);
  const p = o.map(b => {
      const y = b.end - b.start;
      let w = 0;
      b.end <= h && (w = -y);
      const E = h + w;
      if (a >= b.start && a <= b.end) {
        const M = a - b.start;
        u = E + M;
      }
      const x = b.start >= s ? l : 0,
        A = {
          editType: 6,
          index: b.start + x,
          length: y,
          newIdx: E
        };
      return l += y, b.end < h && (h -= y), A;
    }),
    g = p[p.length - 1],
    f = {
      start: g.newIdx,
      end: g.newIdx + l
    },
    v = {
      start: u,
      end: u + 1
    };
  e.textModel.applyEdits(p, !0, {
    kind: s_.Index,
    focus: e.getFocus(),
    selections: e.getSelections()
  }, () => ({
    kind: s_.Index,
    focus: v,
    selections: [f]
  }), void 0, !0), e.revealCellRangeInView(f);
}
I(), Jt(), cw(), m6e(), Ct(), we(), qn(), Aft(), Sn(), Em(), Kg(), dd(), DEe(), mA(), II(), nt(), I(), gXe(), Aft();
var jTm = class {
    constructor(e) {
      this._items = [], this._whitespace = [], this._prefixSumComputer = new Wcs([]), this._size = 0, this._paddingTop = 0, this._paddingTop = e ?? 0, this._size = this._paddingTop;
    }
    get paddingTop() {
      return this._paddingTop;
    }
    set paddingTop(e) {
      this._size = this._size + e - this._paddingTop, this._paddingTop = e;
    }
    get count() {
      return this._items.length;
    }
    get size() {
      return this._size;
    }
    getWhitespaces() {
      return this._whitespace;
    }
    restoreWhitespace(e) {
      this._whitespace = e, this._size = this._paddingTop + this._items.reduce((t, n) => t + n.size, 0) + this._whitespace.reduce((t, n) => t + n.size, 0);
    }
    splice(e, t, n) {
      const i = n ?? [];
      this._items.splice(e, t, ...i), this._size = this._paddingTop + this._items.reduce((s, o) => s + o.size, 0) + this._whitespace.reduce((s, o) => s + o.size, 0), this._prefixSumComputer.removeValues(e, t);
      const r = [];
      for (let s = 0; s < i.length; s++) {
        const o = s + e,
          a = this._whitespace.filter(c => c.afterPosition === o + 1);
        a.length > 0 ? r.push(i[s].size + a.reduce((c, l) => c + l.size, 0)) : r.push(i[s].size);
      }
      this._prefixSumComputer.insertValues(e, r);
      for (let s = e; s < this._items.length; s++) {
        const o = this._whitespace.filter(a => a.afterPosition === s + 1);
        o.length > 0 ? this._prefixSumComputer.setValue(s, this._items[s].size + o.reduce((a, c) => a + c.size, 0)) : this._prefixSumComputer.setValue(s, this._items[s].size);
      }
    }
    insertWhitespace(e, t, n) {
      let i = 0;
      const r = this._whitespace.filter(s => s.afterPosition === t);
      if (r.length > 0 && (i = Math.max(...r.map(s => s.priority)) + 1), this._whitespace.push({
        id: e,
        afterPosition: t,
        size: n,
        priority: i
      }), this._size += n, this._whitespace.sort((s, o) => s.afterPosition === o.afterPosition ? s.priority - o.priority : s.afterPosition - o.afterPosition), t > 0) {
        const s = t - 1,
          a = this._items[s].size + n;
        this._prefixSumComputer.setValue(s, a);
      }
    }
    changeOneWhitespace(e, t, n) {
      const i = this._whitespace.findIndex(r => r.id === e);
      if (i !== -1) {
        const r = this._whitespace[i],
          s = r.afterPosition;
        r.afterPosition = t;
        const o = r.size,
          a = n - o;
        if (r.size = n, this._size += a, s > 0 && s <= this._items.length) {
          const c = s - 1,
            u = this._items[c].size;
          this._prefixSumComputer.setValue(c, u);
        }
        if (t > 0 && t <= this._items.length) {
          const c = t - 1,
            u = this._items[c].size + n;
          this._prefixSumComputer.setValue(c, u);
        }
      }
    }
    removeWhitespace(e) {
      const t = this._whitespace.findIndex(n => n.id === e);
      if (t !== -1) {
        const n = this._whitespace[t];
        if (this._whitespace.splice(t, 1), this._size -= n.size, n.afterPosition > 0) {
          const i = n.afterPosition - 1,
            r = this._items[i].size,
            s = this._whitespace.filter(a => a.afterPosition === n.afterPosition),
            o = r + s.reduce((a, c) => a + c.size, 0);
          this._prefixSumComputer.setValue(i, o);
        }
      }
    }
    getWhitespacePosition(e) {
      const t = this._whitespace.find(a => a.id === e);
      if (!t) throw new Error("Whitespace not found");
      const n = t.afterPosition;
      if (n === 0) return this._whitespace.filter(c => c.afterPosition === n && c.priority < t.priority).reduce((c, l) => c + l.size, 0) + this.paddingTop;
      const i = this._whitespace.filter(a => a.afterPosition === 0).reduce((a, c) => a + c.size, 0),
        r = n - 1,
        s = this._prefixSumComputer.getPrefixSum(r),
        o = this._items[r].size;
      return s + o + i + this.paddingTop;
    }
    indexAt(e) {
      if (e < 0) return -1;
      const t = this._whitespace.filter(i => i.afterPosition === 0).reduce((i, r) => i + r.size, 0),
        n = e - (this._paddingTop + t);
      return n <= 0 ? 0 : n >= this._size - this._paddingTop - t ? this.count : this._prefixSumComputer.getIndexOf(Math.trunc(n)).index;
    }
    indexAfter(e) {
      const t = this.indexAt(e);
      return Math.min(t + 1, this._items.length);
    }
    positionAt(e) {
      if (e < 0 || this.count === 0 || e >= this.count) return -1;
      const t = this._whitespace.filter(n => n.afterPosition === 0).reduce((n, i) => n + i.size, 0);
      return this._prefixSumComputer.getPrefixSum(e) + this._paddingTop + t;
    }
  },
  sJS = class extends ods {
    constructor() {
      super(...arguments), this._lastWhitespaceId = 0, this._renderingStack = 0;
    }
    get inRenderingTransaction() {
      return this._renderingStack > 0;
    }
    get notebookRangeMap() {
      return this.rangeMap;
    }
    render(e, t, n, i, r, s) {
      this._renderingStack++, super.render(e, t, n, i, r, s), this._renderingStack--;
    }
    _rerender(e, t, n) {
      this._renderingStack++, super._rerender(e, t, n), this._renderingStack--;
    }
    createRangeMap(e) {
      const t = this.rangeMap;
      if (t) {
        const n = new jTm(e);
        return n.restoreWhitespace(t.getWhitespaces()), n;
      } else return new jTm(e);
    }
    insertWhitespace(e, t) {
      const n = this.scrollTop,
        i = `${++this._lastWhitespaceId}`,
        r = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
        s = this.elementTop(e),
        o = n > s;
      this.notebookRangeMap.insertWhitespace(i, e, t);
      const a = o ? n + t : n;
      return this.render(r, a, this.lastRenderHeight, void 0, void 0, !1), this._rerender(a, this.renderHeight, !1), this.eventuallyUpdateScrollDimensions(), i;
    }
    changeOneWhitespace(e, t, n) {
      const i = this.scrollTop,
        r = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
      this.notebookRangeMap.getWhitespacePosition(e) > i ? (this.notebookRangeMap.changeOneWhitespace(e, t, n), this.render(r, i, this.lastRenderHeight, void 0, void 0, !1), this._rerender(i, this.renderHeight, !1), this.eventuallyUpdateScrollDimensions()) : (this.notebookRangeMap.changeOneWhitespace(e, t, n), this.eventuallyUpdateScrollDimensions());
    }
    removeWhitespace(e) {
      const t = this.scrollTop,
        n = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
      this.notebookRangeMap.removeWhitespace(e), this.render(n, t, this.lastRenderHeight, void 0, void 0, !1), this._rerender(t, this.renderHeight, !1), this.eventuallyUpdateScrollDimensions();
    }
    getWhitespacePosition(e) {
      return this.notebookRangeMap.getWhitespacePosition(e);
    }
  };
I(), we(), Kg(), dd();
var oJS = class extends Ee {
  constructor(e, t, n) {
    super(), this.notebookExecutionStateService = e, this.configurationService = t, this.scrollEvent = n, this.stopAnchoring = !1, this.executionWatcher = this._register(new on()), this.scrollWatcher = this._register(new on());
  }
  shouldAnchor(e, t, n, i) {
    if (e.element(t).focusMode === Qw.Editor) return !0;
    if (this.stopAnchoring) return !1;
    const r = e.elementTop(t) + e.elementHeight(t) + n,
      o = e.renderHeight + e.getScrollTop() > r,
      a = this.configurationService.getValue(Kr.scrollToRevealCell) !== "none",
      c = n > 0;
    return a && c && !o ? (this.watchAchorDuringExecution(i), !0) : !1;
  }
  watchAchorDuringExecution(e) {
    if (!this.executionWatcher.value && e.cellKind === eu.Code) {
      const t = this.notebookExecutionStateService.getCellExecution(e.uri);
      t && t.state === R1.Executing && (this.executionWatcher.value = e.onDidStopExecution(() => {
        this.executionWatcher.clear(), this.scrollWatcher.clear(), this.stopAnchoring = !1;
      }), this.scrollWatcher.value = this.scrollEvent(n => {
        n.scrollTop < n.oldScrollTop && (this.stopAnchoring = !0, this.scrollWatcher.clear());
      }));
    }
  }
};
I(), II(), ii(), we(), ut(), Uu(), ni(), sf(), $i(), Kg();
var KSa = () => {
    throw new Error("Invalid notebook view zone change accessor");
  },
  aJS = class extends Ee {
    constructor(e, t) {
      super(), this.listView = e, this.coordinator = t, this.domNode = x_(document.createElement("div")), this.domNode.setClassName("view-zones"), this.domNode.setPosition("absolute"), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setWidth("100%"), this._zones = {}, this.listView.containerDomNode.appendChild(this.domNode.domNode);
    }
    changeViewZones(e) {
      let t = !1;
      const n = {
        addZone: i => (t = !0, this._addZone(i)),
        removeZone: i => {
          t = !0, this._removeZone(i);
        },
        layoutZone: i => {
          t = !0, this._layoutZone(i);
        }
      };
      return cJS(e, n), n.addZone = KSa, n.removeZone = KSa, n.layoutZone = KSa, t;
    }
    getViewZoneLayoutInfo(e) {
      const t = this._zones[e];
      if (!t) return null;
      const n = this.listView.getWhitespacePosition(t.whitespaceId);
      return {
        height: t.zone.heightInPx,
        top: n
      };
    }
    onCellsChanged(e) {
      e.splices.slice().reverse().forEach(n => {
        const [i, r, s] = n,
          o = i,
          a = i + r;
        for (const c in this._zones) {
          const l = this._zones[c].zone,
            u = l.afterModelPosition - 1;
          if (u >= o && u < a) l.afterModelPosition = o, this._updateWhitespace(this._zones[c]);else if (u >= a) {
            const p = s.length - r;
            l.afterModelPosition += p, this._updateWhitespace(this._zones[c]);
          }
        }
      });
    }
    onHiddenRangesChange() {
      for (const e in this._zones) this._updateWhitespace(this._zones[e]);
    }
    _updateWhitespace(e) {
      const t = e.whitespaceId,
        n = this.coordinator.convertModelIndexToViewIndex(e.zone.afterModelPosition),
        i = this._isInHiddenRanges(e.zone);
      e.isInHiddenArea = i, this.listView.changeOneWhitespace(t, n, i ? 0 : e.zone.heightInPx);
    }
    layout() {
      for (const e in this._zones) this._layoutZone(e);
    }
    _addZone(e) {
      const t = this.coordinator.convertModelIndexToViewIndex(e.afterModelPosition),
        n = this.listView.insertWhitespace(t, e.heightInPx),
        i = this._isInHiddenRanges(e),
        r = {
          whitespaceId: n,
          zone: e,
          domNode: x_(e.domNode),
          isInHiddenArea: i
        };
      return this._zones[n] = r, r.domNode.setPosition("absolute"), r.domNode.domNode.style.width = "100%", r.domNode.setDisplay("none"), r.domNode.setAttribute("notebook-view-zone", n), this.domNode.appendChild(r.domNode), n;
    }
    _removeZone(e) {
      this.listView.removeWhitespace(e);
      const t = this._zones[e];
      if (t) try {
        this.domNode.removeChild(t.domNode);
      } catch {}
      delete this._zones[e];
    }
    _layoutZone(e) {
      const t = this._zones[e];
      if (!t) return;
      if (this._updateWhitespace(this._zones[e]), this._isInHiddenRanges(t.zone)) t.domNode.setDisplay("none");else {
        const i = this.listView.getWhitespacePosition(t.whitespaceId);
        t.domNode.setTop(i), t.domNode.setDisplay("block"), t.domNode.setHeight(t.zone.heightInPx);
      }
    }
    _isInHiddenRanges(e) {
      const t = e.afterModelPosition;
      return !this.coordinator.modelIndexIsVisible(t);
    }
    dispose() {
      super.dispose(), this._zones = {};
    }
  };
function cJS(e, t) {
  try {
    e(t);
  } catch (n) {
    Vr(n);
  }
}
var VTm = class Ori extends vt {
  constructor() {
    super({
      id: "notebook.developer.addViewZones",
      title: De(8379, "Toggle Notebook View Zones"),
      category: Kn.Developer,
      precondition: wg,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(hn),
      i = zv(n.activeEditorPane);
    i && (Ori.viewZoneIds.length > 0 ? i.changeViewZones(r => {
      Ori.viewZoneIds.reverse().forEach(s => {
        r.removeZone(s);
      }), Ori.viewZoneIds = [];
    }) : i.changeViewZones(r => {
      const s = i.getCellsInRange();
      if (s.length === 0) return;
      const o = [];
      for (let a = 0; a < s.length; a++) {
        const c = document.createElement("div");
        c.innerText = `View Zone ${a}`, c.style.backgroundColor = "rgba(0, 255, 0, 0.5)";
        const l = r.addZone({
          afterModelPosition: a,
          heightInPx: 200,
          domNode: c
        });
        o.push(l);
      }
      Ori.viewZoneIds = o;
    }));
  }
};
VTm.viewZoneIds = [];
var lJS = VTm;
Ye(lJS), I(), II(), we(), ut(), Uu(), ni(), sf(), $i(), dd(), Kg();
var uJS = class extends Ee {
    constructor(e) {
      super(), this.listView = e, this._lastOverlayId = 0, this._overlays = Object.create(null), this.domNode = x_(document.createElement("div")), this.domNode.setClassName("cell-overlays"), this.domNode.setPosition("absolute"), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setWidth("100%"), this.listView.containerDomNode.appendChild(this.domNode.domNode);
    }
    changeCellOverlays(e) {
      let t = !1;
      return e({
        addOverlay: i => (t = !0, this._addOverlay(i)),
        removeOverlay: i => {
          t = !0, this._removeOverlay(i);
        },
        layoutOverlay: i => {
          t = !0, this._layoutOverlay(i);
        }
      }), t;
    }
    onCellsChanged(e) {
      this.layout();
    }
    onHiddenRangesChange() {
      this.layout();
    }
    layout() {
      for (const e in this._overlays) this._layoutOverlay(e);
    }
    _addOverlay(e) {
      const t = `${++this._lastOverlayId}`,
        n = {
          overlayId: t,
          overlay: e,
          domNode: x_(e.domNode)
        };
      return this._overlays[t] = n, n.domNode.setClassName("cell-overlay"), n.domNode.setPosition("absolute"), this.domNode.appendChild(n.domNode), t;
    }
    _removeOverlay(e) {
      const t = this._overlays[e];
      if (t) {
        try {
          this.domNode.removeChild(t.domNode);
        } catch {}
        delete this._overlays[e];
      }
    }
    _layoutOverlay(e) {
      const t = this._overlays[e];
      if (!t) return;
      if (this._isInHiddenRanges(t)) {
        t.domNode.setDisplay("none");
        return;
      }
      t.domNode.setDisplay("block");
      const i = this.listView.indexOf(t.overlay.cell);
      if (i === -1) return;
      const r = this.listView.elementTop(i);
      t.domNode.setTop(r);
    }
    _isInHiddenRanges(e) {
      return this.listView.indexOf(e.overlay.cell) === -1;
    }
  },
  qTm = class Fri extends vt {
    constructor() {
      super({
        id: "notebook.developer.addCellOverlays",
        title: De(8360, "Toggle Notebook Cell Overlays"),
        category: Kn.Developer,
        precondition: wg,
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(hn),
        i = zv(n.activeEditorPane);
      i && (Fri.cellOverlayIds.length > 0 ? i.changeCellOverlays(r => {
        Fri.cellOverlayIds.forEach(s => {
          r.removeOverlay(s);
        }), Fri.cellOverlayIds = [];
      }) : i.changeCellOverlays(r => {
        const s = i.getCellsInRange();
        if (s.length === 0) return;
        const o = [];
        for (let a = 0; a < s.length; a++) {
          if (s[a].cellKind !== eu.Markup) continue;
          const c = document.createElement("div");
          c.innerText = `Cell Overlay ${a}`, c.style.top = "10px", c.style.right = "10px", c.style.backgroundColor = "rgba(0, 255, 0, 0.5)";
          const l = r.addOverlay({
            cell: s[a],
            domNode: c
          });
          o.push(l);
        }
        Fri.cellOverlayIds = o;
      }));
    }
  };
qTm.cellOverlayIds = [];
var dJS = qTm;
Ye(dJS);
function YSa(e, t) {
  if (!t.length) return e;
  let n = 0,
    i = 0;
  const r = [];
  for (; n < e.length && i < t.length;) n < t[i].start && r.push(...e.slice(n, t[i].start)), n = t[i].end + 1, i++;
  return n < e.length && r.push(...e.slice(n)), r;
}
var IYn = 5e3;
function hJS(e) {
  const t = 0 - (parseInt(e.style.top, 10) || 0);
  return t >= 0 && t <= IYn * 2;
}