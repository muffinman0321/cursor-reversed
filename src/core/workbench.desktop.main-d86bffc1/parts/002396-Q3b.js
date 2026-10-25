function Q3b(e, t, n, i, r, s, o, a) {
  const c = t.id;
  return IS(() => {
    const l = {
      isNotebook: yNp(),
      runCurrentlyActiveCell: SNp
    };
    return _e(F9o.Provider, {
      value: l,
      get children() {
        return _e(Z3b, {
          id: c,
          onClose: n,
          delegate: r,
          setEditor: o,
          lexicalEditor: s,
          onFocusChange: a
        });
      }
    });
  }, e, i);
}
BTe();
function J3b() {
  return new W9e();
}
function eBb(e, t) {
  return {
    delegate: J3b(),
    inputBoxDelegate: new hbe(),
    initText: e ?? "",
    selections: t ?? [],
    images: []
  };
}
var YYo = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.id = e, this.keybindingService = t, this.codeEditorService = n, this.editorService = i, this.instantiationService = r, this.commandService = s, this.contextKeyService = o, this.cmdKStateService = a, this.bigContainer = null;
    const c = mn.editorPromptBarFocused.bindTo(o);
    this._domNode = ze("div.inlineDiffViewZone"), this._domNode.style.minHeight = "62px", this._domNode.style.overflow = "hidden";
    try {
      this._register(Q3b(this._domNode, this, () => {
        this.cmdKStateService.removePromptBar(this.id);
      }, this.instantiationService, this, () => this.editor, l => {
        this.editor = l;
      }, l => {
        c.set(l);
      }));
    } catch (l) {
      console.error("[PromptBarViewZone] Failed to render widget:", l), this.dispose();
    }
  }
  dispose() {
    super.dispose();
  }
  registerBigContainer(e) {
    if (this.bigContainer = e, e) try {
      e.scrollHeight > 5e3 && (console.warn("[PromptBarViewZone] Container height exceeds limit:", e.scrollHeight), e.style.maxHeight = "5000px", e.style.overflow = "auto");
    } catch (t) {
      console.error("[PromptBarViewZone] Error setting container constraints:", t);
    }
  }
  getDomNode() {
    return this._domNode;
  }
};
YYo = re([C(1, Yr), C(2, ic), C(3, hn), C(4, wt), C(5, Wn), C(6, Tn), C(7, hB)], YYo), dn(), nt(), Na(), $i(), wi(), Ui(), Sn(), BTe();
var XYo = "editor.action.resizePromptBar",
  tBb = class extends Ka {
    constructor() {
      super({
        id: cis,
        label: "Undo Lexical",
        alias: "Undo Lexical",
        precondition: void 0
      });
    }
    run(e, t, n) {
      nOe.get(t)?.undoLexical(n.historyState, n.promptBarId);
    }
  };
vo(tBb);
var nBb = class extends Ka {
  constructor() {
    super({
      id: lis,
      label: "Redo Lexical",
      alias: "Redo Lexical",
      precondition: void 0
    });
  }
  run(e, t, n) {
    nOe.get(t)?.redoLexical(n.historyState, n.promptBarId);
  }
};
vo(nBb);
var iBb = class extends Ka {
  constructor() {
    super({
      id: hSi,
      label: "Render View Zone",
      alias: "Render View Zone",
      precondition: void 0
    });
  }
  run(e, t, n) {
    nOe.get(t)?.render();
  }
};
vo(iBb);
var rBb = class extends Ka {
  constructor() {
    super({
      id: XYo,
      label: "Resize All Heights",
      alias: "Resize All Heights",
      precondition: void 0
    });
  }
  run(e, t) {
    nOe.get(t)?.resizeAllHeights();
  }
};
vo(rBb);
function ZYo(e) {
  const t = e.bigContainer;
  return Math.max(62, (t?.scrollHeight ?? 0) + 6);
}
var nOe = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this._instantiationService = t, this._reactiveStorageService = n, this._editorService = i, this.contextKeyService = r, this._codeEditorService = s, this.commandService = o, this.configurationService = a, this.inlineDiffService = c, this._diffChangeSourceRegistry = l, this.cmdKStateService = u, this.viewZoneCache = {}, this.overlayWidgetCache = {}, this.oldDecorationIds = [], this._editor = e, this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this._register(this.configurationService.onDidChangeConfiguration(g => {
      g.affectsConfiguration(lMe) && this.render(this._editor);
    })), this._editorHasPromptBar = mn.editorHasPromptBar.bindTo(this.contextKeyService);
    const h = new Map(),
      p = g => {
        const f = this._diffChangeSourceRegistry.getDescriptorById(g.diffId ?? "");
        if (f) h.set(g.id, {
          r: {
            ...f.descriptor.currentRange
          },
          id: g.id
        });else {
          const v = h.get(g.id);
          h.set(g.id, {
            r: v?.r || null,
            id: g.id
          });
        }
        this.render();
      };
    this._register(this.cmdKStateService.onPropertyChanged(g => {})), this._register(this.cmdKStateService.onPromptBarAdded(p)), this._register(this.cmdKStateService.onPromptBarRemoved(g => {
      h.delete(g.id), this.render();
    })), this._register(this.cmdKStateService.onDiffAttachmentChanged(g => {
      const f = h.get(g.id);
      let v = f?.r;
      if (Sl.isEqual(this._editor.getModel()?.uri, g.uri) && g.diffId === void 0 && f && v) {
        const y = this._editor.getModel()?.deltaDecorations([g.currentRangeDecorationId], [{
          range: {
            startLineNumber: v.startLineNumber,
            endLineNumber: v.endLineNumberExclusive - 1,
            startColumn: 1,
            endColumn: this._editor.getModel()?.getLineMaxColumn(v.endLineNumberExclusive - 1) ?? 1
          },
          options: {
            description: "promptBar-tracking-range",
            isWholeLine: !0
          }
        }])[0];
        y !== void 0 && this.cmdKStateService.updatePromptBar(g.id, "currentRangeDecorationId", y), v = null;
      }
      const b = this._diffChangeSourceRegistry.getDescriptorById(g.diffId ?? "");
      b ? h.set(g.id, {
        r: {
          ...b.descriptor.currentRange
        },
        id: g.id
      }) : h.set(g.id, {
        r: v,
        id: g.id
      }), this.render();
    })), this._register(this._editor.onDidChangeModel(() => {
      this.render();
    })), this._register(this._editor.onDidScrollChange(() => {
      this.updateTops();
    })), this._register(this._codeEditorService.onCodeEditorAdd(g => {
      this.render(g);
    })), this._register(this._codeEditorService.onCodeEditorRemove(() => {
      this.render();
    })), this._register(this._editor.onDidChangeModelContent(g => {
      this.render(), this.resizeAllHeights();
    }));
  }
  static get(e) {
    return e.getContribution(nOe.ID);
  }
  updateTops() {
    const e = this._editor.getModel();
    if (!e) return;
    const t = this._editor.getScrollTop();
    let n = !1;
    for (const i of this.cmdKStateService.getPromptBars()) if (i.editorId === this._editor.getId() && i.visible !== !1) {
      const s = this.inlineDiffService.getPromptBarCurrentRange(i, e)?.endLineNumberExclusive ?? 2,
        o = this.viewZoneCache[i.id];
      if (o === void 0) continue;
      const a = o.getDomNode();
      if (a === void 0) continue;
      const c = Math.min(120, ZYo(o) ?? 0),
        l = ZYo(o) ?? 0,
        u = parseInt(a.style.top);
      if (isNaN(u)) continue;
      const h = this._editor.getTopForLineNumber(s);
      if (t > u + l - c && t < h) {
        n = !0, this.releaseViewZoneStackingContext();
        const p = Math.min(t - (l - c), h - l);
        this.cmdKStateService.updatePromptBar(i.id, "top", p - u);
      } else this.cmdKStateService.updatePromptBar(i.id, "top", void 0);
    }
    n || this.reenableStackingContext();
  }
  releaseViewZoneStackingContext() {
    const e = Object.keys(this.viewZoneCache)[0],
      n = this.viewZoneCache[e]?.getDomNode()?.parentElement?.parentElement;
    n && n.classList.contains("lines-content") && n.style.contain === "strict" && n.style.transform === "translate3d(0px, 0px, 0px)" && (n.style.contain = "none", n.style.transform = "none");
  }
  reenableStackingContext() {
    const e = Object.keys(this.viewZoneCache)[0],
      n = this.viewZoneCache[e]?.getDomNode()?.parentElement?.parentElement;
    n && n.classList.contains("lines-content") && n.style.contain === "none" && n.style.transform === "none" && (n.style.contain = "strict", n.style.transform = "translate3d(0px, 0px, 0px)");
  }
  undoLexical(e, t) {
    const n = this.viewZoneCache[t];
    n?.editor && Efr(n.editor, e);
  }
  redoLexical(e, t) {
    const n = this.viewZoneCache[t];
    n.editor && Tfr(n.editor, e);
  }
  resizeAllHeights() {
    this._editor.changeViewZones(e => {
      for (const t in this.viewZoneCache) {
        const n = this.viewZoneCache[t].viewZoneId;
        n !== void 0 && e.layoutZone(n);
      }
    });
  }
  render(e) {
    const t = this.configurationService.getValue(lMe),
      n = this._editor;
    if (this._editor === void 0 || e !== void 0 && e.getId() !== this._editor.getId()) return;
    let i = !1;
    const r = this.cmdKStateService.getPromptBars();
    for (const s of r) if (s.editorId === n.getId() && s.uri.toString() === n.getModel()?.uri.toString()) i = !0;else if (s.editorId) {
      const o = this._codeEditorService.listCodeEditors();
      if (!o.map(a => a.getId()).includes(s.editorId)) {
        const a = o.find(c => Sl.isEqual(c.getModel()?.uri, s.uri))?.getId() ?? n.getId();
        this.cmdKStateService.updatePromptBar(s.id, "editorId", a), i = !0;
      }
    }
    this._editorHasPromptBar.set(i), this._editor.hasModel() && this._editor.changeViewZones(s => {
      const o = this._editor.getWhitespaces(),
        a = new Set(),
        c = [];
      for (const l of this.cmdKStateService.getPromptBars()) {
        if (l === void 0) continue;
        const u = l.uri.toString() === this._editor.getModel()?.uri.toString();
        if (u && l.diffId === void 0) {
          const h = this.inlineDiffService.getPromptBarCurrentRange(l, n.getModel());
          c.push({
            range: {
              startLineNumber: h?.startLineNumber ?? 1,
              startColumn: 1,
              endLineNumber: (h?.endLineNumberExclusive ?? 2) - 1,
              endColumn: 1
            },
            options: {
              description: "inline-diff-pending",
              className: t ? "inline-diff-pending" : "inline-diff-pending-unthemed",
              isWholeLine: !0
            }
          });
        }
        if (l.visible !== !1 && u) {
          a.add(l.id);
          const h = this.overlayWidgetCache[l.id];
          h && (this._editor.removeOverlayWidget(h), h.dispose(), delete this.overlayWidgetCache[l.id]);
          const p = this.viewZoneCache[l.id]?.viewZoneId;
          if (!o.some(f => f.id === p)) {
            const f = l.editorId === void 0,
              v = l.editorId !== this._editor.getId();
            if (f) this.cmdKStateService.updatePromptBar(l.id, "editorId", this._editor.getId()), this._editorHasPromptBar.set(!0);else if (v) continue;
            let b;
            try {
              b = this._instantiationService.createInstance(YYo, l.id);
            } catch (O) {
              console.info("error", O);
              continue;
            }
            this._register(b), this.commandService.executeCommand(Rzo.ID);
            const y = this.cmdKStateService,
              w = this._editor.getModel(),
              E = this.inlineDiffService.getPromptBarCurrentRange(l, w)?.startLineNumber ?? 1,
              x = b.getDomNode(),
              A = this.inlineDiffService,
              M = l.id,
              D = {
                get afterLineNumber() {
                  const O = y.getPromptBar(M);
                  return (A.getPromptBarCurrentRange(O, w)?.startLineNumber ?? E) - 1;
                },
                get heightInPx() {
                  return ZYo(b);
                },
                domNode: x,
                ordinal: kis,
                showInHiddenAreas: !0,
                showEvenWhenNotInViewport: !0,
                afterColumnAffinity: 1
              };
            this.viewZoneCache[l.id] = b;
            const L = s.addZone(D);
            b.viewZoneId = L;
          }
        }
      }
      this.oldDecorationIds = this._editor.deltaDecorations(this.oldDecorationIds, c);
      for (const l in this.viewZoneCache) if (!a.has(l)) {
        const u = this.viewZoneCache[l],
          h = u.viewZoneId;
        h !== void 0 && (Object.keys(this.viewZoneCache).length === 1 && this.reenableStackingContext(), s.removeZone(h)), Promise.resolve().then(() => u.dispose()), delete this.viewZoneCache[l], this.cmdKStateService.getPromptBar(l)?.uri.scheme === "vscode-notebook-cell" && this.cmdKStateService.updatePromptBar(l, "editorId", void 0), this._editorService.activeEditorPane?.focus();
      }
      for (const l in this.overlayWidgetCache) if (!a.has(l)) {
        const u = this.overlayWidgetCache[l];
        this._editor.removeOverlayWidget(u), u.dispose(), delete this.overlayWidgetCache[l];
      }
    });
  }
};
nOe.ID = "editor.contrib.promptBarController", nOe = re([C(1, wt), C(2, Co), C(3, hn), C(4, Tn), C(5, ic), C(6, Wn), C(7, qt), C(8, QD), C(9, sH), C(10, hB)], nOe), vp(nOe.ID, nOe, 3), I(), Lr(), xo(), Cc(), kd(), wd(), Ih(), Qkt(), ni(), wi(), Tg(), ya(), Nu(), jl(), we(), di(), NC(), tr(), Wi(), $i();
var Zfr;
async function OOp(e, t, n) {
  const i = e.getPosition(),
    r = e.getModel();
  return r === null || i === null ? [] : (await Y1e(() => s8e(n.definitionProvider, r, i, !1, ur.None))).slice(0, t);
}
var FOp = his,
  QYo = class RQm extends bx {
    constructor() {
      super({
        id: FOp,
        precondition: mn.hasCodeActionsProvider,
        title: RQm.LABEL,
        menu: [{
          id: Le.EditorContext,
          group: "navigation",
          order: 1.5
        }, {
          id: Le.MenubarGoMenu,
          precondition: null,
          group: "4_symbol_nav",
          order: 5
        }],
        metadata: {
          description: "Add Symbol to Current Chat..."
        }
      });
    }
    async runEditorCommand(t, n) {
      const i = t.get(Wn),
        r = t.get(sl),
        s = await OOp(n, 3, r);
      await i.executeCommand(Ret, {
        locationLinks: s
      }, "chat");
    }
  };
QYo.id = FOp, QYo.LABEL = "Add Symbol to Current Chat";
var sBb = QYo;
Ye(sBb);
var BOp = pis,
  JYo = class MQm extends bx {
    constructor() {
      super({
        id: BOp,
        precondition: mn.hasCodeActionsProvider,
        title: MQm.LABEL,
        menu: [{
          id: Le.EditorContext,
          group: "navigation",
          order: 1.6
        }, {
          id: Le.MenubarGoMenu,
          precondition: null,
          group: "4_symbol_nav",
          order: 6
        }],
        metadata: {
          description: "Add Symbol to New Chat..."
        }
      });
    }
    async runEditorCommand(t, n) {
      const i = t.get(Wn),
        r = t.get(sl),
        s = await OOp(n, 3, r);
      await i.executeCommand(aLn, {
        locationLinks: s
      }, "chat");
    }
  };
JYo.id = BOp, JYo.LABEL = "Add Symbol to New Chat";
var oBb = JYo;
Ye(oBb), Ye((Zfr = class extends vt {
  constructor() {
    super({
      id: Zfr.id,
      title: {
        value: "Go to Definition From Chat Response",
        original: "Go to Definition From Chat Response"
      }
    }), this.globalCancellationTokenSources = [];
  }
  async run(e, t, n, i) {
    const r = e.get(ic),
      s = e.get(sl),
      o = e.get(wc),
      a = e.get(ei);
    if (i) {
      await eXo(r, t);
      return;
    }
    const c = (async () => {
        let g, f;
        const v = new We();
        try {
          for (; this.globalCancellationTokenSources.length > 2;) {
            const D = this.globalCancellationTokenSources.shift();
            D?.cancel(), D?.dispose();
          }
          const b = new So();
          this.globalCancellationTokenSources.push(b), f = setTimeout(() => b.cancel(), 5e3), g = await o.createModelReference(t.uri);
          const y = g.object.textEditorModel,
            E = await s8e(s.definitionProvider, y, new Yn(t.range.startLineNumber, t.range.endColumn - 1), !1, b.token),
            [x] = E;
          if (x === void 0) return;
          const M = (await vV(o.createModelReference(x.uri), v)).object.textEditorModel;
          return {
            location: x,
            value: M.getValueInRange(x.range)
          };
        } catch {
          return;
        } finally {
          g?.dispose(), v.dispose(), clearTimeout(f);
        }
      })(),
      l = await Promise.race([c, new Promise(g => setTimeout(() => g("timeout"), 500))]);
    l === "timeout" || l === void 0 ? await eXo(r, t) : await eXo(r, l.location);
    let u;
    if (l !== "timeout" && l !== void 0 ? u = l : l === "timeout" && (u = await c), u === void 0) return;
    let h = u.location.range.startLineNumber,
      p = u.value;
    if (u.value.includes(" ") || u.value.includes(`
`)) {
      const g = u.value.split(`
`);
      let f = !1;
      for (let v = 0; v < g.length; v++) if (g[v].includes(n.symbolSearchString)) {
        p = n.symbolSearchString, h += v, f = !0;
        break;
      }
      f || (p = g[0]);
    }
    return new GGt({
      relativeWorkspacePath: a.asRelativePath(u.location.uri),
      roughLineNumber: h,
      symbolSearchString: p
    });
  }
}, Zfr.id = h8c, Zfr));
async function eXo(e, t) {
  await e.openCodeEditor({
    resource: t.uri,
    options: {
      selection: {
        startColumn: t.range.startColumn,
        startLineNumber: t.range.startLineNumber
      }
    }
  }, null);
}
var UOp = class DQm extends bx {
  constructor() {
    super({
      id: DQm.ID,
      title: {
        value: "Create Rule",
        original: "Create Rule"
      },
      precondition: mn.hasNonEmptySelection,
      menu: [{
        id: Le.EditorContext,
        group: "navigation",
        order: 20
      }],
      metadata: {
        description: "Create a cursor rule from the highlighted text"
      }
    });
  }
  async runEditorCommand(t, n) {
    const i = t.get(BR),
      r = t.get(pi),
      s = t.get(ei),
      o = t.get(Mi),
      a = t.get(hn),
      c = n.getModel();
    if (!c) {
      r.warn("Open a file to create a cursor rule.");
      return;
    }
    const l = n.getSelection();
    if (!l || l.isEmpty()) {
      r.warn("Select the text you want to turn into a rule.");
      return;
    }
    const u = c.getValueInRange(l).trim();
    if (u.length === 0) {
      r.warn("Highlight some text before creating a rule.");
      return;
    }
    if (!s.getWorkspaceFolder(c.uri)) {
      r.warn("Open a workspace folder to store cursor rules.");
      return;
    }
    const p = s.asRelativePath(c.uri) ?? void 0,
      g = cBb(u, p),
      f = await lBb(g, i, o);
    try {
      const v = await i.createRule(f, u, !1);
      r.notify({
        severity: _i.Info,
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
                resource: v,
                options: {
                  pinned: !0
                }
              });
            }
          }]
        }
      });
    } catch (v) {
      const b = v instanceof Error ? v.message : String(v);
      r.error(`Failed to create rule: ${b}`);
    }
  }
};
UOp.ID = "cursor.createRuleFromSelection";
var aBb = UOp;
Ye(aBb);
function cBb(e, t) {
  const r = e.toLowerCase().replace(/['"`]/g, "").replace(/[^a-z0-9\s-]/g, " ").trim().split(/\s+/).filter(Boolean).slice(0, 6).join("-"),
    s = t ? t.split("/").filter(Boolean).slice(0, 3).join("-") : "rule";
  return ((r.length > 0 ? r : s) || "rule").slice(0, 12).replace(/-+/g, "-");
}
async function lBb(e, t, n) {
  const i = e || "rule";
  let r = i,
    s = 1;
  for (; await n.exists(t.getRuleUri(r, !1));) r = `${i}-${s++}`;
  return r;
}
I(), ut();
var oI;
(e => {
  e.accessibilityHelpTitle = k(885, null), e.openingDocs = k(886, null), e.readonlyDiffEditor = k(887, null), e.editableDiffEditor = k(888, null), e.readonlyEditor = k(889, null), e.editableEditor = k(890, null), e.defaultWindowTitleIncludesEditorState = k(891, null), e.defaultWindowTitleExcludingEditorState = k(892, null), e.toolbar = k(893, null), e.changeConfigToOnMac = k(894, null), e.changeConfigToOnWinLinux = k(895, null), e.auto_on = k(896, null), e.auto_off = k(897, null), e.screenReaderModeEnabled = k(898, null), e.screenReaderModeDisabled = k(899, null), e.tabFocusModeOnMsg = k(900, null, "<keybinding:editor.action.toggleTabFocusMode>"), e.tabFocusModeOffMsg = k(901, null, "<keybinding:editor.action.toggleTabFocusMode>"), e.stickScroll = k(902, null, "<keybinding:editor.action.focusStickyDebugConsole>"), e.suggestActions = k(903, null, "<keybinding:editor.action.triggerSuggest>"), e.acceptSuggestAction = k(904, null, "<keybinding:acceptSelectedSuggestion>"), e.toggleSuggestionFocus = k(905, null, "<keybinding:focusSuggestion>", "<keybinding:toggleSuggestionFocus>"), e.codeFolding = k(906, null, "<keybinding:editor.toggleFold>"), e.intellisense = k(907, null, "<keybinding:editor.action.triggerSuggest>"), e.showOrFocusHover = k(908, null, "<keybinding:editor.action.showHover>"), e.goToSymbol = k(909, null, "<keybinding:workbench.action.gotoSymbol>"), e.showAccessibilityHelpAction = k(910, null), e.listSignalSounds = k(911, null), e.listAlerts = k(912, null), e.quickChat = k(913, null, "<keybinding:workbench.action.quickchat.toggle>"), e.startDebugging = k(914, null, "<keybinding:workbench.action.debug.start>"), e.setBreakpoint = k(915, null, "<keybinding:editor.debug.action.toggleInlineBreakpoint>"), e.addToWatch = k(916, null, "<keybinding:editor.debug.action.selectionToWatch>"), e.debugExecuteSelection = k(917, null, "<keybinding:editor.debug.action.selectionToRepl>"), e.chatEditorModification = k(918, null), e.chatEditorRequestInProgress = k(919, null), e.chatEditActions = k(920, null, "<keybinding:chatEditor.action.navigatePrevious>", "<keybinding:chatEditor.action.navigateNext>", "<keybinding:chatEditor.action.acceptHunk>", "<keybinding:chatEditor.action.undoHunk>", "<keybinding:chatEditor.action.toggleDiff>");
})(oI || (oI = {}));
var $Op;
(e => {
  e.inspectTokensAction = k(921, null);
})($Op || ($Op = {}));
var HOp;
(e => {
  e.gotoLineActionLabel = k(922, null);
})(HOp || (HOp = {}));
var WOp;
(e => {
  e.helpQuickAccessActionLabel = k(923, null);
})(WOp || (WOp = {}));
var GOp;
(e => {
  e.quickCommandActionLabel = k(924, null), e.quickCommandHelp = k(925, null);
})(GOp || (GOp = {}));
var jOp;
(e => {
  e.quickOutlineActionLabel = k(926, null), e.quickOutlineByCategoryActionLabel = k(927, null);
})(jOp || (jOp = {}));
var VOp;
(e => {
  e.editorViewAccessibleLabel = k(928, null);
})(VOp || (VOp = {}));
var qOp;
(e => {
  e.toggleHighContrast = k(929, null);
})(qOp || (qOp = {}));
var zOp;
(e => {
  e.bulkEditServiceSummary = k(930, null);
})(zOp || (zOp = {})), I(), I(), a_(), mi(), I();
var uBb = {
  id: "cursor-markdown-agent-links",
  sanitizeSchema: {
    protocols: {
      href: ["cursor.agent"]
    }
  }
};
I(), OW();
var dBb = {
  id: "cursor-markdown-app-links",
  sanitizeSchema: {
    protocols: {
      href: [sw.urlProtocol]
    }
  }
};
yAs(N0o), yAs(uBb), yAs(dBb), CFv(), I(), ms(), nt(), I(), ut(), I(), ut(), br(), ii(), Zp(), Bg(), F3(), pr(), V_(), Xa(), iAo(), I();