var Q2 = W(10, null),
  J2 = W(11, null),
  e4 = W(12, null),
  t4 = class extends js {
    constructor(e) {
      super({
        icon: be.caseSensitive,
        title: Q2 + e.appendTitle,
        isChecked: e.isChecked,
        hoverDelegate: e.hoverDelegate ?? Ji("element"),
        inputActiveOptionBorder: e.inputActiveOptionBorder,
        inputActiveOptionForeground: e.inputActiveOptionForeground,
        inputActiveOptionBackground: e.inputActiveOptionBackground
      });
    }
  },
  i4 = class extends js {
    constructor(e) {
      super({
        icon: be.wholeWord,
        title: J2 + e.appendTitle,
        isChecked: e.isChecked,
        hoverDelegate: e.hoverDelegate ?? Ji("element"),
        inputActiveOptionBorder: e.inputActiveOptionBorder,
        inputActiveOptionForeground: e.inputActiveOptionForeground,
        inputActiveOptionBackground: e.inputActiveOptionBackground
      });
    }
  },
  s4 = class extends js {
    constructor(e) {
      super({
        icon: be.regex,
        title: e4 + e.appendTitle,
        isChecked: e.isChecked,
        hoverDelegate: e.hoverDelegate ?? Ji("element"),
        inputActiveOptionBorder: e.inputActiveOptionBorder,
        inputActiveOptionForeground: e.inputActiveOptionForeground,
        inputActiveOptionBackground: e.inputActiveOptionBackground
      });
    }
  },
  n4 = class {
    constructor(e, t = 0, i = e.length, s = t - 1) {
      this.items = e, this.start = t, this.end = i, this.index = s;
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
  },
  r4 = class {
    constructor(e = new Set(), t = 10) {
      this._history = e, this._limit = t, this._onChange(), this._history.onDidChange && (this._disposable = new De(), this._disposable.value = this._history.onDidChange(() => this._onChange()));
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
      this._navigator = new n4(e, 0, e.length, e.length);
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
  },
  Xs = ie,
  o4 = {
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
  },
  a4 = class extends _i {
    constructor(e, t, i) {
      super(), this.state = "idle", this.maxHeight = Number.POSITIVE_INFINITY, this.hover = this._register(new De()), this._onDidChange = this._register(new L()), this.onDidChange = this._onDidChange.event, this._onDidHeightChange = this._register(new L()), this.onDidHeightChange = this._onDidHeightChange.event, this.contextViewProvider = t, this.options = i, this.message = null, this.placeholder = this.options.placeholder || "", this.tooltip = this.options.tooltip ?? (this.placeholder || ""), this.ariaLabel = this.options.ariaLabel || "", this.options.validationOptions && (this.validation = this.options.validationOptions.validation), this.element = Z(e, Xs(".monaco-inputbox.idle"));
      const s = this.options.flexibleHeight ? "textarea" : "input",
        n = Z(this.element, Xs(".ibwrapper"));
      if (this.input = Z(n, Xs(s + ".input.empty")), this.input.setAttribute("autocorrect", "off"), this.input.setAttribute("autocapitalize", "off"), this.input.setAttribute("spellcheck", "false"), this.onfocus(this.input, () => this.element.classList.add("synthetic-focus")), this.onblur(this.input, () => this.element.classList.remove("synthetic-focus")), this.options.flexibleHeight) {
        this.maxHeight = typeof this.options.flexibleMaxHeight == "number" ? this.options.flexibleMaxHeight : Number.POSITIVE_INFINITY, this.mirror = Z(n, Xs("div.mirror")), this.mirror.innerText = "\xA0", this.scrollableElement = new v2(this.element, {
          vertical: 1
        }), this.options.flexibleWidth && (this.input.setAttribute("wrap", "off"), this.mirror.style.whiteSpace = "pre", this.mirror.style.wordWrap = "initial"), Z(e, this.scrollableElement.getDomNode()), this._register(this.scrollableElement), this._register(this.scrollableElement.onScroll(a => this.input.scrollTop = a.scrollTop));
        const r = this._register(new ce(e.ownerDocument, "selectionchange")),
          o = x.filter(r.event, () => e.ownerDocument.getSelection()?.anchorNode === n);
        this._register(o(this.updateScrollDimensions, this)), this._register(this.onDidHeightChange(this.updateScrollDimensions, this));
      } else this.input.type = this.options.type || "text", this.input.setAttribute("wrap", "off");
      this.ariaLabel && this.input.setAttribute("aria-label", this.ariaLabel), this.placeholder && !this.options.showPlaceholderOnFocus && this.setPlaceHolder(this.placeholder), this.tooltip && this.setTooltip(this.tooltip), this.oninput(this.input, () => this.onValueChange()), this.onblur(this.input, () => this.onBlur()), this.onfocus(this.input, () => this.onFocus()), this._register(this.ignoreGesture(this.input)), setTimeout(() => this.updateMirror(), 0), this.options.actions && (this.actionbar = this._register(new Qd(this.element)), this.actionbar.push(this.options.actions, {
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
    setPlaceHolder(e) {
      this.placeholder = e, this.input.setAttribute("placeholder", e);
    }
    setTooltip(e) {
      this.tooltip = e, !this.hover.value && e && (this.hover.value = this._register(ar().setupDelayedHoverAtMouse(this.input, () => ({
        content: this.tooltip,
        appearance: {
          compact: !0
        }
      }))));
    }
    setAriaLabel(e) {
      this.ariaLabel = e, e ? this.input.setAttribute("aria-label", this.ariaLabel) : this.input.removeAttribute("aria-label");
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
    set value(e) {
      this.input.value !== e && (this.input.value = e, this.onValueChange());
    }
    get step() {
      return this.input.step;
    }
    set step(e) {
      this.input.step = e;
    }
    get height() {
      return typeof this.cachedHeight == "number" ? this.cachedHeight : Fh(this.element);
    }
    focus() {
      this.input.focus();
    }
    blur() {
      this.input.blur();
    }
    hasFocus() {
      return Is(this.input);
    }
    select(e = null) {
      this.input.select(), e && (this.input.setSelectionRange(e.start, e.end), e.end === this.input.value.length && (this.input.scrollLeft = this.input.scrollWidth));
    }
    isSelectionAtEnd() {
      return this.input.selectionEnd === this.input.value.length && this.input.selectionStart === this.input.selectionEnd;
    }
    getSelection() {
      const e = this.input.selectionStart;
      if (e === null) return null;
      const t = this.input.selectionEnd ?? e;
      return {
        start: e,
        end: t
      };
    }
    enable() {
      this.input.removeAttribute("disabled");
    }
    disable() {
      this.blur(), this.input.disabled = !0, this._hideMessage();
    }
    setEnabled(e) {
      e ? this.enable() : this.disable();
    }
    get width() {
      return Mo(this.input);
    }
    set width(e) {
      if (this.options.flexibleHeight && this.options.flexibleWidth) {
        let t = 0;
        if (this.mirror) {
          const i = parseFloat(this.mirror.style.paddingLeft || "") || 0,
            s = parseFloat(this.mirror.style.paddingRight || "") || 0;
          t = i + s;
        }
        this.input.style.width = e - t + "px";
      } else this.input.style.width = e + "px";
      this.mirror && (this.mirror.style.width = e + "px");
    }
    set paddingRight(e) {
      this.input.style.width = `calc(100% - ${e}px)`, this.mirror && (this.mirror.style.paddingRight = e + "px");
    }
    updateScrollDimensions() {
      if (typeof this.cachedContentHeight != "number" || typeof this.cachedHeight != "number" || !this.scrollableElement) return;
      const e = this.cachedContentHeight,
        t = this.cachedHeight,
        i = this.input.scrollTop;
      this.scrollableElement.setScrollDimensions({
        scrollHeight: e,
        height: t
      }), this.scrollableElement.setScrollPosition({
        scrollTop: i
      });
    }
    showMessage(e, t) {
      if (this.state === "open" && nr(this.message, e)) return;
      this.message = e, this.element.classList.remove("idle"), this.element.classList.remove("info"), this.element.classList.remove("warning"), this.element.classList.remove("error"), this.element.classList.add(this.classForType(e.type));
      const i = this.stylesForType(this.message.type);
      this.element.style.border = `1px solid ${Pt(i.border, "transparent")}`, this.message.content && (this.hasFocus() || t) && this._showMessage();
    }
    hideMessage() {
      this.message = null, this.element.classList.remove("info"), this.element.classList.remove("warning"), this.element.classList.remove("error"), this.element.classList.add("idle"), this._hideMessage(), this.applyStyles();
    }
    isInputValid() {
      return !!this.validation && !this.validation(this.value);
    }
    validate() {
      let e = null;
      return this.validation && (e = this.validation(this.value), e ? (this.inputElement.setAttribute("aria-invalid", "true"), this.showMessage(e)) : this.inputElement.hasAttribute("aria-invalid") && (this.inputElement.removeAttribute("aria-invalid"), this.hideMessage())), e?.type;
    }
    stylesForType(e) {
      const t = this.options.inputBoxStyles;
      switch (e) {
        case 1:
          return {
            border: t.inputValidationInfoBorder,
            background: t.inputValidationInfoBackground,
            foreground: t.inputValidationInfoForeground
          };
        case 2:
          return {
            border: t.inputValidationWarningBorder,
            background: t.inputValidationWarningBackground,
            foreground: t.inputValidationWarningForeground
          };
        default:
          return {
            border: t.inputValidationErrorBorder,
            background: t.inputValidationErrorBackground,
            foreground: t.inputValidationErrorForeground
          };
      }
    }
    classForType(e) {
      switch (e) {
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
      let e;
      const t = () => e.style.width = Mo(this.element) + "px";
      this.contextViewProvider.showContextView({
        getAnchor: () => this.element,
        anchorAlignment: 1,
        render: s => {
          if (!this.message) return null;
          e = Z(s, Xs(".monaco-inputbox-container")), t();
          const n = {
              inline: !0,
              className: "monaco-inputbox-message"
            },
            r = this.message.formatContent ? Cm(this.message.content, n) : Sm(this.message.content, n);
          r.classList.add(this.classForType(this.message.type));
          const o = this.stylesForType(this.message.type);
          return r.style.backgroundColor = o.background ?? "", r.style.color = o.foreground ?? "", r.style.border = o.border ? `1px solid ${o.border}` : "", Z(e, r), null;
        },
        onHide: () => {
          this.state = "closed";
        },
        layout: t
      });
      let i;
      this.message.type === 3 ? i = W(19, null, this.message.content) : this.message.type === 2 ? i = W(20, null, this.message.content) : i = W(21, null, this.message.content), zs(i), this.state = "open";
    }
    _hideMessage() {
      this.contextViewProvider && (this.state === "open" && this.contextViewProvider.hideContextView(), this.state = "idle");
    }
    onValueChange() {
      this._onDidChange.fire(this.value), this.validate(), this.updateMirror(), this.input.classList.toggle("empty", !this.value), this.state === "open" && this.contextViewProvider && this.contextViewProvider.layout();
    }
    updateMirror() {
      if (!this.mirror) return;
      const e = this.value,
        i = e.charCodeAt(e.length - 1) === 10 ? " " : "";
      (e + i).replace(/\u000c/g, "") ? this.mirror.textContent = e + i : this.mirror.innerText = "\xA0", this.layout();
    }
    applyStyles() {
      const e = this.options.inputBoxStyles,
        t = e.inputBackground ?? "",
        i = e.inputForeground ?? "",
        s = e.inputBorder ?? "";
      this.element.style.backgroundColor = t, this.element.style.color = i, this.input.style.backgroundColor = "inherit", this.input.style.color = i, this.element.style.border = `1px solid ${Pt(s, "transparent")}`;
    }
    layout() {
      if (!this.mirror) return;
      const e = this.cachedContentHeight;
      this.cachedContentHeight = Fh(this.mirror), e !== this.cachedContentHeight && (this.cachedHeight = Math.min(this.cachedContentHeight, this.maxHeight), this.input.style.height = this.cachedHeight + "px", this._onDidHeightChange.fire(this.cachedContentHeight));
    }
    insertAtCursor(e) {
      const t = this.inputElement,
        i = t.selectionStart,
        s = t.selectionEnd,
        n = t.value;
      i !== null && s !== null && (this.value = n.substr(0, i) + e + n.substr(s), t.setSelectionRange(i + 1, i + 1), this.layout());
    }
    dispose() {
      this._hideMessage(), this.message = null, this.actionbar?.dispose(), super.dispose();
    }
  },
  l4 = class extends a4 {
    constructor(e, t, i) {
      const s = W(22, null, "\u21C5"),
        n = W(23, null, "\u21C5");
      super(e, t, i), this._onDidFocus = this._register(new L()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new L()), this.onDidBlur = this._onDidBlur.event, this.history = this._register(new r4(i.history, 100)), this.addCurrentToHistoryOnNavigate = i.addCurrentToHistoryOnNavigate ?? !0;
      const r = () => {
        if (i.showHistoryHint && i.showHistoryHint() && !this.placeholder.endsWith(s) && !this.placeholder.endsWith(n) && this.history.getHistory().length) {
          const o = this.placeholder.endsWith(")") ? s : n,
            a = this.placeholder + o;
          i.showPlaceholderOnFocus && !Is(this.input) ? this.placeholder = a : this.setPlaceHolder(a);
        }
      };
      this._register(Uh.observe(this.input, this._store, {
        attributeFilter: ["class"]
      })(o => {
        o.forEach(a => {
          a.target.textContent || r();
        });
      })), this.onfocus(this.input, () => r()), this.onblur(this.input, () => {
        const o = a => {
          if (this.placeholder.endsWith(a)) {
            const c = this.placeholder.slice(0, this.placeholder.length - a.length);
            return i.showPlaceholderOnFocus ? this.placeholder = c : this.setPlaceHolder(c), !0;
          } else return !1;
        };
        o(n) || o(s);
      });
    }
    addToHistory(e) {
      this.value && (e || this.value !== this.getCurrentValue()) && this.history.add(this.value);
    }
    prependHistory(e) {
      const t = this.getHistory();
      this.clearHistory(), e.forEach(i => {
        this.history.add(i);
      }), t.forEach(i => {
        this.history.add(i);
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
      let e = this.getNextValue();
      e && (e = e === this.value ? this.getNextValue() : e), this.value = e ?? "", Rd(this.value ? this.value : W(24, null));
    }
    showPreviousValue() {
      this.addCurrentToHistoryOnNavigate && !this.history.has(this.value) && this.addToHistory();
      let e = this.getPreviousValue();
      e && (e = e === this.value ? this.getPreviousValue() : e), e && (this.value = e, Rd(this.value));
    }
    clearHistory() {
      this.history.clear();
    }
    setPlaceHolder(e) {
      super.setPlaceHolder(e), this.setTooltip(e);
    }
    onBlur() {
      super.onBlur(), this._onDidBlur.fire();
    }
    onFocus() {
      super.onFocus(), this._onDidFocus.fire();
    }
    getCurrentValue() {
      let e = this.history.current();
      return e || (e = this.history.last(), this.history.next()), e;
    }
    getPreviousValue() {
      return this.history.previous() || this.history.first();
    }
    getNextValue() {
      return this.history.next();
    }
  },
  c4 = W(9, null),
  eu = class extends _i {
    constructor(e, t, i) {
      super(), this.fixFocusOnOptionClickEnabled = !0, this.imeSessionInProgress = !1, this.additionalTogglesDisposables = this._register(new De()), this.additionalToggles = [], this._onDidOptionChange = this._register(new L()), this.onDidOptionChange = this._onDidOptionChange.event, this._onKeyDown = this._register(new L()), this.onKeyDown = this._onKeyDown.event, this._onMouseDown = this._register(new L()), this.onMouseDown = this._onMouseDown.event, this._onInput = this._register(new L()), this.onInput = this._onInput.event, this._onKeyUp = this._register(new L()), this.onKeyUp = this._onKeyUp.event, this._onCaseSensitiveKeyDown = this._register(new L()), this.onCaseSensitiveKeyDown = this._onCaseSensitiveKeyDown.event, this._onRegexKeyDown = this._register(new L()), this.onRegexKeyDown = this._onRegexKeyDown.event, this._lastHighlightFindOptions = 0, this.placeholder = i.placeholder || "", this.validation = i.validation, this.label = i.label || c4, this.showCommonFindToggles = !!i.showCommonFindToggles;
      const s = i.appendCaseSensitiveLabel || "",
        n = i.appendWholeWordsLabel || "",
        r = i.appendRegexLabel || "",
        o = !!i.flexibleHeight,
        a = !!i.flexibleWidth,
        c = i.flexibleMaxHeight;
      this.domNode = document.createElement("div"), this.domNode.classList.add("monaco-findInput"), this.inputBox = this._register(new l4(this.domNode, t, {
        placeholder: this.placeholder || "",
        ariaLabel: this.label || "",
        validationOptions: {
          validation: this.validation
        },
        showHistoryHint: i.showHistoryHint,
        flexibleHeight: o,
        flexibleWidth: a,
        flexibleMaxHeight: c,
        inputBoxStyles: i.inputBoxStyles,
        history: i.history,
        addCurrentToHistoryOnNavigate: i.addCurrentToHistoryOnNavigate
      }));
      const h = this._register($o());
      if (this.showCommonFindToggles) {
        this.regex = this._register(new s4({
          appendTitle: r,
          isChecked: !1,
          hoverDelegate: h,
          ...i.toggleStyles
        })), this._register(this.regex.onChange(u => {
          this._onDidOptionChange.fire(u), !u && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
        })), this._register(this.regex.onKeyDown(u => {
          this._onRegexKeyDown.fire(u);
        })), this.wholeWords = this._register(new i4({
          appendTitle: n,
          isChecked: !1,
          hoverDelegate: h,
          ...i.toggleStyles
        })), this._register(this.wholeWords.onChange(u => {
          this._onDidOptionChange.fire(u), !u && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
        })), this.caseSensitive = this._register(new t4({
          appendTitle: s,
          isChecked: !1,
          hoverDelegate: h,
          ...i.toggleStyles
        })), this._register(this.caseSensitive.onChange(u => {
          this._onDidOptionChange.fire(u), !u && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
        })), this._register(this.caseSensitive.onKeyDown(u => {
          this._onCaseSensitiveKeyDown.fire(u);
        }));
        const d = [this.caseSensitive.domNode, this.wholeWords.domNode, this.regex.domNode];
        this.onkeydown(this.domNode, u => {
          if (u.equals(15) || u.equals(17) || u.equals(9)) {
            const f = d.indexOf(this.domNode.ownerDocument.activeElement);
            if (f >= 0) {
              let p = -1;
              u.equals(17) ? p = (f + 1) % d.length : u.equals(15) && (f === 0 ? p = d.length - 1 : p = f - 1), u.equals(9) ? (d[f].blur(), this.inputBox.focus()) : p >= 0 && d[p].focus(), fe.stop(u, !0);
            }
          }
        });
      }
      this.controls = document.createElement("div"), this.controls.className = "controls", this.controls.style.display = this.showCommonFindToggles ? "" : "none", this.caseSensitive && this.controls.append(this.caseSensitive.domNode), this.wholeWords && this.controls.appendChild(this.wholeWords.domNode), this.regex && this.controls.appendChild(this.regex.domNode), this.setAdditionalToggles(i?.additionalToggles), this.controls && this.domNode.appendChild(this.controls), e?.appendChild(this.domNode), this._register(O(this.inputBox.inputElement, "compositionstart", d => {
        this.imeSessionInProgress = !0;
      })), this._register(O(this.inputBox.inputElement, "compositionend", d => {
        this.imeSessionInProgress = !1, this._onInput.fire();
      })), this.onkeydown(this.inputBox.inputElement, d => this._onKeyDown.fire(d)), this.onkeyup(this.inputBox.inputElement, d => this._onKeyUp.fire(d)), this.oninput(this.inputBox.inputElement, d => this._onInput.fire()), this.onmousedown(this.inputBox.inputElement, d => this._onMouseDown.fire(d));
    }
    get isImeSessionInProgress() {
      return this.imeSessionInProgress;
    }
    get onDidChange() {
      return this.inputBox.onDidChange;
    }
    layout(e) {
      this.inputBox.layout(), this.updateInputBoxPadding(e.collapsedFindWidget);
    }
    enable() {
      this.domNode.classList.remove("disabled"), this.inputBox.enable(), this.regex?.enable(), this.wholeWords?.enable(), this.caseSensitive?.enable();
      for (const e of this.additionalToggles) e.enable();
    }
    disable() {
      this.domNode.classList.add("disabled"), this.inputBox.disable(), this.regex?.disable(), this.wholeWords?.disable(), this.caseSensitive?.disable();
      for (const e of this.additionalToggles) e.disable();
    }
    setFocusInputOnOptionClick(e) {
      this.fixFocusOnOptionClickEnabled = e;
    }
    setEnabled(e) {
      e ? this.enable() : this.disable();
    }
    setAdditionalToggles(e) {
      for (const t of this.additionalToggles) t.domNode.remove();
      this.additionalToggles = [], this.additionalTogglesDisposables.value = new q();
      for (const t of e ?? []) this.additionalTogglesDisposables.value.add(t), this.controls.appendChild(t.domNode), this.additionalTogglesDisposables.value.add(t.onChange(i => {
        this._onDidOptionChange.fire(i), !i && this.fixFocusOnOptionClickEnabled && this.inputBox.focus();
      })), this.additionalToggles.push(t);
      this.additionalToggles.length > 0 && (this.controls.style.display = ""), this.updateInputBoxPadding();
    }
    updateInputBoxPadding(e = !1) {
      e ? this.inputBox.paddingRight = 0 : this.inputBox.paddingRight = (this.caseSensitive?.width() ?? 0) + (this.wholeWords?.width() ?? 0) + (this.regex?.width() ?? 0) + this.additionalToggles.reduce((t, i) => t + i.width(), 0);
    }
    clear() {
      this.clearValidation(), this.setValue(""), this.focus();
    }
    getValue() {
      return this.inputBox.value;
    }
    setValue(e) {
      this.inputBox.value !== e && (this.inputBox.value = e);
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
    setCaseSensitive(e) {
      this.caseSensitive && (this.caseSensitive.checked = e);
    }
    getWholeWords() {
      return this.wholeWords?.checked ?? !1;
    }
    setWholeWords(e) {
      this.wholeWords && (this.wholeWords.checked = e);
    }
    getRegex() {
      return this.regex?.checked ?? !1;
    }
    setRegex(e) {
      this.regex && (this.regex.checked = e, this.validate());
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
    showMessage(e) {
      this.inputBox.showMessage(e);
    }
    clearMessage() {
      this.inputBox.hideMessage();
    }
    clearValidation() {
      this.inputBox.hideMessage();
    }
  };
eu.OPTION_CHANGE = "optionChange";