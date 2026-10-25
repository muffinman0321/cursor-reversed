var ahb = (t => (t.NoAutoFocus = "noAutoFocus", t.FocusIfVisible = "focusIfVisible", t.AutoFocusImmediately = "autoFocusImmediately", t))(ahb || {}),
  mgE = class extends xu {
    constructor() {
      super({
        id: yta,
        label: xt(1251, "Show or Focus Hover"),
        metadata: {
          description: xt(1252, "Show or focus the editor hover which shows documentation, references, and other content for a symbol at the current cursor position."),
          args: [{
            name: "args",
            schema: {
              type: "object",
              properties: {
                focus: {
                  description: "Controls if and when the hover should take focus upon being triggered by this action.",
                  enum: ["noAutoFocus", "focusIfVisible", "autoFocusImmediately"],
                  enumDescriptions: [D(1248, null), D(1249, null), D(1250, null)],
                  default: "focusIfVisible"
                }
              }
            }
          }]
        },
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyI),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyI)
          },
          weight: 100
        }
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      const i = Q6.get(e);
      if (!i) return;
      const r = n?.focus;
      let s = "focusIfVisible";
      Object.values(ahb).includes(r) ? s = r : typeof r == "boolean" && r && (s = "autoFocusImmediately");
      const o = l => {
          const c = e.getPosition(),
            u = new zt(c.lineNumber, c.column, c.lineNumber, c.column);
          i.showContentHover(u, 1, 2, l);
        },
        a = e.getOption(2) === 2;
      i.isHoverVisible ? s !== "noAutoFocus" ? i.focus() : o(a) : o(a || s === "autoFocusImmediately");
    }
  },
  fgE = class extends xu {
    constructor() {
      super({
        id: mhh,
        label: xt(1253, "Show Definition Preview Hover"),
        precondition: void 0,
        metadata: {
          description: xt(1254, "Show the definition preview hover in the editor.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      if (!n) return;
      const i = e.getPosition();
      if (!i) return;
      const r = new zt(i.lineNumber, i.column, i.lineNumber, i.column),
        s = YXe.get(e);
      if (!s) return;
      s.startFindDefinitionFromCursor(i).then(() => {
        n.showContentHover(r, 1, 2, !0);
      });
    }
  },
  ggE = class extends xu {
    constructor() {
      super({
        id: fhh,
        label: xt(1255, "Hide Hover"),
        alias: "Hide Content Hover",
        precondition: void 0
      });
    }
    run(t, e) {
      Q6.get(e)?.hideContentHover();
    }
  },
  vgE = class extends xu {
    constructor() {
      super({
        id: ghh,
        label: xt(1256, "Scroll Up Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.UpArrow,
          weight: 100
        },
        metadata: {
          description: xt(1257, "Scroll up the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.scrollUp();
    }
  },
  _gE = class extends xu {
    constructor() {
      super({
        id: vhh,
        label: xt(1258, "Scroll Down Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.DownArrow,
          weight: 100
        },
        metadata: {
          description: xt(1259, "Scroll down the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.scrollDown();
    }
  },
  bgE = class extends xu {
    constructor() {
      super({
        id: _hh,
        label: xt(1260, "Scroll Left Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.LeftArrow,
          weight: 100
        },
        metadata: {
          description: xt(1261, "Scroll left the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.scrollLeft();
    }
  },
  ygE = class extends xu {
    constructor() {
      super({
        id: bhh,
        label: xt(1262, "Scroll Right Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.RightArrow,
          weight: 100
        },
        metadata: {
          description: xt(1263, "Scroll right the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.scrollRight();
    }
  },
  SgE = class extends xu {
    constructor() {
      super({
        id: yhh,
        label: xt(1264, "Page Up Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.PageUp,
          secondary: [dt.Alt | Xe.UpArrow],
          weight: 100
        },
        metadata: {
          description: xt(1265, "Page up the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.pageUp();
    }
  },
  kgE = class extends xu {
    constructor() {
      super({
        id: Shh,
        label: xt(1266, "Page Down Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.PageDown,
          secondary: [dt.Alt | Xe.DownArrow],
          weight: 100
        },
        metadata: {
          description: xt(1267, "Page down the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.pageDown();
    }
  },
  wgE = class extends xu {
    constructor() {
      super({
        id: khh,
        label: xt(1268, "Go To Top Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.Home,
          secondary: [dt.CtrlCmd | Xe.UpArrow],
          weight: 100
        },
        metadata: {
          description: xt(1269, "Go to the top of the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.goToTop();
    }
  },
  CgE = class extends xu {
    constructor() {
      super({
        id: whh,
        label: xt(1270, "Go To Bottom Hover"),
        precondition: ui.hoverFocused,
        kbOpts: {
          kbExpr: ui.hoverFocused,
          primary: Xe.End,
          secondary: [dt.CtrlCmd | Xe.DownArrow],
          weight: 100
        },
        metadata: {
          description: xt(1271, "Go to the bottom of the editor hover.")
        }
      });
    }
    run(t, e) {
      const n = Q6.get(e);
      n && n.goToBottom();
    }
  },
  TgE = class extends xu {
    constructor() {
      super({
        id: D8t,
        label: Thh,
        alias: "Increase Hover Verbosity Level",
        precondition: ui.hoverVisible
      });
    }
    run(t, e, n) {
      const i = Q6.get(e);
      if (!i) return;
      const r = n?.index !== void 0 ? n.index : i.focusedHoverPartIndex();
      i.updateHoverVerbosityLevel(D8.Increase, r, n?.focus);
    }
  },
  EgE = class extends xu {
    constructor() {
      super({
        id: N8t,
        label: Ihh,
        alias: "Decrease Hover Verbosity Level",
        precondition: ui.hoverVisible
      });
    }
    run(t, e, n) {
      const i = Q6.get(e);
      if (!i) return;
      const r = n?.index !== void 0 ? n.index : i.focusedHoverPartIndex();
      Q6.get(e)?.updateHoverVerbosityLevel(D8.Decrease, r, n?.focus);
    }
  };
Fd(), Ip(), jl(), SRe(), oui(), E(), qn(), ho(), Xn(), bi(), Oa(), Jke(), Ri(), Ve(), Rr(), Js(), Bf(), jli(), SRe(), Lt(), ds(), nu(), oT(), kc(), zv(), jl(), Ja(), kt(), Vp(), g1(), Ss(), Bg(), E(), qn(), Ri();
function lhb(t, e, n, i, r, s, o, a, l, c) {
  const u = wi("button.fix-in-composer"),
    d = gr(u, wi("span.text"));
  if (d.innerText = t, u.style.border = "none", u.style.borderRadius = "2px", u.style.cursor = "pointer", u.style.padding = "4px 8px", u.style.fontSize = "12px", u.style.display = "inline-flex", u.style.alignItems = "center", u.style.justifyContent = "center", u.style.userSelect = "none", u.style.width = "150px", e ? (u.style.backgroundColor = "var(--vscode-button-background)", u.style.color = "var(--vscode-button-foreground)") : (u.style.backgroundColor = "var(--vscode-button-secondaryBackground)", u.style.color = "var(--vscode-button-secondaryForeground)"), u.style.marginRight = "8px", u.classList.add("fix-in-composer-button-hover"), l) {
    const h = vr ? "Cmd" : "Ctrl";
    u.title = `${h}+click to fix in new chat`;
  }
  return u.onclick = h => {
    const p = !(h.ctrlKey || h.metaKey);
    r.publicLogCapture("Submitted Fix With Agent"), i.trackEvent("hover_bar.submit_fix", {
      useCurrent: p,
      mode: "edit"
    }), n.fixLinterErrorWithAI({
      errorMessage: s,
      editorUri: o,
      range: a,
      addToCurrent: p,
      editor: c
    });
  }, u;
}
Hu(), mI(), jc(), ju(), hle();
var IgE = dt.CtrlCmd | dt.Shift | Xe.KeyE,
  pjR = wvn(IgE, Hf),
  xgE = dt.CtrlCmd | Xe.Backspace,
  mjR = wvn(xgE, Hf),
  hfe = wi,
  AgE = class {
    constructor(t, e, n) {
      this.owner = t, this.range = e, this.marker = n;
    }
    isValidForHoverAnchor(t) {
      return t.type === 1 && this.range.startColumn <= t.range.startColumn && this.range.endColumn >= t.range.endColumn;
    }
  },
  chb = {
    type: 1,
    filter: {
      include: dS.QuickFix
    },
    triggerAction: Bee.QuickFixHover
  },
  j4c = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
      this._editor = t, this._markerDecorationsService = e, this._openerService = n, this._languageFeaturesService = i, this.commandService = r, this.keybindingService = s, this.themeService = o, this._telemetryService = a, this.reactiveStorageService = l, this.instantiationService = c, this.languageService = u, this.composerService = d, this.analyticsService = h, this.backgroundComposerService = p, this.aiService = f, this.selectedContextService = g, this.hoverOrdinal = 1, this.recentMarkerCodeActionsInfo = void 0;
    }
    computeSync(t, e) {
      if (!this._editor.hasModel() || t.type !== 1 && !t.supportsMarkerHover) return [];
      const n = this._editor.getModel(),
        i = t.range.startLineNumber,
        r = n.getLineMaxColumn(i),
        s = [];
      for (const o of e) {
        const a = o.range.startLineNumber === i ? o.range.startColumn : 1,
          l = o.range.endLineNumber === i ? o.range.endColumn : r,
          c = this._markerDecorationsService.getMarker(n.uri, o);
        if (!c) continue;
        const u = new zt(t.range.startLineNumber, a, t.range.startLineNumber, l);
        s.push(new AgE(this, u, c));
      }
      return s;
    }
    renderHoverParts(t, e) {
      if (!e.length) return new iSt([]);
      const n = [];
      e.forEach(s => {
        const o = this._renderMarkerHover(s, t);
        t.fragment.appendChild(o.hoverElement), n.push(o);
      });
      const i = e.length === 1 ? e[0] : e.sort((s, o) => Qu.compare(s.marker.severity, o.marker.severity))[0],
        r = this._renderMarkerStatusbar(t, i);
      return new iSt(n, r);
    }
    getAccessibleContent(t) {
      return t.marker.message;
    }
    _renderMarkerHover(t, e) {
      const n = new Pt(),
        i = document.createElement("div"),
        r = hfe("div.hover-row");
      i.appendChild(r), r.tabIndex = 0;
      const s = gr(r, hfe("div.marker.hover-contents")),
        {
          source: o,
          message: a,
          code: l,
          relatedInformation: c
        } = t.marker;
      this._editor.applyFontInfo(s);
      const u = gr(s, hfe("span"));
      u.style.whiteSpace = "pre-wrap", u.innerText = a;
      const d = hfe("div.fix-buttons-container");
      i.appendChild(d);
      const h = hfe("div.fix-buttons-row");
      d.appendChild(h);
      const p = this.keybindingService.lookupKeybinding(s8a);
      h.appendChild(lhb("Fix with Agent" + (p ? ` (${p.getLabel()})` : ""), !0, this.composerService, this.analyticsService, this._telemetryService, t.marker.message, t.marker.resource.toString(), t.range, !0, this._editor));
      const f = this.backgroundComposerService.bcIdForThisWindow();
      if (f) {
        const y = lhb("Fix in Cloud Agent", !1, this.composerService, this.analyticsService, this._telemetryService, t.marker.message, t.marker.resource.toString(), t.range, !1);
        y.onclick = async () => {
          const S = {
              uri: t.marker.resource
            },
            k = await this.selectedContextService.getCodeChunksFromFileSelections([S]),
            w = new ky({
              text: `For the code present, we get this error:
\`\`\`
${t.marker.message}
\`\`\`
How can I resolve this?`,
              type: qr.HUMAN,
              attachedCodeChunks: k
            });
          try {
            const T = new Eqe({
              bcId: f,
              followupMessage: w,
              synchronous: !0,
              followupSource: Ll.EDITOR
            });
            await (await this.aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(T), this.backgroundComposerService.scrollInWindowBcToBottom();
          } catch (T) {
            console.error("[hover] Failed to submit fix to Background Agent", T);
          }
        }, h.appendChild(y);
      }
      const g = hfe("div.fix-buttons-hint"),
        _ = vr ? "\u2318" : "Ctrl";
      if (g.textContent = `${_}+click to open in new tab`, d.appendChild(g), o || l) if (l && typeof l != "string") {
        const y = hfe("span");
        if (o) {
          const T = gr(y, hfe("span"));
          T.innerText = o;
        }
        const S = gr(y, hfe("a.code-link"));
        S.setAttribute("href", l.target.toString(!0)), n.add(si(S, "click", T => {
          this._openerService.open(l.target, {
            allowCommands: !0
          }), T.preventDefault(), T.stopPropagation();
        }));
        const k = gr(S, hfe("span"));
        k.innerText = l.value;
        const w = gr(s, y);
        w.style.opacity = "0.6", w.style.paddingLeft = "6px";
      } else {
        const y = gr(s, hfe("span"));
        y.style.opacity = "0.6", y.style.paddingLeft = "6px", y.innerText = o && l ? `${o}(${l})` : o || `(${l})`;
      }
      if (TC(c)) for (const {
        message: y,
        resource: S,
        startLineNumber: k,
        startColumn: w
      } of c) {
        const T = gr(s, hfe("div"));
        T.style.marginTop = "8px";
        const I = gr(T, hfe("a"));
        I.innerText = `${Ta(S)}(${k}, ${w}): `, I.style.cursor = "pointer", n.add(si(I, "click", P => {
          if (P.stopPropagation(), P.preventDefault(), this._openerService) {
            const M = {
              selection: {
                startLineNumber: k,
                startColumn: w
              }
            };
            this._openerService.open(S, {
              fromUserGesture: !0,
              editorOptions: M
            }).catch(Sr);
          }
        }));
        const A = gr(T, hfe("span"));
        A.innerText = y, this._editor.applyFontInfo(A);
      }
      return {
        hoverPart: t,
        hoverElement: i,
        dispose: () => n.dispose()
      };
    }
    _renderMarkerStatusbar(t, e) {
      const n = new Pt();
      if (e.marker.severity === Qu.Error || e.marker.severity === Qu.Warning || e.marker.severity === Qu.Info) {
        const i = j3e.get(this._editor);
        i && t.statusBar.addAction({
          label: D(1281, null),
          commandId: shb.ID,
          run: () => {
            t.hide(), i.showAtMarker(e.marker), this._editor.focus();
          }
        });
      }
      if (!this._editor.getOption(96)) {
        const i = t.statusBar.append(hfe("div"));
        this.recentMarkerCodeActionsInfo && (M8t.makeKey(this.recentMarkerCodeActionsInfo.marker) === M8t.makeKey(e.marker) ? this.recentMarkerCodeActionsInfo.hasCodeActions || (i.textContent = D(1282, null)) : this.recentMarkerCodeActionsInfo = void 0);
        const r = this.recentMarkerCodeActionsInfo && !this.recentMarkerCodeActionsInfo.hasCodeActions ? at.None : $l(() => i.textContent = D(1283, null), 200, n);
        i.textContent || (i.textContent = "\xA0");
        const s = this.getCodeActions(e.marker);
        n.add(On(() => s.cancel())), s.then(o => {
          if (r.dispose(), this.recentMarkerCodeActionsInfo = {
            marker: e.marker,
            hasCodeActions: o.validActions.length > 0
          }, !this.recentMarkerCodeActionsInfo.hasCodeActions) {
            o.dispose(), i.textContent = D(1284, null);
            return;
          }
          i.style.display = "none";
          let a = !1;
          n.add(On(() => {
            a || o.dispose();
          })), t.statusBar.addAction({
            label: D(1285, null),
            commandId: RFc,
            run: c => {
              a = !0;
              const u = dfe.get(this._editor),
                d = Ox(c);
              t.hide(), u?.showCodeActions(chb, o, {
                x: d.left,
                y: d.top,
                width: d.width,
                height: d.height
              });
            }
          });
          const l = o.validActions.find(c => c.action.isAI);
          l && t.statusBar.addAction({
            label: l.action.title,
            commandId: l.action.command?.id ?? "",
            run: () => {
              dfe.get(this._editor)?.applyCodeAction(l, !1, !1, gpt.FromProblemsHover);
            }
          });
        }, Sr);
      }
      return n;
    }
    getCodeActions(t) {
      return XE(e => KXe(this._languageFeaturesService.codeActionProvider, this._editor.getModel(), new zt(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn), chb, e));
    }
  };
j4c = Ae([F(1, H_n), F(2, oc), F(3, Dd), F(4, sr), F(5, Nl), F(6, Ul), F(7, Ov), F(8, ia), F(9, _n), F(10, Dh), F(11, ep), F(12, Zr), F(13, XS), F(14, Ql), F(15, TG)], j4c), SEn(), LEl(), TXr(), E(), Lt(), hf(), SEn(), E(), kt(), Ve();
var Uee = Qn("accessibleViewService"),
  Xqs = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(), this.id = t, this.options = e, this.provideContent = n, this.onClose = i, this.verbositySettingKey = r, this.onOpen = s, this.actions = o, this.provideNextContent = a, this.providePreviousContent = l, this.onDidChangeContent = c, this.onKeyDown = u, this.getSymbols = d, this.onDidRequestClearLastProvider = h;
    }
  },
  RgE = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.id = t, this.options = e, this.provideContent = n, this.onClose = i, this.onOpen = r, this.provideNextContent = s, this.providePreviousContent = o, this.actions = a, this.onDidChangeContent = l;
    }
  };
wg(), f1(), kt(), Ey(), bPr(), lf(), gu(), na(), vs(), qt(), Ve(), nu(), oui();
var Qqs;
(t => {
  t.increaseVerbosity = D(1244, null, `<keybinding:${D8t}>`), t.decreaseVerbosity = D(1245, null, `<keybinding:${N8t}>`);
})(Qqs || (Qqs = {}));
var PgE = class {
    constructor() {
      this.type = "view", this.priority = 95, this.name = "hover", this.when = ui.hoverFocused;
    }
    getProvider(t) {
      const e = t.get(Xu),
        n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
      if (!n) throw new Error("No active or focused code editor");
      const i = Q6.get(n);
      if (!i) return;
      const r = t.get(Nl);
      return t.get(_n).createInstance(DgE, r, n, i);
    }
  },
  MgE = class {
    constructor() {
      this.priority = 100, this.name = "hover", this.type = "help", this.when = ui.hoverVisible;
    }
    getProvider(t) {
      const e = t.get(Xu),
        n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
      if (!n) throw new Error("No active or focused code editor");
      const i = Q6.get(n);
      if (i) return t.get(_n).createInstance(dhb, i);
    }
  },
  uhb = class extends at {
    constructor(t) {
      super(), this._hoverController = t, this.id = "hover", this.verbositySettingKey = "accessibility.verbosity.hover", this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._focusedHoverPartIndex = -1;
    }
    onOpen() {
      this._hoverController && (this._hoverController.shouldKeepOpenOnEditorMouseMoveOrLeave = !0, this._focusedHoverPartIndex = this._hoverController.focusedHoverPartIndex(), this._register(this._hoverController.onHoverContentsChanged(() => {
        this._onDidChangeContent.fire();
      })));
    }
    onClose() {
      this._hoverController && (this._focusedHoverPartIndex === -1 ? this._hoverController.focus() : this._hoverController.focusHoverPartWithIndex(this._focusedHoverPartIndex), this._focusedHoverPartIndex = -1, this._hoverController.shouldKeepOpenOnEditorMouseMoveOrLeave = !1);
    }
    provideContentAtIndex(t, e) {
      if (t !== -1) {
        const n = this._hoverController.getAccessibleWidgetContentAtIndex(t);
        if (n === void 0) return "";
        const i = [];
        return e && i.push(...this._descriptionsOfVerbosityActionsForIndex(t)), i.push(n), i.join(`
`);
      } else {
        const n = this._hoverController.getAccessibleWidgetContent();
        if (n === void 0) return "";
        const i = [];
        return i.push(n), i.join(`
`);
      }
    }
    _descriptionsOfVerbosityActionsForIndex(t) {
      const e = [],
        n = this._descriptionOfVerbosityActionForIndex(D8.Increase, t);
      n !== void 0 && e.push(n);
      const i = this._descriptionOfVerbosityActionForIndex(D8.Decrease, t);
      return i !== void 0 && e.push(i), e;
    }
    _descriptionOfVerbosityActionForIndex(t, e) {
      if (this._hoverController.doesHoverAtIndexSupportVerbosityAction(e, t)) switch (t) {
        case D8.Increase:
          return Qqs.increaseVerbosity;
        case D8.Decrease:
          return Qqs.decreaseVerbosity;
      }
    }
  },
  dhb = class extends uhb {
    constructor(t) {
      super(t), this.options = {
        type: "help"
      };
    }
    provideContent() {
      return this.provideContentAtIndex(this._focusedHoverPartIndex, !0);
    }
  },
  DgE = class extends uhb {
    constructor(t, e, n) {
      super(n), this._keybindingService = t, this._editor = e, this.options = {
        type: "view"
      }, this._initializeOptions(this._editor, n);
    }
    provideContent() {
      return this.provideContentAtIndex(this._focusedHoverPartIndex, !1);
    }
    get actions() {
      const t = [];
      return t.push(this._getActionFor(this._editor, D8.Increase)), t.push(this._getActionFor(this._editor, D8.Decrease)), t;
    }
    _getActionFor(t, e) {
      let n, i, r;
      switch (e) {
        case D8.Increase:
          n = D8t, i = Chh, r = yt.add;
          break;
        case D8.Decrease:
          n = N8t, i = Ehh, r = yt.remove;
          break;
      }
      const s = qhh(this._keybindingService, e),
        o = this._hoverController.doesHoverAtIndexSupportVerbosityAction(this._focusedHoverPartIndex, e);
      return new rl(i, s, ni.asClassName(r), o, () => {
        t.getAction(n)?.run({
          index: this._focusedHoverPartIndex,
          focus: !1
        });
      });
    }
    _initializeOptions(t, e) {
      const n = this._register(new dhb(e));
      this.options.language = t.getModel()?.getLanguageId(), this.options.customHelp = () => n.provideContentAtIndex(this._focusedHoverPartIndex, !0);
    }
  },
  NgE = class {
    constructor() {
      this.type = "view", this.priority = 90, this.name = "extension-hover";
    }
    getProvider(t) {
      const n = t.get(XN).getContextViewElement(),
        i = n?.textContent ?? void 0,
        r = t.get(iv);
      if (!(n.classList.contains("accessible-view-container") || !i)) return new Xqs("hover", {
        language: "typescript",
        type: "view"
      }, () => i, () => {
        r.showAndFocusLastHover();
      }, "accessibility.verbosity.hover");
    }
  };
nv(Q6.ID, Q6, 2), nv(wVe.ID, wVe, 2), Il(mgE), Il(fgE), Il(ggE), Il(vgE), Il(_gE), Il(bgE), Il(ygE), Il(SgE), Il(kgE), Il(wgE), Il(CgE), Il(TgE), Il(EgE), rSt.register(Gbn), rSt.register(j4c), Yte((t, e) => {
  const n = t.getColor(Ixr);
  n && (e.addRule(`.monaco-editor .monaco-hover .hover-row:not(:first-child):not(:empty) { border-top: 1px solid ${n.transparent(.5)}; }`), e.addRule(`.monaco-editor .monaco-hover hr { border-top: 1px solid ${n.transparent(.5)}; }`), e.addRule(`.monaco-editor .monaco-hover hr { border-bottom: 0px solid ${n.transparent(.5)}; }`));
}), h8e.register(new PgE()), h8e.register(new MgE()), h8e.register(new NgE()), E(), Ve(), Da(), Fd(), _ai(), Js(), hf(), vD(), Ep(), E();
function pfe(t, e) {
  let n = 0;
  for (let i = 0; i < t.length; i++) t.charAt(i) === "	" ? n += e : n++;
  return n;
}
function Rqi(t, e, n) {
  t = t < 0 ? 0 : t;
  let i = "";
  if (!n) {
    const r = Math.floor(t / e);
    t = t % e;
    for (let s = 0; s < r; s++) i += "	";
  }
  for (let r = 0; r < t; r++) i += " ";
  return i;
}
Lt(), Gu(), xKo(), E(), Da(), _ai(), $j(), lKo(), wy(), EKo();
function hhb(t, e, n, i) {
  if (t.getLineCount() === 1 && t.getLineMaxColumn(1) === 1) return [];
  const r = e.getLanguageConfiguration(t.getLanguageId()).indentRulesSupport;
  if (!r) return [];
  const s = new hxr(t, r, e);
  for (i = Math.min(i, t.getLineCount()); n <= i && s.shouldIgnore(n);) n++;
  if (n > i - 1) return [];
  const {
      tabSize: o,
      indentSize: a,
      insertSpaces: l
    } = t.getOptions(),
    c = (g, _) => (_ = _ || 1, coe.shiftIndent(g, g.length + _, o, a, l)),
    u = (g, _) => (_ = _ || 1, coe.unshiftIndent(g, g.length + _, o, a, l)),
    d = [],
    h = t.getLineContent(n);
  let p = LI(h),
    f = p;
  s.shouldIncrease(n) ? (f = c(f), p = c(p)) : s.shouldIndentNextLine(n) && (f = c(f)), n++;
  for (let g = n; g <= i; g++) {
    if (LgE(t, g)) continue;
    const _ = t.getLineContent(g),
      b = LI(_),
      y = f;
    s.shouldDecrease(g, y) && (f = u(f), p = u(p)), b !== f && d.push(Ak.replaceMove(new _u(g, 1, g, b.length + 1), aKo(f, a, l))), !s.shouldIgnore(g) && (s.shouldIncrease(g, y) ? (p = c(p), f = p) : s.shouldIndentNextLine(g, y) ? f = c(f) : f = p);
  }
  return d;
}
function LgE(t, e) {
  return t.tokenization.isCheapToTokenize(e) ? t.tokenization.getLineTokens(e).getStandardTokenType(0) === 2 : !1;
}
AY();
var phb = class Npy extends xu {
  constructor() {
    super({
      id: Npy.ID,
      label: xt(1290, "Convert Indentation to Spaces"),
      precondition: ui.writable,
      metadata: {
        description: xt(1291, "Convert the tab indentation to spaces.")
      }
    });
  }
  run(e, n) {
    const i = n.getModel();
    if (!i) return;
    const r = i.getOptions(),
      s = n.getSelection();
    if (!s) return;
    const o = new jgE(s, r.tabSize);
    n.pushUndoStop(), n.executeCommands(this.id, [o]), n.pushUndoStop(), i.updateOptions({
      insertSpaces: !0
    });
  }
};
phb.ID = "editor.action.indentationToSpaces";
var mhb = phb,
  fhb = class Lpy extends xu {
    constructor() {
      super({
        id: Lpy.ID,
        label: xt(1292, "Convert Indentation to Tabs"),
        precondition: ui.writable,
        metadata: {
          description: xt(1293, "Convert the spaces indentation to tabs.")
        }
      });
    }
    run(e, n) {
      const i = n.getModel();
      if (!i) return;
      const r = i.getOptions(),
        s = n.getSelection();
      if (!s) return;
      const o = new $gE(s, r.tabSize);
      n.pushUndoStop(), n.executeCommands(this.id, [o]), n.pushUndoStop(), i.updateOptions({
        insertSpaces: !1
      });
    }
  };
fhb.ID = "editor.action.indentationToTabs";
var ghb = fhb,
  $4c = class extends xu {
    constructor(t, e, n) {
      super(n), this.insertSpaces = t, this.displaySizeOnly = e;
    }
    run(t, e) {
      const n = t.get(Pl),
        i = t.get(ld),
        r = e.getModel();
      if (!r) return;
      const s = i.getCreationOptions(r.getLanguageId(), r.uri, r.isForSimpleWidget),
        o = r.getOptions(),
        a = [1, 2, 3, 4, 5, 6, 7, 8].map(c => ({
          id: c.toString(),
          label: c.toString(),
          description: c === s.tabSize && c === o.tabSize ? D(1286, null) : c === s.tabSize ? D(1287, null) : c === o.tabSize ? D(1288, null) : void 0
        })),
        l = Math.min(r.getOptions().tabSize - 1, 7);
      setTimeout(() => {
        n.pick(a, {
          placeHolder: D(1289, null),
          activeItem: a[l]
        }).then(c => {
          if (c && r && !r.isDisposed()) {
            const u = parseInt(c.label, 10);
            this.displaySizeOnly ? r.updateOptions({
              tabSize: u
            }) : r.updateOptions({
              tabSize: u,
              indentSize: u,
              insertSpaces: this.insertSpaces
            });
          }
        });
      }, 50);
    }
  },
  vhb = class Opy extends $4c {
    constructor() {
      super(!1, !1, {
        id: Opy.ID,
        label: xt(1294, "Indent Using Tabs"),
        precondition: void 0,
        metadata: {
          description: xt(1295, "Use indentation with tabs.")
        }
      });
    }
  };
vhb.ID = "editor.action.indentUsingTabs";
var _hb = vhb,
  bhb = class Fpy extends $4c {
    constructor() {
      super(!0, !1, {
        id: Fpy.ID,
        label: xt(1296, "Indent Using Spaces"),
        precondition: void 0,
        metadata: {
          description: xt(1297, "Use indentation with spaces.")
        }
      });
    }
  };
bhb.ID = "editor.action.indentUsingSpaces";
var yhb = bhb,
  Shb = class Bpy extends $4c {
    constructor() {
      super(!0, !0, {
        id: Bpy.ID,
        label: xt(1298, "Change Tab Display Size"),
        precondition: void 0,
        metadata: {
          description: xt(1299, "Change the space size equivalent of the tab.")
        }
      });
    }
  };
Shb.ID = "editor.action.changeTabDisplaySize";
var khb = Shb,
  whb = class Upy extends xu {
    constructor() {
      super({
        id: Upy.ID,
        label: xt(1300, "Detect Indentation from Content"),
        precondition: void 0,
        metadata: {
          description: xt(1301, "Detect the indentation from content.")
        }
      });
    }
    run(e, n) {
      const i = e.get(ld),
        r = n.getModel();
      if (!r) return;
      const s = i.getCreationOptions(r.getLanguageId(), r.uri, r.isForSimpleWidget);
      r.detectIndentation(s.insertSpaces, s.tabSize);
    }
  };
whb.ID = "editor.action.detectIndentation";