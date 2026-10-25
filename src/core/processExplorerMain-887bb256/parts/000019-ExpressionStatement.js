it.InstanceCount = 0, pe([ve], it.prototype, "onMouseClick", null), pe([ve], it.prototype, "onMouseDblClick", null), pe([ve], it.prototype, "onMouseMiddleClick", null), pe([ve], it.prototype, "onMouseUp", null), pe([ve], it.prototype, "onMouseDown", null), pe([ve], it.prototype, "onMouseOver", null), pe([ve], it.prototype, "onMouseMove", null), pe([ve], it.prototype, "onMouseOut", null), pe([ve], it.prototype, "onContextMenu", null), pe([ve], it.prototype, "onTouchStart", null), pe([ve], it.prototype, "onTap", null);
var x2 = it,
  N2 = class {
    constructor(e) {
      this.trait = e, this.renderedElements = [];
    }
    get templateId() {
      return `template:${this.trait.name}`;
    }
    renderTemplate(e) {
      return e;
    }
    renderElement(e, t, i) {
      const s = this.renderedElements.findIndex(n => n.templateData === i);
      if (s >= 0) {
        const n = this.renderedElements[s];
        this.trait.unrender(i), n.index = t;
      } else {
        const n = {
          index: t,
          templateData: i
        };
        this.renderedElements.push(n);
      }
      this.trait.renderIndex(t, i);
    }
    splice(e, t, i) {
      const s = [];
      for (const n of this.renderedElements) n.index < e ? s.push(n) : n.index >= e + t && s.push({
        index: n.index + i - t,
        templateData: n.templateData
      });
      this.renderedElements = s;
    }
    renderIndexes(e) {
      for (const {
        index: t,
        templateData: i
      } of this.renderedElements) e.indexOf(t) > -1 && this.trait.renderIndex(t, i);
    }
    disposeTemplate(e) {
      const t = this.renderedElements.findIndex(i => i.templateData === e);
      t < 0 || this.renderedElements.splice(t, 1);
    }
  },
  hr = class {
    constructor(e) {
      this._trait = e, this.indexes = [], this.sortedIndexes = [], this._onChange = new L(), this.onChange = this._onChange.event;
    }
    get name() {
      return this._trait;
    }
    get renderer() {
      return new N2(this);
    }
    splice(e, t, i) {
      const s = i.length - t,
        n = e + t,
        r = [];
      let o = 0;
      for (; o < this.sortedIndexes.length && this.sortedIndexes[o] < e;) r.push(this.sortedIndexes[o++]);
      for (let a = 0; a < i.length; a++) i[a] && r.push(a + e);
      for (; o < this.sortedIndexes.length && this.sortedIndexes[o] >= n;) r.push(this.sortedIndexes[o++] + s);
      this.renderer.splice(e, t, i.length), this._set(r, r);
    }
    renderIndex(e, t) {
      t.classList.toggle(this._trait, this.contains(e));
    }
    unrender(e) {
      e.classList.remove(this._trait);
    }
    set(e, t) {
      return this._set(e, [...e].sort(Yd), t);
    }
    _set(e, t, i) {
      const s = this.indexes,
        n = this.sortedIndexes;
      this.indexes = e, this.sortedIndexes = t;
      const r = ya(n, e);
      return this.renderer.renderIndexes(r), this._onChange.fire({
        indexes: e,
        browserEvent: i
      }), s;
    }
    get() {
      return this.indexes;
    }
    contains(e) {
      return u1(this.sortedIndexes, e, Yd) >= 0;
    }
    dispose() {
      nt(this._onChange);
    }
  };
pe([ve], hr.prototype, "renderer", null);
var I2 = class extends hr {
    constructor(e) {
      super("selected"), this.setAriaSelected = e;
    }
    renderIndex(e, t) {
      super.renderIndex(e, t), this.setAriaSelected && (this.contains(e) ? t.setAttribute("aria-selected", "true") : t.setAttribute("aria-selected", "false"));
    }
  },
  ba = class {
    constructor(e, t, i) {
      this.trait = e, this.view = t, this.identityProvider = i;
    }
    splice(e, t, i) {
      if (!this.identityProvider) return this.trait.splice(e, t, new Array(i.length).fill(!1));
      const s = this.trait.get().map(o => this.identityProvider.getId(this.view.element(o)).toString());
      if (s.length === 0) return this.trait.splice(e, t, new Array(i.length).fill(!1));
      const n = new Set(s),
        r = i.map(o => n.has(this.identityProvider.getId(o).toString()));
      this.trait.splice(e, t, r);
    }
  };
function Gs(e, t) {
  return e.classList.contains(t) ? !0 : e.classList.contains("monaco-list") || !e.parentElement ? !1 : Gs(e.parentElement, t);
}
function qs(e) {
  return Gs(e, "monaco-editor");
}
function L2(e) {
  return Gs(e, "monaco-custom-toggle");
}
function R2(e) {
  return Gs(e, "action-item");
}
function Ks(e) {
  return Gs(e, "monaco-tree-sticky-row");
}
function Ys(e) {
  return e.classList.contains("monaco-tree-sticky-container");
}
function Vd(e) {
  return e.tagName === "A" && e.classList.contains("monaco-button") || e.tagName === "DIV" && e.classList.contains("monaco-button-dropdown") ? !0 : e.classList.contains("monaco-list") || !e.parentElement ? !1 : Vd(e.parentElement);
}
var Gd = class {
  constructor(e, t, i) {
    this.list = e, this.view = t, this.disposables = new q(), this.multipleSelectionDisposables = new q(), this.multipleSelectionSupport = i.multipleSelectionSupport, this.disposables.add(this.onKeyDown(s => {
      switch (s.keyCode) {
        case 3:
          return this.onEnter(s);
        case 16:
          return this.onUpArrow(s);
        case 18:
          return this.onDownArrow(s);
        case 11:
          return this.onPageUpArrow(s);
        case 12:
          return this.onPageDownArrow(s);
        case 9:
          return this.onEscape(s);
        case 31:
          this.multipleSelectionSupport && (Pe ? s.metaKey : s.ctrlKey) && this.onCtrlA(s);
      }
    }));
  }
  get onKeyDown() {
    return x.chain(this.disposables.add(new ce(this.view.domNode, "keydown")).event, e => e.filter(t => !Gt(t.target)).map(t => new Oe(t)));
  }
  updateOptions(e) {
    e.multipleSelectionSupport !== void 0 && (this.multipleSelectionSupport = e.multipleSelectionSupport);
  }
  onEnter(e) {
    e.preventDefault(), e.stopPropagation(), this.list.setSelection(this.list.getFocus(), e.browserEvent);
  }
  onUpArrow(e) {
    e.preventDefault(), e.stopPropagation(), this.list.focusPrevious(1, !1, e.browserEvent);
    const t = this.list.getFocus()[0];
    this.list.setAnchor(t), this.list.reveal(t), this.view.domNode.focus();
  }
  onDownArrow(e) {
    e.preventDefault(), e.stopPropagation(), this.list.focusNext(1, !1, e.browserEvent);
    const t = this.list.getFocus()[0];
    this.list.setAnchor(t), this.list.reveal(t), this.view.domNode.focus();
  }
  onPageUpArrow(e) {
    e.preventDefault(), e.stopPropagation(), this.list.focusPreviousPage(e.browserEvent);
    const t = this.list.getFocus()[0];
    this.list.setAnchor(t), this.list.reveal(t), this.view.domNode.focus();
  }
  onPageDownArrow(e) {
    e.preventDefault(), e.stopPropagation(), this.list.focusNextPage(e.browserEvent);
    const t = this.list.getFocus()[0];
    this.list.setAnchor(t), this.list.reveal(t), this.view.domNode.focus();
  }
  onCtrlA(e) {
    e.preventDefault(), e.stopPropagation(), this.list.setSelection(Lr(this.list.length), e.browserEvent), this.list.setAnchor(void 0), this.view.domNode.focus();
  }
  onEscape(e) {
    this.list.getSelection().length && (e.preventDefault(), e.stopPropagation(), this.list.setSelection([], e.browserEvent), this.list.setAnchor(void 0), this.view.domNode.focus());
  }
  dispose() {
    this.disposables.dispose(), this.multipleSelectionDisposables.dispose();
  }
};
pe([ve], Gd.prototype, "onKeyDown", null);
var M2 = new class {
    mightProducePrintableCharacter(e) {
      return e.ctrlKey || e.metaKey || e.altKey ? !1 : e.keyCode >= 31 && e.keyCode <= 56 || e.keyCode >= 21 && e.keyCode <= 30 || e.keyCode >= 98 && e.keyCode <= 107 || e.keyCode >= 85 && e.keyCode <= 95;
    }
  }(),
  P2 = class {
    constructor(e, t, i, s, n) {
      this.list = e, this.view = t, this.keyboardNavigationLabelProvider = i, this.keyboardNavigationEventFilter = s, this.delegate = n, this.enabled = !1, this.state = 0, this.mode = 0, this.triggered = !1, this.previouslyFocused = -1, this.enabledDisposables = new q(), this.disposables = new q(), this.updateOptions(e.options);
    }
    updateOptions(e) {
      e.typeNavigationEnabled ?? !0 ? this.enable() : this.disable(), this.mode = e.typeNavigationMode ?? 0;
    }
    trigger() {
      this.triggered = !this.triggered;
    }
    enable() {
      if (this.enabled) return;
      let e = !1;
      const t = x.chain(this.enabledDisposables.add(new ce(this.view.domNode, "keydown")).event, n => n.filter(r => !Gt(r.target)).filter(() => this.mode === 0 || this.triggered).map(r => new Oe(r)).filter(r => e || this.keyboardNavigationEventFilter(r)).filter(r => this.delegate.mightProducePrintableCharacter(r)).forEach(r => fe.stop(r, !0)).map(r => r.browserEvent.key)),
        i = x.debounce(t, () => null, 800, void 0, void 0, void 0, this.enabledDisposables);
      x.reduce(x.any(t, i), (n, r) => r === null ? null : (n || "") + r, void 0, this.enabledDisposables)(this.onInput, this, this.enabledDisposables), i(this.onClear, this, this.enabledDisposables), t(() => e = !0, void 0, this.enabledDisposables), i(() => e = !1, void 0, this.enabledDisposables), this.enabled = !0, this.triggered = !1;
    }
    disable() {
      this.enabled && (this.enabledDisposables.clear(), this.enabled = !1, this.triggered = !1);
    }
    onClear() {
      const e = this.list.getFocus();
      if (e.length > 0 && e[0] === this.previouslyFocused) {
        const t = this.list.options.accessibilityProvider?.getAriaLabel(this.list.element(e[0]));
        typeof t == "string" ? zs(t) : t && zs(t.get());
      }
      this.previouslyFocused = -1;
    }
    onInput(e) {
      if (!e) {
        this.state = 0, this.triggered = !1;
        return;
      }
      const t = this.list.getFocus(),
        i = t.length > 0 ? t[0] : 0,
        s = this.state === 0 ? 1 : 0;
      this.state = 1;
      for (let n = 0; n < this.list.length; n++) {
        const r = (i + n + s) % this.list.length,
          o = this.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(this.view.element(r)),
          a = o && o.toString();
        if (this.list.options.typeNavigationEnabled) {
          if (typeof a < "u") {
            if (Kn(e, a)) {
              this.previouslyFocused = i, this.list.setFocus([r]), this.list.reveal(r);
              return;
            }
            const c = Cg(e, a);
            if (c && c[0].end - c[0].start > 1 && c.length === 1) {
              this.previouslyFocused = i, this.list.setFocus([r]), this.list.reveal(r);
              return;
            }
          }
        } else if (typeof a > "u" || Kn(e, a)) {
          this.previouslyFocused = i, this.list.setFocus([r]), this.list.reveal(r);
          return;
        }
      }
    }
    dispose() {
      this.disable(), this.enabledDisposables.dispose(), this.disposables.dispose();
    }
  },
  O2 = class {
    constructor(e, t) {
      this.list = e, this.view = t, this.disposables = new q();
      const i = x.chain(this.disposables.add(new ce(t.domNode, "keydown")).event, n => n.filter(r => !Gt(r.target)).map(r => new Oe(r)));
      x.chain(i, n => n.filter(r => r.keyCode === 2 && !r.ctrlKey && !r.metaKey && !r.shiftKey && !r.altKey))(this.onTab, this, this.disposables);
    }
    onTab(e) {
      if (e.target !== this.view.domNode) return;
      const t = this.list.getFocus();
      if (t.length === 0) return;
      const i = this.view.domElement(t[0]);
      if (!i) return;
      const s = i.querySelector("[tabIndex]");
      if (!s || !Mt(s) || s.tabIndex === -1) return;
      const n = oe(s).getComputedStyle(s);
      n.visibility === "hidden" || n.display === "none" || (e.preventDefault(), e.stopPropagation(), s.focus());
    }
    dispose() {
      this.disposables.dispose();
    }
  };
function F2(e) {
  return Pe ? e.browserEvent.metaKey : e.browserEvent.ctrlKey;
}
function B2(e) {
  return e.browserEvent.shiftKey;
}
function H2(e) {
  return ig(e) && e.button === 2;
}
var qd = {
    isSelectionSingleChangeEvent: F2,
    isSelectionRangeChangeEvent: B2
  },
  Kd = class {
    constructor(e) {
      this.list = e, this.disposables = new q(), this._onPointer = new L(), this.onPointer = this._onPointer.event, e.options.multipleSelectionSupport !== !1 && (this.multipleSelectionController = this.list.options.multipleSelectionController || qd), this.mouseSupport = typeof e.options.mouseSupport > "u" || !!e.options.mouseSupport, this.mouseSupport && (e.onMouseDown(this.onMouseDown, this, this.disposables), e.onContextMenu(this.onContextMenu, this, this.disposables), e.onMouseDblClick(this.onDoubleClick, this, this.disposables), e.onTouchStart(this.onMouseDown, this, this.disposables), this.disposables.add(qn.addTarget(e.getHTMLElement()))), x.any(e.onMouseClick, e.onMouseMiddleClick, e.onTap)(this.onViewPointer, this, this.disposables);
    }
    updateOptions(e) {
      e.multipleSelectionSupport !== void 0 && (this.multipleSelectionController = void 0, e.multipleSelectionSupport && (this.multipleSelectionController = this.list.options.multipleSelectionController || qd));
    }
    isSelectionSingleChangeEvent(e) {
      return this.multipleSelectionController ? this.multipleSelectionController.isSelectionSingleChangeEvent(e) : !1;
    }
    isSelectionRangeChangeEvent(e) {
      return this.multipleSelectionController ? this.multipleSelectionController.isSelectionRangeChangeEvent(e) : !1;
    }
    isSelectionChangeEvent(e) {
      return this.isSelectionSingleChangeEvent(e) || this.isSelectionRangeChangeEvent(e);
    }
    onMouseDown(e) {
      qs(e.browserEvent.target) || Qi() !== e.browserEvent.target && this.list.domFocus();
    }
    onContextMenu(e) {
      if (Gt(e.browserEvent.target) || qs(e.browserEvent.target)) return;
      const t = typeof e.index > "u" ? [] : [e.index];
      this.list.setFocus(t, e.browserEvent);
    }
    onViewPointer(e) {
      if (!this.mouseSupport || Gt(e.browserEvent.target) || qs(e.browserEvent.target) || e.browserEvent.isHandledByList) return;
      e.browserEvent.isHandledByList = !0;
      const t = e.index;
      if (typeof t > "u") {
        this.list.setFocus([], e.browserEvent), this.list.setSelection([], e.browserEvent), this.list.setAnchor(void 0);
        return;
      }
      if (this.isSelectionChangeEvent(e)) return this.changeSelection(e);
      this.list.setFocus([t], e.browserEvent), this.list.setAnchor(t), H2(e.browserEvent) || this.list.setSelection([t], e.browserEvent), this._onPointer.fire(e);
    }
    onDoubleClick(e) {
      if (Gt(e.browserEvent.target) || qs(e.browserEvent.target) || this.isSelectionChangeEvent(e) || e.browserEvent.isHandledByList) return;
      e.browserEvent.isHandledByList = !0;
      const t = this.list.getFocus();
      this.list.setSelection(t, e.browserEvent);
    }
    changeSelection(e) {
      const t = e.index;
      let i = this.list.getAnchor();
      if (this.isSelectionRangeChangeEvent(e)) {
        typeof i > "u" && (i = this.list.getFocus()[0] ?? t, this.list.setAnchor(i));
        const s = Math.min(i, t),
          n = Math.max(i, t),
          r = Lr(s, n + 1),
          o = this.list.getSelection(),
          a = z2(ya(o, [i]), i);
        if (a.length === 0) return;
        const c = ya(r, W2(o, a));
        this.list.setSelection(c, e.browserEvent), this.list.setFocus([t], e.browserEvent);
      } else if (this.isSelectionSingleChangeEvent(e)) {
        const s = this.list.getSelection(),
          n = s.filter(r => r !== t);
        this.list.setFocus([t]), this.list.setAnchor(t), s.length === n.length ? this.list.setSelection([...n, t], e.browserEvent) : this.list.setSelection(n, e.browserEvent);
      }
    }
    dispose() {
      this.disposables.dispose();
    }
  },
  U2 = class {
    constructor(e, t) {
      this.styleElement = e, this.selectorSuffix = t;
    }
    style(e) {
      const t = this.selectorSuffix && `.${this.selectorSuffix}`,
        i = [];
      e.listBackground && i.push(`.monaco-list${t} .monaco-list-rows { background: ${e.listBackground}; }`), e.listFocusBackground && (i.push(`.monaco-list${t}:focus .monaco-list-row.focused { background-color: ${e.listFocusBackground}; }`), i.push(`.monaco-list${t}:focus .monaco-list-row.focused:hover { background-color: ${e.listFocusBackground}; }`)), e.listFocusForeground && i.push(`.monaco-list${t}:focus .monaco-list-row.focused { color: ${e.listFocusForeground}; }`), e.listActiveSelectionBackground && (i.push(`.monaco-list${t}:focus .monaco-list-row.selected { background-color: ${e.listActiveSelectionBackground}; }`), i.push(`.monaco-list${t}:focus .monaco-list-row.selected:hover { background-color: ${e.listActiveSelectionBackground}; }`)), e.listActiveSelectionForeground && i.push(`.monaco-list${t}:focus .monaco-list-row.selected { color: ${e.listActiveSelectionForeground}; }`), e.listActiveSelectionIconForeground && i.push(`.monaco-list${t}:focus .monaco-list-row.selected .codicon { color: ${e.listActiveSelectionIconForeground}; }`), e.listFocusAndSelectionBackground && i.push(`
				.monaco-drag-image${t},
				.monaco-list${t}:focus .monaco-list-row.selected.focused { background-color: ${e.listFocusAndSelectionBackground}; }
			`), e.listFocusAndSelectionForeground && i.push(`
				.monaco-drag-image${t},
				.monaco-list${t}:focus .monaco-list-row.selected.focused { color: ${e.listFocusAndSelectionForeground}; }
			`), e.listInactiveFocusForeground && (i.push(`.monaco-list${t} .monaco-list-row.focused { color:  ${e.listInactiveFocusForeground}; }`), i.push(`.monaco-list${t} .monaco-list-row.focused:hover { color:  ${e.listInactiveFocusForeground}; }`)), e.listInactiveSelectionIconForeground && i.push(`.monaco-list${t} .monaco-list-row.focused .codicon { color:  ${e.listInactiveSelectionIconForeground}; }`), e.listInactiveFocusBackground && (i.push(`.monaco-list${t} .monaco-list-row.focused { background-color:  ${e.listInactiveFocusBackground}; }`), i.push(`.monaco-list${t} .monaco-list-row.focused:hover { background-color:  ${e.listInactiveFocusBackground}; }`)), e.listInactiveSelectionBackground && (i.push(`.monaco-list${t} .monaco-list-row.selected { background-color:  ${e.listInactiveSelectionBackground}; }`), i.push(`.monaco-list${t} .monaco-list-row.selected:hover { background-color:  ${e.listInactiveSelectionBackground}; }`)), e.listInactiveSelectionForeground && i.push(`.monaco-list${t} .monaco-list-row.selected { color: ${e.listInactiveSelectionForeground}; }`), e.listHoverBackground && i.push(`.monaco-list${t}:not(.drop-target):not(.dragging) .monaco-list-row:hover:not(.selected):not(.focused) { background-color: ${e.listHoverBackground}; }`), e.listHoverForeground && i.push(`.monaco-list${t}:not(.drop-target):not(.dragging) .monaco-list-row:hover:not(.selected):not(.focused) { color:  ${e.listHoverForeground}; }`);
      const s = Pt(e.listFocusAndSelectionOutline, Pt(e.listSelectionOutline, e.listFocusOutline ?? ""));
      s && i.push(`.monaco-list${t}:focus .monaco-list-row.focused.selected { outline: 1px solid ${s}; outline-offset: -1px;}`), e.listFocusOutline && i.push(`
				.monaco-drag-image${t},
				.monaco-list${t}:focus .monaco-list-row.focused,
				.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused .monaco-list-row.focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }
			`);
      const n = Pt(e.listSelectionOutline, e.listInactiveFocusOutline ?? "");
      n && i.push(`.monaco-list${t} .monaco-list-row.focused.selected { outline: 1px dotted ${n}; outline-offset: -1px; }`), e.listSelectionOutline && i.push(`.monaco-list${t} .monaco-list-row.selected { outline: 1px dotted ${e.listSelectionOutline}; outline-offset: -1px; }`), e.listInactiveFocusOutline && i.push(`.monaco-list${t} .monaco-list-row.focused { outline: 1px dotted ${e.listInactiveFocusOutline}; outline-offset: -1px; }`), e.listHoverOutline && i.push(`.monaco-list${t} .monaco-list-row:hover { outline: 1px dashed ${e.listHoverOutline}; outline-offset: -1px; }`), e.listDropOverBackground && i.push(`
				.monaco-list${t}.drop-target,
				.monaco-list${t} .monaco-list-rows.drop-target,
				.monaco-list${t} .monaco-list-row.drop-target { background-color: ${e.listDropOverBackground} !important; color: inherit !important; }
			`), e.listDropBetweenBackground && (i.push(`
			.monaco-list${t} .monaco-list-rows.drop-target-before .monaco-list-row:first-child::before,
			.monaco-list${t} .monaco-list-row.drop-target-before::before {
				content: ""; position: absolute; top: 0px; left: 0px; width: 100%; height: 1px;
				background-color: ${e.listDropBetweenBackground};
			}`), i.push(`
			.monaco-list${t} .monaco-list-rows.drop-target-after .monaco-list-row:last-child::after,
			.monaco-list${t} .monaco-list-row.drop-target-after::after {
				content: ""; position: absolute; bottom: 0px; left: 0px; width: 100%; height: 1px;
				background-color: ${e.listDropBetweenBackground};
			}`)), e.tableColumnsBorder && i.push(`
				.monaco-table > .monaco-split-view2,
				.monaco-table > .monaco-split-view2 .monaco-sash.vertical::before,
				.monaco-workbench:not(.reduce-motion) .monaco-table:hover > .monaco-split-view2,
				.monaco-workbench:not(.reduce-motion) .monaco-table:hover > .monaco-split-view2 .monaco-sash.vertical::before {
					border-color: ${e.tableColumnsBorder};
				}

				.monaco-workbench:not(.reduce-motion) .monaco-table > .monaco-split-view2,
				.monaco-workbench:not(.reduce-motion) .monaco-table > .monaco-split-view2 .monaco-sash.vertical::before {
					border-color: transparent;
				}
			`), e.tableOddRowsBackgroundColor && i.push(`
				.monaco-table .monaco-list-row[data-parity=odd]:not(.focused):not(.selected):not(:hover) .monaco-table-tr,
				.monaco-table .monaco-list:not(:focus) .monaco-list-row[data-parity=odd].focused:not(.selected):not(:hover) .monaco-table-tr,
				.monaco-table .monaco-list:not(.focused) .monaco-list-row[data-parity=odd].focused:not(.selected):not(:hover) .monaco-table-tr {
					background-color: ${e.tableOddRowsBackgroundColor};
				}
			`), this.styleElement.textContent = i.join(`
`);
    }
  },
  vb = {
    listFocusBackground: "#7FB0D0",
    listActiveSelectionBackground: "#0E639C",
    listActiveSelectionForeground: "#FFFFFF",
    listActiveSelectionIconForeground: "#FFFFFF",
    listFocusAndSelectionOutline: "#90C2F9",
    listFocusAndSelectionBackground: "#094771",
    listFocusAndSelectionForeground: "#FFFFFF",
    listInactiveSelectionBackground: "#3F3F46",
    listInactiveSelectionIconForeground: "#FFFFFF",
    listHoverBackground: "#2A2D2E",
    listDropOverBackground: "#383B3D",
    listDropBetweenBackground: "#EEEEEE",
    treeIndentGuidesStroke: "#a9a9a9",
    treeInactiveIndentGuidesStroke: Ws.fromHex("#a9a9a9").transparent(.4).toString(),
    tableColumnsBorder: Ws.fromHex("#cccccc").transparent(.2).toString(),
    tableOddRowsBackgroundColor: Ws.fromHex("#cccccc").transparent(.04).toString(),
    listBackground: void 0,
    listFocusForeground: void 0,
    listInactiveSelectionForeground: void 0,
    listInactiveFocusForeground: void 0,
    listInactiveFocusBackground: void 0,
    listHoverForeground: void 0,
    listFocusOutline: void 0,
    listInactiveFocusOutline: void 0,
    listSelectionOutline: void 0,
    listHoverOutline: void 0,
    treeStickyScrollBackground: void 0,
    treeStickyScrollBorder: void 0,
    treeStickyScrollShadow: void 0
  },
  $2 = {
    keyboardSupport: !0,
    mouseSupport: !0,
    multipleSelectionSupport: !0,
    dnd: {
      getDragURI() {
        return null;
      },
      onDragStart() {},
      onDragOver() {
        return !1;
      },
      drop() {},
      dispose() {}
    }
  };
function z2(e, t) {
  const i = e.indexOf(t);
  if (i === -1) return [];
  const s = [];
  let n = i - 1;
  for (; n >= 0 && e[n] === t - (i - n);) s.push(e[n--]);
  for (s.reverse(), n = i; n < e.length && e[n] === t + (n - i);) s.push(e[n++]);
  return s;
}
function ya(e, t) {
  const i = [];
  let s = 0,
    n = 0;
  for (; s < e.length || n < t.length;) if (s >= e.length) i.push(t[n++]);else if (n >= t.length) i.push(e[s++]);else if (e[s] === t[n]) {
    i.push(e[s]), s++, n++;
    continue;
  } else e[s] < t[n] ? i.push(e[s++]) : i.push(t[n++]);
  return i;
}
function W2(e, t) {
  const i = [];
  let s = 0,
    n = 0;
  for (; s < e.length || n < t.length;) if (s >= e.length) i.push(t[n++]);else if (n >= t.length) i.push(e[s++]);else if (e[s] === t[n]) {
    s++, n++;
    continue;
  } else e[s] < t[n] ? i.push(e[s++]) : n++;
  return i;
}