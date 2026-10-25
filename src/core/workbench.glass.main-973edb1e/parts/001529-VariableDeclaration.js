var jQp,
  H8a,
  wXr,
  $Qp,
  HQp,
  J_e,
  W8a = L({
    "inlayHintsController.js"() {
      "use strict";

      E(), qn(), ho(), Xn(), fo(), bi(), Ve(), hu(), Eo(), Sn(), q_n(), obn(), u2(), $j(), Js(), Ey(), Jw(), AC(), MHe(), Bf(), Pm(), APr(), $ta(), UQp(), ds(), Un(), kt(), Gs(), Ip(), jl(), jQp = class bvu {
        constructor() {
          this._entries = new Mv(50);
        }
        get(e) {
          const n = bvu._key(e);
          return this._entries.get(n);
        }
        set(e, n) {
          const i = bvu._key(e);
          this._entries.set(i, n);
        }
        static _key(e) {
          return `${e.uri.toString()}/${e.getVersionId()}`;
        }
      }, H8a = Qn("IInlayHintsCache"), Cn(H8a, jQp, 1), wXr = class {
        constructor(t, e) {
          this.item = t, this.index = e;
        }
        get part() {
          const t = this.item.hint.label;
          return typeof t == "string" ? {
            label: t
          } : t[this.index];
        }
      }, $Qp = class {
        constructor(t, e) {
          this.part = t, this.hasTriggerModifier = e;
        }
      }, HQp = class {
        constructor() {
          this._store = new ei(), this._tokenSource = new Al();
        }
        dispose() {
          this._store.dispose(), this._tokenSource.dispose(!0);
        }
        cancel() {
          this._tokenSource.cancel();
        }
        reset() {
          this._tokenSource.dispose(!0), this._tokenSource = new Al();
          const t = new Pt();
          return this._store.value = t, {
            store: t,
            token: this._tokenSource.token
          };
        }
      }, J_e = class {
        constructor(t, e, n, i, r, s, o) {
          this._editor = t, this._languageFeaturesService = e, this._inlayHintsCache = i, this._commandService = r, this._notificationService = s, this._instaService = o, this._disposables = new Pt(), this._sessionDisposables = new Pt(), this._decorationsMetadata = new Map(), this._ruleFactory = new EQo(this._editor), this._activeRenderMode = 0, this._debounceInfo = n.for(e.inlayHintsProvider, "InlayHint", {
            min: 25
          }), this._disposables.add(e.inlayHintsProvider.onDidChange(() => this._update())), this._disposables.add(t.onDidChangeModel(() => this._update())), this._disposables.add(t.onDidChangeModelLanguage(() => this._update())), this._disposables.add(t.onDidChangeConfiguration(a => {
            a.hasChanged(146) && this._update();
          })), this._update();
        }
        static get(t) {
          return t.getContribution(J_e.ID) ?? void 0;
        }
        dispose() {
          this._sessionDisposables.dispose(), this._removeAllDecorations(), this._disposables.dispose();
        }
        _update() {
          this._sessionDisposables.clear(), this._removeAllDecorations();
          const t = this._editor.getOption(146);
          if (t.enabled === "off") return;
          const e = this._editor.getModel();
          if (!e || !this._languageFeaturesService.inlayHintsProvider.has(e)) return;
          if (t.enabled === "on") this._activeRenderMode = 0;else {
            let a, l;
            t.enabled === "onUnlessPressed" ? (a = 0, l = 1) : (a = 1, l = 0), this._activeRenderMode = a, this._sessionDisposables.add(Pve.getInstance().event(c => {
              if (!this._editor.hasModel()) return;
              const u = c.altKey && c.ctrlKey && !(c.shiftKey || c.metaKey) ? l : a;
              if (u !== this._activeRenderMode) {
                this._activeRenderMode = u;
                const d = this._editor.getModel(),
                  h = this._copyInlayHintsWithCurrentAnchor(d);
                this._updateHintsDecorators([d.getFullModelRange()], h), s.schedule(0);
              }
            }));
          }
          const n = this._inlayHintsCache.get(e);
          n && this._updateHintsDecorators([e.getFullModelRange()], n), this._sessionDisposables.add(On(() => {
            e.isDisposed() || this._cacheHintsForFastRestore(e);
          }));
          const i = new Set(),
            r = this._sessionDisposables.add(new HQp());
          this._sessionDisposables.add(e.onWillDispose(() => r.cancel()));
          const s = new Wu(async () => {
            const a = Date.now(),
              {
                store: l,
                token: c
              } = r.reset();
            try {
              const u = await jta.create(this._languageFeaturesService.inlayHintsProvider, e, this._getHintsRanges(), c);
              if (s.delay = this._debounceInfo.update(e, Date.now() - a), c.isCancellationRequested) {
                u.dispose();
                return;
              }
              for (const d of u.provider) typeof d.onDidChangeInlayHints == "function" && !i.has(d) && (i.add(d), this._sessionDisposables.add(d.onDidChangeInlayHints(() => {
                s.isScheduled() || s.schedule();
              })));
              l.add(u), this._updateHintsDecorators(u.ranges, u.items), this._cacheHintsForFastRestore(e);
            } catch (u) {
              Sr(u);
            }
          }, this._debounceInfo.get(e));
          this._sessionDisposables.add(s), s.schedule(0), this._sessionDisposables.add(this._editor.onDidScrollChange(a => {
            (a.scrollTopChanged || !s.isScheduled()) && s.schedule();
          }));
          const o = this._sessionDisposables.add(new ei());
          this._sessionDisposables.add(this._editor.onDidChangeModelContent(a => {
            r.cancel();
            const l = Math.max(s.delay, 800);
            this._cursorInfo = {
              position: this._editor.getPosition(),
              notEarlierThan: Date.now() + l
            }, o.value = $l(() => s.schedule(0), l), s.schedule();
          })), this._sessionDisposables.add(this._editor.onDidChangeConfiguration(a => {
            a.hasChanged(146) && s.schedule();
          })), this._sessionDisposables.add(this._installDblClickGesture(() => s.schedule(0))), this._sessionDisposables.add(this._installLinkGesture()), this._sessionDisposables.add(this._installContextMenu());
        }
        _installLinkGesture() {
          const t = new Pt(),
            e = t.add(new dui(this._editor)),
            n = new Pt();
          return t.add(n), t.add(e.onMouseMoveOrRelevantKeyDown(i => {
            const [r] = i,
              s = this._getInlayHintLabelPart(r),
              o = this._editor.getModel();
            if (!s || !o) {
              n.clear();
              return;
            }
            const a = new Al();
            n.add(On(() => a.dispose(!0))), s.item.resolve(a.token), this._activeInlayHintPart = s.part.command || s.part.location ? new $Qp(s, r.hasTriggerModifier) : void 0;
            const l = o.validatePosition(s.item.hint.position).lineNumber,
              c = new zt(l, 1, l, o.getLineMaxColumn(l)),
              u = this._getInlineHintsForRange(c);
            this._updateHintsDecorators([c], u), n.add(On(() => {
              this._activeInlayHintPart = void 0, this._updateHintsDecorators([c], u);
            }));
          })), t.add(e.onCancel(() => n.clear())), t.add(e.onExecute(async i => {
            const r = this._getInlayHintLabelPart(i);
            if (r) {
              const s = r.part;
              s.location ? this._instaService.invokeFunction(OQp, i, this._editor, s.location) : SAr.is(s.command) && (await this._invokeCommand(s.command, r.item));
            }
          })), t;
        }
        _getInlineHintsForRange(t) {
          const e = new Set();
          for (const n of this._decorationsMetadata.values()) t.containsRange(n.item.anchor.range) && e.add(n.item);
          return Array.from(e);
        }
        _installDblClickGesture(t) {
          return this._editor.onMouseUp(async e => {
            if (e.event.detail !== 2) return;
            const n = this._getInlayHintLabelPart(e);
            if (n && (e.event.preventDefault(), await n.item.resolve(Qs.None), TC(n.item.hint.textEdits))) {
              const i = n.item.hint.textEdits.map(r => Ak.replace(zt.lift(r.range), r.text));
              this._editor.executeEdits("inlayHint.default", i), t();
            }
          });
        }
        _installContextMenu() {
          return this._editor.onContextMenu(async t => {
            if (!Vc(t.event.target)) return;
            const e = this._getInlayHintLabelPart(t);
            e && (await this._instaService.invokeFunction(Igk, this._editor, t.event.target, e));
          });
        }
        _getInlayHintLabelPart(t) {
          if (t.target.type !== 6) return;
          const e = t.target.detail.injectedText?.options;
          if (e instanceof O_n && e?.attachedData instanceof wXr) return e.attachedData;
        }
        async _invokeCommand(t, e) {
          try {
            await this._commandService.executeCommand(t.id, ...(t.arguments ?? []));
          } catch (n) {
            this._notificationService.notify({
              severity: ii.Error,
              source: e.provider.displayName,
              message: n
            });
          }
        }
        _cacheHintsForFastRestore(t) {
          const e = this._copyInlayHintsWithCurrentAnchor(t);
          this._inlayHintsCache.set(t, e);
        }
        _copyInlayHintsWithCurrentAnchor(t) {
          const e = new Map();
          for (const [n, i] of this._decorationsMetadata) {
            if (e.has(i.item)) continue;
            const r = t.getDecorationRange(n);
            if (r) {
              const s = new Bta(r, i.item.anchor.direction),
                o = i.item.with({
                  anchor: s
                });
              e.set(i.item, o);
            }
          }
          return Array.from(e.values());
        }
        _getHintsRanges() {
          const e = this._editor.getModel(),
            n = this._editor.getVisibleRangesPlusViewportAboveBelow(),
            i = [];
          for (const r of n.sort(zt.compareRangesUsingStarts)) {
            const s = e.validateRange(new zt(r.startLineNumber - 30, r.startColumn, r.endLineNumber + 30, r.endColumn));
            i.length === 0 || !zt.areIntersectingOrTouching(i[i.length - 1], s) ? i.push(s) : i[i.length - 1] = zt.plusRange(i[i.length - 1], s);
          }
          return i;
        }
        _updateHintsDecorators(t, e) {
          const n = new Map();
          if (this._cursorInfo && this._cursorInfo.notEarlierThan > Date.now() && t.some(g => g.containsPosition(this._cursorInfo.position))) {
            const {
              position: g
            } = this._cursorInfo;
            this._cursorInfo = void 0;
            const _ = new Map();
            for (const k of this._editor.getLineDecorations(g.lineNumber) ?? []) {
              const w = this._decorationsMetadata.get(k.id);
              if (k.range.startColumn > g.column) continue;
              const T = w?.decoration.options[w.item.anchor.direction];
              if (T && T.attachedData !== J_e._whitespaceData) {
                const I = _.get(w.item) ?? 0;
                _.set(w.item, I + T.content.length);
              }
            }
            const b = e.filter(k => k.anchor.range.startLineNumber === g.lineNumber && k.anchor.range.endColumn <= g.column),
              y = Array.from(_.values());
            let S;
            for (;;) {
              const k = b.shift(),
                w = y.shift();
              if (!w && !k) break;
              if (k) n.set(k, w ?? 0), S = k;else if (S && w) {
                let T = n.get(S);
                T += w, T += y.reduce((I, A) => I + A, 0), y.length = 0;
                break;
              }
            }
          }
          const i = [],
            r = (g, _, b, y, S) => {
              const k = {
                content: b,
                inlineClassNameAffectsLetterSpacing: !0,
                inlineClassName: _.className,
                cursorStops: y,
                attachedData: S
              };
              i.push({
                item: g,
                classNameRef: _,
                decoration: {
                  range: g.anchor.range,
                  options: {
                    description: "InlayHint",
                    showIfCollapsed: g.anchor.range.isEmpty(),
                    collapseOnReplaceEdit: !g.anchor.range.isEmpty(),
                    stickiness: 0,
                    [g.anchor.direction]: this._activeRenderMode === 0 ? k : void 0
                  }
                }
              });
            },
            s = (g, _) => {
              const b = this._ruleFactory.createClassNameRef({
                width: `${o / 3 | 0}px`,
                display: "inline-block"
              });
              r(g, b, "\u200A", _ ? Lve.Right : Lve.None, J_e._whitespaceData);
            },
            {
              fontSize: o,
              fontFamily: a,
              padding: l,
              isUniform: c
            } = this._getLayoutInfo(),
            u = this._editor.getOption(146).maximumLength,
            d = "--code-editorInlayHintsFontFamily";
          this._editor.getContainerDomNode().style.setProperty(d, a);
          let h = {
            line: 0,
            totalLen: 0
          };
          for (let g = 0; g < e.length; g++) {
            const _ = e[g];
            if (h.line !== _.anchor.range.startLineNumber && (h = {
              line: _.anchor.range.startLineNumber,
              totalLen: 0
            }), u && h.totalLen > u) continue;
            _.hint.paddingLeft && s(_, !1);
            const b = typeof _.hint.label == "string" ? [{
                label: _.hint.label
              }] : _.hint.label,
              y = n.get(_);
            let S = 0;
            for (let k = 0; k < b.length; k++) {
              const w = b[k],
                T = k === 0,
                I = k === b.length - 1,
                A = {
                  fontSize: `${o}px`,
                  fontFamily: `var(${d}), ${W3.fontFamily}`,
                  verticalAlign: c ? "baseline" : "middle",
                  unicodeBidi: "isolate"
                };
              TC(_.hint.textEdits) && (A.cursor = "default"), this._fillInColors(A, _.hint), (w.command || w.location) && this._activeInlayHintPart?.part.item === _ && this._activeInlayHintPart.part.index === k && (A.textDecoration = "underline", this._activeInlayHintPart.hasTriggerModifier && (A.color = jI(FZd), A.cursor = "pointer"));
              let P = w.label;
              h.totalLen += P.length;
              let M = !1;
              const N = u !== 0 ? h.totalLen - u : 0;
              if (N > 0 && (P = P.slice(0, -N) + "\u2026", M = !0), S += P.length, y !== void 0) {
                const O = S - y;
                O >= 0 && (S -= O, P = P.slice(0, -(1 + O)) + "\u2026", M = !0);
              }
              if (l && (T && (I || M) ? (A.padding = `1px ${Math.max(1, o / 4) | 0}px`, A.borderRadius = `${o / 4 | 0}px`) : T ? (A.padding = `1px 0 1px ${Math.max(1, o / 4) | 0}px`, A.borderRadius = `${o / 4 | 0}px 0 0 ${o / 4 | 0}px`) : I || M ? (A.padding = `1px ${Math.max(1, o / 4) | 0}px 1px 0`, A.borderRadius = `0 ${o / 4 | 0}px ${o / 4 | 0}px 0`) : A.padding = "1px 0 1px 0"), r(_, this._ruleFactory.createClassNameRef(A), xgk(P), I && !_.hint.paddingRight ? Lve.Right : Lve.None, new wXr(_, k)), M) break;
            }
            if (y !== void 0 && S < y) {
              const k = y - S;
              r(_, this._ruleFactory.createClassNameRef({}), "\u200A".repeat(k), Lve.None);
            }
            if (_.hint.paddingRight && s(_, !0), i.length > J_e._MAX_DECORATORS) break;
          }
          const p = [];
          for (const [g, _] of this._decorationsMetadata) {
            const b = this._editor.getModel()?.getDecorationRange(g);
            b && t.some(y => y.containsRange(b)) && (p.push(g), _.classNameRef.dispose(), this._decorationsMetadata.delete(g));
          }
          const f = Bnt.capture(this._editor);
          this._editor.changeDecorations(g => {
            const _ = g.deltaDecorations(p, i.map(b => b.decoration));
            for (let b = 0; b < _.length; b++) {
              const y = i[b];
              this._decorationsMetadata.set(_[b], y);
            }
          }), f.restore(this._editor);
        }
        _fillInColors(t, e) {
          e.kind === kAr.Parameter ? (t.backgroundColor = jI(VZd), t.color = jI(zZd)) : e.kind === kAr.Type ? (t.backgroundColor = jI(qZd), t.color = jI(GZd)) : (t.backgroundColor = jI(Axr), t.color = jI(xxr));
        }
        _getLayoutInfo() {
          const t = this._editor.getOption(146),
            e = t.padding,
            n = this._editor.getOption(54),
            i = this._editor.getOption(51);
          let r = t.fontSize;
          (!r || r < 5 || r > n) && (r = n);
          const s = t.fontFamily || i;
          return {
            fontSize: r,
            fontFamily: s,
            padding: e,
            isUniform: !e && s === i && r === n
          };
        }
        _removeAllDecorations() {
          this._editor.removeDecorations(Array.from(this._decorationsMetadata.keys()));
          for (const t of this._decorationsMetadata.values()) t.classNameRef.dispose();
          this._decorationsMetadata.clear();
        }
        getInlayHintsForLine(t) {
          if (!this._editor.hasModel()) return [];
          const e = new Set(),
            n = [];
          for (const i of this._editor.getLineDecorations(t)) {
            const r = this._decorationsMetadata.get(i.id);
            r && !e.has(r.item.hint) && (e.add(r.item.hint), n.push(r.item));
          }
          return n;
        }
      }, J_e.ID = "editor.contrib.InlayHints", J_e._MAX_DECORATORS = 1500, J_e._whitespaceData = {}, J_e = Ae([F(1, Dd), F(2, E0e), F(3, H8a), F(4, sr), F(5, $r), F(6, _n)], J_e), us.registerCommand("_executeInlayHintProvider", async (t, ...e) => {
        const [n, i] = e;
        Gv(st.isUri(n)), Gv(zt.isIRange(i));
        const {
            inlayHintsProvider: r
          } = t.get(Dd),
          s = await t.get(zh).createModelReference(n);
        try {
          const o = await jta.create(r, s.object.textEditorModel, [zt.lift(i)], Qs.None),
            a = o.items.map(l => l.hint);
          return setTimeout(() => o.dispose(), 0), a;
        } finally {
          s.dispose();
        }
      });
    }
  }),
  G8a,
  s0i,
  WQp = L({
    "inlayHintsHover.js"() {
      "use strict";

      E(), Xn(), Rk(), qc(), AC(), SRe(), Vp(), Pm(), Whh(), oui(), W8a(), ur(), kc(), Bf(), Lt(), Ri(), $ta(), ho(), nu(), f1(), ds(), G8a = class extends jbn {
        constructor(t, e, n, i) {
          super(10, e, t.item.anchor.range, n, i, !0), this.part = t;
        }
      }, s0i = class extends Gbn {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(t, e, n, s, a, i, r, l), this._resolverService = o, this.hoverOrdinal = 6;
        }
        suggestHoverAnchor(t) {
          if (!J_e.get(this._editor) || t.target.type !== 6) return null;
          const n = t.target.detail.injectedText?.options;
          return n instanceof O_n && n.attachedData instanceof wXr ? new G8a(n.attachedData, this, t.event.posx, t.event.posy) : null;
        }
        computeSync() {
          return [];
        }
        computeAsync(t, e, n, i) {
          return t instanceof G8a ? new Ite(async r => {
            const {
              part: s
            } = t;
            if (await s.item.resolve(i), i.isCancellationRequested) return;
            let o;
            typeof s.item.hint.tooltip == "string" ? o = new zg().appendText(s.item.hint.tooltip) : s.item.hint.tooltip && (o = s.item.hint.tooltip), o && r.emitOne(new x0e(this, t.range, [o], !1, 0)), TC(s.item.hint.textEdits) && r.emitOne(new x0e(this, t.range, [new zg().appendText(D(1306, null))], !1, 10001));
            let a;
            if (typeof s.part.tooltip == "string" ? a = new zg().appendText(s.part.tooltip) : s.part.tooltip && (a = s.part.tooltip), a && r.emitOne(new x0e(this, t.range, [a], !1, 1)), s.part.location || s.part.command) {
              let c;
              const u = this._editor.getOption(79) === "altKey",
                d = D(u ? vr ? 1307 : 1308 : vr ? 1309 : 1310, null);
              s.part.location && s.part.command ? c = new zg().appendText(D(1311, null, d)) : s.part.location ? c = new zg().appendText(D(1312, null, d)) : s.part.command && (c = new zg(`[${D(1313, null)}](${hph(s.part.command)} "${s.part.command.title}") (${d})`, {
                isTrusted: !0
              })), c && r.emitOne(new x0e(this, t.range, [c], !1, 1e4));
            }
            const l = await this._resolveInlayHintLabelPartHover(s, i);
            for await (const c of l) r.emitOne(c);
          }) : Ite.EMPTY;
        }
        async _resolveInlayHintLabelPartHover(t, e) {
          if (!t.part.location) return Ite.EMPTY;
          const {
              uri: n,
              range: i
            } = t.part.location,
            r = await this._resolverService.createModelReference(n);
          try {
            const s = r.object.textEditorModel;
            return this._languageFeaturesService.hoverProvider.has(s) ? Ata(this._languageFeaturesService.hoverProvider, s, new rr(i.startLineNumber, i.startColumn), e).filter(o => !dbn(o.hover.contents)).map(o => new x0e(this, t.item.anchor.range, o.hover.contents, !1, 2 + o.ordinal)) : Ite.EMPTY;
          } finally {
            r.dispose();
          }
        }
      }, s0i = Ae([F(1, Dh), F(2, oc), F(3, Nl), F(4, iv), F(5, fi), F(6, zh), F(7, Dd), F(8, sr)], s0i);
    }
  }),
  o0i,
  GQp,
  yEn,
  Agk = L({
    "contentHoverRendered.js"() {
      "use strict";

      E(), SRe(), Ve(), jhh(), nu(), AC(), qc(), Js(), qn(), oui(), uph(), Lt(), WQp(), bi(), f1(), p4(), o0i = class extends at {
        constructor(t, e, n, i, r, s) {
          super();
          const o = e.hoverParts;
          this._renderedHoverParts = this._register(new yEn(t, n, o, i, r, s));
          const a = e.options,
            l = a.anchor,
            {
              showAtPosition: c,
              showAtSecondaryPosition: u
            } = o0i.computeHoverPositions(t, l.range, o);
          this.shouldAppearBeforeContent = o.some(d => d.isBeforeContent), this.showAtPosition = c, this.showAtSecondaryPosition = u, this.initialMousePosX = l.initialMousePosX, this.initialMousePosY = l.initialMousePosY, this.shouldFocus = a.shouldFocus, this.source = a.source;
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
        focusHoverPartWithIndex(t) {
          this._renderedHoverParts.focusHoverPartWithIndex(t);
        }
        getAccessibleWidgetContent() {
          return this._renderedHoverParts.getAccessibleContent();
        }
        getAccessibleWidgetContentAtIndex(t) {
          return this._renderedHoverParts.getAccessibleHoverContentAtIndex(t);
        }
        async updateHoverVerbosityLevel(t, e, n) {
          this._renderedHoverParts.updateHoverVerbosityLevel(t, e, n);
        }
        doesHoverAtIndexSupportVerbosityAction(t, e) {
          return this._renderedHoverParts.doesHoverAtIndexSupportVerbosityAction(t, e);
        }
        isColorPickerVisible() {
          return this._renderedHoverParts.isColorPickerVisible();
        }
        static computeHoverPositions(t, e, n) {
          let i = 1;
          if (t.hasModel()) {
            const c = t._getViewModel(),
              u = c.coordinatesConverter,
              d = u.convertModelRangeToViewRange(e),
              h = c.getLineMinColumn(d.startLineNumber),
              p = new rr(d.startLineNumber, h);
            i = u.convertViewPositionToModelPosition(p).column;
          }
          const r = e.startLineNumber;
          let s = e.startColumn,
            o;
          for (const c of n) {
            const u = c.range,
              d = u.startLineNumber === r,
              h = u.endLineNumber === r;
            if (d && h) {
              const f = u.startColumn,
                g = Math.min(s, f);
              s = Math.max(g, i);
            }
            c.forceShowAtRange && (o = u);
          }
          let a, l;
          if (o) {
            const c = o.getStartPosition();
            a = c, l = c;
          } else a = e.getStartPosition(), l = new rr(r, s);
          return {
            showAtPosition: a,
            showAtSecondaryPosition: l
          };
        }
      }, o0i = Ae([F(4, Nl), F(5, iv)], o0i), GQp = class {
        constructor(t, e) {
          this._statusBar = e, t.appendChild(this._statusBar.hoverElement);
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
      }, yEn = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._renderedParts = [], this._focusedHoverPartIndex = -1, this._context = i, this._fragment = document.createDocumentFragment(), this._register(this._renderParts(e, n, i, r, s)), this._register(this._registerListenersOnRenderedParts()), this._register(this._createEditorDecorations(t, n)), this._updateMarkdownAndColorParticipantInfo(e);
        }
        _createEditorDecorations(t, e) {
          if (e.length === 0) return at.None;
          let n = e[0].range;
          for (const r of e) {
            const s = r.range;
            n = zt.plusRange(n, s);
          }
          const i = t.createDecorationsCollection();
          return i.set([{
            range: n,
            options: yEn._DECORATION_OPTIONS
          }]), On(() => {
            i.clear();
          });
        }
        _renderParts(t, e, n, i, r) {
          const s = new sui(i, r),
            o = {
              fragment: this._fragment,
              statusBar: s,
              ...n
            },
            a = new Pt();
          a.add(s);
          for (const c of t) {
            const u = this._renderHoverPartsForParticipant(e, c, o);
            a.add(u);
            for (const d of u.renderedHoverParts) this._renderedParts.push({
              type: "hoverPart",
              participant: c,
              hoverPart: d.hoverPart,
              hoverElement: d.hoverElement
            });
          }
          const l = this._renderStatusBar(this._fragment, s);
          return l && (a.add(l), this._renderedParts.push({
            type: "statusBar",
            hoverElement: l.hoverElement,
            actions: l.actions
          })), a;
        }
        _renderHoverPartsForParticipant(t, e, n) {
          const i = t.filter(s => s.owner === e);
          return i.length > 0 ? e.renderHoverParts(n, i) : new iSt([]);
        }
        _renderStatusBar(t, e) {
          if (e.hasContent) return new GQp(t, e);
        }
        _registerListenersOnRenderedParts() {
          const t = new Pt();
          return this._renderedParts.forEach((e, n) => {
            const i = e.hoverElement;
            i.tabIndex = 0, t.add(si(i, Mr.FOCUS_IN, r => {
              r.stopPropagation(), this._focusedHoverPartIndex = n;
            })), t.add(si(i, Mr.FOCUS_OUT, r => {
              r.stopPropagation(), this._focusedHoverPartIndex = -1;
            }));
          }), t;
        }
        _updateMarkdownAndColorParticipantInfo(t) {
          const e = t.find(n => n instanceof Gbn && !(n instanceof s0i));
          e && (this._markdownHoverParticipant = e), this._colorHoverParticipant = t.find(n => n instanceof cui);
        }
        focusHoverPartWithIndex(t) {
          t < 0 || t >= this._renderedParts.length || this._renderedParts[t].hoverElement.focus();
        }
        getAccessibleContent() {
          const t = [];
          for (let e = 0; e < this._renderedParts.length; e++) t.push(this.getAccessibleHoverContentAtIndex(e));
          return t.join(`

`);
        }
        getAccessibleHoverContentAtIndex(t) {
          const e = this._renderedParts[t];
          if (!e) return "";
          if (e.type === "statusBar") {
            const n = [D(1241, null)];
            for (const i of e.actions) {
              const r = i.actionKeybindingLabel;
              r ? n.push(D(1242, null, i.actionLabel, r)) : n.push(D(1243, null, i.actionLabel));
            }
            return n.join(`
`);
          }
          return e.participant.getAccessibleContent(e.hoverPart);
        }
        async updateHoverVerbosityLevel(t, e, n) {
          if (!this._markdownHoverParticipant) return;
          let i;
          e >= 0 ? i = {
            start: e,
            endExclusive: e + 1
          } : i = this._findRangeOfMarkdownHoverParts(this._markdownHoverParticipant);
          for (let r = i.start; r < i.endExclusive; r++) {
            const s = this._normalizedIndexToMarkdownHoverIndexRange(this._markdownHoverParticipant, r);
            if (s === void 0) continue;
            const o = await this._markdownHoverParticipant.updateMarkdownHoverVerbosityLevel(t, s);
            o && (this._renderedParts[r] = {
              type: "hoverPart",
              participant: this._markdownHoverParticipant,
              hoverPart: o.hoverPart,
              hoverElement: o.hoverElement
            });
          }
          n && (e >= 0 ? this.focusHoverPartWithIndex(e) : this._context.focus()), this._context.onContentsChanged();
        }
        doesHoverAtIndexSupportVerbosityAction(t, e) {
          if (!this._markdownHoverParticipant) return !1;
          const n = this._normalizedIndexToMarkdownHoverIndexRange(this._markdownHoverParticipant, t);
          return n === void 0 ? !1 : this._markdownHoverParticipant.doesMarkdownHoverAtIndexSupportVerbosityAction(n, e);
        }
        isColorPickerVisible() {
          return this._colorHoverParticipant?.isColorPickerVisible() ?? !1;
        }
        _normalizedIndexToMarkdownHoverIndexRange(t, e) {
          const n = this._renderedParts[e];
          if (!n || n.type !== "hoverPart" || !(n.participant === t)) return;
          const r = this._renderedParts.findIndex(s => s.type === "hoverPart" && s.participant === t);
          if (r === -1) throw new Ph();
          return e - r;
        }
        _findRangeOfMarkdownHoverParts(t) {
          const e = r => r.type === "hoverPart" && r.participant === t,
            n = this._renderedParts.findIndex(e),
            i = Xhd(this._renderedParts, e);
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
      }, yEn._DECORATION_OPTIONS = eg.register({
        description: "content-hover-highlight",
        className: "hoverHighlight"
      }), yEn = Ae([F(4, Nl), F(5, iv)], yEn);
    }
  }),
  CXr,
  Rgk = L({
    "contentHoverWidgetWrapper.js"() {
      "use strict";

      E(), qn(), Oa(), Ve(), Ey(), Dhh(), SRe(), kt(), nu(), v_1(), __1(), b_1(), qt(), Agk(), EPr(), f1(), CXr = class extends at {
        constructor(t, e, n, i) {
          super(), this._editor = t, this._instantiationService = e, this._keybindingService = n, this._hoverService = i, this._currentResult = null, this._renderedContentHover = this._register(new ei()), this._onContentsChanged = this._register(new Ze()), this.onContentsChanged = this._onContentsChanged.event, this._contentHoverWidget = this._register(this._instantiationService.createInstance(Toe, this._editor)), this._participants = this._initializeHoverParticipants(), this._hoverOperation = this._register(new Tta(this._editor, new Bhh(this._editor, this._participants))), this._registerListeners();
        }
        _initializeHoverParticipants() {
          const t = [];
          for (const e of rSt.getAll()) {
            const n = this._instantiationService.createInstance(e, this._editor);
            t.push(n);
          }
          return t.sort((e, n) => e.hoverOrdinal - n.hoverOrdinal), this._register(this._contentHoverWidget.onDidResize(() => {
            this._participants.forEach(e => e.handleResize?.());
          })), this._register(this._contentHoverWidget.onDidScroll(e => {
            this._participants.forEach(n => n.handleScroll?.(e));
          })), t;
        }
        _registerListeners() {
          this._register(this._hoverOperation.onResult(e => {
            const n = e.hasLoadingMessage ? this._addLoadingMessage(e) : e.value;
            this._withResult(new Ita(n, e.isComplete, e.options));
          }));
          const t = this._contentHoverWidget.getDomNode();
          this._register(X0(t, "keydown", e => {
            e.equals(Xe.Escape) && this.hide();
          })), this._register(X0(t, "mouseleave", e => {
            this._onMouseLeave(e);
          })), this._register(HI.onDidChange(() => {
            this._contentHoverWidget.position && this._currentResult && this._setCurrentResult(this._currentResult);
          }));
        }
        _startShowingOrUpdateHover(t, e, n, i, r) {
          if (!(this._contentHoverWidget.position && this._currentResult)) return t ? (this._startHoverOperationIfNecessary(t, e, n, i, !1), !0) : !1;
          const o = this._editor.getOption(62).sticky,
            a = r && this._contentHoverWidget.isMouseGettingCloser(r.event.posx, r.event.posy);
          return o && a ? (t && this._startHoverOperationIfNecessary(t, e, n, i, !0), !0) : t ? this._currentResult && this._currentResult.options.anchor.equals(t) ? !0 : this._currentResult && t.canAdoptVisibleHover(this._currentResult.options.anchor, this._contentHoverWidget.position) ? (this._currentResult && this._setCurrentResult(this._currentResult.filter(t)), this._startHoverOperationIfNecessary(t, e, n, i, !1), !0) : (this._setCurrentResult(null), this._startHoverOperationIfNecessary(t, e, n, i, !1), !0) : (this._setCurrentResult(null), !1);
        }
        _startHoverOperationIfNecessary(t, e, n, i, r) {
          if (this._hoverOperation.options && this._hoverOperation.options.anchor.equals(t)) return;
          this._hoverOperation.cancel();
          const o = {
            anchor: t,
            source: n,
            shouldFocus: i,
            insistOnKeepingHoverVisible: r
          };
          this._hoverOperation.start(e, o);
        }
        _setCurrentResult(t) {
          let e = t;
          if (this._currentResult === e) return;
          e && e.hoverParts.length === 0 && (e = null), this._currentResult = e, this._currentResult ? this._showHover(this._currentResult) : this._hideHover();
        }
        _addLoadingMessage(t) {
          for (const e of this._participants) {
            if (!e.createLoadingMessage) continue;
            const n = e.createLoadingMessage(t.options.anchor);
            if (n) return t.value.slice(0).concat([n]);
          }
          return t.value;
        }
        _withResult(t) {
          if (this._contentHoverWidget.position && this._currentResult && this._currentResult.isComplete || this._setCurrentResult(t), !t.isComplete) return;
          const i = t.hoverParts.length === 0,
            r = t.options.insistOnKeepingHoverVisible;
          i && r || this._setCurrentResult(t);
        }
        _showHover(t) {
          const e = this._getHoverContext();
          this._renderedContentHover.value = new o0i(this._editor, t, this._participants, e, this._keybindingService, this._hoverService), this._renderedContentHover.value.domNodeHasChildren ? this._contentHoverWidget.show(this._renderedContentHover.value) : this._renderedContentHover.clear();
        }
        _hideHover() {
          this._contentHoverWidget.hide(), this._participants.forEach(t => t.handleHide?.());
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
        showsOrWillShow(t) {
          if (this._contentHoverWidget.isResizing) return !0;
          const n = this._findHoverAnchorCandidates(t);
          if (!(n.length > 0)) return this._startShowingOrUpdateHover(null, 0, 0, !1, t);
          const r = n[0];
          return this._startShowingOrUpdateHover(r, 0, 0, !1, t);
        }
        _findHoverAnchorCandidates(t) {
          const e = [];
          for (const i of this._participants) {
            if (!i.suggestHoverAnchor) continue;
            const r = i.suggestHoverAnchor(t);
            r && e.push(r);
          }
          const n = t.target;
          switch (n.type) {
            case 6:
              {
                e.push(new gPr(0, n.range, t.event.posx, t.event.posy));
                break;
              }
            case 7:
              {
                const i = this._editor.getOption(52).typicalHalfwidthCharacterWidth / 2;
                if (!(!n.detail.isAfterLines && typeof n.detail.horizontalDistanceToText == "number" && n.detail.horizontalDistanceToText < i)) break;
                e.push(new gPr(0, n.range, t.event.posx, t.event.posy));
                break;
              }
          }
          return e.sort((i, r) => r.priority - i.priority), e;
        }
        _onMouseLeave(t) {
          const e = this._editor.getDomNode();
          (!e || !TPr(e, t.x, t.y)) && this.hide();
        }
        startShowingAtRange(t, e, n, i) {
          this._startShowingOrUpdateHover(new gPr(0, t, void 0, void 0), e, n, i, null);
        }
        getWidgetContent() {
          const t = this._contentHoverWidget.getDomNode();
          if (t.textContent) return t.textContent;
        }
        async updateHoverVerbosityLevel(t, e, n) {
          this._renderedContentHover.value?.updateHoverVerbosityLevel(t, e, n);
        }
        doesHoverAtIndexSupportVerbosityAction(t, e) {
          return this._renderedContentHover.value?.doesHoverAtIndexSupportVerbosityAction(t, e) ?? !1;
        }
        getAccessibleWidgetContent() {
          return this._renderedContentHover.value?.getAccessibleWidgetContent();
        }
        getAccessibleWidgetContentAtIndex(t) {
          return this._renderedContentHover.value?.getAccessibleWidgetContentAtIndex(t);
        }
        focusedHoverPartIndex() {
          return this._renderedContentHover.value?.focusedHoverPartIndex ?? -1;
        }
        containsNode(t) {
          return t ? this._contentHoverWidget.getDomNode().contains(t) : !1;
        }
        focus() {
          if (this._renderedContentHover.value?.hoverPartsCount === 1) {
            this.focusHoverPartWithIndex(0);
            return;
          }
          this._contentHoverWidget.focus();
        }
        focusHoverPartWithIndex(t) {
          this._renderedContentHover.value?.focusHoverPartWithIndex(t);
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
      }, CXr = Ae([F(1, _n), F(2, Nl), F(3, iv)], CXr);
    }
  }),
  TXr = L({
    "hover.css"() {}
  });