function fKS(e) {
  return e = KC(e).replace(/\\\*/g, ".*"), new RegExp(`^${e}$`, "i");
}
var $1r = class {
  constructor(e, t, n, i, r, s) {
    this._viewState = e, this._isWorkspaceTrusted = t, this._configurationService = n, this._languageService = i, this._userDataProfileService = r, this._productService = s, this._treeElementsBySettingName = new Map();
  }
  get root() {
    return this._root;
  }
  update(e = this._tocRoot) {
    this._treeElementsBySettingName.clear();
    const t = this.createSettingsTreeGroupElement(e);
    t.children[0] instanceof K4 && (t.children[0].isFirstGroup = !0), this._root ? (this.disposeChildren(this._root.children), this._root.children = t.children, t.dispose()) : this._root = t;
  }
  updateWorkspaceTrust(e) {
    this._isWorkspaceTrusted = e, this.updateRequireTrustedTargetElements();
  }
  disposeChildren(e) {
    for (const t of e) this.disposeChildAndRecurse(t);
  }
  disposeChildAndRecurse(e) {
    e instanceof K4 && this.disposeChildren(e.children), e.dispose();
  }
  getElementsByName(e) {
    return this._treeElementsBySettingName.get(e) ?? null;
  }
  updateElementsByName(e) {
    this._treeElementsBySettingName.has(e) && this.reinspectSettings(this._treeElementsBySettingName.get(e));
  }
  updateRequireTrustedTargetElements() {
    this.reinspectSettings([...this._treeElementsBySettingName.values()].flat().filter(e => e.isUntrusted));
  }
  reinspectSettings(e) {
    for (const t of e) t.inspectSelf();
  }
  createSettingsTreeGroupElement(e, t) {
    const n = t ? this.getDepth(t) + 1 : 0,
      i = new K4(e.id, void 0, e.label, n, !1);
    i.parent = t;
    const r = [];
    if (e.settings) {
      const s = e.settings.map(o => this.createSettingsTreeSettingElement(o, i));
      for (const o of s) o.setting.deprecationMessage ? (o.inspectSelf(), o.isConfigured ? r.push(o) : o.dispose()) : r.push(o);
    }
    if (e.children) {
      const s = e.children.map(o => this.createSettingsTreeGroupElement(o, i));
      r.push(...s);
    }
    return i.children = r, i;
  }
  getDepth(e) {
    return e.parent ? 1 + this.getDepth(e.parent) : 0;
  }
  createSettingsTreeSettingElement(e, t) {
    const n = new Jne(e, t, this._viewState.settingsTarget, this._isWorkspaceTrusted, this._viewState.languageFilter, this._languageService, this._productService, this._userDataProfileService, this._configurationService),
      i = this._treeElementsBySettingName.get(e.key) ?? [];
    return i.push(n), this._treeElementsBySettingName.set(e.key, i), n;
  }
  dispose() {
    this._treeElementsBySettingName.clear(), this.disposeChildAndRecurse(this._root);
  }
};
$1r = re([C(2, Une), C(3, gc), C(4, Z_), C(5, Ko)], $1r);
function v0m(e, t, n, i) {
  const r = Ae.isUri(t) ? {
      resource: t
    } : void 0,
    s = i.inspect(e, r),
    o = t === 1 ? "applicationValue" : t === 3 ? "userLocalValue" : t === 4 ? "userRemoteValue" : t === 5 ? "workspaceValue" : "workspaceFolderValue",
    a = t === 1 ? "application" : t === 3 ? "userLocal" : t === 4 ? "userRemote" : t === 5 ? "workspace" : "workspaceFolder";
  let c = typeof s[o] < "u";
  const l = s.overrideIdentifiers,
    u = new Map();
  if (n && (c = !1), l) {
    for (const h of l) u.set(h, i.inspect(e, {
      overrideIdentifier: h
    }));
    n && u.has(n) && typeof u.get(n)[a]?.override < "u" && (c = !0);
  }
  return {
    isConfigured: c,
    inspected: s,
    targetSelector: o,
    inspectedLanguageOverrides: u,
    languageSelector: n
  };
}
function vKS(e) {
  return e.replace(/[\.\/]/, "_");
}
function _0m(e, t = "", n = !1) {
  const i = e.lastIndexOf(".");
  let r = "";
  i >= 0 && (r = e.substring(0, i), e = e.substring(i + 1)), t = t.replace(/\//g, "."), r = _KS(r, t), r = b0m(r), n && (e = e.replace(/[\[\]]/g, ""), e = "$(bracket) " + e);
  const s = b0m(e);
  return {
    category: r,
    label: s
  };
}
function b0m(e) {
  e = e.replace(/\.([a-z0-9])/g, (t, n) => ` \u203A ${n.toUpperCase()}`).replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^[a-z]/g, t => t.toUpperCase()).replace(/\b\w+\b/g, t => m0m.has(t.toLowerCase()) ? t.toUpperCase() : t);
  for (const [t, n] of Cnn) e = e.replace(new RegExp(`\\b${t}\\b`, "gi"), n);
  return e;
}
function _KS(e, t) {
  const n = r => {
    /insiders$/i.test(e) || (t = t.replace(/-?insiders$/i, ""));
    const s = t.split(".").map(o => o.replace(/-/g, "").toLowerCase() === e.toLowerCase() ? o.replace(/-/g, "") : o);
    for (; s.length;) {
      const o = new RegExp(`^${s.join("\\.")}(\\.|$)`, "i");
      if (o.test(e)) return e.replace(o, "");
      r ? s.pop() : s.shift();
    }
    return null;
  };
  let i = n(!0);
  return i === null && (i = n(!1)), i === null && (i = e), i;
}
function bKS(e, t) {
  return qCm && !!t.extensionRecommendations && !!e.displayExtensionId;
}
function yKS(e) {
  return e.key === "files.exclude" || e.key === "search.exclude" || e.key === "workbench.localHistory.exclude" || e.key === "explorer.autoRevealExclude" || e.key === "files.readonlyExclude" || e.key === "files.watcherExclude";
}
function SKS(e) {
  return e.key === "files.readonlyInclude";
}
function Cya(e) {
  return e === "workbench.editor.customLabels.patterns";
}
function H1r(e) {
  return e === "string" || e === "boolean" || e === "integer" || e === "number";
}
function kKS(e, t) {
  const {
    type: n
  } = e;
  if (Array.isArray(n)) {
    if (Cya(t) && n.length === 2 && n.includes("null") && (n.includes("string") || n.includes("boolean") || n.includes("integer") || n.includes("number"))) return "simple";
    for (const i of n) if (!H1r(i)) return !1;
    return "complex";
  }
  if (H1r(n)) return "simple";
  if (n === "array") {
    if (e.items) {
      const i = Array.isArray(e.items) ? e.items : [e.items];
      for (const {
        type: r
      } of i) {
        if (Array.isArray(r)) {
          for (const s of r) if (!H1r(s)) return !1;
          return "complex";
        }
        return H1r(r) ? "complex" : !1;
      }
    }
    return !1;
  }
  return !1;
}
function wKS({
  key: e,
  type: t,
  objectProperties: n,
  objectPatternProperties: i,
  objectAdditionalProperties: r
}) {
  if (t !== "object" || wf(n) && wf(i) && wf(r) || (r === !0 || r === void 0) && !Object.keys(i ?? {}).includes(".*")) return !1;
  const s = [...Object.values(n ?? {}), ...Object.values(i ?? {})];
  r && typeof r == "object" && s.push(r);
  let o = "simple";
  for (const a of s) for (const c of Array.isArray(a.anyOf) ? a.anyOf : [a]) {
    const l = kKS(c, e);
    if (l === !1) return !1;
    l === "complex" && (o = "complex");
  }
  return o;
}
function CKS(e) {
  const t = ["string", "boolean", "null", "integer", "number"];
  return (Array.isArray(e) ? e : [e]).every(i => t.includes(i));
}
var jKn = class extends $1r {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, n, i, s, o, a), this.environmentService = r, this.rawSearchResults = null, this.cachedUniqueSearchResults = null, this.newExtensionSearchResults = null, this.searchResultCount = null, this.id = "searchResultModel", this.settingsOrderByTocIndex = t, this.update({
      id: "searchResultModel",
      label: ""
    });
  }
  sortResults(e) {
    if (this.settingsOrderByTocIndex) for (const t of e) t.setting.internalOrder = this.settingsOrderByTocIndex.get(t.setting.key);
    return this._viewState.query ? (e.sort((t, n) => t.matchType !== n.matchType ? n.matchType - t.matchType : t.matchType & cP.NonContiguousWordsInSettingsLabel || t.matchType & cP.ContiguousWordsInSettingsLabel ? n.keyMatchScore - t.keyMatchScore || BKn(t.setting.internalOrder, n.setting.internalOrder) : t.matchType === cP.RemoteMatch ? n.score - t.score : BKn(t.setting.internalOrder, n.setting.internalOrder)), eg(e, t => t.setting.key)) : e.sort((t, n) => BKn(t.setting.internalOrder, n.setting.internalOrder));
  }
  getUniqueResults() {
    if (this.cachedUniqueSearchResults) return this.cachedUniqueSearchResults;
    if (!this.rawSearchResults) return null;
    let e = [];
    const t = new Set(),
      n = this.rawSearchResults[0];
    n && (n.filterMatches.forEach(r => t.add(r.setting.key)), e = n.filterMatches);
    const i = this.rawSearchResults[1];
    return i && (i.filterMatches = i.filterMatches.filter(r => !t.has(r.setting.key)), e = e.concat(i.filterMatches), this.newExtensionSearchResults = this.rawSearchResults[2]), e = this.sortResults(e), this.cachedUniqueSearchResults = {
      filterMatches: e,
      exactMatch: n.exactMatch
    }, this.cachedUniqueSearchResults;
  }
  getRawResults() {
    return this.rawSearchResults ?? [];
  }
  setResult(e, t) {
    if (this.cachedUniqueSearchResults = null, this.newExtensionSearchResults = null, this.rawSearchResults ??= [], !t) {
      delete this.rawSearchResults[e];
      return;
    }
    this.rawSearchResults[e] = t, this.updateChildren();
  }
  updateChildren() {
    this.update({
      id: "searchResultModel",
      label: "searchResultModel",
      settings: this.getFlatSettings()
    });
    const e = !!this.environmentService.remoteAuthority,
      t = [];
    for (const n of this.root.children) n instanceof Jne && n.matchesAllTags(this._viewState.tagFilters) && n.matchesScope(this._viewState.settingsTarget, e) && n.matchesAnyExtension(this._viewState.extensionFilters) && n.matchesAnyId(this._viewState.idFilters) && n.matchesAnyFeature(this._viewState.featureFilters) && n.matchesAllLanguages(this._viewState.languageFilter) ? t.push(n) : n.dispose();
    if (this.root.children = t, this.searchResultCount = this.root.children.length, this.newExtensionSearchResults?.filterMatches.length) {
      let n = this.newExtensionSearchResults.filterMatches.map(i => i.setting).filter(i => i.extensionName && i.extensionPublisher).map(i => `${i.extensionPublisher}.${i.extensionName}`);
      if (n = eg(n), n.length) {
        const i = new wya("newExtensions", n);
        i.parent = this._root, this._root.children.push(i);
      }
    }
  }
  getUniqueResultsCount() {
    return this.searchResultCount ?? 0;
  }
  getFlatSettings() {
    return this.getUniqueResults()?.filterMatches.map(e => e.setting) ?? [];
  }
};
jKn = re([C(3, Une), C(4, nr), C(5, gc), C(6, Z_), C(7, Ko)], jKn);
var TKS = /(^|\s)@tag:("([^"]*)"|[^"]\S*)/g,
  EKS = /(^|\s)@ext:("([^"]*)"|[^"]\S*)?/g,
  IKS = /(^|\s)@feature:("([^"]*)"|[^"]\S*)?/g,
  xKS = /(^|\s)@id:("([^"]*)"|[^"]\S*)?/g,
  AKS = /(^|\s)@lang:("([^"]*)"|[^"]\S*)?/g;
function Tya(e) {
  function t(a, c, l) {
    return a.replace(c, (u, h, p, g) => {
      const f = g || p;
      return f && l.push(...f.split(",").map(v => v.trim()).filter(v => !S5(v))), "";
    });
  }
  const n = [];
  e = e.replace(TKS, (a, c, l, u) => (n.push(u || l), "")), e = e.replace(`@${fnn}`, () => (n.push(fnn), "")), e = e.replace(`@${vnn}`, () => (n.push(vnn), ""));
  const i = [],
    r = [],
    s = [],
    o = [];
  return e = t(e, EKS, i), e = t(e, IKS, r), e = t(e, xKS, s), VCm && (e = t(e, AKS, o)), e = e.trim(), {
    tags: n,
    extensionFilters: i,
    featureFilters: r,
    idFilters: s,
    languageFilter: o.length ? o[0] : void 0,
    query: e
  };
}
I(), sMe(), Jt(), tg(), Kft(), sG(), vXe(), $U(), gn(), Si(), Ct(), kg(), Hr(), we(), qn(), Ar(), Ir(), ut(), ka(), yu(), rf(), us();
var PB = ze,
  RKS = class {
    constructor(e) {
      this._dataItems = [], this._editKey = null, this._selectedIdx = null, this._newDataItem = e;
    }
    get items() {
      const e = this._dataItems.map((t, n) => {
        const i = typeof this._editKey == "number" && this._editKey === n;
        return {
          ...t,
          editing: i,
          selected: n === this._selectedIdx || i
        };
      });
      return this._editKey === "create" && e.push({
        editing: !0,
        selected: !0,
        ...this._newDataItem
      }), e;
    }
    setEditKey(e) {
      this._editKey = e;
    }
    setValue(e) {
      this._dataItems = e;
    }
    select(e) {
      this._selectedIdx = e;
    }
    getSelected() {
      return this._selectedIdx;
    }
    selectNext() {
      typeof this._selectedIdx == "number" ? this._selectedIdx = Math.min(this._selectedIdx + 1, this._dataItems.length - 1) : this._selectedIdx = 0;
    }
    selectPrevious() {
      typeof this._selectedIdx == "number" ? this._selectedIdx = Math.max(this._selectedIdx - 1, 0) : this._selectedIdx = 0;
    }
  },
  VKn = class extends Ee {
    constructor(e, t, n) {
      super(), this.container = e, this.themeService = t, this.contextViewService = n, this.rowElements = [], this._onDidChangeList = this._register(new be()), this.model = new RKS(this.getEmptyItem()), this.listDisposables = this._register(new We()), this.onDidChangeList = this._onDidChangeList.event, this.listElement = Ze(e, PB("div")), this.listElement.setAttribute("role", "list"), this.getContainerClasses().forEach(i => this.listElement.classList.add(i)), Ze(e, this.renderAddButton()), this.renderList(), this._register(Yt(this.listElement, On.POINTER_DOWN, i => this.onListClick(i))), this._register(Yt(this.listElement, On.DBLCLICK, i => this.onListDoubleClick(i))), this._register(Xp(this.listElement, "keydown", i => {
        if (i.equals(ve.UpArrow)) this.selectPreviousRow();else if (i.equals(ve.DownArrow)) this.selectNextRow();else return;
        i.preventDefault(), i.stopPropagation();
      }));
    }
    get domNode() {
      return this.listElement;
    }
    get items() {
      return this.model.items;
    }
    get isReadOnly() {
      return !1;
    }
    setValue(e) {
      this.model.setValue(e), this.renderList();
    }
    renderHeader() {}
    isAddButtonVisible() {
      return !0;
    }
    renderList() {
      const e = SM(this.listElement);
      Hd(this.listElement), this.listDisposables.clear();
      const t = this.model.items.some(i => !!(i.editing && this.isItemNew(i)));
      this.container.classList.toggle("setting-list-hide-add-button", !this.isAddButtonVisible() || t), this.model.items.length ? this.listElement.tabIndex = 0 : this.listElement.removeAttribute("tabIndex");
      const n = this.renderHeader();
      n && this.listElement.appendChild(n), this.rowElements = this.model.items.map((i, r) => this.renderDataOrEditItem(i, r, e)), this.rowElements.forEach(i => this.listElement.appendChild(i));
    }
    createBasicSelectBox(e) {
      const t = e.options.map(({
          value: s,
          description: o
        }) => ({
          text: s,
          description: o
        })),
        n = e.options.findIndex(s => e.data === s.value),
        i = rnl({
          selectBackground: a0m,
          selectForeground: c0m,
          selectBorder: l0m,
          selectListBorder: u0m
        });
      return new g6e(t, n, this.contextViewService, i, {
        useCustomDrawn: !(tN && l$.pointerEvents)
      });
    }
    editSetting(e) {
      this.model.setEditKey(e), this.renderList();
    }
    cancelEdit() {
      this.model.setEditKey("none"), this.renderList();
    }
    handleItemChange(e, t, n) {
      this.model.setEditKey("none"), this.isItemNew(e) ? this._onDidChangeList.fire({
        type: "add",
        newItem: t,
        targetIndex: n
      }) : this._onDidChangeList.fire({
        type: "change",
        originalItem: e,
        newItem: t,
        targetIndex: n
      }), this.renderList();
    }
    renderDataOrEditItem(e, t, n) {
      const i = e.editing ? this.renderEdit(e, t) : this.renderDataItem(e, t, n);
      return i.setAttribute("role", "listitem"), i;
    }
    renderDataItem(e, t, n) {
      const i = this.renderItem(e, t),
        r = i.rowElement;
      r.setAttribute("data-index", t + ""), r.setAttribute("tabindex", e.selected ? "0" : "-1"), r.classList.toggle("selected", e.selected);
      const s = new pm(r);
      return this.listDisposables.add(s), s.push(this.getActionsForItem(e, t), {
        icon: !0,
        label: !0
      }), this.addTooltipsToRow(i, e), e.selected && n && nl(() => r.focus(), void 0, this.listDisposables), this.listDisposables.add(Yt(r, "click", o => {
        o.stopPropagation();
      })), r;
    }
    renderAddButton() {
      const e = PB(".setting-list-new-row"),
        t = this._register(new Kx(e, RI));
      return t.label = this.getLocalizedStrings().addButtonLabel, t.element.classList.add("setting-list-addButton"), this._register(t.onDidClick(() => {
        this.model.setEditKey("create"), this.renderList();
      })), e;
    }
    onListClick(e) {
      const t = this.getClickedItemIndex(e);
      t < 0 || (e.preventDefault(), e.stopImmediatePropagation(), this.model.getSelected() !== t && this.selectRow(t));
    }
    onListDoubleClick(e) {
      const t = this.getClickedItemIndex(e);
      if (t < 0 || this.isReadOnly) return;
      this.model.items[t] && (this.editSetting(t), e.preventDefault(), e.stopPropagation());
    }
    getClickedItemIndex(e) {
      if (!e.target || uue(e.target, "monaco-action-bar")) return -1;
      const n = uue(e.target, "setting-list-row");
      if (!n) return -1;
      const i = n.getAttribute("data-index");
      return i ? parseInt(i) : -1;
    }
    selectRow(e) {
      this.model.select(e), this.rowElements.forEach(n => n.classList.remove("selected"));
      const t = this.rowElements[this.model.getSelected()];
      t.classList.add("selected"), t.focus();
    }
    selectNextRow() {
      this.model.selectNext(), this.selectRow(this.model.getSelected());
    }
    selectPreviousRow() {
      this.model.selectPrevious(), this.selectRow(this.model.getSelected());
    }
  };
VKn = re([C(1, Gr), C(2, Mv)], VKn);
var qKn = class extends VKn {
  constructor(e, t, n, i) {
    super(e, t, n), this.hoverService = i, this.showAddButton = !0;
  }
  setValue(e, t) {
    this.keyValueSuggester = t?.keySuggester, this.showAddButton = t?.showAddButton ?? !0, super.setValue(e);
  }
  getEmptyItem() {
    return {
      value: {
        type: "string",
        data: ""
      }
    };
  }
  isAddButtonVisible() {
    return this.showAddButton;
  }
  getContainerClasses() {
    return ["setting-list-widget"];
  }
  getActionsForItem(e, t) {
    return this.isReadOnly ? [] : [{
      class: Ft.asClassName($Sr),
      enabled: !0,
      id: "workbench.action.editListItem",
      tooltip: this.getLocalizedStrings().editActionTooltip,
      run: () => this.editSetting(t)
    }, {
      class: Ft.asClassName(HXp),
      enabled: !0,
      id: "workbench.action.removeListItem",
      tooltip: this.getLocalizedStrings().deleteActionTooltip,
      run: () => this._onDidChangeList.fire({
        type: "remove",
        originalItem: e,
        targetIndex: t
      })
    }];
  }
  renderItem(e, t) {
    const n = PB(".setting-list-row"),
      i = Ze(n, PB(".setting-list-value")),
      r = Ze(n, PB(".setting-list-sibling"));
    return i.textContent = e.value.data.toString(), r.textContent = e.sibling ? `when: ${e.sibling}` : null, this.addDragAndDrop(n, e, t), {
      rowElement: n,
      keyElement: i,
      valueElement: r
    };
  }
  addDragAndDrop(e, t, n) {
    this.model.items.every(r => !r.editing) ? (e.draggable = !0, e.classList.add("draggable")) : (e.draggable = !1, e.classList.remove("draggable")), this.listDisposables.add(Yt(e, On.DRAG_START, r => {
      this.dragDetails = {
        element: e,
        item: t,
        itemIndex: n
      }, zft(r, e, t.value.data);
    })), this.listDisposables.add(Yt(e, On.DRAG_OVER, r => this.dragDetails ? (r.preventDefault(), r.dataTransfer && (r.dataTransfer.dropEffect = "move"), !0) : !1));
    let i = 0;
    this.listDisposables.add(Yt(e, On.DRAG_ENTER, r => {
      i++, e.classList.add("drag-hover");
    })), this.listDisposables.add(Yt(e, On.DRAG_LEAVE, r => {
      i--, i || e.classList.remove("drag-hover");
    })), this.listDisposables.add(Yt(e, On.DROP, r => this.dragDetails ? (r.preventDefault(), i = 0, this.dragDetails.element !== e && this._onDidChangeList.fire({
      type: "move",
      originalItem: this.dragDetails.item,
      sourceIndex: this.dragDetails.itemIndex,
      newItem: t,
      targetIndex: n
    }), !0) : !1)), this.listDisposables.add(Yt(e, On.DRAG_END, r => {
      i = 0, e.classList.remove("drag-hover"), r.dataTransfer?.clearData(), this.dragDetails && (this.dragDetails = void 0);
    }));
  }
  renderEdit(e, t) {
    const n = PB(".setting-list-edit-row");
    let i, r, s;
    if (this.keyValueSuggester) {
      const p = this.keyValueSuggester(this.model.items.map(({
        value: {
          data: g
        }
      }) => g), t);
      e = {
        ...e,
        value: {
          type: "enum",
          data: e.value.data,
          options: p ? p.options : []
        }
      };
    }
    switch (e.value.type) {
      case "string":
        i = this.renderInputBox(e.value, n);
        break;
      case "enum":
        i = this.renderDropdown(e.value, n), s = e.value.options, e.value.options.length && (r = this.isItemNew(e) ? s[0].value : e.value.data);
        break;
    }
    const o = () => ({
        value: {
          type: "string",
          data: i.value
        },
        sibling: l?.value
      }),
      a = p => ({
        value: {
          type: "enum",
          data: p,
          options: s ?? []
        }
      }),
      c = p => {
        p.equals(ve.Enter) ? this.handleItemChange(e, o(), t) : p.equals(ve.Escape) && (this.cancelEdit(), p.preventDefault()), n?.focus();
      };
    if (e.value.type !== "string") {
      const p = i;
      this.listDisposables.add(p.onDidSelect(({
        selected: g
      }) => {
        r = g;
      }));
    } else {
      const p = i;
      this.listDisposables.add(Xp(p.inputElement, On.KEY_DOWN, c));
    }
    let l;
    wf(e.sibling) ? i instanceof L5 && i.element.classList.add("no-sibling") : (l = new L5(n, this.contextViewService, {
      placeholder: this.getLocalizedStrings().siblingInputPlaceholder,
      inputBoxStyles: wXe({
        inputBackground: F1r,
        inputForeground: B1r,
        inputBorder: ERt
      })
    }), l.element.classList.add("setting-list-siblingInput"), this.listDisposables.add(l), l.value = e.sibling, this.listDisposables.add(Xp(l.inputElement, On.KEY_DOWN, c)));
    const u = this.listDisposables.add(new Kx(n, RI));
    u.label = k(8755, null), u.element.classList.add("setting-list-ok-button"), this.listDisposables.add(u.onDidClick(() => {
      e.value.type === "string" ? this.handleItemChange(e, o(), t) : this.handleItemChange(e, a(r), t);
    }));
    const h = this.listDisposables.add(new Kx(n, {
      secondary: !0,
      ...RI
    }));
    return h.label = k(8756, null), h.element.classList.add("setting-list-cancel-button"), this.listDisposables.add(h.onDidClick(() => this.cancelEdit())), this.listDisposables.add(nl(() => {
      i.focus(), i instanceof L5 && i.select();
    })), n;
  }
  isItemNew(e) {
    return e.value.data === "";
  }
  addTooltipsToRow(e, {
    value: t,
    sibling: n
  }) {
    const i = wf(n) ? k(8757, null, t.data) : k(8758, null, t.data, n),
      {
        rowElement: r
      } = e;
    this.listDisposables.add(this.hoverService.setupDelayedHover(r, {
      content: i
    })), r.setAttribute("aria-label", i);
  }
  getLocalizedStrings() {
    return {
      deleteActionTooltip: k(8759, null),
      editActionTooltip: k(8760, null),
      addButtonLabel: k(8761, null),
      inputPlaceholder: k(8762, null),
      siblingInputPlaceholder: k(8763, null)
    };
  }
  renderInputBox(e, t) {
    const n = new L5(t, this.contextViewService, {
      placeholder: this.getLocalizedStrings().inputPlaceholder,
      inputBoxStyles: wXe({
        inputBackground: F1r,
        inputForeground: B1r,
        inputBorder: ERt
      })
    });
    return n.element.classList.add("setting-list-valueInput"), this.listDisposables.add(n), n.value = e.data.toString(), n;
  }
  renderDropdown(e, t) {
    if (e.type !== "enum") throw new Error("Valuetype must be enum.");
    const n = this.createBasicSelectBox(e),
      i = PB(".setting-list-object-list-row");
    return n.render(i), t.appendChild(i), n;
  }
};
qKn = re([C(1, Gr), C(2, Mv), C(3, _a)], qKn);
var MKS = class extends qKn {
    getContainerClasses() {
      return ["setting-list-include-exclude-widget"];
    }
    addDragAndDrop(e, t, n) {}
    addTooltipsToRow(e, t) {
      let n = wf(t.sibling) ? k(8764, null, t.value.data) : k(8765, null, t.value.data, t.sibling);
      t.source && (n += k(8766, null, t.source));
      const i = new Lc().appendMarkdown(n),
        {
          rowElement: r
        } = e;
      this.listDisposables.add(this.hoverService.setupDelayedHover(r, {
        content: i
      })), r.setAttribute("aria-label", n);
    }
    getLocalizedStrings() {
      return {
        deleteActionTooltip: k(8767, null),
        editActionTooltip: k(8768, null),
        addButtonLabel: k(8769, null),
        inputPlaceholder: k(8770, null),
        siblingInputPlaceholder: k(8771, null)
      };
    }
  },
  DKS = class extends qKn {
    getContainerClasses() {
      return ["setting-list-include-exclude-widget"];
    }
    addDragAndDrop(e, t, n) {}
    addTooltipsToRow(e, t) {
      let n = wf(t.sibling) ? k(8772, null, t.value.data) : k(8773, null, t.value.data, t.sibling);
      t.source && (n += k(8774, null, t.source));
      const i = new Lc().appendMarkdown(n),
        {
          rowElement: r
        } = e;
      this.listDisposables.add(this.hoverService.setupDelayedHover(r, {
        content: i
      })), r.setAttribute("aria-label", n);
    }
    getLocalizedStrings() {
      return {
        deleteActionTooltip: k(8775, null),
        editActionTooltip: k(8776, null),
        addButtonLabel: k(8777, null),
        inputPlaceholder: k(8778, null),
        siblingInputPlaceholder: k(8779, null)
      };
    }
  },
  W1r = class extends VKn {
    constructor(e, t, n, i) {
      super(e, t, n), this.hoverService = i, this.editable = !0, this.currentSettingKey = "", this.showAddButton = !0, this.keySuggester = () => {}, this.valueSuggester = () => {};
    }
    setValue(e, t) {
      this.editable = !t?.isReadOnly, this.showAddButton = t?.showAddButton ?? this.showAddButton, this.keySuggester = t?.keySuggester ?? this.keySuggester, this.valueSuggester = t?.valueSuggester ?? this.valueSuggester, Pl(t) && t.settingKey !== this.currentSettingKey && (this.model.setEditKey("none"), this.model.select(null), this.currentSettingKey = t.settingKey), super.setValue(e);
    }
    isItemNew(e) {
      return e.key.data === "" && e.value.data === "";
    }
    isAddButtonVisible() {
      return this.showAddButton;
    }
    get isReadOnly() {
      return !this.editable;
    }
    getEmptyItem() {
      return {
        key: {
          type: "string",
          data: ""
        },
        value: {
          type: "string",
          data: ""
        },
        removable: !0,
        resetable: !1
      };
    }
    getContainerClasses() {
      return ["setting-list-object-widget"];
    }
    getActionsForItem(e, t) {
      if (this.isReadOnly) return [];
      const n = [{
        class: Ft.asClassName($Sr),
        enabled: !0,
        id: "workbench.action.editListItem",
        label: "",
        tooltip: this.getLocalizedStrings().editActionTooltip,
        run: () => this.editSetting(t)
      }];
      return e.resetable && n.push({
        class: Ft.asClassName(Y5y),
        enabled: !0,
        id: "workbench.action.resetListItem",
        label: "",
        tooltip: this.getLocalizedStrings().resetActionTooltip,
        run: () => this._onDidChangeList.fire({
          type: "reset",
          originalItem: e,
          targetIndex: t
        })
      }), e.removable && n.push({
        class: Ft.asClassName(HXp),
        enabled: !0,
        id: "workbench.action.removeListItem",
        label: "",
        tooltip: this.getLocalizedStrings().deleteActionTooltip,
        run: () => this._onDidChangeList.fire({
          type: "remove",
          originalItem: e,
          targetIndex: t
        })
      }), n;
    }
    renderHeader() {
      const e = PB(".setting-list-row-header"),
        t = Ze(e, PB(".setting-list-object-key")),
        n = Ze(e, PB(".setting-list-object-value")),
        {
          keyHeaderText: i,
          valueHeaderText: r
        } = this.getLocalizedStrings();
      return t.textContent = i, n.textContent = r, e;
    }
    renderItem(e, t) {
      const n = PB(".setting-list-row");
      n.classList.add("setting-list-object-row");
      const i = Ze(n, PB(".setting-list-object-key")),
        r = Ze(n, PB(".setting-list-object-value"));
      return i.textContent = e.key.data, r.textContent = e.value.data.toString(), {
        rowElement: n,
        keyElement: i,
        valueElement: r
      };
    }
    renderEdit(e, t) {
      const n = PB(".setting-list-edit-row.setting-list-object-row"),
        i = {
          ...e
        },
        r = g => {
          i.key = g, h.enabled = g.data !== "";
          const f = this.valueSuggester(g.data) ?? e.value;
          this.shouldUseSuggestion(e.value, i.value, f) && (s(f), u());
        },
        s = g => {
          i.value = g;
        };
      let o, a;
      if (this.showAddButton) {
        if (this.isItemNew(e)) {
          const v = this.keySuggester(this.model.items.map(({
            key: {
              data: b
            }
          }) => b));
          if (Pl(v)) {
            i.key = v;
            const b = this.valueSuggester(i.key.data);
            s(b ?? i.value);
          }
        }
        const {
          widget: g,
          element: f
        } = this.renderEditWidget(i.key, {
          idx: t,
          isKey: !0,
          originalItem: e,
          changedItem: i,
          update: r
        });
        o = g, a = f;
      } else a = PB(".setting-list-object-key"), a.textContent = e.key.data;
      let c;
      const l = PB(".setting-list-object-value-container"),
        u = () => {
          const {
            widget: g,
            element: f
          } = this.renderEditWidget(i.value, {
            idx: t,
            isKey: !1,
            originalItem: e,
            changedItem: i,
            update: s
          });
          c = g, Hd(l), l.append(f);
        };
      u(), n.append(a, l);
      const h = this.listDisposables.add(new Kx(n, RI));
      h.enabled = i.key.data !== "", h.label = k(8780, null), h.element.classList.add("setting-list-ok-button"), this.listDisposables.add(h.onDidClick(() => this.handleItemChange(e, i, t)));
      const p = this.listDisposables.add(new Kx(n, {
        secondary: !0,
        ...RI
      }));
      return p.label = k(8781, null), p.element.classList.add("setting-list-cancel-button"), this.listDisposables.add(p.onDidClick(() => this.cancelEdit())), this.listDisposables.add(nl(() => {
        const g = o ?? c;
        g.focus(), g instanceof L5 && g.select();
      })), n;
    }
    renderEditWidget(e, t) {
      switch (e.type) {
        case "string":
          return this.renderStringEditWidget(e, t);
        case "enum":
          return this.renderEnumEditWidget(e, t);
        case "boolean":
          return this.renderEnumEditWidget({
            type: "enum",
            data: e.data.toString(),
            options: [{
              value: "true"
            }, {
              value: "false"
            }]
          }, t);
      }
    }
    renderStringEditWidget(e, {
      idx: t,
      isKey: n,
      originalItem: i,
      changedItem: r,
      update: s
    }) {
      const o = PB(n ? ".setting-list-object-input-key" : ".setting-list-object-input-value"),
        a = new L5(o, this.contextViewService, {
          placeholder: k(n ? 8782 : 8783, null),
          inputBoxStyles: wXe({
            inputBackground: F1r,
            inputForeground: B1r,
            inputBorder: ERt
          })
        });
      a.element.classList.add("setting-list-object-input"), this.listDisposables.add(a), a.value = e.data, this.listDisposables.add(a.onDidChange(l => s({
        ...e,
        data: l
      })));
      const c = l => {
        l.equals(ve.Enter) ? this.handleItemChange(i, r, t) : l.equals(ve.Escape) && (this.cancelEdit(), l.preventDefault());
      };
      return this.listDisposables.add(Xp(a.inputElement, On.KEY_DOWN, c)), {
        widget: a,
        element: o
      };
    }
    renderEnumEditWidget(e, {
      isKey: t,
      changedItem: n,
      update: i
    }) {
      const r = this.createBasicSelectBox(e),
        s = t ? n.key : n.value;
      this.listDisposables.add(r.onDidSelect(({
        selected: c
      }) => i(s.type === "boolean" ? {
        ...s,
        data: c === "true"
      } : {
        ...s,
        data: c
      })));
      const o = PB(".setting-list-object-input");
      return o.classList.add(t ? "setting-list-object-input-key" : "setting-list-object-input-value"), r.render(o), e.options.findIndex(c => e.data === c.value) === -1 && e.options.length ? i(s.type === "boolean" ? {
        ...s,
        data: !0
      } : {
        ...s,
        data: e.options[0].value
      }) : s.type === "boolean" && i({
        ...s,
        data: e.data === "true"
      }), {
        widget: r,
        element: o
      };
    }
    shouldUseSuggestion(e, t, n) {
      if (n.type !== "enum" && n.type === t.type && n.data === t.data) return !1;
      if (e.data === "") return !0;
      if (t.type === n.type && n.type !== "enum") return !1;
      if (t.type === "enum" && n.type === "enum") {
        const i = new Set(t.options.map(({
          value: r
        }) => r));
        if (n.options.forEach(({
          value: r
        }) => i.delete(r)), i.size === 0) return !1;
      }
      return !0;
    }
    addTooltipsToRow(e, t) {
      const {
        keyElement: n,
        valueElement: i,
        rowElement: r
      } = e;
      let s;
      t.source ? s = k(8784, null, t.key.data, t.value.data, t.source) : s = k(8785, null, t.key.data, t.value.data);
      const o = new Lc().appendMarkdown(s),
        a = this.getEnumDescription(t.key) ?? t.keyDescription ?? o;
      this.listDisposables.add(this.hoverService.setupDelayedHover(n, {
        content: a
      }));
      const c = this.getEnumDescription(t.value) ?? o;
      this.listDisposables.add(this.hoverService.setupDelayedHover(i, {
        content: c
      })), r.setAttribute("aria-label", s);
    }
    getEnumDescription(e) {
      return e.type === "enum" ? e.options.find(({
        value: n
      }) => e.data === n)?.description : void 0;
    }
    getLocalizedStrings() {
      return {
        deleteActionTooltip: k(8786, null),
        resetActionTooltip: k(8787, null),
        editActionTooltip: k(8788, null),
        addButtonLabel: k(8789, null),
        keyHeaderText: k(8790, null),
        valueHeaderText: k(8791, null)
      };
    }
  };
W1r = re([C(1, Gr), C(2, Mv), C(3, _a)], W1r);