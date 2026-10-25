var One = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    this.commentService = t, this.instantiationService = n, this.codeEditorService = i, this.contextMenuService = r, this.quickInputService = s, this.viewsService = o, this.configurationService = a, this.editorService = l, this.keybindingService = u, this.accessibilityService = h, this.notificationService = p, this.globalToDispose = new We(), this.localToDispose = new We(), this.mouseDownInfo = null, this._commentingRangeSpaceReserved = !1, this._commentingRangeAmountReserved = 0, this._emptyThreadsToAddQueue = [], this._inProcessContinueOnComments = new Map(), this._editorDisposables = new We(), this._editorListenersRegistered = !1, this._hasRespondedToEditorChange = !1, this._commentInfos = [], this._commentWidgets = [], this._pendingNewCommentCache = {}, this._pendingEditsCache = {}, this._computePromise = null, this._activeCursorHasCommentingRange = zI.activeCursorHasCommentingRange.bindTo(c), this._activeCursorHasComment = zI.activeCursorHasComment.bindTo(c), this._activeEditorHasCommentingRange = zI.activeEditorHasCommentingRange.bindTo(c), !(e instanceof M6) && (this.editor = e, this._commentingRangeDecorator = new vGp(), this.globalToDispose.add(this._commentingRangeDecorator.onDidChangeDecorationsCount(g => {
      g === 0 ? this.clearEditorListeners() : this._editorListenersRegistered || this.registerEditorListeners();
    })), this.globalToDispose.add(this._commentThreadRangeDecorator = new NAy(this.commentService)), this.globalToDispose.add(this.commentService.onDidDeleteDataProvider(g => {
      g ? (delete this._pendingNewCommentCache[g], delete this._pendingEditsCache[g]) : (this._pendingNewCommentCache = {}, this._pendingEditsCache = {}), this.beginCompute();
    })), this.globalToDispose.add(this.commentService.onDidSetDataProvider(g => this.beginComputeAndHandleEditorChange())), this.globalToDispose.add(this.commentService.onDidUpdateCommentingRanges(g => this.beginComputeAndHandleEditorChange())), this.globalToDispose.add(this.commentService.onDidSetResourceCommentInfos(async g => {
      const f = this.editor && this.editor.hasModel() && this.editor.getModel().uri;
      f && f.toString() === g.resource.toString() && (await this.setComments(g.commentInfos.filter(v => v !== null)));
    })), this.globalToDispose.add(this.commentService.onDidChangeCommentingEnabled(g => {
      g ? (this.registerEditorListeners(), this.beginCompute()) : (this.tryUpdateReservedSpace(), this.clearEditorListeners(), this._commentingRangeDecorator.update(this.editor, []), this._commentThreadRangeDecorator.update(this.editor, []), Oo(this._commentWidgets), this._commentWidgets = []);
    })), this.globalToDispose.add(this.editor.onWillChangeModel(g => this.onWillChangeModel(g))), this.globalToDispose.add(this.editor.onDidChangeModel(g => this.onModelChanged())), this.globalToDispose.add(this.configurationService.onDidChangeConfiguration(g => {
      g.affectsConfiguration("diffEditor.renderSideBySide") && this.beginCompute();
    })), this.onModelChanged(), this.codeEditorService.registerDecorationType("comment-controller", hGp, {}), this.globalToDispose.add(this.commentService.registerContinueOnCommentProvider({
      provideContinueOnComments: () => {
        const g = [];
        if (this._commentWidgets) for (const f of this._commentWidgets) {
          const b = f.getPendingComments().newComment;
          if (!b) continue;
          let y;
          if (f.commentThread.comments && f.commentThread.comments.length) {
            const w = f.commentThread.comments[f.commentThread.comments.length - 1];
            typeof w.body == "string" ? y = w.body : y = w.body.value;
          }
          b.body !== y && g.push({
            uniqueOwner: f.uniqueOwner,
            uri: f.editor.getModel().uri,
            range: f.commentThread.range,
            comment: b,
            isReply: f.commentThread.comments !== void 0 && f.commentThread.comments.length > 0
          });
        }
        return g;
      }
    })));
  }
  registerEditorListeners() {
    if (this._editorDisposables.clear(), !this.editor) {
      this._editorListenersRegistered = !1;
      return;
    }
    this._editorDisposables.add(this.editor.onMouseMove(e => this.onEditorMouseMove(e))), this._editorDisposables.add(this.editor.onMouseLeave(() => this.onEditorMouseLeave())), this._editorDisposables.add(this.editor.onDidChangeCursorPosition(e => this.onEditorChangeCursorPosition(e.position))), this._editorDisposables.add(this.editor.onDidFocusEditorWidget(() => this.onEditorChangeCursorPosition(this.editor?.getPosition() ?? null))), this._editorDisposables.add(this.editor.onDidChangeCursorSelection(e => this.onEditorChangeCursorSelection(e))), this._editorDisposables.add(this.editor.onDidBlurEditorWidget(() => this.onEditorChangeCursorSelection())), this._editorListenersRegistered = !0;
  }
  clearEditorListeners() {
    this._editorDisposables.clear(), this._editorListenersRegistered = !1;
  }
  onEditorMouseLeave() {
    this._commentingRangeDecorator.updateHover();
  }
  onEditorMouseMove(e) {
    const t = e.target.position?.lineNumber;
    e.event.leftButton.valueOf() && t && this.mouseDownInfo ? this._commentingRangeDecorator.updateSelection(t, new _t(this.mouseDownInfo.lineNumber, 1, t, 1)) : this._commentingRangeDecorator.updateHover(t);
  }
  onEditorChangeCursorSelection(e) {
    const t = this.editor?.getPosition()?.lineNumber;
    t && this._commentingRangeDecorator.updateSelection(t, e?.selection);
  }
  onEditorChangeCursorPosition(e) {
    if (!e) return;
    const t = _t.fromPositions(e, {
        column: -1,
        lineNumber: e.lineNumber
      }),
      n = this.editor?.getDecorationsInRange(t);
    let i = !1;
    if (n) for (const r of n) if (r.options.description === Uta.description) {
      i = !1;
      break;
    } else r.options.description === vGp.description && (i = !0);
    this._activeCursorHasCommentingRange.set(i), this._activeCursorHasComment.set(this.getCommentsAtLine(t).length > 0);
  }
  isEditorInlineOriginal(e) {
    return this.configurationService.getValue("diffEditor.renderSideBySide") ? !1 : !!this.editorService.visibleTextEditorControls.find(n => n.getEditorType() === DYe.IDiffEditor ? n.getOriginalEditor() === e : !1);
  }
  beginCompute() {
    return this._computePromise = Vb(e => {
      const t = this.editor && this.editor.hasModel() && this.editor.getModel().uri;
      return t ? this.commentService.getDocumentComments(t) : Promise.resolve([]);
    }), this._computeAndSetPromise = this._computePromise.then(async e => {
      await this.setComments(id(e)), this._computePromise = null;
    }, e => console.log(e)), this._computePromise.then(() => this._computeAndSetPromise = void 0), this._computeAndSetPromise;
  }
  beginComputeCommentingRanges() {
    this._computeCommentingRangeScheduler && (this._computeCommentingRangePromise && (this._computeCommentingRangePromise.cancel(), this._computeCommentingRangePromise = null), this._computeCommentingRangeScheduler.trigger(() => {
      const e = this.editor && this.editor.hasModel() && this.editor.getModel().uri;
      return e ? this.commentService.getDocumentComments(e) : Promise.resolve([]);
    }).then(e => {
      if (this.commentService.isCommentingEnabled) {
        const t = id(e);
        this._commentingRangeDecorator.update(this.editor, t, this.editor?.getPosition()?.lineNumber, this.editor?.getSelection() ?? void 0);
      }
    }, e => (Vr(e), null)));
  }
  static get(e) {
    return e.getContribution(gGp);
  }
  revealCommentThread(e, t, n, i) {
    const r = this._commentWidgets.filter(s => s.commentThread.threadId === e);
    r.length === 1 ? r[0].reveal(t, i) : n && (this._computeAndSetPromise ? this._computeAndSetPromise.then(s => {
      this.revealCommentThread(e, t, !1, i);
    }) : this.beginCompute().then(s => {
      this.revealCommentThread(e, t, !1, i);
    }));
  }
  collapseAll() {
    for (const e of this._commentWidgets) e.collapse(!0);
  }
  expandAll() {
    for (const e of this._commentWidgets) e.expand();
  }
  expandUnresolved() {
    for (const e of this._commentWidgets) e.commentThread.state === qW.Unresolved && e.expand();
  }
  nextCommentThread(e) {
    this._findNearestCommentThread(e);
  }
  _findNearestCommentThread(e, t) {
    if (!this._commentWidgets.length || !this.editor?.hasModel()) return;
    const n = t ? this.editor.getSelection().getStartPosition() : this.editor.getSelection().getEndPosition(),
      i = this._commentWidgets.sort((o, a) => {
        if (t) {
          const c = o;
          o = a, a = c;
        }
        return o.commentThread.range === void 0 ? -1 : a.commentThread.range === void 0 ? 1 : o.commentThread.range.startLineNumber < a.commentThread.range.startLineNumber ? -1 : o.commentThread.range.startLineNumber > a.commentThread.range.startLineNumber ? 1 : o.commentThread.range.startColumn < a.commentThread.range.startColumn ? -1 : o.commentThread.range.startColumn > a.commentThread.range.startColumn ? 1 : 0;
      }),
      r = Lfe(i, o => {
        const a = t ? n.lineNumber : o.commentThread.range?.startLineNumber ?? 0,
          c = t ? o.commentThread.range?.startLineNumber ?? 0 : n.lineNumber,
          l = t ? n.column : o.commentThread.range?.startColumn ?? 0,
          u = t ? o.commentThread.range?.startColumn ?? 0 : n.column;
        return a > c ? !0 : a < c ? !1 : l > u;
      }),
      s = i[r];
    s !== void 0 && (this.editor.setSelection(s.commentThread.range ?? new _t(1, 1, 1, 1)), s.reveal(void 0, e ? Bxt.Widget : Bxt.None));
  }
  previousCommentThread(e) {
    this._findNearestCommentThread(e, !0);
  }
  _findNearestCommentingRange(e) {
    if (!this.editor?.hasModel()) return;
    const t = this.editor.getSelection().getEndPosition(),
      n = this._commentingRangeDecorator.getNearestCommentingRange(t, e);
    if (n) {
      const i = e ? n.getEndPosition() : n.getStartPosition();
      this.editor.setPosition(i), this.editor.revealLineInCenterIfOutsideViewport(i.lineNumber);
    }
    if (this.accessibilityService.isScreenReaderOptimized()) {
      const i = n?.getStartPosition().lineNumber,
        r = n?.getEndPosition().lineNumber;
      i && r && _x(i === r ? k(5143, null, i) : k(5144, null, i, r));
    }
  }
  nextCommentingRange() {
    this._findNearestCommentingRange();
  }
  previousCommentingRange() {
    this._findNearestCommentingRange(!0);
  }
  dispose() {
    this.globalToDispose.dispose(), this.localToDispose.dispose(), this._editorDisposables.dispose(), Oo(this._commentWidgets), this.editor = null;
  }
  onWillChangeModel(e) {
    e.newModelUrl && this.tryUpdateReservedSpace(e.newModelUrl);
  }
  async handleCommentAdded(e, t, n) {
    if (this._commentWidgets.filter(u => u.uniqueOwner === t && u.commentThread.threadId === n.threadId).length) return;
    const r = this._commentWidgets.filter(u => u.uniqueOwner === t && u.commentThread.commentThreadHandle === -1 && _t.equalsRange(u.commentThread.range, n.range));
    if (r.length) {
      r[0].update(n);
      return;
    }
    const s = this._inProcessContinueOnComments.get(t)?.findIndex(u => u.range === void 0 ? n.range === void 0 : _t.lift(u.range).equalsRange(n.range));
    let o;
    s !== void 0 && s >= 0 && (o = this._inProcessContinueOnComments.get(t)?.splice(s, 1)[0].comment.body);
    const a = (this._pendingNewCommentCache[t] && this._pendingNewCommentCache[t][n.threadId]) ?? o,
      c = this._pendingEditsCache[t] && this._pendingEditsCache[t][n.threadId],
      l = n.canReply && n.isTemplate && (!n.comments || n.comments.length === 0) && (!n.editorId || n.editorId === e);
    await this.displayCommentThread(t, n, l, a, c), this._commentInfos.filter(u => u.uniqueOwner === t)[0].threads.push(n), this.tryUpdateReservedSpace();
  }
  onModelChanged() {
    this.localToDispose.clear(), this.tryUpdateReservedSpace(), this.removeCommentWidgetsAndStoreCache(), this.editor && (this._hasRespondedToEditorChange = !1, this.localToDispose.add(this.editor.onMouseDown(e => this.onEditorMouseDown(e))), this.localToDispose.add(this.editor.onMouseUp(e => this.onEditorMouseUp(e))), this._editorListenersRegistered && (this.clearEditorListeners(), this.registerEditorListeners()), this._computeCommentingRangeScheduler = new bg(200), this.localToDispose.add({
      dispose: () => {
        this._computeCommentingRangeScheduler?.cancel(), this._computeCommentingRangeScheduler = null;
      }
    }), this.localToDispose.add(this.editor.onDidChangeModelContent(async () => {
      this.beginComputeCommentingRanges();
    })), this.localToDispose.add(this.commentService.onDidUpdateCommentThreads(async e => {
      const t = this.editor && this.editor.hasModel() && this.editor.getModel().uri;
      if (!t || !this.commentService.isCommentingEnabled) return;
      this._computePromise && (await this._computePromise);
      const n = this._commentInfos.filter(c => c.uniqueOwner === e.uniqueOwner);
      if (!n || !n.length) return;
      const i = e.added.filter(c => c.resource && c.resource === t.toString()),
        r = e.removed.filter(c => c.resource && c.resource === t.toString()),
        s = e.changed.filter(c => c.resource && c.resource === t.toString()),
        o = e.pending.filter(c => c.uri.toString() === t.toString());
      r.forEach(c => {
        const l = this._commentWidgets.filter(h => h.uniqueOwner === e.uniqueOwner && h.commentThread.threadId === c.threadId && h.commentThread.threadId !== "");
        if (l.length) {
          const h = l[0],
            p = this._commentWidgets.indexOf(h);
          this._commentWidgets.splice(p, 1), h.dispose();
        }
        const u = this._commentInfos.filter(h => h.uniqueOwner === e.uniqueOwner)[0].threads;
        for (let h = 0; h < u.length; h++) u[h] === c && (u.splice(h, 1), h--);
      });
      for (const c of s) {
        const l = this._commentWidgets.filter(u => u.uniqueOwner === e.uniqueOwner && u.commentThread.threadId === c.threadId);
        l.length && (l[0].update(c), this.openCommentsView(c));
      }
      const a = this.editor?.getId();
      for (const c of i) await this.handleCommentAdded(a, e.uniqueOwner, c);
      for (const c of o) await this.resumePendingComment(t, c);
      this._commentThreadRangeDecorator.update(this.editor, n);
    })), this.beginComputeAndHandleEditorChange());
  }
  async resumePendingComment(e, t) {
    const n = this._commentWidgets.filter(i => i.uniqueOwner === t.uniqueOwner && _t.lift(i.commentThread.range)?.equalsRange(t.range));
    if (t.isReply && n.length) this.commentService.removeContinueOnComment({
      uniqueOwner: t.uniqueOwner,
      uri: e,
      range: t.range,
      isReply: !0
    }), n[0].setPendingComment(t.comment);else if (n.length) {
      this.commentService.removeContinueOnComment({
        uniqueOwner: t.uniqueOwner,
        uri: e,
        range: t.range,
        isReply: !1
      });
      const i = n[0].getPendingComments().newComment;
      let r;
      !i || t.comment.body.includes(i.body) ? r = t.comment : i.body.includes(t.comment.body) ? r = i : r = {
        body: `${i}
${t.comment.body}`,
        cursor: t.comment.cursor
      }, n[0].setPendingComment(r);
    } else if (!t.isReply) {
      if (!this.commentService.removeContinueOnComment({
        uniqueOwner: t.uniqueOwner,
        uri: e,
        range: t.range,
        isReply: !1
      })) return;
      this._inProcessContinueOnComments.has(t.uniqueOwner) || this._inProcessContinueOnComments.set(t.uniqueOwner, []), this._inProcessContinueOnComments.get(t.uniqueOwner)?.push(t), await this.commentService.createCommentThreadTemplate(t.uniqueOwner, t.uri, t.range ? _t.lift(t.range) : void 0);
    }
  }
  beginComputeAndHandleEditorChange() {
    this.beginCompute().then(() => {
      if (!this._hasRespondedToEditorChange && this._commentInfos.some(e => e.commentingRanges.ranges.length > 0 || e.commentingRanges.fileComments)) if (this._hasRespondedToEditorChange = !0, this.configurationService.getValue("accessibility.verbosity.comments")) {
        const t = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getAriaLabel();
        _x(t ? k(5145, null, t) : k(5146, null));
      } else _x(k(5147, null));
    });
  }
  async openCommentsView(e) {
    if (e.comments && e.comments.length > 0 && Dta(e)) {
      const t = this.configurationService.getValue(NGn).openView;
      if (t === "file") return this.viewsService.openView(HA);
      if ((t === "firstFile" || t === "firstFileUnresolved" && e.state === qW.Unresolved) && !this.viewsService.getViewWithId(HA)?.hasRendered) return this.viewsService.openView(HA);
    }
  }
  async displayCommentThread(e, t, n, i, r) {
    const s = this.editor?.getModel();
    if (!s || !this.editor || this.isEditorInlineOriginal(this.editor)) return;
    let o;
    t.range && !i && (o = this.commentService.removeContinueOnComment({
      uniqueOwner: e,
      uri: s.uri,
      range: t.range,
      isReply: !0
    }));
    const a = t.comments?.[0];
    a && a.userName.toLowerCase() === "cursor" && t.collapsibleState === PU.Expanded && (t.collapsibleState = PU.Collapsed);
    const l = this.instantiationService.createInstance(cna, this.editor, e, t, i ?? o?.comment, r);
    await l.display(t.range, n), this._commentWidgets.push(l), this.openCommentsView(t);
  }
  onEditorMouseDown(e) {
    this.mouseDownInfo = this._activeEditorHasCommentingRange.get() ? PAy(e) : null;
  }
  onEditorMouseUp(e) {
    const t = LAy(this.mouseDownInfo, e);
    if (this.mouseDownInfo = null, !this.editor || t === null || !e.target.element) return;
    const n = e.target.element.className.indexOf("comment-range-glyph") >= 0,
      i = e.target.position.lineNumber;
    let r, s;
    t !== i ? t > i ? s = new _t(t, this.editor.getModel().getLineLength(t) + 1, i, 1) : s = new _t(t, 1, i, this.editor.getModel().getLineLength(i) + 1) : n && (s = this.editor.getSelection()), s && s.startLineNumber <= i && i <= s.endLineNumber ? (r = s, this.editor.setSelection(new _t(s.endLineNumber, 1, s.endLineNumber, 1))) : n && (r = new _t(i, 1, i, 1)), r && this.addOrToggleCommentAtLine(r, e);
  }
  getCommentsAtLine(e) {
    return this._commentWidgets.filter(t => t.getGlyphPosition() === (e ? e.endLineNumber : 0));
  }
  async addOrToggleCommentAtLine(e, t) {
    if (this._addInProgress) this._emptyThreadsToAddQueue.push([e, t]);else {
      this._addInProgress = !0;
      const n = this.getCommentsAtLine(e);
      if (n.length) {
        const i = n.every(r => r.expanded);
        n.forEach(i ? r => r.collapse(!0) : r => r.expand(!0)), this.processNextThreadToAdd();
        return;
      } else this.addCommentAtLine(e, t);
    }
  }
  processNextThreadToAdd() {
    this._addInProgress = !1;
    const e = this._emptyThreadsToAddQueue.shift();
    e && this.addOrToggleCommentAtLine(e[0], e[1]);
  }
  clipUserRangeToCommentRange(e, t) {
    return e.startLineNumber < t.startLineNumber && (e = new _t(t.startLineNumber, t.startColumn, e.endLineNumber, e.endColumn)), e.endLineNumber > t.endLineNumber && (e = new _t(e.startLineNumber, e.startColumn, t.endLineNumber, t.endColumn)), e;
  }
  addCommentAtLine(e, t) {
    const n = this._commentingRangeDecorator.getMatchedCommentAction(e);
    if (!n.length || !this.editor?.hasModel()) return this._addInProgress = !1, n.length || (e ? this.notificationService.error(k(5148, null)) : this.notificationService.error(k(5149, null))), Promise.resolve();
    if (n.length > 1) {
      if (t && e) return this.contextMenuService.showContextMenu({
        getAnchor: () => t.event,
        getActions: () => this.getContextMenuActions(n, e),
        getActionsContext: () => n.length ? n[0] : void 0,
        onHide: () => {
          this._addInProgress = !1;
        }
      }), Promise.resolve();
      {
        const i = this.getCommentProvidersQuickPicks(n);
        return this.quickInputService.pick(i, {
          placeHolder: k(5150, null),
          matchOnDescription: !0
        }).then(r => {
          if (!r) return;
          const s = n.filter(o => o.action.ownerId === r.id);
          if (s.length) {
            const {
                ownerId: o
              } = s[0].action,
              a = e && s[0].range ? this.clipUserRangeToCommentRange(e, s[0].range) : e;
            this.addCommentAtLine2(a, o);
          }
        }).then(() => {
          this._addInProgress = !1;
        });
      }
    } else {
      const {
          ownerId: i
        } = n[0].action,
        r = e && n[0].range ? this.clipUserRangeToCommentRange(e, n[0].range) : e;
      this.addCommentAtLine2(r, i);
    }
    return Promise.resolve();
  }
  getCommentProvidersQuickPicks(e) {
    return e.map(n => {
      const {
        ownerId: i,
        extensionId: r,
        label: s
      } = n.action;
      return {
        label: s ?? r ?? i,
        id: i
      };
    });
  }
  getContextMenuActions(e, t) {
    const n = [];
    return e.forEach(i => {
      const {
        ownerId: r,
        extensionId: s,
        label: o
      } = i.action;
      n.push(new dr("addCommentThread", `${o || s}`, void 0, !0, () => {
        const a = i.range ? this.clipUserRangeToCommentRange(t, i.range) : t;
        return this.addCommentAtLine2(a, r), Promise.resolve();
      }));
    }), n;
  }
  addCommentAtLine2(e, t) {
    this.editor && (this.commentService.createCommentThreadTemplate(t, this.editor.getModel().uri, e, this.editor.getId()), this.processNextThreadToAdd());
  }
  getExistingCommentEditorOptions(e) {
    const t = e.getOption(67);
    let n = [];
    const i = e.getRawOptions().extraEditorClassName;
    return i && (n = i.split(" ")), {
      lineDecorationsWidth: t,
      extraEditorClassName: n
    };
  }
  getWithoutCommentsEditorOptions(e, t, n) {
    let i = n;
    const r = t.findIndex(o => o === "inline-comment");
    r >= 0 && t.splice(r, 1);
    const s = e.getOptions();
    return s.get(45) && s.get(115) !== "never" && (i += 11), i -= 24, {
      extraEditorClassName: t,
      lineDecorationsWidth: i
    };
  }
  getWithCommentsLineDecorationWidth(e, t) {
    let n = t;
    const i = e.getOptions();
    return i.get(45) && i.get(115) !== "never" && (n -= 11), n += 24, this._commentingRangeAmountReserved = n, this._commentingRangeAmountReserved;
  }
  getWithCommentsEditorOptions(e, t, n) {
    return t.push("inline-comment"), {
      lineDecorationsWidth: this.getWithCommentsLineDecorationWidth(e, n),
      extraEditorClassName: t
    };
  }
  updateEditorLayoutOptions(e, t, n) {
    e.updateOptions({
      extraEditorClassName: t.join(" "),
      lineDecorationsWidth: n
    });
  }
  ensureCommentingRangeReservedAmount(e) {
    const t = this.getExistingCommentEditorOptions(e);
    t.lineDecorationsWidth !== this._commentingRangeAmountReserved && e.updateOptions({
      lineDecorationsWidth: this.getWithCommentsLineDecorationWidth(e, t.lineDecorationsWidth)
    });
  }
  tryUpdateReservedSpace(e) {
    if (!this.editor) return;
    const t = this._commentInfos.some(r => !!(r.commentingRanges && (Array.isArray(r.commentingRanges) ? r.commentingRanges : r.commentingRanges.ranges).length) || r.threads.length > 0);
    e = e ?? this.editor.getModel()?.uri;
    const n = e ? this.commentService.resourceHasCommentingRanges(e) : !1,
      i = t || n;
    if (i && this.commentService.isCommentingEnabled) {
      if (this._commentingRangeSpaceReserved) this.ensureCommentingRangeReservedAmount(this.editor);else {
        this._commentingRangeSpaceReserved = !0;
        const {
            lineDecorationsWidth: r,
            extraEditorClassName: s
          } = this.getExistingCommentEditorOptions(this.editor),
          o = this.getWithCommentsEditorOptions(this.editor, s, r);
        this.updateEditorLayoutOptions(this.editor, o.extraEditorClassName, o.lineDecorationsWidth);
      }
    } else if ((!i || !this.commentService.isCommentingEnabled) && this._commentingRangeSpaceReserved) {
      this._commentingRangeSpaceReserved = !1;
      const {
          lineDecorationsWidth: r,
          extraEditorClassName: s
        } = this.getExistingCommentEditorOptions(this.editor),
        o = this.getWithoutCommentsEditorOptions(this.editor, s, r);
      this.updateEditorLayoutOptions(this.editor, o.extraEditorClassName, o.lineDecorationsWidth);
    }
  }
  async setComments(e) {
    if (!this.editor || !this.commentService.isCommentingEnabled) return;
    this._commentInfos = e, this.tryUpdateReservedSpace(), this.removeCommentWidgetsAndStoreCache();
    let t = !1;
    for (const n of this._commentInfos) {
      !t && (n.commentingRanges.ranges.length > 0 || n.commentingRanges.fileComments) && (t = !0);
      const i = this._pendingNewCommentCache[n.uniqueOwner],
        r = this._pendingEditsCache[n.uniqueOwner];
      n.threads = n.threads.filter(s => !s.isDisposed);
      for (const s of n.threads) {
        let o;
        i && (o = i[s.threadId]);
        let a;
        r && (a = r[s.threadId]), await this.displayCommentThread(n.uniqueOwner, s, !1, o, a);
      }
      for (const s of n.pendingCommentThreads ?? []) this.resumePendingComment(this.editor.getModel().uri, s);
    }
    this._commentingRangeDecorator.update(this.editor, this._commentInfos), this._commentThreadRangeDecorator.update(this.editor, this._commentInfos), t ? this._activeEditorHasCommentingRange.set(!0) : this._activeEditorHasCommentingRange.set(!1);
  }
  collapseAndFocusRange(e) {
    this._commentWidgets?.find(t => t.commentThread.threadId === e)?.collapseAndFocusRange();
  }
  removeCommentWidgetsAndStoreCache() {
    this._commentWidgets && this._commentWidgets.forEach(e => {
      const t = e.getPendingComments(),
        n = t.newComment,
        i = this._pendingNewCommentCache[e.uniqueOwner];
      let r;
      if (e.commentThread.comments && e.commentThread.comments.length) {
        const a = e.commentThread.comments[e.commentThread.comments.length - 1];
        typeof a.body == "string" ? r = a.body : r = a.body.value;
      }
      n && n.body !== r ? (i || (this._pendingNewCommentCache[e.uniqueOwner] = {}), this._pendingNewCommentCache[e.uniqueOwner][e.commentThread.threadId] = n) : i && delete i[e.commentThread.threadId];
      const s = t.edits,
        o = this._pendingEditsCache[e.uniqueOwner];
      Object.keys(s).length > 0 ? (o || (this._pendingEditsCache[e.uniqueOwner] = {}), this._pendingEditsCache[e.uniqueOwner][e.commentThread.threadId] = s) : o && delete o[e.commentThread.threadId], e.dispose();
    }), this._commentWidgets = [];
  }
};
One = re([C(1, yQ), C(2, wt), C(3, ic), C(4, Jo), C(5, Vs), C(6, Oc), C(7, qt), C(8, Tn), C(9, hn), C(10, Yr), C(11, Cm), C(12, pi)], One), $i(), ul();