var DZn = class extends mR {
  constructor(e, t, n, i, r, s) {
    super(), this.contextViewProvider = t, this.contextKeyService = i, this.configurationService = r, this.keybindingService = s, this._onSubmit = this._register(new be()), this.onSubmit = this._onSubmit.event, this._onCancel = this._register(new be()), this.onCancel = this._onCancel.event, n = {
      ariaLabel: k(9369, null),
      ...n
    }, this.width = n.width ?? 100, this.render(n), e.appendChild(this.domNode);
  }
  dispose() {
    super.dispose(), this.inputFocusTracker?.dispose();
  }
  setWidth(e) {
    this.width = e, this.contextViewProvider.layout(), this.setInputWidth();
  }
  getValue() {
    return this.inputBox.value;
  }
  setValue(e) {
    this.inputBox.value !== e && (this.inputBox.value = e);
  }
  select() {
    this.inputBox.select();
  }
  focus() {
    this.inputBox.focus();
  }
  inputHasFocus() {
    return this.inputBox.hasFocus();
  }
  setInputWidth() {
    this.inputBox.width = this.width - this.getSubcontrolsWidth() - 2;
  }
  getSubcontrolsWidth() {
    return 0;
  }
  getHistory() {
    return this.inputBox.getHistory();
  }
  clearHistory() {
    this.inputBox.clearHistory();
  }
  prependHistory(e) {
    this.inputBox.prependHistory(e);
  }
  clear() {
    this.setValue("");
  }
  onSearchSubmit() {
    this.inputBox.addToHistory();
  }
  showNextTerm() {
    this.inputBox.showNextValue();
  }
  showPreviousTerm() {
    this.inputBox.showPreviousValue();
  }
  render(e) {
    this.domNode = document.createElement("div"), this.domNode.classList.add("monaco-findInput");
    const t = e.history || [];
    this.inputBox = this._register(new PWt(this.domNode, this.contextViewProvider, {
      placeholder: e.placeholder,
      showPlaceholderOnFocus: e.showPlaceholderOnFocus,
      tooltip: e.tooltip,
      ariaLabel: e.ariaLabel,
      validationOptions: {
        validation: void 0
      },
      history: new Set(t),
      showHistoryHint: () => Pet(this.keybindingService),
      inputBoxStyles: e.inputBoxStyles
    }, this.contextKeyService)), this._register(this.inputBox.onDidChange(() => this._onSubmit.fire(!0))), this.inputFocusTracker = uw(this.inputBox.inputElement), this.onkeyup(this.inputBox.inputElement, i => this.onInputKeyUp(i));
    const n = document.createElement("div");
    n.className = "controls", this.renderSubcontrols(n), this.domNode.appendChild(n), this.setInputWidth();
  }
  renderSubcontrols(e) {}
  onInputKeyUp(e) {
    switch (e.keyCode) {
      case ve.Enter:
        this.onSearchSubmit(), this._onSubmit.fire(!1);
        return;
      case ve.Escape:
        this._onCancel.fire();
        return;
    }
  }
};
DZn.OPTION_CHANGE = "optionChange", DZn = re([C(3, Tn), C(4, qt), C(5, Yr)], DZn);
var dxr = class extends DZn {
  constructor(e, t, n, i, r, s) {
    super(e, t, n, i, r, s), this._onChangeSearchInEditorsBoxEmitter = this._register(new be()), this.onChangeSearchInEditorsBox = this._onChangeSearchInEditorsBoxEmitter.event;
  }
  dispose() {
    super.dispose(), this.useSearchInEditorsBox.dispose();
  }
  onlySearchInOpenEditors() {
    return this.useSearchInEditorsBox.checked;
  }
  setOnlySearchInOpenEditors(e) {
    this.useSearchInEditorsBox.checked = e, this._onChangeSearchInEditorsBoxEmitter.fire();
  }
  getSubcontrolsWidth() {
    return super.getSubcontrolsWidth() + this.useSearchInEditorsBox.width();
  }
  renderSubcontrols(e) {
    this.useSearchInEditorsBox = this._register(new z3({
      icon: Oe.book,
      title: k(9370, null),
      isChecked: !1,
      hoverDelegate: dh("element"),
      ...C$
    })), this._register(this.useSearchInEditorsBox.onChange(t => {
      this._onChangeSearchInEditorsBoxEmitter.fire(), t || this.inputBox.focus();
    })), e.appendChild(this.useSearchInEditorsBox.domNode), super.renderSubcontrols(e);
  }
};
dxr = re([C(3, Tn), C(4, qt), C(5, Yr)], dxr);
var hxr = class extends DZn {
  constructor(e, t, n, i, r, s) {
    super(e, t, n, i, r, s), this._onChangeIgnoreBoxEmitter = this._register(new be()), this.onChangeIgnoreBox = this._onChangeIgnoreBoxEmitter.event;
  }
  dispose() {
    super.dispose(), this.useExcludesAndIgnoreFilesBox.dispose();
  }
  useExcludesAndIgnoreFiles() {
    return this.useExcludesAndIgnoreFilesBox.checked;
  }
  setUseExcludesAndIgnoreFiles(e) {
    this.useExcludesAndIgnoreFilesBox.checked = e, this._onChangeIgnoreBoxEmitter.fire();
  }
  getSubcontrolsWidth() {
    return super.getSubcontrolsWidth() + this.useExcludesAndIgnoreFilesBox.width();
  }
  renderSubcontrols(e) {
    this.useExcludesAndIgnoreFilesBox = this._register(new z3({
      icon: Oe.exclude,
      actionClassName: "useExcludesAndIgnoreFiles",
      title: k(9371, null),
      isChecked: !0,
      hoverDelegate: dh("element"),
      ...C$
    })), this._register(this.useExcludesAndIgnoreFilesBox.onChange(t => {
      this._onChangeIgnoreBoxEmitter.fire(), t || this.inputBox.focus();
    })), e.appendChild(this.useExcludesAndIgnoreFilesBox.domNode), super.renderSubcontrols(e);
  }
};
hxr = re([C(3, Tn), C(4, qt), C(5, Yr)], hxr), I(), Jt(), ut(), pT(), I(), Fnt(), rr();
var JEa = -1,
  eIa = -1;
function AFe(e, t, n = "default") {
  if (uI(e) && QM(t)) return 1;
  if (uI(t) && QM(e)) return -1;
  if (QM(e) && QM(t)) {
    if (JEa = e.index(), eIa = t.index(), JEa !== -1 && eIa !== -1) return JEa - eIa;
    switch (n) {
      case "countDescending":
        return t.count() - e.count();
      case "countAscending":
        return e.count() - t.count();
      case "type":
        return _ph(e.name(), t.name());
      case "fileNames":
        return eNe(e.name(), t.name());
      default:
        return !e.resource || !t.resource ? 0 : vBn(e.resource.fsPath, t.resource.fsPath) || eNe(e.name(), t.name());
    }
  }
  if (uI(e) && uI(t)) switch (n) {
    case "countDescending":
      return t.count() - e.count();
    case "countAscending":
      return e.count() - t.count();
    case "type":
      return _ph(e.name(), t.name());
    case "fileNames":
      return eNe(e.name(), t.name());
    case "modified":
      {
        const i = e.fileStat,
          r = t.fileStat;
        if (i && r) return r.mtime - i.mtime;
      }
    default:
      return vBn(e.resource.fsPath, t.resource.fsPath) || eNe(e.name(), t.name());
  }
  return LMt(e) && LMt(t) ? Zyk(e, t) : rC(e) && rC(t) ? _t.compareRangesUsingStarts(e.range(), t.range()) : 0;
}
function Zyk(e, t) {
  return e.cellIndex === t.cellIndex ? e.webviewIndex !== void 0 && t.webviewIndex !== void 0 ? e.webviewIndex - t.webviewIndex : e.webviewIndex === void 0 && t.webviewIndex === void 0 ? _t.compareRangesUsingStarts(e.range(), t.range()) : e.webviewIndex !== void 0 ? 1 : -1 : e.cellIndex < t.cellIndex ? -1 : 1;
}
function SNm(e, t, n = "default") {
  const i = sNm(e),
    r = sNm(t);
  let s = i.length - 1,
    o = r.length - 1;
  for (; s >= 0 && o >= 0;) {
    if (i[s].id() !== r[o].id()) return AFe(i[s], r[o], n);
    s--, o--;
  }
  const a = s === 0,
    c = o === 0;
  return a && !c ? 1 : !a && c ? -1 : 0;
}
var sC = De(9390, "Search");
function Qyk(e) {
  const t = VA(e);
  return !!(t && SM(t.getContainer()));
}
function Fct(e, t) {
  return tSk(e, t);
}
function VA(e) {
  return e.getActiveViewWithId(Yte);
}
function tIa(e, t, n) {
  let i = e.getSelection().filter(r => r !== null).sort((r, s) => SNm(r, s, n.sortOrder));
  return t && !(i.length > 1 && i.includes(t)) && (i = [t]), i;
}
function Jyk(e, t) {
  return t ? !t || e.includes(t) || eSk(e, t) : !1;
}
function eSk(e, t) {
  for (const n of e) if (uI(n) && rC(t) && n.matches().includes(t) || QM(n) && (uI(t) && n.getDownstreamFileMatch(t.resource) || rC(t) && n.getDownstreamFileMatch(t.parent().resource))) return !0;
  return !1;
}
function NMt(e, t) {
  return e.openView(Yte, t).then(n => n ?? void 0);
}
function tSk(e, t) {
  return t ? e + " (" + t.getLabel() + ")" : e;
}
I(), ut(), Jt(), Zp(), QTh(), hi(), Qt();
var kNm = (e, t, n, i, r, s, o) => {
  const a = ze("div.providerMessage"),
    c = DIe(e.text);
  Ze(a, ze("." + KHe.className(e.type === Qer.Information ? Ws.Info : Ws.Warning).split(" ").join(".")));
  for (const l of c.nodes) if (typeof l == "string") Ze(a, document.createTextNode(l));else {
    const u = t.createInstance(Bae, a, l, {
      opener: async h => {
        if (!e.trusted) return;
        const p = Ae.parse(h, !0);
        p.scheme === ft.command && e.trusted ? (await r.executeCommand(p.path))?.triggerSearch && o() : p.scheme === ft.https ? i.open(p) : p.scheme === ft.command && !e.trusted ? n.error(k(9457, null, h)) : n.error(k(9458, null, h));
      }
    });
    s.add(u);
  }
  return a;
};
I(), Jt(), QMe(), we(), ga(), ut(), Sn(), Wi(), xu(), di(), Ui(), ni(), nt(), ID(), dn(), XC(), rf(), I(), dn();
var Ub = (e => (e.FindInFilesActionId = "workbench.action.findInFiles", e.FocusActiveEditorCommandId = "search.action.focusActiveEditor", e.FocusSearchFromResults = "search.action.focusSearchFromResults", e.OpenMatch = "search.action.openResult", e.OpenMatchToSide = "search.action.openResultToSide", e.RemoveActionId = "search.action.remove", e.CopyPathCommandId = "search.action.copyPath", e.CopyMatchCommandId = "search.action.copyMatch", e.CopyAllCommandId = "search.action.copyAll", e.OpenInEditorCommandId = "search.action.openInEditor", e.ClearSearchHistoryCommandId = "search.action.clearHistory", e.FocusSearchListCommandID = "search.action.focusSearchList", e.ReplaceActionId = "search.action.replace", e.ReplaceAllInFileActionId = "search.action.replaceAllInFile", e.ReplaceAllInFolderActionId = "search.action.replaceAllInFolder", e.CloseReplaceWidgetActionId = "closeReplaceInFilesWidget", e.ToggleCaseSensitiveCommandId = "toggleSearchCaseSensitive", e.ToggleWholeWordCommandId = "toggleSearchWholeWord", e.ToggleRegexCommandId = "toggleSearchRegex", e.TogglePreserveCaseId = "toggleSearchPreserveCase", e.AddCursorsAtSearchResults = "addCursorsAtSearchResults", e.RevealInSideBarForSearchResults = "search.action.revealInSideBar", e.ReplaceInFilesActionId = "workbench.action.replaceInFiles", e.ShowAllSymbolsActionId = "workbench.action.showAllSymbols", e.QuickTextSearchActionId = "workbench.action.quickTextSearch", e.CancelSearchActionId = "search.action.cancel", e.RefreshSearchResultsActionId = "search.action.refreshSearchResults", e.FocusNextSearchResultActionId = "search.action.focusNextSearchResult", e.FocusPreviousSearchResultActionId = "search.action.focusPreviousSearchResult", e.ToggleSearchOnTypeActionId = "workbench.action.toggleSearchOnType", e.CollapseSearchResultsActionId = "search.action.collapseSearchResults", e.ExpandSearchResultsActionId = "search.action.expandSearchResults", e.ExpandRecursivelyCommandId = "search.action.expandRecursively", e.ClearSearchResultsActionId = "search.action.clearSearchResults", e.GetSearchResultsActionId = "search.action.getSearchResults", e.ViewAsTreeActionId = "search.action.viewAsTree", e.ViewAsListActionId = "search.action.viewAsList", e.ToggleQueryDetailsActionId = "workbench.action.search.toggleQueryDetails", e.ExcludeFolderFromSearchId = "search.action.excludeFromSearch", e.FocusNextInputActionId = "search.focus.nextInputBox", e.FocusPreviousInputActionId = "search.focus.previousInputBox", e.RestrictSearchToFolderId = "search.action.restrictSearchToFolder", e.FindInFolderId = "filesExplorer.findInFolder", e.FindInWorkspaceId = "filesExplorer.findInWorkspace", e))(Ub || {}),
  vc = {
    SearchViewVisibleKey: new Mt("searchViewletVisible", !0),
    SearchViewFocusedKey: new Mt("searchViewletFocus", !1),
    SearchResultListFocusedKey: new Mt("searchResultListFocused", !0),
    InputBoxFocusedKey: new Mt("inputBoxFocus", !1),
    SearchInputBoxFocusedKey: new Mt("searchInputBoxFocus", !1),
    ReplaceInputBoxFocusedKey: new Mt("replaceInputBoxFocus", !1),
    PatternIncludesFocusedKey: new Mt("patternIncludesInputBoxFocus", !1),
    PatternExcludesFocusedKey: new Mt("patternExcludesInputBoxFocus", !1),
    ReplaceActiveKey: new Mt("replaceActive", !1),
    HasSearchResults: new Mt("hasSearchResult", !1),
    FirstMatchFocusKey: new Mt("firstMatchFocus", !1),
    FileMatchOrMatchFocusKey: new Mt("fileMatchOrMatchFocus", !1),
    FileMatchOrFolderMatchFocusKey: new Mt("fileMatchOrFolderMatchFocus", !1),
    FileMatchOrFolderMatchWithResourceFocusKey: new Mt("fileMatchOrFolderMatchWithResourceFocus", !1),
    FileFocusKey: new Mt("fileMatchFocus", !1),
    FolderFocusKey: new Mt("folderMatchFocus", !1),
    ResourceFolderFocusKey: new Mt("folderMatchWithResourceFocus", !1),
    IsEditableItemKey: new Mt("isEditableItem", !0),
    MatchFocusKey: new Mt("matchFocus", !1),
    SearchResultHeaderFocused: new Mt("searchResultHeaderFocused", !1),
    ViewHasSearchPatternKey: new Mt("viewHasSearchPattern", !1),
    ViewHasReplacePatternKey: new Mt("viewHasReplacePattern", !1),
    ViewHasFilePatternKey: new Mt("viewHasFilePattern", !1),
    ViewHasSomeCollapsibleKey: new Mt("viewHasSomeCollapsibleResult", !1),
    InTreeViewKey: new Mt("inTreeView", !1)
  };
Ff(), yu();
var wNm = class ang {
  getHeight(t) {
    return ang.ITEM_HEIGHT;
  }
  getTemplateId(t) {
    if (QM(t)) return Mrn.TEMPLATE_ID;
    if (uI(t)) return Drn.TEMPLATE_ID;
    if (rC(t)) return Prn.TEMPLATE_ID;
    if ($me(t)) return Rrn.TEMPLATE_ID;
    throw console.error("Invalid search tree element", t), new Error("Invalid search tree element");
  }
};
wNm.ITEM_HEIGHT = 22;
var CNm = wNm,
  Rrn = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.labels = e, this.contextService = t, this.instantiationService = n, this.contextKeyService = i, this.templateId = Rrn.TEMPLATE_ID;
    }
    disposeCompressedElements(e, t, n, i) {}
    renderTemplate(e) {
      const t = new We(),
        n = Ze(e, ze(".textsearchresult")),
        i = this.labels.create(n, {
          supportDescriptionHighlights: !0,
          supportHighlights: !0,
          supportIcons: !0
        });
      t.add(i);
      const r = Ze(n, ze(".actionBarContainer")),
        s = t.add(this.contextKeyService.createScoped(e)),
        o = t.add(this.instantiationService.createChild(new wy([Tn, s]))),
        a = t.add(o.createInstance(UV, r, Le.SearchActionMenu, {
          menuOptions: {
            shouldForwardArgs: !0
          },
          highlightToggledItems: !0,
          hiddenItemStrategy: 0,
          toolbarOptions: {
            primaryGroup: c => /^inline/.test(c)
          }
        }));
      return {
        label: i,
        disposables: t,
        actions: a,
        contextKeyService: s
      };
    }
    async renderElement(e, t, n, i) {
      n.label.setLabel(k(9459, null)), vc.MatchFocusKey.bindTo(n.contextKeyService).set(!1), vc.FileFocusKey.bindTo(n.contextKeyService).set(!1), vc.FolderFocusKey.bindTo(n.contextKeyService).set(!1);
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
    renderCompressedElements(e, t, n, i) {}
  };
Rrn.TEMPLATE_ID = "textResultMatch", Rrn = re([C(1, ei), C(2, wt), C(3, Tn)], Rrn);
var Mrn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.searchView = e, this.labels = t, this.contextService = n, this.labelService = i, this.instantiationService = r, this.contextKeyService = s, this.templateId = Mrn.TEMPLATE_ID;
  }
  renderCompressedElements(e, t, n, i) {
    const r = e.element,
      s = r.elements[r.elements.length - 1],
      o = r.elements.map(a => a.name());
    if (s.resource) {
      const a = xrn(s) ? Mg.ROOT_FOLDER : Mg.FOLDER;
      n.label.setResource({
        resource: s.resource,
        name: o
      }, {
        fileKind: a,
        separator: this.labelService.getSeparator(s.resource.scheme)
      });
    } else n.label.setLabel(k(9460, null));
    this.renderFolderDetails(s, n);
  }
  renderTemplate(e) {
    const t = new We(),
      n = Ze(e, ze(".foldermatch")),
      i = this.labels.create(n, {
        supportDescriptionHighlights: !0,
        supportHighlights: !0
      });
    t.add(i);
    const r = new $ue(Ze(n, ze(".badge")), {}, kve);
    t.add(r);
    const s = Ze(n, ze(".actionBarContainer")),
      o = new We();
    t.add(o);
    const a = t.add(this.contextKeyService.createScoped(e));
    vc.MatchFocusKey.bindTo(a).set(!1), vc.FileFocusKey.bindTo(a).set(!1), vc.FolderFocusKey.bindTo(a).set(!0);
    const c = t.add(this.instantiationService.createChild(new wy([Tn, a]))),
      l = t.add(c.createInstance(UV, s, Le.SearchActionMenu, {
        menuOptions: {
          shouldForwardArgs: !0
        },
        hiddenItemStrategy: 0,
        toolbarOptions: {
          primaryGroup: u => /^inline/.test(u)
        }
      }));
    return {
      label: i,
      badge: r,
      actions: l,
      disposables: t,
      elementDisposables: o,
      contextKeyService: a
    };
  }
  renderElement(e, t, n) {
    const i = e.element;
    if (i.resource) {
      const r = this.contextService.getWorkspaceFolder(i.resource);
      r && xc(r.uri, i.resource) ? n.label.setFile(i.resource, {
        fileKind: Mg.ROOT_FOLDER,
        hidePath: !0
      }) : n.label.setFile(i.resource, {
        fileKind: Mg.FOLDER,
        hidePath: this.searchView.isTreeLayoutViewVisible
      });
    } else n.label.setLabel(k(9461, null));
    vc.IsEditableItemKey.bindTo(n.contextKeyService).set(!i.hasOnlyReadOnlyMatches()), n.elementDisposables.add(i.onChange(() => {
      vc.IsEditableItemKey.bindTo(n.contextKeyService).set(!i.hasOnlyReadOnlyMatches());
    })), this.renderFolderDetails(i, n);
  }
  disposeElement(e, t, n) {
    n.elementDisposables.clear();
  }
  disposeCompressedElements(e, t, n, i) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
  renderFolderDetails(e, t) {
    const n = e.recursiveMatchCount();
    t.badge.setCount(n), t.badge.setTitleFormat(n > 1 ? k(9462, null, n) : k(9463, null, n)), t.actions.context = {
      viewer: this.searchView.getControl(),
      element: e
    };
  }
};
Mrn.TEMPLATE_ID = "folderMatch", Mrn = re([C(2, ei), C(3, pc), C(4, wt), C(5, Tn)], Mrn);
var Drn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.searchView = e, this.labels = t, this.contextService = n, this.configurationService = i, this.instantiationService = r, this.contextKeyService = s, this.templateId = Drn.TEMPLATE_ID;
  }
  renderCompressedElements(e, t, n, i) {
    throw new Error("Should never happen since node is incompressible.");
  }
  renderTemplate(e) {
    const t = new We(),
      n = new We();
    t.add(n);
    const i = Ze(e, ze(".filematch")),
      r = this.labels.create(i);
    t.add(r);
    const s = new $ue(Ze(i, ze(".badge")), {}, kve);
    t.add(s);
    const o = Ze(i, ze(".actionBarContainer")),
      a = t.add(this.contextKeyService.createScoped(e));
    vc.MatchFocusKey.bindTo(a).set(!1), vc.FileFocusKey.bindTo(a).set(!0), vc.FolderFocusKey.bindTo(a).set(!1);
    const c = t.add(this.instantiationService.createChild(new wy([Tn, a]))),
      l = t.add(c.createInstance(UV, o, Le.SearchActionMenu, {
        menuOptions: {
          shouldForwardArgs: !0
        },
        hiddenItemStrategy: 0,
        toolbarOptions: {
          primaryGroup: u => /^inline/.test(u)
        }
      }));
    return {
      el: i,
      label: r,
      badge: s,
      actions: l,
      disposables: t,
      elementDisposables: n,
      contextKeyService: a
    };
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.el.setAttribute("data-resource", i.resource.toString());
    const r = this.configurationService.getValue("search").decorations;
    n.label.setFile(i.resource, {
      hidePath: this.searchView.isTreeLayoutViewVisible && !AZn(i.parent()),
      hideIcon: !1,
      fileDecorations: {
        colors: r.colors,
        badges: r.badges
      }
    });
    const s = i.count();
    n.badge.setCount(s), n.badge.setTitleFormat(s > 1 ? k(9464, null, s) : k(9465, null, s)), n.actions.context = {
      viewer: this.searchView.getControl(),
      element: i
    }, vc.IsEditableItemKey.bindTo(n.contextKeyService).set(!i.hasOnlyReadOnlyMatches()), n.elementDisposables.add(i.onChange(() => {
      vc.IsEditableItemKey.bindTo(n.contextKeyService).set(!i.hasOnlyReadOnlyMatches());
    })), n.el.parentElement?.parentElement?.querySelector(".monaco-tl-twistie")?.classList.add("force-twistie");
  }
  disposeElement(e, t, n) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
};
Drn.TEMPLATE_ID = "fileMatch", Drn = re([C(2, ei), C(3, qt), C(4, wt), C(5, Tn)], Drn);
var Prn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.searchView = e, this.contextService = t, this.configurationService = n, this.instantiationService = i, this.contextKeyService = r, this.hoverService = s, this.templateId = Prn.TEMPLATE_ID;
  }
  renderCompressedElements(e, t, n, i) {
    throw new Error("Should never happen since node is incompressible.");
  }
  renderTemplate(e) {
    e.classList.add("linematch");
    const t = Ze(e, ze("span.matchLineNum")),
      n = Ze(e, ze("a.plain.match")),
      i = Ze(n, ze("span")),
      r = Ze(n, ze("span.findInFileMatch")),
      s = Ze(n, ze("span.replaceMatch")),
      o = Ze(n, ze("span")),
      a = Ze(e, ze("span.actionBarContainer")),
      c = new We(),
      l = c.add(this.contextKeyService.createScoped(e));
    vc.MatchFocusKey.bindTo(l).set(!0), vc.FileFocusKey.bindTo(l).set(!1), vc.FolderFocusKey.bindTo(l).set(!1);
    const u = c.add(this.instantiationService.createChild(new wy([Tn, l]))),
      h = c.add(u.createInstance(UV, a, Le.SearchActionMenu, {
        menuOptions: {
          shouldForwardArgs: !0
        },
        hiddenItemStrategy: 0,
        toolbarOptions: {
          primaryGroup: f => /^inline/.test(f)
        }
      })),
      p = c.add(this.hoverService.setupManagedHover(dh("mouse"), n, "")),
      g = c.add(this.hoverService.setupManagedHover(dh("mouse"), t, ""));
    return {
      parent: n,
      before: i,
      match: r,
      replace: s,
      after: o,
      lineNumber: t,
      actions: h,
      parentHover: p,
      lineNumberHover: g,
      disposables: c,
      contextKeyService: l
    };
  }
  renderElement(e, t, n) {
    const i = e.element,
      r = i.preview(),
      s = this.searchView.model.isReplaceActive() && !!this.searchView.model.replaceString && !i.isReadonly;
    n.before.textContent = r.before, n.match.textContent = r.inside, n.match.classList.toggle("replace", s), n.replace.textContent = s ? i.replaceString : "", n.after.textContent = r.after;
    const o = (r.fullBefore + (s ? i.replaceString : r.inside) + r.after).trim().substr(0, 999);
    n.parentHover.update(o), vc.IsEditableItemKey.bindTo(n.contextKeyService).set(!i.isReadonly);
    const a = i.range().endLineNumber - i.range().startLineNumber,
      c = a > 0 ? `+${a}` : "",
      l = this.configurationService.getValue("search").showLineNumbers,
      u = l ? `${i.range().startLineNumber}:` : "";
    n.lineNumber.classList.toggle("show", a > 0 || l), n.lineNumber.textContent = u + c, n.lineNumberHover.update(this.getMatchTitle(i, l)), n.actions.context = {
      viewer: this.searchView.getControl(),
      element: i
    };
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
  getMatchTitle(e, t) {
    const n = e.range().startLineNumber,
      i = e.range().endLineNumber - e.range().startLineNumber,
      r = t ? k(9466, null, n, i) + " " : "",
      s = i > 0 ? "+ " + k(9467, null, i) : "";
    return r + s;
  }
};
Prn.TEMPLATE_ID = "match", Prn = re([C(1, ei), C(2, qt), C(3, wt), C(4, Tn), C(5, _a)], Prn);
var nIa = class {
  constructor(e, t) {
    this.searchView = e, this.labelService = t;
  }
  getWidgetAriaLabel() {
    return k(9468, null);
  }
  getAriaLabel(e) {
    if (QM(e)) {
      const t = e.allDownstreamFileMatches().reduce((n, i) => n + i.count(), 0);
      return e.resource ? k(9469, null, t, e.name()) : k(9470, null, t);
    }
    if (uI(e)) {
      const t = this.labelService.getUriLabel(e.resource, {
        relative: !0
      }) || e.resource.fsPath;
      return k(9471, null, e.count(), e.name(), WO(t));
    }
    if (rC(e)) {
      const t = e,
        n = this.searchView.model,
        i = n.isReplaceActive() && !!n.replaceString,
        r = t.getMatchString(),
        s = t.range(),
        o = t.text().substr(0, s.endColumn + 150);
      return i ? k(9472, null, o, s.startColumn, r, t.replaceString) : k(9473, null, o, s.startColumn, r);
    }
    return null;
  }
};
nIa = re([C(1, pc)], nIa), I(), ut(), Jt(), tg(), sG(), QO(), zo(), gn(), Ct(), Hr(), a8e(), Lp(), Sn(), dn(), ka(), ao(), ob(), Ar(), X1e(), Hp(), qn(), $U(), Op(), I(), dn();
var S7 = new Mt("inSearchEditor", !1),
  iIa = "search-editor",
  TNm = "search/editor",
  ENm = "searchEditorFindMatch",
  rIa = "workbench.editor.searchEditor",
  nSk = "search.action.openNewEditor",
  PZn = "search.action.openEditor",
  INm = "toggleSearchEditorContextLines",
  xNm = "searchEditor.action.focusNextInput",
  ANm = "searchEditor.action.focusPreviousInput",
  RNm = "searchEditor.action.focusNextResult",
  MNm = "searchEditor.action.focusPreviousResult",
  DNm = "searchEditor.action.toggleQueryDetails",
  OMt = "workbench.editorinputs.searchEditorInput";
OWt(), rf(), nt(), $i(), ZZ(), sz(), I(), X1e(), ut();
var iSk = class extends LWt {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t, n, i), this.contextMenuService = r, this.instantiationService = s, this.filters = o, this._filterChecked = !1, this._findFilter = this._register(new WIm(o, r, s, n, k(9438, null))), this._updatePadding(), this.controls.appendChild(this._findFilter.container), this._findFilter.container.classList.add("monaco-custom-toggle"), this.filterVisible = a;
  }
  _updatePadding() {
    this.inputBox.paddingRight = (this.caseSensitive?.visible ? this.caseSensitive.width() : 0) + (this.wholeWords?.visible ? this.wholeWords.width() : 0) + (this.regex?.visible ? this.regex.width() : 0) + (this._findFilter.visible ? this._findFilter.width() : 0);
  }
  set filterVisible(e) {
    this._findFilter.visible = e, this.updateFilterStyles(), this._updatePadding();
  }
  setEnabled(e) {
    super.setEnabled(e), e && (!this._filterChecked || !this._findFilter.visible) ? this.regex?.enable() : this.regex?.disable();
  }
  updateFilterStyles() {
    this._filterChecked = !this.filters.markupInput || !this.filters.markupPreview || !this.filters.codeInput || !this.filters.codeOutput, this._findFilter.applyStyles(this._filterChecked);
  }
  setControlsVisibility(e) {
    this.controls.style.display = e ? "" : "none";
  }
  getControlsVisibility() {
    return this.controls.style.display !== "none";
  }
};
Ff(), we(), dd();
var PNm = 26,
  LNm = class cng extends dr {
    constructor(t) {
      super(cng.ID, "", Ft.asClassName(Hyk), !1), this._searchWidget = t;
    }
    set searchWidget(t) {
      this._searchWidget = t;
    }
    run() {
      return this._searchWidget ? this._searchWidget.triggerReplaceAll() : Promise.resolve(null);
    }
  };
LNm.ID = "search.action.replaceAll";
var pxr = LNm,
  NNm = Di ? Me.WinCtrl : Me.CtrlCmd;
function ONm(e, t, n) {
  const i = !!t.match(/\n/);
  if (n && (i || n.clientHeight > PNm) && n.selectionStart > 0) {
    e.stopPropagation();
    return;
  }
}
function FNm(e, t, n) {
  const i = !!t.match(/\n/);
  if (n && (i || n.clientHeight > PNm) && n.selectionEnd < n.value.length) {
    e.stopPropagation();
    return;
  }
}