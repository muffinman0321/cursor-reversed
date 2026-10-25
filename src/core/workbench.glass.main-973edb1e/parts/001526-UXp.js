function UXp(t) {
  const e = $Xp.safeParse(t);
  return e.success ? e.data : void 0;
}
function _gk(t) {
  if (!t) return [];
  try {
    return UXp(JSON.parse(t)) ?? [];
  } catch {
    return [];
  }
}
function Zwe(t) {
  if (!t) return [];
  const e = t.get(Fki, 1);
  return _gk(e);
}
function Oki(t, e) {
  t.store(Fki, JSON.stringify(e), 1, 0);
}
function aCt(t) {
  return t.createdFromBackgroundAgent?.bcId ?? t.composerId;
}
function VYr(t, e) {
  return t.includes(aCt(e)) || t.includes(e.composerId);
}
function bgk(t, e) {
  const n = e.allComposers.find(s => s.composerId === t);
  if (n) return !n.isArchived;
  const i = e.allComposers.find(s => s.createdFromBackgroundAgent?.bcId === t);
  if (i) return !i.isArchived;
  const r = e.backgroundComposers.find(s => s.bcId === t);
  return !!r && !r.isArchived;
}
function ygk(t, e) {
  return t.filter(n => bgk(n, e)).length;
}
function jXp({
  ids: t,
  oldAgentId: e,
  newAgentId: n
}) {
  if (e === n) return t;
  const i = t.indexOf(e);
  if (i === -1) return t;
  const r = t.filter(o => o !== e);
  if (r.includes(n)) return r;
  const s = [...r];
  return s.splice(i, 0, n), s;
}
var Fki,
  sEn,
  $Xp,
  TFe = L({
    "pinnedAgentsStorage.js"() {
      "use strict";

      E(), Ng(), Fki = "cursor/pinnedComposers", sEn = 75, $Xp = Ko.array(Ko.string());
    }
  });
function Sgk(t) {
  if (t && typeof t == "object" && "command" in t) {
    const e = t.command;
    return typeof e == "string" ? e : void 0;
  }
}
function kgk(t, e) {
  return pQp.has(t) ? !0 : t === St.RUN_TERMINAL_COMMAND_V2 ? MTa(Sgk(e)) : !1;
}
var Y7a,
  HXp,
  WXp,
  Bki,
  X7a,
  GXp,
  uot,
  rqe,
  Jwe,
  dot,
  kP,
  sG,
  qXp,
  zXp,
  Uki,
  jki,
  KYr,
  YYr,
  zGt,
  VGt,
  VXp,
  $ki,
  Q7a,
  oEn,
  Z7a,
  Hki,
  J7a,
  e8a,
  KGt,
  t8a,
  YGt,
  Wki,
  Jne,
  n8a,
  XGt,
  Gki,
  i8a,
  r8a,
  KXp,
  YXp,
  qki,
  hot,
  QGt,
  s8a,
  XYr,
  o8a,
  QYr,
  aEn,
  ZGt,
  a8a,
  lEn,
  XXp,
  l8a,
  zki,
  QXp,
  Vki,
  c8a,
  Q2e,
  ZYr,
  JYr,
  ZXp,
  eXr,
  cEn,
  Kki,
  tXr,
  nXr,
  uEn,
  JXp,
  Yki,
  dEn,
  Xki,
  hEn,
  eQp,
  u8a,
  d8a,
  tQp,
  nQp,
  h8a,
  JGt,
  pEn,
  p8a,
  m8a,
  f8a,
  pot,
  iXr,
  g8a,
  v8a,
  _8a,
  b8a,
  Z_e,
  iQp,
  mEn,
  rXr,
  fEn,
  sXr,
  oXr,
  rQp,
  sQp,
  oQp,
  aQp,
  lQp,
  cQp,
  y8a,
  uQp,
  S8a,
  dQp,
  k8a,
  w8a,
  hQp,
  wgk,
  pQp,
  mQp,
  fQp,
  Cgk,
  gQp,
  vQp,
  _Qp,
  bQp,
  yQp,
  SQp,
  kQp,
  wQp,
  aXr,
  Qki,
  eqt,
  C8a,
  CQp,
  TQp,
  EQp,
  T8a,
  lXr,
  cXr,
  E8a,
  IQp,
  xQp,
  gEn,
  AQp,
  RQp,
  vEn,
  I8a,
  x8a,
  A8a,
  R8a,
  PQp,
  uXr,
  Bg = L({
    "constants.js"() {
      "use strict";

      E(), Rt(), og(), Lu(), vs(), ba(), Oa(), TFe(), Y7a = "New Agent", HXp = 10, WXp = {
        none: "None",
        applying: "Applying",
        generating: "Generating",
        apply_pending: "Waiting to be applied",
        cancelled: "Cancelled",
        completed: "Completed",
        accepted: "Accepted",
        rejected: "Rejected",
        aborted: "Aborted",
        outdated: "Outdated"
      }, Bki = 1e5, X7a = 3, GXp = sEn, uot = 24, rqe = 4, Jwe = "transparent", dot = "transparent", kP = 10, sG = 6, qXp = 400, zXp = 400, Uki = 320, jki = 320, KYr = 800, YYr = 800, zGt = 20, VGt = 320, VXp = .9, $ki = 8, Q7a = 840, oEn = 450, Z7a = 5, Hki = "New Project", J7a = "Show Chat History", e8a = "Show Chat History (Editor)", KGt = "composer.startComposerPrompt2", t8a = "composer.startComposerPrompt", YGt = "composer.addfilestocomposer", Wki = "composer.addfilestonnewcomposer", Jne = "composer.showComposerHistory", n8a = "composer.showBackgroundAgentHistory", XGt = "composer.showComposerHistoryEditor", Gki = T0r, i8a = "composer.selectPreviousComposer", r8a = "composer.selectNextComposer", KXp = "composer.selectPreviousSubComposerTab", YXp = "composer.selectNextSubComposerTab", qki = "composer.addsymbolstonewcomposer", hot = "composer.addsymbolstocomposer", QGt = "aichat.newfollowupaction", s8a = "composer.fixerrormessage", XYr = "composer.openAsPane", o8a = "composer.openAsBar", QYr = "composer.openChatAsEditor", aEn = "composer.exportChatAsMd", ZGt = "composer.shareChat", a8a = "composer.forkSharedChat", lEn = "composer.copyRequestId", XXp = "composer.copyRequestIdFromPane", l8a = "composer.copyRequestIdFromEditor", zki = "composer.reportFeedback", QXp = "chat.openCursorSettings", Vki = "composer.cancelChat", c8a = "composer.resumeCurrentChat", Q2e = p4o, ZYr = "composer.updateTitle", JYr = "composer.updateStatus", ZXp = "composer.cycleMode", eXr = "composer.toggleChatAsEditor", cEn = "composer.closeComposerTab", Kki = "composer.closeOtherComposerTabs", tXr = "composer.previousChatTab", nXr = "composer.nextChatTab", uEn = "composer.openModelToggle", JXp = "composer.cycleModel", Yki = "composer.cycleModelParameter", dEn = "composer.openModeMenu", Xki = "composer.openAddContextMenu", hEn = "composer.openComposer", eQp = "composer.openComposerFromNotification", u8a = "composer.acceptPendingFromNotification", d8a = "composer.rejectPendingFromNotification", tQp = "composer.approveCloudApprovalFromNotification", nQp = "composer.denyCloudApprovalFromNotification", h8a = "composer.getComposerHandleById", JGt = "composer.cancelComposerStep", pEn = "composer.acceptComposerStep", p8a = "composer.approvePendingShellToolDecision", m8a = "composer.approvePendingShellToolDecisionAllowlist", f8a = "composer.skipPendingShellToolDecision", pot = "composer.cancelComposerStepInputFocused", iXr = "composer.cancelTerminalToolCall", g8a = "composer.toggleVoiceDictation", v8a = "composer.resetMode", _8a = "composer.triggerCreateWorktreeButton", b8a = "composer.clearComposerTabs", Z_e = "composer.createNewComposerTab", iQp = "workbench.action.backgroundComposer.createNewComposerTab", mEn = "composer.duplicateChat", rXr = "composer.renameChat", fEn = "composer.sendToAgent", sXr = "composer.handleBugBotDeeplink", oXr = "composer.handleBugBotMultipleDeeplinks", rQp = "composer.focusComposer", sQp = "composer.openTerminalInWorktree", oQp = "composer.find.focus", aQp = "composer.find.hide", lQp = "composer.find.next", cQp = "composer.find.previous", y8a = "composer.getOrderedSelectedComposerIds", uQp = "workbench.action.chat.open", S8a = "workbench.action.chat.testOpenWithPrompt", dQp = "composer.testNotification", k8a = "Chat", w8a = yt.files, hQp = "workbench.panel.composerChatViewPane", wgk = [NUo.ITERATE], pQp = new Set([St.WEB_SEARCH, St.WEB_FETCH, St.LIST_DIR, St.LIST_DIR_V2, St.RIPGREP_SEARCH, St.RIPGREP_RAW_SEARCH, St.SEMANTIC_SEARCH_FULL, St.FILE_SEARCH, St.GLOB_FILE_SEARCH, St.READ_SEMSEARCH_FILES, St.SEARCH_SYMBOLS, St.GO_TO_DEFINITION, St.READ_FILE, St.READ_FILE_V2, St.TODO_READ, St.FETCH_RULES, St.READ_LINTS, St.AWAIT, St.GET_MCP_TOOLS]), mQp = dt.CtrlCmd | Xe.KeyL, fQp = dt.CtrlCmd | Xe.KeyI, Cgk = dt.CtrlCmd | dt.Shift | Xe.KeyL, gQp = dt.CtrlCmd | dt.Shift | Xe.KeyL, vQp = dt.CtrlCmd | dt.Shift | Xe.KeyD, _Qp = dt.CtrlCmd | dt.Shift | Xe.Enter, bQp = 5, yQp = 12, SQp = 100, kQp = 200, wQp = 240, aXr = 3.5, Qki = "var(--composer-human-message-content-padding-block, 8px)", eqt = "var(--composer-human-message-line-height, 22px)", C8a = `calc(${eqt} * ${aXr})`, CQp = aXr % 1 + 1, TQp = `calc(${eqt} * ${CQp} + ${Qki})`, EQp = 12, T8a = 1, lXr = "cursorAuth/onboardingDate", cXr = "cursorAuth/changeManagementCodeSnippets", E8a = "cursorAuth/workspaceOpenedDate", IQp = "cmdK.resolveConflictInCmdK", xQp = "composer.resolveAllConflictsInChat", gEn = "composer.showViewMenu", AQp = "developer.openAgentTranscript", RQp = "developer.simulateSlowProviderToggle", vEn = "developer.exportChat", I8a = "developer.importChat", x8a = "developer.bulkImportChats", A8a = [Z_e, "composer.createNewWithPrevContext", "workbench.action.backgroundComposer.createNewComposerWithPrevContext", iQp, n8a, "workbench.action.backgroundComposer.showBackgroundAgentHistory"], R8a = 0, PQp = 14, uXr = "pane";
    }
  }),
  P8a,
  MQp,
  DQp,
  NQp,
  dXr,
  hXr,
  Tgk = L({
    "referencesWidget.js"() {
      "use strict";

      E(), qn(), w0e(), wRe(), pb(), qt(), Oa(), Ve(), Yi(), Rr(), db1(), A0e(), Js(), AC(), b4(), Pm(), fb1(), Yve(), Lt(), kt(), nu(), Xf(), g2(), jl(), uSt(), v0e(), kc(), Jve(), fo(), gb1(), gu(), na(), vs(), g1(), BT(), Bg(), P8a = class Juy {
        constructor(e, n) {
          this._editor = e, this._model = n, this._decorations = new Map(), this._decorationIgnoreSet = new Set(), this._callOnDispose = new Pt(), this._callOnModelChange = new Pt(), this._callOnDispose.add(this._editor.onDidChangeModel(() => this._onModelChanged())), this._onModelChanged();
        }
        dispose() {
          this._callOnModelChange.dispose(), this._callOnDispose.dispose(), this.removeDecorations();
        }
        _onModelChanged() {
          this._callOnModelChange.clear();
          const e = this._editor.getModel();
          if (e) {
            for (const n of this._model.references) if (n.uri.toString() === e.uri.toString()) {
              this._addDecorations(n.parent);
              return;
            }
          }
        }
        _addDecorations(e) {
          if (!this._editor.hasModel()) return;
          this._callOnModelChange.add(this._editor.getModel().onDidChangeDecorations(() => this._onDecorationChanged()));
          const n = [],
            i = [];
          for (let r = 0, s = e.children.length; r < s; r++) {
            const o = e.children[r];
            this._decorationIgnoreSet.has(o.id) || o.uri.toString() === this._editor.getModel().uri.toString() && (n.push({
              range: o.range,
              options: Juy.DecorationOptions
            }), i.push(r));
          }
          this._editor.changeDecorations(r => {
            const s = r.deltaDecorations([], n);
            for (let o = 0; o < s.length; o++) this._decorations.set(s[o], e.children[i[o]]);
          });
        }
        _onDecorationChanged() {
          const e = [],
            n = this._editor.getModel();
          if (n) {
            for (const [i, r] of this._decorations) {
              const s = n.getDecorationRange(i);
              if (!s) continue;
              let o = !1;
              if (!zt.equalsRange(s, r.range)) {
                if (zt.spansMultipleLines(s)) o = !0;else {
                  const a = r.range.endColumn - r.range.startColumn,
                    l = s.endColumn - s.startColumn;
                  a !== l && (o = !0);
                }
                o ? (this._decorationIgnoreSet.add(r.id), e.push(i)) : r.range = s;
              }
            }
            for (let i = 0, r = e.length; i < r; i++) this._decorations.delete(e[i]);
            this._editor.removeDecorations(e);
          }
        }
        removeDecorations() {
          this._editor.removeDecorations([...this._decorations.keys()]), this._decorations.clear();
        }
      }, P8a.DecorationOptions = eg.register({
        description: "reference-decoration",
        stickiness: 1,
        className: "reference-decoration"
      }), MQp = P8a, DQp = class {
        constructor() {
          this.ratio = .7, this.heightInLines = 18;
        }
        static fromJSON(t) {
          let e, n;
          try {
            const i = JSON.parse(t);
            e = i.ratio, n = i.heightInLines;
          } catch {}
          return {
            ratio: e || .7,
            heightInLines: n || 18
          };
        }
      }, NQp = class extends LHe {}, dXr = class {
        constructor(t) {
          this.labelService = t, this.disposables = new Pt();
        }
        getDragURI(t) {
          return t instanceof z8t ? t.uri.toString() : t instanceof OHe ? PZ(t.uri, t.range).toString() : null;
        }
        getDragLabel(t) {
          return t.length === 0 ? void 0 : t.map(n => this.labelService.getUriBasenameLabel(n.uri)).join(", ");
        }
        onDragStart(t, e) {
          if (!e.dataTransfer) return;
          const i = t.elements.map(r => this.getDragURI(r)).filter(Boolean);
          i.length && (e.dataTransfer.setData(dF.RESOURCES, JSON.stringify(i)), e.dataTransfer.setData(dF.TEXT, i.join(`
`)));
        }
        onDragOver() {
          return !1;
        }
        drop() {}
        dispose() {
          this.disposables.dispose();
        }
      }, dXr = Ae([F(0, Kp)], dXr), hXr = class extends Znt {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(t, {
            showFrame: !1,
            showArrow: !0,
            isResizeable: !0,
            isAccessible: !0,
            supportOnTitleClick: !0
          }, s), this._defaultTreeKeyboardSupport = e, this.layoutData = n, this._textModelResolverService = r, this._instantiationService = s, this._peekViewService = o, this._uriLabel = a, this._keybindingService = l, this._outlineModelService = c, this.composerService = u, this._textModelService = d, this._disposeOnNewModel = new Pt(), this._callOnDispose = new Pt(), this._onDidSelectReference = new Ze(), this.onDidSelectReference = this._onDidSelectReference.event, this._dim = new ed(0, 0), this._isClosing = !1, this._applyTheme(i.getColorTheme()), this._callOnDispose.add(i.onDidColorThemeChange(this._applyTheme.bind(this))), this._peekViewService.addExclusiveWidget(t, this), this.create();
        }
        get isClosing() {
          return this._isClosing;
        }
        dispose() {
          this._isClosing = !0, this.setModel(void 0), this._callOnDispose.dispose(), this._disposeOnNewModel.dispose(), Bc(this._preview), Bc(this._previewNotAvailableMessage), Bc(this._tree), Bc(this._previewModelReference), this._splitView.dispose(), super.dispose();
        }
        _applyTheme(t) {
          const e = t.getColor(Ybn) || hs.transparent;
          this.style({
            arrowColor: e,
            frameColor: e,
            headerBackgroundColor: t.getColor(L8t) || hs.transparent,
            primaryHeadingColor: t.getColor(O8t),
            secondaryHeadingColor: t.getColor(F8t)
          });
        }
        show(t) {
          super.show(t, this.layoutData.heightInLines || 18);
        }
        focusOnReferenceTree() {
          this._tree.domFocus();
        }
        focusOnPreviewEditor() {
          this._preview.focus();
        }
        isPreviewEditorFocused() {
          return this._preview.hasTextFocus();
        }
        getPreviewEditor() {
          return this._preview;
        }
        _onTitleClick(t) {
          this._preview && this._preview.getModel() && this._onDidSelectReference.fire({
            element: this._getFocusedReference(),
            kind: t.ctrlKey || t.metaKey || t.altKey ? "side" : "open",
            source: "title"
          });
        }
        _fillHead(t, e) {
          if (super._fillHead(t, e), !this._actionbarWidget) return;
          const n = new rl("peekview.composer", D(1222, null), `peekview-composer-button ${ni.asClassName(yt.symbolMethod)}`, !0, () => {
            this._openReferencesInComposer();
          });
          this._disposables.add(n), this._actionbarWidget.push(n, {
            label: !1,
            icon: !0,
            index: 0
          });
        }
        async _openReferencesInComposer() {
          if (!this._model) return;
          const t = [];
          for (const n of this._model.groups) {
            const i = n.uri;
            for (const r of n.children) {
              let s;
              s = await Zna(this._textModelService, i, new zt({
                startLineNumber: r.range.startLineNumber - Z7a,
                startColumn: 1,
                endLineNumber: r.range.endLineNumber + Z7a + 1,
                endColumn: 1
              })), s && t.push(s);
            }
          }
          const e = await this.composerService.createComposer({});
          e && t.length > 0 && this.composerService.addCodeSelectionsWithInlineMentionsBatch(e.composerId, t, "editor"), this.dispose();
        }
        _fillBody(t) {
          this.setCssClass("reference-zone-widget"), this._messageContainer = gr(t, wi("div.messages")), P1(this._messageContainer), this._splitView = new kRe(t, {
            orientation: D_.HORIZONTAL
          }), this._previewContainer = gr(t, wi("div.preview.inline"));
          const e = {
            scrollBeyondLastLine: !1,
            scrollbar: {
              verticalScrollbarSize: 14,
              horizontal: "auto",
              useShadows: !0,
              verticalHasArrows: !1,
              horizontalHasArrows: !1,
              alwaysConsumeMouseWheel: !0
            },
            overviewRulerLanes: 2,
            fixedOverflowWidgets: !0,
            minimap: {
              enabled: !1
            }
          };
          this._preview = this._instantiationService.createInstance(Kve, this._previewContainer, e, {}, this.editor), P1(this._previewContainer), this._previewNotAvailableMessage = this._instantiationService.createInstance(sB, D(1223, null), oR, sB.DEFAULT_CREATION_OPTIONS, null, !1, !1), this._treeContainer = gr(t, wi("div.ref-tree.inline"));
          const n = {
            keyboardSupport: this._defaultTreeKeyboardSupport,
            accessibilityProvider: new Umh(),
            keyboardNavigationLabelProvider: this._instantiationService.createInstance(iMr),
            identityProvider: new Fmh(),
            openOnSingleClick: !0,
            selectionNavigation: !0,
            overrideStyles: {
              listBackground: RPr
            },
            dnd: this._instantiationService.createInstance(dXr)
          };
          this._defaultTreeKeyboardSupport && this._callOnDispose.add(X0(this._treeContainer, "keydown", r => {
            r.equals(Xe.Escape) && (this._keybindingService.dispatchEvent(r, r.target), r.stopPropagation());
          }, !0)), this._tree = this._instantiationService.createInstance(NQp, "ReferencesWidget", this._treeContainer, new Omh(), [this._instantiationService.createInstance(V8t), this._instantiationService.createInstance(Una)], this._instantiationService.createInstance(nMr), n), this._splitView.addView({
            onDidChange: sn.None,
            element: this._previewContainer,
            minimumSize: 200,
            maximumSize: Number.MAX_VALUE,
            layout: r => {
              this._preview.layout({
                height: this._dim.height,
                width: r
              });
            }
          }, B8.Distribute), this._splitView.addView({
            onDidChange: sn.None,
            element: this._treeContainer,
            minimumSize: 100,
            maximumSize: Number.MAX_VALUE,
            layout: r => {
              this._treeContainer.style.height = `${this._dim.height}px`, this._treeContainer.style.width = `${r}px`, this._tree.layout(this._dim.height, r);
            }
          }, B8.Distribute), this._disposables.add(this._splitView.onDidSashChange(() => {
            this._dim.width && (this.layoutData.ratio = this._splitView.getViewSize(0) / this._dim.width);
          }, void 0));
          const i = (r, s) => {
            r instanceof OHe && (s === "show" && this._revealReference(r, !1), this._onDidSelectReference.fire({
              element: r,
              kind: s,
              source: "tree"
            }));
          };
          this._disposables.add(this._tree.onDidOpen(r => {
            r.sideBySide ? i(r.element, "side") : r.editorOptions.pinned ? i(r.element, "goto") : i(r.element, "show");
          })), P1(this._treeContainer);
        }
        _onWidth(t) {
          this._dim && this._doLayoutBody(this._dim.height, t);
        }
        _doLayoutBody(t, e) {
          super._doLayoutBody(t, e), this._dim = new ed(e, t), this.layoutData.heightInLines = this._viewZone ? this._viewZone.heightInLines : this.layoutData.heightInLines, this._splitView.layout(e), this._splitView.resizeView(0, e * this.layoutData.ratio);
        }
        setSelection(t) {
          return this._revealReference(t, !0).then(() => {
            this._model && (this._tree.setSelection([t]), this._tree.setFocus([t]));
          });
        }
        setModel(t) {
          return this._disposeOnNewModel.clear(), this._model = t, this._model ? this._onNewModel() : Promise.resolve();
        }
        _onNewModel() {
          return this._model ? this._model.isEmpty ? (this.setTitle(""), this._messageContainer.innerText = D(1224, null), bw(this._messageContainer), Promise.resolve(void 0)) : (P1(this._messageContainer), this._decorationsManager = new MQp(this._preview, this._model), this._disposeOnNewModel.add(this._decorationsManager), this._disposeOnNewModel.add(this._model.onDidChangeReferenceRange(t => this._tree.rerender(t))), this._disposeOnNewModel.add(this._preview.onMouseDown(t => {
            const {
              event: e,
              target: n
            } = t;
            if (e.detail !== 2) return;
            const i = this._getFocusedReference();
            i && this._onDidSelectReference.fire({
              element: {
                uri: i.uri,
                range: n.range
              },
              kind: e.ctrlKey || e.metaKey || e.altKey ? "side" : "open",
              source: "editor"
            });
          })), this.container.classList.add("results-loaded"), bw(this._treeContainer), bw(this._previewContainer), this._splitView.layout(this._dim.width), this.focusOnReferenceTree(), this._tree.setInput(this._model.groups.length === 1 ? this._model.groups[0] : this._model)) : Promise.resolve(void 0);
        }
        _getFocusedReference() {
          const [t] = this._tree.getFocus();
          if (t instanceof OHe) return t;
          if (t instanceof z8t && t.children.length > 0) return t.children[0];
        }
        async revealReference(t) {
          await this._revealReference(t, !1), this._onDidSelectReference.fire({
            element: t,
            kind: "goto",
            source: "tree"
          });
        }
        async _revealReference(t, e) {
          if (this._revealedReference === t) return;
          if (this._revealedReference = t, t.uri.scheme !== Mt.inMemory) {
            const s = await this._textModelResolverService.createModelReference(t.uri);
            try {
              const o = s.object.textEditorModel,
                a = await this._outlineModelService.getOrCreate(o, Qs.None),
                c = jmh(a.getTopLevelSymbols(), 7).reduce((u, d) => (d.kind === 11 || d.kind === 5 || d.kind === 4) && (u === null || d.level > u.level) && zt.lift(d.range).containsRange(zt.lift(t.range)) ? d : u, null);
              this.setTitle(_8(t.uri), this._uriLabel.getUriLabel(Dc(t.uri)) + (c !== null ? " > " + c.name : ""));
            } finally {
              s.dispose();
            }
          } else this.setTitle(D(1225, null));
          const n = this._textModelResolverService.createModelReference(t.uri);
          this._tree.getInput() === t.parent ? this._tree.reveal(t) : (e && this._tree.reveal(t.parent), await this._tree.expand(t.parent), this._tree.reveal(t));
          const i = await n;
          if (!this._model) {
            i.dispose();
            return;
          }
          Bc(this._previewModelReference);
          const r = i.object;
          if (r) {
            const s = this._preview.getModel() === r.textEditorModel ? 0 : 1,
              o = zt.lift(t.range).collapseToStart();
            this._previewModelReference = i, this._preview.setModel(r.textEditorModel), this._preview.setSelection(o), this._preview.revealRangeInCenter(o, s);
          } else this._preview.setModel(this._previewNotAvailableMessage), i.dispose();
        }
      }, hXr = Ae([F(3, Ul), F(4, zh), F(5, _n), F(6, hui), F(7, Kp), F(8, Nl), F(9, P0e), F(10, ep), F(11, zh)], hXr);
    }
  });
function tqt(t, e) {
  const n = Hta(t);
  if (!n) return;
  const i = Z2e.get(n);
  i && e(i);
}