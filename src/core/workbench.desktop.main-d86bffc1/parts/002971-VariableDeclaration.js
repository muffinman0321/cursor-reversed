var jck = RRm,
  MRm = class jtg extends vt {
    constructor() {
      super({
        id: jtg.ID,
        title: De(11114, "Collapse Stack Frames"),
        icon: Oe.collapseAll,
        category: Kn.Test,
        menu: [{
          id: Le.TestPeekTitle,
          when: yl.peekHasStack,
          group: "navigation",
          order: 4
        }]
      });
    }
    run(t) {
      const n = HXn(t.get(ic));
      n && Mj.get(n)?.collapseStack();
    }
  };
MRm.ID = "testing.collapsePeekStack";
var Vck = MRm,
  DRm = class Vtg extends vt {
    constructor() {
      super({
        id: Vtg.ID,
        f1: !1,
        title: De(11115, "Open in Editor"),
        icon: Oe.goToFile,
        category: Kn.Test,
        menu: [{
          id: Le.TestPeekTitle
        }]
      });
    }
    run(t) {
      t.get(yFe).openCurrentInEditor();
    }
  };
DRm.ID = "testing.openMessageInEditor";
var qck = DRm,
  PRm = class qtg extends vt {
    constructor() {
      super({
        id: qtg.ID,
        f1: !0,
        title: De(11116, "Toggle Test History in Peek"),
        metadata: {
          description: De(11117, "Shows or hides the history of test runs in the peek view")
        },
        icon: Oe.history,
        category: Kn.Test,
        menu: [{
          id: Le.TestPeekTitle,
          group: "navigation",
          order: 3
        }],
        keybinding: {
          weight: 200,
          primary: Me.Alt | ve.KeyH,
          when: yl.isPeekVisible.isEqualTo(!0)
        }
      });
    }
    run(t) {
      const n = t.get(yFe);
      n.historyVisible.value = !n.historyVisible.value;
    }
  };
PRm.ID = "testing.toggleTestingPeekHistory";
var zck = PRm,
  LRm = 128,
  NRm = 30,
  ORm = MU.Center;
function Kck(e, t) {
  const n = e.listDiffEditors();
  for (const i of n) if (i.getOriginalEditor() === t) return !0;
  return !1;
}
var G0a = class {
    constructor() {
      this.runByIdKey = new Map();
    }
    get size() {
      return this.runByIdKey.size;
    }
    getForExactTests(e) {
      const t = e.sort().join("\0\0");
      return this.runByIdKey.get(t);
    }
    addTest(e) {
      const t = e.testIds.sort().join("\0\0");
      this.runByIdKey.set(t, e);
    }
    getById(e) {
      for (const t of this.runByIdKey.values()) if (t.id === e) return t;
    }
    *[Symbol.iterator]() {
      for (const e of this.runByIdKey.values()) yield e;
    }
  },
  j0a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.configurationService = t, this.testService = n, this.results = i, this.instantiationService = r, this.modelService = s, this.generation = 0, this.changeEmitter = this._register(new be()), this.decorationCache = new $c(), this.invalidatedMessages = new WeakSet(), this.onDidChange = this.changeEmitter.event, e.registerDecorationType("test-message-decoration", Ect.decorationId, {}, void 0), this._register(s.onModelRemoved(a => this.decorationCache.delete(a.uri)));
      const o = this._register(new sc(() => this.invalidate(), 100));
      this._register(this.testService.onWillProcessDiff(a => {
        for (const c of a) {
          if (c.op !== 2) continue;
          const l = this.decorationCache.get(c.uri);
          l && (l.rangeUpdateVersionId = c.docv);
        }
        o.isScheduled() || o.schedule();
      })), this._register(It.any(this.results.onResultsChanged, this.results.onTestChanged, this.testService.excluded.onTestExclusionsChanged, It.filter(t.onDidChangeConfiguration, a => a.affectsConfiguration("testing.gutterEnabled")))(() => {
        o.isScheduled() || o.schedule();
      })), this._register(sCa.registerGutterActionsGenerator((a, c) => {
        const l = a.editor.getModel(),
          u = SFe.get(a.editor);
        if (!l || !u?.currentUri) return;
        const h = this.syncDecorations(u.currentUri);
        if (!h.size) return;
        const p = l.getLinesDecorations(a.lineNumber, a.lineNumber);
        for (const {
          id: g
        } of p) {
          const f = h.getById(g);
          if (f) {
            const {
              object: v
            } = f.getContextMenuActions();
            for (const b of v) c.push(b, "1_testing");
          }
        }
      }));
    }
    invalidateResultMessage(e) {
      this.invalidatedMessages.add(e), this.invalidate();
    }
    syncDecorations(e) {
      const t = this.modelService.getModel(e);
      if (!t) return new G0a();
      const n = this.decorationCache.get(e);
      return n && n.generation === this.generation && (n.rangeUpdateVersionId === void 0 || n.rangeUpdateVersionId !== t.getVersionId()) ? n.value : this.applyDecorations(t);
    }
    getDecoratedTestPosition(e, t) {
      const n = this.modelService.getModel(e);
      if (!n) return;
      const i = ba.find(this.syncDecorations(e), r => r instanceof Vin && r.isForTest(t));
      if (i) return n.getDecorationRange(i.id)?.getStartPosition();
    }
    invalidate() {
      this.generation++, this.changeEmitter.fire();
    }
    updateDecorationsAlternateAction(e, t) {
      const n = this.modelService.getModel(e),
        i = this.decorationCache.get(e);
      !n || !i || i.isAlt === t || (i.isAlt = t, n.changeDecorations(r => {
        for (const s of i.value) s instanceof Vin && s.editorDecoration.alternate && r.changeDecorationOptions(s.id, t ? s.editorDecoration.alternate : s.editorDecoration.options);
      }));
    }
    applyDecorations(e) {
      const t = b7(this.configurationService, "testing.gutterEnabled"),
        n = this.decorationCache.get(e.uri),
        i = n?.rangeUpdateVersionId === e.getVersionId(),
        r = n?.value ?? new G0a();
      return e.changeDecorations(o => {
        const a = new G0a(),
          c = new Sck();
        for (const u of this.testService.collection.getNodeByUrl(e.uri)) {
          if (!u.item.range) continue;
          const h = this.results.getStateById(u.item.extId),
            p = u.item.range.startLineNumber;
          c.push({
            line: p,
            id: "",
            test: u,
            resultItem: h?.[1]
          });
        }
        for (const [u, h] of c.lines()) {
          const p = h.length > 1;
          let g = r.getForExactTests(h.map(f => f.test.item.extId));
          g && i && e.getDecorationRange(g.id)?.startLineNumber !== u && (g = void 0), g ? (g.replaceOptions(h, t) && o.changeDecorationOptions(g.id, g.editorDecoration.options), a.addTest(g)) : a.addTest(p ? this.instantiationService.createInstance(V0a, h, t, e) : this.instantiationService.createInstance(q0a, h[0].test, h[0].resultItem, e, t));
        }
        const l = new Set();
        for (const u of a) u.id === "" ? u.id = o.addDecoration(u.editorDecoration.range, u.editorDecoration.options) : l.add(u.id);
        for (const u of r) l.has(u.id) || o.removeDecoration(u.id);
        return this.decorationCache.set(e.uri, {
          generation: this.generation,
          rangeUpdateVersionId: n?.rangeUpdateVersionId,
          value: a
        }), a;
      }) || r;
    }
  };
j0a = re([C(0, ic), C(1, qt), C(2, LS), C(3, XF), C(4, wt), C(5, yc)], j0a);
var SFe = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.editor = e, this.codeEditorService = t, this.testService = n, this.decorations = i, this.uriIdentityService = r, this.results = s, this.configurationService = o, this.instantiationService = a, this.expectedWidget = this._register(new on()), this.actualWidget = this._register(new on()), this.errorContentWidgets = this._register(new fo()), this.loggedMessageDecorations = new Map(), t.registerDecorationType("test-message-decoration", Ect.decorationId, {}, void 0, e), this.attachModel(e.getModel()?.uri), this._register(i.onDidChange(() => {
      this._currentUri && i.syncDecorations(this._currentUri);
    }));
    const c = this._register(new LW());
    this._register(this.results.onTestChanged(h => {
      h.reason === 2 && c.queue(() => (this.applyResults(), $l(100)));
    })), this._register(It.any(this.results.onResultsChanged, e.onDidChangeModel, this.testService.showInlineOutput.onDidChange)(() => this.applyResults()));
    const l = Ii(e.getDomNode());
    this._register(Yt(l, "keydown", h => {
      new Cu(h).keyCode === ve.Alt && this._currentUri && i.updateDecorationsAlternateAction(this._currentUri, !0);
    })), this._register(Yt(l, "keyup", h => {
      new Cu(h).keyCode === ve.Alt && this._currentUri && i.updateDecorationsAlternateAction(this._currentUri, !1);
    })), this._register(Yt(l, "blur", () => {
      this._currentUri && i.updateDecorationsAlternateAction(this._currentUri, !1);
    })), this._register(this.editor.onKeyUp(h => {
      h.keyCode === ve.Alt && this._currentUri && i.updateDecorationsAlternateAction(this._currentUri, !1);
    })), this._register(this.editor.onDidChangeModel(h => this.attachModel(h.newModelUrl || void 0))), this._register(this.editor.onMouseDown(h => {
      if (h.target.position && this.currentUri) {
        const p = e.getModel()?.getLineDecorations(h.target.position.lineNumber) ?? [];
        if (!p.length) return;
        const g = i.syncDecorations(this.currentUri);
        for (const {
          id: f
        } of p) if (g.getById(f)?.click(h)) {
          h.event.stopPropagation();
          return;
        }
      }
    })), this._register(It.accumulate(this.editor.onDidChangeModelContent, 0, this._store)(h => {
      const p = e.getModel();
      if (!this._currentUri || !p) return;
      let g = !1;
      for (const [f, v] of this.loggedMessageDecorations) h.some(y => y.changes.some(w => w.range.startLineNumber <= v.line && w.range.endLineNumber >= v.line || v.resultItem?.item.range && v.resultItem.item.range.startLineNumber <= w.range.startLineNumber && v.resultItem.item.range.endLineNumber >= w.range.endLineNumber)) && (g = !0, SFe.invalidatedTests.add(v.resultItem || f));
      g && this.applyResults();
    }));
    const u = () => {
      this.editor.getContainerDomNode().style.setProperty("--testMessageDecorationFontFamily", e.getOption(51)), this.editor.getContainerDomNode().style.setProperty("--testMessageDecorationFontSize", `${e.getOption(54)}px`);
    };
    this._register(this.editor.onDidChangeConfiguration(h => {
      h.hasChanged(51) && u();
    })), u();
  }
  static get(e) {
    return e.getContribution("editor.contrib.testingDecorations");
  }
  get currentUri() {
    return this._currentUri;
  }
  attachModel(e) {
    switch (e && YEr(e)?.type) {
      case 4:
        this.expectedWidget.value = new Yck(this.editor), this.actualWidget.clear();
        break;
      case 3:
        this.expectedWidget.clear(), this.actualWidget.value = new Xck(this.editor);
        break;
      default:
        this.expectedWidget.clear(), this.actualWidget.clear();
    }
    Kck(this.codeEditorService, this.editor) && (e = void 0), this._currentUri = e, e && (this.decorations.syncDecorations(e), (async () => {
      for await (const t of MGp(this.testService, this.uriIdentityService, e, !1)) if (this._currentUri !== e) break;
    })());
  }
  applyResults() {
    const e = this.editor.getModel();
    if (!e) return this.clearResults();
    const t = e.uri.toString(),
      n = new Set();
    this.applyResultsContentWidgets(t, n), this.applyResultsLoggedMessages(t, n);
  }
  clearResults() {
    this.errorContentWidgets.clearAndDisposeAll(), this.loggedMessageDecorations.clear();
  }
  isMessageInvalidated(e) {
    return SFe.invalidatedTests.has(e);
  }
  applyResultsContentWidgets(e, t) {
    const n = new Set();
    b7(this.configurationService, "testing.showAllMessages") ? this.results.results.forEach(i => this.applyContentWidgetsFromResult(i, e, n, t)) : this.results.results.length && this.applyContentWidgetsFromResult(this.results.results[0], e, n, t);
    for (const i of this.errorContentWidgets.keys()) n.has(i) || this.errorContentWidgets.deleteAndDispose(i);
  }
  applyContentWidgetsFromResult(e, t, n, i) {
    for (const r of e.tests) if (!SFe.invalidatedTests.has(r)) for (let s = 0; s < r.tasks.length; s++) {
      const o = r.tasks[s];
      for (let a = 0; a < o.messages.length; a++) {
        const c = o.messages[a];
        if (c.type !== 0 || this.isMessageInvalidated(c)) continue;
        const l = c.location?.uri.toString() === t ? c.location.range.startLineNumber : c.stackTrace && Gbi(c.stackTrace, h => h.position && h.uri?.toString() === t ? h.position.lineNumber : void 0);
        if (l === void 0 || i.has(l)) continue;
        i.add(l);
        let u = this.errorContentWidgets.get(c);
        if (!u) {
          const h = this.editor.getModel()?.getLineLength(l) ?? 100;
          u = this.instantiationService.createInstance(z0a, this.editor, new Yn(l, h + 1), c, r, fxe({
            type: 3,
            messageIndex: a,
            taskIndex: s,
            resultId: e.id,
            testExtId: r.item.extId
          })), this.errorContentWidgets.set(c, u);
        }
        n.add(c);
      }
    }
  }
  applyResultsLoggedMessages(e, t) {
    this.editor.changeDecorations(n => {
      const i = new Set();
      b7(this.configurationService, "testing.showAllMessages") ? this.results.results.forEach(r => this.applyLoggedMessageFromResult(r, e, i, t, n)) : this.results.results.length && this.applyLoggedMessageFromResult(this.results.results[0], e, i, t, n);
      for (const [r, {
        id: s
      }] of this.loggedMessageDecorations) i.has(r) || (n.removeDecoration(s), this.loggedMessageDecorations.delete(r));
    });
  }
  applyLoggedMessageFromResult(e, t, n, i, r) {
    if (!this.testService.showInlineOutput.value || !(e instanceof H4)) return;
    const s = (o, a, c) => {
      if (this.isMessageInvalidated(a) || a.location?.uri.toString() !== t) return;
      n.add(a);
      const l = a.location.range.startLineNumber;
      if (i.has(l) || this.loggedMessageDecorations.has(a)) return;
      const u = this.instantiationService.createInstance(Ect, a, c, this.editor.getModel());
      i.add(l);
      const h = r.addDecoration(u.editorDecoration.range, u.editorDecoration.options);
      this.loggedMessageDecorations.set(a, {
        id: h,
        line: l,
        resultItem: o
      });
    };
    for (const o of e.tests) if (!SFe.invalidatedTests.has(o)) for (let a = 0; a < o.tasks.length; a++) {
      const c = o.tasks[a];
      for (let l = c.messages.length - 1; l >= 0; l--) {
        const u = c.messages[l];
        u.type === 1 && s(o, u, fxe({
          type: 3,
          messageIndex: l,
          taskIndex: a,
          resultId: e.id,
          testExtId: o.item.extId
        }));
      }
    }
    for (const o of e.tasks) for (const a of o.otherMessages) s(void 0, a);
  }
};
SFe.invalidatedTests = new WeakSet(), SFe = re([C(1, ic), C(2, LS), C(3, E0a), C(4, xa), C(5, XF), C(6, qt), C(7, wt)], SFe);
var FRm = e => ({
    startLineNumber: e.startLineNumber,
    endLineNumber: e.startLineNumber,
    startColumn: e.startColumn,
    endColumn: e.startColumn
  }),
  BRm = (e, t, n, i) => {
    const r = e[0]?.item.range;
    if (!r) throw new Error("Test decorations can only be created for tests with a range");
    if (!n) return {
      range: FRm(r),
      options: {
        isWholeLine: !0,
        description: "run-test-decoration"
      }
    };
    let s = 0;
    const o = [];
    let a,
      c = !1;
    for (let b = 0; b < e.length; b++) {
      const y = e[b],
        w = t[b],
        E = w?.computedState ?? 0;
      o.length < 10 && o.push(dRm(y.item.label, E)), s = mna(s, E), c = c || !!w?.retired, !a && w?.tasks.some(x => x.messages.length) && (a = y.item.extId);
    }
    const l = e.length > 1 || e[0].children.size > 0,
      u = s === 0 ? l ? Pin : dMt : tje.get(s),
      h = i === "debug" ? l ? Pin : dMt : l ? jEr : gxe;
    let p,
      g = "testing-run-glyph";
    c && (g += " retired");
    const f = {
        description: "run-test-decoration",
        showIfCollapsed: !0,
        get hoverMessage() {
          if (!p) {
            const b = p = new Lc("", !0).appendText(o.join(", ") + ".");
            if (a) {
              const y = encodeURIComponent(JSON.stringify([a]));
              b.appendMarkdown(` [${k(11064, null)}](command:vscode.peekTestError?${y})`);
            }
          }
          return p;
        },
        glyphMargin: {
          position: ORm
        },
        glyphMarginClassName: `${Ft.asClassName(u)} ${g}`,
        stickiness: 1,
        zIndex: 1e4
      },
      v = {
        ...f,
        glyphMarginClassName: `${Ft.asClassName(h)} ${g}`
      };
    return {
      range: FRm(r),
      options: f,
      alternate: v
    };
  },
  URm = class {
    constructor(e) {
      this.editor = e, this.allowEditorOverflow = !1, this.suppressMouseDown = !0, this._domNode = ze("span"), queueMicrotask(() => {
        this.applyStyling(), this.editor.addContentWidget(this);
      });
    }
    applyStyling() {
      let e = this.editor.getOption(19),
        t;
      !e || e < 5 ? (e = this.editor.getOption(54) * .9 | 0, t = this.editor.getOption(68)) : t = e * Math.max(1.3, this.editor.getOption(68) / this.editor.getOption(54)) | 0;
      const n = this.editor.getOption(52),
        i = this._domNode;
      i.classList.add("testing-diff-lens-widget"), i.textContent = this.getText(), i.style.lineHeight = `${t}px`, i.style.fontSize = `${e}px`, i.style.fontFamily = "var(--testingDiffLensFontFamily)", i.style.fontFeatureSettings = "var(--testingDiffLensFontFeatures)";
      const r = this.editor.getContainerDomNode().style;
      r.setProperty("testingDiffLensFontFamily", this.editor.getOption(18) ?? "inherit"), r.setProperty("testingDiffLensFontFeatures", n.fontFeatureSettings), this.editor.changeViewZones(s => {
        this.viewZoneId && s.removeZone(this.viewZoneId), this.viewZoneId = s.addZone({
          afterLineNumber: 0,
          afterColumn: Sy.MAX_SAFE_SMALL_INTEGER,
          domNode: document.createElement("div"),
          heightInPx: 20
        });
      });
    }
    getDomNode() {
      return this._domNode;
    }
    dispose() {
      this.editor.changeViewZones(e => {
        this.viewZoneId && e.removeZone(this.viewZoneId);
      }), this.editor.removeContentWidget(this);
    }
    getPosition() {
      return {
        position: {
          column: 0,
          lineNumber: 0
        },
        preference: [1]
      };
    }
  },
  Yck = class extends URm {
    getId() {
      return "expectedTestingLens";
    }
    getText() {
      return k(11065, null);
    }
  },
  Xck = class extends URm {
    getId() {
      return "actualTestingLens";
    }
    getText() {
      return k(11066, null);
    }
  },
  Vin = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      this.tests = e, this.visible = t, this.model = n, this.codeEditorService = i, this.testService = r, this.contextMenuService = s, this.commandService = o, this.configurationService = a, this.testProfileService = c, this.contextKeyService = l, this.menuService = u, this.id = "", this.displayedStates = e.map(h => h.resultItem?.computedState), this.editorDecoration = BRm(e.map(h => h.test), e.map(h => h.resultItem), t, b7(this.configurationService, "testing.defaultGutterClickAction")), this.editorDecoration.options.glyphMarginHoverMessage = new Lc().appendText(this.getGutterLabel());
    }
    get line() {
      return this.editorDecoration.range.startLineNumber;
    }
    get testIds() {
      return this.tests.map(e => e.test.item.extId);
    }
    click(e) {
      if (e.target.type !== 2 || e.target.detail.glyphMarginLane !== ORm || e.event.rightButton || Di && e.event.leftButton && e.event.ctrlKey) return !1;
      const t = e.event.altKey;
      switch (b7(this.configurationService, "testing.defaultGutterClickAction")) {
        case "contextMenu":
          this.showContextMenu(e);
          break;
        case "debug":
          this.runWith(t ? 2 : 4);
          break;
        case "runWithCoverage":
          this.runWith(t ? 4 : 8);
          break;
        case "run":
        default:
          this.runWith(t ? 4 : 2);
          break;
      }
      return !0;
    }
    replaceOptions(e, t) {
      const n = e.map(s => s.resultItem?.computedState);
      if (t === this.visible && nh(this.displayedStates, n)) return !1;
      this.tests = e, this.displayedStates = n, this.visible = t;
      const {
        options: i,
        alternate: r
      } = BRm(e.map(s => s.test), e.map(s => s.resultItem), t, b7(this.configurationService, "testing.defaultGutterClickAction"));
      return this.editorDecoration.options = i, this.editorDecoration.alternate = r, this.editorDecoration.options.glyphMarginHoverMessage = new Lc().appendText(this.getGutterLabel()), !0;
    }
    isForTest(e) {
      return this.tests.some(t => t.test.item.extId === e);
    }
    runWith(e) {
      return this.testService.runTests({
        tests: rRy(this.testService.collection, this.tests.map(({
          test: t
        }) => t)),
        group: e
      });
    }
    showContextMenu(e) {
      this.codeEditorService.listCodeEditors().find(n => n.getModel() === this.model)?.getContribution(bin.ID)?.show(e);
    }
    getGutterLabel() {
      switch (b7(this.configurationService, "testing.defaultGutterClickAction")) {
        case "contextMenu":
          return k(11067, null);
        case "debug":
          return k(11068, null);
        case "runWithCoverage":
          return k(11069, null);
        case "run":
        default:
          return k(11070, null);
      }
    }
    getTestContextMenuActions(e, t) {
      const n = [],
        i = this.testProfileService.capabilitiesForTest(e.item);
      [{
        bitset: 2,
        label: k(11071, null)
      }, {
        bitset: 4,
        label: k(11072, null)
      }, {
        bitset: 8,
        label: k(11073, null)
      }].forEach(({
        bitset: o,
        label: a
      }) => {
        i & o && n.push(new dr(`testing.gutter.${o}`, a, void 0, void 0, () => this.testService.runTests({
          group: o,
          tests: [e]
        })));
      }), i & 16 && n.push(new dr("testing.runUsing", k(11074, null), void 0, void 0, async () => {
        const o = await this.commandService.executeCommand("vscode.pickTestProfile", {
          onlyForTest: e
        });
        o && this.testService.runResolvedTests({
          group: o.group,
          targets: [{
            profileId: o.profileId,
            controllerId: o.controllerId,
            testIds: [e.item.extId]
          }]
        });
      })), t && GJt(t.computedState) && n.push(new dr("testing.gutter.peekFailure", k(11075, null), void 0, void 0, () => this.commandService.executeCommand("vscode.peekTestError", e.item.extId))), n.push(new dr("testing.gutter.reveal", k(11076, null), void 0, void 0, () => this.commandService.executeCommand("_revealTestInExplorer", e.item.extId)));
      const r = this.getContributedTestActions(e, i),
        s = () => {
          n.forEach(o => o.dispose());
        };
      return {
        object: Jc.join(n, r),
        dispose: s,
        [Symbol.dispose]: s
      };
    }
    getContributedTestActions(e, t) {
      const n = this.contextKeyService.createOverlay(I0a(e, t)),
        i = tRy(this.testService.collection, e.item.extId),
        r = this.menuService.getMenuActions(Le.TestItemGutter, n, {
          shouldForwardArgs: !0,
          arg: i
        });
      return yse(r);
    }
  };
Vin = re([C(3, ic), C(4, LS), C(5, Jo), C(6, Wn), C(7, qt), C(8, J2), C(9, Tn), C(10, hu)], Vin);
var V0a = class extends Vin {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, t, n, i, r, s, o, a, c, l, u), this.quickInputService = h;
  }
  getContextMenuActions() {
    const e = new We(),
      t = [];
    [{
      bitset: 2,
      label: k(11077, null)
    }, {
      bitset: 8,
      label: k(11078, null)
    }, {
      bitset: 4,
      label: k(11079, null)
    }].forEach(({
      bitset: l,
      label: u
    }, h) => {
      this.tests.some(({
        test: g
      }) => this.testProfileService.capabilitiesForTest(g.item) & l) && t.push(new dr(`testing.gutter.run${h}`, u, void 0, void 0, () => this.runWith(l)));
    }), e.add(en(() => t.forEach(l => l.dispose())));
    const n = this.tests.map(l => ({
        currentLabel: l.test.item.label,
        testItem: l,
        parent: RS.fromString(l.test.item.extId).parentId
      })),
      i = l => {
        const u = new Map();
        for (const h of l) u.set(h.currentLabel, (u.get(h.currentLabel) || 0) + 1);
        return l.filter(h => u.get(h.currentLabel) > 1);
      };
    let r,
      s = !0;
    for (; (r = i(n)).length && s;) for (const l of r) if (l.parent) {
      const u = this.testService.collection.getNodeById(l.parent.toString());
      l.currentLabel = u?.item.label + " > " + l.currentLabel, l.parent = l.parent.parentId;
    } else s = !1;
    n.sort((l, u) => {
      const h = l.testItem.test.item,
        p = u.testItem.test.item;
      return (h.sortText || h.label).localeCompare(p.sortText || p.label);
    });
    let o = n.map(({
      currentLabel: l,
      testItem: u
    }) => {
      const h = this.getTestContextMenuActions(u.test, u.resultItem);
      e.add(h);
      let p = vse(l);
      const g = p.indexOf(`
`);
      return g !== -1 && (p = p.slice(0, g)), new oN(u.test.item.extId, p, h.object);
    });
    const a = o.length - NRm;
    a > 0 && (o = o.slice(0, NRm), o.push(new dr("testing.gutter.overflow", k(11080, null, a), void 0, void 0, () => this.pickAndRun(n))));
    const c = () => e.dispose();
    return {
      object: Jc.join(t, o),
      dispose: c,
      [Symbol.dispose]: c
    };
  }
  async pickAndRun(e) {
    const t = (r, s) => new Promise(o => {
        const a = new We(),
          c = a.add(this.quickInputService.createQuickPick());
        c.placeholder = s, c.items = r, a.add(c.onDidHide(() => {
          o(void 0), a.dispose();
        })), a.add(c.onDidAccept(() => {
          o(c.selectedItems[0]), a.dispose();
        })), c.show();
      }),
      n = await t(e.map(({
        currentLabel: r,
        testItem: s
      }) => ({
        label: r,
        test: s.test,
        result: s.resultItem
      })), k(11081, null));
    if (!n) return;
    const i = this.getTestContextMenuActions(n.test, n.result);
    try {
      (await t(i.object, n.label))?.run();
    } finally {
      i.dispose();
    }
  }
};
V0a = re([C(3, ic), C(4, LS), C(5, Jo), C(6, Wn), C(7, qt), C(8, J2), C(9, Tn), C(10, hu), C(11, Vs)], V0a);
var q0a = class extends Vin {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super([{
      test: e,
      resultItem: t
    }], i, n, r, s, a, o, c, l, u, h);
  }
  getContextMenuActions() {
    return this.getTestContextMenuActions(this.tests[0].test, this.tests[0].resultItem);
  }
};
q0a = re([C(4, ic), C(5, LS), C(6, Wn), C(7, Jo), C(8, qt), C(9, J2), C(10, Tn), C(11, hu)], q0a);
var Zck = /\r?\n\s*/g,
  Ect = class {
    constructor(e, t, n, i, r) {
      this.testMessage = e, this.messageUri = t, this.peekOpener = i, this.id = "", this.contentIdClass = `test-message-inline-content-id${zn()}`;
      const s = e.location;
      this.line = H_(s.range.startLineNumber, 0, n.getLineCount());
      const o = e.type,
        a = e.message,
        c = r.resolveDecorationOptions(Ect.decorationId, !0);
      c.hoverMessage = typeof a == "string" ? new Lc().appendText(a) : a, c.zIndex = 10, c.className = `testing-inline-message-severity-${o}`, c.isWholeLine = !0, c.stickiness = 1, c.collapseOnReplaceEdit = !0;
      let l = XEr(a).replace(Zck, " ");
      l.length > LRm && (l = l.slice(0, LRm - 1) + "\u2026"), c.after = {
        content: l,
        inlineClassName: `test-message-inline-content test-message-inline-content-s${o} ${this.contentIdClass} ${t ? "test-message-inline-content-clickable" : ""}`
      }, c.showIfCollapsed = !0;
      const u = o === 0 ? wwi : Cwi;
      u && (c.overviewRuler = {
        color: jS(u),
        position: ME.Right
      });
      const h = n.getLineLength(this.line),
        p = h ? h + 1 : s.range.endColumn;
      this.editorDecoration = {
        options: c,
        range: {
          startLineNumber: this.line,
          startColumn: p,
          endColumn: p,
          endLineNumber: this.line
        }
      };
    }
    click(e) {
      return e.event.rightButton || !this.messageUri || e.target.element?.className.includes(this.contentIdClass) && this.peekOpener.peekUri(this.messageUri), !1;
    }
    getContextMenuActions() {
      const e = () => {};
      return {
        object: [],
        dispose: e,
        [Symbol.dispose]: e
      };
    }
  };
Ect.inlineClassName = "test-message-inline-content", Ect.decorationId = `testmessage-${zn()}`, Ect = re([C(3, yFe), C(4, ic)], Ect);
var Qck = 20,
  z0a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.editor = e, this.position = t, this.message = n, this.resultItem = i, this.peekOpener = s, this.id = zn(), this.allowEditorOverflow = !1, this.node = _u("div.test-error-content-widget", [_u("div.inner@inner", [_u("div.arrow@arrow"), _u(`span${Ft.asCSSSelector(tje.get(4))}`), _u("span.content@name")])]);
      const o = () => {
        const h = e.getOption(68);
        this.node.root.style.marginTop = (h - Qck) / 2 + "px";
      };
      o(), this._register(e.onDidChangeConfiguration(h => {
        h.hasChanged(68) && o();
      }));
      let a;
      if (n.expected !== void 0 && n.actual !== void 0) a = `${_yi(n.actual.replace(/\s+/g, " "), 30)} != ${_yi(n.expected.replace(/\s+/g, " "), 30)}`;else {
        const h = L0i(n.message),
          p = h.indexOf(`
`);
        a = p === -1 ? h : h.slice(0, p);
      }
      this.node.root.addEventListener("click", h => {
        this.peekOpener.peekUri(r), h.preventDefault();
      });
      const c = Mj.get(e);
      c && this._register(Kc(h => {
        const p = c.subject.read(h),
          g = p instanceof t3 && p.message === n;
        this.node.root.classList.toggle("is-current", g);
      })), this.node.name.innerText = a || "Test Failed";
      const l = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      l.setAttribute("width", "15"), l.setAttribute("height", "10"), l.setAttribute("preserveAspectRatio", "none"), l.setAttribute("viewBox", "0 0 15 10");
      const u = document.createElementNS("http://www.w3.org/2000/svg", "path");
      u.setAttribute("d", "M15 0 L10 0 L0 5 L10 10 L15 10 Z"), l.append(u), this.node.arrow.appendChild(l), this._register(e.onDidChangeModelContent(h => {
        for (const p of h.changes) {
          if (p.range.startLineNumber > this.line) continue;
          (p.range.startLineNumber <= this.line && p.range.endLineNumber >= this.line || i.item.range && i.item.range.startLineNumber <= p.range.startLineNumber && i.item.range.endLineNumber >= p.range.endLineNumber) && (SFe.invalidatedTests.add(this.resultItem), this.dispose());
          const g = vyi(p.text, `
`) - (p.range.endLineNumber - p.range.startLineNumber);
          g !== 0 && (this.position = this.position.delta(g), this.editor.layoutContentWidget(this));
        }
      })), e.addContentWidget(this), this._register(en(() => e.removeContentWidget(this)));
    }
    get line() {
      return this.position.lineNumber;
    }
    getId() {
      return this.id;
    }
    getDomNode() {
      return this.node.root;
    }
    getPosition() {
      return {
        position: this.position,
        preference: [0]
      };
    }
    afterRender(e, t) {
      if (t) {
        const {
            verticalScrollbarWidth: n
          } = this.editor.getLayoutInfo(),
          i = this.editor.getScrollWidth();
        this.node.inner.style.maxWidth = `${i - n - t.left - 20}px`;
      }
    }
  };
z0a = re([C(5, yFe)], z0a), I(), Jt(), tg(), Ff(), NE(), NV(), GU(), zo(), HT(), gn(), Dfe(), Tm(), Ct(), Ag(), Hr(), we(), Ya(), Ls(), Ar(), Ir(), P5(), ut(), mm(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), lo(), bp(), Vn(), rf(), oc(), hh(), us(), ul(), Rz(), bd(), Gc(), $i(), I(), br(), Lr(), Ct(), we(), Ya(), $_n(), dn(), nt(), Vn();
var vxe = vn("testingContinuousRunService"),
  K0a = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.testService = e, this.testProfileService = i, this.changeEmitter = this._register(new be()), this.running = new aJt(), this.onDidChange = this.changeEmitter.event;
      const r = yl.isContinuousModeOn.bindTo(n);
      this._register(this.onDidChange(() => {
        r.set(!!this.running.root.value);
      })), this.lastRun = this._register(new RIe({
        key: "lastContinuousRunProfileIds",
        scope: 1,
        target: 1,
        serialization: {
          deserialize: s => new Set(JSON.parse(s)),
          serialize: s => JSON.stringify([...s])
        }
      }, t)), this._register(en(() => {
        for (const s of this.running.values()) s.handle.dispose();
      }));
    }
    get lastRunProfileIds() {
      return this.lastRun.get(new Set());
    }
    isSpecificallyEnabledFor(e) {
      return this.running.size > 0 && this.running.hasKey(RS.fromString(e).path);
    }
    isEnabledForAParentOf(e) {
      return !!this.running.root.value || this.running.size > 0 && this.running.hasKeyOrParent(RS.fromString(e).path);
    }
    isEnabledForProfile({
      profileId: e,
      controllerId: t
    }) {
      for (const n of this.running.values()) if (n.profiles.get().some(i => i.profileId === e && i.controllerId === t)) return !0;
      return !1;
    }
    isEnabledForAChildOf(e) {
      return !!this.running.root.value || this.running.size > 0 && this.running.hasKeyOrChildren(RS.fromString(e).path);
    }
    isEnabled() {
      return !!this.running.root.value || this.running.size > 0;
    }
    start(e, t) {
      const n = new We();
      let i;
      if (e instanceof Array) i = Qo("crProfiles", e);else {
        const c = () => this.testProfileService.getGroupDefaultProfiles(e).filter(l => l.supportsContinuousRun && (!t || RS.root(t) === l.controllerId));
        i = Qo("crProfiles", c()), n.add(this.testProfileService.onDidChange(() => {
          if (s.autoSetDefault) {
            const l = c();
            nh(l, i.get()) || i.set(c(), void 0);
          }
        }));
      }
      const r = t ? RS.fromString(t).path : [],
        s = {
          profiles: i,
          handle: n,
          path: r,
          autoSetDefault: typeof e == "number"
        },
        o = this.running.find(r);
      if (o) {
        n.dispose(), s.autoSetDefault = o.autoSetDefault = !1, o.profiles.set([...new Set([...i.get(), ...o.profiles.get()])], void 0), this.changeEmitter.fire(t);
        return;
      }
      this.running.insert(r, s);
      const a = new fo();
      n.add(en(() => {
        for (const c of a.values()) c.cancel();
        a.dispose();
      })), n.add(L8g(c => i.read(c), ({
        addedValues: c,
        removedValues: l
      }) => {
        for (const u of c) {
          const h = new So();
          this.testService.startContinuousRun({
            continuous: !0,
            group: u.group,
            targets: [{
              testIds: [t ?? u.controllerId],
              controllerId: u.controllerId,
              profileId: u.profileId
            }]
          }, h.token), a.set(u, h);
        }
        for (const u of l) a.get(u)?.cancel(), a.deleteAndDispose(u);
        this.lastRun.store(new Set([...a.keys()].map(u => u.profileId)));
      })), this.changeEmitter.fire(t);
    }
    stopProfile({
      profileId: e,
      controllerId: t
    }) {
      const n = [];
      for (const i of this.running.values()) {
        const r = i.profiles.get(),
          s = r.filter(o => o.profileId !== e || o.controllerId !== t);
        s.length !== r.length && (s.length === 0 ? n.push(i) : i.profiles.set(s, void 0));
      }
      for (let i = n.length - 1; i >= 0; i--) n[i].handle.dispose(), this.running.delete(n[i].path);
      this.changeEmitter.fire(void 0);
    }
    stop(e) {
      const t = [...this.running.deleteRecursive(e ? RS.fromString(e).path : [])];
      for (let n = t.length - 1; n >= 0; n--) t[n].handle.dispose();
      this.changeEmitter.fire(e);
    }
  };
K0a = re([C(0, LS), C(1, _n), C(2, Tn), C(3, J2)], K0a), I(), GU(), Ct(), Ag(), UF(), I();
function Y0a(e, t) {
  t instanceof RS || (t = RS.fromString(t));
  let n = e;
  for (const i of t.path) {
    if (!n.children?.hasOwnProperty(i)) return;
    n = n.children[i];
  }
  return n.collapsed;
}