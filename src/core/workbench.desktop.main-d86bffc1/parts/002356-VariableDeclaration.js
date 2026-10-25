var ERb = class yQm {
    constructor(t, n) {
      this._disposables = new We(), this._availableHeight = 0, this._minimumWidth = 0, this._lineHeight = n.fontInfo.lineHeight, this._typicalHalfwidthCharacterWidth = n.fontInfo.typicalHalfwidthCharacterWidth, this._listContainer = document.createElement("div"), this._listContainer.className = "rename-box rename-candidate-list-container", t.appendChild(this._listContainer), this._listWidget = yQm._createListWidget(this._listContainer, this._candidateViewHeight, n.fontInfo), this._listWidget.onDidChangeFocus(i => {
        i.elements.length === 1 && n.onFocusChange(i.elements[0].newSymbolName);
      }, this._disposables), this._listWidget.onDidChangeSelection(i => {
        i.elements.length === 1 && n.onSelectionChange();
      }, this._disposables), this._disposables.add(this._listWidget.onDidBlur(i => {
        this._listWidget.setFocus([]);
      })), this._listWidget.style(h0e({
        listInactiveFocusForeground: aBt,
        listInactiveFocusBackground: cBt
      }));
    }
    dispose() {
      this._listWidget.dispose(), this._disposables.dispose();
    }
    layout({
      height: t,
      width: n
    }) {
      this._availableHeight = t, this._minimumWidth = n;
    }
    setCandidates(t) {
      this._listWidget.splice(0, 0, t);
      const n = this._pickListHeight(this._listWidget.length),
        i = this._pickListWidth(t);
      this._listWidget.layout(n, i), this._listContainer.style.height = `${n}px`, this._listContainer.style.width = `${i}px`, _x(k(1528, null, t.length));
    }
    clearCandidates() {
      this._listContainer.style.height = "0px", this._listContainer.style.width = "0px", this._listWidget.splice(0, this._listWidget.length, []);
    }
    get nCandidates() {
      return this._listWidget.length;
    }
    get focusedCandidate() {
      if (this._listWidget.length === 0) return;
      const t = this._listWidget.getSelectedElements()[0];
      if (t !== void 0) return t.newSymbolName;
      const n = this._listWidget.getFocusedElements()[0];
      if (n !== void 0) return n.newSymbolName;
    }
    focusNext() {
      if (this._listWidget.length === 0) return !1;
      const t = this._listWidget.getFocus();
      if (t.length === 0) return this._listWidget.focusFirst(), this._listWidget.reveal(0), !0;
      if (t[0] === this._listWidget.length - 1) return this._listWidget.setFocus([]), this._listWidget.reveal(0), !1;
      {
        this._listWidget.focusNext();
        const n = this._listWidget.getFocus()[0];
        return this._listWidget.reveal(n), !0;
      }
    }
    focusPrevious() {
      if (this._listWidget.length === 0) return !1;
      const t = this._listWidget.getFocus();
      if (t.length === 0) {
        this._listWidget.focusLast();
        const n = this._listWidget.getFocus()[0];
        return this._listWidget.reveal(n), !0;
      } else {
        if (t[0] === 0) return this._listWidget.setFocus([]), !1;
        {
          this._listWidget.focusPrevious();
          const n = this._listWidget.getFocus()[0];
          return this._listWidget.reveal(n), !0;
        }
      }
    }
    clearFocus() {
      this._listWidget.setFocus([]);
    }
    get _candidateViewHeight() {
      const {
        totalHeight: t
      } = eKo.getLayoutInfo({
        lineHeight: this._lineHeight
      });
      return t;
    }
    _pickListHeight(t) {
      const n = this._candidateViewHeight * t;
      return Math.min(n, this._availableHeight, this._candidateViewHeight * 7);
    }
    _pickListWidth(t) {
      const n = Math.ceil(Math.max(...t.map(r => r.newSymbolName.length)) * this._typicalHalfwidthCharacterWidth);
      return Math.max(this._minimumWidth, 25 + n + 10);
    }
    static _createListWidget(t, n, i) {
      const r = new class {
          getTemplateId(o) {
            return "candidate";
          }
          getHeight(o) {
            return n;
          }
        }(),
        s = new class {
          constructor() {
            this.templateId = "candidate";
          }
          renderTemplate(o) {
            return new eKo(o, i);
          }
          renderElement(o, a, c) {
            c.populate(o);
          }
          disposeTemplate(o) {
            o.dispose();
          }
        }();
      return new gR("NewSymbolNameCandidates", t, r, [s], {
        keyboardSupport: !1,
        mouseSupport: !0,
        multipleSelectionSupport: !1
      });
    }
  },
  IRb = class {
    constructor() {
      this._buttonHoverContent = "", this._onDidInputChange = new be(), this.onDidInputChange = this._onDidInputChange.event, this._disposables = new We();
    }
    get domNode() {
      return this._domNode || (this._domNode = document.createElement("div"), this._domNode.className = "rename-input-with-button", this._domNode.style.display = "flex", this._domNode.style.flexDirection = "row", this._domNode.style.alignItems = "center", this._inputNode = document.createElement("input"), this._inputNode.className = "rename-input", this._inputNode.type = "text", this._inputNode.style.border = "none", this._inputNode.setAttribute("aria-label", k(1529, null)), this._domNode.appendChild(this._inputNode), this._buttonNode = document.createElement("div"), this._buttonNode.className = "rename-suggestions-button", this._buttonNode.setAttribute("tabindex", "0"), this._buttonGenHoverText = k(1530, null), this._buttonCancelHoverText = k(1531, null), this._buttonHoverContent = this._buttonGenHoverText, this._disposables.add(tF().setupDelayedHover(this._buttonNode, () => ({
        content: this._buttonHoverContent,
        appearance: {
          showPointer: !0,
          compact: !0
        }
      }))), this._domNode.appendChild(this._buttonNode), this._disposables.add(Yt(this.input, On.INPUT, () => this._onDidInputChange.fire())), this._disposables.add(Yt(this.input, On.KEY_DOWN, e => {
        const t = new Cu(e);
        (t.keyCode === ve.LeftArrow || t.keyCode === ve.RightArrow) && this._onDidInputChange.fire();
      })), this._disposables.add(Yt(this.input, On.CLICK, () => this._onDidInputChange.fire())), this._disposables.add(Yt(this.input, On.FOCUS, () => {
        this.domNode.style.outlineWidth = "1px", this.domNode.style.outlineStyle = "solid", this.domNode.style.outlineOffset = "-1px", this.domNode.style.outlineColor = "var(--vscode-focusBorder)";
      })), this._disposables.add(Yt(this.input, On.BLUR, () => {
        this.domNode.style.outline = "none";
      }))), this._domNode;
    }
    get input() {
      return Pm(this._inputNode), this._inputNode;
    }
    get button() {
      return Pm(this._buttonNode), this._buttonNode;
    }
    get buttonState() {
      return this._buttonState;
    }
    setSparkleButton() {
      this._buttonState = "sparkle", this._sparkleIcon ??= D5(Oe.sparkle), Hd(this.button), this.button.appendChild(this._sparkleIcon), this.button.setAttribute("aria-label", "Generating new name suggestions"), this._buttonHoverContent = this._buttonGenHoverText, this.input.focus();
    }
    setStopButton() {
      this._buttonState = "stop", this._stopIcon ??= D5(Oe.stopCircle), Hd(this.button), this.button.appendChild(this._stopIcon), this.button.setAttribute("aria-label", "Cancel generating new name suggestions"), this._buttonHoverContent = this._buttonCancelHoverText, this.input.focus();
    }
    dispose() {
      this._disposables.dispose();
    }
  },
  bLp = class ZUa {
    constructor(t, n) {
      this._domNode = document.createElement("div"), this._domNode.className = "rename-box rename-candidate", this._domNode.style.display = "flex", this._domNode.style.columnGap = "5px", this._domNode.style.alignItems = "center", this._domNode.style.height = `${n.lineHeight}px`, this._domNode.style.padding = `${ZUa._PADDING}px`;
      const i = document.createElement("div");
      i.style.display = "flex", i.style.alignItems = "center", i.style.width = i.style.height = `${n.lineHeight * .8}px`, this._domNode.appendChild(i), this._icon = D5(Oe.sparkle), this._icon.style.display = "none", i.appendChild(this._icon), this._label = document.createElement("div"), v2(this._label, n), this._domNode.appendChild(this._label), t.appendChild(this._domNode);
    }
    populate(t) {
      this._updateIcon(t), this._updateLabel(t);
    }
    _updateIcon(t) {
      const n = !!t.tags?.includes(Uas.AIGenerated);
      this._icon.style.display = n ? "inherit" : "none";
    }
    _updateLabel(t) {
      this._label.innerText = t.newSymbolName;
    }
    static getLayoutInfo({
      lineHeight: t
    }) {
      return {
        totalHeight: t + ZUa._PADDING * 2
      };
    }
    dispose() {}
  };
bLp._PADDING = 2;
var eKo = bLp,
  tKo = class {
    constructor(e, t, n) {
      this.model = e, this.position = t, this._providerRenameIdx = 0, this._providers = n.ordered(e);
    }
    hasProvider() {
      return this._providers.length > 0;
    }
    async resolveRenameLocation(e) {
      const t = [];
      for (this._providerRenameIdx = 0; this._providerRenameIdx < this._providers.length; this._providerRenameIdx++) {
        const i = this._providers[this._providerRenameIdx];
        if (!i.resolveRenameLocation) break;
        const r = await i.resolveRenameLocation(this.model, this.position, e);
        if (r) {
          if (r.rejectReason) {
            t.push(r.rejectReason);
            continue;
          }
          return r;
        }
      }
      this._providerRenameIdx = 0;
      const n = this.model.getWordAtPosition(this.position);
      return n ? {
        range: new _t(this.position.lineNumber, n.startColumn, this.position.lineNumber, n.endColumn),
        text: n.word,
        rejectReason: t.length > 0 ? t.join(`
`) : void 0
      } : {
        range: _t.fromPositions(this.position),
        text: "",
        rejectReason: t.length > 0 ? t.join(`
`) : void 0
      };
    }
    async provideRenameEdits(e, t) {
      return this._provideRenameEdits(e, this._providerRenameIdx, [], t);
    }
    async _provideRenameEdits(e, t, n, i) {
      const r = this._providers[t];
      if (!r) return {
        edits: [],
        rejectReason: n.join(`
`)
      };
      const s = await r.provideRenameEdits(this.model, this.position, e, i);
      if (s) {
        if (s.rejectReason) return this._provideRenameEdits(e, t + 1, n.concat(s.rejectReason), i);
      } else return this._provideRenameEdits(e, t + 1, n.concat(k(1514, null)), i);
      return s;
    }
  };
async function xRb(e, t, n, i) {
  const r = new tKo(t, n, e),
    s = await r.resolveRenameLocation(ur.None);
  return s?.rejectReason ? {
    edits: [],
    rejectReason: s.rejectReason
  } : r.provideRenameEdits(i, ur.None);
}
var Q2e = class {
  constructor(e, t, n, i, r, s, o, a, c) {
    this.editor = e, this._instaService = t, this._notificationService = n, this._bulkEditService = i, this._progressService = r, this._logService = s, this._configService = o, this._languageFeaturesService = a, this._telemetryService = c, this._disposableStore = new We(), this._cts = new So(), this._renameWidget = this._disposableStore.add(this._instaService.createInstance(Jzo, this.editor, ["acceptRenameInput", "acceptRenameInputWithPreview"]));
  }
  static get(e) {
    return e.getContribution(Q2e.ID);
  }
  dispose() {
    this._disposableStore.dispose(), this._cts.dispose(!0);
  }
  async run() {
    const e = this._logService.trace.bind(this._logService, "[rename]");
    if (this._cts.dispose(!0), this._cts = new So(), !this.editor.hasModel()) {
      e("editor has no model");
      return;
    }
    const t = this.editor.getPosition(),
      n = new tKo(this.editor.getModel(), t, this._languageFeaturesService.renameProvider);
    if (!n.hasProvider()) {
      e("skeleton has no provider");
      return;
    }
    const i = new zMe(this.editor, 5, void 0, this._cts.token);
    let r;
    try {
      e("resolving rename location");
      const g = n.resolveRenameLocation(i.token);
      this._progressService.showWhile(g, 250), r = await g, e("resolved rename location");
    } catch (g) {
      g instanceof Ml ? e("resolve rename location cancelled", JSON.stringify(g, null, "	")) : (e("resolve rename location failed", g instanceof Error ? g : JSON.stringify(g, null, "	")), (typeof g == "string" || JT(g)) && y2.get(this.editor)?.showMessage(g || k(1515, null), t));
      return;
    } finally {
      i.dispose();
    }
    if (!r) {
      e("returning early - no loc");
      return;
    }
    if (r.rejectReason) {
      e(`returning early - rejected with reason: ${r.rejectReason}`, r.rejectReason), y2.get(this.editor)?.showMessage(r.rejectReason, t);
      return;
    }
    if (i.token.isCancellationRequested) {
      e("returning early - cts1 cancelled");
      return;
    }
    const s = new zMe(this.editor, 5, r.range, this._cts.token),
      o = this.editor.getModel(),
      a = this._languageFeaturesService.newSymbolNamesProvider.all(o),
      c = await Promise.all(a.map(async g => [g, (await g.supportsAutomaticNewSymbolNamesTriggerKind) ?? !1])),
      l = (g, f) => {
        let v = c.slice();
        return g === Tyn.Automatic && (v = v.filter(([b, y]) => y)), v.map(([b]) => b.provideNewSymbolNames(o, r.range, g, f));
      };
    e("creating rename input field and awaiting its result");
    const u = this._bulkEditService.hasPreviewHandler() && this._configService.getValue(this.editor.getModel().uri, "editor.rename.enablePreview"),
      h = await this._renameWidget.getInput(r.range, r.text, u, a.length > 0 ? l : void 0, s);
    if (e("received response from rename input field"), typeof h == "boolean") {
      e(`returning early - rename input field response - ${h}`), h && this.editor.focus(), s.dispose();
      return;
    }
    this.editor.focus(), e("requesting rename edits");
    const p = Pk(n.provideRenameEdits(h.newName, s.token), s.token).then(async g => {
      if (!g) {
        e("returning early - no rename edits result");
        return;
      }
      if (!this.editor.hasModel()) {
        e("returning early - no model after rename edits are provided");
        return;
      }
      if (g.rejectReason) {
        e(`returning early - rejected with reason: ${g.rejectReason}`), this._notificationService.info(g.rejectReason);
        return;
      }
      this.editor.setSelection(_t.fromPositions(this.editor.getSelection().getPosition())), e("applying edits"), this._bulkEditService.apply(g, {
        editor: this.editor,
        showPreview: h.wantsPreview,
        label: k(1516, null, r?.text, h.newName),
        code: "undoredo.rename",
        quotableLabel: k(1517, null, r?.text, h.newName),
        respectAutoSaveConfig: !0
      }).then(f => {
        e("edits applied"), f.ariaSummary && Gy(k(1518, null, r.text, h.newName, f.ariaSummary));
      }).catch(f => {
        e(`error when applying edits ${JSON.stringify(f, null, "	")}`), this._notificationService.error(k(1519, null)), this._logService.error(f);
      });
    }, g => {
      e("error when providing rename edits", JSON.stringify(g, null, "	")), this._notificationService.error(k(1520, null)), this._logService.error(g);
    }).finally(() => {
      s.dispose();
    });
    return e("returning rename operation"), this._progressService.showWhile(p, 250), p;
  }
  acceptRenameInput(e) {
    this._renameWidget.acceptInput(e);
  }
  cancelRenameInput() {
    this._renameWidget.cancelInput(!0, "cancelRenameInput command");
  }
  focusNextRenameSuggestion() {
    this._renameWidget.focusNextRenameSuggestion();
  }
  focusPreviousRenameSuggestion() {
    this._renameWidget.focusPreviousRenameSuggestion();
  }
};
Q2e.ID = "editor.contrib.renameController", Q2e = re([C(1, wt), C(2, pi), C(3, wL), C(4, _2), C(5, Gn), C(6, Fv), C(7, sl), C(8, jh)], Q2e);
var ARb = class extends Ka {
  constructor() {
    super({
      id: "editor.action.rename",
      label: De(1522, "Rename Symbol"),
      precondition: he.and(mn.writable, mn.hasRenameProvider),
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: ve.F2,
        weight: 100
      },
      contextMenuOpts: {
        group: "1_modification",
        order: 1.1
      }
    });
  }
  runCommand(e, t) {
    const n = e.get(ic),
      [i, r] = Array.isArray(t) && t || [void 0, void 0];
    return Ae.isUri(i) && Yn.isIPosition(r) ? n.openCodeEditor({
      resource: i
    }, n.getActiveCodeEditor()).then(s => {
      s && (s.setPosition(r), s.invokeWithinContext(o => (this.reportTelemetry(o, s), this.run(o, s))));
    }, Vr) : super.runCommand(e, t);
  }
  run(e, t) {
    const n = e.get(Gn),
      i = Q2e.get(t);
    return i ? (n.trace("[RenameAction] got controller, running..."), i.run()) : (n.trace("[RenameAction] returning early - controller missing"), Promise.resolve());
  }
};
vp(Q2e.ID, Q2e, 4), vo(ARb);
var nKo = h2.bindToContribution(Q2e.get);
Hc(new nKo({
  id: "acceptRenameInput",
  precondition: NQt,
  handler: e => e.acceptRenameInput(!1),
  kbOpts: {
    weight: 199,
    kbExpr: he.and(mn.focus, he.not("isComposing")),
    primary: ve.Enter
  }
})), Hc(new nKo({
  id: "acceptRenameInputWithPreview",
  precondition: he.and(NQt, he.has("config.editor.rename.enablePreview")),
  handler: e => e.acceptRenameInput(!0),
  kbOpts: {
    weight: 199,
    kbExpr: he.and(mn.focus, he.not("isComposing")),
    primary: Me.CtrlCmd + ve.Enter
  }
})), Hc(new nKo({
  id: "cancelRenameInput",
  precondition: NQt,
  handler: e => e.cancelRenameInput(),
  kbOpts: {
    weight: 199,
    kbExpr: mn.focus,
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape]
  }
})), Ye(class extends vt {
  constructor() {
    super({
      id: "focusNextRenameSuggestion",
      title: {
        ...De(1523, "Focus Next Rename Suggestion")
      },
      precondition: NQt,
      keybinding: [{
        primary: ve.DownArrow,
        weight: 199
      }]
    });
  }
  run(t) {
    const n = t.get(ic).getFocusedCodeEditor();
    if (!n) return;
    const i = Q2e.get(n);
    i && i.focusNextRenameSuggestion();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "focusPreviousRenameSuggestion",
      title: {
        ...De(1524, "Focus Previous Rename Suggestion")
      },
      precondition: NQt,
      keybinding: [{
        primary: ve.UpArrow,
        weight: 199
      }]
    });
  }
  run(t) {
    const n = t.get(ic).getFocusedCodeEditor();
    if (!n) return;
    const i = Q2e.get(n);
    i && i.focusPreviousRenameSuggestion();
  }
}), yY("_executeDocumentRenameProvider", function (e, t, n, ...i) {
  const [r] = i;
  Pm(typeof r == "string");
  const {
    renameProvider: s
  } = e.get(sl);
  return xRb(s, t, n, r);
}), yY("_executePrepareRename", async function (e, t, n) {
  const {
      renameProvider: i
    } = e.get(sl),
    s = await new tKo(t, n, i).resolveRenameLocation(ur.None);
  if (s?.rejectReason) throw new Error(s.rejectReason);
  return s;
}), yn.as(gu.Configuration).registerConfiguration({
  id: "editor",
  properties: {
    "editor.rename.enablePreview": {
      scope: 6,
      description: k(1521, null),
      default: !0,
      type: "boolean"
    }
  }
}), I(), gn(), we(), Cc(), VT(), Av(), TD();
var DHn = class extends Ee {
  constructor(e, t, n) {
    super(), this.editor = e, this.languageConfigurationService = t, this.editorWorkerService = n, this.decorations = this.editor.createDecorationsCollection(), this.options = this.createOptions(e.getOption(74)), this.computePromise = null, this.currentOccurrences = {}, this._register(e.onDidChangeModel(i => {
      this.currentOccurrences = {}, this.options = this.createOptions(e.getOption(74)), this.stop(), this.computeSectionHeaders.schedule(0);
    })), this._register(e.onDidChangeModelLanguage(i => {
      this.currentOccurrences = {}, this.options = this.createOptions(e.getOption(74)), this.stop(), this.computeSectionHeaders.schedule(0);
    })), this._register(t.onDidChange(i => {
      const r = this.editor.getModel()?.getLanguageId();
      r && i.affects(r) && (this.currentOccurrences = {}, this.options = this.createOptions(e.getOption(74)), this.stop(), this.computeSectionHeaders.schedule(0));
    })), this._register(e.onDidChangeConfiguration(i => {
      this.options && !i.hasChanged(74) || (this.options = this.createOptions(e.getOption(74)), this.updateDecorations([]), this.stop(), this.computeSectionHeaders.schedule(0));
    })), this._register(this.editor.onDidChangeModelContent(i => {
      this.computeSectionHeaders.schedule();
    })), this._register(e.onDidChangeModelTokens(i => {
      this.computeSectionHeaders.isScheduled() || this.computeSectionHeaders.schedule(1e3);
    })), this.computeSectionHeaders = this._register(new sc(() => {
      this.findSectionHeaders();
    }, 250)), this.computeSectionHeaders.schedule(0);
  }
  createOptions(e) {
    if (!e || !this.editor.hasModel()) return;
    const t = this.editor.getModel().getLanguageId();
    if (!t) return;
    const n = this.languageConfigurationService.getLanguageConfiguration(t).comments,
      i = this.languageConfigurationService.getLanguageConfiguration(t).foldingRules;
    if (!(!n && !i?.markers)) return {
      foldingRules: i,
      markSectionHeaderRegex: e.markSectionHeaderRegex,
      findMarkSectionHeaders: e.showMarkSectionHeaders,
      findRegionSectionHeaders: e.showRegionSectionHeaders
    };
  }
  findSectionHeaders() {
    if (!this.editor.hasModel() || !this.options?.findMarkSectionHeaders && !this.options?.findRegionSectionHeaders) return;
    const e = this.editor.getModel();
    if (e.isDisposed() || e.isTooLargeForSyncing()) return;
    const t = e.getVersionId();
    this.editorWorkerService.findSectionHeaders(e.uri, this.options).then(n => {
      e.isDisposed() || e.getVersionId() !== t || this.updateDecorations(n);
    });
  }
  updateDecorations(e) {
    const t = this.editor.getModel();
    t && (e = e.filter(r => {
      if (!r.shouldBeInComments) return !0;
      const s = t.validateRange(r.range),
        o = t.tokenization.getLineTokens(s.startLineNumber),
        a = o.findTokenIndexAtOffset(s.startColumn - 1),
        c = o.getStandardTokenType(a);
      return o.getLanguageId(a) === t.getLanguageId() && c === 1;
    }));
    const n = Object.values(this.currentOccurrences).map(r => r.decorationId),
      i = e.map(r => RRb(r));
    this.editor.changeDecorations(r => {
      const s = r.deltaDecorations(n, i);
      this.currentOccurrences = {};
      for (let o = 0, a = s.length; o < a; o++) {
        const c = {
          sectionHeader: e[o],
          decorationId: s[o]
        };
        this.currentOccurrences[c.decorationId] = c;
      }
    });
  }
  stop() {
    this.computeSectionHeaders.cancel(), this.computePromise && (this.computePromise.cancel(), this.computePromise = null);
  }
  dispose() {
    super.dispose(), this.stop(), this.decorations.clear();
  }
};
DHn.ID = "editor.sectionHeaderDetector", DHn = re([C(1, bC), C(2, ZC)], DHn);
function RRb(e) {
  return {
    range: e.range,
    options: Zd.createDynamic({
      description: "section-header",
      stickiness: 3,
      collapseOnReplaceEdit: !0,
      minimap: {
        color: void 0,
        position: 1,
        sectionHeaderStyle: e.hasSeparatorLine ? 2 : 1,
        sectionHeaderText: e.text
      }
    })
  };
}
vp(DHn.ID, DHn, 1), I(), we(), ii(), Gl(), Sn(), gn(), Lr(), us(), I(), x9e(), us(), Xn(), I(), jy(), ya(), rr(), NYe();
var MRb = class VPr {
    static create(t, n) {
      return new VPr(t, new DRb(n));
    }
    get startLineNumber() {
      return this._startLineNumber;
    }
    get endLineNumber() {
      return this._endLineNumber;
    }
    constructor(t, n) {
      this._startLineNumber = t, this._tokens = n, this._endLineNumber = this._startLineNumber + this._tokens.getMaxDeltaLine();
    }
    toString() {
      return this._tokens.toString(this._startLineNumber);
    }
    _updateEndLineNumber() {
      this._endLineNumber = this._startLineNumber + this._tokens.getMaxDeltaLine();
    }
    isEmpty() {
      return this._tokens.isEmpty();
    }
    getLineTokens(t) {
      return this._startLineNumber <= t && t <= this._endLineNumber ? this._tokens.getLineTokens(t - this._startLineNumber) : null;
    }
    getRange() {
      const t = this._tokens.getRange();
      return t && new _t(this._startLineNumber + t.startLineNumber, t.startColumn, this._startLineNumber + t.endLineNumber, t.endColumn);
    }
    removeTokens(t) {
      const n = t.startLineNumber - this._startLineNumber,
        i = t.endLineNumber - this._startLineNumber;
      this._startLineNumber += this._tokens.removeTokens(n, t.startColumn - 1, i, t.endColumn - 1), this._updateEndLineNumber();
    }
    split(t) {
      const n = t.startLineNumber - this._startLineNumber,
        i = t.endLineNumber - this._startLineNumber,
        [r, s, o] = this._tokens.split(n, t.startColumn - 1, i, t.endColumn - 1);
      return [new VPr(this._startLineNumber, r), new VPr(this._startLineNumber + o, s)];
    }
    applyEdit(t, n) {
      const [i, r, s] = LYe(n);
      this.acceptEdit(t, i, r, s, n.length > 0 ? n.charCodeAt(0) : Cn.Null);
    }
    acceptEdit(t, n, i, r, s) {
      this._acceptDeleteRange(t), this._acceptInsertText(new Yn(t.startLineNumber, t.startColumn), n, i, r, s), this._updateEndLineNumber();
    }
    _acceptDeleteRange(t) {
      if (t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn) return;
      const n = t.startLineNumber - this._startLineNumber,
        i = t.endLineNumber - this._startLineNumber;
      if (i < 0) {
        const s = i - n;
        this._startLineNumber -= s;
        return;
      }
      const r = this._tokens.getMaxDeltaLine();
      if (!(n >= r + 1)) {
        if (n < 0 && i >= r + 1) {
          this._startLineNumber = 0, this._tokens.clear();
          return;
        }
        if (n < 0) {
          const s = -n;
          this._startLineNumber -= s, this._tokens.acceptDeleteRange(t.startColumn - 1, 0, 0, i, t.endColumn - 1);
        } else this._tokens.acceptDeleteRange(0, n, t.startColumn - 1, i, t.endColumn - 1);
      }
    }
    _acceptInsertText(t, n, i, r, s) {
      if (n === 0 && i === 0) return;
      const o = t.lineNumber - this._startLineNumber;
      if (o < 0) {
        this._startLineNumber += n;
        return;
      }
      const a = this._tokens.getMaxDeltaLine();
      o >= a + 1 || this._tokens.acceptInsertText(o, t.column - 1, n, i, r, s);
    }
  },
  DRb = class QUa {
    constructor(t) {
      this._tokens = t, this._tokenCount = t.length / 4;
    }
    toString(t) {
      const n = [];
      for (let i = 0; i < this._tokenCount; i++) n.push(`(${this._getDeltaLine(i) + t},${this._getStartCharacter(i)}-${this._getEndCharacter(i)})`);
      return `[${n.join(",")}]`;
    }
    getMaxDeltaLine() {
      const t = this._getTokenCount();
      return t === 0 ? -1 : this._getDeltaLine(t - 1);
    }
    getRange() {
      const t = this._getTokenCount();
      if (t === 0) return null;
      const n = this._getStartCharacter(0),
        i = this._getDeltaLine(t - 1),
        r = this._getEndCharacter(t - 1);
      return new _t(0, n + 1, i, r + 1);
    }
    _getTokenCount() {
      return this._tokenCount;
    }
    _getDeltaLine(t) {
      return this._tokens[4 * t];
    }
    _getStartCharacter(t) {
      return this._tokens[4 * t + 1];
    }
    _getEndCharacter(t) {
      return this._tokens[4 * t + 2];
    }
    isEmpty() {
      return this._getTokenCount() === 0;
    }
    getLineTokens(t) {
      let n = 0,
        i = this._getTokenCount() - 1;
      for (; n < i;) {
        const r = n + Math.floor((i - n) / 2),
          s = this._getDeltaLine(r);
        if (s < t) n = r + 1;else if (s > t) i = r - 1;else {
          let o = r;
          for (; o > n && this._getDeltaLine(o - 1) === t;) o--;
          let a = r;
          for (; a < i && this._getDeltaLine(a + 1) === t;) a++;
          return new yLp(this._tokens.subarray(4 * o, 4 * a + 4));
        }
      }
      return this._getDeltaLine(n) === t ? new yLp(this._tokens.subarray(4 * n, 4 * n + 4)) : null;
    }
    clear() {
      this._tokenCount = 0;
    }
    removeTokens(t, n, i, r) {
      const s = this._tokens,
        o = this._tokenCount;
      let a = 0,
        c = !1,
        l = 0;
      for (let u = 0; u < o; u++) {
        const h = 4 * u,
          p = s[h],
          g = s[h + 1],
          f = s[h + 2],
          v = s[h + 3];
        if ((p > t || p === t && f >= n) && (p < i || p === i && g <= r)) c = !0;else {
          if (a === 0 && (l = p), c) {
            const b = 4 * a;
            s[b] = p - l, s[b + 1] = g, s[b + 2] = f, s[b + 3] = v;
          }
          a++;
        }
      }
      return this._tokenCount = a, l;
    }
    split(t, n, i, r) {
      const s = this._tokens,
        o = this._tokenCount,
        a = [],
        c = [];
      let l = a,
        u = 0,
        h = 0;
      for (let p = 0; p < o; p++) {
        const g = 4 * p,
          f = s[g],
          v = s[g + 1],
          b = s[g + 2],
          y = s[g + 3];
        if (f > t || f === t && b >= n) {
          if (f < i || f === i && v <= r) continue;
          l !== c && (l = c, u = 0, h = f);
        }
        l[u++] = f - h, l[u++] = v, l[u++] = b, l[u++] = y;
      }
      return [new QUa(new Uint32Array(a)), new QUa(new Uint32Array(c)), h];
    }
    acceptDeleteRange(t, n, i, r, s) {
      const o = this._tokens,
        a = this._tokenCount,
        c = r - n;
      let l = 0,
        u = !1;
      for (let h = 0; h < a; h++) {
        const p = 4 * h;
        let g = o[p],
          f = o[p + 1],
          v = o[p + 2];
        const b = o[p + 3];
        if (g < n || g === n && v <= i) {
          l++;
          continue;
        } else if (g === n && f < i) g === r && v > s ? v -= s - i : v = i;else if (g === n && f === i) {
          if (g === r && v > s) v -= s - i;else {
            u = !0;
            continue;
          }
        } else if (g < r || g === r && f < s) {
          if (g === r && v > s) g = n, f = i, v = f + (v - s);else {
            u = !0;
            continue;
          }
        } else if (g > r) {
          if (c === 0 && !u) {
            l = a;
            break;
          }
          g -= c;
        } else if (g === r && f >= s) t && g === 0 && (f += t, v += t), g -= c, f -= s - i, v -= s - i;else throw new Error("Not possible!");
        const y = 4 * l;
        o[y] = g, o[y + 1] = f, o[y + 2] = v, o[y + 3] = b, l++;
      }
      this._tokenCount = l;
    }
    acceptInsertText(t, n, i, r, s, o) {
      const a = i === 0 && r === 1 && (o >= Cn.Digit0 && o <= Cn.Digit9 || o >= Cn.A && o <= Cn.Z || o >= Cn.a && o <= Cn.z),
        c = this._tokens,
        l = this._tokenCount;
      for (let u = 0; u < l; u++) {
        const h = 4 * u;
        let p = c[h],
          g = c[h + 1],
          f = c[h + 2];
        if (!(p < t || p === t && f < n)) {
          if (p === t && f === n) {
            if (a) f += 1;else continue;
          } else if (p === t && g < n && n < f) i === 0 ? f += r : f = n;else {
            if (p === t && g === n && a) continue;
            if (p === t) {
              if (p += i, i === 0) g += r, f += r;else {
                const v = f - g;
                g = s + (g - n), f = g + v;
              }
            } else p += i;
          }
          c[h] = p, c[h + 1] = g, c[h + 2] = f;
        }
      }
    }
  },
  yLp = class {
    constructor(e) {
      this._tokens = e;
    }
    getCount() {
      return this._tokens.length / 4;
    }
    getStartCharacter(e) {
      return this._tokens[4 * e + 1];
    }
    getEndCharacter(e) {
      return this._tokens[4 * e + 2];
    }
    getMetadata(e) {
      return this._tokens[4 * e + 3];
    }
  };
El();
var afr = !1,
  iKo = class {
    constructor(e, t, n, i) {
      this._legend = e, this._themeService = t, this._languageService = n, this._logService = i, this._hasWarnedOverlappingTokens = !1, this._hasWarnedInvalidLengthTokens = !1, this._hasWarnedInvalidEditStart = !1, this._hashTable = new LRb();
    }
    getMetadata(e, t, n) {
      const i = this._languageService.languageIdCodec.encodeLanguageId(n),
        r = this._hashTable.get(e, t, i);
      let s;
      if (r) s = r.metadata, afr && this._logService.getLevel() === Nh.Trace && this._logService.trace(`SemanticTokensProviderStyling [CACHED] ${e} / ${t}: foreground ${m2.getForeground(s)}, fontStyle ${m2.getFontStyle(s).toString(2)}`);else {
        let o = this._legend.tokenTypes[e];
        const a = [];
        if (o) {
          let c = t;
          for (let u = 0; c > 0 && u < this._legend.tokenModifiers.length; u++) c & 1 && a.push(this._legend.tokenModifiers[u]), c = c >> 1;
          afr && c > 0 && this._logService.getLevel() === Nh.Trace && (this._logService.trace(`SemanticTokensProviderStyling: unknown token modifier index: ${t.toString(2)} for legend: ${JSON.stringify(this._legend.tokenModifiers)}`), a.push("not-in-legend"));
          const l = this._themeService.getColorTheme().getTokenStyleMetadata(o, a, n);
          if (typeof l > "u") s = 2147483647;else {
            if (s = 0, typeof l.italic < "u") {
              const u = (l.italic ? 1 : 0) << 11;
              s |= u | 1;
            }
            if (typeof l.bold < "u") {
              const u = (l.bold ? 2 : 0) << 11;
              s |= u | 2;
            }
            if (typeof l.underline < "u") {
              const u = (l.underline ? 4 : 0) << 11;
              s |= u | 4;
            }
            if (typeof l.strikethrough < "u") {
              const u = (l.strikethrough ? 8 : 0) << 11;
              s |= u | 8;
            }
            if (l.foreground) {
              const u = l.foreground << 15;
              s |= u | 16;
            }
            s === 0 && (s = 2147483647);
          }
        } else afr && this._logService.getLevel() === Nh.Trace && this._logService.trace(`SemanticTokensProviderStyling: unknown token type index: ${e} for legend: ${JSON.stringify(this._legend.tokenTypes)}`), s = 2147483647, o = "not-in-legend";
        this._hashTable.add(e, t, i, s), afr && this._logService.getLevel() === Nh.Trace && this._logService.trace(`SemanticTokensProviderStyling ${e} (${o}) / ${t} (${a.join(" ")}): foreground ${m2.getForeground(s)}, fontStyle ${m2.getFontStyle(s).toString(2)}`);
      }
      return s;
    }
    warnOverlappingSemanticTokens(e, t) {
      this._hasWarnedOverlappingTokens || (this._hasWarnedOverlappingTokens = !0, this._logService.warn(`Overlapping semantic tokens detected at lineNumber ${e}, column ${t}`));
    }
    warnInvalidLengthSemanticTokens(e, t) {
      this._hasWarnedInvalidLengthTokens || (this._hasWarnedInvalidLengthTokens = !0, this._logService.warn(`Semantic token with invalid length detected at lineNumber ${e}, column ${t}`));
    }
    warnInvalidEditStart(e, t, n, i, r) {
      this._hasWarnedInvalidEditStart || (this._hasWarnedInvalidEditStart = !0, this._logService.warn(`Invalid semantic tokens edit detected (previousResultId: ${e}, resultId: ${t}) at edit #${n}: The provided start offset ${i} is outside the previous data (length ${r}).`));
    }
  };
iKo = re([C(1, Gr), C(2, gc), C(3, Gn)], iKo);
function SLp(e, t, n) {
  const i = e.data,
    r = e.data.length / 5 | 0,
    s = Math.max(Math.ceil(r / 1024), 400),
    o = [];
  let a = 0,
    c = 1,
    l = 0;
  for (; a < r;) {
    const u = a;
    let h = Math.min(u + s, r);
    if (h < r) {
      let w = h;
      for (; w - 1 > u && i[5 * w] === 0;) w--;
      if (w - 1 === u) {
        let E = h;
        for (; E + 1 < r && i[5 * E] === 0;) E++;
        h = E;
      } else h = w;
    }
    let p = new Uint32Array((h - u) * 4),
      g = 0,
      f = 0,
      v = 0,
      b = 0;
    for (; a < h;) {
      const w = 5 * a,
        E = i[w],
        x = i[w + 1],
        A = c + E | 0,
        M = E === 0 ? l + x | 0 : x,
        D = i[w + 2],
        L = M + D | 0,
        O = i[w + 3],
        F = i[w + 4];
      if (L <= M) t.warnInvalidLengthSemanticTokens(A, M + 1);else if (v === A && b > M) t.warnOverlappingSemanticTokens(A, M + 1);else {
        const H = t.getMetadata(O, F, n);
        H !== 2147483647 && (f === 0 && (f = A), p[g] = A - f, p[g + 1] = M, p[g + 2] = L, p[g + 3] = H, g += 4, v = A, b = L);
      }
      c = A, l = M, a++;
    }
    g !== p.length && (p = p.subarray(0, g));
    const y = MRb.create(f, p);
    o.push(y);
  }
  return o;
}