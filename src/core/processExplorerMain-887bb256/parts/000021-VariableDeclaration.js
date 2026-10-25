var Ci = ie,
  jd = "selectOption.entry.template",
  K2 = class {
    get templateId() {
      return jd;
    }
    renderTemplate(e) {
      const t = Object.create(null);
      return t.root = e, t.text = Z(e, Ci(".option-text")), t.detail = Z(e, Ci(".option-detail")), t.decoratorRight = Z(e, Ci(".option-decorator-right")), t;
    }
    renderElement(e, t, i) {
      const s = i,
        n = e.text,
        r = e.detail,
        o = e.decoratorRight,
        a = e.isDisabled;
      s.text.textContent = n, s.detail.textContent = r || "", s.decoratorRight.innerText = o || "", a ? s.root.classList.add("option-disabled") : s.root.classList.remove("option-disabled");
    }
    disposeTemplate(e) {}
  },
  wa = class hs extends ee {
    constructor(t, i, s, n, r) {
      super(), this.options = [], this._currentSelection = 0, this._hasDetails = !1, this._skipLayout = !1, this._sticky = !1, this._isVisible = !1, this.styles = n, this.selectBoxOptions = r || Object.create(null), typeof this.selectBoxOptions.minBottomMargin != "number" ? this.selectBoxOptions.minBottomMargin = hs.DEFAULT_DROPDOWN_MINIMUM_BOTTOM_MARGIN : this.selectBoxOptions.minBottomMargin < 0 && (this.selectBoxOptions.minBottomMargin = 0), this.selectElement = document.createElement("select"), this.selectElement.className = "monaco-select-box monaco-select-box-dropdown-padding", typeof this.selectBoxOptions.ariaLabel == "string" && this.selectElement.setAttribute("aria-label", this.selectBoxOptions.ariaLabel), typeof this.selectBoxOptions.ariaDescription == "string" && this.selectElement.setAttribute("aria-description", this.selectBoxOptions.ariaDescription), this._onDidSelect = new L(), this._register(this._onDidSelect), this.registerListeners(), this.constructSelectDropDown(s), this.selected = i || 0, t && this.setOptions(t, i), this.initStyleSheet();
    }
    setTitle(t) {
      !this._hover && t ? this._hover = this._register(ar().setupManagedHover(Ji("mouse"), this.selectElement, t)) : this._hover && this._hover.update(t);
    }
    getHeight() {
      return 22;
    }
    getTemplateId() {
      return jd;
    }
    constructSelectDropDown(t) {
      this.contextViewProvider = t, this.selectDropDownContainer = ie(".monaco-select-box-dropdown-container"), this.selectDropDownContainer.classList.add("monaco-select-box-dropdown-padding"), this.selectionDetailsPane = Z(this.selectDropDownContainer, Ci(".select-box-details-pane"));
      const i = Z(this.selectDropDownContainer, Ci(".select-box-dropdown-container-width-control")),
        s = Z(i, Ci(".width-control-div"));
      this.widthControlElement = document.createElement("span"), this.widthControlElement.className = "option-text-width-control", Z(s, this.widthControlElement), this._dropDownPosition = 0, this.styleElement = Ns(this.selectDropDownContainer), this.selectDropDownContainer.setAttribute("draggable", "true"), this._register(O(this.selectDropDownContainer, Y.DRAG_START, n => {
        fe.stop(n, !0);
      }));
    }
    registerListeners() {
      this._register(Vn(this.selectElement, "change", i => {
        this.selected = i.target.selectedIndex, this._onDidSelect.fire({
          index: i.target.selectedIndex,
          selected: i.target.value
        }), this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text);
      })), this._register(O(this.selectElement, Y.CLICK, i => {
        fe.stop(i), this._isVisible ? this.hideSelectDropDown(!0) : this.showSelectDropDown();
      })), this._register(O(this.selectElement, Y.MOUSE_DOWN, i => {
        fe.stop(i);
      }));
      let t;
      this._register(O(this.selectElement, "touchstart", i => {
        t = this._isVisible;
      })), this._register(O(this.selectElement, "touchend", i => {
        fe.stop(i), t ? this.hideSelectDropDown(!0) : this.showSelectDropDown();
      })), this._register(O(this.selectElement, Y.KEY_DOWN, i => {
        const s = new Oe(i);
        let n = !1;
        Pe ? (s.keyCode === 18 || s.keyCode === 16 || s.keyCode === 10 || s.keyCode === 3) && (n = !0) : (s.keyCode === 18 && s.altKey || s.keyCode === 16 && s.altKey || s.keyCode === 10 || s.keyCode === 3) && (n = !0), n && (this.showSelectDropDown(), fe.stop(i, !0));
      }));
    }
    get onDidSelect() {
      return this._onDidSelect.event;
    }
    setOptions(t, i) {
      vs(this.options, t, Y2) || (this.options = t, this.selectElement.options.length = 0, this._hasDetails = !1, this._cachedMaxDetailsHeight = void 0, this.options.forEach((s, n) => {
        this.selectElement.add(this.createOption(s.text, n, s.isDisabled)), typeof s.description == "string" && (this._hasDetails = !0);
      })), i !== void 0 && (this.select(i), this._currentSelection = this.selected);
    }
    setEnabled(t) {
      this.selectElement.disabled = !t;
    }
    setOptionsList() {
      this.selectList?.splice(0, this.selectList.length, this.options);
    }
    select(t) {
      t >= 0 && t < this.options.length ? this.selected = t : t > this.options.length - 1 ? this.select(this.options.length - 1) : this.selected < 0 && (this.selected = 0), this.selectElement.selectedIndex = this.selected, this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text);
    }
    setAriaLabel(t) {
      this.selectBoxOptions.ariaLabel = t, this.selectElement.setAttribute("aria-label", this.selectBoxOptions.ariaLabel);
    }
    focus() {
      this.selectElement && (this.selectElement.tabIndex = 0, this.selectElement.focus());
    }
    blur() {
      this.selectElement && (this.selectElement.tabIndex = -1, this.selectElement.blur());
    }
    setFocusable(t) {
      this.selectElement.tabIndex = t ? 0 : -1;
    }
    render(t) {
      this.container = t, t.classList.add("select-container"), t.appendChild(this.selectElement), this.styleSelectElement();
    }
    initStyleSheet() {
      const t = [];
      this.styles.listFocusBackground && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.focused { background-color: ${this.styles.listFocusBackground} !important; }`), this.styles.listFocusForeground && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.focused { color: ${this.styles.listFocusForeground} !important; }`), this.styles.decoratorRightForeground && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.focused) .option-decorator-right { color: ${this.styles.decoratorRightForeground}; }`), this.styles.selectBackground && this.styles.selectBorder && this.styles.selectBorder !== this.styles.selectBackground ? (t.push(`.monaco-select-box-dropdown-container { border: 1px solid ${this.styles.selectBorder} } `), t.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-top { border-top: 1px solid ${this.styles.selectBorder} } `), t.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-bottom { border-bottom: 1px solid ${this.styles.selectBorder} } `)) : this.styles.selectListBorder && (t.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-top { border-top: 1px solid ${this.styles.selectListBorder} } `), t.push(`.monaco-select-box-dropdown-container > .select-box-details-pane.border-bottom { border-bottom: 1px solid ${this.styles.selectListBorder} } `)), this.styles.listHoverForeground && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.option-disabled):not(.focused):hover { color: ${this.styles.listHoverForeground} !important; }`), this.styles.listHoverBackground && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.option-disabled):not(.focused):hover { background-color: ${this.styles.listHoverBackground} !important; }`), this.styles.listFocusOutline && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.focused { outline: 1.6px dotted ${this.styles.listFocusOutline} !important; outline-offset: -1.6px !important; }`), this.styles.listHoverOutline && t.push(`.monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row:not(.option-disabled):not(.focused):hover { outline: 1.6px dashed ${this.styles.listHoverOutline} !important; outline-offset: -1.6px !important; }`), t.push(".monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.option-disabled.focused { background-color: transparent !important; color: inherit !important; outline: none !important; }"), t.push(".monaco-select-box-dropdown-container > .select-box-dropdown-list-container .monaco-list .monaco-list-row.option-disabled:hover { background-color: transparent !important; color: inherit !important; outline: none !important; }"), this.styleElement.textContent = t.join(`
`);
    }
    styleSelectElement() {
      const t = this.styles.selectBackground ?? "",
        i = this.styles.selectForeground ?? "",
        s = this.styles.selectBorder ?? "";
      this.selectElement.style.backgroundColor = t, this.selectElement.style.color = i, this.selectElement.style.borderColor = s;
    }
    styleList() {
      const t = this.styles.selectBackground ?? "",
        i = Pt(this.styles.selectListBackground, t);
      this.selectDropDownListContainer.style.backgroundColor = i, this.selectionDetailsPane.style.backgroundColor = i;
      const s = this.styles.focusBorder ?? "";
      this.selectDropDownContainer.style.outlineColor = s, this.selectDropDownContainer.style.outlineOffset = "-1px", this.selectList.style(this.styles);
    }
    createOption(t, i, s) {
      const n = document.createElement("option");
      return n.value = t, n.text = t, n.disabled = !!s, n;
    }
    showSelectDropDown() {
      this.selectionDetailsPane.innerText = "", !(!this.contextViewProvider || this._isVisible) && (this.createSelectList(this.selectDropDownContainer), this.setOptionsList(), this.contextViewProvider.showContextView({
        getAnchor: () => this.selectElement,
        render: t => this.renderSelectDropDown(t, !0),
        layout: () => {
          this.layoutSelectDropDown();
        },
        onHide: () => {
          this.selectDropDownContainer.classList.remove("visible"), this.selectElement.classList.remove("synthetic-focus");
        },
        anchorPosition: this._dropDownPosition
      }, this.selectBoxOptions.optionsAsChildren ? this.container : void 0), this._isVisible = !0, this.hideSelectDropDown(!1), this.contextViewProvider.showContextView({
        getAnchor: () => this.selectElement,
        render: t => this.renderSelectDropDown(t),
        layout: () => this.layoutSelectDropDown(),
        onHide: () => {
          this.selectDropDownContainer.classList.remove("visible"), this.selectElement.classList.remove("synthetic-focus");
        },
        anchorPosition: this._dropDownPosition
      }, this.selectBoxOptions.optionsAsChildren ? this.container : void 0), this._currentSelection = this.selected, this._isVisible = !0, this.selectElement.setAttribute("aria-expanded", "true"));
    }
    hideSelectDropDown(t) {
      !this.contextViewProvider || !this._isVisible || (this._isVisible = !1, this.selectElement.setAttribute("aria-expanded", "false"), t && this.selectElement.focus(), this.contextViewProvider.hideContextView());
    }
    renderSelectDropDown(t, i) {
      return t.appendChild(this.selectDropDownContainer), this.layoutSelectDropDown(i), {
        dispose: () => {
          this.selectDropDownContainer.remove();
        }
      };
    }
    measureMaxDetailsHeight() {
      let t = 0;
      return this.options.forEach((i, s) => {
        this.updateDetail(s), this.selectionDetailsPane.offsetHeight > t && (t = this.selectionDetailsPane.offsetHeight);
      }), t;
    }
    layoutSelectDropDown(t) {
      if (this._skipLayout) return !1;
      if (this.selectList) {
        this.selectDropDownContainer.classList.add("visible");
        const i = oe(this.selectElement),
          s = Oh(this.selectElement),
          n = oe(this.selectElement).getComputedStyle(this.selectElement),
          r = parseFloat(n.getPropertyValue("--dropdown-padding-top")) + parseFloat(n.getPropertyValue("--dropdown-padding-bottom")),
          o = i.innerHeight - s.top - s.height - (this.selectBoxOptions.minBottomMargin || 0),
          a = s.top - hs.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN,
          c = this.selectElement.offsetWidth,
          h = this.setWidthControlElement(this.widthControlElement),
          d = Math.max(h, Math.round(c)).toString() + "px";
        this.selectDropDownContainer.style.width = d, this.selectList.getHTMLElement().style.height = "", this.selectList.layout();
        let u = this.selectList.contentHeight;
        this._hasDetails && this._cachedMaxDetailsHeight === void 0 && (this._cachedMaxDetailsHeight = this.measureMaxDetailsHeight());
        const f = this._hasDetails ? this._cachedMaxDetailsHeight : 0,
          p = u + r + f,
          m = Math.floor((o - r - f) / this.getHeight()),
          _ = Math.floor((a - r - f) / this.getHeight());
        if (t) return s.top + s.height > i.innerHeight - 22 || s.top < hs.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN || m < 1 && _ < 1 ? !1 : (m < hs.DEFAULT_MINIMUM_VISIBLE_OPTIONS && _ > m && this.options.length > m ? (this._dropDownPosition = 1, this.selectDropDownListContainer.remove(), this.selectionDetailsPane.remove(), this.selectDropDownContainer.appendChild(this.selectionDetailsPane), this.selectDropDownContainer.appendChild(this.selectDropDownListContainer), this.selectionDetailsPane.classList.remove("border-top"), this.selectionDetailsPane.classList.add("border-bottom")) : (this._dropDownPosition = 0, this.selectDropDownListContainer.remove(), this.selectionDetailsPane.remove(), this.selectDropDownContainer.appendChild(this.selectDropDownListContainer), this.selectDropDownContainer.appendChild(this.selectionDetailsPane), this.selectionDetailsPane.classList.remove("border-bottom"), this.selectionDetailsPane.classList.add("border-top")), !0);
        if (s.top + s.height > i.innerHeight - 22 || s.top < hs.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN || this._dropDownPosition === 0 && m < 1 || this._dropDownPosition === 1 && _ < 1) return this.hideSelectDropDown(!0), !1;
        if (this._dropDownPosition === 0) {
          if (this._isVisible && m + _ < 1) return this.hideSelectDropDown(!0), !1;
          p > o && (u = m * this.getHeight());
        } else p > a && (u = _ * this.getHeight());
        return this.selectList.layout(u), this.selectList.domFocus(), this.selectList.length > 0 && (this.selectList.setFocus([this.selected || 0]), this.selectList.reveal(this.selectList.getFocus()[0] || 0)), this._hasDetails ? (this.selectList.getHTMLElement().style.height = u + r + "px", this.selectDropDownContainer.style.height = "") : this.selectDropDownContainer.style.height = u + r + "px", this.updateDetail(this.selected), this.selectDropDownContainer.style.width = d, this.selectDropDownListContainer.setAttribute("tabindex", "0"), this.selectElement.classList.add("synthetic-focus"), this.selectDropDownContainer.classList.add("synthetic-focus"), !0;
      } else return !1;
    }
    setWidthControlElement(t) {
      let i = 0;
      if (t) {
        let s = 0,
          n = 0;
        this.options.forEach((r, o) => {
          const a = r.detail ? r.detail.length : 0,
            c = r.decoratorRight ? r.decoratorRight.length : 0,
            h = r.text.length + a + c;
          h > n && (s = o, n = h);
        }), t.textContent = this.options[s].text + (this.options[s].decoratorRight ? this.options[s].decoratorRight + " " : ""), i = Mo(t);
      }
      return i;
    }
    createSelectList(t) {
      if (this.selectList) return;
      this.selectDropDownListContainer = Z(t, Ci(".select-box-dropdown-list-container")), this.listRenderer = new K2(), this.selectList = this._register(new _t("SelectBoxCustom", this.selectDropDownListContainer, this, [this.listRenderer], {
        useShadows: !1,
        verticalScrollMode: 3,
        keyboardSupport: !1,
        mouseSupport: !1,
        accessibilityProvider: {
          getAriaLabel: n => {
            let r = n.text;
            return n.detail && (r += `. ${n.detail}`), n.decoratorRight && (r += `. ${n.decoratorRight}`), n.description && (r += `. ${n.description}`), r;
          },
          getWidgetAriaLabel: () => W(28, null),
          getRole: () => Pe ? "" : "option",
          getWidgetRole: () => "listbox"
        }
      })), this.selectBoxOptions.ariaLabel && (this.selectList.ariaLabel = this.selectBoxOptions.ariaLabel);
      const i = this._register(new ce(this.selectDropDownListContainer, "keydown")),
        s = x.chain(i.event, n => n.filter(() => this.selectList.length > 0).map(r => new Oe(r)));
      this._register(x.chain(s, n => n.filter(r => r.keyCode === 3))(this.onEnter, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 2))(this.onEnter, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 9))(this.onEscape, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 16))(this.onUpArrow, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 18))(this.onDownArrow, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 12))(this.onPageDown, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 11))(this.onPageUp, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 14))(this.onHome, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode === 13))(this.onEnd, this)), this._register(x.chain(s, n => n.filter(r => r.keyCode >= 21 && r.keyCode <= 56 || r.keyCode >= 85 && r.keyCode <= 113))(this.onCharacter, this)), this._register(O(this.selectList.getHTMLElement(), Y.POINTER_UP, n => this.onPointerUp(n))), this._register(this.selectList.onMouseOver(n => typeof n.index < "u" && this.selectList.setFocus([n.index]))), this._register(this.selectList.onDidChangeFocus(n => this.onListFocus(n))), this._register(O(this.selectDropDownContainer, Y.FOCUS_OUT, n => {
        !this._isVisible || Zi(n.relatedTarget, this.selectDropDownContainer) || this.onListBlur();
      })), this.selectList.getHTMLElement().setAttribute("aria-label", this.selectBoxOptions.ariaLabel || ""), this.selectList.getHTMLElement().setAttribute("aria-expanded", "true"), this.styleList();
    }
    onPointerUp(t) {
      if (!this.selectList.length) return;
      fe.stop(t);
      const i = t.target;
      if (!i || i.classList.contains("slider")) return;
      const s = i.closest(".monaco-list-row");
      if (!s) return;
      const n = Number(s.getAttribute("data-index")),
        r = s.classList.contains("option-disabled");
      n >= 0 && n < this.options.length && !r && (this.selected = n, this.select(this.selected), this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selectList.getFocus()[0]), this.selected !== this._currentSelection && (this._currentSelection = this.selected, this._onDidSelect.fire({
        index: this.selectElement.selectedIndex,
        selected: this.options[this.selected].text
      }), this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text)), this.hideSelectDropDown(!0));
    }
    onListBlur() {
      this._sticky || (this.selected !== this._currentSelection && this.select(this._currentSelection), this.hideSelectDropDown(!1));
    }
    renderDescriptionMarkdown(t, i) {
      const s = r => {
          for (let o = 0; o < r.childNodes.length; o++) {
            const a = r.childNodes.item(o);
            (a.tagName && a.tagName.toLowerCase()) === "img" ? a.remove() : s(a);
          }
        },
        n = Nm({
          value: t,
          supportThemeIcons: !0
        }, {
          actionHandler: i
        });
      return n.element.classList.add("select-box-description-markdown"), s(n.element), n.element;
    }
    onListFocus(t) {
      !this._isVisible || !this._hasDetails || this.updateDetail(t.indexes[0]);
    }
    updateDetail(t) {
      this.selectionDetailsPane.innerText = "";
      const i = this.options[t],
        s = i?.description ?? "",
        n = i?.descriptionIsMarkdown ?? !1;
      if (s) {
        if (n) {
          const r = i.descriptionMarkdownActionHandler;
          this.selectionDetailsPane.appendChild(this.renderDescriptionMarkdown(s, r));
        } else this.selectionDetailsPane.innerText = s;
        this.selectionDetailsPane.style.display = "block";
      } else this.selectionDetailsPane.style.display = "none";
      this._skipLayout = !0, this.contextViewProvider.layout(), this._skipLayout = !1;
    }
    onEscape(t) {
      fe.stop(t), this.select(this._currentSelection), this.hideSelectDropDown(!0);
    }
    onEnter(t) {
      fe.stop(t), this.selected !== this._currentSelection && (this._currentSelection = this.selected, this._onDidSelect.fire({
        index: this.selectElement.selectedIndex,
        selected: this.options[this.selected].text
      }), this.options[this.selected] && this.options[this.selected].text && this.setTitle(this.options[this.selected].text)), this.hideSelectDropDown(!0);
    }
    onDownArrow(t) {
      if (this.selected < this.options.length - 1) {
        fe.stop(t, !0);
        const i = this.options[this.selected + 1].isDisabled;
        if (i && this.options.length > this.selected + 2) this.selected += 2;else {
          if (i) return;
          this.selected++;
        }
        this.select(this.selected), this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selectList.getFocus()[0]);
      }
    }
    onUpArrow(t) {
      this.selected > 0 && (fe.stop(t, !0), this.options[this.selected - 1].isDisabled && this.selected > 1 ? this.selected -= 2 : this.selected--, this.select(this.selected), this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selectList.getFocus()[0]));
    }
    onPageUp(t) {
      fe.stop(t), this.selectList.focusPreviousPage(), setTimeout(() => {
        this.selected = this.selectList.getFocus()[0], this.options[this.selected].isDisabled && this.selected < this.options.length - 1 && (this.selected++, this.selectList.setFocus([this.selected])), this.selectList.reveal(this.selected), this.select(this.selected);
      }, 1);
    }
    onPageDown(t) {
      fe.stop(t), this.selectList.focusNextPage(), setTimeout(() => {
        this.selected = this.selectList.getFocus()[0], this.options[this.selected].isDisabled && this.selected > 0 && (this.selected--, this.selectList.setFocus([this.selected])), this.selectList.reveal(this.selected), this.select(this.selected);
      }, 1);
    }
    onHome(t) {
      fe.stop(t), !(this.options.length < 2) && (this.selected = 0, this.options[this.selected].isDisabled && this.selected > 1 && this.selected++, this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selected), this.select(this.selected));
    }
    onEnd(t) {
      fe.stop(t), !(this.options.length < 2) && (this.selected = this.options.length - 1, this.options[this.selected].isDisabled && this.selected > 1 && this.selected--, this.selectList.setFocus([this.selected]), this.selectList.reveal(this.selected), this.select(this.selected));
    }
    onCharacter(t) {
      const i = An.toString(t.keyCode);
      let s = -1;
      for (let n = 0; n < this.options.length - 1; n++) if (s = (n + this.selected + 1) % this.options.length, this.options[s].text.charAt(0).toUpperCase() === i && !this.options[s].isDisabled) {
        this.select(s), this.selectList.setFocus([s]), this.selectList.reveal(this.selectList.getFocus()[0]), fe.stop(t);
        break;
      }
    }
    dispose() {
      this.hideSelectDropDown(!1), super.dispose();
    }
  };
wa.DEFAULT_DROPDOWN_MINIMUM_BOTTOM_MARGIN = 32, wa.DEFAULT_DROPDOWN_MINIMUM_TOP_MARGIN = 2, wa.DEFAULT_MINIMUM_VISIBLE_OPTIONS = 3;
function Y2(e, t) {
  return e.text === t.text && e.detail === t.detail && e.decoratorRight === t.decoratorRight && e.description === t.description && e.descriptionIsMarkdown === t.descriptionIsMarkdown && e.descriptionMarkdownActionHandler === t.descriptionMarkdownActionHandler && e.isDisabled === t.isDisabled;
}
var _a = class extends ee {
    constructor(e, t = "", i = "", s = !0, n) {
      super(), this._onDidChange = this._register(new L()), this.onDidChange = this._onDidChange.event, this._enabled = !0, this._id = e, this._label = t, this._cssClass = i, this._enabled = s, this._actionCallback = n;
    }
    get id() {
      return this._id;
    }
    get label() {
      return this._label;
    }
    set label(e) {
      this._setLabel(e);
    }
    _setLabel(e) {
      this._label !== e && (this._label = e, this._onDidChange.fire({
        label: e
      }));
    }
    get tooltip() {
      return this._tooltip || "";
    }
    set tooltip(e) {
      this._setTooltip(e);
    }
    _setTooltip(e) {
      this._tooltip !== e && (this._tooltip = e, this._onDidChange.fire({
        tooltip: e
      }));
    }
    get class() {
      return this._cssClass;
    }
    set class(e) {
      this._setClass(e);
    }
    _setClass(e) {
      this._cssClass !== e && (this._cssClass = e, this._onDidChange.fire({
        class: e
      }));
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(e) {
      this._setEnabled(e);
    }
    _setEnabled(e) {
      this._enabled !== e && (this._enabled = e, this._onDidChange.fire({
        enabled: e
      }));
    }
    get checked() {
      return this._checked;
    }
    set checked(e) {
      this._setChecked(e);
    }
    _setChecked(e) {
      this._checked !== e && (this._checked = e, this._onDidChange.fire({
        checked: e
      }));
    }
    async run(e, t) {
      this._actionCallback && (await this._actionCallback(e));
    }
  },
  Xd = class extends ee {
    constructor() {
      super(...arguments), this._onWillRun = this._register(new L()), this.onWillRun = this._onWillRun.event, this._onDidRun = this._register(new L()), this.onDidRun = this._onDidRun.event;
    }
    async run(e, t) {
      if (!e.enabled) return;
      this._onWillRun.fire({
        action: e
      });
      let i;
      try {
        await this.runAction(e, t);
      } catch (s) {
        i = s;
      }
      this._onDidRun.fire({
        action: e,
        error: i
      });
    }
    async runAction(e, t) {
      await e.run(t);
    }
  },
  Zd = class Ja {
    constructor() {
      this.id = Ja.ID, this.label = "", this.tooltip = "", this.class = "separator", this.enabled = !1, this.checked = !1;
    }
    static join(...t) {
      let i = [];
      for (const s of t) s.length && (i.length ? i = [...i, new Ja(), ...s] : i = s);
      return i;
    }
    async run() {}
  };
Zd.ID = "vs.actions.separator";
var dr = Zd,
  j2 = class Hu extends _a {
    constructor() {
      super(Hu.ID, W(44, null), void 0, !1);
    }
  };
j2.ID = "vs.actions.empty";