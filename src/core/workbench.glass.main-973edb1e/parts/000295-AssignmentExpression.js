sB._MODEL_SYNC_LIMIT = 50 * 1024 * 1024, sB.LARGE_FILE_SIZE_THRESHOLD = 20 * 1024 * 1024, sB.LARGE_FILE_LINE_COUNT_THRESHOLD = 300 * 1e3, sB.LARGE_FILE_HEAP_OPERATION_THRESHOLD = 256 * 1024 * 1024, sB.DEFAULT_CREATION_OPTIONS = {
        isForSimpleWidget: !1,
        tabSize: wz.tabSize,
        indentSize: wz.indentSize,
        insertSpaces: wz.insertSpaces,
        detectIndentation: !1,
        defaultEOL: Jxr.LF,
        trimAutoWhitespace: wz.trimAutoWhitespace,
        largeFileOptimizations: wz.largeFileOptimizations,
        bracketPairColorizationOptions: wz.bracketPairColorizationOptions
      }, sB = Ae([F(6, N8), F(7, Dh), F(8, yA), F(9, ohe), F(10, _n), F(11, ld), F(12, sr)], sB), $Xo = class {
        constructor() {
          this._decorationsTree0 = new fAr(), this._decorationsTree1 = new fAr(), this._injectedTextDecorationsTree = new fAr();
        }
        ensureAllNodesHaveRanges(t) {
          this.getAll(t, 0, !1, !1, !1);
        }
        _ensureNodesHaveRanges(t, e) {
          for (const n of e) n.range === null && (n.range = t.getRangeAt(n.cachedAbsoluteStart, n.cachedAbsoluteEnd));
          return e;
        }
        getAllInInterval(t, e, n, i, r, s) {
          const o = t.getVersionId(),
            a = this._intervalSearch(e, n, i, r, o, s);
          return this._ensureNodesHaveRanges(t, a);
        }
        _intervalSearch(t, e, n, i, r, s) {
          const o = this._decorationsTree0.intervalSearch(t, e, n, i, r, s),
            a = this._decorationsTree1.intervalSearch(t, e, n, i, r, s),
            l = this._injectedTextDecorationsTree.intervalSearch(t, e, n, i, r, s);
          return o.concat(a).concat(l);
        }
        getInjectedTextInInterval(t, e, n, i) {
          const r = t.getVersionId(),
            s = this._injectedTextDecorationsTree.intervalSearch(e, n, i, !1, r, !1);
          return this._ensureNodesHaveRanges(t, s).filter(o => o.options.showIfCollapsed || !o.range.isEmpty());
        }
        getAllInjectedText(t, e) {
          const n = t.getVersionId(),
            i = this._injectedTextDecorationsTree.search(e, !1, n, !1);
          return this._ensureNodesHaveRanges(t, i).filter(r => r.options.showIfCollapsed || !r.range.isEmpty());
        }
        getAll(t, e, n, i, r) {
          const s = t.getVersionId(),
            o = this._search(e, n, i, s, r);
          return this._ensureNodesHaveRanges(t, o);
        }
        _search(t, e, n, i, r) {
          if (n) return this._decorationsTree1.search(t, e, i, r);
          {
            const s = this._decorationsTree0.search(t, e, i, r),
              o = this._decorationsTree1.search(t, e, i, r),
              a = this._injectedTextDecorationsTree.search(t, e, i, r);
            return s.concat(o).concat(a);
          }
        }
        collectNodesFromOwner(t) {
          const e = this._decorationsTree0.collectNodesFromOwner(t),
            n = this._decorationsTree1.collectNodesFromOwner(t),
            i = this._injectedTextDecorationsTree.collectNodesFromOwner(t);
          return e.concat(n).concat(i);
        }
        collectNodesPostOrder() {
          const t = this._decorationsTree0.collectNodesPostOrder(),
            e = this._decorationsTree1.collectNodesPostOrder(),
            n = this._injectedTextDecorationsTree.collectNodesPostOrder();
          return t.concat(e).concat(n);
        }
        insert(t) {
          PAr(t) ? this._injectedTextDecorationsTree.insert(t) : jXo(t) ? this._decorationsTree1.insert(t) : this._decorationsTree0.insert(t);
        }
        delete(t) {
          PAr(t) ? this._injectedTextDecorationsTree.delete(t) : jXo(t) ? this._decorationsTree1.delete(t) : this._decorationsTree0.delete(t);
        }
        getNodeRange(t, e) {
          const n = t.getVersionId();
          return e.cachedVersionId !== n && this._resolveNode(e, n), e.range === null && (e.range = t.getRangeAt(e.cachedAbsoluteStart, e.cachedAbsoluteEnd)), e.range;
        }
        _resolveNode(t, e) {
          PAr(t) ? this._injectedTextDecorationsTree.resolveNode(t, e) : jXo(t) ? this._decorationsTree1.resolveNode(t, e) : this._decorationsTree0.resolveNode(t, e);
        }
        acceptReplace(t, e, n, i) {
          this._decorationsTree0.acceptReplace(t, e, n, i), this._decorationsTree1.acceptReplace(t, e, n, i), this._injectedTextDecorationsTree.acceptReplace(t, e, n, i);
        }
      }, HXo = class {
        constructor(t) {
          this.color = t.color || "", this.darkColor = t.darkColor || "";
        }
      }, Sih = class extends HXo {
        constructor(t) {
          super(t), this._resolvedColor = null, this.position = typeof t.position == "number" ? t.position : aO.Center;
        }
        getColor(t) {
          return this._resolvedColor || (t.type !== "light" && this.darkColor ? this._resolvedColor = this._resolveColor(this.darkColor, t) : this._resolvedColor = this._resolveColor(this.color, t)), this._resolvedColor;
        }
        invalidateCachedColor() {
          this._resolvedColor = null;
        }
        _resolveColor(t, e) {
          if (typeof t == "string") return t;
          const n = t ? e.getColor(t.id) : null;
          return n ? n.toString() : "";
        }
      }, kih = class {
        constructor(t) {
          this.position = t?.position ?? che.Center, this.persistLane = t?.persistLane;
        }
      }, wih = class extends HXo {
        constructor(t) {
          super(t), this.position = t.position, this.sectionHeaderStyle = t.sectionHeaderStyle ?? null, this.sectionHeaderText = t.sectionHeaderText ?? null;
        }
        getColor(t) {
          return this._resolvedColor || (t.type !== "light" && this.darkColor ? this._resolvedColor = this._resolveColor(this.darkColor, t) : this._resolvedColor = this._resolveColor(this.color, t)), this._resolvedColor;
        }
        invalidateCachedColor() {
          this._resolvedColor = void 0;
        }
        _resolveColor(t, e) {
          return typeof t == "string" ? hs.fromHex(t) : e.getColor(t.id);
        }
      }, O_n = class Dgu {
        static from(e) {
          return e instanceof Dgu ? e : new Dgu(e);
        }
        constructor(e) {
          this.content = e.content || "", this.tokens = e.tokens ?? null, this.inlineClassName = e.inlineClassName || null, this.inlineClassNameAffectsLetterSpacing = e.inlineClassNameAffectsLetterSpacing || !1, this.attachedData = e.attachedData || null, this.cursorStops = e.cursorStops || null, this.order = e.order;
        }
      }, eg = class Ngu {
        static register(e) {
          return new Ngu(e);
        }
        static createDynamic(e) {
          return new Ngu(e);
        }
        constructor(e) {
          this.description = e.description, this.blockClassName = e.blockClassName ? gHe(e.blockClassName) : null, this.blockDoesNotCollapse = e.blockDoesNotCollapse ?? null, this.blockIsAfterEnd = e.blockIsAfterEnd ?? null, this.blockPadding = e.blockPadding ?? null, this.stickiness = e.stickiness || bnt.AlwaysGrowsWhenTypingAtEdges, this.zIndex = e.zIndex || 0, this.className = e.className ? gHe(e.className) : null, this.shouldFillLineOnLineBreak = e.shouldFillLineOnLineBreak ?? null, this.hoverMessage = e.hoverMessage || null, this.glyphMarginHoverMessage = e.glyphMarginHoverMessage || null, this.lineNumberHoverMessage = e.lineNumberHoverMessage || null, this.isWholeLine = e.isWholeLine || !1, this.showIfCollapsed = e.showIfCollapsed || !1, this.collapseOnReplaceEdit = e.collapseOnReplaceEdit || !1, this.overviewRuler = e.overviewRuler ? new Sih(e.overviewRuler) : null, this.minimap = e.minimap ? new wih(e.minimap) : null, this.glyphMargin = e.glyphMarginClassName ? new kih(e.glyphMargin) : null, this.glyphMarginClassName = e.glyphMarginClassName ? gHe(e.glyphMarginClassName) : null, this.linesDecorationsClassName = e.linesDecorationsClassName ? gHe(e.linesDecorationsClassName) : null, this.lineNumberClassName = e.lineNumberClassName ? gHe(e.lineNumberClassName) : null, this.linesDecorationsTooltip = e.linesDecorationsTooltip ? hXy(e.linesDecorationsTooltip) : null, this.firstLineDecorationClassName = e.firstLineDecorationClassName ? gHe(e.firstLineDecorationClassName) : null, this.marginClassName = e.marginClassName ? gHe(e.marginClassName) : null, this.inlineClassName = e.inlineClassName ? gHe(e.inlineClassName) : null, this.inlineClassNameAffectsLetterSpacing = e.inlineClassNameAffectsLetterSpacing || !1, this.beforeContentClassName = e.beforeContentClassName ? gHe(e.beforeContentClassName) : null, this.afterContentClassName = e.afterContentClassName ? gHe(e.afterContentClassName) : null, this.after = e.after ? O_n.from(e.after) : null, this.before = e.before ? O_n.from(e.before) : null, this.hideInCommentTokens = e.hideInCommentTokens ?? !1, this.hideInStringTokens = e.hideInStringTokens ?? !1;
        }
      }, eg.EMPTY = eg.register({
        description: "empty"
      }), WXo = [eg.register({
        description: "tracked-range-always-grows-when-typing-at-edges",
        stickiness: bnt.AlwaysGrowsWhenTypingAtEdges
      }), eg.register({
        description: "tracked-range-never-grows-when-typing-at-edges",
        stickiness: bnt.NeverGrowsWhenTypingAtEdges
      }), eg.register({
        description: "tracked-range-grows-only-when-typing-before",
        stickiness: bnt.GrowsOnlyWhenTypingBefore
      }), eg.register({
        description: "tracked-range-grows-only-when-typing-after",
        stickiness: bnt.GrowsOnlyWhenTypingAfter
      })], Cih = class extends at {
        constructor(t) {
          super(), this.handleBeforeFire = t, this._actual = this._register(new Ze()), this.event = this._actual.event, this._affectedInjectedTextLines = null, this._deferredCnt = 0, this._shouldFireDeferred = !1, this._affectsMinimap = !1, this._affectsOverviewRuler = !1, this._affectsGlyphMargin = !1, this._affectsLineNumber = !1;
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
        recordLineAffectedByInjectedText(t) {
          this._affectedInjectedTextLines || (this._affectedInjectedTextLines = new Set()), this._affectedInjectedTextLines.add(t);
        }
        checkAffectedAndFire(t) {
          this._affectsMinimap ||= !!t.minimap?.position, this._affectsOverviewRuler ||= !!t.overviewRuler?.color, this._affectsGlyphMargin ||= !!t.glyphMarginClassName, this._affectsLineNumber ||= !!t.lineNumberClassName, this.tryFire();
        }
        fire() {
          this._affectsMinimap = !0, this._affectsOverviewRuler = !0, this._affectsGlyphMargin = !0, this.tryFire();
        }
        tryFire() {
          this._deferredCnt === 0 ? this.doFire() : this._shouldFireDeferred = !0;
        }
        doFire() {
          this.handleBeforeFire(this._affectedInjectedTextLines);
          const t = {
            affectsMinimap: this._affectsMinimap,
            affectsOverviewRuler: this._affectsOverviewRuler,
            affectsGlyphMargin: this._affectsGlyphMargin,
            affectsLineNumber: this._affectsLineNumber
          };
          this._shouldFireDeferred = !1, this._affectsMinimap = !1, this._affectsOverviewRuler = !1, this._affectsGlyphMargin = !1, this._actual.fire(t);
        }
      }, Tih = class extends at {
        constructor() {
          super(), this._fastEmitter = this._register(new Ze()), this.fastEvent = this._fastEmitter.event, this._slowEmitter = this._register(new Ze()), this.slowEvent = this._slowEmitter.event, this._deferredCnt = 0, this._deferredEvent = null;
        }
        hasListeners() {
          return this._fastEmitter.hasListeners() || this._slowEmitter.hasListeners();
        }
        beginDeferredEmit() {
          this._deferredCnt++;
        }
        endDeferredEmit(t = null) {
          if (this._deferredCnt--, this._deferredCnt === 0 && this._deferredEvent !== null) {
            this._deferredEvent.rawContentChangedEvent.resultingSelection = t;
            const e = this._deferredEvent;
            this._deferredEvent = null, this._fastEmitter.fire(e), this._slowEmitter.fire(e);
          }
        }
        fire(t) {
          if (this._deferredCnt > 0) {
            this._deferredEvent ? this._deferredEvent = this._deferredEvent.merge(t) : this._deferredEvent = t;
            return;
          }
          this._fastEmitter.fire(t), this._slowEmitter.fire(t);
        }
      }, Eih = class {
        constructor(t) {
          this.model = t;
        }
      }