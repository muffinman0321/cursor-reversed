var g6l,
  v6l,
  XD0 = L({
    "ClassicUsageNoticeTrays.js"() {
      "use strict";

      E(), ut(), Pw(), Vo(), $4e(), qD0(), W3g(), g6l = tx($3g), v6l = tx(GD0);
    }
  }),
  QD0 = L({
    "ComposerFullInputBox.css"() {}
  }),
  ZD0 = L({
    "keybindings.css"() {}
  }),
  G3g,
  JD0,
  e30,
  t30,
  n30,
  i30,
  _6l,
  r30,
  s30,
  o30,
  a30,
  F3n,
  b6l = L({
    "preferencesIcons.js"() {
      "use strict";

      E(), vs(), Lt(), v_(), G3g = Xa("settings-folder-dropdown", yt.triangleDown, D(8573, null)), JD0 = Xa("settings-more-action", yt.gear, D(8574, null)), e30 = Xa("keybindings-record-keys", yt.recordKeys, D(8575, null)), t30 = Xa("keybindings-sort", yt.sortPrecedence, D(8576, null)), n30 = Xa("keybindings-edit", yt.edit, D(8577, null)), i30 = Xa("keybindings-add", yt.add, D(8578, null)), _6l = Xa("settings-edit", yt.edit, D(8579, null)), r30 = Xa("settings-remove", yt.close, D(8580, null)), s30 = Xa("settings-discard", yt.discard, D(8581, null)), o30 = Xa("preferences-clear-input", yt.clearAll, D(8582, null)), a30 = Xa("preferences-filter", yt.filter, D(8583, null)), F3n = Xa("preferences-open-settings", yt.goToFile, D(8584, null));
    }
  }),
  i0s,
  y6l,
  r0s,
  S6l,
  q3g = L({
    "preferencesWidgets.js"() {
      "use strict";

      E(), qn(), iT(), FT(), xz(), MY(), gu(), qt(), Rk(), Oa(), Ve(), Yi(), Rr(), Sn(), Lt(), h0i(), LXr(), Vi(), wg(), kt(), nu(), Xf(), Ip(), na(), wr(), b6l(), ao(), Vp(), lR(), f1(), i0s = class extends Hj {
        constructor(t, e, n, i) {
          super(null, t), this.contextService = e, this.contextMenuService = n, this.hoverService = i, this._folderSettingCounts = new Map(), this.renderDisposables = this._register(new Pt());
          const r = this.contextService.getWorkspace();
          this._folder = r.folders.length === 1 ? r.folders[0] : null, this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.onWorkspaceFoldersChanged()));
        }
        get folder() {
          return this._folder;
        }
        set folder(t) {
          this._folder = t, this.update();
        }
        setCount(t, e) {
          const n = this.contextService.getWorkspaceFolder(t);
          if (!n) throw new Error("unknown folder");
          const i = n.uri;
          this._folderSettingCounts.set(i.toString(), e), this.update();
        }
        render(t) {
          this.renderDisposables.clear(), this.element = t, this.container = t, this.labelElement = wi(".action-title"), this.detailsElement = wi(".action-details"), this.dropDownElement = wi(".dropdown-icon.hide" + ni.asCSSSelector(G3g)), this.anchorElement = wi("a.action-label.folder-settings", {
            role: "button",
            "aria-haspopup": "true",
            tabindex: "0"
          }, this.labelElement, this.detailsElement, this.dropDownElement), this.anchorElementHover = this._register(this.hoverService.setupManagedHover(m2("mouse"), this.anchorElement, "")), this.renderDisposables.add(si(this.anchorElement, Mr.MOUSE_DOWN, e => Md.stop(e))), this.renderDisposables.add(si(this.anchorElement, Mr.CLICK, e => this.onClick(e))), this.renderDisposables.add(si(this.container, Mr.KEY_UP, e => this.onKeyUp(e))), gr(this.container, this.anchorElement), this.update();
        }
        onKeyUp(t) {
          switch (new tv(t).keyCode) {
            case Xe.Enter:
            case Xe.Space:
              this.onClick(t);
              return;
          }
        }
        onClick(t) {
          Md.stop(t, !0), !this.folder || this._action.checked ? this.showMenu() : this._action.run(this._folder);
        }
        updateEnabled() {
          this.update();
        }
        updateChecked() {
          this.update();
        }
        onWorkspaceFoldersChanged() {
          const t = this._folder,
            e = this.contextService.getWorkspace();
          t && (this._folder = e.folders.filter(n => Xc(n.uri, t.uri))[0] || e.folders[0]), this._folder = this._folder ? this._folder : e.folders.length === 1 ? e.folders[0] : null, this.update(), this._action.checked && this._action.run(this._folder);
        }
        update() {
          let t = 0;
          this._folderSettingCounts.forEach(n => t += n);
          const e = this.contextService.getWorkspace();
          if (this._folder) {
            this.labelElement.textContent = this._folder.name, this.anchorElementHover.update(this._folder.name);
            const n = this.labelWithCount(this._action.label, t);
            this.detailsElement.textContent = n, this.dropDownElement.classList.toggle("hide", e.folders.length === 1 || !this._action.checked);
          } else {
            const n = this.labelWithCount(this._action.label, t);
            this.labelElement.textContent = n, this.detailsElement.textContent = "", this.anchorElementHover.update(this._action.label), this.dropDownElement.classList.remove("hide");
          }
          this.anchorElement.classList.toggle("checked", this._action.checked), this.container.classList.toggle("disabled", !this._action.enabled);
        }
        showMenu() {
          this.contextMenuService.showContextMenu({
            getAnchor: () => this.container,
            getActions: () => this.getDropdownMenuActions(),
            getActionViewItem: () => {},
            onHide: () => {
              this.anchorElement.blur();
            }
          });
        }
        getDropdownMenuActions() {
          const t = [],
            e = this.contextService.getWorkspace().folders;
          return this.contextService.getWorkbenchState() === 3 && e.length > 0 && t.push(...e.map((n, i) => {
            const r = this._folderSettingCounts.get(n.uri.toString());
            return {
              id: "folderSettingsTarget" + i,
              label: this.labelWithCount(n.name, r),
              tooltip: this.labelWithCount(n.name, r),
              checked: !!this.folder && Xc(this.folder.uri, n.uri),
              enabled: !0,
              class: void 0,
              run: () => this._action.run(n)
            };
          })), t;
        }
        labelWithCount(t, e) {
          return e && (t += ` (${e})`), t;
        }
      }, i0s = Ae([F(1, kr), F(2, Og), F(3, iv)], i0s), y6l = class extends S4 {
        constructor(t, e, n, i, r, s, o) {
          super(), this.contextService = n, this.instantiationService = i, this.environmentService = r, this.labelService = s, this.languageService = o, this._settingsTarget = null, this._onDidTargetChange = this._register(new Ze()), this.onDidTargetChange = this._onDidTargetChange.event, this.options = e ?? {}, this.create(t), this._register(this.contextService.onDidChangeWorkbenchState(() => this.onWorkbenchStateChanged())), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.update()));
        }
        resetLabels() {
          const t = this.environmentService.remoteAuthority,
            e = t && this.labelService.getHostLabel(Mt.vscodeRemote, t);
          this.userLocalSettings.label = D(8603, null), this.userRemoteSettings.label = D(8604, null) + (e ? ` [${e}]` : ""), this.workspaceSettings.label = D(8605, null), this.folderSettingsAction.label = D(8606, null);
        }
        create(t) {
          const e = gr(t, wi(".settings-tabs-widget"));
          this.settingsSwitcherBar = this._register(new cR(e, {
            orientation: hM.HORIZONTAL,
            focusOnlyEnabledItems: !0,
            ariaLabel: D(8607, null),
            ariaRole: "tablist",
            actionViewItemProvider: (r, s) => r.id === "folderSettings" ? this.folderSettings : void 0
          })), this.userLocalSettings = new rl("userSettings", "", ".settings-tab", !0, () => this.updateTarget(3)), this.userLocalSettings.tooltip = D(8608, null), this.userRemoteSettings = new rl("userSettingsRemote", "", ".settings-tab", !0, () => this.updateTarget(4));
          const n = this.environmentService.remoteAuthority,
            i = n && this.labelService.getHostLabel(Mt.vscodeRemote, n);
          this.userRemoteSettings.tooltip = D(8609, null) + (i ? ` [${i}]` : ""), this.workspaceSettings = new rl("workspaceSettings", "", ".settings-tab", !1, () => this.updateTarget(5)), this.folderSettingsAction = new rl("folderSettings", "", ".settings-tab", !1, async r => {
            this.updateTarget(zOe(r) ? r.uri : 3);
          }), this.folderSettings = this.instantiationService.createInstance(i0s, this.folderSettingsAction), this.resetLabels(), this.update(), this.settingsSwitcherBar.push([this.userLocalSettings, this.userRemoteSettings, this.workspaceSettings, this.folderSettingsAction]);
        }
        get settingsTarget() {
          return this._settingsTarget;
        }
        set settingsTarget(t) {
          this._settingsTarget = t, this.userLocalSettings.checked = this.settingsTarget === 3, this.userRemoteSettings.checked = this.settingsTarget === 4, this.workspaceSettings.checked = this.settingsTarget === 5, this.settingsTarget instanceof st ? (this.folderSettings.action.checked = !0, this.folderSettings.folder = this.contextService.getWorkspaceFolder(this.settingsTarget)) : this.folderSettings.action.checked = !1;
        }
        setResultCount(t, e) {
          if (t === 5) {
            let n = D(8610, null);
            e && (n += ` (${e})`), this.workspaceSettings.label = n;
          } else if (t === 3) {
            let n = D(8611, null);
            e && (n += ` (${e})`), this.userLocalSettings.label = n;
          } else t instanceof st && this.folderSettings.setCount(t, e);
        }
        updateLanguageFilterIndicators(t) {
          if (this.resetLabels(), t) {
            const e = this.languageService.getLanguageName(t);
            if (e) {
              const n = ` [${e}]`;
              this.userLocalSettings.label += n, this.userRemoteSettings.label += n, this.workspaceSettings.label += n, this.folderSettingsAction.label += n;
            }
          }
        }
        onWorkbenchStateChanged() {
          this.folderSettings.folder = null, this.update(), this.settingsTarget === 5 && this.contextService.getWorkbenchState() === 3 && this.updateTarget(3);
        }
        updateTarget(t) {
          return this.settingsTarget === t || t instanceof st && this.settingsTarget instanceof st && Xc(this.settingsTarget, t) || (this.settingsTarget = t, this._onDidTargetChange.fire(this.settingsTarget)), Promise.resolve(void 0);
        }
        async update() {
          this.settingsSwitcherBar.domNode.classList.toggle("empty-workbench", this.contextService.getWorkbenchState() === 1), this.userRemoteSettings.enabled = !!(this.options.enableRemoteSettings && this.environmentService.remoteAuthority), this.workspaceSettings.enabled = this.contextService.getWorkbenchState() !== 1, this.folderSettings.action.enabled = this.contextService.getWorkbenchState() === 3 && this.contextService.getWorkspace().folders.length > 0, this.workspaceSettings.tooltip = D(8612, null);
        }
      }, y6l = Ae([F(2, kr), F(3, _n), F(4, cs), F(5, Kp), F(6, Dh)], y6l), r0s = class extends S4 {
        constructor(t, e, n, i, r, s) {
          super(), this.options = e, this.contextViewService = n, this.instantiationService = i, this.contextKeyService = r, this.keybindingService = s, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onFocus = this._register(new Ze()), this.onFocus = this._onFocus.event, this.create(t);
        }
        create(t) {
          this.domNode = gr(t, wi("div.settings-header-widget")), this.createSearchContainer(gr(this.domNode, wi("div.settings-search-container"))), this.controlsDiv = gr(this.domNode, wi("div.settings-search-controls")), this.options.showResultCount && (this.countElement = gr(this.controlsDiv, wi(".settings-count-widget")), this.countElement.style.backgroundColor = tl(hnt), this.countElement.style.color = tl(Aai), this.countElement.style.border = `1px solid ${tl(Id)}`), this.inputBox.inputElement.setAttribute("aria-live", this.options.ariaLive || "off"), this.options.ariaLabelledBy && this.inputBox.inputElement.setAttribute("aria-labelledBy", this.options.ariaLabelledBy);
          const e = this._register(U3(this.inputBox.inputElement));
          this._register(e.onDidFocus(() => this._onFocus.fire()));
          const n = this.options.focusKey;
          n && (this._register(e.onDidFocus(() => n.set(!0))), this._register(e.onDidBlur(() => n.set(!1))));
        }
        createSearchContainer(t) {
          this.searchContainer = t;
          const e = gr(this.searchContainer, wi("div.settings-search-input"));
          this.inputBox = this._register(this.createInputBox(e)), this._register(this.inputBox.onDidChange(n => this._onDidChange.fire(n)));
        }
        createInputBox(t) {
          const e = () => p0i(this.keybindingService);
          return new u0i(t, this.contextViewService, {
            ...this.options,
            showHistoryHint: e
          }, this.contextKeyService);
        }
        showMessage(t) {
          this.countElement && t !== this.countElement.textContent && (this.countElement.textContent = t, this.inputBox.inputElement.setAttribute("aria-label", t), this.inputBox.inputElement.style.paddingRight = this.getControlsWidth() + "px");
        }
        layout(t) {
          t.width < 400 ? (this.countElement?.classList.add("hide"), this.inputBox.inputElement.style.paddingRight = "0px") : (this.countElement?.classList.remove("hide"), this.inputBox.inputElement.style.paddingRight = this.getControlsWidth() + "px");
        }
        getControlsWidth() {
          return (this.countElement ? Bj(this.countElement) : 0) + 20;
        }
        focus() {
          this.inputBox.focus(), this.getValue() && this.inputBox.select();
        }
        hasFocus() {
          return this.inputBox.hasFocus();
        }
        clear() {
          this.inputBox.value = "";
        }
        getValue() {
          return this.inputBox.value;
        }
        setValue(t) {
          return this.inputBox.value = t;
        }
        dispose() {
          this.options.focusKey?.set(!1), super.dispose();
        }
      }, r0s = Ae([F(2, XN), F(3, _n), F(4, Dr), F(5, Nl)], r0s), S6l = class extends at {
        constructor(t) {
          super(), this.editor = t, this._line = -1, this._preferences = [], this._onClick = this._register(new Ze()), this.onClick = this._onClick.event, this._editPreferenceDecoration = this.editor.createDecorationsCollection(), this._register(this.editor.onMouseDown(e => {
            e.target.type !== 2 || e.target.detail.isAfterLines || !this.isVisible() || this._onClick.fire(e);
          }));
        }
        get preferences() {
          return this._preferences;
        }
        getLine() {
          return this._line;
        }
        show(t, e, n) {
          this._preferences = n;
          const i = [];
          this._line = t, i.push({
            options: {
              description: "edit-preference-widget-decoration",
              glyphMarginClassName: ni.asClassName(_6l),
              glyphMarginHoverMessage: new zg().appendText(e),
              stickiness: 1
            },
            range: {
              startLineNumber: t,
              startColumn: 1,
              endLineNumber: t,
              endColumn: 1
            }
          }), this._editPreferenceDecoration.set(i);
        }
        hide() {
          this._editPreferenceDecoration.clear();
        }
        isVisible() {
          return this._editPreferenceDecoration.length > 0;
        }
        dispose() {
          this.hide(), super.dispose();
        }
      };
    }
  }),
  s0s,
  tBe,
  B3n,
  z3g = L({
    "keybindingWidgets.js"() {
      "use strict";

      E(), ZD0(), Lt(), Ri(), Ve(), qt(), P8t(), MY(), Oa(), qn(), gD(), iT(), uF(), nu(), wg(), kt(), Ip(), q3g(), Xn(), Vi(), pM(), s0s = class extends r0s {
        constructor(t, e, n, i, r, s) {
          super(t, e, n, i, r, s), this.recordDisposables = this._register(new Pt()), this._onKeybinding = this._register(new Ze()), this.onKeybinding = this._onKeybinding.event, this._onEnter = this._register(new Ze()), this.onEnter = this._onEnter.event, this._onEscape = this._register(new Ze()), this.onEscape = this._onEscape.event, this._onBlur = this._register(new Ze()), this.onBlur = this._onBlur.event, this._register(On(() => this.stopRecordingKeys())), this._chords = null, this._inputValue = "";
        }
        clear() {
          this._chords = null, super.clear();
        }
        startRecordingKeys() {
          this.recordDisposables.add(si(this.inputBox.inputElement, Mr.KEY_DOWN, t => this._onKeyDown(new tv(t)))), this.recordDisposables.add(si(this.inputBox.inputElement, Mr.BLUR, () => this._onBlur.fire())), this.recordDisposables.add(si(this.inputBox.inputElement, Mr.INPUT, () => {
            this.setInputValue(this._inputValue);
          }));
        }
        stopRecordingKeys() {
          this._chords = null, this.recordDisposables.clear();
        }
        setInputValue(t) {
          this._inputValue = t, this.inputBox.value = this._inputValue;
        }
        _onKeyDown(t) {
          if (t.preventDefault(), t.stopPropagation(), !this.options.recordEnter && t.equals(Xe.Enter)) {
            this._onEnter.fire();
            return;
          }
          if (t.equals(Xe.Escape)) {
            this._onEscape.fire();
            return;
          }
          this.printKeybinding(t);
        }
        printKeybinding(t) {
          const e = this.keybindingService.resolveKeyboardEvent(t),
            n = `code: ${t.browserEvent.code}, keyCode: ${t.browserEvent.keyCode}, key: ${t.browserEvent.key} => UI: ${e.getAriaLabel()}, user settings: ${e.getUserSettingsLabel()}, dispatch: ${e.getDispatchChords()[0]}`,
            i = this.options;
          this._chords || (this._chords = []), this._chords.length > 0 && this._chords[this._chords.length - 1].getDispatchChords()[0] === null ? this._chords[this._chords.length - 1] = e : (this._chords.length === 2 && (this._chords = []), this._chords.push(e));
          const s = this._chords.map(o => o.getUserSettingsLabel() || "").join(" ");
          this.setInputValue(i.quoteRecordedKeys ? `"${s}"` : s), this.inputBox.inputElement.title = n, this._onKeybinding.fire(this._chords);
        }
      }, s0s = Ae([F(2, XN), F(3, _n), F(4, Dr), F(5, Nl)], s0s), tBe = class extends S4 {
        constructor(t, e, n) {
          super(), this._keybindingDisposables = this._register(new Pt()), this._chords = null, this._isVisible = !1, this._confirmOnBlur = !1, this._onHide = this._register(new Ze()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onShowExistingKeybindings = this._register(new Ze()), this.onShowExistingKeybidings = this._onShowExistingKeybindings.event, e && typeof e == "object" && "confirmOnBlur" in e && (this._confirmOnBlur = !!e.confirmOnBlur);
          const i = typeof e == "function" ? e : n;
          this._domNode = I0(document.createElement("div")), this._domNode.setDisplay("none"), this._domNode.setClassName("defineKeybindingWidget"), this._domNode.setWidth(tBe.WIDTH), this._domNode.setHeight(tBe.HEIGHT);
          const r = D(8530, null);
          gr(this._domNode.domNode, wi(".message", void 0, r)), this._domNode.domNode.style.backgroundColor = tl(_Z), this._domNode.domNode.style.color = tl(Vyt), this._domNode.domNode.style.boxShadow = `0 2px 8px ${tl(ZAe)}`, this._keybindingInputWidget = this._register(i.createInstance(s0s, this._domNode.domNode, {
            ariaLabel: r,
            history: new Set([]),
            inputBoxStyles: gRe
          })), this._keybindingInputWidget.startRecordingKeys(), this._register(this._keybindingInputWidget.onKeybinding(s => this.onKeybinding(s))), this._register(this._keybindingInputWidget.onEnter(() => this.hide())), this._register(this._keybindingInputWidget.onEscape(() => this.clearOrHide())), this._register(this._keybindingInputWidget.onBlur(() => this.onCancel())), this._outputNode = gr(this._domNode.domNode, wi(".output")), this._showExistingKeybindingsNode = gr(this._domNode.domNode, wi(".existing")), t && gr(t, this._domNode.domNode);
        }
        get domNode() {
          return this._domNode.domNode;
        }
        define() {
          return this._keybindingInputWidget.clear(), x_.withAsyncBody(async t => {
            this._isVisible || (this._isVisible = !0, this._domNode.setDisplay("block"), this._chords = null, this._keybindingInputWidget.setInputValue(""), ay(this._outputNode), ay(this._showExistingKeybindingsNode), await pd(0), this._keybindingInputWidget.focus());
            const e = this._onHide.event(() => {
              t(this.getUserSettingsLabel()), e.dispose();
            });
          });
        }
        layout(t) {
          const e = Math.round((t.height - tBe.HEIGHT) / 2);
          this._domNode.setTop(e);
          const n = Math.round((t.width - tBe.WIDTH) / 2);
          this._domNode.setLeft(n);
        }
        printExisting(t) {
          if (t > 0) {
            const e = wi("span.existingText"),
              n = D(t === 1 ? 8531 : 8532, null, t);
            gr(e, document.createTextNode(n)), R8(n), this._showExistingKeybindingsNode.appendChild(e), e.onmousedown = i => {
              i.preventDefault();
            }, e.onmouseup = i => {
              i.preventDefault();
            }, e.onclick = () => {
              this._onShowExistingKeybindings.fire(this.getUserSettingsLabel());
            };
          }
        }
        onKeybinding(t) {
          if (this._keybindingDisposables.clear(), this._chords = t, ay(this._outputNode), ay(this._showExistingKeybindingsNode), this._keybindingDisposables.add(new eSt(this._outputNode, Hf, Hci)).set(this._chords?.[0] ?? void 0), this._chords) for (let i = 1; i < this._chords.length; i++) this._outputNode.appendChild(document.createTextNode(D(8533, null))), this._keybindingDisposables.add(new eSt(this._outputNode, Hf, Hci)).set(this._chords[i]);
          const n = this.getUserSettingsLabel();
          n && this._onDidChange.fire(n);
        }
        getUserSettingsLabel() {
          let t = null;
          return this._chords && (t = this._chords.map(e => e.getUserSettingsLabel()).join(" ")), t;
        }
        onCancel() {
          this._confirmOnBlur && this._chords !== null ? this.hide() : (this._chords = null, this.hide());
        }
        clearOrHide() {
          this._chords === null ? this.hide() : (this._chords = null, this._keybindingInputWidget.clear(), ay(this._outputNode), ay(this._showExistingKeybindingsNode));
        }
        hide() {
          this._domNode.setDisplay("none"), this._isVisible = !1, this._onHide.fire();
        }
      }, tBe.WIDTH = 400, tBe.HEIGHT = 110, tBe = Ae([F(2, _n)], tBe), B3n = class extends at {
        constructor(t, e) {
          super(), this._editor = t, this._widget = this._register(e.createInstance(tBe, null, {
            confirmOnBlur: !1
          })), this._editor.addOverlayWidget(this);
        }
        getId() {
          return B3n.ID;
        }
        getDomNode() {
          return this._widget.domNode;
        }
        getPosition() {
          return {
            preference: null
          };
        }
        dispose() {
          this._editor.removeOverlayWidget(this), super.dispose();
        }
        start() {
          this._editor.hasModel() && this._editor.revealPositionInCenterIfOutsideViewport(this._editor.getPosition(), 0);
          const t = this._editor.getLayoutInfo();
          return this._widget.layout(new ed(t.width, t.height)), this._widget.define();
        }
      }, B3n.ID = "editor.contrib.defineKeybindingWidget", B3n = Ae([F(1, _n)], B3n);
    }
  }),
  l30 = L({
    "keyBindingRecorder.css"() {}
  });
function V3g(t) {
  const e = as();
  let n, i;
  const [r, s] = Yt({
      status: "waiting",
      currentKeys: null,
      currentKeysUserSetting: null,
      finalKeybinding: null,
      finalKeybindingUserSetting: null
    }),
    o = a => {
      if (!a) return null;
      try {
        const l = e.keybindingService.lookupKeybinding(a);
        if (l) return l.getLabel() || a;
        const c = vr ? Ju.Macintosh : La ? Ju.Windows : Ju.Linux,
          u = a.split("+").map(p => p.trim()),
          d = {
            ctrlKey: u.some(p => p.toLowerCase() === "ctrl"),
            shiftKey: u.some(p => p.toLowerCase() === "shift"),
            altKey: u.some(p => p.toLowerCase() === "alt" || p.toLowerCase() === "opt"),
            metaKey: u.some(p => p.toLowerCase() === "cmd" || p.toLowerCase() === "win" || p.toLowerCase() === "meta")
          },
          h = u.find(p => !["ctrl", "shift", "alt", "opt", "cmd", "win", "meta"].includes(p.toLowerCase())) || "";
        return k8t.toLabel(c, [{
          ...d,
          keyCode: 0,
          key: h
        }], p => p.key);
      } catch (l) {
        return console.error("Error converting keybinding:", l), a;
      }
    };
  return tu(() => {
    if (n) {
      i = e.instantiationService.createInstance(tBe, n, {
        confirmOnBlur: t.confirmOnBlur
      });
      const a = {
        ...r(),
        status: "recording"
      };
      if (s(a), i) {
        const l = "_keybindingInputWidget";
        if (l in i) {
          const u = i[l],
            d = u.onKeybinding(h => {
              if (h && h.length > 0) {
                const p = h.map(_ => _.getLabel()).filter(Boolean).join(" "),
                  f = h.map(_ => _.getUserSettingsLabel()).filter(Boolean).join(" "),
                  g = {
                    ...r(),
                    currentKeys: p || null,
                    currentKeysUserSetting: f || null
                  };
                s(g);
              }
            });
          if (Zn(() => {
            d.dispose();
          }), u.onEscape) {
            const h = u.onEscape(() => {
              if (r().currentKeys === null && r().currentKeysUserSetting === null) s({
                status: "waiting",
                currentKeys: null,
                currentKeysUserSetting: null,
                finalKeybinding: null,
                finalKeybindingUserSetting: null
              }), t.onCancel && t.onCancel();else {
                const p = {
                  ...r(),
                  currentKeys: null,
                  currentKeysUserSetting: null
                };
                s(p), u.clear && u.clear();
              }
            });
            Zn(() => {
              h.dispose();
            });
          }
        }
        if ("onDidChange" in i) {
          const u = i.onDidChange(d => {
            if (!d) {
              const h = {
                ...r(),
                currentKeys: null,
                currentKeysUserSetting: null
              };
              s(h);
            }
          });
          Zn(() => {
            u.dispose();
          });
        }
        let c = !0;
        Zn(() => {
          c = !1;
        }), i.define().then(u => {
          if (!c) return;
          const h = {
            status: "complete",
            currentKeys: null,
            currentKeysUserSetting: null,
            finalKeybinding: o(u),
            finalKeybindingUserSetting: u
          };
          s(h), t.onKeybindingRecorded && t.onKeybindingRecorded(h);
        }, () => {
          c && (s({
            status: "waiting",
            currentKeys: null,
            currentKeysUserSetting: null,
            finalKeybinding: null,
            finalKeybindingUserSetting: null
          }), t.onCancel && t.onCancel());
        }).catch(u => {
          c && console.error("Error in keybinding recording:", u);
        });
      }
    }
  }), Zn(() => {
    i?.dispose();
  }), [(() => {
    var a = K3g(),
      l = n;
    return typeof l == "function" ? td(l, a) : n = a, a.style.setProperty("position", "absolute"), a.style.setProperty("width", "0"), a.style.setProperty("height", "0"), a.style.setProperty("overflow", "hidden"), a.style.setProperty("opacity", "0"), a;
  })(), Kr(() => t.children(r()))];
}
var K3g,
  Y3g = L({
    "KeybindingRecorder.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), w8t(), Ri(), Vo(), z3g(), l30(), K3g = Ct("<div>");
    }
  });
function c30(t) {
  const e = as(),
    n = Z4(t.actionId),
    [i, r] = Yt(!1),
    [s, o] = Yt(!1),
    [a, l] = Yt(null),
    [c, u] = Yt(!1),
    d = vt(() => t.showAsButton ? "cursor-pointer text-[12px] leading-[16px] text-[var(--vscode-terminal-ansiCyan)] px-1 py-0.5 rounded border border-solid border-b-2 active:border-b hover:border-b-[3px] transition-[border-bottom-width] duration-100 ease-in-out" : "text-[12px] leading-[150%] px-1 py-0.5 rounded bg-editor-range-highlight-background text-[var(--vscode-terminal-ansiCyan)] transition-opacity duration-100"),
    h = vt(() => i() ? "border-[var(--vscode-terminal-ansiCyan)]" : "border-[color-mix(in_srgb,var(--vscode-terminal-ansiCyan)_20%,var(--vscode-keybindingLabel-border)_80%)]"),
    p = vt(() => n() || i() ? "opacity-80 hover:opacity-100" : "opacity-20 hover:opacity-60"),
    f = () => {
      r(y => !y), i() ? u(!1) : u(!0);
    },
    g = vt(() => t.showAsButton ? f : void 0),
    _ = async y => {
      o(!0);
      const S = y.finalKeybinding?.toLowerCase().replace("backspace", "\u232B").replace("enter", "\u21B5");
      l(S === "tab" ? "Tab" : S?.toUpperCase() ?? null);
      try {
        if (!e) return;
        const k = y.finalKeybindingUserSetting || y.currentKeysUserSetting;
        if (!k) {
          o(!1), l(null), r(!1);
          return;
        }
        const w = t.actionId,
          T = e.keybindingService,
          I = e.keybindingEditingService;
        if (!T || !I) {
          e.notificationService?.error("Keybinding services not available");
          return;
        }
        try {
          if (T.lookupKeybinding(w)) {
            const P = T.getKeybindings().filter(M => M.command === w);
            if (P.length > 0) {
              const M = P[0];
              await I.editKeybinding(M, k, M.when?.serialize());
            } else {
              const M = T.getKeybindings().find(N => N.command === w)?.when?.serialize();
              await I.addKeybindingRule(w, k, M);
            }
          } else await I.addKeybindingRule(w, k);
          n();
        } catch (A) {
          console.error("Error saving keybinding:", A), e.commandService && e.notificationService?.info(`Please add the keybinding manually for action: ${w} = ${k}. Error: ${A instanceof Error ? A.message : String(A)}`);
        }
      } catch (k) {
        console.error("Failed to save keybinding:", k), e.notificationService?.error(`Failed to save keybinding: ${k instanceof Error ? k.message : String(k)}`);
      } finally {
        r(!1), setTimeout(() => {
          o(!1), l(null);
        }, 300);
      }
    },
    b = async () => {
      if (!(!n() || !e)) try {
        const y = t.actionId,
          S = e.keybindingService,
          k = e.keybindingEditingService;
        if (!S || !k) {
          e.notificationService?.error("Keybinding services not available");
          return;
        }
        const w = S.getKeybindings().filter(T => T.command === y);
        w.length > 0 && (await k.removeKeybinding(w[0]), n());
      } catch (y) {
        console.error("Failed to remove keybinding:", y);
      }
    };
  return (() => {
    var y = Q3g();
    return xM(y, "click", g()), y.style.setProperty("font-feature-settings", "'cv05' on"), je(y, Ie(Bt, {
      get when() {
        return Kr(() => !i())() && !s();
      },
      get children() {
        return n() ?? (t.showAsButton ? "Keybind" : "Add");
      }
    }), null), je(y, Ie(Bt, {
      get when() {
        return s();
      },
      get children() {
        return a();
      }
    }), null), je(y, Ie(Bt, {
      get when() {
        return i();
      },
      get children() {
        var S = X3g(),
          k = S.firstChild,
          w = k.firstChild;
        return je(S, Ie(V3g, {
          get confirmOnBlur() {
            return t.confirmOnBlur ?? !0;
          },
          onKeybindingRecorded: T => {
            r(!1), u(!1), _(T);
          },
          onCancel: () => {
            r(!1), u(!1);
          },
          children: T => (T.currentKeys && c() ? u(!1) : !T.currentKeys && !c() && i() && u(!0), (() => {
            var I = Z3g();
            return je(I, Ie(o2, {
              get children() {
                return [Ie(Up, {
                  get when() {
                    return !n() && !T.currentKeys;
                  },
                  children: "Press"
                }), Ie(Up, {
                  when: !0,
                  get children() {
                    return T.currentKeys ?? n();
                  }
                })];
              }
            })), Wn(() => Lr(I, c() ? "hard-pulse" : "")), I;
          })())
        }), k), k.addEventListener("mousedown", T => {
          T.stopImmediatePropagation(), i() && n() && b(), r(!1), u(!1);
        }), Wn(() => Lr(w, `${ni.asClassName(yt.xTwo)} !text-[10px]`)), S;
      }
    }), null), Wn(() => Lr(y, `${d()} ${h()} ${p()} ${t.class || ""} relative`)), y;
  })();
}
var X3g,
  Q3g,
  Z3g,
  u30 = L({
    "KeyboardShortcutButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), ITe(), Y3g(), X3g = Ct('<div class="flex items-center whitespace-nowrap gap-1 flex-nowrap text-nowrap"><span class="cursor-pointer text-foreground inline-flex items-center justify-center"><i aria-label=Cancel>'), Q3g = Ct("<div>"), Z3g = Ct("<span>");
    }
  });
async function J3g(t, e, n, i) {
  const r = t.getKeybindings().filter(s => s.command === n);
  r.length > 0 ? await e.editKeybinding(r[0], i, r[0].when?.serialize()) : await e.addKeybindingRule(n, i);
}
function eNg(t, e) {
  return t.resolvedKeybinding?.getUserSettingsLabel() === e;
}
function d30(t) {
  let e, n;
  const i = () => {
    if (!t.onHeightChange) return;
    if (t.role !== "bottom") {
      t.onHeightChange(0);
      return;
    }
    const s = e;
    if (!s) {
      t.onHeightChange(0);
      return;
    }
    const o = s.getBoundingClientRect().height,
      a = t.role === "bottom" ? 4 : 0;
    t.onHeightChange(o > 0 ? o + a : 0);
  };
  jn(() => {
    if (!t.onHeightChange) return;
    const s = t.role === "bottom";
    let o = !1;
    queueMicrotask(() => {
      if (o || !t.onHeightChange) return;
      if (!s) {
        t.onHeightChange(0);
        return;
      }
      const a = e;
      if (!a) {
        t.onHeightChange(0);
        return;
      }
      n || (n = new ResizeObserver(() => {
        i();
      })), n.observe(a), i();
    }), Zn(() => {
      o = !0, n && e && n.unobserve(e);
    });
  }), Zn(() => {
    n && n.disconnect(), t.onHeightChange?.(0);
  });
  const r = () => {
    const s = t.toolbarHeight;
    if (t.role === "bottom" && s !== void 0) return {
      "margin-bottom": `${s + 4}px`
    };
  };
  return (() => {
    var s = tNg(),
      o = s.firstChild,
      a = o.firstChild,
      l = a.firstChild,
      c = l.nextSibling,
      u = a.nextSibling,
      d = u.firstChild,
      h = d.firstChild,
      p = h.firstChild,
      f = p.nextSibling,
      g = f.nextSibling,
      _ = d.nextSibling;
    return td(b => {
      e = b ?? void 0;
    }, s), je(a, Ie(c30, {
      actionId: JGt,
      showAsButton: !1
    }), c), d.addEventListener("click", b => {
      b.stopPropagation();
      const y = [JGt, CMn, EMi];
      for (const S of y) J3g(t.keybindingService, t.keybindingEditingService, S, uLi);
      t.setShowKeybindingPopup(!1);
    }), So(d, "aria-label", `Revert keyboard shortcut to ${uLi}`), h.style.setProperty("margin-left", "4px"), je(h, iNg, f), _.addEventListener("click", b => {
      b.stopPropagation(), t.setShowKeybindingPopup(!1);
    }), _.style.setProperty("font-size", "14px"), _.style.setProperty("opacity", "0.7"), Wn(b => {
      var y = ["bg-dropdown-background border-dropdown-border border border-solid absolute -left-px -right-px z-[11]", "p-1 rounded-lg shadow-md fade-in-fast", t.role === "bottom" && t.toolbarHeight === void 0 ? "bottom-full mb-1" : t.role === "bottom" ? "bottom-full" : "top-full mt-1"].join(" "),
        S = {
          "box-shadow": "0px 36px 50px 0px rgba(0, 0, 0, 0.14), 0px 0px 3px 0px rgba(0, 0, 0, 0.25), 0px 0px 3px 0px rgba(255, 255, 255, 0.05) inset",
          ...(r() ?? {})
        },
        k = `cursor-pointer ${ni.asClassName(yt.close)}`;
      return y !== b.e && Lr(s, b.e = y), b.t = Ka(s, S, b.t), k !== b.a && Lr(_, b.a = k), b;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}