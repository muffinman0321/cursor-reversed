var LYc,
  NYc,
  OYc,
  FYc,
  BYc,
  qcs,
  UGg = W({
    "viewModelImpl.js"() {
      "use strict";

      I(), br(), gn(), Tm(), we(), qn(), Ls(), d1(), Acs(), nse(), ya(), rr(), yft(), Vp(), jT(), ZYe(), xft(), DGg(), kYc(), wue(), TYc(), bCi(), OGg(), FGg(), LYc = !0, NYc = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l) {
          if (super(), this.languageConfigurationService = o, this._themeService = a, this._attachedView = c, this._transactionalTarget = l, this.hiddenAreasModel = new BYc(), this.previousHiddenAreas = [], this._editorId = e, this._configuration = t, this.model = n, this._eventDispatcher = new YKc(), this.onEvent = this._eventDispatcher.onEvent, this.cursorConfig = new pYe(this.model.getLanguageId(), this.model.getOptions(), this._configuration, this.languageConfigurationService), this._updateConfigurationViewLineCount = this._register(new sc(() => this._updateConfigurationViewLineCountNow(), 0)), this._hasFocus = !1, this._viewportStart = OYc.create(this.model), this.glyphLanes = new DYc(0), LYc && this.model.isTooLargeForTokenization()) this._lines = new RYc(this.model);else {
            const u = this._configuration.options,
              h = u.get(52),
              p = u.get(144),
              g = u.get(152),
              f = u.get(143),
              v = u.get(134);
            this._lines = new xYc(this._editorId, this.model, i, r, h, this.model.getOptions().tabSize, p, g.wrappingColumn, f, v);
          }
          this.coordinatesConverter = this._lines.createCoordinatesConverter(), this._cursor = this._register(new Ics(n, this, this.coordinatesConverter, this.cursorConfig)), this.viewLayout = this._register(new yYc(this._configuration, this.getLineCount(), s)), this._register(this.viewLayout.onDidScroll(u => {
            u.scrollTopChanged && this._handleVisibleLinesChanged(), u.scrollTopChanged && this._viewportStart.invalidate(), this._eventDispatcher.emitSingleViewEvent(new jKc(u)), this._eventDispatcher.emitOutgoingEvent(new QKc(u.oldScrollWidth, u.oldScrollLeft, u.oldScrollHeight, u.oldScrollTop, u.scrollWidth, u.scrollLeft, u.scrollHeight, u.scrollTop));
          })), this._register(this.viewLayout.onDidContentSizeChange(u => {
            this._eventDispatcher.emitOutgoingEvent(u);
          })), this._decorations = new CYc(this._editorId, this.model, this._configuration, this._lines, this.coordinatesConverter), this._registerModelEvents(), this._register(this._configuration.onDidChangeFast(u => {
            try {
              const h = this._eventDispatcher.beginEmitViewEvents();
              this._onConfigurationChanged(h, u);
            } finally {
              this._eventDispatcher.endEmitViewEvents();
            }
          })), this._register(Ncs.getInstance().onDidChange(() => {
            this._eventDispatcher.emitSingleViewEvent(new zKc());
          })), this._register(this._themeService.onDidColorThemeChange(u => {
            this._invalidateDecorationsColorCache(), this._eventDispatcher.emitSingleViewEvent(new VKc(u));
          })), this._updateConfigurationViewLineCountNow();
        }
        dispose() {
          super.dispose(), this._decorations.dispose(), this._lines.dispose(), this._viewportStart.dispose(), this._eventDispatcher.dispose();
        }
        createLineBreaksComputer() {
          return this._lines.createLineBreaksComputer();
        }
        addViewEventHandler(e) {
          this._eventDispatcher.addViewEventHandler(e);
        }
        removeViewEventHandler(e) {
          this._eventDispatcher.removeViewEventHandler(e);
        }
        _updateConfigurationViewLineCountNow() {
          this._configuration.setViewLineCount(this._lines.getViewLineCount());
        }
        getModelVisibleRanges() {
          const e = this.viewLayout.getLinesViewportData(),
            t = new _t(e.startLineNumber, this.getLineMinColumn(e.startLineNumber), e.endLineNumber, this.getLineMaxColumn(e.endLineNumber));
          return this._toModelVisibleRanges(t);
        }
        visibleLinesStabilized() {
          const e = this.getModelVisibleRanges();
          this._attachedView.setVisibleLines(e, !0);
        }
        _handleVisibleLinesChanged() {
          const e = this.getModelVisibleRanges();
          this._attachedView.setVisibleLines(e, !1);
        }
        setHasFocus(e) {
          this._hasFocus = e, this._cursor.setHasFocus(e), this._eventDispatcher.emitSingleViewEvent(new WKc(e)), this._eventDispatcher.emitOutgoingEvent(new Ecs(!e, e));
        }
        setHasWidgetFocus(e) {
          this._eventDispatcher.emitOutgoingEvent(new ZKc(!e, e));
        }
        onCompositionStart() {
          this._eventDispatcher.emitSingleViewEvent(new BKc());
        }
        onCompositionEnd() {
          this._eventDispatcher.emitSingleViewEvent(new UKc());
        }
        _captureStableViewport() {
          if (this._viewportStart.isValid && this.viewLayout.getCurrentScrollTop() > 0) {
            const e = new Yn(this._viewportStart.viewLineNumber, this.getLineMinColumn(this._viewportStart.viewLineNumber)),
              t = this.coordinatesConverter.convertViewPositionToModelPosition(e);
            return new qcs(t, this._viewportStart.startLineDelta);
          }
          return new qcs(null, 0);
        }
        _onConfigurationChanged(e, t) {
          const n = this._captureStableViewport(),
            i = this._configuration.options,
            r = i.get(52),
            s = i.get(144),
            o = i.get(152),
            a = i.get(143),
            c = i.get(134);
          this._lines.setWrappingSettings(r, s, o.wrappingColumn, a, c) && (e.emitViewEvent(new Kyn()), e.emitViewEvent(new Yyn()), e.emitViewEvent(new XYe(null)), this._cursor.onLineMappingChanged(e), this._decorations.onLineMappingChanged(), this.viewLayout.onFlushed(this.getLineCount()), this._updateConfigurationViewLineCount.schedule()), t.hasChanged(96) && (this._decorations.reset(), e.emitViewEvent(new XYe(null))), t.hasChanged(103) && (this._decorations.reset(), e.emitViewEvent(new XYe(null))), e.emitViewEvent(new $Kc(t)), this.viewLayout.onConfigurationChanged(t), n.recoverViewportStart(this.coordinatesConverter, this.viewLayout), pYe.shouldRecreate(t) && (this.cursorConfig = new pYe(this.model.getLanguageId(), this.model.getOptions(), this._configuration, this.languageConfigurationService), this._cursor.updateConfiguration(this.cursorConfig));
        }
        _registerModelEvents() {
          this._register(this.model.onDidChangeContentOrInjectedText(e => {
            try {
              const n = this._eventDispatcher.beginEmitViewEvents();
              let i = !1,
                r = !1;
              const s = e instanceof Ayn ? e.rawContentChangedEvent.changes : e.changes,
                o = e instanceof Ayn ? e.rawContentChangedEvent.versionId : null,
                a = this._lines.createLineBreaksComputer();
              for (const u of s) switch (u.changeType) {
                case J9e.LinesInserted:
                  {
                    for (let h = 0; h < u.detail.length; h++) {
                      const p = u.detail[h];
                      let g = u.injectedTexts[h];
                      g && (g = g.filter(f => !f.ownerId || f.ownerId === this._editorId)), a.addRequest(p, g, null);
                    }
                    break;
                  }
                case J9e.LineChanged:
                  {
                    let h = null;
                    u.injectedText && (h = u.injectedText.filter(p => !p.ownerId || p.ownerId === this._editorId)), a.addRequest(u.detail, h, null);
                    break;
                  }
              }
              const c = a.finalize(),
                l = new Nfe(c);
              for (const u of s) switch (u.changeType) {
                case J9e.Flush:
                  {
                    this._lines.onModelFlushed(), n.emitViewEvent(new Kyn()), this._decorations.reset(), this.viewLayout.onFlushed(this.getLineCount()), i = !0;
                    break;
                  }
                case J9e.LinesDeleted:
                  {
                    const h = this._lines.onModelLinesDeleted(o, u.fromLineNumber, u.toLineNumber);
                    h !== null && (n.emitViewEvent(h), this.viewLayout.onLinesDeleted(h.fromLineNumber, h.toLineNumber)), i = !0;
                    break;
                  }
                case J9e.LinesInserted:
                  {
                    const h = l.takeCount(u.detail.length),
                      p = this._lines.onModelLinesInserted(o, u.fromLineNumber, u.toLineNumber, h);
                    p !== null && (n.emitViewEvent(p), this.viewLayout.onLinesInserted(p.fromLineNumber, p.toLineNumber)), i = !0;
                    break;
                  }
                case J9e.LineChanged:
                  {
                    const h = l.dequeue(),
                      [p, g, f, v] = this._lines.onModelLineChanged(o, u.lineNumber, h);
                    r = p, g && n.emitViewEvent(g), f && (n.emitViewEvent(f), this.viewLayout.onLinesInserted(f.fromLineNumber, f.toLineNumber)), v && (n.emitViewEvent(v), this.viewLayout.onLinesDeleted(v.fromLineNumber, v.toLineNumber));
                    break;
                  }
                case J9e.EOLChanged:
                  break;
              }
              o !== null && this._lines.acceptVersionId(o), this.viewLayout.onHeightMaybeChanged(), !i && r && (n.emitViewEvent(new Yyn()), n.emitViewEvent(new XYe(null)), this._cursor.onLineMappingChanged(n), this._decorations.onLineMappingChanged());
            } finally {
              this._eventDispatcher.endEmitViewEvents();
            }
            const t = this._viewportStart.isValid;
            if (this._viewportStart.invalidate(), this._configuration.setModelLineCount(this.model.getLineCount()), this._updateConfigurationViewLineCountNow(), !this._hasFocus && this.model.getAttachedEditorCount() >= 2 && t) {
              const n = this.model._getTrackedRange(this._viewportStart.modelTrackedRange);
              if (n) {
                const i = this.coordinatesConverter.convertModelPositionToViewPosition(n.getStartPosition()),
                  r = this.viewLayout.getVerticalOffsetForLineNumber(i.lineNumber);
                this.viewLayout.setScrollPosition({
                  scrollTop: r + this._viewportStart.startLineDelta
                }, 1);
              }
            }
            try {
              const n = this._eventDispatcher.beginEmitViewEvents();
              e instanceof Ayn && n.emitOutgoingEvent(new oYc(e.contentChangedEvent)), this._cursor.onModelContentChanged(n, e);
            } finally {
              this._eventDispatcher.endEmitViewEvents();
            }
            this._handleVisibleLinesChanged();
          })), this._register(this.model.onDidChangeTokens(e => {
            const t = [];
            for (let n = 0, i = e.ranges.length; n < i; n++) {
              const r = e.ranges[n],
                s = this.coordinatesConverter.convertModelPositionToViewPosition(new Yn(r.fromLineNumber, 1)).lineNumber,
                o = this.coordinatesConverter.convertModelPositionToViewPosition(new Yn(r.toLineNumber, this.model.getLineMaxColumn(r.toLineNumber))).lineNumber;
              t[n] = {
                fromLineNumber: s,
                toLineNumber: o
              };
            }
            this._eventDispatcher.emitSingleViewEvent(new qKc(t)), this._eventDispatcher.emitOutgoingEvent(new cYc(e));
          })), this._register(this.model.onDidChangeLanguageConfiguration(e => {
            this._eventDispatcher.emitSingleViewEvent(new GKc()), this.cursorConfig = new pYe(this.model.getLanguageId(), this.model.getOptions(), this._configuration, this.languageConfigurationService), this._cursor.updateConfiguration(this.cursorConfig), this._eventDispatcher.emitOutgoingEvent(new sYc(e));
          })), this._register(this.model.onDidChangeLanguage(e => {
            this.cursorConfig = new pYe(this.model.getLanguageId(), this.model.getOptions(), this._configuration, this.languageConfigurationService), this._cursor.updateConfiguration(this.cursorConfig), this._eventDispatcher.emitOutgoingEvent(new rYc(e));
          })), this._register(this.model.onDidChangeOptions(e => {
            if (this._lines.setTabSize(this.model.getOptions().tabSize)) {
              try {
                const t = this._eventDispatcher.beginEmitViewEvents();
                t.emitViewEvent(new Kyn()), t.emitViewEvent(new Yyn()), t.emitViewEvent(new XYe(null)), this._cursor.onLineMappingChanged(t), this._decorations.onLineMappingChanged(), this.viewLayout.onFlushed(this.getLineCount());
              } finally {
                this._eventDispatcher.endEmitViewEvents();
              }
              this._updateConfigurationViewLineCount.schedule();
            }
            this.cursorConfig = new pYe(this.model.getLanguageId(), this.model.getOptions(), this._configuration, this.languageConfigurationService), this._cursor.updateConfiguration(this.cursorConfig), this._eventDispatcher.emitOutgoingEvent(new aYc(e));
          })), this._register(this.model.onDidChangeDecorations(e => {
            this._decorations.onModelDecorationsChanged(), this._eventDispatcher.emitSingleViewEvent(new XYe(e)), this._eventDispatcher.emitOutgoingEvent(new iYc(e));
          }));
        }
        setHiddenAreas(e, t, n) {
          this.hiddenAreasModel.setHiddenAreas(t, e);
          const i = this.hiddenAreasModel.getMergedRanges();
          if (i === this.previousHiddenAreas && !n) return;
          this.previousHiddenAreas = i;
          const r = this._captureStableViewport();
          let s = !1;
          try {
            const o = this._eventDispatcher.beginEmitViewEvents();
            s = this._lines.setHiddenAreas(i), s && (o.emitViewEvent(new Kyn()), o.emitViewEvent(new Yyn()), o.emitViewEvent(new XYe(null)), this._cursor.onLineMappingChanged(o), this._decorations.onLineMappingChanged(), this.viewLayout.onFlushed(this.getLineCount()), this.viewLayout.onHeightMaybeChanged());
            const a = r.viewportStartModelPosition?.lineNumber;
            a && i.some(l => l.startLineNumber <= a && a <= l.endLineNumber) || r.recoverViewportStart(this.coordinatesConverter, this.viewLayout);
          } finally {
            this._eventDispatcher.endEmitViewEvents();
          }
          this._updateConfigurationViewLineCount.schedule(), s && this._eventDispatcher.emitOutgoingEvent(new eYc());
        }
        getVisibleRangesPlusViewportAboveBelow() {
          const e = this._configuration.options.get(151),
            t = this._configuration.options.get(68),
            n = Math.max(20, Math.round(e.height / t)),
            i = this.viewLayout.getLinesViewportData(),
            r = Math.max(1, i.completelyVisibleStartLineNumber - n),
            s = Math.min(this.getLineCount(), i.completelyVisibleEndLineNumber + n);
          return this._toModelVisibleRanges(new _t(r, this.getLineMinColumn(r), s, this.getLineMaxColumn(s)));
        }
        getVisibleRanges() {
          const e = this.getCompletelyVisibleViewRange();
          return this._toModelVisibleRanges(e);
        }
        getHiddenAreas() {
          return this._lines.getHiddenAreas();
        }
        _toModelVisibleRanges(e) {
          const t = this.coordinatesConverter.convertViewRangeToModelRange(e),
            n = this._lines.getHiddenAreas();
          if (n.length === 0) return [t];
          const i = [];
          let r = 0,
            s = t.startLineNumber,
            o = t.startColumn;
          const a = t.endLineNumber,
            c = t.endColumn;
          for (let l = 0, u = n.length; l < u; l++) {
            const h = n[l].startLineNumber,
              p = n[l].endLineNumber;
            p < s || h > a || (s < h && (i[r++] = new _t(s, o, h - 1, this.model.getLineMaxColumn(h - 1))), s = p + 1, o = 1);
          }
          return (s < a || s === a && o < c) && (i[r++] = new _t(s, o, a, c)), i;
        }
        getCompletelyVisibleViewRange() {
          const e = this.viewLayout.getLinesViewportData(),
            t = e.completelyVisibleStartLineNumber,
            n = e.completelyVisibleEndLineNumber;
          return new _t(t, this.getLineMinColumn(t), n, this.getLineMaxColumn(n));
        }
        getCompletelyVisibleViewRangeAtScrollTop(e) {
          const t = this.viewLayout.getLinesViewportDataAtScrollTop(e),
            n = t.completelyVisibleStartLineNumber,
            i = t.completelyVisibleEndLineNumber;
          return new _t(n, this.getLineMinColumn(n), i, this.getLineMaxColumn(i));
        }
        saveState() {
          const e = this.viewLayout.saveState(),
            t = e.scrollTop,
            n = this.viewLayout.getLineNumberAtVerticalOffset(t),
            i = this.coordinatesConverter.convertViewPositionToModelPosition(new Yn(n, this.getLineMinColumn(n))),
            r = this.viewLayout.getVerticalOffsetForLineNumber(n) - t;
          return {
            scrollLeft: e.scrollLeft,
            firstPosition: i,
            firstPositionDeltaTop: r
          };
        }
        reduceRestoreState(e) {
          if (typeof e.firstPosition > "u") return this._reduceRestoreStateCompatibility(e);
          const t = this.model.validatePosition(e.firstPosition),
            n = this.coordinatesConverter.convertModelPositionToViewPosition(t),
            i = this.viewLayout.getVerticalOffsetForLineNumber(n.lineNumber) - e.firstPositionDeltaTop;
          return {
            scrollLeft: e.scrollLeft,
            scrollTop: i
          };
        }
        _reduceRestoreStateCompatibility(e) {
          return {
            scrollLeft: e.scrollLeft,
            scrollTop: e.scrollTopWithoutViewZones
          };
        }
        getTabSize() {
          return this.model.getOptions().tabSize;
        }
        getLineCount() {
          return this._lines.getViewLineCount();
        }
        setViewport(e, t, n) {
          this._viewportStart.update(this, e);
        }
        getActiveIndentGuide(e, t, n) {
          return this._lines.getActiveIndentGuide(e, t, n);
        }
        getLinesIndentGuides(e, t) {
          return this._lines.getViewLinesIndentGuides(e, t);
        }
        getBracketGuidesInRangeByLine(e, t, n, i) {
          return this._lines.getViewLinesBracketGuides(e, t, n, i);
        }
        getLineContent(e) {
          return this._lines.getViewLineContent(e);
        }
        getLineLength(e) {
          return this._lines.getViewLineLength(e);
        }
        getLineMinColumn(e) {
          return this._lines.getViewLineMinColumn(e);
        }
        getLineMaxColumn(e) {
          return this._lines.getViewLineMaxColumn(e);
        }
        getLineFirstNonWhitespaceColumn(e) {
          const t = c$(this.getLineContent(e));
          return t === -1 ? 0 : t + 1;
        }
        getLineLastNonWhitespaceColumn(e) {
          const t = eue(this.getLineContent(e));
          return t === -1 ? 0 : t + 2;
        }
        getMinimapDecorationsInRange(e) {
          return this._decorations.getMinimapDecorationsInRange(e);
        }
        getDecorationsInViewport(e) {
          return this._decorations.getDecorationsViewportData(e).decorations;
        }
        getInjectedTextAt(e) {
          return this._lines.getInjectedTextAt(e);
        }
        getViewportViewLineRenderingData(e, t) {
          const i = this._decorations.getDecorationsViewportData(e).inlineDecorations[t - e.startLineNumber];
          return this._getViewLineRenderingData(t, i);
        }
        getViewLineRenderingData(e) {
          const t = this._decorations.getInlineDecorationsOnLine(e);
          return this._getViewLineRenderingData(e, t);
        }
        _getViewLineRenderingData(e, t) {
          const n = this.model.mightContainRTL(),
            i = this.model.mightContainNonBasicASCII(),
            r = this.getTabSize(),
            s = this._lines.getViewLineData(e);
          return s.inlineDecorations && (t = [...t, ...s.inlineDecorations.map(o => o.toInlineDecoration(e))]), new XBt(s.minColumn, s.maxColumn, s.content, s.continuesWithWrappedLine, n, i, s.tokens, t, r, s.startVisibleColumn);
        }
        getViewLineData(e) {
          return this._lines.getViewLineData(e);
        }
        getMinimapLinesRenderingData(e, t, n) {
          const i = this._lines.getViewLinesData(e, t, n);
          return new fYc(this.getTabSize(), i);
        }
        getAllOverviewRulerDecorations(e) {
          const t = this.model.getOverviewRulerDecorations(this._editorId, vwi(this._configuration.options)),
            n = new FYc();
          for (const i of t) {
            const r = i.options,
              s = r.overviewRuler;
            if (!s) continue;
            const o = s.position;
            if (o === 0) continue;
            const a = s.getColor(e.value),
              c = this.coordinatesConverter.getViewLineNumberOfModelPosition(i.range.startLineNumber, i.range.startColumn),
              l = this.coordinatesConverter.getViewLineNumberOfModelPosition(i.range.endLineNumber, i.range.endColumn);
            n.accept(a, r.zIndex, c, l, o);
          }
          return n.asArray;
        }
        _invalidateDecorationsColorCache() {
          const e = this.model.getOverviewRulerDecorations();
          for (const t of e) t.options.overviewRuler?.invalidateCachedColor(), t.options.minimap?.invalidateCachedColor();
        }
        getValueInRange(e, t) {
          const n = this.coordinatesConverter.convertViewRangeToModelRange(e);
          return this.model.getValueInRange(n, t);
        }
        getValueLengthInRange(e, t) {
          const n = this.coordinatesConverter.convertViewRangeToModelRange(e);
          return this.model.getValueLengthInRange(n, t);
        }
        modifyPosition(e, t) {
          const n = this.coordinatesConverter.convertViewPositionToModelPosition(e),
            i = this.model.modifyPosition(n, t);
          return this.coordinatesConverter.convertModelPositionToViewPosition(i);
        }
        deduceModelPositionRelativeToViewPosition(e, t, n) {
          const i = this.coordinatesConverter.convertViewPositionToModelPosition(e);
          this.model.getEOL().length === 2 && (t < 0 ? t -= n : t += n);
          const s = this.model.getOffsetAt(i) + t;
          return this.model.getPositionAt(s);
        }
        getPlainTextToCopy(e, t, n) {
          const i = n ? `\r
` : this.model.getEOL();
          e = e.slice(0), e.sort(_t.compareRangesUsingStarts);
          let r = !1,
            s = !1;
          for (const a of e) a.isEmpty() ? r = !0 : s = !0;
          if (!s) {
            if (!t) return "";
            const a = e.map(l => l.startLineNumber);
            let c = "";
            for (let l = 0; l < a.length; l++) l > 0 && a[l - 1] === a[l] || (c += this.model.getLineContent(a[l]) + i);
            return c;
          }
          if (r && t) {
            const a = [];
            let c = 0;
            for (const l of e) {
              const u = l.startLineNumber;
              l.isEmpty() ? u !== c && a.push(this.model.getLineContent(u)) : a.push(this.model.getValueInRange(l, n ? 2 : 0)), c = u;
            }
            return a.length === 1 ? a[0] : a;
          }
          const o = [];
          for (const a of e) a.isEmpty() || o.push(this.model.getValueInRange(a, n ? 2 : 0));
          return o.length === 1 ? o[0] : o;
        }
        getRichTextToCopy(e, t) {
          const n = this.model.getLanguageId();
          if (n === ky || e.length !== 1) return null;
          let i = e[0];
          if (i.isEmpty()) {
            if (!t) return null;
            const l = i.startLineNumber;
            i = new _t(l, this.model.getLineMinColumn(l), l, this.model.getLineMaxColumn(l));
          }
          const r = this._configuration.options.get(52),
            s = this._getColorMap(),
            a = /[:;\\\/<>]/.test(r.fontFamily) || r.fontFamily === _A.fontFamily;
          let c;
          return a ? c = _A.fontFamily : (c = r.fontFamily, c = c.replace(/"/g, "'"), /[,']/.test(c) || /[+ ]/.test(c) && (c = `'${c}'`), c = `${c}, ${_A.fontFamily}`), {
            mode: n,
            html: `<div style="color: ${s[1]};background-color: ${s[2]};font-family: ${c};font-weight: ${r.fontWeight};font-size: ${r.fontSize}px;line-height: ${r.lineHeight}px;white-space: pre;">` + this._getHTMLToCopy(i, s) + "</div>"
          };
        }
        _getHTMLToCopy(e, t) {
          const n = e.startLineNumber,
            i = e.startColumn,
            r = e.endLineNumber,
            s = e.endColumn,
            o = this.getTabSize();
          let a = "";
          for (let c = n; c <= r; c++) {
            const l = this.model.tokenization.getLineTokens(c),
              u = l.getLineContent(),
              h = c === n ? i - 1 : 0,
              p = c === r ? s - 1 : u.length;
            u === "" ? a += "<br>" : a += hYc(u, l.inflate(), t, h, p, o, Ho);
          }
          return a;
        }
        _getColorMap() {
          const e = qy.getColorMap(),
            t = ["#000000"];
          if (e) for (let n = 1, i = e.length; n < i; n++) t[n] = Ri.Format.CSS.formatHex(e[n]);
          return t;
        }
        getPrimaryCursorState() {
          return this._cursor.getPrimaryCursorState();
        }
        getLastAddedCursorIndex() {
          return this._cursor.getLastAddedCursorIndex();
        }
        getCursorStates() {
          return this._cursor.getCursorStates();
        }
        setCursorStates(e, t, n) {
          return this._withViewEventsCollector(i => this._cursor.setStates(i, e, t, n));
        }
        getCursorColumnSelectData() {
          return this._cursor.getCursorColumnSelectData();
        }
        getCursorAutoClosedCharacters() {
          return this._cursor.getAutoClosedCharacters();
        }
        setCursorColumnSelectData(e) {
          this._cursor.setCursorColumnSelectData(e);
        }
        getPrevEditOperationType() {
          return this._cursor.getPrevEditOperationType();
        }
        setPrevEditOperationType(e) {
          this._cursor.setPrevEditOperationType(e);
        }
        getSelection() {
          return this._cursor.getSelection();
        }
        getSelections() {
          return this._cursor.getSelections();
        }
        getPosition() {
          return this._cursor.getPrimaryCursorState().modelState.position;
        }
        setSelections(e, t, n = 0) {
          this._withViewEventsCollector(i => this._cursor.setSelections(i, e, t, n));
        }
        saveCursorState() {
          return this._cursor.saveState();
        }
        restoreCursorState(e) {
          this._withViewEventsCollector(t => this._cursor.restoreState(t, e));
        }
        _executeCursorEdit(e) {
          if (this._cursor.context.cursorConfig.readOnly) {
            this._eventDispatcher.emitOutgoingEvent(new nYc());
            return;
          }
          this._withViewEventsCollector(e);
        }
        executeEdits(e, t, n) {
          this._executeCursorEdit(i => this._cursor.executeEdits(i, e, t, n));
        }
        startComposition() {
          this._executeCursorEdit(e => this._cursor.startComposition(e));
        }
        endComposition(e) {
          this._executeCursorEdit(t => this._cursor.endComposition(t, e));
        }
        type(e, t) {
          this._executeCursorEdit(n => this._cursor.type(n, e, t));
        }
        compositionType(e, t, n, i, r) {
          this._executeCursorEdit(s => this._cursor.compositionType(s, e, t, n, i, r));
        }
        paste(e, t, n, i) {
          this._executeCursorEdit(r => this._cursor.paste(r, e, t, n, i));
        }
        cut(e) {
          this._executeCursorEdit(t => this._cursor.cut(t, e));
        }
        executeCommand(e, t) {
          this._executeCursorEdit(n => this._cursor.executeCommand(n, e, t));
        }
        executeCommands(e, t) {
          this._executeCursorEdit(n => this._cursor.executeCommands(n, e, t));
        }
        revealAllCursors(e, t, n = !1) {
          this._withViewEventsCollector(i => this._cursor.revealAll(i, e, n, zW.Simple, t, 0));
        }
        revealPrimaryCursor(e, t, n = !1) {
          this._withViewEventsCollector(i => this._cursor.revealPrimary(i, e, n, zW.Simple, t, 0));
        }
        revealTopMostCursor(e) {
          const t = this._cursor.getTopMostViewPosition(),
            n = new _t(t.lineNumber, t.column, t.lineNumber, t.column);
          this._withViewEventsCollector(i => i.emitViewEvent(new YBt(e, !1, n, null, zW.Simple, !0, 0)));
        }
        revealBottomMostCursor(e) {
          const t = this._cursor.getBottomMostViewPosition(),
            n = new _t(t.lineNumber, t.column, t.lineNumber, t.column);
          this._withViewEventsCollector(i => i.emitViewEvent(new YBt(e, !1, n, null, zW.Simple, !0, 0)));
        }
        revealRange(e, t, n, i, r) {
          this._withViewEventsCollector(s => s.emitViewEvent(new YBt(e, !1, n, null, i, t, r)));
        }
        changeWhitespace(e) {
          this.viewLayout.changeWhitespace(e) && (this._eventDispatcher.emitSingleViewEvent(new KKc()), this._eventDispatcher.emitOutgoingEvent(new JKc()));
        }
        _withViewEventsCollector(e) {
          return this._transactionalTarget.batchChanges(() => {
            try {
              const t = this._eventDispatcher.beginEmitViewEvents();
              return e(t);
            } finally {
              this._eventDispatcher.endEmitViewEvents();
            }
          });
        }
        batchEvents(e) {
          this._withViewEventsCollector(() => {
            e();
          });
        }
        normalizePosition(e, t) {
          return this._lines.normalizePosition(e, t);
        }
        getLineIndentColumn(e) {
          return this._lines.getLineIndentColumn(e);
        }
      }, OYc = class aYm {
        constructor(t, n, i, r, s) {
          this._model = t, this._viewLineNumber = n, this._isValid = i, this._modelTrackedRange = r, this._startLineDelta = s;
        }
        static create(t) {
          const n = t._setTrackedRange(null, new _t(1, 1, 1, 1), 1);
          return new aYm(t, 1, !1, n, 0);
        }
        get viewLineNumber() {
          return this._viewLineNumber;
        }
        get isValid() {
          return this._isValid;
        }
        get modelTrackedRange() {
          return this._modelTrackedRange;
        }
        get startLineDelta() {
          return this._startLineDelta;
        }
        dispose() {
          this._model._setTrackedRange(this._modelTrackedRange, null, 1);
        }
        update(t, n) {
          const i = t.coordinatesConverter.convertViewPositionToModelPosition(new Yn(n, t.getLineMinColumn(n))),
            r = t.model._setTrackedRange(this._modelTrackedRange, new _t(i.lineNumber, i.column, i.lineNumber, i.column), 1),
            s = t.viewLayout.getVerticalOffsetForLineNumber(n),
            o = t.viewLayout.getCurrentScrollTop();
          this._viewLineNumber = n, this._isValid = !0, this._modelTrackedRange = r, this._startLineDelta = o - s;
        }
        invalidate() {
          this._isValid = !1;
        }
      }, FYc = class {
        constructor() {
          this._asMap = Object.create(null), this.asArray = [];
        }
        accept(e, t, n, i, r) {
          const s = this._asMap[e];
          if (s) {
            const o = s.data,
              a = o[o.length - 3],
              c = o[o.length - 1];
            if (a === r && c + 1 >= n) {
              i > c && (o[o.length - 1] = i);
              return;
            }
            o.push(r, n, i);
          } else {
            const o = new CCi(e, t, [r, n, i]);
            this._asMap[e] = o, this.asArray.push(o);
          }
        }
      }, BYc = class {
        constructor() {
          this.hiddenAreas = new Map(), this.shouldRecompute = !1, this.ranges = [];
        }
        setHiddenAreas(e, t) {
          const n = this.hiddenAreas.get(e);
          n && PYc(n, t) || (this.hiddenAreas.set(e, t), this.shouldRecompute = !0);
        }
        getMergedRanges() {
          if (!this.shouldRecompute) return this.ranges;
          this.shouldRecompute = !1;
          const e = Array.from(this.hiddenAreas.values()).reduce((t, n) => BGg(t, n), []);
          return PYc(this.ranges, e) ? this.ranges : (this.ranges = e, this.ranges);
        }
      }, qcs = class {
        constructor(e, t) {
          this.viewportStartModelPosition = e, this.startLineDelta = t;
        }
        recoverViewportStart(e, t) {
          if (!this.viewportStartModelPosition) return;
          const n = e.convertModelPositionToViewPosition(this.viewportStartModelPosition),
            i = t.getVerticalOffsetForLineNumber(n.lineNumber);
          t.setScrollPosition({
            scrollTop: i + this.startLineDelta
          }, 1);
        }
      };
    }
  });
function mse(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function x_(e) {
  return new KW(e);
}