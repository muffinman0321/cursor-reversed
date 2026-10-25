LZn.ACTIONS_RIGHT_CLASS_NAME = "actions-right", LZn = re([C(1, Mi), C(2, hn), C(3, ic), C(4, Om), C(5, pi), C(6, Mc), C(7, Wn), C(8, Mv), C(9, wt), C(10, ah), C(11, qt), C(12, ei), C(13, jEa), C(14, Tn), C(15, wxe), C(16, tm), C(17, sg), C(18, Gr), C(19, sIa), C(20, Jo), C(21, Cm), C(22, Yr), C(23, _n), C(24, AZ), C(25, zs), C(26, _a), C(27, P_), C(28, Gn), C(29, P0), C(30, Hh), C(31, ei), C(32, ju), C(33, wc), C(34, D2), C(35, zr), C(36, hH)], LZn);
var RFe = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.element = Pj("a.pointer", {
      tabindex: 0
    }, e), this._register(n.setupManagedHover(dh("mouse"), this.element, i)), this.addEventHandlers(t);
  }
  addEventHandlers(e) {
    const t = n => {
      Xc.stop(n, !1), e(n);
    };
    this._register(Yt(this.element, On.CLICK, t)), this._register(Yt(this.element, On.KEY_DOWN, n => {
      const i = new Cu(n);
      (i.equals(ve.Space) || i.equals(ve.Enter)) && (t(n), i.preventDefault(), i.stopPropagation());
    }));
  }
};
function $Nm(e, t) {
  let n = null;
  if (rC(e) && (n = e), uI(e) && e.count() > 0 && (n = e.matches()[e.matches().length - 1]), n) {
    const i = n.range();
    if (t.isReplaceActive() && t.replaceString) {
      const r = n.replaceString;
      return {
        startLineNumber: i.startLineNumber,
        startColumn: i.startColumn,
        endLineNumber: i.startLineNumber,
        endColumn: i.startColumn + r.length
      };
    }
    return i;
  }
}
function HNm(e, t) {
  let n = t;
  if (XP(n) && (n.getOriginalEditor().hasTextFocus() ? n = n.getOriginalEditor() : n = n.getModifiedEditor()), Wp(n) && n.hasModel()) {
    const o = n.getSelection();
    if (o && !o.isEmpty()) {
      let a = "";
      for (let c = o.startLineNumber; c <= o.endLineNumber; c++) {
        let l = n.getModel().getLineContent(c);
        c === o.endLineNumber && (l = l.substring(0, o.endColumn - 1)), c === o.startLineNumber && (l = l.substring(o.startColumn - 1)), c !== o.startLineNumber && (l = `
` + l), a += l;
      }
      return a;
    }
    if (o && o.isEmpty() && e) {
      const a = n.getModel().getWordAtPosition(o.getStartPosition());
      if (a?.word) return a.word;
    }
  }
  const s = ua().getSelection()?.toString().trim();
  return s && s.length > 0 ? s : null;
}
var oIa = class {
  constructor(e, t) {
    this.searchView = e, this.configurationService = t;
  }
  get searchConfig() {
    return this.configurationService.getValue("search");
  }
  createSearchResultIterator(e) {
    return e.plainTextSearchResult.isEmpty() ? [] : this.createTextSearchResultIterator(e.plainTextSearchResult);
  }
  createTextSearchResultIterator(e) {
    const t = e.folderMatches().filter(n => !n.isEmpty()).sort(AFe);
    return t.length === 1 ? this.createFolderIterator(t[0]) : t;
  }
  createFolderIterator(e) {
    return (this.searchView.isTreeLayoutViewVisible ? e.matches() : e.allDownstreamFileMatches()).sort((i, r) => AFe(i, r, this.searchConfig.sortOrder));
  }
  createFileIterator(e) {
    return e.matches().sort(AFe);
  }
  hasChildren(e) {
    return rC(e) ? !1 : e.hasChildren;
  }
  getChildren(e) {
    return xFe(e) ? this.createSearchResultIterator(e) : $me(e) ? this.createTextSearchResultIterator(e) : QM(e) ? this.createFolderIterator(e) : uI(e) ? this.createFileIterator(e) : [];
  }
  getParent(e) {
    const t = e.parent();
    if (xFe(t)) throw new Error("Invalid element passed to getParent");
    return t;
  }
};
oIa = re([C(1, qt)], oIa);
var aIa = class extends Ee {
  constructor(e, t, n) {
    super(), this.searchView = e, this.geSearchConfig = t, this.fileService = n, this.queuedIChangeEvents = [], this.refreshTreeThrottler = this._register(new LW());
  }
  async queue(e) {
    return e && this.queuedIChangeEvents.push(e), this.refreshTreeThrottler.queue(this.refreshTreeUsingQueue.bind(this));
  }
  async refreshTreeUsingQueue() {
    const e = this.queuedIChangeEvents.length === 0 ? void 0 : {
      elements: this.queuedIChangeEvents.map(t => t.elements).flat(),
      added: this.queuedIChangeEvents.some(t => t.added),
      removed: this.queuedIChangeEvents.some(t => t.removed),
      clearingAll: this.queuedIChangeEvents.some(t => t.clearingAll)
    };
    return this.queuedIChangeEvents = [], this.refreshTree(e);
  }
  async retrieveFileStats() {
    const e = this.searchView.model.searchResult.matches().filter(t => !t.fileStat).map(t => t.resolveFileStat(this.fileService));
    await Promise.all(e);
  }
  async refreshTree(e) {
    const t = this.geSearchConfig();
    !e || e.added || e.removed ? t.sortOrder === "modified" ? await this.retrieveFileStats().then(() => this.searchView.getControl().updateChildren(void 0)) : await this.searchView.getControl().updateChildren(void 0) : t.sortOrder === "countAscending" || t.sortOrder === "countDescending" ? await this.searchView.getControl().updateChildren(void 0) : e.elements.every(i => this.searchView.getControl().hasNode(i)) ? await Promise.all(e.elements.map(async i => {
      await this.searchView.getControl().updateChildren(i), this.searchView.getControl().rerender(i);
    })) : this.searchView.getControl().updateChildren(void 0);
  }
};
aIa = re([C(2, Mi)], aIa), gAo(), I(), qn(), ut(), _h(), pr(), Ux(), pT();
var sSk = "search.mode";
function oSk() {
  yn.as(gu.Configuration).registerConfiguration({
    id: "search",
    order: 13,
    title: k(9551, null),
    type: "object",
    properties: {
      [UEo]: {
        type: "object",
        markdownDescription: k(9552, null),
        default: {
          "**/node_modules": !0,
          "**/bower_components": !0,
          "**/*.code-search": !0
        },
        additionalProperties: {
          anyOf: [{
            type: "boolean",
            description: k(9553, null)
          }, {
            type: "object",
            properties: {
              when: {
                type: "string",
                pattern: "\\w*\\$\\(basename\\)\\w*",
                default: "$(basename).ext",
                markdownDescription: k(9554, null)
              }
            }
          }]
        },
        scope: 5
      },
      [sSk]: {
        type: "string",
        enum: ["view", "reuseEditor", "newEditor"],
        default: "view",
        markdownDescription: k(9555, null),
        enumDescriptions: [k(9556, null), k(9557, null), k(9558, null)]
      },
      "search.useRipgrep": {
        type: "boolean",
        description: k(9559, null),
        deprecationMessage: k(9560, null),
        default: !0
      },
      "search.maintainFileSearchCache": {
        type: "boolean",
        deprecationMessage: k(9561, null),
        description: k(9562, null),
        default: !1
      },
      "search.useIgnoreFiles": {
        type: "boolean",
        markdownDescription: k(9563, null),
        default: !0,
        scope: 5
      },
      "search.useGlobalIgnoreFiles": {
        type: "boolean",
        markdownDescription: k(9564, null, "`#search.useIgnoreFiles#`"),
        default: !1,
        scope: 5
      },
      "search.useParentIgnoreFiles": {
        type: "boolean",
        markdownDescription: k(9565, null, "`#search.useIgnoreFiles#`"),
        default: !1,
        scope: 5
      },
      "search.quickOpen.includeSymbols": {
        type: "boolean",
        description: k(9566, null),
        default: !1
      },
      "search.ripgrep.maxThreads": {
        type: "number",
        description: k(9567, null),
        default: 0
      },
      "search.quickOpen.includeHistory": {
        type: "boolean",
        description: k(9568, null),
        default: !0
      },
      "search.quickOpen.history.filterSortOrder": {
        type: "string",
        enum: ["default", "recency"],
        default: "default",
        enumDescriptions: [k(9569, null), k(9570, null)],
        description: k(9571, null)
      },
      "search.quickOpen.useVscodeSearch": {
        type: "boolean",
        description: k(9572, null),
        default: !1
      },
      "search.followSymlinks": {
        type: "boolean",
        description: k(9573, null),
        default: !0
      },
      "search.smartCase": {
        type: "boolean",
        description: k(9574, null),
        default: !1
      },
      "search.globalFindClipboard": {
        type: "boolean",
        default: !1,
        description: k(9575, null),
        included: Di
      },
      "search.location": {
        type: "string",
        enum: ["sidebar", "panel"],
        default: "sidebar",
        description: k(9576, null),
        deprecationMessage: k(9577, null)
      },
      "search.maxResults": {
        type: ["number", "null"],
        default: v1t,
        markdownDescription: k(9578, null)
      },
      "search.collapseResults": {
        type: "string",
        enum: ["auto", "alwaysCollapse", "alwaysExpand"],
        enumDescriptions: [k(9579, null), "", ""],
        default: "alwaysExpand",
        description: k(9580, null)
      },
      "search.useReplacePreview": {
        type: "boolean",
        default: !0,
        description: k(9581, null)
      },
      "search.showLineNumbers": {
        type: "boolean",
        default: !1,
        description: k(9582, null)
      },
      "search.usePCRE2": {
        type: "boolean",
        default: !1,
        description: k(9583, null),
        deprecationMessage: k(9584, null)
      },
      "search.actionsPosition": {
        type: "string",
        enum: ["auto", "right"],
        enumDescriptions: [k(9585, null), k(9586, null)],
        default: "right",
        description: k(9587, null)
      },
      "search.searchOnType": {
        type: "boolean",
        default: !0,
        description: k(9588, null)
      },
      "search.seedWithNearestWord": {
        type: "boolean",
        default: !1,
        description: k(9589, null)
      },
      "search.seedOnFocus": {
        type: "boolean",
        default: !1,
        markdownDescription: k(9590, null)
      },
      "search.searchOnTypeDebouncePeriod": {
        type: "number",
        default: 300,
        markdownDescription: k(9591, null, "`#search.searchOnType#`")
      },
      "search.searchEditor.doubleClickBehaviour": {
        type: "string",
        enum: ["selectWord", "goToLocation", "openLocationToSide"],
        default: "goToLocation",
        enumDescriptions: [k(9592, null), k(9593, null), k(9594, null)],
        markdownDescription: k(9595, null)
      },
      "search.searchEditor.singleClickBehaviour": {
        type: "string",
        enum: ["default", "peekDefinition"],
        default: "default",
        enumDescriptions: [k(9596, null), k(9597, null)],
        markdownDescription: k(9598, null)
      },
      "search.searchEditor.reusePriorSearchConfiguration": {
        type: "boolean",
        default: !1,
        markdownDescription: k(9599, null)
      },
      "search.searchEditor.defaultNumberOfContextLines": {
        type: ["number", "null"],
        default: 1,
        markdownDescription: k(9600, null)
      },
      "search.searchEditor.focusResultsOnSearch": {
        type: "boolean",
        default: !1,
        markdownDescription: k(9601, null)
      },
      "search.sortOrder": {
        type: "string",
        enum: ["default", "fileNames", "type", "modified", "countDescending", "countAscending"],
        default: "default",
        enumDescriptions: [k(9602, null), k(9603, null), k(9604, null), k(9605, null), k(9606, null), k(9607, null)],
        description: k(9608, null)
      },
      "search.decorations.colors": {
        type: "boolean",
        description: k(9609, null),
        default: !0
      },
      "search.decorations.badges": {
        type: "boolean",
        description: k(9610, null),
        default: !0
      },
      "search.defaultViewMode": {
        type: "string",
        enum: ["tree", "list"],
        default: "list",
        enumDescriptions: [k(9611, null), k(9612, null)],
        description: k(9613, null)
      },
      "search.quickAccess.preserveInput": {
        type: "boolean",
        description: k(9614, null),
        default: !1
      },
      "search.quickAccess.excludeSymbolProviders": {
        type: "array",
        default: [],
        items: {
          type: "string"
        },
        markdownDescription: k(9615, null)
      },
      "search.experimental.closedNotebookRichContentResults": {
        type: "boolean",
        description: k(9616, null),
        default: !1
      }
    }
  }), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
    key: "search.experimental.quickAccess.preserveInput",
    migrateFn: (t, n) => [["search.quickAccess.preserveInput", {
      value: t
    }], ["search.experimental.quickAccess.preserveInput", {
      value: void 0
    }]]
  }]);
}
I(), Ir(), wi(), Cit();
function aSk() {
  xi.registerCommand("_executeWorkspaceSymbolProvider", async function (e, ...t) {
    const [n] = t;
    return Pm(typeof n == "string"), (await ARh(n)).map(r => r.symbol);
  });
}
pT(), I(), ut(), Lp(), xu(), Op(), ni(), Hr(), qn(), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.CopyMatchCommandId,
      title: De(9391, "Copy"),
      category: sC,
      keybinding: {
        weight: 200,
        when: vc.FileMatchOrMatchFocusKey,
        primary: Me.CtrlCmd | ve.KeyC
      },
      menu: [{
        id: Le.SearchContext,
        when: vc.FileMatchOrMatchFocusKey,
        group: "search_2",
        order: 1
      }]
    });
  }
  async run(t, n) {
    await lSk(t, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.CopyPathCommandId,
      title: De(9392, "Copy Path"),
      category: sC,
      keybinding: {
        weight: 200,
        when: vc.FileMatchOrFolderMatchWithResourceFocusKey,
        primary: Me.CtrlCmd | Me.Alt | ve.KeyC,
        win: {
          primary: Me.Shift | Me.Alt | ve.KeyC
        }
      },
      menu: [{
        id: Le.SearchContext,
        when: vc.FileMatchOrFolderMatchWithResourceFocusKey,
        group: "search_2",
        order: 2
      }]
    });
  }
  async run(t, n) {
    await cSk(t, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.CopyAllCommandId,
      title: De(9393, "Copy All"),
      category: sC,
      menu: [{
        id: Le.SearchContext,
        when: vc.HasSearchResults,
        group: "search_2",
        order: 3
      }]
    });
  }
  async run(t) {
    await uSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.GetSearchResultsActionId,
      title: De(9394, "Get Search Results"),
      category: sC,
      f1: !1
    });
  }
  async run(t) {
    const n = t.get(Oc),
      i = t.get(pc),
      r = VA(n);
    if (r) {
      const s = r.searchResult;
      return jNm(s.folderMatches(), i);
    }
  }
});
var Lrn = Ho ? `\r
` : `
`;
async function cSk(e, t) {
  if (!t) {
    const s = VNm(e);
    if (!uI(s) || Irn(s)) return;
    t = s;
  }
  const n = e.get(Fu),
    r = e.get(pc).getUriLabel(t.resource, {
      noPrefix: !0
    });
  await n.writeText(r);
}
async function lSk(e, t) {
  if (!t) {
    const s = VNm(e);
    if (!s) return;
    t = s;
  }
  const n = e.get(Fu),
    i = e.get(pc);
  let r;
  rC(t) ? r = WNm(t) : uI(t) ? r = GNm(t, i).text : QM(t) && (r = cIa(t, i).text), r && (await n.writeText(r));
}
async function uSk(e) {
  const t = e.get(Oc),
    n = e.get(Fu),
    i = e.get(pc),
    r = VA(t);
  if (r) {
    const s = r.searchResult,
      o = jNm(s.folderMatches(), i);
    await n.writeText(o);
  }
}
function WNm(e, t = 0) {
  const n = () => `${e.range().startLineNumber},${e.range().startColumn}`,
    i = a => e.range().startLineNumber + a + "",
    r = e.fullPreviewLines(),
    s = r.reduce((a, c, l) => {
      const u = l === 0 ? n().length : i(l).length;
      return Math.max(u, a);
    }, 0);
  return r.map((a, c) => {
    const l = c === 0 ? n() : i(c),
      u = " ".repeat(s - l.length);
    return `${" ".repeat(t)}${l}: ${u}${a}`;
  }).join(`
`);
}
function dSk(e, t) {
  return uI(e) ? GNm(e, t) : cIa(e, t);
}
function GNm(e, t) {
  const n = e.matches().sort(AFe).map(r => WNm(r, 2));
  return {
    text: `${t.getUriLabel(e.resource, {
      noPrefix: !0
    })}${Lrn}${n.join(Lrn)}`,
    count: n.length
  };
}
function cIa(e, t) {
  const n = [];
  let i = 0;
  return e.matches().sort(AFe).forEach(s => {
    const o = dSk(s, t);
    i += o.count, n.push(o.text);
  }), {
    text: n.join(Lrn + Lrn),
    count: i
  };
}
function jNm(e, t) {
  const n = [];
  e = e.sort(AFe);
  for (let i = 0; i < e.length; i++) {
    const r = cIa(e[i], t);
    r.count && n.push(r.text);
  }
  return n.join(Lrn + Lrn);
}
function VNm(e) {
  const t = e.get(Oc);
  return VA(t)?.getControl().getSelection()[0];
}
I(), Ui(), ut(), wi(), Sn(), Em(), Op(), dn(), ni(), Hr(), Xte(), Wi(), di(), UA(), Gx(), ii(), tj(), L8(), hi(), Gc(), $i(), I(), ut(), Em(), Op(), pT(), dn(), ni(), Hr(), Cit(), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ClearSearchHistoryCommandId,
      title: De(9430, "Clear Search History"),
      category: sC,
      f1: !0
    });
  }
  async run(t) {
    hSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.CancelSearchActionId,
      title: De(9431, "Cancel Search"),
      icon: Kyk,
      category: sC,
      f1: !0,
      precondition: E9n.isEqualTo(eye.Idle).negate(),
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, QC),
        primary: ve.Escape
      },
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 0,
        when: he.and(he.equals("view", Yte), E9n.isEqualTo(eye.SlowSearch))
      }]
    });
  }
  run(t) {
    return gSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.RefreshSearchResultsActionId,
      title: De(9432, "Refresh"),
      icon: bNm,
      precondition: vc.ViewHasSearchPatternKey,
      category: sC,
      f1: !0,
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 0,
        when: he.and(he.equals("view", Yte), E9n.isEqualTo(eye.SlowSearch).negate())
      }]
    });
  }
  run(t, ...n) {
    return fSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.CollapseSearchResultsActionId,
      title: De(9433, "Collapse All"),
      category: sC,
      icon: Gyk,
      f1: !0,
      precondition: he.and(vc.HasSearchResults, vc.ViewHasSomeCollapsibleKey),
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 4,
        when: he.and(he.equals("view", Yte), he.or(vc.HasSearchResults.negate(), vc.ViewHasSomeCollapsibleKey))
      }]
    });
  }
  run(t, ...n) {
    return vSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ExpandSearchResultsActionId,
      title: De(9434, "Expand All"),
      category: sC,
      icon: jyk,
      f1: !0,
      precondition: he.and(vc.HasSearchResults, vc.ViewHasSomeCollapsibleKey.toNegated()),
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 4,
        when: he.and(he.equals("view", Yte), vc.HasSearchResults, vc.ViewHasSomeCollapsibleKey.toNegated())
      }]
    });
  }
  async run(t, ...n) {
    return pSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ClearSearchResultsActionId,
      title: De(9435, "Clear Search Results"),
      category: sC,
      icon: zyk,
      f1: !0,
      precondition: he.or(vc.HasSearchResults, vc.ViewHasSearchPatternKey, vc.ViewHasReplacePatternKey, vc.ViewHasFilePatternKey),
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 1,
        when: he.equals("view", Yte)
      }]
    });
  }
  run(t, ...n) {
    return mSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ViewAsTreeActionId,
      title: De(9436, "View as Tree"),
      category: sC,
      icon: qyk,
      f1: !0,
      precondition: he.and(vc.HasSearchResults, vc.InTreeViewKey.toNegated()),
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 2,
        when: he.and(he.equals("view", Yte), vc.InTreeViewKey.toNegated())
      }]
    });
  }
  async run(t, ...n) {
    const i = VA(t.get(Oc));
    i && (await i.setTreeView(!0));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ViewAsListActionId,
      title: De(9437, "View as List"),
      category: sC,
      icon: Vyk,
      f1: !0,
      precondition: he.and(vc.HasSearchResults, vc.InTreeViewKey),
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 2,
        when: he.and(he.equals("view", Yte), vc.InTreeViewKey)
      }]
    });
  }
  async run(t, ...n) {
    const i = VA(t.get(Oc));
    i && (await i.setTreeView(!1));
  }
});
var hSk = e => {
  e.get(sIa).clearHistory();
};
async function pSk(e) {
  const t = e.get(Oc),
    n = VA(t);
  if (n) {
    const i = n.getControl();
    await lIa(i, void 0);
  }
}
async function lIa(e, t) {
  if (t) {
    if (!e.hasNode(t)) return;
    await e.expand(t, !0);
  }
  const n = e.getNode(t)?.children;
  if (n) for (const i of n) {
    if (xFe(i.element)) throw Error("SearchResult should not be a child of a RenderableMatch");
    lIa(e, i.element);
  }
}
function mSk(e) {
  const t = e.get(Oc);
  VA(t)?.clearSearchResults();
}
function gSk(e) {
  const t = e.get(Oc);
  VA(t)?.cancelSearch();
}
function fSk(e) {
  const t = e.get(Oc);
  VA(t)?.triggerQueryChange({
    preserveFocus: !1
  });
}
function vSk(e) {
  const t = e.get(Oc),
    n = VA(t);
  if (n) {
    const i = n.getControl(),
      r = i.navigate();
    let s = r.first(),
      o = !1,
      a = !1;
    do s = r.next(); while ($me(s));
    if (xrn(s) || n.isTreeLayoutViewVisible) {
      for (; s = r.next();) if (!$me(s)) {
        if (rC(s)) {
          o = !0;
          break;
        }
        if (n.isTreeLayoutViewVisible && !a) {
          let l = s;
          if (QM(s)) {
            const h = i.getCompressedTreeNode(s)?.elements[0].element;
            l = h && !rC(h) && !$me(h) && !xFe(h) ? h : s;
          }
          const u = l.parent();
          $me(u) || xrn(u) || AZn(u) || xFe(u) || (a = !0);
        }
      }
    }
    if (o) {
      s = r.first();
      do uI(s) && i.collapse(s); while (s = r.next());
    } else if (a) {
      if (s = r.first(), s) do {
        let l = s;
        if (QM(s)) {
          const h = i.getCompressedTreeNode(s)?.elements[0].element;
          l = h && !rC(h) && !xFe(h) ? h : s;
        }
        const u = l.parent();
        (xrn(u) || AZn(u)) && (i.hasNode(s) ? i.collapse(s, !0) : i.collapseAll());
      } while (s = r.next());
    } else if ($me(r.first())) {
      s = r.first();
      do {
        if (!s) break;
        $me(i.getParentElement(s)) && i.collapse(s);
      } while (s = r.next());
    } else i.collapseAll();
    const c = i.getFocus()[0]?.parent();
    c && (QM(c) || uI(c)) && i.hasNode(c) && i.isCollapsed(c) && (i.domFocus(), i.focusFirst(), i.setSelection(i.getFocus()));
  }
}
I();
function _Sk(e) {
  if (!ySk(e)) return e;
  const t = e.getOriginalEditor();
  return t.hasTextFocus() ? t : e.getModifiedEditor();
}
function bSk(e, t, n) {
  return typeof t.query == "string" ? !1 : e.updateTextFromFindWidgetOrSelection({
    allowUnselectedWord: typeof t.replace != "string"
  }, n);
}
function ySk(e) {
  const t = e;
  return typeof t?.getOriginalEditor == "function" && typeof t.getModifiedEditor == "function";
}
Ye(class extends vt {
  constructor() {
    super({
      id: Ub.RestrictSearchToFolderId,
      title: De(9399, "Restrict Search to Folder"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.ResourceFolderFocusKey),
        primary: Me.Shift | Me.Alt | ve.KeyF
      },
      menu: [{
        id: Le.SearchContext,
        group: "search",
        order: 3,
        when: he.and(vc.ResourceFolderFocusKey)
      }]
    });
  }
  async run(t, n) {
    await uIa(t, !1, !0, void 0, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ExpandRecursivelyCommandId,
      title: k(9395, null),
      category: sC,
      menu: [{
        id: Le.SearchContext,
        when: he.and(vc.FolderFocusKey, vc.HasSearchResults),
        group: "search",
        order: 4
      }]
    });
  }
  async run(t) {
    return SSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ExcludeFolderFromSearchId,
      title: De(9400, "Exclude Folder from Search"),
      category: sC,
      menu: [{
        id: Le.SearchContext,
        group: "search",
        order: 4,
        when: he.and(vc.ResourceFolderFocusKey)
      }]
    });
  }
  async run(t, n) {
    await uIa(t, !1, !1, void 0, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.RevealInSideBarForSearchResults,
      title: De(9401, "Reveal in Explorer View"),
      category: sC,
      menu: [{
        id: Le.SearchContext,
        when: he.and(vc.FileFocusKey, vc.HasSearchResults),
        group: "search_3",
        order: 1
      }]
    });
  }
  async run(t, n) {
    const i = t.get(UC),
      r = t.get(tk),
      s = t.get(ei),
      o = VA(t.get(Oc));
    if (!o) return;
    let a;
    if (uI(n)) a = n;else {
      n = o.getControl().getFocus()[0];
      return;
    }
    i.openPaneComposite(lj, 0, !1).then(c => {
      if (!c) return;
      const l = c.getViewPaneContainer(),
        u = a.resource;
      if (u && s.isInsideWorkspace(u)) {
        const h = l.getExplorerView();
        h.setExpanded(!0), r.select(u, !0).then(() => h.focus(), Vr);
      }
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FindInFilesActionId,
      title: {
        ...De(9402, "Find in Files"),
        mnemonicTitle: k(9396, null)
      },
      metadata: {
        description: k(9397, null),
        args: [{
          name: k(9398, null),
          schema: {
            type: "object",
            properties: {
              query: {
                type: "string"
              },
              replace: {
                type: "string"
              },
              preserveCase: {
                type: "boolean"
              },
              triggerSearch: {
                type: "boolean"
              },
              filesToInclude: {
                type: "string"
              },
              filesToExclude: {
                type: "string"
              },
              isRegex: {
                type: "boolean"
              },
              isCaseSensitive: {
                type: "boolean"
              },
              matchWholeWord: {
                type: "boolean"
              },
              useExcludeSettingsAndIgnoreFiles: {
                type: "boolean"
              },
              onlyOpenEditors: {
                type: "boolean"
              },
              showIncludesExcludes: {
                type: "boolean"
              }
            }
          }
        }]
      },
      category: sC,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | Me.Shift | ve.KeyF
      },
      menu: [{
        id: Le.MenubarEditMenu,
        group: "4_find_global",
        order: 1
      }],
      f1: !0
    });
  }
  async run(t, n = {}) {
    zNm(t, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FindInFolderId,
      title: De(9403, "Find in Folder..."),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(iQ, lP),
        primary: Me.Shift | Me.Alt | ve.KeyF
      },
      menu: [{
        id: Le.ExplorerContext,
        group: "4_search",
        order: 10,
        when: he.and(lP)
      }]
    });
  }
  async run(t, n) {
    await uIa(t, !0, !0, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FindInWorkspaceId,
      title: De(9404, "Find in Workspace..."),
      category: sC,
      menu: [{
        id: Le.ExplorerContext,
        group: "4_search",
        order: 10,
        when: he.and(nQ, lP.toNegated())
      }]
    });
  }
  async run(t) {
    const i = t.get(qt).getValue().search.mode;
    if (i === "view") (await NMt(t.get(Oc), !0))?.searchInFolders();else return t.get(Wn).executeCommand(PZn, {
      location: i === "newEditor" ? "new" : "reuse",
      filesToInclude: ""
    });
  }
});
async function SSk(e) {
  const t = e.get(Oc),
    n = VA(t);
  if (n) {
    const i = n.getControl(),
      r = i.getFocus()[0];
    await lIa(i, r);
  }
}
async function uIa(e, t, n, i, r) {
  const s = e.get(Mi),
    o = e.get(Oc),
    a = e.get(ei),
    c = e.get(Wn),
    l = e.get(qt).getValue().search,
    u = l.mode;
  let h;
  if (t) h = LWe(i, e.get(fu), e.get(hn), e.get(ys), e.get(tk));else {
    const g = VA(o);
    if (!g) return;
    h = kSk(g.getControl(), r, l);
  }
  const p = s.resolveAll(h.map(g => ({
    resource: g
  }))).then(g => {
    const f = [];
    return g.forEach(v => {
      v.success && v.stat && f.push(v.stat.isDirectory ? v.stat.resource : fl(v.stat.resource));
    }), $k_(f, a);
  });
  if (u === "view") {
    const g = await NMt(o, !0);
    h && h.length && g && (n ? g.searchInFolders(await p) : g.searchOutsideOfFolders(await p));
    return;
  } else return n ? c.executeCommand(PZn, {
    filesToInclude: (await p).join(", "),
    showIncludesExcludes: !0,
    location: u === "newEditor" ? "new" : "reuse"
  }) : c.executeCommand(PZn, {
    filesToExclude: (await p).join(", "),
    showIncludesExcludes: !0,
    location: u === "newEditor" ? "new" : "reuse"
  });
}
function kSk(e, t, n) {
  return tIa(e, t, n).map(i => rC(i) ? null : i.resource).filter(i => i !== null);
}
var qNm = "glass.openWorkspaceSearch";
async function zNm(e, t = {}) {
  if (xi.getCommand(qNm)) return e.get(Wn).executeCommand(qNm, t);
  const n = e.get(qt).getValue().search,
    i = e.get(Oc),
    r = e.get(Wn),
    s = _Sk(e.get(hn).activeTextEditorControl),
    o = {};
  if (Object.keys(t).length !== 0) {
    const c = e.get(_z),
      l = e.get(h0),
      u = e.get(ei),
      h = l.getLastActiveWorkspaceRoot(),
      p = h?.scheme === ft.file || h?.scheme === ft.vscodeRemote ? h : void 0,
      g = p ? u.getWorkspaceFolder(p) ?? void 0 : void 0;
    for (const f of Object.entries(t)) {
      const v = f[0],
        b = f[1];
      b !== void 0 && (o[v] = typeof b == "string" ? await c.resolveAsync(g, b) : b);
    }
  }
  const a = n.mode;
  if (a === "view") NMt(i, !0).then(c => {
    if (c) {
      c.searchAndReplaceWidget.toggleReplace(typeof o.replace == "string");
      const u = bSk(c, o, s);
      c.setSearchParameters(o), typeof o.showIncludesExcludes == "boolean" && c.toggleQueryDetails(!1, o.showIncludesExcludes), c.searchAndReplaceWidget.focus(void 0, u, u);
    }
  });else {
    const c = l => ({
      location: a === "newEditor" ? "new" : "reuse",
      query: l.query,
      filesToInclude: l.filesToInclude,
      filesToExclude: l.filesToExclude,
      matchWholeWord: l.matchWholeWord,
      isCaseSensitive: l.isCaseSensitive,
      isRegexp: l.isRegex,
      useExcludeSettingsAndIgnoreFiles: l.useExcludeSettingsAndIgnoreFiles,
      onlyOpenEditors: l.onlyOpenEditors,
      showIncludesExcludes: !!(l.filesToExclude || l.filesToExclude || !l.useExcludeSettingsAndIgnoreFiles)
    });
    r.executeCommand(PZn, c(o));
  }
}
I(), qn(), ut(), wi(), Sn(), Op(), $i(), dn(), Ir(), ni(), Hr(), a8e(), Hp(), Jt();
var NZn;