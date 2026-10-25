var Rwa = class extends Iwa {
  constructor(e, t, n, i, r, s, o) {
    super(t, n, i, r, o, s, new ELn(), e), this._isFocused = !1, this._showTimeout = null, this._hideTimeout = null, this._findModel = new uka(this._notebookEditor, this._state, this._configurationService), Ze(this._notebookEditor.getDomNode(), this.getDomNode()), this._findWidgetFocused = pSa.bindTo(n), this._register(this._findInput.onKeyDown(a => this._onFindInputKeyDown(a))), this._register(this._replaceInput.onKeyDown(a => this._onReplaceInputKeyDown(a))), this._register(this._state.onFindReplaceStateChange(a => {
      if (this.onInputChanged(), a.isSearching && (this._state.isSearching ? this._progressBar.infinite().show(Awa) : this._progressBar.stop().hide()), this._findModel.currentMatch >= 0) {
        const l = this._findModel.getCurrentMatch();
        this._replaceBtn.setEnabled(l.isModelMatch);
      }
      const c = this._findModel.findMatches;
      this._replaceAllBtn.setEnabled(c.length > 0 && c.find(l => l.webviewMatches.length > 0) === void 0), a.filters && this._findInput.updateFilterState(this._state.filters?.isModified() ?? !1);
    })), this._register(Yt(this.getDomNode(), On.FOCUS, a => {
      this._previousFocusElement = cu(a.relatedTarget) ? a.relatedTarget : void 0;
    }, !0));
  }
  get findModel() {
    return this._findModel;
  }
  get isFocused() {
    return this._isFocused;
  }
  _onFindInputKeyDown(e) {
    if (e.equals(ve.Enter)) {
      this.find(!1), e.preventDefault();
      return;
    } else if (e.equals(Me.Shift | ve.Enter)) {
      this.find(!0), e.preventDefault();
      return;
    }
  }
  _onReplaceInputKeyDown(e) {
    if (e.equals(ve.Enter)) {
      this.replaceOne(), e.preventDefault();
      return;
    }
  }
  onInputChanged() {
    this._state.change({
      searchString: this.inputValue
    }, !1);
    const e = this._findModel.findMatches;
    return !!(e && e.length);
  }
  findIndex(e) {
    this._findModel.find({
      index: e
    });
  }
  find(e) {
    this._findModel.find({
      previous: e
    });
  }
  replaceOne() {
    if (!this._notebookEditor.hasModel() || !this._findModel.findMatches.length) return;
    this._findModel.ensureFindMatches(), this._findModel.currentMatch < 0 && this._findModel.find({
      previous: !1
    });
    const e = this._findModel.getCurrentMatch(),
      t = e.cell;
    if (e.isModelMatch) {
      const n = e.match;
      this._progressBar.infinite().show(Awa);
      const r = this.replacePattern.buildReplaceString(n.matches, this._state.preserveCase);
      this._notebookEditor.getViewModel().replaceOne(t, n.range, r).then(() => {
        this._progressBar.stop();
      });
    } else console.error("Replace does not work for output match");
  }
  replaceAll() {
    if (!this._notebookEditor.hasModel()) return;
    this._progressBar.infinite().show(Awa);
    const e = this.replacePattern,
      t = this._findModel.findMatches,
      n = [];
    t.forEach(r => {
      r.contentMatches.forEach(s => {
        const o = s.matches;
        n.push(e.buildReplaceString(o, this._state.preserveCase));
      });
    }), this._notebookEditor.getViewModel().replaceAll(this._findModel.findMatches, n).then(() => {
      this._progressBar.stop();
    });
  }
  findFirst() {}
  onFocusTrackerFocus() {
    this._findWidgetFocused.set(!0), this._isFocused = !0;
  }
  onFocusTrackerBlur() {
    this._previousFocusElement = void 0, this._findWidgetFocused.reset(), this._isFocused = !1;
  }
  onReplaceInputFocusTrackerFocus() {}
  onReplaceInputFocusTrackerBlur() {}
  onFindInputFocusTrackerFocus() {}
  onFindInputFocusTrackerBlur() {}
  async show(e, t) {
    const n = this._state.searchString !== e;
    super.show(e, t), this._state.change({
      searchString: e ?? this._state.searchString,
      isRevealed: !0
    }, !1), typeof t?.matchIndex == "number" ? (this._findModel.findMatches.length || (await this._findModel.research()), this.findIndex(t.matchIndex)) : this._findInput.select(), !n && t?.searchStringSeededFrom && this._findModel.refreshCurrentMatch(t.searchStringSeededFrom), this._showTimeout === null && (this._hideTimeout !== null && (Ii(this.getDomNode()).clearTimeout(this._hideTimeout), this._hideTimeout = null, this._notebookEditor.removeClassName(ZYn)), this._notebookEditor.addClassName(vin), this._showTimeout = Ii(this.getDomNode()).setTimeout(() => {
      this._notebookEditor.removeClassName(vin), this._showTimeout = null;
    }, 200));
  }
  replace(e, t) {
    super.showWithReplace(e, t), this._state.change({
      searchString: e ?? "",
      replaceString: t ?? "",
      isRevealed: !0
    }, !1), this._replaceInput.select(), this._showTimeout === null && (this._hideTimeout !== null && (Ii(this.getDomNode()).clearTimeout(this._hideTimeout), this._hideTimeout = null, this._notebookEditor.removeClassName(ZYn)), this._notebookEditor.addClassName(vin), this._showTimeout = Ii(this.getDomNode()).setTimeout(() => {
      this._notebookEditor.removeClassName(vin), this._showTimeout = null;
    }, 200));
  }
  hide() {
    if (super.hide(), this._state.change({
      isRevealed: !1
    }, !1), this._findModel.clear(), this._notebookEditor.findStop(), this._progressBar.stop(), this._hideTimeout === null && (this._showTimeout !== null && (Ii(this.getDomNode()).clearTimeout(this._showTimeout), this._showTimeout = null, this._notebookEditor.removeClassName(vin)), this._notebookEditor.addClassName(ZYn), this._hideTimeout = Ii(this.getDomNode()).setTimeout(() => {
      this._notebookEditor.removeClassName(ZYn);
    }, 200)), this._previousFocusElement && this._previousFocusElement.offsetParent && (this._previousFocusElement.focus(), this._previousFocusElement = void 0), this._notebookEditor.hasModel()) for (let e = 0; e < this._notebookEditor.getLength(); e++) {
      const t = this._notebookEditor.cellAt(e);
      t.getEditState() === X_.Editing && t.editStateSource === "find" && t.updateEditState(X_.Preview, "closeFind");
    }
  }
  _updateMatchesCount() {
    if (!this._findModel || !this._findModel.findMatches) return;
    this._matchesCount.style.width = xwa + "px", this._matchesCount.title = "", this._matchesCount.firstChild?.remove();
    let e;
    if (this._state.matchesCount > 0) {
      let t = String(this._state.matchesCount);
      this._state.matchesCount >= rLe && (t += "+");
      const n = this._findModel.currentMatch < 0 ? "?" : String(this._findModel.currentMatch + 1);
      e = GO(NHi, n, t);
    } else e = nwt;
    this._matchesCount.appendChild(document.createTextNode(e)), Gy(this._getAriaLabel(e, this._state.currentMatch, this._state.searchString)), xwa = Math.max(xwa, this._matchesCount.clientWidth);
  }
  _getAriaLabel(e, t, n) {
    return e === nwt ? n === "" ? k(7932, null, e) : k(7933, null, e, n) : k(7934, null, e, n);
  }
  dispose() {
    this._notebookEditor?.removeClassName(vin), this._notebookEditor?.removeClassName(ZYn), this._findModel.dispose(), super.dispose();
  }
};
Rwa = re([C(1, Mv), C(2, Tn), C(3, qt), C(4, Jo), C(5, _a), C(6, wt)], Rwa), Kg(), dd(), $i(), Tj(JSe.id, JSe), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.hideFind",
      title: De(7913, "Hide Find in Notebook"),
      keybinding: {
        when: he.and(dv, pSa),
        primary: ve.Escape,
        weight: 200
      }
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = zv(t.activeEditorPane);
    if (!n) return;
    n.getContribution(JSe.id).hide(), n.focus();
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: "notebook.find",
      title: De(7914, "Find in Notebook"),
      keybinding: {
        when: he.and(dv, he.or(IT, C1m), mn.focus.toNegated()),
        primary: ve.KeyF | Me.CtrlCmd,
        weight: 200
      }
    });
  }
  async runWithContext(e, t) {
    const n = e.get(hn),
      i = zv(n.activeEditorPane);
    if (!i) return;
    i.getContribution(JSe.id).show(void 0, {
      findScope: {
        findScopeType: Pte.None
      }
    });
  }
});
function Ank(e, t) {
  if (t.uri.scheme === ft.vscodeNotebookCell) {
    const n = vm.parse(t.uri);
    if (n && xc(n.notebook, e)) return !0;
  }
  return !1;
}
function GIm(e, t) {
  if (t.seedSearchStringFromSelection === "single") {
    const n = BWt(e, t.seedSearchStringFromSelection, t.seedSearchStringFromNonEmptySelection);
    if (n) return {
      searchString: n,
      selection: e.getSelection()
    };
  } else if (t.seedSearchStringFromSelection === "multiple" && !t.updateSearchScope) {
    const n = BWt(e, t.seedSearchStringFromSelection);
    if (n) return {
      searchString: n,
      selection: e.getSelection()
    };
  }
}
RXs.addImplementation(100, (e, t, n) => {
  const i = e.get(hn),
    r = zv(i.activeEditorPane);
  if (!r || !t.hasModel()) return !1;
  if (!r.hasEditorFocus() && !r.hasWebviewFocus()) {
    const u = e.get(ic),
      h = u.getFocusedCodeEditor() || u.getActiveCodeEditor();
    if (!(r.hasModel() && h && h.hasModel() && Ank(r.textModel.uri, h.getModel()))) return !1;
  }
  const s = r.getContribution(JSe.id),
    o = GIm(t, {
      forceRevealReplace: !1,
      seedSearchStringFromSelection: t.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
      seedSearchStringFromNonEmptySelection: t.getOption(43).seedSearchStringFromSelection === "selection",
      seedSearchStringFromGlobalClipboard: t.getOption(43).globalFindClipboard,
      shouldFocus: 1,
      shouldAnimate: !0,
      updateSearchScope: !1,
      loop: t.getOption(43).loop
    });
  let a;
  const c = t.getModel().uri,
    l = vm.parse(c);
  if (o?.selection && l) {
    const u = r.getCellByHandle(l.handle);
    u && (a = {
      searchStringSeededFrom: {
        cell: u,
        range: o.selection
      }
    });
  }
  return s.show(o?.searchString, a), !0;
}), PXs.addImplementation(100, (e, t, n) => {
  const i = e.get(hn),
    r = zv(i.activeEditorPane);
  if (!r || !t.hasModel()) return !1;
  const s = r.getContribution(JSe.id),
    o = GIm(t, {
      forceRevealReplace: !1,
      seedSearchStringFromSelection: t.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
      seedSearchStringFromNonEmptySelection: t.getOption(43).seedSearchStringFromSelection === "selection",
      seedSearchStringFromGlobalClipboard: t.getOption(43).globalFindClipboard,
      shouldFocus: 1,
      shouldAnimate: !0,
      updateSearchScope: !1,
      loop: t.getOption(43).loop
    });
  return s ? (s.replace(o?.searchString), !0) : !1;
}), I(), ut(), Lr(), Hr(), we(), Cc(), wd(), TD(), Ih(), jl(), ni(), dn(), nt(), bp(), Kg(), $i(), dd(), Sn(), pr(), ms(), zw(), I(), we(), Ui(), ya(), rr(), TD(), Ih(), jl(), ut(), Sn(), nt(), Xn(), pr(), OC(), ms(), Kg(), dd(), $i(), I(), ut(), Ct(), Hr(), we(), lc(), JYc(), _Ye(), Cc(), KP(), d1(), ya(), vf(), gMe(), Acs(), vki(), nse(), VT(), Av(), jl(), bCi(), Hp(), ni(), Sn(), dn(), zP(), ms(), $i(), Kg();
var Rnk = "notebook.addFindMatchToSelection",
  Mnk = "notebook.selectAllFindMatches",
  jIm = (e => (e[e.Idle = 0] = "Idle", e[e.Selecting = 1] = "Selecting", e[e.Editing = 2] = "Editing", e))(jIm || {}),
  Ij = {
    IsNotebookMultiCursor: new Mt("isNotebookMultiSelect", !1),
    NotebookMultiSelectCursorState: new Mt("notebookMultiSelectCursorState", 0)
  },
  Eme = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.notebookEditor = e, this.contextKeyService = t, this.textModelService = n, this.languageConfigurationService = i, this.accessibilityService = r, this.configurationService = s, this.undoRedoService = o, this.word = "", this.trackedCells = [], this._onDidChangeAnchorCell = this._register(new be()), this.onDidChangeAnchorCell = this._onDidChangeAnchorCell.event, this.anchorDisposables = this._register(new We()), this.cursorsDisposables = this._register(new We()), this.cursorsControllers = new $c(), this.state = 0, this._nbIsMultiSelectSession = Ij.IsNotebookMultiCursor.bindTo(this.contextKeyService), this._nbMultiSelectState = Ij.NotebookMultiSelectCursorState.bindTo(this.contextKeyService), this.anchorCell = this.notebookEditor.activeCellAndCodeEditor, this._register(this.onDidChangeAnchorCell(async () => {
        await this.syncCursorsControllers(), this.syncAnchorListeners();
      }));
    }
    getState() {
      return this.state;
    }
    syncAnchorListeners() {
      if (this.anchorDisposables.clear(), !this.anchorCell) throw new Error("Anchor cell is undefined");
      this.anchorDisposables.add(this.anchorCell[1].onWillType(e => {
        const t = new QCe();
        this.trackedCells.forEach(n => {
          const i = this.cursorsControllers.get(n.cellViewModel.uri);
          i && n.cellViewModel.handle !== this.anchorCell?.[0].handle && i.type(t, e, "keyboard");
        });
      })), this.anchorDisposables.add(this.anchorCell[1].onDidType(() => {
        this.state = 2, this._nbMultiSelectState.set(2);
        const e = this.cursorsControllers.get(this.anchorCell[0].uri);
        if (!e) return;
        const t = this.notebookEditor.activeCodeEditor?.getSelections();
        t && (e.setSelections(new QCe(), "keyboard", t, 3), this.trackedCells.forEach(n => {
          const i = this.cursorsControllers.get(n.cellViewModel.uri);
          i && (n.initialSelection = i.getSelection(), n.matchSelections = []);
        }), this.updateLazyDecorations());
      })), this.anchorDisposables.add(this.anchorCell[1].onDidChangeCursorSelection(e => {
        if (e.source === "mouse") {
          this.resetToIdleState();
          return;
        }
        if (!e.oldSelections || e.reason === 0 || e.reason === 2) return;
        const t = {
            deltaStartCol: e.selection.startColumn - e.oldSelections[0].startColumn,
            deltaStartLine: e.selection.startLineNumber - e.oldSelections[0].startLineNumber,
            deltaEndCol: e.selection.endColumn - e.oldSelections[0].endColumn,
            deltaEndLine: e.selection.endLineNumber - e.oldSelections[0].endLineNumber
          },
          n = e.selection.getDirection();
        this.trackedCells.forEach(i => {
          const r = this.cursorsControllers.get(i.cellViewModel.uri);
          if (!r) return;
          const s = r.getSelections().map(o => {
            const a = o.startColumn + t.deltaStartCol,
              c = o.startLineNumber + t.deltaStartLine,
              l = o.endColumn + t.deltaEndCol,
              u = o.endLineNumber + t.deltaEndLine;
            return Ja.createWithDirection(c, a, u, l, n);
          });
          r.setSelections(new QCe(), e.source, s, 3);
        }), this.updateLazyDecorations();
      })), this.anchorDisposables.add(this.anchorCell[1].onWillTriggerEditorOperationEvent(e => {
        this.handleEditorOperationEvent(e);
      })), this.anchorDisposables.add(this.anchorCell[1].onDidBlurEditorWidget(() => {
        (this.state === 1 || this.state === 2) && this.resetToIdleState();
      }));
    }
    async syncCursorsControllers() {
      this.cursorsDisposables.clear(), await Promise.all(this.trackedCells.map(async e => {
        const t = await this.createCursorController(e);
        if (!t) return;
        this.cursorsControllers.set(e.cellViewModel.uri, t);
        const n = e.matchSelections;
        t.setSelections(new QCe(), void 0, n, 3);
      })), this.updateLazyDecorations();
    }
    async createCursorController(e) {
      const n = (await this.textModelService.createModelReference(e.cellViewModel.uri)).object.textEditorModel;
      if (!n) return;
      const i = this.constructCursorSimpleModel(e.cellViewModel),
        r = this.constructCoordinatesConverter(),
        s = e.editorConfig,
        o = this.cursorsDisposables.add(new Ics(n, i, r, new pYe(n.getLanguageId(), n.getOptions(), s, this.languageConfigurationService)));
      return o.setSelections(new QCe(), void 0, e.matchSelections, 3), o;
    }
    constructCoordinatesConverter() {
      return {
        convertViewPositionToModelPosition(e) {
          return e;
        },
        convertViewRangeToModelRange(e) {
          return e;
        },
        validateViewPosition(e, t) {
          return e;
        },
        validateViewRange(e, t) {
          return e;
        },
        convertModelPositionToViewPosition(e, t, n, i) {
          return e;
        },
        convertModelRangeToViewRange(e, t) {
          return e;
        },
        modelPositionIsVisible(e) {
          return !0;
        },
        getModelLineViewLineCount(e) {
          return 1;
        },
        getViewLineNumberOfModelPosition(e, t) {
          return e;
        }
      };
    }
    constructCursorSimpleModel(e) {
      return {
        getLineCount() {
          return e.textBuffer.getLineCount();
        },
        getLineContent(t) {
          return e.textBuffer.getLineContent(t);
        },
        getLineMinColumn(t) {
          return e.textBuffer.getLineMinColumn(t);
        },
        getLineMaxColumn(t) {
          return e.textBuffer.getLineMaxColumn(t);
        },
        getLineFirstNonWhitespaceColumn(t) {
          return e.textBuffer.getLineFirstNonWhitespaceColumn(t);
        },
        getLineLastNonWhitespaceColumn(t) {
          return e.textBuffer.getLineLastNonWhitespaceColumn(t);
        },
        normalizePosition(t, n) {
          return t;
        },
        getLineIndentColumn(t) {
          return pCi(e.textBuffer.getLineContent(t)) + 1;
        }
      };
    }
    async handleEditorOperationEvent(e) {
      this.trackedCells.forEach(t => {
        if (t.cellViewModel.handle === this.anchorCell?.[0].handle) return;
        const n = new QCe(),
          i = this.cursorsControllers.get(t.cellViewModel.uri);
        i && this.executeEditorOperation(i, n, e);
      });
    }
    executeEditorOperation(e, t, n) {
      switch (n.handlerId) {
        case "compositionStart":
          e.startComposition(t);
          break;
        case "compositionEnd":
          e.endComposition(t, n.source);
          break;
        case "replacePreviousChar":
          {
            const i = n.payload;
            e.compositionType(t, i.text || "", i.replaceCharCnt || 0, 0, 0, n.source);
            break;
          }
        case "compositionType":
          {
            const i = n.payload;
            e.compositionType(t, i.text || "", i.replacePrevCharCnt || 0, i.replaceNextCharCnt || 0, i.positionDelta || 0, n.source);
            break;
          }
        case "paste":
          {
            const i = n.payload;
            e.paste(t, i.text || "", i.pasteOnNewLine || !1, i.multicursorText || null, n.source);
            break;
          }
        case "cut":
          e.cut(t, n.source);
          break;
      }
    }
    updateViewModelSelections() {
      for (const e of this.trackedCells) {
        const t = this.cursorsControllers.get(e.cellViewModel.uri);
        if (!t) return;
        e.cellViewModel.setSelections(t.getSelections());
      }
    }
    updateFinalUndoRedo() {
      if (!this.anchorCell?.[1].getModel()) return;
      const t = new $c(),
        n = [];
      this.trackedCells.forEach(i => {
        if (!i.undoRedoHistory) return;
        n.push(i.cellViewModel.uri);
        const s = this.undoRedoService.getElements(i.cellViewModel.uri).past.slice(),
          o = i.undoRedoHistory.past.slice(),
          a = s.slice(o.length);
        a.length !== 0 && (t.set(i.cellViewModel.uri, a), this.undoRedoService.removeElements(i.cellViewModel.uri), o.forEach(c => {
          this.undoRedoService.pushElement(c);
        }));
      }), this.undoRedoService.pushElement({
        type: 1,
        resources: n,
        label: "Multi Cursor Edit",
        code: "multiCursorEdit",
        confirmBeforeUndo: !1,
        undo: async () => {
          t.forEach(async i => {
            i.reverse().forEach(async r => {
              await r.undo();
            });
          });
        },
        redo: async () => {
          t.forEach(async i => {
            i.forEach(async r => {
              await r.redo();
            });
          });
        }
      });
    }
    resetToIdleState() {
      this.state = 0, this._nbMultiSelectState.set(0), this._nbIsMultiSelectSession.set(!1), this.updateFinalUndoRedo(), this.trackedCells.forEach(e => {
        this.clearDecorations(e), e.cellViewModel.setSelections([e.initialSelection]);
      }), this.anchorDisposables.clear(), this.anchorCell = void 0, this.cursorsDisposables.clear(), this.cursorsControllers.clear(), this.trackedCells = [], this.startPosition = void 0, this.word = "";
    }
    async findAndTrackNextSelection(e) {
      if (this.state === 0) {
        const t = e.textModel;
        if (!t) return;
        const n = e.getSelections()[0],
          i = this.getWord(n, t);
        if (!i) return;
        this.word = i.word;
        const r = this.notebookEditor.getCellIndex(e);
        if (r === void 0) return;
        this.startPosition = {
          cellIndex: r,
          position: new Yn(n.startLineNumber, i.startColumn)
        };
        const s = new Ja(n.startLineNumber, i.startColumn, n.startLineNumber, i.endColumn);
        if (e.setSelections([s]), this.anchorCell = this.notebookEditor.activeCellAndCodeEditor, !this.anchorCell || this.anchorCell[0].handle !== e.handle) throw new Error("Active cell is not the same as the cell passed as context");
        if (!(this.anchorCell[1] instanceof Ow)) throw new Error("Active cell is not an instance of CodeEditorWidget");
        await this.updateTrackedCell(e, [s]), this._nbIsMultiSelectSession.set(!0), this.state = 1, this._nbMultiSelectState.set(1), this._onDidChangeAnchorCell.fire();
      } else if (this.state === 1) {
        const t = this.notebookEditor.textModel;
        if (!t) return;
        const n = this.notebookEditor.getCellIndex(e);
        if (n === void 0 || !this.startPosition) return;
        const i = t.findNextMatch(this.word, {
          cellIndex: n,
          position: e.getSelections()[e.getSelections().length - 1].getEndPosition()
        }, !1, !0, vYe, this.startPosition);
        if (!i) return;
        const r = this.notebookEditor.getCellByHandle(i.cell.handle);
        if (!r) return;
        if (i.cell.handle === e.handle) {
          const s = [...e.getSelections(), Ja.fromRange(i.match.range, 0)],
            o = await this.updateTrackedCell(e, s);
          r.setSelections(o.matchSelections);
        } else if (i.cell.handle !== e.handle) {
          await this.notebookEditor.revealRangeInViewAsync(r, i.match.range), await this.notebookEditor.focusNotebookCell(r, "editor");
          const s = await this.updateTrackedCell(r, [Ja.fromRange(i.match.range, 0)]);
          if (r.setSelections(s.matchSelections), this.anchorCell = this.notebookEditor.activeCellAndCodeEditor, !this.anchorCell || !(this.anchorCell[1] instanceof Ow)) throw new Error("Active cell is not an instance of CodeEditorWidget");
          this._onDidChangeAnchorCell.fire(), this.initializeMultiSelectDecorations(this.trackedCells.find(o => o.cellViewModel.handle === e.handle));
        }
      }
    }
    async selectAllMatches(e, t) {
      const n = this.notebookEditor.textModel;
      n && (t ? await this.handleFindWidgetSelectAllMatches(t) : await this.handleCellEditorSelectAllMatches(n, e), await this.syncCursorsControllers(), this.syncAnchorListeners(), this.updateLazyDecorations());
    }
    async handleFindWidgetSelectAllMatches(e) {
      if (this.state === 0 && e.length) {
        await this.notebookEditor.focusNotebookCell(e[0].cell, "editor"), this.anchorCell = this.notebookEditor.activeCellAndCodeEditor, this.trackedCells = [];
        for (const t of e) this.updateTrackedCell(t.cell, t.contentMatches.map(n => Ja.fromRange(n.range, 0))), this.anchorCell && t.cell.handle === this.anchorCell[0].handle && t.cell.setSelections(t.contentMatches.map(n => Ja.fromRange(n.range, 0)));
        this._nbIsMultiSelectSession.set(!0), this.state = 1, this._nbMultiSelectState.set(1);
      }
    }
    async handleCellEditorSelectAllMatches(e, t) {
      if (this.state === 0) {
        const n = t.textModel;
        if (!n) return;
        const i = t.getSelections()[0],
          r = this.getWord(i, n);
        if (!r) return;
        this.word = r.word;
        const s = this.notebookEditor.getCellIndex(t);
        if (s === void 0) return;
        if (this.startPosition = {
          cellIndex: s,
          position: new Yn(i.startLineNumber, r.startColumn)
        }, this.anchorCell = this.notebookEditor.activeCellAndCodeEditor, !this.anchorCell || this.anchorCell[0].handle !== t.handle) throw new Error("Active cell is not the same as the cell passed as context");
        if (!(this.anchorCell[1] instanceof Ow)) throw new Error("Active cell is not an instance of CodeEditorWidget");
        const o = e.findMatches(this.word, !1, !0, vYe);
        this.trackedCells = [];
        for (const a of o) if (await this.updateTrackedCell(a.cell, a.matches.map(c => Ja.fromRange(c.range, 0))), a.cell.handle === t.handle) {
          const c = this.notebookEditor.getCellByHandle(a.cell.handle);
          c && c.setSelections(a.matches.map(l => Ja.fromRange(l.range, 0)));
        }
        this._nbIsMultiSelectSession.set(!0), this.state = 1, this._nbMultiSelectState.set(1);
      } else if (this.state === 1) {
        const n = e.findMatches(this.word, !1, !0, vYe);
        for (const i of n) await this.updateTrackedCell(i.cell, i.matches.map(r => Ja.fromRange(r.range, 0)));
      }
    }
    async updateTrackedCell(e, t) {
      const n = e instanceof Zya ? this.notebookEditor.getCellByHandle(e.handle) : e;
      if (!n) throw new Error("Cell not found");
      let i = this.trackedCells.find(r => r.cellViewModel.handle === n.handle);
      if (i) this.clearDecorations(i), i.matchSelections = t;else {
        const r = n.getSelections()[0];
        (await n.resolveTextModel()).pushStackElement();
        const o = this.constructCellEditorOptions(n),
          a = o.getRawOptions(),
          c = {
            cursorStyle: Gos(a.cursorStyle),
            cursorBlinking: Qjc(a.cursorBlinking),
            cursorSmoothCaretAnimation: a.cursorSmoothCaretAnimation
          };
        i = {
          cellViewModel: n,
          initialSelection: r,
          matchSelections: t,
          editorConfig: o,
          cursorConfig: c,
          decorationIds: [],
          undoRedoHistory: this.undoRedoService.getElements(n.uri)
        }, this.trackedCells.push(i);
      }
      return i;
    }
    async deleteLeft() {
      this.trackedCells.forEach(e => {
        const t = this.cursorsControllers.get(e.cellViewModel.uri);
        if (!t) return;
        const [, n] = $gt.deleteLeft(t.getPrevEditOperationType(), t.context.cursorConfig, t.context.model, t.getSelections(), t.getAutoClosedCharacters()),
          i = Xyn.executeCommands(t.context.model, t.getSelections(), n);
        i && t.setSelections(new QCe(), void 0, i, 3);
      }), this.updateLazyDecorations();
    }
    async deleteRight() {
      this.trackedCells.forEach(e => {
        const t = this.cursorsControllers.get(e.cellViewModel.uri);
        if (!t) return;
        const [, n] = $gt.deleteRight(t.getPrevEditOperationType(), t.context.cursorConfig, t.context.model, t.getSelections());
        if (e.cellViewModel.handle !== this.anchorCell?.[0].handle) {
          const i = Xyn.executeCommands(t.context.model, t.getSelections(), n);
          if (!i) return;
          t.setSelections(new QCe(), void 0, i, 3);
        } else t.setSelections(new QCe(), void 0, e.cellViewModel.getSelections(), 3);
      }), this.updateLazyDecorations();
    }
    async undo() {
      const e = [];
      for (const t of this.trackedCells) {
        const n = await t.cellViewModel.resolveTextModel();
        n && e.push(n);
      }
      await Promise.all(e.map(t => t.undo())), this.updateViewModelSelections(), this.updateLazyDecorations();
    }
    async redo() {
      const e = [];
      for (const t of this.trackedCells) {
        const n = await t.cellViewModel.resolveTextModel();
        n && e.push(n);
      }
      await Promise.all(e.map(t => t.redo())), this.updateViewModelSelections(), this.updateLazyDecorations();
    }
    constructCellEditorOptions(e) {
      const t = new vYn(this.notebookEditor.getBaseCellEditorOptions(e.language), this.notebookEditor.notebookOptions, this.configurationService),
        n = t.getUpdatedValue(e.internalMetadata, e.uri);
      return t.dispose(), new Jyn(!1, Le.EditorContent, n, null, this.accessibilityService);
    }
    initializeMultiSelectDecorations(e) {
      if (!e) return;
      const t = [];
      e.matchSelections.forEach(n => {
        t.push({
          range: Ja.fromPositions(n.getEndPosition()),
          options: {
            description: "",
            className: this.getClassName(e.cursorConfig, !0)
          }
        });
      }), e.decorationIds = e.cellViewModel.deltaModelDecorations(e.decorationIds, t);
    }
    updateLazyDecorations() {
      this.trackedCells.forEach(e => {
        if (e.cellViewModel.handle === this.anchorCell?.[0].handle) return;
        const t = this.cursorsControllers.get(e.cellViewModel.uri);
        if (!t) return;
        const n = t.getSelections(),
          i = [];
        n?.map(r => {
          r.isEmpty() || i.push({
            range: r,
            options: {
              description: "",
              className: this.getClassName(e.cursorConfig, !1)
            }
          }), i.push({
            range: Ja.fromPositions(r.getPosition()),
            options: {
              description: "",
              zIndex: 1e4,
              className: this.getClassName(e.cursorConfig, !0)
            }
          });
        }), e.decorationIds = e.cellViewModel.deltaModelDecorations(e.decorationIds, i);
      });
    }
    clearDecorations(e) {
      e.decorationIds = e.cellViewModel.deltaModelDecorations(e.decorationIds, []);
    }
    getWord(e, t) {
      const n = e.startLineNumber,
        i = e.startColumn;
      return t.isDisposed() ? null : t.getWordAtPosition({
        lineNumber: n,
        column: i
      });
    }
    getClassName(e, t) {
      let n = t ? ".nb-multicursor-cursor" : ".nb-multicursor-selection";
      if (t) {
        switch (e.cursorStyle) {
          case x6.Line:
            break;
          case x6.Block:
            n += ".nb-cursor-block-style";
            break;
          case x6.Underline:
            n += ".nb-cursor-underline-style";
            break;
          case x6.LineThin:
            n += ".nb-cursor-line-thin-style";
            break;
          case x6.BlockOutline:
            n += ".nb-cursor-block-outline-style";
            break;
          case x6.UnderlineThin:
            n += ".nb-cursor-underline-thin-style";
            break;
          default:
            break;
        }
        switch (e.cursorBlinking) {
          case 1:
            n += ".nb-blink";
            break;
          case 2:
            n += ".nb-smooth";
            break;
          case 3:
            n += ".nb-phase";
            break;
          case 4:
            n += ".nb-expand";
            break;
          case 5:
            n += ".nb-solid";
            break;
          default:
            n += ".nb-solid";
            break;
        }
        (e.cursorSmoothCaretAnimation === "on" || e.cursorSmoothCaretAnimation === "explicit") && (n += ".nb-smooth-caret-animation");
      }
      return n;
    }
    dispose() {
      super.dispose(), this.anchorDisposables.dispose(), this.cursorsDisposables.dispose(), this.trackedCells.forEach(e => {
        this.clearDecorations(e);
      }), this.trackedCells = [];
    }
  };
Eme.id = "notebook.multiCursorController", Eme = re([C(1, Tn), C(2, wc), C(3, bC), C(4, Cm), C(5, qt), C(6, qP)], Eme);
var Dnk = class extends Y4 {
    constructor() {
      super({
        id: Mnk,
        title: k(7940, null),
        precondition: he.and(he.equals("config.notebook.multiCursor.enabled", !0)),
        keybinding: {
          when: he.or(he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, sct), he.and(he.equals("config.notebook.multiCursor.enabled", !0), pSa)),
          primary: Me.CtrlCmd | Me.Shift | ve.KeyL,
          weight: 200
        }
      });
    }
    async runWithContext(e, t) {
      const n = e.get(hn),
        i = zv(n.activeEditorPane);
      if (!i || !t.cell) return;
      const r = i.getContribution(Eme.id),
        s = i.getContribution(JSe.id);
      if (s.widget.isFocused) {
        const o = s.widget.findModel;
        r.selectAllMatches(t.cell, o.findMatches);
      } else r.selectAllMatches(t.cell);
    }
  },
  Pnk = class extends Y4 {
    constructor() {
      super({
        id: Rnk,
        title: k(7941, null),
        precondition: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, sct),
        keybinding: {
          when: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, sct),
          primary: Me.CtrlCmd | ve.KeyD,
          weight: 200
        }
      });
    }
    async runWithContext(e, t) {
      const n = e.get(hn),
        i = zv(n.activeEditorPane);
      if (!i || !t.cell) return;
      i.getContribution(Eme.id).findAndTrackNextSelection(t.cell);
    }
  },
  Lnk = class extends Y4 {
    constructor() {
      super({
        id: "noteMultiCursor.exit",
        title: k(7942, null),
        precondition: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor),
        keybinding: {
          when: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor),
          primary: ve.Escape,
          weight: 200
        }
      });
    }
    async runWithContext(e, t) {
      const n = e.get(hn),
        i = zv(n.activeEditorPane);
      if (!i) return;
      i.getContribution(Eme.id).resetToIdleState();
    }
  },
  Nnk = class extends Y4 {
    constructor() {
      super({
        id: "noteMultiCursor.deleteLeft",
        title: k(7943, null),
        precondition: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor, he.or(Ij.NotebookMultiSelectCursorState.isEqualTo(1), Ij.NotebookMultiSelectCursorState.isEqualTo(2))),
        keybinding: {
          when: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor, he.or(Ij.NotebookMultiSelectCursorState.isEqualTo(1), Ij.NotebookMultiSelectCursorState.isEqualTo(2))),
          primary: ve.Backspace,
          weight: 200
        }
      });
    }
    async runWithContext(e, t) {
      const n = e.get(hn),
        i = zv(n.activeEditorPane);
      if (!i) return;
      i.getContribution(Eme.id).deleteLeft();
    }
  },
  Onk = class extends Y4 {
    constructor() {
      super({
        id: "noteMultiCursor.deleteRight",
        title: k(7944, null),
        precondition: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor, he.or(Ij.NotebookMultiSelectCursorState.isEqualTo(1), Ij.NotebookMultiSelectCursorState.isEqualTo(2))),
        keybinding: {
          when: he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor, he.or(Ij.NotebookMultiSelectCursorState.isEqualTo(1), Ij.NotebookMultiSelectCursorState.isEqualTo(2))),
          primary: ve.Delete,
          weight: 200
        }
      });
    }
    async runWithContext(e, t) {
      const n = e.get(hn),
        i = zv(n.activeEditorPane);
      if (!i) return;
      const r = i.activeCodeEditor;
      if (!r) return;
      SMe.DeleteRight.runEditorCommand(e, r, null), i.getContribution(Eme.id).deleteRight();
    }
  },
  QYn = class extends Ee {
    constructor(e, t) {
      if (super(), this._editorService = e, this.configurationService = t, !this.configurationService.getValue("notebook.multiCursor.enabled")) return;
      const n = 10005;
      this._register(T9e.addImplementation(n, "notebook-multicursor-undo-redo", () => {
        const i = zv(this._editorService.activeEditorPane);
        return !i || !i.hasModel() ? !1 : i.getContribution(Eme.id).undo();
      }, he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor))), this._register(E9e.addImplementation(n, "notebook-multicursor-undo-redo", () => {
        const i = zv(this._editorService.activeEditorPane);
        return !i || !i.hasModel() ? !1 : i.getContribution(Eme.id).redo();
      }, he.and(he.equals("config.notebook.multiCursor.enabled", !0), IT, Ij.IsNotebookMultiCursor)));
    }
  };
QYn.ID = "workbench.contrib.notebook.multiCursorUndoRedo", QYn = re([C(0, hn), C(1, qt)], QYn), Tj(Eme.id, Eme), ls(QYn.ID, QYn, ds.BlockRestore), Ye(Dnk), Ye(Pnk), Ye(Lnk), Ye(Nnk), Ye(Onk), ao();