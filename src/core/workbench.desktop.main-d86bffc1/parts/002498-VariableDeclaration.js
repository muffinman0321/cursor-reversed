var cna = class extends c9t {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, {
      keepEditorSelection: !0,
      isAccessible: !0,
      showArrow: !!n.range
    }), this._uniqueOwner = t, this._commentThread = n, this._pendingComment = i, this._pendingEdits = r, this.themeService = o, this.commentService = a, this.configurationService = l, this.dialogService = u, this._onDidClose = new be(), this._onDidCreateThread = new be(), this._globalToDispose = new We(), this._commentThreadListenerStore = new on(), this._contextKeyService = c.createScoped(this.domNode), this._scopedInstantiationService = this._globalToDispose.add(s.createChild(new wy([Tn, this._contextKeyService])));
    const h = this.commentService.getCommentController(this._uniqueOwner);
    h && (this._commentOptions = h.options), this._initialCollapsibleState = i ? PU.Expanded : n.initialCollapsibleState, n.initialCollapsibleState = this._initialCollapsibleState, this._globalToDispose.add(this._commentThreadListenerStore), this.create(), this._globalToDispose.add(this.themeService.onDidColorThemeChange(this._applyTheme, this)), this._globalToDispose.add(this.editor.onDidChangeConfiguration(p => {
      p.hasChanged(52) && this._applyTheme(this.themeService.getColorTheme());
    })), this._applyTheme(this.themeService.getColorTheme());
  }
  get uniqueOwner() {
    return this._uniqueOwner;
  }
  get commentThread() {
    return this._commentThread;
  }
  get expanded() {
    return this._isExpanded;
  }
  get onDidClose() {
    return this._onDidClose.event;
  }
  get onDidCreateThread() {
    return this._onDidCreateThread.event;
  }
  getPosition() {
    if (this.position) return this.position;
    if (this._commentGlyph) return this._commentGlyph.getPosition().position ?? void 0;
  }
  revealRange() {}
  reveal(e, t = 0) {
    this.makeVisible(e, t);
    const n = this._commentThread.comments?.find(i => i.uniqueIdInThread === e) ?? this._commentThread.comments?.[0];
    this.commentService.setActiveCommentAndThread(this.uniqueOwner, {
      thread: this._commentThread,
      comment: n
    });
  }
  _expandAndShowZoneWidget() {
    this._isExpanded || this.show(this.arrowPosition(this._commentThread.range), 2);
  }
  _setFocus(e, t) {
    t === 1 ? this._commentThreadWidget.focus(e) : t === 2 && this._commentThreadWidget.focusCommentEditor();
  }
  _goToComment(e, t) {
    const n = this.editor.getLayoutInfo().height,
      i = this._commentThreadWidget.getCommentCoords(e);
    if (i) {
      let r = 1;
      if (this._commentThread.range) {
        const s = i.thread,
          o = i.comment;
        r = this.editor.getTopForLineNumber(this._commentThread.range.startLineNumber) - n / 2 + o.top - s.top;
      }
      this.editor.setScrollTop(r), this._setFocus(e, t);
    } else this._goToThread(t);
  }
  _goToThread(e) {
    const t = this._commentThread.range ? new _t(this._commentThread.range.startLineNumber, this._commentThread.range.startColumn, this._commentThread.range.endLineNumber + 1, 1) : new _t(1, 1, 1, 1);
    this.editor.revealRangeInCenter(t), this._setFocus(void 0, e);
  }
  makeVisible(e, t = 0) {
    this._expandAndShowZoneWidget(), e !== void 0 ? this._goToComment(e, t) : this._goToThread(t);
  }
  getPendingComments() {
    return {
      newComment: this._commentThreadWidget.getPendingComment(),
      edits: this._commentThreadWidget.getPendingEdits()
    };
  }
  setPendingComment(e) {
    this._pendingComment = e, this.expand(), this._commentThreadWidget.setPendingComment(e);
  }
  _fillContainer(e) {
    this.setCssClass("review-widget"), this._commentThreadWidget = this._scopedInstantiationService.createInstance(ayr, e, this.editor, this._uniqueOwner, this.editor.getModel().uri, this._contextKeyService, this._scopedInstantiationService, this._commentThread, this._pendingComment, this._pendingEdits, {
      editor: this.editor,
      codeBlockFontSize: "",
      codeBlockFontFamily: this.configurationService.getValue("editor").fontFamily || _A.fontFamily
    }, this._commentOptions, {
      actionRunner: async () => {
        if (!this._commentThread.comments || !this._commentThread.comments.length) {
          const t = this.getPosition();
          if (t) {
            const n = this._commentThread.range;
            if (!n) return;
            let i;
            if (t.lineNumber !== n.endLineNumber) {
              const r = t.lineNumber - n.endLineNumber;
              i = new _t(n.startLineNumber + r, n.startColumn, n.endLineNumber + r, n.endColumn);
            } else i = new _t(n.startLineNumber, n.startColumn, n.endLineNumber, n.endColumn);
            await this.commentService.updateCommentThreadTemplate(this.uniqueOwner, this._commentThread.commentThreadHandle, i);
          }
        }
      },
      collapse: () => this.collapse(!0)
    }), this._disposables.add(this._commentThreadWidget);
  }
  arrowPosition(e) {
    if (e) return {
      lineNumber: e.endLineNumber,
      column: e.endLineNumber === e.startLineNumber ? (e.startColumn + e.endColumn + 1) / 2 : 1
    };
  }
  deleteCommentThread() {
    this.dispose(), this.commentService.disposeCommentThread(this.uniqueOwner, this._commentThread.threadId);
  }
  doCollapse() {
    this._commentThread.collapsibleState = PU.Collapsed;
  }
  async collapse(e = !1) {
    return !e || (await this.confirmCollapse()) ? (this.doCollapse(), !0) : !1;
  }
  async confirmCollapse() {
    if (this.configurationService.getValue("comments.thread.confirmOnCollapse") === "whenHasUnsubmittedComments" && this._commentThreadWidget.hasUnsubmittedComments) {
      const t = await this.dialogService.confirm({
        message: k(5222, null),
        primaryButton: k(5223, null),
        type: Ws.Warning,
        checkbox: {
          label: k(5224, null),
          checked: !1
        }
      });
      return t.checkboxChecked && (await this.configurationService.updateValue("comments.thread.confirmOnCollapse", "never")), t.confirmed;
    }
    return !0;
  }
  expand(e) {
    this._commentThread.collapsibleState = PU.Expanded, e && this.commentService.setActiveCommentAndThread(this.uniqueOwner, {
      thread: this._commentThread
    });
  }
  getGlyphPosition() {
    return this._commentGlyph ? this._commentGlyph.getPosition().position.lineNumber : 0;
  }
  async update(e) {
    this._commentThread !== e && (this._commentThreadListenerStore.clear(), this._commentThread = e, this.bindCommentThreadListeners()), await this._commentThreadWidget.updateCommentThread(e);
    const t = this._commentThread.range?.endLineNumber ?? 1;
    let n = !1;
    this._commentGlyph && (this._commentGlyph.setThreadState(e.state), this._commentGlyph.getPosition().position.lineNumber !== t && (n = !0, this._commentGlyph.setLineNumber(t))), n && this._isExpanded || this._commentThread.collapsibleState === PU.Expanded && !this._isExpanded ? this.show(this.arrowPosition(this._commentThread.range), 2) : this._commentThread.collapsibleState !== PU.Expanded && this.hide();
  }
  _onWidth(e) {
    this._commentThreadWidget.layout(e);
  }
  _doLayout(e, t) {
    this._commentThreadWidget.layout(t);
  }
  async display(e, t) {
    e && (this._commentGlyph = new Uta(this.editor, e?.endLineNumber ?? -1), this._commentGlyph.setThreadState(this._commentThread.state), this._globalToDispose.add(this._commentGlyph.onDidChangeLineNumber(async n => {
      if (!this._commentThread.range) return;
      const i = n - this._commentThread.range.endLineNumber,
        r = new _t(this._commentThread.range.startLineNumber + i, this._commentThread.range.startColumn, this._commentThread.range.endLineNumber + i, this._commentThread.range.endColumn);
      this._commentThread.range = r;
    }))), await this._commentThreadWidget.display(this.editor.getOption(68), t), this._disposables.add(this._commentThreadWidget.onDidResize(n => {
      this._refresh(n);
    })), this._commentThread.collapsibleState === PU.Expanded && this.show(this.arrowPosition(e), 2), t && this.makeVisible(), this.bindCommentThreadListeners();
  }
  bindCommentThreadListeners() {
    const e = new We();
    if (this._commentThreadListenerStore.value = e, e.add(this._commentThread.onDidChangeComments(async t => {
      await this.update(this._commentThread);
    })), e.add(this._commentThread.onDidChangeCollapsibleState(t => {
      if (t === PU.Expanded && !this._isExpanded) {
        this.show(this.arrowPosition(this._commentThread.range), 2), this._commentThreadWidget.ensureFocusIntoNewEditingComment();
        return;
      }
      if (t === PU.Collapsed && this._isExpanded) {
        this.hide();
        return;
      }
    })), this._initialCollapsibleState === void 0) {
      const t = e.add(this._commentThread.onDidChangeInitialCollapsibleState(n => {
        this._initialCollapsibleState = n, this._commentThread.collapsibleState = this._initialCollapsibleState, e.delete(t);
      }));
    }
    e.add(this._commentThread.onDidChangeState(() => {
      const t = dGp(this._commentThread.state, this.themeService.getColorTheme()) || Ri.transparent;
      this.style({
        frameColor: t,
        arrowColor: t
      }), this.container?.style.setProperty(aGp, `${t}`), this.container?.style.setProperty(lGp, `${t.transparent(.1)}`);
    }));
  }
  async submitComment() {
    return this._commentThreadWidget.submitComment();
  }
  _refresh(e) {
    if (this._isExpanded === void 0 && e.height === 0 && e.width === 0) {
      this.commentThread.collapsibleState = PU.Collapsed;
      return;
    }
    if (this._isExpanded) {
      this._commentThreadWidget.layout();
      const t = Math.ceil(this.editor.getOption(68) * 1.2),
        n = this.editor.getOption(68),
        i = Math.round(n / 3),
        r = Math.round(n / 9) * 2,
        s = Math.ceil((t + e.height + i + r + 8) / n);
      if (this._viewZone?.heightInLines === s) return;
      const o = this.getPosition();
      this._viewZone && o && o.lineNumber !== this._viewZone.afterLineNumber && this._viewZone.afterLineNumber !== 0 && (this._viewZone.afterLineNumber = o.lineNumber);
      const a = BMe.capture(this.editor);
      this._relayout(s), a.restore(this.editor);
    }
  }
  _applyTheme(e) {
    const t = dGp(this._commentThread.state, this.themeService.getColorTheme()) || Ri.transparent;
    this.style({
      arrowColor: t,
      frameColor: t
    });
    const n = this.editor.getOption(52);
    this._commentThreadWidget.applyTheme(e, n);
  }
  show(e, t) {
    const n = this._commentGlyph?.getPosition();
    let i = _t.isIRange(e) ? e : e ? _t.fromPositions(e) : void 0;
    if (n?.position && i && n.position.lineNumber !== i.endLineNumber) {
      const r = n.position.lineNumber - i.endLineNumber;
      i = new _t(i.startLineNumber + r, i.startColumn, i.endLineNumber + r, i.endColumn);
    }
    this._isExpanded = !0, super.show(i ?? new _t(0, 0, 0, 0), t), this._commentThread.collapsibleState = PU.Expanded, this._refresh(this._commentThreadWidget.getDimensions());
  }
  async collapseAndFocusRange() {
    (await this.collapse(!0)) && _t.isIRange(this.commentThread.range) && Wp(this.editor) && this.editor.setSelection(this.commentThread.range);
  }
  hide() {
    this._isExpanded && (this._isExpanded = !1, this.editor.hasWidgetFocus() && this.editor.focus(), (!this._commentThread.comments || !this._commentThread.comments.length) && this.deleteCommentThread()), super.hide();
  }
  dispose() {
    super.dispose(), this._commentGlyph && (this._commentGlyph.dispose(), this._commentGlyph = void 0), this._globalToDispose.dispose(), this._onDidClose.fire(void 0);
  }
};
cna = re([C(5, wt), C(6, Gr), C(7, yQ), C(8, Tn), C(9, qt), C(10, Mc)], cna), $i(), E$(), Op(), Sn(), I();
var hGp = "commenteditordecoration";
Ct(), dn(), I(), we(), Vp(), Av();
var pGp = class {
    constructor(e, t) {
      this.range = e, this.options = t;
    }
    get id() {
      return this._decorationId;
    }
    set id(e) {
      this._decorationId = e;
    }
  },
  mGp = class d8a extends Ee {
    constructor(t) {
      super(), this.decorationIds = [], this.activeDecorationIds = [], this.threadCollapseStateListeners = this._register(new We()), this.currentThreadCollapseStateListener = this._register(new on());
      const n = {
        description: d8a.description,
        isWholeLine: !1,
        zIndex: 20,
        className: "comment-thread-range",
        shouldFillLineOnLineBreak: !0
      };
      this.decorationOptions = Zd.createDynamic(n);
      const i = {
        description: d8a.description,
        isWholeLine: !1,
        zIndex: 20,
        className: "comment-thread-range-current",
        shouldFillLineOnLineBreak: !0
      };
      this.activeDecorationOptions = Zd.createDynamic(i), this._register(t.onDidChangeCurrentCommentThread(r => {
        this.updateCurrent(r);
      })), this._register(t.onDidUpdateCommentThreads(() => {
        this.updateCurrent(void 0);
      }));
    }
    updateCurrent(t) {
      if (!this.editor || t?.resource && t.resource?.toString() !== this.editor.getModel()?.uri.toString()) return;
      this.currentThreadCollapseStateListener.clear();
      const n = [];
      if (t) {
        const i = t.range;
        i && !(i.startLineNumber === i.endLineNumber && i.startColumn === i.endColumn) && t.collapsibleState === PU.Expanded && (this.currentThreadCollapseStateListener.value = t.onDidChangeCollapsibleState(r => {
          r === PU.Collapsed && this.updateCurrent(void 0);
        }), n.push(new pGp(i, this.activeDecorationOptions)));
      }
      this.editor.changeDecorations(i => {
        this.activeDecorationIds = i.deltaDecorations(this.activeDecorationIds, n), n.forEach((r, s) => r.id = this.decorationIds[s]);
      });
    }
    update(t, n) {
      const i = t?.getModel();
      if (!t || !i) return;
      this.threadCollapseStateListeners.clear(), this.editor = t;
      const r = [];
      for (const s of n) s.threads.forEach(o => {
        if (o.isDisposed) return;
        const a = o.range;
        !a || a.startLineNumber === a.endLineNumber && a.startColumn === a.endColumn || (this.threadCollapseStateListeners.add(o.onDidChangeCollapsibleState(() => {
          this.update(t, n);
        })), o.collapsibleState !== PU.Collapsed && r.push(new pGp(a, this.decorationOptions)));
      });
      t.changeDecorations(s => {
        this.decorationIds = s.deltaDecorations(this.decorationIds, r), r.forEach((o, a) => o.id = this.decorationIds[a]);
      });
    }
  };
mGp.description = "comment-thread-range-decorator";
var NAy = mGp;
gS(), ao(), Hp(), Qt(), tr();
var gGp = "editor.contrib.review",
  Wot = class {
    constructor(e, t, n, i, r, s, o, a = !1) {
      this._editor = e, this._ownerId = t, this._extensionId = n, this._label = i, this._range = r, this.options = s, this.commentingRangesInfo = o, this.isHover = a, this._startLineNumber = r.startLineNumber, this._endLineNumber = r.endLineNumber;
    }
    get id() {
      return this._decorationId;
    }
    set id(e) {
      this._decorationId = e;
    }
    get range() {
      return {
        startLineNumber: this._startLineNumber,
        startColumn: 1,
        endLineNumber: this._endLineNumber,
        endColumn: 1
      };
    }
    getCommentAction() {
      return {
        extensionId: this._extensionId,
        label: this._label,
        ownerId: this._ownerId,
        commentingRangesInfo: this.commentingRangesInfo
      };
    }
    getOriginalRange() {
      return this._range;
    }
    getActiveRange() {
      return this.id ? this._editor.getModel().getDecorationRange(this.id) : void 0;
    }
  },
  fGp = class nLr {
    constructor() {
      this.commentingRangeDecorations = [], this.decorationIds = [], this._lastHover = -1, this._onDidChangeDecorationsCount = new be(), this.onDidChangeDecorationsCount = this._onDidChangeDecorationsCount.event;
      const t = {
        description: nLr.description,
        isWholeLine: !0,
        linesDecorationsClassName: "comment-range-glyph comment-diff-added"
      };
      this.decorationOptions = Zd.createDynamic(t);
      const n = {
        description: nLr.description,
        isWholeLine: !0,
        linesDecorationsClassName: "comment-range-glyph line-hover"
      };
      this.hoverDecorationOptions = Zd.createDynamic(n);
      const i = {
        description: nLr.description,
        isWholeLine: !0,
        linesDecorationsClassName: "comment-range-glyph multiline-add"
      };
      this.multilineDecorationOptions = Zd.createDynamic(i);
    }
    updateHover(t) {
      this._editor && this._infos && t !== this._lastHover && this._doUpdate(this._editor, this._infos, t), this._lastHover = t ?? -1;
    }
    updateSelection(t, n = new _t(0, 0, 0, 0)) {
      this._lastSelection = n.isEmpty() ? void 0 : n, this._lastSelectionCursor = n.isEmpty() ? void 0 : t, this._editor && this._infos && this._doUpdate(this._editor, this._infos, t, n);
    }
    update(t, n, i, r) {
      t && (this._editor = t, this._infos = n, this._doUpdate(t, n, i, r));
    }
    _lineHasThread(t, n) {
      return t.getDecorationsInRange(n)?.find(i => i.options.description === Uta.description);
    }
    _doUpdate(t, n, i = -1, r = this._lastSelection) {
      if (!t.getModel()) return;
      i = this._lastSelectionCursor ?? i;
      const o = [];
      for (const c of n) c.commentingRanges.ranges.forEach(l => {
        const u = new _t(l.startLineNumber, l.startColumn, l.endLineNumber, l.endColumn);
        let h = r ? u.intersectRanges(r) : void 0;
        if (r && i >= 0 && h && !(h.startLineNumber === h.endLineNumber && i === h.startLineNumber)) {
          let p;
          i <= h.startLineNumber ? (p = h.collapseToStart(), h = new _t(h.startLineNumber + 1, 1, h.endLineNumber, 1)) : (p = new _t(h.endLineNumber, 1, h.endLineNumber, 1), h = new _t(h.startLineNumber, 1, h.endLineNumber - 1, 1)), o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, h, this.multilineDecorationOptions, c.commentingRanges, !0)), this._lineHasThread(t, p) || o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, p, this.hoverDecorationOptions, c.commentingRanges, !0));
          const g = Math.min(p.startLineNumber, h.startLineNumber) - 1,
            f = u.startLineNumber <= g,
            v = Math.max(p.endLineNumber, h.endLineNumber) + 1,
            b = u.endLineNumber >= v;
          if (f) {
            const y = new _t(l.startLineNumber, 1, g, 1);
            o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, y, this.decorationOptions, c.commentingRanges, !0));
          }
          if (b) {
            const y = new _t(v, 1, l.endLineNumber, 1);
            o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, y, this.decorationOptions, c.commentingRanges, !0));
          }
        } else if (u.startLineNumber <= i && i <= u.endLineNumber) {
          if (u.startLineNumber < i) {
            const g = new _t(l.startLineNumber, 1, i - 1, 1);
            o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, g, this.decorationOptions, c.commentingRanges, !0));
          }
          const p = new _t(i, 1, i, 1);
          if (this._lineHasThread(t, p) || o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, p, this.hoverDecorationOptions, c.commentingRanges, !0)), i < u.endLineNumber) {
            const g = new _t(i + 1, 1, l.endLineNumber, 1);
            o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, g, this.decorationOptions, c.commentingRanges, !0));
          }
        } else o.push(new Wot(t, c.uniqueOwner, c.extensionId, c.label, l, this.decorationOptions, c.commentingRanges));
      });
      t.changeDecorations(c => {
        this.decorationIds = c.deltaDecorations(this.decorationIds, o), o.forEach((l, u) => l.id = this.decorationIds[u]);
      });
      const a = this.commentingRangeDecorations.length - o.length;
      this.commentingRangeDecorations = o, a && this._onDidChangeDecorationsCount.fire(this.commentingRangeDecorations.length);
    }
    areRangesIntersectingOrTouchingByLine(t, n) {
      return !(t.endLineNumber < n.startLineNumber - 1 || n.endLineNumber + 1 < t.startLineNumber);
    }
    getMatchedCommentAction(t) {
      if (t === void 0) {
        const r = this._infos?.filter(s => s.commentingRanges.fileComments);
        return r ? r.map(s => ({
          action: {
            ownerId: s.uniqueOwner,
            extensionId: s.extensionId,
            label: s.label,
            commentingRangesInfo: s.commentingRanges
          }
        })) : [];
      }
      const n = new Map();
      for (const r of this.commentingRangeDecorations) {
        const s = r.getActiveRange();
        if (s && this.areRangesIntersectingOrTouchingByLine(s, t)) {
          const o = r.getCommentAction(),
            a = n.get(o.ownerId);
          if (a?.action.commentingRangesInfo === o.commentingRangesInfo) {
            const c = new _t(s.startLineNumber < a.range.startLineNumber ? s.startLineNumber : a.range.startLineNumber, s.startColumn < a.range.startColumn ? s.startColumn : a.range.startColumn, s.endLineNumber > a.range.endLineNumber ? s.endLineNumber : a.range.endLineNumber, s.endColumn > a.range.endColumn ? s.endColumn : a.range.endColumn);
            n.set(o.ownerId, {
              range: c,
              action: o
            });
          } else n.set(o.ownerId, {
            range: s,
            action: o
          });
        }
      }
      const i = new Set();
      return Array.from(n.values()).filter(r => i.has(r.action.ownerId) ? !1 : (i.add(r.action.ownerId), !0));
    }
    getNearestCommentingRange(t, n) {
      let i, r;
      if (n) {
        r = [];
        for (let s = this.commentingRangeDecorations.length - 1; s >= 0; s--) r.push(this.commentingRangeDecorations[s]);
      } else r = this.commentingRangeDecorations;
      for (const s of r) {
        const o = s.getActiveRange();
        if (o) {
          if (i && this.areRangesIntersectingOrTouchingByLine(o, i)) {
            i = _t.plusRange(i, o);
            continue;
          }
          if (o.startLineNumber <= t.lineNumber && t.lineNumber <= o.endLineNumber) {
            i = new _t(o.startLineNumber, o.startColumn, o.endLineNumber, o.endColumn);
            continue;
          }
          if (!(!n && o.endLineNumber < t.lineNumber) && !(n && o.startLineNumber > t.lineNumber)) return o;
        }
      }
      return r.length > 0 ? r[0].getActiveRange() ?? void 0 : void 0;
    }
    dispose() {
      this.commentingRangeDecorations = [];
    }
  };
fGp.description = "commenting-range-decorator";
var vGp = fGp;
function _Gp(e, t) {
  if (!e?.comment || !e?.thread?.comments) return;
  const n = e.thread.comments?.indexOf(e.comment);
  if (n === void 0 || n < 0 || t === "previous" && n === 0 || t === "next" && n === e.thread.comments.length - 1) return;
  const i = e.thread.comments?.[t === "previous" ? n - 1 : n + 1];
  if (i) return {
    ...e,
    comment: i
  };
}
function cyr(e, t, n, i, r, s, o, a, c) {
  if (!i.resource) return;
  e.isCommentingEnabled || e.enableCommenting(!0);
  const l = i.range,
    u = s ? Bxt.Editor : a ? Bxt.None : Bxt.Widget,
    h = t.activeTextEditorControl,
    p = XP(h) ? [h.getOriginalEditor(), h.getModifiedEditor()] : h ? [h] : [],
    g = i.threadId,
    f = r?.uniqueIdInThread,
    v = Ae.parse(i.resource);
  for (const b of p) {
    const y = b.getModel();
    if (y instanceof wD && n.extUri.isEqual(v, y.uri)) {
      g && Wp(b) && One.get(b)?.revealCommentThread(g, f, !0, u);
      return;
    }
  }
  t.openEditor({
    resource: v,
    options: {
      pinned: o,
      preserveFocus: a,
      selection: l ?? new _t(1, 1, 1, 1)
    }
  }, c ? cb : f1).then(b => {
    if (b) {
      const y = b.getControl();
      g && Wp(y) && One.get(y)?.revealCommentThread(g, f, !0, u);
    }
  });
}