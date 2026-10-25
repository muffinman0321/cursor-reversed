var gEm = class Stg extends Ee {
    constructor(t, n, i, r, s) {
      super(), this.element = t, this.foldingIcon = n, this.header = i, this.entry = r, this.notebookEditor = s, this._register(Yt(this.header, On.CLICK || sv.Tap, () => {
        this.focusCell();
      })), this._register(Yt(this.foldingIcon.domNode, On.CLICK || sv.Tap, () => {
        if (this.entry.cell.cellKind === eu.Markup) {
          const o = this.entry.cell.foldingState;
          this.toggleFoldRange(o);
        }
      }));
    }
    toggleFoldRange(t) {
      const n = this.notebookEditor.getContribution(cFe.id),
        i = this.entry.index,
        r = this.entry.level,
        s = t === 2 ? 1 : 2;
      n.setFoldingStateDown(i, s, r), this.focusCell();
    }
    focusCell() {
      this.notebookEditor.focusNotebookCell(this.entry.cell, "container");
      const t = this.notebookEditor.getAbsoluteTopOfElement(this.entry.cell),
        n = Stg.getParentCount(this.entry);
      this.notebookEditor.setScrollTop(t - (n + 1.1) * 22);
    }
    static getParentCount(t) {
      let n = 0;
      for (; t.parent;) n++, t = t.parent;
      return n;
    }
  },
  KJS = class {
    constructor(e, t) {
      this.isCollapsed = e, this.dimension = t, this.domNode = document.createElement("div"), this.domNode.style.width = `${t}px`, this.domNode.style.height = `${t}px`, this.domNode.className = Ft.asClassName(e ? hHn : dHn);
    }
    setVisible(e) {
      this.domNode.style.cursor = e ? "pointer" : "default", this.domNode.style.opacity = e ? "1" : "0";
    }
  },
  BQ = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.domNode = e, this.notebookEditor = t, this.notebookCellList = n, this.layoutFn = i, this._contextMenuService = r, this.instantiationService = s, this._disposables = new We(), this.currentStickyLines = new Map(), this._onDidChangeNotebookStickyScroll = this._register(new be()), this.onDidChangeNotebookStickyScroll = this._onDidChangeNotebookStickyScroll.event, this._layoutDisposableStore = this._register(new We()), this.notebookEditor.notebookOptions.getDisplayOptions().stickyScrollEnabled && this.init().catch(console.error), this._register(this.notebookEditor.notebookOptions.onDidChangeOptions(o => {
        (o.stickyScrollEnabled || o.stickyScrollMode) && this.updateConfig(o);
      })), this._register(Yt(this.domNode, On.CONTEXT_MENU, async o => {
        this.onContextMenu(o);
      })), this._register(Yt(this.domNode, On.WHEEL, o => {
        this.notebookCellList.triggerScrollFromMouseWheelEvent(o);
      }));
    }
    getDomNode() {
      return this.domNode;
    }
    getCurrentStickyHeight() {
      let e = 0;
      return this.currentStickyLines.forEach(t => {
        t.rendered && (e += 22);
      }), e;
    }
    setCurrentStickyLines(e) {
      this.currentStickyLines = e;
    }
    compareStickyLineMaps(e, t) {
      if (e.size !== t.size) return !1;
      for (const [n, i] of e) {
        const r = t.get(n);
        if (!r || i.rendered !== r.rendered) return !1;
      }
      return !0;
    }
    onContextMenu(e) {
      const t = new sb(Ii(this.domNode), e),
        n = t.target.parentElement,
        i = Array.from(this.currentStickyLines.values()).find(s => s.line.element.contains(n))?.line.entry;
      if (!i) return;
      const r = {
        outlineEntry: i,
        notebookEditor: this.notebookEditor
      };
      this._contextMenuService.showContextMenu({
        menuId: Le.NotebookStickyScrollContext,
        getAnchor: () => t,
        menuActionOptions: {
          shouldForwardArgs: !0,
          arg: r
        }
      });
    }
    updateConfig(e) {
      e.stickyScrollEnabled ? this.notebookEditor.notebookOptions.getDisplayOptions().stickyScrollEnabled ? this.init().catch(console.error) : (this._disposables.clear(), this.notebookCellOutlineReference?.dispose(), this.disposeCurrentStickyLines(), Hd(this.domNode), this.updateDisplay()) : e.stickyScrollMode && this.notebookEditor.notebookOptions.getDisplayOptions().stickyScrollEnabled && this.notebookCellOutlineReference?.object && this.updateContent(LYn(this.notebookEditor, this.notebookCellList, this.notebookCellOutlineReference?.object?.entries, this.getCurrentStickyHeight()));
    }
    async init() {
      const {
        object: e
      } = this.notebookCellOutlineReference = this.instantiationService.invokeFunction(n => n.get(Ska).getOrCreate(this.notebookEditor));
      this._register(this.notebookCellOutlineReference), await e.computeFullSymbols(ur.None);
      const t = LYn(this.notebookEditor, this.notebookCellList, e.entries, this.getCurrentStickyHeight());
      this.updateContent(t), this._disposables.add(e.onDidChange(() => {
        const n = LYn(this.notebookEditor, this.notebookCellList, e.entries, this.getCurrentStickyHeight());
        this.compareStickyLineMaps(n, this.currentStickyLines) ? this.disposeStickyLineMap(n) : this.updateContent(n);
      })), this._disposables.add(this.notebookEditor.onDidAttachViewModel(async () => {
        await e.computeFullSymbols(ur.None);
        const n = LYn(this.notebookEditor, this.notebookCellList, e.entries, this.getCurrentStickyHeight());
        this.updateContent(n);
      })), this._disposables.add(this.notebookEditor.onDidScroll(() => {
        const n = new bg(100);
        n.trigger(() => {
          n.dispose();
          const i = LYn(this.notebookEditor, this.notebookCellList, e.entries, this.getCurrentStickyHeight());
          this.compareStickyLineMaps(i, this.currentStickyLines) ? this.disposeStickyLineMap(i) : this.updateContent(i);
        });
      }));
    }
    disposeStickyLineMap(e) {
      e.forEach(t => {
        t.line && t.line.dispose();
      });
    }
    static getVisibleOutlineEntry(e, t) {
      let n = 0,
        i = t.length - 1;
      for (; n <= i;) {
        const r = Math.floor((n + i) / 2);
        if (t[r].index === e) {
          const s = t[r],
            o = [];
          return s.asFlatList(o), o.find(a => a.index === e);
        } else t[r].index < e ? n = r + 1 : i = r - 1;
      }
      if (i >= 0) {
        const r = t[i],
          s = [];
        return r.asFlatList(s), s.find(o => o.index === e);
      }
    }
    updateContent(e) {
      Hd(this.domNode), this.disposeCurrentStickyLines(), this.renderStickyLines(e, this.domNode);
      const t = this.getCurrentStickyHeight();
      this.setCurrentStickyLines(e);
      const n = this.getCurrentStickyHeight() - t;
      if (n !== 0) {
        this._onDidChangeNotebookStickyScroll.fire(n);
        const i = this._layoutDisposableStore.add(E_(Ii(this.getDomNode()), () => {
          this.layoutFn(n), this.updateDisplay(), this._layoutDisposableStore.delete(i);
        }));
      } else this.updateDisplay();
    }
    updateDisplay() {
      this.getCurrentStickyHeight() > 0 ? this.domNode.style.display = "block" : this.domNode.style.display = "none";
    }
    static computeStickyHeight(e) {
      let t = 0;
      for (e.cell.cellKind === eu.Markup && e.level < 7 && (t += 22); e.parent;) t += 22, e = e.parent;
      return t;
    }
    static checkCollapsedStickyLines(e, t, n) {
      let i = e;
      const r = new Map(),
        s = [];
      for (; i;) {
        if (i.level >= 7) {
          i = i.parent;
          continue;
        }
        const o = BQ.createStickyElement(i, n);
        r.set(i, {
          line: o,
          rendered: !1
        }), s.unshift(o), i = i.parent;
      }
      for (let o = 0; o < s.length && !(o >= t); o++) r.set(s[o].entry, {
        line: s[o],
        rendered: !0
      });
      return r;
    }
    renderStickyLines(e, t) {
      const n = Array.from(e.entries()).reverse();
      for (const [, i] of n) i.rendered && t.append(i.line.element);
    }
    static createStickyElement(e, t) {
      const n = document.createElement("div");
      n.classList.add("notebook-sticky-scroll-element"), t.notebookOptions.getLayoutConfiguration().stickyScrollMode === "indented" && (n.style.paddingLeft = gEm.getParentCount(e) * 10 + "px");
      let r = !1;
      e.cell.cellKind === eu.Markup && (r = e.cell.foldingState === 2);
      const s = new KJS(r, 16);
      s.domNode.classList.add("notebook-sticky-scroll-folding-icon"), s.setVisible(!0);
      const o = document.createElement("div");
      return o.classList.add("notebook-sticky-scroll-header"), o.innerText = e.label, n.append(s.domNode, o), new gEm(n, s, o, e, t);
    }
    disposeCurrentStickyLines() {
      this.currentStickyLines.forEach(e => {
        e.line.dispose();
      });
    }
    dispose() {
      this._disposables.dispose(), this.disposeCurrentStickyLines(), this.notebookCellOutlineReference?.dispose(), super.dispose();
    }
  };
BQ = re([C(4, Jo), C(5, wt)], BQ);
function LYn(e, t, n, i) {
  const r = e.scrollTop - i,
    s = e.visibleRanges[0];
  if (!s) return new Map();
  if (s.start === 0) {
    const p = e.cellAt(0),
      g = BQ.getVisibleOutlineEntry(0, n);
    if (p && g && p.cellKind === eu.Markup && g.level < 7 && e.scrollTop > 22) return BQ.checkCollapsedStickyLines(g, 100, e);
  }
  let o, a;
  const c = s.start - 1;
  for (let p = c; p < s.end; p++) {
    if (o = e.cellAt(p), !o) return new Map();
    if (a = BQ.getVisibleOutlineEntry(p, n), !a) continue;
    const g = e.cellAt(p + 1);
    if (!g) {
      const v = e.getLayoutInfo().scrollHeight,
        b = Math.floor(v / 22);
      return BQ.checkCollapsedStickyLines(a, b, e);
    }
    const f = BQ.getVisibleOutlineEntry(p + 1, n);
    if (f && g.cellKind === eu.Markup && f.level < 7) {
      const v = t.getCellViewScrollTop(g),
        b = BQ.computeStickyHeight(a),
        y = BQ.computeStickyHeight(f);
      if (r + b < v) {
        const w = Math.floor((v - r) / 22);
        return BQ.checkCollapsedStickyLines(a, w, e);
      } else {
        if (y >= b) return BQ.checkCollapsedStickyLines(f, 100, e);
        if (y < b) {
          const w = v - r;
          if (w >= y) {
            const E = Math.floor(w / 22);
            return BQ.checkCollapsedStickyLines(a, E, e);
          } else return BQ.checkCollapsedStickyLines(f, 100, e);
        }
      }
    }
  }
  const l = e.getLayoutInfo().scrollHeight,
    u = Math.floor((l - r) / 22);
  return BQ.checkCollapsedStickyLines(a, u, e);
}
yee(), I(), Jt(), Cc(), ut(), ni(), dn(), $i();
var YJS = 100;
function Wnn(e, t) {
  e?.addImplementation(YJS, "webview", n => {
    const r = n.get(Hae).activeWebview;
    if (r?.isFocused) return t(r), !0;
    if (mS()?.classList.contains("action-menu-item")) {
      const s = n.get(hn);
      if (s.activeEditor instanceof VF) return t(s.activeEditor.webview), !0;
    }
    return !1;
  });
}
Wnn(T9e, e => e.undo()), Wnn(E9e, e => e.redo()), Wnn(Krs, e => e.selectAll()), Wnn(Vst, e => e.copy()), Wnn(z2e, e => e.paste()), Wnn(jst, e => e.cut());
var WTr = "preventDefaultContextMenuItems";
jst && Fn.appendMenuItem(Le.WebviewContext, {
  command: {
    id: jst.id,
    title: k(11595, null)
  },
  group: "5_cutcopypaste",
  order: 1,
  when: he.not(WTr)
}), Vst && Fn.appendMenuItem(Le.WebviewContext, {
  command: {
    id: Vst.id,
    title: k(11596, null)
  },
  group: "5_cutcopypaste",
  order: 2,
  when: he.not(WTr)
}), z2e && Fn.appendMenuItem(Le.WebviewContext, {
  command: {
    id: z2e.id,
    title: k(11597, null)
  },
  group: "5_cutcopypaste",
  order: 3,
  when: he.not(WTr)
}), I(), Ct(), we(), Ya(), ut(), Sn(), ao(), dd(), Hp(), gS();
var wka = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.viewModel = e, this.isReplHistory = t, this.notebookExecutionStateService = n, this.keybindingService = i, this.configurationService = r, this.accessibilityService = s, this._onDidAriaLabelChange = this._register(new be()), this.onDidAriaLabelChange = this._onDidAriaLabelChange.event, this._register(It.debounce(this.notebookExecutionStateService.onDidChangeExecution, (o, a) => this.mergeEvents(o, a), 100)(o => {
      if (!o.length) return;
      const a = this.viewModel();
      if (a) {
        for (const l of o) {
          const u = a.getCellByHandle(l.cellHandle);
          u && this._onDidAriaLabelChange.fire(u);
        }
        const c = o[o.length - 1];
        if (this.shouldReadCellOutputs(c.state)) {
          const l = a.getCellByHandle(c.cellHandle);
          if (l && l.outputsViewModels.length) {
            const u = MSa(a.notebookDocument, l, !0);
            Gy(u);
          }
        }
      }
    }, this));
  }
  shouldReadCellOutputs(e) {
    return e === void 0 && this.isReplHistory && this.accessibilityService.isScreenReaderOptimized() && this.configurationService.getValue("accessibility.replEditor.readLastExecutionOutput");
  }
  get verbositySettingId() {
    return this.isReplHistory ? "accessibility.verbosity.replEditor" : "accessibility.verbosity.notebook";
  }
  getAriaLabel(e) {
    const t = It.filter(this.onDidAriaLabelChange, n => n === e);
    return Yp(this, t, () => {
      const n = this.viewModel();
      return n && n.getCellIndex(e) >= 0 ? this.getLabel(e) : "";
    });
  }
  createItemLabel(e, t) {
    return this.isReplHistory ? `cell${e}` : `${t === eu.Markup ? "markdown" : "code"} cell${e}`;
  }
  getLabel(e) {
    const t = this.notebookExecutionStateService.getCellExecution(e.uri)?.state,
      n = t === R1.Executing ? ", executing" : t === R1.Pending ? ", pending" : "";
    return this.createItemLabel(n, e.cellKind);
  }
  get widgetAriaLabelName() {
    return this.isReplHistory ? k(8224, null) : k(8225, null);
  }
  getWidgetAriaLabel() {
    const e = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getLabel();
    return this.configurationService.getValue(this.verbositySettingId) ? e ? k(8226, null, this.widgetAriaLabelName, e) : k(8227, null, this.widgetAriaLabelName) : this.widgetAriaLabelName;
  }
  mergeEvents(e, t) {
    const n = this.viewModel(),
      i = e || [];
    if (n && t.type === Wz.cell && t.affectsNotebook(n.uri)) {
      const r = i.findIndex(s => s.cellHandle === t.cellHandle);
      r >= 0 && i.splice(r, 1), i.push({
        cellHandle: t.cellHandle,
        state: t.changed?.state
      });
    }
    return i;
  }
};
wka = re([C(2, ET), C(3, Yr), C(4, qt), C(5, Cm)], wka), I(), Jt(), we(), qn();
var XJS = class extends Ee {
  constructor(e, t) {
    super(), this._notebookEditor = e, this._listViewScrollablement = t, this._register(Yt(this._listViewScrollablement, On.MOUSE_WHEEL, n => {
      let i = n.deltaX,
        r = n.deltaY,
        s = n.wheelDeltaX,
        o = n.wheelDeltaY;
      const a = n.wheelDelta;
      if (!Di && n.shiftKey && !i && (i = r, r = 0, s = o, o = 0), i === 0) return;
      const l = this._notebookEditor.codeEditors.find(p => {
        const g = p[1].getLayoutInfo();
        if (g.contentWidth === g.width) return !1;
        const f = p[1].getDomNode();
        return !!(f && f.contains(n.target));
      });
      if (!l) return;
      const u = Ii(n),
        h = {
          deltaMode: n.deltaMode,
          deltaX: i,
          deltaY: 0,
          deltaZ: 0,
          wheelDelta: a && xFt ? a / u.devicePixelRatio : a,
          wheelDeltaX: s && xFt ? s / u.devicePixelRatio : s,
          wheelDeltaY: 0,
          detail: n.detail,
          shiftKey: n.shiftKey,
          type: n.type,
          defaultPrevented: !1,
          preventDefault: () => {},
          stopPropagation: () => {}
        };
      l[1].delegateScrollFromMouseWheelEvent(h);
    }));
  }
};
I(), Jt(), gn(), we(), KP(), wd(), jl(), Sn(), dn(), nt(), XC(), Kg();
var Cka = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.notebookEditor = e, this.contextKeyServiceProvider = t, this.textModelService = n, this._configurationService = i, this._instantiationService = r, this._editorDisposable = this._register(new on()), this._isInitialized = !1, this._isDisposed = !1, this._focusedEditorDOM = this.notebookEditor.getDomNode().appendChild(ze(".cell-editor-part-cache")), this._focusedEditorDOM.style.position = "absolute", this._focusedEditorDOM.style.top = "-50000px", this._focusedEditorDOM.style.width = "1px", this._focusedEditorDOM.style.height = "1px";
  }
  _initializeEditor(e) {
    this._editorContextKeyService = this._register(this.contextKeyServiceProvider(this._focusedEditorDOM));
    const t = BCe(this._focusedEditorDOM, ze(".cell-editor-container")),
      n = this._register(this._instantiationService.createChild(new wy([Tn, this._editorContextKeyService])));
    mn.inCompositeEditor.bindTo(this._editorContextKeyService).set(!0);
    const i = new vYn(this.notebookEditor.getBaseCellEditorOptions(e.language), this.notebookEditor.notebookOptions, this._configurationService);
    this._editor = this._register(n.createInstance(Ow, t, {
      ...i.getDefaultValue(),
      dimension: {
        width: 0,
        height: 0
      },
      scrollbar: {
        vertical: "hidden",
        horizontal: "auto",
        handleMouseWheel: !1,
        useShadows: !1
      }
    }, {
      contributions: this.notebookEditor.creationOptions.cellEditorContributions
    })), i.dispose(), this._isInitialized = !0;
  }
  preserveFocusedEditor(e) {
    this._isInitialized || this._initializeEditor(e), this._editorDisposable.clear(), this._focusEditorCancellablePromise?.cancel(), this._focusEditorCancellablePromise = Vb(async t => {
      const n = await this.textModelService.createModelReference(e.uri);
      if (this._isDisposed || t.isCancellationRequested) {
        n.dispose();
        return;
      }
      const i = new We();
      i.add(n), this._editor.setModel(n.object.textEditorModel), this._editor.setSelections(e.getSelections()), this._editor.focus();
      const r = () => {
        const s = this._editor.getSelections();
        s && e.setSelections(s), this.notebookEditor.revealInView(e), this._editor.setModel(null), n.dispose();
      };
      i.add(this._editor.onDidChangeModelContent(s => {
        r();
      })), i.add(this._editor.onDidChangeCursorSelection(s => {
        (s.source === "keyboard" || s.source === "mouse") && r();
      })), i.add(this.notebookEditor.onDidChangeActiveEditor(() => {
        const s = this.notebookEditor.getActiveCell();
        (s !== e || s.focusMode !== Qw.Editor) && (this._editorDisposable.clear(), this._editor.setModel(null), n.dispose());
      })), this._editorDisposable.value = i;
    });
  }
  dispose() {
    this._isDisposed = !0, this._focusEditorCancellablePromise?.cancel(), super.dispose();
  }
};
Cka = re([C(2, wc), C(3, qt), C(4, wt)], Cka);
var ZJS = ze;
function Tka() {
  const e = ["editor.contrib.review", len.ID, "editor.contrib.dirtydiff", "editor.contrib.testingOutputPeek", "editor.contrib.testingDecorations", "store.contrib.stickyScrollController", "editor.contrib.findController", "editor.contrib.emptyTextEditorHint"],
    t = YC.getEditorContributions().filter(n => e.indexOf(n.id) === -1);
  return {
    menuIds: {
      notebookToolbar: Le.NotebookToolbar,
      cellTitleToolbar: Le.NotebookCellTitle,
      cellDeleteToolbar: Le.NotebookCellDelete,
      cellInsertToolbar: Le.NotebookCellBetween,
      cellTopInsertToolbar: Le.NotebookCellListTop,
      cellExecuteToolbar: Le.NotebookCellExecute,
      cellExecutePrimary: Le.NotebookCellExecutePrimary
    },
    cellEditorContributions: t
  };
}