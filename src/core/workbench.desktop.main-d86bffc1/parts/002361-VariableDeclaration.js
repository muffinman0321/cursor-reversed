var _fr = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this._editor = e, this.codeEditorService = t, this.reactiveStorageService = n, this.languageService = i, this.instantiationService = r, this.modelService = s, this.cppService = o, this.commandService = a, this.cursorPredictionService = c, this.importPredictionService = l, this.keybindingService = u, this.metricsService = h, this.editorHostPolicy = p, this.allowEditorOverflow = !0, this._viewZoneIds = [], this.ghostTextDecorations = [], this._onClick = this._register(new be()), this.onClick = this._onClick.event, this.cppPreviewResource = Ae.parse(`cpp-ghost-text-preview-widget-anysphere://${AKo()}`), this._state = UQt.Hidden, this.viewZoneToChangeDecorationId = null, this.coloredMargin = null, this._actionButtonListeners = this._register(new We()), this.lastSuggestion = void 0, this._domNode = ze("div.cursorGhostTextWidget"), this._updateFontStyles(), this.uuid = zn();
    const g = this._editor.getOption(68);
    this._domNode.style.marginTop = -g + "px";
    const f = 2e11,
      v = Ze(this._domNode, ze("div.cppOuter"));
    v.style.pointerEvents = "none", v.style.position = "relative";
    const b = Ze(v, ze("div.cppInner"));
    b.style.position = "absolute", b.style.width = "100000px", this.ghostTextPopupOuterContainer = Ze(b, ze("div.cppButtonContainer")), this.ghostTextPopupOuterContainer.style.pointerEvents = "auto", this.ghostTextPopupOuterContainer.style.zIndex = `${f + 1}`, this._cppGhostTextContainer = Ze(this.ghostTextPopupOuterContainer, ze("div")), this._cppGhostTextContainer.style.marginTop = "-1px", this._cppGhostTextContainer.style.border = "1px solid var(--vscode-editorSuggestWidget-border)", this._cppGhostTextContainer.style.backgroundColor = "var(--vscode-editorSuggestWidget-background)", this._cppGhostTextContainer.style.borderRadius = "2px", this._cppGhostTextContainer.style.pointerEvents = "auto", this._cppGhostTextContainer.style.zIndex = `${f + 2}`, this._cppGhostTextContainer.style.contain = "content", this.cppPreviewBoxDomNode = Ze(this._cppGhostTextContainer, ze("div.cppPreviewBoxDomNode")), this.cppPreviewBoxDomNode.style.position = "relative";
    let y;
    this._register({
      dispose: () => {
        y && y.remove();
      }
    }), this._register(Yt(this._cppGhostTextContainer, "mousemove", () => {
      y && y.remove(), y = Ze(this._cppGhostTextContainer, ze("div")), y.style.display = "flex", y.style.justifyContent = "space-between", y.style.alignItems = "center", y.style.borderTop = "1px solid var(--vscode-editorSuggestWidget-border)", y.style.padding = "0px 4px", y.style.fontSize = "10px", y.style.gap = "8px", this.createActionButtons(y), this._cppGhostTextContainer.appendChild(y);
    })), this._register(Yt(this._cppGhostTextContainer, "mouseleave", () => {
      y && y.remove();
    })), this._register(ZT.ignoreTarget(this._domNode)), this._editor.addContentWidget(this), this._register(this._editor.onDidChangeModel(w => {
      const E = this._editor.getModel();
      E !== null && this.removeAllInModel_DONT_CALL_IF_NOT_FOCUSED(E);
    })), this._register(this._editor.onDidChangeModelContent(w => {
      const E = this._editor.getModel();
      (this.state.type !== 1 || !E || this.state.editorPosition.lineNumber >= E.getLineCount()) && this.hideAllInEditor_doesntChangeModel();
    })), this._register(Yt(this._domNode, "mouseenter", w => {
      (w.buttons & 1) === 1 && this.hideAllInEditor_doesntChangeModel();
    })), this._register(this._editor.onDidBlurEditorText(() => this.hideAllInEditor_doesntChangeModel())), this.cppPreviewBoxEditor = this.instantiationService.createInstance(Ow, this.cppPreviewBoxDomNode, {
      ...this._editor.getRawOptions(),
      ...xKo
    }, {
      isSimpleWidget: !0,
      contributions: YC.getSomeEditorContributions([zpe.ID]),
      cursorCodeBlockType: "cppPreviewBox"
    }), this._register(this._editor.onDidChangeConfiguration(() => {
      this.cppPreviewBoxEditor.updateOptions({
        ...this._editor.getRawOptions(),
        ...xKo
      });
    })), this._register({
      dispose: () => {
        this.cppPreviewBoxDomNode.remove(), this.cppPreviewBoxEditor.getModel()?.dispose(), this.cppPreviewBoxEditor.dispose(), this.removeAllViewZonesInEditorNotModel(), this.clearExistingDecorations(), this.viewZoneEditor?.getModel()?.dispose(), this.viewZoneEditor?.dispose(), this.removeViewZone();
      }
    }), this.viewZoneDomNode = document.createElement("div"), this.viewZoneDomNode.className = "cpp-ghost-text-view-zone-wrapper", this.viewZoneEditor = this.instantiationService.createInstance(Ow, this.viewZoneDomNode, {
      ...this._editor.getRawOptions(),
      ...xKo
    }, {
      isSimpleWidget: !0,
      contributions: YC.getSomeEditorContributions([zpe.ID]),
      cursorCodeBlockType: "cppPreviewBox"
    }), this._register({
      dispose: () => {
        this.viewZoneEditor.getModel()?.dispose(), this.viewZoneEditor.dispose(), this.removeViewZone();
      }
    });
  }
  createActionButtons(e) {
    this._actionButtonListeners.clear();
    const t = Ze(e, ze("div.cpp-suggestion-action-buttons"));
    t.style.display = "flex", t.style.alignItems = "center", t.style.gap = "3px";
    const n = Ze(t, ze("button"));
    n.classList.add("cpp-suggestion-action-button"), n.textContent = "View";
    const i = Ze(t, ze("button"));
    i.classList.add("cpp-suggestion-action-button"), i.textContent = "Accept";
    const r = Ze(i, ze("span"));
    r.textContent = "Tab", r.classList.add("cpp-suggestion-tab-button"), r.style.marginLeft = "4px", this._actionButtonListeners.add(Yt(n, "mousedown", s => {
      const o = this.cppService.suggestion.value;
      if (o) {
        s.stopPropagation();
        const {
            originalText: a,
            replaceText: c,
            decorationId: l
          } = o,
          u = this._editor.getModel();
        if (u) {
          const h = u.getDecorationRange(l);
          if (h) {
            const p = u.getOffsetAt(h.getStartPosition()),
              g = u.getOffsetAt(h.getEndPosition()),
              f = u.getValue(),
              v = f.substring(0, p) + c + f.substring(g),
              b = {
                ...o
              },
              y = u.changeDecorations(E => E.addDecoration(h, {
                description: "duplicatedSuggestion"
              }));
            y && (b.decorationId = y), this.cppService.setPeekViewSuggestion(b);
            const w = gDb(this._editor, {
              lineNumber: h.endLineNumber - 1,
              column: h.endColumn
            }, {
              original: f,
              new: v
            }, b, this.instantiationService);
            this.commandService.executeCommand("editor.action.setCppDiffPeekView", w);
          }
        }
      }
    })), this._actionButtonListeners.add(Yt(i, "mousedown", s => {
      s.stopPropagation(), console.log("acceptFullSuggestion"), this.cppService.acceptFullSuggestion();
    }));
  }
  clearExistingDecorations() {
    const e = this._editor.getModel();
    e !== null && (e.deltaDecorations(this.ghostTextDecorations, []), this.ghostTextDecorations = []);
  }
  removeAllWidgetsInEditorNotModel() {
    const e = this._editor.getModel();
    if (e === null) return;
    this.ghostTextDecorations.length > 0 && (this.ghostTextDecorations = e.deltaDecorations(this.ghostTextDecorations, []));
    const t = this.cppService.getRedDecorationIds(e.id);
    t && t.length > 0 && (e.deltaDecorations(t, []), this.cppService.setRedDecorationIds(e.id, n => n.filter(i => !t.includes(i))));
  }
  removeAllInModel_DONT_CALL_IF_NOT_FOCUSED(e) {
    const t = e.getAllDecorations().filter(i => i.options.className === "cpp-inline-suggestion");
    t.length > 0 && e.deltaDecorations(t.map(i => i.id), []);
    const n = this.cppService.getRedDecorationIds(e.id);
    n && n.length > 0 && (e.deltaDecorations(n, []), this.cppService.setRedDecorationIds(e.id, i => i.filter(r => !n.includes(r))));
  }
  removeAllViewZonesInEditorNotModel() {
    this._viewZoneIds.length > 0 && this._editor.changeViewZones(e => {
      for (const t of this._viewZoneIds) e.removeZone(t);
      this._viewZoneIds = [];
    }), this.removeViewZone();
  }
  renderLines(e, t, n, i, r, s = !1) {
    const o = i.get(33),
      a = i.get(122),
      c = "none",
      l = i.get(99),
      u = i.get(53),
      h = i.get(52),
      p = i.get(68),
      g = new Jfe(1e4);
    g.appendString('<div class="suggest-preview-text">');
    for (let b = 0, y = n.length; b < y; b++) {
      const w = n[b],
        E = w.content;
      if (s && E === "") {
        g.appendString("<br>");
        continue;
      }
      g.appendString('<div class="view-line"'), g.appendString('" style="top:'), g.appendString(String(b * p)), s ? g.appendString('px;">') : g.appendString('px;width:1000000px;">');
      const x = tgt(E),
        A = jKe(E),
        M = w.tokens || vA.createEmpty(E, r);
      Lft(new nXe(h.isMonospace && !o, h.canUseHalfwidthRightwardsArrow, E, !1, x, A, 0, M, w.decorations, t, 0, h.spaceWidth, h.middotWidth, h.wsmiddotWidth, a, c, l, u !== H9e.OFF, null), g), g.appendString("</div>");
    }
    g.appendString("</div>"), v2(e, h);
    const f = g.build(),
      v = cNp ? cNp.createHTML(f) : f;
    e.innerHTML = v;
  }
  updateLines(e, t, n) {
    this.removeViewZone();
    const i = this._editor.getModel();
    if (!i) return;
    const {
      tabSize: r
    } = i.getOptions();
    this._editor.changeViewZones(s => {
      const o = Math.max(t.length, n);
      if (o > 0) {
        const a = document.createElement("div");
        this.renderLines(a, r, t, this._editor.getOptions(), this.languageService.languageIdCodec), this._viewZoneIds.push(s.addZone({
          afterLineNumber: e,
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
  _updateLineModificationDecorations(e) {
    const t = [],
      n = this._editor.getModel();
    if (n !== null) {
      for (const i of e) {
        let s = i.newValue.startsWith(i.oldValue) ? i.newValue.slice(i.oldValue.length) : i.newValue.indexOf(i.oldValue) !== -1 ? i.newValue.slice(0, i.newValue.indexOf(i.oldValue)) : i.newValue;
        const o = n.getLineContent(i.lineNumber),
          a = TN.insert(i.startColumn - 1, s);
        let u = n.tokenization.tokenizeLinesAt(i.lineNumber, [a.apply(o)])?.[0]?.getTokensInRange(a.getRangeAfterApply());
        t.push({
          range: _t.fromPositions(new Yn(i.lineNumber, i.startColumn)),
          options: {
            description: "ghost-text",
            after: {
              content: s,
              tokens: u,
              inlineClassName: "ghost-text-decoration syntax-highlighted cursor-ghost-text",
              cursorStops: jW.Left,
              order: 0
            },
            showIfCollapsed: !0,
            className: "cpp-inline-suggestion"
          }
        });
      }
      (this.ghostTextDecorations.length > 0 || t.length > 0) && (this.ghostTextDecorations = n.deltaDecorations(this.ghostTextDecorations, t));
    }
  }
  updatePosition(e) {
    const t = this._state.type === 1 ? this._state.widgetPosition.position : null;
    if (e && t) {
      const n = this._editor.getModel()?.getDecorationRange(e.decorationId);
      if (n) {
        const i = {
          lineNumber: n.startLineNumber,
          column: t.column
        };
        this._state = new UQt.Showing(i, {
          position: i,
          preference: [2]
        });
      }
    }
    this._editor.layoutContentWidget(this);
  }
  showChangesOnTheRightAndMaybeShowReds(e, t, n, i, r) {
    const {
      greenRanges: s
    } = rNp(e.map(o => o.removed ? {
      value: o.value,
      added: !0
    } : o.added ? {
      value: o.value,
      removed: !0
    } : o), i, "post-change");
    if (s.length > 0) {
      const o = this.cppService.getRedDecorationIds(t.id) ?? [],
        a = t.deltaDecorations(o, s.map(c => ({
          range: {
            startLineNumber: c.startLineNumber,
            startColumn: c.startColumn,
            endLineNumber: c.endLineNumber,
            endColumn: c.endColumn
          },
          options: {
            description: "red",
            className: ADb,
            stickiness: 1
          }
        })));
      this.cppService.setRedDecorationIds(t.id, c => {
        const l = c.filter(h => !o.includes(h)),
          u = new Set([...l, ...a]);
        return Array.from(u);
      });
    }
    this.showChangesOnTheRight(e, t, n, i, r);
  }
  showChangesOnTheRight(e, t, n, i, r) {
    try {
      for (; this._cppGhostTextContainer.firstChild;) this._cppGhostTextContainer.removeChild(this._cppGhostTextContainer.firstChild);
      const s = aNp(e, t, n, i);
      if (jR("[ian] changesOnTheRight", s), !this._editor.getPosition()) return;
      const a = MDb(this._editor),
        c = (D, L) => {
          let O = -1;
          for (let F = D; F <= L; F += 1) {
            const H = t.getLineMaxColumn(F),
              B = this._editor.getStatusbarColumn(new Yn(F, H));
            B > O && (O = B);
          }
          return O;
        },
        l = s.changesRangeInBeforeFullModel;
      this.cursorPredictionService.hideWidgetsIfConflictsWithCppSuggestion(this._editor, {
        startLineNumber: l.startLineNumber,
        endLineNumberExclusive: l.endLineNumber + 1
      }), this.reactiveStorageService.applicationUserPersistentStorage.cppAutoImportEnabled && this.importPredictionService.hideWidgetsIfConflictsWithCppSuggestion(this._editor, {
        startLineNumber: l.startLineNumber,
        endLineNumberExclusive: l.endLineNumber + 1
      });
      let u = l.startLineNumber,
        h = i.startLineNumber,
        p = 0,
        g = 0;
      for (const D of e) {
        const L = D.value.split(n).length - 1,
          O = h + L;
        if (D.removed && L > 0 && O <= u && (p += L), D.added && D.value === `
` && O > u && h <= u && (g += 1), O > u) break;
        h = O;
      }
      u = u - p + g, jR("[ian] added ranges", s.addedRangesInNewFullModel), jR("[ian] new changes range in old model", l), jR("[ian] original changes range", i), jR("[ian] total reduction", p), jR("[ian] total pure added lines", g);
      const f = l.startLineNumber - p,
        v = this._editor.getOption(52).spaceWidth;
      jR("[ian] line to render", f);
      const b = c(l.startLineNumber, l.endLineNumber);
      jR("[ian] maxColumn", b), jR("[ian] editorWidthInColumns", a);
      const y = t.getLineMaxColumn(f),
        E = 24 + Math.max(0, (b - y) * v);
      this.ghostTextPopupOuterContainer.style.marginLeft = `${E}px`;
      const x = this._editor.getOption(137) === "on",
        A = {
          lineNumber: f,
          column: x ? b : Math.min(b, a - 2)
        },
        M = () => {
          this.state = new UQt.Showing(A, {
            position: A,
            preference: [2]
          }), jR("[ian] state", this.state);
        };
      if (jR("[ian] startLineInNewModel", u), jR(`[ian] new value:
` + oNp(r.newValue, n)), jR("[ian] position", A), jR("[ian] totalMarginLeft", E), s.deletion) {
        if (this._cppGhostTextContainer.style.padding = "0px", s.deletedRanges.length > 1) return;
        if (s.deletedRanges.length === 0) return;
        const D = s.deletedRanges[0],
          L = t.getValueInRange(D);
        if (L.trim() === "") return;
        const O = s.changesRangeInBeforeFullModel,
          F = new _t(O.startLineNumber, 1, O.endLineNumber, t.getLineMaxColumn(O.endLineNumber));
        if (t.getValueInRange(F).trim() !== L.trim()) return;
        M();
        for (let B = O.startLineNumber; B <= O.endLineNumber; B++) {
          const G = t.getLineContent(B),
            j = Ze(this._cppGhostTextContainer, ze("div.cppCodeLine")),
            q = this._editor.getOption(54);
          j.style.fontSize = `${q}px`, j.style.height = `${q * 1.5}px`;
          const z = G.length - G.trimStart().length,
            Y = G.length - G.trimEnd().length,
            Z = G.trim();
          this.addSpacePaddings(j, z, "ghost-text-decoration-remove"), Z && (this.addText(j, Z, "ghost-text-decoration-inline-remove"), this.addSpacePaddings(j, Y, "ghost-text-decoration-inline-remove"));
        }
      } else {
        const D = this.isPreviewBoxClipped(s, A, E);
        if (jR("[ian] isClipped", D), r.forceViewZones || TDb || this.shouldShowViewZoneWhenPreviewBoxIsClipped3() && D) {
          const L = e[0] ?? {
              value: "",
              added: !1,
              removed: !1
            },
            O = L.value === `
` && !L.added && !L.removed ? s : aNp(e, t, n, i, !0),
            F = O.changesRangeInBeforeFullModel.startLineNumber - p;
          jR("[ian] changesOnTheRightForViewZone", O), jR("[ian] startLineNumberForViewZone", F), this.updateViewZone(r.newValue, O, F);
        } else {
          M(), this._cppGhostTextContainer.appendChild(this.cppPreviewBoxDomNode), this.removeViewZone();
          const L = this.cppPreviewBoxEditor.getOption(68);
          let O = !1,
            F = this.cppPreviewBoxEditor.getModel();
          if (F) {
            const H = t.getLanguageId();
            F.getLanguageId() !== H && (F.setLanguage(H), O = !0), F.getValue() !== r.newValue && (F.setValue(r.newValue), O = !0), r.changesSinceLastUpdate && (O = !0);
          } else {
            const H = this.languageService.createById(t.getLanguageId());
            F = this.modelService.createModel(r.newValue, H, this.cppPreviewResource, !0, !0, !0), this.cppPreviewBoxEditor.setModel(F), O = !0;
          }
          if (jR("[ian] language", F.getLanguageId()), O) {
            if (!F) {
              console.error("Failed to get cpp model");
              return;
            }
            F.changeDecorations(Z => {
              F && (F.getAllDecorations().map(X => X.id).forEach(X => Z.removeDecoration(X)), s.addedRangesInNewFullModel.forEach(X => {
                Z.addDecoration(_t.lift(X), {
                  description: "ghost-text-decoration",
                  className: "ghost-text-decoration-inline-add"
                });
              }));
            });
            let H = 0;
            const B = F.getOptions().tabSize;
            Array.from({
              length: s.lineCount
            }, (Z, X) => u + X).forEach(Z => {
              if (!F) return;
              const X = F.getLineContent(Z);
              let K = 0;
              for (let Q = 0; Q < X.length; Q++) X[Q] === "	" ? K += B : K += 1;
              H = Math.max(H, K);
            });
            const j = H * v,
              q = L * s.lineCount;
            this.cppPreviewBoxDomNode.style.width = `${j}px`, this.cppPreviewBoxDomNode.style.height = `${q}px`;
            const z = this._editor.getModel()?.uri.path.endsWith(".ipynb"),
              Y = z ? q + 12 : q;
            z && (this.cppPreviewBoxDomNode.style.height = `${Y}px`), setTimeout(() => {
              this.cppPreviewBoxEditor.layout({
                width: j,
                height: Y
              });
            }, 0);
          }
          if (this.editorHostPolicy.positionsCppPreviewBoxFromLineLayout) this.cppPreviewBoxEditor.setScrollTop(this.cppPreviewBoxEditor.getTopForLineNumber(u));else {
            const H = this._editor.getModel()?.uri;
            (H ? DDb(H) : !1) ? this.cppPreviewBoxEditor.setScrollTop(this._editor.getTopForLineNumber(u)) : this.cppPreviewBoxEditor.setScrollTop(Math.max(u - 1, 0) * L);
          }
        }
      }
    } catch (s) {
      console.error(s);
    }
  }
  showChangesAutoCompleteInline(e, t, n, i, r) {
    const s = aDb(e, t, n, i, r),
      {
        success: o,
        inlineModifications: a,
        fullLineModifications: c
      } = s;
    if (o === !1) return {
      success: !1
    };
    if (a !== void 0 && this._updateLineModificationDecorations(a), c !== void 0 && this._editor.getModel()) {
      const p = this._editor.getModel(),
        g = c.map(y => y.content).join(`
`),
        f = Ae.parse(`cpp-ghost-text-temp-tokenize-anysphere://${AKo()}`),
        v = this.languageService.createById(p.getLanguageId()),
        b = this.modelService.createModel(g, v, f, !0, !0, !0);
      try {
        b.tokenization.forceTokenization(b.getLineCount());
        for (let y = 0; y < c.length; y++) {
          const w = c[y],
            E = y + 1,
            x = b.tokenization.getLineTokens(E);
          w.tokens = x;
        }
      } finally {
        b.dispose();
      }
    }
    const l = {},
      u = new Set();
    return c !== void 0 && c.forEach(p => {
      u.add(p.beforeLineNumber), l[p.beforeLineNumber] === void 0 && (l[p.beforeLineNumber] = []), l[p.beforeLineNumber].push({
        content: p.content,
        decorations: p.decorations,
        indexInMultilineAddition: p.indexInMultilineAddition,
        tokens: p.tokens
      });
    }), Array.from(u).sort((p, g) => p - g).forEach(p => {
      const g = l[p];
      g.sort((f, v) => f.indexInMultilineAddition - v.indexInMultilineAddition), this.updateLines(p, g.map(f => ({
        content: f.content,
        decorations: f.decorations,
        tokens: f.tokens
      })), 0);
    }), {
      success: !0,
      inlineModifications: a,
      fullLineModifications: c
    };
  }
  _updateFontStyles() {
    const t = this._editor.getOptions().get(52);
    this._domNode.style.fontFamily = t.fontFamily, this._domNode.style.fontSize = t.fontSize + "px";
  }
  _updateTextContent(e, t) {
    const n = performance.now();
    this._updateTextContentImpl(e, t);
    const i = performance.now();
    this.metricsService.distribution({
      stat: "cpp.client.ghostTextUpdateTime",
      value: i - n
    });
  }
  _updateTextContentImpl(e, t) {
    this._updateFontStyles(), this.abortController?.abort(), this.abortController = new AbortController();
    let n = !1;
    for (this.abortController.signal.addEventListener("abort", () => {
      n = !0;
    }); this._cppGhostTextContainer.firstChild;) this._cppGhostTextContainer.removeChild(this._cppGhostTextContainer.firstChild);
    const i = this._editor.getModel(),
      r = e?.decorationId;
    if (i === null || r === void 0) return;
    const s = i.getEOL();
    let o = i.getDecorationRange(r);
    if (o === null) return;
    o.endLineNumber === i.getLineCount() && o.endColumn === i.getLineMaxColumn(o.endLineNumber) && (o = new _t(o.startLineNumber, o.startColumn, o.endLineNumber + 1, 1));
    let a = i.getValueInRange(o),
      c = e?.replaceText ?? "";
    const l = i.getOffsetAt(o.getStartPosition()),
      u = i.getOffsetAt(o.getEndPosition()),
      h = i.getValue(),
      p = h.substring(0, l) + c + h.substring(u),
      {
        singleLineCharChanges: g,
        charChanges: f,
        wordChanges: v,
        isOnlyAddingToEachChar: b
      } = RDb(a, c, o.startLineNumber, s),
      y = g.every(L => L.removed !== !0);
    if (n) {
      this.removeAllViewZonesInEditorNotModel();
      return;
    }
    let w = !1,
      E = !1,
      x = !1;
    for (let L = 0; L < g.length; L++) if (g[L].added === !0 && g[L].value === s && (x = !0), !g[L].added && !g[L].removed) if (g[L].value === s) E = !1, x = !1;else {
      if (E && x) {
        w = !0;
        break;
      }
      E = !0;
    }
    let A = t?.forceViewZones ?? !1;
    const M = {
        newValue: p,
        changesSinceLastUpdate: t?.changesSinceLastUpdate ?? !1,
        source: e?.source ?? TC.Unknown,
        forceViewZones: A
      },
      D = this._editor.getPosition();
    if (D && y && b && !w && f.length <= 20 && v.length <= 20 && t?.forceDiffBox !== !0) {
      const {
        success: L,
        inlineModifications: O,
        fullLineModifications: F
      } = this.showChangesAutoCompleteInline(g, o.startLineNumber, D, i.getValue(), s);
      if (!L) this.showChangesOnTheRightAndMaybeShowReds(v, i, s, o, M), this.cppService.setSuggestionType(r, ttt.PreviewBox);else {
        if (O) {
          let H = {};
          for (const B of O) H[B.lineNumber] = Math.max(H[B.lineNumber] ?? 0, B.newValue.length - B.oldValue.length);
          this.cursorPredictionService.updateHintLineWidgetMarginLeft(H);
        }
        (F && F.length > 0 || O && O.length > 0) && this.cppService.setSuggestionType(r, ttt.GhostText);
      }
    } else this.showChangesOnTheRightAndMaybeShowReds(v, i, s, o, M), this.cppService.setSuggestionType(r, ttt.PreviewBox);
  }
  update(e, t) {
    t?.avoidEditorWideRemovals !== !0 && this.removeAllInEditorNotModel();
    const n = this._editor.getModel(),
      i = e?.uri,
      r = this.codeEditorService.getActiveCodeEditor(),
      s = this.cppService.isTextFocusedOrSimilarlyFocused(this._editor, r);
    if (n === null || i === void 0) return this.hideAllInEditor_doesntChangeModel();
    if (!(s && n.uri.toString() === i.toString()) && t?.ignoreFocusCheck !== !0) {
      t?.avoidEditorWideRemovals !== !0 && this.hideAllInEditor_doesntChangeModel();
      return;
    }
    if (t?.avoidEditorWideRemovals !== !0 && this.removeAllInModel_DONT_CALL_IF_NOT_FOCUSED(n), this.reactiveStorageService.applicationUserPersistentStorage.cppConfig?.isGhostText !== !0 || e === void 0 || e.immediatelySeen === !0) {
      t?.avoidEditorWideRemovals !== !0 && this.hideAllInEditor_doesntChangeModel();
      return;
    }
    this._cppGhostTextContainer.style.opacity = "1", this._cleanUpPrevious(), this._updateTextContent(e, t), this._editor.layoutContentWidget(this);
  }
  _cleanUpPrevious() {
    this.removeViewZone(), this.clearExistingDecorations(), this.removeAllViewZonesInEditorNotModel();
  }
  removeAllInEditorNotModel() {
    this.removeAllWidgetsInEditorNotModel(), this.removeAllViewZonesInEditorNotModel();
  }
  hideAllInEditor_doesntChangeModel() {
    for (; this._cppGhostTextContainer.firstChild;) this._cppGhostTextContainer.removeChild(this._cppGhostTextContainer.firstChild);
    this.state = UQt.Hidden, this._editor.layoutContentWidget(this), this._cppGhostTextContainer.style.opacity = "0";
  }
  get state() {
    return this._state;
  }
  set state(e) {
    this._state = e;
  }
  addSpacePaddings(e, t, n = "ghost-text-decoration") {
    const i = document.createElement("span"),
      s = this._editor.getOption(52).spaceWidth;
    i.className = n, i.textContent = " ".repeat(t), i.style.width = `${s * t}px`, i.style.display = "inline-block", e.appendChild(i);
  }
  addText(e, t, n) {
    const i = document.createElement("span");
    i.className = n, i.textContent = t, i.style.whiteSpace = "nowrap";
    const r = this._editor.getOption(54);
    i.style.fontSize = `${r}px`, i.style.height = `${r * 1.5}px`, i.style.display = "inline-flex", i.style.alignItems = "center", e.appendChild(i);
  }
  removeViewZone() {
    if (this.viewZoneId !== void 0) {
      const e = this._editor.saveViewState();
      this._editor.changeViewZones(t => {
        t.removeZone(this.viewZoneId), this.viewZoneId = void 0;
      }), e && this._editor.restoreViewState(e);
    }
    this.viewZoneToChangeDecorationId && this._editor.changeDecorations(e => {
      e.removeDecoration(this.viewZoneToChangeDecorationId), this.viewZoneToChangeDecorationId = null;
    });
  }
  updateViewZone(e, t, n) {
    const i = t.lineCount * this._editor.getOption(68);
    this.removeAllViewZonesInEditorNotModel();
    const r = this._editor.getModel();
    if (!r) return;
    const s = this.languageService.createById(r.getLanguageId());
    let o = this.viewZoneEditor.getModel();
    o ? (o.getValue() !== e && o.setValue(e), o.getLanguageId() !== s.languageId && o.setLanguage(s.languageId)) : (o = this.modelService.createModel(e, s, Ae.parse(`cpp-ghost-text-viewzone-anysphere://${AKo()}`), !0, !0, !0), this.viewZoneEditor.setModel(o));
    const a = this.viewZoneEditor.getOption(68),
      c = Math.max(n - 1, 0);
    this.viewZoneEditor.setScrollTop(c * a), o.changeDecorations(u => {
      o && (o.getAllDecorations().map(h => h.id).forEach(h => u.removeDecoration(h)), t.addedRangesInNewFullModel.forEach(h => {
        u.addDecoration(_t.lift(h), {
          description: "ghost-text-decoration",
          className: "ghost-text-decoration-inline-add"
        });
      }), u.addDecoration(new _t(c + 1, 1, c + 1 + t.lineCount, 1), {
        className: "view-zone-in-view-zone-decoration",
        description: "decoration for view zone in view zone",
        isWholeLine: !0
      }));
    }), this.viewZoneEditor.layout({
      width: this.viewZoneEditor.getLayoutInfo().contentWidth,
      height: i
    }), this.viewZoneDomNode.style.height = `${i + 2}px`;
    const l = this._editor.saveViewState();
    this._editor.changeViewZones(u => {
      this.viewZoneId !== void 0 && u.removeZone(this.viewZoneId), this.updateColoredLeftMargin(), this.viewZoneId = u.addZone({
        afterLineNumber: t.changesRangeInBeforeFullModel.endLineNumber,
        heightInPx: i,
        domNode: this.viewZoneDomNode,
        marginDomNode: this.coloredMargin
      });
    }), l && this._editor.restoreViewState(l), this.updateColoredLeftMargin(), this._editor.changeDecorations(u => {
      if (this.viewZoneToChangeDecorationId && (u.removeDecoration(this.viewZoneToChangeDecorationId), this.viewZoneToChangeDecorationId = null), !this._editor.getModel()) return;
      const p = t.changesRangeInBeforeFullModel.startLineNumber,
        g = t.changesRangeInBeforeFullModel.endLineNumber;
      this.viewZoneToChangeDecorationId = u.addDecoration(new _t(p, 1, g, 1), {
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
    const e = document.createElement("div");
    e.className = "cpp-ghost-text-view-zone-margin";
    const t = document.createElement("div");
    t.className = "cpp-ghost-text-view-zone-text-wrapper";
    const n = document.createElement("span");
    n.className = "cpp-ghost-text-view-zone-text";
    const i = this.keybindingService.lookupKeybinding(dMe)?.getLabel();
    return n.textContent = (i ?? "tab").toLowerCase(), n.title = "Tab to accept suggestion", t.appendChild(n), e.appendChild(t), e;
  }
  shouldShowViewZoneWhenPreviewBoxIsClipped3() {
    return this.reactiveStorageService.applicationUserPersistentStorage.shouldShowViewZoneWhenPreviewBoxIsClipped6 ?? !1;
  }
  isPreviewBoxClipped(e, t, n) {
    const i = this._editor.getDomNode();
    if (!i) return !1;
    const r = ua().document;
    if (!r) return !1;
    const s = i.getBoundingClientRect(),
      o = this._editor.getOption(68),
      a = this._editor.getOption(52).typicalHalfwidthCharacterWidth,
      l = Math.max(...e.selectiveNewText.split(`
`).map(y => y.length)) * a;
    let u, h, p;
    if (this.editorHostPolicy.positionsCppPreviewBoxFromLineLayout) {
      u = s.left + (t.column - 1) * a + n, h = s.top + this._editor.getTopForLineNumber(t.lineNumber) - this._editor.getScrollTop();
      const y = t.lineNumber + e.lineCount - 1;
      p = this._editor.getTopForLineNumber(y + 1) - this._editor.getTopForLineNumber(t.lineNumber);
    } else {
      const y = this._editor.getVisibleRanges(),
        w = y.length > 0 ? y[0].startLineNumber : 1;
      u = s.left + (t.column - 1) * a + n, h = s.top + (t.lineNumber - w) * o, p = e.lineCount * o;
    }
    const g = u + l > r.documentElement.clientWidth,
      f = h + p > r.documentElement.clientHeight,
      v = h < 0,
      b = g || f || v;
    return jR("[ian] isClippedRight", g), jR("[ian] isClippedBottom", f), jR("[ian] isClippedTop", v), jR("[ian] isClippedOutsideViewport", b), b;
  }
};
_fr = re([C(1, ic), C(2, Co), C(3, gc), C(4, wt), C(5, yc), C(6, D2), C(7, Wn), C(8, ntt), C(9, itt), C(10, Yr), C(11, yp), C(12, G3t)], _fr);
function lNp(e, t) {
  const n = e.map(i => {
    const r = i.value.split(t);
    return r.map((o, a) => a < r.length - 1 ? [{
      value: o,
      added: i.added,
      removed: i.removed
    }, {
      value: t,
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
function RDb(e, t, n, i) {
  let {
    wordDiffs: r,
    charDiffs: s
  } = ffr(e, t, i);
  const o = lNp(r, i);
  let a = !0;
  for (let u = 0; u < o.length; u++) if (o[u].added !== !0 && o[u].removed === !0 && o[u].value !== i) {
    a = !1;
    break;
  }
  const c = lNp(s, i);
  let l = !0;
  for (let u = 0; u < c.length; u++) if (c[u].added !== !0 && c[u].removed === !0 && c[u].value !== i) {
    l = !1;
    break;
  }
  return {
    singleLineCharChanges: c,
    singleLineWordChanges: o,
    charChanges: s,
    wordChanges: r,
    isOnlyAddingToEachChar: l,
    isOnlyAddingToEachWord: a
  };
}
function MDb(e) {
  const t = e.getLayoutInfo(),
    n = e.getOption(52).typicalHalfwidthCharacterWidth;
  return Math.floor(t.contentWidth / n);
}
var DDb = e => e.scheme === "vscode-notebook-cell" || e.scheme === "ipynb" || e.path.toLowerCase().endsWith(".ipynb");
dn(), nt(), Na(), xo(), qp(), ea();
var PDb = class extends Ka {
  constructor() {
    super({
      id: G8c,
      label: "Update Ghost Text",
      alias: "Update Ghost Text",
      precondition: void 0
    });
  }
  run(e, t, n) {
    const i = mIe.get(t);
    i && i.update();
  }
};
vo(PDb);