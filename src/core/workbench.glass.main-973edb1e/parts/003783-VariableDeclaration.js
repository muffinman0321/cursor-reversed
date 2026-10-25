var gio = class extends wuu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
    super(t, e, n, i, r, s, o, a, c, u, d, h, p, f, g, _, b, y), this.nativeHostService = l;
  }
  toNativeOpenDialogOptions(t) {
    return {
      forceNewWindow: t.forceNewWindow,
      cursorForceNewWindow: t.cursorForceNewWindow,
      telemetryExtraData: t.telemetryExtraData,
      defaultPath: t.defaultUri?.fsPath
    };
  }
  shouldUseSimplified(t) {
    const e = this.configurationService.getValue("files.simpleDialog.enable") === !0,
      n = this.configurationService.getValue("window.openFilesInNewWindow") === "on";
    return {
      useSimplified: t !== Mt.file && t !== Mt.vscodeUserData || e,
      isSetting: n
    };
  }
  async pickFileFolderAndOpen(t) {
    const e = this.getFileSystemSchema(t);
    t.defaultUri || (t.defaultUri = await this.defaultFilePath(e));
    const n = this.shouldUseSimplified(e);
    return n.useSimplified ? this.pickFileFolderAndOpenSimplified(e, t, n.isSetting) : this.nativeHostService.pickFileFolderAndOpen(this.toNativeOpenDialogOptions(t));
  }
  async pickFileAndOpen(t) {
    const e = this.getFileSystemSchema(t);
    t.defaultUri || (t.defaultUri = await this.defaultFilePath(e));
    const n = this.shouldUseSimplified(e);
    return n.useSimplified ? this.pickFileAndOpenSimplified(e, t, n.isSetting) : this.nativeHostService.pickFileAndOpen(this.toNativeOpenDialogOptions(t));
  }
  async pickFolderAndOpen(t) {
    const e = this.getFileSystemSchema(t);
    return t.defaultUri || (t.defaultUri = await this.defaultFolderPath(e)), this.shouldUseSimplified(e).useSimplified ? this.pickFolderAndOpenSimplified(e, t) : this.nativeHostService.pickFolderAndOpen(this.toNativeOpenDialogOptions(t));
  }
  async pickWorkspaceAndOpen(t) {
    t.availableFileSystems = this.getWorkspaceAvailableFileSystems(t);
    const e = this.getFileSystemSchema(t);
    return t.defaultUri || (t.defaultUri = await this.defaultWorkspacePath(e)), this.shouldUseSimplified(e).useSimplified ? this.pickWorkspaceAndOpenSimplified(e, t) : this.nativeHostService.pickWorkspaceAndOpen(this.toNativeOpenDialogOptions(t));
  }
  async pickFileToSave(t, e) {
    const n = this.getFileSystemSchema({
        defaultUri: t,
        availableFileSystems: e
      }),
      i = this.getPickFileToSaveDialogOptions(t, e);
    if (this.shouldUseSimplified(n).useSimplified) return this.pickFileToSaveSimplified(n, i);
    {
      const r = await this.nativeHostService.showSaveDialog(this.toNativeSaveDialogOptions(i));
      if (r && !r.canceled && r.filePath) {
        const s = st.file(r.filePath);
        return this.addFileToRecentlyOpened(s), s;
      }
    }
  }
  toNativeSaveDialogOptions(t) {
    return t.defaultUri = t.defaultUri ? st.file(t.defaultUri.path) : void 0, {
      defaultPath: t.defaultUri?.fsPath,
      buttonLabel: typeof t.saveLabel == "string" ? t.saveLabel : t.saveLabel?.withMnemonic,
      filters: t.filters,
      title: t.title,
      targetWindowId: al().vscodeWindowId
    };
  }
  async showSaveDialog(t) {
    const e = this.getFileSystemSchema(t);
    if (this.shouldUseSimplified(e).useSimplified) return this.showSaveDialogSimplified(e, t);
    const n = await this.nativeHostService.showSaveDialog(this.toNativeSaveDialogOptions(t));
    if (n && !n.canceled && n.filePath) return st.file(n.filePath);
  }
  async showOpenDialog(t) {
    const e = this.getFileSystemSchema(t);
    if (this.shouldUseSimplified(e).useSimplified) return this.showOpenDialogSimplified(e, t);
    const n = {
      title: t.title,
      defaultPath: t.defaultUri?.fsPath,
      buttonLabel: typeof t.openLabel == "string" ? t.openLabel : t.openLabel?.withMnemonic,
      filters: t.filters,
      properties: [],
      targetWindowId: al().vscodeWindowId
    };
    n.properties.push("createDirectory"), t.canSelectFiles && n.properties.push("openFile"), t.canSelectFolders && n.properties.push("openDirectory"), t.canSelectMany && n.properties.push("multiSelections");
    const i = await this.nativeHostService.showOpenDialog(n);
    return i && Array.isArray(i.filePaths) && i.filePaths.length > 0 ? i.filePaths.map(st.file) : void 0;
  }
};
gio = Ae([F(0, Ec), F(1, kr), F(2, hI), F(3, cs), F(4, _n), F(5, fi), F(6, Vr), F(7, oc), F(8, Ah), F(9, ud), F(10, Dh), F(11, sN), F(12, Kp), F(13, yd), F(14, sr), F(15, mr), F(16, Xu), F(17, Ni), F(18, ia)], gio), Cn(Zy, gio, 1), E(), q$(), _I(), zo(), JR(), Ve(), Yi(), Rr(), Sn(), vv(), kt(), Sd(), CV();
var Cuu = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._instantiationService = t, this._glassQuickInputRouterService = e, this._fileService = n, this._environmentService = i, this._pathService = r, this._workspaceContextService = s, this._historyService = o;
  }
  async showOpenDialog(t) {
    const e = this._instantiationService.createInstance(fio);
    try {
      return await e.showOpenDialog(t);
    } finally {
      e.dispose();
    }
  }
  async showSaveDialog(t) {
    const {
        defaultDir: e,
        defaultName: n
      } = await this._resolveDefaultSaveTarget(t.defaultUri),
      i = typeof t.saveLabel == "string" ? t.saveLabel : t.saveLabel?.withoutMnemonic ?? "Save",
      s = (await this._glassQuickInputRouterService.requestPrompt({
        title: t.title ?? "Save As",
        defaultValue: n,
        confirmLabel: i,
        cancelLabel: "Cancel",
        ignoreFocusLost: !0,
        validateInput: async o => o.trim() ? void 0 : "A file name is required."
      }))?.trim();
    if (s) return this._resolveSaveUri(e, s);
  }
  async _resolveDefaultSaveTarget(t) {
    if (!t) return {
      defaultDir: await this._defaultSaveDirectory(),
      defaultName: "Untitled-1"
    };
    try {
      if ((await this._fileService.stat(t)).isDirectory) return {
        defaultDir: t,
        defaultName: "Untitled-1"
      };
    } catch {}
    return {
      defaultDir: Dc(t),
      defaultName: Ta(t) || "Untitled-1"
    };
  }
  async _defaultSaveDirectory() {
    const t = this._pathService.defaultUriScheme,
      e = this._environmentService.remoteAuthority,
      n = this._excludeInternalProjectState(this._historyService.getLastActiveFile(t, e));
    return n ? Dc(n) : this._excludeInternalProjectState(this._historyService.getLastActiveWorkspaceRoot(t, e)) ?? this._workspaceContextService.getWorkspace().folders[0]?.uri ?? (await this._pathService.userHome({
      preferLocal: !this._environmentService.remoteAuthority
    }));
  }
  _excludeInternalProjectState(t) {
    if (!(t && lGm(t.path))) return t;
  }
  _resolveSaveUri(t, e) {
    if (!this._isAbsoluteUserPath(e)) {
      const s = e.split(/[/\\]+/).filter(o => o.length > 0);
      return s.length === 0 ? js(t, "Untitled-1") : js(t, ...s);
    }
    if (t.scheme === Mt.file) return st.file(e);
    const n = e.startsWith("\\\\") || e.startsWith("/") ? e : `/${e.replace(/\\/g, "/")}`,
      i = st.from({
        scheme: t.scheme,
        path: n,
        query: t.query,
        fragment: t.fragment
      }),
      r = this._environmentService.remoteAuthority ?? t.authority;
    return A6(i, r, r ? this._pathService.defaultUriScheme : i.scheme);
  }
  _isAbsoluteUserPath(t) {
    return t.startsWith("/") || t.startsWith("\\\\") ? !0 : $pn(t) && (t[2] === "/" || t[2] === "\\");
  }
};
Cuu = Ae([F(0, _n), F(1, sJi), F(2, a_), F(3, jC), F(4, r9), F(5, J_), F(6, hI)], Cuu);
var COx = class extends gio {
  getSimpleFileDialog() {
    return this.instantiationService.createInstance(Cuu);
  }
};
E(), s0(), kt(), SDe(), ED(), E(), jYe(), fo(), qt(), Ve(), rb(), dNi();
var uty = class extends at {
    constructor(t, e, n) {
      super(), this.createPickHandle = t, this.glassQuickInputRouterService = e, this.useSeparators = n, this.type = Q2r.QuickPick, this.filterValue = i => i, this._buttons = [], this._enabled = !0, this._busy = !1, this._ignoreFocusOut = !1, this._value = "", this._canAcceptInBackground = !1, this._ok = "default", this._customButton = !1, this._items = [], this._canSelectMany = !1, this._matchOnDescription = !1, this._matchOnDetail = !1, this._matchOnLabel = !0, this._matchOnLabelMode = "fuzzy", this._sortByLabel = !0, this._keepScrollPosition = !1, this._activeItems = [], this._itemActivation = DW.FIRST, this._selectedItems = [], this._severity = Wa.Ignore, this._hideInput = !1, this._hideCountBadge = !1, this._hideCheckAll = !1, this.visible = !1, this.isResolvingFromAccept = !1, this.pendingWillAcceptApproval = !1, this.currentPickRequestId = 0, this.onDidHideEmitter = this._register(new Ze()), this.onWillHideEmitter = this._register(new Ze()), this.onDisposeEmitter = this._register(new Ze()), this.onDidTriggerButtonEmitter = this._register(new Ze()), this.onDidChangeValueEmitter = this._register(new Ze()), this.onWillAcceptEmitter = this._register(new Ze()), this.onDidAcceptEmitter = this._register(new Ze()), this.onDidCustomEmitter = this._register(new Ze()), this.onDidTriggerItemButtonEmitter = this._register(new Ze()), this.onDidTriggerSeparatorButtonEmitter = this._register(new Ze()), this.onDidChangeActiveEmitter = this._register(new Ze()), this.onDidChangeSelectionEmitter = this._register(new Ze()), this.onDidHide = this.onDidHideEmitter.event, this.onWillHide = this.onWillHideEmitter.event, this.onDispose = this.onDisposeEmitter.event, this.onDidTriggerButton = this.onDidTriggerButtonEmitter.event, this.onDidChangeValue = this.onDidChangeValueEmitter.event, this.onWillAccept = this.onWillAcceptEmitter.event, this.onDidAccept = this.onDidAcceptEmitter.event, this.onDidCustom = this.onDidCustomEmitter.event, this.onDidTriggerItemButton = this.onDidTriggerItemButtonEmitter.event, this.onDidTriggerSeparatorButton = this.onDidTriggerSeparatorButtonEmitter.event, this.onDidChangeActive = this.onDidChangeActiveEmitter.event, this.onDidChangeSelection = this.onDidChangeSelectionEmitter.event, this.keyMods = Gea;
    }
    get title() {
      return this._title;
    }
    set title(t) {
      this._title = t, this.updatePickRequest({
        title: t
      });
    }
    get description() {
      return this._description;
    }
    set description(t) {
      this._description = t, this.updatePickRequest({
        description: t
      });
    }
    get widget() {
      return this._widget;
    }
    set widget(t) {
      this._widget = t;
    }
    get step() {
      return this._step;
    }
    set step(t) {
      this._step = t;
    }
    get totalSteps() {
      return this._totalSteps;
    }
    set totalSteps(t) {
      this._totalSteps = t;
    }
    get buttons() {
      return this._buttons;
    }
    set buttons(t) {
      this._buttons = t;
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(t) {
      this._enabled = t;
    }
    get contextKey() {
      return this._contextKey;
    }
    set contextKey(t) {
      this._contextKey = t;
    }
    get busy() {
      return this._busy;
    }
    set busy(t) {
      this._busy = t;
    }
    get ignoreFocusOut() {
      return this._ignoreFocusOut;
    }
    set ignoreFocusOut(t) {
      this._ignoreFocusOut = t, this.updatePickRequest({
        ignoreFocusLost: t
      });
    }
    get value() {
      return this._value;
    }
    set value(t) {
      const e = t ?? "";
      this._value !== e && (this._value = e, this.updatePickRequest({
        value: e
      }), this.onDidChangeValueEmitter.fire(e));
    }
    get ariaLabel() {
      return this._ariaLabel;
    }
    set ariaLabel(t) {
      this._ariaLabel = t;
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(t) {
      this._placeholder = t, this.updatePickRequest({
        placeholder: t
      });
    }
    get canAcceptInBackground() {
      return this._canAcceptInBackground;
    }
    set canAcceptInBackground(t) {
      this._canAcceptInBackground = t;
    }
    get ok() {
      return this._ok;
    }
    set ok(t) {
      this._ok = t;
    }
    get okLabel() {
      return this._okLabel;
    }
    set okLabel(t) {
      this._okLabel = t;
    }
    get customButton() {
      return this._customButton;
    }
    set customButton(t) {
      this._customButton = t;
    }
    get customLabel() {
      return this._customLabel;
    }
    set customLabel(t) {
      this._customLabel = t;
    }
    get customHover() {
      return this._customHover;
    }
    set customHover(t) {
      this._customHover = t;
    }
    get items() {
      return this._items;
    }
    set items(t) {
      this._items = t.slice(), this.reconcilePickStateToItems(), this.updatePickRequest({
        items: this.filterGlassAbortPickEntries(this.toPickInputs()),
        activeItem: this.getVisibleActiveItem(this._activeItems[0])
      });
    }
    get canSelectMany() {
      return this._canSelectMany;
    }
    set canSelectMany(t) {
      this._canSelectMany = t, this.reconcilePickStateToItems(), this.updatePickRequest({
        canPickMany: t,
        items: this.filterGlassAbortPickEntries(this.toPickInputs()),
        activeItem: this.getVisibleActiveItem(this._activeItems[0])
      });
    }
    get matchOnDescription() {
      return this._matchOnDescription;
    }
    set matchOnDescription(t) {
      this._matchOnDescription = t, this.updatePickRequest({
        matchOnDescription: t
      });
    }
    get matchOnDetail() {
      return this._matchOnDetail;
    }
    set matchOnDetail(t) {
      this._matchOnDetail = t, this.updatePickRequest({
        matchOnDetail: t
      });
    }
    get matchOnLabel() {
      return this._matchOnLabel;
    }
    set matchOnLabel(t) {
      this._matchOnLabel = t, this.updatePickRequest({
        matchOnLabel: t
      });
    }
    get matchOnLabelMode() {
      return this._matchOnLabelMode;
    }
    set matchOnLabelMode(t) {
      this._matchOnLabelMode = t;
    }
    get sortByLabel() {
      return this._sortByLabel;
    }
    set sortByLabel(t) {
      this._sortByLabel = t, this.updatePickRequest({
        sortByLabel: t
      });
    }
    get keepScrollPosition() {
      return this._keepScrollPosition;
    }
    set keepScrollPosition(t) {
      this._keepScrollPosition = t;
    }
    get quickNavigate() {
      return this._quickNavigate;
    }
    set quickNavigate(t) {
      this._quickNavigate = t, this.updatePickRequest({
        hideInput: this.shouldHideInput()
      });
    }
    get activeItems() {
      return this._activeItems;
    }
    set activeItems(t) {
      const e = this.coerceActiveItems(t);
      this.areSameItems(this._activeItems, e) || (this._activeItems = e, this.updatePickRequest({
        activeItem: this.getVisibleActiveItem(this._activeItems[0])
      }));
    }
    get itemActivation() {
      return this._itemActivation;
    }
    set itemActivation(t) {
      if (this._itemActivation = t, this._activeItems.length === 0 && !this.visible) {
        const e = this.getDefaultActiveItem();
        e && (this._activeItems = [e], this.updatePickRequest({
          activeItem: this.getVisibleActiveItem(e)
        }));
      }
    }
    get selectedItems() {
      return this._selectedItems;
    }
    set selectedItems(t) {
      const e = this.coerceSelectedItems(t);
      this.areSameItems(this._selectedItems, e) || (this._selectedItems = e, this.updatePickRequest({
        items: this.filterGlassAbortPickEntries(this.toPickInputs())
      }));
    }
    get valueSelection() {
      return this._valueSelection;
    }
    set valueSelection(t) {
      this._valueSelection = t;
    }
    get validationMessage() {
      return this._validationMessage;
    }
    set validationMessage(t) {
      this._validationMessage = t;
    }
    get severity() {
      return this._severity;
    }
    set severity(t) {
      this._severity = t;
    }
    inputHasFocus() {
      return this.visible;
    }
    focusOnInput() {}
    get hideInput() {
      return this._hideInput;
    }
    set hideInput(t) {
      this._hideInput = t, this.updatePickRequest({
        hideInput: this.shouldHideInput()
      });
    }
    get hideCountBadge() {
      return this._hideCountBadge;
    }
    set hideCountBadge(t) {
      this._hideCountBadge = t;
    }
    get hideCheckAll() {
      return this._hideCheckAll;
    }
    set hideCheckAll(t) {
      this._hideCheckAll = t;
    }
    get toggles() {
      return this._toggles;
    }
    set toggles(t) {
      this._toggles = t;
    }
    focus(t) {
      const e = this.getPickItems();
      if (e.length === 0) return;
      let n;
      switch (t) {
        case Q0.First:
          n = 0;
          break;
        case Q0.Second:
          n = Math.min(1, e.length - 1);
          break;
        case Q0.Last:
          n = e.length - 1;
          break;
        case Q0.Next:
        case Q0.NextPage:
        case Q0.NextSeparator:
          n = this.getRelativeFocusIndex(e, 1);
          break;
        case Q0.Previous:
        case Q0.PreviousPage:
        case Q0.PreviousSeparator:
          n = this.getRelativeFocusIndex(e, -1);
          break;
        default:
          n = 0;
          break;
      }
      const i = e[n],
        r = this.getVisibleActiveItem(i);
      !r || this.areSameItems(this._activeItems, [r]) || (this._activeItems = [r], this.onDidChangeActiveEmitter.fire([r]), this.updatePickRequest({
        activeItem: r
      }));
    }
    accept(t = !1) {
      if (!this.runWillAccept() || !this.visible || (this.pendingWillAcceptApproval = !1, this.onDidAcceptEmitter.fire({
        inBackground: t
      }), t)) return;
      const n = this.getAcceptResult();
      if (!n) return;
      const i = this.getCurrentPickRequest();
      i && (this.isResolvingFromAccept = !0, i.resolve(n));
    }
    onKeyDown(t) {
      return at.None;
    }
    show() {
      if (this.visible) return;
      this.visible = !0, this.isResolvingFromAccept = !1, this.pendingWillAcceptApproval = !1, this.reconcilePickStateToItems();
      const t = ++this.currentPickRequestId,
        e = new Al();
      this.currentPickCancellationSource = e;
      const n = this.createPickHandle(this.toPickOptions(), e.token);
      this.currentPickHandle = n, n.result.then(i => {
        t === this.currentPickRequestId && this.handleResult(i);
      }, () => {}).finally(() => {
        t === this.currentPickRequestId && (this.currentPickCancellationSource?.dispose(), this.currentPickCancellationSource = void 0, this.currentPickHandle = void 0, this.visible && (this.willHide(Az.Gesture), this.visible = !1, this.didHide(Az.Gesture)));
      });
    }
    hide() {
      this.visible && (this.willHide(Az.Gesture), this.visible = !1, this.pendingWillAcceptApproval = !1, this.currentPickRequestId++, this.currentPickHandle?.cancel(), this.currentPickHandle = void 0, this.currentPickCancellationSource?.cancel(), this.currentPickCancellationSource?.dispose(), this.currentPickCancellationSource = void 0, this.didHide(Az.Gesture));
    }
    didHide(t = Az.Other) {
      this.onDidHideEmitter.fire({
        reason: t
      });
    }
    willHide(t = Az.Other) {
      this.onWillHideEmitter.fire({
        reason: t
      });
    }
    dispose() {
      this.hide(), this.onDisposeEmitter.fire(), super.dispose();
    }
    toPickOptions() {
      return {
        title: this._title,
        description: this._description,
        value: this._value,
        placeholder: this._placeholder,
        ignoreFocusLost: this._ignoreFocusOut,
        matchOnDescription: this._matchOnDescription,
        matchOnDetail: this._matchOnDetail,
        matchOnLabel: this._matchOnLabel,
        sortByLabel: this._sortByLabel,
        hideInput: this.shouldHideInput(),
        canPickMany: this._canSelectMany,
        ok: this._ok,
        okLabel: this._okLabel,
        activeItem: this.getVisibleActiveItem(this._activeItems[0]),
        items: this.filterGlassAbortPickEntries(this.toPickInputs()),
        onAccept: () => {
          this.accept();
        },
        onWillAccept: () => {
          const t = this.runWillAccept();
          return this.pendingWillAcceptApproval = t, t;
        },
        onDidFocus: t => {
          !this.isPickItemFromSource(t) || this.isAbortPickEntry(t) || this.areSameItems(this._activeItems, [t]) || (this._activeItems = [t], this.onDidChangeActiveEmitter.fire([t]));
        },
        onDidChangeValue: t => {
          this._value !== t && (this._value = t, this.updatePickRequest({
            value: t
          }), this.onDidChangeValueEmitter.fire(t));
        },
        onDidChangeSelection: t => {
          const e = t.filter(n => this.isPickItemFromSource(n));
          this.areSameItems(this._selectedItems, e) || (this._selectedItems = e, this.onDidChangeSelectionEmitter.fire([...e]));
        },
        onDidTriggerItemButton: (t, e) => {
          this.isPickItemFromSource(e) && this.onDidTriggerItemButtonEmitter.fire({
            button: t,
            item: e
          });
        }
      };
    }
    toPickInputs() {
      const t = new Set(this._selectedItems),
        e = [];
      for (const n of this._items) {
        if (n.type === "separator") {
          e.push(n);
          continue;
        }
        if (n.type === "section") {
          if (this.useSeparators !== !0) continue;
          e.push({
            type: "separator",
            id: n.id,
            label: n.label,
            description: n.description,
            ariaLabel: n.ariaLabel,
            buttons: n.buttons,
            tooltip: n.tooltip
          });
          continue;
        }
        n.picked = this._canSelectMany ? t.has(n) : n.picked, e.push(n);
      }
      return e;
    }
    updatePickRequest(t) {
      !this.visible || !this.currentPickHandle || this.glassQuickInputRouterService.updatePick(this.currentPickHandle.id, t);
    }
    reconcilePickStateToItems() {
      const t = this.getPickItems(),
        e = r => t.includes(r),
        n = this._selectedItems.filter(e),
        i = this._activeItems.filter(e).slice(0, 1);
      if (i.length === 0) {
        const r = this.getDefaultActiveItem();
        r && i.push(r);
      }
      this._selectedItems = n, this._activeItems = i;
    }
    getDefaultActiveItem() {
      const t = this.getPickItems();
      if (t.length !== 0) switch (this._itemActivation) {
        case DW.NONE:
          return;
        case DW.SECOND:
          return t[1] ?? t[0];
        case DW.LAST:
          return t[t.length - 1];
        case DW.FIRST:
        default:
          return t[0];
      }
    }
    coerceActiveItems(t) {
      const e = t.find(n => this.getPickItems().includes(n));
      return e ? [e] : [];
    }
    coerceSelectedItems(t) {
      const e = this.getPickItems();
      return t.filter(n => e.includes(n));
    }
    getPickItems() {
      return this._items.filter(t => t.type === "separator" || t.type === "section" ? !1 : !this.isAbortPickEntry(t));
    }
    getRelativeFocusIndex(t, e) {
      if (t.length === 0) return 0;
      const n = this._activeItems[0],
        i = n === void 0 ? -1 : t.indexOf(n);
      return i === -1 ? e >= 0 ? 0 : t.length - 1 : (i + e + t.length) % t.length;
    }
    runWillAccept() {
      let t = !0;
      return this.onWillAcceptEmitter.fire({
        veto: () => {
          t = !1;
        }
      }), t;
    }
    isPickItemArrayResult(t) {
      return Array.isArray(t);
    }
    handleResult(t) {
      if (t !== void 0) {
        if (this.isPickItemArrayResult(t)) {
          const e = t.filter(n => this.isPickItemFromSource(n));
          this.areSameItems(this._selectedItems, e) || (this._selectedItems = e, this.onDidChangeSelectionEmitter.fire([...e]));
        } else {
          const e = t;
          if (!this.isPickItemFromSource(e)) return;
          this.areSameItems(this._selectedItems, [e]) || (this._selectedItems = [e], this.onDidChangeSelectionEmitter.fire([e])), this.areSameItems(this._activeItems, [e]) || (this._activeItems = [e], this.onDidChangeActiveEmitter.fire([e]));
        }
        if (this.isResolvingFromAccept) {
          this.isResolvingFromAccept = !1, this.pendingWillAcceptApproval = !1;
          return;
        }
        if (!this.pendingWillAcceptApproval && !this.runWillAccept()) {
          this.pendingWillAcceptApproval = !1;
          return;
        }
        this.pendingWillAcceptApproval = !1, this.onDidAcceptEmitter.fire({
          inBackground: !1
        });
      }
    }
    getAcceptResult() {
      return this._canSelectMany ? this._selectedItems : this._activeItems[0];
    }
    getCurrentPickRequest() {
      const t = this.currentPickHandle?.id;
      if (t) return this.glassQuickInputRouterService.getActivePickRequests().find(e => e.id === t);
    }
    shouldHideInput() {
      return this._hideInput || this._quickNavigate !== void 0;
    }
    isAbortPickEntry(t) {
      return t.type !== "separator" && t.id === xHe;
    }
    filterGlassAbortPickEntries(t) {
      return t.filter(e => !this.isAbortPickEntry(e));
    }
    getVisibleActiveItem(t) {
      if (!(t === void 0 || this.isAbortPickEntry(t))) return t;
    }
    isPickItemFromSource(t) {
      return this._items.some(e => e.type !== "separator" && e.type !== "section" && e === t);
    }
    areSameItems(t, e) {
      return t.length !== e.length ? !1 : t.every((n, i) => n === e[i]);
    }
  },
  TOx = class extends at {
    constructor(t) {
      super(), this.createPromptHandle = t, this.type = Q2r.InputBox, this._buttons = [], this._enabled = !0, this._busy = !1, this._ignoreFocusOut = !1, this._value = "", this._password = !1, this._severity = Wa.Ignore, this.visible = !1, this.currentPromptRequestId = 0, this.onDidHideEmitter = this._register(new Ze()), this.onWillHideEmitter = this._register(new Ze()), this.onDisposeEmitter = this._register(new Ze()), this.onDidTriggerButtonEmitter = this._register(new Ze()), this.onDidValueChangeEmitter = this._register(new Ze()), this.onDidAcceptEmitter = this._register(new Ze()), this.onDidHide = this.onDidHideEmitter.event, this.onWillHide = this.onWillHideEmitter.event, this.onDispose = this.onDisposeEmitter.event, this.onDidTriggerButton = this.onDidTriggerButtonEmitter.event, this.onDidChangeValue = this.onDidValueChangeEmitter.event, this.onDidAccept = this.onDidAcceptEmitter.event;
    }
    get title() {
      return this._title;
    }
    set title(t) {
      this._title = t;
    }
    get description() {
      return this._description;
    }
    set description(t) {
      this._description = t;
    }
    get widget() {
      return this._widget;
    }
    set widget(t) {
      this._widget = t;
    }
    get step() {
      return this._step;
    }
    set step(t) {
      this._step = t;
    }
    get totalSteps() {
      return this._totalSteps;
    }
    set totalSteps(t) {
      this._totalSteps = t;
    }
    get buttons() {
      return this._buttons;
    }
    set buttons(t) {
      this._buttons = t;
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(t) {
      this._enabled = t;
    }
    get contextKey() {
      return this._contextKey;
    }
    set contextKey(t) {
      this._contextKey = t;
    }
    get busy() {
      return this._busy;
    }
    set busy(t) {
      this._busy = t;
    }
    get ignoreFocusOut() {
      return this._ignoreFocusOut;
    }
    set ignoreFocusOut(t) {
      this._ignoreFocusOut = t;
    }
    get value() {
      return this._value;
    }
    set value(t) {
      this._value = t ?? "";
    }
    get valueSelection() {
      return this._valueSelection;
    }
    set valueSelection(t) {
      this._valueSelection = t;
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(t) {
      this._placeholder = t;
    }
    get password() {
      return this._password;
    }
    set password(t) {
      this._password = t;
    }
    get prompt() {
      return this._prompt;
    }
    set prompt(t) {
      this._prompt = t;
    }
    get validationMessage() {
      return this._validationMessage;
    }
    set validationMessage(t) {
      this._validationMessage = t;
    }
    get severity() {
      return this._severity;
    }
    set severity(t) {
      this._severity = t;
    }
    show() {
      if (this.visible) return;
      this.visible = !0;
      const t = ++this.currentPromptRequestId,
        e = new Al();
      this.currentPromptCancellationSource = e;
      const n = this.createPromptHandle({
        title: this.title,
        prompt: this.prompt,
        value: this.value,
        valueSelection: this.valueSelection,
        placeHolder: this.placeholder,
        password: this.password,
        ignoreFocusLost: this.ignoreFocusOut
      }, e.token);
      this.currentPromptHandle = n, n.result.then(i => {
        t === this.currentPromptRequestId && i !== void 0 && (this._value = i, this.onDidValueChangeEmitter.fire(i), this.onDidAcceptEmitter.fire());
      }).catch(() => {}).finally(() => {
        t === this.currentPromptRequestId && (this.currentPromptCancellationSource?.dispose(), this.currentPromptCancellationSource = void 0, this.currentPromptHandle = void 0, this.visible && (this.willHide(Az.Gesture), this.visible = !1, this.didHide(Az.Gesture)));
      });
    }
    hide() {
      this.visible && (this.willHide(Az.Gesture), this.visible = !1, this.currentPromptRequestId++, this.currentPromptHandle?.cancel(), this.currentPromptHandle = void 0, this.currentPromptCancellationSource?.cancel(), this.currentPromptCancellationSource?.dispose(), this.currentPromptCancellationSource = void 0, this.didHide(Az.Gesture));
    }
    didHide(t = Az.Other) {
      this.onDidHideEmitter.fire({
        reason: t
      });
    }
    willHide(t = Az.Other) {
      this.onWillHideEmitter.fire({
        reason: t
      });
    }
    dispose() {
      this.hide(), this.onDisposeEmitter.fire(), super.dispose();
    }
  },
  Tuu = class extends at {
    constructor(t) {
      super(), this.glassQuickInputRouterService = t, this.onShowEmitter = this._register(new Ze()), this.onHideEmitter = this._register(new Ze()), this.currentRequestHandleListener = this._register(new ei()), this.currentQuickInput = void 0, this.backButton = gQt, this.onShow = this.onShowEmitter.event, this.onHide = this.onHideEmitter.event;
    }
    pick(t, e = {}, n = Qs.None) {
      if (n.isCancellationRequested) return Promise.resolve(void 0);
      let i = [];
      const r = e.placeHolder === e.description ? void 0 : e.placeHolder,
        s = {
          title: e.title,
          description: e.description,
          value: e.value,
          placeholder: r,
          ignoreFocusLost: e.ignoreFocusLost,
          matchOnDescription: e.matchOnDescription,
          matchOnDetail: e.matchOnDetail,
          matchOnLabel: e.matchOnLabel,
          sortByLabel: e.sortByLabel,
          hideInput: e.hideInput,
          canPickMany: e.canPickMany,
          activeItem: void 0,
          items: [],
          onDidFocus: e.onDidFocus ? o => {
            this.isPickItemFromSource(o, i) && e.onDidFocus?.(o);
          } : void 0
        };
      return new Promise((o, a) => {
        const l = this.createPickHandle(s, n);
        l.result.then(c => {
          o(this.mapPickResult(c, i));
        }, c => {
          a(c);
        }), Promise.all([t, e.activeItem]).then(([c, u]) => {
          i = c;
          const d = this.filterGlassAbortPickEntries(c),
            h = this.getVisibleActiveItem(u);
          s.items = d, s.activeItem = h, this.glassQuickInputRouterService.updatePick(l.id, {
            items: d,
            activeItem: h
          });
        }, c => {
          l.cancel(), a(c);
        });
      });
    }
    input(t = {}, e = Qs.None) {
      return this.createPromptHandle(t, e).result;
    }
    createQuickPick(t = {
      useSeparators: !1
    }) {
      return t.useSeparators ? this.ownUntilSelfDisposed(new uty((e, n) => this.createPickHandle(e, n), this.glassQuickInputRouterService, !0)) : this.ownUntilSelfDisposed(new uty((e, n) => this.createPickHandle(e, n), this.glassQuickInputRouterService, !1));
    }
    createInputBox() {
      return this.ownUntilSelfDisposed(new TOx((t, e) => this.createPromptHandle(t, e)));
    }
    ownUntilSelfDisposed(t) {
      this._register(t);
      const e = t.onDispose(() => {
        e.dispose(), this._store.deleteAndLeak(t);
      });
      return t;
    }
    createQuickWidget() {
      return Object.create(null);
    }
    focus() {}
    toggle() {}
    navigate(t, e) {}
    accept(t) {
      return Promise.resolve();
    }
    back() {
      return Promise.resolve();
    }
    cancel() {
      const t = this.glassQuickInputRouterService.getActiveRequests()[0];
      return t ? (t.cancel(), Promise.resolve()) : (this.currentRequestHandle?.cancel(), Promise.resolve());
    }
    setAlignment(t) {}
    toggleHover() {}
    createPromptHandle(t, e) {
      return this.registerHandle(this.glassQuickInputRouterService.createPrompt({
        title: t.title,
        prompt: t.prompt,
        defaultValue: t.value,
        placeholder: t.placeHolder,
        password: t.password,
        ignoreFocusLost: t.ignoreFocusLost,
        validateInput: t.validateInput
      }, e));
    }
    createPickHandle(t, e) {
      return this.registerHandle(this.glassQuickInputRouterService.createPick(t, e));
    }
    registerHandle(t) {
      return this.currentRequestHandle = t, this.currentRequestHandleListener.value = t.onDidFinish(() => {
        this.currentRequestHandle?.id === t.id && (this.currentRequestHandle = void 0, this.currentRequestHandleListener.clear(), this.onHideEmitter.fire());
      }), this.onShowEmitter.fire(), t;
    }
    isAbortPickEntry(t) {
      return t.type !== "separator" && t.id === xHe;
    }
    filterGlassAbortPickEntries(t) {
      return t.filter(e => !this.isAbortPickEntry(e));
    }
    getVisibleActiveItem(t) {
      if (!(t === void 0 || t.id === xHe)) return t;
    }
    isPickItemFromSource(t, e) {
      return e.some(n => n.type !== "separator" && n === t);
    }
    isPickItemArrayResult(t) {
      return Array.isArray(t);
    }
    mapPickResult(t, e) {
      if (t !== void 0) return this.isPickItemArrayResult(t) ? t.filter(n => this.isPickItemFromSource(n, e)) : this.isPickItemFromSource(t, e) ? t : void 0;
    }
    dispose() {
      this.currentRequestHandle = void 0, super.dispose();
    }
  };
Tuu = Ae([F(0, sJi)], Tuu), jl(), Dp(), KO();
var Euu = class extends GYs {
  constructor(t, e, n, i, r, s, o) {
    super(t.vscodeService, e, n.vscodeService, i.vscodeService, r, s, o.vscodeService), this.glassInstantiationService = e;
  }
  createController() {
    return this.glassInstantiationService.createInstance(Tuu);
  }
};
Euu = Ae([F(0, bL), F(1, _n), F(2, Pye), F(3, QD), F(4, Ul), F(5, WI), F(6, iu)], Euu), E(), nT(), Ve(), hu(), Rr(), Lt(), vv(), y_(), ree(), Cu(), xc();