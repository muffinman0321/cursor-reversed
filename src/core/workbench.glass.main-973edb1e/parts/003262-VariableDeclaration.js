var tgE = class {
    constructor(t, e, n) {
      this.owner = t, this.range = e, this.controller = n;
    }
    isValidForHoverAnchor(t) {
      return t.type === 1 && this.range.startColumn <= t.range.startColumn && this.range.endColumn >= t.range.endColumn;
    }
  },
  R4c = class {
    constructor(t, e, n, i, r, s) {
      this._editor = t, this._languageService = e, this._openerService = n, this.accessibilityService = i, this._instantiationService = r, this._telemetryService = s, this.hoverOrdinal = 4;
    }
    suggestHoverAnchor(t) {
      const e = $R.get(this._editor);
      if (!e) return null;
      const n = t.target;
      if (n.type === 8) {
        const i = n.detail;
        if (e.shouldShowHoverAtViewZone(i.viewZoneId)) return new jbn(1e3, this, zt.fromPositions(this._editor.getModel().validatePosition(i.positionBefore || i.position)), t.event.posx, t.event.posy, !1);
      }
      if (n.type === 7 && e.shouldShowHoverAt(n.range)) return new jbn(1e3, this, n.range, t.event.posx, t.event.posy, !1);
      if (n.type === 6 && n.detail.mightBeForeignElement && e.shouldShowHoverAt(n.range)) return new jbn(1e3, this, n.range, t.event.posx, t.event.posy, !1);
      if (n.type === 9 && n.element) {
        const i = fCt.getWarningWidgetContext(n.element);
        if (i && e.shouldShowHoverAt(i.range)) return new jbn(1e3, this, i.range, t.event.posx, t.event.posy, !1);
      }
      return null;
    }
    computeSync(t, e) {
      if (this._editor.getOption(64).showToolbar !== "onHover") return [];
      const n = $R.get(this._editor);
      return n && n.shouldShowHoverAt(t.range) ? [new tgE(this, t.range, n)] : [];
    }
    renderHoverParts(t, e) {
      const n = new Pt(),
        i = e[0];
      this.accessibilityService.isScreenReaderOptimized() && !this._editor.getOption(8) && n.add(this.renderScreenReaderText(t, i));
      const r = i.controller.model.get(),
        s = document.createElement("div");
      t.fragment.appendChild(s), n.add(BI((a, l) => {
        const c = l.add(this._instantiationService.createInstance(I0e.hot.read(a), this._editor, !1, _E(null), r.selectedInlineCompletionIndex, r.inlineCompletionsCount, r.activeCommands, r.warning, () => {
          t.onContentsChanged();
        }));
        s.replaceChildren(c.getDomNode());
      })), r.triggerExplicitly();
      const o = {
        hoverPart: i,
        hoverElement: s,
        dispose() {
          n.dispose();
        }
      };
      return new iSt([o]);
    }
    getAccessibleContent(t) {
      return D(1346, null);
    }
    renderScreenReaderText(t, e) {
      const n = new Pt(),
        i = wi,
        r = i("div.hover-row.markdown-hover"),
        s = gr(r, i("div.hover-contents", {
          "aria-live": "assertive"
        })),
        o = new FY({
          editor: this._editor
        }, this._languageService, this._openerService),
        a = l => {
          const c = D(1347, null),
            u = n.add(o.render(new zg().appendText(c).appendCodeblock("text", l), {
              asyncRenderCallback: () => {
                s.className = "hover-contents code-hover-contents", t.onContentsChanged();
              }
            }));
          s.replaceChildren(u.element);
        };
      return n.add(eh(l => {
        const c = e.controller.model.read(l)?.primaryGhostText.read(l);
        if (c) {
          const u = this._editor.getModel().getLineContent(c.lineNumber);
          a(c.renderForScreenReader(u));
        } else yE(s);
      })), t.fragment.appendChild(r), n;
    }
  };
R4c = Ae([F(1, Dh), F(2, oc), F(3, Q1), F(4, _n), F(5, Ov)], R4c), E(), qt(), lf(), y0i(), Vi(), Ve(), IZ(), Gci(), Lt();
var ngE = class {
    constructor() {
      this.type = "view", this.priority = 95, this.name = "inline-completions", this.when = ft.or(VS.inlineSuggestionVisible, VS.inlineEditVisible);
    }
    getProvider(t) {
      const e = t.get(Xu),
        n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
      if (!n) return;
      const i = $R.get(n)?.model.get();
      if (i?.state.get()) return new igE(n, i);
    }
  },
  igE = class extends at {
    constructor(t, e) {
      super(), this._editor = t, this._model = e, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this.id = "inlineCompletions", this.verbositySettingKey = "accessibility.verbosity.inlineCompletions", this.options = {
        language: this._editor.getModel()?.getLanguageId() ?? void 0,
        type: "view"
      };
    }
    provideContent() {
      const t = this._model.state.get();
      if (!t) throw new Error("Inline completion is visible but state is not available");
      if (t.kind === "ghostText") {
        const e = this._model.textModel.getLineContent(t.primaryGhostText.lineNumber),
          n = t.primaryGhostText.renderForScreenReader(e);
        if (!n) throw new Error("Inline completion is visible but ghost text is not available");
        return e + n;
      } else {
        const e = new I8t(this._model.textModel),
          n = Rdb.fromTextEdit(new mhe(t.edits), e);
        return D(1353, null) + `
` + n.humanReadablePatch(e.getLines());
      }
    }
    provideNextContent() {
      this._model.next().then(() => this._onDidChangeContent.fire());
    }
    providePreviousContent() {
      this._model.previous().then(() => this._onDidChangeContent.fire());
    }
    onClose() {
      this._model.stop(), this._editor.focus();
    }
  };
E(), Ve(), Qc(), ds(), kt(), Ey(), Bf();
var XDt = class extends at {
  constructor(t, e) {
    super(), this.instantiationService = e, XDt.isFirst && (XDt.isFirst = !1, this.instantiationService.createInstance(P4c));
  }
};
XDt.ID = "editor.contrib.inlineEditsAdapter", XDt.isFirst = !0, XDt = Ae([F(1, _n)], XDt);
var P4c = class extends at {
  constructor(t, e) {
    super(), this._languageFeaturesService = t, this._commandService = e;
    const n = SW("didChangeSignal", this._languageFeaturesService.inlineEditProvider.onDidChange);
    this._register(BI((i, r) => {
      n.read(i), r.add(this._languageFeaturesService.inlineCompletionsProvider.register("*", {
        async provideInlineCompletions(s, o, a, l) {
          if (!a.includeInlineEdits) return;
          const c = t.inlineEditProvider.all(s),
            d = (await Promise.all(c.map(async h => {
              const p = await h.provideInlineEdit(s, {
                triggerKind: yXo.Automatic,
                requestUuid: a.requestUuid
              }, l);
              if (p) return {
                result: p,
                provider: h
              };
            }))).filter(h => !!h);
          return {
            edits: d,
            items: d.map(h => ({
              range: h.result.range,
              showRange: h.result.showRange,
              insertText: h.result.text,
              command: h.result.accepted,
              shownCommand: h.result.shown,
              action: h.result.action,
              isInlineEdit: !0,
              edit: h.result
            })),
            commands: d.flatMap(h => h.result.commands ?? []),
            enableForwardStability: !0
          };
        },
        handleRejection: (s, o) => {
          o.edit.rejected && this._commandService.executeCommand(o.edit.rejected.id, ...(o.edit.rejected.arguments ?? []));
        },
        freeInlineCompletions(s) {
          for (const o of s.edits) o.provider.freeInlineEdit(o.result);
        },
        toString() {
          return "InlineEditsAdapter";
        }
      }));
    }));
  }
};
P4c = Ae([F(0, Dd), F(1, sr)], P4c), nv(XDt.ID, XDt, 3), nv($R.ID, _db($R.hot), 3), Il(GfE), Il(qfE), Zc(new zfE()), Il(HfE), Il(WfE), Il(VfE), Il(KfE), Il(YfE), Il(ZfE), Il(A4c), Il(QfE), Il(XfE), Ht(JfE), Il(egE), rSt.register(R4c), h8e.register(new ngE()), rta(), U8a(), E(), Xn(), bi(), Rk(), Ve(), M6e(), Fd(), Js(), Vp(), Pm(), APr(), Yve(), Lt(), Vi(), U8a(), cCt(), Bf(), AC();
var YXe = class {
  constructor(t, e, n, i) {
    this.textModelResolverService = e, this.languageService = n, this.languageFeaturesService = i, this.toUnhook = new Pt(), this.toUnhookForKeyboard = new Pt(), this.currentWordAtPosition = null, this.previousPromise = null, this.editor = t, this.linkDecorations = this.editor.createDecorationsCollection();
    const r = new dui(t);
    this.toUnhook.add(r), this.toUnhook.add(r.onMouseMoveOrRelevantKeyDown(([s, o]) => {
      this.startFindDefinitionFromMouse(s, o ?? void 0);
    })), this.toUnhook.add(r.onExecute(s => {
      this.isEnabled(s) && this.gotoDefinition(s.target.position, s.hasSideBySideModifier).catch(o => {
        Sr(o);
      }).finally(() => {
        this.removeLinkDecorations();
      });
    })), this.toUnhook.add(r.onCancel(() => {
      this.removeLinkDecorations(), this.currentWordAtPosition = null;
    }));
  }
  static get(t) {
    return t.getContribution(YXe.ID);
  }
  async startFindDefinitionFromCursor(t) {
    await this.startFindDefinition(t), this.toUnhookForKeyboard.add(this.editor.onDidChangeCursorPosition(() => {
      this.currentWordAtPosition = null, this.removeLinkDecorations(), this.toUnhookForKeyboard.clear();
    })), this.toUnhookForKeyboard.add(this.editor.onKeyDown(e => {
      e && (this.currentWordAtPosition = null, this.removeLinkDecorations(), this.toUnhookForKeyboard.clear());
    }));
  }
  startFindDefinitionFromMouse(t, e) {
    if (t.target.type === 9 && this.linkDecorations.length > 0) return;
    if (!this.editor.hasModel() || !this.isEnabled(t, e)) {
      this.currentWordAtPosition = null, this.removeLinkDecorations();
      return;
    }
    const n = t.target.position;
    this.startFindDefinition(n);
  }
  async startFindDefinition(t) {
    this.toUnhookForKeyboard.clear();
    const e = t ? this.editor.getModel()?.getWordAtPosition(t) : null;
    if (!e) {
      this.currentWordAtPosition = null, this.removeLinkDecorations();
      return;
    }
    if (this.currentWordAtPosition && this.currentWordAtPosition.startColumn === e.startColumn && this.currentWordAtPosition.endColumn === e.endColumn && this.currentWordAtPosition.word === e.word) return;
    this.currentWordAtPosition = e;
    const n = new sPr(this.editor, 15);
    this.previousPromise && (this.previousPromise.cancel(), this.previousPromise = null), this.previousPromise = XE(s => this.findDefinition(t, s));
    let i;
    try {
      i = await this.previousPromise;
    } catch (s) {
      Sr(s);
      return;
    }
    if (!i || !i.length || !n.validate(this.editor)) {
      this.removeLinkDecorations();
      return;
    }
    const r = i[0].originSelectionRange ? zt.lift(i[0].originSelectionRange) : new zt(t.lineNumber, e.startColumn, t.lineNumber, e.endColumn);
    if (i.length > 1) {
      let s = r;
      for (const {
        originSelectionRange: o
      } of i) o && (s = zt.plusRange(s, o));
      this.addDecoration(s, new zg().appendText(D(1215, null, i.length)));
    } else {
      const s = i[0];
      return s.uri ? this.textModelResolverService.createModelReference(s.uri).then(o => {
        if (!o.object || !o.object.textEditorModel) {
          o.dispose();
          return;
        }
        const {
            object: {
              textEditorModel: a
            }
          } = o,
          {
            startLineNumber: l
          } = s.range;
        if (l < 1 || l > a.getLineCount()) {
          o.dispose();
          return;
        }
        const c = this.getPreviewValue(a, l, s),
          u = this.languageService.guessLanguageIdByFilepathOrFirstLine(a.uri);
        this.addDecoration(r, c ? new zg().appendCodeblock(u || "", c) : void 0), o.dispose();
      }) : void 0;
    }
  }
  getPreviewValue(t, e, n) {
    let i = n.range;
    return i.endLineNumber - i.startLineNumber >= YXe.MAX_SOURCE_PREVIEW_LINES && (i = this.getPreviewRangeBasedOnIndentation(t, e)), i = t.validateRange(i), this.stripIndentationFromPreviewRange(t, e, i);
  }
  stripIndentationFromPreviewRange(t, e, n) {
    let r = t.getLineFirstNonWhitespaceColumn(e);
    for (let o = e + 1; o < n.endLineNumber; o++) {
      const a = t.getLineFirstNonWhitespaceColumn(o);
      r = Math.min(r, a);
    }
    return t.getValueInRange(n).replace(new RegExp(`^\\s{${r - 1}}`, "gm"), "").trim();
  }
  getPreviewRangeBasedOnIndentation(t, e) {
    const n = t.getLineFirstNonWhitespaceColumn(e),
      i = Math.min(t.getLineCount(), e + YXe.MAX_SOURCE_PREVIEW_LINES);
    let r = e + 1;
    for (; r < i; r++) {
      const s = t.getLineFirstNonWhitespaceColumn(r);
      if (n === s) break;
    }
    return new zt(e, 1, r + 1, 1);
  }
  addDecoration(t, e) {
    const n = {
      range: t,
      options: {
        description: "goto-definition-link",
        inlineClassName: "goto-definition-link",
        hoverMessage: e
      }
    };
    this.linkDecorations.set([n]);
  }
  removeLinkDecorations() {
    this.linkDecorations.clear();
  }
  isEnabled(t, e) {
    return this.editor.hasModel() && t.isLeftClick && t.isNoneOrSingleMouseDown && t.target.type === 6 && !(t.target.detail.injectedText?.options instanceof O_n) && (t.hasTriggerModifier || (e ? e.keyCodeIsTriggerKey : !1)) && this.languageFeaturesService.definitionProvider.has(this.editor.getModel());
  }
  findDefinition(t, e) {
    const n = this.editor.getModel();
    return n ? mot(this.languageFeaturesService.definitionProvider, n, t, !1, e) : Promise.resolve(null);
  }
  gotoDefinition(t, e) {
    return this.editor.setPosition(t), this.editor.invokeWithinContext(n => {
      const i = !e && this.editor.getOption(93) && !this.isInPeekEditor(n);
      return new bEn({
        openToSide: e,
        openInPeek: i,
        muteMessage: !0
      }, {
        title: {
          value: "",
          original: ""
        },
        id: "",
        precondition: void 0
      }).run(n);
    });
  }
  isInPeekEditor(t) {
    const e = t.get(Dr);
    return qj.inPeekEditor.getValue(e);
  }
  dispose() {
    this.toUnhook.dispose(), this.toUnhookForKeyboard.dispose();
  }
};
YXe.ID = "editor.contrib.gotodefinitionatposition", YXe.MAX_SOURCE_PREVIEW_LINES = 8, YXe = Ae([F(1, zh), F(2, Dh), F(3, Dd)], YXe), nv(YXe.ID, YXe, 2), E(), vs(), Oa(), Ve(), Fd(), lf(), qc(), Js(), hf(), E(), ho(), qt(), Ve(), v8(), Da(), Sn(), Js(), Un(), kt(), oT(), ur(), Rr();
var ehb = class {
    constructor(t, e, n) {
      this.marker = t, this.index = e, this.total = n;
    }
  },
  M4c = class {
    constructor(t, e, n) {
      this._markerService = e, this._configService = n, this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._dispoables = new Pt(), this._markers = [], this._nextIdx = -1, st.isUri(t) ? this._resourceFilter = o => o.toString() === t.toString() : t && (this._resourceFilter = t);
      const i = this._configService.getValue("problems.sortOrder"),
        r = (o, a) => {
          let l = cZ(o.resource.toString(), a.resource.toString());
          return l === 0 && (i === "position" ? l = zt.compareRangesUsingStarts(o, a) || Qu.compare(o.severity, a.severity) : l = Qu.compare(o.severity, a.severity) || zt.compareRangesUsingStarts(o, a)), l;
        },
        s = () => {
          let o = this._markerService.read({
            resource: st.isUri(t) ? t : void 0,
            severities: Qu.Error | Qu.Warning | Qu.Info | Qu.AI
          });
          return typeof t == "function" && (o = o.filter(a => this._resourceFilter(a.resource))), o.sort(r), dm(o, this._markers, (a, l) => a.resource.toString() === l.resource.toString() && a.startLineNumber === l.startLineNumber && a.startColumn === l.startColumn && a.endLineNumber === l.endLineNumber && a.endColumn === l.endColumn && a.severity === l.severity && a.message === l.message) ? !1 : (this._markers = o, !0);
        };
      s(), this._dispoables.add(e.onMarkerChanged(o => {
        (!this._resourceFilter || o.some(a => this._resourceFilter(a))) && s() && (this._nextIdx = -1, this._onDidChange.fire());
      }));
    }
    dispose() {
      this._dispoables.dispose(), this._onDidChange.dispose();
    }
    matches(t) {
      return !this._resourceFilter && !t ? !0 : !this._resourceFilter || !t ? !1 : this._resourceFilter(t);
    }
    get selected() {
      const t = this._markers[this._nextIdx];
      return t && new ehb(t, this._nextIdx + 1, this._markers.length);
    }
    _initIdx(t, e, n, i) {
      let r = this._markers.findIndex(s => Xc(s.resource, t.uri));
      if (r < 0) r = Jhd(this._markers.length, s => cZ(this._markers[s].resource.toString(), t.uri.toString())), r < 0 && (r = ~r), n ? this._nextIdx = r : this._nextIdx = (this._markers.length + r - 1) % this._markers.length;else {
        let s = !1,
          o = !1;
        for (let a = r; a < this._markers.length; a++) {
          let l = zt.lift(this._markers[a]);
          if (l.isEmpty()) {
            const c = t.getWordAtPosition(l.getStartPosition());
            c && (l = new zt(l.startLineNumber, c.startColumn, l.startLineNumber, c.endColumn));
          }
          if (e && (l.containsPosition(e) || !i && e.isBeforeOrEqual(l.getStartPosition()))) {
            this._nextIdx = a, s = !0, o = !l.containsPosition(e);
            break;
          }
          if (this._markers[a].resource.toString() !== t.uri.toString()) break;
        }
        if (s) o && !n && (this._nextIdx -= 1);else {
          if (i) return this._initIdx(t, e, n, !1);
          this._nextIdx = n ? 0 : this._markers.length - 1;
        }
      }
      this._nextIdx < 0 && (this._nextIdx = this._markers.length - 1);
    }
    resetIndex() {
      this._nextIdx = -1;
    }
    move(t, e, n, i) {
      if (this._markers.length === 0) return !1;
      const r = this._nextIdx;
      return this._nextIdx === -1 ? this._initIdx(e, n, t, i) : t ? this._nextIdx = (this._nextIdx + 1) % this._markers.length : t || (this._nextIdx = (this._nextIdx - 1 + this._markers.length) % this._markers.length), r !== this._nextIdx;
    }
    find(t, e) {
      let n = this._markers.findIndex(i => i.resource.toString() === t.toString());
      if (!(n < 0)) {
        for (; n < this._markers.length; n++) if (zt.containsPosition(this._markers[n], e)) return new ehb(this._markers[n], n + 1, this._markers.length);
      }
    }
  };
M4c = Ae([F(1, q3), F(2, fi)], M4c);
var thb = Qn("IMarkerNavigationService"),
  D4c = class {
    constructor(t, e) {
      this._markerService = t, this._configService = e, this._provider = new WN();
    }
    registerProvider(t) {
      const e = this._provider.unshift(t);
      return On(() => e());
    }
    getMarkerList(t) {
      for (const e of this._provider) {
        const n = e.getMarkerList(t);
        if (n) return n;
      }
      return new M4c(t, this._markerService, this._configService);
    }
  };
D4c = Ae([F(0, q3), F(1, fi)], D4c), Cn(thb, D4c, 1), Lt(), ss(), Vi(), kt(), v_(), E(), qn(), aB(), ho(), pb(), qt(), Ve(), Rr(), Xte(), Da(), Js(), Vp(), Yve(), Lt(), RC(), ss(), Vi(), kt(), Xf(), oT(), kc(), E(), vs(), na(), rb();
var N4c;
(t => {
  function e(n) {
    switch (n) {
      case Wa.Ignore:
        return "severity-ignore " + ni.asClassName(yt.info);
      case Wa.Info:
        return ni.asClassName(yt.info);
      case Wa.Warning:
        return ni.asClassName(yt.warning);
      case Wa.Error:
        return ni.asClassName(yt.error);
      case Wa.Success:
        return ni.asClassName(yt.pass);
      default:
        return "";
    }
  }
  t.className = e;
})(N4c || (N4c = {})), Ip(), jl();
var rgE = class {
    constructor(t, e, n, i, r, s, o, a) {
      this.relayout = i, this._openerService = r, this._labelService = s, this.languageService = o, this.instantiationService = a, this._lines = 0, this._longestLineLength = 0, this._relatedDiagnostics = new WeakMap(), this._disposables = new Pt(), this._editor = e;
      const l = document.createElement("div");
      l.className = "descriptioncontainer", this._messageBlock = document.createElement("div"), this._messageBlock.classList.add("message"), this._messageBlock.setAttribute("aria-live", "assertive"), this._messageBlock.setAttribute("role", "alert"), l.appendChild(this._messageBlock), this._relatedBlock = document.createElement("div"), l.appendChild(this._relatedBlock), this._disposables.add(X0(this._relatedBlock, "click", c => {
        c.preventDefault();
        const u = this._relatedDiagnostics.get(c.target);
        u && n(u);
      })), this._scrollable = new nRr(l, {
        horizontal: oO.Auto,
        vertical: oO.Auto,
        useShadows: !1,
        horizontalScrollbarSize: 6,
        verticalScrollbarSize: 6
      }), t.appendChild(this._scrollable.getDomNode()), this._disposables.add(this._scrollable.onScroll(c => {
        l.style.left = `-${c.scrollLeft}px`, l.style.top = `-${c.scrollTop}px`;
      })), this._disposables.add(this._scrollable);
    }
    dispose() {
      this.solidDisposable?.dispose(), Bc(this._disposables);
    }
    update(t) {
      this.solidDisposable?.dispose();
      const {
        source: e,
        message: n,
        relatedInformation: i,
        code: r
      } = t;
      let s = (e?.length || 0) + 2;
      r && (typeof r == "string" ? s += r.length : s += r.value.length);
      const o = C0(n);
      this._lines = o.length, this._longestLineLength = 0;
      for (const d of o) this._longestLineLength = Math.max(d.length + s, this._longestLineLength);
      ay(this._messageBlock), this._messageBlock.setAttribute("aria-label", this.getAriaLabel(t)), this._editor.applyFontInfo(this._messageBlock);
      let a = this._messageBlock;
      for (const d of o) a = document.createElement("div"), a.innerText = d, d === "" && (a.style.height = this._messageBlock.style.lineHeight), this._messageBlock.appendChild(a);
      if (e || r) {
        const d = document.createElement("span");
        if (d.classList.add("details"), a.appendChild(d), e) {
          const h = document.createElement("span");
          h.innerText = e, h.classList.add("source"), d.appendChild(h);
        }
        if (r) if (typeof r == "string") {
          const h = document.createElement("span");
          h.innerText = `(${r})`, h.classList.add("code"), d.appendChild(h);
        } else {
          this._codeLink = wi("a.code-link"), this._codeLink.setAttribute("href", `${r.target.toString()}`), this._codeLink.onclick = p => {
            this._openerService.open(r.target, {
              allowCommands: !0
            }), p.preventDefault(), p.stopPropagation();
          };
          const h = gr(this._codeLink, wi("span"));
          h.innerText = r.value, d.appendChild(this._codeLink);
        }
      }
      if (ay(this._relatedBlock), this._editor.applyFontInfo(this._relatedBlock), TC(i)) {
        const d = this._relatedBlock.appendChild(document.createElement("div"));
        d.style.paddingTop = `${Math.floor(this._editor.getOption(68) * .66)}px`, this._lines += 1;
        for (const h of i) {
          const p = document.createElement("div"),
            f = document.createElement("a");
          f.classList.add("filename"), f.innerText = `${this._labelService.getUriBasenameLabel(h.resource)}(${h.startLineNumber}, ${h.startColumn}): `, f.title = this._labelService.getUriLabel(h.resource), this._relatedDiagnostics.set(f, h);
          const g = document.createElement("span");
          g.innerText = h.message, p.appendChild(f), p.appendChild(g), this._lines += 1, d.appendChild(p);
        }
      }
      const l = this._editor.getOption(52),
        c = Math.ceil(l.typicalFullwidthCharacterWidth * this._longestLineLength * .75),
        u = l.lineHeight * this._lines;
      this._scrollable.setScrollDimensions({
        scrollWidth: c,
        scrollHeight: u
      });
    }
    layout(t, e) {
      this._scrollable.getDomNode().style.height = `${t}px`, this._scrollable.getDomNode().style.width = `${e}px`, this._scrollable.setScrollDimensions({
        width: e,
        height: t
      });
    }
    getHeightInLines() {
      return Math.min(17, this._lines);
    }
    getAriaLabel(t) {
      let e = "";
      switch (t.severity) {
        case Qu.Error:
          e = D(1162, null);
          break;
        case Qu.Warning:
          e = D(1163, null);
          break;
        case Qu.Info:
          e = D(1164, null);
          break;
        case Qu.Hint:
          e = D(1165, null);
          break;
      }
      let n = D(1166, null, e, t.startLineNumber + ":" + t.startColumn);
      const i = this._editor.getModel();
      return i && t.startLineNumber <= i.getLineCount() && t.startLineNumber >= 1 && (n = `${i.getLineContent(t.startLineNumber)}, ${n}`), n;
    }
  },
  Nrn = class extends Znt {
    constructor(t, e, n, i, r, s, o, a) {
      super(t, {
        showArrow: !0,
        showFrame: !0,
        isAccessible: !0,
        frameWidth: 1
      }, r), this._themeService = e, this._openerService = n, this._menuService = i, this._contextKeyService = s, this._labelService = o, this.languageService = a, this._callOnDispose = new Pt(), this._onDidSelectRelatedInformation = new Ze(), this.onDidSelectRelatedInformation = this._onDidSelectRelatedInformation.event, this._severity = Qu.Warning, this._backgroundColor = hs.white, this._applyTheme(e.getColorTheme()), this._callOnDispose.add(e.onDidColorThemeChange(this._applyTheme.bind(this))), this.create();
    }
    _applyTheme(t) {
      this._backgroundColor = t.getColor(lgE);
      let e = L4c,
        n = sgE;
      this._severity === Qu.Warning ? (e = Yqs, n = ogE) : this._severity === Qu.Info && (e = O4c, n = agE);
      const i = t.getColor(e),
        r = t.getColor(n);
      this.style({
        arrowColor: i,
        frameColor: i,
        headerBackgroundColor: r,
        primaryHeadingColor: t.getColor(O8t),
        secondaryHeadingColor: t.getColor(F8t)
      });
    }
    _applyStyles() {
      this._parentContainer && (this._parentContainer.style.backgroundColor = this._backgroundColor ? this._backgroundColor.toString() : ""), super._applyStyles();
    }
    dispose() {
      this._callOnDispose.dispose(), super.dispose();
    }
    focus() {
      this._parentContainer.focus();
    }
    _fillHead(t) {
      super._fillHead(t), this._disposables.add(this._actionbarWidget.actionRunner.onWillRun(i => this.editor.focus()));
      const e = this._menuService.getMenuActions(Nrn.TitleMenu, this._contextKeyService),
        n = Vnt(e);
      this._actionbarWidget.push(n, {
        label: !1,
        icon: !0,
        index: 0
      });
    }
    _fillTitleIcon(t) {
      this._icon = gr(t, wi(""));
    }
    _fillBody(t) {
      this._parentContainer = t, t.classList.add("marker-widget"), this._parentContainer.tabIndex = 0, this._parentContainer.setAttribute("role", "tooltip"), this._container = document.createElement("div"), t.appendChild(this._container), this._message = new rgE(this._container, this.editor, e => this._onDidSelectRelatedInformation.fire(e), () => this._relayout(), this._openerService, this._labelService, this.languageService, this.instantiationService), this._disposables.add(this._message);
    }
    show() {
      throw new Error("call showAtMarker");
    }
    showAtMarker(t, e, n, i = !1) {
      this._container.classList.remove("stale"), this._message.update(t), this._severity = t.severity, this._applyTheme(this._themeService.getColorTheme());
      const r = zt.lift(t),
        s = this.editor.getPosition(),
        o = s && r.containsPosition(s) ? s : r.getStartPosition();
      super.show(o, this.computeRequiredHeight());
      const a = this.editor.getModel();
      if (a) {
        const l = n > 1 ? D(1167, null, e, n) : D(1168, null, e, n);
        this.setTitle(Ta(a.uri), l);
      }
      this._icon.className = `codicon ${N4c.className(Qu.toSeverity(this._severity))}`, i ? this.editor.revealPositionInCenterIfOutsideViewport(o, 0) : this.editor.revealPositionNearTop(o, 0), this.editor.focus();
    }
    updateMarker(t) {
      this._container.classList.remove("stale"), this._message.update(t);
    }
    showStale() {
      this._container.classList.add("stale"), this._relayout();
    }
    _doLayoutBody(t, e) {
      super._doLayoutBody(t, e), this._heightInPixel = t, this._message.layout(t, e), this._container.style.height = `${t}px`;
    }
    _onWidth(t) {
      this._message.layout(this._heightInPixel, t);
    }
    _relayout() {
      super._relayout(this.computeRequiredHeight());
    }
    computeRequiredHeight() {
      return 3 + this._message.getHeightInLines();
    }
  };
Nrn.TitleMenu = new Nt("gotoErrorTitleMenu"), Nrn = Ae([F(1, Ul), F(2, oc), F(3, Db), F(4, _n), F(5, Dr), F(6, Kp), F(7, Dh)], Nrn);
var nhb = Eai(L7t, NZd),
  ihb = Eai(Kte, r_n),
  rhb = Eai(c0e, s_n),
  L4c = bn("editorMarkerNavigationError.background", {
    dark: nhb,
    light: nhb,
    hcDark: Id,
    hcLight: Id
  }, D(1169, null)),
  sgE = bn("editorMarkerNavigationError.headerBackground", {
    dark: lu(L4c, .1),
    light: lu(L4c, .1),
    hcDark: null,
    hcLight: null
  }, D(1170, null)),
  Yqs = bn("editorMarkerNavigationWarning.background", {
    dark: ihb,
    light: ihb,
    hcDark: Id,
    hcLight: Id
  }, D(1171, null)),
  ogE = bn("editorMarkerNavigationWarning.headerBackground", {
    dark: lu(Yqs, .1),
    light: lu(Yqs, .1),
    hcDark: "#0C141F",
    hcLight: lu(Yqs, .2)
  }, D(1172, null)),
  O4c = bn("editorMarkerNavigationInfo.background", {
    dark: rhb,
    light: rhb,
    hcDark: Id,
    hcLight: Id
  }, D(1173, null)),
  agE = bn("editorMarkerNavigationInfo.headerBackground", {
    dark: lu(O4c, .1),
    light: lu(O4c, .1),
    hcDark: null,
    hcLight: null
  }, D(1174, null)),
  lgE = bn("editorMarkerNavigation.background", Jk, D(1175, null));
ba();
var j3e = class {
  constructor(t, e, n, i, r) {
    this._markerNavigationService = e, this._contextKeyService = n, this._editorService = i, this._instantiationService = r, this._sessionDispoables = new Pt(), this._editor = t, this._widgetVisible = ohb.bindTo(this._contextKeyService);
  }
  static get(t) {
    return t.getContribution(j3e.ID);
  }
  dispose() {
    this._cleanUp(), this._sessionDispoables.dispose();
  }
  _cleanUp() {
    this._widgetVisible.reset(), this._sessionDispoables.clear(), this._widget = void 0, this._model = void 0;
  }
  _getOrCreateModel(t) {
    if (this._model && this._model.matches(t)) return this._model;
    let e = !1;
    return this._model && (e = !0, this._cleanUp()), this._model = this._markerNavigationService.getMarkerList(t), e && this._model.move(!0, this._editor.getModel(), this._editor.getPosition()), this._widget = this._instantiationService.createInstance(Nrn, this._editor), this._widget.onDidClose(() => this.close(), this, this._sessionDispoables), this._widgetVisible.set(!0), this._sessionDispoables.add(this._model), this._sessionDispoables.add(this._widget), this._sessionDispoables.add(this._editor.onDidChangeCursorPosition(n => {
      (!this._model?.selected || !zt.containsPosition(this._model?.selected.marker, n.position)) && this._model?.resetIndex();
    })), this._sessionDispoables.add(this._model.onDidChange(() => {
      if (!this._widget || !this._widget.position || !this._model) return;
      const n = this._model.find(this._editor.getModel().uri, this._widget.position);
      n ? this._widget.updateMarker(n.marker) : this._widget.showStale();
    })), this._sessionDispoables.add(this._widget.onDidSelectRelatedInformation(n => {
      this._editorService.openCodeEditor({
        resource: n.resource,
        options: {
          pinned: !0,
          revealIfOpened: !0,
          selection: zt.lift(n).collapseToStart()
        }
      }, this._editor), this.close(!1);
    })), this._sessionDispoables.add(this._editor.onDidChangeModel(() => this._cleanUp())), this._model;
  }
  close(t = !0) {
    this._cleanUp(), t && this._editor.focus();
  }
  showAtMarker(t) {
    if (!this._editor.hasModel()) return;
    const e = this._editor.getModel(),
      n = this._getOrCreateModel(e.uri);
    n.resetIndex(), n.move(!0, e, new rr(t.startLineNumber, t.startColumn), !0), n.selected && this._widget.showAtMarker(n.selected.marker, n.selected.index, n.selected.total);
  }
  async showMarkerAtCursorIfExists() {
    if (!this._editor.hasModel()) return;
    const e = this._getOrCreateModel(this._editor.getModel().uri).find(this._editor.getModel().uri, this._editor.getPosition());
    e && this._widget.showAtMarker(e.marker, e.index, e.total, !0);
  }
  async navigate(t, e) {
    if (!this._editor.hasModel()) return;
    const n = this._editor.getModel(),
      i = this._getOrCreateModel(e ? void 0 : n.uri);
    if (i.move(t, n, this._editor.getPosition()), !!i.selected) if (i.selected.marker.resource.toString() !== n.uri.toString()) {
      this._cleanUp();
      const r = await this._editorService.openCodeEditor({
        resource: i.selected.marker.resource,
        options: {
          pinned: !1,
          revealIfOpened: !0,
          selectionRevealType: 2,
          selection: i.selected.marker
        }
      }, this._editor);
      r && (j3e.get(r)?.close(), j3e.get(r)?.navigate(t, e));
    } else this._widget.showAtMarker(i.selected.marker, i.selected.index, i.selected.total);
  }
};
j3e.ID = "editor.contrib.markerController", j3e = Ae([F(1, thb), F(2, Dr), F(3, Xu), F(4, _n)], j3e);
var Aqi = class extends xu {
    constructor(t, e, n, i = !1) {
      super(n), this._next = t, this._multiFile = e, this._thisMarker = i;
    }
    async run(t, e) {
      e.hasModel() && (this._thisMarker ? await j3e.get(e)?.showMarkerAtCursorIfExists() : await j3e.get(e)?.navigate(this._next, this._multiFile));
    }
  },
  F4c = class Qso extends Aqi {
    constructor() {
      super(!0, !1, {
        id: Qso.ID,
        label: Qso.LABEL,
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: dt.Alt | Xe.F8,
          weight: 100
        },
        menuOpts: {
          menuId: Nrn.TitleMenu,
          title: Qso.LABEL.value,
          icon: Xa("marker-navigation-next", yt.arrowDown, D(1153, null)),
          group: "navigation",
          order: 1
        }
      });
    }
  };
F4c.ID = STd, F4c.LABEL = xt(1158, "Go to Next Problem (Error, Warning, Info)");
var shb = F4c,
  B4c = class Xvu extends Aqi {
    constructor() {
      super(!0, !1, {
        id: Xvu.ID,
        label: Xvu.LABEL,
        alias: "Go to Problem at Cursor (Error, Warning, Info)",
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: dt.CtrlCmd | dt.Alt | Xe.F8,
          weight: 100
        }
      }, !0);
    }
  };
B4c.ID = kTd, B4c.LABEL = D(1154, null);
var cgE = B4c,
  U4c = class Zso extends Aqi {
    constructor() {
      super(!1, !1, {
        id: Zso.ID,
        label: Zso.LABEL,
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: dt.Shift | dt.Alt | Xe.F8,
          weight: 100
        },
        menuOpts: {
          menuId: Nrn.TitleMenu,
          title: Zso.LABEL.value,
          icon: Xa("marker-navigation-previous", yt.arrowUp, D(1155, null)),
          group: "navigation",
          order: 2
        }
      });
    }
  };
U4c.ID = "editor.action.marker.prev", U4c.LABEL = xt(1159, "Go to Previous Problem (Error, Warning, Info)");
var ugE = U4c,
  dgE = class extends Aqi {
    constructor() {
      super(!0, !0, {
        id: "editor.action.marker.nextInFiles",
        label: xt(1160, "Go to Next Problem in Files (Error, Warning, Info)"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: Xe.F8,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarGoMenu,
          title: D(1156, null),
          group: "6_problem_nav",
          order: 1
        }
      });
    }
  },
  hgE = class extends Aqi {
    constructor() {
      super(!1, !0, {
        id: "editor.action.marker.prevInFiles",
        label: xt(1161, "Go to Previous Problem in Files (Error, Warning, Info)"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: dt.Shift | Xe.F8,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarGoMenu,
          title: D(1157, null),
          group: "6_problem_nav",
          order: 2
        }
      });
    }
  };
nv(j3e.ID, j3e, 4), Il(shb), Il(ugE), Il(cgE), Il(dgE), Il(hgE);
var ohb = new pn("markersNavigationVisible", !1),
  pgE = Uj.bindToContribution(j3e.get);
Zc(new pgE({
  id: "closeMarkersNavigation",
  precondition: ohb,
  handler: t => t.close(),
  kbOpts: {
    weight: 150,
    kbExpr: ui.focus,
    primary: Xe.Escape,
    secondary: [dt.Shift | Xe.Escape]
  }
})), jXf(), E(), E(), bPr(), Oa(), Fd(), Js(), hf(), SEn(), Ey(), Lt(), TXr();