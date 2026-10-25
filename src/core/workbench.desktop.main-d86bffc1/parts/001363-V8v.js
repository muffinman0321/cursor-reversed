function V8v(e, t) {
  return NBu.has(e) ? !0 : e === ct.RUN_TERMINAL_COMMAND_V2 ? Mnu(j8v(t)) : !1;
}
var _Ys,
  uBu,
  dBu,
  tLn,
  bYs,
  hBu,
  n8e,
  tLe,
  lhe,
  i8e,
  OI,
  n4,
  pBu,
  mBu,
  nLn,
  iLn,
  Y$i,
  X$i,
  Gkt,
  jkt,
  gBu,
  rLn,
  yYs,
  hWt,
  pWt,
  SYs,
  kYs,
  wYs,
  Vkt,
  CYs,
  qkt,
  sLn,
  xq,
  TYs,
  zkt,
  oLn,
  EYs,
  IYs,
  fBu,
  vBu,
  aLn,
  Ret,
  Kkt,
  xYs,
  Z$i,
  AYs,
  Q$i,
  mWt,
  gWt,
  RYs,
  fWt,
  _Bu,
  MYs,
  cLn,
  bBu,
  lLn,
  DYs,
  rbe,
  J$i,
  eHi,
  yBu,
  tHi,
  vWt,
  uLn,
  nHi,
  iHi,
  _Wt,
  SBu,
  rHi,
  bWt,
  dLn,
  yWt,
  kBu,
  PYs,
  LYs,
  wBu,
  CBu,
  NYs,
  Ykt,
  SWt,
  OYs,
  FYs,
  BYs,
  r8e,
  sHi,
  UYs,
  $Ys,
  HYs,
  WYs,
  goe,
  TBu,
  kWt,
  oHi,
  wWt,
  GYs,
  jYs,
  EBu,
  IBu,
  xBu,
  ABu,
  RBu,
  MBu,
  VYs,
  DBu,
  qYs,
  PBu,
  zYs,
  KYs,
  LBu,
  q8v,
  NBu,
  OBu,
  FBu,
  z8v,
  BBu,
  UBu,
  $Bu,
  HBu,
  WBu,
  GBu,
  jBu,
  VBu,
  aHi,
  hLn,
  Xkt,
  YYs,
  qBu,
  zBu,
  KBu,
  XYs,
  cHi,
  lHi,
  ZYs,
  YBu,
  XBu,
  CWt,
  ZBu,
  QBu,
  TWt,
  QYs,
  JYs,
  eXs,
  tXs,
  JBu,
  e5u,
  Tg = W({
    "constants.js"() {
      "use strict";

      I(), mi(), qm(), uu(), Si(), xo(), Hr(), Aet(), _Ys = "New Agent", uBu = 10, dBu = {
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
      }, tLn = 1e5, bYs = 3, hBu = K$i, n8e = 24, tLe = 4, lhe = "transparent", i8e = "transparent", OI = 10, n4 = 6, pBu = 400, mBu = 400, nLn = 320, iLn = 320, Y$i = 800, X$i = 800, Gkt = 20, jkt = 320, gBu = .9, rLn = 8, yYs = 840, hWt = 450, pWt = 5, SYs = "New Project", kYs = "Show Chat History", wYs = "Show Chat History (Editor)", Vkt = "composer.startComposerPrompt2", CYs = "composer.startComposerPrompt", qkt = "composer.addfilestocomposer", sLn = "composer.addfilestonnewcomposer", xq = "composer.showComposerHistory", TYs = "composer.showBackgroundAgentHistory", zkt = "composer.showComposerHistoryEditor", oLn = mSi, EYs = "composer.selectPreviousComposer", IYs = "composer.selectNextComposer", fBu = "composer.selectPreviousSubComposerTab", vBu = "composer.selectNextSubComposerTab", aLn = "composer.addsymbolstonewcomposer", Ret = "composer.addsymbolstocomposer", Kkt = "aichat.newfollowupaction", xYs = "composer.fixerrormessage", Z$i = "composer.openAsPane", AYs = "composer.openAsBar", Q$i = "composer.openChatAsEditor", mWt = "composer.exportChatAsMd", gWt = "composer.shareChat", RYs = "composer.forkSharedChat", fWt = "composer.copyRequestId", _Bu = "composer.copyRequestIdFromPane", MYs = "composer.copyRequestIdFromEditor", cLn = "composer.reportFeedback", bBu = "chat.openCursorSettings", lLn = "composer.cancelChat", DYs = "composer.resumeCurrentChat", rbe = mis, J$i = "composer.updateTitle", eHi = "composer.updateStatus", yBu = "composer.cycleMode", tHi = "composer.toggleChatAsEditor", vWt = "composer.closeComposerTab", uLn = "composer.closeOtherComposerTabs", nHi = "composer.previousChatTab", iHi = "composer.nextChatTab", _Wt = "composer.openModelToggle", SBu = "composer.cycleModel", rHi = "composer.cycleModelParameter", bWt = "composer.openModeMenu", dLn = "composer.openAddContextMenu", yWt = "composer.openComposer", kBu = "composer.openComposerFromNotification", PYs = "composer.acceptPendingFromNotification", LYs = "composer.rejectPendingFromNotification", wBu = "composer.approveCloudApprovalFromNotification", CBu = "composer.denyCloudApprovalFromNotification", NYs = "composer.getComposerHandleById", Ykt = "composer.cancelComposerStep", SWt = "composer.acceptComposerStep", OYs = "composer.approvePendingShellToolDecision", FYs = "composer.approvePendingShellToolDecisionAllowlist", BYs = "composer.skipPendingShellToolDecision", r8e = "composer.cancelComposerStepInputFocused", sHi = "composer.cancelTerminalToolCall", UYs = "composer.toggleVoiceDictation", $Ys = "composer.resetMode", HYs = "composer.triggerCreateWorktreeButton", WYs = "composer.clearComposerTabs", goe = "composer.createNewComposerTab", TBu = "workbench.action.backgroundComposer.createNewComposerTab", kWt = "composer.duplicateChat", oHi = "composer.renameChat", wWt = "composer.sendToAgent", GYs = "composer.handleBugBotDeeplink", jYs = "composer.handleBugBotMultipleDeeplinks", EBu = "composer.focusComposer", IBu = "composer.openTerminalInWorktree", xBu = "composer.find.focus", ABu = "composer.find.hide", RBu = "composer.find.next", MBu = "composer.find.previous", VYs = "composer.getOrderedSelectedComposerIds", DBu = "workbench.action.chat.open", qYs = "workbench.action.chat.testOpenWithPrompt", PBu = "composer.testNotification", zYs = "Chat", KYs = Oe.files, LBu = "workbench.panel.composerChatViewPane", q8v = [lHs.ITERATE], NBu = new Set([ct.WEB_SEARCH, ct.WEB_FETCH, ct.LIST_DIR, ct.LIST_DIR_V2, ct.RIPGREP_SEARCH, ct.RIPGREP_RAW_SEARCH, ct.SEMANTIC_SEARCH_FULL, ct.FILE_SEARCH, ct.GLOB_FILE_SEARCH, ct.READ_SEMSEARCH_FILES, ct.SEARCH_SYMBOLS, ct.GO_TO_DEFINITION, ct.READ_FILE, ct.READ_FILE_V2, ct.TODO_READ, ct.FETCH_RULES, ct.READ_LINTS, ct.AWAIT, ct.GET_MCP_TOOLS]), OBu = Me.CtrlCmd | ve.KeyL, FBu = Me.CtrlCmd | ve.KeyI, z8v = Me.CtrlCmd | Me.Shift | ve.KeyL, BBu = Me.CtrlCmd | Me.Shift | ve.KeyL, UBu = Me.CtrlCmd | Me.Shift | ve.KeyD, $Bu = Me.CtrlCmd | Me.Shift | ve.Enter, HBu = 5, WBu = 12, GBu = 100, jBu = 200, VBu = 240, aHi = 3.5, hLn = "var(--composer-human-message-content-padding-block, 8px)", Xkt = "var(--composer-human-message-line-height, 22px)", YYs = `calc(${Xkt} * ${aHi})`, qBu = aHi % 1 + 1, zBu = `calc(${Xkt} * ${qBu} + ${hLn})`, KBu = 12, XYs = 1, cHi = "cursorAuth/onboardingDate", lHi = "cursorAuth/changeManagementCodeSnippets", ZYs = "cursorAuth/workspaceOpenedDate", YBu = "cmdK.resolveConflictInCmdK", XBu = "composer.resolveAllConflictsInChat", CWt = "composer.showViewMenu", ZBu = "developer.openAgentTranscript", QBu = "developer.simulateSlowProviderToggle", TWt = "developer.exportChat", QYs = "developer.importChat", JYs = "developer.bulkImportChats", eXs = [goe, "composer.createNewWithPrevContext", "workbench.action.backgroundComposer.createNewComposerWithPrevContext", TBu, TYs, "workbench.action.backgroundComposer.showBackgroundAgentHistory"], tXs = 0, JBu = 14, e5u = "pane";
    }
  }),
  nXs,
  t5u,
  n5u,
  i5u,
  uHi,
  dHi,
  K8v = W({
    "referencesWidget.js"() {
      "use strict";

      I(), Jt(), UY(), I$(), Tm(), Ct(), Hr(), we(), hi(), Ui(), fYg(), E$(), rr(), Av(), jT(), jl(), yYg(), UU(), ut(), nt(), ao(), xu(), Em(), us(), $Xe(), BY(), lo(), Ese(), Lr(), csl(), zo(), Ar(), Si(), Ty(), iT(), Tg(), nXs = class IXm {
        constructor(t, n) {
          this._editor = t, this._model = n, this._decorations = new Map(), this._decorationIgnoreSet = new Set(), this._callOnDispose = new We(), this._callOnModelChange = new We(), this._callOnDispose.add(this._editor.onDidChangeModel(() => this._onModelChanged())), this._onModelChanged();
        }
        dispose() {
          this._callOnModelChange.dispose(), this._callOnDispose.dispose(), this.removeDecorations();
        }
        _onModelChanged() {
          this._callOnModelChange.clear();
          const t = this._editor.getModel();
          if (t) {
            for (const n of this._model.references) if (n.uri.toString() === t.uri.toString()) {
              this._addDecorations(n.parent);
              return;
            }
          }
        }
        _addDecorations(t) {
          if (!this._editor.hasModel()) return;
          this._callOnModelChange.add(this._editor.getModel().onDidChangeDecorations(() => this._onDecorationChanged()));
          const n = [],
            i = [];
          for (let r = 0, s = t.children.length; r < s; r++) {
            const o = t.children[r];
            this._decorationIgnoreSet.has(o.id) || o.uri.toString() === this._editor.getModel().uri.toString() && (n.push({
              range: o.range,
              options: IXm.DecorationOptions
            }), i.push(r));
          }
          this._editor.changeDecorations(r => {
            const s = r.deltaDecorations([], n);
            for (let o = 0; o < s.length; o++) this._decorations.set(s[o], t.children[i[o]]);
          });
        }
        _onDecorationChanged() {
          const t = [],
            n = this._editor.getModel();
          if (n) {
            for (const [i, r] of this._decorations) {
              const s = n.getDecorationRange(i);
              if (!s) continue;
              let o = !1;
              if (!_t.equalsRange(s, r.range)) {
                if (_t.spansMultipleLines(s)) o = !0;else {
                  const a = r.range.endColumn - r.range.startColumn,
                    c = s.endColumn - s.startColumn;
                  a !== c && (o = !0);
                }
                o ? (this._decorationIgnoreSet.add(r.id), t.push(i)) : r.range = s;
              }
            }
            for (let i = 0, r = t.length; i < r; i++) this._decorations.delete(t[i]);
            this._editor.removeDecorations(t);
          }
        }
        removeDecorations() {
          this._editor.removeDecorations([...this._decorations.keys()]), this._decorations.clear();
        }
      }, nXs.DecorationOptions = Zd.register({
        description: "reference-decoration",
        stickiness: 1,
        className: "reference-decoration"
      }), t5u = nXs, n5u = class {
        constructor() {
          this.ratio = .7, this.heightInLines = 18;
        }
        static fromJSON(e) {
          let t, n;
          try {
            const i = JSON.parse(e);
            t = i.ratio, n = i.heightInLines;
          } catch {}
          return {
            ratio: t || .7,
            heightInLines: n || 18
          };
        }
      }, i5u = class extends qU {}, uHi = class {
        constructor(e) {
          this.labelService = e, this.disposables = new We();
        }
        getDragURI(e) {
          return e instanceof bvt ? e.uri.toString() : e instanceof ZMe ? q3(e.uri, e.range).toString() : null;
        }
        getDragLabel(e) {
          return e.length === 0 ? void 0 : e.map(n => this.labelService.getUriBasenameLabel(n.uri)).join(", ");
        }
        onDragStart(e, t) {
          if (!t.dataTransfer) return;
          const i = e.elements.map(r => this.getDragURI(r)).filter(Boolean);
          i.length && (t.dataTransfer.setData(CM.RESOURCES, JSON.stringify(i)), t.dataTransfer.setData(CM.TEXT, i.join(`
`)));
        }
        onDragOver() {
          return !1;
        }
        drop() {}
        dispose() {
          this.disposables.dispose();
        }
      }, uHi = re([C(0, pc)], uHi), dHi = class extends KMe {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
          super(e, {
            showFrame: !1,
            showArrow: !0,
            isResizeable: !0,
            isAccessible: !0,
            supportOnTitleClick: !0
          }, s), this._defaultTreeKeyboardSupport = t, this.layoutData = n, this._textModelResolverService = r, this._instantiationService = s, this._peekViewService = o, this._uriLabel = a, this._keybindingService = c, this._outlineModelService = l, this.composerService = u, this._textModelService = h, this._disposeOnNewModel = new We(), this._callOnDispose = new We(), this._onDidSelectReference = new be(), this.onDidSelectReference = this._onDidSelectReference.event, this._dim = new Pc(0, 0), this._isClosing = !1, this._applyTheme(i.getColorTheme()), this._callOnDispose.add(i.onDidColorThemeChange(this._applyTheme.bind(this))), this._peekViewService.addExclusiveWidget(e, this), this.create();
        }
        get isClosing() {
          return this._isClosing;
        }
        dispose() {
          this._isClosing = !0, this.setModel(void 0), this._callOnDispose.dispose(), this._disposeOnNewModel.dispose(), Oo(this._preview), Oo(this._previewNotAvailableMessage), Oo(this._tree), Oo(this._previewModelReference), this._splitView.dispose(), super.dispose();
        }
        _applyTheme(e) {
          const t = e.getColor(f0e) || Ri.transparent;
          this.style({
            arrowColor: t,
            frameColor: t,
            headerBackgroundColor: e.getColor(DXe) || Ri.transparent,
            primaryHeadingColor: e.getColor(PXe),
            secondaryHeadingColor: e.getColor(LXe)
          });
        }
        show(e) {
          super.show(e, this.layoutData.heightInLines || 18);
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
        _onTitleClick(e) {
          this._preview && this._preview.getModel() && this._onDidSelectReference.fire({
            element: this._getFocusedReference(),
            kind: e.ctrlKey || e.metaKey || e.altKey ? "side" : "open",
            source: "title"
          });
        }
        _fillHead(e, t) {
          if (super._fillHead(e, t), !this._actionbarWidget) return;
          const n = new dr("peekview.composer", k(1222, null), `peekview-composer-button ${Ft.asClassName(Oe.symbolMethod)}`, !0, () => {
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
          const e = [];
          for (const n of this._model.groups) {
            const i = n.uri;
            for (const r of n.children) {
              let s;
              s = await GEi(this._textModelService, i, new _t({
                startLineNumber: r.range.startLineNumber - pWt,
                startColumn: 1,
                endLineNumber: r.range.endLineNumber + pWt + 1,
                endColumn: 1
              })), s && e.push(s);
            }
          }
          const t = await this.composerService.createComposer({});
          t && e.length > 0 && this.composerService.addCodeSelectionsWithInlineMentionsBatch(t.composerId, e, "editor"), this.dispose();
        }
        _fillBody(e) {
          this.setCssClass("reference-zone-widget"), this._messageContainer = Ze(e, ze("div.messages")), xp(this._messageContainer), this._splitView = new $V(e, {
            orientation: Ap.HORIZONTAL
          }), this._previewContainer = Ze(e, ze("div.preview.inline"));
          const t = {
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
          this._preview = this._instantiationService.createInstance(M6, this._previewContainer, t, {}, this.editor), xp(this._previewContainer), this._previewNotAvailableMessage = this._instantiationService.createInstance(wD, k(1223, null), ky, wD.DEFAULT_CREATION_OPTIONS, null, !1, !1), this._treeContainer = Ze(e, ze("div.ref-tree.inline"));
          const n = {
            keyboardSupport: this._defaultTreeKeyboardSupport,
            accessibilityProvider: new asl(),
            keyboardNavigationLabelProvider: this._instantiationService.createInstance(mTi),
            identityProvider: new ssl(),
            openOnSingleClick: !0,
            selectionNavigation: !0,
            overrideStyles: {
              listBackground: gkn
            },
            dnd: this._instantiationService.createInstance(uHi)
          };
          this._defaultTreeKeyboardSupport && this._callOnDispose.add(Xp(this._treeContainer, "keydown", r => {
            r.equals(ve.Escape) && (this._keybindingService.dispatchEvent(r, r.target), r.stopPropagation());
          }, !0)), this._tree = this._instantiationService.createInstance(i5u, "ReferencesWidget", this._treeContainer, new rsl(), [this._instantiationService.createInstance(yvt), this._instantiationService.createInstance(Ups)], this._instantiationService.createInstance(pTi), n), this._splitView.addView({
            onDidChange: It.None,
            element: this._previewContainer,
            minimumSize: 200,
            maximumSize: Number.MAX_VALUE,
            layout: r => {
              this._preview.layout({
                height: this._dim.height,
                width: r
              });
            }
          }, _R.Distribute), this._splitView.addView({
            onDidChange: It.None,
            element: this._treeContainer,
            minimumSize: 100,
            maximumSize: Number.MAX_VALUE,
            layout: r => {
              this._treeContainer.style.height = `${this._dim.height}px`, this._treeContainer.style.width = `${r}px`, this._tree.layout(this._dim.height, r);
            }
          }, _R.Distribute), this._disposables.add(this._splitView.onDidSashChange(() => {
            this._dim.width && (this.layoutData.ratio = this._splitView.getViewSize(0) / this._dim.width);
          }, void 0));
          const i = (r, s) => {
            r instanceof ZMe && (s === "show" && this._revealReference(r, !1), this._onDidSelectReference.fire({
              element: r,
              kind: s,
              source: "tree"
            }));
          };
          this._disposables.add(this._tree.onDidOpen(r => {
            r.sideBySide ? i(r.element, "side") : r.editorOptions.pinned ? i(r.element, "goto") : i(r.element, "show");
          })), xp(this._treeContainer);
        }
        _onWidth(e) {
          this._dim && this._doLayoutBody(this._dim.height, e);
        }
        _doLayoutBody(e, t) {
          super._doLayoutBody(e, t), this._dim = new Pc(t, e), this.layoutData.heightInLines = this._viewZone ? this._viewZone.heightInLines : this.layoutData.heightInLines, this._splitView.layout(t), this._splitView.resizeView(0, t * this.layoutData.ratio);
        }
        setSelection(e) {
          return this._revealReference(e, !0).then(() => {
            this._model && (this._tree.setSelection([e]), this._tree.setFocus([e]));
          });
        }
        setModel(e) {
          return this._disposeOnNewModel.clear(), this._model = e, this._model ? this._onNewModel() : Promise.resolve();
        }
        _onNewModel() {
          return this._model ? this._model.isEmpty ? (this.setTitle(""), this._messageContainer.innerText = k(1224, null), Jg(this._messageContainer), Promise.resolve(void 0)) : (xp(this._messageContainer), this._decorationsManager = new t5u(this._preview, this._model), this._disposeOnNewModel.add(this._decorationsManager), this._disposeOnNewModel.add(this._model.onDidChangeReferenceRange(e => this._tree.rerender(e))), this._disposeOnNewModel.add(this._preview.onMouseDown(e => {
            const {
              event: t,
              target: n
            } = e;
            if (t.detail !== 2) return;
            const i = this._getFocusedReference();
            i && this._onDidSelectReference.fire({
              element: {
                uri: i.uri,
                range: n.range
              },
              kind: t.ctrlKey || t.metaKey || t.altKey ? "side" : "open",
              source: "editor"
            });
          })), this.container.classList.add("results-loaded"), Jg(this._treeContainer), Jg(this._previewContainer), this._splitView.layout(this._dim.width), this.focusOnReferenceTree(), this._tree.setInput(this._model.groups.length === 1 ? this._model.groups[0] : this._model)) : Promise.resolve(void 0);
        }
        _getFocusedReference() {
          const [e] = this._tree.getFocus();
          if (e instanceof ZMe) return e;
          if (e instanceof bvt && e.children.length > 0) return e.children[0];
        }
        async revealReference(e) {
          await this._revealReference(e, !1), this._onDidSelectReference.fire({
            element: e,
            kind: "goto",
            source: "tree"
          });
        }
        async _revealReference(e, t) {
          if (this._revealedReference === e) return;
          if (this._revealedReference = e, e.uri.scheme !== ft.inMemory) {
            const s = await this._textModelResolverService.createModelReference(e.uri);
            try {
              const o = s.object.textEditorModel,
                a = await this._outlineModelService.getOrCreate(o, ur.None),
                l = Hps(a.getTopLevelSymbols(), 7).reduce((u, h) => (h.kind === 11 || h.kind === 5 || h.kind === 4) && (u === null || h.level > u.level) && _t.lift(h.range).containsRange(_t.lift(e.range)) ? h : u, null);
              this.setTitle(_D(e.uri), this._uriLabel.getUriLabel(fl(e.uri)) + (l !== null ? " > " + l.name : ""));
            } finally {
              s.dispose();
            }
          } else this.setTitle(k(1225, null));
          const n = this._textModelResolverService.createModelReference(e.uri);
          this._tree.getInput() === e.parent ? this._tree.reveal(e) : (t && this._tree.reveal(e.parent), await this._tree.expand(e.parent), this._tree.reveal(e));
          const i = await n;
          if (!this._model) {
            i.dispose();
            return;
          }
          Oo(this._previewModelReference);
          const r = i.object;
          if (r) {
            const s = this._preview.getModel() === r.textEditorModel ? 0 : 1,
              o = _t.lift(e.range).collapseToStart();
            this._previewModelReference = i, this._preview.setModel(r.textEditorModel), this._preview.setSelection(o), this._preview.revealRangeInCenter(o, s);
          } else this._preview.setModel(this._previewNotAvailableMessage), i.dispose();
        }
      }, dHi = re([C(3, Gr), C(4, wc), C(5, wt), C(6, l9t), C(7, pc), C(8, Yr), C(9, Tse), C(10, Hh), C(11, wc)], dHi);
    }
  });
function Zkt(e, t) {
  const n = Khs(e);
  if (!n) return;
  const i = uhe.get(n);
  i && t(i);
}
var Met,
  uhe,
  hHi = W({
    "referencesController.js"() {
      "use strict";

      I(), gn(), ii(), Hr(), we(), kd(), ya(), rr(), UU(), E$(), ut(), wi(), Sn(), dn(), nt(), ob(), Em(), tr(), Vn(), $Xe(), K8v(), wd(), sf(), Met = new Mt("referenceSearchVisible", !1, k(1216, null)), uhe = class {
        constructor(e, t, n, i, r, s, o, a) {
          this._defaultTreeKeyboardSupport = e, this._editor = t, this._editorService = i, this._notificationService = r, this._instantiationService = s, this._storageService = o, this._configurationService = a, this._disposables = new We(), this._requestIdPool = 0, this._ignoreModelChangeEvent = !1, this._referenceSearchVisible = Met.bindTo(n);
        }
        static get(e) {
          return e.getContribution(uhe.ID);
        }
        dispose() {
          this._referenceSearchVisible.reset(), this._disposables.dispose(), this._widget?.dispose(), this._model?.dispose(), this._widget = void 0, this._model = void 0;
        }
        getWidget() {
          return this._widget;
        }
        toggleWidget(e, t, n) {
          let i;
          if (this._widget && (i = this._widget.position), this.closeWidget(), i && e.containsPosition(i)) return;
          this._peekMode = n, this._referenceSearchVisible.set(!0), this._disposables.add(this._editor.onDidChangeModelLanguage(() => {
            this.closeWidget();
          })), this._disposables.add(this._editor.onDidChangeModel(() => {
            this._ignoreModelChangeEvent || this.closeWidget();
          }));
          const r = "peekViewLayout",
            s = n5u.fromJSON(this._storageService.get(r, 0, "{}"));
          this._widget = this._instantiationService.createInstance(dHi, this._editor, this._defaultTreeKeyboardSupport, s), this._widget.setTitle(k(1217, null)), this._widget.show(e), this._disposables.add(this._widget.onDidClose(() => {
            t.cancel(), this._widget ? (this._storageService.store(r, JSON.stringify(this._widget.layoutData), 0, 1), this._widget.isClosing || this.closeWidget(), this._widget = void 0) : this.closeWidget();
          })), this._disposables.add(this._widget.onDidSelectReference(a => {
            const {
              element: c,
              kind: l
            } = a;
            if (c) switch (l) {
              case "open":
                (a.source !== "editor" || !this._configurationService.getValue("editor.stablePeek")) && this.openReference(c, !1, !1);
                break;
              case "side":
                this.openReference(c, !0, !1);
                break;
              case "goto":
                n ? this._gotoReference(c, !0) : this.openReference(c, !1, !0);
                break;
            }
          }));
          const o = ++this._requestIdPool;
          t.then(a => {
            if (o !== this._requestIdPool || !this._widget) {
              a.dispose();
              return;
            }
            return this._model?.dispose(), this._model = a, this._widget.setModel(this._model).then(() => {
              if (this._widget && this._model && this._editor.hasModel()) {
                this._model.isEmpty ? this._widget.setMetaTitle("") : this._widget.setMetaTitle(k(1218, null, this._model.title, this._model.references.length));
                const c = this._editor.getModel().uri,
                  l = new Yn(e.startLineNumber, e.startColumn),
                  u = this._model.nearestReference(c, l);
                if (u) return this._widget.setSelection(u).then(() => {
                  this._widget && this._editor.getOption(91) === "editor" && this._widget.focusOnPreviewEditor();
                });
              }
            });
          }, a => {
            this._notificationService.error(a);
          });
        }
        changeFocusBetweenPreviewAndReferences() {
          this._widget && (this._widget.isPreviewEditorFocused() ? this._widget.focusOnReferenceTree() : this._widget.focusOnPreviewEditor());
        }
        async goToNextOrPreviousReference(e) {
          if (!this._editor.hasModel() || !this._model || !this._widget) return;
          const t = this._widget.position;
          if (!t) return;
          const n = this._model.nearestReference(this._editor.getModel().uri, t);
          if (!n) return;
          const i = this._model.nextOrPreviousReference(n, e),
            r = this._editor.hasTextFocus(),
            s = this._widget.isPreviewEditorFocused();
          await this._widget.setSelection(i), await this._gotoReference(i, !1), r ? this._editor.focus() : this._widget && s && this._widget.focusOnPreviewEditor();
        }
        async revealReference(e) {
          !this._editor.hasModel() || !this._model || !this._widget || (await this._widget.revealReference(e));
        }
        closeWidget(e = !0) {
          this._widget?.dispose(), this._model?.dispose(), this._referenceSearchVisible.reset(), this._disposables.clear(), this._widget = void 0, this._model = void 0, e && this._editor.focus(), this._requestIdPool += 1;
        }
        _gotoReference(e, t) {
          this._widget?.hide(), this._ignoreModelChangeEvent = !0;
          const n = _t.lift(e.range).collapseToStart();
          return this._editorService.openCodeEditor({
            resource: e.uri,
            options: {
              selection: n,
              selectionSource: "code.jump",
              pinned: t
            }
          }, this._editor).then(i => {
            if (this._ignoreModelChangeEvent = !1, !i || !this._widget) {
              this.closeWidget();
              return;
            }
            if (this._editor === i) this._widget.show(n), this._widget.focusOnReferenceTree();else {
              const r = uhe.get(i),
                s = this._model.clone();
              this.closeWidget(), i.focus(), r?.toggleWidget(n, Vb(o => Promise.resolve(s)), this._peekMode ?? !1);
            }
          }, i => {
            this._ignoreModelChangeEvent = !1, Vr(i);
          });
        }
        openReference(e, t, n) {
          t || this.closeWidget();
          const {
            uri: i,
            range: r
          } = e;
          this._editorService.openCodeEditor({
            resource: i,
            options: {
              selection: r,
              selectionSource: "code.jump",
              pinned: n
            }
          }, this._editor, t);
        }
      }, uhe.ID = "editor.contrib.referencesController", uhe = re([C(2, Tn), C(3, ic), C(4, pi), C(5, wt), C(6, _n), C(7, qt)], uhe), rs.registerCommandAndKeybindingRule({
        id: "togglePeekWidgetFocus",
        weight: 100,
        primary: Js(Pd, ve.F2),
        mac: {
          primary: Js(Th, ve.F2)
        },
        when: he.or(Met, rF.inPeekEditor),
        handler(e) {
          Zkt(e, t => {
            t.changeFocusBetweenPreviewAndReferences();
          });
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "goToNextReference",
        weight: 90,
        primary: ve.F4,
        secondary: [ve.F12],
        when: he.or(Met, rF.inPeekEditor),
        handler(e) {
          Zkt(e, t => {
            t.goToNextOrPreviousReference(!0);
          });
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "goToPreviousReference",
        weight: 90,
        primary: Me.Shift | ve.F4,
        secondary: [Me.Shift | ve.F12],
        when: he.or(Met, rF.inPeekEditor),
        handler(e) {
          Zkt(e, t => {
            t.goToNextOrPreviousReference(!1);
          });
        }
      }), xi.registerCommandAlias("goToNextReferenceFromEmbeddedEditor", "goToNextReference"), xi.registerCommandAlias("goToPreviousReferenceFromEmbeddedEditor", "goToPreviousReference"), xi.registerCommandAlias("closeReferenceSearchEditor", "closeReferenceSearch"), xi.registerCommand("closeReferenceSearch", e => Zkt(e, t => t.closeWidget())), rs.registerKeybindingRule({
        id: "closeReferenceSearch",
        weight: -1,
        primary: ve.Escape,
        secondary: [Me.Shift | ve.Escape],
        when: he.and(rF.inPeekEditor, he.not("config.editor.stablePeek"))
      }), rs.registerKeybindingRule({
        id: "closeReferenceSearch",
        weight: 250,
        primary: ve.Escape,
        secondary: [Me.Shift | ve.Escape],
        when: he.and(Met, he.not("config.editor.stablePeek"), he.or(mn.editorTextFocus, VU.negate()))
      }), rs.registerCommandAndKeybindingRule({
        id: "revealReference",
        weight: 200,
        primary: ve.Enter,
        mac: {
          primary: ve.Enter,
          secondary: [Me.CtrlCmd | ve.DownArrow]
        },
        when: he.and(Met, QC, wkn.negate(), Ckn.negate()),
        handler(e) {
          const n = e.get(fu).lastFocusedList?.getFocus();
          Array.isArray(n) && n[0] instanceof ZMe && Zkt(e, i => i.revealReference(n[0]));
        }
      }), rs.registerCommandAndKeybindingRule({
        id: "openReferenceToSide",
        weight: 100,
        primary: Me.CtrlCmd | ve.Enter,
        mac: {
          primary: Me.WinCtrl | ve.Enter
        },
        when: he.and(Met, QC, wkn.negate(), Ckn.negate()),
        handler(e) {
          const n = e.get(fu).lastFocusedList?.getFocus();
          Array.isArray(n) && n[0] instanceof ZMe && Zkt(e, i => i.openReference(n[0], !0, !0));
        }
      }), xi.registerCommand("openReference", e => {
        const n = e.get(fu).lastFocusedList?.getFocus();
        Array.isArray(n) && n[0] instanceof ZMe && Zkt(e, i => i.openReference(n[0], !1, !0));
      });
    }
  }),
  pHi,
  pLn,
  mHi,
  gHi,
  Y8v = W({
    "symbolNavigation.js"() {
      "use strict";

      I(), Ct(), Hr(), we(), Ui(), Cc(), kd(), rr(), ut(), dn(), Mn(), nt(), ao(), ob(), tr(), pHi = new Mt("hasSymbols", !1, k(1234, null)), pLn = vn("ISymbolNavigationService"), mHi = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editorService = t, this._notificationService = n, this._keybindingService = i, this._currentModel = void 0, this._currentIdx = -1, this._currentState = this._register(new on()), this._ignoreEditorChange = !1, this._ctxHasSymbols = pHi.bindTo(e);
        }
        reset() {
          this._ctxHasSymbols.reset(), this._currentState.clear(), this._currentMessage?.close(), this._currentModel = void 0, this._currentIdx = -1;
        }
        put(e) {
          const t = e.parent.parent;
          if (t.references.length <= 1) {
            this.reset();
            return;
          }
          this._currentModel = t, this._currentIdx = t.references.indexOf(e), this._ctxHasSymbols.set(!0), this._showMessage();
          const n = new gHi(this._editorService),
            i = n.onDidChange(r => {
              if (this._ignoreEditorChange) return;
              const s = this._editorService.getActiveCodeEditor();
              if (!s) return;
              const o = s.getModel(),
                a = s.getPosition();
              if (!o || !a) return;
              let c = !1,
                l = !1;
              for (const u of t.references) if (xc(u.uri, o.uri)) c = !0, l = l || _t.containsPosition(u.range, a);else if (c) break;
              (!c || !l) && this.reset();
            });
          this._currentState.value = T_(n, i);
        }
        revealNext(e) {
          if (!this._currentModel) return Promise.resolve();
          this._currentIdx += 1, this._currentIdx %= this._currentModel.references.length;
          const t = this._currentModel.references[this._currentIdx];
          return this._showMessage(), this._ignoreEditorChange = !0, this._editorService.openCodeEditor({
            resource: t.uri,
            options: {
              selection: _t.collapseToStart(t.range),
              selectionRevealType: 3
            }
          }, e).finally(() => {
            this._ignoreEditorChange = !1;
          });
        }
        _showMessage() {
          this._currentMessage?.close();
          const e = this._keybindingService.lookupKeybinding("editor.gotoNextSymbolFromResult"),
            t = e ? k(1235, null, this._currentIdx + 1, this._currentModel.references.length, e.getLabel()) : k(1236, null, this._currentIdx + 1, this._currentModel.references.length);
          this._currentMessage = this._notificationService.status(t);
        }
      }, mHi = re([C(0, Tn), C(1, ic), C(2, pi), C(3, Yr)], mHi), un(pLn, mHi, 1), Hc(new class extends h2 {
        constructor() {
          super({
            id: "editor.gotoNextSymbolFromResult",
            precondition: pHi,
            kbOpts: {
              weight: 100,
              primary: ve.F12
            }
          });
        }
        runEditorCommand(e, t) {
          return e.get(pLn).revealNext(t);
        }
      }()), rs.registerCommandAndKeybindingRule({
        id: "editor.gotoNextSymbolFromResult.cancel",
        weight: 100,
        when: pHi,
        primary: ve.Escape,
        handler(e) {
          e.get(pLn).reset();
        }
      }), gHi = class {
        constructor(e) {
          this._listener = new Map(), this._disposables = new We(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._disposables.add(e.onCodeEditorRemove(this._onDidRemoveEditor, this)), this._disposables.add(e.onCodeEditorAdd(this._onDidAddEditor, this)), e.listCodeEditors().forEach(this._onDidAddEditor, this);
        }
        dispose() {
          this._disposables.dispose(), this._onDidChange.dispose(), Oo(this._listener.values());
        }
        _onDidAddEditor(e) {
          this._listener.set(e, T_(e.onDidChangeCursorPosition(t => this._onDidChange.fire({
            editor: e
          })), e.onDidChangeModelContent(t => this._onDidChange.fire({
            editor: e
          }))));
        }
        _onDidRemoveEditor(e) {
          this._listener.get(e)?.dispose(), this._listener.delete(e);
        }
      }, gHi = re([C(0, ic)], gHi);
    }
  });
function iXs(e, t) {
  return t.uri.scheme === e.uri.scheme ? !0 : !i9e(t.uri, ft.walkThroughSnippet, ft.vscodeChatCodeBlock, ft.vscodeChatCodeCompareBlock);
}
async function mLn(e, t, n, i, r) {
  const o = n.ordered(e, i).map(c => Promise.resolve(r(c, e, t)).then(void 0, l => {
      s1(l);
    })),
    a = await Promise.all(o);
  return id(a.flat()).filter(c => iXs(e, c));
}
function s8e(e, t, n, i, r) {
  return Vfe(GT("gotoSymbol.getDefinitionsAtPosition"), () => mLn(t, n, e, i, (s, o, a) => s.provideDefinition(o, a, r)));
}