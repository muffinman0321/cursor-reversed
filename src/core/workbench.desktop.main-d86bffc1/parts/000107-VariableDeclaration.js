var OKc,
  FKc,
  gCi,
  fCi,
  IGg = W({
    "monospaceLineBreaksComputer.js"() {
      "use strict";

      I(), jy(), Ls(), P3t(), yft(), PKc(), OKc = class JKm {
        static create(t) {
          return new JKm(t.get(139), t.get(138));
        }
        constructor(t, n) {
          this.classifier = new FKc(t, n);
        }
        createLineBreaksComputer(t, n, i, r, s) {
          const o = [],
            a = [],
            c = [];
          return {
            addRequest: (l, u, h) => {
              o.push(l), a.push(u), c.push(h);
            },
            finalize: () => {
              const l = t.typicalFullwidthCharacterWidth / t.typicalHalfwidthCharacterWidth,
                u = [];
              for (let h = 0, p = o.length; h < p; h++) {
                const g = a[h],
                  f = c[h];
                f && !f.injectionOptions && !g ? u[h] = TGg(this.classifier, f, o[h], n, i, l, r, s) : u[h] = EGg(this.classifier, o[h], g, n, i, l, r, s);
              }
              return gCi.length = 0, fCi.length = 0, u;
            }
          };
        }
      }, FKc = class extends rbn {
        constructor(e, t) {
          super(0);
          for (let n = 0; n < e.length; n++) this.set(e.charCodeAt(n), 1);
          for (let n = 0; n < t.length; n++) this.set(t.charCodeAt(n), 2);
        }
        get(e) {
          return e >= 0 && e < 256 ? this._asciiMap[e] : e >= 12352 && e <= 12543 || e >= 13312 && e <= 19903 || e >= 19968 && e <= 40959 ? 3 : this._map.get(e) || this._defaultValue;
        }
      }, gCi = [], fCi = [];
    }
  }),
  kcs,
  xGg = W({
    "oneCursor.js"() {
      "use strict";

      I(), nse(), ya(), rr(), vf(), kcs = class eYm {
        constructor(t) {
          this._selTrackedRange = null, this._trackSelection = !0, this._setState(t, new UW(new _t(1, 1, 1, 1), 0, 0, new Yn(1, 1), 0), new UW(new _t(1, 1, 1, 1), 0, 0, new Yn(1, 1), 0));
        }
        dispose(t) {
          this._removeTrackedRange(t);
        }
        startTrackingSelection(t) {
          this._trackSelection = !0, this._updateTrackedRange(t);
        }
        stopTrackingSelection(t) {
          this._trackSelection = !1, this._removeTrackedRange(t);
        }
        _updateTrackedRange(t) {
          this._trackSelection && (this._selTrackedRange = t.model._setTrackedRange(this._selTrackedRange, this.modelState.selection, 0));
        }
        _removeTrackedRange(t) {
          this._selTrackedRange = t.model._setTrackedRange(this._selTrackedRange, null, 0);
        }
        asCursorState() {
          return new Ib(this.modelState, this.viewState);
        }
        readSelectionFromMarkers(t) {
          const n = t.model._getTrackedRange(this._selTrackedRange);
          return this.modelState.selection.isEmpty() && !n.isEmpty() ? Ja.fromRange(n.collapseToEnd(), this.modelState.selection.getDirection()) : Ja.fromRange(n, this.modelState.selection.getDirection());
        }
        ensureValidState(t) {
          this._setState(t, this.modelState, this.viewState);
        }
        setState(t, n, i) {
          this._setState(t, n, i);
        }
        static _validatePositionWithCache(t, n, i, r) {
          return n.equals(i) ? r : t.normalizePosition(n, 2);
        }
        static _validateViewState(t, n) {
          const i = n.position,
            r = n.selectionStart.getStartPosition(),
            s = n.selectionStart.getEndPosition(),
            o = t.normalizePosition(i, 2),
            a = this._validatePositionWithCache(t, r, i, o),
            c = this._validatePositionWithCache(t, s, r, a);
          return i.equals(o) && r.equals(a) && s.equals(c) ? n : new UW(_t.fromPositions(a, c), n.selectionStartKind, n.selectionStartLeftoverVisibleColumns + r.column - a.column, o, n.leftoverVisibleColumns + i.column - o.column);
        }
        _setState(t, n, i) {
          if (i && (i = eYm._validateViewState(t.viewModel, i)), n) {
            const r = t.model.validateRange(n.selectionStart),
              s = n.selectionStart.equalsRange(r) ? n.selectionStartLeftoverVisibleColumns : 0,
              o = t.model.validatePosition(n.position),
              a = n.position.equals(o) ? n.leftoverVisibleColumns : 0;
            n = new UW(r, n.selectionStartKind, s, o, a);
          } else {
            if (!i) return;
            const r = t.model.validateRange(t.coordinatesConverter.convertViewRangeToModelRange(i.selectionStart)),
              s = t.model.validatePosition(t.coordinatesConverter.convertViewPositionToModelPosition(i.position));
            n = new UW(r, i.selectionStartKind, i.selectionStartLeftoverVisibleColumns, s, i.leftoverVisibleColumns);
          }
          if (i) {
            const r = t.coordinatesConverter.validateViewRange(i.selectionStart, n.selectionStart),
              s = t.coordinatesConverter.validateViewPosition(i.position, n.position);
            i = new UW(r, n.selectionStartKind, n.selectionStartLeftoverVisibleColumns, s, n.leftoverVisibleColumns);
          } else {
            const r = t.coordinatesConverter.convertModelPositionToViewPosition(new Yn(n.selectionStart.startLineNumber, n.selectionStart.startColumn)),
              s = t.coordinatesConverter.convertModelPositionToViewPosition(new Yn(n.selectionStart.endLineNumber, n.selectionStart.endColumn)),
              o = new _t(r.lineNumber, r.column, s.lineNumber, s.column),
              a = t.coordinatesConverter.convertModelPositionToViewPosition(n.position);
            i = new UW(o, n.selectionStartKind, n.selectionStartLeftoverVisibleColumns, a, n.leftoverVisibleColumns);
          }
          this.modelState = n, this.viewState = i, this._updateTrackedRange(t);
        }
      };
    }
  }),
  wcs,
  AGg = W({
    "cursorCollection.js"() {
      "use strict";

      I(), br(), HT(), nse(), xGg(), ya(), rr(), vf(), wcs = class {
        constructor(e) {
          this.context = e, this.cursors = [new kcs(e)], this.lastAddedCursorIndex = 0;
        }
        dispose() {
          for (const e of this.cursors) e.dispose(this.context);
        }
        startTrackingSelections() {
          for (const e of this.cursors) e.startTrackingSelection(this.context);
        }
        stopTrackingSelections() {
          for (const e of this.cursors) e.stopTrackingSelection(this.context);
        }
        updateContext(e) {
          this.context = e;
        }
        ensureValidState() {
          for (const e of this.cursors) e.ensureValidState(this.context);
        }
        readSelectionFromMarkers() {
          return this.cursors.map(e => e.readSelectionFromMarkers(this.context));
        }
        getAll() {
          return this.cursors.map(e => e.asCursorState());
        }
        getViewPositions() {
          return this.cursors.map(e => e.viewState.position);
        }
        getTopMostViewPosition() {
          return i6c(this.cursors, OP(e => e.viewState.position, Yn.compare)).viewState.position;
        }
        getBottomMostViewPosition() {
          return n6c(this.cursors, OP(e => e.viewState.position, Yn.compare)).viewState.position;
        }
        getSelections() {
          return this.cursors.map(e => e.modelState.selection);
        }
        getViewSelections() {
          return this.cursors.map(e => e.viewState.selection);
        }
        setSelections(e) {
          this.setStates(Ib.fromModelSelections(e));
        }
        getPrimaryCursor() {
          return this.cursors[0].asCursorState();
        }
        setStates(e) {
          e !== null && (this.cursors[0].setState(this.context, e[0].modelState, e[0].viewState), this._setSecondaryStates(e.slice(1)));
        }
        _setSecondaryStates(e) {
          const t = this.cursors.length - 1,
            n = e.length;
          if (t < n) {
            const i = n - t;
            for (let r = 0; r < i; r++) this._addSecondaryCursor();
          } else if (t > n) {
            const i = t - n;
            for (let r = 0; r < i; r++) this._removeSecondaryCursor(this.cursors.length - 2);
          }
          for (let i = 0; i < n; i++) this.cursors[i + 1].setState(this.context, e[i].modelState, e[i].viewState);
        }
        killSecondaryCursors() {
          this._setSecondaryStates([]);
        }
        _addSecondaryCursor() {
          this.cursors.push(new kcs(this.context)), this.lastAddedCursorIndex = this.cursors.length - 1;
        }
        getLastAddedCursorIndex() {
          return this.cursors.length === 1 || this.lastAddedCursorIndex === 0 ? 0 : this.lastAddedCursorIndex;
        }
        _removeSecondaryCursor(e) {
          this.lastAddedCursorIndex >= e + 1 && this.lastAddedCursorIndex--, this.cursors[e + 1].dispose(this.context), this.cursors.splice(e + 1, 1);
        }
        normalize() {
          if (this.cursors.length === 1) return;
          const e = this.cursors.slice(0),
            t = [];
          for (let n = 0, i = e.length; n < i; n++) t.push({
            index: n,
            selection: e[n].modelState.selection
          });
          t.sort(OP(n => n.selection, _t.compareRangesUsingStarts));
          for (let n = 0; n < t.length - 1; n++) {
            const i = t[n],
              r = t[n + 1],
              s = i.selection,
              o = r.selection;
            if (!this.context.cursorConfig.multiCursorMergeOverlapping) continue;
            let a;
            if (o.isEmpty() || s.isEmpty() ? a = o.getStartPosition().isBeforeOrEqual(s.getEndPosition()) : a = o.getStartPosition().isBefore(s.getEndPosition()), a) {
              const c = i.index < r.index ? n : n + 1,
                l = i.index < r.index ? n + 1 : n,
                u = t[l].index,
                h = t[c].index,
                p = t[l].selection,
                g = t[c].selection;
              if (!p.equalsSelection(g)) {
                const f = p.plusRange(g),
                  v = p.selectionStartLineNumber === p.startLineNumber && p.selectionStartColumn === p.startColumn,
                  b = g.selectionStartLineNumber === g.startLineNumber && g.selectionStartColumn === g.startColumn;
                let y;
                u === this.lastAddedCursorIndex ? (y = v, this.lastAddedCursorIndex = h) : y = b;
                let w;
                y ? w = new Ja(f.startLineNumber, f.startColumn, f.endLineNumber, f.endColumn) : w = new Ja(f.endLineNumber, f.endColumn, f.startLineNumber, f.startColumn), t[c].selection = w;
                const E = Ib.fromModelSelection(w);
                e[h].setState(this.context, E.modelState, E.viewState);
              }
              for (const f of t) f.index > u && f.index--;
              e.splice(u, 1), t.splice(l, 1), this._removeSecondaryCursor(u - 1), n--;
            }
          }
        }
      };
    }
  }),
  Ccs,
  RGg = W({
    "cursorContext.js"() {
      "use strict";

      I(), Ccs = class {
        constructor(e, t, n, i) {
          this._cursorContextBrand = void 0, this.model = e, this.viewModel = t, this.coordinatesConverter = n, this.cursorConfig = i;
        }
      };
    }
  }),
  NU,
  BKc,
  UKc,
  $Kc,
  HKc,
  XYe,
  Kyn,
  WKc,
  GKc,
  Yyn,
  Tcs,
  vCi,
  _Ci,
  zW,
  YBt,
  jKc,
  VKc,
  qKc,
  zKc,
  KKc,
  xft = W({
    "viewEvents.js"() {
      "use strict";

      I(), NU = (e => (e[e.ViewCompositionStart = 0] = "ViewCompositionStart", e[e.ViewCompositionEnd = 1] = "ViewCompositionEnd", e[e.ViewConfigurationChanged = 2] = "ViewConfigurationChanged", e[e.ViewCursorStateChanged = 3] = "ViewCursorStateChanged", e[e.ViewDecorationsChanged = 4] = "ViewDecorationsChanged", e[e.ViewFlushed = 5] = "ViewFlushed", e[e.ViewFocusChanged = 6] = "ViewFocusChanged", e[e.ViewLanguageConfigurationChanged = 7] = "ViewLanguageConfigurationChanged", e[e.ViewLineMappingChanged = 8] = "ViewLineMappingChanged", e[e.ViewLinesChanged = 9] = "ViewLinesChanged", e[e.ViewLinesDeleted = 10] = "ViewLinesDeleted", e[e.ViewLinesInserted = 11] = "ViewLinesInserted", e[e.ViewRevealRangeRequest = 12] = "ViewRevealRangeRequest", e[e.ViewScrollChanged = 13] = "ViewScrollChanged", e[e.ViewThemeChanged = 14] = "ViewThemeChanged", e[e.ViewTokensChanged = 15] = "ViewTokensChanged", e[e.ViewTokensColorsChanged = 16] = "ViewTokensColorsChanged", e[e.ViewZonesChanged = 17] = "ViewZonesChanged", e))(NU || {}), BKc = class {
        constructor() {
          this.type = 0;
        }
      }, UKc = class {
        constructor() {
          this.type = 1;
        }
      }, $Kc = class {
        constructor(e) {
          this.type = 2, this._source = e;
        }
        hasChanged(e) {
          return this._source.hasChanged(e);
        }
      }, HKc = class {
        constructor(e, t, n) {
          this.selections = e, this.modelSelections = t, this.reason = n, this.type = 3;
        }
      }, XYe = class {
        constructor(e) {
          this.type = 4, e ? (this.affectsMinimap = e.affectsMinimap, this.affectsOverviewRuler = e.affectsOverviewRuler, this.affectsGlyphMargin = e.affectsGlyphMargin, this.affectsLineNumber = e.affectsLineNumber) : (this.affectsMinimap = !0, this.affectsOverviewRuler = !0, this.affectsGlyphMargin = !0, this.affectsLineNumber = !0);
        }
      }, Kyn = class {
        constructor() {
          this.type = 5;
        }
      }, WKc = class {
        constructor(e) {
          this.type = 6, this.isFocused = e;
        }
      }, GKc = class {
        constructor() {
          this.type = 7;
        }
      }, Yyn = class {
        constructor() {
          this.type = 8;
        }
      }, Tcs = class {
        constructor(e, t) {
          this.fromLineNumber = e, this.count = t, this.type = 9;
        }
      }, vCi = class {
        constructor(e, t) {
          this.type = 10, this.fromLineNumber = e, this.toLineNumber = t;
        }
      }, _Ci = class {
        constructor(e, t) {
          this.type = 11, this.fromLineNumber = e, this.toLineNumber = t;
        }
      }, zW = (e => (e[e.Simple = 0] = "Simple", e[e.Center = 1] = "Center", e[e.CenterIfOutsideViewport = 2] = "CenterIfOutsideViewport", e[e.Top = 3] = "Top", e[e.Bottom = 4] = "Bottom", e[e.NearTop = 5] = "NearTop", e[e.NearTopIfOutsideViewport = 6] = "NearTopIfOutsideViewport", e))(zW || {}), YBt = class {
        constructor(e, t, n, i, r, s, o) {
          this.source = e, this.minimalReveal = t, this.range = n, this.selections = i, this.verticalType = r, this.revealHorizontal = s, this.scrollType = o, this.type = 12;
        }
      }, jKc = class {
        constructor(e) {
          this.type = 13, this.scrollWidth = e.scrollWidth, this.scrollLeft = e.scrollLeft, this.scrollHeight = e.scrollHeight, this.scrollTop = e.scrollTop, this.scrollWidthChanged = e.scrollWidthChanged, this.scrollLeftChanged = e.scrollLeftChanged, this.scrollHeightChanged = e.scrollHeightChanged, this.scrollTopChanged = e.scrollTopChanged;
        }
      }, VKc = class {
        constructor(e) {
          this.theme = e, this.type = 14;
        }
      }, qKc = class {
        constructor(e) {
          this.type = 15, this.ranges = e;
        }
      }, zKc = class {
        constructor() {
          this.type = 16;
        }
      }, KKc = class {
        constructor() {
          this.type = 17;
        }
      };
    }
  }),
  YKc,
  QCe,
  XKc,
  Ecs,
  ZKc,
  QKc,
  JKc,
  eYc,
  tYc,
  nYc,
  iYc,
  rYc,
  sYc,
  oYc,
  aYc,
  cYc,
  bCi = W({
    "viewModelEventDispatcher.js"() {
      "use strict";

      I(), Ct(), we(), YKc = class extends Ee {
        constructor() {
          super(), this._onEvent = this._register(new be()), this.onEvent = this._onEvent.event, this._eventHandlers = [], this._viewEventQueue = null, this._isConsumingViewEventQueue = !1, this._collector = null, this._collectorCnt = 0, this._outgoingEvents = [];
        }
        emitOutgoingEvent(e) {
          this._addOutgoingEvent(e), this._emitOutgoingEvents();
        }
        _addOutgoingEvent(e) {
          for (let t = 0, n = this._outgoingEvents.length; t < n; t++) {
            const i = this._outgoingEvents[t].kind === e.kind ? this._outgoingEvents[t].attemptToMerge(e) : null;
            if (i) {
              this._outgoingEvents[t] = i;
              return;
            }
          }
          this._outgoingEvents.push(e);
        }
        _emitOutgoingEvents() {
          for (; this._outgoingEvents.length > 0;) {
            if (this._collector || this._isConsumingViewEventQueue) return;
            const e = this._outgoingEvents.shift();
            e.isNoOp() || this._onEvent.fire(e);
          }
        }
        addViewEventHandler(e) {
          for (let t = 0, n = this._eventHandlers.length; t < n; t++) this._eventHandlers[t] === e && console.warn("Detected duplicate listener in ViewEventDispatcher", e);
          this._eventHandlers.push(e);
        }
        removeViewEventHandler(e) {
          for (let t = 0; t < this._eventHandlers.length; t++) if (this._eventHandlers[t] === e) {
            this._eventHandlers.splice(t, 1);
            break;
          }
        }
        beginEmitViewEvents() {
          return this._collectorCnt++, this._collectorCnt === 1 && (this._collector = new QCe()), this._collector;
        }
        endEmitViewEvents() {
          if (this._collectorCnt--, this._collectorCnt === 0) {
            const e = this._collector.outgoingEvents,
              t = this._collector.viewEvents;
            this._collector = null;
            for (const n of e) this._addOutgoingEvent(n);
            t.length > 0 && this._emitMany(t);
          }
          this._emitOutgoingEvents();
        }
        emitSingleViewEvent(e) {
          try {
            this.beginEmitViewEvents().emitViewEvent(e);
          } finally {
            this.endEmitViewEvents();
          }
        }
        _emitMany(e) {
          this._viewEventQueue ? this._viewEventQueue = this._viewEventQueue.concat(e) : this._viewEventQueue = e, this._isConsumingViewEventQueue || this._consumeViewEventQueue();
        }
        _consumeViewEventQueue() {
          try {
            this._isConsumingViewEventQueue = !0, this._doConsumeQueue();
          } finally {
            this._isConsumingViewEventQueue = !1;
          }
        }
        _doConsumeQueue() {
          for (; this._viewEventQueue;) {
            const e = this._viewEventQueue;
            this._viewEventQueue = null;
            const t = this._eventHandlers.slice(0);
            for (const n of t) n.handleEvents(e);
          }
        }
      }, QCe = class {
        constructor() {
          this.viewEvents = [], this.outgoingEvents = [];
        }
        emitViewEvent(e) {
          this.viewEvents.push(e);
        }
        emitOutgoingEvent(e) {
          this.outgoingEvents.push(e);
        }
      }, XKc = class tYm {
        constructor(t, n, i, r) {
          this.kind = 0, this._oldContentWidth = t, this._oldContentHeight = n, this.contentWidth = i, this.contentHeight = r, this.contentWidthChanged = this._oldContentWidth !== this.contentWidth, this.contentHeightChanged = this._oldContentHeight !== this.contentHeight;
        }
        isNoOp() {
          return !this.contentWidthChanged && !this.contentHeightChanged;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : new tYm(this._oldContentWidth, this._oldContentHeight, t.contentWidth, t.contentHeight);
        }
      }, Ecs = class nYm {
        constructor(t, n) {
          this.kind = 1, this.oldHasFocus = t, this.hasFocus = n;
        }
        isNoOp() {
          return this.oldHasFocus === this.hasFocus;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : new nYm(this.oldHasFocus, t.hasFocus);
        }
      }, ZKc = class {
        constructor(e, t) {
          this.kind = 2, this.oldHasFocus = e, this.hasFocus = t;
        }
        isNoOp() {
          return this.oldHasFocus === this.hasFocus;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : new Ecs(this.oldHasFocus, e.hasFocus);
        }
      }, QKc = class iYm {
        constructor(t, n, i, r, s, o, a, c) {
          this.kind = 3, this._oldScrollWidth = t, this._oldScrollLeft = n, this._oldScrollHeight = i, this._oldScrollTop = r, this.scrollWidth = s, this.scrollLeft = o, this.scrollHeight = a, this.scrollTop = c, this.scrollWidthChanged = this._oldScrollWidth !== this.scrollWidth, this.scrollLeftChanged = this._oldScrollLeft !== this.scrollLeft, this.scrollHeightChanged = this._oldScrollHeight !== this.scrollHeight, this.scrollTopChanged = this._oldScrollTop !== this.scrollTop;
        }
        isNoOp() {
          return !this.scrollWidthChanged && !this.scrollLeftChanged && !this.scrollHeightChanged && !this.scrollTopChanged;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : new iYm(this._oldScrollWidth, this._oldScrollLeft, this._oldScrollHeight, this._oldScrollTop, t.scrollWidth, t.scrollLeft, t.scrollHeight, t.scrollTop);
        }
      }, JKc = class {
        constructor() {
          this.kind = 4;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : this;
        }
      }, eYc = class {
        constructor() {
          this.kind = 5;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : this;
        }
      }, tYc = class z4a {
        constructor(t, n, i, r, s, o, a) {
          this.kind = 7, this.oldSelections = t, this.selections = n, this.oldModelVersionId = i, this.modelVersionId = r, this.source = s, this.reason = o, this.reachedMaxCursorCount = a;
        }
        static _selectionsAreEqual(t, n) {
          if (!t && !n) return !0;
          if (!t || !n) return !1;
          const i = t.length,
            r = n.length;
          if (i !== r) return !1;
          for (let s = 0; s < i; s++) if (!t[s].equalsSelection(n[s])) return !1;
          return !0;
        }
        isNoOp() {
          return z4a._selectionsAreEqual(this.oldSelections, this.selections) && this.oldModelVersionId === this.modelVersionId;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : new z4a(this.oldSelections, t.selections, this.oldModelVersionId, t.modelVersionId, t.source, t.reason, this.reachedMaxCursorCount || t.reachedMaxCursorCount);
        }
      }, nYc = class {
        constructor() {
          this.kind = 6;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : this;
        }
      }, iYc = class {
        constructor(e) {
          this.event = e, this.kind = 8;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return null;
        }
      }, rYc = class {
        constructor(e) {
          this.event = e, this.kind = 9;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return null;
        }
      }, sYc = class {
        constructor(e) {
          this.event = e, this.kind = 10;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return null;
        }
      }, oYc = class {
        constructor(e) {
          this.event = e, this.kind = 11;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return null;
        }
      }, aYc = class {
        constructor(e) {
          this.event = e, this.kind = 12;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return null;
        }
      }, cYc = class {
        constructor(e) {
          this.event = e, this.kind = 13;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(e) {
          return null;
        }
      };
    }
  }),
  Ics,
  yCi,
  xcs,
  Xyn,
  lYc,
  uYc,
  Acs = W({
    "cursor.js"() {
      "use strict";

      I(), ii(), Ls(), AGg(), nse(), RGg(), vki(), Hki(), $ki(), rr(), vf(), zCe(), yft(), xft(), we(), bCi(), Ics = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._model = e, this._knownModelVersionId = this._model.getVersionId(), this._viewModel = t, this._coordinatesConverter = n, this.context = new Ccs(this._model, this._viewModel, this._coordinatesConverter, i), this._cursors = new wcs(this.context), this._hasFocus = !1, this._isHandling = !1, this._compositionState = null, this._columnSelectData = null, this._autoClosedActions = [], this._prevEditOperationType = 0;
        }
        dispose() {
          this._cursors.dispose(), this._autoClosedActions = Oo(this._autoClosedActions), super.dispose();
        }
        updateConfiguration(e) {
          this.context = new Ccs(this._model, this._viewModel, this._coordinatesConverter, e), this._cursors.updateContext(this.context);
        }
        onLineMappingChanged(e) {
          this._knownModelVersionId === this._model.getVersionId() && this.setStates(e, "viewModel", 0, this.getCursorStates());
        }
        setHasFocus(e) {
          this._hasFocus = e;
        }
        _validateAutoClosedActions() {
          if (this._autoClosedActions.length > 0) {
            const e = this._cursors.getSelections();
            for (let t = 0; t < this._autoClosedActions.length; t++) {
              const n = this._autoClosedActions[t];
              n.isValid(e) || (n.dispose(), this._autoClosedActions.splice(t, 1), t--);
            }
          }
        }
        getPrimaryCursorState() {
          return this._cursors.getPrimaryCursor();
        }
        getLastAddedCursorIndex() {
          return this._cursors.getLastAddedCursorIndex();
        }
        getCursorStates() {
          return this._cursors.getAll();
        }
        setStates(e, t, n, i) {
          let r = !1;
          const s = this.context.cursorConfig.multiCursorLimit;
          i !== null && i.length > s && (i = i.slice(0, s), r = !0);
          const o = yCi.from(this._model, this);
          return this._cursors.setStates(i), this._cursors.normalize(), this._columnSelectData = null, this._validateAutoClosedActions(), this._emitStateChangedIfNecessary(e, t, n, o, r);
        }
        setCursorColumnSelectData(e) {
          this._columnSelectData = e;
        }
        revealAll(e, t, n, i, r, s) {
          const o = this._cursors.getViewPositions();
          let a = null,
            c = null;
          o.length > 1 ? c = this._cursors.getViewSelections() : a = _t.fromPositions(o[0], o[0]), e.emitViewEvent(new YBt(t, n, a, c, i, r, s));
        }
        revealPrimary(e, t, n, i, r, s) {
          const a = [this._cursors.getPrimaryCursor().viewState.selection];
          e.emitViewEvent(new YBt(t, n, null, a, i, r, s));
        }
        saveState() {
          const e = [],
            t = this._cursors.getSelections();
          for (let n = 0, i = t.length; n < i; n++) {
            const r = t[n];
            e.push({
              inSelectionMode: !r.isEmpty(),
              selectionStart: {
                lineNumber: r.selectionStartLineNumber,
                column: r.selectionStartColumn
              },
              position: {
                lineNumber: r.positionLineNumber,
                column: r.positionColumn
              }
            });
          }
          return e;
        }
        restoreState(e, t) {
          const n = [];
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i];
            let o = 1,
              a = 1;
            s.position && s.position.lineNumber && (o = s.position.lineNumber), s.position && s.position.column && (a = s.position.column);
            let c = o,
              l = a;
            s.selectionStart && s.selectionStart.lineNumber && (c = s.selectionStart.lineNumber), s.selectionStart && s.selectionStart.column && (l = s.selectionStart.column), n.push({
              selectionStartLineNumber: c,
              selectionStartColumn: l,
              positionLineNumber: o,
              positionColumn: a
            });
          }
          this.setStates(e, "restoreState", 0, Ib.fromModelSelections(n)), this.revealAll(e, "restoreState", !1, 0, !0, KT.Immediate);
        }
        onModelContentChanged(e, t) {
          if (t instanceof ecs) {
            if (this._isHandling) return;
            this._isHandling = !0;
            try {
              this.setStates(e, "modelChange", 0, this.getCursorStates());
            } finally {
              this._isHandling = !1;
            }
          } else {
            const n = t.rawContentChangedEvent;
            if (this._knownModelVersionId = n.versionId, this._isHandling) return;
            const i = n.containsEvent(1);
            if (this._prevEditOperationType = 0, i) this._cursors.dispose(), this._cursors = new wcs(this.context), this._validateAutoClosedActions(), this._emitStateChangedIfNecessary(e, "model", 1, null, !1);else if (this._hasFocus && n.resultingSelection && n.resultingSelection.length > 0) {
              const r = Ib.fromModelSelections(n.resultingSelection);
              this.setStates(e, "modelChange", n.isUndoing ? 5 : n.isRedoing ? 6 : 2, r) && this.revealAll(e, "modelChange", !1, 0, !0, KT.Smooth);
            } else {
              const r = this._cursors.readSelectionFromMarkers();
              this.setStates(e, "modelChange", 2, Ib.fromModelSelections(r));
            }
          }
        }
        getSelection() {
          return this._cursors.getPrimaryCursor().modelState.selection;
        }
        getTopMostViewPosition() {
          return this._cursors.getTopMostViewPosition();
        }
        getBottomMostViewPosition() {
          return this._cursors.getBottomMostViewPosition();
        }
        getCursorColumnSelectData() {
          if (this._columnSelectData) return this._columnSelectData;
          const e = this._cursors.getPrimaryCursor(),
            t = e.viewState.selectionStart.getStartPosition(),
            n = e.viewState.position;
          return {
            isReal: !1,
            fromViewLineNumber: t.lineNumber,
            fromViewVisualColumn: this.context.cursorConfig.visibleColumnFromColumn(this._viewModel, t),
            toViewLineNumber: n.lineNumber,
            toViewVisualColumn: this.context.cursorConfig.visibleColumnFromColumn(this._viewModel, n)
          };
        }
        getSelections() {
          return this._cursors.getSelections();
        }
        getPosition() {
          return this._cursors.getPrimaryCursor().modelState.position;
        }
        setSelections(e, t, n, i) {
          this.setStates(e, t, i, Ib.fromModelSelections(n));
        }
        getPrevEditOperationType() {
          return this._prevEditOperationType;
        }
        setPrevEditOperationType(e) {
          this._prevEditOperationType = e;
        }
        _pushAutoClosedAction(e, t) {
          const n = [],
            i = [];
          for (let o = 0, a = e.length; o < a; o++) n.push({
            range: e[o],
            options: {
              description: "auto-closed-character",
              inlineClassName: "auto-closed-character",
              stickiness: 1
            }
          }), i.push({
            range: t[o],
            options: {
              description: "auto-closed-enclosing",
              stickiness: 1
            }
          });
          const r = this._model.deltaDecorations([], n),
            s = this._model.deltaDecorations([], i);
          this._autoClosedActions.push(new xcs(this._model, r, s));
        }
        _executeEditOperation(e) {
          if (!e) return;
          e.shouldPushStackElementBefore && this._model.pushStackElement();
          const t = Xyn.executeCommands(this._model, this._cursors.getSelections(), e.commands);
          if (t) {
            this._interpretCommandResult(t);
            const n = [],
              i = [];
            for (let r = 0; r < e.commands.length; r++) {
              const s = e.commands[r];
              s instanceof Uki && s.enclosingRange && s.closeCharacterRange && (n.push(s.closeCharacterRange), i.push(s.enclosingRange));
            }
            n.length > 0 && this._pushAutoClosedAction(n, i), this._prevEditOperationType = e.type;
          }
          e.shouldPushStackElementAfter && this._model.pushStackElement();
        }
        _interpretCommandResult(e) {
          (!e || e.length === 0) && (e = this._cursors.readSelectionFromMarkers()), this._columnSelectData = null, this._cursors.setSelections(e), this._cursors.normalize();
        }
        _emitStateChangedIfNecessary(e, t, n, i, r) {
          const s = yCi.from(this._model, this);
          if (s.equals(i)) return !1;
          const o = this._cursors.getSelections(),
            a = this._cursors.getViewSelections();
          if (e.emitViewEvent(new HKc(a, o, n)), !i || i.cursorState.length !== s.cursorState.length || s.cursorState.some((c, l) => !c.modelState.equals(i.cursorState[l].modelState))) {
            const c = i ? i.cursorState.map(u => u.modelState.selection) : null,
              l = i ? i.modelVersionId : 0;
            e.emitOutgoingEvent(new tYc(c, o, l, s.modelVersionId, t || "keyboard", n, r));
          }
          return !0;
        }
        _findAutoClosingPairs(e) {
          if (!e.length) return null;
          const t = [];
          for (let n = 0, i = e.length; n < i; n++) {
            const r = e[n];
            if (!r.text || r.text.indexOf(`
`) >= 0) return null;
            const s = r.text.match(/([)\]}>'"`])([^)\]}>'"`]*)$/);
            if (!s) return null;
            const o = s[1],
              a = this.context.cursorConfig.autoClosingPairs.autoClosingPairsCloseSingleChar.get(o);
            if (!a || a.length !== 1) return null;
            const c = a[0].open,
              l = r.text.length - s[2].length - 1,
              u = r.text.lastIndexOf(c, l - 1);
            if (u === -1) return null;
            t.push([u, l]);
          }
          return t;
        }
        executeEdits(e, t, n, i) {
          let r = null;
          t === "snippet" && (r = this._findAutoClosingPairs(n)), r && (n[0]._isTracked = !0);
          const s = [],
            o = [],
            a = this._model.pushEditOperations(this.getSelections(), n, c => {
              if (r) for (let u = 0, h = r.length; u < h; u++) {
                const [p, g] = r[u],
                  f = c[u],
                  v = f.range.startLineNumber,
                  b = f.range.startColumn - 1 + p,
                  y = f.range.startColumn - 1 + g;
                s.push(new _t(v, y + 1, v, y + 2)), o.push(new _t(v, b + 1, v, y + 2));
              }
              const l = i(c);
              return l && (this._isHandling = !0), l;
            });
          a && (this._isHandling = !1, this.setSelections(e, t, a, 0)), s.length > 0 && this._pushAutoClosedAction(s, o);
        }
        _executeEdit(e, t, n, i = 0) {
          if (this.context.cursorConfig.readOnly) return;
          const r = yCi.from(this._model, this);
          this._cursors.stopTrackingSelections(), this._isHandling = !0;
          try {
            this._cursors.ensureValidState(), e();
          } catch (s) {
            Vr(s);
          }
          this._isHandling = !1, this._cursors.startTrackingSelections(), this._validateAutoClosedActions(), this._emitStateChangedIfNecessary(t, n, i, r, !1) && this.revealAll(t, n, !1, 0, !0, KT.Smooth);
        }
        getAutoClosedCharacters() {
          return xcs.getAllAutoClosedCharacters(this._autoClosedActions);
        }
        startComposition(e) {
          this._compositionState = new uYc(this._model, this.getSelections());
        }
        endComposition(e, t) {
          const n = this._compositionState ? this._compositionState.deduceOutcome(this._model, this.getSelections()) : null;
          this._compositionState = null, this._executeEdit(() => {
            t === "keyboard" && this._executeEditOperation(yMe.compositionEndWithInterceptors(this._prevEditOperationType, this.context.cursorConfig, this._model, n, this.getSelections(), this.getAutoClosedCharacters()));
          }, e, t);
        }
        type(e, t, n) {
          this._executeEdit(() => {
            if (n === "keyboard") {
              const i = t.length;
              let r = 0;
              for (; r < i;) {
                const s = Pts(t, r),
                  o = t.substr(r, s);
                this._executeEditOperation(yMe.typeWithInterceptors(!!this._compositionState, this._prevEditOperationType, this.context.cursorConfig, this._model, this.getSelections(), this.getAutoClosedCharacters(), o)), r += s;
              }
            } else this._executeEditOperation(yMe.typeWithoutInterceptors(this._prevEditOperationType, this.context.cursorConfig, this._model, this.getSelections(), t));
          }, e, n);
        }
        compositionType(e, t, n, i, r, s) {
          if (t.length === 0 && n === 0 && i === 0) {
            if (r !== 0) {
              const o = this.getSelections().map(a => {
                const c = a.getPosition();
                return new Ja(c.lineNumber, c.column + r, c.lineNumber, c.column + r);
              });
              this.setSelections(e, s, o, 0);
            }
            return;
          }
          this._executeEdit(() => {
            this._executeEditOperation(yMe.compositionType(this._prevEditOperationType, this.context.cursorConfig, this._model, this.getSelections(), t, n, i, r));
          }, e, s);
        }
        paste(e, t, n, i, r) {
          this._executeEdit(() => {
            this._executeEditOperation(yMe.paste(this.context.cursorConfig, this._model, this.getSelections(), t, n, i || []));
          }, e, r, 4);
        }
        cut(e, t) {
          this._executeEdit(() => {
            this._executeEditOperation($gt.cut(this.context.cursorConfig, this._model, this.getSelections()));
          }, e, t);
        }
        executeCommand(e, t, n) {
          this._executeEdit(() => {
            this._cursors.killSecondaryCursors(), this._executeEditOperation(new $W(0, [t], {
              shouldPushStackElementBefore: !1,
              shouldPushStackElementAfter: !1
            }));
          }, e, n);
        }
        executeCommands(e, t, n) {
          this._executeEdit(() => {
            this._executeEditOperation(new $W(0, t, {
              shouldPushStackElementBefore: !1,
              shouldPushStackElementAfter: !1
            }));
          }, e, n);
        }
      }, yCi = class rYm {
        constructor(t, n) {
          this.modelVersionId = t, this.cursorState = n;
        }
        static from(t, n) {
          return new rYm(t.getVersionId(), n.getCursorStates());
        }
        equals(t) {
          if (!t || this.modelVersionId !== t.modelVersionId || this.cursorState.length !== t.cursorState.length) return !1;
          for (let n = 0, i = this.cursorState.length; n < i; n++) if (!this.cursorState[n].equals(t.cursorState[n])) return !1;
          return !0;
        }
      }, xcs = class {
        static getAllAutoClosedCharacters(e) {
          let t = [];
          for (const n of e) t = t.concat(n.getAutoClosedCharactersRanges());
          return t;
        }
        constructor(e, t, n) {
          this._model = e, this._autoClosedCharactersDecorations = t, this._autoClosedEnclosingDecorations = n;
        }
        dispose() {
          this._autoClosedCharactersDecorations = this._model.deltaDecorations(this._autoClosedCharactersDecorations, []), this._autoClosedEnclosingDecorations = this._model.deltaDecorations(this._autoClosedEnclosingDecorations, []);
        }
        getAutoClosedCharactersRanges() {
          const e = [];
          for (let t = 0; t < this._autoClosedCharactersDecorations.length; t++) {
            const n = this._model.getDecorationRange(this._autoClosedCharactersDecorations[t]);
            n && e.push(n);
          }
          return e;
        }
        isValid(e) {
          const t = [];
          for (let n = 0; n < this._autoClosedEnclosingDecorations.length; n++) {
            const i = this._model.getDecorationRange(this._autoClosedEnclosingDecorations[n]);
            if (i && (t.push(i), i.startLineNumber !== i.endLineNumber)) return !1;
          }
          t.sort(_t.compareRangesUsingStarts), e.sort(_t.compareRangesUsingStarts);
          for (let n = 0; n < e.length; n++) if (n >= t.length || !t[n].strictContainsRange(e[n])) return !1;
          return !0;
        }
      }, Xyn = class {
        static executeCommands(e, t, n) {
          const i = {
              model: e,
              selectionsBefore: t,
              trackedRanges: [],
              trackedRangesDirection: []
            },
            r = this._innerExecuteCommands(i, n);
          for (let s = 0, o = i.trackedRanges.length; s < o; s++) i.model._setTrackedRange(i.trackedRanges[s], null, 0);
          return r;
        }
        static _innerExecuteCommands(e, t) {
          if (this._arrayIsEmpty(t)) return null;
          const n = this._getEditOperations(e, t);
          if (n.operations.length === 0) return null;
          const i = n.operations,
            r = this._getLoserCursorMap(i);
          if (r.hasOwnProperty("0")) return console.warn("Ignoring commands"), null;
          const s = [];
          for (let c = 0, l = i.length; c < l; c++) r.hasOwnProperty(i[c].identifier.major.toString()) || s.push(i[c]);
          n.hadTrackedEditOperation && s.length > 0 && (s[0]._isTracked = !0);
          let o = e.model.pushEditOperations(e.selectionsBefore, s, c => {
            const l = [];
            for (let p = 0; p < e.selectionsBefore.length; p++) l[p] = [];
            for (const p of c) p.identifier && l[p.identifier.major].push(p);
            const u = (p, g) => p.identifier.minor - g.identifier.minor,
              h = [];
            for (let p = 0; p < e.selectionsBefore.length; p++) l[p].length > 0 ? (l[p].sort(u), h[p] = t[p].computeCursorState(e.model, {
              getInverseEditOperations: () => l[p],
              getTrackedSelection: g => {
                const f = parseInt(g, 10),
                  v = e.model._getTrackedRange(e.trackedRanges[f]);
                return e.trackedRangesDirection[f] === 0 ? new Ja(v.startLineNumber, v.startColumn, v.endLineNumber, v.endColumn) : new Ja(v.endLineNumber, v.endColumn, v.startLineNumber, v.startColumn);
              }
            })) : h[p] = e.selectionsBefore[p];
            return h;
          });
          o || (o = e.selectionsBefore);
          const a = [];
          for (const c in r) r.hasOwnProperty(c) && a.push(parseInt(c, 10));
          a.sort((c, l) => l - c);
          for (const c of a) o.splice(c, 1);
          return o;
        }
        static _arrayIsEmpty(e) {
          for (let t = 0, n = e.length; t < n; t++) if (e[t]) return !1;
          return !0;
        }
        static _getEditOperations(e, t) {
          let n = [],
            i = !1;
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            if (o) {
              const a = this._getEditOperationsFromCommand(e, r, o);
              n = n.concat(a.operations), i = i || a.hadTrackedEditOperation;
            }
          }
          return {
            operations: n,
            hadTrackedEditOperation: i
          };
        }
        static _getEditOperationsFromCommand(e, t, n) {
          const i = [];
          let r = 0;
          const s = (u, h, p = !1) => {
            _t.isEmpty(u) && h === "" || i.push({
              identifier: {
                major: t,
                minor: r++
              },
              range: u,
              text: h,
              forceMoveMarkers: p,
              isAutoWhitespaceEdit: n.insertsAutoWhitespace
            });
          };
          let o = !1;
          const l = {
            addEditOperation: s,
            addTrackedEditOperation: (u, h, p) => {
              o = !0, s(u, h, p);
            },
            trackSelection: (u, h) => {
              const p = Ja.liftSelection(u);
              let g;
              if (p.isEmpty()) {
                if (typeof h == "boolean") h ? g = 2 : g = 3;else {
                  const b = e.model.getLineMaxColumn(p.startLineNumber);
                  p.startColumn === b ? g = 2 : g = 3;
                }
              } else g = 1;
              const f = e.trackedRanges.length,
                v = e.model._setTrackedRange(null, p, g);
              return e.trackedRanges[f] = v, e.trackedRangesDirection[f] = p.getDirection(), f.toString();
            }
          };
          try {
            n.getEditOperations(e.model, l);
          } catch (u) {
            return Vr(u), {
              operations: [],
              hadTrackedEditOperation: !1
            };
          }
          return {
            operations: i,
            hadTrackedEditOperation: o
          };
        }
        static _getLoserCursorMap(e) {
          e = e.slice(0), e.sort((n, i) => -_t.compareRangesUsingEnds(n.range, i.range));
          const t = {};
          for (let n = 1; n < e.length; n++) {
            const i = e[n - 1],
              r = e[n];
            if (_t.getStartPosition(i.range).isBefore(_t.getEndPosition(r.range))) {
              let s;
              i.identifier.major > r.identifier.major ? s = i.identifier.major : s = r.identifier.major, t[s.toString()] = !0;
              for (let o = 0; o < e.length; o++) e[o].identifier.major === s && (e.splice(o, 1), o < n && n--, o--);
              n > 0 && n--;
            }
          }
          return t;
        }
      }, lYc = class {
        constructor(e, t, n, i) {
          this.text = e, this.lineNumber = t, this.startSelectionOffset = n, this.endSelectionOffset = i;
        }
      }, uYc = class rPr {
        static _capture(t, n) {
          const i = [];
          for (const r of n) {
            if (r.startLineNumber !== r.endLineNumber) return null;
            const s = r.startLineNumber;
            i.push(new lYc(t.getLineContent(s), s, r.startColumn - 1, r.endColumn - 1));
          }
          return i;
        }
        constructor(t, n) {
          this._original = rPr._capture(t, n);
        }
        deduceOutcome(t, n) {
          if (!this._original) return null;
          const i = rPr._capture(t, n);
          if (!i || this._original.length !== i.length) return null;
          const r = [];
          for (let s = 0, o = this._original.length; s < o; s++) r.push(rPr._deduceOutcome(this._original[s], i[s]));
          return r;
        }
        static _deduceOutcome(t, n) {
          const i = Math.min(t.startSelectionOffset, n.startSelectionOffset, Vre(t.text, n.text)),
            r = Math.min(t.text.length - t.endSelectionOffset, n.text.length - n.endSelectionOffset, GKe(t.text, n.text)),
            s = t.text.substring(i, t.text.length - r),
            o = i,
            a = n.text.length - r,
            c = n.text.substring(o, a),
            l = new _t(n.lineNumber, o + 1, n.lineNumber, a + 1);
          return new kWc(s, t.startSelectionOffset - i, t.endSelectionOffset - i, c, n.startSelectionOffset - i, n.endSelectionOffset - i, l);
        }
      };
    }
  });