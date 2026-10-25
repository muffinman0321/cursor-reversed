var Ack = class {
    getHeight(e) {
      if (e instanceof OXn || e instanceof FXn) return e.height.get();
      if (e instanceof QEr) return BXn;
      eN(e);
    }
    getTemplateId(e) {
      if (e instanceof OXn) return e.source ? Uin.templateId : $in.templateId;
      if (e instanceof QEr) return Hin.templateId;
      if (e instanceof FXn) return kRm.templateId;
      eN(e);
    }
  },
  _Rm = {
    scrollBeyondLastLine: !1,
    scrollbar: {
      vertical: "hidden",
      horizontal: "hidden",
      handleMouseWheel: !1,
      useShadows: !1
    },
    overviewRulerLanes: 0,
    fixedOverflowWidgets: !0,
    overviewRulerBorder: !1,
    stickyScroll: {
      enabled: !1
    },
    minimap: {
      enabled: !1
    },
    readOnly: !0,
    automaticLayout: !1
  },
  bRm = () => _u("div.multiCallStackFrame", [_u("div.header@header", [_u("div.collapse-button@collapseButton"), _u("div.title.show-file-icons@title"), _u("div.actions@actions")]), _u("div.editorParent", [_u("div.editorContainer@editor")])]),
  BXn = 24,
  JEr = class {
    constructor(e) {
      this.instantiationService = e;
    }
    renderTemplate(e) {
      const t = bRm();
      e.appendChild(t.root);
      const n = new We();
      e.classList.add("multiCallStackFrameContainer"), n.add(en(() => {
        e.classList.remove("multiCallStackFrameContainer"), t.root.remove();
      }));
      const i = n.add(this.instantiationService.createInstance(rst, t.title, {})),
        r = n.add(new Kx(t.collapseButton, {})),
        s = zn();
      return t.editor.id = s, t.editor.role = "region", t.collapseButton.setAttribute("aria-controls", s), this.finishRenderTemplate({
        container: e,
        decorations: [],
        elements: t,
        label: i,
        collapse: r,
        elementStore: n.add(new We()),
        templateStore: n
      });
    }
    renderElement(e, t, n, i) {
      const {
        elementStore: r
      } = n;
      r.clear();
      const s = e;
      this.setupCollapseButton(s, n);
    }
    setupCollapseButton(e, {
      elementStore: t,
      elements: n,
      collapse: i
    }) {
      t.add(Kc(s => {
        i.element.className = "";
        const o = e.collapsed.read(s);
        i.icon = o ? Oe.chevronRight : Oe.chevronDown, i.element.ariaExpanded = String(!o), n.root.classList.toggle("collapsed", o);
      }));
      const r = () => e.collapsed.set(!e.collapsed.get(), void 0);
      t.add(i.onDidClick(r)), t.add(Yt(n.title, "click", r));
    }
    disposeElement(e, t, n, i) {
      n.elementStore.clear();
    }
    disposeTemplate(e) {
      e.templateStore.dispose();
    }
  };
JEr = re([C(0, wt)], JEr);
var yRm = 2,
  Uin = class extends JEr {
    constructor(e, t, n, i) {
      super(i), this.containingEditor = e, this.onLayout = t, this.modelService = n, this.templateId = Uin.templateId;
    }
    finishRenderTemplate(e) {
      const t = [{
          id: UXn.ID,
          instantiation: 2,
          ctor: UXn
        }],
        n = this.containingEditor ? this.instantiationService.createInstance(M6, e.elements.editor, _Rm, {
          isSimpleWidget: !0,
          contributions: t
        }, this.containingEditor) : this.instantiationService.createInstance(Ow, e.elements.editor, _Rm, {
          isSimpleWidget: !0,
          contributions: t
        });
      e.templateStore.add(n);
      const i = e.templateStore.add(this.instantiationService.createInstance(UV, e.elements.actions, Le.DebugCallStackToolbar, {
        menuOptions: {
          shouldForwardArgs: !0
        },
        actionViewItemProvider: (r, s) => ED(this.instantiationService, r, s)
      }));
      return {
        ...e,
        editor: n,
        toolbar: i
      };
    }
    renderElement(e, t, n, i) {
      super.renderElement(e, t, n, i);
      const {
          elementStore: r,
          editor: s
        } = n,
        o = e,
        a = o.source;
      n.label.element.setFile(a);
      const c = new So();
      r.add(en(() => c.dispose(!0))), this.modelService.createModelReference(a).then(l => {
        if (c.token.isCancellationRequested) return l.dispose();
        r.add(l), s.setModel(l.object.textEditorModel), this.setupEditorAfterModel(o, n), this.setupEditorLayout(o, n);
      });
    }
    setupEditorLayout(e, {
      elementStore: t,
      container: n,
      editor: i
    }) {
      const r = () => {
        const s = i.getContentHeight();
        i.layout({
          width: n.clientWidth,
          height: s
        });
        const o = i.getContentHeight();
        o !== s && i.layout({
          width: n.clientWidth,
          height: o
        }), e.editorHeight.set(o, void 0);
      };
      t.add(i.onDidChangeModelDecorations(r)), t.add(i.onDidChangeModelContent(r)), t.add(i.onDidChangeModelOptions(r)), t.add(this.onLayout(r)), r();
    }
    setupEditorAfterModel(e, t) {
      const n = _t.fromPositions({
        column: e.column ?? 1,
        lineNumber: e.line ?? 1
      });
      t.toolbar.context = {
        uri: e.source,
        range: n
      }, t.editor.setHiddenAreas([_t.fromPositions({
        column: 1,
        lineNumber: 1
      }, {
        column: 1,
        lineNumber: Math.max(1, e.line - yRm - 1)
      }), _t.fromPositions({
        column: 1,
        lineNumber: e.line + yRm + 1
      }, {
        column: 1,
        lineNumber: Sy.MAX_SAFE_SMALL_INTEGER
      })]), t.editor.changeDecorations(i => {
        for (const a of t.decorations) i.removeDecoration(a);
        t.decorations.length = 0;
        const r = n.setStartPosition(n.startLineNumber, 1),
          s = !!t.editor.getModel()?.getValueInRange(r).trim(),
          o = n.setEndPosition(n.startLineNumber, Sy.MAX_SAFE_SMALL_INTEGER);
        t.decorations.push(i.addDecoration(o, rxm(!s))), t.decorations.push(i.addDecoration(o, ixm));
      }), e.editorHeight.set(t.editor.getContentHeight(), void 0);
    }
  };
Uin.templateId = "f", Uin = re([C(2, wc), C(3, wt)], Uin);
var $in = class {
  constructor(e) {
    this.instantiationService = e, this.templateId = $in.templateId;
  }
  renderTemplate(e) {
    const t = bRm();
    t.root.classList.add("missing"), e.appendChild(t.root);
    const n = this.instantiationService.createInstance(rst, t.title, {});
    return {
      elements: t,
      label: n
    };
  }
  renderElement(e, t, n) {
    const i = e;
    n.label.element.setResource({
      name: i.name,
      description: k(5548, null, i.line, i.column),
      range: {
        startLineNumber: i.line,
        startColumn: i.column,
        endColumn: i.column,
        endLineNumber: i.line
      }
    }, {
      icon: Oe.fileBinary
    });
  }
  disposeTemplate(e) {
    e.label.dispose(), e.elements.root.remove();
  }
};
$in.templateId = "m", $in = re([C(0, wt)], $in);
var SRm = class Htg extends JEr {
  constructor() {
    super(...arguments), this.templateId = Htg.templateId;
  }
  finishRenderTemplate(t) {
    return t;
  }
  renderElement(t, n, i, r) {
    super.renderElement(t, n, i, r);
    const s = t,
      {
        elementStore: o,
        container: a,
        label: c
      } = i;
    c.element.setResource({
      name: s.original.label
    }, {
      icon: s.original.icon
    }), o.add(Kc(u => {
      i.elements.header.style.display = s.original.showHeader.read(u) ? "" : "none";
    })), o.add(aw((u, h) => {
      s.collapsed.read(u) || h.add(s.original.render(a));
    }));
    const l = s.original.renderActions?.(i.elements.actions);
    l && o.add(l);
  }
};
SRm.templateId = "c";
var kRm = SRm,
  Hin = class {
    constructor(e, t) {
      this.loadFrames = e, this.notificationService = t, this.templateId = Hin.templateId;
    }
    renderTemplate(e) {
      const t = new We(),
        n = new Kx(e, {
          title: "",
          ...RI
        }),
        i = {
          button: n,
          store: t
        };
      return t.add(n), t.add(n.onDidClick(() => {
        !i.current || !n.enabled || (n.enabled = !1, this.loadFrames(i.current).catch(r => {
          this.notificationService.error(k(5549, null, r.message));
        }));
      })), i;
    }
    renderElement(e, t, n, i) {
      const r = e;
      n.button.enabled = !0, n.button.label = r.label, n.current = r;
    }
    disposeTemplate(e) {
      e.store.dispose();
    }
  };
Hin.templateId = "s", Hin = re([C(1, pi)], Hin);
var UXn = class extends Ee {
  constructor(e, t) {
    super(), this.editor = e, this.linkDecorations = e.createDecorationsCollection(), this._register(en(() => this.linkDecorations.clear()));
    const n = this._register(new o9t(e));
    this._register(n.onMouseMoveOrRelevantKeyDown(([i, r]) => {
      this.onMove(i);
    })), this._register(n.onExecute(i => {
      const r = this.editor.getModel();
      !this.current || !r || t.openEditor({
        resource: r.uri,
        options: {
          selection: _t.fromPositions(new Yn(this.current.line, this.current.word.startColumn)),
          selectionRevealType: 1
        }
      }, i.hasSideBySideModifier ? cb : void 0);
    }));
  }
  onMove(e) {
    if (!e.hasTriggerModifier) return this.clear();
    const t = e.target.position,
      n = t && this.editor.getModel()?.getWordAtPosition(t);
    if (!n) return this.clear();
    const i = this.current?.word;
    i && i.startColumn === n.startColumn && i.endColumn === n.endColumn && i.word === n.word || (this.current = {
      word: n,
      line: t.lineNumber
    }, this.linkDecorations.set([{
      range: new _t(t.lineNumber, n.startColumn, t.lineNumber, n.endColumn),
      options: {
        description: "call-stack-go-to-file-link",
        inlineClassName: "call-stack-go-to-file-link"
      }
    }]));
  }
  clear() {
    this.linkDecorations.clear(), this.current = void 0;
  }
};
UXn.ID = "clickToLocation", UXn = re([C(1, hn)], UXn), Ye(class extends vt {
  constructor() {
    super({
      id: "callStackWidget.goToFile",
      title: De(5550, "Open File"),
      icon: Oe.goToFile,
      menu: {
        id: Le.DebugCallStackToolbar,
        order: 22,
        group: "navigation"
      }
    });
  }
  async run(e, {
    uri: t,
    range: n
  }) {
    await e.get(hn).openEditor({
      resource: t,
      options: {
        selection: n,
        selectionRevealType: 1
      }
    });
  }
}), I(), Jt(), gn(), Ct(), Ag(), zC(), we(), KP(), E$(), Sse(), P5(), jl(), UU(), ut(), nt(), AXt(), b8n(), di(), YEe(), My(), bd(), xip(), rg(), cUo(), fHe();
var Rck = class extends xpe {
    constructor(e, t) {
      super(), this._original = e, this._modified = t, this.original = this._original.object.textEditorModel, this.modified = this._modified.object.textEditorModel;
    }
    dispose() {
      super.dispose(), this._original.dispose(), this._modified.dispose();
    }
  },
  eIr = {
    scrollBeyondLastLine: !1,
    links: !0,
    lineNumbers: "off",
    glyphMargin: !1,
    scrollbar: {
      vertical: "hidden",
      horizontal: "auto",
      useShadows: !1,
      verticalHasArrows: !1,
      horizontalHasArrows: !1,
      handleMouseWheel: !1
    },
    overviewRulerLanes: 0,
    fixedOverflowWidgets: !0,
    readOnly: !0,
    stickyScroll: {
      enabled: !1
    },
    minimap: {
      enabled: !1
    },
    automaticLayout: !1
  },
  tIr = {
    ...eIr,
    enableSplitViewResizing: !0,
    isInEmbeddedEditor: !0,
    renderOverviewRuler: !1,
    ignoreTrimWhitespace: !1,
    renderSideBySide: !0,
    useInlineViewWhenSpaceIsLimited: !1,
    originalAriaLabel: k(11124, null),
    modifiedAriaLabel: k(11125, null),
    diffAlgorithm: "advanced"
  },
  R0a = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.editor = e, this.container = t, this.instantiationService = n, this.modelService = i, this.widget = this._register(new on()), this.model = this._register(new on());
    }
    get onDidContentSizeChange() {
      return this.widget.value?.onDidContentSizeChange || It.None;
    }
    async update(e) {
      if (!(e instanceof t3)) return this.clear(), !1;
      const t = e.message;
      if (!aOe.isDiffable(t)) return this.clear(), !1;
      const [n, i] = await Promise.all([this.modelService.createModelReference(e.expectedUri), this.modelService.createModelReference(e.actualUri)]),
        r = this.model.value = new Rck(n, i);
      return this.widget.value || (this.widget.value = this.editor ? this.instantiationService.createInstance(hMt, this.container, tIr, {}, this.editor) : this.instantiationService.createInstance(hN, this.container, tIr, {}), this.dimension && this.widget.value.layout(this.dimension)), this.widget.value.setModel(r), this.widget.value.updateOptions(this.getOptions(CRm(t.expected) || CRm(t.actual))), !0;
    }
    clear() {
      this.model.clear(), this.widget.clear();
    }
    layout(e, t) {
      this.dimension = e;
      const n = this.widget.value;
      if (!n) return;
      n.layout(e);
      const i = Math.max(n.getOriginalEditor().getContentHeight(), n.getModifiedEditor().getContentHeight());
      return this.helper = new wRm(t, i, e.height), i;
    }
    onScrolled(e) {
      this.helper?.onScrolled(e, this.widget.value?.getDomNode(), this.widget.value?.getOriginalEditor());
    }
    getOptions(e) {
      return e ? {
        ...tIr,
        lineNumbers: "on"
      } : {
        ...tIr,
        lineNumbers: "off"
      };
    }
  };
R0a = re([C(2, wt), C(3, wc)], R0a);
var M0a = class extends Ee {
  constructor(e, t) {
    super(), this.container = e, this.instantiationService = t, this.markdown = new zf(() => this.instantiationService.createInstance(b2, {})), this.rendered = this._register(new We()), this._register(en(() => this.clear()));
  }
  async update(e) {
    if (this.clear(), !(e instanceof t3)) return !1;
    const t = e.message;
    if (aOe.isDiffable(t) || typeof t.message == "string") return !1;
    const n = this.rendered.add(this.markdown.value.render(t.message, {}));
    return n.element.style.userSelect = "text", n.element.classList.add("preview-text"), this.container.appendChild(n.element), this.element = n.element, this.rendered.add(en(() => n.element.remove())), !0;
  }
  layout(e) {
    if (this.element) return this.element.style.width = `${e.width - 32}px`, this.element.clientHeight;
  }
  clear() {
    this.rendered.clear(), this.element = void 0;
  }
};
M0a = re([C(1, wt)], M0a);
var wRm = class {
    constructor(e, t, n) {
      this.hasMultipleFrames = e, this.contentHeight = t, this.viewHeight = n;
    }
    onScrolled(e, t, n) {
      if (!n || !t) return;
      let i = Math.max(0, e.scrollTop - (this.hasMultipleFrames ? BXn : 0));
      i = Math.min(Math.max(0, this.contentHeight - this.viewHeight), i), n.setScrollTop(i), t.style.transform = `translateY(${i}px)`;
    }
  },
  D0a = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.editor = e, this.container = t, this.instantiationService = n, this.modelService = i, this.widgetDecorations = this._register(new on()), this.widget = this._register(new on()), this.model = this._register(new on());
    }
    get onDidContentSizeChange() {
      return this.widget.value?.onDidContentSizeChange || It.None;
    }
    async update(e) {
      if (!(e instanceof t3)) return this.clear(), !1;
      const t = e.message;
      if (aOe.isDiffable(t) || t.type === 1 || typeof t.message != "string") return this.clear(), !1;
      const n = this.model.value = await this.modelService.createModelReference(e.messageUri);
      return this.widget.value || (this.widget.value = this.editor ? this.instantiationService.createInstance(M6, this.container, eIr, {}, this.editor) : this.instantiationService.createInstance(Ow, this.container, eIr, {
        isSimpleWidget: !0
      }), this.dimension && this.widget.value.layout(this.dimension)), this.widget.value.setModel(n.object.textEditorModel), this.widget.value.updateOptions(eIr), this.widgetDecorations.value = wck(t.message, this.widget.value), !0;
    }
    clear() {
      this.widgetDecorations.clear(), this.widget.clear(), this.model.clear();
    }
    onScrolled(e) {
      this.helper?.onScrolled(e, this.widget.value?.getDomNode(), this.widget.value);
    }
    layout(e, t) {
      this.dimension = e;
      const n = this.widget.value;
      if (!n) return;
      n.layout(e);
      const i = n.getContentHeight();
      return this.helper = new wRm(t, i, e.height), i;
    }
  };
D0a = re([C(2, wt), C(3, wc)], D0a);
var P0a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.container = e, this.isInPeekView = t, this.terminalService = n, this.viewDescriptorService = i, this.workspaceContext = r, this.terminalCwd = this._register(new pMt("")), this.xtermLayoutDelayer = this._register(new bg(50)), this.terminal = this._register(new on()), this.outputDataListener = this._register(new on());
  }
  async makeTerminal() {
    const e = this.terminal.value;
    if (e) return e.xterm.clearBuffer(), e.xterm.clearSearchDecorations(), e.xterm.write("\x1Bc"), e;
    const t = new wEt(),
      n = this.terminalCwd;
    return t.add(0, {
      type: 0,
      get cwds() {
        return [n.value];
      },
      onDidChangeCwd: n.onDidChange,
      getCwd: () => n.value,
      updateCwd: () => {}
    }), this.terminal.value = await this.terminalService.createDetachedTerminal({
      rows: 10,
      cols: 80,
      readonly: !0,
      capabilities: t,
      processInfo: new Iip({
        initialCwd: n.value
      }),
      colorProvider: {
        getBackgroundColor: i => {
          const r = i.getColor(tdr);
          return r || (this.isInPeekView ? i.getColor(gkn) : this.viewDescriptorService.getViewLocationById("workbench.panel.testResults.view") === 1 ? i.getColor(w2e) : i.getColor(cj));
        }
      }
    });
  }
  async update(e) {
    if (this.outputDataListener.clear(), e instanceof GQ) await this.updateForTaskSubject(e);else if (e instanceof jQ || e instanceof t3 && e.message.type === 1) await this.updateForTestSubject(e);else return this.clear(), !1;
    return !0;
  }
  async updateForTestSubject(e) {
    const t = this,
      n = e instanceof jQ ? e.test.item : e.test,
      i = await this.updateGenerically({
        subject: e,
        noOutputMessage: k(11126, null),
        getTarget: r => r?.tasks[e.taskIndex].output,
        *doInitialWrite(r, s) {
          t.updateCwd(n.uri);
          const o = e instanceof jQ ? e.test : s.getStateById(n.extId);
          if (o) for (const a of o.tasks[e.taskIndex].messages) a.type === 1 && (yield* r.getRangeIter(a.offset, a.length));
        },
        doListenForMoreData: (r, s, o) => s.onChange(a => {
          if (a.reason === 2 && a.item.item.extId === n.extId && a.message.type === 1) for (const c of r.getRangeIter(a.message.offset, a.message.length)) o(c.buffer);
        })
      });
    e instanceof t3 && e.message.type === 1 && e.message.marker !== void 0 && i?.xterm.selectMarkedRange(KZo(e.message.marker, !0), KZo(e.message.marker, !1), !0);
  }
  updateForTaskSubject(e) {
    return this.updateGenerically({
      subject: e,
      noOutputMessage: k(11127, null),
      getTarget: t => t?.tasks[e.taskIndex],
      doInitialWrite: (t, n) => (this.updateCwd(ba.find(n.tests, i => !!i.item.uri)?.item.uri), t.output.buffers),
      doListenForMoreData: (t, n, i) => t.output.onDidWriteData(r => i(r.buffer))
    });
  }
  async updateGenerically(e) {
    const t = e.subject.result,
      n = e.getTarget(t);
    if (!n) return this.clear();
    const i = await this.makeTerminal();
    let r = !1;
    const s = new pMt(0);
    if (t instanceof H4) for (const o of e.doInitialWrite(n, t)) r ||= o.byteLength > 0, s.value++, i.xterm.write(o.buffer, () => s.value--);else r = !0, this.writeNotice(i, k(11128, null));
    if (this.attachTerminalToDom(i), this.outputDataListener.clear(), t instanceof H4 && !t.completedAt) {
      const o = t.onComplete(() => {
          r || this.writeNotice(i, e.noOutputMessage);
        }),
        a = e.doListenForMoreData(n, t, c => {
          i.xterm.write(c), r ||= c.byteLength > 0;
        });
      this.outputDataListener.value = T_(o, a);
    }
    return !this.outputDataListener.value && !r && this.writeNotice(i, e.noOutputMessage), s.value > 0 && (await new Promise(o => {
      const a = s.onDidChange(() => {
        s.value === 0 && (a.dispose(), o());
      });
    })), i;
  }
  updateCwd(e) {
    const t = e && this.workspaceContext.getWorkspaceFolder(e) || this.workspaceContext.getWorkspace().folders[0];
    t && (this.terminalCwd.value = t.uri.fsPath);
  }
  writeNotice(e, t) {
    e.xterm.write(Dye(t));
  }
  attachTerminalToDom(e) {
    e.xterm.write("\x1B[?25l"), E_(Ii(this.container), () => this.layoutTerminal(e)), e.attachToElement(this.container, {
      enableGpu: !1
    });
  }
  clear() {
    this.outputDataListener.clear(), this.xtermLayoutDelayer.cancel(), this.terminal.clear();
  }
  layout(e) {
    if (this.dimensions = e, this.terminal.value) return this.layoutTerminal(this.terminal.value, e.width, e.height), e.height;
  }
  layoutTerminal({
    xterm: e
  }, t = this.dimensions?.width ?? this.container.clientWidth, n = this.dimensions?.height ?? this.container.clientHeight) {
    t -= 30, this.xtermLayoutDelayer.trigger(() => {
      const i = Wop(Ii(this.container), e.getFont(), t, n);
      i && e.resize(i.cols, i.rows);
    });
  }
};
P0a = re([C(2, Af), C(3, ah), C(4, ei)], P0a);
var CRm = e => !!e && e.includes(`
`);
I(), Jt(), tg(), NE(), zo(), gn(), Si(), Ct(), Ag(), we(), UF(), Ya(), Ls(), Ar(), Ir(), ut(), mm(), ni(), wi(), dn(), ka(), nt(), Em(), bp(), ap(), hh(), I(), Ct(), ZD(), we(), Ya(), nt(), Vn();
var Tct = vn("testingFilterState"),
  Mck = /!?@([^ ,:]+)/g,
  Dck = e => e.replace(/\s\s+/g, " ").trim(),
  L0a = class extends Ee {
    constructor(e) {
      super(), this.storageService = e, this.focusEmitter = this._register(new be()), this.termFilterState = {}, this.globList = [], this.includeTags = new Set(), this.excludeTags = new Set(), this.text = this._register(new pMt("")), this.reveal = Qo("TestExplorerFilterState.reveal", void 0), this.onDidRequestInputFocus = this.focusEmitter.event, this.selectTestInExplorerEmitter = this._register(new be()), this.onDidSelectTestInExplorer = this.selectTestInExplorerEmitter.event, this.fuzzy = this._register(pMt.stored(new RIe({
        key: "testHistoryFuzzy",
        scope: 0,
        target: 0
      }, this.storageService), !1));
    }
    didSelectTestInExplorer(e) {
      this.selectTestInExplorerEmitter.fire(e);
    }
    focusInput() {
      this.focusEmitter.fire();
    }
    setText(e) {
      if (e === this.text.value) return;
      this.termFilterState = {}, this.globList = [], this.includeTags.clear(), this.excludeTags.clear();
      let t = "",
        n = 0;
      for (const i of e.matchAll(Mck)) {
        let r = i.index + i[0].length;
        const s = i[0];
        if (Pck.includes(s) && (this.termFilterState[s] = !0), e[r] === ":") {
          r++;
          let o = e[r];
          o !== '"' && o !== "'" ? o = " " : r++;
          let a = "";
          for (; r < e.length && e[r] !== o;) e[r] === "\\" ? (a += e[r + 1], r += 2) : (a += e[r], r++);
          i[0].startsWith("!") ? this.excludeTags.add(YZo(i[1], a)) : this.includeTags.add(YZo(i[1], a)), r++;
        }
        t += e.slice(n, i.index), n = r;
      }
      if (t += e.slice(n).trim(), t.length) for (const i of A0t(t, ",").map(r => r.trim()).filter(r => !!r.length)) i.startsWith("!") ? this.globList.push({
        include: !1,
        text: i.slice(1).toLowerCase()
      }) : this.globList.push({
        include: !0,
        text: i.toLowerCase()
      });
      this.text.value = e;
    }
    isFilteringFor(e) {
      return !!this.termFilterState[e];
    }
    toggleFilteringFor(e, t) {
      const n = this.text.value.trim();
      t !== !1 && !this.termFilterState[e] ? this.setText(n ? `${n} ${e}` : e) : t !== !0 && this.termFilterState[e] && this.setText(Dck(n.replace(e, "")));
    }
  };
L0a = re([C(0, _n)], L0a);
var Pck = ["@failed", "@executed", "@doc", "@openedFiles", "@hidden"];
$i();
var N0a = class {
    constructor(e) {
      this.value = e, this.changeEmitter = new be(), this.onDidChange = this.changeEmitter.event, this.type = "result", this.context = this.value.id, this.id = this.value.id, this.label = this.value.name;
    }
    get icon() {
      return tje.get(this.value.completedAt === void 0 ? 2 : zAy(this.value.counts));
    }
  },
  Lck = k(11129, null),
  Nck = k(11130, null),
  TRm = class {
    constructor(e, t, n) {
      this.results = e, this.task = t, this.coverageService = n, this.type = "coverage", this.id = `coverage-${this.results.id}/${this.task.id}`, this.onDidChange = It.fromObservableLight(n.selected);
    }
    get label() {
      return this.isOpen ? Nck : Lck;
    }
    get icon() {
      return this.isOpen ? f6e : b0a;
    }
    get isOpen() {
      return this.coverageService.selected.get()?.fromTaskId === this.task.id;
    }
  },
  Ock = class {
    constructor(e) {
      this.n = e, this.type = "older", this.onDidChange = It.None, this.id = `older-${this.n}`, this.label = k(11131, null, e);
    }
  },
  mMt = class {
    constructor(e, t, n) {
      this.results = e, this.test = t, this.taskIndex = n, this.type = "test", this.context = {
        $mid: G0.TestItemContext,
        tests: [cSe.serialize(this.test)]
      }, this.id = `${this.results.id}/${this.test.item.extId}`;
    }
    get onDidChange() {
      return this.results instanceof H4 ? It.filter(this.results.onChange, e => e.item.item.extId === this.test.item.extId && e.reason !== 2) : It.None;
    }
    get state() {
      return this.test.tasks[this.taskIndex].state;
    }
    get label() {
      return this.test.item.label;
    }
    get labelWithIcons() {
      return bS(this.label);
    }
    get icon() {
      return tje.get(this.state);
    }
    get outputSubject() {
      return new jQ(this.results, this.taskIndex, this.test);
    }
  },
  $Xn = class {
    constructor(e, t, n) {
      this.results = e, this.task = t, this.index = n, this.changeEmitter = new be(), this.onDidChange = this.changeEmitter.event, this.type = "task", this.itemsCache = new ERm(), this.id = `${e.id}/${n}`, this.task = e.tasks[n], this.context = {
        resultId: e.id,
        taskId: this.task.id
      }, this.label = this.task.name;
    }
    get icon() {
      return this.results.tasks[this.index].running ? tje.get(2) : void 0;
    }
  },
  Win = class {
    constructor(e, t, n, i) {
      this.result = e, this.test = t, this.taskIndex = n, this.messageIndex = i, this.type = "message";
      const r = this.message = t.tasks[n].messages[i];
      this.location = r.location, this.contextValue = r.type === 0 ? r.contextValue : void 0, this.uri = fxe({
        type: 2,
        messageIndex: i,
        resultId: e.id,
        taskIndex: n,
        testExtId: t.item.extId
      }), this.id = this.uri.toString();
      const s = XEr(r.message),
        o = vyi(s.trimEnd(), `
`);
      this.label = Fck(s), o > 0 && (this.description = o > 1 ? k(11132, null, o) : k(11133, null));
    }
    get onDidChange() {
      return this.result instanceof H4 ? It.filter(this.result.onChange, e => e.item.item.extId === this.test.item.extId && e.reason !== 2) : It.None;
    }
    get context() {
      return mRm(this.test, this.message);
    }
    get outputSubject() {
      return new jQ(this.result, this.taskIndex, this.test);
    }
  },
  O0a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.contextMenuService = i, this.disposed = !1, this.requestReveal = this._register(new be()), this.onDidRequestReview = this.requestReveal.event, this.treeActions = s.createInstance(F0a, n.showRevealLocationOnMessages, this.requestReveal);
      const u = {
        getId(A) {
          return A.id;
        }
      };
      this.tree = this._register(s.createInstance(S9t, "Test Output Peek", e, {
        getHeight: () => 22,
        getTemplateId: () => Gin.ID
      }, [s.createInstance(Gin, this.treeActions)], {
        compressionEnabled: !0,
        hideTwistiesOfChildlessElements: !0,
        identityProvider: u,
        alwaysConsumeMouseWheel: !1,
        sorter: {
          compare(A, M) {
            return A instanceof mMt && M instanceof mMt ? pna(A.state, M.state) : 0;
          }
        },
        accessibilityProvider: {
          getAriaLabel(A) {
            return A.ariaLabel || A.label;
          },
          getWidgetAriaLabel() {
            return k(11134, null);
          }
        }
      }));
      const h = new ERm(),
        p = A => {
          const {
              results: M,
              index: D,
              itemsCache: L,
              task: O
            } = A,
            F = ba.filter(M.tests, B => B.tasks[D].state >= 2 || B.tasks[D].messages.length > 0);
          let H = ba.map(F, B => ({
            element: L.getOrCreate(B, () => new mMt(M, B, D)),
            incompressible: !0,
            children: g(M, B, D)
          }));
          return O.coverage.get() && (H = ba.concat(ba.single({
            element: new TRm(M, O, a),
            collapsible: !0,
            incompressible: !0
          }), H)), H;
        },
        g = (A, M, D) => M.tasks[D].messages.map((L, O) => L.type === 0 ? {
          element: h.getOrCreate(L, () => new Win(A, M, D, O)),
          incompressible: !1
        } : void 0).filter(Pl),
        f = A => A.tasks.map((M, D) => {
          const L = h.getOrCreate(M, () => new $Xn(A, M, D));
          return {
            element: L,
            incompressible: !1,
            collapsible: !0,
            children: p(L)
          };
        }),
        v = () => {
          let A = [];
          const M = [];
          for (const D of r.results) if (!A.length && D.tasks.length) A = f(D);else if (A) {
            const L = h.getOrCreate(D, () => new N0a(D));
            M.push({
              element: L,
              incompressible: !0,
              collapsible: !0,
              collapsed: this.tree.hasElement(L) ? this.tree.isCollapsed(L) : !0,
              children: f(D)
            });
          }
          return A.length ? (M.length && A.push({
            element: new Ock(M.length),
            incompressible: !0,
            collapsible: !0,
            collapsed: !0,
            children: M
          }), A) : M;
        },
        b = new Set(),
        y = this._register(new sc(() => {
          for (const A of b) this.tree.hasElement(A) && this.tree.setChildren(A, p(A), {
            diffIdentityProvider: u
          });
          b.clear();
        }, 300)),
        w = A => {
          b.add(A), y.isScheduled() || y.schedule();
        },
        E = A => {
          const M = new We();
          M.add(A.onNewTask(D => {
            this.tree.setChildren(null, v(), {
              diffIdentityProvider: u
            }), A.tasks.length === 1 && this.requestReveal.fire(new GQ(A, 0));
            const L = A.tasks[D];
            M.add(Kc(O => {
              L.coverage.read(O), w(h.get(L));
            }));
          })), M.add(A.onEndTask(D => {
            h.get(A.tasks[D])?.changeEmitter.fire();
          })), M.add(A.onChange(D => {
            for (const [L, O] of A.tasks.entries()) {
              const F = h.get(O);
              if (!this.tree.hasElement(F)) continue;
              const H = F.itemsCache.get(D.item);
              if (H && this.tree.hasElement(H)) {
                D.reason === 2 && D.message.type === 0 && this.tree.setChildren(H, g(A, D.item, L), {
                  diffIdentityProvider: u
                });
                return;
              }
              w(F);
            }
          })), M.add(A.onComplete(() => {
            h.get(A)?.changeEmitter.fire(), M.dispose();
          }));
        };
      this._register(r.onResultsChanged(A => {
        this.disposed || ("completed" in A ? h.get(A.completed)?.changeEmitter.fire() : "started" in A ? E(A.started) : this.tree.setChildren(null, v(), {
          diffIdentityProvider: u
        }));
      }));
      const x = (A, M) => {
        this.tree.setFocus([A]), this.tree.setSelection([A]), M || this.tree.domFocus();
      };
      this._register(t(async ({
        subject: A,
        preserveFocus: M = !1
      }) => {
        if (A instanceof GQ) {
          const O = this.tree.getNode(null).children.find(F => F.element instanceof $Xn ? F.element.results.id === A.result.id && F.element.index === A.taskIndex : F.element instanceof N0a ? F.element.id === A.result.id : !1);
          O && x(O.element, M);
          return;
        }
        const D = A instanceof jQ ? h.get(A.task)?.itemsCache.get(A.test) : h.get(A.message);
        if (!D || !this.tree.hasElement(D)) return;
        const L = [];
        for (let O = this.tree.getParentElement(D); O; O = this.tree.getParentElement(O)) L.unshift(O);
        for (const O of L) this.tree.expand(O);
        this.tree.getRelativeTop(D) === null && this.tree.reveal(D, .5), x(D, M);
      })), this._register(this.tree.onDidOpen(async A => {
        if (A.element instanceof Win) this.requestReveal.fire(new t3(A.element.result, A.element.test, A.element.taskIndex, A.element.messageIndex));else if (A.element instanceof mMt) {
          const M = A.element,
            D = ZEr(A.element.test, (L, O, F, H) => new t3(M.results, M.test, H, F));
          this.requestReveal.fire(D || new jQ(M.results, 0, M.test));
        } else if (A.element instanceof TRm) {
          const M = A.element.task;
          if (A.element.isOpen) return a.closeCoverage();
          c.withProgress({
            location: n.locationForProgress
          }, () => a.openCoverage(M, !0));
        }
      })), this._register(this.tree.onDidChangeSelection(A => {
        for (const M of A.elements) if (M && "test" in M) {
          o.reveal.set(M.test.item.extId, void 0);
          break;
        }
      })), this._register(o.onDidSelectTestInExplorer(A => {
        if (!this.tree.getSelection().some(M => M && "test" in M && M.test.item.extId === A)) {
          for (const M of this.tree.getNode(null).children) if (M.element instanceof $Xn) {
            for (const D of M.children) if (D.element instanceof mMt && D.element.test.item.extId === A) {
              this.tree.setSelection([D.element]), this.tree.getRelativeTop(D.element) === null && this.tree.reveal(D.element, .5);
              break;
            }
          }
        }
      })), this._register(this.tree.onContextMenu(A => this.onContextMenu(A))), this.tree.setChildren(null, v());
      for (const A of r.results) !A.completedAt && A instanceof H4 && E(A);
    }
    layout(e, t) {
      this.tree.layout(e, t);
    }
    onContextMenu(e) {
      if (!e.element) return;
      const t = this.treeActions.provideActionBar(e.element);
      this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => t.secondary.length ? [...t.primary, new Jc(), ...t.secondary] : t.primary,
        getActionsContext: () => e.element?.context
      });
    }
    dispose() {
      super.dispose(), this.disposed = !0;
    }
  };
O0a = re([C(3, Jo), C(4, XF), C(5, wt), C(6, Tct), C(7, eke), C(8, Om), C(9, jh)], O0a);