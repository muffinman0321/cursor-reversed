var YGp = "inQuickInput",
  WRy = new Mt(YGp, !1, k(2190, null)),
  GRy = he.has(YGp),
  jRy = "quickInputAlignment",
  Rna = new Mt(jRy, "top", k(2191, null)),
  XGp = "quickInputType",
  VRy = new Mt(XGp, void 0, k(2192, null)),
  ZGp = "cursorAtEndOfQuickInputBox",
  qRy = new Mt(ZGp, !1, k(2193, null)),
  zRy = he.has(ZGp),
  zGn = {
    iconClass: Ft.asClassName(Oe.quickInputBack),
    tooltip: k(2194, null),
    handle: -1
  },
  QGp = class nJm extends Ee {
    constructor(t) {
      super(), this.ui = t, this._widgetUpdated = !1, this.visible = !1, this._enabled = !0, this._busy = !1, this._ignoreFocusOut = !1, this._leftButtons = [], this._rightButtons = [], this._inlineButtons = [], this._inputButtons = [], this.buttonsUpdated = !1, this._toggles = [], this.togglesUpdated = !1, this.noValidationMessage = nJm.noPromptMessage, this._severity = Ws.Ignore, this.onDidTriggerButtonEmitter = this._register(new be()), this.onDidHideEmitter = this._register(new be()), this.onWillHideEmitter = this._register(new be()), this.onDisposeEmitter = this._register(new be()), this.visibleDisposables = this._register(new We()), this.onDidTriggerButton = this.onDidTriggerButtonEmitter.event, this.onDidHide = this.onDidHideEmitter.event, this.onWillHide = this.onWillHideEmitter.event, this.onDispose = this.onDisposeEmitter.event;
    }
    get title() {
      return this._title;
    }
    set title(t) {
      this._title = t, this.update();
    }
    get description() {
      return this._description;
    }
    set description(t) {
      this._description = t, this.update();
    }
    get widget() {
      return this._widget;
    }
    set widget(t) {
      cu(t) && this._widget !== t && (this._widget = t, this._widgetUpdated = !0, this.update());
    }
    get step() {
      return this._steps;
    }
    set step(t) {
      this._steps = t, this.update();
    }
    get totalSteps() {
      return this._totalSteps;
    }
    set totalSteps(t) {
      this._totalSteps = t, this.update();
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(t) {
      this._enabled = t, this.update();
    }
    get contextKey() {
      return this._contextKey;
    }
    set contextKey(t) {
      this._contextKey = t, this.update();
    }
    get busy() {
      return this._busy;
    }
    set busy(t) {
      this._busy = t, this.update();
    }
    get ignoreFocusOut() {
      return this._ignoreFocusOut;
    }
    set ignoreFocusOut(t) {
      const n = this._ignoreFocusOut !== t && !tN;
      this._ignoreFocusOut = t && !tN, n && this.update();
    }
    get titleButtons() {
      return this._leftButtons.length ? [...this._leftButtons, this._rightButtons] : this._rightButtons;
    }
    get buttons() {
      return [...this._leftButtons, ...this._rightButtons, ...this._inlineButtons, ...this._inputButtons];
    }
    set buttons(t) {
      const n = [],
        i = [],
        r = [],
        s = [];
      for (const o of t) if (o === zGn) n.push(o);else switch (o.location) {
        case ovt.Inline:
          r.push(o);
          break;
        case ovt.Input:
          s.push(o);
          break;
        default:
          i.push(o);
          break;
      }
      this._leftButtons = n, this._rightButtons = i, this._inlineButtons = r, this._inputButtons = s, this.buttonsUpdated = !0, this.update();
    }
    get toggles() {
      return this._toggles;
    }
    set toggles(t) {
      this._toggles = t ?? [], this.togglesUpdated = !0, this.update();
    }
    get validationMessage() {
      return this._validationMessage;
    }
    set validationMessage(t) {
      this._validationMessage = t, this.update();
    }
    get severity() {
      return this._severity;
    }
    set severity(t) {
      this._severity = t, this.update();
    }
    show() {
      this.visible || (this.visibleDisposables.add(this.ui.onDidTriggerButton(t => {
        this.buttons.indexOf(t) !== -1 && this.onDidTriggerButtonEmitter.fire(t);
      })), this.ui.show(this), this.visible = !0, this._lastValidationMessage = void 0, this._lastSeverity = void 0, this.buttons.length && (this.buttonsUpdated = !0), this.toggles.length && (this.togglesUpdated = !0), this.update());
    }
    hide() {
      this.visible && this.ui.hide();
    }
    didHide(t = b6e.Other) {
      this.visible = !1, this.visibleDisposables.clear(), this.onDidHideEmitter.fire({
        reason: t
      });
    }
    willHide(t = b6e.Other) {
      this.onWillHideEmitter.fire({
        reason: t
      });
    }
    update() {
      if (!this.visible) return;
      const t = this.getTitle();
      t && this.ui.title.textContent !== t ? this.ui.title.textContent = t : !t && this.ui.title.innerHTML !== "&nbsp;" && (this.ui.title.innerText = "\xA0");
      const n = this.getDescription();
      if (this.ui.description1.textContent !== n && (this.ui.description1.textContent = n), this.ui.description2.textContent !== n && (this.ui.description2.textContent = n), this._widgetUpdated && (this._widgetUpdated = !1, this._widget ? Cp(this.ui.widget, this._widget) : Cp(this.ui.widget)), this.busy && !this.busyDelay && (this.busyDelay = new IE(), this.busyDelay.setIfNotSet(() => {
        this.visible && this.ui.progressBar.infinite();
      }, 800)), !this.busy && this.busyDelay && (this.ui.progressBar.stop(), this.busyDelay.cancel(), this.busyDelay = void 0), this.buttonsUpdated) {
        this.buttonsUpdated = !1, this.ui.leftActionBar.clear();
        const r = this._leftButtons.map((c, l) => jJt(c, `id-${l}`, async () => this.onDidTriggerButtonEmitter.fire(c)));
        this.ui.leftActionBar.push(r, {
          icon: !0,
          label: !1
        }), this.ui.rightActionBar.clear();
        const s = this._rightButtons.map((c, l) => jJt(c, `id-${l}`, async () => this.onDidTriggerButtonEmitter.fire(c)));
        this.ui.rightActionBar.push(s, {
          icon: !0,
          label: !1
        }), this.ui.inlineActionBar.clear();
        const o = this._inlineButtons.map((c, l) => jJt(c, `id-${l}`, async () => this.onDidTriggerButtonEmitter.fire(c)));
        this.ui.inlineActionBar.push(o, {
          icon: !0,
          label: !1
        }), this.ui.inputLeftActionBar.clear();
        const a = this._inputButtons.map((c, l) => jJt(c, `id-${l}`, async () => this.onDidTriggerButtonEmitter.fire(c)));
        this.ui.inputLeftActionBar.push(a, {
          icon: !0,
          label: !1
        });
      }
      if (this.togglesUpdated) {
        this.togglesUpdated = !1;
        const r = this.toggles?.filter(s => s instanceof z3) ?? [];
        this.ui.inputBox.toggles = r;
      }
      this.ui.ignoreFocusOut = this.ignoreFocusOut, this.ui.setEnabled(this.enabled), this.ui.setContextKey(this.contextKey);
      const i = this.validationMessage || this.noValidationMessage;
      this._lastValidationMessage !== i && (this._lastValidationMessage = i, Cp(this.ui.message), HRy(i, this.ui.message, {
        callback: r => {
          this.ui.linkOpenerDelegate(r);
        },
        disposables: this.visibleDisposables
      })), this._lastSeverity !== this.severity && (this._lastSeverity = this.severity, this.showMessageDecoration(this.severity));
    }
    getTitle() {
      return this.title && this.step ? `${this.title} (${this.getSteps()})` : this.title ? this.title : this.step ? this.getSteps() : "";
    }
    getDescription() {
      return this.description || "";
    }
    getSteps() {
      return this.step && this.totalSteps ? k(2196, null, this.step, this.totalSteps) : this.step ? String(this.step) : "";
    }
    showMessageDecoration(t) {
      if (this.ui.inputBox.showDecoration(t), t !== Ws.Ignore) {
        const n = this.ui.inputBox.stylesForType(t);
        this.ui.message.style.color = n.foreground ? `${n.foreground}` : "", this.ui.message.style.backgroundColor = n.background ? `${n.background}` : "", this.ui.message.style.border = n.border ? `1px solid ${n.border}` : "", this.ui.message.style.marginBottom = "-2px";
      } else this.ui.message.style.color = "", this.ui.message.style.backgroundColor = "", this.ui.message.style.border = "", this.ui.message.style.marginBottom = "";
    }
    dispose() {
      this.hide(), this.onDisposeEmitter.fire(), super.dispose();
    }
  };
QGp.noPromptMessage = k(2195, null);
var gyr = QGp,
  JGp = class iJm extends gyr {
    constructor() {
      super(...arguments), this._value = "", this.onDidChangeValueEmitter = this._register(new be()), this.onWillAcceptEmitter = this._register(new be()), this.onDidAcceptEmitter = this._register(new be()), this.onDidCustomEmitter = this._register(new be()), this._items = [], this.itemsUpdated = !1, this._canSelectMany = !1, this._canAcceptInBackground = !1, this._matchOnDescription = !1, this._matchOnDetail = !1, this._matchOnLabel = !0, this._matchOnLabelMode = "fuzzy", this._sortByLabel = !0, this._keepScrollPosition = !1, this._itemActivation = rG.FIRST, this._activeItems = [], this.activeItemsUpdated = !1, this.activeItemsToConfirm = [], this.onDidChangeActiveEmitter = this._register(new be()), this._selectedItems = [], this.selectedItemsUpdated = !1, this.selectedItemsToConfirm = [], this.onDidChangeSelectionEmitter = this._register(new be()), this.onDidTriggerItemButtonEmitter = this._register(new be()), this.onDidTriggerSeparatorButtonEmitter = this._register(new be()), this.valueSelectionUpdated = !0, this._ok = "default", this._customButton = !1, this._focusEventBufferer = new wFt(), this.type = "quickPick", this.filterValue = t => t, this.onDidChangeValue = this.onDidChangeValueEmitter.event, this.onWillAccept = this.onWillAcceptEmitter.event, this.onDidAccept = this.onDidAcceptEmitter.event, this.onDidCustom = this.onDidCustomEmitter.event, this.onDidChangeActive = this.onDidChangeActiveEmitter.event, this.onDidChangeSelection = this.onDidChangeSelectionEmitter.event, this.onDidTriggerItemButton = this.onDidTriggerItemButtonEmitter.event, this.onDidTriggerSeparatorButton = this.onDidTriggerSeparatorButtonEmitter.event;
    }
    onKeyDown(t) {
      return this.ui.inputBox.onKeyDown(n => {
        t(n.browserEvent);
      });
    }
    get quickNavigate() {
      return this._quickNavigate;
    }
    set quickNavigate(t) {
      this._quickNavigate = t, this.update();
    }
    get value() {
      return this._value;
    }
    set value(t) {
      this.doSetValue(t);
    }
    doSetValue(t, n) {
      this._value !== t && (this._value = t, n || this.update(), this.visible && this.ui.list.filter(this.filterValue(this._value)) && this.trySelectFirst(), this.onDidChangeValueEmitter.fire(this._value));
    }
    set ariaLabel(t) {
      this._ariaLabel = t, this.update();
    }
    get ariaLabel() {
      return this._ariaLabel;
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(t) {
      this._placeholder = t, this.update();
    }
    get items() {
      return this._items;
    }
    get scrollTop() {
      return this.ui.list.scrollTop;
    }
    set scrollTop(t) {
      this.ui.list.scrollTop = t;
    }
    set items(t) {
      this._items = t, this.itemsUpdated = !0, this.update();
    }
    get canSelectMany() {
      return this._canSelectMany;
    }
    set canSelectMany(t) {
      this._canSelectMany = t, this.update();
    }
    get canAcceptInBackground() {
      return this._canAcceptInBackground;
    }
    set canAcceptInBackground(t) {
      this._canAcceptInBackground = t;
    }
    get matchOnDescription() {
      return this._matchOnDescription;
    }
    set matchOnDescription(t) {
      this._matchOnDescription = t, this.update();
    }
    get matchOnDetail() {
      return this._matchOnDetail;
    }
    set matchOnDetail(t) {
      this._matchOnDetail = t, this.update();
    }
    get matchOnLabel() {
      return this._matchOnLabel;
    }
    set matchOnLabel(t) {
      this._matchOnLabel = t, this.update();
    }
    get matchOnLabelMode() {
      return this._matchOnLabelMode;
    }
    set matchOnLabelMode(t) {
      this._matchOnLabelMode = t, this.update();
    }
    get sortByLabel() {
      return this._sortByLabel;
    }
    set sortByLabel(t) {
      this._sortByLabel = t, this.update();
    }
    get keepScrollPosition() {
      return this._keepScrollPosition;
    }
    set keepScrollPosition(t) {
      this._keepScrollPosition = t;
    }
    get itemActivation() {
      return this._itemActivation;
    }
    set itemActivation(t) {
      this._itemActivation = t;
    }
    get activeItems() {
      return this._activeItems;
    }
    set activeItems(t) {
      this._activeItems = t, this.activeItemsUpdated = !0, this.update();
    }
    get selectedItems() {
      return this._selectedItems;
    }
    set selectedItems(t) {
      this._selectedItems = t, this.selectedItemsUpdated = !0, this.update();
    }
    get keyMods() {
      return this._quickNavigate ? ynl : this.ui.keyMods;
    }
    get valueSelection() {
      const t = this.ui.inputBox.getSelection();
      if (t) return [t.start, t.end];
    }
    set valueSelection(t) {
      this._valueSelection = t, this.valueSelectionUpdated = !0, this.update();
    }
    get customButton() {
      return this._customButton;
    }
    set customButton(t) {
      this._customButton = t, this.update();
    }
    get customLabel() {
      return this._customButtonLabel;
    }
    set customLabel(t) {
      this._customButtonLabel = t, this.update();
    }
    get customHover() {
      return this._customButtonHover;
    }
    set customHover(t) {
      this._customButtonHover = t, this.update();
    }
    get ok() {
      return this._ok;
    }
    set ok(t) {
      this._ok = t, this.update();
    }
    get okLabel() {
      return this._okLabel ?? k(2198, null);
    }
    set okLabel(t) {
      this._okLabel = t, this.update();
    }
    inputHasFocus() {
      return this.visible ? this.ui.inputBox.hasFocus() : !1;
    }
    focusOnInput() {
      this.ui.inputBox.setFocus();
    }
    get hideInput() {
      return !!this._hideInput;
    }
    set hideInput(t) {
      this._hideInput = t, this.update();
    }
    get hideCountBadge() {
      return !!this._hideCountBadge;
    }
    set hideCountBadge(t) {
      this._hideCountBadge = t, this.update();
    }
    get hideCheckAll() {
      return !!this._hideCheckAll;
    }
    set hideCheckAll(t) {
      this._hideCheckAll = t, this.update();
    }
    trySelectFirst() {
      this.canSelectMany || this.ui.list.focus(g1.First);
    }
    show() {
      this.visible || (this.visibleDisposables.add(this.ui.inputBox.onDidChange(t => {
        this.doSetValue(t, !0);
      })), this.visibleDisposables.add(this.ui.onDidAccept(() => {
        this.canSelectMany ? this.ui.list.getCheckedElements().length || (this._selectedItems = [], this.onDidChangeSelectionEmitter.fire(this.selectedItems)) : this.activeItems[0] && (this._selectedItems = [this.activeItems[0]], this.onDidChangeSelectionEmitter.fire(this.selectedItems)), this.handleAccept(!1);
      })), this.visibleDisposables.add(this.ui.onDidCustom(() => {
        this.onDidCustomEmitter.fire();
      })), this.visibleDisposables.add(this._focusEventBufferer.wrapEvent(this.ui.list.onDidChangeFocus, (t, n) => n)(t => {
        this.activeItemsUpdated || this.activeItemsToConfirm !== this._activeItems && nh(t, this._activeItems, (n, i) => n === i) || (this._activeItems = t, this.onDidChangeActiveEmitter.fire(t));
      })), this.visibleDisposables.add(this.ui.list.onDidChangeSelection(({
        items: t,
        event: n
      }) => {
        if (this.canSelectMany && !t.some(i => i.pickable === !1)) {
          t.length && this.ui.list.setSelectedElements([]);
          return;
        }
        this.selectedItemsToConfirm !== this._selectedItems && nh(t, this._selectedItems, (i, r) => i === r) || (this._selectedItems = t, this.onDidChangeSelectionEmitter.fire(t), t.length && this.handleAccept(k6(n) && n.button === 1));
      })), this.visibleDisposables.add(this.ui.list.onChangedCheckedElements(t => {
        !this.canSelectMany || !this.visible || this.selectedItemsToConfirm !== this._selectedItems && nh(t, this._selectedItems, (n, i) => n === i) || (this._selectedItems = t, this.onDidChangeSelectionEmitter.fire(t));
      })), this.visibleDisposables.add(this.ui.list.onButtonTriggered(t => this.onDidTriggerItemButtonEmitter.fire(t))), this.visibleDisposables.add(this.ui.list.onSeparatorButtonTriggered(t => this.onDidTriggerSeparatorButtonEmitter.fire(t))), this.visibleDisposables.add(this.registerQuickNavigation()), this.valueSelectionUpdated = !0), super.show();
    }
    handleAccept(t) {
      let n = !1;
      this.onWillAcceptEmitter.fire({
        veto: () => n = !0
      }), n || this.onDidAcceptEmitter.fire({
        inBackground: t
      });
    }
    registerQuickNavigation() {
      return Yt(this.ui.container, On.KEY_UP, t => {
        if (this.canSelectMany || !this._quickNavigate) return;
        const n = new Cu(t),
          i = n.keyCode;
        this._quickNavigate.keybindings.some(o => {
          const a = o.getChords();
          return a.length > 1 ? !1 : a[0].shiftKey && i === ve.Shift ? !(n.ctrlKey || n.altKey || n.metaKey) : !!(a[0].altKey && i === ve.Alt || a[0].ctrlKey && i === ve.Ctrl || a[0].metaKey && i === ve.Meta);
        }) && (this.activeItems[0] && (this._selectedItems = [this.activeItems[0]], this.onDidChangeSelectionEmitter.fire(this.selectedItems), this.handleAccept(!1)), this._quickNavigate = void 0);
      });
    }
    update() {
      if (!this.visible) return;
      const t = this.keepScrollPosition ? this.scrollTop : 0,
        n = !!this.description,
        i = {
          title: !!this.title || !!this.step || !!this.titleButtons.length,
          description: n,
          checkAll: this.canSelectMany && !this._hideCheckAll,
          checkBox: this.canSelectMany,
          inputBox: !this._hideInput,
          progressBar: !this._hideInput || n,
          visibleCount: !0,
          count: this.canSelectMany && !this._hideCountBadge,
          ok: this.ok === "default" ? this.canSelectMany : this.ok,
          list: !0,
          message: !!this.validationMessage,
          customButton: this.customButton,
          inputLeftActionBar: this.buttons.some(s => s.location === ovt.Input)
        };
      this.ui.setVisibilities(i), super.update(), this.ui.inputBox.value !== this.value && (this.ui.inputBox.value = this.value), this.valueSelectionUpdated && (this.valueSelectionUpdated = !1, this.ui.inputBox.select(this._valueSelection && {
        start: this._valueSelection[0],
        end: this._valueSelection[1]
      })), this.ui.inputBox.placeholder !== (this.placeholder || "") && (this.ui.inputBox.placeholder = this.placeholder || "");
      let r = this.ariaLabel;
      !r && i.inputBox && (r = this.placeholder || iJm.DEFAULT_ARIA_LABEL, this.title && (r += ` - ${this.title}`)), this.ui.list.ariaLabel !== r && (this.ui.list.ariaLabel = r ?? null), this.ui.list.matchOnDescription = this.matchOnDescription, this.ui.list.matchOnDetail = this.matchOnDetail, this.ui.list.matchOnLabel = this.matchOnLabel, this.ui.list.matchOnLabelMode = this.matchOnLabelMode, this.ui.list.sortByLabel = this.sortByLabel, this.itemsUpdated && (this.itemsUpdated = !1, this._focusEventBufferer.bufferEvents(() => {
        switch (this.ui.list.setElements(this.items), this.ui.list.shouldLoop = !this.canSelectMany, this.ui.list.filter(this.filterValue(this.ui.inputBox.value)), this._itemActivation) {
          case rG.NONE:
            this._itemActivation = rG.FIRST;
            break;
          case rG.SECOND:
            this.ui.list.focus(g1.Second), this._itemActivation = rG.FIRST;
            break;
          case rG.LAST:
            this.ui.list.focus(g1.Last), this._itemActivation = rG.FIRST;
            break;
          default:
            this.trySelectFirst();
            break;
        }
      })), this.ui.container.classList.contains("show-checkboxes") !== !!this.canSelectMany && (this.canSelectMany ? this.ui.list.clearFocus() : this.trySelectFirst()), this.activeItemsUpdated && (this.activeItemsUpdated = !1, this.activeItemsToConfirm = this._activeItems, this.ui.list.setFocusedElements(this.activeItems), this.activeItemsToConfirm === this._activeItems && (this.activeItemsToConfirm = null)), this.selectedItemsUpdated && (this.selectedItemsUpdated = !1, this.selectedItemsToConfirm = this._selectedItems, this.canSelectMany ? this.ui.list.setCheckedElements(this.selectedItems) : this.ui.list.setSelectedElements(this.selectedItems), this.selectedItemsToConfirm === this._selectedItems && (this.selectedItemsToConfirm = null)), this.ui.ok.label = this.okLabel || "", this.ui.customButton.label = this.customLabel || "", this.ui.customButton.element.title = this.customHover || "", i.inputBox || (this.ui.list.domFocus(), this.canSelectMany && this.ui.list.focus(g1.First)), this.keepScrollPosition && (this.scrollTop = t);
    }
    focus(t) {
      this.ui.list.focus(t), this.canSelectMany && this.ui.list.domFocus();
    }
    accept(t) {
      t && !this._canAcceptInBackground || this.activeItems[0] && (this._selectedItems = [this.activeItems[0]], this.onDidChangeSelectionEmitter.fire(this.selectedItems), this.handleAccept(t ?? !1));
    }
  };
JGp.DEFAULT_ARIA_LABEL = k(2197, null);
var KGn = JGp,
  KRy = class extends gyr {
    constructor() {
      super(...arguments), this._value = "", this.valueSelectionUpdated = !0, this._password = !1, this.onDidValueChangeEmitter = this._register(new be()), this.onDidAcceptEmitter = this._register(new be()), this.type = "inputBox", this.onDidChangeValue = this.onDidValueChangeEmitter.event, this.onDidAccept = this.onDidAcceptEmitter.event;
    }
    get value() {
      return this._value;
    }
    set value(e) {
      this._value = e || "", this.update();
    }
    get valueSelection() {
      const e = this.ui.inputBox.getSelection();
      if (e) return [e.start, e.end];
    }
    set valueSelection(e) {
      this._valueSelection = e, this.valueSelectionUpdated = !0, this.update();
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(e) {
      this._placeholder = e, this.update();
    }
    get password() {
      return this._password;
    }
    set password(e) {
      this._password = e, this.update();
    }
    get prompt() {
      return this._prompt;
    }
    set prompt(e) {
      this._prompt = e, this.noValidationMessage = e ? k(2199, null, e) : gyr.noPromptMessage, this.update();
    }
    show() {
      this.visible || (this.visibleDisposables.add(this.ui.inputBox.onDidChange(e => {
        e !== this.value && (this._value = e, this.onDidValueChangeEmitter.fire(e));
      })), this.visibleDisposables.add(this.ui.onDidAccept(() => this.onDidAcceptEmitter.fire())), this.valueSelectionUpdated = !0), super.show();
    }
    update() {
      if (!this.visible) return;
      this.ui.container.classList.remove("hidden-input");
      const e = {
        title: !!this.title || !!this.step || !!this.titleButtons.length,
        description: !!this.description || !!this.step,
        inputBox: !0,
        message: !0,
        progressBar: !0
      };
      this.ui.setVisibilities(e), super.update(), this.ui.inputBox.value !== this.value && (this.ui.inputBox.value = this.value), this.valueSelectionUpdated && (this.valueSelectionUpdated = !1, this.ui.inputBox.select(this._valueSelection && {
        start: this._valueSelection[0],
        end: this._valueSelection[1]
      })), this.ui.inputBox.placeholder !== (this.placeholder || "") && (this.ui.inputBox.placeholder = this.placeholder || ""), this.ui.inputBox.password !== this.password && (this.ui.inputBox.password = this.password);
    }
  },
  YRy = class extends gyr {
    constructor() {
      super(...arguments), this.type = "quickWidget";
    }
    update() {
      if (!this.visible) return;
      const e = {
        title: !!this.title || !!this.step || !!this.titleButtons.length,
        description: !!this.description || !!this.step
      };
      this.ui.setVisibilities(e), super.update();
    }
  },
  Mna = class extends Lue {
    constructor(e, t) {
      super("element", void 0, n => this.getOverrideOptions(n), e, t);
    }
    getOverrideOptions(e) {
      const t = (cu(e.content) ? e.content.textContent ?? "" : typeof e.content == "string" ? e.content : e.content.value).includes(`
`);
      return {
        persistence: {
          hideOnKeyDown: !1
        },
        appearance: {
          showHoverHint: t,
          skipFadeInAnimation: !0
        }
      };
    }
  };
Mna = re([C(0, qt), C(1, _a)], Mna), tc(), Vn(), hh(), di(), Id(), bd(), JG(), I();
var XRy = "cursor.toggleAgentWindowIDEUnification",
  yOe = "workbench.action.toggleUnifiedSidebar",
  Dna = "workbench.action.toggleAgents",
  ejp = "workbench.action.toggleAgentsFromKeyboard",
  fyr = "workbench.action.toggleUnifiedSidebarFromKeyboard";
I();
var r7 = (e => (e.SIDEBAR_VISIBLE = "cursor/editorLayout.sidebarVisible", e.SIDEBAR_WIDTH = "cursor/editorLayout.sidebarWidth", e.PANEL_VISIBLE = "cursor/editorLayout.panelVisible", e.PANEL_WIDTH = "cursor/editorLayout.panelWidth", e.PANEL_HEIGHT = "cursor/editorLayout.panelHeight", e.EDITOR_WIDTH = "cursor/editorLayout.editorWidth", e.AUXILIARYBAR_VISIBLE = "cursor/editorLayout.auxiliaryBarVisible", e.AUXILIARYBAR_WIDTH = "cursor/editorLayout.auxiliaryBarWidth", e.STATUS_BAR_VISIBLE = "cursor/editorLayout.statusBarVisible", e))(r7 || {}),
  $v = (e => (e.SIDEBAR_LOCATION = "cursor/agentLayout.sidebarLocation", e.SIDEBAR_LOCATION_AGENT_OVERRIDE = "cursor/agentLayout.sidebarLocationAgentOverride", e.SIDEBAR_VISIBLE = "cursor/agentLayout.sidebarVisible", e.SIDEBAR_WIDTH = "cursor/agentLayout.sidebarWidth", e.PANEL_VISIBLE = "cursor/agentLayout.panelVisible", e.PANEL_WIDTH = "cursor/agentLayout.panelWidth", e.PANEL_HEIGHT = "cursor/agentLayout.panelHeight", e.EDITOR_VISIBLE = "cursor/agentLayout.editorVisible", e.EDITOR_WIDTH = "cursor/agentLayout.editorWidth", e.AUXILIARYBAR_VISIBLE = "cursor/agentLayout.auxiliaryBarVisible", e.AUXILIARYBAR_WIDTH = "cursor/agentLayout.auxiliaryBarWidth", e.STATUS_BAR_VISIBLE = "cursor/agentLayout.statusBarVisible", e))($v || {});
DN(), I(), nt();
var Fne = vn("chatEditorGroupService");
_0(), ea(), Gc(), $i(), ep(), Gx(), QS(), vR(), Op(), I(), Hr(), ut(), Uu(), ni(), wi(), dn(), Vn(), Id(), bd(), Ty(), ea(), jr(), Ks(), ep(), Gx(), I(), ni(), Gx();
var VJt = class extends vt {
  constructor(e, t, n) {
    super(e), this.location = t, this.offset = n;
  }
  async run(e) {
    const t = e.get(UC),
      n = t.getActivePaneComposite(this.location);
    if (!n) return;
    let i;
    const r = t.getVisiblePaneCompositeIds(this.location);
    for (let s = 0; s < r.length; s++) if (r[s] === n.getId()) {
      i = r[(s + r.length + this.offset) % r.length];
      break;
    }
    typeof i < "u" && (await t.openPaneComposite(i, this.location, !0));
  }
};
I(), ro(), Si(), Hr(), ut(), Uu(), ni(), dn(), tr(), hh(), Id(), bd(), ep(), Gx(), Op();
var vyr,
  ZRy = Fi("panel-maximize", Oe.chevronUp, k(3879, null)),
  QRy = Fi("panel-restore", Oe.chevronDown, k(3880, null)),
  _yr = Fi("panel-close", Oe.xTwo, k(3881, null)),
  JRy = Fi("panel-layout-icon", Oe.panelFrame, k(3882, null)),
  eMy = Fi("panel-layout-icon-off", Oe.panelFrame, k(3883, null)),
  Pna = class h8a extends vt {
    constructor() {
      super({
        id: h8a.ID,
        title: h8a.LABEL,
        precondition: _T.toNegated(),
        toggled: {
          condition: Trt,
          title: k(3884, null),
          icon: _yr,
          mnemonicTitle: k(3885, null)
        },
        icon: _yr,
        f1: !0,
        category: Kn.View,
        metadata: {
          description: k(3886, null)
        },
        keybinding: {
          primary: Me.CtrlCmd | ve.KeyJ,
          weight: 200,
          when: _T.toNegated()
        },
        menu: [{
          id: Le.MenubarAppearanceMenu,
          group: "2_workbench_layout",
          order: 5
        }, {
          id: Le.LayoutControlMenuSubmenu,
          group: "0_workbench_layout",
          order: 4
        }, {
          id: Le.PanelTitle,
          group: "navigation",
          order: 2
        }]
      });
    }
    async run(t) {
      const n = t.get(Vc),
        i = t.get(Tn),
        r = n.isVisible("workbench.parts.panel"),
        s = i.getContextKeyValue(ype.key) === !0,
        o = n.isVisible("workbench.parts.editor", rn);
      if (r && s && !o) {
        await n.setUnifiedMaximizeState(!0, {
          skipHideSidebar: !0
        });
        return;
      }
      if (!r && s) {
        await n.setUnifiedMaximizeState(!1, {
          skipHideSidebar: !0
        }), n.setPartHidden(!1, "workbench.parts.panel");
        return;
      }
      const a = r;
      a && n.isPanelMaximized() && n.toggleMaximizedPanel(), n.setPartHidden(a, "workbench.parts.panel");
    }
  };
Pna.ID = "workbench.action.togglePanel", Pna.LABEL = De(3902, "Toggle Panel Visibility");
var qJt = Pna;
Ye(qJt), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.closePanel",
      title: De(3903, "Hide Panel"),
      category: Kn.View,
      precondition: he.and(Trt, _T.toNegated()),
      f1: !0
    });
  }
  run(e) {
    e.get(Vc).setPartHidden(!0, "workbench.parts.panel");
  }
}), Ye((vyr = class extends vt {
  constructor() {
    super({
      id: "workbench.action.focusPanel",
      title: De(3904, "Focus into Panel"),
      category: Kn.View,
      f1: !0,
      precondition: _T.toNegated()
    });
  }
  async run(e) {
    const t = e.get(Vc),
      n = e.get(UC);
    t.isVisible("workbench.parts.panel") || t.setPartHidden(!1, "workbench.parts.panel"), n.getActivePaneComposite(1)?.focus();
  }
}, vyr.ID = "workbench.action.focusPanel", vyr.LABEL = k(3887, null), vyr));
var byr = {
    LEFT: "workbench.action.positionPanelLeft",
    RIGHT: "workbench.action.positionPanelRight",
    BOTTOM: "workbench.action.positionPanelBottom",
    TOP: "workbench.action.positionPanelTop"
  },
  yyr = {
    LEFT: "workbench.action.alignPanelLeft",
    RIGHT: "workbench.action.alignPanelRight",
    CENTER: "workbench.action.alignPanelCenter",
    JUSTIFY: "workbench.action.alignPanelJustify"
  };
function tjp(e, t, n, i, r) {
  return {
    id: e,
    title: t,
    shortLabel: n,
    value: i,
    when: r
  };
}
function Syr(e, t, n, i) {
  return tjp(e, t, n, i, Crt.notEqualsTo(GTe(i)));
}
function kyr(e, t, n, i) {
  return tjp(e, t, n, i, p2e.notEqualsTo(i));
}
var tMy = [Syr(byr.TOP, De(3905, "Move Panel To Top"), k(3888, null), 3), Syr(byr.LEFT, De(3906, "Move Panel Left"), k(3889, null), 0), Syr(byr.RIGHT, De(3907, "Move Panel Right"), k(3890, null), 1), Syr(byr.BOTTOM, De(3908, "Move Panel To Bottom"), k(3891, null), 2)],
  nMy = [kyr(yyr.LEFT, De(3909, "Set Panel Alignment to Left"), k(3892, null), "left"), kyr(yyr.RIGHT, De(3910, "Set Panel Alignment to Right"), k(3893, null), "right"), kyr(yyr.CENTER, De(3911, "Set Panel Alignment to Center"), k(3894, null), "center"), kyr(yyr.JUSTIFY, De(3912, "Set Panel Alignment to Justify"), k(3895, null), "justify")];
Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  submenu: Le.PanelPositionMenu,
  title: k(3896, null),
  group: "3_workbench_layout_move",
  order: 4
}), tMy.forEach((e, t) => {
  const {
    id: n,
    title: i,
    shortLabel: r,
    value: s,
    when: o
  } = e;
  Ye(class extends vt {
    constructor() {
      super({
        id: n,
        title: i,
        category: Kn.View,
        f1: !0
      });
    }
    run(a) {
      a.get(Vc).setPanelPosition(s === void 0 ? 2 : s);
    }
  }), Fn.appendMenuItem(Le.PanelPositionMenu, {
    command: {
      id: n,
      title: r,
      toggled: o.negate()
    },
    order: 5 + t
  });
}), Fn.appendMenuItem(Le.MenubarAppearanceMenu, {
  submenu: Le.PanelAlignmentMenu,
  title: k(3897, null),
  group: "3_workbench_layout_move",
  order: 5
}), nMy.forEach(e => {
  const {
    id: t,
    title: n,
    shortLabel: i,
    value: r,
    when: s
  } = e;
  Ye(class extends vt {
    constructor() {
      super({
        id: t,
        title: n,
        category: Kn.View,
        toggled: s.negate(),
        f1: !0
      });
    }
    run(o) {
      o.get(Vc).setPanelAlignment(r === void 0 ? "center" : r);
    }
  }), Fn.appendMenuItem(Le.PanelAlignmentMenu, {
    command: {
      id: t,
      title: i,
      toggled: s.negate()
    },
    order: 5
  });
}), Ye(class extends VJt {
  constructor() {
    super({
      id: "workbench.action.previousPanelView",
      title: De(3913, "Previous Panel View"),
      category: Kn.View,
      f1: !0
    }, 1, -1);
  }
}), Ye(class extends VJt {
  constructor() {
    super({
      id: "workbench.action.nextPanelView",
      title: De(3914, "Next Panel View"),
      category: Kn.View,
      f1: !0
    }, 1, 1);
  }
}), Fn.appendMenuItems([{
  id: Le.LayoutControlMenu,
  item: {
    group: "2_pane_toggles",
    command: {
      id: qJt.ID,
      title: k(3898, null),
      icon: eMy,
      toggled: {
        condition: Trt,
        icon: JRy
      }
    },
    when: he.and(he.or(he.equals("config.workbench.layoutControl.type", "toggles"), he.equals("config.workbench.layoutControl.type", "both"))),
    order: 1
  }
}]), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleMaximizedPanel",
      title: De(3915, "Toggle Maximized Panel"),
      tooltip: k(3899, null),
      category: Kn.View,
      f1: !0,
      icon: ZRy,
      precondition: he.or(p2e.isEqualTo("center"), he.and(Crt.notEqualsTo("bottom"), Crt.notEqualsTo("top"))),
      toggled: {
        condition: qYt,
        icon: QRy,
        tooltip: k(3900, null)
      },
      menu: [{
        id: Le.PanelTitle,
        group: "navigation",
        order: 1,
        when: he.or(p2e.isEqualTo("center"), he.and(Crt.notEqualsTo("bottom"), Crt.notEqualsTo("top")))
      }]
    });
  }
  run(e) {
    const t = e.get(Vc),
      n = e.get(pi);
    if (t.getPanelAlignment() !== "center" && U2(t.getPanelPosition())) {
      n.warn(k(3901, null));
      return;
    }
    t.isVisible("workbench.parts.panel") ? t.toggleMaximizedPanel() : (t.setPartHidden(!1, "workbench.parts.panel"), t.isPanelMaximized() || t.toggleMaximizedPanel());
  }
});
var wyr = class extends vt {
    constructor(e, t, n) {
      super(n), this.source = e, this.destination = t;
    }
    run(e, ...t) {
      const n = e.get(ah),
        i = e.get(Vc),
        r = e.get(Oc),
        s = n.getViewContainersByLocation(this.source),
        o = n.getViewContainersByLocation(this.destination);
      if (s.length) {
        const a = r.getVisibleViewContainer(this.source);
        s.forEach(c => n.moveViewContainerToLocation(c, this.destination, void 0, this.desc.id)), i.setPartHidden(!1, this.destination === 1 ? "workbench.parts.panel" : "workbench.parts.auxiliarybar"), a && o.length === 0 && r.openViewContainer(a.id, !0);
      }
    }
  },
  njp = class rJm extends wyr {
    constructor() {
      super(1, 2, {
        id: rJm.ID,
        title: De(3916, "Move Panel Views To Secondary Side Bar"),
        category: Kn.View,
        f1: !1
      });
    }
  };
njp.ID = "workbench.action.movePanelToSidePanel";
var iMy = njp,
  ijp = class sJm extends wyr {
    constructor() {
      super(1, 2, {
        id: sJm.ID,
        title: De(3917, "Move Panel Views To Secondary Side Bar"),
        category: Kn.View,
        f1: !0
      });
    }
  };
ijp.ID = "workbench.action.movePanelToSecondarySideBar";
var rMy = ijp;
Ye(iMy), Ye(rMy);
var rjp = class oJm extends wyr {
  constructor() {
    super(2, 1, {
      id: oJm.ID,
      title: De(3918, "Move Secondary Side Bar Views To Panel"),
      category: Kn.View,
      f1: !1
    });
  }
};
rjp.ID = "workbench.action.moveSidePanelToPanel";
var sMy = rjp,
  sjp = class aJm extends wyr {
    constructor() {
      super(2, 1, {
        id: aJm.ID,
        title: De(3919, "Move Secondary Side Bar Views To Panel"),
        category: Kn.View,
        f1: !0
      });
    }
  };
sjp.ID = "workbench.action.moveSecondarySideBarToPanel";
var oMy = sjp;
Ye(sMy), Ye(oMy);