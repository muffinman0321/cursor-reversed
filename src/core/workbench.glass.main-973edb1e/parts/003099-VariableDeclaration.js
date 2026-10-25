var YEc,
  YM_ = L({
    "monaco-list-virtualizer.js"() {
      "use strict";

      E(), ho(), qt(), Ve(), HaT(), qaT(), Dht(), VaT(), YEc = class extends at {
        constructor() {
          super(), this._onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this._onDidChangeEmitter.event, this._rowHeightModel = this._register(new KM_()), this.onDidChangeRowHeight = this._rowHeightModel.onDidChangeRowHeight, this._filePaths = [], this._filePathSet = new Set(), this._openByFilePath = new Map(), this._contentReadyByFilePath = new Map(), this._cardRootElementByFilePath = new Map(), this._diffContentElementByFilePath = new Map(), this._defaultOpen = !0;
          const t = {
            getFileIndex: e => this._filePaths.indexOf(e),
            getTopVisibleFilePath: () => this.getTopVisibleFilePath(),
            getFileCardTopOffsetPx: e => this._getFileCardTopOffset(e),
            getEstimatedFileTopPx: e => this._getEstimatedFileTopPx(e),
            onDidChangeRowHeight: this.onDidChangeRowHeight
          };
          this._scrollPersistence = this._register(new jM_(t));
        }
        onViewportChanged(t) {
          this._viewportElement = t, this._scrollPersistence.bindViewport(t);
        }
        setViewId(t) {
          this._scrollPersistence.setViewId(t);
        }
        getScrollAnchor() {
          return this._scrollPersistence.getAnchor();
        }
        restoreScrollAnchor() {
          this._scrollPersistence.restore();
        }
        deactivateForScopeSwitch() {
          this._scrollPersistence.bindViewport(void 0), this._viewportElement = void 0;
        }
        _getEstimatedFileTopPx(t) {
          let e = 0;
          for (let n = 0; n < t; n++) e += this._rowHeightModel.getRowHeight(this._filePaths[n]);
          return e;
        }
        setFilePaths(t) {
          if (dm(this._filePaths, t)) return;
          this._filePaths = Object.freeze([...t]);
          const e = new Set(this._filePaths);
          this._filePathSet = e, this._defaultOpen = this._filePaths.length <= UM_;
          for (const n of [...this._openByFilePath.keys()]) e.has(n) || this._openByFilePath.delete(n);
          for (const n of [...this._contentReadyByFilePath.keys()]) e.has(n) || this._contentReadyByFilePath.delete(n);
          for (const n of [...this._cardRootElementByFilePath.keys()]) e.has(n) || this._cardRootElementByFilePath.delete(n);
          this._rowHeightModel.pruneFilePaths(e), this._emitDidChange();
        }
        bindMountedCardElement(t, e) {
          return this._cardRootElementByFilePath.set(t, e), On(() => {
            this._cardRootElementByFilePath.get(t) === e && this._cardRootElementByFilePath.delete(t);
          });
        }
        bindCardDiffContentElement(t, e) {
          return this._diffContentElementByFilePath.set(t, e), On(() => {
            this._diffContentElementByFilePath.get(t) === e && this._diffContentElementByFilePath.delete(t);
          });
        }
        getDiffCardSelectionTarget(t) {
          const e = this._filePathForCaret(t);
          if (e === void 0) return;
          const n = this._getCardRootElement(e);
          if (n) return {
            cardRoot: n,
            diffContentElement: this._getDiffContentElement(e)
          };
        }
        getCardOpenState(t) {
          return this._openByFilePath.get(t) ?? this._defaultOpen;
        }
        getCardContentReady(t) {
          return this._contentReadyByFilePath.get(t) ?? !1;
        }
        setCardOpen({
          filePath: t,
          open: e,
          revealHeaderIfOutsideViewport: n
        }) {
          if (this.getCardOpenState(t) === e) return;
          const i = !e && n ? this._getFileCardTopOffset(t) : void 0;
          this._openByFilePath.set(t, e), this._rowHeightModel.reportPhase(t, e ? {
            kind: "opening",
            floorPx: this._rowHeightModel.getRowHeight(t)
          } : {
            kind: "collapsed"
          }), this._emitDidChange();
          const r = i === void 0 ? void 0 : KaT({
            cardTopOffsetPx: i
          });
          r !== void 0 && this.scrollViewportBy(r);
        }
        setCardContentReady(t, e) {
          (this._contentReadyByFilePath.get(t) ?? !1) !== e && (this._contentReadyByFilePath.set(t, e), this._emitDidChange());
        }
        getRowHeight(t) {
          return this._rowHeightModel.getRowHeight(t);
        }
        getRowHeightRecord(t) {
          return this._rowHeightModel.getRowHeightRecord(t);
        }
        registerFacts(t) {
          this._rowHeightModel.registerFacts(t);
        }
        reportPhase(t, e) {
          this._rowHeightModel.reportPhase(t, e), this._emitDidChange();
        }
        reportHunkShape(t, e, n) {
          this._rowHeightModel.reportHunkShape(t, e, n);
        }
        recordMeasurement(t, e, n) {
          return this._rowHeightModel.recordMeasurement(t, e, n);
        }
        hasBoundViewport() {
          return this._viewportElement !== void 0;
        }
        hasMountedCardElement(t) {
          return this._getCardRootElement(t) !== void 0;
        }
        getFileCardTopOffsetPx(t) {
          return this._getFileCardTopOffset(t);
        }
        isCardMostlyOffscreen(t) {
          const e = this._viewportElement;
          if (!e) return !0;
          const n = e.getBoundingClientRect(),
            i = this._getCardRootElement(t)?.getBoundingClientRect(),
            r = 8;
          return !i || i.bottom < n.top + r || i.top > n.bottom - r;
        }
        applyLineRevealInFile(t, e) {
          const n = this._viewportElement,
            i = this._getCardRootElement(t);
          if (!n || !i) return;
          const r = n.getBoundingClientRect(),
            s = i.getBoundingClientRect(),
            a = n.scrollTop + (s.top - r.top) + e - n.clientHeight / 2,
            l = Math.max(0, n.scrollHeight - n.clientHeight),
            c = Math.max(0, Math.min(l, a));
          n.scrollTo({
            top: c,
            behavior: "instant"
          });
        }
        scrollViewportBy(t) {
          if (!this._viewportElement || !Number.isFinite(t) || t === 0) return;
          const e = Math.max(0, this._viewportElement.scrollHeight - this._viewportElement.clientHeight),
            n = Math.max(0, Math.min(e, this._viewportElement.scrollTop + t));
          n !== this._viewportElement.scrollTop && this._viewportElement.scrollTo({
            top: n,
            behavior: "instant"
          });
        }
        getTopVisibleFilePath() {
          if (!this._viewportElement) return;
          const t = this._viewportElement.getBoundingClientRect().top,
            e = [];
          for (const n of this._filePaths) {
            const i = this._getCardRootElement(n);
            if (!i) continue;
            const r = i.getBoundingClientRect();
            e.push({
              filePath: n,
              bottomOffset: r.bottom - t
            });
          }
          return zaT(e);
        }
        dispose() {
          this._viewportElement = void 0, this._cardRootElementByFilePath.clear(), this._openByFilePath.clear(), this._contentReadyByFilePath.clear(), this._filePathSet.clear(), super.dispose();
        }
        _getFileCardTopOffset(t) {
          const e = this._viewportElement;
          if (!e) return;
          const n = this._getCardRootElement(t);
          if (n) return n.getBoundingClientRect().top - e.getBoundingClientRect().top;
        }
        _getCardRootElement(t) {
          const e = this._cardRootElementByFilePath.get(t);
          if (e) {
            if (!e.isConnected) {
              this._cardRootElementByFilePath.delete(t);
              return;
            }
            return e;
          }
        }
        _getDiffContentElement(t) {
          const e = this._diffContentElementByFilePath.get(t);
          if (e) {
            if (!e.isConnected) {
              this._diffContentElementByFilePath.delete(t);
              return;
            }
            return e;
          }
        }
        _filePathForCaret(t) {
          if (t) {
            for (const [e, n] of this._cardRootElementByFilePath) if (n.isConnected && n.contains(t)) return e;
          }
        }
        _emitDidChange() {
          this._onDidChangeEmitter.fire();
        }
      };
    }
  }),
  g8s,
  XM_,
  XEc = L({
    "glass-diff-virtualization-service.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), ePt(), Dht(), YM_(), g8s = Qn("glassDiffVirtualizationService"), XM_ = class extends at {
        constructor() {
          super(...arguments), this._virtualizers = new Map(), this._inactiveVirtualizerLruKeys = [], this._activeViewKey = this._getVirtualizerKey({
            scope: "unstaged"
          });
        }
        syncView(t) {
          const e = this._getVirtualizerKey(t);
          if (this._activeViewKey === e) {
            this._touchVirtualizer(e);
            return;
          }
          const n = this._activeViewKey;
          this._virtualizers.get(n)?.deactivateForScopeSwitch(), this._activeViewKey = e, this._markVirtualizerInactive(n), this._getOrCreateVirtualizer(t);
        }
        getVirtualizer(t) {
          return this._getOrCreateVirtualizer(t);
        }
        getActiveView() {
          return vuC(this._activeViewKey);
        }
        getActiveVirtualizer() {
          return this.getVirtualizer(this.getActiveView());
        }
        _getOrCreateVirtualizer(t) {
          const e = this._getVirtualizerKey(t),
            n = this._virtualizers.get(e);
          if (n) return this._touchVirtualizer(e), n;
          const i = new YEc();
          return this._virtualizers.set(e, i), this._touchVirtualizer(e), this._evictInactiveVirtualizersIfNeeded(), i;
        }
        _getVirtualizerKey(t) {
          return `${t.scope}:${b7i(t.subPath)}`;
        }
        _markVirtualizerActive(t) {
          const e = this._inactiveVirtualizerLruKeys.indexOf(t);
          e >= 0 && this._inactiveVirtualizerLruKeys.splice(e, 1);
        }
        _touchVirtualizer(t) {
          if (t === this._activeViewKey) {
            this._markVirtualizerActive(t);
            return;
          }
          this._markVirtualizerInactive(t);
        }
        _markVirtualizerInactive(t) {
          if (!this._virtualizers.has(t) || t === this._activeViewKey) return;
          const e = this._inactiveVirtualizerLruKeys.indexOf(t);
          e >= 0 && this._inactiveVirtualizerLruKeys.splice(e, 1), this._inactiveVirtualizerLruKeys.push(t), this._evictInactiveVirtualizersIfNeeded();
        }
        _evictInactiveVirtualizersIfNeeded() {
          for (; this._inactiveVirtualizerLruKeys.length > BM_;) {
            const t = this._inactiveVirtualizerLruKeys.shift();
            if (!t || t === this._activeViewKey) continue;
            const e = this._virtualizers.get(t);
            e && (this._virtualizers.delete(t), e.dispose());
          }
        }
        dispose() {
          for (const t of this._virtualizers.values()) t.dispose();
          this._virtualizers.clear(), this._inactiveVirtualizerLruKeys.length = 0, super.dispose();
        }
      }, Cn(g8s, XM_, 1);
    }
  }),
  v8s,
  QM_ = L({
    "diff-list-model.contract.js"() {
      "use strict";

      E(), Rt(), (t => {
        function e(n, i) {
          if (n.length < 2) return n;
          const r = IRa(n.map(a => ({
              path: i(a)
            }))),
            s = new Map(r.map((a, l) => [a, l])),
            o = r.length;
          return [...n].sort((a, l) => (s.get(i(a)) ?? o) - (s.get(i(l)) ?? o));
        }
        t.orderByFileTree = e;
      })(v8s || (v8s = {}));
    }
  }),
  ZM_,
  gBn,
  QEc,
  ZEc,
  JM_ = L({
    "glass-diff-find.js"() {
      "use strict";

      E(), Rt(), itn(), ZM_ = ["original", "modified"], gBn = 2e4, QEc = 5e4, ZEc = class {
        constructor() {
          this._rowFileLineNumbersByDiff = new WeakMap();
        }
        createDocument(t) {
          return {
            diffKey: t.diffKey,
            filePath: t.filePath,
            originalContent: t.originalContent,
            modifiedContent: t.modifiedContent,
            precomputedDiff: t.precomputedDiff,
            contentsLineSpace: t.contentsLineSpace,
            findMode: this.resolveMode(t)
          };
        }
        areDocumentsEqual(t, e) {
          if (t.length !== e.length) return !1;
          for (let n = 0; n < t.length; n++) {
            const i = t[n],
              r = e[n];
            if (!i || !r || i.diffKey !== r.diffKey || i.filePath !== r.filePath || i.originalContent !== r.originalContent || i.modifiedContent !== r.modifiedContent || i.precomputedDiff !== r.precomputedDiff || i.contentsLineSpace !== r.contentsLineSpace || i.findMode !== r.findMode) return !1;
          }
          return !0;
        }
        resolveMode(t) {
          return fVv({
            additions: t.additions,
            deletions: t.deletions,
            byteSize: t.byteSize
          }) ? "deferred" : "exact";
        }
        computeMatches(t, e, n) {
          const i = e.toLowerCase().trim();
          if (!i) return {
            matches: [],
            matchSummaryByPath: new Map()
          };
          const r = [],
            s = new Map();
          let o = 0;
          for (const a of t) {
            if (a.findMode === "deferred") {
              let d = !1;
              this.forEachMatch(a, i, {
                sideOrder: ["modified", "original"]
              }, h => {
                r.push(h), d = !0;
              }), d && s.set(a.filePath, {
                kind: "deferred"
              });
              continue;
            }
            if (o >= QEc) break;
            const l = QEc - o,
              c = n?.visibilityByDiffKey?.get(a.diffKey),
              u = c ? this._collectVisibleExactMatches(a, i, c, l, d => r.push(d)) : this._collectExactMatches(a, i, l, d => r.push(d));
            if (u > 0) {
              const d = u >= Math.min(gBn, l);
              s.set(a.filePath, {
                kind: d ? "limited" : "exact",
                count: u
              }), o += u;
            }
          }
          return {
            matches: r,
            matchSummaryByPath: s
          };
        }
        _collectExactMatches(t, e, n, i) {
          const r = Math.min(gBn, n);
          let s = 0;
          return this.forEachMatch(t, e, {
            maxMatches: r
          }, o => {
            i(o), s++;
          }), s;
        }
        _collectVisibleExactMatches(t, e, n, i, r) {
          const s = t.precomputedDiff ?? p2e(t.originalContent, t.modifiedContent),
            o = this._visibleFindLineSets({
              precomputedDiff: s,
              contextLines: n.contextLines
            }),
            a = n.reveals,
            l = a !== void 0 && a.length > 0 ? AHp({
              original: t.originalContent,
              modified: t.modifiedContent,
              precomputedDiff: s,
              contextLines: n.contextLines,
              expandableUnchanged: Tkn(s),
              revealedRanges: a
            }) : void 0;
          let c = 0;
          t.modifiedContent.length > 0 && this.forEachMatch(t, e, {
            sideOrder: ["modified"],
            allowOverlapping: !0,
            maxMatches: Math.min(gBn, i),
            includeMatch: p => l ? l.modified.has(p.lineIndex + 1) : o.modified.has(p.lineIndex + 1)
          }, p => {
            r(p), c++;
          });
          const u = c >= gBn || c >= i,
            d = gBn - c,
            h = i - c;
          return t.originalContent.length > 0 && !u && d > 0 && h > 0 && this.forEachMatch(t, e, {
            sideOrder: ["original"],
            allowOverlapping: !0,
            maxMatches: Math.min(d, h),
            includeMatch: p => o.removedOriginal.has(p.lineIndex + 1) && (!l || l.original.has(p.lineIndex + 1))
          }, p => {
            r(p), c++;
          }), c;
        }
        _visibleFindLineSets(t) {
          const e = new Set(),
            n = new Set(),
            i = new Set(),
            r = t.precomputedDiff.lines;
          for (let s = 0; s < r.length; s++) if (r[s].type !== "unchanged") for (let a = Math.max(0, s - t.contextLines); a <= Math.min(r.length - 1, s + t.contextLines); a++) r[a].isSyntheticUnchanged || i.add(a);
          for (const s of i) {
            const o = r[s];
            o.modifiedLineNumber !== void 0 && e.add(o.modifiedLineNumber), o.type === "removed" && o.originalLineNumber !== void 0 && n.add(o.originalLineNumber);
          }
          return {
            modified: e,
            removedOriginal: n
          };
        }
        collectMatches(t, e, n = {}) {
          const i = [];
          return this.forEachMatch(t, e, n, r => {
            i.push(r);
          }), i;
        }
        forEachMatch(t, e, n = {}, i) {
          if (!e) return;
          const r = n.sideOrder ?? ZM_;
          if (t.findMode === "deferred") {
            for (const o of r) {
              const a = this.findFirstTextMatch(this._getTextForSide(t, o), e);
              if (!a) continue;
              const l = this._toDocumentMatch(t, o, a);
              if (!(n.includeMatch && !n.includeMatch(l))) {
                i(l);
                return;
              }
            }
            return;
          }
          let s = 0;
          for (const o of r) if (!this.forEachTextMatch(this._getTextForSide(t, o), e, {
            allowOverlapping: n.allowOverlapping
          }, l => {
            const c = this._toDocumentMatch(t, o, l);
            return n.includeMatch && !n.includeMatch(c) ? !0 : (s++, !(i(c) === !1 || n.maxMatches !== void 0 && s >= n.maxMatches));
          })) return;
        }
        findFirstTextMatch(t, e, n = Edc) {
          if (!e || !t) return;
          const i = Math.min(t.length, n),
            r = this._findSingleCharMatchOffset(t, e, i);
          if (r !== void 0) return r >= 0 ? this._toTextMatchAtOffset(t, r, 1) : void 0;
          let s = 0,
            o = 0;
          for (let a = 0; a < i; a++) {
            const l = t.charCodeAt(a);
            if (l === 13) {
              a + 1 < i && t.charCodeAt(a + 1) === 10 && a++, s++, o = 0;
              continue;
            }
            if (l === 10) {
              s++, o = 0;
              continue;
            }
            if (this._textRegionMatchesQueryCaseInsensitive(t, a, e, i)) return {
              lineIndex: s,
              startCol: o,
              length: e.length
            };
            o++;
          }
        }
        _findSingleCharMatchOffset(t, e, n) {
          if (e.length !== 1) return;
          const i = e.charCodeAt(0);
          if (i === 13 || i === 10) return -1;
          const r = t.length > n ? t.slice(0, n) : t;
          if (i >= 97 && i <= 122) {
            const o = r.indexOf(e),
              a = r.indexOf(e.toUpperCase()),
              l = o >= 0 ? o : void 0,
              c = a >= 0 ? a : void 0;
            return l === void 0 && c === void 0 ? -1 : l === void 0 ? c : c === void 0 ? l : Math.min(l, c);
          }
          if (i > 127) return;
          const s = r.indexOf(e);
          return s >= 0 ? s : -1;
        }
        _toTextMatchAtOffset(t, e, n) {
          let i = 0,
            r = 0;
          for (let s = 0; s < e; s++) {
            const o = t.charCodeAt(s);
            if (o === 13) {
              s + 1 < e && t.charCodeAt(s + 1) === 10 && s++, i++, r = 0;
              continue;
            }
            if (o === 10) {
              i++, r = 0;
              continue;
            }
            r++;
          }
          return {
            lineIndex: i,
            startCol: r,
            length: n
          };
        }
        findTextMatches(t, e, n = {}) {
          const i = [];
          return this.forEachTextMatch(t, e, n, r => {
            i.push(r);
          }), i;
        }
        forEachTextMatch(t, e, n = {}, i) {
          if (!e || !t) return !0;
          const r = t.split(/\r\n|\r|\n/),
            s = n.allowOverlapping ? 1 : e.length;
          for (let o = 0; o < r.length; o++) {
            const a = r[o].toLowerCase();
            let l = 0;
            for (; l < a.length;) {
              const c = a.indexOf(e, l);
              if (c === -1) break;
              if (i({
                lineIndex: o,
                startCol: c,
                length: e.length
              }) === !1) return !1;
              l = c + s;
            }
          }
          return !0;
        }
        _toDocumentMatch(t, e, n) {
          return {
            diffKey: t.diffKey,
            filePath: t.filePath,
            side: e,
            lineIndex: this._toFileLineIndex(t, e, n.lineIndex),
            startCol: n.startCol,
            length: n.length
          };
        }
        _toFileLineIndex(t, e, n) {
          if (t.contentsLineSpace !== "diffRows" || t.precomputedDiff === void 0) return n;
          const i = this._getRowFileLineNumbers(t.precomputedDiff)[e][n];
          return i !== void 0 ? i - 1 : n;
        }
        _getRowFileLineNumbers(t) {
          let e = this._rowFileLineNumbersByDiff.get(t);
          if (!e) {
            const n = [],
              i = [];
            for (const r of t.lines) r.isSyntheticUnchanged || (r.originalLineNumber !== void 0 && n.push(r.originalLineNumber), r.modifiedLineNumber !== void 0 && i.push(r.modifiedLineNumber));
            e = {
              original: n,
              modified: i
            }, this._rowFileLineNumbersByDiff.set(t, e);
          }
          return e;
        }
        _getTextForSide(t, e) {
          return e === "modified" ? t.modifiedContent : t.originalContent;
        }
        _textRegionMatchesQueryCaseInsensitive(t, e, n, i) {
          if (e + n.length > i) return !1;
          for (let r = 0; r < n.length; r++) {
            const s = t.charAt(e + r);
            if (!s || s === "\r" || s === `
` || s.toLowerCase() !== n[r]) return !1;
          }
          return !0;
        }
      };
    }
  }),
  JEc,
  eD_,
  YaT = L({
    "diff-find-engine.js"() {
      "use strict";

      E(), qt(), Ve(), JM_(), JEc = [], eD_ = class extends at {
        constructor(t) {
          super(), this._deps = t, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._matcher = new ZEc(), this._documents = [], this._documentByDiffKey = new Map(), this._contextLinesByDiffKey = new Map(), this._pinnedRevealsByDiffKey = new Map(), this._query = "", this._open = !1, this._isSearching = !1, this._currentMatchIndex = 0, this._matches = JEc, this._matchesByDiffKey = new Map(), this._matchSummaryByPath = new Map(), this._scrollTarget = null, this._searchStateByRowId = new Map(), this._lastAutoNavigateQuery = null;
        }
        get isOpen() {
          return this._open;
        }
        setDocuments(t, e) {
          this._documents = t, this._documentByDiffKey = new Map(t.map(n => [n.diffKey, n])), this._contextLinesByDiffKey = e, this._prunePinnedReveals(new Set(t.map(n => n.diffKey))), this._searchStateByRowId.clear(), this._recompute(), this._emitChange(), this._maybeAutoNavigateToFirstMatch();
        }
        updateDocument(t) {
          const e = this._documentByDiffKey.get(t.diffKey);
          if (!e || this._matcher.areDocumentsEqual([e], [t])) return;
          const n = this._documents.findIndex(r => r.diffKey === t.diffKey);
          if (n < 0) return;
          const i = [...this._documents];
          i[n] = t, this._documents = i, this._documentByDiffKey = new Map(this._documentByDiffKey), this._documentByDiffKey.set(t.diffKey, t), this._recompute(), this._emitChange();
        }
        setSearching(t) {
          this._isSearching !== t && (this._isSearching = t, this._emitChange());
        }
        open() {
          this._open || (this._open = !0, this._emitChange());
        }
        close() {
          !this._open && this._query.length === 0 || (this._open = !1, this._query = "", this._currentMatchIndex = 0, this._isSearching = !1, this._lastAutoNavigateQuery = null, this._recompute(), this._emitChange());
        }
        setQuery(t) {
          this._query !== t && (this._query = t, this._currentMatchIndex = 0, this._recompute(), this._emitChange(), this._maybeAutoNavigateToFirstMatch());
        }
        nextMatch() {
          if (this._matches.length === 0) return;
          const t = (this._currentMatchIndex + 1) % this._matches.length,
            e = this._matches[t];
          e !== void 0 && (this._currentMatchIndex = t, this.navigateToMatch(e), this._emitChange());
        }
        prevMatch() {
          if (this._matches.length === 0) return;
          const t = (this._currentMatchIndex - 1 + this._matches.length) % this._matches.length,
            e = this._matches[t];
          e !== void 0 && (this._currentMatchIndex = t, this.navigateToMatch(e), this._emitChange());
        }
        navigateToMatch(t) {
          this._scrollTarget = t, this._deps.revealRowForMatch(t), this._emitChange();
        }
        clearScrollTarget() {
          this._scrollTarget && (this._scrollTarget = null, this._emitChange());
        }
        reportPinnedReveals(t, e) {
          if (this._sameRanges(this._pinnedRevealsByDiffKey.get(t), e)) return;
          const n = new Map(this._pinnedRevealsByDiffKey);
          e.length === 0 ? n.delete(t) : n.set(t, e), this._pinnedRevealsByDiffKey = n, this._recompute(), this._emitChange();
        }
        getPinnedRevealsForFile(t) {
          return this._pinnedRevealsByDiffKey.get(t);
        }
        clearAllReveals() {
          this._pinnedRevealsByDiffKey.size !== 0 && (this._pinnedRevealsByDiffKey = new Map(), this._recompute(), this._emitChange());
        }
        getSnapshot() {
          const t = this._matches.length === 0 ? 0 : Math.min(this._currentMatchIndex, this._matches.length - 1),
            e = this._snapshotCache;
          if (e && e.isOpen === this._open && e.query === this._query && e.matches === this._matches && e.currentMatchIndex === t && e.isSearching === this._isSearching && e.scrollTarget === this._scrollTarget && e.matchSummaryByPath === this._matchSummaryByPath) return e;
          const n = {
            isOpen: this._open,
            query: this._query,
            matches: this._matches,
            currentMatchIndex: t,
            isSearching: this._isSearching,
            scrollTarget: this._scrollTarget,
            matchSummaryByPath: this._matchSummaryByPath
          };
          return this._snapshotCache = n, n;
        }
        getSearchStateForRow(t) {
          const e = this._matchesByDiffKey.get(t) ?? JEc,
            n = this._matches[this._matches.length === 0 ? 0 : Math.min(this._currentMatchIndex, this._matches.length - 1)],
            i = n ? e.indexOf(n) : -1,
            r = this._documentByDiffKey.get(t)?.filePath ?? t,
            s = this._matchSummaryByPath.get(r),
            o = this._searchStateByRowId.get(t);
          if (o && o.isOpen === this._open && o.query === this._query && o.matches === e && o.currentMatchIndexForRow === i && o.matchSummary === s) return o;
          const a = {
            isOpen: this._open,
            query: this._query,
            matches: e,
            currentMatchIndexForRow: i,
            matchSummary: s
          };
          return this._searchStateByRowId.set(t, a), a;
        }
        _recompute() {
          const {
            matches: t,
            matchSummaryByPath: e
          } = this._matcher.computeMatches(this._documents, this._query, {
            visibilityByDiffKey: this._buildVisibility()
          });
          this._matches = t, this._matchesByDiffKey = this._buildMatchesByDiffKey(t), this._matchSummaryByPath = e, this._matches.length === 0 ? (this._currentMatchIndex = 0, this._scrollTarget = null) : this._currentMatchIndex >= this._matches.length && (this._currentMatchIndex = this._matches.length - 1), this._invalidateSnapshot();
        }
        _buildVisibility() {
          const t = new Map();
          for (const [e, n] of this._contextLinesByDiffKey) t.set(e, {
            contextLines: n,
            reveals: this._pinnedRevealsByDiffKey.get(e)
          });
          return t;
        }
        _maybeAutoNavigateToFirstMatch() {
          const t = this._query.trim(),
            e = this._matches[0];
          if (!t || !e) {
            this._lastAutoNavigateQuery = null;
            return;
          }
          this._lastAutoNavigateQuery !== t && (this._lastAutoNavigateQuery = t, this.navigateToMatch(e));
        }
        _buildMatchesByDiffKey(t) {
          const e = new Map();
          for (const n of t) {
            const i = e.get(n.diffKey);
            i ? i.push(n) : e.set(n.diffKey, [n]);
          }
          return e;
        }
        _prunePinnedReveals(t) {
          if (this._pinnedRevealsByDiffKey.size === 0) return;
          let e = !1;
          const n = new Map(this._pinnedRevealsByDiffKey);
          for (const i of n.keys()) t.has(i) || (n.delete(i), e = !0);
          e && (this._pinnedRevealsByDiffKey = n);
        }
        _sameRanges(t, e) {
          if (t === void 0) return e.length === 0;
          if (t.length !== e.length) return !1;
          for (let n = 0; n < t.length; n++) {
            const i = t[n],
              r = e[n];
            if (i?.[0] !== r?.[0] || i?.[1] !== r?.[1]) return !1;
          }
          return !0;
        }
        _emitChange() {
          this._invalidateSnapshot(), this._onDidChange.fire();
        }
        _invalidateSnapshot() {
          this._snapshotCache = void 0;
        }
      };
    }
  }),
  eIc,
  tD_ = L({
    "diff-list-model.js"() {
      "use strict";

      E(), qt(), Ve(), Dht(), YaT(), eIc = class extends at {
        constructor(t) {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onDidChangeRowHeight = this._register(new Ze()), this.onDidChangeRowHeight = this._onDidChangeRowHeight.event, this.rows = [], this._virtualizerRelay = this._register(new Pt()), this._findEngine = this._register(new eD_({
            revealRowForMatch: e => {
              this.setCardOpen({
                filePath: e.diffKey,
                open: !0
              }), this.scrollToRow(e.diffKey);
            }
          })), this.onDidChangeFind = this._findEngine.onDidChange, this._activeVirtualizer = t, this._bindVirtualizerRelay();
        }
        get activeVirtualizer() {
          return this._activeVirtualizer;
        }
        setActiveVirtualizer(t) {
          t !== this._activeVirtualizer && (this._activeVirtualizer = t, this._bindVirtualizerRelay());
        }
        setRows(t) {
          this.rows = t, this._onDidChange.fire();
        }
        bindScrollPort(t) {
          return this._scrollPort = t, On(() => {
            this._scrollPort === t && (this._scrollPort = void 0);
          });
        }
        onViewportChanged(t) {
          this._activeVirtualizer.onViewportChanged(t);
        }
        bindMountedCardElement(t, e) {
          return this._activeVirtualizer.bindMountedCardElement(t, e);
        }
        bindCardDiffContentElement(t, e) {
          return this._activeVirtualizer.bindCardDiffContentElement(t, e);
        }
        getDiffCardSelectionTarget(t) {
          return this._activeVirtualizer.getDiffCardSelectionTarget(t);
        }
        scrollToFile(t, e) {
          const n = e?.openIfCollapsed ?? !0,
            i = this._rowIndexOf(t);
          if (i < 0) return;
          const r = this._activeVirtualizer.getFileCardTopOffsetPx(t);
          r === void 0 ? this._scrollPort?.scrollToIndex(i, {
            align: "start"
          }) : this._activeVirtualizer.scrollViewportBy(r - pBn), n && this.setCardOpen({
            filePath: t,
            open: !0
          });
        }
        scrollToRow(t) {
          const e = this._rowIndexOf(t);
          e < 0 || this._activeVirtualizer.hasMountedCardElement(t) || (this._scrollPort?.scrollToIndex(e, {
            align: "start"
          }), this.setCardOpen({
            filePath: t,
            open: !0
          }));
        }
        scrollRevealOffsetInRow(t, e) {
          const n = this._rowIndexOf(t);
          if (!(n < 0 || !this._activeVirtualizer.hasBoundViewport())) {
            if (this._activeVirtualizer.isCardMostlyOffscreen(t)) {
              this._scrollPort?.scrollToIndex(n, {
                align: "start"
              }), this.setCardOpen({
                filePath: t,
                open: !0
              }), requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this._activeVirtualizer.applyLineRevealInFile(t, e);
                });
              });
              return;
            }
            this.setCardOpen({
              filePath: t,
              open: !0
            }), this._activeVirtualizer.applyLineRevealInFile(t, e);
          }
        }
        preExtendRowForGrowth(t, e) {
          const n = this._rowIndexOf(t);
          n < 0 || this._scrollPort?.preExtendForGrowth(n, e);
        }
        _rowIndexOf(t) {
          return this.rows.findIndex(e => e.id === t);
        }
        getRowHeight(t) {
          return this._activeVirtualizer.getRowHeight(t.id);
        }
        getRowHeightForId(t) {
          return this._activeVirtualizer.getRowHeight(t);
        }
        getRowHeightRecord(t) {
          return this._activeVirtualizer.getRowHeightRecord(t.id);
        }
        recordMeasurement(t, e, n) {
          return this._activeVirtualizer.recordMeasurement(t.id, e, n);
        }
        getCardOpenState(t) {
          return this._activeVirtualizer.getCardOpenState(t);
        }
        setCardOpen(t) {
          this._activeVirtualizer.setCardOpen(t);
        }
        registerFacts(t, e) {
          this._activeVirtualizer.registerFacts({
            ...e,
            filePath: t
          });
        }
        reportPhase(t, e) {
          this._activeVirtualizer.reportPhase(t, e);
        }
        reportHunkShape(t, e, n) {
          this._activeVirtualizer.reportHunkShape(t, e, n);
        }
        getFindSnapshot() {
          return this._findEngine.getSnapshot();
        }
        openFind() {
          this._findEngine.open(), this._onFindOpened();
        }
        closeFind() {
          this._onFindClosing(), this._findEngine.close();
        }
        setFindQuery(t) {
          this._findEngine.setQuery(t);
        }
        nextFindMatch() {
          this._findEngine.nextMatch();
        }
        previousFindMatch() {
          this._findEngine.prevMatch();
        }
        clearScrollTarget() {
          this._findEngine.clearScrollTarget();
        }
        getSearchStateForRow(t) {
          return this._findEngine.getSearchStateForRow(t);
        }
        reportPinnedReveals(t, e) {
          this._findEngine.reportPinnedReveals(t, e);
        }
        getPinnedRevealsForFile(t) {
          return this._findEngine.getPinnedRevealsForFile(t);
        }
        _onFindOpened() {}
        _onFindClosing() {}
        _bindVirtualizerRelay() {
          this._virtualizerRelay.clear(), this._virtualizerRelay.add(this._activeVirtualizer.onDidChange(() => this._onDidChange.fire())), this._virtualizerRelay.add(this._activeVirtualizer.onDidChangeRowHeight(t => this._onDidChangeRowHeight.fire(t)));
        }
        bindVirtualizerLifetime() {
          this._bindVirtualizerRelay();
        }
        unbindVirtualizerLifetime() {
          this._virtualizerRelay.clear();
        }
      };
    }
  });
function tIc({
  baseSha: t,
  headSha: e
}) {
  return {
    baseSha: t,
    headSha: e,
    key: t && e ? `${t}:${e}` : void 0
  };
}
function XaT(t) {
  return `${t.status}:${t.renamedFromPath ?? ""}:${t.path}:${t.fullPath}`;
}
function S3e(t) {
  return XaT(t);
}
function QaT(t) {
  return t.status === "deleted" ? t.originalContent : t.modifiedContent;
}
function ZaT(t) {
  const e = new Bse();
  return e.update(t.status), e.update("\0"), e.update(QaT(t)), e.digest();
}
var _Xe = L({
  "pr-diff-render-utils.js"() {
    "use strict";

    E(), yy();
  }
});
import { useEffect as JaT, useLayoutEffect as elT, useState as tlT } from "./react-runtime/react/esm-index-production.js";
function nIc(t, e, n) {
  const [i] = tlT(() => {
    const r = new nD_();
    return r.detach(), nF(r);
  });
  return elT(() => (i.attach(), () => i.detach()), [i]), JaT(() => {
    i.setDiffs(t, e, n);
  }, [n, e, t, i]), i;
}