function MTm(e) {
  const t = e.style.getPropertyValue("anchor-name");
  if (t) return t;
  const n = `--overlay-anchor-${zn()}`;
  return e.style.setProperty("anchor-name", n), n;
}
var DTm = class {
  constructor() {
    this.content = document.createElement("div"), this.content.style.position = "absolute", this.content.style.overflow = "hidden", this._root = document.createElement("div"), this._root.appendChild(this.content), this.reapplyLayoutStyles();
  }
  reapplyLayoutStyles() {
    this.content.style.position = "fixed", this.content.style.top = "anchor(top)", this.content.style.left = "anchor(left)", this.content.style.width = "anchor-size(width)", this.content.style.height = "anchor-size(height)", this.content.style.pointerEvents = "auto", this._root.style.position = "absolute", this._root.style.pointerEvents = "none";
  }
  dispose() {
    this.root.remove();
  }
  get root() {
    return this._root;
  }
  setAnchorElement(e, t) {
    if (this._currentAnchor?.element !== e) {
      const n = MTm(e);
      this.content.style.setProperty("position-anchor", n), V_n(this.content, e), this._currentAnchor = {
        element: e,
        name: n
      };
    }
    this._updateClipping(t?.clippingContainer), this._updateZIndex(e);
  }
  _updateZIndex(e) {
    let t = "";
    for (let n = e; n; n = n.parentElement) {
      const i = Mgt(n).zIndex;
      if (i && i !== "auto") {
        t = String(Number(i) + 1);
        break;
      }
    }
    this.content.style.zIndex = t;
  }
  _updateClipping(e) {
    if (this._clippingAnchor?.element === e) return;
    this._root.style.removeProperty("position-anchor");
    const t = this._root.style;
    if (e) {
      const n = MTm(e);
      t.clipPath = "content-box", t.setProperty("position-anchor", n), t.setProperty("top", "anchor(top)"), t.setProperty("left", "anchor(left)"), t.setProperty("width", "anchor-size(width)"), t.setProperty("height", "anchor-size(height)"), this._clippingAnchor = {
        element: e,
        name: n
      };
    } else t.clipPath = "", t.setProperty("top", "0"), t.setProperty("left", "0"), t.setProperty("right", "0"), t.setProperty("bottom", "0"), this._clippingAnchor = void 0;
  }
};
ro(), gn(), Tm(), ii(), Ct(), we(), qn(), Ui(), eo(), Mft(), e0e(), rr(), ut(), ni(), Sn(), dn(), ka(), nt(), XC(), ep(), I(), Jt(), cw(), gn();
var nK = (e => (e[e.Base = 0] = "Base", e[e.Sash = 35] = "Sash", e[e.SuggestWidget = 40] = "SuggestWidget", e[e.Hover = 50] = "Hover", e[e.DragImage = 1e3] = "DragImage", e[e.MenubarMenuItemsHolder = 2e3] = "MenubarMenuItemsHolder", e[e.ContextView = 2500] = "ContextView", e[e.ModalDialog = 2600] = "ModalDialog", e[e.PaneDropOverlay = 1e4] = "PaneDropOverlay", e))(nK || {}),
  TQS = Object.keys(nK).filter(e => !isNaN(Number(e))).map(e => Number(e)).sort((e, t) => t - e);
function EQS(e) {
  for (const t of TQS) if (e >= t) return t;
  return -1;
}
var IQS = class {
    constructor() {
      this.styleSheet = pS(), this.zIndexMap = new Map(), this.scheduler = new sc(() => this.updateStyleElement(), 200);
    }
    registerZIndex(e, t, n) {
      if (this.zIndexMap.get(n)) throw new Error(`z-index with name ${n} has already been registered.`);
      const i = e + t;
      if (EQS(i) !== e) throw new Error(`Relative layer: ${e} + z-index: ${t} exceeds next layer ${i}.`);
      return this.zIndexMap.set(n, i), this.scheduler.schedule(), this.getVarName(n);
    }
    getVarName(e) {
      return `--z-index-${e}`;
    }
    updateStyleElement() {
      Hd(this.styleSheet);
      let e = "";
      this.zIndexMap.forEach((t, n) => {
        e += `${this.getVarName(n)}: ${t};
`;
      }), FW(":root", e, this.styleSheet);
    }
  },
  xQS = new IQS();
function nie(e, t, n) {
  return xQS.registerZIndex(e, t, n);
}
bp(), oc(), My(), I(), oc(), us(), Ar(), Tm(), ut(), I(), Si(), ut(), hh();
var PTm = Fi("debug-console-view-icon", Oe.debugConsole, k(5705, null)),
  LTm = Fi("run-view-icon", Oe.debugAlt, k(5706, null)),
  AQS = Fi("variables-view-icon", Oe.debugAlt, k(5707, null)),
  RQS = Fi("watch-view-icon", Oe.debugAlt, k(5708, null)),
  MQS = Fi("callstack-view-icon", Oe.debugAlt, k(5709, null)),
  DQS = Fi("breakpoints-view-icon", Oe.debugAlt, k(5710, null)),
  PQS = Fi("loaded-scripts-view-icon", Oe.debugAlt, k(5711, null)),
  HGe = {
    regular: Fi("debug-breakpoint", Oe.debugBreakpoint, k(5712, null)),
    disabled: Fi("debug-breakpoint-disabled", Oe.debugBreakpointDisabled, k(5713, null)),
    unverified: Fi("debug-breakpoint-unverified", Oe.debugBreakpointUnverified, k(5714, null)),
    pending: Fi("debug-breakpoint-pending", Oe.debugBreakpointPending, k(5715, null))
  },
  NTm = {
    regular: Fi("debug-breakpoint-function", Oe.debugBreakpointFunction, k(5716, null)),
    disabled: Fi("debug-breakpoint-function-disabled", Oe.debugBreakpointFunctionDisabled, k(5717, null)),
    unverified: Fi("debug-breakpoint-function-unverified", Oe.debugBreakpointFunctionUnverified, k(5718, null))
  },
  OTm = {
    regular: Fi("debug-breakpoint-conditional", Oe.debugBreakpointConditional, k(5719, null)),
    disabled: Fi("debug-breakpoint-conditional-disabled", Oe.debugBreakpointConditionalDisabled, k(5720, null)),
    unverified: Fi("debug-breakpoint-conditional-unverified", Oe.debugBreakpointConditionalUnverified, k(5721, null))
  },
  FTm = {
    regular: Fi("debug-breakpoint-data", Oe.debugBreakpointData, k(5722, null)),
    disabled: Fi("debug-breakpoint-data-disabled", Oe.debugBreakpointDataDisabled, k(5723, null)),
    unverified: Fi("debug-breakpoint-data-unverified", Oe.debugBreakpointDataUnverified, k(5724, null))
  },
  BSa = {
    regular: Fi("debug-breakpoint-log", Oe.debugBreakpointLog, k(5725, null)),
    disabled: Fi("debug-breakpoint-log-disabled", Oe.debugBreakpointLogDisabled, k(5726, null)),
    unverified: Fi("debug-breakpoint-log-unverified", Oe.debugBreakpointLogUnverified, k(5727, null))
  },
  USa = Fi("debug-hint", Oe.debugHint, k(5728, null)),
  BTm = Fi("debug-breakpoint-unsupported", Oe.debugBreakpointUnsupported, k(5729, null)),
  $Sa = [HGe, NTm, OTm, FTm, BSa],
  CTr = Fi("debug-stackframe", Oe.debugStackframe, k(5730, null)),
  TTr = Fi("debug-stackframe-focused", Oe.debugStackframeFocused, k(5731, null)),
  LQS = Fi("debug-gripper", Oe.gripper, k(5732, null)),
  HSa = Fi("debug-restart-frame", Oe.debugRestartFrame, k(5733, null)),
  Onn = Fi("debug-stop", Oe.debugStop, k(5734, null)),
  WGe = Fi("debug-disconnect", Oe.debugDisconnect, k(5735, null)),
  ETr = Fi("debug-restart", Oe.debugRestart, k(5736, null)),
  ITr = Fi("debug-step-over", Oe.debugStepOver, k(5737, null)),
  TYn = Fi("debug-step-into", Oe.debugStepInto, k(5738, null)),
  EYn = Fi("debug-step-out", Oe.debugStepOut, k(5739, null)),
  WSa = Fi("debug-step-back", Oe.debugStepBack, k(5740, null)),
  xTr = Fi("debug-pause", Oe.debugPause, k(5741, null)),
  ATr = Fi("debug-continue", Oe.debugContinue, k(5742, null)),
  GSa = Fi("debug-reverse-continue", Oe.debugReverseContinue, k(5743, null)),
  NQS = Fi("debug-run", Oe.run, k(5744, null)),
  wxC = Fi("debug-function", Oe.record, k(5745, null)),
  CxC = Fi("debug-stop-recording", Oe.stopCircle, k(5746, null)),
  UTm = Fi("debug-start", Oe.debugStart, k(5747, null)),
  jSa = Fi("debug-configure", Oe.gear, k(5748, null)),
  TxC = Fi("debug-console", Oe.gear, k(5749, null)),
  OQS = Fi("debug-remove-config", Oe.trash, k(5750, null)),
  ExC = Fi("debug-collapse-all", Oe.collapseAll, k(5751, null)),
  FQS = Fi("callstack-view-session", Oe.bug, k(5752, null)),
  BQS = Fi("debug-console-clear-all", Oe.clearAll, k(5753, null)),
  UQS = Fi("watch-expressions-remove-all", Oe.closeAll, k(5754, null)),
  $QS = Fi("watch-expression-remove", Oe.removeClose, k(5755, null)),
  HQS = Fi("watch-expressions-add", Oe.add, k(5756, null)),
  WQS = Fi("watch-expressions-add-function-breakpoint", Oe.add, k(5757, null)),
  GQS = Fi("watch-expressions-add-data-breakpoint", Oe.variableGroup, k(5758, null)),
  jQS = Fi("breakpoints-remove-all", Oe.closeAll, k(5759, null)),
  VQS = Fi("breakpoints-activate", Oe.activateBreakpoints, k(5760, null)),
  qQS = Fi("debug-console-evaluation-input", Oe.arrowSmallRight, k(5761, null)),
  zQS = Fi("debug-console-evaluation-prompt", Oe.chevronRight, k(5762, null)),
  VSa = Fi("debug-inspect-memory", Oe.fileBinary, k(5763, null));
yC();
var KQS = Nt("debugToolBar.background", {
    dark: "#333333",
    light: "#F3F3F3",
    hcDark: "#000000",
    hcLight: "#FFFFFF"
  }, k(5623, null)),
  YQS = Nt("debugToolBar.border", null, k(5624, null)),
  RTr = Nt("debugIcon.startForeground", {
    dark: "#89D185",
    light: "#388A34",
    hcDark: "#89D185",
    hcLight: "#388A34"
  }, k(5625, null));
function XQS() {
  const e = Nt("debugTokenExpression.name", {
      dark: "#c586c0",
      light: "#9b46b0",
      hcDark: pd,
      hcLight: pd
    }, "Foreground color for the token names shown in the debug views (ie. the Variables or Watch view)."),
    t = Nt("debugTokenExpression.type", {
      dark: "#4A90E2",
      light: "#4A90E2",
      hcDark: pd,
      hcLight: pd
    }, "Foreground color for the token types shown in the debug views (ie. the Variables or Watch view)."),
    n = Nt("debugTokenExpression.value", {
      dark: "#cccccc99",
      light: "#6c6c6ccc",
      hcDark: pd,
      hcLight: pd
    }, "Foreground color for the token values shown in the debug views (ie. the Variables or Watch view)."),
    i = Nt("debugTokenExpression.string", {
      dark: "#ce9178",
      light: "#a31515",
      hcDark: "#f48771",
      hcLight: "#a31515"
    }, "Foreground color for strings in the debug views (ie. the Variables or Watch view)."),
    r = Nt("debugTokenExpression.boolean", {
      dark: "#4e94ce",
      light: "#0000ff",
      hcDark: "#75bdfe",
      hcLight: "#0000ff"
    }, "Foreground color for booleans in the debug views (ie. the Variables or Watch view)."),
    s = Nt("debugTokenExpression.number", {
      dark: "#b5cea8",
      light: "#098658",
      hcDark: "#89d185",
      hcLight: "#098658"
    }, "Foreground color for numbers in the debug views (ie. the Variables or Watch view)."),
    o = Nt("debugTokenExpression.error", {
      dark: "#f48771",
      light: "#e51400",
      hcDark: "#f48771",
      hcLight: "#e51400"
    }, "Foreground color for expression errors in the debug views (ie. the Variables or Watch view) and for error logs shown in the debug console."),
    a = Nt("debugView.exceptionLabelForeground", {
      dark: pd,
      light: "#FFF",
      hcDark: pd,
      hcLight: pd
    }, "Foreground color for a label shown in the CALL STACK view when the debugger breaks on an exception."),
    c = Nt("debugView.exceptionLabelBackground", {
      dark: "#6C2022",
      light: "#A31515",
      hcDark: "#6C2022",
      hcLight: "#A31515"
    }, "Background color for a label shown in the CALL STACK view when the debugger breaks on an exception."),
    l = Nt("debugView.stateLabelForeground", pd, "Foreground color for a label in the CALL STACK view showing the current session's or thread's state."),
    u = Nt("debugView.stateLabelBackground", "#88888844", "Background color for a label in the CALL STACK view showing the current session's or thread's state."),
    h = Nt("debugView.valueChangedHighlight", "#569CD6", "Color used to highlight value changes in the debug views (ie. in the Variables view)."),
    p = Nt("debugConsole.infoForeground", {
      dark: AU,
      light: AU,
      hcDark: pd,
      hcLight: pd
    }, "Foreground color for info messages in debug REPL console."),
    g = Nt("debugConsole.warningForeground", {
      dark: x5,
      light: x5,
      hcDark: "#008000",
      hcLight: x5
    }, "Foreground color for warning messages in debug REPL console."),
    f = Nt("debugConsole.errorForeground", Abn, "Foreground color for error messages in debug REPL console."),
    v = Nt("debugConsole.sourceForeground", pd, "Foreground color for source filenames in debug REPL console."),
    b = Nt("debugConsoleInputIcon.foreground", pd, "Foreground color for debug console input marker icon."),
    y = Nt("debugIcon.pauseForeground", {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC"
    }, k(5626, null)),
    w = Nt("debugIcon.stopForeground", {
      dark: "#F48771",
      light: "#A1260D",
      hcDark: "#F48771",
      hcLight: "#A1260D"
    }, k(5627, null)),
    E = Nt("debugIcon.disconnectForeground", {
      dark: "#F48771",
      light: "#A1260D",
      hcDark: "#F48771",
      hcLight: "#A1260D"
    }, k(5628, null)),
    x = Nt("debugIcon.restartForeground", {
      dark: "#89D185",
      light: "#388A34",
      hcDark: "#89D185",
      hcLight: "#388A34"
    }, k(5629, null)),
    A = Nt("debugIcon.stepOverForeground", {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC"
    }, k(5630, null)),
    M = Nt("debugIcon.stepIntoForeground", {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC"
    }, k(5631, null)),
    D = Nt("debugIcon.stepOutForeground", {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC"
    }, k(5632, null)),
    L = Nt("debugIcon.continueForeground", {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC"
    }, k(5633, null)),
    O = Nt("debugIcon.stepBackForeground", {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC"
    }, k(5634, null));
  yx((F, H) => {
    const B = F.getColor(rse),
      G = F.getColor(kMe),
      j = F.getColor(cos),
      q = F.getColor(a),
      z = F.getColor(c),
      Y = F.getColor(l),
      Z = F.getColor(u),
      X = F.getColor(h),
      K = F.getColor(J3t);
    H.addRule(`
			/* Text colour of the call stack row's filename */
			.debug-pane .debug-call-stack .monaco-list-row:not(.selected) .stack-frame > .file .file-name {
				color: ${j}
			}

			/* Line & column number "badge" for selected call stack row */
			.debug-pane .monaco-list-row.selected .line-number {
				background-color: ${B};
				color: ${G};
			}

			/* Line & column number "badge" for unselected call stack row (basically all other rows) */
			.debug-pane .line-number {
				background-color: ${B.transparent(.6)};
				color: ${G.transparent(.6)};
			}

			/* State "badge" displaying the active session's current state.
			* Only visible when there are more active debug sessions/threads running.
			*/
			.debug-pane .debug-call-stack .thread > .state.label,
			.debug-pane .debug-call-stack .session > .state.label {
				background-color: ${Z};
				color: ${Y};
			}

			/* State "badge" displaying the active session's current state.
			* Only visible when there are more active debug sessions/threads running
			* and thread paused due to a thrown exception.
			*/
			.debug-pane .debug-call-stack .thread > .state.label.exception,
			.debug-pane .debug-call-stack .session > .state.label.exception {
				background-color: ${z};
				color: ${q};
			}

			/* Info "badge" shown when the debugger pauses due to a thrown exception. */
			.debug-pane .call-stack-state-message > .label.exception {
				background-color: ${z};
				color: ${q};
			}

			/* Animation of changed values in Debug viewlet */
			@keyframes debugViewletValueChanged {
				0%   { background-color: ${X.transparent(0)} }
				5%   { background-color: ${X.transparent(.9)} }
				100% { background-color: ${X.transparent(.3)} }
			}

			.debug-pane .monaco-list-row .expression .value.changed {
				background-color: ${X.transparent(.3)};
				animation-name: debugViewletValueChanged;
				animation-duration: 1s;
				animation-fill-mode: forwards;
			}

			.monaco-list-row .expression .lazy-button:hover {
				background-color: ${K}
			}
		`);
    const Q = F.getColor(hc);
    Q && H.addRule(`
			.debug-pane .line-number {
				border: 1px solid ${Q};
			}
			`), ase(F.type) && H.addRule(`
			.debug-pane .line-number {
				background-color: ${B};
				color: ${G};
			}`);
    const te = F.getColor(e),
      ee = F.getColor(t),
      ne = F.getColor(n),
      oe = F.getColor(i),
      ce = F.getColor(r),
      le = F.getColor(o),
      ue = F.getColor(s);
    H.addRule(`
			.monaco-workbench .monaco-list-row .expression .name {
				color: ${te};
			}

			.monaco-workbench .monaco-list-row .expression .type {
				color: ${ee};
			}

			.monaco-workbench .monaco-list-row .expression .value,
			.monaco-workbench .debug-hover-widget .value {
				color: ${ne};
			}

			.monaco-workbench .monaco-list-row .expression .value.string,
			.monaco-workbench .debug-hover-widget .value.string {
				color: ${oe};
			}

			.monaco-workbench .monaco-list-row .expression .value.boolean,
			.monaco-workbench .debug-hover-widget .value.boolean {
				color: ${ce};
			}

			.monaco-workbench .monaco-list-row .expression .error,
			.monaco-workbench .debug-hover-widget .error,
			.monaco-workbench .debug-pane .debug-variables .scope .error {
				color: ${le};
			}

			.monaco-workbench .monaco-list-row .expression .value.number,
			.monaco-workbench .debug-hover-widget .value.number {
				color: ${ue};
			}
		`);
    const de = F.getColor(WCe) || Ri.fromHex("#80808060"),
      pe = F.getColor(p),
      fe = F.getColor(g),
      me = F.getColor(f),
      Ce = F.getColor(v),
      ye = F.getColor(b);
    H.addRule(`
			.repl .repl-input-wrapper {
				border-top: 1px solid ${de};
			}

			.monaco-workbench .repl .repl-tree .output .expression .value.info {
				color: ${pe};
			}

			.monaco-workbench .repl .repl-tree .output .expression .value.warn {
				color: ${fe};
			}

			.monaco-workbench .repl .repl-tree .output .expression .value.error {
				color: ${me};
			}

			.monaco-workbench .repl .repl-tree .output .expression .source {
				color: ${Ce};
			}

			.monaco-workbench .repl .repl-tree .monaco-tl-contents .arrow {
				color: ${ye};
			}
		`), F.defines(b) || H.addRule(`
				.monaco-workbench.vs .repl .repl-tree .monaco-tl-contents .arrow {
					opacity: 0.25;
				}

				.monaco-workbench.vs-dark .repl .repl-tree .monaco-tl-contents .arrow {
					opacity: 0.4;
				}

				.monaco-workbench.hc-black .repl .repl-tree .monaco-tl-contents .arrow,
				.monaco-workbench.hc-light .repl .repl-tree .monaco-tl-contents .arrow {
					opacity: 1;
				}
			`);
    const ke = F.getColor(RTr);
    ke && H.addRule(`.monaco-workbench ${Ft.asCSSSelector(UTm)} { color: ${ke}; }`);
    const Re = F.getColor(y);
    Re && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(xTr)}, .monaco-workbench ${Ft.asCSSSelector(xTr)} { color: ${Re}; }`);
    const Ne = F.getColor(w);
    Ne && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(Onn)},.monaco-workbench ${Ft.asCSSSelector(Onn)} { color: ${Ne}; }`);
    const Ke = F.getColor(E);
    Ke && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(WGe)},.monaco-workbench .debug-view-content ${Ft.asCSSSelector(WGe)}, .monaco-workbench .debug-toolbar ${Ft.asCSSSelector(WGe)}, .monaco-workbench .command-center-center ${Ft.asCSSSelector(WGe)} { color: ${Ke}; }`);
    const qe = F.getColor(x);
    qe && H.addRule(`.monaco-workbench ${Ft.asCSSSelector(ETr)}, .monaco-workbench ${Ft.asCSSSelector(HSa)}, .monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(ETr)}, .monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(HSa)} { color: ${qe}; }`);
    const je = F.getColor(A);
    je && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(ITr)}, .monaco-workbench ${Ft.asCSSSelector(ITr)} { color: ${je}; }`);
    const it = F.getColor(M);
    it && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(TYn)}, .monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(TYn)}, .monaco-workbench ${Ft.asCSSSelector(TYn)} { color: ${it}; }`);
    const Ge = F.getColor(D);
    Ge && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(EYn)}, .monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(EYn)}, .monaco-workbench ${Ft.asCSSSelector(EYn)} { color: ${Ge}; }`);
    const Xe = F.getColor(L);
    Xe && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(ATr)}, .monaco-workbench ${Ft.asCSSSelector(ATr)}, .monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(GSa)}, .monaco-workbench ${Ft.asCSSSelector(GSa)} { color: ${Xe}; }`);
    const Be = F.getColor(O);
    Be && H.addRule(`.monaco-workbench .part > .title > .title-actions .action-label${Ft.asCSSSelector(WSa)}, .monaco-workbench ${Ft.asCSSSelector(WSa)} { color: ${Be}; }`);
  });
}
Kg(), I();
var ZQS = class {
    constructor() {
      this._frameId = 0, this._domFrameLog();
    }
    _domFrameLog() {}
    debug(...e) {
      const t = new Date();
      console.log(`${t.getSeconds()}:${t.getMilliseconds().toString().padStart(3, "0")}`, `frame #${this._frameId}: `, ...e);
    }
  },
  QQS = new ZQS();
function JQS(...e) {
  QQS.debug(...e);
}
I();
var MTr = (e => (e[e.LayoutChanged = 1] = "LayoutChanged", e[e.MetadataChanged = 2] = "MetadataChanged", e[e.CellStateChanged = 3] = "CellStateChanged", e))(MTr || {}),
  $Tm = class {
    constructor(e, t) {
      this.source = e, this.value = t, this.type = 1;
    }
  },
  eJS = class {
    constructor(e) {
      this.source = e, this.type = 2;
    }
  },
  tJS = class {
    constructor(e, t) {
      this.source = e, this.cell = t, this.type = 3;
    }
  };
I(), we(), Ya(), dn(), nt(), Kg(), I(), Ct(), we(), Ya(), eo(), kd(), Aft(), jl(), Sn(), zP(), Kg(), dd(), zw(), I(), Ct(), we(), E6(), rr(), vf(), zCe(), Y9e(), Kg();