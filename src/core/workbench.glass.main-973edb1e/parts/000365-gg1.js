gg1 = L({
    "selectBoxCustom.css"() {}
  }),
  W1t,
  LJo,
  zch,
  yci,
  Vch,
  vg1 = L({
    "selectBoxCustom.js"() {
      "use strict";

      E(), qn(), B3(), EZ(), voe(), iT(), g8t(), RW(), lR(), mRe(), OJo(), ho(), qt(), Oa(), Ve(), Ri(), gg1(), Lt(), W1t = wi, LJo = "selectOption.entry.template", zch = class {
        get templateId() {
          return LJo;
        }
        renderTemplate(t) {
          const e = Object.create(null);
          return e.root = t, e.text = gr(t, W1t(".option-text")), e.detail = gr(t, W1t(".option-detail")), e.decoratorRight = gr(t, W1t(".option-decorator-right")), e;
        }
        renderElement(t, e, n) {
          const i = n,
            r = t.text,
            s = t.detail,
            o = t.decoratorRight,
            a = t.isDisabled;
          i.text.textContent = r, i.detail.textContent = s || "", i.decoratorRight.innerText = o || "", a ? i.root.classList.add("option-disabled") : i.root.classList.remove("option-disabled");
        }
        disposeTemplate(t) {}
      }, yci = class gGn extends at {
        constructor(e, n, i, r, s) {
          super(), this.options = [], this._currentSelection = 0, this._hasDetails = !1, this._skipLayout = !1, this._sticky = !1, this._isVisible = !1, this.styles = r, this.selectBoxOptions = s || Object.create(null), typeof this.selectBoxOptions.minBottomMargin != "number" ? this.selectBoxOptions.minBottomMargin = gGn.DEFAULT_DROPDOWN_MINIMUM_BOTTOM_MARGIN : this.selectBoxOptions.minBottomMargin < 0 && (this.selectBoxOptions.minBottomMargin = 0), this.selectElement = document.createElement("select"), this.selectElement.className = "monaco-select-box monaco-select-box-dropdown-padding", typeof this.selectBoxOptions.ariaLabel == "string" && this.selectElement.setAttribute("aria-label", this.selectBoxOptions.ariaLabel), typeof this.selectBoxOptions.ariaDescription == "string" && this.selectElement.setAttribute("aria-description", this.selectBoxOptions.ariaDescription), this._onDidSelect = new Ze(), this._register(this._onDidSelect), this.registerListeners(), this.constructSelectDropDown(i), this.selected = n || 0, e && this.setOptions(e, n), this.initStyleSheet();
        }
        setTitle(e) {
          !this._hover && e ? this._hover = this._register(lB().setupManagedHover(m2("mouse"), this.selectElement, e)) : this._hover && this._hover.update(e);
        }
        getHeight() {
          return 22;
        }
        getTemplateId() {
          return LJo;
        }
        constructSelectDropDown(e) {
          this.contextViewProvider = e, this.selectDropDownContainer = wi(".monaco-select-box-dropdown-container"), this.selectDropDownContainer.classList.add("monaco-select-box-dropdown-padding"), this.selectionDetailsPane = gr(this.selectDropDownContainer, W1t(".select-box-details-pane"));
          const n = gr(this.selectDropDownContainer, W1t(".select-box-dropdown-container-width-control")),
            i = gr(n, W1t(".width-control-div"));
          this.widthControlElement = document.createElement("span"), this.widthControlElement.className = "option-text-width-control", gr(i, this.widthControlElement), this._dropDownPosition = 0, this.styleElement = mP(this.selectDropDownContainer), this.selectDropDownContainer.setAttribute("draggable", "true"), this._register(si(this.selectDropDownContainer, Mr.DRAG_START, r => {
            Md.stop(r, !0);
          }));
        }
        registerListeners() {
          this._register(X0(this.selectElement, "change", n => {
            this.selected = n.target.selectedIndex, this._onDidSelect.fire({
              index: n.target.selectedIndex,
              selected: n.target.value
            }), this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text);
          })), this._register(si(this.selectElement, Mr.CLICK, n => {
            Md.stop(n), this._isVisible ? this.hideSelectDropDown(!0) : this.showSelectDropDown();
          })), this._register(si(this.selectElement, Mr.MOUSE_DOWN, n => {
            Md.stop(n);
          }));
          let e;
          this._register(si(this.selectElement, "touchstart", n => {
            e = this._isVisible;
          })), this._register(si(this.selectElement, "touchend", n => {
            Md.stop(n), e ? this.hideSelectDropDown(!0) : this.showSelectDropDown();
          })), this._register(si(this.selectElement, Mr.KEY_DOWN, n => {
            const i = new tv(n);
            let r = !1;
            vr ? (i.keyCode === 18 || i.keyCode === 16 || i.keyCode === 10 || i.keyCode === 3) && (r = !0) : (i.keyCode === 18 && i.altKey || i.keyCode === 16 && i.altKey || i.keyCode === 10 || i.keyCode === 3) && (r = !0), r && (this.showSelectDropDown(), Md.stop(n, !0));
          }));
        }
        get onDidSelect() {
          return this._onDidSelect.event;
        }
        setOptions(e, n) {
          dm(this.options, e, Ych) || (this.options = e, this.selectElement.options.length = 0, this._hasDetails = !1, this._cachedMaxDetailsHeight = void 0, this.options.forEach((i, r) => {
            this.selectElement.add(this.createOption(i.text, r, i.isDisabled)), typeof i.description == "string" && (this._hasDetails = !0);
          })), n !== void 0 && (this.select(n), this._currentSelection = this.selected);
        }
        setEnabled(e) {
          this.selectElement.disabled = !e;
        }
        setOptionsList() {
          this.selectList?.splice(0, this.selectList.length, this.options);
        }
        select(e) {
          e >= 0 && e < this.options.length ? this.selected = e : e > this.options.length - 1 ? this.select(this.options.length - 1) : this.selected < 0 && (this.selected = 0), this.selectElement.selectedIndex = this.selected, this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text);
        }
        setAriaLabel(e) {
          this.selectBoxOptions.ariaLabel = e, this.selectElement.setAttribute("aria-label", this.selectBoxOptions.ariaLabel);
        }
        focus() {
          this.selectElement && (this.selectElement.tabIndex = 0, this.selectElement.focus());
        }
        blur() {
          this.selectElement && (this.selectElement.tabIndex = -1, this.selectElement.blur());
        }
        setFocusable(e) {
          this.selectElement.tabIndex = e ? 0 : -1;
        }
        render(e) {
          this.container = e, e.classList.add("select-container"), e.appendChild(this.selectElement), this.styleSelectElement();
        }
        initStyleSheet() {
          const e = [];
          this.styles.listFocusBackground && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.focused { background-color: ${this.styles.listFocusBackground} !important; }`), this.styles.listFocusForeground && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.focused { color: ${this.styles.listFocusForeground} !important; }`), this.styles.decoratorRightForeground && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.focused) .option-decorator-right { color: ${this.styles.decoratorRightForeground}; }`), this.styles.selectBackground && this.styles.selectBorder && this.styles.selectBorder !== this.styles.selectBackground ? (e.push(`.monaco-select-box-dropdown-container { border: 1px solid ${this.styles.selectBorder} } `), e.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-top { border-top: 1px solid ${this.styles.selectBorder} } `), e.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-bottom { border-bottom: 1px solid ${this.styles.selectBorder} } `)) : this.styles.selectListBorder && (e.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-top { border-top: 1px solid ${this.styles.selectListBorder} } `), e.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-bottom { border-bottom: 1px solid ${this.styles.selectListBorder} } `)), this.styles.listHoverForeground && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.option-disabled):not(.focused):hover { color: ${this.styles.listHoverForeground} !important; }`), this.styles.listHoverBackground && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.option-disabled):not(.focused):hover { background-color: ${this.styles.listHoverBackground} !important; }`), this.styles.listFocusOutline && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.focused { outline: 1.6px dotted ${this.styles.listFocusOutline} !important; outline-offset: -1.6px !important; }`), this.styles.listHoverOutline && e.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.option-disabled):not(.focused):hover { outline: 1.6px dashed ${this.styles.listHoverOutline} !important; outline-offset: -1.6px !important; }`), e.push(".monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.option-disabled.focused { background-color: transparent !important; color: inherit !important; outline: none !important; }"), e.push(".monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.option-disabled:hover { background-color: transparent !important; color: inherit !important; outline: none !important; }"), this.styleElement.textContent = e.join(`
`);
        }
        styleSelectElement() {
          const e = this.styles.selectBackground ?? "",
            n = this.styles.selectForeground ?? "",
            i = this.styles.selectBorder ?? "";
          this.selectElement.style.backgroundColor = e, this.selectElement.style.color = n, this.selectElement.style.borderColor = i;
        }
        styleList() {
          const e = this.styles.selectBackground ?? "",
            n = SHe(this.styles.selectListBackground, e);
          this.selectDropDownListContainer.style.backgroundColor = n, this.selectionDetailsPane.style.backgroundColor = n;
          const i = this.styles.focusBorder ?? "";
          this.selectDropDownContainer.style.outlineColor = i, this.selectDropDownContainer.style.outlineOffset = "-1px", this.selectList.style(this.styles);
        }
        createOption(e, n, i) {
          const r = document.createElement("option");
          return r.value = e, r.text = e, r.disabled = !!i, r;
        }
        showSelectDropDown() {
          this.selectionDetailsPane.innerText = "", !(!this.contextViewProvider || this._isVisible) && (this.createSelectList(this.selectDropDownContainer), this.setOptionsList(), this.contextViewProvider.showContextView({
            getAnchor: () => this.selectElement,
            render: e => this.renderSelectDropDown(e, !0),
            layout: () => {
              this.layoutSelectDropDown();
            },
            onHide: () => {
              this.selectDropDownContainer.classList.remove("visible"), this.selectElement.classList.remove("synthetic-focus");
            },
            anchorPosition: this._dropDownPosition
          }, this.selectBoxOptions.optionsAsChildren ? this.container : void 0), this._isVisible = !0, this.hideSelectDropDown(!1), this.contextViewProvider.showContextView({
            getAnchor: () => this.selectElement,
            render: e => this.renderSelectDropDown(e),
            layout: () => this.layoutSelectDropDown(),
            onHide: () => {
              this.selectDropDownContainer.classList.remove("visible"), this.selectElement.classList.remove("synthetic-focus");
            },
            anchorPosition: this._dropDownPosition
          }, this.selectBoxOptions.optionsAsChildren ? this.container : void 0), this._currentSelection = this.selected, this._isVisible = !0, this.selectElement.setAttribute("aria-expanded", "true"));
        }
        hideSelectDropDown(e) {
          !this.contextViewProvider || !this._isVisible || (this._isVisible = !1, this.selectElement.setAttribute("aria-expanded", "false"), e && this.selectElement.focus(), this.contextViewProvider.hideContextView());
        }
        renderSelectDropDown(e, n) {
          return e.appendChild(this.selectDropDownContainer), this.layoutSelectDropDown(n), {
            dispose: () => {
              this.selectDropDownContainer.remove();
            }
          };
        }
        measureMaxDetailsHeight() {
          let e = 0;
          return this.options.forEach((n, i) => {
            this.updateDetail(i), this.selectionDetailsPane.offsetHeight > e && (e = this.selectionDetailsPane.offsetHeight);
          }), e;
        }
        layoutSelectDropDown(e) {
          if (this._skipLayout) return !1;
          if (this.selectList) {
            this.selectDropDownContainer.classList.add("visible");
            const n = Qr(this.selectElement),
              i = Ox(this.selectElement),
              r = Qr(this.selectElement).getComputedStyle(this.selectElement),
              s = parseFloat(r.getPropertyValue("--dropdown-padding-top")) + parseFloat(r.getPropertyValue("--dropdown-padding-bottom")),
              o = n.innerHeight - i.top - i.height - (this.selectBoxOptions.minBottomMargin || 0),
              a = i.top - gGn.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN,
              l = this.selectElement.offsetWidth,
              c = this.setWidthControlElement(this.widthControlElement),
              u = Math.max(c, Math.round(l)).toString() + "px";
            this.selectDropDownContainer.style.width = u, this.selectList.getHTMLElement().style.height = "", this.selectList.layout();
            let d = this.selectList.contentHeight;
            this._hasDetails && this._cachedMaxDetailsHeight === void 0 && (this._cachedMaxDetailsHeight = this.measureMaxDetailsHeight());
            const h = this._hasDetails ? this._cachedMaxDetailsHeight : 0,
              p = d + s + h,
              f = Math.floor((o - s - h) / this.getHeight()),
              g = Math.floor((a - s - h) / this.getHeight());
            if (e) return i.top + i.height > n.innerHeight - 22 || i.top < gGn.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN || f < 1 && g < 1 ? !1 : (f < gGn.DEFAULT_MINIMUM_VISIBLE_OPTIONS && g > f && this.options.length > f ? (this._dropDownPosition = 1, this.selectDropDownListContainer.remove(), this.selectionDetailsPane.remove(), this.selectDropDownContainer.appendChild(this.selectionDetailsPane), this.selectDropDownContainer.appendChild(this.selectDropDownListContainer), this.selectionDetailsPane.classList.remove("border-top"), this.selectionDetailsPane.classList.add("border-bottom")) : (this._dropDownPosition = 0, this.selectDropDownListContainer.remove(), this.selectionDetailsPane.remove(), this.selectDropDownContainer.appendChild(this.selectDropDownListContainer), this.selectDropDownContainer.appendChild(this.selectionDetailsPane), this.selectionDetailsPane.classList.remove("border-bottom"), this.selectionDetailsPane.classList.add("border-top")), !0);
            if (i.top + i.height > n.innerHeight - 22 || i.top < gGn.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN || this._dropDownPosition === 0 && f < 1 || this._dropDownPosition === 1 && g < 1) return this.hideSelectDropDown(!0), !1;
            if (this._dropDownPosition === 0) {
              if (this._isVisible && f + g < 1) return this.hideSelectDropDown(!0), !1;
              p > o && (d = f * this.getHeight());
            } else p > a && (d = g * this.getHeight());
            return this.selectList.layout(d), this.selectList.domFocus(), this.selectList.length > 0 && (this.selectList.setFocus([this.selected || 0]), this.selectList.reveal(this.selectList.getFocus()[0] || 0)), this._hasDetails ? (this.selectList.getHTMLElement().style.height = d + s + "px", this.selectDropDownContainer.style.height = "") : this.selectDropDownContainer.style.height = d + s + "px", this.updateDetail(this.selected), this.selectDropDownContainer.style.width = u, this.selectDropDownListContainer.setAttribute("tabindex", "0"), this.selectElement.classList.add("synthetic-focus"), this.selectDropDownContainer.classList.add("synthetic-focus"), !0;
          } else return !1;
        }
        setWidthControlElement(e) {
          let n = 0;
          if (e) {
            let i = 0,
              r = 0;
            this.options.forEach((s, o) => {
              const a = s.detail ? s.detail.length : 0,
                l = s.decoratorRight ? s.decoratorRight.length : 0,
                c = s.text.length + a + l;
              c > r && (i = o, r = c);
            }), e.textContent = this.options[i].text + (this.options[i].decoratorRight ? this.options[i].decoratorRight + " " : ""), n = Bj(e);
          }
          return n;
        }
        createSelectList(e) {
          if (this.selectList) return;
          this.selectDropDownListContainer = gr(e, W1t(".select-box-dropdown-list-container")), this.listRenderer = new zch(), this.selectList = this._register(new F6("SelectBoxCustom", this.selectDropDownListContainer, this, [this.listRenderer], {
            useShadows: !1,
            verticalScrollMode: 3,
            keyboardSupport: !1,
            mouseSupport: !1,
            accessibilityProvider: {
              getAriaLabel: r => {
                let s = r.text;
                return r.detail && (s += `. ${r.detail}`), r.decoratorRight && (s += `. ${r.decoratorRight}`), r.description && (s += `. ${r.description}`), s;
              },
              getWidgetAriaLabel: () => D(28, null),
              getRole: () => vr ? "" : "option",
              getWidgetRole: () => "listbox"
            }
          })), this.selectBoxOptions.ariaLabel && (this.selectList.ariaLabel = this.selectBoxOptions.ariaLabel);
          const n = this._register(new Yf(this.selectDropDownListContainer, "keydown")),
            i = sn.chain(n.event, r => r.filter(() => this.selectList.length > 0).map(s => new tv(s)));
          this._register(sn.chain(i, r => r.filter(s => s.keyCode === 3))(this.onEnter, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 2))(this.onEnter, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 9))(this.onEscape, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 16))(this.onUpArrow, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 18))(this.onDownArrow, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 12))(this.onPageDown, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 11))(this.onPageUp, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 14))(this.onHome, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode === 13))(this.onEnd, this)), this._register(sn.chain(i, r => r.filter(s => s.keyCode >= 21 && s.keyCode <= 56 || s.keyCode >= 85 && s.keyCode <= 113))(this.onCharacter, this)), this._register(si(this.selectList.getHTMLElement(), Mr.POINTER_UP, r => this.onPointerUp(r))), this._register(this.selectList.onMouseOver(r => typeof r.index < "u" && this.selectList.setFocus([r.index]))), this._register(this.selectList.onDidChangeFocus(r => this.onListFocus(r))), this._register(si(this.selectDropDownContainer, Mr.FOCUS_OUT, r => {
            !this._isVisible || iI(r.relatedTarget, this.selectDropDownContainer) || this.onListBlur();
          })), this.selectList.getHTMLElement().setAttribute("aria-label", this.selectBoxOptions.ariaLabel || ""), this.selectList.getHTMLElement().setAttribute("aria-expanded", "true"), this.styleList();
        }
        onPointerUp(e) {
          if (!this.selectList.length) return;
          Md.stop(e);
          const n = e.target;
          if (!n || n.classList.contains("slider")) return;
          const i = n.closest(".monaco-list-row");
          if (!i) return;
          const r = Number(i.getAttribute("data-index")),
            s = i.classList.contains("option-disabled");
          r >= 0 && r < this.options.length && !s && (this.selected = r, this.select(this.selected), this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selectList.getFocus()[0]), this.selected !== this._currentSelection && (this._currentSelection = this.selected, this._onDidSelect.fire({
            index: this.selectElement.selectedIndex,
            selected: this.options[this.selected].text
          }), this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text)), this.hideSelectDropDown(!0));
        }
        onListBlur() {
          this._sticky || (this.selected !== this._currentSelection && this.select(this._currentSelection), this.hideSelectDropDown(!1));
        }
        renderDescriptionMarkdown(e, n) {
          const i = s => {
              for (let o = 0; o < s.childNodes.length; o++) {
                const a = s.childNodes.item(o);
                (a.tagName && a.tagName.toLowerCase()) === "img" ? a.remove() : i(a);
              }
            },
            r = pci({
              value: e,
              supportThemeIcons: !0
            }, {
              actionHandler: n
            });
          return r.element.classList.add("select-box-description-markdown"), i(r.element), r.element;
        }
        onListFocus(e) {
          !this._isVisible || !this._hasDetails || this.updateDetail(e.indexes[0]);
        }
        updateDetail(e) {
          this.selectionDetailsPane.innerText = "";
          const n = this.options[e],
            i = n?.description ?? "",
            r = n?.descriptionIsMarkdown ?? !1;
          if (i) {
            if (r) {
              const s = n.descriptionMarkdownActionHandler;
              this.selectionDetailsPane.appendChild(this.renderDescriptionMarkdown(i, s));
            } else this.selectionDetailsPane.innerText = i;
            this.selectionDetailsPane.style.display = "block";
          } else this.selectionDetailsPane.style.display = "none";
          this._skipLayout = !0, this.contextViewProvider.layout(), this._skipLayout = !1;
        }
        onEscape(e) {
          Md.stop(e), this.select(this._currentSelection), this.hideSelectDropDown(!0);
        }
        onEnter(e) {
          Md.stop(e), this.selected !== this._currentSelection && (this._currentSelection = this.selected, this._onDidSelect.fire({
            index: this.selectElement.selectedIndex,
            selected: this.options[this.selected].text
          }), this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text)), this.hideSelectDropDown(!0);
        }
        onDownArrow(e) {
          if (this.selected < this.options.length - 1) {
            Md.stop(e, !0);
            const n = this.options[this.selected + 1].isDisabled;
            if (n && this.options.length > this.selected + 2) this.selected += 2;else {
              if (n) return;
              this.selected++;
            }
            this.select(this.selected), this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selectList.getFocus()[0]);
          }
        }
        onUpArrow(e) {
          this.selected > 0 && (Md.stop(e, !0), this.options[this.selected - 1].isDisabled && this.selected > 1 ? this.selected -= 2 : this.selected--, this.select(this.selected), this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selectList.getFocus()[0]));
        }
        onPageUp(e) {
          Md.stop(e), this.selectList.focusPreviousPage(), setTimeout(() => {
            this.selected = this.selectList.getFocus()[0], this.options[this.selected].isDisabled && this.selected < this.options.length - 1 && (this.selected++, this.selectList.setFocus([this.selected])), this.selectList.reveal(this.selected), this.select(this.selected);
          }, 1);
        }
        onPageDown(e) {
          Md.stop(e), this.selectList.focusNextPage(), setTimeout(() => {
            this.selected = this.selectList.getFocus()[0], this.options[this.selected].isDisabled && this.selected > 0 && (this.selected--, this.selectList.setFocus([this.selected])), this.selectList.reveal(this.selected), this.select(this.selected);
          }, 1);
        }
        onHome(e) {
          Md.stop(e), !(this.options.length < 2) && (this.selected = 0, this.options[this.selected].isDisabled && this.selected > 1 && this.selected++, this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selected), this.select(this.selected));
        }
        onEnd(e) {
          Md.stop(e), !(this.options.length < 2) && (this.selected = this.options.length - 1, this.options[this.selected].isDisabled && this.selected > 1 && this.selected--, this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selected), this.select(this.selected));
        }
        onCharacter(e) {
          const n = D6.toString(e.keyCode);
          let i = -1;
          for (let r = 0; r < this.options.length - 1; r++) if (i = (r + this.selected + 1) % this.options.length, this.options[i].text.charAt(0).toUpperCase() === n && !this.options[i].isDisabled) {
            this.select(i), this.selectList.setFocus([i]), this.selectList.reveal(this.selectList.getFocus()[0]), Md.stop(e);
            break;
          }
        }
        dispose() {
          this.hideSelectDropDown(!1), super.dispose();
        }
      }, yci.DEFAULT_DROPDOWN_MINIMUM_BOTTOM_MARGIN = 32, yci.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN = 2, yci.DEFAULT_MINIMUM_VISIBLE_OPTIONS = 3, Vch = yci;
    }
  }),
  Kch,
  _g1 = L({
    "selectBoxNative.js"() {
      "use strict";

      E(), qn(), lO(), OJo(), ho(), qt(), Ve(), Ri(), Kch = class extends at {
        constructor(t, e, n, i) {
          super(), this.selected = 0, this.selectBoxOptions = i || Object.create(null), this.options = [], this.selectElement = document.createElement("select"), this.selectElement.className = "monaco-select-box", typeof this.selectBoxOptions.ariaLabel == "string" && this.selectElement.setAttribute("aria-label", this.selectBoxOptions.ariaLabel), typeof this.selectBoxOptions.ariaDescription == "string" && this.selectElement.setAttribute("aria-description", this.selectBoxOptions.ariaDescription), this._onDidSelect = this._register(new Ze()), this.styles = n, this.registerListeners(), this.setOptions(t, e);
        }
        registerListeners() {
          this._register(dM.addTarget(this.selectElement)), [m1.Tap].forEach(t => {
            this._register(si(this.selectElement, t, e => {
              this.selectElement.focus();
            }));
          }), this._register(X0(this.selectElement, "click", t => {
            Md.stop(t, !0);
          })), this._register(X0(this.selectElement, "change", t => {
            this.selectElement.title = t.target.value, this._onDidSelect.fire({
              index: t.target.selectedIndex,
              selected: t.target.value
            });
          })), this._register(X0(this.selectElement, "keydown", t => {
            let e = !1;
            vr ? (t.keyCode === 18 || t.keyCode === 16 || t.keyCode === 10) && (e = !0) : (t.keyCode === 18 && t.altKey || t.keyCode === 10 || t.keyCode === 3) && (e = !0), e && t.stopPropagation();
          }));
        }
        get onDidSelect() {
          return this._onDidSelect.event;
        }
        setOptions(t, e) {
          (!this.options || !dm(this.options, t, Ych)) && (this.options = t, this.selectElement.options.length = 0, this.options.forEach((n, i) => {
            this.selectElement.add(this.createOption(n.text, i, n.isDisabled));
          })), e !== void 0 && this.select(e);
        }
        select(t) {
          this.options.length === 0 ? this.selected = 0 : t >= 0 && t < this.options.length ? this.selected = t : t > this.options.length - 1 ? this.select(this.options.length - 1) : this.selected < 0 && (this.selected = 0), this.selectElement.selectedIndex = this.selected, this.selected < this.options.length && typeof this.options[this.selected].text == "string" ? this.selectElement.title = this.options[this.selected].text : this.selectElement.title = "";
        }
        setAriaLabel(t) {
          this.selectBoxOptions.ariaLabel = t, this.selectElement.setAttribute("aria-label", t);
        }
        focus() {
          this.selectElement && (this.selectElement.tabIndex = 0, this.selectElement.focus());
        }
        blur() {
          this.selectElement && (this.selectElement.tabIndex = -1, this.selectElement.blur());
        }
        setEnabled(t) {
          this.selectElement.disabled = !t;
        }
        setFocusable(t) {
          this.selectElement.tabIndex = t ? 0 : -1;
        }
        render(t) {
          t.classList.add("select-container"), t.appendChild(this.selectElement), this.setOptions(this.options, this.selected), this.applyStyles();
        }
        style(t) {
          this.styles = t, this.applyStyles();
        }
        applyStyles() {
          this.selectElement && (this.selectElement.style.backgroundColor = this.styles.selectBackground ?? "", this.selectElement.style.color = this.styles.selectForeground ?? "", this.selectElement.style.borderColor = this.styles.selectBorder ?? "");
        }
        createOption(t, e, n) {
          const i = document.createElement("option");
          return i.value = t, i.text = t, i.disabled = !!n, i;
        }
      };
    }
  }),
  bg1 = L({
    "selectBox.css"() {}
  })