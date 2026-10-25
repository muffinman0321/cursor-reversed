var Mih,
  Dih,
  MAr,
  DAr,
  Rh1 = L({
    "monospaceLineBreaksComputer.js"() {
      "use strict";

      E(), T0(), Da(), zvn(), Q7t(), Aih(), Mih = class mcy {
        static create(e) {
          return new mcy(e.get(139), e.get(138));
        }
        constructor(e, n) {
          this.classifier = new Dih(e, n);
        }
        createLineBreaksComputer(e, n, i, r, s) {
          const o = [],
            a = [],
            l = [];
          return {
            addRequest: (c, u, d) => {
              o.push(c), a.push(u), l.push(d);
            },
            finalize: () => {
              const c = e.typicalFullwidthCharacterWidth / e.typicalHalfwidthCharacterWidth,
                u = [];
              for (let d = 0, h = o.length; d < h; d++) {
                const p = a[d],
                  f = l[d];
                f && !f.injectionOptions && !p ? u[d] = xh1(this.classifier, f, o[d], n, i, c, r, s) : u[d] = Ah1(this.classifier, o[d], p, n, i, c, r, s);
              }
              return MAr.length = 0, DAr.length = 0, u;
            }
          };
        }
      }, Dih = class extends aai {
        constructor(t, e) {
          super(0);
          for (let n = 0; n < t.length; n++) this.set(t.charCodeAt(n), 1);
          for (let n = 0; n < e.length; n++) this.set(e.charCodeAt(n), 2);
        }
        get(t) {
          return t >= 0 && t < 256 ? this._asciiMap[t] : t >= 12352 && t <= 12543 || t >= 13312 && t <= 19903 || t >= 19968 && t <= 40959 ? 3 : this._map.get(t) || this._defaultValue;
        }
      }, MAr = [], DAr = [];
    }
  }),
  qXo,
  Ph1 = L({
    "oneCursor.js"() {
      "use strict";

      E(), o0e(), qc(), Js(), wy(), qXo = class fcy {
        constructor(e) {
          this._selTrackedRange = null, this._trackSelection = !0, this._setState(e, new fZ(new zt(1, 1, 1, 1), 0, 0, new rr(1, 1), 0), new fZ(new zt(1, 1, 1, 1), 0, 0, new rr(1, 1), 0));
        }
        dispose(e) {
          this._removeTrackedRange(e);
        }
        startTrackingSelection(e) {
          this._trackSelection = !0, this._updateTrackedRange(e);
        }
        stopTrackingSelection(e) {
          this._trackSelection = !1, this._removeTrackedRange(e);
        }
        _updateTrackedRange(e) {
          this._trackSelection && (this._selTrackedRange = e.model._setTrackedRange(this._selTrackedRange, this.modelState.selection, 0));
        }
        _removeTrackedRange(e) {
          this._selTrackedRange = e.model._setTrackedRange(this._selTrackedRange, null, 0);
        }
        asCursorState() {
          return new jS(this.modelState, this.viewState);
        }
        readSelectionFromMarkers(e) {
          const n = e.model._getTrackedRange(this._selTrackedRange);
          return this.modelState.selection.isEmpty() && !n.isEmpty() ? _u.fromRange(n.collapseToEnd(), this.modelState.selection.getDirection()) : _u.fromRange(n, this.modelState.selection.getDirection());
        }
        ensureValidState(e) {
          this._setState(e, this.modelState, this.viewState);
        }
        setState(e, n, i) {
          this._setState(e, n, i);
        }
        static _validatePositionWithCache(e, n, i, r) {
          return n.equals(i) ? r : e.normalizePosition(n, 2);
        }
        static _validateViewState(e, n) {
          const i = n.position,
            r = n.selectionStart.getStartPosition(),
            s = n.selectionStart.getEndPosition(),
            o = e.normalizePosition(i, 2),
            a = this._validatePositionWithCache(e, r, i, o),
            l = this._validatePositionWithCache(e, s, r, a);
          return i.equals(o) && r.equals(a) && s.equals(l) ? n : new fZ(zt.fromPositions(a, l), n.selectionStartKind, n.selectionStartLeftoverVisibleColumns + r.column - a.column, o, n.leftoverVisibleColumns + i.column - o.column);
        }
        _setState(e, n, i) {
          if (i && (i = fcy._validateViewState(e.viewModel, i)), n) {
            const r = e.model.validateRange(n.selectionStart),
              s = n.selectionStart.equalsRange(r) ? n.selectionStartLeftoverVisibleColumns : 0,
              o = e.model.validatePosition(n.position),
              a = n.position.equals(o) ? n.leftoverVisibleColumns : 0;
            n = new fZ(r, n.selectionStartKind, s, o, a);
          } else {
            if (!i) return;
            const r = e.model.validateRange(e.coordinatesConverter.convertViewRangeToModelRange(i.selectionStart)),
              s = e.model.validatePosition(e.coordinatesConverter.convertViewPositionToModelPosition(i.position));
            n = new fZ(r, i.selectionStartKind, i.selectionStartLeftoverVisibleColumns, s, i.leftoverVisibleColumns);
          }
          if (i) {
            const r = e.coordinatesConverter.validateViewRange(i.selectionStart, n.selectionStart),
              s = e.coordinatesConverter.validateViewPosition(i.position, n.position);
            i = new fZ(r, n.selectionStartKind, n.selectionStartLeftoverVisibleColumns, s, n.leftoverVisibleColumns);
          } else {
            const r = e.coordinatesConverter.convertModelPositionToViewPosition(new rr(n.selectionStart.startLineNumber, n.selectionStart.startColumn)),
              s = e.coordinatesConverter.convertModelPositionToViewPosition(new rr(n.selectionStart.endLineNumber, n.selectionStart.endColumn)),
              o = new zt(r.lineNumber, r.column, s.lineNumber, s.column),
              a = e.coordinatesConverter.convertModelPositionToViewPosition(n.position);
            i = new fZ(o, n.selectionStartKind, n.selectionStartLeftoverVisibleColumns, a, n.leftoverVisibleColumns);
          }
          this.modelState = n, this.viewState = i, this._updateTrackedRange(e);
        }
      };
    }
  }),
  zXo,
  Mh1 = L({
    "cursorCollection.js"() {
      "use strict";

      E(), ho(), p4(), o0e(), Ph1(), qc(), Js(), wy(), zXo = class {
        constructor(t) {
          this.context = t, this.cursors = [new qXo(t)], this.lastAddedCursorIndex = 0;
        }
        dispose() {
          for (const t of this.cursors) t.dispose(this.context);
        }
        startTrackingSelections() {
          for (const t of this.cursors) t.startTrackingSelection(this.context);
        }
        stopTrackingSelections() {
          for (const t of this.cursors) t.stopTrackingSelection(this.context);
        }
        updateContext(t) {
          this.context = t;
        }
        ensureValidState() {
          for (const t of this.cursors) t.ensureValidState(this.context);
        }
        readSelectionFromMarkers() {
          return this.cursors.map(t => t.readSelectionFromMarkers(this.context));
        }
        getAll() {
          return this.cursors.map(t => t.asCursorState());
        }
        getViewPositions() {
          return this.cursors.map(t => t.viewState.position);
        }
        getTopMostViewPosition() {
          return Zhd(this.cursors, x6(t => t.viewState.position, rr.compare)).viewState.position;
        }
        getBottomMostViewPosition() {
          return Qhd(this.cursors, x6(t => t.viewState.position, rr.compare)).viewState.position;
        }
        getSelections() {
          return this.cursors.map(t => t.modelState.selection);
        }
        getViewSelections() {
          return this.cursors.map(t => t.viewState.selection);
        }
        setSelections(t) {
          this.setStates(jS.fromModelSelections(t));
        }
        getPrimaryCursor() {
          return this.cursors[0].asCursorState();
        }
        setStates(t) {
          t !== null && (this.cursors[0].setState(this.context, t[0].modelState, t[0].viewState), this._setSecondaryStates(t.slice(1)));
        }
        _setSecondaryStates(t) {
          const e = this.cursors.length - 1,
            n = t.length;
          if (e < n) {
            const i = n - e;
            for (let r = 0; r < i; r++) this._addSecondaryCursor();
          } else if (e > n) {
            const i = e - n;
            for (let r = 0; r < i; r++) this._removeSecondaryCursor(this.cursors.length - 2);
          }
          for (let i = 0; i < n; i++) this.cursors[i + 1].setState(this.context, t[i].modelState, t[i].viewState);
        }
        killSecondaryCursors() {
          this._setSecondaryStates([]);
        }
        _addSecondaryCursor() {
          this.cursors.push(new qXo(this.context)), this.lastAddedCursorIndex = this.cursors.length - 1;
        }
        getLastAddedCursorIndex() {
          return this.cursors.length === 1 || this.lastAddedCursorIndex === 0 ? 0 : this.lastAddedCursorIndex;
        }
        _removeSecondaryCursor(t) {
          this.lastAddedCursorIndex >= t + 1 && this.lastAddedCursorIndex--, this.cursors[t + 1].dispose(this.context), this.cursors.splice(t + 1, 1);
        }
        normalize() {
          if (this.cursors.length === 1) return;
          const t = this.cursors.slice(0),
            e = [];
          for (let n = 0, i = t.length; n < i; n++) e.push({
            index: n,
            selection: t[n].modelState.selection
          });
          e.sort(x6(n => n.selection, zt.compareRangesUsingStarts));
          for (let n = 0; n < e.length - 1; n++) {
            const i = e[n],
              r = e[n + 1],
              s = i.selection,
              o = r.selection;
            if (!this.context.cursorConfig.multiCursorMergeOverlapping) continue;
            let a;
            if (o.isEmpty() || s.isEmpty() ? a = o.getStartPosition().isBeforeOrEqual(s.getEndPosition()) : a = o.getStartPosition().isBefore(s.getEndPosition()), a) {
              const l = i.index < r.index ? n : n + 1,
                c = i.index < r.index ? n + 1 : n,
                u = e[c].index,
                d = e[l].index,
                h = e[c].selection,
                p = e[l].selection;
              if (!h.equalsSelection(p)) {
                const f = h.plusRange(p),
                  g = h.selectionStartLineNumber === h.startLineNumber && h.selectionStartColumn === h.startColumn,
                  _ = p.selectionStartLineNumber === p.startLineNumber && p.selectionStartColumn === p.startColumn;
                let b;
                u === this.lastAddedCursorIndex ? (b = g, this.lastAddedCursorIndex = d) : b = _;
                let y;
                b ? y = new _u(f.startLineNumber, f.startColumn, f.endLineNumber, f.endColumn) : y = new _u(f.endLineNumber, f.endColumn, f.startLineNumber, f.startColumn), e[l].selection = y;
                const S = jS.fromModelSelection(y);
                t[d].setState(this.context, S.modelState, S.viewState);
              }
              for (const f of e) f.index > u && f.index--;
              t.splice(u, 1), e.splice(c, 1), this._removeSecondaryCursor(u - 1), n--;
            }
          }
        }
      };
    }
  }),
  VXo,
  Dh1 = L({
    "cursorContext.js"() {
      "use strict";

      E(), VXo = class {
        constructor(t, e, n, i) {
          this._cursorContextBrand = void 0, this.model = t, this.viewModel = e, this.coordinatesConverter = n, this.cursorConfig = i;
        }
      };
    }
  }),
  Tz,
  Nih,
  Lih,
  Oih,
  Fih,
  y1t,
  Nli,
  Bih,
  Uih,
  Lli,
  KXo,
  NAr,
  LAr,
  yZ,
  B_n,
  jih,
  $ih,
  Hih,
  Wih,
  Gih,
  J7t = L({
    "viewEvents.js"() {
      "use strict";

      E(), Tz = (t => (t[t.ViewCompositionStart = 0] = "ViewCompositionStart", t[t.ViewCompositionEnd = 1] = "ViewCompositionEnd", t[t.ViewConfigurationChanged = 2] = "ViewConfigurationChanged", t[t.ViewCursorStateChanged = 3] = "ViewCursorStateChanged", t[t.ViewDecorationsChanged = 4] = "ViewDecorationsChanged", t[t.ViewFlushed = 5] = "ViewFlushed", t[t.ViewFocusChanged = 6] = "ViewFocusChanged", t[t.ViewLanguageConfigurationChanged = 7] = "ViewLanguageConfigurationChanged", t[t.ViewLineMappingChanged = 8] = "ViewLineMappingChanged", t[t.ViewLinesChanged = 9] = "ViewLinesChanged", t[t.ViewLinesDeleted = 10] = "ViewLinesDeleted", t[t.ViewLinesInserted = 11] = "ViewLinesInserted", t[t.ViewRevealRangeRequest = 12] = "ViewRevealRangeRequest", t[t.ViewScrollChanged = 13] = "ViewScrollChanged", t[t.ViewThemeChanged = 14] = "ViewThemeChanged", t[t.ViewTokensChanged = 15] = "ViewTokensChanged", t[t.ViewTokensColorsChanged = 16] = "ViewTokensColorsChanged", t[t.ViewZonesChanged = 17] = "ViewZonesChanged", t))(Tz || {}), Nih = class {
        constructor() {
          this.type = 0;
        }
      }, Lih = class {
        constructor() {
          this.type = 1;
        }
      }, Oih = class {
        constructor(t) {
          this.type = 2, this._source = t;
        }
        hasChanged(t) {
          return this._source.hasChanged(t);
        }
      }, Fih = class {
        constructor(t, e, n) {
          this.selections = t, this.modelSelections = e, this.reason = n, this.type = 3;
        }
      }, y1t = class {
        constructor(t) {
          this.type = 4, t ? (this.affectsMinimap = t.affectsMinimap, this.affectsOverviewRuler = t.affectsOverviewRuler, this.affectsGlyphMargin = t.affectsGlyphMargin, this.affectsLineNumber = t.affectsLineNumber) : (this.affectsMinimap = !0, this.affectsOverviewRuler = !0, this.affectsGlyphMargin = !0, this.affectsLineNumber = !0);
        }
      }, Nli = class {
        constructor() {
          this.type = 5;
        }
      }, Bih = class {
        constructor(t) {
          this.type = 6, this.isFocused = t;
        }
      }, Uih = class {
        constructor() {
          this.type = 7;
        }
      }, Lli = class {
        constructor() {
          this.type = 8;
        }
      }, KXo = class {
        constructor(t, e) {
          this.fromLineNumber = t, this.count = e, this.type = 9;
        }
      }, NAr = class {
        constructor(t, e) {
          this.type = 10, this.fromLineNumber = t, this.toLineNumber = e;
        }
      }, LAr = class {
        constructor(t, e) {
          this.type = 11, this.fromLineNumber = t, this.toLineNumber = e;
        }
      }, yZ = (t => (t[t.Simple = 0] = "Simple", t[t.Center = 1] = "Center", t[t.CenterIfOutsideViewport = 2] = "CenterIfOutsideViewport", t[t.Top = 3] = "Top", t[t.Bottom = 4] = "Bottom", t[t.NearTop = 5] = "NearTop", t[t.NearTopIfOutsideViewport = 6] = "NearTopIfOutsideViewport", t))(yZ || {}), B_n = class {
        constructor(t, e, n, i, r, s, o) {
          this.source = t, this.minimalReveal = e, this.range = n, this.selections = i, this.verticalType = r, this.revealHorizontal = s, this.scrollType = o, this.type = 12;
        }
      }, jih = class {
        constructor(t) {
          this.type = 13, this.scrollWidth = t.scrollWidth, this.scrollLeft = t.scrollLeft, this.scrollHeight = t.scrollHeight, this.scrollTop = t.scrollTop, this.scrollWidthChanged = t.scrollWidthChanged, this.scrollLeftChanged = t.scrollLeftChanged, this.scrollHeightChanged = t.scrollHeightChanged, this.scrollTopChanged = t.scrollTopChanged;
        }
      }, $ih = class {
        constructor(t) {
          this.theme = t, this.type = 14;
        }
      }, Hih = class {
        constructor(t) {
          this.type = 15, this.ranges = t;
        }
      }, Wih = class {
        constructor() {
          this.type = 16;
        }
      }, Gih = class {
        constructor() {
          this.type = 17;
        }
      };
    }
  }),
  qih,
  zih,
  Vih,
  YXo,
  Kih,
  Yih,
  Xih,
  Qih,
  Zih,
  Jih,
  erh,
  trh,
  nrh,
  irh,
  rrh,
  srh,
  XXo = L({
    "viewModelEventDispatcher.js"() {
      "use strict";

      E(), qt(), Ve(), qih = class extends at {
        constructor() {
          super(), this._onEvent = this._register(new Ze()), this.onEvent = this._onEvent.event, this._eventHandlers = [], this._viewEventQueue = null, this._isConsumingViewEventQueue = !1, this._collector = null, this._collectorCnt = 0, this._outgoingEvents = [];
        }
        emitOutgoingEvent(t) {
          this._addOutgoingEvent(t), this._emitOutgoingEvents();
        }
        _addOutgoingEvent(t) {
          for (let e = 0, n = this._outgoingEvents.length; e < n; e++) {
            const i = this._outgoingEvents[e].kind === t.kind ? this._outgoingEvents[e].attemptToMerge(t) : null;
            if (i) {
              this._outgoingEvents[e] = i;
              return;
            }
          }
          this._outgoingEvents.push(t);
        }
        _emitOutgoingEvents() {
          for (; this._outgoingEvents.length > 0;) {
            if (this._collector || this._isConsumingViewEventQueue) return;
            const t = this._outgoingEvents.shift();
            t.isNoOp() || this._onEvent.fire(t);
          }
        }
        addViewEventHandler(t) {
          for (let e = 0, n = this._eventHandlers.length; e < n; e++) this._eventHandlers[e] === t && console.warn("Detected duplicate listener in ViewEventDispatcher", t);
          this._eventHandlers.push(t);
        }
        removeViewEventHandler(t) {
          for (let e = 0; e < this._eventHandlers.length; e++) if (this._eventHandlers[e] === t) {
            this._eventHandlers.splice(e, 1);
            break;
          }
        }
        beginEmitViewEvents() {
          return this._collectorCnt++, this._collectorCnt === 1 && (this._collector = new zih()), this._collector;
        }
        endEmitViewEvents() {
          if (this._collectorCnt--, this._collectorCnt === 0) {
            const t = this._collector.outgoingEvents,
              e = this._collector.viewEvents;
            this._collector = null;
            for (const n of t) this._addOutgoingEvent(n);
            e.length > 0 && this._emitMany(e);
          }
          this._emitOutgoingEvents();
        }
        emitSingleViewEvent(t) {
          try {
            this.beginEmitViewEvents().emitViewEvent(t);
          } finally {
            this.endEmitViewEvents();
          }
        }
        _emitMany(t) {
          this._viewEventQueue ? this._viewEventQueue = this._viewEventQueue.concat(t) : this._viewEventQueue = t, this._isConsumingViewEventQueue || this._consumeViewEventQueue();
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
            const t = this._viewEventQueue;
            this._viewEventQueue = null;
            const e = this._eventHandlers.slice(0);
            for (const n of e) n.handleEvents(t);
          }
        }
      }, zih = class {
        constructor() {
          this.viewEvents = [], this.outgoingEvents = [];
        }
        emitViewEvent(t) {
          this.viewEvents.push(t);
        }
        emitOutgoingEvent(t) {
          this.outgoingEvents.push(t);
        }
      }, Vih = class gcy {
        constructor(e, n, i, r) {
          this.kind = 0, this._oldContentWidth = e, this._oldContentHeight = n, this.contentWidth = i, this.contentHeight = r, this.contentWidthChanged = this._oldContentWidth !== this.contentWidth, this.contentHeightChanged = this._oldContentHeight !== this.contentHeight;
        }
        isNoOp() {
          return !this.contentWidthChanged && !this.contentHeightChanged;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : new gcy(this._oldContentWidth, this._oldContentHeight, e.contentWidth, e.contentHeight);
        }
      }, YXo = class vcy {
        constructor(e, n) {
          this.kind = 1, this.oldHasFocus = e, this.hasFocus = n;
        }
        isNoOp() {
          return this.oldHasFocus === this.hasFocus;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : new vcy(this.oldHasFocus, e.hasFocus);
        }
      }, Kih = class {
        constructor(t, e) {
          this.kind = 2, this.oldHasFocus = t, this.hasFocus = e;
        }
        isNoOp() {
          return this.oldHasFocus === this.hasFocus;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : new YXo(this.oldHasFocus, t.hasFocus);
        }
      }, Yih = class _cy {
        constructor(e, n, i, r, s, o, a, l) {
          this.kind = 3, this._oldScrollWidth = e, this._oldScrollLeft = n, this._oldScrollHeight = i, this._oldScrollTop = r, this.scrollWidth = s, this.scrollLeft = o, this.scrollHeight = a, this.scrollTop = l, this.scrollWidthChanged = this._oldScrollWidth !== this.scrollWidth, this.scrollLeftChanged = this._oldScrollLeft !== this.scrollLeft, this.scrollHeightChanged = this._oldScrollHeight !== this.scrollHeight, this.scrollTopChanged = this._oldScrollTop !== this.scrollTop;
        }
        isNoOp() {
          return !this.scrollWidthChanged && !this.scrollLeftChanged && !this.scrollHeightChanged && !this.scrollTopChanged;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : new _cy(this._oldScrollWidth, this._oldScrollLeft, this._oldScrollHeight, this._oldScrollTop, e.scrollWidth, e.scrollLeft, e.scrollHeight, e.scrollTop);
        }
      }, Xih = class {
        constructor() {
          this.kind = 4;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : this;
        }
      }, Qih = class {
        constructor() {
          this.kind = 5;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : this;
        }
      }, Zih = class Lgu {
        constructor(e, n, i, r, s, o, a) {
          this.kind = 7, this.oldSelections = e, this.selections = n, this.oldModelVersionId = i, this.modelVersionId = r, this.source = s, this.reason = o, this.reachedMaxCursorCount = a;
        }
        static _selectionsAreEqual(e, n) {
          if (!e && !n) return !0;
          if (!e || !n) return !1;
          const i = e.length,
            r = n.length;
          if (i !== r) return !1;
          for (let s = 0; s < i; s++) if (!e[s].equalsSelection(n[s])) return !1;
          return !0;
        }
        isNoOp() {
          return Lgu._selectionsAreEqual(this.oldSelections, this.selections) && this.oldModelVersionId === this.modelVersionId;
        }
        attemptToMerge(e) {
          return e.kind !== this.kind ? null : new Lgu(this.oldSelections, e.selections, this.oldModelVersionId, e.modelVersionId, e.source, e.reason, this.reachedMaxCursorCount || e.reachedMaxCursorCount);
        }
      }, Jih = class {
        constructor() {
          this.kind = 6;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return t.kind !== this.kind ? null : this;
        }
      }, erh = class {
        constructor(t) {
          this.event = t, this.kind = 8;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return null;
        }
      }, trh = class {
        constructor(t) {
          this.event = t, this.kind = 9;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return null;
        }
      }, nrh = class {
        constructor(t) {
          this.event = t, this.kind = 10;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return null;
        }
      }, irh = class {
        constructor(t) {
          this.event = t, this.kind = 11;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return null;
        }
      }, rrh = class {
        constructor(t) {
          this.event = t, this.kind = 12;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return null;
        }
      }, srh = class {
        constructor(t) {
          this.event = t, this.kind = 13;
        }
        isNoOp() {
          return !1;
        }
        attemptToMerge(t) {
          return null;
        }
      };
    }
  }),
  orh,
  OAr,
  QXo,
  arh,
  lrh,
  crh,
  Nh1 = L({
    "cursor.js"() {
      "use strict";

      E(), bi(), Da(), Mh1(), o0e(), Dh1(), uKo(), yxr(), bxr(), Js(), wy(), n1t(), Q7t(), J7t(), Ve(), XXo(), orh = class extends at {
        constructor(t, e, n, i) {
          super(), this._model = t, this._knownModelVersionId = this._model.getVersionId(), this._viewModel = e, this._coordinatesConverter = n, this.context = new VXo(this._model, this._viewModel, this._coordinatesConverter, i), this._cursors = new zXo(this.context), this._hasFocus = !1, this._isHandling = !1, this._compositionState = null, this._columnSelectData = null, this._autoClosedActions = [], this._prevEditOperationType = 0;
        }
        dispose() {
          this._cursors.dispose(), this._autoClosedActions = Bc(this._autoClosedActions), super.dispose();
        }
        updateConfiguration(t) {
          this.context = new VXo(this._model, this._viewModel, this._coordinatesConverter, t), this._cursors.updateContext(this.context);
        }
        onLineMappingChanged(t) {
          this._knownModelVersionId === this._model.getVersionId() && this.setStates(t, "viewModel", 0, this.getCursorStates());
        }
        setHasFocus(t) {
          this._hasFocus = t;
        }
        _validateAutoClosedActions() {
          if (this._autoClosedActions.length > 0) {
            const t = this._cursors.getSelections();
            for (let e = 0; e < this._autoClosedActions.length; e++) {
              const n = this._autoClosedActions[e];
              n.isValid(t) || (n.dispose(), this._autoClosedActions.splice(e, 1), e--);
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
        setStates(t, e, n, i) {
          let r = !1;
          const s = this.context.cursorConfig.multiCursorLimit;
          i !== null && i.length > s && (i = i.slice(0, s), r = !0);
          const o = OAr.from(this._model, this);
          return this._cursors.setStates(i), this._cursors.normalize(), this._columnSelectData = null, this._validateAutoClosedActions(), this._emitStateChangedIfNecessary(t, e, n, o, r);
        }
        setCursorColumnSelectData(t) {
          this._columnSelectData = t;
        }
        revealAll(t, e, n, i, r, s) {
          const o = this._cursors.getViewPositions();
          let a = null,
            l = null;
          o.length > 1 ? l = this._cursors.getViewSelections() : a = zt.fromPositions(o[0], o[0]), t.emitViewEvent(new B_n(e, n, a, l, i, r, s));
        }
        revealPrimary(t, e, n, i, r, s) {
          const a = [this._cursors.getPrimaryCursor().viewState.selection];
          t.emitViewEvent(new B_n(e, n, null, a, i, r, s));
        }
        saveState() {
          const t = [],
            e = this._cursors.getSelections();
          for (let n = 0, i = e.length; n < i; n++) {
            const r = e[n];
            t.push({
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
          return t;
        }
        restoreState(t, e) {
          const n = [];
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i];
            let o = 1,
              a = 1;
            s.position && s.position.lineNumber && (o = s.position.lineNumber), s.position && s.position.column && (a = s.position.column);
            let l = o,
              c = a;
            s.selectionStart && s.selectionStart.lineNumber && (l = s.selectionStart.lineNumber), s.selectionStart && s.selectionStart.column && (c = s.selectionStart.column), n.push({
              selectionStartLineNumber: l,
              selectionStartColumn: c,
              positionLineNumber: o,
              positionColumn: a
            });
          }
          this.setStates(t, "restoreState", 0, jS.fromModelSelections(n)), this.revealAll(t, "restoreState", !1, 0, !0, d2.Immediate);
        }
        onModelContentChanged(t, e) {
          if (e instanceof DXo) {
            if (this._isHandling) return;
            this._isHandling = !0;
            try {
              this.setStates(t, "modelChange", 0, this.getCursorStates());
            } finally {
              this._isHandling = !1;
            }
          } else {
            const n = e.rawContentChangedEvent;
            if (this._knownModelVersionId = n.versionId, this._isHandling) return;
            const i = n.containsEvent(1);
            if (this._prevEditOperationType = 0, i) this._cursors.dispose(), this._cursors = new zXo(this.context), this._validateAutoClosedActions(), this._emitStateChangedIfNecessary(t, "model", 1, null, !1);else if (this._hasFocus && n.resultingSelection && n.resultingSelection.length > 0) {
              const r = jS.fromModelSelections(n.resultingSelection);
              this.setStates(t, "modelChange", n.isUndoing ? 5 : n.isRedoing ? 6 : 2, r) && this.revealAll(t, "modelChange", !1, 0, !0, d2.Smooth);
            } else {
              const r = this._cursors.readSelectionFromMarkers();
              this.setStates(t, "modelChange", 2, jS.fromModelSelections(r));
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
          const t = this._cursors.getPrimaryCursor(),
            e = t.viewState.selectionStart.getStartPosition(),
            n = t.viewState.position;
          return {
            isReal: !1,
            fromViewLineNumber: e.lineNumber,
            fromViewVisualColumn: this.context.cursorConfig.visibleColumnFromColumn(this._viewModel, e),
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
        setSelections(t, e, n, i) {
          this.setStates(t, e, i, jS.fromModelSelections(n));
        }
        getPrevEditOperationType() {
          return this._prevEditOperationType;
        }
        setPrevEditOperationType(t) {
          this._prevEditOperationType = t;
        }
        _pushAutoClosedAction(t, e) {
          const n = [],
            i = [];
          for (let o = 0, a = t.length; o < a; o++) n.push({
            range: t[o],
            options: {
              description: "auto-closed-character",
              inlineClassName: "auto-closed-character",
              stickiness: 1
            }
          }), i.push({
            range: e[o],
            options: {
              description: "auto-closed-enclosing",
              stickiness: 1
            }
          });
          const r = this._model.deltaDecorations([], n),
            s = this._model.deltaDecorations([], i);
          this._autoClosedActions.push(new QXo(this._model, r, s));
        }
        _executeEditOperation(t) {
          if (!t) return;
          t.shouldPushStackElementBefore && this._model.pushStackElement();
          const e = arh.executeCommands(this._model, this._cursors.getSelections(), t.commands);
          if (e) {
            this._interpretCommandResult(e);
            const n = [],
              i = [];
            for (let r = 0; r < t.commands.length; r++) {
              const s = t.commands[r];
              s instanceof _xr && s.enclosingRange && s.closeCharacterRange && (n.push(s.closeCharacterRange), i.push(s.enclosingRange));
            }
            n.length > 0 && this._pushAutoClosedAction(n, i), this._prevEditOperationType = t.type;
          }
          t.shouldPushStackElementAfter && this._model.pushStackElement();
        }
        _interpretCommandResult(t) {
          (!t || t.length === 0) && (t = this._cursors.readSelectionFromMarkers()), this._columnSelectData = null, this._cursors.setSelections(t), this._cursors.normalize();
        }
        _emitStateChangedIfNecessary(t, e, n, i, r) {
          const s = OAr.from(this._model, this);
          if (s.equals(i)) return !1;
          const o = this._cursors.getSelections(),
            a = this._cursors.getViewSelections();
          if (t.emitViewEvent(new Fih(a, o, n)), !i || i.cursorState.length !== s.cursorState.length || s.cursorState.some((l, c) => !l.modelState.equals(i.cursorState[c].modelState))) {
            const l = i ? i.cursorState.map(u => u.modelState.selection) : null,
              c = i ? i.modelVersionId : 0;
            t.emitOutgoingEvent(new Zih(l, o, c, s.modelVersionId, e || "keyboard", n, r));
          }
          return !0;
        }
        _findAutoClosingPairs(t) {
          if (!t.length) return null;
          const e = [];
          for (let n = 0, i = t.length; n < i; n++) {
            const r = t[n];
            if (!r.text || r.text.indexOf(`
`) >= 0) return null;
            const s = r.text.match(/([)\]}>'"`])([^)\]}>'"`]*)$/);
            if (!s) return null;
            const o = s[1],
              a = this.context.cursorConfig.autoClosingPairs.autoClosingPairsCloseSingleChar.get(o);
            if (!a || a.length !== 1) return null;
            const l = a[0].open,
              c = r.text.length - s[2].length - 1,
              u = r.text.lastIndexOf(l, c - 1);
            if (u === -1) return null;
            e.push([u, c]);
          }
          return e;
        }
        executeEdits(t, e, n, i) {
          let r = null;
          e === "snippet" && (r = this._findAutoClosingPairs(n)), r && (n[0]._isTracked = !0);
          const s = [],
            o = [],
            a = this._model.pushEditOperations(this.getSelections(), n, l => {
              if (r) for (let u = 0, d = r.length; u < d; u++) {
                const [h, p] = r[u],
                  f = l[u],
                  g = f.range.startLineNumber,
                  _ = f.range.startColumn - 1 + h,
                  b = f.range.startColumn - 1 + p;
                s.push(new zt(g, b + 1, g, b + 2)), o.push(new zt(g, _ + 1, g, b + 2));
              }
              const c = i(l);
              return c && (this._isHandling = !0), c;
            });
          a && (this._isHandling = !1, this.setSelections(t, e, a, 0)), s.length > 0 && this._pushAutoClosedAction(s, o);
        }
        _executeEdit(t, e, n, i = 0) {
          if (this.context.cursorConfig.readOnly) return;
          const r = OAr.from(this._model, this);
          this._cursors.stopTrackingSelections(), this._isHandling = !0;
          try {
            this._cursors.ensureValidState(), t();
          } catch (s) {
            Sr(s);
          }
          this._isHandling = !1, this._cursors.startTrackingSelections(), this._validateAutoClosedActions(), this._emitStateChangedIfNecessary(e, n, i, r, !1) && this.revealAll(e, n, !1, 0, !0, d2.Smooth);
        }
        getAutoClosedCharacters() {
          return QXo.getAllAutoClosedCharacters(this._autoClosedActions);
        }
        startComposition(t) {
          this._compositionState = new crh(this._model, this.getSelections());
        }
        endComposition(t, e) {
          const n = this._compositionState ? this._compositionState.deduceOutcome(this._model, this.getSelections()) : null;
          this._compositionState = null, this._executeEdit(() => {
            e === "keyboard" && this._executeEditOperation(sHe.compositionEndWithInterceptors(this._prevEditOperationType, this.context.cursorConfig, this._model, n, this.getSelections(), this.getAutoClosedCharacters()));
          }, t, e);
        }
        type(t, e, n) {
          this._executeEdit(() => {
            if (n === "keyboard") {
              const i = e.length;
              let r = 0;
              for (; r < i;) {
                const s = TMo(e, r),
                  o = e.substr(r, s);
                this._executeEditOperation(sHe.typeWithInterceptors(!!this._compositionState, this._prevEditOperationType, this.context.cursorConfig, this._model, this.getSelections(), this.getAutoClosedCharacters(), o)), r += s;
              }
            } else this._executeEditOperation(sHe.typeWithoutInterceptors(this._prevEditOperationType, this.context.cursorConfig, this._model, this.getSelections(), e));
          }, t, n);
        }
        compositionType(t, e, n, i, r, s) {
          if (e.length === 0 && n === 0 && i === 0) {
            if (r !== 0) {
              const o = this.getSelections().map(a => {
                const l = a.getPosition();
                return new _u(l.lineNumber, l.column + r, l.lineNumber, l.column + r);
              });
              this.setSelections(t, s, o, 0);
            }
            return;
          }
          this._executeEdit(() => {
            this._executeEditOperation(sHe.compositionType(this._prevEditOperationType, this.context.cursorConfig, this._model, this.getSelections(), e, n, i, r));
          }, t, s);
        }
        paste(t, e, n, i, r) {
          this._executeEdit(() => {
            this._executeEditOperation(sHe.paste(this.context.cursorConfig, this._model, this.getSelections(), e, n, i || []));
          }, t, r, 4);
        }
        cut(t, e) {
          this._executeEdit(() => {
            this._executeEditOperation(oai.cut(this.context.cursorConfig, this._model, this.getSelections()));
          }, t, e);
        }
        executeCommand(t, e, n) {
          this._executeEdit(() => {
            this._cursors.killSecondaryCursors(), this._executeEditOperation(new gZ(0, [e], {
              shouldPushStackElementBefore: !1,
              shouldPushStackElementAfter: !1
            }));
          }, t, n);
        }
        executeCommands(t, e, n) {
          this._executeEdit(() => {
            this._executeEditOperation(new gZ(0, e, {
              shouldPushStackElementBefore: !1,
              shouldPushStackElementAfter: !1
            }));
          }, t, n);
        }
      }, OAr = class bcy {
        constructor(e, n) {
          this.modelVersionId = e, this.cursorState = n;
        }
        static from(e, n) {
          return new bcy(e.getVersionId(), n.getCursorStates());
        }
        equals(e) {
          if (!e || this.modelVersionId !== e.modelVersionId || this.cursorState.length !== e.cursorState.length) return !1;
          for (let n = 0, i = this.cursorState.length; n < i; n++) if (!this.cursorState[n].equals(e.cursorState[n])) return !1;
          return !0;
        }
      }, QXo = class {
        static getAllAutoClosedCharacters(t) {
          let e = [];
          for (const n of t) e = e.concat(n.getAutoClosedCharactersRanges());
          return e;
        }
        constructor(t, e, n) {
          this._model = t, this._autoClosedCharactersDecorations = e, this._autoClosedEnclosingDecorations = n;
        }
        dispose() {
          this._autoClosedCharactersDecorations = this._model.deltaDecorations(this._autoClosedCharactersDecorations, []), this._autoClosedEnclosingDecorations = this._model.deltaDecorations(this._autoClosedEnclosingDecorations, []);
        }
        getAutoClosedCharactersRanges() {
          const t = [];
          for (let e = 0; e < this._autoClosedCharactersDecorations.length; e++) {
            const n = this._model.getDecorationRange(this._autoClosedCharactersDecorations[e]);
            n && t.push(n);
          }
          return t;
        }
        isValid(t) {
          const e = [];
          for (let n = 0; n < this._autoClosedEnclosingDecorations.length; n++) {
            const i = this._model.getDecorationRange(this._autoClosedEnclosingDecorations[n]);
            if (i && (e.push(i), i.startLineNumber !== i.endLineNumber)) return !1;
          }
          e.sort(zt.compareRangesUsingStarts), t.sort(zt.compareRangesUsingStarts);
          for (let n = 0; n < t.length; n++) if (n >= e.length || !e[n].strictContainsRange(t[n])) return !1;
          return !0;
        }
      }, arh = class {
        static executeCommands(t, e, n) {
          const i = {
              model: t,
              selectionsBefore: e,
              trackedRanges: [],
              trackedRangesDirection: []
            },
            r = this._innerExecuteCommands(i, n);
          for (let s = 0, o = i.trackedRanges.length; s < o; s++) i.model._setTrackedRange(i.trackedRanges[s], null, 0);
          return r;
        }
        static _innerExecuteCommands(t, e) {
          if (this._arrayIsEmpty(e)) return null;
          const n = this._getEditOperations(t, e);
          if (n.operations.length === 0) return null;
          const i = n.operations,
            r = this._getLoserCursorMap(i);
          if (r.hasOwnProperty("0")) return console.warn("Ignoring commands"), null;
          const s = [];
          for (let l = 0, c = i.length; l < c; l++) r.hasOwnProperty(i[l].identifier.major.toString()) || s.push(i[l]);
          n.hadTrackedEditOperation && s.length > 0 && (s[0]._isTracked = !0);
          let o = t.model.pushEditOperations(t.selectionsBefore, s, l => {
            const c = [];
            for (let h = 0; h < t.selectionsBefore.length; h++) c[h] = [];
            for (const h of l) h.identifier && c[h.identifier.major].push(h);
            const u = (h, p) => h.identifier.minor - p.identifier.minor,
              d = [];
            for (let h = 0; h < t.selectionsBefore.length; h++) c[h].length > 0 ? (c[h].sort(u), d[h] = e[h].computeCursorState(t.model, {
              getInverseEditOperations: () => c[h],
              getTrackedSelection: p => {
                const f = parseInt(p, 10),
                  g = t.model._getTrackedRange(t.trackedRanges[f]);
                return t.trackedRangesDirection[f] === 0 ? new _u(g.startLineNumber, g.startColumn, g.endLineNumber, g.endColumn) : new _u(g.endLineNumber, g.endColumn, g.startLineNumber, g.startColumn);
              }
            })) : d[h] = t.selectionsBefore[h];
            return d;
          });
          o || (o = t.selectionsBefore);
          const a = [];
          for (const l in r) r.hasOwnProperty(l) && a.push(parseInt(l, 10));
          a.sort((l, c) => c - l);
          for (const l of a) o.splice(l, 1);
          return o;
        }
        static _arrayIsEmpty(t) {
          for (let e = 0, n = t.length; e < n; e++) if (t[e]) return !1;
          return !0;
        }
        static _getEditOperations(t, e) {
          let n = [],
            i = !1;
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            if (o) {
              const a = this._getEditOperationsFromCommand(t, r, o);
              n = n.concat(a.operations), i = i || a.hadTrackedEditOperation;
            }
          }
          return {
            operations: n,
            hadTrackedEditOperation: i
          };
        }
        static _getEditOperationsFromCommand(t, e, n) {
          const i = [];
          let r = 0;
          const s = (u, d, h = !1) => {
            zt.isEmpty(u) && d === "" || i.push({
              identifier: {
                major: e,
                minor: r++
              },
              range: u,
              text: d,
              forceMoveMarkers: h,
              isAutoWhitespaceEdit: n.insertsAutoWhitespace
            });
          };
          let o = !1;
          const c = {
            addEditOperation: s,
            addTrackedEditOperation: (u, d, h) => {
              o = !0, s(u, d, h);
            },
            trackSelection: (u, d) => {
              const h = _u.liftSelection(u);
              let p;
              if (h.isEmpty()) {
                if (typeof d == "boolean") d ? p = 2 : p = 3;else {
                  const _ = t.model.getLineMaxColumn(h.startLineNumber);
                  h.startColumn === _ ? p = 2 : p = 3;
                }
              } else p = 1;
              const f = t.trackedRanges.length,
                g = t.model._setTrackedRange(null, h, p);
              return t.trackedRanges[f] = g, t.trackedRangesDirection[f] = h.getDirection(), f.toString();
            }
          };
          try {
            n.getEditOperations(t.model, c);
          } catch (u) {
            return Sr(u), {
              operations: [],
              hadTrackedEditOperation: !1
            };
          }
          return {
            operations: i,
            hadTrackedEditOperation: o
          };
        }
        static _getLoserCursorMap(t) {
          t = t.slice(0), t.sort((n, i) => -zt.compareRangesUsingEnds(n.range, i.range));
          const e = {};
          for (let n = 1; n < t.length; n++) {
            const i = t[n - 1],
              r = t[n];
            if (zt.getStartPosition(i.range).isBefore(zt.getEndPosition(r.range))) {
              let s;
              i.identifier.major > r.identifier.major ? s = i.identifier.major : s = r.identifier.major, e[s.toString()] = !0;
              for (let o = 0; o < t.length; o++) t[o].identifier.major === s && (t.splice(o, 1), o < n && n--, o--);
              n > 0 && n--;
            }
          }
          return e;
        }
      }, lrh = class {
        constructor(t, e, n, i) {
          this.text = t, this.lineNumber = e, this.startSelectionOffset = n, this.endSelectionOffset = i;
        }
      }, crh = class Yro {
        static _capture(e, n) {
          const i = [];
          for (const r of n) {
            if (r.startLineNumber !== r.endLineNumber) return null;
            const s = r.startLineNumber;
            i.push(new lrh(e.getLineContent(s), s, r.startColumn - 1, r.endColumn - 1));
          }
          return i;
        }
        constructor(e, n) {
          this._original = Yro._capture(e, n);
        }
        deduceOutcome(e, n) {
          if (!this._original) return null;
          const i = Yro._capture(e, n);
          if (!i || this._original.length !== i.length) return null;
          const r = [];
          for (let s = 0, o = this._original.length; s < o; s++) r.push(Yro._deduceOutcome(this._original[s], i[s]));
          return r;
        }
        static _deduceOutcome(e, n) {
          const i = Math.min(e.startSelectionOffset, n.startSelectionOffset, xke(e.text, n.text)),
            r = Math.min(e.text.length - e.endSelectionOffset, n.text.length - n.endSelectionOffset, Upn(e.text, n.text)),
            s = e.text.substring(i, e.text.length - r),
            o = i,
            a = n.text.length - r,
            l = n.text.substring(o, a),
            c = new zt(n.lineNumber, o + 1, n.lineNumber, a + 1);
          return new gZd(s, e.startSelectionOffset - i, e.endSelectionOffset - i, l, n.startSelectionOffset - i, n.endSelectionOffset - i, c);
        }
      };
    }
  });