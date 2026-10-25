Fnn = re([C(6, Hae), C(7, zs), C(8, P_), C(9, ei), C(10, nr), C(11, Uf), C(12, Mi), C(13, Jo), C(14, Tn), C(15, oE), C(16, qt), C(17, gc), C(18, ei), C(19, ys), C(20, _n), C(21, ql), C(22, kWe), C(23, Gr)], Fnn);
function YTm(e, t) {
  if (e.byteLength === e.buffer.byteLength) return e;
  {
    const n = new Uint8Array(e);
    return t.push(n.buffer), n;
  }
}
function XTm() {
  const e = qy.getColorMap();
  return e ? Yqn(e) : "";
}
function TJS(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
I(), yee(), Jt(), II(), we(), KP(), e0e(), wd(), jT(), ut(), ni(), Sn(), dn(), ka(), nt(), XC(), ao(), tr(), I(), br(), we(), d1(), Sn(), dn(), nt(), us();
var LTr = class extends tie {
  constructor(e, t, n, i, r, s, o) {
    super(), this.notebookEditor = e, this.container = t, this.contextKeyService = n, this.themeService = i, this.commentService = r, this.configurationService = s, this.instantiationService = o, this.container.classList.add("review-widget"), this._register(this._commentThreadWidgets = new fo()), this._register(this.themeService.onDidColorThemeChange(this._applyTheme, this)), this._applyTheme();
  }
  async initialize(e) {
    this.currentElement !== e && (this.currentElement = e, await this._updateThread());
  }
  async _createCommentTheadWidget(e, t) {
    const n = new We(),
      i = this.instantiationService.createInstance(ayr, this.container, this.notebookEditor, e, this.notebookEditor.textModel.uri, this.contextKeyService, this.instantiationService, t, void 0, void 0, {
        codeBlockFontFamily: this.configurationService.getValue("editor").fontFamily || _A.fontFamily
      }, void 0, {
        actionRunner: () => {},
        collapse: async () => !0
      });
    n.add(i), this._commentThreadWidgets.set(t.threadId, {
      widget: i,
      dispose: () => n.dispose()
    });
    const r = this.notebookEditor.getLayoutInfo();
    await i.display(r.fontInfo.lineHeight, !0), this._applyTheme(), n.add(i.onDidResize(() => {
      this.currentElement && (this.currentElement.commentHeight = this._calculateCommentThreadHeight(i.getDimensions().height));
    }));
  }
  _bindListeners() {
    this.cellDisposables.add(this.commentService.onDidUpdateCommentThreads(async () => this._updateThread()));
  }
  async _updateThread() {
    if (!this.currentElement) return;
    const e = await this._getCommentThreadsForCell(this.currentElement),
      t = new Set(this._commentThreadWidgets.keys()),
      n = this.currentElement.layoutInfo;
    this.container.style.top = `${n.commentOffset}px`;
    for (const i of e) if (i) for (const r of i.threads) {
      t.delete(r.threadId);
      const s = this._commentThreadWidgets.get(r.threadId)?.widget;
      s ? await s.updateCommentThread(r) : await this._createCommentTheadWidget(i.uniqueOwner, r);
    }
    for (const i of t) this._commentThreadWidgets.deleteAndDispose(i);
    this._updateHeight();
  }
  _calculateCommentThreadHeight(e) {
    const t = this.notebookEditor.getLayoutInfo(),
      n = Math.ceil(t.fontInfo.lineHeight * 1.2),
      i = t.fontInfo.lineHeight,
      r = Math.round(i / 3),
      s = Math.round(i / 9) * 2;
    return n + e + r + s + 8;
  }
  _updateHeight() {
    if (!this.currentElement) return;
    let e = 0;
    for (const {
      widget: t
    } of this._commentThreadWidgets.values()) e += this._calculateCommentThreadHeight(t.getDimensions().height);
    this.currentElement.commentHeight = e;
  }
  async _getCommentThreadsForCell(e) {
    return this.notebookEditor.hasModel() ? id(await this.commentService.getNotebookComments(e.uri)) : [];
  }
  _applyTheme() {
    const e = this.themeService.getColorTheme(),
      t = this.notebookEditor.getLayoutInfo().fontInfo;
    for (const {
      widget: n
    } of this._commentThreadWidgets.values()) n.applyTheme(e, t);
  }
  didRenderCell(e) {
    this.initialize(e), this._bindListeners();
  }
  prepareLayout() {
    this._updateHeight();
  }
  updateInternalLayoutNow(e) {
    this.currentElement && (this.container.style.top = `${e.layoutInfo.commentOffset}px`);
  }
};
LTr = re([C(2, Tn), C(3, Gr), C(4, yQ), C(5, qt), C(6, wt)], LTr), I(), Jt();
var ZTm = class extends tie {
  constructor(e, t, n) {
    super(), this.notebookEditor = e, this.rootContainer = t, this.decorationContainer = n;
  }
  didRenderCell(e) {
    const t = [];
    this.rootContainer.classList.forEach(i => {
      /^nb\-.*$/.test(i) && t.push(i);
    }), t.forEach(i => {
      this.rootContainer.classList.remove(i);
    }), this.decorationContainer.innerText = "";
    const n = () => {
      this.decorationContainer.innerText = "", e.getCellDecorations().filter(i => i.topClassName !== void 0).forEach(i => {
        this.decorationContainer.append(ze(`.${i.topClassName}`));
      });
    };
    this.cellDisposables.add(e.onCellDecorationsChanged(i => {
      (i.added.find(s => s.topClassName) || i.removed.find(s => s.topClassName)) && n();
    })), n(), this.registerDecorations();
  }
  registerDecorations() {
    this.currentCell && (this.cellDisposables.add(this.currentCell.onCellDecorationsChanged(e => {
      e.added.forEach(t => {
        t.className && this.currentCell && this.rootContainer.classList.add(t.className);
      }), e.removed.forEach(t => {
        t.className && this.currentCell && this.rootContainer.classList.remove(t.className);
      });
    })), this.currentCell.getCellDecorations().forEach(e => {
      e.className && this.currentCell && (this.rootContainer.classList.add(e.className), this.notebookEditor.deltaCellContainerClassNames(this.currentCell.id, [e.className], [], this.currentCell.cellKind)), e.outputClassName && this.currentCell && this.notebookEditor.deltaCellContainerClassNames(this.currentCell.id, [e.outputClassName], [], this.currentCell.cellKind);
    }));
  }
};
I(), Jt(), r0e(), Tm(), qn(), rr(), Vp(), ZYe();
var QTm = class btg {
  getRichText(t, n) {
    const i = t.getModel();
    if (!i) return null;
    const r = this.getDefaultColorMap(),
      s = t.getOptions().get(52),
      o = "--notebook-editor-font-family",
      a = "--notebook-editor-font-size",
      c = "--notebook-editor-font-weight",
      l = `color: ${r[1]};background-color: ${r[2]};font-family: var(${o});font-weight: var(${c});font-size: var(${a});line-height: ${s.lineHeight}px;white-space: pre;`,
      u = ze("div", {
        style: l
      }),
      h = s.fontSize,
      p = s.fontWeight;
    u.style.setProperty(o, s.fontFamily), u.style.setProperty(a, `${h}px`), u.style.setProperty(c, p);
    const g = this.getRichTextLinesAsHtml(i, n, r);
    return u.innerHTML = g, u;
  }
  getRichTextLinesAsHtml(t, n, i) {
    const r = n.startLineNumber,
      s = n.startColumn,
      o = n.endLineNumber,
      a = n.endColumn,
      c = t.getOptions().tabSize;
    let l = "";
    for (let u = r; u <= o; u++) {
      const h = t.tokenization.getLineTokens(u),
        p = h.getLineContent(),
        g = u === r ? s - 1 : 0,
        f = u === o ? a - 1 : p.length;
      p === "" ? l += "<br>" : l += hYc(p, h.inflate(), i, g, f, c, Ho);
    }
    return btg._ttPolicy?.createHTML(l) ?? l;
  }
  getDefaultColorMap() {
    const t = qy.getColorMap(),
      n = ["#000000"];
    if (t) for (let i = 1, r = t.length; i < r; i++) n[i] = Ri.Format.CSS.formatHex(t[i]);
    return n;
  }
};
QTm._ttPolicy = i0e("cellRendererEditorText", {
  createHTML(e) {
    return e;
  }
});
var EJS = QTm,
  IJS = class {
    getDragImage(e, t, n) {
      let i = this.getDragImageImpl(e, t, n);
      return i || (i = document.createElement("div"), i.textContent = "1 cell"), i;
    }
    getDragImageImpl(e, t, n) {
      const i = e.container.cloneNode(!0);
      i.classList.forEach(o => i.classList.remove(o)), i.classList.add("cell-drag-image", "monaco-list-row", "focused", `${n}-cell-row`);
      const r = i.querySelector(".cell-editor-container");
      if (!r) return null;
      const s = new EJS().getRichText(t, new _t(1, 1, 1, 1e3));
      return s ? (Cp(r, s), i) : null;
    }
  };
I(), Jt(), gn(), we(), mA();
var xJS = 200,
  QSa = class extends tie {
    constructor(e, t, n) {
      super(), this._notebookEditor = e, this._executionOrderLabel = t, this._notebookExecutionStateService = n, this.kernelDisposables = this._register(new We()), this._register(this._notebookEditor.onDidChangeActiveKernel(() => {
        this.currentCell && (this.kernelDisposables.clear(), this._notebookEditor.activeKernel && this.kernelDisposables.add(this._notebookEditor.activeKernel.onDidChange(() => {
          this.currentCell && this.updateExecutionOrder(this.currentCell.internalMetadata);
        })), this.updateExecutionOrder(this.currentCell.internalMetadata));
      })), this._register(this._notebookEditor.onDidScroll(() => {
        this._updatePosition();
      }));
    }
    didRenderCell(e) {
      this.updateExecutionOrder(e.internalMetadata, !0);
    }
    updateExecutionOrder(e, t = !1) {
      if (this._notebookEditor.activeKernel?.implementsExecutionOrder || !this._notebookEditor.activeKernel && typeof e.executionOrder == "number") {
        if (typeof e.executionOrder != "number" && !t && this._notebookExecutionStateService.getCellExecution(this.currentCell.uri)) {
          const i = this.currentCell;
          nl(() => {
            this.currentCell === i && this.updateExecutionOrder(this.currentCell.internalMetadata, !0);
          }, xJS, this.cellDisposables);
          return;
        }
        const n = typeof e.executionOrder == "number" ? `[${e.executionOrder}]` : "[ ]";
        this._executionOrderLabel.innerText = n;
      } else this._executionOrderLabel.innerText = "";
    }
    updateState(e, t) {
      t.internalMetadataChanged && this.updateExecutionOrder(e.internalMetadata);
    }
    updateInternalLayoutNow(e) {
      this._updatePosition();
    }
    _updatePosition() {
      if (this.currentCell) if (this.currentCell.isInputCollapsed) xp(this._executionOrderLabel);else {
        Jg(this._executionOrderLabel);
        let e = this.currentCell.layoutInfo.editorHeight - 22 + this.currentCell.layoutInfo.statusBarHeight;
        if (this.currentCell instanceof OQ) {
          const n = this._notebookEditor.getAbsoluteTopOfElement(this.currentCell) + this.currentCell.layoutInfo.outputContainerOffset,
            i = this._notebookEditor.scrollBottom,
            r = 22;
          if (i <= n) {
            const s = n - i;
            e -= s, e = H_(e, r + 12, this.currentCell.layoutInfo.editorHeight - r + this.currentCell.layoutInfo.statusBarHeight);
          }
        }
        this._executionOrderLabel.style.top = `${e}px`;
      }
    }
  };
QSa = re([C(2, ET)], QSa), I(), Jt();
var JTm = class extends tie {
  constructor(e, t, n) {
    super(), this._register(Yt(e, On.FOCUS, () => {
      this.currentCell && n.focusElement(this.currentCell);
    }, !0)), t && this._register(Yt(t, On.FOCUS, () => {
      this.currentCell && this.currentCell.outputsViewModels.length && n.focusNotebookCell(this.currentCell, "output");
    }));
  }
};
I(), Jt(), II(), dd();
var eEm = class extends tie {
  constructor(e, t, n, i, r, s) {
    super(), this.notebookEditor = e, this.titleToolbar = t, this.top = n, this.left = i, this.right = r, this.bottom = s, this.codeFocusIndicator = new KW(Ze(this.left.domNode, ze(".codeOutput-focus-indicator-container", void 0, ze(".codeOutput-focus-indicator.code-focus-indicator")))), this.outputFocusIndicator = new KW(Ze(this.left.domNode, ze(".codeOutput-focus-indicator-container", void 0, ze(".codeOutput-focus-indicator.output-focus-indicator")))), this._register(Yt(this.codeFocusIndicator.domNode, On.CLICK, () => {
      this.currentCell && (this.currentCell.isInputCollapsed = !this.currentCell.isInputCollapsed);
    })), this._register(Yt(this.outputFocusIndicator.domNode, On.CLICK, () => {
      this.currentCell && (this.currentCell.isOutputCollapsed = !this.currentCell.isOutputCollapsed);
    })), this._register(Yt(this.left.domNode, On.DBLCLICK, o => {
      if (!this.currentCell || !this.notebookEditor.hasModel() || o.target !== this.left.domNode) return;
      o.offsetY < this.currentCell.layoutInfo.outputContainerOffset ? this.currentCell.isInputCollapsed = !this.currentCell.isInputCollapsed : this.currentCell.isOutputCollapsed = !this.currentCell.isOutputCollapsed;
    })), this._register(this.titleToolbar.onDidUpdateActions(() => {
      this.updateFocusIndicatorsForTitleMenu();
    }));
  }
  updateInternalLayoutNow(e) {
    if (e.cellKind === eu.Markup) {
      const t = this.notebookEditor.notebookOptions.computeIndicatorPosition(e.layoutInfo.totalHeight, e.layoutInfo.foldHintHeight, this.notebookEditor.textModel?.viewType);
      this.bottom.domNode.style.transform = `translateY(${t.bottomIndicatorTop + 6}px)`, this.left.setHeight(t.verticalIndicatorHeight), this.right.setHeight(t.verticalIndicatorHeight), this.codeFocusIndicator.setHeight(t.verticalIndicatorHeight - this.getIndicatorTopMargin() * 2);
    } else {
      const t = e,
        n = this.notebookEditor.notebookOptions.getLayoutConfiguration(),
        i = this.notebookEditor.notebookOptions.computeBottomToolbarDimensions(this.notebookEditor.textModel?.viewType),
        r = t.layoutInfo.codeIndicatorHeight + t.layoutInfo.outputIndicatorHeight + t.layoutInfo.commentHeight;
      this.left.setHeight(r), this.right.setHeight(r), this.codeFocusIndicator.setHeight(t.layoutInfo.codeIndicatorHeight), this.outputFocusIndicator.setHeight(Math.max(t.layoutInfo.outputIndicatorHeight - t.viewContext.notebookOptions.getLayoutConfiguration().focusIndicatorGap, 0)), this.bottom.domNode.style.transform = `translateY(${t.layoutInfo.totalHeight - i.bottomToolbarGap - n.cellBottomMargin}px)`;
    }
    this.updateFocusIndicatorsForTitleMenu();
  }
  updateFocusIndicatorsForTitleMenu() {
    const e = this.getIndicatorTopMargin();
    this.left.domNode.style.transform = `translateY(${e}px)`, this.right.domNode.style.transform = `translateY(${e}px)`;
  }
  getIndicatorTopMargin() {
    const e = this.notebookEditor.notebookOptions.getLayoutConfiguration();
    return this.titleToolbar.hasActions ? e.editorToolbarHeight + e.cellTopMargin : e.cellTopMargin;
  }
};
I(), rf(), dd();
var JSa = class extends tie {
  constructor(e, t, n) {
    super(), this._notebookExecutionStateService = n, this._progressBar = this._register(new vIe(e, p0e)), this._progressBar.hide(), this._collapsedProgressBar = this._register(new vIe(t, p0e)), this._collapsedProgressBar.hide();
  }
  didRenderCell(e) {
    this._updateForExecutionState(e);
  }
  updateForExecutionState(e, t) {
    this._updateForExecutionState(e, t);
  }
  updateState(e, t) {
    if ((t.metadataChanged || t.internalMetadataChanged) && this._updateForExecutionState(e), t.inputCollapsedChanged) {
      const n = this._notebookExecutionStateService.getCellExecution(e.uri);
      e.isInputCollapsed ? (this._progressBar.hide(), n?.state === R1.Executing && this._updateForExecutionState(e)) : (this._collapsedProgressBar.hide(), n?.state === R1.Executing && this._updateForExecutionState(e));
    }
  }
  _updateForExecutionState(e, t) {
    const n = t?.changed ?? this._notebookExecutionStateService.getCellExecution(e.uri),
      i = e.isInputCollapsed ? this._collapsedProgressBar : this._progressBar;
    n?.state === R1.Executing && (!n.didPause || e.isInputCollapsed) ? AJS(i) : i.hide();
  }
};
JSa = re([C(2, ET)], JSa);
function AJS(e) {
  e.infinite().show(500);
}
I(), Jt(), jg(), GS(), Ct(), eG(), Hr(), we(), UF(), zCe(), wi(), nt(), tr(), us(), Kg(), yu(), Sn(), Rb();
var Bnn = ze,
  NTr = class extends tie {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this._notebookEditor = e, this._cellContainer = t, this._editor = i, this._instantiationService = r, this._themeService = a, this.leftItems = [], this.rightItems = [], this.width = 0, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this.statusBarContainer = Ze(n, Bnn(".cell-statusbar-container")), this.statusBarContainer.tabIndex = -1;
      const c = Ze(this.statusBarContainer, Bnn(".cell-status-left")),
        l = Ze(this.statusBarContainer, Bnn(".cell-status-right"));
      this.leftItemsContainer = Ze(c, Bnn(".cell-contributed-items.cell-contributed-items-left")), this.rightItemsContainer = Ze(l, Bnn(".cell-contributed-items.cell-contributed-items-right")), this.itemsDisposable = this._register(new We()), this.hoverDelegate = new class {
        constructor() {
          this._lastHoverHideTime = 0, this.showHover = u => (u.position = u.position ?? {}, u.position.hoverPosition = Al.ABOVE, s.showInstantHover(u)), this.placement = "element";
        }
        get delay() {
          return Date.now() - this._lastHoverHideTime < 200 ? 0 : o.getValue("workbench.hover.delay");
        }
        onDidHideHover() {
          this._lastHoverHideTime = Date.now();
        }
      }(), this._register(this._themeService.onDidColorThemeChange(() => this.currentContext && this.updateContext(this.currentContext))), this._register(Yt(this.statusBarContainer, On.CLICK, u => {
        if (u.target === c || u.target === l || u.target === this.statusBarContainer) this._onDidClick.fire({
          type: 0,
          event: u
        });else {
          const h = u.target;
          let p = !1;
          if (h && cu(h)) {
            const g = h;
            (g.classList.contains("cell-status-item-has-command") || g.parentElement && g.parentElement.classList.contains("cell-status-item-has-command")) && (p = !0);
          }
          p ? this._onDidClick.fire({
            type: 2,
            event: u
          }) : this._onDidClick.fire({
            type: 1,
            event: u
          });
        }
      }));
    }
    didRenderCell(e) {
      if (this._notebookEditor.hasModel()) {
        const t = {
          ui: !0,
          cell: e,
          notebookEditor: this._notebookEditor,
          $mid: G0.NotebookCellActionContext
        };
        this.updateContext(t);
      }
      if (this._editor) {
        const t = () => {
          if (this._editor && (this._editor.hasWidgetFocus() || this.statusBarContainer.ownerDocument.activeElement && this.statusBarContainer.contains(this.statusBarContainer.ownerDocument.activeElement))) e.focusMode = Qw.Editor;else {
            const n = e.focusMode;
            n === Qw.ChatInput ? e.focusMode = Qw.ChatInput : n === Qw.Output && this._notebookEditor.hasWebviewFocus() ? e.focusMode = Qw.Output : e.focusMode = Qw.Container;
          }
        };
        this.cellDisposables.add(this._editor.onDidFocusEditorWidget(() => {
          t();
        })), this.cellDisposables.add(this._editor.onDidBlurEditorWidget(() => {
          this._notebookEditor.hasEditorFocus() && !(this.statusBarContainer.ownerDocument.activeElement && this.statusBarContainer.contains(this.statusBarContainer.ownerDocument.activeElement)) && t();
        })), this.cellDisposables.add(this.onDidClick(n => {
          if (this.currentCell instanceof OQ && n.type !== 2 && this._editor) {
            const i = this._editor.getTargetAtClientPoint(n.event.clientX, n.event.clientY - this._notebookEditor.notebookOptions.computeEditorStatusbarHeight(this.currentCell.internalMetadata, this.currentCell.uri));
            i?.position && (this._editor.setPosition(i.position), this._editor.focus());
          }
        }));
      }
    }
    updateInternalLayoutNow(e) {
      this._cellContainer.classList.toggle("cell-statusbar-hidden", this._notebookEditor.notebookOptions.computeEditorStatusbarHeight(e.internalMetadata, e.uri) === 0);
      const n = e.layoutInfo.editorWidth;
      if (!n) return;
      this.width = n, this.statusBarContainer.style.width = `${n}px`;
      const i = this.getMaxItemWidth();
      this.leftItems.forEach(r => r.maxWidth = i), this.rightItems.forEach(r => r.maxWidth = i);
    }
    getMaxItemWidth() {
      return this.width / 2;
    }
    updateContext(e) {
      this.currentContext = e, this.itemsDisposable.clear(), this.currentContext && (this.itemsDisposable.add(this.currentContext.cell.onDidChangeLayout(() => {
        this.currentContext && this.updateInternalLayoutNow(this.currentContext.cell);
      })), this.itemsDisposable.add(this.currentContext.cell.onDidChangeCellStatusBarItems(() => this.updateRenderedItems())), this.itemsDisposable.add(this.currentContext.notebookEditor.onDidChangeActiveCell(() => this.updateActiveCell())), this.updateInternalLayoutNow(this.currentContext.cell), this.updateActiveCell(), this.updateRenderedItems());
    }
    updateActiveCell() {
      const e = this.currentContext.notebookEditor.getActiveCell() === this.currentContext?.cell;
      this.statusBarContainer.classList.toggle("is-active-cell", e);
    }
    updateRenderedItems() {
      const e = this.currentContext.cell.getCellStatusBarItems();
      e.sort((s, o) => (o.priority ?? 0) - (s.priority ?? 0));
      const t = this.getMaxItemWidth(),
        n = e.filter(s => s.alignment === 1),
        i = e.filter(s => s.alignment === 2).reverse(),
        r = (s, o, a) => {
          if (s.length > o.length) {
            const c = s.splice(o.length, s.length - o.length);
            for (const l of c) l.container.remove(), l.dispose();
          }
          o.forEach((c, l) => {
            const u = s[l];
            if (u) u.updateItem(c, t);else {
              const h = this._instantiationService.createInstance(eka, this.currentContext, this.hoverDelegate, this._editor, c, t);
              s.push(h), a.appendChild(h.container);
            }
          });
        };
      r(this.leftItems, n, this.leftItemsContainer), r(this.rightItems, i, this.rightItemsContainer);
    }
    dispose() {
      super.dispose(), Oo(this.leftItems), Oo(this.rightItems);
    }
  };
NTr = re([C(4, wt), C(5, _a), C(6, qt), C(7, Gr)], NTr);
var eka = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._context = e, this._hoverDelegate = t, this._editor = n, this._commandService = s, this._notificationService = o, this._themeService = a, this._hoverService = c, this.container = Bnn(".cell-status-item"), this._itemDisposables = this._register(new We()), this.updateItem(i, r);
  }
  set maxWidth(e) {
    this.container.style.maxWidth = e + "px";
  }
  updateItem(e, t) {
    this._itemDisposables.clear(), (!this._currentItem || this._currentItem.text !== e.text) && (this._itemDisposables.add(new xWe(this.container)).text = e.text.replace(/\n/g, " "));
    const n = s => sas(s) ? this._themeService.getColorTheme().getColor(s.id)?.toString() || "" : s;
    this.container.style.color = e.color ? n(e.color) : "", this.container.style.backgroundColor = e.backgroundColor ? n(e.backgroundColor) : "", this.container.style.opacity = e.opacity ? e.opacity : "", this.container.classList.toggle("cell-status-item-show-when-active", !!e.onlyShowWhenActive), typeof t == "number" && (this.maxWidth = t);
    let i, r;
    if (e.accessibilityInformation ? (i = e.accessibilityInformation.label, r = e.accessibilityInformation.role) : i = e.text ? vse(e.text).trim() : "", this.container.setAttribute("aria-label", i), this.container.setAttribute("role", r || ""), e.tooltip) {
      const s = typeof e.tooltip == "string" ? e.tooltip : {
        markdown: e.tooltip,
        markdownNotSupportedFallback: void 0
      };
      this._itemDisposables.add(this._hoverService.setupManagedHover(this._hoverDelegate, this.container, s));
    }
    this.container.classList.toggle("cell-status-item-has-command", !!e.command), e.command ? (this.container.tabIndex = 0, this._itemDisposables.add(Yt(this.container, On.CLICK, s => {
      this.executeCommand();
    })), this._itemDisposables.add(Yt(this.container, On.KEY_DOWN, s => {
      const o = new Cu(s);
      (o.equals(ve.Space) || o.equals(ve.Enter)) && this.executeCommand();
    }))) : this.container.removeAttribute("tabIndex"), this._currentItem = e;
  }
  async executeCommand() {
    const e = this._currentItem.command;
    if (!e) return;
    const t = typeof e == "string" ? e : e.id,
      n = typeof e == "string" ? [] : e.arguments ?? [];
    (typeof e == "string" || !e.arguments || !Array.isArray(e.arguments) || e.arguments.length === 0) && n.unshift(this._context);
    try {
      this._editor?.focus(), await this._commandService.executeCommand(t, ...n);
    } catch (i) {
      this._notificationService.error(Rg(i));
    }
  }
};
eka = re([C(5, Wn), C(6, pi), C(7, Gr), C(8, _a)], eka), I(), Jt(), jMe(), gn(), Ct(), UF(), mm(), ni(), dn(), ka(), nt(), ao(), I(), Jt(), Ir(), xI(), Ff(), NE(), we(), Ar(), mm(), ni(), ka(), ao(), us(), yu();
var RYn = class extends V3 {
    updateLabel() {
      if (this.options.label && this.label) {
        Cp(this.label, ...bS(this._commandAction.label ?? ""));
        const e = this._keybindingService.lookupKeybinding(this._commandAction.id, this._contextKeyService);
        if (e) {
          const t = document.createElement("span");
          t.className = "notebook-keybinding-label", t.textContent = e.getLabel() || "", this.label.appendChild(t);
        }
      }
    }
    getTooltip() {
      return "";
    }
  },
  tka = class extends V3 {
    render(e) {
      super.render(e), e.classList.add("notebook-action-view-item"), this._actionLabel = document.createElement("a"), e.appendChild(this._actionLabel), this.updateLabel();
    }
    updateLabel() {
      this._actionLabel && (this._actionLabel.classList.add("notebook-label"), this._actionLabel.innerText = this._action.label);
    }
  },
  Unn = class extends qMe {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(e, {
        ...t,
        hoverDelegate: t?.hoverDelegate ?? dh("element")
      }, s, o, a), this._renderLabel = n, this.subActionProvider = i, this.subActionViewItemProvider = r, this._hoverService = c, this._clickListeners = this._register(new We());
    }
    render(e) {
      this._clickListeners.clear(), super.render(e), e.classList.add("notebook-action-view-item"), e.classList.add("notebook-action-view-item-unified"), this._actionLabel = document.createElement("a"), e.appendChild(this._actionLabel), this._hover = this._register(this._hoverService.setupManagedHover(this.options.hoverDelegate ?? dh("element"), this._actionLabel, "")), this.updateLabel();
      for (const t of [On.CLICK, On.MOUSE_DOWN, sv.Tap]) this._clickListeners.add(Yt(e, t, n => this.onClick(n, !0)));
    }
    onClick(e, t = !1) {
      Xc.stop(e, !0);
      const n = wf(this._context) ? this.options?.useEventAsContext ? e : {
        preserveFocus: t
      } : this._context;
      this.actionRunner.run(this._primaryAction ?? this._action, n);
    }
    updateLabel() {
      const e = this.subActionProvider.getActions();
      if (this._actionLabel) {
        const t = e[0];
        if (this._primaryAction = t, t && t instanceof iv) {
          const n = this.element;
          if (n && t.item.icon && Ft.isThemeIcon(t.item.icon)) {
            const i = Ft.asClassNameArray(t.item.icon);
            n.classList.forEach(r => {
              r.startsWith("codicon-") && n.classList.remove(r);
            }), n.classList.add(...i);
          }
          this._renderLabel && (this._actionLabel.classList.add("notebook-label"), this._actionLabel.innerText = this._action.label, this._hover?.update(t.tooltip.length ? t.tooltip : t.label));
        } else this._renderLabel && (this._actionLabel.classList.add("notebook-label"), this._actionLabel.innerText = this._action.label, this._hover?.update(this._action.tooltip.length ? this._action.tooltip : this._action.label));
      }
    }
  };
Unn = re([C(5, Yr), C(6, Jo), C(7, Gr), C(8, _a)], Unn), I(), we(), mA();
function tEm(e, t, n, i) {
  const r = i?.extraOffset ?? 0,
    s = i?.min ?? 0,
    o = () => {
      if (e.getCellByHandle(t.handle) === t) if (t.isInputCollapsed) n.style.top = "";else {
        const c = e.scrollTop,
          l = e.getAbsoluteTopOfElement(t),
          u = c - l + r,
          h = t.layoutInfo.editorHeight + t.layoutInfo.statusBarHeight - 45,
          p = h > 20 ? H_(s, u, h) : s;
        n.style.top = `${p}px`;
      }
    };
  o();
  const a = [];
  return a.push(e.onDidScroll(() => o()), e.onDidChangeLayout(() => o())), T_(...a);
}
ID(), Ff();
var OTr = class extends M1m {
  constructor(e, t, n, i, r, s, o) {
    super(), this._notebookEditor = e, this._bottomCellToolbarContainer = n, this.instantiationService = i, this.contextMenuService = r, this.contextKeyService = s, this.menuService = o;
  }
  _initialize() {
    if (this._betweenCellToolbar) return this._betweenCellToolbar;
    const e = this._register(new yve(this._bottomCellToolbarContainer, this.contextMenuService, {
      actionViewItemProvider: (i, r) => {
        if (i instanceof iv) return this._notebookEditor.notebookOptions.getDisplayOptions().insertToolbarAlignment === "center" ? this.instantiationService.createInstance(RYn, i, {
          hoverDelegate: r.hoverDelegate
        }) : this.instantiationService.createInstance(V3, i, {
          hoverDelegate: r.hoverDelegate
        });
      }
    }));
    this._betweenCellToolbar = e;
    const t = this._register(this.menuService.createMenu(this._notebookEditor.creationOptions.menuIds.cellInsertToolbar, this.contextKeyService)),
      n = () => {
        const i = MYn(t);
        e.setActions(i.primary, i.secondary);
      };
    return this._register(t.onDidChange(() => n())), this._register(this._notebookEditor.notebookOptions.onDidChangeOptions(i => {
      i.insertToolbarAlignment && n();
    })), n(), e;
  }
  didRenderCell(e) {
    const t = this._initialize();
    this._notebookEditor.hasModel() && (t.context = {
      ui: !0,
      cell: e,
      notebookEditor: this._notebookEditor,
      source: "insertToolbar",
      $mid: G0.NotebookCellActionContext
    }), this.updateInternalLayoutNow(e);
  }
  updateInternalLayoutNow(e) {
    const t = e.layoutInfo.bottomToolbarOffset;
    this._bottomCellToolbarContainer.style.transform = `translateY(${t}px)`;
  }
};
OTr = re([C(3, wt), C(4, Jo), C(5, Tn), C(6, hu)], OTr);
var FTr = class extends M1m {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.toolbarContainer = e, this._rootClassDelegate = t, this.toolbarId = n, this.deleteToolbarId = i, this._notebookEditor = r, this.contextKeyService = s, this.menuService = o, this.instantiationService = a, this._onDidUpdateActions = this._register(new be()), this.onDidUpdateActions = this._onDidUpdateActions.event;
  }
  get hasActions() {
    return this._model ? this._model.actions.primary.length + this._model.actions.secondary.length + this._model.deleteActions.primary.length + this._model.deleteActions.secondary.length > 0 : !1;
  }
  _initializeModel() {
    if (this._model) return this._model;
    const e = this._register(this.menuService.createMenu(this.toolbarId, this.contextKeyService)),
      t = this._register(this.menuService.createMenu(this.deleteToolbarId, this.contextKeyService)),
      n = MYn(e),
      i = MYn(t);
    return this._model = {
      titleMenu: e,
      actions: n,
      deleteMenu: t,
      deleteActions: i
    }, this._model;
  }
  _initialize(e, t) {
    if (this._view) return this._view;
    const n = this._register(PV()),
      i = this._register(this.instantiationService.createInstance(MI, this.toolbarContainer, {
        actionViewItemProvider: (s, o) => ED(this.instantiationService, s, o),
        renderDropdownAsChildElement: !0,
        hoverDelegate: n
      })),
      r = this._register(this.instantiationService.invokeFunction(s => RJS(s, this.toolbarContainer, n, "cell-delete-toolbar")));
    return (e.deleteActions.primary.length !== 0 || e.deleteActions.secondary.length !== 0) && r.setActions(e.deleteActions.primary, e.deleteActions.secondary), this.setupChangeListeners(i, e.titleMenu, e.actions), this.setupChangeListeners(r, e.deleteMenu, e.deleteActions), this._view = {
      toolbar: i,
      deleteToolbar: r
    }, this._view;
  }
  prepareRenderCell(e) {
    this._initializeModel();
  }
  didRenderCell(e) {
    const t = this._initializeModel(),
      n = this._initialize(t, e);
    if (this.cellDisposables.add(tEm(this._notebookEditor, e, this.toolbarContainer, {
      extraOffset: 4,
      min: -14
    })), this._notebookEditor.hasModel()) {
      const i = {
        ui: !0,
        cell: e,
        notebookEditor: this._notebookEditor,
        source: "cellToolbar",
        $mid: G0.NotebookCellActionContext
      };
      this.updateContext(n, i);
    }
  }
  updateContext(e, t) {
    e.toolbar.context = t, e.deleteToolbar.context = t;
  }
  setupChangeListeners(e, t, n) {
    let i = !1,
      r;
    this.updateActions(e, n), this._register(t.onDidChange(() => {
      if (i) {
        const o = MYn(t);
        r = () => this.updateActions(e, o);
        return;
      }
      const s = MYn(t);
      this.updateActions(e, s);
    })), this._rootClassDelegate.toggle("cell-toolbar-dropdown-active", !1), this._register(e.onDidChangeDropdownVisibility(s => {
      i = s, this._rootClassDelegate.toggle("cell-toolbar-dropdown-active", s), r && !s && (nl(() => {
        r?.();
      }, 0, this._store), r = void 0);
    }));
  }
  updateActions(e, t) {
    const n = SM(e.getElement());
    e.setActions(t.primary, t.secondary), n && this._notebookEditor.focus(), t.primary.length || t.secondary.length ? (this._rootClassDelegate.toggle("cell-has-toolbar-actions", !0), this._onDidUpdateActions.fire()) : (this._rootClassDelegate.toggle("cell-has-toolbar-actions", !1), this._onDidUpdateActions.fire());
  }
};
FTr = re([C(5, Tn), C(6, hu), C(7, wt)], FTr);
function MYn(e) {
  return dN(e.getActions({
    shouldForwardArgs: !0
  }), t => /^inline/.test(t));
}
function RJS(e, t, n, i) {
  const r = e.get(Jo),
    s = e.get(Yr),
    o = e.get(wt),
    a = new yve(t, r, {
      getKeyBinding: c => s.lookupKeybinding(c.id),
      actionViewItemProvider: (c, l) => ED(o, c, l),
      renderDropdownAsChildElement: !0,
      hoverDelegate: n
    });
  return i && a.getElement().classList.add(i), a;
}
I(), ut(), Jt(), gn(), Lr(), Si(), Ct(), we(), mA(), Ls(), Ar(), El(), ZYe(), Sn(), nt(), ao(), lo(), Kg(), I(), Jt(), S$(), zo(), we(), UF(), ut(), mm(), ID(), ni(), dn(), nt(), lo(), tc(), Ar(), Kg(), dd(), zw(), Ya();