var l5u,
  hXs,
  CHi,
  u5u,
  d5u,
  foe,
  pXs = W({
    "inlayHintsController.js"() {
      "use strict";

      I(), Jt(), br(), gn(), Lr(), ii(), we(), lc(), Ir(), Qt(), i5t(), jft(), d1(), hR(), rr(), Vp(), Ab(), Av(), Tve(), Ih(), jl(), pkn(), zhs(), c5u(), wi(), Mn(), nt(), tr(), oc(), us(), l5u = class RUa {
        constructor() {
          this._entries = new ug(50);
        }
        get(t) {
          const n = RUa._key(t);
          return this._entries.get(n);
        }
        set(t, n) {
          const i = RUa._key(t);
          this._entries.set(i, n);
        }
        static _key(t) {
          return `${t.uri.toString()}/${t.getVersionId()}`;
        }
      }, hXs = vn("IInlayHintsCache"), un(hXs, l5u, 1), CHi = class {
        constructor(e, t) {
          this.item = e, this.index = t;
        }
        get part() {
          const e = this.item.hint.label;
          return typeof e == "string" ? {
            label: e
          } : e[this.index];
        }
      }, u5u = class {
        constructor(e, t) {
          this.part = e, this.hasTriggerModifier = t;
        }
      }, d5u = class {
        constructor() {
          this._store = new on(), this._tokenSource = new So();
        }
        dispose() {
          this._store.dispose(), this._tokenSource.dispose(!0);
        }
        cancel() {
          this._tokenSource.cancel();
        }
        reset() {
          this._tokenSource.dispose(!0), this._tokenSource = new So();
          const e = new We();
          return this._store.value = e, {
            store: e,
            token: this._tokenSource.token
          };
        }
      }, foe = class {
        constructor(e, t, n, i, r, s, o) {
          this._editor = e, this._languageFeaturesService = t, this._inlayHintsCache = i, this._commandService = r, this._notificationService = s, this._instaService = o, this._disposables = new We(), this._sessionDisposables = new We(), this._decorationsMetadata = new Map(), this._ruleFactory = new nls(this._editor), this._activeRenderMode = 0, this._debounceInfo = n.for(t.inlayHintsProvider, "InlayHint", {
            min: 25
          }), this._disposables.add(t.inlayHintsProvider.onDidChange(() => this._update())), this._disposables.add(e.onDidChangeModel(() => this._update())), this._disposables.add(e.onDidChangeModelLanguage(() => this._update())), this._disposables.add(e.onDidChangeConfiguration(a => {
            a.hasChanged(146) && this._update();
          })), this._update();
        }
        static get(e) {
          return e.getContribution(foe.ID) ?? void 0;
        }
        dispose() {
          this._sessionDisposables.dispose(), this._removeAllDecorations(), this._disposables.dispose();
        }
        _update() {
          this._sessionDisposables.clear(), this._removeAllDecorations();
          const e = this._editor.getOption(146);
          if (e.enabled === "off") return;
          const t = this._editor.getModel();
          if (!t || !this._languageFeaturesService.inlayHintsProvider.has(t)) return;
          if (e.enabled === "on") this._activeRenderMode = 0;else {
            let a, c;
            e.enabled === "onUnlessPressed" ? (a = 0, c = 1) : (a = 1, c = 0), this._activeRenderMode = a, this._sessionDisposables.add(UCe.getInstance().event(l => {
              if (!this._editor.hasModel()) return;
              const u = l.altKey && l.ctrlKey && !(l.shiftKey || l.metaKey) ? c : a;
              if (u !== this._activeRenderMode) {
                this._activeRenderMode = u;
                const h = this._editor.getModel(),
                  p = this._copyInlayHintsWithCurrentAnchor(h);
                this._updateHintsDecorators([h.getFullModelRange()], p), s.schedule(0);
              }
            }));
          }
          const n = this._inlayHintsCache.get(t);
          n && this._updateHintsDecorators([t.getFullModelRange()], n), this._sessionDisposables.add(en(() => {
            t.isDisposed() || this._cacheHintsForFastRestore(t);
          }));
          const i = new Set(),
            r = this._sessionDisposables.add(new d5u());
          this._sessionDisposables.add(t.onWillDispose(() => r.cancel()));
          const s = new sc(async () => {
            const a = Date.now(),
              {
                store: c,
                token: l
              } = r.reset();
            try {
              const u = await qhs.create(this._languageFeaturesService.inlayHintsProvider, t, this._getHintsRanges(), l);
              if (s.delay = this._debounceInfo.update(t, Date.now() - a), l.isCancellationRequested) {
                u.dispose();
                return;
              }
              for (const h of u.provider) typeof h.onDidChangeInlayHints == "function" && !i.has(h) && (i.add(h), this._sessionDisposables.add(h.onDidChangeInlayHints(() => {
                s.isScheduled() || s.schedule();
              })));
              c.add(u), this._updateHintsDecorators(u.ranges, u.items), this._cacheHintsForFastRestore(t);
            } catch (u) {
              Vr(u);
            }
          }, this._debounceInfo.get(t));
          this._sessionDisposables.add(s), s.schedule(0), this._sessionDisposables.add(this._editor.onDidScrollChange(a => {
            (a.scrollTopChanged || !s.isScheduled()) && s.schedule();
          }));
          const o = this._sessionDisposables.add(new on());
          this._sessionDisposables.add(this._editor.onDidChangeModelContent(a => {
            r.cancel();
            const c = Math.max(s.delay, 800);
            this._cursorInfo = {
              position: this._editor.getPosition(),
              notEarlierThan: Date.now() + c
            }, o.value = nl(() => s.schedule(0), c), s.schedule();
          })), this._sessionDisposables.add(this._editor.onDidChangeConfiguration(a => {
            a.hasChanged(146) && s.schedule();
          })), this._sessionDisposables.add(this._installDblClickGesture(() => s.schedule(0))), this._sessionDisposables.add(this._installLinkGesture()), this._sessionDisposables.add(this._installContextMenu());
        }
        _installLinkGesture() {
          const e = new We(),
            t = e.add(new o9t(this._editor)),
            n = new We();
          return e.add(n), e.add(t.onMouseMoveOrRelevantKeyDown(i => {
            const [r] = i,
              s = this._getInlayHintLabelPart(r),
              o = this._editor.getModel();
            if (!s || !o) {
              n.clear();
              return;
            }
            const a = new So();
            n.add(en(() => a.dispose(!0))), s.item.resolve(a.token), this._activeInlayHintPart = s.part.command || s.part.location ? new u5u(s, r.hasTriggerModifier) : void 0;
            const c = o.validatePosition(s.item.hint.position).lineNumber,
              l = new _t(c, 1, c, o.getLineMaxColumn(c)),
              u = this._getInlineHintsForRange(l);
            this._updateHintsDecorators([l], u), n.add(en(() => {
              this._activeInlayHintPart = void 0, this._updateHintsDecorators([l], u);
            }));
          })), e.add(t.onCancel(() => n.clear())), e.add(t.onExecute(async i => {
            const r = this._getInlayHintLabelPart(i);
            if (r) {
              const s = r.part;
              s.location ? this._instaService.invokeFunction(s5u, i, this._editor, s.location) : qwi.is(s.command) && (await this._invokeCommand(s.command, r.item));
            }
          })), e;
        }
        _getInlineHintsForRange(e) {
          const t = new Set();
          for (const n of this._decorationsMetadata.values()) e.containsRange(n.item.anchor.range) && t.add(n.item);
          return Array.from(t);
        }
        _installDblClickGesture(e) {
          return this._editor.onMouseUp(async t => {
            if (t.event.detail !== 2) return;
            const n = this._getInlayHintLabelPart(t);
            if (n && (t.event.preventDefault(), await n.item.resolve(ur.None), iy(n.item.hint.textEdits))) {
              const i = n.item.hint.textEdits.map(r => Iv.replace(_t.lift(r.range), r.text));
              this._editor.executeEdits("inlayHint.default", i), e();
            }
          });
        }
        _installContextMenu() {
          return this._editor.onContextMenu(async e => {
            if (!cu(e.event.target)) return;
            const t = this._getInlayHintLabelPart(e);
            t && (await this._instaService.invokeFunction(X8v, this._editor, e.event.target, t));
          });
        }
        _getInlayHintLabelPart(e) {
          if (e.target.type !== 6) return;
          const t = e.target.detail.injectedText?.options;
          if (t instanceof zBt && t?.attachedData instanceof CHi) return t.attachedData;
        }
        async _invokeCommand(e, t) {
          try {
            await this._commandService.executeCommand(e.id, ...(e.arguments ?? []));
          } catch (n) {
            this._notificationService.notify({
              severity: _i.Error,
              source: t.provider.displayName,
              message: n
            });
          }
        }
        _cacheHintsForFastRestore(e) {
          const t = this._copyInlayHintsWithCurrentAnchor(e);
          this._inlayHintsCache.set(e, t);
        }
        _copyInlayHintsWithCurrentAnchor(e) {
          const t = new Map();
          for (const [n, i] of this._decorationsMetadata) {
            if (t.has(i.item)) continue;
            const r = e.getDecorationRange(n);
            if (r) {
              const s = new jhs(r, i.item.anchor.direction),
                o = i.item.with({
                  anchor: s
                });
              t.set(i.item, o);
            }
          }
          return Array.from(t.values());
        }
        _getHintsRanges() {
          const t = this._editor.getModel(),
            n = this._editor.getVisibleRangesPlusViewportAboveBelow(),
            i = [];
          for (const r of n.sort(_t.compareRangesUsingStarts)) {
            const s = t.validateRange(new _t(r.startLineNumber - 30, r.startColumn, r.endLineNumber + 30, r.endColumn));
            i.length === 0 || !_t.areIntersectingOrTouching(i[i.length - 1], s) ? i.push(s) : i[i.length - 1] = _t.plusRange(i[i.length - 1], s);
          }
          return i;
        }
        _updateHintsDecorators(e, t) {
          const n = new Map();
          if (this._cursorInfo && this._cursorInfo.notEarlierThan > Date.now() && e.some(v => v.containsPosition(this._cursorInfo.position))) {
            const {
              position: v
            } = this._cursorInfo;
            this._cursorInfo = void 0;
            const b = new Map();
            for (const x of this._editor.getLineDecorations(v.lineNumber) ?? []) {
              const A = this._decorationsMetadata.get(x.id);
              if (x.range.startColumn > v.column) continue;
              const M = A?.decoration.options[A.item.anchor.direction];
              if (M && M.attachedData !== foe._whitespaceData) {
                const D = b.get(A.item) ?? 0;
                b.set(A.item, D + M.content.length);
              }
            }
            const y = t.filter(x => x.anchor.range.startLineNumber === v.lineNumber && x.anchor.range.endColumn <= v.column),
              w = Array.from(b.values());
            let E;
            for (;;) {
              const x = y.shift(),
                A = w.shift();
              if (!A && !x) break;
              if (x) n.set(x, A ?? 0), E = x;else if (E && A) {
                let M = n.get(E);
                M += A, M += w.reduce((D, L) => D + L, 0), w.length = 0;
                break;
              }
            }
          }
          const i = [],
            r = (v, b, y, w, E) => {
              const x = {
                content: y,
                inlineClassNameAffectsLetterSpacing: !0,
                inlineClassName: b.className,
                cursorStops: w,
                attachedData: E
              };
              i.push({
                item: v,
                classNameRef: b,
                decoration: {
                  range: v.anchor.range,
                  options: {
                    description: "InlayHint",
                    showIfCollapsed: v.anchor.range.isEmpty(),
                    collapseOnReplaceEdit: !v.anchor.range.isEmpty(),
                    stickiness: 0,
                    [v.anchor.direction]: this._activeRenderMode === 0 ? x : void 0
                  }
                }
              });
            },
            s = (v, b) => {
              const y = this._ruleFactory.createClassNameRef({
                width: `${o / 3 | 0}px`,
                display: "inline-block"
              });
              r(v, y, "\u200A", b ? jW.Right : jW.None, foe._whitespaceData);
            },
            {
              fontSize: o,
              fontFamily: a,
              padding: c,
              isUniform: l
            } = this._getLayoutInfo(),
            u = this._editor.getOption(146).maximumLength,
            h = "--code-editorInlayHintsFontFamily";
          this._editor.getContainerDomNode().style.setProperty(h, a);
          let p = {
            line: 0,
            totalLen: 0
          };
          for (let v = 0; v < t.length; v++) {
            const b = t[v];
            if (p.line !== b.anchor.range.startLineNumber && (p = {
              line: b.anchor.range.startLineNumber,
              totalLen: 0
            }), u && p.totalLen > u) continue;
            b.hint.paddingLeft && s(b, !1);
            const y = typeof b.hint.label == "string" ? [{
                label: b.hint.label
              }] : b.hint.label,
              w = n.get(b);
            let E = 0;
            for (let x = 0; x < y.length; x++) {
              const A = y[x],
                M = x === 0,
                D = x === y.length - 1,
                L = {
                  fontSize: `${o}px`,
                  fontFamily: `var(${h}), ${_A.fontFamily}`,
                  verticalAlign: l ? "baseline" : "middle",
                  unicodeBidi: "isolate"
                };
              iy(b.hint.textEdits) && (L.cursor = "default"), this._fillInColors(L, b.hint), (A.command || A.location) && this._activeInlayHintPart?.part.item === b && this._activeInlayHintPart.part.index === x && (L.textDecoration = "underline", this._activeInlayHintPart.hasTriggerModifier && (L.color = jS(YWc), L.cursor = "pointer"));
              let O = A.label;
              p.totalLen += O.length;
              let F = !1;
              const H = u !== 0 ? p.totalLen - u : 0;
              if (H > 0 && (O = O.slice(0, -H) + "\u2026", F = !0), E += O.length, w !== void 0) {
                const B = E - w;
                B >= 0 && (E -= B, O = O.slice(0, -(1 + B)) + "\u2026", F = !0);
              }
              if (c && (M && (D || F) ? (L.padding = `1px ${Math.max(1, o / 4) | 0}px`, L.borderRadius = `${o / 4 | 0}px`) : M ? (L.padding = `1px 0 1px ${Math.max(1, o / 4) | 0}px`, L.borderRadius = `${o / 4 | 0}px 0 0 ${o / 4 | 0}px`) : D || F ? (L.padding = `1px ${Math.max(1, o / 4) | 0}px 1px 0`, L.borderRadius = `0 ${o / 4 | 0}px ${o / 4 | 0}px 0`) : L.padding = "1px 0 1px 0"), r(b, this._ruleFactory.createClassNameRef(L), Z8v(O), D && !b.hint.paddingRight ? jW.Right : jW.None, new CHi(b, x)), F) break;
            }
            if (w !== void 0 && E < w) {
              const x = w - E;
              r(b, this._ruleFactory.createClassNameRef({}), "\u200A".repeat(x), jW.None);
            }
            if (b.hint.paddingRight && s(b, !0), i.length > foe._MAX_DECORATORS) break;
          }
          const g = [];
          for (const [v, b] of this._decorationsMetadata) {
            const y = this._editor.getModel()?.getDecorationRange(v);
            y && e.some(w => w.containsRange(y)) && (g.push(v), b.classNameRef.dispose(), this._decorationsMetadata.delete(v));
          }
          const f = BMe.capture(this._editor);
          this._editor.changeDecorations(v => {
            const b = v.deltaDecorations(g, i.map(y => y.decoration));
            for (let y = 0; y < b.length; y++) {
              const w = i[y];
              this._decorationsMetadata.set(b[y], w);
            }
          }), f.restore(this._editor);
        }
        _fillInColors(e, t) {
          t.kind === Kwi.Parameter ? (e.backgroundColor = jS(sGc), e.color = jS(rGc)) : t.kind === Kwi.Type ? (e.backgroundColor = jS(iGc), e.color = jS(nGc)) : (e.backgroundColor = jS(Yki), e.color = jS(Kki));
        }
        _getLayoutInfo() {
          const e = this._editor.getOption(146),
            t = e.padding,
            n = this._editor.getOption(54),
            i = this._editor.getOption(51);
          let r = e.fontSize;
          (!r || r < 5 || r > n) && (r = n);
          const s = e.fontFamily || i;
          return {
            fontSize: r,
            fontFamily: s,
            padding: t,
            isUniform: !t && s === i && r === n
          };
        }
        _removeAllDecorations() {
          this._editor.removeDecorations(Array.from(this._decorationsMetadata.keys()));
          for (const e of this._decorationsMetadata.values()) e.classNameRef.dispose();
          this._decorationsMetadata.clear();
        }
        getInlayHintsForLine(e) {
          if (!this._editor.hasModel()) return [];
          const t = new Set(),
            n = [];
          for (const i of this._editor.getLineDecorations(e)) {
            const r = this._decorationsMetadata.get(i.id);
            r && !t.has(r.item.hint) && (t.add(r.item.hint), n.push(r.item));
          }
          return n;
        }
      }, foe.ID = "editor.contrib.InlayHints", foe._MAX_DECORATORS = 1500, foe._whitespaceData = {}, foe = re([C(1, sl), C(2, Cee), C(3, hXs), C(4, Wn), C(5, pi), C(6, wt)], foe), xi.registerCommand("_executeInlayHintProvider", async (e, ...t) => {
        const [n, i] = t;
        Pm(Ae.isUri(n)), Pm(_t.isIRange(i));
        const {
            inlayHintsProvider: r
          } = e.get(sl),
          s = await e.get(wc).createModelReference(n);
        try {
          const o = await qhs.create(r, s.object.textEditorModel, [_t.lift(i)], ur.None),
            a = o.items.map(c => c.hint);
          return setTimeout(() => o.dispose(), 0), a;
        } finally {
          s.dispose();
        }
      });
    }
  }),
  mXs,
  yLn,
  h5u = W({
    "inlayHintsHover.js"() {
      "use strict";

      I(), gn(), kg(), ya(), Av(), Eve(), El(), jl(), pil(), ckn(), pXs(), Sn(), lo(), Ih(), ut(), qn(), zhs(), br(), ao(), yu(), wi(), mXs = class extends Q5t {
        constructor(e, t, n, i) {
          super(10, t, e.item.anchor.range, n, i, !0), this.part = e;
        }
      }, yLn = class extends i9t {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(e, t, n, s, a, i, r, c), this._resolverService = o, this.hoverOrdinal = 6;
        }
        suggestHoverAnchor(e) {
          if (!foe.get(this._editor) || e.target.type !== 6) return null;
          const n = e.target.detail.injectedText?.options;
          return n instanceof zBt && n.attachedData instanceof CHi ? new mXs(n.attachedData, this, e.event.posx, e.event.posy) : null;
        }
        computeSync() {
          return [];
        }
        computeAsync(e, t, n, i) {
          return e instanceof mXs ? new NW(async r => {
            const {
              part: s
            } = e;
            if (await s.item.resolve(i), i.isCancellationRequested) return;
            let o;
            typeof s.item.hint.tooltip == "string" ? o = new Lc().appendText(s.item.hint.tooltip) : s.item.hint.tooltip && (o = s.item.hint.tooltip), o && r.emitOne(new Fue(this, e.range, [o], !1, 0)), iy(s.item.hint.textEdits) && r.emitOne(new Fue(this, e.range, [new Lc().appendText(k(1306, null))], !1, 10001));
            let a;
            if (typeof s.part.tooltip == "string" ? a = new Lc().appendText(s.part.tooltip) : s.part.tooltip && (a = s.part.tooltip), a && r.emitOne(new Fue(this, e.range, [a], !1, 1)), s.part.location || s.part.command) {
              let l;
              const u = this._editor.getOption(79) === "altKey",
                h = k(u ? Di ? 1307 : 1308 : Di ? 1309 : 1310, null);
              s.part.location && s.part.command ? l = new Lc().appendText(k(1311, null, h)) : s.part.location ? l = new Lc().appendText(k(1312, null, h)) : s.part.command && (l = new Lc(`[${k(1313, null)}](${Oil(s.part.command)} "${s.part.command.title}") (${h})`, {
                isTrusted: !0
              })), l && r.emitOne(new Fue(this, e.range, [l], !1, 1e4));
            }
            const c = await this._resolveInlayHintLabelPartHover(s, i);
            for await (const l of c) r.emitOne(l);
          }) : NW.EMPTY;
        }
        async _resolveInlayHintLabelPartHover(e, t) {
          if (!e.part.location) return NW.EMPTY;
          const {
              uri: n,
              range: i
            } = e.part.location,
            r = await this._resolverService.createModelReference(n);
          try {
            const s = r.object.textEditorModel;
            return this._languageFeaturesService.hoverProvider.has(s) ? Nhs(this._languageFeaturesService.hoverProvider, s, new Yn(i.startLineNumber, i.startColumn), t).filter(o => !T5t(o.hover.contents)).map(o => new Fue(this, e.item.anchor.range, o.hover.contents, !1, 2 + o.ordinal)) : NW.EMPTY;
          } finally {
            r.dispose();
          }
        }
      }, yLn = re([C(1, gc), C(2, zs), C(3, Yr), C(4, _a), C(5, qt), C(6, wc), C(7, sl), C(8, Wn)], yLn);
    }
  }),
  SLn,
  p5u,
  xWt,
  Q8v = W({
    "contentHoverRendered.js"() {
      "use strict";

      I(), Eve(), we(), uil(), ao(), Av(), ya(), rr(), Jt(), ckn(), Lil(), ut(), h5u(), ii(), yu(), HT(), SLn = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super();
          const o = t.hoverParts;
          this._renderedHoverParts = this._register(new xWt(e, n, o, i, r, s));
          const a = t.options,
            c = a.anchor,
            {
              showAtPosition: l,
              showAtSecondaryPosition: u
            } = SLn.computeHoverPositions(e, c.range, o);
          this.shouldAppearBeforeContent = o.some(h => h.isBeforeContent), this.showAtPosition = l, this.showAtSecondaryPosition = u, this.initialMousePosX = c.initialMousePosX, this.initialMousePosY = c.initialMousePosY, this.shouldFocus = a.shouldFocus, this.source = a.source;
        }
        get domNode() {
          return this._renderedHoverParts.domNode;
        }
        get domNodeHasChildren() {
          return this._renderedHoverParts.domNodeHasChildren;
        }
        get focusedHoverPartIndex() {
          return this._renderedHoverParts.focusedHoverPartIndex;
        }
        get hoverPartsCount() {
          return this._renderedHoverParts.hoverPartsCount;
        }
        focusHoverPartWithIndex(e) {
          this._renderedHoverParts.focusHoverPartWithIndex(e);
        }
        getAccessibleWidgetContent() {
          return this._renderedHoverParts.getAccessibleContent();
        }
        getAccessibleWidgetContentAtIndex(e) {
          return this._renderedHoverParts.getAccessibleHoverContentAtIndex(e);
        }
        async updateHoverVerbosityLevel(e, t, n) {
          this._renderedHoverParts.updateHoverVerbosityLevel(e, t, n);
        }
        doesHoverAtIndexSupportVerbosityAction(e, t) {
          return this._renderedHoverParts.doesHoverAtIndexSupportVerbosityAction(e, t);
        }
        isColorPickerVisible() {
          return this._renderedHoverParts.isColorPickerVisible();
        }
        static computeHoverPositions(e, t, n) {
          let i = 1;
          if (e.hasModel()) {
            const l = e._getViewModel(),
              u = l.coordinatesConverter,
              h = u.convertModelRangeToViewRange(t),
              p = l.getLineMinColumn(h.startLineNumber),
              g = new Yn(h.startLineNumber, p);
            i = u.convertViewPositionToModelPosition(g).column;
          }
          const r = t.startLineNumber;
          let s = t.startColumn,
            o;
          for (const l of n) {
            const u = l.range,
              h = u.startLineNumber === r,
              p = u.endLineNumber === r;
            if (h && p) {
              const f = u.startColumn,
                v = Math.min(s, f);
              s = Math.max(v, i);
            }
            l.forceShowAtRange && (o = u);
          }
          let a, c;
          if (o) {
            const l = o.getStartPosition();
            a = l, c = l;
          } else a = t.getStartPosition(), c = new Yn(r, s);
          return {
            showAtPosition: a,
            showAtSecondaryPosition: c
          };
        }
      }, SLn = re([C(4, Yr), C(5, _a)], SLn), p5u = class {
        constructor(e, t) {
          this._statusBar = t, e.appendChild(this._statusBar.hoverElement);
        }
        get hoverElement() {
          return this._statusBar.hoverElement;
        }
        get actions() {
          return this._statusBar.actions;
        }
        dispose() {
          this._statusBar.dispose();
        }
      }, xWt = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._renderedParts = [], this._focusedHoverPartIndex = -1, this._context = i, this._fragment = document.createDocumentFragment(), this._register(this._renderParts(t, n, i, r, s)), this._register(this._registerListenersOnRenderedParts()), this._register(this._createEditorDecorations(e, n)), this._updateMarkdownAndColorParticipantInfo(t);
        }
        _createEditorDecorations(e, t) {
          if (t.length === 0) return Ee.None;
          let n = t[0].range;
          for (const r of t) {
            const s = r.range;
            n = _t.plusRange(n, s);
          }
          const i = e.createDecorationsCollection();
          return i.set([{
            range: n,
            options: xWt._DECORATION_OPTIONS
          }]), en(() => {
            i.clear();
          });
        }
        _renderParts(e, t, n, i, r) {
          const s = new akn(i, r),
            o = {
              fragment: this._fragment,
              statusBar: s,
              ...n
            },
            a = new We();
          a.add(s);
          for (const l of e) {
            const u = this._renderHoverPartsForParticipant(t, l, o);
            a.add(u);
            for (const h of u.renderedHoverParts) this._renderedParts.push({
              type: "hoverPart",
              participant: l,
              hoverPart: h.hoverPart,
              hoverElement: h.hoverElement
            });
          }
          const c = this._renderStatusBar(this._fragment, s);
          return c && (a.add(c), this._renderedParts.push({
            type: "statusBar",
            hoverElement: c.hoverElement,
            actions: c.actions
          })), a;
        }
        _renderHoverPartsForParticipant(e, t, n) {
          const i = e.filter(s => s.owner === t);
          return i.length > 0 ? t.renderHoverParts(n, i) : new AXe([]);
        }
        _renderStatusBar(e, t) {
          if (t.hasContent) return new p5u(e, t);
        }
        _registerListenersOnRenderedParts() {
          const e = new We();
          return this._renderedParts.forEach((t, n) => {
            const i = t.hoverElement;
            i.tabIndex = 0, e.add(Yt(i, On.FOCUS_IN, r => {
              r.stopPropagation(), this._focusedHoverPartIndex = n;
            })), e.add(Yt(i, On.FOCUS_OUT, r => {
              r.stopPropagation(), this._focusedHoverPartIndex = -1;
            }));
          }), e;
        }
        _updateMarkdownAndColorParticipantInfo(e) {
          const t = e.find(n => n instanceof i9t && !(n instanceof yLn));
          t && (this._markdownHoverParticipant = t), this._colorHoverParticipant = e.find(n => n instanceof dkn);
        }
        focusHoverPartWithIndex(e) {
          e < 0 || e >= this._renderedParts.length || this._renderedParts[e].hoverElement.focus();
        }
        getAccessibleContent() {
          const e = [];
          for (let t = 0; t < this._renderedParts.length; t++) e.push(this.getAccessibleHoverContentAtIndex(t));
          return e.join(`

`);
        }
        getAccessibleHoverContentAtIndex(e) {
          const t = this._renderedParts[e];
          if (!t) return "";
          if (t.type === "statusBar") {
            const n = [k(1241, null)];
            for (const i of t.actions) {
              const r = i.actionKeybindingLabel;
              r ? n.push(k(1242, null, i.actionLabel, r)) : n.push(k(1243, null, i.actionLabel));
            }
            return n.join(`
`);
          }
          return t.participant.getAccessibleContent(t.hoverPart);
        }
        async updateHoverVerbosityLevel(e, t, n) {
          if (!this._markdownHoverParticipant) return;
          let i;
          t >= 0 ? i = {
            start: t,
            endExclusive: t + 1
          } : i = this._findRangeOfMarkdownHoverParts(this._markdownHoverParticipant);
          for (let r = i.start; r < i.endExclusive; r++) {
            const s = this._normalizedIndexToMarkdownHoverIndexRange(this._markdownHoverParticipant, r);
            if (s === void 0) continue;
            const o = await this._markdownHoverParticipant.updateMarkdownHoverVerbosityLevel(e, s);
            o && (this._renderedParts[r] = {
              type: "hoverPart",
              participant: this._markdownHoverParticipant,
              hoverPart: o.hoverPart,
              hoverElement: o.hoverElement
            });
          }
          n && (t >= 0 ? this.focusHoverPartWithIndex(t) : this._context.focus()), this._context.onContentsChanged();
        }
        doesHoverAtIndexSupportVerbosityAction(e, t) {
          if (!this._markdownHoverParticipant) return !1;
          const n = this._normalizedIndexToMarkdownHoverIndexRange(this._markdownHoverParticipant, e);
          return n === void 0 ? !1 : this._markdownHoverParticipant.doesMarkdownHoverAtIndexSupportVerbosityAction(n, t);
        }
        isColorPickerVisible() {
          return this._colorHoverParticipant?.isColorPickerVisible() ?? !1;
        }
        _normalizedIndexToMarkdownHoverIndexRange(e, t) {
          const n = this._renderedParts[t];
          if (!n || n.type !== "hoverPart" || !(n.participant === e)) return;
          const r = this._renderedParts.findIndex(s => s.type === "hoverPart" && s.participant === e);
          if (r === -1) throw new ld();
          return t - r;
        }
        _findRangeOfMarkdownHoverParts(e) {
          const t = r => r.type === "hoverPart" && r.participant === e,
            n = this._renderedParts.findIndex(t),
            i = pFt(this._renderedParts, t);
          return {
            start: n,
            endExclusive: i + 1
          };
        }
        get domNode() {
          return this._fragment;
        }
        get domNodeHasChildren() {
          return this._fragment.hasChildNodes();
        }
        get focusedHoverPartIndex() {
          return this._focusedHoverPartIndex;
        }
        get hoverPartsCount() {
          return this._renderedParts.length;
        }
      }, xWt._DECORATION_OPTIONS = Zd.register({
        description: "content-hover-highlight",
        className: "hoverHighlight"
      }), xWt = re([C(4, Yr), C(5, _a)], xWt);
    }
  }),
  THi,
  J8v = W({
    "contentHoverWidgetWrapper.js"() {
      "use strict";

      I(), Jt(), Hr(), we(), Vp(), iil(), Eve(), nt(), ao(), kKg(), wKg(), CKg(), Ct(), Q8v(), H1i(), yu(), THi = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editor = e, this._instantiationService = t, this._keybindingService = n, this._hoverService = i, this._currentResult = null, this._renderedContentHover = this._register(new on()), this._onContentsChanged = this._register(new be()), this.onContentsChanged = this._onContentsChanged.event, this._contentHoverWidget = this._register(this._instantiationService.createInstance(WY, this._editor)), this._participants = this._initializeHoverParticipants(), this._hoverOperation = this._register(new Mhs(this._editor, new cil(this._editor, this._participants))), this._registerListeners();
        }
        _initializeHoverParticipants() {
          const e = [];
          for (const t of RXe.getAll()) {
            const n = this._instantiationService.createInstance(t, this._editor);
            e.push(n);
          }
          return e.sort((t, n) => t.hoverOrdinal - n.hoverOrdinal), this._register(this._contentHoverWidget.onDidResize(() => {
            this._participants.forEach(t => t.handleResize?.());
          })), this._register(this._contentHoverWidget.onDidScroll(t => {
            this._participants.forEach(n => n.handleScroll?.(t));
          })), e;
        }
        _registerListeners() {
          this._register(this._hoverOperation.onResult(t => {
            const n = t.hasLoadingMessage ? this._addLoadingMessage(t) : t.value;
            this._withResult(new Phs(n, t.isComplete, t.options));
          }));
          const e = this._contentHoverWidget.getDomNode();
          this._register(Xp(e, "keydown", t => {
            t.equals(ve.Escape) && this.hide();
          })), this._register(Xp(e, "mouseleave", t => {
            this._onMouseLeave(t);
          })), this._register(qy.onDidChange(() => {
            this._contentHoverWidget.position && this._currentResult && this._setCurrentResult(this._currentResult);
          }));
        }
        _startShowingOrUpdateHover(e, t, n, i, r) {
          if (!(this._contentHoverWidget.position && this._currentResult)) return e ? (this._startHoverOperationIfNecessary(e, t, n, i, !1), !0) : !1;
          const o = this._editor.getOption(62).sticky,
            a = r && this._contentHoverWidget.isMouseGettingCloser(r.event.posx, r.event.posy);
          return o && a ? (e && this._startHoverOperationIfNecessary(e, t, n, i, !0), !0) : e ? this._currentResult && this._currentResult.options.anchor.equals(e) ? !0 : this._currentResult && e.canAdoptVisibleHover(this._currentResult.options.anchor, this._contentHoverWidget.position) ? (this._currentResult && this._setCurrentResult(this._currentResult.filter(e)), this._startHoverOperationIfNecessary(e, t, n, i, !1), !0) : (this._setCurrentResult(null), this._startHoverOperationIfNecessary(e, t, n, i, !1), !0) : (this._setCurrentResult(null), !1);
        }
        _startHoverOperationIfNecessary(e, t, n, i, r) {
          if (this._hoverOperation.options && this._hoverOperation.options.anchor.equals(e)) return;
          this._hoverOperation.cancel();
          const o = {
            anchor: e,
            source: n,
            shouldFocus: i,
            insistOnKeepingHoverVisible: r
          };
          this._hoverOperation.start(t, o);
        }
        _setCurrentResult(e) {
          let t = e;
          if (this._currentResult === t) return;
          t && t.hoverParts.length === 0 && (t = null), this._currentResult = t, this._currentResult ? this._showHover(this._currentResult) : this._hideHover();
        }
        _addLoadingMessage(e) {
          for (const t of this._participants) {
            if (!t.createLoadingMessage) continue;
            const n = t.createLoadingMessage(e.options.anchor);
            if (n) return e.value.slice(0).concat([n]);
          }
          return e.value;
        }
        _withResult(e) {
          if (this._contentHoverWidget.position && this._currentResult && this._currentResult.isComplete || this._setCurrentResult(e), !e.isComplete) return;
          const i = e.hoverParts.length === 0,
            r = e.options.insistOnKeepingHoverVisible;
          i && r || this._setCurrentResult(e);
        }
        _showHover(e) {
          const t = this._getHoverContext();
          this._renderedContentHover.value = new SLn(this._editor, e, this._participants, t, this._keybindingService, this._hoverService), this._renderedContentHover.value.domNodeHasChildren ? this._contentHoverWidget.show(this._renderedContentHover.value) : this._renderedContentHover.clear();
        }
        _hideHover() {
          this._contentHoverWidget.hide(), this._participants.forEach(e => e.handleHide?.());
        }
        _getHoverContext() {
          return {
            hide: () => {
              this.hide();
            },
            onContentsChanged: () => {
              this._onContentsChanged.fire(), this._contentHoverWidget.onContentsChanged();
            },
            setMinimumDimensions: r => {
              this._contentHoverWidget.setMinimumDimensions(r);
            },
            focus: () => this.focus()
          };
        }
        showsOrWillShow(e) {
          if (this._contentHoverWidget.isResizing) return !0;
          const n = this._findHoverAnchorCandidates(e);
          if (!(n.length > 0)) return this._startShowingOrUpdateHover(null, 0, 0, !1, e);
          const r = n[0];
          return this._startShowingOrUpdateHover(r, 0, 0, !1, e);
        }
        _findHoverAnchorCandidates(e) {
          const t = [];
          for (const i of this._participants) {
            if (!i.suggestHoverAnchor) continue;
            const r = i.suggestHoverAnchor(e);
            r && t.push(r);
          }
          const n = e.target;
          switch (n.type) {
            case 6:
              {
                t.push(new M1i(0, n.range, e.event.posx, e.event.posy));
                break;
              }
            case 7:
              {
                const i = this._editor.getOption(52).typicalHalfwidthCharacterWidth / 2;
                if (!(!n.detail.isAfterLines && typeof n.detail.horizontalDistanceToText == "number" && n.detail.horizontalDistanceToText < i)) break;
                t.push(new M1i(0, n.range, e.event.posx, e.event.posy));
                break;
              }
          }
          return t.sort((i, r) => r.priority - i.priority), t;
        }
        _onMouseLeave(e) {
          const t = this._editor.getDomNode();
          (!t || !$1i(t, e.x, e.y)) && this.hide();
        }
        startShowingAtRange(e, t, n, i) {
          this._startShowingOrUpdateHover(new M1i(0, e, void 0, void 0), t, n, i, null);
        }
        getWidgetContent() {
          const e = this._contentHoverWidget.getDomNode();
          if (e.textContent) return e.textContent;
        }
        async updateHoverVerbosityLevel(e, t, n) {
          this._renderedContentHover.value?.updateHoverVerbosityLevel(e, t, n);
        }
        doesHoverAtIndexSupportVerbosityAction(e, t) {
          return this._renderedContentHover.value?.doesHoverAtIndexSupportVerbosityAction(e, t) ?? !1;
        }
        getAccessibleWidgetContent() {
          return this._renderedContentHover.value?.getAccessibleWidgetContent();
        }
        getAccessibleWidgetContentAtIndex(e) {
          return this._renderedContentHover.value?.getAccessibleWidgetContentAtIndex(e);
        }
        focusedHoverPartIndex() {
          return this._renderedContentHover.value?.focusedHoverPartIndex ?? -1;
        }
        containsNode(e) {
          return e ? this._contentHoverWidget.getDomNode().contains(e) : !1;
        }
        focus() {
          if (this._renderedContentHover.value?.hoverPartsCount === 1) {
            this.focusHoverPartWithIndex(0);
            return;
          }
          this._contentHoverWidget.focus();
        }
        focusHoverPartWithIndex(e) {
          this._renderedContentHover.value?.focusHoverPartWithIndex(e);
        }
        scrollUp() {
          this._contentHoverWidget.scrollUp();
        }
        scrollDown() {
          this._contentHoverWidget.scrollDown();
        }
        scrollLeft() {
          this._contentHoverWidget.scrollLeft();
        }
        scrollRight() {
          this._contentHoverWidget.scrollRight();
        }
        pageUp() {
          this._contentHoverWidget.pageUp();
        }
        pageDown() {
          this._contentHoverWidget.pageDown();
        }
        goToTop() {
          this._contentHoverWidget.goToTop();
        }
        goToBottom() {
          this._contentHoverWidget.goToBottom();
        }
        hide() {
          this._hoverOperation.cancel(), this._setCurrentResult(null);
        }
        getDomNode() {
          return this._contentHoverWidget.getDomNode();
        }
        get isColorPickerVisible() {
          return this._renderedContentHover.value?.isColorPickerVisible() ?? !1;
        }
        get isVisibleFromKeyboard() {
          return this._contentHoverWidget.isVisibleFromKeyboard;
        }
        get isVisible() {
          return this._contentHoverWidget.isVisible;
        }
        get isFocused() {
          return this._contentHoverWidget.isFocused;
        }
        get isResizing() {
          return this._contentHoverWidget.isResizing;
        }
        get widget() {
          return this._contentHoverWidget;
        }
      }, THi = re([C(1, wt), C(2, Yr), C(3, _a)], THi);
    }
  }),
  EHi = W({
    "hover.css"() {}
  });