var Gin = class {
  constructor(e, t) {
    this.treeActions = e, this.instantiationService = t, this.templateId = Gin.ID;
  }
  renderCompressedElements(e, t, n) {
    const i = e.element.elements,
      r = i[i.length - 1];
    (r instanceof $Xn || r instanceof Win) && i.length >= 2 ? this.doRender(i[i.length - 2], n, r) : this.doRender(r, n);
  }
  renderTemplate(e) {
    const t = new We();
    e.classList.add("testing-stdtree-container");
    const n = Ze(e, ze(".state")),
      i = Ze(e, ze(".label")),
      r = new pm(e, {
        actionViewItemProvider: (o, a) => o instanceof iv ? this.instantiationService.createInstance(V3, o, {
          hoverDelegate: a.hoverDelegate
        }) : void 0
      }),
      s = new We();
    return t.add(s), t.add(r), {
      icon: n,
      label: i,
      actionBar: r,
      elementDisposable: s,
      templateDisposable: t
    };
  }
  renderElement(e, t, n) {
    this.doRender(e.element, n);
  }
  disposeTemplate(e) {
    e.templateDisposable.dispose();
  }
  doRender(e, t, n) {
    t.elementDisposable.clear(), t.elementDisposable.add(e.onDidChange(() => this.doRender(e, t, n))), this.doRenderInner(e, t, n);
  }
  doRenderInner(e, t, n) {
    let {
      label: i,
      labelWithIcons: r,
      description: s
    } = e;
    n instanceof Win && (s = n.label);
    const o = s ? ze("span.test-label-description", {}, s) : "";
    r ? Cp(t.label, ...r, o) : Cp(t.label, i, o);
    const a = e.icon;
    t.icon.className = `computed-state ${a ? Ft.asClassName(a) : ""}`;
    const c = this.treeActions.provideActionBar(e);
    t.actionBar.clear(), t.actionBar.context = e.context, t.actionBar.push(c.primary, {
      icon: !0,
      label: !1
    });
  }
};
Gin.ID = "testRunElementRenderer", Gin = re([C(1, wt)], Gin);
var F0a = class {
  constructor(e, t, n, i, r, s, o) {
    this.showRevealLocationOnMessages = e, this.requestReveal = t, this.contextKeyService = n, this.menuService = i, this.commandService = r, this.testProfileService = s, this.editorService = o;
  }
  provideActionBar(e) {
    const t = e instanceof mMt ? e.test : void 0,
      n = t ? this.testProfileService.capabilitiesForTest(t.item) : 0,
      i = [["peek", "editor.contrib.testingOutputPeek"], [yl.peekItemType.key, e.type]];
    let r = Le.TestPeekElement;
    const s = [],
      o = [];
    if (e instanceof $Xn && (s.push(new dr("testing.outputPeek.showResultOutput", k(11135, null), Ft.asClassName(Oe.terminal), void 0, () => this.requestReveal.fire(new GQ(e.results, e.index)))), e.task.running ? s.push(new dr("testing.outputPeek.cancel", k(11136, null), Ft.asClassName(XAm), void 0, () => this.commandService.executeCommand("testing.cancelRun", e.results.id, e.task.id))) : (s.push(new dr("testing.outputPeek.rerun", k(11137, null), Ft.asClassName(m0a), void 0, () => this.commandService.executeCommand("testing.reRunLastRun", e.results.id))), s.push(new dr("testing.outputPeek.debug", k(11138, null), Ft.asClassName(gxe), void 0, () => this.commandService.executeCommand("testing.debugLastRun", e.results.id))))), e instanceof N0a && (e.value.tasks.length === 1 && s.push(new dr("testing.outputPeek.showResultOutput", k(11139, null), Ft.asClassName(Oe.terminal), void 0, () => this.requestReveal.fire(new GQ(e.value, 0)))), s.push(new dr("testing.outputPeek.reRunLastRun", k(11140, null), Ft.asClassName(dMt), void 0, () => this.commandService.executeCommand("testing.reRunLastRun", e.value.id))), n & 4 && s.push(new dr("testing.outputPeek.debugLastRun", k(11141, null), Ft.asClassName(gxe), void 0, () => this.commandService.executeCommand("testing.debugLastRun", e.value.id)))), e instanceof mMt || e instanceof Win) {
      i.push([yl.testResultOutdated.key, e.test.retired], [yl.testResultState.key, j3p[e.test.ownComputedState]], ...I0a(e.test, n));
      const u = e.test.item.extId;
      e.test.tasks[e.taskIndex].messages.some(h => h.type === 1) && s.push(new dr("testing.outputPeek.showResultOutput", k(11142, null), Ft.asClassName(Oe.terminal), void 0, () => this.requestReveal.fire(e.outputSubject))), o.push(new dr("testing.outputPeek.revealInExplorer", k(11143, null), Ft.asClassName(Oe.listTree), void 0, () => this.commandService.executeCommand("_revealTestInExplorer", u))), n & 2 && s.push(new dr("testing.outputPeek.runTest", k(11144, null), Ft.asClassName(dMt), void 0, () => this.commandService.executeCommand("vscode.runTestsById", 2, u))), n & 4 && s.push(new dr("testing.outputPeek.debugTest", k(11145, null), Ft.asClassName(gxe), void 0, () => this.commandService.executeCommand("vscode.runTestsById", 4, u)));
    }
    e instanceof Win && (r = Le.TestMessageContext, i.push([yl.testMessageContext.key, e.contextValue]), s.push(new dr("testing.outputPeek.goToTest", k(11146, null), Ft.asClassName(Oe.goToFile), void 0, () => this.commandService.executeCommand("vscode.revealTest", e.test.item.extId))), this.showRevealLocationOnMessages && e.location && s.push(new dr("testing.outputPeek.goToError", k(11147, null), Ft.asClassName(Oe.debugStackframe), void 0, () => this.editorService.openEditor({
      resource: e.location.uri,
      options: {
        selection: e.location.range,
        preserveFocus: !0
      }
    }))));
    const a = this.contextKeyService.createOverlay(i),
      c = {
        primary: s,
        secondary: o
      },
      l = this.menuService.getMenuActions(r, a, {
        arg: e.context
      });
    return rvt(l, c, "inline"), c;
  }
};
F0a = re([C(2, Tn), C(3, hu), C(4, Wn), C(5, J2), C(6, hn)], F0a);
var ERm = class {
    constructor() {
      this.v = new WeakMap();
    }
    get(e) {
      return this.v.get(e);
    }
    getOrCreate(e, t) {
      const n = this.v.get(e);
      if (n) return n;
      const i = t();
      return this.v.set(e, i), i;
    }
  },
  Fck = e => {
    const t = e.indexOf(`
`);
    return t === -1 ? e : e.slice(0, t);
  },
  B0a = class extends gRm {
    constructor(e, t, n, i, r, s) {
      super(), this.message = e, this.followup = t, this.subject = n, this.instantiationService = i, this.contextKeyService = r, this.profileService = s, this.height = Qo("MessageStackFrame.height", 100), this.icon = GEr, this.label = n instanceof t3 ? n.test.label : n instanceof jQ ? n.test.item.label : n.result.name;
    }
    render(e) {
      return this.message.style.visibility = "visible", e.appendChild(this.message), en(() => this.message.remove());
    }
    renderActions(e) {
      const t = new We();
      e.appendChild(this.followup.domNode), t.add(en(() => this.followup.domNode.remove()));
      const n = Eck(this.subject),
        i = n && this.profileService.capabilitiesForTest(n);
      let r;
      if (i) r = this.contextKeyService.createOverlay(CGp(i));else {
        const a = this.profileService.getControllerProfiles(this.subject.controllerId);
        r = this.contextKeyService.createOverlay([[yl.hasRunnableTests.key, a.some(c => c.group & 2)], [yl.hasDebuggableTests.key, a.some(c => c.group & 4)]]);
      }
      const s = t.add(this.instantiationService.createChild(new wy([Tn, r]))),
        o = t.add(s.createInstance(UV, e, Le.TestCallStack, {
          menuOptions: {
            shouldForwardArgs: !0
          },
          actionViewItemProvider: (a, c) => ED(this.instantiationService, a, c)
        }));
      return o.context = this.subject, t.add(o), t;
    }
  };
B0a = re([C(3, wt), C(4, Tn), C(5, J2)], B0a);
function IRm(e, t, n) {
  if (n instanceof GQ) return e.get(Wn).executeCommand(t === 4 ? "testing.debugLastRun" : "testing.reRunLastRun", n.result.id);
  const i = e.get(LS),
    r = n instanceof t3 ? n.test : n.test.item,
    s = i.collection.getNodeById(r.extId);
  if (s) return i.runTests({
    group: t,
    tests: [s]
  });
}
Ye(class extends vt {
  constructor() {
    super({
      id: "testing.callStack.run",
      title: k(11148, null),
      icon: dMt,
      menu: {
        id: Le.TestCallStack,
        when: yl.hasRunnableTests,
        group: "navigation"
      }
    });
  }
  run(e, t) {
    IRm(e, 2, t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "testing.callStack.debug",
      title: k(11149, null),
      icon: gxe,
      menu: {
        id: Le.TestCallStack,
        when: yl.hasDebuggableTests,
        group: "navigation"
      }
    });
  }
  run(e, t) {
    IRm(e, 4, t);
  }
});
var jin = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.editor = e, this.options = t, this.instantiationService = n, this.modelService = i, this.contextKeyService = r, this.uriIdentityService = s, this.didReveal = this._register(new be()), this.currentSubjectStore = this._register(new We()), this.onCloseEmitter = this._register(new v6()), this.contentProvidersUpdateLimiter = this._register(new pA(1)), this.onClose = this.onCloseEmitter.event;
  }
  get uiState() {
    return {
      splitViewWidths: Array.from({
        length: this.splitView.length
      }, (e, t) => this.splitView.getViewSize(t))
    };
  }
  get onDidChangeContentHeight() {
    return this.callStackWidget.onDidChangeContentHeight;
  }
  get contentHeight() {
    return this.callStackWidget?.contentHeight || 0;
  }
  fillBody(e) {
    const t = jin.lastSplitWidth;
    this.splitView = this._register(new $V(e, {
      orientation: Ap.HORIZONTAL
    }));
    const {
        historyVisible: n,
        showRevealLocationOnMessages: i
      } = this.options,
      r = this.editor !== void 0,
      s = this.messageContainer = ze(".test-output-peek-message-container");
    this.stackContainer = Ze(e, ze(".test-output-call-stack-container")), this.callStackWidget = this._register(this.instantiationService.createInstance(x0a, this.stackContainer, this.editor)), this.followupWidget = this._register(this.instantiationService.createInstance(U0a, this.editor)), this.onCloseEmitter.input = this.followupWidget.onClose, this.contentProviders = [this._register(this.instantiationService.createInstance(R0a, this.editor, s)), this._register(this.instantiationService.createInstance(M0a, s)), this._register(this.instantiationService.createInstance(P0a, s, r)), this._register(this.instantiationService.createInstance(D0a, this.editor, s))], this.messageContextKeyService = this._register(this.contextKeyService.createScoped(e)), this.contextKeyTestMessage = yl.testMessageContext.bindTo(this.messageContextKeyService), this.contextKeyResultOutdated = yl.testResultOutdated.bindTo(this.messageContextKeyService);
    const o = Ze(e, ze(".test-output-peek-tree.testing-stdtree")),
      a = this._register(this.instantiationService.createInstance(O0a, o, this.didReveal.event, {
        showRevealLocationOnMessages: i,
        locationForProgress: this.options.locationForProgress
      }));
    this.onDidRequestReveal = a.onDidRequestReview, this.splitView.addView({
      onDidChange: It.None,
      element: this.stackContainer,
      minimumSize: 200,
      maximumSize: Number.MAX_VALUE,
      layout: c => {
        jin.lastSplitWidth = c, this.dimension && (this.callStackWidget?.layout(this.dimension.height, c), this.layoutContentWidgets(this.dimension, c));
      }
    }, _R.Distribute), this.splitView.addView({
      onDidChange: It.None,
      element: o,
      minimumSize: 100,
      maximumSize: Number.MAX_VALUE,
      layout: c => {
        this.dimension && a.layout(this.dimension.height, c);
      }
    }, _R.Distribute), this.splitView.setViewVisible(1, n.value), this._register(n.onDidChange(c => {
      this.splitView.setViewVisible(1, c);
    })), t && queueMicrotask(() => this.splitView.resizeView(0, t));
  }
  reveal(e) {
    return this.didReveal.fire(e), this.current && Tck(this.current, e.subject) ? Promise.resolve() : (this.current = e.subject, this.contentProvidersUpdateLimiter.queue(async () => {
      this.currentSubjectStore.clear();
      const t = this.getCallFrames(e.subject) || [],
        n = await this.prepareTopFrame(e.subject, t);
      this.setCallStackFrames(n, t), this.followupWidget.show(e.subject), this.populateFloatingClick(e.subject);
    }));
  }
  setCallStackFrames(e, t) {
    this.callStackWidget.setFrames([e, ...t.map(n => new OXn(n.label, n.uri, n.position?.lineNumber, n.position?.column))]);
  }
  collapseStack() {
    this.callStackWidget.collapseAll();
  }
  getCallFrames(e) {
    if (!(e instanceof t3)) return;
    const t = e.stack;
    if (!t?.length || !this.editor) return t;
    const n = t[0],
      i = e.revealLocation;
    return i && n.position && n.uri && n.position.lineNumber === i.range.startLineNumber && n.position.column === i.range.startColumn && this.uriIdentityService.extUri.isEqual(n.uri, i.uri) ? t.slice(1) : t;
  }
  async prepareTopFrame(e, t) {
    this.messageContainer.style.visibility = "hidden", this.stackContainer.appendChild(this.messageContainer);
    const n = this.currentTopFrame = this.instantiationService.createInstance(B0a, this.messageContainer, this.followupWidget, e),
      i = t.length > 0;
    n.showHeader.set(i, void 0);
    const r = await k4g(this.contentProviders, s => s.update(e));
    if (r) {
      const s = this.splitView.getViewSize(0);
      s !== -1 && this.dimension && n.height.set(r.layout({
        width: s,
        height: this.dimension?.height
      }, i), void 0), r.onScrolled && this.currentSubjectStore.add(this.callStackWidget.onDidScroll(o => {
        r.onScrolled(o);
      })), r.onDidContentSizeChange && this.currentSubjectStore.add(r.onDidContentSizeChange(() => {
        this.dimension && !this.isDoingLayoutUpdate && (this.isDoingLayoutUpdate = !0, n.height.set(r.layout(this.dimension, i), void 0), this.isDoingLayoutUpdate = !1);
      }));
    }
    return n;
  }
  layoutContentWidgets(e, t = this.splitView.getViewSize(0)) {
    this.isDoingLayoutUpdate = !0;
    for (const n of this.contentProviders) {
      const i = n.layout({
        height: e.height,
        width: t
      }, !!this.currentTopFrame?.showHeader.get());
      i && this.currentTopFrame?.height.set(i, void 0);
    }
    this.isDoingLayoutUpdate = !1;
  }
  populateFloatingClick(e) {
    if (!(e instanceof t3)) return;
    this.currentSubjectStore.add(en(() => {
      this.contextKeyResultOutdated.reset(), this.contextKeyTestMessage.reset();
    })), this.contextKeyTestMessage.set(e.contextValue || ""), e.result instanceof H4 ? (this.contextKeyResultOutdated.set(e.result.getStateById(e.test.extId)?.retired ?? !1), this.currentSubjectStore.add(e.result.onChange(n => {
      n.item.item.extId === e.test.extId && this.contextKeyResultOutdated.set(n.item.retired ?? !1);
    }))) : this.contextKeyResultOutdated.set(!0);
    const t = this.currentSubjectStore.add(this.instantiationService.createChild(new wy([Tn, this.messageContextKeyService])));
    this.currentSubjectStore.add(t.createInstance(Fia, {
      container: this.messageContainer,
      menuId: Le.TestMessageContent,
      getActionArg: () => e.context
    }));
  }
  onLayoutBody(e, t) {
    this.dimension = new Pc(t, e), this.splitView.layout(t);
  }
  onWidth(e) {
    this.splitView.layout(e);
  }
};
jin = re([C(2, wt), C(3, wc), C(4, Tn), C(5, xa)], jin);
var Bck = 500,
  U0a = class extends Ee {
    constructor(e, t, n) {
      super(), this.editor = e, this.testService = t, this.quickInput = n, this.el = _u("div.testing-followup-action", []), this.visibleStore = this._register(new We()), this.onCloseEmitter = this._register(new be()), this.onClose = this.onCloseEmitter.event;
    }
    get domNode() {
      return this.el.root;
    }
    show(e) {
      this.visibleStore.clear(), e instanceof t3 && this.showMessage(e);
    }
    async showMessage(e) {
      const t = this.visibleStore.add(new So()),
        n = Date.now();
      e.result instanceof H4 && !e.result.completedAt && (await new Promise(r => It.once(e.result.onComplete)(r)));
      const i = await this.testService.provideTestFollowups({
        extId: e.test.extId,
        messageIndex: e.messageIndex,
        resultId: e.result.id,
        taskIndex: e.taskIndex
      }, t.token);
      if (!i.followups.length || t.token.isCancellationRequested) {
        i.dispose();
        return;
      }
      this.visibleStore.add(i), Hd(this.el.root), this.el.root.classList.toggle("animated", Date.now() - n > Bck), this.el.root.appendChild(this.makeFollowupLink(i.followups[0])), i.followups.length > 1 && this.el.root.appendChild(this.makeMoreLink(i.followups)), this.visibleStore.add(en(() => {
        this.el.root.remove();
      }));
    }
    makeFollowupLink(e) {
      const t = this.makeLink(() => this.actionFollowup(t, e));
      return Cp(t, ...bS(e.message)), t;
    }
    makeMoreLink(e) {
      const t = this.makeLink(() => this.quickInput.pick(e.map((n, i) => ({
        label: n.message,
        index: i
      }))).then(n => {
        n?.length && e[n[0].index].execute();
      }));
      return t.innerText = k(11150, null, e.length - 1), t;
    }
    makeLink(e) {
      const t = document.createElement("a");
      return t.tabIndex = 0, this.visibleStore.add(Yt(t, "click", e)), this.visibleStore.add(Yt(t, "keydown", n => {
        const i = new Cu(n);
        (i.equals(ve.Space) || i.equals(ve.Enter)) && e();
      })), t;
    }
    actionFollowup(e, t) {
      e.ariaDisabled !== "true" && (e.ariaDisabled = "true", t.execute(), this.editor && this.onCloseEmitter.fire());
    }
  };
U0a = re([C(1, LS), C(2, Vs)], U0a);
function* xRm([e]) {
  if (e) for (const t of e.tests) for (let n = 0; n < t.tasks.length; n++) {
    const i = t.tasks[n].messages;
    for (let r = 0; r < i.length; r++) i[r].type === 0 && (yield {
      result: e,
      test: t,
      taskIndex: n,
      messageIndex: r
    });
  }
}
function $0a({
  result: e,
  test: t,
  taskIndex: n,
  messageIndex: i
}) {
  return fxe({
    type: 2,
    resultId: e.id,
    testExtId: t.item.extId,
    taskIndex: n,
    messageIndex: i
  });
}
var nIr = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.configuration = e, this.editorService = t, this.codeEditorService = n, this.testResults = i, this.testService = r, this.storageService = s, this.viewsService = o, this.commandService = a, this.notificationService = c, this.historyVisible = this._register(pMt.stored(new RIe({
      key: "testHistoryVisibleInPeek",
      scope: 0,
      target: 0
    }, this.storageService), !1)), this._register(i.onTestChanged(this.openPeekOnFailure, this));
  }
  async open() {
    let e;
    const t = this.editorService.activeTextEditorControl;
    if (Wp(t) && t.getModel()?.uri) {
      const n = t.getModel()?.uri;
      n && (e = await this.getFileCandidateMessage(n, t.getPosition()));
    }
    return e || (e = this.lastUri), e || (e = this.getAnyCandidateMessage()), e ? this.showPeekFromUri(e) : !1;
  }
  tryPeekFirstError(e, t, n) {
    const i = this.getFailedCandidateMessage(t);
    return i ? (this.showPeekFromUri({
      type: 2,
      documentUri: i.location.uri,
      taskIndex: i.taskId,
      messageIndex: i.index,
      resultId: e.id,
      testExtId: t.item.extId
    }, void 0, {
      selection: i.location.range,
      selectionRevealType: 3,
      ...n
    }), !0) : !1;
  }
  peekUri(e, t = {}) {
    const n = YEr(e),
      i = n && this.testResults.getResult(n.resultId);
    if (!n || !i || !("testExtId" in n) || !("messageIndex" in n)) return !1;
    const r = i.getStateById(n.testExtId)?.tasks[n.taskIndex].messages[n.messageIndex];
    return r?.location ? (this.showPeekFromUri({
      type: 2,
      documentUri: r.location.uri,
      taskIndex: n.taskIndex,
      messageIndex: n.messageIndex,
      resultId: i.id,
      testExtId: n.testExtId
    }, t.inEditor, {
      selection: r.location.range,
      ...t.options
    }), !0) : !1;
  }
  closeAllPeeks() {
    for (const e of this.codeEditorService.listCodeEditors()) Mj.get(e)?.removePeek();
  }
  openCurrentInEditor() {
    const e = this.getActiveControl();
    if (!e) return;
    const t = {
      pinned: !1,
      revealIfOpened: !0
    };
    if (e instanceof GQ || e instanceof jQ) {
      this.editorService.openEditor({
        resource: e.outputUri,
        options: t
      });
      return;
    }
    if (e instanceof jQ) {
      this.editorService.openEditor({
        resource: e.outputUri,
        options: t
      });
      return;
    }
    const n = e.message;
    e.isDiffable ? this.editorService.openEditor({
      original: {
        resource: e.expectedUri
      },
      modified: {
        resource: e.actualUri
      },
      options: t
    }) : typeof n.message == "string" ? this.editorService.openEditor({
      resource: e.messageUri,
      options: t
    }) : this.commandService.executeCommand("markdown.showPreview", e.messageUri).catch(i => {
      this.notificationService.error(k(11107, null, i.message));
    });
  }
  getActiveControl() {
    const e = HXn(this.codeEditorService);
    return (e && Mj.get(e))?.subject.get() ?? this.viewsService.getActiveViewWithId("workbench.panel.testResults.view")?.subject;
  }
  async showPeekFromUri(e, t, n) {
    if (Wp(t)) return this.lastUri = e, Mj.get(t)?.show(fxe(this.lastUri)), !0;
    const r = (await this.editorService.openEditor({
      resource: e.documentUri,
      options: {
        revealIfOpened: !0,
        ...n
      }
    }))?.getControl();
    return Wp(r) ? (this.lastUri = e, Mj.get(r)?.show(fxe(this.lastUri)), !0) : !1;
  }
  openPeekOnFailure(e) {
    if (e.reason !== 1 || !this.getFailedCandidateMessage(e.item) || e.result.request.continuous && !b7(this.configuration, "testing.automaticallyOpenPeekViewDuringAutoRun")) return;
    const n = this.codeEditorService.listCodeEditors();
    switch (b7(this.configuration, "testing.automaticallyOpenPeekView")) {
      case "failureInVisibleDocument":
        {
          const s = this.editorService.visibleTextEditorControls,
            o = new Set(s.filter(Wp).map(a => a.getModel()?.uri.toString()));
          if (!ba.some(qAy(e.result, e.item), a => a.item.uri && o.has(a.item.uri.toString()))) return;
          break;
        }
      case "failureAnywhere":
        break;
      default:
        return;
    }
    n.map(Mj.get).some(s => s?.subject.get()) || this.tryPeekFirstError(e.result, e.item);
  }
  async getFileCandidateMessage(e, t) {
    let n,
      i = 1 / 0;
    const r = e.toString();
    for (const s of this.testService.collection.all) {
      const o = this.testResults.getStateById(s.item.extId);
      o && ZEr(o[1], (a, c, l, u) => {
        if (c.type !== 0 || !c.location || c.location.uri.toString() !== r) return;
        const h = t ? Math.abs(t.lineNumber - c.location.range.startLineNumber) : 0;
        (!n || h <= i) && (i = h, n = {
          type: 2,
          testExtId: o[1].item.extId,
          resultId: o[0].id,
          taskIndex: u,
          messageIndex: l,
          documentUri: e
        });
      });
    }
    return n;
  }
  getAnyCandidateMessage() {
    const e = new Set();
    for (const t of this.testResults.results) for (const n of t.tests) {
      if (e.has(n.item.extId)) continue;
      e.add(n.item.extId);
      const i = ZEr(n, (r, s, o, a) => s.location && {
        type: 2,
        testExtId: n.item.extId,
        resultId: t.id,
        taskIndex: a,
        messageIndex: o,
        documentUri: s.location.uri
      });
      if (i) return i;
    }
  }
  getFailedCandidateMessage(e) {
    const t = e.item.uri && e.item.range ? {
      uri: e.item.uri,
      range: e.item.range
    } : void 0;
    let n;
    return ZEr(e, (i, r, s, o) => {
      const a = r.location || t;
      !GJt(i.state) || !a || n && r.type !== 0 || (n = {
        taskId: o,
        index: s,
        message: r,
        location: a
      });
    }), n;
  }
};
nIr = re([C(0, qt), C(1, hn), C(2, ic), C(3, XF), C(4, LS), C(5, _n), C(6, Oc), C(7, Wn), C(8, pi)], nIr);
var Mj = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.editor = e, this.codeEditorService = t, this.instantiationService = n, this.testResults = i, this.peek = this._register(d3t("TestingOutputPeek", void 0)), this.subject = Os(s => this.peek.read(s)?.current.read(s)), this.visible = yl.isPeekVisible.bindTo(r), this._register(e.onDidChangeModel(() => this.peek.set(void 0, void 0))), this._register(i.onResultsChanged(this.closePeekOnCertainResultEvents, this)), this._register(i.onTestChanged(this.closePeekOnTestChange, this));
  }
  static get(e) {
    return e.getContribution("editor.contrib.testingOutputPeek");
  }
  async show(e) {
    const t = this.retrieveTest(e);
    t && this.showSubject(t);
  }
  async showSubject(e) {
    if (!this.peek.get()) {
      const t = this.instantiationService.createInstance(H0a, this.editor);
      this.peek.set(t, void 0), t.onDidClose(() => {
        this.visible.set(!1), this.peek.set(void 0, void 0);
      }), this.visible.set(!0), t.create();
    }
    e instanceof t3 && Gy(XEr(e.message.message)), this.peek.get().setModel(e);
  }
  async openAndShow(e) {
    const t = this.retrieveTest(e);
    if (!t) return;
    if (!t.revealLocation || t.revealLocation.uri.toString() === this.editor.getModel()?.uri.toString()) return this.show(e);
    const n = await this.codeEditorService.openCodeEditor({
      resource: t.revealLocation.uri,
      options: {
        pinned: !1,
        revealIfOpened: !0
      }
    }, this.editor);
    if (n) return Mj.get(n)?.removePeek(), Mj.get(n)?.show(e);
  }
  removePeek() {
    this.peek.set(void 0, void 0);
  }
  collapseStack() {
    this.peek.get()?.collapseStack();
  }
  next() {
    const e = this.peek.get()?.current.get();
    if (!e) return;
    let t,
      n = !1;
    for (const i of xRm(this.testResults.results)) {
      if (t ??= i, e instanceof GQ && i.result.id === e.result.id && (n = !0), n) {
        this.openAndShow($0a(i));
        return;
      }
      e instanceof jQ && e.test.item.extId === i.test.item.extId && e.taskIndex === i.taskIndex && e.result.id === i.result.id && (n = !0), e instanceof t3 && e.test.extId === i.test.item.extId && e.messageIndex === i.messageIndex && e.taskIndex === i.taskIndex && e.result.id === i.result.id && (n = !0);
    }
    t && this.openAndShow($0a(t));
  }
  previous() {
    const e = this.subject.get();
    if (!e) return;
    let t,
      n = !1,
      i;
    for (const s of xRm(this.testResults.results)) if (i = s, !n) {
      if (e instanceof GQ) {
        s.result.id === e.result.id && (n = !0);
        continue;
      }
      if (e instanceof jQ) {
        s.test.item.extId === e.test.item.extId && s.result.id === e.result.id && s.taskIndex === e.taskIndex && (n = !0);
        continue;
      }
      if (e.test.extId === s.test.item.extId && e.messageIndex === s.messageIndex && e.taskIndex === s.taskIndex && e.result.id === s.result.id) {
        n = !0;
        continue;
      }
      t = s;
    }
    const r = t || i;
    r && this.openAndShow($0a(r));
  }
  removeIfPeekingForTest(e) {
    const t = this.subject.get();
    t && t instanceof t3 && t.test.extId === e && this.peek.set(void 0, void 0);
  }
  closePeekOnTestChange(e) {
    e.reason !== 1 || e.previousState === e.item.ownComputedState || this.removeIfPeekingForTest(e.item.item.extId);
  }
  closePeekOnCertainResultEvents(e) {
    "started" in e && this.peek.set(void 0, void 0), "removed" in e && this.testResults.results.length === 0 && this.peek.set(void 0, void 0);
  }
  retrieveTest(e) {
    const t = YEr(e);
    if (!t) return;
    const n = this.testResults.results.find(a => a.id === t.resultId);
    if (!n) return;
    if (t.type === 0) return new GQ(n, t.taskIndex);
    if (t.type === 1) {
      const a = n.getStateById(t.testExtId);
      return a ? new jQ(n, t.taskIndex, a) : void 0;
    }
    const {
        testExtId: i,
        taskIndex: r,
        messageIndex: s
      } = t,
      o = n?.getStateById(i);
    if (!(!o || !o.tasks[t.taskIndex])) return new t3(n, o, r, s);
  }
};
Mj = re([C(1, ic), C(2, wt), C(3, XF), C(4, Tn)], Mj);
var H0a = class extends KMe {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(e, {
      showFrame: !0,
      frameWidth: 1,
      showArrow: !0,
      isResizeable: !0,
      isAccessible: !0,
      className: "test-output-peek"
    }, o), this.themeService = t, this.testingPeek = i, this.contextKeyService = r, this.menuService = s, this.modelService = a, this.codeEditorService = c, this.uriIdentityService = l, this.current = Qo("testPeekCurrent", void 0), this.resizeOnNextContentHeightUpdate = !1, this._disposables.add(t.onDidColorThemeChange(this.applyTheme, this)), n.addExclusiveWidget(e, this);
  }
  _getMaximumHeightInLines() {
    const e = super._getMaximumHeightInLines(),
      t = this.content?.contentHeight;
    if (!t || this.testingPeek.historyVisible.value) return e;
    const n = this.editor.getOption(68);
    return Math.min(e || 1 / 0, (t + 41) / n + 1);
  }
  applyTheme() {
    const e = this.themeService.getColorTheme(),
      t = this.current.get(),
      n = t instanceof t3 && t.message.type === 0,
      i = (n ? e.getColor(Wak) : e.getColor(Gak)) || Ri.transparent,
      r = (n ? e.getColor(jak) : e.getColor(Vak)) || Ri.transparent,
      s = e.getColor(Fh);
    this.style({
      arrowColor: i,
      frameColor: i,
      headerBackgroundColor: s && r ? r.makeOpaque(s) : r,
      primaryHeadingColor: e.getColor(PXe),
      secondaryHeadingColor: e.getColor(LXe)
    });
  }
  _fillContainer(e) {
    if (!this.scopedContextKeyService) {
      this.scopedContextKeyService = this._disposables.add(this.contextKeyService.createScoped(e)), yl.isInPeek.bindTo(this.scopedContextKeyService).set(!0);
      const t = this._disposables.add(this.instantiationService.createChild(new wy([Tn, this.scopedContextKeyService])));
      this.content = this._disposables.add(t.createInstance(jin, this.editor, {
        historyVisible: this.testingPeek.historyVisible,
        showRevealLocationOnMessages: !1,
        locationForProgress: "workbench.panel.testResults.view"
      })), this._disposables.add(this.content.onClose(() => {
        Mj.get(this.editor)?.removePeek();
      }));
    }
    super._fillContainer(e);
  }
  _fillHead(e) {
    super._fillHead(e);
    const t = this._disposables.add(this.contextKeyService.createScoped(e));
    this._disposables.add(_$(yl.peekHasStack, t, s => Cck(this.current.read(s))));
    const n = this.menuService.createMenu(Le.TestPeekTitle, t),
      i = this._actionbarWidget;
    this._disposables.add(n.onDidChange(() => {
      for (r.length = 0, rvt(n.getActions(), r); i.getAction(1);) i.pull(0);
      i.push(r, {
        label: !1,
        icon: !0,
        index: 0
      });
    }));
    const r = [];
    rvt(n.getActions(), r), i.push(r, {
      label: !1,
      icon: !0,
      index: 0
    });
  }
  _fillBody(e) {
    this.content.fillBody(e);
    const t = this._disposables.add(new sc(() => {
      this.resizeOnNextContentHeightUpdate = !1;
    }, 500));
    this._disposables.add(this.content.onDidChangeContentHeight(n => {
      if (!this.resizeOnNextContentHeightUpdate || !n) return;
      const i = this._getMaximumHeightInLines();
      i && (this._relayout(Math.min(i, this.getVisibleEditorLines() / 2), !0), t.isScheduled() || t.schedule());
    })), this._disposables.add(this.content.onDidRequestReveal(n => {
      Mj.get(this.editor)?.show(n instanceof t3 ? n.messageUri : n.outputUri);
    }));
  }
  setModel(e) {
    if (e instanceof GQ || e instanceof jQ) return this.current.set(e, void 0), this.showInPlace(e);
    const t = this.current,
      n = e.revealLocation?.range.getStartPosition();
    return !n && !t ? Promise.resolve() : (this.current.set(e, void 0), n ? (this.resizeOnNextContentHeightUpdate = !0, this.show(n, 10), this.editor.revealRangeNearTopIfOutsideViewport(_t.fromPositions(n), 0), this.showInPlace(e)) : this.showInPlace(e));
  }
  collapseStack() {
    this.content.collapseStack();
  }
  getVisibleEditorLines() {
    return Math.round(this.editor.getDomNode().clientHeight / this.editor.getOption(68));
  }
  async showInPlace(e) {
    if (e instanceof t3) {
      const t = e.message;
      this.setTitle(Uck(XEr(t.message)), vse(e.test.label));
    } else this.setTitle(k(11108, null));
    this.applyTheme(), await this.content.reveal({
      subject: e,
      preserveFocus: !1
    });
  }
  _doLayoutBody(e, t) {
    super._doLayoutBody(e, t), this.content.onLayoutBody(e, t);
  }
  _onWidth(e) {
    super._onWidth(e), this.dimension && (this.dimension = new Pc(e, this.dimension.height)), this.content.onWidth(e);
  }
};
H0a = re([C(1, Gr), C(2, l9t), C(3, yFe), C(4, Tn), C(5, hu), C(6, wt), C(7, wc), C(8, ic), C(9, xa)], H0a);
var W0a = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, t, n, i, r, s, o, a, c, l), this.resultService = u, this.content = new zf(() => this._register(this.instantiationService.createInstance(jin, void 0, {
      historyVisible: Ick(!0),
      showRevealLocationOnMessages: !0,
      locationForProgress: "workbench.view.testing"
    }))), this.contentListeners = this._register(new We());
  }
  get subject() {
    return this.content.rawValue?.current;
  }
  showLatestRun(e = !1) {
    const t = this.resultService.results.find(n => n.tasks.length);
    t && this.content.rawValue?.reveal({
      preserveFocus: e,
      subject: new GQ(t, 0)
    });
  }
  renderBody(e) {
    super.renderBody(e), this.contentListeners.clear(), this.isBodyVisible() ? this.renderContent(e) : this.contentListeners.add(It.once(It.filter(this.onDidChangeBodyVisibility, Boolean))(() => this.renderContent(e)));
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.content.rawValue?.onLayoutBody(e, t);
  }
  renderContent(e) {
    const t = this.content.value;
    t.fillBody(e), this.contentListeners.clear(), this.contentListeners.add(t.onDidRequestReveal(i => t.reveal({
      preserveFocus: !0,
      subject: i
    })));
    const [n] = this.resultService.results;
    n && n.tasks.length && t.reveal({
      preserveFocus: !0,
      subject: new GQ(n, 0)
    });
  }
};
W0a = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, _a), C(10, XF)], W0a);
var Uck = e => {
  const t = e.indexOf(`
`);
  return t === -1 ? e : e.slice(0, t);
};
function $ck(e) {
  const t = e.listDiffEditors();
  for (const n of t) if (n.hasTextFocus() && n instanceof hMt) return n.getParentEditor();
  return null;
}
var Hck = class extends bx {
    constructor() {
      super({
        id: "editor.closeTestPeek",
        title: De(11109, "Close"),
        icon: Oe.close,
        precondition: he.or(yl.isInPeek, yl.isPeekVisible),
        keybinding: {
          weight: -1,
          primary: ve.Escape,
          when: he.not("config.editor.stablePeek")
        }
      });
    }
    runEditorCommand(e, t) {
      const n = HXn(e.get(ic));
      Mj.get(n ?? t)?.removePeek();
    }
  },
  iIr = he.and(mn.focus, yl.isPeekVisible),
  HXn = e => {
    const t = e.getFocusedCodeEditor() || e.getActiveCodeEditor();
    return t && Wck(e, t);
  },
  Wck = (e, t) => {
    if (Mj.get(t)?.subject.get()) return t;
    if (t instanceof M6) return t.getParentEditor();
    const n = $ck(e);
    return n || t;
  },
  ARm = class Wtg extends vt {
    constructor() {
      super({
        id: Wtg.ID,
        f1: !0,
        title: De(11110, "Go to Next Test Failure"),
        metadata: {
          description: De(11111, "Shows the next failure message in your file")
        },
        icon: Oe.arrowDown,
        category: Kn.Test,
        keybinding: {
          primary: Me.Alt | ve.F8,
          weight: 101,
          when: iIr
        },
        menu: [{
          id: Le.TestPeekTitle,
          group: "navigation",
          order: 2
        }, {
          id: Le.CommandPalette,
          when: iIr
        }]
      });
    }
    run(t) {
      const n = HXn(t.get(ic));
      n && Mj.get(n)?.next();
    }
  };
ARm.ID = "testing.goToNextMessage";
var Gck = ARm,
  RRm = class Gtg extends vt {
    constructor() {
      super({
        id: Gtg.ID,
        f1: !0,
        title: De(11112, "Go to Previous Test Failure"),
        metadata: {
          description: De(11113, "Shows the previous failure message in your file")
        },
        icon: Oe.arrowUp,
        category: Kn.Test,
        keybinding: {
          primary: Me.Shift | Me.Alt | ve.F8,
          weight: 101,
          when: iIr
        },
        menu: [{
          id: Le.TestPeekTitle,
          group: "navigation",
          order: 1
        }, {
          id: Le.CommandPalette,
          when: iIr
        }]
      });
    }
    run(t) {
      const n = HXn(t.get(ic));
      n && Mj.get(n)?.previous();
    }
  };
RRm.ID = "testing.goToPreviousMessage";