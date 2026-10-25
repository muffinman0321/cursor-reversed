var zqc = "aipopup.action.insertEditSelection",
  Vqc = class Efy extends ln {
    constructor() {
      super({
        id: Efy.ID,
        title: {
          value: "Insert Edit Selection",
          original: "Insert Edit Selection"
        },
        f1: !0
      });
    }
    async run(e, n) {
      const i = e.get(Xu),
        r = e.get(aU),
        s = i.getActiveCodeEditor(),
        o = e.get(sr);
      if (!s) return;
      if (!s.hasModel()) {
        console.error("No model found, cannot edit.");
        return;
      }
      const a = s.getModel(),
        l = s.getSelection();
      if (!l) {
        console.error("No selection found, cannot edit.");
        return;
      }
      const c = await wfh({
        model: a,
        inBoundsSelectionRange: l
      });
      !c || (r.appendDataSelection(n, c), !r.getPromptBar(n)) || o.executeCommand(C$e, n);
    }
  };
Vqc.ID = zqc, Vqc.LABEL = "Insert Edit Selection";
var hcI = Vqc;
Ht(hcI);
var Kqc = class Ify extends ln {
  constructor() {
    super({
      id: Ify.ID,
      title: {
        value: "Close Prompt Bar",
        original: "Close Prompt Bar"
      },
      precondition: ft.and(ui.editorHasPromptBar.isEqualTo(!0), ui.editorPromptBarFocused.isEqualTo(!0)),
      keybinding: {
        when: ui.editorTextFocus,
        primary: Xe.Escape,
        weight: 2105
      }
    });
  }
  run(e, n, i) {
    const r = e.get(RO),
      s = e.get(gX),
      o = e.get(aU),
      a = e.get(ia),
      l = o.getPromptBar(n);
    if (!l) return;
    const u = e.get(Xu).getActiveCodeEditor();
    if (u) {
      if (!u.hasModel()) {
        console.error("No model found, cannot edit.");
        return;
      }
      l.diffId !== void 0 ? (a.applicationUserPersistentStorage.cmdKEscapeFocusesEditorOnDiff || r.hidePromptBar(n), u.focus(), i && (s.cancel(l.diffId), s.reject(l.diffId, {
        close: i
      }))) : (r.hidePromptBar(n), u.focus());
    }
  }
};
Kqc.ID = w0r, Kqc.LABEL = "Close Prompt Bar";
var pcI = Kqc;
Ht(pcI);
var Yqc = class voo extends ln {
  constructor() {
    super({
      id: voo.ID,
      title: {
        value: voo.LABEL,
        original: voo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      r = n.getPastGenerations().find(s => s.type === "cmdk");
    r === void 0 ? console.error("No cmd-k generation found, cannot report bad suggestion.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: Ktt.THUMBS_DOWN
    });
  }
};
Yqc.ID = XTd, Yqc.LABEL = "Developer: Report Bad Command K Suggestion";
var mcI = Yqc;
Ht(mcI);
var Xqc = class _oo extends ln {
  constructor() {
    super({
      id: _oo.ID,
      title: {
        value: _oo.LABEL,
        original: _oo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      r = n.getPastGenerations().find(s => s.type === "cmdk");
    r === void 0 ? console.error("No cmd-k generation found, cannot report good suggestion.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: Ktt.THUMBS_UP
    });
  }
};
Xqc.ID = QTd, Xqc.LABEL = "Developer: Report Good Command K Suggestion";
var fcI = Xqc;
Ht(fcI);
var Qqc = class boo extends ln {
  constructor() {
    super({
      id: boo.ID,
      title: {
        value: boo.LABEL,
        original: boo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      r = n.getPastGenerations()[0];
    r === void 0 ? console.error("No AI action generation found, cannot report bad action.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: Ktt.THUMBS_DOWN
    });
  }
};
Qqc.ID = ZTd, Qqc.LABEL = "Developer: Report Bad AI Action";
var gcI = Qqc;
Ht(gcI);
var Zqc = class yoo extends ln {
  constructor() {
    super({
      id: yoo.ID,
      title: {
        value: yoo.LABEL,
        original: yoo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      r = n.getPastGenerations()[0];
    r === void 0 ? console.error("No AI action generation found, cannot report good action.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: Ktt.THUMBS_UP
    });
  }
};
Zqc.ID = JTd, Zqc.LABEL = "Developer: Report Good AI Action";
var vcI = Zqc;
Ht(vcI);
var Jqc = class w_u extends ln {
  constructor() {
    super({
      id: w_u.ID,
      title: {
        value: w_u.LABEL,
        original: "Get Last Command K ID"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      i = e.get($r),
      r = e.get(Wf),
      o = n.getPastGenerations().find(a => a.type === "cmdk");
    o ? (i.info(`Running Command K ID: ${o.generationUUID}`), r.writeText(o.generationUUID)) : i.error("No running cmd-k generation found.");
  }
};
Jqc.ID = "workbench.action.getLastRunningCmdKID", Jqc.LABEL = "Developer: Get Last Command K ID";
var _cI = Jqc;
Ht(_cI);
var ezc = class C_u extends ln {
  constructor() {
    super({
      id: C_u.ID,
      title: {
        value: C_u.LABEL,
        original: "Get Last Running AI Action ID"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      i = e.get($r),
      r = e.get(Wf),
      o = n.getPastGenerations()[0];
    o ? (i.info(`Last Ai Action ID: ${o.generationUUID}`), r.writeText(o.generationUUID)) : i.error("No running cmd-k generation found.");
  }
};
ezc.ID = "workbench.action.getLastRunningAiActionID", ezc.LABEL = "Developer: Get Last Running AI Action ID";
var bcI = ezc;
Ht(bcI);
var L2b = class T_u extends ln {
  constructor() {
    super({
      id: T_u.ID,
      title: {
        value: T_u.LABEL,
        original: "Open Last Command K Prompt"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      i = e.get(oc),
      s = n.getPastGenerations().find(o => o.type === "cmdk");
    s && s.type === "cmdk" ? i.open(`http://localhost:3142/promptQuality?reqId=${s.generationUUID}`) : console.error("No cmd-k generation found.");
  }
};
L2b.ID = "workbench.action.openLastCmdKPrompt", L2b.LABEL = "Developer: Open Last Command K Prompt in Dashboard";
var tzc = class Soo extends ln {
  constructor() {
    super({
      id: Soo.ID,
      title: {
        value: Soo.LABEL,
        original: Soo.LABEL
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.KeyK,
        secondary: [P2b],
        weight: 1402,
        when: ft.and(ui.editorHasPromptBar.isEqualTo(!0), ui.editorPromptBarFocused.isEqualTo(!0))
      }
    });
  }
  run(e) {
    e.get(mr).activeEditorPane?.focus();
  }
};
tzc.ID = "editor.action.inlineDiffs.focusEditor", tzc.LABEL = "Focus editor";
var ycI = tzc;
Ht(ycI);
var nzc = class koo extends ln {
  constructor() {
    super({
      id: koo.ID,
      title: {
        value: koo.LABEL,
        original: koo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Xu),
      i = e.get(Pl),
      r = e.get($r),
      s = e.get(nVe),
      o = n.getActiveCodeEditor(),
      a = o?.getSelection(),
      l = o?.getModel();
    let c = "";
    return o && a && l && !a.isEmpty() && (c = l.getValueInRange(a)), new Promise(u => {
      const d = i.createInputBox();
      d.title = "Add User Rule", d.placeholder = "Enter user rule to store\u2026", d.prompt = "Type the user rule you want to store for future use", d.value = c, d.onDidAccept(async () => {
        const h = d.value.trim();
        if (d.hide(), !h) {
          r.info("No knowledge entered."), u();
          return;
        }
        try {
          const p = await s.addItem("User Generated Memory", h);
          console.log("[KnowledgeBaseAddAction] Knowledge added to knowledge base:", p), r.info("Knowledge added successfully!");
        } catch (p) {
          console.error("[KnowledgeBaseAddAction] Error adding to knowledge base:", p), r.error("Error adding to knowledge base.");
        } finally {
          u();
        }
      }), d.onDidHide(() => {
        u();
      }), d.show();
    });
  }
};
nzc.ID = "editor.action.knowledgeBase.add", nzc.LABEL = "Add User Rule";
var ScI = nzc;
Ht(ScI);
var izc = class woo extends ln {
  constructor() {
    super({
      id: woo.ID,
      title: {
        value: woo.LABEL,
        original: woo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    e.get(LE).openPopup("rules");
  }
};
izc.ID = "editor.action.knowledgeBase.list", izc.LABEL = "View User Rules";
var kcI = izc;
Ht(kcI);
var O2b = class extends ln {
  constructor() {
    super({
      id: fEn,
      title: {
        value: "Turn Cmd+K to Composer",
        original: "Turn Cmd+K to Composer"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.KeyL,
        weight: 600,
        when: ft.and(ui.editorHasPromptBar.isEqualTo(!0), ui.editorPromptBarFocused.isEqualTo(!0))
      }
    });
  }
  async run(t, e) {
    const n = t.get(ep),
      i = t.get(Gbe),
      r = t.get(Zr),
      s = t.get(Dh),
      o = t.get(kr),
      a = t.get(no),
      l = t.get(RO),
      c = t.get(zYt),
      u = t.get(aU),
      d = (e ? u.getPromptBar(e) : void 0) ?? u.getPromptBars().find(O => O.data.inputBoxDelegate.isFocused());
    if (!d) {
      console.error("[SendToAgentAction] No prompt bar found");
      return;
    }
    const h = d?.data.delegate.getText() ?? "";
    r.trackEvent("composer.turn_cmd_k_to_composer");
    const p = c.getFileAndCodeSelectionsFromContextSession(d.contextSessionUuid),
      f = {
        ...Ly(),
        selections: p.codeSelections,
        fileSelections: p.fileSelections
      };
    f.fileSelections.some(O => O.uri.toString() === d.uri.toString()) || f.fileSelections.push({
      uri: d.uri
    });
    const g = l.inlineDiffs.nonReactive().find(O => O.id === u.getPromptBar(d.id)?.diffId),
      _ = await c.getPromptBarSelectionAsCodeSelection(d.id);
    if (_ && f.selections.push(_), !g) {
      l.hidePromptBar(d.id), await n.createComposer({
        openInNewTab: !0,
        partialState: {
          text: h,
          unifiedMode: "agent",
          name: "Sent to Chat",
          context: f
        }
      });
      return;
    }
    const b = {
      originalPrompt: g.prompt,
      editedCode: g.newTextLines?.join(`
`) ?? "",
      uri: g.uri
    };
    if (!b) {
      console.error("[SendToAgentAction] No payload provided");
      return;
    }
    const {
        originalPrompt: y,
        editedCode: S,
        uri: k
      } = b,
      w = {
        ...Q_(),
        type: qr.HUMAN,
        text: y
      },
      {
        languageId: T
      } = s.createByLanguageNameOrFilepathOrFirstLine(null, k, void 0),
      I = {
        ...Q_(),
        type: qr.AI,
        text: "```" + (T || "") + `
` + S + "\n```"
      },
      A = [_R(w), _R(I)],
      P = {
        [w.bubbleId]: w,
        [I.bubbleId]: I
      };
    l.hidePromptBar(d.id);
    const M = await n.createComposer({
      openInNewTab: !0,
      partialState: {
        text: h,
        fullConversationHeadersOnly: A,
        conversationMap: P,
        name: "Sent to Chat",
        unifiedMode: "agent",
        context: f
      }
    });
    if (!M) return;
    const N = a.getHandleIfLoaded(M.composerId);
    N && (await i.registerNewCodeBlock(N, k, S, 0, {
      bubbleId: I.bubbleId,
      languageId: T || "",
      status: "completed",
      isNotApplied: !0
    }));
  }
};
Ae([la(fEn)], O2b.prototype, "run", null), Ht(O2b);
var rzc = class Coo extends ln {
  constructor() {
    super({
      id: Coo.ID,
      title: {
        value: Coo.LABEL,
        original: Coo.LABEL
      },
      f1: !1,
      keybinding: [{
        primary: dt.CtrlCmd | Xe.Slash,
        secondary: [dt.CtrlCmd | dt.Alt | Xe.Slash],
        weight: 200,
        when: ft.and(ui.editorHasPromptBar.isEqualTo(!0), ui.editorPromptBarFocused.isEqualTo(!0))
      }]
    });
  }
  async run(e) {
    return e.get(zYt).triggerModelToggle(), !0;
  }
};
rzc.ID = "cmdk.togglePromptBarModel", rzc.LABEL = "Open model toggle";
var wcI = rzc;
Ht(wcI);
var CcI = class extends ln {
  constructor() {
    super({
      id: IQp,
      title: {
        value: "Resolve Conflict in Cmd+K",
        original: "Resolve Conflict in Cmd+K"
      },
      f1: !1
    });
  }
  async run(t, e) {
    const n = t.get(sr),
      i = t.get(aU),
      r = await n.executeCommand(gtt, {
        initText: "Resolve this merge conflict",
        invocationType: "new",
        overrideUri: st.parse(e.uri),
        overrideRange: new zt(e.startLine, 1, e.endLine, 1),
        visible: !0
      });
    if (!r) return;
    await new Promise(l => setTimeout(l, 50));
    const s = i.getPromptBar(r);
    if (!s) return;
    const o = "Resolve this merge conflict";
    s.data.delegate.setText?.(o, o);
    let a = 0;
    do await new Promise(l => setTimeout(l, 150)), a++; while ((s.data.delegate.numSubmitListeners?.() === 0 || s.data.delegate.getText?.()?.trim() !== o) && a < 3);
    s.data.delegate.submit?.();
  }
};
Ht(CcI);
var szc = class Too extends ln {
  constructor() {
    super({
      id: Too.ID,
      title: {
        value: Too.LABEL,
        original: Too.LABEL
      },
      f1: !1,
      keybinding: [{
        primary: Xe.Escape,
        weight: 100,
        when: ft.and(ui.editorHasPromptBar.isEqualTo(!0), ui.editorPromptBarFocused.isEqualTo(!1), ui.editorTextFocus)
      }]
    });
  }
  async run(e) {
    const n = e.get(Xu),
      i = e.get(aU),
      r = e.get(RO),
      s = n.getActiveCodeEditor();
    if (!s?.hasModel()) return;
    const o = s.getModel().uri,
      a = i.getPromptBars().filter(l => l.uri.toString() === o.toString());
    for (const l of a) (l.diffId === void 0 || l.diffId === null) && r.hidePromptBar(l.id);
  }
};
szc.ID = "workbench.action.closeActiveEditorPromptBars", szc.LABEL = "Close Active Editor Prompt Bars";
var TcI = szc;
Ht(TcI), E(), Un(), kt(), ur(), er();
var F2b = Qn("jsService"),
  EcI = "workbench.contrib.onboarding.browser.gettingStarted.contribution.ts.firsttime",
  ozc = class {
    constructor(t, e) {
      this._configurationService = t, this._storageService = e, this._statusbarVisibleKey = "workbench.statusBar.visible";
    }
    activate() {
      this._storageService.get(EcI, -1, "true") === "true" && this._configurationService.updateValue(this._statusbarVisibleKey, !0);
    }
  };
ozc = Ae([F(0, fi), F(1, yi)], ozc), Cn(F2b, ozc, 0), E(), Un(), sa(), E(), Yi(), E(), kt(), vct();
var yXs = "editor.experimental.preferTreeSitter",
  azc = ["css", "typescript", "ini", "regex"],
  yjn = Qn("treeSitterParserService"),
  SXs = Qn("treeSitterImporter"),
  IcI = class {
    constructor() {}
    async _getTreeSitterImport() {
      return this._treeSitterImport || (this._treeSitterImport = await Lie("@vscode/tree-sitter-wasm", "wasm/tree-sitter.js")), this._treeSitterImport;
    }
    get parserClass() {
      return this._parserClass;
    }
    async getParserClass() {
      return this._parserClass || (this._parserClass = (await this._getTreeSitterImport()).Parser), this._parserClass;
    }
    async getLanguageClass() {
      return this._languageClass || (this._languageClass = (await this._getTreeSitterImport()).Language), this._languageClass;
    }
    async getQueryClass() {
      return this._queryClass || (this._queryClass = (await this._getTreeSitterImport()).Query), this._queryClass;
    }
  };
Ep(), Ve(), fs(), ur(), qt(), hb(), E(), Ve(), zv(), Xi(), Ri(), qt(), fo(), Js(), Xn(), tRe(), Yi(), fs(), bi(), E();
function xcI(t, e) {
  const n = t.gotoNextSibling(),
    i = e.gotoNextSibling();
  if (n !== i) throw new Error("Trees are out of sync");
  return n && i;
}
function B2b(t, e) {
  const n = t.gotoParent(),
    i = e.gotoParent();
  if (n !== i) throw new Error("Trees are out of sync");
  return n && i;
}
function AcI(t, e, n) {
  const i = t.gotoFirstChild(),
    r = e.gotoFirstChild();
  if (i !== r) throw new Error("Trees are out of sync");
  if (n === 0) return i && r;
  for (let s = 1; s <= n; s++) {
    const o = t.gotoNextSibling(),
      a = e.gotoNextSibling();
    if (o !== a) throw new Error("Trees are out of sync");
    if (!o || !a) return !1;
  }
  return i && r;
}
function U2b(t, e) {
  do {
    if (t.currentNode.nextSibling) return xcI(t, e);
    t.currentNode.parent && B2b(t, e);
  } while (t.currentNode.nextSibling || t.currentNode.parent);
  return !1;
}
function RcI(t, e) {
  const n = e.walk();
  n.resetTo(t);
  const i = t.currentNode;
  do if (n.currentNode.previousSibling && n.currentNode.endIndex - n.currentNode.startIndex !== 0) n.gotoPreviousSibling();else {
    for (; !n.currentNode.previousSibling && n.currentNode.parent;) n.gotoParent();
    n.gotoPreviousSibling();
  } while (n.currentNode.endIndex > i.startIndex && (n.currentNode.parent || n.currentNode.previousSibling) && n.currentNode.id !== i.id);
  if (n.currentNode.id !== i.id && n.currentNode.endIndex <= i.startIndex) return n.currentNode;
}
var lzc = class extends at {
  constructor(t, e, n = !0, i, r, s, o) {
    super(), this.textModel = t, this._treeSitterLanguages = e, this._treeSitterImporter = i, this._logService = r, this._telemetryService = s, this._fileService = o, this._onDidChangeParseResult = this._register(new Ze()), this.onDidChangeParseResult = this._onDidChangeParseResult.event, this._injectionTreeSitterTrees = new Map(), this._versionId = 0, this._parseSessionDisposables = this._register(new Pt()), n ? this._register(sn.runAndSubscribe(this.textModel.onDidChangeLanguage, a => this._onDidChangeLanguage(a ? a.newLanguage : this.textModel.getLanguageId()))) : this._register(this.textModel.onDidChangeLanguage(a => this._onDidChangeLanguage(a ? a.newLanguage : this.textModel.getLanguageId())));
  }
  get parseResult() {
    return this._rootTreeSitterTree;
  }
  async _onDidChangeLanguage(t) {
    this.parse(t);
  }
  async parse(t = this.textModel.getLanguageId()) {
    this._parseSessionDisposables.clear(), this._rootTreeSitterTree = void 0;
    const e = z4t(this._parseSessionDisposables);
    let n;
    try {
      n = await this._getLanguage(t, e);
    } catch (s) {
      if (Ra(s)) return;
      throw s;
    }
    const i = await this._treeSitterImporter.getParserClass();
    if (e.isCancellationRequested) return;
    const r = this._parseSessionDisposables.add(new j2b(new i(), t, n, this._logService, this._telemetryService));
    if (this._rootTreeSitterTree = r, this._parseSessionDisposables.add(r.onDidUpdate(s => this._handleTreeUpdate(s))), this._parseSessionDisposables.add(this.textModel.onDidChangeContent(s => this._onDidChangeContent(r, [s]))), this._onDidChangeContent(r, void 0), !e.isCancellationRequested) return this._rootTreeSitterTree;
  }
  _getLanguage(t, e) {
    const n = this._treeSitterLanguages.getOrInitLanguage(t);
    if (n) return Promise.resolve(n);
    const i = [];
    return new Promise((r, s) => {
      i.push(this._treeSitterLanguages.onDidAddLanguage(o => {
        o.id === t && (Bc(i), r(o.language));
      })), e.onCancellationRequested(() => {
        Bc(i), s(new Mc());
      }, void 0, i);
    });
  }
  async _handleTreeUpdate(t, e, n) {
    if (t.ranges && t.versionId >= this._versionId) {
      this._versionId = t.versionId;
      const i = e ?? this._rootTreeSitterTree;
      let r;
      i.tree && (r = await this._collectInjections(i.tree), r && this._processInjections(r, i, n ?? this.textModel.getLanguageId(), t.includedModelChanges)), this._onDidChangeParseResult.fire({
        ranges: t.ranges,
        versionId: t.versionId,
        tree: this,
        languageId: this.textModel.getLanguageId(),
        hasInjections: !!r && r.size > 0
      });
    }
  }
  async _ensureInjectionQueries() {
    if (!this._queries) {
      const t = `vs/editor/common/languages/injections/${this.textModel.getLanguageId()}.scm`,
        e = Gp.asFileUri(t);
      if (!(await this._fileService.exists(e))) this._queries = "";else if (this._fileService.hasProvider(e)) {
        const n = await this._fileService.readFile(e);
        this._queries = n.value.toString();
      } else this._queries = "";
    }
    return this._queries;
  }
  async _getQuery() {
    if (!this._query) {
      const t = await this._treeSitterLanguages.getLanguage(this.textModel.getLanguageId());
      if (!t) return;
      const e = await this._ensureInjectionQueries();
      if (e === "") return;
      const n = await this._treeSitterImporter.getQueryClass();
      this._query = new n(t, e);
    }
    return this._query;
  }
  async _collectInjections(t) {
    const e = await this._getQuery();
    if (!e || !t?.rootNode) return;
    const n = t.walk(),
      i = new Map();
    let r = !0;
    for (; r;) r = await this._processNode(n, e, i), await new Promise(s => Mde(s));
    return this._mergeAdjacentRanges(i);
  }
  _processNode(t, e, n) {
    const i = t.currentNode;
    return i.endPosition.row - i.startPosition.row <= 1e3 ? (this._processCaptures(e, i, n), t.gotoNextSibling() || this.gotoNextSiblingOfAncestor(t)) : t.gotoFirstChild() || t.gotoNextSibling() || this.gotoNextSiblingOfAncestor(t);
  }
  _processCaptures(t, e, n) {
    const i = t.captures(e);
    for (const r of i) {
      const s = r.setProperties?.["injection.language"];
      if (s) {
        const o = this._createRangeFromNode(r.node);
        n.has(s) || n.set(s, []), n.get(s)?.push(o);
      }
    }
  }
  _createRangeFromNode(t) {
    return {
      startIndex: t.startIndex,
      endIndex: t.endIndex,
      startPosition: {
        row: t.startPosition.row,
        column: t.startPosition.column
      },
      endPosition: {
        row: t.endPosition.row,
        column: t.endPosition.column
      }
    };
  }
  _mergeAdjacentRanges(t) {
    for (const [e, n] of t) {
      if (n.length <= 1) continue;
      const i = [];
      let r = n[0];
      for (let s = 1; s < n.length; s++) {
        const o = n[s];
        o.startIndex <= r.endIndex ? r = this._mergeRanges(r, o) : (i.push(r), r = o);
      }
      i.push(r), t.set(e, i);
    }
    return t;
  }
  _mergeRanges(t, e) {
    return {
      startIndex: t.startIndex,
      endIndex: Math.max(t.endIndex, e.endIndex),
      startPosition: t.startPosition,
      endPosition: e.endPosition.row > t.endPosition.row ? e.endPosition : t.endPosition
    };
  }
  async _processInjections(t, e, n, i) {
    for (const [r, s] of t) {
      const o = await this._treeSitterLanguages.getLanguage(r);
      if (!o) continue;
      const a = await this._getOrCreateInjectedTree(r, o, e, n);
      a && this._onDidChangeContent(a, i, s);
    }
  }
  async _getOrCreateInjectedTree(t, e, n, i) {
    let r = this._injectionTreeSitterTrees.get(t);
    if (!r) {
      const s = await this._treeSitterImporter.getParserClass();
      r = new j2b(new s(), t, e, this._logService, this._telemetryService), this._parseSessionDisposables.add(r.onDidUpdate(o => this._handleTreeUpdate(o, n, i))), this._injectionTreeSitterTrees.set(t, r);
    }
    return r;
  }
  gotoNextSiblingOfAncestor(t) {
    for (; t.gotoParent();) if (t.gotoNextSibling()) return !0;
    return !1;
  }
  getInjection(t, e) {
    if (this._injectionTreeSitterTrees.size === 0) return;
    let n = e === this.textModel.getLanguageId();
    for (const [i, r] of this._injectionTreeSitterTrees) if (r.tree) {
      if (n && r.ranges?.find(s => s.startIndex <= t && s.endIndex >= t)) return r;
      !n && r.languageId === e && (n = !0);
    }
  }
  _onDidChangeContent(t, e, n) {
    t.onDidChangeContent(this.textModel, e, n);
  }
};
lzc = Ae([F(3, SXs), F(4, Ni), F(5, Ov), F(6, Vr)], lzc);
var j2b = class {
  constructor(t, e, n, i, r) {
    this.parser = t, this.languageId = e, this.language = n, this._logService = i, this._telemetryService = r, this._onDidUpdate = new Ze(), this.onDidUpdate = this._onDidUpdate.event, this._versionId = 0, this._editVersion = 0, this._isDisposed = !1, this._onDidChangeContentQueue = new yyr(), this._lastYieldTime = 0, this.parser.setLanguage(n);
  }
  get versionId() {
    return this._versionId;
  }
  dispose() {
    this._isDisposed = !0, this._onDidUpdate.dispose(), this._tree?.delete(), this._lastFullyParsed?.delete(), this._lastFullyParsedWithEdits?.delete(), this.parser?.delete();
  }
  get tree() {
    return this._lastFullyParsed;
  }
  get isDisposed() {
    return this._isDisposed;
  }
  findChangedNodes(t, e) {
    const n = t.walk(),
      i = e.walk(),
      r = [];
    let s = !0;
    do if (n.currentNode.hasChanges) {
      const o = n.currentNode.children,
        a = [],
        l = o.filter((c, u) => c?.hasChanges || i.currentNode.children.length <= u ? (a.push(u), !0) : !1);
      if (l.length === 0 || n.currentNode.hasError !== i.currentNode.hasError) {
        for (; n.currentNode.parent && s && !n.currentNode.isNamed;) s = B2b(n, i);
        const c = n.currentNode,
          u = RcI(n, t) ?? c;
        r.push({
          startIndex: u.startIndex,
          endIndex: c.endIndex,
          startPosition: u.startPosition,
          endPosition: c.endPosition
        }), s = U2b(n, i);
      } else l.length >= 1 && (s = AcI(n, i, a[0]));
    } else s = U2b(n, i); while (s);
    return r;
  }
  findTreeChanges(t, e, n) {
    let i = 0;
    const r = [];
    for (let s = 0; s < e.length; s++) {
      const o = e[s];
      if (r.length > 0 && o.startIndex >= r[r.length - 1].newRangeStartOffset && o.endIndex <= r[r.length - 1].newRangeEndOffset) continue;
      const a = t.walk(),
        l = () => a.startIndex < o.startIndex && a.endIndex > o.endIndex;
      for (; l();) {
        let f = a.gotoFirstChild(),
          g = !1;
        for (; f;) if (l() && a.currentNode.isNamed) {
          g = !0;
          break;
        } else f = a.gotoNextSibling();
        if (!g) {
          a.gotoParent();
          break;
        }
        if (a.currentNode.childCount === 0) break;
      }
      const c = a.currentNode.startPosition,
        u = a.currentNode.endPosition,
        d = a.currentNode.startIndex,
        h = a.currentNode.endIndex,
        p = {
          newRange: new zt(c.row + 1, c.column + 1, u.row + 1, u.column + 1),
          newRangeStartOffset: d,
          newRangeEndOffset: h
        };
      i < n.length && $2b(n[i], {
        startIndex: d,
        endIndex: h,
        startPosition: c,
        endPosition: u
      }) ? (n[i].startIndex < p.newRangeStartOffset && (p.newRange = p.newRange.setStartPosition(n[i].startPosition.row + 1, n[i].startPosition.column + 1), p.newRangeStartOffset = n[i].startIndex), n[i].endIndex > p.newRangeEndOffset && (p.newRange = p.newRange.setEndPosition(n[i].endPosition.row + 1, n[i].endPosition.column + 1), p.newRangeEndOffset = n[i].endIndex), i++) : i < n.length && n[i].endIndex < p.newRangeStartOffset && r.push({
        newRange: new zt(n[i].startPosition.row + 1, n[i].startPosition.column + 1, n[i].endPosition.row + 1, n[i].endPosition.column + 1),
        newRangeStartOffset: n[i].startIndex,
        newRangeEndOffset: n[i].endIndex
      }), r.length > 0 && r[r.length - 1].newRangeEndOffset >= p.newRangeStartOffset ? (r[r.length - 1].newRange = zt.fromPositions(r[r.length - 1].newRange.getStartPosition(), p.newRange.getEndPosition()), r[r.length - 1].newRangeEndOffset = p.newRangeEndOffset) : r.push(p);
    }
    return this._constrainRanges(r);
  }
  _constrainRanges(t) {
    if (!this.ranges) return t;
    const e = [];
    let n = 0,
      i = 0;
    for (; n < t.length && i < this.ranges.length;) {
      const r = t[n],
        s = this.ranges[i];
      if (r.newRangeEndOffset < s.startIndex) n++;else if (r.newRangeStartOffset > s.endIndex) i++;else {
        const o = Math.max(r.newRangeStartOffset, s.startIndex),
          a = Math.min(r.newRangeEndOffset, s.endIndex),
          l = r.newRange.intersectRanges(new zt(s.startPosition.row + 1, s.startPosition.column + 1, s.endPosition.row + 1, s.endPosition.column + 1));
        e.push({
          newRange: l,
          newRangeEndOffset: a,
          newRangeStartOffset: o
        }), a < r.newRangeEndOffset ? (r.newRange = zt.fromPositions(l.getEndPosition(), r.newRange.getEndPosition()), r.newRangeStartOffset = a + 1) : n++;
      }
    }
    return e;
  }
  onDidChangeContent(t, e, n) {
    const i = t.getVersionId();
    if (i === this._editVersion) return;
    let r = [];
    if (n && (r = this._setRanges(n)), e && e.length > 0) {
      this._unfiredChanges ? this._unfiredChanges.push(...e) : this._unfiredChanges = e;
      for (const s of e) this._applyEdits(s.changes, i);
    } else this._applyEdits([], i);
    this._onDidChangeContentQueue.queue(async () => {
      if (this.isDisposed) return;
      const s = this._lastFullyParsed;
      let o;
      this._lastFullyParsedWithEdits && this._lastFullyParsed && (o = this.findChangedNodes(this._lastFullyParsedWithEdits, this._lastFullyParsed));
      const a = await this._parseAndUpdateTree(t, i);
      if (a) {
        let l;
        o ? s && o && (l = this.findTreeChanges(a, o, r)) : this._ranges ? l = this._ranges.map(u => ({
          newRange: new zt(u.startPosition.row + 1, u.startPosition.column + 1, u.endPosition.row + 1, u.endPosition.column + 1),
          oldRangeLength: u.endIndex - u.startIndex,
          newRangeStartOffset: u.startIndex,
          newRangeEndOffset: u.endIndex
        })) : l = [{
          newRange: t.getFullModelRange(),
          newRangeStartOffset: 0,
          newRangeEndOffset: t.getValueLength()
        }];
        const c = this._unfiredChanges ?? [];
        this._unfiredChanges = void 0, this._onDidUpdate.fire({
          language: this.languageId,
          ranges: l,
          versionId: i,
          tree: a,
          includedModelChanges: c
        });
      }
    });
  }
  _applyEdits(t, e) {
    for (const n of t) {
      const i = N6.ofRange(zt.lift(n.range)),
        r = N6.ofText(n.text),
        s = n.text.length === 0 ? r : i.add(r),
        o = {
          startIndex: n.rangeOffset,
          oldEndIndex: n.rangeOffset + n.rangeLength,
          newEndIndex: n.rangeOffset + n.text.length,
          startPosition: {
            row: n.range.startLineNumber - 1,
            column: n.range.startColumn - 1
          },
          oldEndPosition: {
            row: n.range.endLineNumber - 1,
            column: n.range.endColumn - 1
          },
          newEndPosition: {
            row: n.range.startLineNumber + s.lineCount - 1,
            column: s.lineCount ? s.columnCount : n.range.endColumn + s.columnCount
          }
        };
      this._tree?.edit(o), this._lastFullyParsedWithEdits?.edit(o);
    }
    this._editVersion = e;
  }
  async _parseAndUpdateTree(t, e) {
    const n = await this._parse(t);
    if (n) return this._tree?.delete(), this._tree = n, this._lastFullyParsed?.delete(), this._lastFullyParsed = n.copy(), this._lastFullyParsedWithEdits?.delete(), this._lastFullyParsedWithEdits = n.copy(), this._versionId = e, n;
    this._tree || this.parser.reset();
  }
  _parse(t) {
    let e = "fullParse";
    return this.tree && (e = "incrementalParse"), this._parseAndYield(t, e);
  }
  async _parseAndYield(t, e) {
    let n = 0,
      i = 0;
    const r = this._editVersion;
    let s;
    this._lastYieldTime = performance.now();
    do {
      const o = performance.now();
      try {
        s = this.parser.parse((a, l) => this._parseCallback(t, a), this._tree, {
          progressCallback: this._parseProgressCallback.bind(this),
          includedRanges: this._ranges
        });
      } catch {} finally {
        n += performance.now() - o, i++;
      }
      await new Promise(a => Mde(a));
    } while (!t.isDisposed() && !this.isDisposed && !s && r === t.getVersionId());
    return this.sendParseTimeTelemetry(e, n, i), s && r === t.getVersionId() ? s : void 0;
  }
  _parseProgressCallback(t) {
    const e = performance.now();
    return e - this._lastYieldTime > 50 ? (this._lastYieldTime = e, !0) : !1;
  }
  _parseCallback(t, e) {
    try {
      return t.getTextBuffer().getNearestChunk(e);
    } catch (n) {
      this._logService.debug("Error getting chunk for tree-sitter parsing", n);
    }
  }
  _setRanges(t) {
    const e = [];
    if (this._ranges) for (const n of t) {
      let i = !1;
      for (let r = 0; r < this._ranges.length; r++) {
        const s = this._ranges[r];
        if (PcI(s, n) || $2b(s, n)) {
          i = !0;
          break;
        }
      }
      i || e.push(n);
    } else e.push(...t);
    return this._ranges = t, e;
  }
  get ranges() {
    return this._ranges;
  }
  sendParseTimeTelemetry(t, e, n) {
    this._logService.debug(`Tree parsing (${t}) took ${e} ms and ${n} passes.`);
  }
};
function PcI(t, e) {
  return t.startPosition.row === e.startPosition.row && t.startPosition.column === e.startPosition.column && t.endPosition.row === e.endPosition.row && t.endPosition.column === e.endPosition.column && t.startIndex === e.startIndex && t.endIndex === e.endIndex;
}
function $2b(t, e) {
  return t.startIndex <= e.startIndex && t.endIndex >= e.startIndex || e.startIndex <= t.startIndex && e.endIndex >= t.startIndex;
}
E(), Yi(), Ve(), vct(), qt(), Qc();
var McI = "@vscode/tree-sitter-wasm/wasm";
function H2b(t) {
  return `${OXt && t.isBuilt ? ZMo : rbt}/${McI}`;
}
var DcI = class extends at {
    constructor(t, e, n, i) {
      super(), this._treeSitterImporter = t, this._fileService = e, this._environmentService = n, this._registeredLanguages = i, this._languages = new NcI(), this._onDidAddLanguage = this._register(new Ze()), this.onDidAddLanguage = this._onDidAddLanguage.event;
    }
    getOrInitLanguage(t) {
      if (this._languages.isCached(t)) return this._languages.getSyncIfCached(t);
      this._addLanguage(t);
    }
    async getLanguage(t) {
      return this._languages.isCached(t) ? this._languages.getSyncIfCached(t) : (await this._addLanguage(t), this._languages.get(t));
    }
    async _addLanguage(t) {
      if (!this._languages.get(t)) {
        this._languages.set(t, this._fetchLanguage(t));
        const n = await this._languages.get(t);
        if (!n) return;
        this._onDidAddLanguage.fire({
          id: t,
          language: n
        });
      }
    }
    async _fetchLanguage(t) {
      const e = this._registeredLanguages.get(t),
        n = this._getLanguageLocation(t);
      if (!e || !n) return;
      const i = `${n}/${e}.wasm`,
        r = await this._fileService.readFile(Gp.asFileUri(i));
      return (await this._treeSitterImporter.getLanguageClass()).load(r.value.buffer);
    }
    _getLanguageLocation(t) {
      if (this._registeredLanguages.get(t)) return H2b(this._environmentService);
    }
  },
  NcI = class {
    constructor() {
      this._values = new Map();
    }
    set(t, e) {
      this._values.set(t, new LcI(e));
    }
    get(t) {
      return this._values.get(t)?.promise;
    }
    getSyncIfCached(t) {
      return this._values.get(t)?.result?.data;
    }
    isCached(t) {
      return this._values.get(t)?.result !== void 0;
    }
  },
  LcI = class {
    constructor(t) {
      this.promise = t, t.then(e => {
        this._result = new Yoi(e, void 0);
      }).catch(e => {
        this._result = new Yoi(void 0, e);
      });
    }
    get result() {
      return this._result;
    }
  };
kt();