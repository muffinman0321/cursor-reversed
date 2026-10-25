function GEm(e, t, n, i) {
  const r = document.createElement("span"),
    s = e.length;
  let o = [],
    a,
    c,
    l,
    u = !1,
    h = 0,
    p = 0,
    g = "";
  for (; h < s;) {
    let x = !1;
    if (e.charCodeAt(h) === 27 && e.charAt(h + 1) === "[") {
      const A = h;
      h += 2;
      let M = "";
      for (; h < s;) {
        const D = e.charAt(h);
        if (M += D, h++, D.match(/^[ABCDHIJKfhmpsu]$/)) {
          x = !0;
          break;
        }
      }
      if (x) {
        if (p += 2 + M.length, jEm(r, g, o, t, n, a, c, l, i, h - g.length - p), g = "", M.match(/^(?:[34][0-8]|9[0-7]|10[0-7]|[0-9]|2[1-5,7-9]|[34]9|5[8,9]|1[0-9])(?:;[349][0-7]|10[0-7]|[013]|[245]|[34]9)?(?:;[012]?[0-9]?[0-9])*;?m$/)) {
          const D = M.slice(0, -1).split(";").filter(L => L !== "").map(L => parseInt(L, 10));
          if (D[0] === 38 || D[0] === 48 || D[0] === 58) {
            const L = D[0] === 38 ? "foreground" : D[0] === 48 ? "background" : "underline";
            D[1] === 5 ? w(D, L) : D[1] === 2 && y(D, L);
          } else b(D);
        }
      } else h = A;
    }
    x === !1 && (g += e.charAt(h), h++);
  }
  return g && jEm(r, g, o, t, n, a, c, l, i, h - g.length), r;
  function f(x, A) {
    x === "foreground" ? a = A : x === "background" ? c = A : x === "underline" && (l = A), o = o.filter(M => M !== `code-${x}-colored`), A !== void 0 && o.push(`code-${x}-colored`);
  }
  function v() {
    const x = a;
    f("foreground", c), f("background", x);
  }
  function b(x) {
    for (const A of x) switch (A) {
      case 0:
        {
          o = [], a = void 0, c = void 0;
          break;
        }
      case 1:
        {
          o = o.filter(M => M !== "code-bold"), o.push("code-bold");
          break;
        }
      case 2:
        {
          o = o.filter(M => M !== "code-dim"), o.push("code-dim");
          break;
        }
      case 3:
        {
          o = o.filter(M => M !== "code-italic"), o.push("code-italic");
          break;
        }
      case 4:
        {
          o = o.filter(M => M !== "code-underline" && M !== "code-double-underline"), o.push("code-underline");
          break;
        }
      case 5:
        {
          o = o.filter(M => M !== "code-blink"), o.push("code-blink");
          break;
        }
      case 6:
        {
          o = o.filter(M => M !== "code-rapid-blink"), o.push("code-rapid-blink");
          break;
        }
      case 7:
        {
          u || (u = !0, v());
          break;
        }
      case 8:
        {
          o = o.filter(M => M !== "code-hidden"), o.push("code-hidden");
          break;
        }
      case 9:
        {
          o = o.filter(M => M !== "code-strike-through"), o.push("code-strike-through");
          break;
        }
      case 10:
        {
          o = o.filter(M => !M.startsWith("code-font"));
          break;
        }
      case 11:
      case 12:
      case 13:
      case 14:
      case 15:
      case 16:
      case 17:
      case 18:
      case 19:
      case 20:
        {
          o = o.filter(M => !M.startsWith("code-font")), o.push(`code-font-${A - 10}`);
          break;
        }
      case 21:
        {
          o = o.filter(M => M !== "code-underline" && M !== "code-double-underline"), o.push("code-double-underline");
          break;
        }
      case 22:
        {
          o = o.filter(M => M !== "code-bold" && M !== "code-dim");
          break;
        }
      case 23:
        {
          o = o.filter(M => M !== "code-italic" && M !== "code-font-10");
          break;
        }
      case 24:
        {
          o = o.filter(M => M !== "code-underline" && M !== "code-double-underline");
          break;
        }
      case 25:
        {
          o = o.filter(M => M !== "code-blink" && M !== "code-rapid-blink");
          break;
        }
      case 27:
        {
          u && (u = !1, v());
          break;
        }
      case 28:
        {
          o = o.filter(M => M !== "code-hidden");
          break;
        }
      case 29:
        {
          o = o.filter(M => M !== "code-strike-through");
          break;
        }
      case 53:
        {
          o = o.filter(M => M !== "code-overline"), o.push("code-overline");
          break;
        }
      case 55:
        {
          o = o.filter(M => M !== "code-overline");
          break;
        }
      case 39:
        {
          f("foreground", void 0);
          break;
        }
      case 49:
        {
          f("background", void 0);
          break;
        }
      case 59:
        {
          f("underline", void 0);
          break;
        }
      case 73:
        {
          o = o.filter(M => M !== "code-superscript" && M !== "code-subscript"), o.push("code-superscript");
          break;
        }
      case 74:
        {
          o = o.filter(M => M !== "code-superscript" && M !== "code-subscript"), o.push("code-subscript");
          break;
        }
      case 75:
        {
          o = o.filter(M => M !== "code-superscript" && M !== "code-subscript");
          break;
        }
      default:
        {
          E(A);
          break;
        }
    }
  }
  function y(x, A) {
    if (x.length >= 5 && x[2] >= 0 && x[2] <= 255 && x[3] >= 0 && x[3] <= 255 && x[4] >= 0 && x[4] <= 255) {
      const M = new Gs(x[2], x[3], x[4]);
      f(A, M);
    }
  }
  function w(x, A) {
    let M = x[2];
    const D = Jek(M);
    if (D) f(A, D);else if (M >= 0 && M <= 15) {
      if (A === "underline") {
        const L = A4[M];
        f(A, `--vscode-debug-ansi-${L}`);
        return;
      }
      M += 30, M >= 38 && (M += 52), A === "background" && (M += 10), E(M);
    }
  }
  function E(x) {
    let A, M;
    if (x >= 30 && x <= 37 ? (M = x - 30, A = "foreground") : x >= 90 && x <= 97 ? (M = x - 90 + 8, A = "foreground") : x >= 40 && x <= 47 ? (M = x - 40, A = "background") : x >= 100 && x <= 107 && (M = x - 100 + 8, A = "background"), M !== void 0 && A) {
      const D = A4[M];
      f(A, `--vscode-debug-ansi-${D.replaceAll(".", "-")}`);
    }
  }
}
function jEm(e, t, n, i, r, s, o, a, c, l) {
  if (!e || !t) return;
  const u = i.linkify(t, !0, r, void 0, void 0, c?.map(h => ({
    start: h.start - l,
    end: h.end - l,
    extraClasses: h.extraClasses
  })));
  u.className = n.join(" "), s && (u.style.color = typeof s == "string" ? `var(${s})` : Ri.Format.CSS.formatRGB(new Ri(s))), o && (u.style.backgroundColor = typeof o == "string" ? `var(${o})` : Ri.Format.CSS.formatRGB(new Ri(o))), a && (u.style.textDecorationColor = typeof a == "string" ? `var(${a})` : Ri.Format.CSS.formatRGB(new Ri(a))), e.appendChild(u);
}
function Jek(e) {
  if (e % 1 === 0) if (e >= 16 && e <= 231) {
    e -= 16;
    let t = e % 6;
    e = (e - t) / 6;
    let n = e % 6;
    e = (e - n) / 6;
    let i = e;
    const r = 255 / 5;
    return t = Math.round(t * r), n = Math.round(n * r), i = Math.round(i * r), new Gs(i, n, t);
  } else if (e >= 232 && e <= 255) {
    e -= 232;
    const t = Math.round(e / 23 * 255);
    return new Gs(t, t, t);
  } else return;
}
yx((e, t) => {
  const n = [{
    selector: ".monaco-workbench .sidebar, .monaco-workbench .auxiliarybar",
    bg: e.getColor(cj)
  }, {
    selector: ".monaco-workbench .panel",
    bg: e.getColor(w2e)
  }, {
    selector: ".monaco-workbench .monaco-list-row.selected",
    bg: e.getColor(WW)
  }, {
    selector: ".monaco-workbench .monaco-list-row.focused",
    bg: e.getColor(oos)
  }, {
    selector: ".monaco-workbench .monaco-list:focus .monaco-list-row.focused",
    bg: e.getColor(sft)
  }, {
    selector: ".monaco-workbench .monaco-list:focus .monaco-list-row.selected",
    bg: e.getColor(wY)
  }, {
    selector: ".debug-hover-widget",
    bg: e.getColor(wYe)
  }];
  for (const {
    selector: i,
    bg: r
  } of n) {
    const s = A4.map(o => {
      const a = e.getColor(o);
      if (a) return `--vscode-debug-ansi-${o.replaceAll(".", "-")}:${r ? r.ensureConstrast(a, 4) : a}`;
    }).filter(Pl);
    t.addRule(`${i} { ${s.join(";")} }`);
  }
}), I(), ut(), Hr(), NV(), ob(), Em(), Dv(), ni(), $i(), wd(), dn(), I(), Jt(), xI(), tg(), Ff(), Cse(), sG(), I$(), zo(), br(), gn(), Si(), kg(), Hr(), we(), Ui(), Ar(), aN(), Dv(), El(), ut(), mm(), ni(), Sn(), dn(), ka(), yu(), nt(), ao(), xu(), Em(), tr(), lo(), tc(), rf(), us(), bd(), $i(), Op();
var HC = ze;
function vct(e) {
  const t = HC("input");
  return t.type = "checkbox", t.tabIndex = -1, e.add(ZT.ignoreTarget(t)), t;
}
var etk = 9;
function VEm(e, t, n) {
  const i = e.getBreakpoints().length + e.getExceptionBreakpointsForSession(t).length + e.getFunctionBreakpoints().length + e.getDataBreakpoints().length + e.getInstructionBreakpoints().length;
  return Math.min(n, i) * 22;
}
function qEm(e) {
  return e instanceof Hz ? "source" : e instanceof Lne ? "instruction" : "exception";
}
var nwa = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(e, i, t, c, u, l, r, h, s, f), this.debugService = n, this.editorService = o, this.contextViewService = a, this.labelService = p, this.hoverService = f, this.languageService = v, this.needsRefresh = !1, this.needsStateChange = !1, this.ignoreLayout = !1, this.autoFocusedIndex = -1, this.bodyListeners = this._register(new We()), this.menu = g.createMenu(Le.DebugBreakpointsContext, u), this._register(this.menu), this.breakpointItemType = qae.bindTo(u), this.breakpointIsDataBytes = uWp.bindTo(u), this.breakpointHasMultipleModes = dWp.bindTo(u), this.breakpointSupportsCondition = fta.bindTo(u), this.breakpointInputFocused = cWp.bindTo(u), this._register(this.debugService.getModel().onDidChangeBreakpoints(() => this.onBreakpointsChange())), this._register(this.debugService.getViewModel().onDidFocusSession(() => this.onBreakpointsChange())), this._register(this.debugService.onDidChangeState(() => this.onStateChange())), this.hintDelayer = this._register(new sc(() => this.updateBreakpointsHint(!0), 4e3));
  }
  renderBody(e) {
    super.renderBody(e), this.bodyListeners.clear(), this.element.classList.add("debug-pane"), e.classList.add("debug-breakpoints");
    const t = new ttk(this);
    this.list = this.instantiationService.createInstance(WV, "Breakpoints", e, t, [this.instantiationService.createInstance(oin, this.menu, this.breakpointHasMultipleModes, this.breakpointSupportsCondition, this.breakpointItemType), new KEm(this.menu, this.breakpointHasMultipleModes, this.breakpointSupportsCondition, this.breakpointItemType, this.debugService, this.hoverService), new eIm(this, this.debugService, this.contextViewService), this.instantiationService.createInstance(ain, this.menu, this.breakpointSupportsCondition, this.breakpointItemType), new XEm(this, this.debugService, this.contextViewService, this.hoverService, this.labelService), this.instantiationService.createInstance(cin, this.menu, this.breakpointHasMultipleModes, this.breakpointSupportsCondition, this.breakpointItemType, this.breakpointIsDataBytes), new QEm(this, this.debugService, this.contextViewService, this.hoverService, this.labelService), this.instantiationService.createInstance(lin)], {
      identityProvider: {
        getId: i => i.getId()
      },
      multipleSelectionSupport: !1,
      keyboardNavigationLabelProvider: {
        getKeyboardNavigationLabel: i => i
      },
      accessibilityProvider: new ntk(this.debugService, this.labelService),
      overrideStyles: this.getLocationBasedColors().listOverrideStyles
    }), Wbr.bindTo(this.list.contextKeyService), this._register(this.list.onContextMenu(this.onListContextMenu, this)), this._register(this.list.onMouseMiddleClick(async ({
      element: i
    }) => {
      i instanceof Hz ? await this.debugService.removeBreakpoints(i.getId()) : i instanceof Kae ? await this.debugService.removeFunctionBreakpoints(i.getId()) : i instanceof nme ? await this.debugService.removeDataBreakpoints(i.getId()) : i instanceof Lne && (await this.debugService.removeInstructionBreakpoints(i.instructionReference, i.offset));
    })), this.bodyListeners.add(this.list.onDidOpen(async i => {
      i.element && (k6(i.browserEvent) && i.browserEvent.button === 1 || (i.element instanceof Hz && sEr(i.element, i.sideBySide, i.editorOptions.preserveFocus || !1, i.editorOptions.pinned || !i.editorOptions.preserveFocus, this.debugService, this.editorService), i.element instanceof Lne && (await this.editorService.openEditor(Fxt.instance)).goToInstructionAndOffset(i.element.instructionReference, i.element.offset, k6(i.browserEvent) && i.browserEvent.detail === 2), k6(i.browserEvent) && i.browserEvent.detail === 2 && i.element instanceof Kae && i.element !== this.inputBoxData?.breakpoint && this.renderInputBox({
        breakpoint: i.element,
        type: "name"
      })));
    })), this.list.splice(0, this.list.length, this.elements), this.bodyListeners.add(this.onDidChangeBodyVisibility(i => {
      i && (this.needsRefresh && this.onBreakpointsChange(), this.needsStateChange && this.onStateChange());
    }));
    const n = this.viewDescriptorService.getViewContainerModel(this.viewDescriptorService.getViewContainerByViewId(this.id));
    this.bodyListeners.add(n.onDidChangeAllViewDescriptors(() => {
      this.updateSize();
    }));
  }
  renderHeaderTitle(e, t) {
    super.renderHeaderTitle(e, t);
    const n = Ze(e, HC("span.breakpoint-warning"));
    this.hintContainer = this._register(new oG(n, {
      supportIcons: !0,
      hoverDelegate: {
        showHover: (i, r) => this.hoverService.showInstantHover({
          content: i.content,
          target: this.hintContainer.element
        }, r),
        delay: this.configurationService.getValue("workbench.hover.delay")
      }
    })), xp(this.hintContainer.element);
  }
  focus() {
    super.focus(), this.list?.domFocus();
  }
  renderInputBox(e) {
    this._inputBoxData = e, this.onBreakpointsChange(), this._inputBoxData = void 0;
  }
  get inputBoxData() {
    return this._inputBoxData;
  }
  layoutBody(e, t) {
    if (!this.ignoreLayout) {
      super.layoutBody(e, t), this.list?.layout(e, t);
      try {
        this.ignoreLayout = !0, this.updateSize();
      } finally {
        this.ignoreLayout = !1;
      }
    }
  }
  onListContextMenu(e) {
    const t = e.element,
      n = t instanceof Hz ? "breakpoint" : t instanceof Uot ? "exceptionBreakpoint" : t instanceof Kae ? "functionBreakpoint" : t instanceof nme ? "dataBreakpoint" : t instanceof Lne ? "instructionBreakpoint" : void 0;
    this.breakpointItemType.set(n);
    const i = this.debugService.getViewModel().focusedSession,
      r = t instanceof Uot ? t.supportsCondition : !i || !!i.capabilities.supportsConditionalBreakpoints;
    this.breakpointSupportsCondition.set(r), this.breakpointIsDataBytes.set(t instanceof nme && t.src.type === 1), this.breakpointHasMultipleModes.set(this.debugService.getModel().getBreakpointModes(qEm(t)).length > 1);
    const {
      secondary: s
    } = Pue(this.menu.getActions({
      arg: e.element,
      shouldForwardArgs: !1
    }), "inline");
    this.contextMenuService.showContextMenu({
      getAnchor: () => e.anchor,
      getActions: () => s,
      getActionsContext: () => t
    });
  }
  updateSize() {
    const e = this.viewDescriptorService.getViewContainerModel(this.viewDescriptorService.getViewContainerByViewId(this.id)),
      t = this.debugService.getViewModel().focusedSession?.getId();
    this.minimumBodySize = this.orientation === Ap.VERTICAL ? VEm(this.debugService.getModel(), t, etk) : 170, this.maximumBodySize = this.orientation === Ap.VERTICAL && e.visibleViewDescriptors.length > 1 ? VEm(this.debugService.getModel(), t, Number.POSITIVE_INFINITY) : Number.POSITIVE_INFINITY;
  }
  updateBreakpointsHint(e = !1) {
    if (!this.hintContainer) return;
    const t = this.debugService.getViewModel().focusedSession?.configuration.type,
      n = t ? this.debugService.getAdapterManager().getDebugger(t) : void 0,
      i = n?.strings?.[wta.UnverifiedBreakpoints],
      r = i && this.debugService.getModel().getBreakpoints().filter(s => {
        if (s.verified || !s.enabled) return !1;
        const o = this.languageService.guessLanguageIdByFilepathOrFirstLine(s.uri);
        return o && n.interestedInLanguage(o);
      });
    if (i && r?.length && this.debugService.getModel().areBreakpointsActivated()) {
      if (e) {
        const s = new Lc(void 0, {
          isTrusted: !0
        }).appendMarkdown(i);
        this.hintContainer.setLabel("$(warning)", void 0, {
          title: {
            markdown: s,
            markdownNotSupportedFallback: i
          }
        }), Jg(this.hintContainer.element);
      } else this.hintDelayer.schedule();
    } else xp(this.hintContainer.element);
  }
  onBreakpointsChange() {
    if (this.isBodyVisible()) {
      if (this.updateSize(), this.list) {
        const e = this.list.getFocus()[0],
          t = e && !this.elements.includes(this.list.element(e));
        this.list.splice(0, this.list.length, this.elements), this.needsRefresh = !1, t && this.list.focusNth(Math.min(e, this.list.length - 1));
      }
      this.updateBreakpointsHint();
    } else this.needsRefresh = !0;
  }
  onStateChange() {
    if (this.isBodyVisible()) {
      this.needsStateChange = !1;
      const e = this.debugService.getViewModel().focusedThread;
      let t = !1;
      if (e && e.stoppedDetails && e.stoppedDetails.hitBreakpointIds && e.stoppedDetails.hitBreakpointIds.length > 0) {
        const n = e.stoppedDetails.hitBreakpointIds,
          r = this.elements.findIndex(s => {
            const o = s.getIdFromAdapter(e.session.getId());
            return typeof o == "number" && n.indexOf(o) !== -1;
          });
        r >= 0 && (this.list.setFocus([r]), this.list.setSelection([r]), t = !0, this.autoFocusedIndex = r);
      }
      if (!t) {
        const n = this.list.getFocus(),
          i = this.list.getSelection();
        this.autoFocusedIndex >= 0 && nh(n, i) && n.indexOf(this.autoFocusedIndex) >= 0 && (this.list.setFocus([]), this.list.setSelection([])), this.autoFocusedIndex = -1;
      }
      this.updateBreakpointsHint();
    } else this.needsStateChange = !0;
  }
  get elements() {
    const e = this.debugService.getModel(),
      t = this.debugService.getViewModel().focusedSession?.getId();
    return e.getExceptionBreakpointsForSession(t).concat(e.getFunctionBreakpoints()).concat(e.getDataBreakpoints()).concat(e.getBreakpoints()).concat(e.getInstructionBreakpoints());
  }
};
nwa = re([C(1, Jo), C(2, nu), C(3, Yr), C(4, wt), C(5, Gr), C(6, hn), C(7, Mv), C(8, qt), C(9, ah), C(10, Tn), C(11, zs), C(12, pc), C(13, hu), C(14, _a), C(15, gc)], nwa);
var ttk = class {
    constructor(e) {
      this.view = e;
    }
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      if (e instanceof Hz) return oin.ID;
      if (e instanceof Kae) {
        const t = this.view.inputBoxData?.breakpoint;
        return !e.name || t && t.getId() === e.getId() ? XEm.ID : ain.ID;
      }
      if (e instanceof Uot) {
        const t = this.view.inputBoxData?.breakpoint;
        return t && t.getId() === e.getId() ? eIm.ID : KEm.ID;
      }
      if (e instanceof nme) {
        const t = this.view.inputBoxData?.breakpoint;
        return t && t.getId() === e.getId() ? QEm.ID : cin.ID;
      }
      return e instanceof Lne ? lin.ID : "";
    }
  },
  UYn = new Map(),
  oin = class {
    constructor(e, t, n, i, r, s, o) {
      this.menu = e, this.breakpointHasMultipleModes = t, this.breakpointSupportsCondition = n, this.breakpointItemType = i, this.debugService = r, this.hoverService = s, this.labelService = o;
    }
    get templateId() {
      return oin.ID;
    }
    renderTemplate(e) {
      const t = Object.create(null);
      t.elementDisposables = new We(), t.templateDisposables = new We(), t.templateDisposables.add(t.elementDisposables), t.breakpoint = Ze(e, HC(".breakpoint")), t.icon = HC(".icon"), t.checkbox = vct(t.templateDisposables), t.templateDisposables.add(Xp(t.checkbox, "change", i => {
        this.debugService.enableOrDisableBreakpoints(!t.context.enabled, t.context);
      })), Ze(t.breakpoint, t.icon), Ze(t.breakpoint, t.checkbox), t.name = Ze(t.breakpoint, HC("span.name")), t.filePath = Ze(t.breakpoint, HC("span.file-path")), t.actionBar = new pm(t.breakpoint), t.templateDisposables.add(t.actionBar);
      const n = Ze(t.breakpoint, HC(".badge-container"));
      return t.badge = Ze(n, HC("span.line-number.monaco-count-badge")), t;
    }
    renderElement(e, t, n) {
      n.context = e, n.breakpoint.classList.toggle("disabled", !this.debugService.getModel().areBreakpointsActivated()), n.name.textContent = _D(e.uri);
      let i = e.lineNumber.toString();
      e.column && (i += `:${e.column}`), e.modeLabel && (i = `${e.modeLabel}: ${i}`), n.badge.textContent = i, n.filePath.textContent = this.labelService.getUriLabel(fl(e.uri), {
        relative: !0
      }), n.checkbox.checked = e.enabled;
      const {
        message: r,
        icon: s
      } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), e, this.labelService, this.debugService.getModel());
      n.icon.className = Ft.asClassName(s), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.breakpoint, e.message || r || "")), (this.debugService.state === 3 || this.debugService.state === 2) && !e.verified && n.breakpoint.classList.add("disabled");
      const a = this.debugService.getViewModel().focusedSession;
      this.breakpointSupportsCondition.set(!a || !!a.capabilities.supportsConditionalBreakpoints), this.breakpointItemType.set("breakpoint"), this.breakpointHasMultipleModes.set(this.debugService.getModel().getBreakpointModes("source").length > 1);
      const {
        primary: c
      } = dN(this.menu.getActions({
        arg: e,
        shouldForwardArgs: !0
      }), "inline");
      n.actionBar.clear(), n.actionBar.push(c, {
        icon: !0,
        label: !1
      }), UYn.set(e.getId(), n.actionBar.domNode);
    }
    disposeElement(e, t, n) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.templateDisposables.dispose();
    }
  };
oin.ID = "breakpoints", oin = re([C(4, nu), C(5, _a), C(6, pc)], oin);
var zEm = class Ttg {
  constructor(t, n, i, r, s, o) {
    this.menu = t, this.breakpointHasMultipleModes = n, this.breakpointSupportsCondition = i, this.breakpointItemType = r, this.debugService = s, this.hoverService = o;
  }
  get templateId() {
    return Ttg.ID;
  }
  renderTemplate(t) {
    const n = Object.create(null);
    n.elementDisposables = new We(), n.templateDisposables = new We(), n.templateDisposables.add(n.elementDisposables), n.breakpoint = Ze(t, HC(".breakpoint")), n.checkbox = vct(n.templateDisposables), n.templateDisposables.add(Xp(n.checkbox, "change", r => {
      this.debugService.enableOrDisableBreakpoints(!n.context.enabled, n.context);
    })), Ze(n.breakpoint, n.checkbox), n.name = Ze(n.breakpoint, HC("span.name")), n.condition = Ze(n.breakpoint, HC("span.condition")), n.breakpoint.classList.add("exception"), n.actionBar = new pm(n.breakpoint), n.templateDisposables.add(n.actionBar);
    const i = Ze(n.breakpoint, HC(".badge-container"));
    return n.badge = Ze(i, HC("span.line-number.monaco-count-badge")), n;
  }
  renderElement(t, n, i) {
    i.context = t, i.name.textContent = t.label || `${t.filter} exceptions`;
    const r = t.verified ? t.description || i.name.textContent : t.message || k(5444, null);
    i.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), i.breakpoint, r)), i.breakpoint.classList.toggle("disabled", !t.verified), i.checkbox.checked = t.enabled, i.condition.textContent = t.condition || "", i.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), i.condition, k(5445, null, t.condition))), t.modeLabel ? (i.badge.textContent = t.modeLabel, i.badge.style.display = "block") : i.badge.style.display = "none", this.breakpointSupportsCondition.set(t.supportsCondition), this.breakpointItemType.set("exceptionBreakpoint"), this.breakpointHasMultipleModes.set(this.debugService.getModel().getBreakpointModes("exception").length > 1);
    const {
      primary: s
    } = dN(this.menu.getActions({
      arg: t,
      shouldForwardArgs: !0
    }), "inline");
    i.actionBar.clear(), i.actionBar.push(s, {
      icon: !0,
      label: !1
    }), UYn.set(t.getId(), i.actionBar.domNode);
  }
  disposeElement(t, n, i, r) {
    i.elementDisposables.clear();
  }
  disposeTemplate(t) {
    t.templateDisposables.dispose();
  }
};
zEm.ID = "exceptionbreakpoints";
var KEm = zEm,
  ain = class {
    constructor(e, t, n, i, r, s) {
      this.menu = e, this.breakpointSupportsCondition = t, this.breakpointItemType = n, this.debugService = i, this.hoverService = r, this.labelService = s;
    }
    get templateId() {
      return ain.ID;
    }
    renderTemplate(e) {
      const t = Object.create(null);
      t.elementDisposables = new We(), t.templateDisposables = new We(), t.templateDisposables.add(t.elementDisposables), t.breakpoint = Ze(e, HC(".breakpoint")), t.icon = HC(".icon"), t.checkbox = vct(t.templateDisposables), t.templateDisposables.add(Xp(t.checkbox, "change", i => {
        this.debugService.enableOrDisableBreakpoints(!t.context.enabled, t.context);
      })), Ze(t.breakpoint, t.icon), Ze(t.breakpoint, t.checkbox), t.name = Ze(t.breakpoint, HC("span.name")), t.condition = Ze(t.breakpoint, HC("span.condition")), t.actionBar = new pm(t.breakpoint), t.templateDisposables.add(t.actionBar);
      const n = Ze(t.breakpoint, HC(".badge-container"));
      return t.badge = Ze(n, HC("span.line-number.monaco-count-badge")), t;
    }
    renderElement(e, t, n) {
      n.context = e, n.name.textContent = e.name;
      const {
        icon: i,
        message: r
      } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), e, this.labelService, this.debugService.getModel());
      n.icon.className = Ft.asClassName(i), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.icon, r || "")), n.checkbox.checked = e.enabled, n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.breakpoint, r || "")), e.condition && e.hitCondition ? n.condition.textContent = k(5446, null, e.condition, e.hitCondition) : n.condition.textContent = e.condition || e.hitCondition || "", e.modeLabel ? (n.badge.textContent = e.modeLabel, n.badge.style.display = "block") : n.badge.style.display = "none";
      const s = this.debugService.getViewModel().focusedSession;
      n.breakpoint.classList.toggle("disabled", s && !s.capabilities.supportsFunctionBreakpoints || !this.debugService.getModel().areBreakpointsActivated()), s && !s.capabilities.supportsFunctionBreakpoints && n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.breakpoint, k(5447, null))), this.breakpointSupportsCondition.set(!s || !!s.capabilities.supportsConditionalBreakpoints), this.breakpointItemType.set("functionBreakpoint");
      const {
        primary: o
      } = dN(this.menu.getActions({
        arg: e,
        shouldForwardArgs: !0
      }), "inline");
      n.actionBar.clear(), n.actionBar.push(o, {
        icon: !0,
        label: !1
      }), UYn.set(e.getId(), n.actionBar.domNode);
    }
    disposeElement(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.templateDisposables.dispose();
    }
  };
ain.ID = "functionbreakpoints", ain = re([C(3, nu), C(4, _a), C(5, pc)], ain);
var cin = class {
  constructor(e, t, n, i, r, s, o, a) {
    this.menu = e, this.breakpointHasMultipleModes = t, this.breakpointSupportsCondition = n, this.breakpointItemType = i, this.breakpointIsDataBytes = r, this.debugService = s, this.hoverService = o, this.labelService = a;
  }
  get templateId() {
    return cin.ID;
  }
  renderTemplate(e) {
    const t = Object.create(null);
    t.breakpoint = Ze(e, HC(".breakpoint")), t.elementDisposables = new We(), t.templateDisposables = new We(), t.templateDisposables.add(t.elementDisposables), t.icon = HC(".icon"), t.checkbox = vct(t.templateDisposables), t.templateDisposables.add(Xp(t.checkbox, "change", i => {
      this.debugService.enableOrDisableBreakpoints(!t.context.enabled, t.context);
    })), Ze(t.breakpoint, t.icon), Ze(t.breakpoint, t.checkbox), t.name = Ze(t.breakpoint, HC("span.name")), t.accessType = Ze(t.breakpoint, HC("span.access-type")), t.condition = Ze(t.breakpoint, HC("span.condition")), t.actionBar = new pm(t.breakpoint), t.templateDisposables.add(t.actionBar);
    const n = Ze(t.breakpoint, HC(".badge-container"));
    return t.badge = Ze(n, HC("span.line-number.monaco-count-badge")), t;
  }
  renderElement(e, t, n) {
    n.context = e, n.name.textContent = e.description;
    const {
      icon: i,
      message: r
    } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), e, this.labelService, this.debugService.getModel());
    n.icon.className = Ft.asClassName(i), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.icon, r || "")), n.checkbox.checked = e.enabled, n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.breakpoint, r || "")), e.modeLabel ? (n.badge.textContent = e.modeLabel, n.badge.style.display = "block") : n.badge.style.display = "none";
    const s = this.debugService.getViewModel().focusedSession;
    if (n.breakpoint.classList.toggle("disabled", s && !s.capabilities.supportsDataBreakpoints || !this.debugService.getModel().areBreakpointsActivated()), s && !s.capabilities.supportsDataBreakpoints && n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.breakpoint, k(5448, null))), e.accessType) {
      const a = e.accessType === "read" ? k(5449, null) : e.accessType === "write" ? k(5450, null) : k(5451, null);
      n.accessType.textContent = a;
    } else n.accessType.textContent = "";
    e.condition && e.hitCondition ? n.condition.textContent = k(5452, null, e.condition, e.hitCondition) : n.condition.textContent = e.condition || e.hitCondition || "", this.breakpointSupportsCondition.set(!s || !!s.capabilities.supportsConditionalBreakpoints), this.breakpointHasMultipleModes.set(this.debugService.getModel().getBreakpointModes("data").length > 1), this.breakpointItemType.set("dataBreakpoint"), this.breakpointIsDataBytes.set(e.src.type === 1);
    const {
      primary: o
    } = dN(this.menu.getActions({
      arg: e,
      shouldForwardArgs: !0
    }), "inline");
    n.actionBar.clear(), n.actionBar.push(o, {
      icon: !0,
      label: !1
    }), UYn.set(e.getId(), n.actionBar.domNode), this.breakpointIsDataBytes.reset();
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.templateDisposables.dispose();
  }
};
cin.ID = "databreakpoints", cin = re([C(5, nu), C(6, _a), C(7, pc)], cin);
var lin = class {
  constructor(e, t, n) {
    this.debugService = e, this.hoverService = t, this.labelService = n;
  }
  get templateId() {
    return lin.ID;
  }
  renderTemplate(e) {
    const t = Object.create(null);
    t.elementDisposables = new We(), t.templateDisposables = new We(), t.templateDisposables.add(t.elementDisposables), t.breakpoint = Ze(e, HC(".breakpoint")), t.icon = HC(".icon"), t.checkbox = vct(t.templateDisposables), t.templateDisposables.add(Xp(t.checkbox, "change", i => {
      this.debugService.enableOrDisableBreakpoints(!t.context.enabled, t.context);
    })), Ze(t.breakpoint, t.icon), Ze(t.breakpoint, t.checkbox), t.name = Ze(t.breakpoint, HC("span.name")), t.address = Ze(t.breakpoint, HC("span.file-path")), t.actionBar = new pm(t.breakpoint), t.templateDisposables.add(t.actionBar);
    const n = Ze(t.breakpoint, HC(".badge-container"));
    return t.badge = Ze(n, HC("span.line-number.monaco-count-badge")), t;
  }
  renderElement(e, t, n) {
    n.context = e, n.breakpoint.classList.toggle("disabled", !this.debugService.getModel().areBreakpointsActivated()), n.name.textContent = "0x" + e.address.toString(16), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.name, "Decimal address: breakpoint.address.toString()")), n.checkbox.checked = e.enabled;
    const {
      message: i,
      icon: r
    } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), e, this.labelService, this.debugService.getModel());
    n.icon.className = Ft.asClassName(r), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.breakpoint, e.message || i || "")), (this.debugService.state === 3 || this.debugService.state === 2) && !e.verified && n.breakpoint.classList.add("disabled"), e.modeLabel ? (n.badge.textContent = e.modeLabel, n.badge.style.display = "block") : n.badge.style.display = "none";
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.templateDisposables.dispose();
  }
};
lin.ID = "instructionBreakpoints", lin = re([C(0, nu), C(1, _a), C(2, pc)], lin);
var YEm = class Etg {
  constructor(t, n, i, r, s) {
    this.view = t, this.debugService = n, this.contextViewService = i, this.hoverService = r, this.labelService = s;
  }
  get templateId() {
    return Etg.ID;
  }
  renderTemplate(t) {
    const n = Object.create(null),
      i = new We(),
      r = Ze(t, HC(".breakpoint"));
    n.icon = HC(".icon"), n.checkbox = vct(i), Ze(r, n.icon), Ze(r, n.checkbox), this.view.breakpointInputFocused.set(!0);
    const s = Ze(r, HC(".inputBoxContainer")),
      o = new L5(s, this.contextViewService, {
        inputBoxStyles: uN
      });
    i.add(o);
    const a = c => {
      n.updating = !0;
      try {
        this.view.breakpointInputFocused.set(!1);
        const l = n.breakpoint.getId();
        c ? (n.type === "name" && this.debugService.updateFunctionBreakpoint(l, {
          name: o.value
        }), n.type === "condition" && this.debugService.updateFunctionBreakpoint(l, {
          condition: o.value
        }), n.type === "hitCount" && this.debugService.updateFunctionBreakpoint(l, {
          hitCondition: o.value
        })) : n.type === "name" && !n.breakpoint.name ? this.debugService.removeFunctionBreakpoints(l) : this.view.renderInputBox(void 0);
      } finally {
        n.updating = !1;
      }
    };
    return i.add(Xp(o.inputElement, "keydown", c => {
      const l = c.equals(ve.Escape),
        u = c.equals(ve.Enter);
      (l || u) && (c.preventDefault(), c.stopPropagation(), a(u));
    })), i.add(Yt(o.inputElement, "blur", () => {
      n.updating || a(!!o.value);
    })), n.inputBox = o, n.elementDisposables = new We(), n.templateDisposables = i, n.templateDisposables.add(n.elementDisposables), n;
  }
  renderElement(t, n, i) {
    i.breakpoint = t, i.type = this.view.inputBoxData?.type || "name";
    const {
      icon: r,
      message: s
    } = KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), t, this.labelService, this.debugService.getModel());
    i.icon.className = Ft.asClassName(r), i.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), i.icon, s || "")), i.checkbox.checked = t.enabled, i.checkbox.disabled = !0, i.inputBox.value = t.name || "";
    let o = k(5453, null),
      a = k(5454, null);
    i.type === "condition" ? (i.inputBox.value = t.condition || "", o = k(5455, null), a = k(5456, null)) : i.type === "hitCount" && (i.inputBox.value = t.hitCondition || "", o = k(5457, null), a = k(5458, null)), i.inputBox.setAriaLabel(a), i.inputBox.setPlaceHolder(o), setTimeout(() => {
      i.inputBox.focus(), i.inputBox.select();
    }, 0);
  }
  disposeElement(t, n, i, r) {
    i.elementDisposables.clear();
  }
  disposeTemplate(t) {
    t.templateDisposables.dispose();
  }
};
YEm.ID = "functionbreakpointinput";