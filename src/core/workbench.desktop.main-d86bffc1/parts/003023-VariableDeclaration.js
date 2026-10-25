var j2m = {
    allowBreakpoint: !1,
    isBreakpointSet: !1,
    isBreakpointEnabled: !1,
    instructionReference: "",
    instructionOffset: 0,
    instructionReferenceOffset: 0,
    address: 0n,
    instruction: {
      address: "-1",
      instruction: k(5869, null)
    }
  },
  nke = class extends jx {
    constructor(e, t, n, i, r, s) {
      super(nWp, e, t, n), this._configurationService = i, this._instantiationService = r, this._debugService = s, this._instructionBpList = [], this._enableSourceCodeRender = !0, this._loadingLock = !1, this._referenceToMemoryAddress = new Map(), this._disassembledInstructions = void 0, this._onDidChangeStackFrame = this._register(new be({
        leakWarningThreshold: 1e3
      })), this._previousDebuggingState = s.state, this._register(i.onDidChangeConfiguration(o => {
        if (o.affectsConfiguration("debug")) {
          const a = this._configurationService.getValue("debug").disassemblyView.showSourceCode;
          this._enableSourceCodeRender !== a ? this._enableSourceCodeRender = a : this._disassembledInstructions?.rerender();
        }
      }));
    }
    get fontInfo() {
      return this._fontInfo || (this._fontInfo = this.createFontInfo(), this._register(this._configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration("editor") && (this._fontInfo = this.createFontInfo());
      }))), this._fontInfo;
    }
    createFontInfo() {
      return Tue.createFromRawSettings(this._configurationService.getValue("editor"), M5.getInstance(this.window).value);
    }
    get currentInstructionAddresses() {
      return this._debugService.getModel().getSessions(!1).map(e => e.getAllThreads()).reduce((e, t) => e.concat(t), []).map(e => e.getTopStackFrame()).map(e => e?.instructionPointerReference).map(e => e ? this.getReferenceAddress(e) : void 0);
    }
    get focusedCurrentInstructionReference() {
      return this._debugService.getViewModel().focusedStackFrame?.thread.getTopStackFrame()?.instructionPointerReference;
    }
    get focusedCurrentInstructionAddress() {
      const e = this.focusedCurrentInstructionReference;
      return e ? this.getReferenceAddress(e) : void 0;
    }
    get focusedInstructionReference() {
      return this._debugService.getViewModel().focusedStackFrame?.instructionPointerReference;
    }
    get focusedInstructionAddress() {
      const e = this.focusedInstructionReference;
      return e ? this.getReferenceAddress(e) : void 0;
    }
    get isSourceCodeRender() {
      return this._enableSourceCodeRender;
    }
    get debugSession() {
      return this._debugService.getViewModel().focusedSession;
    }
    get onDidChangeStackFrame() {
      return this._onDidChangeStackFrame.event;
    }
    get focusedAddressAndOffset() {
      const e = this._disassembledInstructions?.getFocusedElements()[0];
      if (!e) return;
      const t = e.instructionReference,
        n = Number(e.address - this.getReferenceAddress(t));
      return {
        reference: t,
        offset: n,
        address: e.address
      };
    }
    createEditor(e) {
      this._enableSourceCodeRender = this._configurationService.getValue("debug").disassemblyView.showSourceCode;
      const t = this.fontInfo.lineHeight,
        n = this,
        i = new class {
          constructor() {
            this.headerRowHeight = 0;
          }
          getHeight(s) {
            return n.isSourceCodeRender && s.showSourceLocation && s.instruction.location?.path && s.instruction.line ? s.instruction.endLine ? t * (s.instruction.endLine - s.instruction.line + 2) : t * 2 : t;
          }
        }(),
        r = this._register(this._instantiationService.createInstance(ike, this));
      this._disassembledInstructions = this._register(this._instantiationService.createInstance(C6e, "DisassemblyView", e, i, [{
        label: "",
        tooltip: "",
        weight: 0,
        minimumWidth: this.fontInfo.lineHeight,
        maximumWidth: this.fontInfo.lineHeight,
        templateId: zrn.TEMPLATE_ID,
        project(s) {
          return s;
        }
      }, {
        label: k(5870, null),
        tooltip: "",
        weight: .3,
        templateId: ike.TEMPLATE_ID,
        project(s) {
          return s;
        }
      }], [this._instantiationService.createInstance(zrn, this), r], {
        identityProvider: {
          getId: s => s.instruction.address
        },
        horizontalScrolling: !1,
        overrideStyles: {
          listBackground: Fh
        },
        multipleSelectionSupport: !1,
        setRowLineHeight: !1,
        openOnSingleClick: !1,
        accessibilityProvider: new Gwk(),
        mouseSupport: !1
      })), this._disassembledInstructions.domNode.classList.add("disassembly-view"), this.focusedInstructionReference && this.reloadDisassembly(this.focusedInstructionReference, 0), this._register(this._disassembledInstructions.onDidScroll(s => {
        if (!this._loadingLock) if (s.oldScrollTop > s.scrollTop && s.scrollTop < s.height) {
          this._loadingLock = !0;
          const o = Math.floor(s.scrollTop / this.fontInfo.lineHeight);
          this.scrollUp_LoadDisassembledInstructions(nke.NUM_INSTRUCTIONS_TO_LOAD).then(a => {
            a > 0 && this._disassembledInstructions.reveal(o + a, 0), this._loadingLock = !1;
          });
        } else s.oldScrollTop < s.scrollTop && s.scrollTop + s.height > s.scrollHeight - s.height && (this._loadingLock = !0, this.scrollDown_LoadDisassembledInstructions(nke.NUM_INSTRUCTIONS_TO_LOAD).then(() => {
          this._loadingLock = !1;
        }));
      })), this._register(this._debugService.getViewModel().onDidFocusStackFrame(({
        stackFrame: s
      }) => {
        this._disassembledInstructions && s?.instructionPointerReference && this.goToInstructionAndOffset(s.instructionPointerReference, 0), this._onDidChangeStackFrame.fire();
      })), this._register(this._debugService.getModel().onDidChangeBreakpoints(s => {
        if (s && this._disassembledInstructions) {
          let o = !1;
          s.added?.forEach(a => {
            if (a instanceof Lne) {
              const c = this.getIndexFromReferenceAndOffset(a.instructionReference, a.offset);
              c >= 0 && (this._disassembledInstructions.row(c).isBreakpointSet = !0, this._disassembledInstructions.row(c).isBreakpointEnabled = a.enabled, o = !0);
            }
          }), s.removed?.forEach(a => {
            if (a instanceof Lne) {
              const c = this.getIndexFromReferenceAndOffset(a.instructionReference, a.offset);
              c >= 0 && (this._disassembledInstructions.row(c).isBreakpointSet = !1, o = !0);
            }
          }), s.changed?.forEach(a => {
            if (a instanceof Lne) {
              const c = this.getIndexFromReferenceAndOffset(a.instructionReference, a.offset);
              c >= 0 && this._disassembledInstructions.row(c).isBreakpointEnabled !== a.enabled && (this._disassembledInstructions.row(c).isBreakpointEnabled = a.enabled, o = !0);
            }
          }), this._instructionBpList = this._debugService.getModel().getInstructionBreakpoints();
          for (const a of this._instructionBpList) this.primeMemoryReference(a.instructionReference);
          o && this._onDidChangeStackFrame.fire();
        }
      })), this._register(this._debugService.onDidChangeState(s => {
        (s === 3 || s === 2) && this._previousDebuggingState !== 3 && this._previousDebuggingState !== 2 && (this.clear(), this._enableSourceCodeRender = this._configurationService.getValue("debug").disassemblyView.showSourceCode), this._previousDebuggingState = s, this._onDidChangeStackFrame.fire();
      }));
    }
    layout(e) {
      this._disassembledInstructions?.layout(e.height);
    }
    async goToInstructionAndOffset(e, t, n) {
      let i = this._referenceToMemoryAddress.get(e);
      i === void 0 && (await this.loadDisassembledInstructions(e, 0, -nke.NUM_INSTRUCTIONS_TO_LOAD, nke.NUM_INSTRUCTIONS_TO_LOAD * 2), i = this._referenceToMemoryAddress.get(e)), i && this.goToAddress(i + BigInt(t), n);
    }
    getReferenceAddress(e) {
      return this._referenceToMemoryAddress.get(e);
    }
    goToAddress(e, t) {
      if (!this._disassembledInstructions || !e) return !1;
      const n = this.getIndexFromAddress(e);
      return n >= 0 ? (this._disassembledInstructions.reveal(n), t && (this._disassembledInstructions.domFocus(), this._disassembledInstructions.setFocus([n])), !0) : !1;
    }
    async scrollUp_LoadDisassembledInstructions(e) {
      const t = this._disassembledInstructions?.row(0);
      return t ? this.loadDisassembledInstructions(t.instructionReference, t.instructionReferenceOffset, t.instructionOffset - e, e) : 0;
    }
    async scrollDown_LoadDisassembledInstructions(e) {
      const t = this._disassembledInstructions?.row(this._disassembledInstructions?.length - 1);
      return t ? this.loadDisassembledInstructions(t.instructionReference, t.instructionReferenceOffset, t.instructionOffset + 1, e) : 0;
    }
    async primeMemoryReference(e) {
      if (this._referenceToMemoryAddress.has(e)) return !0;
      const t = await this.debugSession?.disassemble(e, 0, 0, 1);
      if (t && t.length > 0) try {
        return this._referenceToMemoryAddress.set(e, BigInt(t[0].address)), !0;
      } catch {
        return !1;
      }
      return !1;
    }
    async loadDisassembledInstructions(e, t, n, i) {
      const r = this.debugSession,
        s = await r?.disassemble(e, t, n, i);
      if (!this._referenceToMemoryAddress.has(e) && n !== 0 && (await this.loadDisassembledInstructions(e, 0, 0, nke.NUM_INSTRUCTIONS_TO_LOAD)), r && s && this._disassembledInstructions) {
        const o = [];
        let a, c;
        for (let A = 0; A < s.length; A++) {
          const M = s[A],
            D = n + A;
          if (M.location && (a = M.location, c = void 0), M.line) {
            const F = {
              startLineNumber: M.line,
              startColumn: M.column ?? 0,
              endLineNumber: M.endLine ?? M.line,
              endColumn: M.endColumn ?? 0
            };
            _t.equalsRange(F, c ?? null) || (c = F, M.location = a);
          }
          let L;
          try {
            L = BigInt(M.address);
          } catch {
            console.error(`Could not parse disassembly address ${M.address} (in ${JSON.stringify(M)})`);
            continue;
          }
          const O = {
            allowBreakpoint: !0,
            isBreakpointSet: !1,
            isBreakpointEnabled: !1,
            instructionReference: e,
            instructionReferenceOffset: t,
            instructionOffset: D,
            instruction: M,
            address: L
          };
          o.push(O), t === 0 && D === 0 && this._referenceToMemoryAddress.set(e, L);
        }
        if (o.length === 0) return 0;
        const l = this._referenceToMemoryAddress.get(e),
          u = this._instructionBpList.map(A => {
            const M = this._referenceToMemoryAddress.get(A.instructionReference);
            if (M) return {
              enabled: A.enabled,
              address: M + BigInt(A.offset || 0)
            };
          });
        if (l !== void 0) for (const A of o) {
          const M = u.find(D => D?.address === A.address);
          M && (A.isBreakpointSet = !0, A.isBreakpointEnabled = M.enabled);
        }
        const h = this._disassembledInstructions;
        h.length === 1 && this._disassembledInstructions.row(0) === j2m && h.splice(0, 1);
        const p = o[0].address,
          g = o[o.length - 1].address,
          f = Pvn(h.length, A => Number(h.row(A).address - p)),
          v = f < 0 ? ~f : f,
          b = Pvn(h.length, A => Number(h.row(A).address - g)),
          w = (b < 0 ? ~b : b + 1) - v;
        let E;
        for (let A = v - 1; A >= 0; A--) {
          const {
            instruction: M
          } = h.row(A);
          if (M.location && M.line !== void 0) {
            E = M;
            break;
          }
        }
        const x = A => A.line !== void 0 && A.location !== void 0 && (!E || !Fxy(A.location, E.location) || A.line !== E.line);
        for (const A of o) x(A.instruction) && (A.showSourceLocation = !0, E = A.instruction);
        return h.splice(v, w, o), o.length - w;
      }
      return 0;
    }
    getIndexFromReferenceAndOffset(e, t) {
      const n = this._referenceToMemoryAddress.get(e);
      return n === void 0 ? -1 : this.getIndexFromAddress(n + BigInt(t));
    }
    getIndexFromAddress(e) {
      const t = this._disassembledInstructions;
      return t && t.length > 0 ? Pvn(t.length, n => {
        const i = t.row(n);
        return Number(i.address - e);
      }) : -1;
    }
    reloadDisassembly(e, t) {
      this._disassembledInstructions && (this._loadingLock = !0, this.clear(), this._instructionBpList = this._debugService.getModel().getInstructionBreakpoints(), this.loadDisassembledInstructions(e, t, -nke.NUM_INSTRUCTIONS_TO_LOAD * 4, nke.NUM_INSTRUCTIONS_TO_LOAD * 8).then(() => {
        if (this._disassembledInstructions.length > 0) {
          const n = Math.floor(this._disassembledInstructions.length / 2);
          this._disassembledInstructions.reveal(n, .5), this._disassembledInstructions.domFocus(), this._disassembledInstructions.setFocus([n]);
        }
        this._loadingLock = !1;
      }));
    }
    clear() {
      this._referenceToMemoryAddress.clear(), this._disassembledInstructions?.splice(0, this._disassembledInstructions.length, [j2m]);
    }
  };
nke.NUM_INSTRUCTIONS_TO_LOAD = 50, nke = re([C(1, Gr), C(2, _n), C(3, qt), C(4, wt), C(5, nu)], nke);
var zrn = class {
  constructor(e, t) {
    this._disassemblyView = e, this._debugService = t, this.templateId = zrn.TEMPLATE_ID, this._breakpointIcon = "codicon-" + HGe.regular.id, this._breakpointDisabledIcon = "codicon-" + HGe.disabled.id, this._breakpointHintIcon = "codicon-" + USa.id, this._debugStackframe = "codicon-" + CTr.id, this._debugStackframeFocused = "codicon-" + TTr.id;
  }
  renderTemplate(e) {
    e.style.alignSelf = "flex-end";
    const t = Ze(e, ze(".codicon"));
    t.style.display = "flex", t.style.alignItems = "center", t.style.justifyContent = "center", t.style.height = this._disassemblyView.fontInfo.lineHeight + "px";
    const n = {
        element: void 0
      },
      i = [this._disassemblyView.onDidChangeStackFrame(() => this.rerenderDebugStackframe(t, n.element)), Xp(e, "mouseover", () => {
        n.element?.allowBreakpoint && t.classList.add(this._breakpointHintIcon);
      }), Xp(e, "mouseout", () => {
        n.element?.allowBreakpoint && t.classList.remove(this._breakpointHintIcon);
      }), Xp(e, "click", () => {
        if (n.element?.allowBreakpoint) {
          t.classList.add(this._breakpointHintIcon);
          const r = n.element.instructionReference,
            s = Number(n.element.address - this._disassemblyView.getReferenceAddress(r));
          n.element.isBreakpointSet ? this._debugService.removeInstructionBreakpoints(r, s) : n.element.allowBreakpoint && !n.element.isBreakpointSet && this._debugService.addInstructionBreakpoint({
            instructionReference: r,
            offset: s,
            address: n.element.address,
            canPersist: !1
          });
        }
      })];
    return {
      currentElement: n,
      icon: t,
      disposables: i
    };
  }
  renderElement(e, t, n, i) {
    n.currentElement.element = e, this.rerenderDebugStackframe(n.icon, e);
  }
  disposeTemplate(e) {
    Oo(e.disposables), e.disposables = [];
  }
  rerenderDebugStackframe(e, t) {
    t?.address === this._disassemblyView.focusedCurrentInstructionAddress ? e.classList.add(this._debugStackframe) : t?.address === this._disassemblyView.focusedInstructionAddress ? e.classList.add(this._debugStackframeFocused) : (e.classList.remove(this._debugStackframe), e.classList.remove(this._debugStackframeFocused)), e.classList.remove(this._breakpointHintIcon), t?.isBreakpointSet ? t.isBreakpointEnabled ? (e.classList.add(this._breakpointIcon), e.classList.remove(this._breakpointDisabledIcon)) : (e.classList.remove(this._breakpointIcon), e.classList.add(this._breakpointDisabledIcon)) : (e.classList.remove(this._breakpointIcon), e.classList.remove(this._breakpointDisabledIcon));
  }
};
zrn.TEMPLATE_ID = "breakpoint", zrn = re([C(1, nu)], zrn);
var ike = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._disassemblyView = e, this.editorService = n, this.textModelService = i, this.uriService = r, this.logService = s, this.templateId = ike.TEMPLATE_ID, this._topStackFrameColor = t.getColorTheme().getColor(wEr), this._focusedStackFrameColor = t.getColorTheme().getColor(CEr), this._register(t.onDidColorThemeChange(o => {
      this._topStackFrameColor = o.getColor(wEr), this._focusedStackFrameColor = o.getColor(CEr);
    }));
  }
  renderTemplate(e) {
    const t = Ze(e, ze(".sourcecode")),
      n = Ze(e, ze(".instruction"));
    this.applyFontInfo(t), this.applyFontInfo(n);
    const i = {
        element: void 0
      },
      r = [],
      s = [this._disassemblyView.onDidChangeStackFrame(() => this.rerenderBackground(n, t, i.element)), Xp(t, "dblclick", () => this.openSourceCode(i.element?.instruction))];
    return {
      currentElement: i,
      instruction: n,
      sourcecode: t,
      cellDisposable: r,
      disposables: s
    };
  }
  renderElement(e, t, n, i) {
    this.renderElementInner(e, t, n, i);
  }
  async renderElementInner(e, t, n, i) {
    n.currentElement.element = e;
    const r = e.instruction;
    n.sourcecode.innerText = "";
    const s = new Jfe(1e3);
    if (this._disassemblyView.isSourceCodeRender && e.showSourceLocation && r.location?.path && r.line !== void 0) {
      const a = this.getUriFromSource(r);
      if (a) {
        let c;
        const l = new Jfe(1e4),
          u = await this.textModelService.createModelReference(a);
        if (n.currentElement.element !== e) {
          u.dispose();
          return;
        }
        if (c = u.object.textEditorModel, n.cellDisposable.push(u), c && n.currentElement.element === e) {
          let h = r.line;
          for (; h && h >= 1 && h <= c.getLineCount();) {
            const p = c.getLineContent(h);
            if (l.appendString(`  ${h}: `), l.appendString(p + `
`), r.endLine && h < r.endLine) {
              h++;
              continue;
            }
            break;
          }
          n.sourcecode.innerText = l.build();
        }
      }
    }
    let o = 10;
    if (r.address !== "-1") {
      s.appendString(r.address), r.address.length < ike.INSTRUCTION_ADDR_MIN_LENGTH && (o = ike.INSTRUCTION_ADDR_MIN_LENGTH - r.address.length);
      for (let a = 0; a < o; a++) s.appendString(" ");
    }
    if (r.instructionBytes) {
      s.appendString(r.instructionBytes), o = 10, r.instructionBytes.length < ike.INSTRUCTION_BYTES_MIN_LENGTH && (o = ike.INSTRUCTION_BYTES_MIN_LENGTH - r.instructionBytes.length);
      for (let a = 0; a < o; a++) s.appendString(" ");
    }
    s.appendString(r.instruction), n.instruction.innerText = s.build(), this.rerenderBackground(n.instruction, n.sourcecode, e);
  }
  disposeElement(e, t, n, i) {
    Oo(n.cellDisposable), n.cellDisposable = [];
  }
  disposeTemplate(e) {
    Oo(e.disposables), e.disposables = [];
  }
  rerenderBackground(e, t, n) {
    n && this._disassemblyView.currentInstructionAddresses.includes(n.address) ? e.style.background = this._topStackFrameColor?.toString() || "transparent" : n?.address === this._disassemblyView.focusedInstructionAddress ? e.style.background = this._focusedStackFrameColor?.toString() || "transparent" : e.style.background = "transparent";
  }
  openSourceCode(e) {
    if (e) {
      const t = this.getUriFromSource(e),
        n = e.endLine ? {
          startLineNumber: e.line,
          endLineNumber: e.endLine,
          startColumn: e.column || 1,
          endColumn: e.endColumn || Sy.MAX_SAFE_SMALL_INTEGER
        } : {
          startLineNumber: e.line,
          endLineNumber: e.line,
          startColumn: e.column || 1,
          endColumn: e.endColumn || Sy.MAX_SAFE_SMALL_INTEGER
        };
      this.editorService.openEditor({
        resource: t,
        description: k(5871, null),
        options: {
          preserveFocus: !1,
          selection: n,
          revealIfOpened: !0,
          selectionRevealType: 1,
          pinned: !1
        }
      });
    }
  }
  getUriFromSource(e) {
    const t = e.location.path;
    return t && xGn(t) ? this.uriService.asCanonicalUri(Ae.parse(t)) : t && nN(t) ? this.uriService.asCanonicalUri(Ae.file(t)) : Ita(e.location, e.location.path, this._disassemblyView.debugSession.getId(), this.uriService, this.logService);
  }
  applyFontInfo(e) {
    v2(e, this._disassemblyView.fontInfo), e.style.whiteSpace = "pre";
  }
};
ike.TEMPLATE_ID = "instruction", ike.INSTRUCTION_ADDR_MIN_LENGTH = 25, ike.INSTRUCTION_BYTES_MIN_LENGTH = 30, ike = re([C(1, Gr), C(2, hn), C(3, wc), C(4, xa), C(5, Gn)], ike);
var Gwk = class {
    getWidgetAriaLabel() {
      return k(5872, null);
    }
    getAriaLabel(e) {
      let t = "";
      const n = e.instruction;
      return n.address !== "-1" && (t += `${k(5873, null)}: ${n.address}`), n.instructionBytes && (t += `, ${k(5874, null)}: ${n.instructionBytes}`), t += `, ${k(5875, null)}: ${n.instruction}`, t;
    }
  },
  fxa = class extends Ee {
    constructor(e, t, n) {
      super(), this._onDidChangeModelLanguage = this._register(new on()), n.bufferChangeEvents(() => {
        this._languageSupportsDisassembleRequest = SWp.bindTo(n);
      });
      const i = () => {
        this._onDidChangeModelLanguage.clear();
        const r = e.activeTextEditorControl;
        if (Wp(r)) {
          const s = r.getModel()?.getLanguageId();
          this._languageSupportsDisassembleRequest?.set(!!s && t.getAdapterManager().someDebuggerInterestedInLanguage(s)), this._onDidChangeModelLanguage.value = r.onDidChangeModelLanguage(o => {
            this._languageSupportsDisassembleRequest?.set(t.getAdapterManager().someDebuggerInterestedInLanguage(o.newLanguage));
          });
        } else this._languageSupportsDisassembleRequest?.set(!1);
      };
      i(), this._register(e.onDidActiveEditorChange(i));
    }
  };
fxa = re([C(0, hn), C(1, nu), C(2, Tn)], fxa), $i(), Op();
var jwk = class extends vt {
    constructor() {
      super({
        id: "editor.debug.action.toggleBreakpoint",
        title: {
          ...De(5687, "Debug: Toggle Breakpoint"),
          mnemonicTitle: k(5676, null)
        },
        f1: !0,
        precondition: PS,
        keybinding: {
          when: he.or(mn.editorTextFocus, Nxt),
          primary: ve.F9,
          weight: 100
        },
        menu: {
          id: Le.MenubarDebugMenu,
          when: PS,
          group: "4_new_breakpoint",
          order: 1
        }
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(nu),
        i = t.activeEditorPane;
      if (i instanceof nke) {
        const o = i.focusedAddressAndOffset;
        if (o) {
          const c = n.getModel().getInstructionBreakpoints().find(l => l.address === o.address);
          c ? n.removeInstructionBreakpoints(c.instructionReference, c.offset) : n.addInstructionBreakpoint({
            instructionReference: o.reference,
            offset: o.offset,
            address: o.address,
            canPersist: !1
          });
        }
        return;
      }
      const r = e.get(ic),
        s = r.getFocusedCodeEditor() || r.getActiveCodeEditor();
      if (s?.hasModel()) {
        const o = s.getModel().uri,
          a = n.canSetBreakpointsIn(s.getModel()),
          c = [...new Set(s.getSelections().map(l => l.getPosition().lineNumber))];
        await Promise.all(c.map(async l => {
          const u = n.getModel().getBreakpoints({
            lineNumber: l,
            uri: o
          });
          u.length ? await Promise.all(u.map(h => n.removeBreakpoints(h.getId()))) : a && (await n.addBreakpoints(o, [{
            lineNumber: l
          }]));
        }));
      }
    }
  },
  Vwk = class extends Ka {
    constructor() {
      super({
        id: "editor.debug.action.conditionalBreakpoint",
        label: De(5688, "Debug: Add Conditional Breakpoint..."),
        precondition: PS,
        menuOpts: {
          menuId: Le.MenubarNewBreakpointMenu,
          title: k(5677, null),
          group: "1_breakpoints",
          order: 1,
          when: PS
        }
      });
    }
    async run(e, t) {
      const n = e.get(nu),
        i = t.getPosition();
      i && t.hasModel() && n.canSetBreakpointsIn(t.getModel()) && t.getContribution(Not)?.showBreakpointWidget(i.lineNumber, void 0, 0);
    }
  },
  qwk = class extends Ka {
    constructor() {
      super({
        id: "editor.debug.action.addLogPoint",
        label: De(5689, "Debug: Add Logpoint..."),
        precondition: PS,
        menuOpts: [{
          menuId: Le.MenubarNewBreakpointMenu,
          title: k(5678, null),
          group: "1_breakpoints",
          order: 4,
          when: PS
        }]
      });
    }
    async run(e, t) {
      const n = e.get(nu),
        i = t.getPosition();
      i && t.hasModel() && n.canSetBreakpointsIn(t.getModel()) && t.getContribution(Not)?.showBreakpointWidget(i.lineNumber, i.column, 2);
    }
  },
  zwk = class extends Ka {
    constructor() {
      super({
        id: "editor.debug.action.triggerByBreakpoint",
        label: k(5679, null),
        precondition: PS,
        alias: "Debug: Triggered Breakpoint...",
        menuOpts: [{
          menuId: Le.MenubarNewBreakpointMenu,
          title: k(5680, null),
          group: "1_breakpoints",
          order: 4,
          when: PS
        }]
      });
    }
    async run(e, t) {
      const n = e.get(nu),
        i = t.getPosition();
      i && t.hasModel() && n.canSetBreakpointsIn(t.getModel()) && t.getContribution(Not)?.showBreakpointWidget(i.lineNumber, i.column, 3);
    }
  },
  Kwk = class extends Ka {
    constructor() {
      super({
        id: "editor.debug.action.editBreakpoint",
        label: k(5681, null),
        alias: "Debug: Edit Existing Breakpoint",
        precondition: PS,
        menuOpts: {
          menuId: Le.MenubarNewBreakpointMenu,
          title: k(5682, null),
          group: "1_breakpoints",
          order: 1,
          when: PS
        }
      });
    }
    async run(e, t) {
      const n = e.get(nu),
        i = t.getPosition(),
        r = n.getModel();
      if (!(t.hasModel() && i)) return;
      const s = r.getBreakpoints({
        lineNumber: i.lineNumber
      });
      if (s.length === 0) return;
      const o = s.map(l => l.column ? Math.abs(l.column - i.column) : i.column),
        a = o.indexOf(Math.min(...o)),
        c = s[a];
      t.getContribution(Not)?.showBreakpointWidget(c.lineNumber, c.column);
    }
  },
  V2m = class png extends vt {
    constructor() {
      super({
        id: png.ID,
        title: {
          ...De(5690, "Open Disassembly View"),
          mnemonicTitle: k(5683, null)
        },
        precondition: kWp,
        menu: [{
          id: Le.EditorContext,
          group: "debug",
          order: 5,
          when: he.and(DS, wrt.toNegated(), O_.isEqualTo("stopped"), mn.editorTextFocus, Xbr, SWp)
        }, {
          id: Le.DebugCallStackContext,
          group: "z_commands",
          order: 50,
          when: he.and(DS, O_.isEqualTo("stopped"), $4.isEqualTo("stackFrame"), Xbr)
        }, {
          id: Le.CommandPalette,
          when: he.and(DS, O_.isEqualTo("stopped"), Xbr)
        }]
      });
    }
    run(t) {
      t.get(hn).openEditor(Fxt.instance, {
        pinned: !0,
        revealIfOpened: !0
      });
    }
  };
V2m.ID = "debug.action.openDisassemblyView";
var Ywk = V2m,
  vxa = class a7a extends vt {
    constructor() {
      super({
        id: a7a.ID,
        title: {
          ...De(5691, "Toggle Source Code in Disassembly View"),
          mnemonicTitle: k(5684, null)
        },
        metadata: {
          description: De(5692, "Shows or hides source code in disassembly")
        },
        f1: !0
      });
    }
    run(t, n, ...i) {
      const r = t.get(qt);
      if (r) {
        const s = r.getValue("debug").disassemblyView.showSourceCode;
        r.updateValue(a7a.configID, !s);
      }
    }
  };
vxa.ID = "debug.action.toggleDisassemblyViewSourceCode", vxa.configID = "debug.disassemblyView.showSourceCode";
var Xwk = vxa,
  _xa = class c7a extends Ka {
    constructor() {
      super({
        id: c7a.ID,
        label: c7a.LABEL.value,
        alias: "Debug: Run to Cursor",
        precondition: he.and(PS, wrt.toNegated(), he.or(mn.editorTextFocus, Nxt)),
        contextMenuOpts: {
          group: "debug",
          order: 2,
          when: DS
        }
      });
    }
    async run(t, n) {
      const i = n.getPosition();
      if (!(n.hasModel() && i)) return;
      const r = n.getModel().uri,
        s = t.get(nu),
        o = s.getViewModel(),
        a = t.get(xa);
      let c;
      const l = o.focusedStackFrame;
      l && a.extUri.isEqual(l.source.uri, r) && l.range.startLineNumber === i.lineNumber && (c = i.column), await s.runTo(r, i.lineNumber, c);
    }
  };
_xa.ID = "editor.debug.action.runToCursor", _xa.LABEL = De(5693, "Run to Cursor");
var bxa = _xa,
  yxa = class l7a extends Ka {
    constructor() {
      super({
        id: l7a.ID,
        label: l7a.LABEL.value,
        alias: "Debug: Evaluate in Console",
        precondition: he.and(DS, mn.editorTextFocus),
        contextMenuOpts: {
          group: "debug",
          order: 0
        }
      });
    }
    async run(t, n) {
      const i = t.get(nu),
        r = t.get(Oc),
        o = i.getViewModel().focusedSession;
      if (!n.hasModel() || !o) return;
      const a = n.getSelection();
      let c;
      a.isEmpty() ? c = n.getModel().getLineContent(a.selectionStartLineNumber).trim() : c = n.getModel().getValueInRange(a), (await r.openView(zR, !1))?.sendReplInput(c);
    }
  };
yxa.ID = "editor.debug.action.selectionToRepl", yxa.LABEL = De(5694, "Evaluate in Debug Console");
var Sxa = yxa,
  kxa = class u7a extends Ka {
    constructor() {
      super({
        id: u7a.ID,
        label: u7a.LABEL.value,
        alias: "Debug: Add to Watch",
        precondition: he.and(DS, mn.editorTextFocus),
        contextMenuOpts: {
          group: "debug",
          order: 1
        }
      });
    }
    async run(t, n) {
      const i = t.get(nu),
        r = t.get(Oc),
        s = t.get(sl);
      if (!n.hasModel()) return;
      let o;
      const a = n.getModel(),
        c = n.getSelection();
      if (!c.isEmpty()) o = a.getValueInRange(c);else {
        const l = n.getPosition(),
          u = await EWp(s, a, l);
        if (!u) return;
        o = u.matchingExpression;
      }
      o && (await r.openView(tme), i.addWatchExpression(o));
    }
  };
kxa.ID = "editor.debug.action.selectionToWatch", kxa.LABEL = De(5695, "Add to Watch");
var wxa = kxa,
  Zwk = class extends Ka {
    constructor() {
      super({
        id: "editor.debug.action.showDebugHover",
        label: De(5696, "Debug: Show Hover"),
        precondition: DS,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyI),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyI)
          },
          weight: 100
        }
      });
    }
    async run(e, t) {
      const n = t.getPosition();
      if (!(!n || !t.hasModel())) return t.getContribution(OJt)?.showHover(n, !0);
    }
  },
  q2m = k(5685, null),
  Cxa = class d7a extends Ka {
    constructor() {
      super({
        id: d7a.ID,
        label: d7a.LABEL,
        alias: "Debug: Step Into Target",
        precondition: he.and(qbr, DS, O_.isEqualTo("stopped"), mn.editorTextFocus),
        contextMenuOpts: {
          group: "debug",
          order: 1.5
        }
      });
    }
    async run(t, n) {
      const i = t.get(nu),
        r = t.get(Jo),
        s = t.get(xa),
        o = i.getViewModel().focusedSession,
        a = i.getViewModel().focusedStackFrame,
        c = n.getSelection(),
        l = c?.getPosition() || a && {
          lineNumber: a.range.startLineNumber,
          column: a.range.startColumn
        };
      if (!o || !a || !n.hasModel() || !s.extUri.isEqual(n.getModel().uri, a.source.uri)) {
        l && y2.get(n)?.showMessage(q2m, l);
        return;
      }
      const u = await o.stepInTargets(a.frameId);
      if (!u?.length) {
        y2.get(n)?.showMessage(q2m, l);
        return;
      }
      if (c) {
        const v = [];
        for (const w of u) w.line && v.push({
          start: new Yn(w.line, w.column || 1),
          end: w.endLine ? new Yn(w.endLine, w.endColumn || 1) : void 0,
          target: w
        });
        v.sort((w, E) => E.start.lineNumber - w.start.lineNumber || E.start.column - w.start.column);
        const b = c.getPosition(),
          y = v.find(w => w.end && b.isBefore(w.end) && w.start.isBeforeOrEqual(b)) || v.find(w => w.end === void 0 && w.start.isBeforeOrEqual(b));
        if (y) {
          o.stepIn(a.thread.threadId, y.target.id);
          return;
        }
      }
      n.revealLineInCenterIfOutsideViewport(a.range.startLineNumber);
      const h = n.getScrolledVisiblePosition(l),
        p = Nk(n.getDomNode()),
        g = p.left + h.left,
        f = p.top + h.top + h.height;
      r.showContextMenu({
        getAnchor: () => ({
          x: g,
          y: f
        }),
        getActions: () => u.map(v => new dr(`stepIntoTarget:${v.id}`, v.label, void 0, !0, () => o.stepIn(a.thread.threadId, v.id)))
      });
    }
  };
Cxa.ID = "editor.debug.action.stepIntoTargets", Cxa.LABEL = k(5686, null);
var Qwk = Cxa,
  z2m = class extends Ka {
    constructor(e, t) {
      super(t), this.isNext = e;
    }
    async run(e, t) {
      const n = e.get(nu),
        i = e.get(hn),
        r = e.get(xa);
      if (t.hasModel()) {
        const s = t.getModel().uri,
          o = t.getPosition().lineNumber,
          a = n.getModel().getBreakpoints({
            enabledOnly: !0
          });
        let c = this.isNext ? a.filter(l => r.extUri.isEqual(l.uri, s) && l.lineNumber > o).shift() : a.filter(l => r.extUri.isEqual(l.uri, s) && l.lineNumber < o).pop();
        if (c || (c = this.isNext ? a.filter(l => l.uri.toString() > s.toString()).shift() : a.filter(l => l.uri.toString() < s.toString()).pop()), !c && a.length && (c = this.isNext ? a[0] : a[a.length - 1]), c) return sEr(c, !1, !0, !1, n, i);
      }
    }
  },
  Jwk = class extends z2m {
    constructor() {
      super(!0, {
        id: "editor.debug.action.goToNextBreakpoint",
        label: De(5697, "Debug: Go to Next Breakpoint"),
        precondition: PS
      });
    }
  },
  eCk = class extends z2m {
    constructor() {
      super(!1, {
        id: "editor.debug.action.goToPreviousBreakpoint",
        label: De(5698, "Debug: Go to Previous Breakpoint"),
        precondition: PS
      });
    }
  },
  tCk = class extends Ka {
    constructor() {
      super({
        id: "editor.debug.action.closeExceptionWidget",
        label: De(5699, "Close Exception Widget"),
        precondition: _Wp,
        kbOpts: {
          primary: ve.Escape,
          weight: 100
        }
      });
    }
    async run(e, t) {
      t.getContribution(OJt)?.closeExceptionWidget();
    }
  };
Ye(Ywk), Ye(Xwk), Ye(jwk), vo(Vwk), vo(qwk), vo(zwk), vo(Kwk), vo(bxa), vo(Qwk), vo(Sxa), vo(wxa), vo(Zwk), vo(Jwk), vo(eCk), vo(tCk), I(), Ct(), we(), bp(), Op();