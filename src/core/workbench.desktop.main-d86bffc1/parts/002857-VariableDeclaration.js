var R_a = "aipopup.action.insertEditSelection",
  M_a = class ttg extends vt {
    constructor() {
      super({
        id: ttg.ID,
        title: {
          value: "Insert Edit Selection",
          original: "Insert Edit Selection"
        },
        f1: !0
      });
    }
    async run(t, n) {
      const i = t.get(ic),
        r = t.get(hB),
        s = i.getActiveCodeEditor(),
        o = t.get(Wn);
      if (!s) return;
      if (!s.hasModel()) {
        console.error("No model found, cannot edit.");
        return;
      }
      const a = s.getModel(),
        c = s.getSelection();
      if (!c) {
        console.error("No selection found, cannot edit.");
        return;
      }
      const l = await Ggs({
        model: a,
        inBoundsSelectionRange: c
      });
      !l || (r.appendDataSelection(n, l), !r.getPromptBar(n)) || o.executeCommand(cMe, n);
    }
  };
M_a.ID = R_a, M_a.LABEL = "Insert Edit Selection";
var WGS = M_a;
Ye(WGS);
var D_a = class ntg extends vt {
  constructor() {
    super({
      id: ntg.ID,
      title: {
        value: "Close Prompt Bar",
        original: "Close Prompt Bar"
      },
      precondition: he.and(mn.editorHasPromptBar.isEqualTo(!0), mn.editorPromptBarFocused.isEqualTo(!0)),
      keybinding: {
        when: mn.editorTextFocus,
        primary: ve.Escape,
        weight: 2105
      }
    });
  }
  run(t, n, i) {
    const r = t.get(QD),
      s = t.get(sH),
      o = t.get(hB),
      a = t.get(Co),
      c = o.getPromptBar(n);
    if (!c) return;
    const u = t.get(ic).getActiveCodeEditor();
    if (u) {
      if (!u.hasModel()) {
        console.error("No model found, cannot edit.");
        return;
      }
      c.diffId !== void 0 ? (a.applicationUserPersistentStorage.cmdKEscapeFocusesEditorOnDiff || r.hidePromptBar(n), u.focus(), i && (s.cancel(c.diffId), s.reject(c.diffId, {
        close: i
      }))) : (r.hidePromptBar(n), u.focus());
    }
  }
};
D_a.ID = pSi, D_a.LABEL = "Close Prompt Bar";
var GGS = D_a;
Ye(GGS);
var P_a = class kLr extends vt {
  constructor() {
    super({
      id: kLr.ID,
      title: {
        value: kLr.LABEL,
        original: kLr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      r = n.getPastGenerations().find(s => s.type === "cmdk");
    r === void 0 ? console.error("No cmd-k generation found, cannot report bad suggestion.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: F8e.THUMBS_DOWN
    });
  }
};
P_a.ID = P8c, P_a.LABEL = "Developer: Report Bad Command K Suggestion";
var jGS = P_a;
Ye(jGS);
var L_a = class wLr extends vt {
  constructor() {
    super({
      id: wLr.ID,
      title: {
        value: wLr.LABEL,
        original: wLr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      r = n.getPastGenerations().find(s => s.type === "cmdk");
    r === void 0 ? console.error("No cmd-k generation found, cannot report good suggestion.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: F8e.THUMBS_UP
    });
  }
};
L_a.ID = L8c, L_a.LABEL = "Developer: Report Good Command K Suggestion";
var VGS = L_a;
Ye(VGS);
var N_a = class CLr extends vt {
  constructor() {
    super({
      id: CLr.ID,
      title: {
        value: CLr.LABEL,
        original: CLr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      r = n.getPastGenerations()[0];
    r === void 0 ? console.error("No AI action generation found, cannot report bad action.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: F8e.THUMBS_DOWN
    });
  }
};
N_a.ID = N8c, N_a.LABEL = "Developer: Report Bad AI Action";
var qGS = N_a;
Ye(qGS);
var O_a = class TLr extends vt {
  constructor() {
    super({
      id: TLr.ID,
      title: {
        value: TLr.LABEL,
        original: TLr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      r = n.getPastGenerations()[0];
    r === void 0 ? console.error("No AI action generation found, cannot report good action.") : n.reportGenerationFeedback({
      requestId: r.generationUUID,
      feedbackType: F8e.THUMBS_UP
    });
  }
};
O_a.ID = O8c, O_a.LABEL = "Developer: Report Good AI Action";
var zGS = O_a;
Ye(zGS);
var F_a = class O8a extends vt {
  constructor() {
    super({
      id: O8a.ID,
      title: {
        value: O8a.LABEL,
        original: "Get Last Command K ID"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      i = t.get(pi),
      r = t.get(Fu),
      o = n.getPastGenerations().find(a => a.type === "cmdk");
    o ? (i.info(`Running Command K ID: ${o.generationUUID}`), r.writeText(o.generationUUID)) : i.error("No running cmd-k generation found.");
  }
};
F_a.ID = "workbench.action.getLastRunningCmdKID", F_a.LABEL = "Developer: Get Last Command K ID";
var KGS = F_a;
Ye(KGS);
var B_a = class F8a extends vt {
  constructor() {
    super({
      id: F8a.ID,
      title: {
        value: F8a.LABEL,
        original: "Get Last Running AI Action ID"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      i = t.get(pi),
      r = t.get(Fu),
      o = n.getPastGenerations()[0];
    o ? (i.info(`Last Ai Action ID: ${o.generationUUID}`), r.writeText(o.generationUUID)) : i.error("No running cmd-k generation found.");
  }
};
B_a.ID = "workbench.action.getLastRunningAiActionID", B_a.LABEL = "Developer: Get Last Running AI Action ID";
var YGS = B_a;
Ye(YGS);
var uwm = class B8a extends vt {
  constructor() {
    super({
      id: B8a.ID,
      title: {
        value: B8a.LABEL,
        original: "Open Last Command K Prompt"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      i = t.get(zs),
      s = n.getPastGenerations().find(o => o.type === "cmdk");
    s && s.type === "cmdk" ? i.open(`http://localhost:3142/promptQuality?reqId=${s.generationUUID}`) : console.error("No cmd-k generation found.");
  }
};
uwm.ID = "workbench.action.openLastCmdKPrompt", uwm.LABEL = "Developer: Open Last Command K Prompt in Dashboard";
var U_a = class ELr extends vt {
  constructor() {
    super({
      id: ELr.ID,
      title: {
        value: ELr.LABEL,
        original: ELr.LABEL
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyK,
        secondary: [owm],
        weight: 1402,
        when: he.and(mn.editorHasPromptBar.isEqualTo(!0), mn.editorPromptBarFocused.isEqualTo(!0))
      }
    });
  }
  run(t) {
    t.get(hn).activeEditorPane?.focus();
  }
};
U_a.ID = "editor.action.inlineDiffs.focusEditor", U_a.LABEL = "Focus editor";
var XGS = U_a;
Ye(XGS);
var $_a = class ILr extends vt {
  constructor() {
    super({
      id: ILr.ID,
      title: {
        value: ILr.LABEL,
        original: ILr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ic),
      i = t.get(Vs),
      r = t.get(pi),
      s = t.get(S$e),
      o = n.getActiveCodeEditor(),
      a = o?.getSelection(),
      c = o?.getModel();
    let l = "";
    return o && a && c && !a.isEmpty() && (l = c.getValueInRange(a)), new Promise(u => {
      const h = i.createInputBox();
      h.title = "Add User Rule", h.placeholder = "Enter user rule to store\u2026", h.prompt = "Type the user rule you want to store for future use", h.value = l, h.onDidAccept(async () => {
        const p = h.value.trim();
        if (h.hide(), !p) {
          r.info("No knowledge entered."), u();
          return;
        }
        try {
          const g = await s.addItem("User Generated Memory", p);
          console.log("[KnowledgeBaseAddAction] Knowledge added to knowledge base:", g), r.info("Knowledge added successfully!");
        } catch (g) {
          console.error("[KnowledgeBaseAddAction] Error adding to knowledge base:", g), r.error("Error adding to knowledge base.");
        } finally {
          u();
        }
      }), h.onDidHide(() => {
        u();
      }), h.show();
    });
  }
};
$_a.ID = "editor.action.knowledgeBase.add", $_a.LABEL = "Add User Rule";
var ZGS = $_a;
Ye(ZGS);
var H_a = class xLr extends vt {
  constructor() {
    super({
      id: xLr.ID,
      title: {
        value: xLr.LABEL,
        original: xLr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    t.get(oP).openPopup("rules");
  }
};
H_a.ID = "editor.action.knowledgeBase.list", H_a.LABEL = "View User Rules";
var QGS = H_a;
Ye(QGS);
var dwm = class extends vt {
  constructor() {
    super({
      id: wWt,
      title: {
        value: "Turn Cmd+K to Composer",
        original: "Turn Cmd+K to Composer"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyL,
        weight: 600,
        when: he.and(mn.editorHasPromptBar.isEqualTo(!0), mn.editorPromptBarFocused.isEqualTo(!0))
      }
    });
  }
  async run(e, t) {
    const n = e.get(Hh),
      i = e.get(lae),
      r = e.get(Yo),
      s = e.get(gc),
      o = e.get(ei),
      a = e.get(Qs),
      c = e.get(QD),
      l = e.get(frt),
      u = e.get(hB),
      h = (t ? u.getPromptBar(t) : void 0) ?? u.getPromptBars().find(B => B.data.inputBoxDelegate.isFocused());
    if (!h) {
      console.error("[SendToAgentAction] No prompt bar found");
      return;
    }
    const p = h?.data.delegate.getText() ?? "";
    r.trackEvent("composer.turn_cmd_k_to_composer");
    const g = l.getFileAndCodeSelectionsFromContextSession(h.contextSessionUuid),
      f = {
        ...zS(),
        selections: g.codeSelections,
        fileSelections: g.fileSelections
      };
    f.fileSelections.some(B => B.uri.toString() === h.uri.toString()) || f.fileSelections.push({
      uri: h.uri
    });
    const v = c.inlineDiffs.nonReactive().find(B => B.id === u.getPromptBar(h.id)?.diffId),
      b = await l.getPromptBarSelectionAsCodeSelection(h.id);
    if (b && f.selections.push(b), !v) {
      c.hidePromptBar(h.id), await n.createComposer({
        openInNewTab: !0,
        partialState: {
          text: p,
          unifiedMode: "agent",
          name: "Sent to Chat",
          context: f
        }
      });
      return;
    }
    const y = {
      originalPrompt: v.prompt,
      editedCode: v.newTextLines?.join(`
`) ?? "",
      uri: v.uri
    };
    if (!y) {
      console.error("[SendToAgentAction] No payload provided");
      return;
    }
    const {
        originalPrompt: w,
        editedCode: E,
        uri: x
      } = y,
      A = {
        ...Ef(),
        type: kr.HUMAN,
        text: w
      },
      {
        languageId: M
      } = s.createByLanguageNameOrFilepathOrFirstLine(null, x, void 0),
      D = {
        ...Ef(),
        type: kr.AI,
        text: "```" + (M || "") + `
` + E + "\n```"
      },
      L = [jE(A), jE(D)],
      O = {
        [A.bubbleId]: A,
        [D.bubbleId]: D
      };
    c.hidePromptBar(h.id);
    const F = await n.createComposer({
      openInNewTab: !0,
      partialState: {
        text: p,
        fullConversationHeadersOnly: L,
        conversationMap: O,
        name: "Sent to Chat",
        unifiedMode: "agent",
        context: f
      }
    });
    if (!F) return;
    const H = a.getHandleIfLoaded(F.composerId);
    H && (await i.registerNewCodeBlock(H, x, E, 0, {
      bubbleId: D.bubbleId,
      languageId: M || "",
      status: "completed",
      isNotApplied: !0
    }));
  }
};
re([Zs(wWt)], dwm.prototype, "run", null), Ye(dwm);
var W_a = class ALr extends vt {
  constructor() {
    super({
      id: ALr.ID,
      title: {
        value: ALr.LABEL,
        original: ALr.LABEL
      },
      f1: !1,
      keybinding: [{
        primary: Me.CtrlCmd | ve.Slash,
        secondary: [Me.CtrlCmd | Me.Alt | ve.Slash],
        weight: 200,
        when: he.and(mn.editorHasPromptBar.isEqualTo(!0), mn.editorPromptBarFocused.isEqualTo(!0))
      }]
    });
  }
  async run(t) {
    return t.get(frt).triggerModelToggle(), !0;
  }
};
W_a.ID = "cmdk.togglePromptBarModel", W_a.LABEL = "Open model toggle";
var JGS = W_a;
Ye(JGS);
var ejS = class extends vt {
  constructor() {
    super({
      id: YBu,
      title: {
        value: "Resolve Conflict in Cmd+K",
        original: "Resolve Conflict in Cmd+K"
      },
      f1: !1
    });
  }
  async run(e, t) {
    const n = e.get(Wn),
      i = e.get(hB),
      r = await n.executeCommand(c9e, {
        initText: "Resolve this merge conflict",
        invocationType: "new",
        overrideUri: Ae.parse(t.uri),
        overrideRange: new _t(t.startLine, 1, t.endLine, 1),
        visible: !0
      });
    if (!r) return;
    await new Promise(c => setTimeout(c, 50));
    const s = i.getPromptBar(r);
    if (!s) return;
    const o = "Resolve this merge conflict";
    s.data.delegate.setText?.(o, o);
    let a = 0;
    do await new Promise(c => setTimeout(c, 150)), a++; while ((s.data.delegate.numSubmitListeners?.() === 0 || s.data.delegate.getText?.()?.trim() !== o) && a < 3);
    s.data.delegate.submit?.();
  }
};
Ye(ejS);
var G_a = class RLr extends vt {
  constructor() {
    super({
      id: RLr.ID,
      title: {
        value: RLr.LABEL,
        original: RLr.LABEL
      },
      f1: !1,
      keybinding: [{
        primary: ve.Escape,
        weight: 100,
        when: he.and(mn.editorHasPromptBar.isEqualTo(!0), mn.editorPromptBarFocused.isEqualTo(!1), mn.editorTextFocus)
      }]
    });
  }
  async run(t) {
    const n = t.get(ic),
      i = t.get(hB),
      r = t.get(QD),
      s = n.getActiveCodeEditor();
    if (!s?.hasModel()) return;
    const o = s.getModel().uri,
      a = i.getPromptBars().filter(c => c.uri.toString() === o.toString());
    for (const c of a) (c.diffId === void 0 || c.diffId === null) && r.hidePromptBar(c.id);
  }
};
G_a.ID = "workbench.action.closeActiveEditorPromptBars", G_a.LABEL = "Close Active Editor Prompt Bars";
var tjS = G_a;
Ye(tjS), I(), Mn(), nt(), Sn(), Vn();
var hwm = vn("jsService"),
  njS = "workbench.contrib.onboarding.browser.gettingStarted.contribution.ts.firsttime",
  j_a = class {
    constructor(e, t) {
      this._configurationService = e, this._storageService = t, this._statusbarVisibleKey = "workbench.statusBar.visible";
    }
    activate() {
      this._storageService.get(njS, -1, "true") === "true" && this._configurationService.updateValue(this._statusbarVisibleKey, !0);
    }
  };
j_a = re([C(0, qt), C(1, _n)], j_a), un(hwm, j_a, 0), I(), Mn(), ms(), I(), hi(), I(), nt(), pHe();
var m1r = "editor.experimental.preferTreeSitter",
  V_a = ["css", "typescript", "ini", "regex"],
  bRt = vn("treeSitterParserService"),
  g1r = vn("treeSitterImporter"),
  ijS = class {
    constructor() {}
    async _getTreeSitterImport() {
      return this._treeSitterImport || (this._treeSitterImport = await Mz("@vscode/tree-sitter-wasm", "wasm/tree-sitter.js")), this._treeSitterImport;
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
Gl(), we(), Wi(), Sn(), Ct(), tf(), I(), we(), ap(), Xn(), qn(), Ct(), Lr(), rr(), gn(), lve(), hi(), Wi(), ii(), I();
function rjS(e, t) {
  const n = e.gotoNextSibling(),
    i = t.gotoNextSibling();
  if (n !== i) throw new Error("Trees are out of sync");
  return n && i;
}
function pwm(e, t) {
  const n = e.gotoParent(),
    i = t.gotoParent();
  if (n !== i) throw new Error("Trees are out of sync");
  return n && i;
}
function sjS(e, t, n) {
  const i = e.gotoFirstChild(),
    r = t.gotoFirstChild();
  if (i !== r) throw new Error("Trees are out of sync");
  if (n === 0) return i && r;
  for (let s = 1; s <= n; s++) {
    const o = e.gotoNextSibling(),
      a = t.gotoNextSibling();
    if (o !== a) throw new Error("Trees are out of sync");
    if (!o || !a) return !1;
  }
  return i && r;
}
function mwm(e, t) {
  do {
    if (e.currentNode.nextSibling) return rjS(e, t);
    e.currentNode.parent && pwm(e, t);
  } while (e.currentNode.nextSibling || e.currentNode.parent);
  return !1;
}
function ojS(e, t) {
  const n = t.walk();
  n.resetTo(e);
  const i = e.currentNode;
  do if (n.currentNode.previousSibling && n.currentNode.endIndex - n.currentNode.startIndex !== 0) n.gotoPreviousSibling();else {
    for (; !n.currentNode.previousSibling && n.currentNode.parent;) n.gotoParent();
    n.gotoPreviousSibling();
  } while (n.currentNode.endIndex > i.startIndex && (n.currentNode.parent || n.currentNode.previousSibling) && n.currentNode.id !== i.id);
  if (n.currentNode.id !== i.id && n.currentNode.endIndex <= i.startIndex) return n.currentNode;
}
var q_a = class extends Ee {
  constructor(e, t, n = !0, i, r, s, o) {
    super(), this.textModel = e, this._treeSitterLanguages = t, this._treeSitterImporter = i, this._logService = r, this._telemetryService = s, this._fileService = o, this._onDidChangeParseResult = this._register(new be()), this.onDidChangeParseResult = this._onDidChangeParseResult.event, this._injectionTreeSitterTrees = new Map(), this._versionId = 0, this._parseSessionDisposables = this._register(new We()), n ? this._register(It.runAndSubscribe(this.textModel.onDidChangeLanguage, a => this._onDidChangeLanguage(a ? a.newLanguage : this.textModel.getLanguageId()))) : this._register(this.textModel.onDidChangeLanguage(a => this._onDidChangeLanguage(a ? a.newLanguage : this.textModel.getLanguageId())));
  }
  get parseResult() {
    return this._rootTreeSitterTree;
  }
  async _onDidChangeLanguage(e) {
    this.parse(e);
  }
  async parse(e = this.textModel.getLanguageId()) {
    this._parseSessionDisposables.clear(), this._rootTreeSitterTree = void 0;
    const t = Kmt(this._parseSessionDisposables);
    let n;
    try {
      n = await this._getLanguage(e, t);
    } catch (s) {
      if (Ia(s)) return;
      throw s;
    }
    const i = await this._treeSitterImporter.getParserClass();
    if (t.isCancellationRequested) return;
    const r = this._parseSessionDisposables.add(new gwm(new i(), e, n, this._logService, this._telemetryService));
    if (this._rootTreeSitterTree = r, this._parseSessionDisposables.add(r.onDidUpdate(s => this._handleTreeUpdate(s))), this._parseSessionDisposables.add(this.textModel.onDidChangeContent(s => this._onDidChangeContent(r, [s]))), this._onDidChangeContent(r, void 0), !t.isCancellationRequested) return this._rootTreeSitterTree;
  }
  _getLanguage(e, t) {
    const n = this._treeSitterLanguages.getOrInitLanguage(e);
    if (n) return Promise.resolve(n);
    const i = [];
    return new Promise((r, s) => {
      i.push(this._treeSitterLanguages.onDidAddLanguage(o => {
        o.id === e && (Oo(i), r(o.language));
      })), t.onCancellationRequested(() => {
        Oo(i), s(new Ml());
      }, void 0, i);
    });
  }
  async _handleTreeUpdate(e, t, n) {
    if (e.ranges && e.versionId >= this._versionId) {
      this._versionId = e.versionId;
      const i = t ?? this._rootTreeSitterTree;
      let r;
      i.tree && (r = await this._collectInjections(i.tree), r && this._processInjections(r, i, n ?? this.textModel.getLanguageId(), e.includedModelChanges)), this._onDidChangeParseResult.fire({
        ranges: e.ranges,
        versionId: e.versionId,
        tree: this,
        languageId: this.textModel.getLanguageId(),
        hasInjections: !!r && r.size > 0
      });
    }
  }
  async _ensureInjectionQueries() {
    if (!this._queries) {
      const e = `vs/editor/common/languages/injections/${this.textModel.getLanguageId()}.scm`,
        t = $d.asFileUri(e);
      if (!(await this._fileService.exists(t))) this._queries = "";else if (this._fileService.hasProvider(t)) {
        const n = await this._fileService.readFile(t);
        this._queries = n.value.toString();
      } else this._queries = "";
    }
    return this._queries;
  }
  async _getQuery() {
    if (!this._query) {
      const e = await this._treeSitterLanguages.getLanguage(this.textModel.getLanguageId());
      if (!e) return;
      const t = await this._ensureInjectionQueries();
      if (t === "") return;
      const n = await this._treeSitterImporter.getQueryClass();
      this._query = new n(e, t);
    }
    return this._query;
  }
  async _collectInjections(e) {
    const t = await this._getQuery();
    if (!t || !e?.rootNode) return;
    const n = e.walk(),
      i = new Map();
    let r = !0;
    for (; r;) r = await this._processNode(n, t, i), await new Promise(s => Gre(s));
    return this._mergeAdjacentRanges(i);
  }
  _processNode(e, t, n) {
    const i = e.currentNode;
    return i.endPosition.row - i.startPosition.row <= 1e3 ? (this._processCaptures(t, i, n), e.gotoNextSibling() || this.gotoNextSiblingOfAncestor(e)) : e.gotoFirstChild() || e.gotoNextSibling() || this.gotoNextSiblingOfAncestor(e);
  }
  _processCaptures(e, t, n) {
    const i = e.captures(t);
    for (const r of i) {
      const s = r.setProperties?.["injection.language"];
      if (s) {
        const o = this._createRangeFromNode(r.node);
        n.has(s) || n.set(s, []), n.get(s)?.push(o);
      }
    }
  }
  _createRangeFromNode(e) {
    return {
      startIndex: e.startIndex,
      endIndex: e.endIndex,
      startPosition: {
        row: e.startPosition.row,
        column: e.startPosition.column
      },
      endPosition: {
        row: e.endPosition.row,
        column: e.endPosition.column
      }
    };
  }
  _mergeAdjacentRanges(e) {
    for (const [t, n] of e) {
      if (n.length <= 1) continue;
      const i = [];
      let r = n[0];
      for (let s = 1; s < n.length; s++) {
        const o = n[s];
        o.startIndex <= r.endIndex ? r = this._mergeRanges(r, o) : (i.push(r), r = o);
      }
      i.push(r), e.set(t, i);
    }
    return e;
  }
  _mergeRanges(e, t) {
    return {
      startIndex: e.startIndex,
      endIndex: Math.max(e.endIndex, t.endIndex),
      startPosition: e.startPosition,
      endPosition: t.endPosition.row > e.endPosition.row ? t.endPosition : e.endPosition
    };
  }
  async _processInjections(e, t, n, i) {
    for (const [r, s] of e) {
      const o = await this._treeSitterLanguages.getLanguage(r);
      if (!o) continue;
      const a = await this._getOrCreateInjectedTree(r, o, t, n);
      a && this._onDidChangeContent(a, i, s);
    }
  }
  async _getOrCreateInjectedTree(e, t, n, i) {
    let r = this._injectionTreeSitterTrees.get(e);
    if (!r) {
      const s = await this._treeSitterImporter.getParserClass();
      r = new gwm(new s(), e, t, this._logService, this._telemetryService), this._parseSessionDisposables.add(r.onDidUpdate(o => this._handleTreeUpdate(o, n, i))), this._injectionTreeSitterTrees.set(e, r);
    }
    return r;
  }
  gotoNextSiblingOfAncestor(e) {
    for (; e.gotoParent();) if (e.gotoNextSibling()) return !0;
    return !1;
  }
  getInjection(e, t) {
    if (this._injectionTreeSitterTrees.size === 0) return;
    let n = t === this.textModel.getLanguageId();
    for (const [i, r] of this._injectionTreeSitterTrees) if (r.tree) {
      if (n && r.ranges?.find(s => s.startIndex <= e && s.endIndex >= e)) return r;
      !n && r.languageId === t && (n = !0);
    }
  }
  _onDidChangeContent(e, t, n) {
    e.onDidChangeContent(this.textModel, t, n);
  }
};
q_a = re([C(3, g1r), C(4, Gn), C(5, jh), C(6, Mi)], q_a);
var gwm = class {
  constructor(e, t, n, i, r) {
    this.parser = e, this.languageId = t, this.language = n, this._logService = i, this._telemetryService = r, this._onDidUpdate = new be(), this.onDidUpdate = this._onDidUpdate.event, this._versionId = 0, this._editVersion = 0, this._isDisposed = !1, this._onDidChangeContentQueue = new Lyi(), this._lastYieldTime = 0, this.parser.setLanguage(n);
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
  findChangedNodes(e, t) {
    const n = e.walk(),
      i = t.walk(),
      r = [];
    let s = !0;
    do if (n.currentNode.hasChanges) {
      const o = n.currentNode.children,
        a = [],
        c = o.filter((l, u) => l?.hasChanges || i.currentNode.children.length <= u ? (a.push(u), !0) : !1);
      if (c.length === 0 || n.currentNode.hasError !== i.currentNode.hasError) {
        for (; n.currentNode.parent && s && !n.currentNode.isNamed;) s = pwm(n, i);
        const l = n.currentNode,
          u = ojS(n, e) ?? l;
        r.push({
          startIndex: u.startIndex,
          endIndex: l.endIndex,
          startPosition: u.startPosition,
          endPosition: l.endPosition
        }), s = mwm(n, i);
      } else c.length >= 1 && (s = sjS(n, i, a[0]));
    } else s = mwm(n, i); while (s);
    return r;
  }
  findTreeChanges(e, t, n) {
    let i = 0;
    const r = [];
    for (let s = 0; s < t.length; s++) {
      const o = t[s];
      if (r.length > 0 && o.startIndex >= r[r.length - 1].newRangeStartOffset && o.endIndex <= r[r.length - 1].newRangeEndOffset) continue;
      const a = e.walk(),
        c = () => a.startIndex < o.startIndex && a.endIndex > o.endIndex;
      for (; c();) {
        let f = a.gotoFirstChild(),
          v = !1;
        for (; f;) if (c() && a.currentNode.isNamed) {
          v = !0;
          break;
        } else f = a.gotoNextSibling();
        if (!v) {
          a.gotoParent();
          break;
        }
        if (a.currentNode.childCount === 0) break;
      }
      const l = a.currentNode.startPosition,
        u = a.currentNode.endPosition,
        h = a.currentNode.startIndex,
        p = a.currentNode.endIndex,
        g = {
          newRange: new _t(l.row + 1, l.column + 1, u.row + 1, u.column + 1),
          newRangeStartOffset: h,
          newRangeEndOffset: p
        };
      i < n.length && fwm(n[i], {
        startIndex: h,
        endIndex: p,
        startPosition: l,
        endPosition: u
      }) ? (n[i].startIndex < g.newRangeStartOffset && (g.newRange = g.newRange.setStartPosition(n[i].startPosition.row + 1, n[i].startPosition.column + 1), g.newRangeStartOffset = n[i].startIndex), n[i].endIndex > g.newRangeEndOffset && (g.newRange = g.newRange.setEndPosition(n[i].endPosition.row + 1, n[i].endPosition.column + 1), g.newRangeEndOffset = n[i].endIndex), i++) : i < n.length && n[i].endIndex < g.newRangeStartOffset && r.push({
        newRange: new _t(n[i].startPosition.row + 1, n[i].startPosition.column + 1, n[i].endPosition.row + 1, n[i].endPosition.column + 1),
        newRangeStartOffset: n[i].startIndex,
        newRangeEndOffset: n[i].endIndex
      }), r.length > 0 && r[r.length - 1].newRangeEndOffset >= g.newRangeStartOffset ? (r[r.length - 1].newRange = _t.fromPositions(r[r.length - 1].newRange.getStartPosition(), g.newRange.getEndPosition()), r[r.length - 1].newRangeEndOffset = g.newRangeEndOffset) : r.push(g);
    }
    return this._constrainRanges(r);
  }
  _constrainRanges(e) {
    if (!this.ranges) return e;
    const t = [];
    let n = 0,
      i = 0;
    for (; n < e.length && i < this.ranges.length;) {
      const r = e[n],
        s = this.ranges[i];
      if (r.newRangeEndOffset < s.startIndex) n++;else if (r.newRangeStartOffset > s.endIndex) i++;else {
        const o = Math.max(r.newRangeStartOffset, s.startIndex),
          a = Math.min(r.newRangeEndOffset, s.endIndex),
          c = r.newRange.intersectRanges(new _t(s.startPosition.row + 1, s.startPosition.column + 1, s.endPosition.row + 1, s.endPosition.column + 1));
        t.push({
          newRange: c,
          newRangeEndOffset: a,
          newRangeStartOffset: o
        }), a < r.newRangeEndOffset ? (r.newRange = _t.fromPositions(c.getEndPosition(), r.newRange.getEndPosition()), r.newRangeStartOffset = a + 1) : n++;
      }
    }
    return t;
  }
  onDidChangeContent(e, t, n) {
    const i = e.getVersionId();
    if (i === this._editVersion) return;
    let r = [];
    if (n && (r = this._setRanges(n)), t && t.length > 0) {
      this._unfiredChanges ? this._unfiredChanges.push(...t) : this._unfiredChanges = t;
      for (const s of t) this._applyEdits(s.changes, i);
    } else this._applyEdits([], i);
    this._onDidChangeContentQueue.queue(async () => {
      if (this.isDisposed) return;
      const s = this._lastFullyParsed;
      let o;
      this._lastFullyParsedWithEdits && this._lastFullyParsed && (o = this.findChangedNodes(this._lastFullyParsedWithEdits, this._lastFullyParsed));
      const a = await this._parseAndUpdateTree(e, i);
      if (a) {
        let c;
        o ? s && o && (c = this.findTreeChanges(a, o, r)) : this._ranges ? c = this._ranges.map(u => ({
          newRange: new _t(u.startPosition.row + 1, u.startPosition.column + 1, u.endPosition.row + 1, u.endPosition.column + 1),
          oldRangeLength: u.endIndex - u.startIndex,
          newRangeStartOffset: u.startIndex,
          newRangeEndOffset: u.endIndex
        })) : c = [{
          newRange: e.getFullModelRange(),
          newRangeStartOffset: 0,
          newRangeEndOffset: e.getValueLength()
        }];
        const l = this._unfiredChanges ?? [];
        this._unfiredChanges = void 0, this._onDidUpdate.fire({
          language: this.languageId,
          ranges: c,
          versionId: i,
          tree: a,
          includedModelChanges: l
        });
      }
    });
  }
  _applyEdits(e, t) {
    for (const n of e) {
      const i = jP.ofRange(_t.lift(n.range)),
        r = jP.ofText(n.text),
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
    this._editVersion = t;
  }
  async _parseAndUpdateTree(e, t) {
    const n = await this._parse(e);
    if (n) return this._tree?.delete(), this._tree = n, this._lastFullyParsed?.delete(), this._lastFullyParsed = n.copy(), this._lastFullyParsedWithEdits?.delete(), this._lastFullyParsedWithEdits = n.copy(), this._versionId = t, n;
    this._tree || this.parser.reset();
  }
  _parse(e) {
    let t = "fullParse";
    return this.tree && (t = "incrementalParse"), this._parseAndYield(e, t);
  }
  async _parseAndYield(e, t) {
    let n = 0,
      i = 0;
    const r = this._editVersion;
    let s;
    this._lastYieldTime = performance.now();
    do {
      const o = performance.now();
      try {
        s = this.parser.parse((a, c) => this._parseCallback(e, a), this._tree, {
          progressCallback: this._parseProgressCallback.bind(this),
          includedRanges: this._ranges
        });
      } catch {} finally {
        n += performance.now() - o, i++;
      }
      await new Promise(a => Gre(a));
    } while (!e.isDisposed() && !this.isDisposed && !s && r === e.getVersionId());
    return this.sendParseTimeTelemetry(t, n, i), s && r === e.getVersionId() ? s : void 0;
  }
  _parseProgressCallback(e) {
    const t = performance.now();
    return t - this._lastYieldTime > 50 ? (this._lastYieldTime = t, !0) : !1;
  }
  _parseCallback(e, t) {
    try {
      return e.getTextBuffer().getNearestChunk(t);
    } catch (n) {
      this._logService.debug("Error getting chunk for tree-sitter parsing", n);
    }
  }
  _setRanges(e) {
    const t = [];
    if (this._ranges) for (const n of e) {
      let i = !1;
      for (let r = 0; r < this._ranges.length; r++) {
        const s = this._ranges[r];
        if (ajS(s, n) || fwm(s, n)) {
          i = !0;
          break;
        }
      }
      i || t.push(n);
    } else t.push(...e);
    return this._ranges = e, t;
  }
  get ranges() {
    return this._ranges;
  }
  sendParseTimeTelemetry(e, t, n) {
    this._logService.debug(`Tree parsing (${e}) took ${t} ms and ${n} passes.`);
  }
};
function ajS(e, t) {
  return e.startPosition.row === t.startPosition.row && e.startPosition.column === t.startPosition.column && e.endPosition.row === t.endPosition.row && e.endPosition.column === t.endPosition.column && e.startIndex === t.startIndex && e.endIndex === t.endIndex;
}
function fwm(e, t) {
  return e.startIndex <= t.startIndex && e.endIndex >= t.startIndex || t.startIndex <= e.startIndex && t.endIndex >= e.startIndex;
}
I(), hi(), we(), pHe(), Ct(), Ya();
var cjS = "@vscode/tree-sitter-wasm/wasm";
function vwm(e) {
  return `${NEt && e.isBuilt ? cns : XKe}/${cjS}`;
}
var ljS = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._treeSitterImporter = e, this._fileService = t, this._environmentService = n, this._registeredLanguages = i, this._languages = new ujS(), this._onDidAddLanguage = this._register(new be()), this.onDidAddLanguage = this._onDidAddLanguage.event;
    }
    getOrInitLanguage(e) {
      if (this._languages.isCached(e)) return this._languages.getSyncIfCached(e);
      this._addLanguage(e);
    }
    async getLanguage(e) {
      return this._languages.isCached(e) ? this._languages.getSyncIfCached(e) : (await this._addLanguage(e), this._languages.get(e));
    }
    async _addLanguage(e) {
      if (!this._languages.get(e)) {
        this._languages.set(e, this._fetchLanguage(e));
        const n = await this._languages.get(e);
        if (!n) return;
        this._onDidAddLanguage.fire({
          id: e,
          language: n
        });
      }
    }
    async _fetchLanguage(e) {
      const t = this._registeredLanguages.get(e),
        n = this._getLanguageLocation(e);
      if (!t || !n) return;
      const i = `${n}/${t}.wasm`,
        r = await this._fileService.readFile($d.asFileUri(i));
      return (await this._treeSitterImporter.getLanguageClass()).load(r.value.buffer);
    }
    _getLanguageLocation(e) {
      if (this._registeredLanguages.get(e)) return vwm(this._environmentService);
    }
  },
  ujS = class {
    constructor() {
      this._values = new Map();
    }
    set(e, t) {
      this._values.set(e, new djS(t));
    }
    get(e) {
      return this._values.get(e)?.promise;
    }
    getSyncIfCached(e) {
      return this._values.get(e)?.result?.data;
    }
    isCached(e) {
      return this._values.get(e)?.result !== void 0;
    }
  },
  djS = class {
    constructor(e) {
      this.promise = e, e.then(t => {
        this._result = new H_n(t, void 0);
      }).catch(t => {
        this._result = new H_n(void 0, t);
      });
    }
    get result() {
      return this._result;
    }
  };
nt();