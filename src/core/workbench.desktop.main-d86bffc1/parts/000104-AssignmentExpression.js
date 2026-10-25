wD._MODEL_SYNC_LIMIT = 50 * 1024 * 1024, wD.LARGE_FILE_SIZE_THRESHOLD = 20 * 1024 * 1024, wD.LARGE_FILE_LINE_COUNT_THRESHOLD = 300 * 1e3, wD.LARGE_FILE_HEAP_OPERATION_THRESHOLD = 256 * 1024 * 1024, wD.DEFAULT_CREATION_OPTIONS = {
        isForSimpleWidget: !1,
        tabSize: RU.tabSize,
        indentSize: RU.indentSize,
        insertSpaces: RU.insertSpaces,
        detectIndentation: !1,
        defaultEOL: Twi.LF,
        trimAutoWhitespace: RU.trimAutoWhitespace,
        largeFileOptimizations: RU.largeFileOptimizations,
        bracketPairColorizationOptions: RU.bracketPairColorizationOptions
      }, wD = re([C(6, qP), C(7, gc), C(8, bC), C(9, EY), C(10, wt), C(11, yc), C(12, Wn)], wD), _cs = class {
        constructor() {
          this._decorationsTree0 = new fyn(), this._decorationsTree1 = new fyn(), this._injectedTextDecorationsTree = new fyn();
        }
        ensureAllNodesHaveRanges(e) {
          this.getAll(e, 0, !1, !1, !1);
        }
        _ensureNodesHaveRanges(e, t) {
          for (const n of t) n.range === null && (n.range = e.getRangeAt(n.cachedAbsoluteStart, n.cachedAbsoluteEnd));
          return t;
        }
        getAllInInterval(e, t, n, i, r, s) {
          const o = e.getVersionId(),
            a = this._intervalSearch(t, n, i, r, o, s);
          return this._ensureNodesHaveRanges(e, a);
        }
        _intervalSearch(e, t, n, i, r, s) {
          const o = this._decorationsTree0.intervalSearch(e, t, n, i, r, s),
            a = this._decorationsTree1.intervalSearch(e, t, n, i, r, s),
            c = this._injectedTextDecorationsTree.intervalSearch(e, t, n, i, r, s);
          return o.concat(a).concat(c);
        }
        getInjectedTextInInterval(e, t, n, i) {
          const r = e.getVersionId(),
            s = this._injectedTextDecorationsTree.intervalSearch(t, n, i, !1, r, !1);
          return this._ensureNodesHaveRanges(e, s).filter(o => o.options.showIfCollapsed || !o.range.isEmpty());
        }
        getAllInjectedText(e, t) {
          const n = e.getVersionId(),
            i = this._injectedTextDecorationsTree.search(t, !1, n, !1);
          return this._ensureNodesHaveRanges(e, i).filter(r => r.options.showIfCollapsed || !r.range.isEmpty());
        }
        getAll(e, t, n, i, r) {
          const s = e.getVersionId(),
            o = this._search(t, n, i, s, r);
          return this._ensureNodesHaveRanges(e, o);
        }
        _search(e, t, n, i, r) {
          if (n) return this._decorationsTree1.search(e, t, i, r);
          {
            const s = this._decorationsTree0.search(e, t, i, r),
              o = this._decorationsTree1.search(e, t, i, r),
              a = this._injectedTextDecorationsTree.search(e, t, i, r);
            return s.concat(o).concat(a);
          }
        }
        collectNodesFromOwner(e) {
          const t = this._decorationsTree0.collectNodesFromOwner(e),
            n = this._decorationsTree1.collectNodesFromOwner(e),
            i = this._injectedTextDecorationsTree.collectNodesFromOwner(e);
          return t.concat(n).concat(i);
        }
        collectNodesPostOrder() {
          const e = this._decorationsTree0.collectNodesPostOrder(),
            t = this._decorationsTree1.collectNodesPostOrder(),
            n = this._injectedTextDecorationsTree.collectNodesPostOrder();
          return e.concat(t).concat(n);
        }
        insert(e) {
          mCi(e) ? this._injectedTextDecorationsTree.insert(e) : vcs(e) ? this._decorationsTree1.insert(e) : this._decorationsTree0.insert(e);
        }
        delete(e) {
          mCi(e) ? this._injectedTextDecorationsTree.delete(e) : vcs(e) ? this._decorationsTree1.delete(e) : this._decorationsTree0.delete(e);
        }
        getNodeRange(e, t) {
          const n = e.getVersionId();
          return t.cachedVersionId !== n && this._resolveNode(t, n), t.range === null && (t.range = e.getRangeAt(t.cachedAbsoluteStart, t.cachedAbsoluteEnd)), t.range;
        }
        _resolveNode(e, t) {
          mCi(e) ? this._injectedTextDecorationsTree.resolveNode(e, t) : vcs(e) ? this._decorationsTree1.resolveNode(e, t) : this._decorationsTree0.resolveNode(e, t);
        }
        acceptReplace(e, t, n, i) {
          this._decorationsTree0.acceptReplace(e, t, n, i), this._decorationsTree1.acceptReplace(e, t, n, i), this._injectedTextDecorationsTree.acceptReplace(e, t, n, i);
        }
      }, bcs = class {
        constructor(e) {
          this.color = e.color || "", this.darkColor = e.darkColor || "";
        }
      }, TKc = class extends bcs {
        constructor(e) {
          super(e), this._resolvedColor = null, this.position = typeof e.position == "number" ? e.position : ME.Center;
        }
        getColor(e) {
          return this._resolvedColor || (e.type !== "light" && this.darkColor ? this._resolvedColor = this._resolveColor(this.darkColor, e) : this._resolvedColor = this._resolveColor(this.color, e)), this._resolvedColor;
        }
        invalidateCachedColor() {
          this._resolvedColor = null;
        }
        _resolveColor(e, t) {
          if (typeof e == "string") return e;
          const n = e ? t.getColor(e.id) : null;
          return n ? n.toString() : "";
        }
      }, EKc = class {
        constructor(e) {
          this.position = e?.position ?? MU.Center, this.persistLane = e?.persistLane;
        }
      }, IKc = class extends bcs {
        constructor(e) {
          super(e), this.position = e.position, this.sectionHeaderStyle = e.sectionHeaderStyle ?? null, this.sectionHeaderText = e.sectionHeaderText ?? null;
        }
        getColor(e) {
          return this._resolvedColor || (e.type !== "light" && this.darkColor ? this._resolvedColor = this._resolveColor(this.darkColor, e) : this._resolvedColor = this._resolveColor(this.color, e)), this._resolvedColor;
        }
        invalidateCachedColor() {
          this._resolvedColor = void 0;
        }
        _resolveColor(e, t) {
          return typeof e == "string" ? Ri.fromHex(e) : t.getColor(e.id);
        }
      }, zBt = class V4a {
        static from(t) {
          return t instanceof V4a ? t : new V4a(t);
        }
        constructor(t) {
          this.content = t.content || "", this.tokens = t.tokens ?? null, this.inlineClassName = t.inlineClassName || null, this.inlineClassNameAffectsLetterSpacing = t.inlineClassNameAffectsLetterSpacing || !1, this.attachedData = t.attachedData || null, this.cursorStops = t.cursorStops || null, this.order = t.order;
        }
      }, Zd = class q4a {
        static register(t) {
          return new q4a(t);
        }
        static createDynamic(t) {
          return new q4a(t);
        }
        constructor(t) {
          this.description = t.description, this.blockClassName = t.blockClassName ? OMe(t.blockClassName) : null, this.blockDoesNotCollapse = t.blockDoesNotCollapse ?? null, this.blockIsAfterEnd = t.blockIsAfterEnd ?? null, this.blockPadding = t.blockPadding ?? null, this.stickiness = t.stickiness || G9e.AlwaysGrowsWhenTypingAtEdges, this.zIndex = t.zIndex || 0, this.className = t.className ? OMe(t.className) : null, this.shouldFillLineOnLineBreak = t.shouldFillLineOnLineBreak ?? null, this.hoverMessage = t.hoverMessage || null, this.glyphMarginHoverMessage = t.glyphMarginHoverMessage || null, this.lineNumberHoverMessage = t.lineNumberHoverMessage || null, this.isWholeLine = t.isWholeLine || !1, this.showIfCollapsed = t.showIfCollapsed || !1, this.collapseOnReplaceEdit = t.collapseOnReplaceEdit || !1, this.overviewRuler = t.overviewRuler ? new TKc(t.overviewRuler) : null, this.minimap = t.minimap ? new IKc(t.minimap) : null, this.glyphMargin = t.glyphMarginClassName ? new EKc(t.glyphMargin) : null, this.glyphMarginClassName = t.glyphMarginClassName ? OMe(t.glyphMarginClassName) : null, this.linesDecorationsClassName = t.linesDecorationsClassName ? OMe(t.linesDecorationsClassName) : null, this.lineNumberClassName = t.lineNumberClassName ? OMe(t.lineNumberClassName) : null, this.linesDecorationsTooltip = t.linesDecorationsTooltip ? B4g(t.linesDecorationsTooltip) : null, this.firstLineDecorationClassName = t.firstLineDecorationClassName ? OMe(t.firstLineDecorationClassName) : null, this.marginClassName = t.marginClassName ? OMe(t.marginClassName) : null, this.inlineClassName = t.inlineClassName ? OMe(t.inlineClassName) : null, this.inlineClassNameAffectsLetterSpacing = t.inlineClassNameAffectsLetterSpacing || !1, this.beforeContentClassName = t.beforeContentClassName ? OMe(t.beforeContentClassName) : null, this.afterContentClassName = t.afterContentClassName ? OMe(t.afterContentClassName) : null, this.after = t.after ? zBt.from(t.after) : null, this.before = t.before ? zBt.from(t.before) : null, this.hideInCommentTokens = t.hideInCommentTokens ?? !1, this.hideInStringTokens = t.hideInStringTokens ?? !1;
        }
      }, Zd.EMPTY = Zd.register({
        description: "empty"
      }), ycs = [Zd.register({
        description: "tracked-range-always-grows-when-typing-at-edges",
        stickiness: G9e.AlwaysGrowsWhenTypingAtEdges
      }), Zd.register({
        description: "tracked-range-never-grows-when-typing-at-edges",
        stickiness: G9e.NeverGrowsWhenTypingAtEdges
      }), Zd.register({
        description: "tracked-range-grows-only-when-typing-before",
        stickiness: G9e.GrowsOnlyWhenTypingBefore
      }), Zd.register({
        description: "tracked-range-grows-only-when-typing-after",
        stickiness: G9e.GrowsOnlyWhenTypingAfter
      })], xKc = class extends Ee {
        constructor(e) {
          super(), this.handleBeforeFire = e, this._actual = this._register(new be()), this.event = this._actual.event, this._affectedInjectedTextLines = null, this._deferredCnt = 0, this._shouldFireDeferred = !1, this._affectsMinimap = !1, this._affectsOverviewRuler = !1, this._affectsGlyphMargin = !1, this._affectsLineNumber = !1;
        }
        hasListeners() {
          return this._actual.hasListeners();
        }
        beginDeferredEmit() {
          this._deferredCnt++;
        }
        endDeferredEmit() {
          this._deferredCnt--, this._deferredCnt === 0 && (this._shouldFireDeferred && this.doFire(), this._affectedInjectedTextLines?.clear(), this._affectedInjectedTextLines = null);
        }
        recordLineAffectedByInjectedText(e) {
          this._affectedInjectedTextLines || (this._affectedInjectedTextLines = new Set()), this._affectedInjectedTextLines.add(e);
        }
        checkAffectedAndFire(e) {
          this._affectsMinimap ||= !!e.minimap?.position, this._affectsOverviewRuler ||= !!e.overviewRuler?.color, this._affectsGlyphMargin ||= !!e.glyphMarginClassName, this._affectsLineNumber ||= !!e.lineNumberClassName, this.tryFire();
        }
        fire() {
          this._affectsMinimap = !0, this._affectsOverviewRuler = !0, this._affectsGlyphMargin = !0, this.tryFire();
        }
        tryFire() {
          this._deferredCnt === 0 ? this.doFire() : this._shouldFireDeferred = !0;
        }
        doFire() {
          this.handleBeforeFire(this._affectedInjectedTextLines);
          const e = {
            affectsMinimap: this._affectsMinimap,
            affectsOverviewRuler: this._affectsOverviewRuler,
            affectsGlyphMargin: this._affectsGlyphMargin,
            affectsLineNumber: this._affectsLineNumber
          };
          this._shouldFireDeferred = !1, this._affectsMinimap = !1, this._affectsOverviewRuler = !1, this._affectsGlyphMargin = !1, this._actual.fire(e);
        }
      }, AKc = class extends Ee {
        constructor() {
          super(), this._fastEmitter = this._register(new be()), this.fastEvent = this._fastEmitter.event, this._slowEmitter = this._register(new be()), this.slowEvent = this._slowEmitter.event, this._deferredCnt = 0, this._deferredEvent = null;
        }
        hasListeners() {
          return this._fastEmitter.hasListeners() || this._slowEmitter.hasListeners();
        }
        beginDeferredEmit() {
          this._deferredCnt++;
        }
        endDeferredEmit(e = null) {
          if (this._deferredCnt--, this._deferredCnt === 0 && this._deferredEvent !== null) {
            this._deferredEvent.rawContentChangedEvent.resultingSelection = e;
            const t = this._deferredEvent;
            this._deferredEvent = null, this._fastEmitter.fire(t), this._slowEmitter.fire(t);
          }
        }
        fire(e) {
          if (this._deferredCnt > 0) {
            this._deferredEvent ? this._deferredEvent = this._deferredEvent.merge(e) : this._deferredEvent = e;
            return;
          }
          this._fastEmitter.fire(e), this._slowEmitter.fire(e);
        }
      }, RKc = class {
        constructor(e) {
          this.model = e;
        }
      }