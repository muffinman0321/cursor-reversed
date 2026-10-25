var UZn = "%",
  NSk = {
    _reason: "quickAccessSearch",
    disregardIgnoreFiles: !1,
    disregardExcludeSettings: !1,
    onlyOpenEditors: !1,
    expandPatterns: !0
  },
  yIa = 30,
  OSk = 10,
  FSk = 75,
  SIa = class extends Ote {
    constructor(e, t, n, i, r, s) {
      super(UZn, {
        canAcceptInBackground: !0,
        shouldSkipTrimPickFilter: !0
      }), this._instantiationService = e, this._contextService = t, this._editorService = n, this._labelService = i, this._viewsService = r, this._configurationService = s, this.currentAsyncSearch = Promise.resolve({
        results: [],
        messages: []
      }), this.queryBuilder = this._instantiationService.createInstance(rz), this.searchModel = this._register(this._instantiationService.createInstance(Orn)), this.editorViewState = this._register(this._instantiationService.createInstance(Izt)), this.searchModel.location = Ern.QUICK_ACCESS, this.editorSequencer = new see();
    }
    _getTextQueryBuilderOptions(e) {
      return {
        ...NSk,
        extraFileResources: this._instantiationService.invokeFunction(Qtr),
        maxResults: this.configuration.maxResults ?? void 0,
        isSmartCase: this.configuration.smartCase,
        previewOptions: {
          matchLines: 1,
          charsPerLine: e
        }
      };
    }
    dispose() {
      this.searchModel.dispose(), super.dispose();
    }
    provide(e, t, n) {
      const i = new We();
      UZn.length < e.value.length && (e.valueSelection = [UZn.length, e.value.length]), e.buttons = [{
        location: ovt.Inline,
        iconClass: Ft.asClassName(Oe.goToSearch),
        tooltip: k(9372, null)
      }], this.editorViewState.reset(), i.add(e.onDidTriggerButton(async () => {
        this.searchModel.searchResult.count() > 0 ? await this.moveToSearchViewlet(void 0) : this._viewsService.openView(Yte, !0), e.hide();
      }));
      const r = () => {
        const [s] = e.activeItems;
        if (s?.match) {
          this.editorViewState.set();
          const o = s.match;
          this.editorSequencer.queue(async () => {
            await this.editorViewState.openTransientEditor({
              resource: o.parent().resource,
              options: {
                preserveFocus: !0,
                revealIfOpened: !0,
                ignoreError: !0,
                selection: o.range()
              }
            });
          });
        }
      };
      return i.add(It.debounce(e.onDidChangeActive, (s, o) => o, FSk, !0)(r)), i.add(It.once(e.onWillHide)(({
        reason: s
      }) => {
        s === b6e.Gesture && this.editorViewState.restore();
      })), i.add(It.once(e.onDidHide)(({
        reason: s
      }) => {
        this.searchModel.searchResult.toggleHighlights(!1);
      })), i.add(super.provide(e, t, n)), i.add(e.onDidAccept(() => this.searchModel.searchResult.toggleHighlights(!1))), i;
    }
    get configuration() {
      const e = this._configurationService.getValue().workbench?.editor,
        t = this._configurationService.getValue().search;
      return {
        openEditorPinned: !e?.enablePreviewFromQuickOpen || !e?.enablePreview,
        preserveInput: t.quickAccess.preserveInput,
        maxResults: t.maxResults,
        smartCase: t.smartCase,
        sortOrder: t.sortOrder
      };
    }
    get defaultFilterValue() {
      if (this.configuration.preserveInput) return oqt.LAST;
    }
    doSearch(e, t) {
      if (e === "") return;
      const n = this._contextService.getWorkspace().folders,
        i = {
          pattern: e
        };
      this.searchModel.searchResult.toggleHighlights(!1);
      const r = i.isRegExp ? 1e4 : 1e3,
        s = this.queryBuilder.text(i, n.map(c => c.uri), this._getTextQueryBuilderOptions(r)),
        o = this.searchModel.search(s, void 0, t),
        a = async () => {
          this.currentAsyncSearch = o.asyncResults, await o.asyncResults;
          const c = new UO(o.syncResults.map(l => l.resource));
          return this.searchModel.searchResult.matches().filter(l => !c.has(l.resource));
        };
      return {
        syncResults: this.searchModel.searchResult.matches(),
        asyncResults: a()
      };
    }
    async moveToSearchViewlet(e) {
      this._viewsService.openView(Yte, !1);
      const t = this._viewsService.getActiveViewWithId(Yte);
      await t.replaceSearchModel(this.searchModel, this.currentAsyncSearch), this.searchModel = this._instantiationService.createInstance(Orn), this.searchModel.location = Ern.QUICK_ACCESS;
      const n = t?.getControl();
      e ? (n.setFocus([e], Rve()), n.setSelection([e], Rve()), n.reveal(e)) : t.searchAndReplaceWidget.focus();
    }
    _getPicksFromMatches(e, t, n) {
      e = e.sort((s, o) => {
        if (n) {
          if (n === s.resource) return -1;
          if (n === o.resource) return 1;
        }
        return SNm(s, o, this.configuration.sortOrder);
      });
      const i = e.length > t ? e.slice(0, t) : e,
        r = [];
      for (let s = 0; s < e.length; s++) {
        if (s === t) {
          r.push({
            type: "separator"
          }), r.push({
            label: k(9373, null),
            iconClass: Ft.asClassName(uxr),
            accept: async () => {
              await this.moveToSearchViewlet(e[t]);
            }
          });
          break;
        }
        const o = i[s],
          a = _D(o.resource),
          c = this._labelService.getUriLabel(fl(o.resource), {
            relative: !0
          });
        r.push({
          label: a,
          type: "separator",
          description: c,
          buttons: [{
            iconClass: Ft.asClassName(Xyk),
            tooltip: k(9374, null)
          }],
          trigger: async () => (await this.handleAccept(o, {}), cH.CLOSE_PICKER)
        });
        const l = o.matches() ?? [];
        for (let u = 0; u < l.length; u++) {
          const h = l[u];
          if (u === OSk) {
            r.push({
              label: k(9375, null),
              iconClass: Ft.asClassName(uxr),
              accept: async () => {
                await this.moveToSearchViewlet(h);
              }
            });
            break;
          }
          const p = h.preview(),
            g = (p.before + p.inside + p.after).trim().substring(0, 999),
            f = [{
              start: p.before.length,
              end: p.before.length + p.inside.length
            }];
          r.push({
            label: `${g}`,
            highlights: {
              label: f
            },
            buttons: [{
              iconClass: Ft.asClassName(Uyk),
              tooltip: k(9376, null)
            }],
            ariaLabel: `Match at location ${h.range().startLineNumber}:${h.range().startColumn} - ${g}`,
            accept: async (v, b) => {
              await this.handleAccept(o, {
                keyMods: v,
                selection: $Nm(h, this.searchModel),
                preserveFocus: b.inBackground,
                forcePinned: b.inBackground
              });
            },
            trigger: async () => (await this.moveToSearchViewlet(h), cH.CLOSE_PICKER),
            match: h
          });
        }
      }
      return r;
    }
    async handleAccept(e, t) {
      const n = {
          preserveFocus: t.preserveFocus,
          pinned: t.keyMods?.ctrlCmd || t.forcePinned || this.configuration.openEditorPinned,
          selection: t.selection
        },
        i = t.keyMods?.alt || this.configuration.openEditorPinned && t.keyMods?.ctrlCmd || t.forceOpenSideBySide ? cb : f1;
      await this._editorService.openEditor({
        resource: e.resource,
        options: n
      }, i);
    }
    _getPicks(e, t, n) {
      const i = this.searchModel;
      if (e === "") return this.searchModel.searchResult.clear(), [{
        label: k(9377, null)
      }];
      const r = t.add(new So());
      t.add(n.onCancellationRequested(() => {
        i.location === Ern.QUICK_ACCESS && r.cancel();
      }));
      const s = this.doSearch(e, r.token);
      if (!s) return null;
      const o = s.syncResults,
        a = this._getPicksFromMatches(o, yIa, this._editorService.activeEditor?.resource);
      return a.length > 0 && this.searchModel.searchResult.toggleHighlights(!0), o.length >= yIa ? a : {
        picks: a,
        additionalPicks: s.asyncResults.then(c => c.length + a.length === 0 ? [{
          label: k(9378, null)
        }] : this._getPicksFromMatches(c, yIa - o.length)).then(c => (c.length > 0 && this.searchModel.searchResult.toggleHighlights(!0), c))
      };
    }
  };
SIa = re([C(0, wt), C(1, ei), C(2, hn), C(3, pc), C(4, Oc), C(5, qt)], SIa), $i(), Sn(), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.QuickTextSearchActionId,
      title: De(9429, "Quick Search"),
      category: sC,
      f1: !0
    });
  }
  async run(t, n) {
    const i = t.get(Vs),
      r = BSk(t) ?? "";
    i.quickAccess.show(UZn + r, {
      preserveValue: !!r
    });
  }
});
function BSk(e) {
  const t = e.get(hn),
    n = e.get(qt),
    i = t.activeTextEditorControl;
  return !i || !i.hasTextFocus() || !n.getValue("editor.find.seedSearchStringFromSelection") ? null : HNm(!1, i);
}
un(sIa, lie, 1), oSk(), aSk(), Nyk(), Byk(), rSk();
var t2m = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: etr,
    title: De(9388, "Search"),
    ctorDescriptor: new uc(s7, [etr, {
      mergeViewWithContainerWhenSingleView: !0
    }]),
    hideIfEmpty: !0,
    icon: yNm,
    order: 1
  }, 0, {
    doNotRegisterOpenCommand: !0
  }),
  USk = {
    id: Yte,
    containerIcon: yNm,
    name: De(9389, "Search"),
    ctorDescriptor: new uc(LZn),
    canToggleVisibility: !1,
    canMoveView: !0,
    openCommandActionDescriptor: {
      id: t2m.id,
      mnemonicTitle: k(9381, null),
      keybindings: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyF,
        when: he.regex("neverMatch", /doesNotMatch/)
      },
      order: 1
    }
  };
yn.as(Am.ViewsRegistry).registerViews([USk], t2m);
var kIa = yn.as(aH.Quickaccess);
kIa.registerQuickAccessProvider({
  ctor: JE,
  prefix: JE.PREFIX,
  placeholder: k(9382, null, GEa.PREFIX, nae.PREFIX),
  contextKey: vAo,
  helpEntries: [{
    description: k(9383, null),
    commandId: "workbench.action.quickOpen",
    commandCenterOrder: 10
  }]
}), kIa.registerQuickAccessProvider({
  ctor: tpe,
  prefix: tpe.PREFIX,
  placeholder: k(9384, null),
  contextKey: "inWorkspaceSymbolsPicker",
  helpEntries: [{
    description: k(9385, null),
    commandId: Ub.ShowAllSymbolsActionId
  }]
}), kIa.registerQuickAccessProvider({
  ctor: SIa,
  prefix: UZn,
  contextKey: "inTextSearchPicker",
  placeholder: k(9386, null),
  helpEntries: [{
    description: k(9387, null),
    commandId: Ub.QuickTextSearchActionId,
    commandCenterOrder: 25
  }]
}), I(), Mn(), un(jEa, bIa, 1), I(), Hr(), Ui(), Qt(), a8e(), ut(), ni(), wi(), dn(), wm(), nt(), pr(), W0(), ms(), Nc(), Id(), Op(), I(), Jt(), jg(), gS(), gn(), Hr(), we(), Ir(), ya(), rr(), vf(), Gl(), L_(), hHi(), ut(), wi(), Sn(), dn(), ka(), nt(), XC(), xu(), bp(), Vn(), oc(), us(), Ar(), di(), Xte(), Cit(), I(), br(), rr(), ut(), Dg();
var n2m = `
`,
  wIa = e => t => new _t(t.startLineNumber + e, t.startColumn, t.endLineNumber + e, t.endColumn),
  $Sk = (e, t) => {
    const n = s => `${e.range().startLineNumber + s}`,
      i = e.fullPreviewLines(),
      r = [];
    return i.forEach((s, o) => {
      const a = n(o),
        l = `  ${" ".repeat(t - a.length)}${a}: `,
        u = l.length,
        h = l + (s.split(/\r?\n?$/, 1)[0] || ""),
        p = ({
          start: b,
          end: y
        }) => new _t(1, (b ?? 1) + u, 1, (y ?? s.length + 1) + u),
        g = e.rangeInPreview(),
        f = g.startLineNumber === g.endLineNumber;
      let v;
      f ? v = p({
        start: g.startColumn,
        end: g.endColumn
      }) : o === 0 ? v = p({
        start: g.startColumn
      }) : o === i.length - 1 ? v = p({
        end: g.endColumn
      }) : v = p({}), r.push({
        lineNumber: a,
        line: h,
        ranges: [v]
      });
    }), r;
  };
function HSk(e, t) {
  const n = e.textMatches().length > 0 ? i2m(e.resource, e.textMatches().sort(AFe), e.context, t) : void 0,
    i = RZn(e) ? e.cellMatches().sort((r, s) => r.cellIndex - s.cellIndex).sort().filter(r => r.contentMatches.length > 0).map((r, s) => WSk(r, t, s === 0)) : [];
  return [n, ...i].filter(r => !!r);
}
function i2m(e, t, n, i, r = !0) {
  const s = t[t.length - 1].range().endLineNumber.toString().length,
    o = r ? [`${i(e)}:`] : [],
    a = [],
    c = {},
    l = [];
  n.forEach((p, g) => l.push({
    line: p,
    lineNumber: g
  })), l.sort((p, g) => p.lineNumber - g.lineNumber);
  let u;
  const h = new Set();
  for (t.forEach(p => {
    $Sk(p, s).forEach(g => {
      if (!h.has(g.lineNumber)) {
        for (; l.length && l[0].lineNumber < +g.lineNumber;) {
          const {
            line: f,
            lineNumber: v
          } = l.shift();
          u !== void 0 && v !== u + 1 && o.push(""), o.push(`  ${" ".repeat(s - `${v}`.length)}${v}  ${f}`), u = v;
        }
        c[g.lineNumber] = o.length, h.add(g.lineNumber), o.push(g.line), u = +g.lineNumber;
      }
      a.push(...g.ranges.map(wIa(c[g.lineNumber])));
    });
  }); l.length;) {
    const {
      line: p,
      lineNumber: g
    } = l.shift();
    o.push(`  ${g}  ${p}`);
  }
  return {
    text: o,
    matchRanges: a
  };
}
function WSk(e, t, n) {
  return i2m(e.cell?.uri ?? e.parent.resource, e.contentMatches.sort(AFe), e.context, t, n);
}
var GSk = (e, t, n, i) => ({
    query: e.contentPattern.pattern,
    isRegexp: !!e.contentPattern.isRegExp,
    isCaseSensitive: !!e.contentPattern.isCaseSensitive,
    matchWholeWord: !!e.contentPattern.isWordMatch,
    filesToExclude: n,
    filesToInclude: t,
    showIncludesExcludes: !!(t || n || e?.userDisabledExcludesAndIgnoreFiles),
    useExcludeSettingsAndIgnoreFiles: e?.userDisabledExcludesAndIgnoreFiles === void 0 ? !0 : !e.userDisabledExcludesAndIgnoreFiles,
    contextLines: i,
    onlyOpenEditors: !!e.onlyOpenEditors,
    notebookSearchConfig: {
      includeMarkupInput: !!e.contentPattern.notebookInfo?.isInNotebookMarkdownInput,
      includeMarkupPreview: !!e.contentPattern.notebookInfo?.isInNotebookMarkdownPreview,
      includeCodeInput: !!e.contentPattern.notebookInfo?.isInNotebookCellInput,
      includeOutput: !!e.contentPattern.notebookInfo?.isInNotebookCellOutput
    }
  }),
  jSk = e => (i => i.filter(r => r !== !1 && r !== null && r !== void 0))([`# Query: ${(i => i.replace(/\\/g, "\\\\").replace(/\n/g, "\\n"))(e.query ?? "")}`, (e.isCaseSensitive || e.matchWholeWord || e.isRegexp || e.useExcludeSettingsAndIgnoreFiles === !1) && `# Flags: ${id([e.isCaseSensitive && "CaseSensitive", e.matchWholeWord && "WordMatch", e.isRegexp && "RegExp", e.onlyOpenEditors && "OpenEditors", e.useExcludeSettingsAndIgnoreFiles === !1 && "IgnoreExcludeSettings"]).join(" ")}`, e.filesToInclude ? `# Including: ${e.filesToInclude}` : void 0, e.filesToExclude ? `# Excluding: ${e.filesToExclude}` : void 0, e.contextLines ? `# ContextLines: ${e.contextLines}` : void 0, ""]).join(n2m),
  r2m = () => ({
    query: "",
    filesToInclude: "",
    filesToExclude: "",
    isRegexp: !1,
    isCaseSensitive: !1,
    useExcludeSettingsAndIgnoreFiles: !0,
    matchWholeWord: !1,
    contextLines: 0,
    showIncludesExcludes: !1,
    onlyOpenEditors: !1,
    notebookSearchConfig: {
      includeMarkupInput: !0,
      includeMarkupPreview: !1,
      includeCodeInput: !0,
      includeOutput: !0
    }
  }),
  VSk = e => {
    const t = r2m(),
      n = r => {
        let s = "";
        for (let o = 0; o < r.length; o++) if (r[o] === "\\") {
          o++;
          const a = r[o];
          if (a === "n") s += `
`;else if (a === "\\") s += "\\";else throw Error(k(9650, null));
        } else s += r[o];
        return s;
      },
      i = /^# ([^:]*): (.*)$/;
    for (const r of e) {
      const s = i.exec(r);
      if (!s) continue;
      const [, o, a] = s;
      switch (o) {
        case "Query":
          t.query = n(a);
          break;
        case "Including":
          t.filesToInclude = a;
          break;
        case "Excluding":
          t.filesToExclude = a;
          break;
        case "ContextLines":
          t.contextLines = +a;
          break;
        case "Flags":
          t.isRegexp = a.indexOf("RegExp") !== -1, t.isCaseSensitive = a.indexOf("CaseSensitive") !== -1, t.useExcludeSettingsAndIgnoreFiles = a.indexOf("IgnoreExcludeSettings") === -1, t.matchWholeWord = a.indexOf("WordMatch") !== -1, t.onlyOpenEditors = a.indexOf("OpenEditors") !== -1;
      }
    }
    return t.showIncludesExcludes = !!(t.filesToInclude || t.filesToExclude || !t.useExcludeSettingsAndIgnoreFiles), t;
  },
  s2m = (e, t, n, i, r, s, o) => {
    if (!e.query) throw Error("Internal Error: Expected query, got null");
    const a = GSk(e.query, t, n, i),
      c = e.fileCount() > 1 ? k(9651, null, e.fileCount()) : k(9652, null),
      l = e.count() > 1 ? k(9653, null, e.count()) : k(9654, null),
      u = [e.count() ? `${l} - ${c}` : k(9655, null)];
    o && u.push(k(9656, null)), u.push("");
    const h = (g, f) => AFe(g, f, s),
      p = qSk(e.folderMatches().sort(h).map(g => g.allDownstreamFileMatches().sort(h).flatMap(f => HSk(f, r))).flat());
    return {
      matchRanges: p.matchRanges.map(wIa(u.length)),
      text: u.concat(p.text).join(n2m),
      config: a
    };
  },
  qSk = e => {
    const t = [],
      n = [];
    return e.forEach(i => {
      i.matchRanges.map(wIa(t.length)).forEach(r => n.push(r)), i.text.forEach(r => t.push(r)), t.push("");
    }), {
      text: t,
      matchRanges: n
    };
  },
  o2m = async (e, t) => {
    const i = (await e.get(tm).read(t)).value;
    return a2m(i);
  },
  a2m = e => {
    const t = [],
      n = [];
    let i = !0;
    for (const r of e.split(/\r?\n/g)) i ? (t.push(r), r === "" && (i = !1)) : n.push(r);
    return {
      config: VSk(t),
      text: n.join(`
`)
    };
  };
Gc(), $i(), Wi(), lo(), tr(), Cc(), rf(), Xn(), Ff(), yu();