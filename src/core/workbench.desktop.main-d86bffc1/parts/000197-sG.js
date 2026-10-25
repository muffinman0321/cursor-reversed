sG = W({
    "inputBox.js"() {
      "use strict";

      I(), Jt(), eF(), f$(), CSn(), tg(), gS(), BU(), kx(), QO(), Ct(), fkn(), bu(), JKg(), ut(), we(), m9t = ze, ZP = (e => (e[e.INFO = 1] = "INFO", e[e.WARNING = 2] = "WARNING", e[e.ERROR = 3] = "ERROR", e))(ZP || {}), rrl = {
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
      }, L5 = class extends mR {
        constructor(e, t, n) {
          super(), this.state = "idle", this.maxHeight = Number.POSITIVE_INFINITY, this.hover = this._register(new on()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onDidHeightChange = this._register(new be()), this.onDidHeightChange = this._onDidHeightChange.event, this.contextViewProvider = t, this.options = n, this.message = null, this.placeholder = this.options.placeholder || "", this.tooltip = this.options.tooltip ?? (this.placeholder || ""), this.ariaLabel = this.options.ariaLabel || "", this.options.validationOptions && (this.validation = this.options.validationOptions.validation), this.element = Ze(e, m9t(".monaco-inputbox.idle"));
          const i = this.options.flexibleHeight ? "textarea" : "input",
            r = Ze(this.element, m9t(".ibwrapper"));
          if (this.input = Ze(r, m9t(i + ".input.empty")), this.input.setAttribute("autocorrect", "off"), this.input.setAttribute("autocapitalize", "off"), this.input.setAttribute("spellcheck", "false"), this.onfocus(this.input, () => this.element.classList.add("synthetic-focus")), this.onblur(this.input, () => this.element.classList.remove("synthetic-focus")), this.options.flexibleHeight) {
            this.maxHeight = typeof this.options.flexibleMaxHeight == "number" ? this.options.flexibleMaxHeight : Number.POSITIVE_INFINITY, this.mirror = Ze(r, m9t("div.mirror")), this.mirror.innerText = "\xA0", this.scrollableElement = new UCi(this.element, {
              vertical: 1
            }), this.options.flexibleWidth && (this.input.setAttribute("wrap", "off"), this.mirror.style.whiteSpace = "pre", this.mirror.style.wordWrap = "initial"), Ze(e, this.scrollableElement.getDomNode()), this._register(this.scrollableElement), this._register(this.scrollableElement.onScroll(a => this.input.scrollTop = a.scrollTop));
            const s = this._register(new _p(e.ownerDocument, "selectionchange")),
              o = It.filter(s.event, () => e.ownerDocument.getSelection()?.anchorNode === r);
            this._register(o(this.updateScrollDimensions, this)), this._register(this.onDidHeightChange(this.updateScrollDimensions, this));
          } else this.input.type = this.options.type || "text", this.input.setAttribute("wrap", "off");
          this.ariaLabel && this.input.setAttribute("aria-label", this.ariaLabel), this.placeholder && !this.options.showPlaceholderOnFocus && this.setPlaceHolder(this.placeholder), this.tooltip && this.setTooltip(this.tooltip), this.oninput(this.input, () => this.onValueChange()), this.onblur(this.input, () => this.onBlur()), this.onfocus(this.input, () => this.onFocus()), this._register(this.ignoreGesture(this.input)), setTimeout(() => this.updateMirror(), 0), this.options.actions && (this.actionbar = this._register(new pm(this.element)), this.actionbar.push(this.options.actions, {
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
          this.tooltip = e, !this.hover.value && e && (this.hover.value = this._register(tF().setupDelayedHoverAtMouse(this.input, () => ({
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
          return typeof this.cachedHeight == "number" ? this.cachedHeight : uee(this.element);
        }
        focus() {
          this.input.focus();
        }
        blur() {
          this.input.blur();
        }
        hasFocus() {
          return yD(this.input);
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
          return $P(this.input);
        }
        set width(e) {
          if (this.options.flexibleHeight && this.options.flexibleWidth) {
            let t = 0;
            if (this.mirror) {
              const n = parseFloat(this.mirror.style.paddingLeft || "") || 0,
                i = parseFloat(this.mirror.style.paddingRight || "") || 0;
              t = n + i;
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
            n = this.input.scrollTop;
          this.scrollableElement.setScrollDimensions({
            scrollHeight: e,
            height: t
          }), this.scrollableElement.setScrollPosition({
            scrollTop: n
          });
        }
        showMessage(e, t) {
          if (this.state === "open" && Wd(this.message, e)) return;
          this.message = e, this.element.classList.remove("idle"), this.element.classList.remove("info"), this.element.classList.remove("warning"), this.element.classList.remove("error"), this.element.classList.add(this.classForType(e.type));
          const n = this.stylesForType(this.message.type);
          this.element.style.border = `1px solid ${UMe(n.border, "transparent")}`, this.message.content && (this.hasFocus() || t) && this._showMessage();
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
          const t = () => e.style.width = $P(this.element) + "px";
          this.contextViewProvider.showContextView({
            getAnchor: () => this.element,
            anchorAlignment: 1,
            render: i => {
              if (!this.message) return null;
              e = Ze(i, m9t(".monaco-inputbox-container")), t();
              const r = {
                  inline: !0,
                  className: "monaco-inputbox-message"
                },
                s = this.message.formatContent ? D0i(this.message.content, r) : Eqg(this.message.content, r);
              s.classList.add(this.classForType(this.message.type));
              const o = this.stylesForType(this.message.type);
              return s.style.backgroundColor = o.background ?? "", s.style.color = o.foreground ?? "", s.style.border = o.border ? `1px solid ${o.border}` : "", Ze(e, s), null;
            },
            onHide: () => {
              this.state = "closed";
            },
            layout: t
          });
          let n;
          this.message.type === 3 ? n = k(19, null, this.message.content) : this.message.type === 2 ? n = k(20, null, this.message.content) : n = k(21, null, this.message.content), Gy(n), this.state = "open";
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
            n = e.charCodeAt(e.length - 1) === 10 ? " " : "";
          (e + n).replace(/\u000c/g, "") ? this.mirror.textContent = e + n : this.mirror.innerText = "\xA0", this.layout();
        }
        applyStyles() {
          const e = this.options.inputBoxStyles,
            t = e.inputBackground ?? "",
            n = e.inputForeground ?? "",
            i = e.inputBorder ?? "";
          this.element.style.backgroundColor = t, this.element.style.color = n, this.input.style.backgroundColor = "inherit", this.input.style.color = n, this.element.style.border = `1px solid ${UMe(i, "transparent")}`;
        }
        layout() {
          if (!this.mirror) return;
          const e = this.cachedContentHeight;
          this.cachedContentHeight = uee(this.mirror), e !== this.cachedContentHeight && (this.cachedHeight = Math.min(this.cachedContentHeight, this.maxHeight), this.input.style.height = this.cachedHeight + "px", this._onDidHeightChange.fire(this.cachedContentHeight));
        }
        insertAtCursor(e) {
          const t = this.inputElement,
            n = t.selectionStart,
            i = t.selectionEnd,
            r = t.value;
          n !== null && i !== null && (this.value = r.substr(0, n) + e + r.substr(i), t.setSelectionRange(n + 1, n + 1), this.layout());
        }
        dispose() {
          this._hideMessage(), this.message = null, this.actionbar?.dispose(), super.dispose();
        }
      }, q1i = class extends L5 {
        constructor(e, t, n) {
          const i = k(22, null, "\u21C5"),
            r = k(23, null, "\u21C5");
          super(e, t, n), this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this.history = this._register(new V1i(n.history, 100)), this.addCurrentToHistoryOnNavigate = n.addCurrentToHistoryOnNavigate ?? !0;
          const s = () => {
            if (n.showHistoryHint && n.showHistoryHint() && !this.placeholder.endsWith(i) && !this.placeholder.endsWith(r) && this.history.getHistory().length) {
              const o = this.placeholder.endsWith(")") ? i : r,
                a = this.placeholder + o;
              n.showPlaceholderOnFocus && !yD(this.input) ? this.placeholder = a : this.setPlaceHolder(a);
            }
          };
          this._register(EU.observe(this.input, this._store, {
            attributeFilter: ["class"]
          })(o => {
            o.forEach(a => {
              a.target.textContent || s();
            });
          })), this.onfocus(this.input, () => s()), this.onblur(this.input, () => {
            const o = a => {
              if (this.placeholder.endsWith(a)) {
                const c = this.placeholder.slice(0, this.placeholder.length - a.length);
                return n.showPlaceholderOnFocus ? this.placeholder = c : this.setPlaceHolder(c), !0;
              } else return !1;
            };
            o(r) || o(i);
          });
        }
        addToHistory(e) {
          this.value && (e || this.value !== this.getCurrentValue()) && this.history.add(this.value);
        }
        prependHistory(e) {
          const t = this.getHistory();
          this.clearHistory(), e.forEach(n => {
            this.history.add(n);
          }), t.forEach(n => {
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
          let e = this.getNextValue();
          e && (e = e === this.value ? this.getNextValue() : e), this.value = e ?? "", _x(this.value ? this.value : k(24, null));
        }
        showPreviousValue() {
          this.addCurrentToHistoryOnNavigate && !this.history.has(this.value) && this.addToHistory();
          let e = this.getPreviousValue();
          e && (e = e === this.value ? this.getPreviousValue() : e), e && (this.value = e, _x(this.value));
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
      };
    }
  }),
  srl = W({
    "findInput.css"() {}
  }),
  orl,
  g9t,
  z1i = W({
    "findInput.js"() {
      "use strict";

      I(), Jt(), nrl(), sG(), QO(), Ct(), srl(), ut(), we(), Ff(), orl = k(9, null), g9t = class extends mR {
        constructor(e, t, n) {
          super(), this.fixFocusOnOptionClickEnabled = !0, this.imeSessionInProgress = !1, this.additionalTogglesDisposables = this._register(new on()), this.additionalToggles = [], this._onDidOptionChange = this._register(new be()), this.onDidOptionChange = this._onDidOptionChange.event, this._onKeyDown = this._register(new be()), this.onKeyDown = this._onKeyDown.event, this._onMouseDown = this._register(new be()), this.onMouseDown = this._onMouseDown.event, this._onInput = this._register(new be()), this.onInput = this._onInput.event, this._onKeyUp = this._register(new be()), this.onKeyUp = this._onKeyUp.event, this._onCaseSensitiveKeyDown = this._register(new be()), this.onCaseSensitiveKeyDown = this._onCaseSensitiveKeyDown.event, this._onRegexKeyDown = this._register(new be()), this.onRegexKeyDown = this._onRegexKeyDown.event, this._lastHighlightFindOptions = 0, this.placeholder = n.placeholder || "", this.validation = n.validation, this.label = n.label || orl, this.showCommonFindToggles = !!n.showCommonFindToggles;
          const i = n.appendCaseSensitiveLabel || "",
            r = n.appendWholeWordsLabel || "",
            s = n.appendRegexLabel || "",
            o = !!n.flexibleHeight,
            a = !!n.flexibleWidth,
            c = n.flexibleMaxHeight;
          this.domNode = document.createElement("div"), this.domNode.classList.add("monaco-findInput"), this.inputBox = this._register(new q1i(this.domNode, t, {
            placeholder: this.placeholder || "",
            ariaLabel: this.label || "",
            validationOptions: {
              validation: this.validation
            },
            showHistoryHint: n.showHistoryHint,
            flexibleHeight: o,
            flexibleWidth: a,
            flexibleMaxHeight: c,
            inputBoxStyles: n.inputBoxStyles,
            history: n.history,
            addCurrentToHistoryOnNavigate: n.addCurrentToHistoryOnNavigate
          }));
          const l = this._register(PV());
          if (this.showCommonFindToggles) {
            this.regex = this._register(new aps({
              appendTitle: s,
              isChecked: !1,
              hoverDelegate: l,
              ...n.toggleStyles
            })), this._register(this.regex.onChange(h => {
              this._onDidOptionChange.fire(h), !h && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
            })), this._register(this.regex.onKeyDown(h => {
              this._onRegexKeyDown.fire(h);
            })), this.wholeWords = this._register(new ops({
              appendTitle: r,
              isChecked: !1,
              hoverDelegate: l,
              ...n.toggleStyles
            })), this._register(this.wholeWords.onChange(h => {
              this._onDidOptionChange.fire(h), !h && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
            })), this.caseSensitive = this._register(new sps({
              appendTitle: i,
              isChecked: !1,
              hoverDelegate: l,
              ...n.toggleStyles
            })), this._register(this.caseSensitive.onChange(h => {
              this._onDidOptionChange.fire(h), !h && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
            })), this._register(this.caseSensitive.onKeyDown(h => {
              this._onCaseSensitiveKeyDown.fire(h);
            }));
            const u = [this.caseSensitive.domNode, this.wholeWords.domNode, this.regex.domNode];
            this.onkeydown(this.domNode, h => {
              if (h.equals(15) || h.equals(17) || h.equals(9)) {
                const p = u.indexOf(this.domNode.ownerDocument.activeElement);
                if (p >= 0) {
                  let g = -1;
                  h.equals(17) ? g = (p + 1) % u.length : h.equals(15) && (p === 0 ? g = u.length - 1 : g = p - 1), h.equals(9) ? (u[p].blur(), this.inputBox.focus()) : g >= 0 && u[g].focus(), Xc.stop(h, !0);
                }
              }
            });
          }
          this.controls = document.createElement("div"), this.controls.className = "controls", this.controls.style.display = this.showCommonFindToggles ? "" : "none", this.caseSensitive && this.controls.append(this.caseSensitive.domNode), this.wholeWords && this.controls.appendChild(this.wholeWords.domNode), this.regex && this.controls.appendChild(this.regex.domNode), this.setAdditionalToggles(n?.additionalToggles), this.controls && this.domNode.appendChild(this.controls), e?.appendChild(this.domNode), this._register(Yt(this.inputBox.inputElement, "compositionstart", u => {
            this.imeSessionInProgress = !0;
          })), this._register(Yt(this.inputBox.inputElement, "compositionend", u => {
            this.imeSessionInProgress = !1, this._onInput.fire();
          })), this.onkeydown(this.inputBox.inputElement, u => this._onKeyDown.fire(u)), this.onkeyup(this.inputBox.inputElement, u => this._onKeyUp.fire(u)), this.oninput(this.inputBox.inputElement, u => this._onInput.fire()), this.onmousedown(this.inputBox.inputElement, u => this._onMouseDown.fire(u));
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
          this.additionalToggles = [], this.additionalTogglesDisposables.value = new We();
          for (const t of e ?? []) this.additionalTogglesDisposables.value.add(t), this.controls.appendChild(t.domNode), this.additionalTogglesDisposables.value.add(t.onChange(n => {
            this._onDidOptionChange.fire(n), !n && this.fixFocusOnOptionClickEnabled && this.inputBox.focus();
          })), this.additionalToggles.push(t);
          this.additionalToggles.length > 0 && (this.controls.style.display = ""), this.updateInputBoxPadding();
        }
        updateInputBoxPadding(e = !1) {
          e ? this.inputBox.paddingRight = 0 : this.inputBox.paddingRight = (this.caseSensitive?.width() ?? 0) + (this.wholeWords?.width() ?? 0) + (this.regex?.width() ?? 0) + this.additionalToggles.reduce((t, n) => t + n.width(), 0);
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
      }, g9t.OPTION_CHANGE = "optionChange";
    }
  }),
  bR,
  HU,
  k6e,
  dvt,
  WU,
  K1i,
  GU = W({
    "tree.js"() {
      "use strict";

      I(), bR = (e => (e[e.Hidden = 0] = "Hidden", e[e.Visible = 1] = "Visible", e[e.Recurse = 2] = "Recurse", e))(bR || {}), HU = (e => (e[e.Expanded = 0] = "Expanded", e[e.Collapsed = 1] = "Collapsed", e[e.PreserveOrExpanded = 2] = "PreserveOrExpanded", e[e.PreserveOrCollapsed = 3] = "PreserveOrCollapsed", e))(HU || {}), k6e = (e => (e[e.Unknown = 0] = "Unknown", e[e.Twistie = 1] = "Twistie", e[e.Element = 2] = "Element", e[e.Filter = 3] = "Filter", e))(k6e || {}), dvt = (e => (e[e.Down = 0] = "Down", e[e.Up = 1] = "Up", e))(dvt || {}), WU = class extends Error {
        constructor(e, t) {
          super(`TreeError [${e}] ${t}`);
        }
      }, K1i = class {
        constructor(e) {
          this.fn = e, this._map = new WeakMap();
        }
        map(e) {
          let t = this._map.get(e);
          return t || (t = this.fn(e), this._map.set(e, t)), t;
        }
      };
    }
  }),
  w6e,
  eYg = W({
    "diffChange.js"() {
      "use strict";

      I(), w6e = class {
        constructor(e, t, n, i) {
          this.originalStart = e, this.originalLength = t, this.modifiedStart = n, this.modifiedLength = i;
        }
        getOriginalEnd() {
          return this.originalStart + this.originalLength;
        }
        getModifiedEnd() {
          return this.modifiedStart + this.modifiedLength;
        }
      };
    }
  })