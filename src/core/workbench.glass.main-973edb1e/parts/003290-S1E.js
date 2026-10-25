function S1E(t, e, n, i, r, s, o, a) {
  const l = e.id;
  return mC(() => {
    const c = {
      isNotebook: Upb(),
      runCurrentlyActiveCell: jpb
    };
    return Ie(fEl.Provider, {
      value: c,
      get children() {
        return Ie(y1E, {
          id: l,
          onClose: n,
          delegate: r,
          setEditor: o,
          lexicalEditor: s,
          onFocusChange: a
        });
      }
    });
  }, t, i);
}
n4e();
function k1E() {
  return new i1t();
}
function w1E(t, e) {
  return {
    delegate: k1E(),
    inputBoxDelegate: new sCe(),
    initText: t ?? "",
    selections: e ?? [],
    images: []
  };
}
var F9c = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.id = t, this.keybindingService = e, this.codeEditorService = n, this.editorService = i, this.instantiationService = r, this.commandService = s, this.contextKeyService = o, this.cmdKStateService = a, this.bigContainer = null;
    const l = ui.editorPromptBarFocused.bindTo(o);
    this._domNode = wi("div.inlineDiffViewZone"), this._domNode.style.minHeight = "62px", this._domNode.style.overflow = "hidden";
    try {
      this._register(S1E(this._domNode, this, () => {
        this.cmdKStateService.removePromptBar(this.id);
      }, this.instantiationService, this, () => this.editor, c => {
        this.editor = c;
      }, c => {
        l.set(c);
      }));
    } catch (c) {
      console.error("[PromptBarViewZone] Failed to render widget:", c), this.dispose();
    }
  }
  dispose() {
    super.dispose();
  }
  registerBigContainer(t) {
    if (this.bigContainer = t, t) try {
      t.scrollHeight > 5e3 && (console.warn("[PromptBarViewZone] Container height exceeds limit:", t.scrollHeight), t.style.maxHeight = "5000px", t.style.overflow = "auto");
    } catch (e) {
      console.error("[PromptBarViewZone] Error setting container constraints:", e);
    }
  }
  getDomNode() {
    return this._domNode;
  }
};
F9c = Ae([F(1, Nl), F(2, Xu), F(3, mr), F(4, _n), F(5, sr), F(6, Dr), F(7, aU)], F9c), Vi(), kt(), Ja(), $o(), ds(), Rr(), ur(), n4e();
var B9c = "editor.action.resizePromptBar",
  C1E = class extends xu {
    constructor() {
      super({
        id: a4o,
        label: "Undo Lexical",
        alias: "Undo Lexical",
        precondition: void 0
      });
    }
    run(t, e, n) {
      ZXe.get(e)?.undoLexical(n.historyState, n.promptBarId);
    }
  };
Il(C1E);
var T1E = class extends xu {
  constructor() {
    super({
      id: l4o,
      label: "Redo Lexical",
      alias: "Redo Lexical",
      precondition: void 0
    });
  }
  run(t, e, n) {
    ZXe.get(e)?.redoLexical(n.historyState, n.promptBarId);
  }
};
Il(T1E);
var E1E = class extends xu {
  constructor() {
    super({
      id: k0r,
      label: "Render View Zone",
      alias: "Render View Zone",
      precondition: void 0
    });
  }
  run(t, e, n) {
    ZXe.get(e)?.render();
  }
};
Il(E1E);
var I1E = class extends xu {
  constructor() {
    super({
      id: B9c,
      label: "Resize All Heights",
      alias: "Resize All Heights",
      precondition: void 0
    });
  }
  run(t, e) {
    ZXe.get(e)?.resizeAllHeights();
  }
};
Il(I1E);
function U9c(t) {
  const e = t.bigContainer;
  return Math.max(62, (e?.scrollHeight ?? 0) + 6);
}
var ZXe = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this._instantiationService = e, this._reactiveStorageService = n, this._editorService = i, this.contextKeyService = r, this._codeEditorService = s, this.commandService = o, this.configurationService = a, this.inlineDiffService = l, this._diffChangeSourceRegistry = c, this.cmdKStateService = u, this.viewZoneCache = {}, this.overlayWidgetCache = {}, this.oldDecorationIds = [], this._editor = t, this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this._register(this.configurationService.onDidChangeConfiguration(p => {
      p.affectsConfiguration(JOe) && this.render(this._editor);
    })), this._editorHasPromptBar = ui.editorHasPromptBar.bindTo(this.contextKeyService);
    const d = new Map(),
      h = p => {
        const f = this._diffChangeSourceRegistry.getDescriptorById(p.diffId ?? "");
        if (f) d.set(p.id, {
          r: {
            ...f.descriptor.currentRange
          },
          id: p.id
        });else {
          const g = d.get(p.id);
          d.set(p.id, {
            r: g?.r || null,
            id: p.id
          });
        }
        this.render();
      };
    this._register(this.cmdKStateService.onPropertyChanged(p => {})), this._register(this.cmdKStateService.onPromptBarAdded(h)), this._register(this.cmdKStateService.onPromptBarRemoved(p => {
      d.delete(p.id), this.render();
    })), this._register(this.cmdKStateService.onDiffAttachmentChanged(p => {
      const f = d.get(p.id);
      let g = f?.r;
      if (Iu.isEqual(this._editor.getModel()?.uri, p.uri) && p.diffId === void 0 && f && g) {
        const b = this._editor.getModel()?.deltaDecorations([p.currentRangeDecorationId], [{
          range: {
            startLineNumber: g.startLineNumber,
            endLineNumber: g.endLineNumberExclusive - 1,
            startColumn: 1,
            endColumn: this._editor.getModel()?.getLineMaxColumn(g.endLineNumberExclusive - 1) ?? 1
          },
          options: {
            description: "promptBar-tracking-range",
            isWholeLine: !0
          }
        }])[0];
        b !== void 0 && this.cmdKStateService.updatePromptBar(p.id, "currentRangeDecorationId", b), g = null;
      }
      const _ = this._diffChangeSourceRegistry.getDescriptorById(p.diffId ?? "");
      _ ? d.set(p.id, {
        r: {
          ..._.descriptor.currentRange
        },
        id: p.id
      }) : d.set(p.id, {
        r: g,
        id: p.id
      }), this.render();
    })), this._register(this._editor.onDidChangeModel(() => {
      this.render();
    })), this._register(this._editor.onDidScrollChange(() => {
      this.updateTops();
    })), this._register(this._codeEditorService.onCodeEditorAdd(p => {
      this.render(p);
    })), this._register(this._codeEditorService.onCodeEditorRemove(() => {
      this.render();
    })), this._register(this._editor.onDidChangeModelContent(p => {
      this.render(), this.resizeAllHeights();
    }));
  }
  static get(t) {
    return t.getContribution(ZXe.ID);
  }
  updateTops() {
    const t = this._editor.getModel();
    if (!t) return;
    const e = this._editor.getScrollTop();
    let n = !1;
    for (const i of this.cmdKStateService.getPromptBars()) if (i.editorId === this._editor.getId() && i.visible !== !1) {
      const s = this.inlineDiffService.getPromptBarCurrentRange(i, t)?.endLineNumberExclusive ?? 2,
        o = this.viewZoneCache[i.id];
      if (o === void 0) continue;
      const a = o.getDomNode();
      if (a === void 0) continue;
      const l = Math.min(120, U9c(o) ?? 0),
        c = U9c(o) ?? 0,
        u = parseInt(a.style.top);
      if (isNaN(u)) continue;
      const d = this._editor.getTopForLineNumber(s);
      if (e > u + c - l && e < d) {
        n = !0, this.releaseViewZoneStackingContext();
        const h = Math.min(e - (c - l), d - c);
        this.cmdKStateService.updatePromptBar(i.id, "top", h - u);
      } else this.cmdKStateService.updatePromptBar(i.id, "top", void 0);
    }
    n || this.reenableStackingContext();
  }
  releaseViewZoneStackingContext() {
    const t = Object.keys(this.viewZoneCache)[0],
      n = this.viewZoneCache[t]?.getDomNode()?.parentElement?.parentElement;
    n && n.classList.contains("lines-content") && n.style.contain === "strict" && n.style.transform === "translate3d(0px, 0px, 0px)" && (n.style.contain = "none", n.style.transform = "none");
  }
  reenableStackingContext() {
    const t = Object.keys(this.viewZoneCache)[0],
      n = this.viewZoneCache[t]?.getDomNode()?.parentElement?.parentElement;
    n && n.classList.contains("lines-content") && n.style.contain === "none" && n.style.transform === "none" && (n.style.contain = "strict", n.style.transform = "translate3d(0px, 0px, 0px)");
  }
  undoLexical(t, e) {
    const n = this.viewZoneCache[e];
    n?.editor && E_s(n.editor, t);
  }
  redoLexical(t, e) {
    const n = this.viewZoneCache[e];
    n.editor && T_s(n.editor, t);
  }
  resizeAllHeights() {
    this._editor.changeViewZones(t => {
      for (const e in this.viewZoneCache) {
        const n = this.viewZoneCache[e].viewZoneId;
        n !== void 0 && t.layoutZone(n);
      }
    });
  }
  render(t) {
    const e = this.configurationService.getValue(JOe),
      n = this._editor;
    if (this._editor === void 0 || t !== void 0 && t.getId() !== this._editor.getId()) return;
    let i = !1;
    const r = this.cmdKStateService.getPromptBars();
    for (const s of r) if (s.editorId === n.getId() && s.uri.toString() === n.getModel()?.uri.toString()) i = !0;else if (s.editorId) {
      const o = this._codeEditorService.listCodeEditors();
      if (!o.map(a => a.getId()).includes(s.editorId)) {
        const a = o.find(l => Iu.isEqual(l.getModel()?.uri, s.uri))?.getId() ?? n.getId();
        this.cmdKStateService.updatePromptBar(s.id, "editorId", a), i = !0;
      }
    }
    this._editorHasPromptBar.set(i), this._editor.hasModel() && this._editor.changeViewZones(s => {
      const o = this._editor.getWhitespaces(),
        a = new Set(),
        l = [];
      for (const c of this.cmdKStateService.getPromptBars()) {
        if (c === void 0) continue;
        const u = c.uri.toString() === this._editor.getModel()?.uri.toString();
        if (u && c.diffId === void 0) {
          const d = this.inlineDiffService.getPromptBarCurrentRange(c, n.getModel());
          l.push({
            range: {
              startLineNumber: d?.startLineNumber ?? 1,
              startColumn: 1,
              endLineNumber: (d?.endLineNumberExclusive ?? 2) - 1,
              endColumn: 1
            },
            options: {
              description: "inline-diff-pending",
              className: e ? "inline-diff-pending" : "inline-diff-pending-unthemed",
              isWholeLine: !0
            }
          });
        }
        if (c.visible !== !1 && u) {
          a.add(c.id);
          const d = this.overlayWidgetCache[c.id];
          d && (this._editor.removeOverlayWidget(d), d.dispose(), delete this.overlayWidgetCache[c.id]);
          const h = this.viewZoneCache[c.id]?.viewZoneId;
          if (!o.some(f => f.id === h)) {
            const f = c.editorId === void 0,
              g = c.editorId !== this._editor.getId();
            if (f) this.cmdKStateService.updatePromptBar(c.id, "editorId", this._editor.getId()), this._editorHasPromptBar.set(!0);else if (g) continue;
            let _;
            try {
              _ = this._instantiationService.createInstance(F9c, c.id);
            } catch (P) {
              console.info("error", P);
              continue;
            }
            this._register(_), this.commandService.executeCommand(A4c.ID);
            const b = this.cmdKStateService,
              y = this._editor.getModel(),
              S = this.inlineDiffService.getPromptBarCurrentRange(c, y)?.startLineNumber ?? 1,
              k = _.getDomNode(),
              w = this.inlineDiffService,
              T = c.id,
              I = {
                get afterLineNumber() {
                  const P = b.getPromptBar(T);
                  return (w.getPromptBarCurrentRange(P, y)?.startLineNumber ?? S) - 1;
                },
                get heightInPx() {
                  return U9c(_);
                },
                domNode: k,
                ordinal: y4o,
                showInHiddenAreas: !0,
                showEvenWhenNotInViewport: !0,
                afterColumnAffinity: 1
              };
            this.viewZoneCache[c.id] = _;
            const A = s.addZone(I);
            _.viewZoneId = A;
          }
        }
      }
      this.oldDecorationIds = this._editor.deltaDecorations(this.oldDecorationIds, l);
      for (const c in this.viewZoneCache) if (!a.has(c)) {
        const u = this.viewZoneCache[c],
          d = u.viewZoneId;
        d !== void 0 && (Object.keys(this.viewZoneCache).length === 1 && this.reenableStackingContext(), s.removeZone(d)), Promise.resolve().then(() => u.dispose()), delete this.viewZoneCache[c], this.cmdKStateService.getPromptBar(c)?.uri.scheme === "vscode-notebook-cell" && this.cmdKStateService.updatePromptBar(c, "editorId", void 0), this._editorService.activeEditorPane?.focus();
      }
      for (const c in this.overlayWidgetCache) if (!a.has(c)) {
        const u = this.overlayWidgetCache[c];
        this._editor.removeOverlayWidget(u), u.dispose(), delete this.overlayWidgetCache[c];
      }
    });
  }
};
ZXe.ID = "editor.contrib.promptBarController", ZXe = Ae([F(1, _n), F(2, ia), F(3, mr), F(4, Dr), F(5, Xu), F(6, sr), F(7, fi), F(8, RO), F(9, gX), F(10, aU)], ZXe), nv(ZXe.ID, ZXe, 3), E(), fo(), ba(), Fd(), lf(), hf(), Bf(), cCt(), ss(), ds(), Bg(), qc(), ju(), Pm(), Ve(), wr(), xw(), Gs(), fs(), $o();
var pzs;
async function rmb(t, e, n) {
  const i = t.getPosition(),
    r = t.getModel();
  return r === null || i === null ? [] : (await EFe(() => mot(n.definitionProvider, r, i, !1, Qs.None))).slice(0, e);
}
var smb = d4o,
  j9c = class emy extends fP {
    constructor() {
      super({
        id: smb,
        precondition: ui.hasCodeActionsProvider,
        title: emy.LABEL,
        menu: [{
          id: Nt.EditorContext,
          group: "navigation",
          order: 1.5
        }, {
          id: Nt.MenubarGoMenu,
          precondition: null,
          group: "4_symbol_nav",
          order: 5
        }],
        metadata: {
          description: "Add Symbol to Current Chat..."
        }
      });
    }
    async runEditorCommand(e, n) {
      const i = e.get(sr),
        r = e.get(Dd),
        s = await rmb(n, 3, r);
      await i.executeCommand(hot, {
        locationLinks: s
      }, "chat");
    }
  };
j9c.id = smb, j9c.LABEL = "Add Symbol to Current Chat";
var x1E = j9c;
Ht(x1E);
var omb = h4o,
  $9c = class tmy extends fP {
    constructor() {
      super({
        id: omb,
        precondition: ui.hasCodeActionsProvider,
        title: tmy.LABEL,
        menu: [{
          id: Nt.EditorContext,
          group: "navigation",
          order: 1.6
        }, {
          id: Nt.MenubarGoMenu,
          precondition: null,
          group: "4_symbol_nav",
          order: 6
        }],
        metadata: {
          description: "Add Symbol to New Chat..."
        }
      });
    }
    async runEditorCommand(e, n) {
      const i = e.get(sr),
        r = e.get(Dd),
        s = await rmb(n, 3, r);
      await i.executeCommand(qki, {
        locationLinks: s
      }, "chat");
    }
  };
$9c.id = omb, $9c.LABEL = "Add Symbol to New Chat";
var A1E = $9c;
Ht(A1E), Ht((pzs = class extends ln {
  constructor() {
    super({
      id: pzs.id,
      title: {
        value: "Go to Definition From Chat Response",
        original: "Go to Definition From Chat Response"
      }
    }), this.globalCancellationTokenSources = [];
  }
  async run(t, e, n, i) {
    const r = t.get(Xu),
      s = t.get(Dd),
      o = t.get(zh),
      a = t.get(kr);
    if (i) {
      await H9c(r, e);
      return;
    }
    const l = (async () => {
        let p, f;
        const g = new Pt();
        try {
          for (; this.globalCancellationTokenSources.length > 2;) {
            const I = this.globalCancellationTokenSources.shift();
            I?.cancel(), I?.dispose();
          }
          const _ = new Al();
          this.globalCancellationTokenSources.push(_), f = setTimeout(() => _.cancel(), 5e3), p = await o.createModelReference(e.uri);
          const b = p.object.textEditorModel,
            S = await mot(s.definitionProvider, b, new rr(e.range.startLineNumber, e.range.endColumn - 1), !1, _.token),
            [k] = S;
          if (k === void 0) return;
          const T = (await sve(o.createModelReference(k.uri), g)).object.textEditorModel;
          return {
            location: k,
            value: T.getValueInRange(k.range)
          };
        } catch {
          return;
        } finally {
          p?.dispose(), g.dispose(), clearTimeout(f);
        }
      })(),
      c = await Promise.race([l, new Promise(p => setTimeout(() => p("timeout"), 500))]);
    c === "timeout" || c === void 0 ? await H9c(r, e) : await H9c(r, c.location);
    let u;
    if (c !== "timeout" && c !== void 0 ? u = c : c === "timeout" && (u = await l), u === void 0) return;
    let d = u.location.range.startLineNumber,
      h = u.value;
    if (u.value.includes(" ") || u.value.includes(`
`)) {
      const p = u.value.split(`
`);
      let f = !1;
      for (let g = 0; g < p.length; g++) if (p[g].includes(n.symbolSearchString)) {
        h = n.symbolSearchString, d += g, f = !0;
        break;
      }
      f || (h = p[0]);
    }
    return new lvn({
      relativeWorkspacePath: a.asRelativePath(u.location.uri),
      roughLineNumber: d,
      symbolSearchString: h
    });
  }
}, pzs.id = TTd, pzs));
async function H9c(t, e) {
  await t.openCodeEditor({
    resource: e.uri,
    options: {
      selection: {
        startColumn: e.range.startColumn,
        startLineNumber: e.range.startLineNumber
      }
    }
  }, null);
}
var amb = class nmy extends fP {
  constructor() {
    super({
      id: nmy.ID,
      title: {
        value: "Create Rule",
        original: "Create Rule"
      },
      precondition: ui.hasNonEmptySelection,
      menu: [{
        id: Nt.EditorContext,
        group: "navigation",
        order: 20
      }],
      metadata: {
        description: "Create a cursor rule from the highlighted text"
      }
    });
  }
  async runEditorCommand(e, n) {
    const i = e.get(SR),
      r = e.get($r),
      s = e.get(kr),
      o = e.get(Vr),
      a = e.get(mr),
      l = n.getModel();
    if (!l) {
      r.warn("Open a file to create a cursor rule.");
      return;
    }
    const c = n.getSelection();
    if (!c || c.isEmpty()) {
      r.warn("Select the text you want to turn into a rule.");
      return;
    }
    const u = l.getValueInRange(c).trim();
    if (u.length === 0) {
      r.warn("Highlight some text before creating a rule.");
      return;
    }
    if (!s.getWorkspaceFolder(l.uri)) {
      r.warn("Open a workspace folder to store cursor rules.");
      return;
    }
    const h = s.asRelativePath(l.uri) ?? void 0,
      p = P1E(u, h),
      f = await M1E(p, i, o);
    try {
      const g = await i.createRule(f, u, !1);
      r.notify({
        severity: ii.Info,
        message: `Created manual rule '${f}' in .cursor/rules. Attach it explicitly when you want it applied.`,
        actions: {
          primary: [{
            id: "cursor.openCreatedRule",
            label: "Open Rule",
            tooltip: "Open the generated rule file",
            class: void 0,
            enabled: !0,
            run: async () => {
              await a.openEditor({
                resource: g,
                options: {
                  pinned: !0
                }
              });
            }
          }]
        }
      });
    } catch (g) {
      const _ = g instanceof Error ? g.message : String(g);
      r.error(`Failed to create rule: ${_}`);
    }
  }
};
amb.ID = "cursor.createRuleFromSelection";
var R1E = amb;
Ht(R1E);
function P1E(t, e) {
  const r = t.toLowerCase().replace(/['"`]/g, "").replace(/[^a-z0-9\s-]/g, " ").trim().split(/\s+/).filter(Boolean).slice(0, 6).join("-"),
    s = e ? e.split("/").filter(Boolean).slice(0, 3).join("-") : "rule";
  return ((r.length > 0 ? r : s) || "rule").slice(0, 12).replace(/-+/g, "-");
}
async function M1E(t, e, n) {
  const i = t || "rule";
  let r = i,
    s = 1;
  for (; await n.exists(e.getRuleUri(r, !1));) r = `${i}-${s++}`;
  return r;
}
E(), Lt();
var R5;
(t => {
  t.accessibilityHelpTitle = D(885, null), t.openingDocs = D(886, null), t.readonlyDiffEditor = D(887, null), t.editableDiffEditor = D(888, null), t.readonlyEditor = D(889, null), t.editableEditor = D(890, null), t.defaultWindowTitleIncludesEditorState = D(891, null), t.defaultWindowTitleExcludingEditorState = D(892, null), t.toolbar = D(893, null), t.changeConfigToOnMac = D(894, null), t.changeConfigToOnWinLinux = D(895, null), t.auto_on = D(896, null), t.auto_off = D(897, null), t.screenReaderModeEnabled = D(898, null), t.screenReaderModeDisabled = D(899, null), t.tabFocusModeOnMsg = D(900, null, "<keybinding:editor.action.toggleTabFocusMode>"), t.tabFocusModeOffMsg = D(901, null, "<keybinding:editor.action.toggleTabFocusMode>"), t.stickScroll = D(902, null, "<keybinding:editor.action.focusStickyDebugConsole>"), t.suggestActions = D(903, null, "<keybinding:editor.action.triggerSuggest>"), t.acceptSuggestAction = D(904, null, "<keybinding:acceptSelectedSuggestion>"), t.toggleSuggestionFocus = D(905, null, "<keybinding:focusSuggestion>", "<keybinding:toggleSuggestionFocus>"), t.codeFolding = D(906, null, "<keybinding:editor.toggleFold>"), t.intellisense = D(907, null, "<keybinding:editor.action.triggerSuggest>"), t.showOrFocusHover = D(908, null, "<keybinding:editor.action.showHover>"), t.goToSymbol = D(909, null, "<keybinding:workbench.action.gotoSymbol>"), t.showAccessibilityHelpAction = D(910, null), t.listSignalSounds = D(911, null), t.listAlerts = D(912, null), t.quickChat = D(913, null, "<keybinding:workbench.action.quickchat.toggle>"), t.startDebugging = D(914, null, "<keybinding:workbench.action.debug.start>"), t.setBreakpoint = D(915, null, "<keybinding:editor.debug.action.toggleInlineBreakpoint>"), t.addToWatch = D(916, null, "<keybinding:editor.debug.action.selectionToWatch>"), t.debugExecuteSelection = D(917, null, "<keybinding:editor.debug.action.selectionToRepl>"), t.chatEditorModification = D(918, null), t.chatEditorRequestInProgress = D(919, null), t.chatEditActions = D(920, null, "<keybinding:chatEditor.action.navigatePrevious>", "<keybinding:chatEditor.action.navigateNext>", "<keybinding:chatEditor.action.acceptHunk>", "<keybinding:chatEditor.action.undoHunk>", "<keybinding:chatEditor.action.toggleDiff>");
})(R5 || (R5 = {}));
var lmb;
(t => {
  t.inspectTokensAction = D(921, null);
})(lmb || (lmb = {}));
var cmb;
(t => {
  t.gotoLineActionLabel = D(922, null);
})(cmb || (cmb = {}));
var umb;
(t => {
  t.helpQuickAccessActionLabel = D(923, null);
})(umb || (umb = {}));
var dmb;
(t => {
  t.quickCommandActionLabel = D(924, null), t.quickCommandHelp = D(925, null);
})(dmb || (dmb = {}));
var hmb;
(t => {
  t.quickOutlineActionLabel = D(926, null), t.quickOutlineByCategoryActionLabel = D(927, null);
})(hmb || (hmb = {}));
var pmb;
(t => {
  t.editorViewAccessibleLabel = D(928, null);
})(pmb || (pmb = {}));
var mmb;
(t => {
  t.toggleHighContrast = D(929, null);
})(mmb || (mmb = {}));
var fmb;
(t => {
  t.bulkEditServiceSummary = D(930, null);
})(fmb || (fmb = {})), mta(), E(), E(), lp(), Rt(), E();
var D1E = {
  id: "cursor-markdown-agent-links",
  sanitizeSchema: {
    protocols: {
      href: ["cursor.agent"]
    }
  }
};
E(), cz();
var N1E = {
  id: "cursor-markdown-app-links",
  sanitizeSchema: {
    protocols: {
      href: [Qw.urlProtocol]
    }
  }
};
l4r(Qal), l4r(D1E), l4r(N1E), UHp(), E(), E(), qt(), Un(), r7(), YT();
var L1E = class {
    constructor() {
      this.onDidChangeViewContainerVisibility = sn.None, this.onDidChangeViewVisibility = sn.None, this.onDidChangeFocusedView = sn.None;
    }
    isViewContainerVisible(t) {
      return !1;
    }
    isViewContainerActive(t) {
      return !1;
    }
    async openViewContainer(t, e) {
      return null;
    }
    closeViewContainer(t) {}
    getVisibleViewContainer(t) {
      return null;
    }
    getActiveViewPaneContainerWithId(t) {
      return null;
    }
    getFocusedView() {
      return null;
    }
    getFocusedViewName() {
      return "";
    }
    isViewVisible(t) {
      return !1;
    }
    async openView(t, e) {
      return null;
    }
    closeView(t) {}
    getActiveViewWithId(t) {
      return null;
    }
    getViewWithId(t) {
      return null;
    }
    getViewProgressIndicator(t) {}
  },
  O1E = class {
    constructor() {
      this.onDidPaneCompositeOpen = sn.None, this.onDidPaneCompositeClose = sn.None;
    }
    async openPaneComposite(t, e, n) {}
    getActivePaneComposite(t) {}
    getPaneComposite(t, e) {}
    getPaneComposites(t) {
      return [];
    }
    getPinnedPaneCompositeIds(t) {
      return [];
    }
    getVisiblePaneCompositeIds(t) {
      return [];
    }
    getPaneCompositeIds(t) {
      return [];
    }
    getProgressIndicator(t, e) {}
    hideActivePaneComposite(t) {}
    getLastActivePaneCompositeId(t) {
      return "";
    }
  };
Cn(bb, L1E, 2), Cn(jO, O1E, 2), E(), Un(), E(), kt();
var mzs = Qn("bannerService"),
  F1E = class {
    focus() {}
    focusNextAction() {}
    focusPreviousAction() {}
    hide(t) {}
    show(t) {}
  };
Cn(mzs, F1E, 2), E(), qt(), Un(), E(), vs(), kt(), Rai();
var Ere = Qn("activityService"),
  W9c = class {
    constructor(t, e) {
      this.descriptorFn = t, this.stylesFn = e;
    }
    getDescription() {
      return this.descriptorFn(null);
    }
    getColors(t) {
      return this.stylesFn?.(t);
    }
  },
  g8e = class extends W9c {
    constructor(t, e) {
      super(e, void 0), this.number = t, this.number = t;
    }
    getDescription() {
      return this.descriptorFn(this.number);
    }
  },
  B1E = class extends W9c {
    constructor(t, e, n) {
      super(e, n), this.icon = t;
    }
  },
  Bqi = class extends W9c {
    constructor(t) {
      super(t, void 0);
    }
  },
  U1E = class {
    constructor() {
      this.onDidChangeActivity = sn.None;
    }
    showViewContainerActivity(t, e) {
      return {
        dispose() {}
      };
    }
    getViewContainerActivities(t) {
      return [];
    }
    showViewActivity(t, e) {
      return {
        dispose() {}
      };
    }
    showAccountsActivity(t) {
      return {
        dispose() {}
      };
    }
    showGlobalActivity(t) {
      return {
        dispose() {}
      };
    }
    getActivity(t) {
      return [];
    }
  };
Cn(Ere, U1E, 2), E(), Un(), sb(), E(), qt(), Ve(), sb(), E(), Ve(), fL(), qn(), qt();
var gmb = class Yir extends at {
  constructor(e) {
    super(), this.storageService = e, this._onDidChangeEntryVisibility = this._register(new Ze()), this.onDidChangeEntryVisibility = this._onDidChangeEntryVisibility.event, this._entries = [], this.hidden = new Set(), this.restoreState(), this.registerListeners();
  }
  get entries() {
    return this._entries.slice(0);
  }
  get lastFocusedEntry() {
    return this._lastFocusedEntry && !this.isHidden(this._lastFocusedEntry.id) ? this._lastFocusedEntry : void 0;
  }
  restoreState() {
    const e = this.storageService.get(Yir.HIDDEN_ENTRIES_KEY, 0);
    if (e) try {
      this.hidden = new Set(JSON.parse(e));
    } catch {}
  }
  registerListeners() {
    this._register(this.storageService.onDidChangeValue(0, Yir.HIDDEN_ENTRIES_KEY, this._store)(() => this.onDidStorageValueChange()));
  }
  onDidStorageValueChange() {
    const e = new Set(this.hidden);
    this.hidden.clear(), this.restoreState();
    const n = new Set();
    for (const i of e) this.hidden.has(i) || n.add(i);
    for (const i of this.hidden) e.has(i) || n.add(i);
    if (n.size > 0) for (const i of this._entries) n.has(i.id) && (this.updateVisibility(i.id, !0), n.delete(i.id));
  }
  add(e) {
    this._entries.push(e), this.updateVisibility(e, !1), this.sort(), this.markFirstLastVisibleEntry();
  }
  remove(e) {
    const n = this._entries.indexOf(e);
    n >= 0 && (this._entries.splice(n, 1), this._entries.some(i => Wul(i.priority.primary) && i.priority.primary.location.id === e.id) && this.sort(), this.markFirstLastVisibleEntry());
  }
  isHidden(e) {
    return this.hidden.has(e);
  }
  hide(e) {
    this.hidden.has(e) || (this.hidden.add(e), this.updateVisibility(e, !0), this.saveState());
  }
  show(e) {
    this.hidden.has(e) && (this.hidden.delete(e), this.updateVisibility(e, !0), this.saveState());
  }
  findEntry(e) {
    return this._entries.find(n => n.container === e);
  }
  getEntries(e) {
    return this._entries.filter(n => n.alignment === e);
  }
  focusNextEntry() {
    this.focusEntry(1, 0);
  }
  focusPreviousEntry() {
    this.focusEntry(-1, this.entries.length - 1);
  }
  isEntryFocused() {
    return !!this.getFocusedEntry();
  }
  getFocusedEntry() {
    return this._entries.find(e => ooe(e.container));
  }
  focusEntry(e, n) {
    const i = o => {
        let a = o,
          l = a >= 0 && a < this._entries.length ? this._entries[a] : void 0;
        for (; l && this.isHidden(l.id);) a += e, l = a >= 0 && a < this._entries.length ? this._entries[a] : void 0;
        return l;
      },
      r = this.getFocusedEntry();
    if (r) {
      const o = i(this._entries.indexOf(r) + e);
      if (o) {
        this._lastFocusedEntry = o, o.labelContainer.focus();
        return;
      }
    }
    const s = i(n);
    s && (this._lastFocusedEntry = s, s.labelContainer.focus());
  }
  updateVisibility(e, n) {
    if (typeof e == "string") {
      const i = e;
      for (const r of this._entries) r.id === i && this.updateVisibility(r, n);
    } else {
      const i = e,
        r = this.isHidden(i.id);
      r ? P1(i.container) : bw(i.container), n && this._onDidChangeEntryVisibility.fire({
        id: i.id,
        visible: !r
      }), this.markFirstLastVisibleEntry();
    }
  }
  saveState() {
    this.hidden.size > 0 ? this.storageService.store(Yir.HIDDEN_ENTRIES_KEY, JSON.stringify(Array.from(this.hidden.values())), 0, 0) : this.storageService.remove(Yir.HIDDEN_ENTRIES_KEY, 0);
  }
  sort() {
    const e = new Set(this._entries.map(o => o.id)),
      n = new Map(),
      i = new Map();
    for (let o = 0; o < this._entries.length; o++) {
      const a = this._entries[o];
      if (typeof a.priority.primary == "number" || !e.has(a.priority.primary.location.id)) n.set(a, o);else {
        const l = a.priority.primary.location.id;
        let c = i.get(l);
        if (!c) {
          for (const u of i.values()) if (u.has(l)) {
            c = u;
            break;
          }
          c || (c = new Map(), i.set(l, c));
        }
        c.set(a.id, a);
      }
    }
    const r = Array.from(n.keys());
    r.sort((o, a) => {
      if (o.alignment === a.alignment) {
        const l = typeof o.priority.primary == "number" ? o.priority.primary : o.priority.primary.location.priority,
          c = typeof a.priority.primary == "number" ? a.priority.primary : a.priority.primary.location.priority;
        return l !== c ? c - l : o.priority.secondary !== a.priority.secondary ? a.priority.secondary - o.priority.secondary : n.get(o) - n.get(a);
      }
      return o.alignment === 0 ? -1 : a.alignment === 0 ? 1 : 0;
    });
    let s;
    if (i.size > 0) {
      s = [];
      for (const o of r) {
        const a = i.get(o.id),
          l = a ? Array.from(a.values()) : void 0;
        l && s.push(...l.filter(c => Wul(c.priority.primary) && c.priority.primary.alignment === 0).sort((c, u) => u.priority.secondary - c.priority.secondary)), s.push(o), l && s.push(...l.filter(c => Wul(c.priority.primary) && c.priority.primary.alignment === 1).sort((c, u) => u.priority.secondary - c.priority.secondary)), i.delete(o.id);
      }
      for (const [, o] of i) s.push(...Array.from(o.values()).sort((a, l) => l.priority.secondary - a.priority.secondary));
    } else s = r;
    this._entries = s;
  }
  markFirstLastVisibleEntry() {
    this.doMarkFirstLastVisibleStatusbarItem(this.getEntries(0)), this.doMarkFirstLastVisibleStatusbarItem(this.getEntries(1));
  }
  doMarkFirstLastVisibleStatusbarItem(e) {
    let n, i;
    for (const r of e) r.container.classList.remove("first-visible-item", "last-visible-item"), !this.isHidden(r.id) && (n || (n = r), i = r);
    n?.container.classList.add("first-visible-item"), i?.container.classList.add("last-visible-item");
  }
};
gmb.HIDDEN_ENTRIES_KEY = "workbench.statusbar.hidden";
var j1E = gmb;
fu();
var $1E = class {
    update(t) {}
    dispose() {}
  },
  fzs = class extends at {
    constructor(t) {
      super(), this.onDidChangeEntryVisibility = sn.None, this._viewModel = this._register(new j1E(t.vscodeService));
    }
    getViewModel() {
      return this._viewModel;
    }
    addEntry(t, e, n, i) {
      return new $1E();
    }
    isEntryVisible(t) {
      return !1;
    }
    updateEntryVisibility(t, e) {}
    overrideEntry(t, e) {
      return at.None;
    }
    focus(t) {}
    focusNextEntry() {}
    focusPreviousEntry() {}
    isEntryFocused() {
      return !1;
    }
    overrideStyle(t) {
      return at.None;
    }
  };
fzs = Ae([F(0, Vu)], fzs);
async function H1E(t) {
  return t(dRe.None);
}
var W1E = class {
  withProgress(t, e, n) {
    return H1E(e);
  }
};
Cn(HS, W1E, 2), E(), qt(), Un(), Yqe();
var G1E = class {
    constructor() {
      this.groups = [], this.activeGroup = void 0, this.onDidAddGroup = sn.None, this.onDidChangeActiveGroup = sn.None, this.onWillDispose = sn.None;
    }
    layout(t, e, n, i) {}
  },
  q1E = class {
    constructor() {
      this.onDidCreate = sn.None, this.onDidDispose = sn.None;
    }
    getOrCreatePart(t) {
      return new G1E();
    }
    getPart() {}
    ensurePart() {
      return !1;
    }
    hasGroups() {
      return !1;
    }
    getFirstGroup() {}
    disposePart() {}
    forceLayout() {}
  };
Cn(Ppe, q1E, 2), E(), Un();
var z1E = class {
  show(t, e) {}
  showLastProvider(t) {}
  showAccessibleViewHelp() {}
  next() {}
  previous() {}
  navigateToCodeBlock(t) {}
  goToSymbol() {}
  disableHint() {}
  getPosition(t) {}
  setPosition(t, e, n) {}
  getLastPosition() {}
  getOpenAriaHint(t) {
    return null;
  }
  getCodeBlockContext() {}
  configureKeybindings(t) {}
  openHelpLink() {}
};
Cn(Uee, z1E, 2), E(), Ve(), Un(), E(), qt(), Lt(), Jf(), kt(), To();
var JXe = Qn("IEditorBreadcrumbsService"),
  Ire = class {
    constructor() {}
    static _stub(e) {
      return {
        bindTo(n) {
          const i = new Ze(),
            r = n.onDidChangeConfiguration(s => {
              s.affectsConfiguration(e) && i.fire(void 0);
            });
          return new class {
            constructor() {
              this.name = e, this.onDidChange = i.event;
            }
            getValue(s) {
              return s ? n.getValue(e, s) : n.getValue(e);
            }
            updateValue(s, o) {
              return o ? n.updateValue(e, s, o) : n.updateValue(e, s);
            }
            dispose() {
              r.dispose(), i.dispose();
            }
          }();
        }
      };
    }
  };
Ire.IsEnabled = Ire._stub("breadcrumbs.enabled"), Ire.UseQuickPick = Ire._stub("breadcrumbs.useQuickPick"), Ire.FilePath = Ire._stub("breadcrumbs.filePath"), Ire.SymbolPath = Ire._stub("breadcrumbs.symbolPath"), Ire.SymbolSortOrder = Ire._stub("breadcrumbs.symbolSortOrder"), Ire.Icons = Ire._stub("breadcrumbs.icons"), Ire.TitleScrollbarSizing = Ire._stub("workbench.editor.titleScrollbarSizing"), Ire.FileExcludes = Ire._stub("files.exclude");
var kpt = Ire;