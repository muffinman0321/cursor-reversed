eps,
  tps,
  Xil,
  nps,
  NXe,
  ips = W({
    "tableWidget.js"() {
      "use strict";

      I(), Jt(), cw(), BU(), Ff(), NV(), I$(), Ct(), we(), YKg(), eps = class FYm {
        constructor(t, n, i) {
          this.columns = t, this.getColumnSize = i, this.templateId = FYm.TemplateId, this.renderedTemplates = new Set();
          const r = new Map(n.map(s => [s.templateId, s]));
          this.renderers = [];
          for (const s of t) {
            const o = r.get(s.templateId);
            if (!o) throw new Error(`Table cell renderer for template id ${s.templateId} not found.`);
            this.renderers.push(o);
          }
        }
        renderTemplate(t) {
          const n = Ze(t, ze(".monaco-table-tr")),
            i = [],
            r = [];
          for (let o = 0; o < this.columns.length; o++) {
            const a = this.renderers[o],
              c = Ze(n, ze(".monaco-table-td", {
                "data-col-index": o
              }));
            c.style.width = `${this.getColumnSize(o)}px`, i.push(c), r.push(a.renderTemplate(c));
          }
          const s = {
            container: t,
            cellContainers: i,
            cellTemplateData: r
          };
          return this.renderedTemplates.add(s), s;
        }
        renderElement(t, n, i, r) {
          for (let s = 0; s < this.columns.length; s++) {
            const a = this.columns[s].project(t);
            this.renderers[s].renderElement(a, n, i.cellTemplateData[s], r);
          }
        }
        disposeElement(t, n, i, r) {
          for (let s = 0; s < this.columns.length; s++) {
            const o = this.renderers[s];
            if (o.disposeElement) {
              const c = this.columns[s].project(t);
              o.disposeElement(c, n, i.cellTemplateData[s], r);
            }
          }
        }
        disposeTemplate(t) {
          for (let n = 0; n < this.columns.length; n++) this.renderers[n].disposeTemplate(t.cellTemplateData[n]);
          Hd(t.container), this.renderedTemplates.delete(t);
        }
        layoutColumn(t, n) {
          for (const {
            cellContainers: i
          } of this.renderedTemplates) i[t].style.width = `${n}px`;
        }
      }, eps.TemplateId = "row", tps = eps, Xil = class extends Ee {
        constructor(e, t) {
          super(), this.column = e, this.index = t, this._onDidLayout = this._register(new be()), this.onDidLayout = this._onDidLayout.event, this.element = ze(".monaco-table-th", {
            "data-col-index": t
          }, e.label), e.tooltip && this._register(tF().setupManagedHover(dh("mouse"), this.element, e.tooltip));
        }
        get minimumSize() {
          return this.column.minimumWidth ?? 120;
        }
        get maximumSize() {
          return this.column.maximumWidth ?? Number.POSITIVE_INFINITY;
        }
        get onDidChange() {
          return this.column.onDidChangeWidthConstraints ?? It.None;
        }
        layout(e) {
          this._onDidLayout.fire([this.index, e]);
        }
      }, nps = class BYm {
        constructor(t, n, i, r, s, o) {
          this.virtualDelegate = i, this.columns = r, this.domId = `table_id_${++BYm.InstanceCount}`, this.disposables = new We(), this.cachedWidth = 0, this.cachedHeight = 0, this.domNode = Ze(n, ze(`.monaco-table.${this.domId}`));
          const a = r.map((u, h) => this.disposables.add(new Xil(u, h))),
            c = {
              size: a.reduce((u, h) => u + h.column.weight, 0),
              views: a.map(u => ({
                size: u.column.weight,
                view: u
              }))
            };
          this.splitview = this.disposables.add(new $V(this.domNode, {
            orientation: Ap.HORIZONTAL,
            scrollbarVisibility: 2,
            getSashOrthogonalSize: () => this.cachedHeight,
            descriptor: c
          })), this.splitview.el.style.height = `${i.headerRowHeight}px`, this.splitview.el.style.lineHeight = `${i.headerRowHeight}px`;
          const l = new tps(r, s, u => this.splitview.getViewSize(u));
          this.list = this.disposables.add(new gR(t, this.domNode, XKg(i), [l], o)), It.any(...a.map(u => u.onDidLayout))(([u, h]) => l.layoutColumn(u, h), null, this.disposables), this.splitview.onDidSashReset(u => {
            const h = r.reduce((g, f) => g + f.weight, 0),
              p = r[u].weight / h * this.cachedWidth;
            this.splitview.resizeView(u, p);
          }, null, this.disposables), this.styleElement = pS(this.domNode), this.style(Rel);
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
        set scrollTop(t) {
          this.list.scrollTop = t;
        }
        get scrollLeft() {
          return this.list.scrollLeft;
        }
        set scrollLeft(t) {
          this.list.scrollLeft = t;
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
          return this.columns.map(t => t.label);
        }
        resizeColumn(t, n) {
          const i = Math.round(n / 100 * this.cachedWidth);
          this.splitview.resizeView(t, i);
        }
        updateOptions(t) {
          this.list.updateOptions(t);
        }
        splice(t, n, i = []) {
          this.list.splice(t, n, i);
        }
        rerender() {
          this.list.rerender();
        }
        row(t) {
          return this.list.element(t);
        }
        indexOf(t) {
          return this.list.indexOf(t);
        }
        get length() {
          return this.list.length;
        }
        getHTMLElement() {
          return this.domNode;
        }
        layout(t, n) {
          t = t ?? Pgt(this.domNode), n = n ?? y9e(this.domNode), this.cachedWidth = n, this.cachedHeight = t, this.splitview.layout(n);
          const i = t - this.virtualDelegate.headerRowHeight;
          this.list.getHTMLElement().style.height = `${i}px`, this.list.layout(i, n);
        }
        triggerTypeNavigation() {
          this.list.triggerTypeNavigation();
        }
        style(t) {
          const n = [];
          n.push(`.monaco-table.${this.domId} > .monaco-split-view2 .monaco-sash.vertical::before {
			top: ${this.virtualDelegate.headerRowHeight + 1}px;
			height: calc(100% - ${this.virtualDelegate.headerRowHeight}px);
		}`), this.styleElement.textContent = n.join(`
`), this.list.style(t);
        }
        domFocus() {
          this.list.domFocus();
        }
        setAnchor(t) {
          this.list.setAnchor(t);
        }
        getAnchor() {
          return this.list.getAnchor();
        }
        getSelectedElements() {
          return this.list.getSelectedElements();
        }
        setSelection(t, n) {
          this.list.setSelection(t, n);
        }
        getSelection() {
          return this.list.getSelection();
        }
        setFocus(t, n) {
          this.list.setFocus(t, n);
        }
        focusNext(t = 1, n = !1, i) {
          this.list.focusNext(t, n, i);
        }
        focusPrevious(t = 1, n = !1, i) {
          this.list.focusPrevious(t, n, i);
        }
        focusNextPage(t) {
          return this.list.focusNextPage(t);
        }
        focusPreviousPage(t) {
          return this.list.focusPreviousPage(t);
        }
        focusFirst(t) {
          this.list.focusFirst(t);
        }
        focusLast(t) {
          this.list.focusLast(t);
        }
        getFocus() {
          return this.list.getFocus();
        }
        getFocusedElements() {
          return this.list.getFocusedElements();
        }
        getRelativeTop(t) {
          return this.list.getRelativeTop(t);
        }
        reveal(t, n) {
          this.list.reveal(t, n);
        }
        dispose() {
          this.disposables.dispose();
        }
      }, nps.InstanceCount = 0, NXe = nps;
    }
  }),
  ZKg = W({
    "toggle.css"() {}
  }),
  d9t,
  Zil,
  z3,
  rps,
  h9t,
  Qil,
  $U = W({
    "toggle.js"() {
      "use strict";

      I(), OE(), QO(), Si(), Ar(), Ct(), we(), ZKg(), Jt(), Ff(), BU(), d9t = {
        inputActiveOptionBorder: "#007ACC00",
        inputActiveOptionForeground: "#FFFFFF",
        inputActiveOptionBackground: "#0E639C50"
      }, Zil = class extends YP {
        constructor(e, t, n) {
          super(e, t, n), this.toggle = this._register(new z3({
            actionClassName: this._action.class,
            isChecked: !!this._action.checked,
            title: this.options.keybinding ? `${this._action.label} (${this.options.keybinding})` : this._action.label,
            notFocusable: !0,
            inputActiveOptionBackground: n.toggleStyles?.inputActiveOptionBackground,
            inputActiveOptionBorder: n.toggleStyles?.inputActiveOptionBorder,
            inputActiveOptionForeground: n.toggleStyles?.inputActiveOptionForeground,
            hoverDelegate: n.hoverDelegate
          })), this._register(this.toggle.onChange(() => this._action.checked = !!this.toggle && this.toggle.checked));
        }
        render(e) {
          this.element = e, this.element.appendChild(this.toggle.domNode);
        }
        updateEnabled() {
          this.toggle && (this.isEnabled() ? this.toggle.enable() : this.toggle.disable());
        }
        updateChecked() {
          this.toggle.checked = !!this._action.checked;
        }
        focus() {
          this.toggle.domNode.tabIndex = 0, this.toggle.focus();
        }
        blur() {
          this.toggle.domNode.tabIndex = -1, this.toggle.domNode.blur();
        }
        setFocusable(e) {
          this.toggle.domNode.tabIndex = e ? 0 : -1;
        }
      }, z3 = class extends mR {
        constructor(e) {
          super(), this._onChange = this._register(new be()), this.onChange = this._onChange.event, this._onKeyDown = this._register(new be()), this.onKeyDown = this._onKeyDown.event, this._opts = e, this._checked = this._opts.isChecked;
          const t = ["monaco-custom-toggle"];
          this._opts.icon && (this._icon = this._opts.icon, t.push(...Ft.asClassNameArray(this._icon))), this._opts.actionClassName && t.push(...this._opts.actionClassName.split(" ")), this._checked && t.push("checked"), this.domNode = document.createElement("div"), this._hover = this._register(tF().setupManagedHover(e.hoverDelegate ?? dh("mouse"), this.domNode, this._opts.title)), this.domNode.classList.add(...t), this._opts.notFocusable || (this.domNode.tabIndex = 0), this.domNode.setAttribute("role", "checkbox"), this.domNode.setAttribute("aria-checked", String(this._checked)), this.domNode.setAttribute("aria-label", this._opts.title), this.applyStyles(), this.onclick(this.domNode, n => {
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
        set checked(e) {
          this._checked = e, this.domNode.setAttribute("aria-checked", String(this._checked)), this.domNode.classList.toggle("checked", this._checked), this.applyStyles();
        }
        setIcon(e) {
          this._icon && this.domNode.classList.remove(...Ft.asClassNameArray(this._icon)), this._icon = e, this._icon && this.domNode.classList.add(...Ft.asClassNameArray(this._icon));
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
        setTitle(e) {
          this._hover.update(e), this.domNode.setAttribute("aria-label", e);
        }
        set visible(e) {
          this.domNode.style.display = e ? "" : "none";
        }
        get visible() {
          return this.domNode.style.display !== "none";
        }
      }, rps = class UYm extends mR {
        constructor(t, n, i) {
          super(), this.title = t, this.isChecked = n, this._onChange = this._register(new be()), this.onChange = this._onChange.event, this.checkbox = this._register(new z3({
            title: this.title,
            isChecked: this.isChecked,
            icon: Oe.check,
            actionClassName: UYm.CLASS_NAME,
            ...d9t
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
        set checked(t) {
          this.checkbox.checked = t, this.applyStyles();
        }
        focus() {
          this.domNode.focus();
        }
        hasFocus() {
          return yD(this.domNode);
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
      }, rps.CLASS_NAME = "monaco-checkbox", h9t = rps, Qil = class extends YP {
        constructor(e, t, n) {
          super(e, t, n), this._labelClickListener = this._register(new on()), this.toggle = this._register(new h9t(this._action.label, !!this._action.checked, n.checkboxStyles)), this._register(this.toggle.onChange(() => this.onChange()));
        }
        render(e) {
          if (this.element = e, this.element.classList.add("checkbox-action-item"), this.element.appendChild(this.toggle.domNode), this.options.label && this._action.label) {
            const t = this.element.appendChild(ze("span.checkbox-label", void 0, this._action.label));
            this._labelClickListener.value = Yt(t, On.CLICK, n => {
              this.toggle.checked = !this.toggle.checked, n.stopPropagation(), n.preventDefault(), this.onChange();
            });
          } else this._labelClickListener.clear();
          this.updateEnabled(), this.updateClass(), this.updateChecked();
        }
        onChange() {
          this._action.checked = !!this.toggle && this.toggle.checked, this.actionRunner.run(this._action, this._context);
        }
        updateEnabled() {
          this.isEnabled() ? this.toggle.enable() : this.toggle.disable(), this.action.enabled ? this.element?.classList.remove("disabled") : this.element?.classList.add("disabled");
        }
        updateChecked() {
          this.toggle.checked = !!this._action.checked;
        }
        updateClass() {
          this.cssClass && this.toggle.domNode.classList.remove(...this.cssClass.split(" ")), this.cssClass = this.getClass(), this.cssClass && this.toggle.domNode.classList.add(...this.cssClass.split(" "));
        }
        focus() {
          this.toggle.domNode.tabIndex = 0, this.toggle.focus();
        }
        blur() {
          this.toggle.domNode.tabIndex = -1, this.toggle.domNode.blur();
        }
        setFocusable(e) {
          this.toggle.domNode.tabIndex = e ? 0 : -1;
        }
      };
    }
  }),
  Jil,
  erl,
  trl,
  sps,
  ops,
  aps,
  nrl = W({
    "findInputToggles.js"() {
      "use strict";

      I(), Ff(), $U(), Si(), ut(), Jil = k(10, null), erl = k(11, null), trl = k(12, null), sps = class extends z3 {
        constructor(e) {
          super({
            icon: Oe.caseSensitive,
            title: Jil + e.appendTitle,
            isChecked: e.isChecked,
            hoverDelegate: e.hoverDelegate ?? dh("element"),
            inputActiveOptionBorder: e.inputActiveOptionBorder,
            inputActiveOptionForeground: e.inputActiveOptionForeground,
            inputActiveOptionBackground: e.inputActiveOptionBackground
          });
        }
      }, ops = class extends z3 {
        constructor(e) {
          super({
            icon: Oe.wholeWord,
            title: erl + e.appendTitle,
            isChecked: e.isChecked,
            hoverDelegate: e.hoverDelegate ?? dh("element"),
            inputActiveOptionBorder: e.inputActiveOptionBorder,
            inputActiveOptionForeground: e.inputActiveOptionForeground,
            inputActiveOptionBackground: e.inputActiveOptionBackground
          });
        }
      }, aps = class extends z3 {
        constructor(e) {
          super({
            icon: Oe.regex,
            title: trl + e.appendTitle,
            isChecked: e.isChecked,
            hoverDelegate: e.hoverDelegate ?? dh("element"),
            inputActiveOptionBorder: e.inputActiveOptionBorder,
            inputActiveOptionForeground: e.inputActiveOptionForeground,
            inputActiveOptionBackground: e.inputActiveOptionBackground
          });
        }
      };
    }
  }),
  irl,
  QKg = W({
    "navigator.js"() {
      "use strict";

      I(), irl = class {
        constructor(e, t = 0, n = e.length, i = t - 1) {
          this.items = e, this.start = t, this.end = n, this.index = i;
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
  V1i,
  p9t,
  fkn = W({
    "history.js"() {
      "use strict";

      I(), Dfe(), we(), QKg(), V1i = class {
        constructor(e = new Set(), t = 10) {
          this._history = e, this._limit = t, this._onChange(), this._history.onDidChange && (this._disposable = new on(), this._disposable.value = this._history.onDidChange(() => this._onChange()));
        }
        getHistory() {
          return this._elements;
        }
        add(e) {
          this._history.delete(e), this._history.add(e), this._onChange();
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
        has(e) {
          return this._history.has(e);
        }
        clear() {
          this._history.clear(), this._onChange();
        }
        _onChange() {
          this._reduceToLimit();
          const e = this._elements;
          this._navigator = new irl(e, 0, e.length, e.length);
        }
        _reduceToLimit() {
          const e = this._elements;
          if (e.length > this._limit) {
            const t = e.slice(e.length - this._limit);
            this._history.replace ? this._history.replace(t) : this._history = new Set(t);
          }
        }
        _currentPosition() {
          const e = this._navigator.current();
          return e ? this._elements.indexOf(e) : -1;
        }
        get _elements() {
          const e = [];
          return this._history.forEach(t => e.push(t)), e;
        }
        dispose() {
          this._disposable?.dispose();
        }
      }, p9t = class {
        constructor(e, t = 10, n = i => i) {
          if (this.capacity = t, this.identityFn = n, e.length < 1) throw new Error("not supported");
          this._size = 1, this.head = this.tail = this.cursor = {
            value: e[0],
            previous: void 0,
            next: void 0
          }, this.valueSet = new Q9c([e[0]], n);
          for (let i = 1; i < e.length; i++) this.add(e[i]);
        }
        get size() {
          return this._size;
        }
        add(e) {
          const t = {
            value: e,
            previous: this.tail,
            next: void 0
          };
          for (this.tail.next = t, this.tail = t, this.cursor = this.tail, this._size++, this.valueSet.has(e) ? this._deleteFromList(e) : this.valueSet.add(e); this._size > this.capacity;) this.valueSet.delete(this.head.value), this.head = this.head.next, this.head.previous = void 0, this._size--;
        }
        replaceLast(e) {
          if (this.identityFn(this.tail.value) === this.identityFn(e)) return e;
          const t = this.tail.value;
          return this.valueSet.delete(t), this.tail.value = e, this.valueSet.has(e) ? this._deleteFromList(e) : this.valueSet.add(e), t;
        }
        prepend(e) {
          if (this._size === this.capacity || this.valueSet.has(e)) return;
          const t = {
            value: e,
            previous: void 0,
            next: this.head
          };
          this.head.previous = t, this.head = t, this._size++, this.valueSet.add(e);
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
        has(e) {
          return this.valueSet.has(e);
        }
        resetCursor() {
          return this.cursor = this.tail, this.cursor.value;
        }
        *[Symbol.iterator]() {
          let e = this.head;
          for (; e;) yield e.value, e = e.next;
        }
        _deleteFromList(e) {
          let t = this.head;
          const n = this.identityFn(e);
          for (; t !== this.tail;) this.identityFn(t.value) === n && (t === this.head ? (this.head = this.head.next, this.head.previous = void 0) : (t.previous.next = t.next, t.next.previous = t.previous), this._size--), t = t.next;
        }
      };
    }
  }),
  JKg = W({
    "inputBox.css"() {}
  }),
  m9t,
  ZP,
  rrl,
  L5,
  q1i