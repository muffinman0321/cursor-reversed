var lzs = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this._editor = t, this.codeEditorService = e, this.reactiveStorageService = n, this.languageService = i, this.instantiationService = r, this.modelService = s, this.cppService = o, this.commandService = a, this.cursorPredictionService = l, this.importPredictionService = c, this.keybindingService = u, this.metricsService = d, this.editorHostPolicy = h, this.allowEditorOverflow = !0, this._viewZoneIds = [], this.ghostTextDecorations = [], this._onClick = this._register(new Ze()), this.onClick = this._onClick.event, this.cppPreviewResource = st.parse(`cpp-ghost-text-preview-widget-anysphere://${I9c()}`), this._state = K8n.Hidden, this.viewZoneToChangeDecorationId = null, this.coloredMargin = null, this._actionButtonListeners = this._register(new Pt()), this.lastSuggestion = void 0, this._domNode = wi("div.cursorGhostTextWidget"), this._updateFontStyles(), this.uuid = xi();
    const p = this._editor.getOption(68);
    this._domNode.style.marginTop = -p + "px";
    const f = 2e11,
      g = gr(this._domNode, wi("div.cppOuter"));
    g.style.pointerEvents = "none", g.style.position = "relative";
    const _ = gr(g, wi("div.cppInner"));
    _.style.position = "absolute", _.style.width = "100000px", this.ghostTextPopupOuterContainer = gr(_, wi("div.cppButtonContainer")), this.ghostTextPopupOuterContainer.style.pointerEvents = "auto", this.ghostTextPopupOuterContainer.style.zIndex = `${f + 1}`, this._cppGhostTextContainer = gr(this.ghostTextPopupOuterContainer, wi("div")), this._cppGhostTextContainer.style.marginTop = "-1px", this._cppGhostTextContainer.style.border = "1px solid var(--vscode-editorSuggestWidget-border)", this._cppGhostTextContainer.style.backgroundColor = "var(--vscode-editorSuggestWidget-background)", this._cppGhostTextContainer.style.borderRadius = "2px", this._cppGhostTextContainer.style.pointerEvents = "auto", this._cppGhostTextContainer.style.zIndex = `${f + 2}`, this._cppGhostTextContainer.style.contain = "content", this.cppPreviewBoxDomNode = gr(this._cppGhostTextContainer, wi("div.cppPreviewBoxDomNode")), this.cppPreviewBoxDomNode.style.position = "relative";
    let b;
    this._register({
      dispose: () => {
        b && b.remove();
      }
    }), this._register(si(this._cppGhostTextContainer, "mousemove", () => {
      b && b.remove(), b = gr(this._cppGhostTextContainer, wi("div")), b.style.display = "flex", b.style.justifyContent = "space-between", b.style.alignItems = "center", b.style.borderTop = "1px solid var(--vscode-editorSuggestWidget-border)", b.style.padding = "0px 4px", b.style.fontSize = "10px", b.style.gap = "8px", this.createActionButtons(b), this._cppGhostTextContainer.appendChild(b);
    })), this._register(si(this._cppGhostTextContainer, "mouseleave", () => {
      b && b.remove();
    })), this._register(dM.ignoreTarget(this._domNode)), this._editor.addContentWidget(this), this._register(this._editor.onDidChangeModel(y => {
      const S = this._editor.getModel();
      S !== null && this.removeAllInModel_DONT_CALL_IF_NOT_FOCUSED(S);
    })), this._register(this._editor.onDidChangeModelContent(y => {
      const S = this._editor.getModel();
      (this.state.type !== 1 || !S || this.state.editorPosition.lineNumber >= S.getLineCount()) && this.hideAllInEditor_doesntChangeModel();
    })), this._register(si(this._domNode, "mouseenter", y => {
      (y.buttons & 1) === 1 && this.hideAllInEditor_doesntChangeModel();
    })), this._register(this._editor.onDidBlurEditorText(() => this.hideAllInEditor_doesntChangeModel())), this.cppPreviewBoxEditor = this.instantiationService.createInstance(k4, this.cppPreviewBoxDomNode, {
      ...this._editor.getRawOptions(),
      ...E9c
    }, {
      isSimpleWidget: !0,
      contributions: wW.getSomeEditorContributions([ict.ID]),
      cursorCodeBlockType: "cppPreviewBox"
    }), this._register(this._editor.onDidChangeConfiguration(() => {
      this.cppPreviewBoxEditor.updateOptions({
        ...this._editor.getRawOptions(),
        ...E9c
      });
    })), this._register({
      dispose: () => {
        this.cppPreviewBoxDomNode.remove(), this.cppPreviewBoxEditor.getModel()?.dispose(), this.cppPreviewBoxEditor.dispose(), this.removeAllViewZonesInEditorNotModel(), this.clearExistingDecorations(), this.viewZoneEditor?.getModel()?.dispose(), this.viewZoneEditor?.dispose(), this.removeViewZone();
      }
    }), this.viewZoneDomNode = document.createElement("div"), this.viewZoneDomNode.className = "cpp-ghost-text-view-zone-wrapper", this.viewZoneEditor = this.instantiationService.createInstance(k4, this.viewZoneDomNode, {
      ...this._editor.getRawOptions(),
      ...E9c
    }, {
      isSimpleWidget: !0,
      contributions: wW.getSomeEditorContributions([ict.ID]),
      cursorCodeBlockType: "cppPreviewBox"
    }), this._register({
      dispose: () => {
        this.viewZoneEditor.getModel()?.dispose(), this.viewZoneEditor.dispose(), this.removeViewZone();
      }
    });
  }
  createActionButtons(t) {
    this._actionButtonListeners.clear();
    const e = gr(t, wi("div.cpp-suggestion-action-buttons"));
    e.style.display = "flex", e.style.alignItems = "center", e.style.gap = "3px";
    const n = gr(e, wi("button"));
    n.classList.add("cpp-suggestion-action-button"), n.textContent = "View";
    const i = gr(e, wi("button"));
    i.classList.add("cpp-suggestion-action-button"), i.textContent = "Accept";
    const r = gr(i, wi("span"));
    r.textContent = "Tab", r.classList.add("cpp-suggestion-tab-button"), r.style.marginLeft = "4px", this._actionButtonListeners.add(si(n, "mousedown", s => {
      const o = this.cppService.suggestion.value;
      if (o) {
        s.stopPropagation();
        const {
            originalText: a,
            replaceText: l,
            decorationId: c
          } = o,
          u = this._editor.getModel();
        if (u) {
          const d = u.getDecorationRange(c);
          if (d) {
            const h = u.getOffsetAt(d.getStartPosition()),
              p = u.getOffsetAt(d.getEndPosition()),
              f = u.getValue(),
              g = f.substring(0, h) + l + f.substring(p),
              _ = {
                ...o
              },
              b = u.changeDecorations(S => S.addDecoration(d, {
                description: "duplicatedSuggestion"
              }));
            b && (_.decorationId = b), this.cppService.setPeekViewSuggestion(_);
            const y = wbE(this._editor, {
              lineNumber: d.endLineNumber - 1,
              column: d.endColumn
            }, {
              original: f,
              new: g
            }, _, this.instantiationService);
            this.commandService.executeCommand("editor.action.setCppDiffPeekView", y);
          }
        }
      }
    })), this._actionButtonListeners.add(si(i, "mousedown", s => {
      s.stopPropagation(), console.log("acceptFullSuggestion"), this.cppService.acceptFullSuggestion();
    }));
  }
  clearExistingDecorations() {
    const t = this._editor.getModel();
    t !== null && (t.deltaDecorations(this.ghostTextDecorations, []), this.ghostTextDecorations = []);
  }
  removeAllWidgetsInEditorNotModel() {
    const t = this._editor.getModel();
    if (t === null) return;
    this.ghostTextDecorations.length > 0 && (this.ghostTextDecorations = t.deltaDecorations(this.ghostTextDecorations, []));
    const e = this.cppService.getRedDecorationIds(t.id);
    e && e.length > 0 && (t.deltaDecorations(e, []), this.cppService.setRedDecorationIds(t.id, n => n.filter(i => !e.includes(i))));
  }
  removeAllInModel_DONT_CALL_IF_NOT_FOCUSED(t) {
    const e = t.getAllDecorations().filter(i => i.options.className === "cpp-inline-suggestion");
    e.length > 0 && t.deltaDecorations(e.map(i => i.id), []);
    const n = this.cppService.getRedDecorationIds(t.id);
    n && n.length > 0 && (t.deltaDecorations(n, []), this.cppService.setRedDecorationIds(t.id, i => i.filter(r => !n.includes(r))));
  }
  removeAllViewZonesInEditorNotModel() {
    this._viewZoneIds.length > 0 && this._editor.changeViewZones(t => {
      for (const e of this._viewZoneIds) t.removeZone(e);
      this._viewZoneIds = [];
    }), this.removeViewZone();
  }
  renderLines(t, e, n, i, r, s = !1) {
    const o = i.get(33),
      a = i.get(122),
      l = "none",
      c = i.get(99),
      u = i.get(53),
      d = i.get(52),
      h = i.get(68),
      p = new nHe(1e4);
    p.appendString('<div class="suggest-preview-text">');
    for (let _ = 0, b = n.length; _ < b; _++) {
      const y = n[_],
        S = y.content;
      if (s && S === "") {
        p.appendString("<br>");
        continue;
      }
      p.appendString('<div class="view-line"'), p.appendString('" style="top:'), p.appendString(String(_ * h)), s ? p.appendString('px;">') : p.appendString('px;width:1000000px;">');
      const k = J4t(S),
        w = Q_t(S),
        T = y.tokens || _D.createEmpty(S, r);
      r8t(new I1t(d.isMonospace && !o, d.canUseHalfwidthRightwardsArrow, S, !1, k, w, 0, T, y.decorations, e, 0, d.spaceWidth, d.middotWidth, d.wsmiddotWidth, a, l, c, u !== _nt.OFF, null), p), p.appendString("</div>");
    }
    p.appendString("</div>"), oB(t, d);
    const f = p.build(),
      g = Lpb ? Lpb.createHTML(f) : f;
    t.innerHTML = g;
  }
  updateLines(t, e, n) {
    this.removeViewZone();
    const i = this._editor.getModel();
    if (!i) return;
    const {
      tabSize: r
    } = i.getOptions();
    this._editor.changeViewZones(s => {
      const o = Math.max(e.length, n);
      if (o > 0) {
        const a = document.createElement("div");
        this.renderLines(a, r, e, this._editor.getOptions(), this.languageService.languageIdCodec), this._viewZoneIds.push(s.addZone({
          afterLineNumber: t,
          heightInLines: o,
          domNode: a,
          afterColumnAffinity: 0
        }));
      }
    });
  }
  dispose() {
    super.dispose(), this._editor.removeContentWidget(this), this.removeViewZone(), this.viewZoneEditor?.dispose();
  }
  getId() {
    return "GhostTextWidget" + this.uuid;
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    return this._state.type === 1 ? this._state.widgetPosition : null;
  }
  _updateLineModificationDecorations(t) {
    const e = [],
      n = this._editor.getModel();
    if (n !== null) {
      for (const i of t) {
        let s = i.newValue.startsWith(i.oldValue) ? i.newValue.slice(i.oldValue.length) : i.newValue.indexOf(i.oldValue) !== -1 ? i.newValue.slice(0, i.newValue.indexOf(i.oldValue)) : i.newValue;
        const o = n.getLineContent(i.lineNumber),
          a = yF.insert(i.startColumn - 1, s);
        let u = n.tokenization.tokenizeLinesAt(i.lineNumber, [a.apply(o)])?.[0]?.getTokensInRange(a.getRangeAfterApply());
        e.push({
          range: zt.fromPositions(new rr(i.lineNumber, i.startColumn)),
          options: {
            description: "ghost-text",
            after: {
              content: s,
              tokens: u,
              inlineClassName: "ghost-text-decoration syntax-highlighted cursor-ghost-text",
              cursorStops: Lve.Left,
              order: 0
            },
            showIfCollapsed: !0,
            className: "cpp-inline-suggestion"
          }
        });
      }
      (this.ghostTextDecorations.length > 0 || e.length > 0) && (this.ghostTextDecorations = n.deltaDecorations(this.ghostTextDecorations, e));
    }
  }
  updatePosition(t) {
    const e = this._state.type === 1 ? this._state.widgetPosition.position : null;
    if (t && e) {
      const n = this._editor.getModel()?.getDecorationRange(t.decorationId);
      if (n) {
        const i = {
          lineNumber: n.startLineNumber,
          column: e.column
        };
        this._state = new K8n.Showing(i, {
          position: i,
          preference: [2]
        });
      }
    }
    this._editor.layoutContentWidget(this);
  }
  showChangesOnTheRightAndMaybeShowReds(t, e, n, i, r) {
    const {
      greenRanges: s
    } = Ppb(t.map(o => o.removed ? {
      value: o.value,
      added: !0
    } : o.added ? {
      value: o.value,
      removed: !0
    } : o), i, "post-change");
    if (s.length > 0) {
      const o = this.cppService.getRedDecorationIds(e.id) ?? [],
        a = e.deltaDecorations(o, s.map(l => ({
          range: {
            startLineNumber: l.startLineNumber,
            startColumn: l.startColumn,
            endLineNumber: l.endLineNumber,
            endColumn: l.endColumn
          },
          options: {
            description: "red",
            className: FbE,
            stickiness: 1
          }
        })));
      this.cppService.setRedDecorationIds(e.id, l => {
        const c = l.filter(d => !o.includes(d)),
          u = new Set([...c, ...a]);
        return Array.from(u);
      });
    }
    this.showChangesOnTheRight(t, e, n, i, r);
  }
  showChangesOnTheRight(t, e, n, i, r) {
    try {
      for (; this._cppGhostTextContainer.firstChild;) this._cppGhostTextContainer.removeChild(this._cppGhostTextContainer.firstChild);
      const s = Npb(t, e, n, i);
      if (CN("[ian] changesOnTheRight", s), !this._editor.getPosition()) return;
      const a = UbE(this._editor),
        l = (I, A) => {
          let P = -1;
          for (let M = I; M <= A; M += 1) {
            const N = e.getLineMaxColumn(M),
              O = this._editor.getStatusbarColumn(new rr(M, N));
            O > P && (P = O);
          }
          return P;
        },
        c = s.changesRangeInBeforeFullModel;
      this.cursorPredictionService.hideWidgetsIfConflictsWithCppSuggestion(this._editor, {
        startLineNumber: c.startLineNumber,
        endLineNumberExclusive: c.endLineNumber + 1
      }), this.reactiveStorageService.applicationUserPersistentStorage.cppAutoImportEnabled && this.importPredictionService.hideWidgetsIfConflictsWithCppSuggestion(this._editor, {
        startLineNumber: c.startLineNumber,
        endLineNumberExclusive: c.endLineNumber + 1
      });
      let u = c.startLineNumber,
        d = i.startLineNumber,
        h = 0,
        p = 0;
      for (const I of t) {
        const A = I.value.split(n).length - 1,
          P = d + A;
        if (I.removed && A > 0 && P <= u && (h += A), I.added && I.value === `
` && P > u && d <= u && (p += 1), P > u) break;
        d = P;
      }
      u = u - h + p, CN("[ian] added ranges", s.addedRangesInNewFullModel), CN("[ian] new changes range in old model", c), CN("[ian] original changes range", i), CN("[ian] total reduction", h), CN("[ian] total pure added lines", p);
      const f = c.startLineNumber - h,
        g = this._editor.getOption(52).spaceWidth;
      CN("[ian] line to render", f);
      const _ = l(c.startLineNumber, c.endLineNumber);
      CN("[ian] maxColumn", _), CN("[ian] editorWidthInColumns", a);
      const b = e.getLineMaxColumn(f),
        S = 24 + Math.max(0, (_ - b) * g);
      this.ghostTextPopupOuterContainer.style.marginLeft = `${S}px`;
      const k = this._editor.getOption(137) === "on",
        w = {
          lineNumber: f,
          column: k ? _ : Math.min(_, a - 2)
        },
        T = () => {
          this.state = new K8n.Showing(w, {
            position: w,
            preference: [2]
          }), CN("[ian] state", this.state);
        };
      if (CN("[ian] startLineInNewModel", u), CN(`[ian] new value:
` + Dpb(r.newValue, n)), CN("[ian] position", w), CN("[ian] totalMarginLeft", S), s.deletion) {
        if (this._cppGhostTextContainer.style.padding = "0px", s.deletedRanges.length > 1) return;
        if (s.deletedRanges.length === 0) return;
        const I = s.deletedRanges[0],
          A = e.getValueInRange(I);
        if (A.trim() === "") return;
        const P = s.changesRangeInBeforeFullModel,
          M = new zt(P.startLineNumber, 1, P.endLineNumber, e.getLineMaxColumn(P.endLineNumber));
        if (e.getValueInRange(M).trim() !== A.trim()) return;
        T();
        for (let O = P.startLineNumber; O <= P.endLineNumber; O++) {
          const U = e.getLineContent(O),
            j = gr(this._cppGhostTextContainer, wi("div.cppCodeLine")),
            $ = this._editor.getOption(54);
          j.style.fontSize = `${$}px`, j.style.height = `${$ * 1.5}px`;
          const H = U.length - U.trimStart().length,
            W = U.length - U.trimEnd().length,
            z = U.trim();
          this.addSpacePaddings(j, H, "ghost-text-decoration-remove"), z && (this.addText(j, z, "ghost-text-decoration-inline-remove"), this.addSpacePaddings(j, W, "ghost-text-decoration-inline-remove"));
        }
      } else {
        const I = this.isPreviewBoxClipped(s, w, S);
        if (CN("[ian] isClipped", I), r.forceViewZones || DbE || this.shouldShowViewZoneWhenPreviewBoxIsClipped3() && I) {
          const A = t[0] ?? {
              value: "",
              added: !1,
              removed: !1
            },
            P = A.value === `
` && !A.added && !A.removed ? s : Npb(t, e, n, i, !0),
            M = P.changesRangeInBeforeFullModel.startLineNumber - h;
          CN("[ian] changesOnTheRightForViewZone", P), CN("[ian] startLineNumberForViewZone", M), this.updateViewZone(r.newValue, P, M);
        } else {
          T(), this._cppGhostTextContainer.appendChild(this.cppPreviewBoxDomNode), this.removeViewZone();
          const A = this.cppPreviewBoxEditor.getOption(68);
          let P = !1,
            M = this.cppPreviewBoxEditor.getModel();
          if (M) {
            const N = e.getLanguageId();
            M.getLanguageId() !== N && (M.setLanguage(N), P = !0), M.getValue() !== r.newValue && (M.setValue(r.newValue), P = !0), r.changesSinceLastUpdate && (P = !0);
          } else {
            const N = this.languageService.createById(e.getLanguageId());
            M = this.modelService.createModel(r.newValue, N, this.cppPreviewResource, !0, !0, !0), this.cppPreviewBoxEditor.setModel(M), P = !0;
          }
          if (CN("[ian] language", M.getLanguageId()), P) {
            if (!M) {
              console.error("Failed to get cpp model");
              return;
            }
            M.changeDecorations(z => {
              M && (M.getAllDecorations().map(K => K.id).forEach(K => z.removeDecoration(K)), s.addedRangesInNewFullModel.forEach(K => {
                z.addDecoration(zt.lift(K), {
                  description: "ghost-text-decoration",
                  className: "ghost-text-decoration-inline-add"
                });
              }));
            });
            let N = 0;
            const O = M.getOptions().tabSize;
            Array.from({
              length: s.lineCount
            }, (z, K) => u + K).forEach(z => {
              if (!M) return;
              const K = M.getLineContent(z);
              let G = 0;
              for (let Y = 0; Y < K.length; Y++) K[Y] === "	" ? G += O : G += 1;
              N = Math.max(N, G);
            });
            const j = N * g,
              $ = A * s.lineCount;
            this.cppPreviewBoxDomNode.style.width = `${j}px`, this.cppPreviewBoxDomNode.style.height = `${$}px`;
            const H = this._editor.getModel()?.uri.path.endsWith(".ipynb"),
              W = H ? $ + 12 : $;
            H && (this.cppPreviewBoxDomNode.style.height = `${W}px`), setTimeout(() => {
              this.cppPreviewBoxEditor.layout({
                width: j,
                height: W
              });
            }, 0);
          }
          if (this.editorHostPolicy.positionsCppPreviewBoxFromLineLayout) this.cppPreviewBoxEditor.setScrollTop(this.cppPreviewBoxEditor.getTopForLineNumber(u));else {
            const N = this._editor.getModel()?.uri;
            (N ? jbE(N) : !1) ? this.cppPreviewBoxEditor.setScrollTop(this._editor.getTopForLineNumber(u)) : this.cppPreviewBoxEditor.setScrollTop(Math.max(u - 1, 0) * A);
          }
        }
      }
    } catch (s) {
      console.error(s);
    }
  }
  showChangesAutoCompleteInline(t, e, n, i, r) {
    const s = fbE(t, e, n, i, r),
      {
        success: o,
        inlineModifications: a,
        fullLineModifications: l
      } = s;
    if (o === !1) return {
      success: !1
    };
    if (a !== void 0 && this._updateLineModificationDecorations(a), l !== void 0 && this._editor.getModel()) {
      const h = this._editor.getModel(),
        p = l.map(b => b.content).join(`
`),
        f = st.parse(`cpp-ghost-text-temp-tokenize-anysphere://${I9c()}`),
        g = this.languageService.createById(h.getLanguageId()),
        _ = this.modelService.createModel(p, g, f, !0, !0, !0);
      try {
        _.tokenization.forceTokenization(_.getLineCount());
        for (let b = 0; b < l.length; b++) {
          const y = l[b],
            S = b + 1,
            k = _.tokenization.getLineTokens(S);
          y.tokens = k;
        }
      } finally {
        _.dispose();
      }
    }
    const c = {},
      u = new Set();
    return l !== void 0 && l.forEach(h => {
      u.add(h.beforeLineNumber), c[h.beforeLineNumber] === void 0 && (c[h.beforeLineNumber] = []), c[h.beforeLineNumber].push({
        content: h.content,
        decorations: h.decorations,
        indexInMultilineAddition: h.indexInMultilineAddition,
        tokens: h.tokens
      });
    }), Array.from(u).sort((h, p) => h - p).forEach(h => {
      const p = c[h];
      p.sort((f, g) => f.indexInMultilineAddition - g.indexInMultilineAddition), this.updateLines(h, p.map(f => ({
        content: f.content,
        decorations: f.decorations,
        tokens: f.tokens
      })), 0);
    }), {
      success: !0,
      inlineModifications: a,
      fullLineModifications: l
    };
  }
  _updateFontStyles() {
    const e = this._editor.getOptions().get(52);
    this._domNode.style.fontFamily = e.fontFamily, this._domNode.style.fontSize = e.fontSize + "px";
  }
  _updateTextContent(t, e) {
    const n = performance.now();
    this._updateTextContentImpl(t, e);
    const i = performance.now();
    this.metricsService.distribution({
      stat: "cpp.client.ghostTextUpdateTime",
      value: i - n
    });
  }
  _updateTextContentImpl(t, e) {
    this._updateFontStyles(), this.abortController?.abort(), this.abortController = new AbortController();
    let n = !1;
    for (this.abortController.signal.addEventListener("abort", () => {
      n = !0;
    }); this._cppGhostTextContainer.firstChild;) this._cppGhostTextContainer.removeChild(this._cppGhostTextContainer.firstChild);
    const i = this._editor.getModel(),
      r = t?.decorationId;
    if (i === null || r === void 0) return;
    const s = i.getEOL();
    let o = i.getDecorationRange(r);
    if (o === null) return;
    o.endLineNumber === i.getLineCount() && o.endColumn === i.getLineMaxColumn(o.endLineNumber) && (o = new zt(o.startLineNumber, o.startColumn, o.endLineNumber + 1, 1));
    let a = i.getValueInRange(o),
      l = t?.replaceText ?? "";
    const c = i.getOffsetAt(o.getStartPosition()),
      u = i.getOffsetAt(o.getEndPosition()),
      d = i.getValue(),
      h = d.substring(0, c) + l + d.substring(u),
      {
        singleLineCharChanges: p,
        charChanges: f,
        wordChanges: g,
        isOnlyAddingToEachChar: _
      } = BbE(a, l, o.startLineNumber, s),
      b = p.every(A => A.removed !== !0);
    if (n) {
      this.removeAllViewZonesInEditorNotModel();
      return;
    }
    let y = !1,
      S = !1,
      k = !1;
    for (let A = 0; A < p.length; A++) if (p[A].added === !0 && p[A].value === s && (k = !0), !p[A].added && !p[A].removed) if (p[A].value === s) S = !1, k = !1;else {
      if (S && k) {
        y = !0;
        break;
      }
      S = !0;
    }
    let w = e?.forceViewZones ?? !1;
    const T = {
        newValue: h,
        changesSinceLastUpdate: e?.changesSinceLastUpdate ?? !1,
        source: t?.source ?? YI.Unknown,
        forceViewZones: w
      },
      I = this._editor.getPosition();
    if (I && b && _ && !y && f.length <= 20 && g.length <= 20 && e?.forceDiffBox !== !0) {
      const {
        success: A,
        inlineModifications: P,
        fullLineModifications: M
      } = this.showChangesAutoCompleteInline(p, o.startLineNumber, I, i.getValue(), s);
      if (!A) this.showChangesOnTheRightAndMaybeShowReds(g, i, s, o, T), this.cppService.setSuggestionType(r, OCt.PreviewBox);else {
        if (P) {
          let N = {};
          for (const O of P) N[O.lineNumber] = Math.max(N[O.lineNumber] ?? 0, O.newValue.length - O.oldValue.length);
          this.cursorPredictionService.updateHintLineWidgetMarginLeft(N);
        }
        (M && M.length > 0 || P && P.length > 0) && this.cppService.setSuggestionType(r, OCt.GhostText);
      }
    } else this.showChangesOnTheRightAndMaybeShowReds(g, i, s, o, T), this.cppService.setSuggestionType(r, OCt.PreviewBox);
  }
  update(t, e) {
    e?.avoidEditorWideRemovals !== !0 && this.removeAllInEditorNotModel();
    const n = this._editor.getModel(),
      i = t?.uri,
      r = this.codeEditorService.getActiveCodeEditor(),
      s = this.cppService.isTextFocusedOrSimilarlyFocused(this._editor, r);
    if (n === null || i === void 0) return this.hideAllInEditor_doesntChangeModel();
    if (!(s && n.uri.toString() === i.toString()) && e?.ignoreFocusCheck !== !0) {
      e?.avoidEditorWideRemovals !== !0 && this.hideAllInEditor_doesntChangeModel();
      return;
    }
    if (e?.avoidEditorWideRemovals !== !0 && this.removeAllInModel_DONT_CALL_IF_NOT_FOCUSED(n), this.reactiveStorageService.applicationUserPersistentStorage.cppConfig?.isGhostText !== !0 || t === void 0 || t.immediatelySeen === !0) {
      e?.avoidEditorWideRemovals !== !0 && this.hideAllInEditor_doesntChangeModel();
      return;
    }
    this._cppGhostTextContainer.style.opacity = "1", this._cleanUpPrevious(), this._updateTextContent(t, e), this._editor.layoutContentWidget(this);
  }
  _cleanUpPrevious() {
    this.removeViewZone(), this.clearExistingDecorations(), this.removeAllViewZonesInEditorNotModel();
  }
  removeAllInEditorNotModel() {
    this.removeAllWidgetsInEditorNotModel(), this.removeAllViewZonesInEditorNotModel();
  }
  hideAllInEditor_doesntChangeModel() {
    for (; this._cppGhostTextContainer.firstChild;) this._cppGhostTextContainer.removeChild(this._cppGhostTextContainer.firstChild);
    this.state = K8n.Hidden, this._editor.layoutContentWidget(this), this._cppGhostTextContainer.style.opacity = "0";
  }
  get state() {
    return this._state;
  }
  set state(t) {
    this._state = t;
  }
  addSpacePaddings(t, e, n = "ghost-text-decoration") {
    const i = document.createElement("span"),
      s = this._editor.getOption(52).spaceWidth;
    i.className = n, i.textContent = " ".repeat(e), i.style.width = `${s * e}px`, i.style.display = "inline-block", t.appendChild(i);
  }
  addText(t, e, n) {
    const i = document.createElement("span");
    i.className = n, i.textContent = e, i.style.whiteSpace = "nowrap";
    const r = this._editor.getOption(54);
    i.style.fontSize = `${r}px`, i.style.height = `${r * 1.5}px`, i.style.display = "inline-flex", i.style.alignItems = "center", t.appendChild(i);
  }
  removeViewZone() {
    if (this.viewZoneId !== void 0) {
      const t = this._editor.saveViewState();
      this._editor.changeViewZones(e => {
        e.removeZone(this.viewZoneId), this.viewZoneId = void 0;
      }), t && this._editor.restoreViewState(t);
    }
    this.viewZoneToChangeDecorationId && this._editor.changeDecorations(t => {
      t.removeDecoration(this.viewZoneToChangeDecorationId), this.viewZoneToChangeDecorationId = null;
    });
  }
  updateViewZone(t, e, n) {
    const i = e.lineCount * this._editor.getOption(68);
    this.removeAllViewZonesInEditorNotModel();
    const r = this._editor.getModel();
    if (!r) return;
    const s = this.languageService.createById(r.getLanguageId());
    let o = this.viewZoneEditor.getModel();
    o ? (o.getValue() !== t && o.setValue(t), o.getLanguageId() !== s.languageId && o.setLanguage(s.languageId)) : (o = this.modelService.createModel(t, s, st.parse(`cpp-ghost-text-viewzone-anysphere://${I9c()}`), !0, !0, !0), this.viewZoneEditor.setModel(o));
    const a = this.viewZoneEditor.getOption(68),
      l = Math.max(n - 1, 0);
    this.viewZoneEditor.setScrollTop(l * a), o.changeDecorations(u => {
      o && (o.getAllDecorations().map(d => d.id).forEach(d => u.removeDecoration(d)), e.addedRangesInNewFullModel.forEach(d => {
        u.addDecoration(zt.lift(d), {
          description: "ghost-text-decoration",
          className: "ghost-text-decoration-inline-add"
        });
      }), u.addDecoration(new zt(l + 1, 1, l + 1 + e.lineCount, 1), {
        className: "view-zone-in-view-zone-decoration",
        description: "decoration for view zone in view zone",
        isWholeLine: !0
      }));
    }), this.viewZoneEditor.layout({
      width: this.viewZoneEditor.getLayoutInfo().contentWidth,
      height: i
    }), this.viewZoneDomNode.style.height = `${i + 2}px`;
    const c = this._editor.saveViewState();
    this._editor.changeViewZones(u => {
      this.viewZoneId !== void 0 && u.removeZone(this.viewZoneId), this.updateColoredLeftMargin(), this.viewZoneId = u.addZone({
        afterLineNumber: e.changesRangeInBeforeFullModel.endLineNumber,
        heightInPx: i,
        domNode: this.viewZoneDomNode,
        marginDomNode: this.coloredMargin
      });
    }), c && this._editor.restoreViewState(c), this.updateColoredLeftMargin(), this._editor.changeDecorations(u => {
      if (this.viewZoneToChangeDecorationId && (u.removeDecoration(this.viewZoneToChangeDecorationId), this.viewZoneToChangeDecorationId = null), !this._editor.getModel()) return;
      const h = e.changesRangeInBeforeFullModel.startLineNumber,
        p = e.changesRangeInBeforeFullModel.endLineNumber;
      this.viewZoneToChangeDecorationId = u.addDecoration(new zt(h, 1, p, 1), {
        className: "view-zone-original-range-decoration",
        description: "decoration for view zone original range",
        isWholeLine: !0
      });
    });
  }
  updateColoredLeftMargin() {
    this.coloredMargin || (this.coloredMargin = this.createColoredLeftMargin()), this.coloredMargin.style.height = "100%";
  }
  createColoredLeftMargin() {
    const t = document.createElement("div");
    t.className = "cpp-ghost-text-view-zone-margin";
    const e = document.createElement("div");
    e.className = "cpp-ghost-text-view-zone-text-wrapper";
    const n = document.createElement("span");
    n.className = "cpp-ghost-text-view-zone-text";
    const i = this.keybindingService.lookupKeybinding(T$e)?.getLabel();
    return n.textContent = (i ?? "tab").toLowerCase(), n.title = "Tab to accept suggestion", e.appendChild(n), t.appendChild(e), t;
  }
  shouldShowViewZoneWhenPreviewBoxIsClipped3() {
    return this.reactiveStorageService.applicationUserPersistentStorage.shouldShowViewZoneWhenPreviewBoxIsClipped6 ?? !1;
  }
  isPreviewBoxClipped(t, e, n) {
    const i = this._editor.getDomNode();
    if (!i) return !1;
    const r = al().document;
    if (!r) return !1;
    const s = i.getBoundingClientRect(),
      o = this._editor.getOption(68),
      a = this._editor.getOption(52).typicalHalfwidthCharacterWidth,
      c = Math.max(...t.selectiveNewText.split(`
`).map(b => b.length)) * a;
    let u, d, h;
    if (this.editorHostPolicy.positionsCppPreviewBoxFromLineLayout) {
      u = s.left + (e.column - 1) * a + n, d = s.top + this._editor.getTopForLineNumber(e.lineNumber) - this._editor.getScrollTop();
      const b = e.lineNumber + t.lineCount - 1;
      h = this._editor.getTopForLineNumber(b + 1) - this._editor.getTopForLineNumber(e.lineNumber);
    } else {
      const b = this._editor.getVisibleRanges(),
        y = b.length > 0 ? b[0].startLineNumber : 1;
      u = s.left + (e.column - 1) * a + n, d = s.top + (e.lineNumber - y) * o, h = t.lineCount * o;
    }
    const p = u + c > r.documentElement.clientWidth,
      f = d + h > r.documentElement.clientHeight,
      g = d < 0,
      _ = p || f || g;
    return CN("[ian] isClippedRight", p), CN("[ian] isClippedBottom", f), CN("[ian] isClippedTop", g), CN("[ian] isClippedOutsideViewport", _), _;
  }
};
lzs = Ae([F(1, Xu), F(2, ia), F(3, Dh), F(4, _n), F(5, ld), F(6, p$), F(7, sr), F(8, FCt), F(9, BCt), F(10, Nl), F(11, Mh), F(12, x7t)], lzs);
function Opb(t, e) {
  const n = t.map(i => {
    const r = i.value.split(e);
    return r.map((o, a) => a < r.length - 1 ? [{
      value: o,
      added: i.added,
      removed: i.removed
    }, {
      value: e,
      added: i.added,
      removed: i.removed
    }] : {
      value: o,
      added: i.added,
      removed: i.removed
    }).flat();
  }).flat().filter(i => i.value !== "");
  for (let i = 0; i < n.length - 1; i++) n[i].removed && n[i + 1].added && n[i + 1].value.startsWith(n[i].value) && (n[i].added = !0, n[i].removed = !0);
  return n;
}
function BbE(t, e, n, i) {
  let {
    wordDiffs: r,
    charDiffs: s
  } = ozs(t, e, i);
  const o = Opb(r, i);
  let a = !0;
  for (let u = 0; u < o.length; u++) if (o[u].added !== !0 && o[u].removed === !0 && o[u].value !== i) {
    a = !1;
    break;
  }
  const l = Opb(s, i);
  let c = !0;
  for (let u = 0; u < l.length; u++) if (l[u].added !== !0 && l[u].removed === !0 && l[u].value !== i) {
    c = !1;
    break;
  }
  return {
    singleLineCharChanges: l,
    singleLineWordChanges: o,
    charChanges: s,
    wordChanges: r,
    isOnlyAddingToEachChar: c,
    isOnlyAddingToEachWord: a
  };
}
function UbE(t) {
  const e = t.getLayoutInfo(),
    n = t.getOption(52).typicalHalfwidthCharacterWidth;
  return Math.floor(e.contentWidth / n);
}
var jbE = t => t.scheme === "vscode-notebook-cell" || t.scheme === "ipynb" || t.path.toLowerCase().endsWith(".ipynb");
Vi(), kt(), Ja(), ba(), Hm(), Ss();
var $bE = class extends xu {
  constructor() {
    super({
      id: oEd,
      label: "Update Ghost Text",
      alias: "Update Ghost Text",
      precondition: void 0
    });
  }
  run(t, e, n) {
    const i = f8e.get(e);
    i && i.update();
  }
};
Il($bE);