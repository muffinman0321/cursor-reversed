function KXf(t) {
  const e = new Uint32Array(ZS0(t));
  let n = 0;
  if (e[n++] = t.id, t.type === "full") e[n++] = 1, e[n++] = t.data.length, e.set(t.data, n), n += t.data.length;else {
    e[n++] = 2, e[n++] = t.deltas.length;
    for (const i of t.deltas) e[n++] = i.start, e[n++] = i.deleteCount, i.data ? (e[n++] = i.data.length, e.set(i.data, n), n += i.data.length) : e[n++] = 0;
  }
  return XS0(e);
}
function ZS0(t) {
  let e = 0;
  if (e += 2, t.type === "full") e += 1 + t.data.length;else {
    e += 1, e += 3 * t.deltas.length;
    for (const n of t.deltas) n.data && (e += n.data.length);
  }
  return e;
}
function YXf(t) {
  const e = QS0(t);
  let n = 0;
  const i = e[n++];
  if (e[n++] === 1) {
    const a = e[n++],
      l = e.subarray(n, n + a);
    return n += a, {
      id: i,
      type: "full",
      data: l
    };
  }
  const s = e[n++],
    o = [];
  for (let a = 0; a < s; a++) {
    const l = e[n++],
      c = e[n++],
      u = e[n++];
    let d;
    u > 0 && (d = e.subarray(n, n + u), n += u), o[a] = {
      start: l,
      deleteCount: c,
      data: d
    };
  }
  return {
    id: i,
    type: "delta",
    deltas: o
  };
}
var XXf = L({
  "semanticTokensDto.js"() {
    "use strict";

    E(), za(), Ri();
  }
});
function g_s(t) {
  return t && !!t.data;
}
function QXf(t) {
  return t && Array.isArray(t.edits);
}
function ZXf(t, e) {
  return t.has(e);
}
function JS0(t, e) {
  const n = t.orderedGroups(e);
  return n.length > 0 ? n[0] : [];
}
async function JXf(t, e, n, i, r) {
  const s = JS0(t, e),
    o = await Promise.all(s.map(async a => {
      let l,
        c = null;
      try {
        l = await a.provideDocumentSemanticTokens(e, a === n ? i : null, r);
      } catch (u) {
        c = u, l = null;
      }
      return (!l || !g_s(l) && !QXf(l)) && (l = null), new tQf(a, l, c);
    }));
  for (const a of o) {
    if (a.error) throw a.error;
    if (a.tokens) return a;
  }
  return o.length > 0 ? o[0] : null;
}
function ek0(t, e) {
  const n = t.orderedGroups(e);
  return n.length > 0 ? n[0] : null;
}
function tk0(t, e) {
  return t.has(e);
}
function eQf(t, e) {
  const n = t.orderedGroups(e);
  return n.length > 0 ? n[0] : [];
}
async function UEl(t, e, n, i) {
  const r = eQf(t, e),
    s = await Promise.all(r.map(async o => {
      let a;
      try {
        a = await o.provideDocumentRangeSemanticTokens(e, n, i);
      } catch (l) {
        aP(l), a = null;
      }
      return (!a || !g_s(a)) && (a = null), new nQf(o, a);
    }));
  for (const o of s) if (o.tokens) return o;
  return s.length > 0 ? s[0] : null;
}
var tQf,
  nQf,
  iQf = L({
    "getSemanticTokens.js"() {
      "use strict";

      E(), fo(), bi(), Sn(), Ep(), ds(), Eo(), XXf(), Js(), Bf(), tQf = class {
        constructor(t, e, n) {
          this.provider = t, this.tokens = e, this.error = n;
        }
      }, nQf = class {
        constructor(t, e) {
          this.provider = t, this.tokens = e;
        }
      }, us.registerCommand("_provideDocumentSemanticTokensLegend", async (t, ...e) => {
        const [n] = e;
        Gv(n instanceof st);
        const i = t.get(ld).getModel(n);
        if (!i) return;
        const {
            documentSemanticTokensProvider: r
          } = t.get(Dd),
          s = ek0(r, i);
        return s ? s[0].getLegend() : t.get(sr).executeCommand("_provideDocumentRangeSemanticTokensLegend", n);
      }), us.registerCommand("_provideDocumentSemanticTokens", async (t, ...e) => {
        const [n] = e;
        Gv(n instanceof st);
        const i = t.get(ld).getModel(n);
        if (!i) return;
        const {
          documentSemanticTokensProvider: r
        } = t.get(Dd);
        if (!ZXf(r, i)) return t.get(sr).executeCommand("_provideDocumentRangeSemanticTokens", n, i.getFullModelRange());
        const s = await JXf(r, i, null, null, Qs.None);
        if (!s) return;
        const {
          provider: o,
          tokens: a
        } = s;
        if (!a || !g_s(a)) return;
        const l = KXf({
          id: 0,
          type: "full",
          data: a.data
        });
        return a.resultId && o.releaseDocumentSemanticTokens(a.resultId), l;
      }), us.registerCommand("_provideDocumentRangeSemanticTokensLegend", async (t, ...e) => {
        const [n, i] = e;
        Gv(n instanceof st);
        const r = t.get(ld).getModel(n);
        if (!r) return;
        const {
            documentRangeSemanticTokensProvider: s
          } = t.get(Dd),
          o = eQf(s, r);
        if (o.length === 0) return;
        if (o.length === 1) return o[0].getLegend();
        if (!i || !zt.isIRange(i)) return console.warn("provideDocumentRangeSemanticTokensLegend might be out-of-sync with provideDocumentRangeSemanticTokens unless a range argument is passed in"), o[0].getLegend();
        const a = await UEl(s, r, zt.lift(i), Qs.None);
        if (a) return a.provider.getLegend();
      }), us.registerCommand("_provideDocumentRangeSemanticTokens", async (t, ...e) => {
        const [n, i] = e;
        Gv(n instanceof st), Gv(zt.isIRange(i));
        const r = t.get(ld).getModel(n);
        if (!r) return;
        const {
            documentRangeSemanticTokensProvider: s
          } = t.get(Dd),
          o = await UEl(s, r, zt.lift(i), Qs.None);
        if (!(!o || !o.tokens)) return KXf({
          id: 0,
          type: "full",
          data: o.tokens.data
        });
      });
    }
  }),
  DMi,
  jEl = L({
    "semanticTokensStyling.js"() {
      "use strict";

      E(), kt(), DMi = Qn("semanticTokensStylingService");
    }
  });
function v_s(t, e, n) {
  const i = n.getValue(NMi, {
    overrideIdentifier: t.getLanguageId(),
    resource: t.uri
  })?.enabled;
  return typeof i == "boolean" ? i : e.getColorTheme().semanticHighlighting;
}
var NMi,
  $El = L({
    "semanticTokensConfig.js"() {
      "use strict";

      E(), NMi = "editor.semanticHighlighting";
    }
  }),
  nxt,
  rQf = L({
    "viewportSemanticTokens.js"() {
      "use strict";

      E(), Xn(), Ve(), Fd(), iQf(), $El(), BEl(), ur(), jl(), MHe(), GN(), Bf(), jEl(), nxt = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._semanticTokensStylingService = e, this._themeService = n, this._configurationService = i, this._editor = t, this._provider = s.documentRangeSemanticTokensProvider, this._debounceInformation = r.for(this._provider, "DocumentRangeSemanticTokens", {
            min: 100,
            max: 500
          }), this._tokenizeViewport = this._register(new Wu(() => this._tokenizeViewportNow(), 100)), this._outstandingRequests = [];
          const o = () => {
            this._editor.hasModel() && this._tokenizeViewport.schedule(this._debounceInformation.get(this._editor.getModel()));
          };
          this._register(this._editor.onDidScrollChange(() => {
            o();
          })), this._register(this._editor.onDidChangeModel(() => {
            this._cancelAll(), o();
          })), this._register(this._editor.onDidChangeModelContent(a => {
            this._cancelAll(), o();
          })), this._register(this._provider.onDidChange(() => {
            this._cancelAll(), o();
          })), this._register(this._configurationService.onDidChangeConfiguration(a => {
            a.affectsConfiguration(NMi) && (this._cancelAll(), o());
          })), this._register(this._themeService.onDidColorThemeChange(() => {
            this._cancelAll(), o();
          })), o();
        }
        static get(t) {
          return t.getContribution(nxt.ID);
        }
        _cancelAll() {
          for (const t of this._outstandingRequests) t.cancel();
          this._outstandingRequests = [];
        }
        _removeOutstandingRequest(t) {
          for (let e = 0, n = this._outstandingRequests.length; e < n; e++) if (this._outstandingRequests[e] === t) {
            this._outstandingRequests.splice(e, 1);
            return;
          }
        }
        _tokenizeViewportNow() {
          if (!this._editor.hasModel()) return;
          const t = this._editor.getModel();
          if (t.tokenization.hasCompleteSemanticTokens()) return;
          if (!v_s(t, this._themeService, this._configurationService)) {
            t.tokenization.hasSomeSemanticTokens() && t.tokenization.setSemanticTokens(null, !1);
            return;
          }
          if (!tk0(this._provider, t)) {
            t.tokenization.hasSomeSemanticTokens() && t.tokenization.setSemanticTokens(null, !1);
            return;
          }
          const e = this._editor.getVisibleRangesPlusViewportAboveBelow();
          this._outstandingRequests = this._outstandingRequests.concat(e.map(n => this._requestRange(t, n)));
        }
        _requestRange(t, e) {
          const n = t.getVersionId(),
            i = XE(s => Promise.resolve(UEl(this._provider, t, e, s))),
            r = new eT(!1);
          return i.then(s => {
            if (this._debounceInformation.update(t, r.elapsed()), !s || !s.tokens || t.isDisposed() || t.getVersionId() !== n) return;
            const {
                provider: o,
                tokens: a
              } = s,
              l = this._semanticTokensStylingService.getStyling(o);
            t.tokenization.setPartialSemanticTokens(e, GXf(a, l, t.getLanguageId()));
          }).then(() => this._removeOutstandingRequest(i), () => this._removeOutstandingRequest(i)), i;
        }
      }, nxt.ID = "editor.contrib.viewportSemanticTokens", nxt = Ae([F(1, DMi), F(2, Ul), F(3, fi), F(4, E0e), F(5, Dd)], nxt), nv(nxt.ID, nxt, 1);
    }
  }),
  nk0 = L({
    "hoverWidget.css"() {}
  }),
  __s,
  sQf,
  b_s = L({
    "selectionHoverActions.js"() {
      "use strict";

      E(), Un(), kt(), Bg(), __s = Qn("selectionHoverActions"), sQf = class {
        constructor() {
          this.addToChat = {
            commandId: Gki,
            label: "Add to Chat",
            acceptsSelectionRange: !1
          }, this.secondary = void 0, this.showsQuickEdit = !0, this.hidesWhileCppSuggests = !0, this.anchorsToSelectionEnd = !1;
        }
      }, Cn(__s, sQf, 1);
    }
  });
function ik0(t) {
  const e = rk0(t) - 80;
  let i = t.getOption(52).spaceWidth;
  return Math.floor(e / i);
}
function rk0(t) {
  let e = t.getLayoutInfo(),
    n = e.width - 50,
    i = e.decorationsWidth + e.verticalScrollbarWidth;
  return n - i;
}
var oQf,
  fXt,
  y_s,
  sk0 = L({
    "hoverWidget.js"() {
      "use strict";

      E(), qn(), lO(), qt(), Ve(), nk0(), ba(), ds(), nu(), Ja(), Ss(), b_s(), oQf = 3, (t => {
        let e;
        (i => {
          i[i.Hidden = 0] = "Hidden", i[i.Showing = 1] = "Showing";
        })(e = t.Type || (t.Type = {})), t.Hidden = {
          type: 0
        };
        class n {
          constructor(r, s) {
            this.editorPosition = r, this.widgetPosition = s, this.type = 1;
          }
        }
        t.Showing = n;
      })(fXt || (fXt = {})), y_s = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._editor = t, this.keybindingService = e, this.reactiveStorageService = i, this.cppService = r, this.hoverActions = s, this._onClick = this._register(new Ze()), this.onClick = this._onClick.event, this._state = fXt.Hidden, this.isWordWrap = !1, this._domNode = wi("div.cursorHoverWidget"), this._buttonContainer = gr(this._domNode, wi("div.buttonContainer"));
          const {
            addToChat: o,
            secondary: a
          } = this.hoverActions;
          this._addToChatButton = this._createButton(this._buttonContainer, o.commandId, o.label, void 0, o.keybindingLabel), a && (this._secondaryDivider = gr(this._buttonContainer, wi("span.cursorHoverWidgetDivider")), this._secondaryButton = this._createButton(this._buttonContainer, a.commandId, a.label, void 0, a.keybindingLabel)), this.hoverActions.showsQuickEdit && !t.getIsMultiDiffEditor?.() && (this._quickEditButton = this._createButton(this._buttonContainer, gtt, "Quick Edit")), this._register(dM.ignoreTarget(this._domNode)), this._editor.addContentWidget(this), this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), this._register(this.cppService.suggestion.event(() => {
            this.update();
          })), this.update(), this._register(this._editor.onDidChangeModelContent(c => {
            const u = this._editor.getModel();
            (this.state.type !== 1 || !u || this.state.editorPosition.lineNumber >= u.getLineCount()) && this.hide();
          })), this._quickEditButton && this._register(Uvn(this._quickEditButton, c => {
            if (this.state.type !== 1) return;
            c.stopPropagation(), this._editor.focus();
            const u = this._editor.getSelection();
            n.executeCommand(gtt, u ? {
              overrideRange: u
            } : void 0).then(() => {});
          }));
          const l = (c, u) => {
            this._register(Uvn(c, d => {
              if (this.state.type !== 1) return;
              d.preventDefault(), d.stopPropagation(), this._editor.focus();
              const h = this._editor.getSelection();
              n.executeCommand(u.commandId, u.acceptsSelectionRange && h ? {
                overrideRange: h
              } : void 0);
            }));
          };
          l(this._addToChatButton, o), this._secondaryButton && a && l(this._secondaryButton, a), this._register(si(this._domNode, "mouseenter", c => {
            (c.buttons & 1) === 1 && this.hide();
          })), this._register(this._editor.onDidBlurEditorText(() => this.hide()));
        }
        _createButton(t, e, n, i, r) {
          const s = gr(t, wi("button.hoverButton")),
            o = gr(s, wi("span.text"));
          o.textContent = n;
          const a = gr(s, wi("span.commandHelpText"));
          i = i ?? this.keybindingService.lookupKeybinding(e);
          const l = r ?? i?.getLabel() ?? "";
          return a.textContent = l, s;
        }
        dispose() {
          super.dispose(), this._editor.removeContentWidget(this);
        }
        getId() {
          return "HoverWidget";
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._state.type === 1 ? this._state.widgetPosition : null;
        }
        updateShowingElements() {
          const t = this._editor.getModel();
          if (!t) return;
          const e = this.cppService.suggestion.value,
            n = e !== void 0 && e.uri.toString() === t.uri.toString();
          if (n && this.hoverActions.hidesWhileCppSuggests ? this._buttonContainer.style.display = "none" : this._buttonContainer.style.display = "flex", this._quickEditButton) {
            const i = this._editor.getOption(96);
            this._quickEditButton.style.display = i || n ? "none" : "";
          }
          if (this._secondaryButton) {
            const i = this.hoverActions.secondary?.isAvailable?.() ?? !0;
            this._secondaryDivider && (this._secondaryDivider.style.display = i ? "" : "none"), this._secondaryButton.style.display = i ? "" : "none";
          }
        }
        update() {
          const t = this._editor.getModel();
          if (!t) return this.hide();
          let e = Number.MAX_VALUE;
          const n = this._editor.getSelection();
          if (n === null || n.isEmpty()) return this.hide();
          if (!this._editor.hasTextFocus() && !this._editor.hasWidgetFocus()) return this.hide();
          this.updateShowingElements();
          const i = this._editor.getPosition();
          if (!i) return this.hide();
          if (this.hoverActions.anchorsToSelectionEnd) {
            const f = Math.max(1, Math.min(t.getLineCount(), n.positionLineNumber)),
              g = Math.max(1, n.positionColumn),
              _ = f > oQf;
            this.state = new fXt.Showing(n.getPosition(), {
              position: {
                lineNumber: f,
                column: g
              },
              preference: [_ ? 1 : 2]
            }), this._editor.layoutContentWidget(this);
            return;
          }
          let r = Math.max(1, Math.min(t.getLineCount(), i.lineNumber < 4 ? n.endLineNumber + 3 : i.lineNumber - 2)),
            s = i.column;
          const o = 25,
            a = Math.max(i.lineNumber - 2, Math.floor(n.endLineNumber + n.startLineNumber) / 2 - 1),
            l = this.isWordWrap ? 3 : 2,
            c = Math.max(1, i.lineNumber - l),
            u = Math.min(t.getLineCount() - 1, i.lineNumber + l);
          let d = 1;
          const h = ik0(this._editor) - 10,
            p = (f, g, _, b) => {
              if (_ !== f || t.getLineLength(Math.max(1, _)) >= h) return;
              const y = Math.abs(g - 5) + Math.abs(f - a) * o;
              y < e && (e = y, r = _, s = g, d = b);
            };
          for (let f = c; f <= u; f++) {
            let g = 0,
              _ = 0;
            for (let b = f - 2; b <= f; b++) {
              const y = t.getLineLength(Math.max(1, b));
              y > g && (g = y, _ = b);
            }
            p(f, g, _, 1), g = 0, _ = 0;
            for (let b = f; b <= f + 2; b++) {
              const y = t.getLineLength(Math.min(t.getLineCount(), b));
              y > g && (g = y, _ = b);
            }
            p(f, g, _, 2), g = 0, _ = 0;
            for (let b = f - 1; b <= f + 1; b++) {
              const y = t.getLineLength(Math.max(1, Math.min(t.getLineCount(), b)));
              y > g && (g = y, _ = b);
            }
            p(f, g, _, 0);
          }
          this.state = new fXt.Showing(i, {
            position: {
              lineNumber: r,
              column: s + 2
            },
            preference: [d]
          }), this._editor.layoutContentWidget(this);
        }
        hide() {
          this.state !== fXt.Hidden && (this.state = fXt.Hidden, this._editor.layoutContentWidget(this));
        }
        get state() {
          return this._state;
        }
        set state(t) {
          this._state = t, this._updateHoverTitleAndIcon();
        }
        _updateHoverTitleAndIcon() {}
        set title(t) {
          this._domNode.title = t;
        }
      }, y_s = Ae([F(1, Nl), F(2, sr), F(3, ia), F(4, p$), F(5, __s)], y_s);
    }
  }),
  nct,
  aQf = L({
    "hoverContributions.js"() {
      "use strict";

      E(), Fd(), cP(), Ve(), ur(), Vi(), kt(), oT(), Ja(), hf(), Bf(), sk0(), nct = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this.contextKeyService = n, this._instantiationService = i, this._reactiveStorageService = s, this.configurationService = o, this.deactivated = !1, this._isMouseDown = !1, this._editor = t, this._register(this._editor.onDidChangeModel(() => this.update())), this._register(this._editor.onDidChangeModelLanguage(() => this.update())), this._register(this._editor.onDidBlurEditorText(() => this.update())), this._register(this._editor.onDidBlurEditorWidget(() => this.update())), this._register(this._editor.onDidChangeCursorPosition(() => this.update())), this._register(this._editor.onMouseDown(() => {
            this._isMouseDown = !0, this.update();
          })), this._register(this._editor.onMouseUp(() => {
            this._isMouseDown = !1, this.update();
          })), this._widget = new A1(() => {
            const l = this._register(i.createInstance(y_s, this._editor));
            return this._register(l.onClick(c => {})), l;
          }), this._register(n.onDidChangeContext(l => {
            l.affectsSome(new Set([ui.hasActivelyGeneratingDiff.key])) && ui.hasActivelyGeneratingDiff.getValue(n) && this._widget.value.hide();
          })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.reactiveStorageRoot.onChangeEffect({
            deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip],
            onChange: () => {
              this.update();
            }
          });
          const a = () => {
            const l = this._editor.getOptions(),
              c = l.get(142),
              u = c === "inherit" ? l.get(141) : c,
              h = (u === "inherit" ? l.get(137) : u) !== "off";
            this._widget.value.isWordWrap = h;
          };
          if (a(), this._register(this._editor.onDidChangeConfiguration(l => {
            a();
          })), this.update(), !t.shouldShowHover) {
            this.deactivated = !0;
            return;
          }
        }
        static get(t) {
          return t.getContribution(nct.ID);
        }
        _getRangeOfSelectionUnlessWhitespaceEnclosed() {
          if (!this._editor.hasModel()) return;
          const t = this._editor.getModel(),
            e = this._editor.getSelection();
          if (e.isEmpty()) {
            const {
                lineNumber: n,
                column: i
              } = e.getPosition(),
              r = t.getLineContent(n);
            if (r.length === 0) return;
            if (i === 1) {
              if (/\s/.test(r[0])) return;
            } else if (i === t.getLineMaxColumn(n)) {
              if (/\s/.test(r[r.length - 1])) return;
            } else if (/\s/.test(r[i - 2]) && /\s/.test(r[i - 1])) return;
          }
          return e;
        }
        update() {
          if (!this._editor.shouldShowHover || this.deactivated) return;
          if (this._editor.getModel()) {
            const e = this._getRangeOfSelectionUnlessWhitespaceEnclosed(),
              n = e !== void 0 && !e.isEmpty();
            !this._isMouseDown && n && this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip !== !0 ? this._widget.value.update() : this._widget.value.hide();
          }
        }
        hideHoverWidget() {
          this.deactivated || this._widget.value.hide();
        }
      }, nct.ID = "editor.contrib.hoverController", nct = Ae([F(1, q3), F(2, Dr), F(3, _n), F(4, Dd), F(5, ia), F(6, fi)], nct), nv(nct.ID, nct, 3);
    }
  }),
  ict,
  LMi = L({
    "menuPreventer.js"() {
      "use strict";

      E(), Oa(), Ve(), Fd(), ict = class extends at {
        constructor(t) {
          super(), this._editor = t, this._altListeningMouse = !1, this._altMouseTriggered = !1, this._register(this._editor.onMouseDown(e => {
            this._altListeningMouse && (this._altMouseTriggered = !0);
          })), this._register(this._editor.onKeyDown(e => {
            e.equals(dt.Alt) && (this._altListeningMouse || (this._altMouseTriggered = !1), this._altListeningMouse = !0);
          })), this._register(this._editor.onKeyUp(e => {
            e.equals(dt.Alt) && (this._altMouseTriggered && e.preventDefault(), this._altListeningMouse = !1, this._altMouseTriggered = !1);
          }));
        }
      }, ict.ID = "editor.contrib.menuPreventer", nv(ict.ID, ict, 2);
    }
  }),
  lQf,
  cQf = L({
    "constants.js"() {
      "use strict";

      E(), lQf = new Map();
    }
  });
function ok0(t) {
  const e = {},
    n = t.split(";");
  for (const i of n) if (i !== "") {
    const [r, s] = i.split(/:([^]+)/);
    e[r.trim()] = s.trim();
  }
  return e;
}
function uQf(t, e) {
  const n = t.getFirstChild();
  if (n && SCt(n)) {
    const i = n.getChildren(),
      r = e.getNodes();
    return r.length && HIt(r[0]) && i.length && i[0] === r[0];
  }
  return !1;
}
var S_s = L({
  "utils.js"() {
    "use strict";

    E(), GIt(), UA(), cQf();
  }
});
function ak0(t, e) {
  return t.__first = e.__first, t.__last = e.__last, t.__size = e.__size, t.__format = e.__format, t.__indent = e.__indent, t.__dir = e.__dir, t;
}
function lk0(t, e) {
  return t.__format = e.__format, t.__style = e.__style, t.__mode = e.__mode, t.__detail = e.__detail, t;
}
function dQf(t) {
  const e = t.getLatest(),
    i = e.constructor.clone(e);
  return i.__parent = e.__parent, i.__next = e.__next, i.__prev = e.__prev, Kc(e) && Kc(i) ? ak0(i, e) : Au(e) && Au(i) ? lk0(i, e) : i;
}
function hQf(t, e, n = e.isSelected()) {
  if (n && !e.isSegmented() && !e.isToken() && (Pc(t) || hqt(t))) {
    const i = t.anchor.getNode(),
      r = t.focus.getNode(),
      s = e.is(i),
      o = e.is(r);
    if (s || o) {
      const a = t.isBackward(),
        [l, c] = t.getCharacterOffsets(),
        u = i.is(r),
        d = e.is(a ? r : i),
        h = e.is(a ? i : r);
      let p = 0,
        f;
      if (u) p = l > c ? c : l, f = l > c ? l : c;else if (d) p = a ? c : l, f = void 0;else if (h) {
        const g = a ? l : c;
        p = 0, f = g;
      }
      return e.__text = e.__text.slice(p, f), e;
    }
  }
  return e;
}
function k_s(t) {
  const e = new Set();
  for (const i of t.getNodes()) e.add(i.__key);
  const n = Pc(t) && t.anchor.type === "element" && t.focus.type === "element" && t.anchor.key === t.focus.key && t.anchor.offset === t.focus.offset;
  return i => n && !Au(i) ? !1 : e.has(i.__key);
}
function ck0(t) {
  const e = t.getStyle(),
    n = ok0(e);
  lQf.set(e, n);
}
var uk0 = L({
  "lexical-node.js"() {
    "use strict";

    E(), UA(), cQf(), S_s();
  }
});
function w_s(t, e) {
  const n = F0i(t.focus, e);
  return CM(n) && !n.isIsolated() || Kc(n) && !n.isInline() && !n.canBeEmpty();
}
function dk0(t, e, n, i) {
  t.modify(e ? "extend" : "move", n, i);
}
function hk0(t) {
  const e = t.anchor.getNode();
  return (Lae(e) ? e : e.getParentOrThrow()).getDirection() === "rtl";
}
function C_s(t, e, n) {
  const i = hk0(t);
  dk0(t, e, n ? !i : i, "character");
}
function pQf(t) {
  const e = t.anchor,
    n = t.focus,
    s = e.getNode().getTopLevelElementOrThrow().getParentOrThrow();
  let o = s.getFirstDescendant(),
    a = s.getLastDescendant(),
    l = "element",
    c = "element",
    u = 0;
  Au(o) ? l = "text" : !Kc(o) && o !== null && (o = o.getParentOrThrow()), Au(a) ? (c = "text", u = a.getTextContentSize()) : Kc(a) ? u = a.getChildrenSize() : a !== null && (a = a.getParentOrThrow(), u = a.getChildrenSize()), o && a && (e.set(o.getKey(), 0, l), n.set(a.getKey(), u, c));
}
var mQf = L({
    "range-selection.js"() {
      "use strict";

      E(), UA(), S_s();
    }
  }),
  OMi = L({
    "api.js"() {
      "use strict";

      E(), uk0(), mQf(), S_s();
    }
  });
function pk0(t, e, ...n) {
  if (!t) throw new Error(e);
}
function FMi(t, e) {
  return t !== null ? Object.getPrototypeOf(t).constructor.name === e.name : !1;
}
function HEl(t, ...e) {
  e.forEach(n => {
    if (typeof n == "string") {
      const i = n.split(" ").filter(r => r !== "");
      t.classList.add(...i);
    }
  });
}
function fQf(t, ...e) {
  e.forEach(n => {
    typeof n == "string" && t.classList.remove(...n.split(" "));
  });
}
function mk0(t, e) {
  let n = t;
  for (; n != null;) {
    if (n instanceof e) return n;
    n = n.getParent();
  }
  return null;
}
function WEl(t) {
  const e = rct(t, n => Kc(n) && !n.isInline());
  return Kc(e) || pk0(!1, "Expected node %s to have closest block element node.", t.__key), e;
}
function rct(t, e) {
  let n = t;
  for (; n !== fg() && n != null;) {
    if (e(n)) return n;
    n = n.getParent();
  }
  return null;
}
function IMe(...t) {
  return () => {
    t.forEach(e => e());
  };
}
function fk0(t) {
  const e = ku();
  if (Pc(e)) {
    const {
        focus: n
      } = e,
      i = n.getNode(),
      r = n.offset;
    if (hpe(i)) {
      const s = i.getChildAtIndex(r);
      s == null ? i.append(t) : s.insertBefore(t), t.selectNext();
    } else {
      let s, o;
      Au(i) ? (s = i.getParentOrThrow(), o = i.getIndexWithinParent(), r > 0 && (o += 1, i.splitText(r))) : (s = i, o = r);
      const [, a] = etm(s, o);
      a.insertBefore(t), a.selectStart();
    }
  } else {
    if (upe(e) || hqt(e)) {
      const i = e.getNodes();
      i[i.length - 1].getTopLevelElementOrThrow().insertAfter(t);
    } else fg().append(t);
    const n = TM();
    t.insertAfter(n), n.select();
  }
  return t.getLatest();
}
function gXt(t) {
  return t.nodeType === 1;
}
var AX = L({
  "api.js"() {
    "use strict";

    E(), OMi(), UA();
  }
});
function gk0(t, e, n) {
  const i = t._nodeMap,
    r = [];
  for (const s of e) {
    const o = i.get(s);
    o !== void 0 && r.push(o);
  }
  for (const [s, o] of n) {
    if (!o) continue;
    const a = i.get(s);
    a !== void 0 && !Lae(a) && r.push(a);
  }
  return r;
}
function vk0(t, e, n, i, r) {
  if (t === null || n.size === 0 && i.size === 0 && !r) return xMe;
  const s = e._selection,
    o = t._selection;
  if (r) return _Qf;
  if (!Pc(s) || !Pc(o) || !o.isCollapsed() || !s.isCollapsed()) return xMe;
  const a = gk0(e, n, i);
  if (a.length === 0) return xMe;
  if (a.length > 1) {
    const b = e._nodeMap,
      y = b.get(s.anchor.key),
      S = b.get(o.anchor.key);
    return y && S && !t._nodeMap.has(y.__key) && Au(y) && y.__text.length === 1 && s.anchor.offset === 1 ? GEl : xMe;
  }
  const l = a[0],
    c = t._nodeMap.get(l.__key);
  if (!Au(c) || !Au(l) || c.__mode !== l.__mode) return xMe;
  const u = c.__text,
    d = l.__text;
  if (u === d) return xMe;
  const h = s.anchor,
    p = o.anchor;
  if (h.key !== p.key || h.type !== "text") return xMe;
  const f = h.offset,
    g = p.offset,
    _ = d.length - u.length;
  return _ === 1 && g === f - 1 ? GEl : _ === -1 && g === f + 1 ? bQf : _ === -1 && g === f ? yQf : xMe;
}
function _k0(t, e, n) {
  const i = e._nodeMap.get(t),
    r = n._nodeMap.get(t),
    s = e._selection,
    o = n._selection;
  let a = !1;
  return Pc(s) && Pc(o) && (a = s.anchor.type === "element" && s.focus.type === "element" && o.anchor.type === "text" && o.focus.type === "text"), !a && Au(i) && Au(r) ? i.__type === r.__type && i.__text === r.__text && i.__mode === r.__mode && i.__detail === r.__detail && i.__style === r.__style && i.__format === r.__format && i.__parent === r.__parent : !1;
}
function gQf(t, e) {
  let n = Date.now(),
    i = xMe;
  return (r, s, o, a, l, c) => {
    const u = Date.now();
    if (c.has("historic")) return i = xMe, n = u, jMi;
    const d = vk0(r, s, a, l, t.isComposing()),
      h = (() => {
        const p = o === null || o.editor === t,
          f = c.has("history-push");
        if (!f && p && c.has("history-merge")) return BMi;
        if (r === null) return UMi;
        const _ = s._selection;
        if (!(a.size > 0 || l.size > 0)) return _ !== null ? BMi : jMi;
        if (f === !1 && d !== xMe && d === i && u < n + e && p) return BMi;
        if (a.size === 1) {
          const y = Array.from(a)[0];
          if (_k0(y, r, s)) return BMi;
        }
        return UMi;
      })();
    return n = u, i = d, h;
  };
}
function T_s(t, e) {
  const n = e.redoStack,
    i = e.undoStack;
  if (n.length !== 0) {
    const r = e.current;
    r !== null && (i.push(r), t.dispatchCommand(wqt, !0));
    const s = n.pop();
    n.length === 0 && t.dispatchCommand(kqt, !1), e.current = s || null, s && t.setEditorState(s.editorState, {
      tag: "historic"
    });
  }
}
function E_s(t, e) {
  const n = e.redoStack,
    i = e.undoStack;
  if (i.length !== 0) {
    const s = e.current,
      o = i.pop();
    s !== null && (n.push(s), t.dispatchCommand(kqt, !0)), i.length === 0 && t.dispatchCommand(wqt, !1), e.current = o || null, o && t.setEditorState(o.editorState, {
      tag: "historic"
    });
  }
}
function I_s(t) {
  t.undoStack = [], t.redoStack = [], t.current = null;
}
function bk0(t, e, n) {
  const i = gQf(t, n),
    r = ({
      editorState: a,
      prevEditorState: l,
      dirtyLeaves: c,
      dirtyElements: u,
      tags: d
    }) => {
      if (d.has("composer-autocomplete-ghost")) return;
      const h = e.current,
        p = e.redoStack,
        f = e.undoStack,
        g = h === null ? null : h.editorState;
      if (h !== null && a === g) return;
      const _ = i(l, a, h, c, u, d);
      if (_ === UMi) p.length !== 0 && (e.redoStack = [], t.dispatchCommand(kqt, !1)), h !== null && (f.push({
        ...h
      }), t.dispatchCommand(wqt, !0));else if (_ === jMi) return;
      e.current = {
        editor: t,
        editorState: a
      };
    },
    s = IMe(t.registerCommand(ICt, () => (E_s(t, e), !0), mb), t.registerCommand(xCt, () => (T_s(t, e), !0), mb), t.registerCommand(Jja, () => (I_s(e), !1), mb), t.registerCommand(xQr, () => (I_s(e), t.dispatchCommand(kqt, !1), t.dispatchCommand(wqt, !1), !0), mb), t.registerUpdateListener(r)),
    o = t.registerUpdateListener(r);
  return () => {
    s(), o();
  };
}
function yk0(t, e, n, i, r, s) {
  const o = gQf(t, n),
    a = ({
      editorState: u,
      prevEditorState: d,
      dirtyLeaves: h,
      dirtyElements: p,
      tags: f
    }) => {
      if (f.has("composer-autocomplete-ghost")) return;
      const g = e.current,
        _ = e.redoStack,
        b = e.undoStack,
        y = g === null ? null : g.editorState;
      if (g !== null && u === y) return;
      const S = o(d, u, g, h, p, f);
      if (S === UMi) _.length !== 0 && (e.redoStack = [], t.dispatchCommand(kqt, !1)), g !== null && (b.push({
        ...g
      }), t.dispatchCommand(wqt, !0), s({
        historyState: e,
        undo: k => E_s(k, e),
        redo: k => T_s(k, e)
      }));else if (S === jMi) return;
      e.current = {
        editor: t,
        editorState: u
      };
    },
    l = IMe(t.registerCommand(ICt, () => (i(), !0), mb), t.registerCommand(xCt, () => (r(), !0), mb), t.registerCommand(Jja, () => (I_s(e), !1), mb), t.registerCommand(xQr, () => (I_s(e), t.dispatchCommand(kqt, !1), t.dispatchCommand(wqt, !1), !0), mb), t.registerUpdateListener(a)),
    c = t.registerUpdateListener(a);
  return () => {
    l(), c();
  };
}
function vQf() {
  return {
    current: null,
    redoStack: [],
    undoStack: []
  };
}
var BMi,
  UMi,
  jMi,
  xMe,
  _Qf,
  GEl,
  bQf,
  yQf,
  x_s = L({
    "api.js"() {
      "use strict";

      E(), AX(), UA(), BMi = 0, UMi = 1, jMi = 2, xMe = 0, _Qf = 1, GEl = 2, bQf = 3, yQf = 4;
    }
  });
function Sk0({
  path: t,
  isFolder: e,
  isGlass: n
}) {
  if (e) return {
    kind: "seti"
  };
  const i = zjt({
    filenameOrExt: t,
    preferred: n ? "cursor-mixed" : "seti"
  });
  return i.variant === "seti" ? {
    kind: "seti"
  } : {
    kind: "cursor",
    iconName: i.iconName,
    unicode: ane(i.iconName, i.style),
    color: NSn(i.color)
  };
}
function kk0(t) {
  return t ? "var(--vscode-activityWarningBadge-background)" : "var(--vscode-errorForeground)";
}