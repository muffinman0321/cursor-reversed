var Yta,
  Xta,
  Iph,
  Qta,
  oSt,
  Zta = L({
    "tableWidget.js"() {
      "use strict";

      E(), qn(), B3(), RW(), lR(), mRe(), wRe(), qt(), Ve(), G_1(), Yta = class luy {
        constructor(e, n, i) {
          this.columns = e, this.getColumnSize = i, this.templateId = luy.TemplateId, this.renderedTemplates = new Set();
          const r = new Map(n.map(s => [s.templateId, s]));
          this.renderers = [];
          for (const s of e) {
            const o = r.get(s.templateId);
            if (!o) throw new Error(`Table cell renderer for template id ${s.templateId} not found.`);
            this.renderers.push(o);
          }
        }
        renderTemplate(e) {
          const n = gr(e, wi(".monaco-table-tr")),
            i = [],
            r = [];
          for (let o = 0; o < this.columns.length; o++) {
            const a = this.renderers[o],
              l = gr(n, wi(".monaco-table-td", {
                "data-col-index": o
              }));
            l.style.width = `${this.getColumnSize(o)}px`, i.push(l), r.push(a.renderTemplate(l));
          }
          const s = {
            container: e,
            cellContainers: i,
            cellTemplateData: r
          };
          return this.renderedTemplates.add(s), s;
        }
        renderElement(e, n, i, r) {
          for (let s = 0; s < this.columns.length; s++) {
            const a = this.columns[s].project(e);
            this.renderers[s].renderElement(a, n, i.cellTemplateData[s], r);
          }
        }
        disposeElement(e, n, i, r) {
          for (let s = 0; s < this.columns.length; s++) {
            const o = this.renderers[s];
            if (o.disposeElement) {
              const l = this.columns[s].project(e);
              o.disposeElement(l, n, i.cellTemplateData[s], r);
            }
          }
        }
        disposeTemplate(e) {
          for (let n = 0; n < this.columns.length; n++) this.renderers[n].disposeTemplate(e.cellTemplateData[n]);
          ay(e.container), this.renderedTemplates.delete(e);
        }
        layoutColumn(e, n) {
          for (const {
            cellContainers: i
          } of this.renderedTemplates) i[e].style.width = `${n}px`;
        }
      }, Yta.TemplateId = "row", Xta = Yta, Iph = class extends at {
        constructor(t, e) {
          super(), this.column = t, this.index = e, this._onDidLayout = this._register(new Ze()), this.onDidLayout = this._onDidLayout.event, this.element = wi(".monaco-table-th", {
            "data-col-index": e
          }, t.label), t.tooltip && this._register(lB().setupManagedHover(m2("mouse"), this.element, t.tooltip));
        }
        get minimumSize() {
          return this.column.minimumWidth ?? 120;
        }
        get maximumSize() {
          return this.column.maximumWidth ?? Number.POSITIVE_INFINITY;
        }
        get onDidChange() {
          return this.column.onDidChangeWidthConstraints ?? sn.None;
        }
        layout(t) {
          this._onDidLayout.fire([this.index, t]);
        }
      }, Qta = class cuy {
        constructor(e, n, i, r, s, o) {
          this.virtualDelegate = i, this.columns = r, this.domId = `table_id_${++cuy.InstanceCount}`, this.disposables = new Pt(), this.cachedWidth = 0, this.cachedHeight = 0, this.domNode = gr(n, wi(`.monaco-table.${this.domId}`));
          const a = r.map((u, d) => this.disposables.add(new Iph(u, d))),
            l = {
              size: a.reduce((u, d) => u + d.column.weight, 0),
              views: a.map(u => ({
                size: u.column.weight,
                view: u
              }))
            };
          this.splitview = this.disposables.add(new kRe(this.domNode, {
            orientation: D_.HORIZONTAL,
            scrollbarVisibility: 2,
            getSashOrthogonalSize: () => this.cachedHeight,
            descriptor: l
          })), this.splitview.el.style.height = `${i.headerRowHeight}px`, this.splitview.el.style.lineHeight = `${i.headerRowHeight}px`;
          const c = new Xta(r, s, u => this.splitview.getViewSize(u));
          this.list = this.disposables.add(new F6(e, this.domNode, q_1(i), [c], o)), sn.any(...a.map(u => u.onDidLayout))(([u, d]) => c.layoutColumn(u, d), null, this.disposables), this.splitview.onDidSashReset(u => {
            const d = r.reduce((p, f) => p + f.weight, 0),
              h = r[u].weight / d * this.cachedWidth;
            this.splitview.resizeView(u, h);
          }, null, this.disposables), this.styleElement = mP(this.domNode), this.style($ch);
        }
        get onDidChangeFocus() {
          return this.list.onDidChangeFocus;
        }
        get onDidChangeSelection() {
          return this.list.onDidChangeSelection;
        }
        get onDidScroll() {
          return this.list.onDidScroll;
        }
        get onMouseClick() {
          return this.list.onMouseClick;
        }
        get onMouseDblClick() {
          return this.list.onMouseDblClick;
        }
        get onMouseMiddleClick() {
          return this.list.onMouseMiddleClick;
        }
        get onPointer() {
          return this.list.onPointer;
        }
        get onMouseUp() {
          return this.list.onMouseUp;
        }
        get onMouseDown() {
          return this.list.onMouseDown;
        }
        get onMouseOver() {
          return this.list.onMouseOver;
        }
        get onMouseMove() {
          return this.list.onMouseMove;
        }
        get onMouseOut() {
          return this.list.onMouseOut;
        }
        get onTouchStart() {
          return this.list.onTouchStart;
        }
        get onTap() {
          return this.list.onTap;
        }
        get onContextMenu() {
          return this.list.onContextMenu;
        }
        get onDidFocus() {
          return this.list.onDidFocus;
        }
        get onDidBlur() {
          return this.list.onDidBlur;
        }
        get onKeyDown() {
          return this.list.onKeyDown;
        }
        get scrollTop() {
          return this.list.scrollTop;
        }
        set scrollTop(e) {
          this.list.scrollTop = e;
        }
        get scrollLeft() {
          return this.list.scrollLeft;
        }
        set scrollLeft(e) {
          this.list.scrollLeft = e;
        }
        get scrollHeight() {
          return this.list.scrollHeight;
        }
        get renderHeight() {
          return this.list.renderHeight;
        }
        get onDidDispose() {
          return this.list.onDidDispose;
        }
        getColumnLabels() {
          return this.columns.map(e => e.label);
        }
        resizeColumn(e, n) {
          const i = Math.round(n / 100 * this.cachedWidth);
          this.splitview.resizeView(e, i);
        }
        updateOptions(e) {
          this.list.updateOptions(e);
        }
        splice(e, n, i = []) {
          this.list.splice(e, n, i);
        }
        rerender() {
          this.list.rerender();
        }
        row(e) {
          return this.list.element(e);
        }
        indexOf(e) {
          return this.list.indexOf(e);
        }
        get length() {
          return this.list.length;
        }
        getHTMLElement() {
          return this.domNode;
        }
        layout(e, n) {
          e = e ?? Fvn(this.domNode), n = n ?? Nyt(this.domNode), this.cachedWidth = n, this.cachedHeight = e, this.splitview.layout(n);
          const i = e - this.virtualDelegate.headerRowHeight;
          this.list.getHTMLElement().style.height = `${i}px`, this.list.layout(i, n);
        }
        triggerTypeNavigation() {
          this.list.triggerTypeNavigation();
        }
        style(e) {
          const n = [];
          n.push(`.monaco-table.${this.domId} > .monaco-split-view2 .monaco-sash.vertical::before {
			top: ${this.virtualDelegate.headerRowHeight + 1}px;
			height: calc(100% - ${this.virtualDelegate.headerRowHeight}px);
		}`), this.styleElement.textContent = n.join(`
`), this.list.style(e);
        }
        domFocus() {
          this.list.domFocus();
        }
        setAnchor(e) {
          this.list.setAnchor(e);
        }
        getAnchor() {
          return this.list.getAnchor();
        }
        getSelectedElements() {
          return this.list.getSelectedElements();
        }
        setSelection(e, n) {
          this.list.setSelection(e, n);
        }
        getSelection() {
          return this.list.getSelection();
        }
        setFocus(e, n) {
          this.list.setFocus(e, n);
        }
        focusNext(e = 1, n = !1, i) {
          this.list.focusNext(e, n, i);
        }
        focusPrevious(e = 1, n = !1, i) {
          this.list.focusPrevious(e, n, i);
        }
        focusNextPage(e) {
          return this.list.focusNextPage(e);
        }
        focusPreviousPage(e) {
          return this.list.focusPreviousPage(e);
        }
        focusFirst(e) {
          this.list.focusFirst(e);
        }
        focusLast(e) {
          this.list.focusLast(e);
        }
        getFocus() {
          return this.list.getFocus();
        }
        getFocusedElements() {
          return this.list.getFocusedElements();
        }
        getRelativeTop(e) {
          return this.list.getRelativeTop(e);
        }
        reveal(e, n) {
          this.list.reveal(e, n);
        }
        dispose() {
          this.disposables.dispose();
        }
      }, Qta.InstanceCount = 0, oSt = Qta;
    }
  }),
  z_1 = L({
    "toggle.css"() {}
  }),
  MPr,
  fhe,
  Jta,
  xph,
  N6e = L({
    "toggle.js"() {
      "use strict";

      E(), xz(), MY(), vs(), na(), qt(), Ve(), z_1(), qn(), lR(), RW(), MPr = {
        inputActiveOptionBorder: "#007ACC00",
        inputActiveOptionForeground: "#FFFFFF",
        inputActiveOptionBackground: "#0E639C50"
      }, fhe = class extends S4 {
        constructor(t) {
          super(), this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this._onKeyDown = this._register(new Ze()), this.onKeyDown = this._onKeyDown.event, this._opts = t, this._checked = this._opts.isChecked;
          const e = ["monaco-custom-toggle"];
          this._opts.icon && (this._icon = this._opts.icon, e.push(...ni.asClassNameArray(this._icon))), this._opts.actionClassName && e.push(...this._opts.actionClassName.split(" ")), this._checked && e.push("checked"), this.domNode = document.createElement("div"), this._hover = this._register(lB().setupManagedHover(t.hoverDelegate ?? m2("mouse"), this.domNode, this._opts.title)), this.domNode.classList.add(...e), this._opts.notFocusable || (this.domNode.tabIndex = 0), this.domNode.setAttribute("role", "checkbox"), this.domNode.setAttribute("aria-checked", String(this._checked)), this.domNode.setAttribute("aria-label", this._opts.title), this.applyStyles(), this.onclick(this.domNode, n => {
            this.enabled && (this.checked = !this._checked, this._onChange.fire(!1), n.preventDefault());
          }), this._register(this.ignoreGesture(this.domNode)), this.onkeydown(this.domNode, n => {
            if (n.keyCode === 10 || n.keyCode === 3) {
              this.checked = !this._checked, this._onChange.fire(!0), n.preventDefault(), n.stopPropagation();
              return;
            }
            this._onKeyDown.fire(n);
          });
        }
        get enabled() {
          return this.domNode.getAttribute("aria-disabled") !== "true";
        }
        focus() {
          this.domNode.focus();
        }
        get checked() {
          return this._checked;
        }
        set checked(t) {
          this._checked = t, this.domNode.setAttribute("aria-checked", String(this._checked)), this.domNode.classList.toggle("checked", this._checked), this.applyStyles();
        }
        setIcon(t) {
          this._icon && this.domNode.classList.remove(...ni.asClassNameArray(this._icon)), this._icon = t, this._icon && this.domNode.classList.add(...ni.asClassNameArray(this._icon));
        }
        width() {
          return 22;
        }
        applyStyles() {
          this.domNode && (this.domNode.style.borderColor = this._checked && this._opts.inputActiveOptionBorder || "", this.domNode.style.color = this._checked && this._opts.inputActiveOptionForeground || "inherit", this.domNode.style.backgroundColor = this._checked && this._opts.inputActiveOptionBackground || "");
        }
        enable() {
          this.domNode.setAttribute("aria-disabled", String(!1));
        }
        disable() {
          this.domNode.setAttribute("aria-disabled", String(!0));
        }
        setTitle(t) {
          this._hover.update(t), this.domNode.setAttribute("aria-label", t);
        }
        set visible(t) {
          this.domNode.style.display = t ? "" : "none";
        }
        get visible() {
          return this.domNode.style.display !== "none";
        }
      }, Jta = class uuy extends S4 {
        constructor(e, n, i) {
          super(), this.title = e, this.isChecked = n, this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this.checkbox = this._register(new fhe({
            title: this.title,
            isChecked: this.isChecked,
            icon: yt.check,
            actionClassName: uuy.CLASS_NAME,
            ...MPr
          })), this.domNode = this.checkbox.domNode, this.styles = i, this.applyStyles(), this._register(this.checkbox.onChange(r => {
            this.applyStyles(), this._onChange.fire(r);
          }));
        }
        get checked() {
          return this.checkbox.checked;
        }
        get enabled() {
          return this.checkbox.enabled;
        }
        set checked(e) {
          this.checkbox.checked = e, this.applyStyles();
        }
        focus() {
          this.domNode.focus();
        }
        hasFocus() {
          return Hte(this.domNode);
        }
        enable() {
          this.checkbox.enable();
        }
        disable() {
          this.checkbox.disable();
        }
        applyStyles() {
          this.domNode.style.color = this.styles.checkboxForeground || "", this.domNode.style.backgroundColor = this.styles.checkboxBackground || "", this.domNode.style.borderColor = this.styles.checkboxBorder || "";
        }
      }, Jta.CLASS_NAME = "monaco-checkbox", xph = Jta;
    }
  }),
  Aph,
  Rph,
  Pph,
  ena,
  tna,
  nna,
  Mph = L({
    "findInputToggles.js"() {
      "use strict";

      E(), lR(), N6e(), vs(), Lt(), Aph = D(10, null), Rph = D(11, null), Pph = D(12, null), ena = class extends fhe {
        constructor(t) {
          super({
            icon: yt.caseSensitive,
            title: Aph + t.appendTitle,
            isChecked: t.isChecked,
            hoverDelegate: t.hoverDelegate ?? m2("element"),
            inputActiveOptionBorder: t.inputActiveOptionBorder,
            inputActiveOptionForeground: t.inputActiveOptionForeground,
            inputActiveOptionBackground: t.inputActiveOptionBackground
          });
        }
      }, tna = class extends fhe {
        constructor(t) {
          super({
            icon: yt.wholeWord,
            title: Rph + t.appendTitle,
            isChecked: t.isChecked,
            hoverDelegate: t.hoverDelegate ?? m2("element"),
            inputActiveOptionBorder: t.inputActiveOptionBorder,
            inputActiveOptionForeground: t.inputActiveOptionForeground,
            inputActiveOptionBackground: t.inputActiveOptionBackground
          });
        }
      }, nna = class extends fhe {
        constructor(t) {
          super({
            icon: yt.regex,
            title: Pph + t.appendTitle,
            isChecked: t.isChecked,
            hoverDelegate: t.hoverDelegate ?? m2("element"),
            inputActiveOptionBorder: t.inputActiveOptionBorder,
            inputActiveOptionForeground: t.inputActiveOptionForeground,
            inputActiveOptionBackground: t.inputActiveOptionBackground
          });
        }
      };
    }
  }),
  Dph,
  V_1 = L({
    "navigator.js"() {
      "use strict";

      E(), Dph = class {
        constructor(t, e = 0, n = t.length, i = e - 1) {
          this.items = t, this.start = e, this.end = n, this.index = i;
        }
        current() {
          return this.index === this.start - 1 || this.index === this.end ? null : this.items[this.index];
        }
        next() {
          return this.index = Math.min(this.index + 1, this.end), this.current();
        }
        previous() {
          return this.index = Math.max(this.index - 1, this.start - 1), this.current();
        }
        first() {
          return this.index = this.start, this.current();
        }
        last() {
          return this.index = this.end - 1, this.current();
        }
      };
    }
  }),
  Nph,
  DPr,
  ina = L({
    "history.js"() {
      "use strict";

      E(), $4t(), Ve(), V_1(), Nph = class {
        constructor(t = new Set(), e = 10) {
          this._history = t, this._limit = e, this._onChange(), this._history.onDidChange && (this._disposable = new ei(), this._disposable.value = this._history.onDidChange(() => this._onChange()));
        }
        getHistory() {
          return this._elements;
        }
        add(t) {
          this._history.delete(t), this._history.add(t), this._onChange();
        }
        next() {
          return this._navigator.next();
        }
        previous() {
          return this._currentPosition() !== 0 ? this._navigator.previous() : null;
        }
        current() {
          return this._navigator.current();
        }
        first() {
          return this._navigator.first();
        }
        last() {
          return this._navigator.last();
        }
        isFirst() {
          return this._currentPosition() === 0;
        }
        isLast() {
          return this._currentPosition() >= this._elements.length - 1;
        }
        isNowhere() {
          return this._navigator.current() === null;
        }
        has(t) {
          return this._history.has(t);
        }
        clear() {
          this._history.clear(), this._onChange();
        }
        _onChange() {
          this._reduceToLimit();
          const t = this._elements;
          this._navigator = new Dph(t, 0, t.length, t.length);
        }
        _reduceToLimit() {
          const t = this._elements;
          if (t.length > this._limit) {
            const e = t.slice(t.length - this._limit);
            this._history.replace ? this._history.replace(e) : this._history = new Set(e);
          }
        }
        _currentPosition() {
          const t = this._navigator.current();
          return t ? this._elements.indexOf(t) : -1;
        }
        get _elements() {
          const t = [];
          return this._history.forEach(e => t.push(e)), t;
        }
        dispose() {
          this._disposable?.dispose();
        }
      }, DPr = class {
        constructor(t, e = 10, n = i => i) {
          if (this.capacity = e, this.identityFn = n, t.length < 1) throw new Error("not supported");
          this._size = 1, this.head = this.tail = this.cursor = {
            value: t[0],
            previous: void 0,
            next: void 0
          }, this.valueSet = new zhd([t[0]], n);
          for (let i = 1; i < t.length; i++) this.add(t[i]);
        }
        get size() {
          return this._size;
        }
        add(t) {
          const e = {
            value: t,
            previous: this.tail,
            next: void 0
          };
          for (this.tail.next = e, this.tail = e, this.cursor = this.tail, this._size++, this.valueSet.has(t) ? this._deleteFromList(t) : this.valueSet.add(t); this._size > this.capacity;) this.valueSet.delete(this.head.value), this.head = this.head.next, this.head.previous = void 0, this._size--;
        }
        replaceLast(t) {
          if (this.identityFn(this.tail.value) === this.identityFn(t)) return t;
          const e = this.tail.value;
          return this.valueSet.delete(e), this.tail.value = t, this.valueSet.has(t) ? this._deleteFromList(t) : this.valueSet.add(t), e;
        }
        prepend(t) {
          if (this._size === this.capacity || this.valueSet.has(t)) return;
          const e = {
            value: t,
            previous: void 0,
            next: this.head
          };
          this.head.previous = e, this.head = e, this._size++, this.valueSet.add(t);
        }
        isAtEnd() {
          return this.cursor === this.tail;
        }
        current() {
          return this.cursor.value;
        }
        previous() {
          return this.cursor.previous && (this.cursor = this.cursor.previous), this.cursor.value;
        }
        next() {
          return this.cursor.next && (this.cursor = this.cursor.next), this.cursor.value;
        }
        has(t) {
          return this.valueSet.has(t);
        }
        resetCursor() {
          return this.cursor = this.tail, this.cursor.value;
        }
        *[Symbol.iterator]() {
          let t = this.head;
          for (; t;) yield t.value, t = t.next;
        }
        _deleteFromList(t) {
          let e = this.head;
          const n = this.identityFn(t);
          for (; e !== this.tail;) this.identityFn(e.value) === n && (e === this.head ? (this.head = this.head.next, this.head.previous = void 0) : (e.previous.next = e.next, e.next.previous = e.previous), this._size--), e = e.next;
        }
      };
    }
  }),
  K_1 = L({
    "inputBox.css"() {}
  }),
  Xbn,
  Eoe,
  Lph,
  Qbn,
  NPr,
  Jnt = L({
    "inputBox.js"() {
      "use strict";

      E(), qn(), EZ(), voe(), QRr(), FT(), gD(), RW(), aB(), MY(), qt(), ina(), sp(), K_1(), Lt(), Ve(), Xbn = wi, Eoe = (t => (t[t.INFO = 1] = "INFO", t[t.WARNING = 2] = "WARNING", t[t.ERROR = 3] = "ERROR", t))(Eoe || {}), Lph = {
        inputBackground: "#3C3C3C",
        inputForeground: "#CCCCCC",
        inputValidationInfoBorder: "#55AAFF",
        inputValidationInfoBackground: "#063B49",
        inputValidationWarningBorder: "#B89500",
        inputValidationWarningBackground: "#352A05",
        inputValidationErrorBorder: "#BE1100",
        inputValidationErrorBackground: "#5A1D1D",
        inputBorder: void 0,
        inputValidationErrorForeground: void 0,
        inputValidationInfoForeground: void 0,
        inputValidationWarningForeground: void 0
      }, Qbn = class extends S4 {
        constructor(t, e, n) {
          super(), this.state = "idle", this.maxHeight = Number.POSITIVE_INFINITY, this.hover = this._register(new ei()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onDidHeightChange = this._register(new Ze()), this.onDidHeightChange = this._onDidHeightChange.event, this.contextViewProvider = e, this.options = n, this.message = null, this.placeholder = this.options.placeholder || "", this.tooltip = this.options.tooltip ?? (this.placeholder || ""), this.ariaLabel = this.options.ariaLabel || "", this.options.validationOptions && (this.validation = this.options.validationOptions.validation), this.element = gr(t, Xbn(".monaco-inputbox.idle"));
          const i = this.options.flexibleHeight ? "textarea" : "input",
            r = gr(this.element, Xbn(".ibwrapper"));
          if (this.input = gr(r, Xbn(i + ".input.empty")), this.input.setAttribute("autocorrect", "off"), this.input.setAttribute("autocapitalize", "off"), this.input.setAttribute("spellcheck", "false"), this.onfocus(this.input, () => this.element.classList.add("synthetic-focus")), this.onblur(this.input, () => this.element.classList.remove("synthetic-focus")), this.options.flexibleHeight) {
            this.maxHeight = typeof this.options.flexibleMaxHeight == "number" ? this.options.flexibleMaxHeight : Number.POSITIVE_INFINITY, this.mirror = gr(r, Xbn("div.mirror")), this.mirror.innerText = "\xA0", this.scrollableElement = new nRr(this.element, {
              vertical: 1
            }), this.options.flexibleWidth && (this.input.setAttribute("wrap", "off"), this.mirror.style.whiteSpace = "pre", this.mirror.style.wordWrap = "initial"), gr(t, this.scrollableElement.getDomNode()), this._register(this.scrollableElement), this._register(this.scrollableElement.onScroll(a => this.input.scrollTop = a.scrollTop));
            const s = this._register(new Yf(t.ownerDocument, "selectionchange")),
              o = sn.filter(s.event, () => t.ownerDocument.getSelection()?.anchorNode === r);
            this._register(o(this.updateScrollDimensions, this)), this._register(this.onDidHeightChange(this.updateScrollDimensions, this));
          } else this.input.type = this.options.type || "text", this.input.setAttribute("wrap", "off");
          this.ariaLabel && this.input.setAttribute("aria-label", this.ariaLabel), this.placeholder && !this.options.showPlaceholderOnFocus && this.setPlaceHolder(this.placeholder), this.tooltip && this.setTooltip(this.tooltip), this.oninput(this.input, () => this.onValueChange()), this.onblur(this.input, () => this.onBlur()), this.onfocus(this.input, () => this.onFocus()), this._register(this.ignoreGesture(this.input)), setTimeout(() => this.updateMirror(), 0), this.options.actions && (this.actionbar = this._register(new cR(this.element)), this.actionbar.push(this.options.actions, {
            icon: !0,
            label: !1
          })), this.applyStyles();
        }
        onBlur() {
          this._hideMessage(), this.options.showPlaceholderOnFocus && this.input.setAttribute("placeholder", "");
        }
        onFocus() {
          this._showMessage(), this.options.showPlaceholderOnFocus && this.input.setAttribute("placeholder", this.placeholder || "");
        }
        setPlaceHolder(t) {
          this.placeholder = t, this.input.setAttribute("placeholder", t);
        }
        setTooltip(t) {
          this.tooltip = t, !this.hover.value && t && (this.hover.value = this._register(lB().setupDelayedHoverAtMouse(this.input, () => ({
            content: this.tooltip,
            appearance: {
              compact: !0
            }
          }))));
        }
        setAriaLabel(t) {
          this.ariaLabel = t, t ? this.input.setAttribute("aria-label", this.ariaLabel) : this.input.removeAttribute("aria-label");
        }
        getAriaLabel() {
          return this.ariaLabel;
        }
        get mirrorElement() {
          return this.mirror;
        }
        get inputElement() {
          return this.input;
        }
        get value() {
          return this.input.value;
        }
        set value(t) {
          this.input.value !== t && (this.input.value = t, this.onValueChange());
        }
        get step() {
          return this.input.step;
        }
        set step(t) {
          this.input.step = t;
        }
        get height() {
          return typeof this.cachedHeight == "number" ? this.cachedHeight : YAe(this.element);
        }
        focus() {
          this.input.focus();
        }
        blur() {
          this.input.blur();
        }
        hasFocus() {
          return Hte(this.input);
        }
        select(t = null) {
          this.input.select(), t && (this.input.setSelectionRange(t.start, t.end), t.end === this.input.value.length && (this.input.scrollLeft = this.input.scrollWidth));
        }
        isSelectionAtEnd() {
          return this.input.selectionEnd === this.input.value.length && this.input.selectionStart === this.input.selectionEnd;
        }
        getSelection() {
          const t = this.input.selectionStart;
          if (t === null) return null;
          const e = this.input.selectionEnd ?? t;
          return {
            start: t,
            end: e
          };
        }
        enable() {
          this.input.removeAttribute("disabled");
        }
        disable() {
          this.blur(), this.input.disabled = !0, this._hideMessage();
        }
        setEnabled(t) {
          t ? this.enable() : this.disable();
        }
        get width() {
          return Bj(this.input);
        }
        set width(t) {
          if (this.options.flexibleHeight && this.options.flexibleWidth) {
            let e = 0;
            if (this.mirror) {
              const n = parseFloat(this.mirror.style.paddingLeft || "") || 0,
                i = parseFloat(this.mirror.style.paddingRight || "") || 0;
              e = n + i;
            }
            this.input.style.width = t - e + "px";
          } else this.input.style.width = t + "px";
          this.mirror && (this.mirror.style.width = t + "px");
        }
        set paddingRight(t) {
          this.input.style.width = `calc(100% - ${t}px)`, this.mirror && (this.mirror.style.paddingRight = t + "px");
        }
        updateScrollDimensions() {
          if (typeof this.cachedContentHeight != "number" || typeof this.cachedHeight != "number" || !this.scrollableElement) return;
          const t = this.cachedContentHeight,
            e = this.cachedHeight,
            n = this.input.scrollTop;
          this.scrollableElement.setScrollDimensions({
            scrollHeight: t,
            height: e
          }), this.scrollableElement.setScrollPosition({
            scrollTop: n
          });
        }
        showMessage(t, e) {
          if (this.state === "open" && Jh(this.message, t)) return;
          this.message = t, this.element.classList.remove("idle"), this.element.classList.remove("info"), this.element.classList.remove("warning"), this.element.classList.remove("error"), this.element.classList.add(this.classForType(t.type));
          const n = this.stylesForType(this.message.type);
          this.element.style.border = `1px solid ${SHe(n.border, "transparent")}`, this.message.content && (this.hasFocus() || e) && this._showMessage();
        }
        hideMessage() {
          this.message = null, this.element.classList.remove("info"), this.element.classList.remove("warning"), this.element.classList.remove("error"), this.element.classList.add("idle"), this._hideMessage(), this.applyStyles();
        }
        isInputValid() {
          return !!this.validation && !this.validation(this.value);
        }
        validate() {
          let t = null;
          return this.validation && (t = this.validation(this.value), t ? (this.inputElement.setAttribute("aria-invalid", "true"), this.showMessage(t)) : this.inputElement.hasAttribute("aria-invalid") && (this.inputElement.removeAttribute("aria-invalid"), this.hideMessage())), t?.type;
        }
        stylesForType(t) {
          const e = this.options.inputBoxStyles;
          switch (t) {
            case 1:
              return {
                border: e.inputValidationInfoBorder,
                background: e.inputValidationInfoBackground,
                foreground: e.inputValidationInfoForeground
              };
            case 2:
              return {
                border: e.inputValidationWarningBorder,
                background: e.inputValidationWarningBackground,
                foreground: e.inputValidationWarningForeground
              };
            default:
              return {
                border: e.inputValidationErrorBorder,
                background: e.inputValidationErrorBackground,
                foreground: e.inputValidationErrorForeground
              };
          }
        }
        classForType(t) {
          switch (t) {
            case 1:
              return "info";
            case 2:
              return "warning";
            default:
              return "error";
          }
        }
        _showMessage() {
          if (!this.contextViewProvider || !this.message) return;
          let t;
          const e = () => t.style.width = Bj(this.element) + "px";
          this.contextViewProvider.showContextView({
            getAnchor: () => this.element,
            anchorAlignment: 1,
            render: i => {
              if (!this.message) return null;
              t = gr(i, Xbn(".monaco-inputbox-container")), e();
              const r = {
                  inline: !0,
                  className: "monaco-inputbox-message"
                },
                s = this.message.formatContent ? SJo(this.message.content, r) : Nf1(this.message.content, r);
              s.classList.add(this.classForType(this.message.type));
              const o = this.stylesForType(this.message.type);
              return s.style.backgroundColor = o.background ?? "", s.style.color = o.foreground ?? "", s.style.border = o.border ? `1px solid ${o.border}` : "", gr(t, s), null;
            },
            onHide: () => {
              this.state = "closed";
            },
            layout: e
          });
          let n;
          this.message.type === 3 ? n = D(19, null, this.message.content) : this.message.type === 2 ? n = D(20, null, this.message.content) : n = D(21, null, this.message.content), R8(n), this.state = "open";
        }
        _hideMessage() {
          this.contextViewProvider && (this.state === "open" && this.contextViewProvider.hideContextView(), this.state = "idle");
        }
        onValueChange() {
          this._onDidChange.fire(this.value), this.validate(), this.updateMirror(), this.input.classList.toggle("empty", !this.value), this.state === "open" && this.contextViewProvider && this.contextViewProvider.layout();
        }
        updateMirror() {
          if (!this.mirror) return;
          const t = this.value,
            n = t.charCodeAt(t.length - 1) === 10 ? " " : "";
          (t + n).replace(/\u000c/g, "") ? this.mirror.textContent = t + n : this.mirror.innerText = "\xA0", this.layout();
        }
        applyStyles() {
          const t = this.options.inputBoxStyles,
            e = t.inputBackground ?? "",
            n = t.inputForeground ?? "",
            i = t.inputBorder ?? "";
          this.element.style.backgroundColor = e, this.element.style.color = n, this.input.style.backgroundColor = "inherit", this.input.style.color = n, this.element.style.border = `1px solid ${SHe(i, "transparent")}`;
        }
        layout() {
          if (!this.mirror) return;
          const t = this.cachedContentHeight;
          this.cachedContentHeight = YAe(this.mirror), t !== this.cachedContentHeight && (this.cachedHeight = Math.min(this.cachedContentHeight, this.maxHeight), this.input.style.height = this.cachedHeight + "px", this._onDidHeightChange.fire(this.cachedContentHeight));
        }
        insertAtCursor(t) {
          const e = this.inputElement,
            n = e.selectionStart,
            i = e.selectionEnd,
            r = e.value;
          n !== null && i !== null && (this.value = r.substr(0, n) + t + r.substr(i), e.setSelectionRange(n + 1, n + 1), this.layout());
        }
        dispose() {
          this._hideMessage(), this.message = null, this.actionbar?.dispose(), super.dispose();
        }
      }, NPr = class extends Qbn {
        constructor(t, e, n) {
          const i = D(22, null, "\u21C5"),
            r = D(23, null, "\u21C5");
          super(t, e, n), this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event, this.history = this._register(new Nph(n.history, 100)), this.addCurrentToHistoryOnNavigate = n.addCurrentToHistoryOnNavigate ?? !0;
          const s = () => {
            if (n.showHistoryHint && n.showHistoryHint() && !this.placeholder.endsWith(i) && !this.placeholder.endsWith(r) && this.history.getHistory().length) {
              const o = this.placeholder.endsWith(")") ? i : r,
                a = this.placeholder + o;
              n.showPlaceholderOnFocus && !Hte(this.input) ? this.placeholder = a : this.setPlaceHolder(a);
            }
          };
          this._register(aoe.observe(this.input, this._store, {
            attributeFilter: ["class"]
          })(o => {
            o.forEach(a => {
              a.target.textContent || s();
            });
          })), this.onfocus(this.input, () => s()), this.onblur(this.input, () => {
            const o = a => {
              if (this.placeholder.endsWith(a)) {
                const l = this.placeholder.slice(0, this.placeholder.length - a.length);
                return n.showPlaceholderOnFocus ? this.placeholder = l : this.setPlaceHolder(l), !0;
              } else return !1;
            };
            o(r) || o(i);
          });
        }
        addToHistory(t) {
          this.value && (t || this.value !== this.getCurrentValue()) && this.history.add(this.value);
        }
        prependHistory(t) {
          const e = this.getHistory();
          this.clearHistory(), t.forEach(n => {
            this.history.add(n);
          }), e.forEach(n => {
            this.history.add(n);
          });
        }
        getHistory() {
          return this.history.getHistory();
        }
        isAtFirstInHistory() {
          return this.history.isFirst();
        }
        isAtLastInHistory() {
          return this.history.isLast();
        }
        isNowhereInHistory() {
          return this.history.isNowhere();
        }
        showNextValue() {
          this.addCurrentToHistoryOnNavigate && !this.history.has(this.value) && this.addToHistory();
          let t = this.getNextValue();
          t && (t = t === this.value ? this.getNextValue() : t), this.value = t ?? "", nhe(this.value ? this.value : D(24, null));
        }
        showPreviousValue() {
          this.addCurrentToHistoryOnNavigate && !this.history.has(this.value) && this.addToHistory();
          let t = this.getPreviousValue();
          t && (t = t === this.value ? this.getPreviousValue() : t), t && (this.value = t, nhe(this.value));
        }
        clearHistory() {
          this.history.clear();
        }
        setPlaceHolder(t) {
          super.setPlaceHolder(t), this.setTooltip(t);
        }
        onBlur() {
          super.onBlur(), this._onDidBlur.fire();
        }
        onFocus() {
          super.onFocus(), this._onDidFocus.fire();
        }
        getCurrentValue() {
          let t = this.history.current();
          return t || (t = this.history.last(), this.history.next()), t;
        }
        getPreviousValue() {
          return this.history.previous() || this.history.first();
        }
        getNextValue() {
          return this.history.next();
        }
      };
    }
  }),
  Oph = L({
    "findInput.css"() {}
  }),
  Fph,
  pui,
  rna = L({
    "findInput.js"() {
      "use strict";

      E(), qn(), Mph(), Jnt(), MY(), qt(), Oph(), Lt(), Ve(), lR(), Fph = D(9, null), pui = class extends S4 {
        constructor(t, e, n) {
          super(), this.fixFocusOnOptionClickEnabled = !0, this.imeSessionInProgress = !1, this.additionalTogglesDisposables = this._register(new ei()), this.additionalToggles = [], this._onDidOptionChange = this._register(new Ze()), this.onDidOptionChange = this._onDidOptionChange.event, this._onKeyDown = this._register(new Ze()), this.onKeyDown = this._onKeyDown.event, this._onMouseDown = this._register(new Ze()), this.onMouseDown = this._onMouseDown.event, this._onInput = this._register(new Ze()), this.onInput = this._onInput.event, this._onKeyUp = this._register(new Ze()), this.onKeyUp = this._onKeyUp.event, this._onCaseSensitiveKeyDown = this._register(new Ze()), this.onCaseSensitiveKeyDown = this._onCaseSensitiveKeyDown.event, this._onRegexKeyDown = this._register(new Ze()), this.onRegexKeyDown = this._onRegexKeyDown.event, this._lastHighlightFindOptions = 0, this.placeholder = n.placeholder || "", this.validation = n.validation, this.label = n.label || Fph, this.showCommonFindToggles = !!n.showCommonFindToggles;
          const i = n.appendCaseSensitiveLabel || "",
            r = n.appendWholeWordsLabel || "",
            s = n.appendRegexLabel || "",
            o = !!n.flexibleHeight,
            a = !!n.flexibleWidth,
            l = n.flexibleMaxHeight;
          this.domNode = document.createElement("div"), this.domNode.classList.add("monaco-findInput"), this.inputBox = this._register(new NPr(this.domNode, e, {
            placeholder: this.placeholder || "",
            ariaLabel: this.label || "",
            validationOptions: {
              validation: this.validation
            },
            showHistoryHint: n.showHistoryHint,
            flexibleHeight: o,
            flexibleWidth: a,
            flexibleMaxHeight: l,
            inputBoxStyles: n.inputBoxStyles,
            history: n.history,
            addCurrentToHistoryOnNavigate: n.addCurrentToHistoryOnNavigate
          }));
          const c = this._register(yHe());
          if (this.showCommonFindToggles) {
            this.regex = this._register(new nna({
              appendTitle: s,
              isChecked: !1,
              hoverDelegate: c,
              ...n.toggleStyles
            })), this._register(this.regex.onChange(d => {
              this._onDidOptionChange.fire(d), !d && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
            })), this._register(this.regex.onKeyDown(d => {
              this._onRegexKeyDown.fire(d);
            })), this.wholeWords = this._register(new tna({
              appendTitle: r,
              isChecked: !1,
              hoverDelegate: c,
              ...n.toggleStyles
            })), this._register(this.wholeWords.onChange(d => {
              this._onDidOptionChange.fire(d), !d && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
            })), this.caseSensitive = this._register(new ena({
              appendTitle: i,
              isChecked: !1,
              hoverDelegate: c,
              ...n.toggleStyles
            })), this._register(this.caseSensitive.onChange(d => {
              this._onDidOptionChange.fire(d), !d && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
            })), this._register(this.caseSensitive.onKeyDown(d => {
              this._onCaseSensitiveKeyDown.fire(d);
            }));
            const u = [this.caseSensitive.domNode, this.wholeWords.domNode, this.regex.domNode];
            this.onkeydown(this.domNode, d => {
              if (d.equals(15) || d.equals(17) || d.equals(9)) {
                const h = u.indexOf(this.domNode.ownerDocument.activeElement);
                if (h >= 0) {
                  let p = -1;
                  d.equals(17) ? p = (h + 1) % u.length : d.equals(15) && (h === 0 ? p = u.length - 1 : p = h - 1), d.equals(9) ? (u[h].blur(), this.inputBox.focus()) : p >= 0 && u[p].focus(), Md.stop(d, !0);
                }
              }
            });
          }
          this.controls = document.createElement("div"), this.controls.className = "controls", this.controls.style.display = this.showCommonFindToggles ? "" : "none", this.caseSensitive && this.controls.append(this.caseSensitive.domNode), this.wholeWords && this.controls.appendChild(this.wholeWords.domNode), this.regex && this.controls.appendChild(this.regex.domNode), this.setAdditionalToggles(n?.additionalToggles), this.controls && this.domNode.appendChild(this.controls), t?.appendChild(this.domNode), this._register(si(this.inputBox.inputElement, "compositionstart", u => {
            this.imeSessionInProgress = !0;
          })), this._register(si(this.inputBox.inputElement, "compositionend", u => {
            this.imeSessionInProgress = !1, this._onInput.fire();
          })), this.onkeydown(this.inputBox.inputElement, u => this._onKeyDown.fire(u)), this.onkeyup(this.inputBox.inputElement, u => this._onKeyUp.fire(u)), this.oninput(this.inputBox.inputElement, u => this._onInput.fire()), this.onmousedown(this.inputBox.inputElement, u => this._onMouseDown.fire(u));
        }
        get isImeSessionInProgress() {
          return this.imeSessionInProgress;
        }
        get onDidChange() {
          return this.inputBox.onDidChange;
        }
        layout(t) {
          this.inputBox.layout(), this.updateInputBoxPadding(t.collapsedFindWidget);
        }
        enable() {
          this.domNode.classList.remove("disabled"), this.inputBox.enable(), this.regex?.enable(), this.wholeWords?.enable(), this.caseSensitive?.enable();
          for (const t of this.additionalToggles) t.enable();
        }
        disable() {
          this.domNode.classList.add("disabled"), this.inputBox.disable(), this.regex?.disable(), this.wholeWords?.disable(), this.caseSensitive?.disable();
          for (const t of this.additionalToggles) t.disable();
        }
        setFocusInputOnOptionClick(t) {
          this.fixFocusOnOptionClickEnabled = t;
        }
        setEnabled(t) {
          t ? this.enable() : this.disable();
        }
        setAdditionalToggles(t) {
          for (const e of this.additionalToggles) e.domNode.remove();
          this.additionalToggles = [], this.additionalTogglesDisposables.value = new Pt();
          for (const e of t ?? []) this.additionalTogglesDisposables.value.add(e), this.controls.appendChild(e.domNode), this.additionalTogglesDisposables.value.add(e.onChange(n => {
            this._onDidOptionChange.fire(n), !n && this.fixFocusOnOptionClickEnabled && this.inputBox.focus();
          })), this.additionalToggles.push(e);
          this.additionalToggles.length > 0 && (this.controls.style.display = ""), this.updateInputBoxPadding();
        }
        updateInputBoxPadding(t = !1) {
          t ? this.inputBox.paddingRight = 0 : this.inputBox.paddingRight = (this.caseSensitive?.width() ?? 0) + (this.wholeWords?.width() ?? 0) + (this.regex?.width() ?? 0) + this.additionalToggles.reduce((e, n) => e + n.width(), 0);
        }
        clear() {
          this.clearValidation(), this.setValue(""), this.focus();
        }
        getValue() {
          return this.inputBox.value;
        }
        setValue(t) {
          this.inputBox.value !== t && (this.inputBox.value = t);
        }
        onSearchSubmit() {
          this.inputBox.addToHistory();
        }
        select() {
          this.inputBox.select();
        }
        focus() {
          this.inputBox.focus();
        }
        getCaseSensitive() {
          return this.caseSensitive?.checked ?? !1;
        }
        setCaseSensitive(t) {
          this.caseSensitive && (this.caseSensitive.checked = t);
        }
        getWholeWords() {
          return this.wholeWords?.checked ?? !1;
        }
        setWholeWords(t) {
          this.wholeWords && (this.wholeWords.checked = t);
        }
        getRegex() {
          return this.regex?.checked ?? !1;
        }
        setRegex(t) {
          this.regex && (this.regex.checked = t, this.validate());
        }
        focusOnCaseSensitive() {
          this.caseSensitive?.focus();
        }
        focusOnRegex() {
          this.regex?.focus();
        }
        highlightFindOptions() {
          this.domNode.classList.remove("highlight-" + this._lastHighlightFindOptions), this._lastHighlightFindOptions = 1 - this._lastHighlightFindOptions, this.domNode.classList.add("highlight-" + this._lastHighlightFindOptions);
        }
        validate() {
          this.inputBox.validate();
        }
        showMessage(t) {
          this.inputBox.showMessage(t);
        }
        clearMessage() {
          this.inputBox.hideMessage();
        }
        clearValidation() {
          this.inputBox.hideMessage();
        }
      }, pui.OPTION_CHANGE = "optionChange";
    }
  }),
  Zbn,
  Xve,
  eit,
  sna,
  Pz,
  LPr,
  DHe = L({
    "tree.js"() {
      "use strict";

      E(), Zbn = (t => (t[t.Hidden = 0] = "Hidden", t[t.Visible = 1] = "Visible", t[t.Recurse = 2] = "Recurse", t))(Zbn || {}), Xve = (t => (t[t.Expanded = 0] = "Expanded", t[t.Collapsed = 1] = "Collapsed", t[t.PreserveOrExpanded = 2] = "PreserveOrExpanded", t[t.PreserveOrCollapsed = 3] = "PreserveOrCollapsed", t))(Xve || {}), eit = (t => (t[t.Unknown = 0] = "Unknown", t[t.Twistie = 1] = "Twistie", t[t.Element = 2] = "Element", t[t.Filter = 3] = "Filter", t))(eit || {}), sna = (t => (t[t.Down = 0] = "Down", t[t.Up = 1] = "Up", t))(sna || {}), Pz = class extends Error {
        constructor(t, e) {
          super(`TreeError [${t}] ${e}`);
        }
      }, LPr = class {
        constructor(t) {
          this.fn = t, this._map = new WeakMap();
        }
        map(t) {
          let e = this._map.get(t);
          return e || (e = this.fn(t), this._map.set(t, e)), e;
        }
      };
    }
  }),
  tit,
  Y_1 = L({
    "diffChange.js"() {
      "use strict";

      E(), tit = class {
        constructor(t, e, n, i) {
          this.originalStart = t, this.originalLength = e, this.modifiedStart = n, this.modifiedLength = i;
        }
        getOriginalEnd() {
          return this.originalStart + this.originalLength;
        }
        getModifiedEnd() {
          return this.modifiedStart + this.modifiedLength;
        }
      };
    }
  });