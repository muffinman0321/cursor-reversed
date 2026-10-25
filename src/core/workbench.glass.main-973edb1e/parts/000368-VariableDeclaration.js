var uuh,
  duh,
  huh,
  Gnt,
  v2r,
  wbn,
  puh,
  muh,
  fuh,
  guh,
  vuh,
  _2r,
  _uh,
  Rg1 = L({
    "accessibleDiffViewer.js"() {
      "use strict";

      E(), qn(), Nnt(), FT(), aB(), ho(), vs(), Oa(), Ve(), Qc(), na(), dhe(), y0e(), u2(), yD(), $3(), qc(), Js(), k0e(), Vp(), AY(), s8t(), rRe(), Lt(), p2(), kt(), v_(), xg1(), gu(), uuh = Xa("diff-review-insert", yt.add, D(216, null)), duh = Xa("diff-review-remove", yt.remove, D(217, null)), huh = Xa("diff-review-close", yt.close, D(218, null)), Gnt = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this._parentNode = t, this._visible = e, this._setVisible = n, this._canClose = i, this._width = r, this._height = s, this._diffs = o, this._models = a, this._instantiationService = l, this._state = Jde(this, (c, u) => {
            const d = this._visible.read(c);
            if (this._parentNode.style.visibility = d ? "visible" : "hidden", !d) return null;
            const h = u.add(this._instantiationService.createInstance(v2r, this._diffs, this._models, this._setVisible, this._canClose)),
              p = u.add(this._instantiationService.createInstance(_2r, this._parentNode, h, this._width, this._height, this._models));
            return {
              model: h,
              view: p
            };
          }).recomputeInitiallyAndOnChange(this._store);
        }
        next() {
          vf(t => {
            const e = this._visible.get();
            this._setVisible(!0, t), e && this._state.get().model.nextGroup(t);
          });
        }
        prev() {
          vf(t => {
            this._setVisible(!0, t), this._state.get().model.previousGroup(t);
          });
        }
        close() {
          vf(t => {
            this._setVisible(!1, t);
          });
        }
      }, Gnt._ttPolicy = Dnt("diffReview", {
        createHTML: t => t
      }), Gnt = Ae([F(8, _n)], Gnt), v2r = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._diffs = t, this._models = e, this._setVisible = n, this.canClose = i, this._accessibilitySignalService = r, this._groups = Sc(this, []), this._currentGroupIdx = Sc(this, 0), this._currentElementIdx = Sc(this, 0), this.groups = this._groups, this.currentGroup = this._currentGroupIdx.map((s, o) => this._groups.read(o)[s]), this.currentGroupIndex = this._currentGroupIdx, this.currentElement = this._currentElementIdx.map((s, o) => this.currentGroup.read(o)?.lines[s]), this._register(eh(s => {
            const o = this._diffs.read(s);
            if (!o) {
              this._groups.set([], void 0);
              return;
            }
            const a = Ag1(o, this._models.getOriginalModel().getLineCount(), this._models.getModifiedModel().getLineCount());
            vf(l => {
              const c = this._models.getModifiedPosition();
              if (c) {
                const u = a.findIndex(d => c?.lineNumber < d.range.modified.endLineNumberExclusive);
                u !== -1 && this._currentGroupIdx.set(u, l);
              }
              this._groups.set(a, l);
            });
          })), this._register(eh(s => {
            const o = this.currentElement.read(s);
            o?.type === 2 ? this._accessibilitySignalService.playSignal(Nb.diffLineDeleted, {
              source: "accessibleDiffViewer.currentElementChanged"
            }) : o?.type === 3 && this._accessibilitySignalService.playSignal(Nb.diffLineInserted, {
              source: "accessibleDiffViewer.currentElementChanged"
            });
          })), this._register(eh(s => {
            const o = this.currentElement.read(s);
            if (o && o.type !== 0) {
              const a = o.modifiedLineNumber ?? o.diff.modified.startLineNumber;
              this._models.modifiedSetSelection(zt.fromPositions(new rr(a, 1)));
            }
          }));
        }
        _goToGroupDelta(t, e) {
          const n = this.groups.get();
          !n || n.length <= 1 || Avn(e, i => {
            this._currentGroupIdx.set(km.ofLength(n.length).clipCyclic(this._currentGroupIdx.get() + t), i), this._currentElementIdx.set(0, i);
          });
        }
        nextGroup(t) {
          this._goToGroupDelta(1, t);
        }
        previousGroup(t) {
          this._goToGroupDelta(-1, t);
        }
        _goToLineDelta(t) {
          const e = this.currentGroup.get();
          !e || e.lines.length <= 1 || vf(n => {
            this._currentElementIdx.set(km.ofLength(e.lines.length).clip(this._currentElementIdx.get() + t), n);
          });
        }
        goToNextLine() {
          this._goToLineDelta(1);
        }
        goToPreviousLine() {
          this._goToLineDelta(-1);
        }
        goToLine(t) {
          const e = this.currentGroup.get();
          if (!e) return;
          const n = e.lines.indexOf(t);
          n !== -1 && vf(i => {
            this._currentElementIdx.set(n, i);
          });
        }
        revealCurrentElementInEditor() {
          if (!this.canClose.get()) return;
          this._setVisible(!1, void 0);
          const t = this.currentElement.get();
          t && (t.type === 2 ? this._models.originalReveal(zt.fromPositions(new rr(t.originalLineNumber, 1))) : this._models.modifiedReveal(t.type !== 0 ? zt.fromPositions(new rr(t.modifiedLineNumber, 1)) : void 0));
        }
        close() {
          this.canClose.get() && (this._setVisible(!1, void 0), this._models.modifiedFocus());
        }
      }, v2r = Ae([F(4, Fx)], v2r), wbn = 3, puh = class {
        constructor(t, e) {
          this.range = t, this.lines = e;
        }
      }, muh = class {
        constructor() {
          this.type = 0;
        }
      }, fuh = class {
        constructor(t, e) {
          this.diff = t, this.originalLineNumber = e, this.type = 2, this.modifiedLineNumber = void 0;
        }
      }, guh = class {
        constructor(t, e) {
          this.diff = t, this.modifiedLineNumber = e, this.type = 3, this.originalLineNumber = void 0;
        }
      }, vuh = class {
        constructor(t, e) {
          this.originalLineNumber = t, this.modifiedLineNumber = e, this.type = 1;
        }
      }, _2r = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._element = t, this._model = e, this._width = n, this._height = i, this._models = r, this._languageService = s, this.domNode = this._element, this.domNode.className = "monaco-component diff-review monaco-editor-background";
          const o = document.createElement("div");
          o.className = "diff-review-actions", this._actionBar = this._register(new cR(o)), this._register(eh(a => {
            this._actionBar.clear(), this._model.canClose.read(a) && this._actionBar.push(Cf({
              id: "diffreview.close",
              label: D(219, null),
              class: "close-diff-review " + ni.asClassName(huh),
              enabled: !0,
              run: async () => e.close()
            }), {
              label: !1,
              icon: !0
            });
          })), this._content = document.createElement("div"), this._content.className = "diff-review-content", this._content.setAttribute("role", "code"), this._scrollbar = this._register(new f0e(this._content, {})), yE(this.domNode, this._scrollbar.getDomNode(), o), this._register(eh(a => {
            this._height.read(a), this._width.read(a), this._scrollbar.scanDomNode();
          })), this._register(On(() => {
            yE(this.domNode);
          })), this._register(G1t(this.domNode, {
            width: this._width,
            height: this._height
          })), this._register(G1t(this._content, {
            width: this._width,
            height: this._height
          })), this._register(BI((a, l) => {
            this._model.currentGroup.read(a), this._render(l);
          })), this._register(X0(this.domNode, "keydown", a => {
            (a.equals(Xe.DownArrow) || a.equals(dt.CtrlCmd | Xe.DownArrow) || a.equals(dt.Alt | Xe.DownArrow)) && (a.preventDefault(), this._model.goToNextLine()), (a.equals(Xe.UpArrow) || a.equals(dt.CtrlCmd | Xe.UpArrow) || a.equals(dt.Alt | Xe.UpArrow)) && (a.preventDefault(), this._model.goToPreviousLine()), (a.equals(Xe.Escape) || a.equals(dt.CtrlCmd | Xe.Escape) || a.equals(dt.Alt | Xe.Escape) || a.equals(dt.Shift | Xe.Escape)) && (a.preventDefault(), this._model.close()), (a.equals(Xe.Space) || a.equals(Xe.Enter)) && (a.preventDefault(), this._model.revealCurrentElementInEditor());
          }));
        }
        _render(t) {
          const e = this._models.getOriginalOptions(),
            n = this._models.getModifiedOptions(),
            i = document.createElement("div");
          i.className = "diff-review-table", i.setAttribute("role", "list"), i.setAttribute("aria-label", D(220, null)), oB(i, n.get(52)), yE(this._content, i);
          const r = this._models.getOriginalModel(),
            s = this._models.getModifiedModel();
          if (!r || !s) return;
          const o = r.getOptions(),
            a = s.getOptions(),
            l = n.get(68),
            c = this._model.currentGroup.get();
          for (const u of c?.lines || []) {
            if (!c) break;
            let d;
            if (u.type === 0) {
              const p = document.createElement("div");
              p.className = "diff-review-row", p.setAttribute("role", "listitem");
              const f = c.range,
                g = this._model.currentGroupIndex.get(),
                _ = this._model.groups.get().length,
                b = w => w === 0 ? D(221, null) : w === 1 ? D(222, null) : D(223, null, w),
                y = b(f.original.length),
                S = b(f.modified.length);
              p.setAttribute("aria-label", D(224, null, g + 1, _, f.original.startLineNumber, y, f.modified.startLineNumber, S));
              const k = document.createElement("div");
              k.className = "diff-review-cell diff-review-summary", k.appendChild(document.createTextNode(`${g + 1}/${_}: @@ -${f.original.startLineNumber},${f.original.length} +${f.modified.startLineNumber},${f.modified.length} @@`)), p.appendChild(k), d = p;
            } else d = this._createRow(u, l, this._width.get(), e, r, o, n, s, a);
            i.appendChild(d);
            const h = ea(p => this._model.currentElement.read(p) === u);
            t.add(eh(p => {
              const f = h.read(p);
              d.tabIndex = f ? 0 : -1, f && d.focus();
            })), t.add(si(d, "focus", () => {
              this._model.goToLine(u);
            }));
          }
          this._scrollbar.scanDomNode();
        }
        _createRow(t, e, n, i, r, s, o, a, l) {
          const c = i.get(151),
            u = c.glyphMarginWidth + c.lineNumbersWidth,
            d = o.get(151),
            h = 10 + d.glyphMarginWidth + d.lineNumbersWidth;
          let p = "diff-review-row",
            f = "";
          const g = "diff-review-spacer";
          let _ = null;
          switch (t.type) {
            case 3:
              p = "diff-review-row line-insert", f = " char-insert", _ = uuh;
              break;
            case 2:
              p = "diff-review-row line-delete", f = " char-delete", _ = duh;
              break;
          }
          const b = document.createElement("div");
          b.style.minWidth = n + "px", b.className = p, b.setAttribute("role", "listitem"), b.ariaLevel = "";
          const y = document.createElement("div");
          y.className = "diff-review-cell", y.style.height = `${e}px`, b.appendChild(y);
          const S = document.createElement("span");
          S.style.width = u + "px", S.style.minWidth = u + "px", S.className = "diff-review-line-number" + f, t.originalLineNumber !== void 0 ? S.appendChild(document.createTextNode(String(t.originalLineNumber))) : S.innerText = "\xA0", y.appendChild(S);
          const k = document.createElement("span");
          k.style.width = h + "px", k.style.minWidth = h + "px", k.style.paddingRight = "10px", k.className = "diff-review-line-number" + f, t.modifiedLineNumber !== void 0 ? k.appendChild(document.createTextNode(String(t.modifiedLineNumber))) : k.innerText = "\xA0", y.appendChild(k);
          const w = document.createElement("span");
          if (w.className = g, _) {
            const A = document.createElement("span");
            A.className = ni.asClassName(_), A.innerText = "\xA0\xA0", w.appendChild(A);
          } else w.innerText = "\xA0\xA0";
          y.appendChild(w);
          let T;
          if (t.modifiedLineNumber !== void 0) {
            let A = this._getLineHtml(a, o, l.tabSize, t.modifiedLineNumber, this._languageService.languageIdCodec);
            Gnt._ttPolicy && (A = Gnt._ttPolicy.createHTML(A)), y.insertAdjacentHTML("beforeend", A), T = a.getLineContent(t.modifiedLineNumber);
          } else {
            let A = this._getLineHtml(r, i, s.tabSize, t.originalLineNumber, this._languageService.languageIdCodec);
            Gnt._ttPolicy && (A = Gnt._ttPolicy.createHTML(A)), y.insertAdjacentHTML("beforeend", A), T = r.getLineContent(t.originalLineNumber);
          }
          T.length === 0 && (T = D(225, null));
          let I = "";
          switch (t.type) {
            case 1:
              t.originalLineNumber === t.modifiedLineNumber ? I = D(226, null, T, t.originalLineNumber) : I = D(227, null, T, t.originalLineNumber, t.modifiedLineNumber);
              break;
            case 3:
              I = D(228, null, T, t.modifiedLineNumber);
              break;
            case 2:
              I = D(229, null, T, t.originalLineNumber);
              break;
          }
          return b.setAttribute("aria-label", I), b;
        }
        _getLineHtml(t, e, n, i, r) {
          const s = t.getLineContent(i),
            o = e.get(52),
            a = _D.createEmpty(s, r),
            l = U_n.isBasicASCII(s, t.mightContainNonBasicASCII()),
            c = U_n.containsRTL(s, l, t.mightContainRTL());
          return np1(new I1t(o.isMonospace && !e.get(33), o.canUseHalfwidthRightwardsArrow, s, !1, l, c, 0, a, [], n, 0, o.spaceWidth, o.middotWidth, o.wsmiddotWidth, e.get(122), e.get(104), e.get(99), e.get(53) !== _nt.OFF, null)).html;
        }
      }, _2r = Ae([F(5, Dh)], _2r), _uh = class {
        constructor(t) {
          this.editors = t;
        }
        getOriginalModel() {
          return this.editors.original.getModel();
        }
        getOriginalOptions() {
          return this.editors.original.getOptions();
        }
        originalReveal(t) {
          this.editors.original.revealRange(t), this.editors.original.setSelection(t), this.editors.original.focus();
        }
        getModifiedModel() {
          return this.editors.modified.getModel();
        }
        getModifiedOptions() {
          return this.editors.modified.getOptions();
        }
        modifiedReveal(t) {
          t && (this.editors.modified.revealRange(t), this.editors.modified.setSelection(t)), this.editors.modified.focus();
        }
        modifiedSetSelection(t) {
          this.editors.modified.setSelection(t);
        }
        modifiedFocus() {
          this.editors.modified.focus();
        }
        getModifiedPosition() {
          return this.editors.modified.getPosition() ?? void 0;
        }
      };
    }
  }),
  Pg1,
  Mg1,
  Dg1,
  buh,
  qJo,
  zJo,
  VJo,
  KJo,
  YJo,
  XJo,
  yuh,
  Suh,
  b2r,
  kuh,
  wuh,
  y2r = L({
    "registrations.contribution.js"() {
      "use strict";

      E(), vs(), na(), AC(), Lt(), Ip(), v_(), Pg1 = bn("diffEditor.move.border", "#8b8b8b9c", D(259, null)), Mg1 = bn("diffEditor.moveActive.border", "#FFA500", D(260, null)), Dg1 = bn("diffEditor.unchangedRegionShadow", {
        dark: "#000000",
        light: "#737373BF",
        hcDark: "#000000",
        hcLight: "#737373BF"
      }, D(261, null)), buh = Xa("diff-insert", yt.add, D(262, null)), qJo = Xa("diff-remove", yt.remove, D(263, null)), zJo = eg.register({
        className: "line-insert",
        description: "line-insert",
        isWholeLine: !0,
        linesDecorationsClassName: "insert-sign " + ni.asClassName(buh),
        marginClassName: "gutter-insert"
      }), VJo = eg.register({
        className: "line-delete",
        description: "line-delete",
        isWholeLine: !0,
        linesDecorationsClassName: "delete-sign " + ni.asClassName(qJo),
        marginClassName: "gutter-delete"
      }), KJo = eg.register({
        className: "line-insert",
        description: "line-insert",
        isWholeLine: !0,
        marginClassName: "gutter-insert"
      }), YJo = eg.register({
        className: "line-delete",
        description: "line-delete",
        isWholeLine: !0,
        marginClassName: "gutter-delete"
      }), XJo = eg.register({
        className: "char-insert",
        description: "char-insert",
        shouldFillLineOnLineBreak: !0
      }), yuh = eg.register({
        className: "char-insert",
        description: "char-insert",
        isWholeLine: !0
      }), Suh = eg.register({
        className: "char-insert diff-range-empty",
        description: "char-insert diff-range-empty"
      }), b2r = eg.register({
        className: "char-delete",
        description: "char-delete",
        shouldFillLineOnLineBreak: !0
      }), kuh = eg.register({
        className: "char-delete",
        description: "char-delete",
        isWholeLine: !0
      }), wuh = eg.register({
        className: "char-delete diff-range-empty",
        description: "char-delete diff-range-empty"
      });
    }
  }),
  CD,
  PW = L({
    "editorWorker.js"() {
      "use strict";

      E(), kt(), CD = Qn("editorWorkerService");
    }
  }),
  S2r,
  k2r,
  wHe,
  Cuh = L({
    "diffProviderFactoryService.js"() {
      "use strict";

      E(), Un(), kt(), qt(), Ve(), yD(), k0e(), PW(), S2r = Qn("diffProviderFactoryService"), k2r = class {
        constructor(t) {
          this.instantiationService = t;
        }
        createDiffProvider(t) {
          return this.instantiationService.createInstance(wHe, t);
        }
      }, k2r = Ae([F(0, _n)], k2r), Cn(S2r, k2r, 1), wHe = class {
        constructor(t, e) {
          this.editorWorkerService = e, this.onDidChangeEventEmitter = new Ze(), this.onDidChange = this.onDidChangeEventEmitter.event, this.diffAlgorithm = "advanced", this.diffAlgorithmOnDidChangeSubscription = new ei(), this.setOptions(t);
        }
        dispose() {
          this.diffAlgorithmOnDidChangeSubscription.clear();
        }
        async computeDiff(t, e, n, i) {
          if (typeof this.diffAlgorithm != "string") return this.diffAlgorithm.computeDiff(t, e, n, i);
          if (t.isDisposed() || e.isDisposed()) return {
            changes: [],
            identical: !0,
            quitEarly: !1,
            moves: []
          };
          if (t.getLineCount() === 1 && t.getLineMaxColumn(1) === 1) return e.getLineCount() === 1 && e.getLineMaxColumn(1) === 1 ? {
            changes: [],
            identical: !0,
            quitEarly: !1,
            moves: []
          } : {
            changes: [new O8(new md(1, 2), new md(1, e.getLineCount() + 1), [new tne(t.getFullModelRange(), e.getFullModelRange())])],
            identical: !1,
            quitEarly: !1,
            moves: []
          };
          const r = JSON.stringify([t.uri.toString(), e.uri.toString()]),
            s = JSON.stringify([t.id, e.id, t.getAlternativeVersionId(), e.getAlternativeVersionId(), JSON.stringify(n)]),
            o = wHe.diffCache.get(r);
          if (o && o.context === s) return o.result;
          const a = await this.editorWorkerService.computeDiff(t.uri, e.uri, n, this.diffAlgorithm);
          if (i.isCancellationRequested) return {
            changes: [],
            identical: !1,
            quitEarly: !0,
            moves: []
          };
          if (!a) throw new Error("no diff result available");
          return wHe.diffCache.size > 10 && wHe.diffCache.delete(wHe.diffCache.keys().next().value), wHe.diffCache.set(r, {
            result: a,
            context: s
          }), a;
        }
        setOptions(t) {
          let e = !1;
          t.diffAlgorithm && this.diffAlgorithm !== t.diffAlgorithm && (this.diffAlgorithmOnDidChangeSubscription.clear(), this.diffAlgorithm = t.diffAlgorithm, typeof t.diffAlgorithm != "string" && (this.diffAlgorithmOnDidChangeSubscription.value = t.diffAlgorithm.onDidChange(() => this.onDidChangeEventEmitter.fire())), e = !0), e && this.onDidChangeEventEmitter.fire();
        }
      }, wHe.diffCache = new Map(), wHe = Ae([F(1, CD)], wHe);
    }
  }),
  fRe,
  cB,
  Cbn,
  V1t,
  w2r,
  Cci,
  Tuh,
  Tbn = L({
    "diffAlgorithm.js"() {
      "use strict";

      E(), ho(), bi(), $3(), fRe = class Qgu {
        constructor(e, n) {
          this.diffs = e, this.hitTimeout = n;
        }
        static trivial(e, n) {
          return new Qgu([new cB(km.ofLength(e.length), km.ofLength(n.length))], !1);
        }
        static trivialTimedOut(e, n) {
          return new Qgu([new cB(km.ofLength(e.length), km.ofLength(n.length))], !0);
        }
      }, cB = class yft {
        constructor(e, n) {
          this.seq1Range = e, this.seq2Range = n;
        }
        static invert(e, n) {
          const i = [];
          return epd(e, (r, s) => {
            i.push(yft.fromOffsetPairs(r ? r.getEndExclusives() : V1t.zero, s ? s.getStarts() : new V1t(n, (r ? r.seq2Range.endExclusive - r.seq1Range.endExclusive : 0) + n)));
          }), i;
        }
        static fromOffsetPairs(e, n) {
          return new yft(new km(e.offset1, n.offset1), new km(e.offset2, n.offset2));
        }
        static assertSorted(e) {
          let n;
          for (const i of e) {
            if (n && !(n.seq1Range.endExclusive <= i.seq1Range.start && n.seq2Range.endExclusive <= i.seq2Range.start)) throw new Ph("Sequence diffs must be sorted");
            n = i;
          }
        }
        swap() {
          return new yft(this.seq2Range, this.seq1Range);
        }
        toString() {
          return `${this.seq1Range} <-> ${this.seq2Range}`;
        }
        join(e) {
          return new yft(this.seq1Range.join(e.seq1Range), this.seq2Range.join(e.seq2Range));
        }
        delta(e) {
          return e === 0 ? this : new yft(this.seq1Range.delta(e), this.seq2Range.delta(e));
        }
        deltaStart(e) {
          return e === 0 ? this : new yft(this.seq1Range.deltaStart(e), this.seq2Range.deltaStart(e));
        }
        deltaEnd(e) {
          return e === 0 ? this : new yft(this.seq1Range.deltaEnd(e), this.seq2Range.deltaEnd(e));
        }
        intersectsOrTouches(e) {
          return this.seq1Range.intersectsOrTouches(e.seq1Range) || this.seq2Range.intersectsOrTouches(e.seq2Range);
        }
        intersect(e) {
          const n = this.seq1Range.intersect(e.seq1Range),
            i = this.seq2Range.intersect(e.seq2Range);
          if (!(!n || !i)) return new yft(n, i);
        }
        getStarts() {
          return new V1t(this.seq1Range.start, this.seq2Range.start);
        }
        getEndExclusives() {
          return new V1t(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
        }
      }, Cbn = class Fcy {
        constructor(e, n) {
          this.offset1 = e, this.offset2 = n;
        }
        toString() {
          return `${this.offset1} <-> ${this.offset2}`;
        }
        delta(e) {
          return e === 0 ? this : new Fcy(this.offset1 + e, this.offset2 + e);
        }
        equals(e) {
          return this.offset1 === e.offset1 && this.offset2 === e.offset2;
        }
      }, Cbn.zero = new Cbn(0, 0), Cbn.max = new Cbn(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER), V1t = Cbn, w2r = class {
        isValid() {
          return !0;
        }
      }, w2r.instance = new w2r(), Cci = w2r, Tuh = class {
        constructor(t, e) {
          if (this.timeout = t, this.shouldGracefullyFallBackOnTimeout = e, this.startTime = Date.now(), this.numChecks = 0, this.valid = !0, t <= 0) throw new Ph("timeout must be positive");
          this.expireTime = this.startTime + t;
        }
        isValid() {
          return this.numChecks++, this.valid === !1 || this.numChecks % 25 != 0 ? this.valid : (!(Date.now() < this.expireTime) && this.valid && (this.valid = !1), this.valid);
        }
        disable() {
          this.timeout = Number.MAX_SAFE_INTEGER, this.isValid = () => !0, this.valid = !0;
        }
      };
    }
  });
function QJo(t) {
  return t === li.Space || t === li.Tab;
}
var Ebn,
  ZJo,
  JJo,
  C2r = L({
    "utils.js"() {
      "use strict";

      E(), T0(), Ebn = class {
        constructor(t, e) {
          this.width = t, this.height = e, this.array = [], this.array = new Array(t * e);
        }
        get(t, e) {
          return this.array[t + e * this.width];
        }
        set(t, e, n) {
          this.array[t + e * this.width] = n;
        }
      }, ZJo = class Zgu {
        constructor(e, n, i) {
          this.range = e, this.lines = n, this.source = i, this.histogram = [];
          let r = 0;
          for (let s = e.startLineNumber - 1; s < e.endLineNumberExclusive - 1; s++) {
            const o = n[s];
            for (let l = 0; l < o.length; l++) {
              r++;
              const c = o[l],
                u = Zgu.getKey(c);
              this.histogram[u] = (this.histogram[u] || 0) + 1;
            }
            r++;
            const a = Zgu.getKey(`
`);
            this.histogram[a] = (this.histogram[a] || 0) + 1;
          }
          this.totalCount = r;
        }
        static getKey(e) {
          let n = this.chrKeys.get(e);
          return n === void 0 && (n = this.chrKeys.size, this.chrKeys.set(e, n)), n;
        }
        computeSimilarity(e) {
          let n = 0;
          const i = Math.max(this.histogram.length, e.histogram.length);
          for (let r = 0; r < i; r++) n += Math.abs((this.histogram[r] ?? 0) - (e.histogram[r] ?? 0));
          return 1 - n / (this.totalCount + e.totalCount);
        }
      }, ZJo.chrKeys = new Map(), JJo = ZJo;
    }
  }),
  Euh,
  Ng1 = L({
    "streamingDPDiffing.js"() {
      "use strict";

      E(), $3(), Tbn(), C2r(), Euh = class {
        compute(t, e, n = Cci.instance, i) {
          if (t.length === 0 || e.length === 0) return fRe.trivial(t, e);
          const r = new Ebn(2 * t.length + 1, e.length + 1),
            s = new Ebn(2 * t.length + 1, e.length + 1);
          for (let h = 0; h <= e.length; h++) r.set(0, h, h), h > 0 ? s.set(0, h, !0) : s.set(0, h, !1);
          for (let h = 0; h <= 2 * t.length; h++) r.set(h, 0, Math.floor((h + 1) / 2)), s.set(h, 0, !1);
          for (let h = 1; h <= e.length; h++) for (let p = 1; p <= 2 * t.length; p++) {
            if (!n.isValid()) return fRe.trivialTimedOut(t, e);
            if (p % 2 === 0) {
              const f = r.get(p, h - 1) + 1,
                g = r.get(p - 1, h);
              f < g ? (r.set(p, h, f), s.set(p, h, !0)) : (r.set(p, h, g), s.set(p, h, !1));
            } else {
              const f = r.get(p - 1, h) + .4,
                g = t.getElement(Math.floor(p / 2)) === e.getElement(h - 1) ? r.get(p - 1, h - 1) : Number.MAX_VALUE;
              g < f ? (r.set(p, h, g), s.set(p, h, !0)) : (r.set(p, h, f), s.set(p, h, !1));
            }
          }
          let o = Number.MAX_VALUE,
            a = -1;
          for (let h = 0; h <= 2 * t.length; h++) {
            const p = r.get(h, e.length);
            p < o && (o = p, a = h);
          }
          let l = [],
            c = a,
            u = e.length;
          c <= 2 * t.length - 2 && l.push(new cB(new km(Math.floor((c + 1) / 2), t.length), new km(u, u)));
          let d;
          for (; c >= 0 && u >= 0;) s.get(c, u) ? c % 2 === 0 ? (d === void 0 && (d = {
            x: Math.floor(c / 2),
            y: u
          }), u -= 1) : (d !== void 0 && ((d.x !== Math.floor(c / 2) + 1 || d.y !== u) && l.push(new cB(new km(Math.floor(c / 2) + 1, d.x), new km(u, d.y))), d = void 0), c -= 1, u -= 1) : (c % 2, d === void 0 && (d = {
            x: Math.floor((c + 1) / 2),
            y: u
          }), c -= 1);
          return d !== void 0 && ((d.x !== Math.floor(c / 2) + 1 || d.y !== u) && l.push(new cB(new km(Math.floor(c / 2) + 1, d.x), new km(u, d.y))), d = void 0), l.reverse(), new fRe(l, !1);
        }
      };
    }
  }),
  xZ,
  eea,
  Tci = L({
    "linesDiffComputer.js"() {
      "use strict";

      E(), xZ = class {
        constructor(t, e, n) {
          this.changes = t, this.moves = e, this.hitTimeout = n;
        }
      }, eea = class Bcy {
        constructor(e, n) {
          this.lineRangeMapping = e, this.changes = n;
        }
        flip() {
          return new Bcy(this.lineRangeMapping.flip(), this.changes.map(e => e.flip()));
        }
      };
    }
  }),
  Iuh,
  Lg1 = L({
    "dynamicProgrammingDiffing.js"() {
      "use strict";

      E(), $3(), Tbn(), C2r(), Iuh = class {
        compute(t, e, n = Cci.instance, i) {
          if (t.length === 0 || e.length === 0) return fRe.trivial(t, e);
          const r = new Ebn(t.length, e.length),
            s = new Ebn(t.length, e.length),
            o = new Ebn(t.length, e.length);
          for (let p = 0; p < t.length; p++) for (let f = 0; f < e.length; f++) {
            if (!n.isValid()) return fRe.trivialTimedOut(t, e);
            const g = p === 0 ? 0 : r.get(p - 1, f),
              _ = f === 0 ? 0 : r.get(p, f - 1);
            let b;
            t.getElement(p) === e.getElement(f) ? (p === 0 || f === 0 ? b = 0 : b = r.get(p - 1, f - 1), p > 0 && f > 0 && s.get(p - 1, f - 1) === 3 && (b += o.get(p - 1, f - 1)), b += i ? i(p, f) : 1) : b = -1;
            const y = Math.max(g, _, b);
            if (y === b) {
              const S = p > 0 && f > 0 ? o.get(p - 1, f - 1) : 0;
              o.set(p, f, S + 1), s.set(p, f, 3);
            } else y === g ? (o.set(p, f, 0), s.set(p, f, 1)) : y === _ && (o.set(p, f, 0), s.set(p, f, 2));
            r.set(p, f, y);
          }
          const a = [];
          let l = t.length,
            c = e.length;
          function u(p, f) {
            (p + 1 !== l || f + 1 !== c) && a.push(new cB(new km(p + 1, l), new km(f + 1, c))), l = p, c = f;
          }
          let d = t.length - 1,
            h = e.length - 1;
          for (; d >= 0 && h >= 0;) s.get(d, h) === 3 ? (u(d, h), d--, h--) : s.get(d, h) === 1 ? d-- : h--;
          return u(-1, -1), a.reverse(), new fRe(a, !1);
        }
      };
    }
  }),
  tea,
  nea,
  xuh,
  Auh,
  Ruh = L({
    "myersDiffAlgorithm.js"() {
      "use strict";

      E(), $3(), Tbn(), tea = class {
        compute(t, e, n = Cci.instance) {
          if (t.length === 0 || e.length === 0) return fRe.trivial(t, e);
          const i = t,
            r = e;
          function s(f, g) {
            for (; f < i.length && g < r.length && i.getElement(f) === r.getElement(g);) f++, g++;
            return f;
          }
          let o = 0;
          const a = new xuh();
          a.set(0, s(0, 0));
          const l = new Auh();
          l.set(0, a.get(0) === 0 ? null : new nea(null, 0, 0, a.get(0)));
          let c = 0;
          e: for (;;) {
            if (o++, !n.isValid()) return fRe.trivialTimedOut(i, r);
            const f = -Math.min(o, r.length + o % 2),
              g = Math.min(o, i.length + o % 2);
            for (c = f; c <= g; c += 2) {
              if (!n.isValid()) return fRe.trivialTimedOut(i, r);
              let _ = 0;
              const b = c === g ? -1 : a.get(c + 1),
                y = c === f ? -1 : a.get(c - 1) + 1;
              _++;
              const S = Math.min(Math.max(b, y), i.length),
                k = S - c;
              if (_++, S > i.length || k > r.length) continue;
              const w = s(S, k);
              a.set(c, w);
              const T = S === b ? l.get(c + 1) : l.get(c - 1);
              if (l.set(c, w !== S ? new nea(T, S, k, w - S) : T), a.get(c) === i.length && a.get(c) - c === r.length) break e;
            }
          }
          let u = l.get(c);
          const d = [];
          let h = i.length,
            p = r.length;
          for (;;) {
            const f = u ? u.x + u.length : 0,
              g = u ? u.y + u.length : 0;
            if ((f !== h || g !== p) && d.push(new cB(new km(f, h), new km(g, p))), !u) break;
            h = u.x, p = u.y, u = u.prev;
          }
          return d.reverse(), new fRe(d, !1);
        }
      }, nea = class {
        constructor(t, e, n, i) {
          this.prev = t, this.x = e, this.y = n, this.length = i;
        }
      }, xuh = class {
        constructor() {
          this.positiveArr = new Int32Array(10), this.negativeArr = new Int32Array(10);
        }
        get(t) {
          return t < 0 ? (t = -t - 1, this.negativeArr[t]) : this.positiveArr[t];
        }
        set(t, e) {
          if (t < 0) {
            if (t = -t - 1, t >= this.negativeArr.length) {
              const n = this.negativeArr;
              this.negativeArr = new Int32Array(n.length * 2), this.negativeArr.set(n);
            }
            this.negativeArr[t] = e;
          } else {
            if (t >= this.positiveArr.length) {
              const n = this.positiveArr;
              this.positiveArr = new Int32Array(n.length * 2), this.positiveArr.set(n);
            }
            this.positiveArr[t] = e;
          }
        }
      }, Auh = class {
        constructor() {
          this.positiveArr = [], this.negativeArr = [];
        }
        get(t) {
          return t < 0 ? (t = -t - 1, this.negativeArr[t]) : this.positiveArr[t];
        }
        set(t, e) {
          t < 0 ? (t = -t - 1, this.negativeArr[t] = e) : this.positiveArr[t] = e;
        }
      };
    }
  });
function Ibn(t) {
  return t >= li.a && t <= li.z || t >= li.A && t <= li.Z || t >= li.Digit0 && t <= li.Digit9;
}
function Puh(t) {
  return t >= li.A && t <= li.Z;
}
function Muh(t) {
  return Nuh[t];
}
function Duh(t) {
  return t === li.LineFeed ? 8 : t === li.CarriageReturn ? 7 : QJo(t) ? 6 : t >= li.a && t <= li.z ? 0 : t >= li.A && t <= li.Z ? 1 : t >= li.Digit0 && t <= li.Digit9 ? 2 : t === -1 ? 3 : t === li.Comma || t === li.Semicolon ? 5 : 4;
}