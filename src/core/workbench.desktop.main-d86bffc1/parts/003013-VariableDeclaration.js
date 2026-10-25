var WZn = async (e, t = {}, n = !1) => {
    const i = e.get(hn),
      r = e.get(ys),
      s = e.get(jh),
      o = e.get(wt),
      a = e.get(qt),
      c = e.get(_z),
      l = e.get(ei),
      h = e.get(h0).getLastActiveWorkspaceRoot(ft.file),
      p = h ? l.getWorkspaceFolder(h) ?? void 0 : void 0,
      g = i.activeTextEditorControl;
    let f,
      v = "";
    if (g) {
      XP(g) ? g.getOriginalEditor().hasTextFocus() ? f = g.getOriginalEditor() : f = g.getModifiedEditor() : f = g;
      const A = f?.getSelection();
      if (v = (A && f?.getModel()?.getValueInRange(A)) ?? "", A?.isEmpty() && a.getValue("search").seedWithNearestWord) {
        const M = f.getModel()?.getWordAtPosition(A.getStartPosition());
        M && (v = M.word);
      }
    } else i.activeEditor instanceof iO && (v = i.activeEditorPane.getSelected());
    const y = {
      query: t.location === "new" || a.getValue("editor").find.seedSearchStringFromSelection ? v : void 0
    };
    for (const A of Object.entries(t)) {
      const M = A[0],
        D = A[1];
      D !== void 0 && (y[M] = typeof D == "string" ? await c.resolveAsync(p, D) : D);
    }
    const w = i.getEditors(0).find(A => A.editor.typeId === iO.ID);
    let E;
    if (w && y.location === "reuse") {
      const A = r.getGroup(w.groupId);
      if (!A) throw new Error("Invalid group id for search editor");
      const M = w.editor;
      E = await A.openEditor(M), v ? E.setQuery(v) : E.selectQuery(), E.setSearchConfig(y);
    } else {
      const A = o.invokeFunction(MFe, {
        config: y,
        resultsContents: "",
        from: "rawData"
      });
      E = await i.openEditor(A, {
        pinned: !0
      }, n ? cb : f1);
    }
    const x = a.getValue("search").searchOnType;
    (y.triggerSearch === !0 || y.triggerSearch !== !1 && x && y.query) && E.triggerSearch({
      focusResults: y.focusResults
    }), y.focusResults || E.focusSearchInput();
  },
  skk = async (e, t, n, i, r) => {
    if (!t.query) {
      console.error("Expected searchResult.query to be defined. Got", t);
      return;
    }
    const s = e.get(hn),
      o = e.get(jh),
      a = e.get(wt),
      c = e.get(pc),
      l = e.get(qt),
      u = l.getValue("search").sortOrder,
      h = b => c.getUriLabel(b, {
        relative: !0
      }),
      {
        text: p,
        matchRanges: g,
        config: f
      } = s2m(t, n, i, 0, h, u);
    f.onlyOpenEditors = r;
    const v = l.getValue("search").searchEditor.defaultNumberOfContextLines;
    if (t.isDirty || v === 0 || v === null) {
      const b = a.invokeFunction(MFe, {
        resultsContents: p,
        config: f,
        from: "rawData"
      });
      await s.openEditor(b, {
        pinned: !0
      }), b.setMatchRanges(g);
    } else {
      const b = a.invokeFunction(MFe, {
        from: "rawData",
        resultsContents: "",
        config: {
          ...f,
          contextLines: v
        }
      });
      (await s.openEditor(b, {
        pinned: !0
      })).triggerSearch();
    }
  };
$i(), pT(), qx(), we(), Jt();
var okk = "search.action.openInEditor",
  akk = "search.action.openNewEditorToSide",
  ckk = "search.action.focusQueryEditorWidget",
  lkk = "search.action.focusFilesToInclude",
  ukk = "search.action.focusFilesToExclude",
  dkk = "toggleSearchEditorCaseSensitive",
  hkk = "toggleSearchEditorWholeWord",
  pkk = "toggleSearchEditorRegex",
  mkk = "increaseSearchEditorContextLines",
  gkk = "decreaseSearchEditorContextLines",
  fkk = "rerunSearchEditorSearch",
  vkk = "cleanSearchEditorState",
  _kk = "selectAllSearchEditorMatches";
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Hme, Hme.ID, k(9617, null)), [new uc(iO)]);
var GZn = class {
  constructor(e, t) {
    e.registerEditor("*" + HZn, {
      id: iO.ID,
      label: k(9618, null),
      detail: yS.providerDisplayName,
      priority: _b.default
    }, {
      singlePerResource: !0,
      canSupportResource: n => o1(n) === HZn
    }, {
      createEditorInput: ({
        resource: n
      }) => ({
        editor: t.invokeFunction(MFe, {
          from: "existingFile",
          fileUri: n
        })
      })
    });
  }
};
GZn.ID = "workbench.contrib.searchEditor", GZn = re([C(0, Vx), C(1, wt)], GZn), ls(GZn.ID, GZn, ds.BlockStartup);
var bkk = class {
  canSerialize(e) {
    return !!e.tryReadConfigSync();
  }
  serialize(e) {
    if (!this.canSerialize(e)) return;
    if (e.isDisposed()) return JSON.stringify({
      modelUri: void 0,
      dirty: !1,
      config: e.tryReadConfigSync(),
      name: e.getName(),
      matchRanges: [],
      backingUri: e.backingUri?.toString()
    });
    let t;
    (e.modelUri.path || e.modelUri.fragment && e.isDirty()) && (t = e.modelUri.toString());
    const n = e.tryReadConfigSync(),
      i = e.isDirty(),
      r = i ? e.getMatchRanges() : [],
      s = e.backingUri;
    return JSON.stringify({
      modelUri: t,
      dirty: i,
      config: n,
      name: e.getName(),
      matchRanges: r,
      backingUri: s?.toString()
    });
  }
  deserialize(e, t) {
    const {
      modelUri: n,
      dirty: i,
      config: r,
      matchRanges: s,
      backingUri: o
    } = JSON.parse(t);
    if (r && r.query !== void 0) if (n) {
      const a = e.invokeFunction(MFe, {
        from: "model",
        modelUri: Ae.parse(n),
        config: r,
        backupOf: o ? Ae.parse(o) : void 0
      });
      return a.setDirty(i), a.setMatchRanges(s), a;
    } else return o ? e.invokeFunction(MFe, {
      from: "existingFile",
      fileUri: Ae.parse(o)
    }) : e.invokeFunction(MFe, {
      from: "rawData",
      resultsContents: "",
      config: r
    });
  }
};
yn.as(Bh.EditorFactory).registerEditorSerializer(iO.ID, bkk), xi.registerCommand(vkk, e => {
  const t = e.get(hn).activeEditorPane;
  t instanceof Hme && t.cleanState();
}), xi.registerCommand(xNm, e => {
  const t = e.get(hn).activeEditorPane;
  t instanceof Hme && t.focusNextInput();
}), xi.registerCommand(ANm, e => {
  const t = e.get(hn).activeEditorPane;
  t instanceof Hme && t.focusPrevInput();
}), xi.registerCommand(RNm, e => {
  const t = e.get(hn).activeEditorPane;
  if (t instanceof Hme) return t.focusNextResult();
}), xi.registerCommand(MNm, e => {
  const t = e.get(hn).activeEditorPane;
  if (t instanceof Hme) return t.focusPreviousResult();
}), xi.registerCommand(DNm, (e, t) => {
  const n = e.get(hn).activeEditorPane;
  n instanceof Hme && n.toggleQueryDetails(t);
});
var cK = De(9620, "Search Editor"),
  CIa = (e = {}) => {
    const t = {},
      n = {
        includes: "filesToInclude",
        excludes: "filesToExclude",
        wholeWord: "matchWholeWord",
        caseSensitive: "isCaseSensitive",
        regexp: "isRegexp",
        useIgnores: "useExcludeSettingsAndIgnoreFiles"
      };
    return Object.entries(e).forEach(([i, r]) => {
      t[n[i] ?? i] = r;
    }), t;
  },
  TIa = {
    description: "Open a new search editor. Arguments passed can include variables like ${relativeFileDirname}.",
    args: [{
      name: "Open new Search Editor args",
      schema: {
        properties: {
          query: {
            type: "string"
          },
          filesToInclude: {
            type: "string"
          },
          filesToExclude: {
            type: "string"
          },
          contextLines: {
            type: "number"
          },
          matchWholeWord: {
            type: "boolean"
          },
          isCaseSensitive: {
            type: "boolean"
          },
          isRegexp: {
            type: "boolean"
          },
          useExcludeSettingsAndIgnoreFiles: {
            type: "boolean"
          },
          showIncludesExcludes: {
            type: "boolean"
          },
          triggerSearch: {
            type: "boolean"
          },
          focusResults: {
            type: "boolean"
          },
          onlyOpenEditors: {
            type: "boolean"
          }
        }
      }
    }]
  };
Ye(class extends vt {
  constructor() {
    super({
      id: "search.searchEditor.action.deleteFileResults",
      title: De(9621, "Delete File Results"),
      keybinding: {
        weight: 100,
        primary: Me.CtrlCmd | Me.Shift | ve.Backspace
      },
      precondition: S7,
      category: cK,
      f1: !0
    });
  }
  async run(e) {
    e.get(Tn).getContext(mS()).getValue(S7.serialize()) && e.get(hn).activeEditorPane.deleteResultBlock();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: nSk,
      title: De(9622, "New Search Editor"),
      category: cK,
      f1: !0,
      metadata: TIa
    });
  }
  async run(e, t) {
    await e.get(wt).invokeFunction(WZn, CIa({
      location: "new",
      ...t
    }));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: PZn,
      title: De(9623, "Open Search Editor"),
      category: cK,
      f1: !0,
      metadata: TIa
    });
  }
  async run(e, t) {
    await e.get(wt).invokeFunction(WZn, CIa({
      location: "reuse",
      ...t
    }));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: akk,
      title: De(9624, "Open New Search Editor to the Side"),
      category: cK,
      f1: !0,
      metadata: TIa
    });
  }
  async run(e, t) {
    await e.get(wt).invokeFunction(WZn, CIa(t), !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: okk,
      title: De(9625, "Open Results in Editor"),
      category: cK,
      f1: !0,
      keybinding: {
        primary: Me.Alt | ve.Enter,
        when: he.and(vc.HasSearchResults, vc.SearchViewFocusedKey),
        weight: 200,
        mac: {
          primary: Me.CtrlCmd | ve.Enter
        }
      }
    });
  }
  async run(e) {
    const t = e.get(Oc),
      n = e.get(wt),
      i = VA(t);
    i && (await n.invokeFunction(skk, i.searchResult, i.searchIncludePattern.getValue(), i.searchExcludePattern.getValue(), i.searchIncludePattern.onlySearchInOpenEditors()));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: fkk,
      title: De(9626, "Search Again"),
      category: cK,
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyR,
        when: S7,
        weight: 100
      },
      icon: bNm,
      menu: [{
        id: Le.EditorTitle,
        group: "navigation",
        when: Uv.isEqualTo(rIa)
      }, {
        id: Le.CommandPalette,
        when: Uv.isEqualTo(rIa)
      }]
    });
  }
  async run(e) {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.triggerSearch({
      resetCursor: !1
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: ckk,
      title: De(9627, "Focus Search Editor Input"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: {
        primary: ve.Escape,
        weight: 100
      }
    });
  }
  async run(e) {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.focusSearchInput();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: lkk,
      title: De(9628, "Focus Search Editor Files to Include"),
      category: cK,
      f1: !0,
      precondition: S7
    });
  }
  async run(e) {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.focusFilesToIncludeInput();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: ukk,
      title: De(9629, "Focus Search Editor Files to Exclude"),
      category: cK,
      f1: !0,
      precondition: S7
    });
  }
  async run(e) {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.focusFilesToExcludeInput();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: dkk,
      title: De(9630, "Toggle Match Case"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: Object.assign({
        weight: 200,
        when: vc.SearchInputBoxFocusedKey
      }, Jkt)
    });
  }
  run(e) {
    JSk(e);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: hkk,
      title: De(9631, "Toggle Match Whole Word"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: Object.assign({
        weight: 200,
        when: vc.SearchInputBoxFocusedKey
      }, ewt)
    });
  }
  run(e) {
    ekk(e);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: pkk,
      title: De(9632, "Toggle Use Regular Expression"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: Object.assign({
        weight: 200,
        when: vc.SearchInputBoxFocusedKey
      }, twt)
    });
  }
  run(e) {
    tkk(e);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: INm,
      title: De(9633, "Toggle Context Lines"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: {
        weight: 200,
        primary: Me.Alt | ve.KeyL,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyL
        }
      }
    });
  }
  run(e) {
    nkk(e);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: mkk,
      title: De(9634, "Increase Context Lines"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: {
        weight: 200,
        primary: Me.Alt | ve.Equal
      }
    });
  }
  run(e) {
    u2m(e, !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: gkk,
      title: De(9635, "Decrease Context Lines"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: {
        weight: 200,
        primary: Me.Alt | ve.Minus
      }
    });
  }
  run(e) {
    u2m(e, !1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: _kk,
      title: De(9636, "Select All Matches"),
      category: cK,
      f1: !0,
      precondition: S7,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | Me.Shift | ve.KeyL
      }
    });
  }
  run(e) {
    ikk(e);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "search.action.openNewEditorFromView",
      title: k(9619, null),
      category: cK,
      icon: Yyk,
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        order: 2,
        when: he.equals("view", Yte)
      }]
    });
  }
  run(t, ...n) {
    return rkk(t);
  }
});
var jZn = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = e, this._register(t.registerHandler(this));
  }
  handles(e) {
    return e.resource.scheme === iIa;
  }
  isOpen(e, t) {
    return this.handles(e) ? t instanceof iO && xc(e.resource, t.modelUri) : !1;
  }
  createEditor(e) {
    const t = this.instantiationService.invokeFunction(MFe, {
      from: "model",
      modelUri: e.resource
    });
    return t.setDirty(!0), t;
  }
};
jZn.ID = "workbench.contrib.searchEditorWorkingCopyEditorHandler", jZn = re([C(0, wt), C(1, ome)], jZn), ls(jZn.ID, jZn, ds.BlockRestore), I(), ut(), _h(), pr(), Ux(), ms(), I(), mA(), UY(), Ct(), we(), Sn(), DI();
var ykk = 14,
  Skk = 12,
  EIa = class {
    constructor(e, t) {
      this.configurationService = e, this.layoutService = t, this.disposables = new We(), It.filter(e.onDidChangeConfiguration, s => s.affectsConfiguration("workbench.sash.size"))(this.onDidChangeSize, this, this.disposables), this.onDidChangeSize(), It.filter(e.onDidChangeConfiguration, s => s.affectsConfiguration("workbench.sash.hoverDelay"))(this.onDidChangeHoverDelay, this, this.disposables), this.onDidChangeHoverDelay(), It.filter(e.onDidChangeConfiguration, s => s.affectsConfiguration("editor.scrollbar.verticalScrollbarSize") || s.affectsConfiguration("editor.scrollbar.horizontalScrollbarSize"))(this.onDidChangeScrollbarSize, this, this.disposables), this.onDidChangeScrollbarSize();
    }
    onDidChangeSize() {
      const e = this.configurationService.getValue("workbench.sash.size"),
        t = H_(e, 4, 20),
        n = H_(e, 1, 8);
      this.layoutService.mainContainer.style.setProperty("--vscode-sash-size", t + "px"), this.layoutService.mainContainer.style.setProperty("--vscode-sash-hover-size", n + "px"), Kzg(t);
    }
    onDidChangeHoverDelay() {
      Yzg(this.configurationService.getValue("workbench.sash.hoverDelay"));
    }
    onDidChangeScrollbarSize() {
      const e = this.configurationService.getValue("editor.scrollbar.verticalScrollbarSize") ?? ykk,
        t = this.configurationService.getValue("editor.scrollbar.horizontalScrollbarSize") ?? Skk;
      this.layoutService.mainContainer.style.setProperty("--vscode-scrollbar-vertical-size", e + "px"), this.layoutService.mainContainer.style.setProperty("--vscode-scrollbar-horizontal-size", t + "px");
    }
    dispose() {
      this.disposables.dispose();
    }
  };
EIa = re([C(0, qt), C(1, kC)], EIa), qn(), yn.as(Mu.Workbench).registerWorkbenchContribution(EIa, 3), yn.as(gu.Configuration).registerConfiguration({
  ...lz,
  properties: {
    "workbench.sash.size": {
      type: "number",
      default: tN ? 20 : 4,
      minimum: 1,
      maximum: 20,
      description: k(9132, null)
    },
    "workbench.sash.hoverDelay": {
      type: "number",
      default: 300,
      minimum: 0,
      maximum: 2e3,
      description: k(9133, null)
    }
  }
}), I(), ut(), pr(), ms(), I(), ut(), we(), Ct(), Sn(), Av(), us(), Dv(), Ab(), cw(), $i(), lc(), ul(), dn(), Ya();
var IIa = new Mt("quickDiffDecorationCount", 0),
  Uct = class extends Ee {
    constructor(e, t, n = !1, i) {
      super(), this.codeEditor = e, this.quickDiffModelRef = t, this.forceSolidModifiedIndicator = n, this.configurationService = i;
      const r = i.getValue("scm.diffDecorations"),
        s = r === "all" || r === "gutter",
        o = r === "all" || r === "overview",
        a = r === "all" || r === "minimap",
        c = k(9141, null);
      this.addedOptions = Uct.createDecoration("dirty-diff-added", c, {
        gutter: s,
        overview: {
          active: o,
          color: Avr
        },
        minimap: {
          active: a,
          color: cZo
        },
        isWholeLine: !0
      }), this.addedPatternOptions = Uct.createDecoration("dirty-diff-added-pattern", c, {
        gutter: s,
        overview: {
          active: o,
          color: Avr
        },
        minimap: {
          active: a,
          color: cZo
        },
        isWholeLine: !0
      });
      const l = k(9142, null);
      this.modifiedOptions = Uct.createDecoration("dirty-diff-modified", l, {
        gutter: s,
        overview: {
          active: o,
          color: lZo
        },
        minimap: {
          active: a,
          color: aZo
        },
        isWholeLine: !0
      }), this.modifiedPatternOptions = Uct.createDecoration("dirty-diff-modified-pattern", l, {
        gutter: s,
        overview: {
          active: o,
          color: lZo
        },
        minimap: {
          active: a,
          color: aZo
        },
        isWholeLine: !0
      }), this.deletedOptions = Uct.createDecoration("dirty-diff-deleted", k(9143, null), {
        gutter: s,
        overview: {
          active: o,
          color: uZo
        },
        minimap: {
          active: a,
          color: g3p
        },
        isWholeLine: !1
      }), this._register(i.onDidChangeConfiguration(u => {
        u.affectsConfiguration("scm.diffDecorationsGutterPattern") && this.onDidChange();
      })), this._register(It.runAndSubscribe(this.quickDiffModelRef.object.onDidChange, () => this.onDidChange()));
    }
    static createDecoration(e, t, n) {
      const i = {
        description: "dirty-diff-decoration",
        isWholeLine: n.isWholeLine
      };
      return n.gutter && (i.linesDecorationsClassName = `dirty-diff-glyph ${e}`, i.linesDecorationsTooltip = t), n.overview.active && (i.overviewRuler = {
        color: jS(n.overview.color),
        position: ME.Left
      }), n.minimap.active && (i.minimap = {
        color: jS(n.minimap.color),
        position: 2
      }), Zd.createDynamic(i);
    }
    onDidChange() {
      if (!this.codeEditor.hasModel()) return;
      const e = this.quickDiffModelRef.object.quickDiffs.filter(i => i.visible),
        t = this.configurationService.getValue("scm.diffDecorationsGutterPattern"),
        n = this.quickDiffModelRef.object.changes.filter(i => e.some(r => r.label === i.label)).map(i => {
          const r = i.change,
            s = dZo(r),
            o = r.modifiedStartLineNumber,
            a = r.modifiedEndLineNumber || o;
          switch (s) {
            case ext.Add:
              return {
                range: {
                  startLineNumber: o,
                  startColumn: 1,
                  endLineNumber: a,
                  endColumn: 1
                },
                options: t.added ? this.addedPatternOptions : this.addedOptions
              };
            case ext.Delete:
              return {
                range: {
                  startLineNumber: o,
                  startColumn: Number.MAX_VALUE,
                  endLineNumber: o,
                  endColumn: Number.MAX_VALUE
                },
                options: this.deletedOptions
              };
            case ext.Modify:
              {
                const c = !this.forceSolidModifiedIndicator && t.modified;
                return {
                  range: {
                    startLineNumber: o,
                    startColumn: 1,
                    endLineNumber: a,
                    endColumn: 1
                  },
                  options: c ? this.modifiedPatternOptions : this.modifiedOptions
                };
              }
          }
        });
      this.decorationsCollection ? this.decorationsCollection.set(n) : this.decorationsCollection = this.codeEditor.createDecorationsCollection(n);
    }
    dispose() {
      this.decorationsCollection && this.decorationsCollection.clear(), this.decorationsCollection = void 0, this.quickDiffModelRef.dispose(), super.dispose();
    }
  };
Uct = re([C(3, qt)], Uct);
var xIa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.editorService = e, this.configurationService = t, this.quickDiffModelService = n, this.uriIdentityService = i, this.enabled = !1, this.decorators = new $c(), this.viewState = {
      width: 3,
      visibility: "always"
    }, this.transientDisposables = this._register(new We()), this.stylesheet = pS(void 0, void 0, this._store), this.quickDiffDecorationCount = IIa.bindTo(r), this.activeEditor = Yp(this, this.editorService.onDidActiveEditorChange, () => this.editorService.activeEditor);
    const s = It.filter(t.onDidChangeConfiguration, c => c.affectsConfiguration("scm.diffDecorations"));
    this._register(s(this.onDidChangeConfiguration, this)), this.onDidChangeConfiguration();
    const o = It.filter(t.onDidChangeConfiguration, c => c.affectsConfiguration("scm.diffDecorationsGutterWidth"));
    this._register(o(this.onDidChangeDiffWidthConfiguration, this)), this.onDidChangeDiffWidthConfiguration();
    const a = It.filter(t.onDidChangeConfiguration, c => c.affectsConfiguration("scm.diffDecorationsGutterVisibility"));
    this._register(a(this.onDidChangeDiffVisibilityConfiguration, this)), this.onDidChangeDiffVisibilityConfiguration();
  }
  onDidChangeConfiguration() {
    this.configurationService.getValue("scm.diffDecorations") !== "none" ? this.enable() : this.disable();
  }
  onDidChangeDiffWidthConfiguration() {
    let e = this.configurationService.getValue("scm.diffDecorationsGutterWidth");
    (isNaN(e) || e <= 0 || e > 5) && (e = 3), this.setViewState({
      ...this.viewState,
      width: e
    });
  }
  onDidChangeDiffVisibilityConfiguration() {
    const e = this.configurationService.getValue("scm.diffDecorationsGutterVisibility");
    this.setViewState({
      ...this.viewState,
      visibility: e
    });
  }
  setViewState(e) {
    this.viewState = e, this.stylesheet.textContent = `
			.monaco-editor .dirty-diff-added,
			.monaco-editor .dirty-diff-modified {
				border-left-width:${e.width}px;
			}
			.monaco-editor .dirty-diff-added-pattern,
			.monaco-editor .dirty-diff-added-pattern:before,
			.monaco-editor .dirty-diff-modified-pattern,
			.monaco-editor .dirty-diff-modified-pattern:before {
				background-size: ${e.width}px ${e.width}px;
			}
			.monaco-editor .dirty-diff-added,
			.monaco-editor .dirty-diff-added-pattern,
			.monaco-editor .dirty-diff-modified,
			.monaco-editor .dirty-diff-modified-pattern,
			.monaco-editor .dirty-diff-deleted {
				opacity: ${e.visibility === "always" ? 1 : 0};
			}
		`;
  }
  enable() {
    this.enabled && this.disable(), this.transientDisposables.add(It.any(this.editorService.onDidCloseEditor, this.editorService.onDidVisibleEditorsChange)(() => this.onEditorsChanged())), this.onEditorsChanged(), this.onDidActiveEditorChange(), this.enabled = !0;
  }
  disable() {
    if (this.enabled) {
      this.transientDisposables.clear(), this.quickDiffDecorationCount.set(0);
      for (const [e, t] of this.decorators.entries()) t.dispose(), this.decorators.delete(e);
      this.enabled = !1;
    }
  }
  onDidActiveEditorChange() {
    this.transientDisposables.add(aw((e, t) => {
      const n = this.activeEditor.read(e),
        i = this.editorService.activeTextEditorControl;
      if (!Wp(i) || !n?.resource) {
        this.quickDiffDecorationCount.set(0);
        return;
      }
      const r = this.quickDiffModelService.createQuickDiffModelReference(n.resource);
      if (!r) {
        this.quickDiffDecorationCount.set(0);
        return;
      }
      t.add(r);
      const s = Yp(this, r.object.onDidChange, () => {
        const o = r.object.quickDiffs.filter(a => a.visible);
        return r.object.changes.filter(a => o.some(c => c.label === a.label)).length;
      });
      t.add(Kc(o => {
        const a = s.read(o);
        this.quickDiffDecorationCount.set(a);
      }));
    }));
  }
  onEditorsChanged() {
    for (const e of this.editorService.visibleTextEditorControls) {
      if (!Wp(e)) continue;
      const t = e.getModel();
      if (!t) continue;
      const n = e.getId();
      if (this.decorators.get(t.uri)?.has(n)) continue;
      const i = this.quickDiffModelService.createQuickDiffModelReference(t.uri);
      i && (this.decorators.has(t.uri) || this.decorators.set(t.uri, new fo()), this.decorators.get(t.uri).set(n, new Uct(e, i, !1, this.configurationService)));
    }
    for (const [e, t] of this.decorators.entries()) {
      for (const n of t.keys()) this.editorService.visibleTextEditorControls.find(r => Wp(r) && r.getId() === n && this.uriIdentityService.extUri.isEqual(r.getModel()?.uri, e)) || t.deleteAndDispose(n);
      t.size === 0 && (t.dispose(), this.decorators.delete(e));
    }
  }
  dispose() {
    this.disable(), super.dispose();
  }
};
xIa = re([C(0, hn), C(1, qt), C(2, txt), C(3, xa), C(4, Tn)], xIa), cE(), Hr(), ni(), I(), ut(), Ui(), br(), we(), Ct(), cE(), dn(), M1(), Sn(), Nc(), ul(), Ag(), Gc(), Ya(), lc(), b$();
var _xr = {
  ActiveRepositoryName: new Mt("scmActiveRepositoryName", ""),
  ActiveRepositoryBranchName: new Mt("scmActiveRepositoryBranchName", "")
};
function kkk(e, t) {
  return typeof e != "object" || typeof t != "object" ? e === t : e.id === t.id && e.title === t.title && e.tooltip === t.tooltip && nh(e.arguments, t.arguments);
}
function wkk(e, t) {
  return e.id === t.id && e.entry.name === t.entry.name && e.entry.text === t.entry.text && e.entry.ariaLabel === t.entry.ariaLabel && e.entry.tooltip === t.entry.tooltip && kkk(e.entry.command, t.entry.command);
}
var AIa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.activityService = e, this.configurationService = t, this.contextKeyService = n, this.scmService = i, this.scmViewService = r, this.statusbarService = s, this.titleService = o, this._statusBarDisposables = this._register(new We()), this._statusBarEntries = [], this._activeRepositoryNameContextKey = _xr.ActiveRepositoryName.bindTo(this.contextKeyService), this._activeRepositoryBranchNameContextKey = _xr.ActiveRepositoryBranchName.bindTo(this.contextKeyService), this.titleService.registerVariables([{
      name: "activeRepositoryName",
      contextKey: _xr.ActiveRepositoryName.key
    }, {
      name: "activeRepositoryBranchName",
      contextKey: _xr.ActiveRepositoryBranchName.key
    }]), this._countBadgeConfig = JW("scm.countBadge", "all", this.configurationService), this._repositories = Yp(this, It.any(this.scmService.onDidAddRepository, this.scmService.onDidRemoveRepository), () => this.scmService.repositories), this._activeRepositoryHistoryItemRefName = Os(a => this.scmViewService.activeRepository.read(a)?.provider.historyProvider.read(a)?.historyItemRef.read(a)?.name), this._countBadgeRepositories = Os(this, a => {
      switch (this._countBadgeConfig.read(a)) {
        case "all":
          {
            const c = this._repositories.read(a);
            return [...ba.map(c, l => ({
              provider: l.provider,
              resourceCount: this._getRepositoryResourceCount(l)
            }))];
          }
        case "focused":
          {
            const c = this.scmViewService.activeRepository.read(a);
            return c ? [{
              provider: c.provider,
              resourceCount: this._getRepositoryResourceCount(c)
            }] : [];
          }
        case "off":
          return [];
        default:
          throw new Error("Invalid countBadge setting");
      }
    }), this._countBadge = Os(this, a => {
      let c = 0;
      for (const l of this._countBadgeRepositories.read(a)) {
        const u = l.provider.count?.read(a),
          h = l.resourceCount.read(a);
        c = c + (u ?? h);
      }
      return c;
    }), this._register(aw((a, c) => {
      const l = this._countBadge.read(a);
      this._updateActivityCountBadge(l, c);
    })), this._register(Kc(a => {
      this._repositories.read(a);
      const c = this.scmViewService.activeRepository.read(a),
        l = c?.provider.statusBarCommands.read(a);
      this._updateStatusBar(c, l ?? []);
    })), this._register(Kc(a => {
      const c = this.scmViewService.activeRepository.read(a),
        l = this._activeRepositoryHistoryItemRefName.read(a);
      this._updateActiveRepositoryContextKeys(c?.provider.name, l);
    }));
  }
  _getRepositoryResourceCount(e) {
    return Yp(this, e.provider.onDidChangeResources, () => p5p(e.provider));
  }
  _updateActivityCountBadge(e, t) {
    if (e === 0) return;
    const n = new SQ(e, i => k(9134, null, i));
    t.add(this.activityService.showViewActivity(LF, {
      badge: n
    }));
  }
  _updateStatusBar(e, t) {
    const n = [];
    if (e) {
      const i = e.provider.rootUri ? `${_o(e.provider.rootUri)} (${e.provider.label})` : e.provider.label;
      for (let r = 0; r < t.length; r++) {
        const s = t[r],
          o = `${i}${s.tooltip ? ` - ${s.tooltip}` : ""}`;
        let a = s.arguments?.[0];
        a && typeof a == "string" ? (a = a.substring(0, a.lastIndexOf("/")).replace(/^(?:git\.|remoteHub\.)/, ""), a.length > 1 && (a = a[0].toLocaleUpperCase() + a.slice(1))) : a = "";
        const c = {
          name: k(9135, null) + (a ? ` ${a}` : ""),
          text: s.title,
          ariaLabel: o,
          tooltip: o,
          command: s.id ? s : void 0
        };
        n.push({
          id: `status.scm.${r}`,
          entry: c,
          priorityOrLocation: r === 0 ? 1e4 : {
            location: {
              id: `status.scm.${r - 1}`,
              priority: 1e4
            },
            alignment: 1,
            compact: !0
          }
        });
      }
      if (this.scmService.repositoryCount > 1) {
        const r = {
          name: k(9136, null),
          text: `$(repo) ${e.provider.name}`,
          ariaLabel: i,
          tooltip: i,
          command: "scm.setActiveProvider"
        };
        n.push({
          id: "status.scm.provider",
          entry: r,
          priorityOrLocation: {
            location: {
              id: "status.scm.0",
              priority: 1e4
            },
            alignment: 0,
            compact: !0
          }
        });
      }
    }
    if (!nh(n, this._statusBarEntries, wkk)) {
      this._statusBarDisposables.clear();
      for (const {
        id: i,
        entry: r,
        priorityOrLocation: s
      } of n) this._statusBarDisposables.add(this.statusbarService.addEntry(r, i, 0, s));
      this._statusBarEntries = n;
    }
  }
  _updateActiveRepositoryContextKeys(e, t) {
    this._activeRepositoryNameContextKey.set(e ?? ""), this._activeRepositoryBranchNameContextKey.set(t ?? "");
  }
};
AIa = re([C(0, MB), C(1, qt), C(2, Tn), C(3, H0), C(4, O8), C(5, CS), C(6, men)], AIa);
var RIa = class extends Ee {
  constructor(e, t, n) {
    super(), this.scmService = t, this.uriIdentityService = n, this._repositoryResources = new Map(), this._onDidRepositoryChange = new be();
    const i = new Mt("scmActiveResourceHasChanges", !1, k(9137, null)),
      r = new Mt("scmActiveResourceRepository", void 0, k(9138, null));
    this._repositories = Yp(this, It.any(this.scmService.onDidAddRepository, this.scmService.onDidRemoveRepository), () => this.scmService.repositories), this._store.add(aw((a, c) => {
      this._repositoryResources.clear();
      for (const l of this._repositories.read(a)) c.add(l.provider.onDidChangeResourceGroups(() => {
        this._repositoryResources.delete(l);
      })), c.add(It.runAndSubscribe(l.provider.onDidChangeResources, () => {
        this._repositoryResources.delete(l), this._onDidRepositoryChange.fire();
      }));
    }));
    const s = {
        contextKey: i,
        getGroupContextKeyValue: a => this._getEditorHasChanges(a.activeEditor),
        onDidChange: this._onDidRepositoryChange.event
      },
      o = {
        contextKey: r,
        getGroupContextKeyValue: a => this._getEditorRepositoryId(a.activeEditor),
        onDidChange: this._onDidRepositoryChange.event
      };
    this._store.add(e.registerContextKeyProvider(s)), this._store.add(e.registerContextKeyProvider(o));
  }
  _getEditorHasChanges(e) {
    const t = Cd.getOriginalUri(e);
    if (!t) return !1;
    const n = this.scmService.getRepository(t);
    return n ? this._getRepositoryResources(n).has(t) : !1;
  }
  _getRepositoryResources(e) {
    let t = this._repositoryResources.get(e);
    if (!t) {
      t = new UO(n => this.uriIdentityService.extUri.getComparisonKey(n));
      for (const n of e.provider.groups) for (const i of n.resources) t.add(i.sourceUri);
      this._repositoryResources.set(e, t);
    }
    return t;
  }
  _getEditorRepositoryId(e) {
    const t = Cd.getOriginalUri(e);
    return t ? this.scmService.getRepository(t)?.id : void 0;
  }
  dispose() {
    this._onDidRepositoryChange.dispose(), super.dispose();
  }
};
RIa = re([C(0, ys), C(1, H0), C(2, xa)], RIa), _h(), dn(), wi(), ob(), Mn(), I(), we(), Ct(), cE(), Xn(), dn(), Vn(), fkn(), lc(), Qt(), Ag(), di(), hi(), ul(), Ya();