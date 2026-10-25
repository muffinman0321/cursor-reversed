var Jel,
  etl,
  ttl,
  v6e,
  e1i,
  U5t,
  ntl,
  itl,
  rtl,
  stl,
  otl,
  t1i,
  atl,
  kzg = W({
    "accessibleDiffViewer.js"() {
      "use strict";

      I(), Jt(), r0e(), tg(), kx(), br(), Si(), Hr(), we(), Ya(), Ar(), NY(), Rue(), d1(), bA(), uR(), ya(), rr(), Due(), El(), u$(), Nft(), wue(), ut(), QT(), nt(), hh(), yzg(), zo(), Jel = Fi("diff-review-insert", Oe.add, k(216, null)), etl = Fi("diff-review-remove", Oe.remove, k(217, null)), ttl = Fi("diff-review-close", Oe.close, k(218, null)), v6e = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this._parentNode = e, this._visible = t, this._setVisible = n, this._canClose = i, this._width = r, this._height = s, this._diffs = o, this._models = a, this._instantiationService = c, this._state = lee(this, (l, u) => {
            const h = this._visible.read(l);
            if (this._parentNode.style.visibility = h ? "visible" : "hidden", !h) return null;
            const p = u.add(this._instantiationService.createInstance(e1i, this._diffs, this._models, this._setVisible, this._canClose)),
              g = u.add(this._instantiationService.createInstance(t1i, this._parentNode, p, this._width, this._height, this._models));
            return {
              model: p,
              view: g
            };
          }).recomputeInitiallyAndOnChange(this._store);
        }
        next() {
          Gh(e => {
            const t = this._visible.get();
            this._setVisible(!0, e), t && this._state.get().model.nextGroup(e);
          });
        }
        prev() {
          Gh(e => {
            this._setVisible(!0, e), this._state.get().model.previousGroup(e);
          });
        }
        close() {
          Gh(e => {
            this._setVisible(!1, e);
          });
        }
      }, v6e._ttPolicy = i0e("diffReview", {
        createHTML: e => e
      }), v6e = re([C(8, wt)], v6e), e1i = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this._diffs = e, this._models = t, this._setVisible = n, this.canClose = i, this._accessibilitySignalService = r, this._groups = Qo(this, []), this._currentGroupIdx = Qo(this, 0), this._currentElementIdx = Qo(this, 0), this.groups = this._groups, this.currentGroup = this._currentGroupIdx.map((s, o) => this._groups.read(o)[s]), this.currentGroupIndex = this._currentGroupIdx, this.currentElement = this._currentElementIdx.map((s, o) => this.currentGroup.read(o)?.lines[s]), this._register(Kc(s => {
            const o = this._diffs.read(s);
            if (!o) {
              this._groups.set([], void 0);
              return;
            }
            const a = Szg(o, this._models.getOriginalModel().getLineCount(), this._models.getModifiedModel().getLineCount());
            Gh(c => {
              const l = this._models.getModifiedPosition();
              if (l) {
                const u = a.findIndex(h => l?.lineNumber < h.range.modified.endLineNumberExclusive);
                u !== -1 && this._currentGroupIdx.set(u, c);
              }
              this._groups.set(a, c);
            });
          })), this._register(Kc(s => {
            const o = this.currentElement.read(s);
            o?.type === 2 ? this._accessibilitySignalService.playSignal(Of.diffLineDeleted, {
              source: "accessibleDiffViewer.currentElementChanged"
            }) : o?.type === 3 && this._accessibilitySignalService.playSignal(Of.diffLineInserted, {
              source: "accessibleDiffViewer.currentElementChanged"
            });
          })), this._register(Kc(s => {
            const o = this.currentElement.read(s);
            if (o && o.type !== 0) {
              const a = o.modifiedLineNumber ?? o.diff.modified.startLineNumber;
              this._models.modifiedSetSelection(_t.fromPositions(new Yn(a, 1)));
            }
          }));
        }
        _goToGroupDelta(e, t) {
          const n = this.groups.get();
          !n || n.length <= 1 || u3t(t, i => {
            this._currentGroupIdx.set(Oh.ofLength(n.length).clipCyclic(this._currentGroupIdx.get() + e), i), this._currentElementIdx.set(0, i);
          });
        }
        nextGroup(e) {
          this._goToGroupDelta(1, e);
        }
        previousGroup(e) {
          this._goToGroupDelta(-1, e);
        }
        _goToLineDelta(e) {
          const t = this.currentGroup.get();
          !t || t.lines.length <= 1 || Gh(n => {
            this._currentElementIdx.set(Oh.ofLength(t.lines.length).clip(this._currentElementIdx.get() + e), n);
          });
        }
        goToNextLine() {
          this._goToLineDelta(1);
        }
        goToPreviousLine() {
          this._goToLineDelta(-1);
        }
        goToLine(e) {
          const t = this.currentGroup.get();
          if (!t) return;
          const n = t.lines.indexOf(e);
          n !== -1 && Gh(i => {
            this._currentElementIdx.set(n, i);
          });
        }
        revealCurrentElementInEditor() {
          if (!this.canClose.get()) return;
          this._setVisible(!1, void 0);
          const e = this.currentElement.get();
          e && (e.type === 2 ? this._models.originalReveal(_t.fromPositions(new Yn(e.originalLineNumber, 1))) : this._models.modifiedReveal(e.type !== 0 ? _t.fromPositions(new Yn(e.modifiedLineNumber, 1)) : void 0));
        }
        close() {
          this.canClose.get() && (this._setVisible(!1, void 0), this._models.modifiedFocus());
        }
      }, e1i = re([C(4, P0)], e1i), U5t = 3, ntl = class {
        constructor(e, t) {
          this.range = e, this.lines = t;
        }
      }, itl = class {
        constructor() {
          this.type = 0;
        }
      }, rtl = class {
        constructor(e, t) {
          this.diff = e, this.originalLineNumber = t, this.type = 2, this.modifiedLineNumber = void 0;
        }
      }, stl = class {
        constructor(e, t) {
          this.diff = e, this.modifiedLineNumber = t, this.type = 3, this.originalLineNumber = void 0;
        }
      }, otl = class {
        constructor(e, t) {
          this.originalLineNumber = e, this.modifiedLineNumber = t, this.type = 1;
        }
      }, t1i = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._element = e, this._model = t, this._width = n, this._height = i, this._models = r, this._languageService = s, this.domNode = this._element, this.domNode.className = "monaco-component diff-review monaco-editor-background";
          const o = document.createElement("div");
          o.className = "diff-review-actions", this._actionBar = this._register(new pm(o)), this._register(Kc(a => {
            this._actionBar.clear(), this._model.canClose.read(a) && this._actionBar.push(uh({
              id: "diffreview.close",
              label: k(219, null),
              class: "close-diff-review " + Ft.asClassName(ttl),
              enabled: !0,
              run: async () => t.close()
            }), {
              label: !1,
              icon: !0
            });
          })), this._content = document.createElement("div"), this._content.className = "diff-review-content", this._content.setAttribute("role", "code"), this._scrollbar = this._register(new JO(this._content, {})), Cp(this.domNode, this._scrollbar.getDomNode(), o), this._register(Kc(a => {
            this._height.read(a), this._width.read(a), this._scrollbar.scanDomNode();
          })), this._register(en(() => {
            Cp(this.domNode);
          })), this._register(_Xe(this.domNode, {
            width: this._width,
            height: this._height
          })), this._register(_Xe(this._content, {
            width: this._width,
            height: this._height
          })), this._register(aw((a, c) => {
            this._model.currentGroup.read(a), this._render(c);
          })), this._register(Xp(this.domNode, "keydown", a => {
            (a.equals(ve.DownArrow) || a.equals(Me.CtrlCmd | ve.DownArrow) || a.equals(Me.Alt | ve.DownArrow)) && (a.preventDefault(), this._model.goToNextLine()), (a.equals(ve.UpArrow) || a.equals(Me.CtrlCmd | ve.UpArrow) || a.equals(Me.Alt | ve.UpArrow)) && (a.preventDefault(), this._model.goToPreviousLine()), (a.equals(ve.Escape) || a.equals(Me.CtrlCmd | ve.Escape) || a.equals(Me.Alt | ve.Escape) || a.equals(Me.Shift | ve.Escape)) && (a.preventDefault(), this._model.close()), (a.equals(ve.Space) || a.equals(ve.Enter)) && (a.preventDefault(), this._model.revealCurrentElementInEditor());
          }));
        }
        _render(e) {
          const t = this._models.getOriginalOptions(),
            n = this._models.getModifiedOptions(),
            i = document.createElement("div");
          i.className = "diff-review-table", i.setAttribute("role", "list"), i.setAttribute("aria-label", k(220, null)), v2(i, n.get(52)), Cp(this._content, i);
          const r = this._models.getOriginalModel(),
            s = this._models.getModifiedModel();
          if (!r || !s) return;
          const o = r.getOptions(),
            a = s.getOptions(),
            c = n.get(68),
            l = this._model.currentGroup.get();
          for (const u of l?.lines || []) {
            if (!l) break;
            let h;
            if (u.type === 0) {
              const g = document.createElement("div");
              g.className = "diff-review-row", g.setAttribute("role", "listitem");
              const f = l.range,
                v = this._model.currentGroupIndex.get(),
                b = this._model.groups.get().length,
                y = A => A === 0 ? k(221, null) : A === 1 ? k(222, null) : k(223, null, A),
                w = y(f.original.length),
                E = y(f.modified.length);
              g.setAttribute("aria-label", k(224, null, v + 1, b, f.original.startLineNumber, w, f.modified.startLineNumber, E));
              const x = document.createElement("div");
              x.className = "diff-review-cell diff-review-summary", x.appendChild(document.createTextNode(`${v + 1}/${b}: @@ -${f.original.startLineNumber},${f.original.length} +${f.modified.startLineNumber},${f.modified.length} @@`)), g.appendChild(x), h = g;
            } else h = this._createRow(u, c, this._width.get(), t, r, o, n, s, a);
            i.appendChild(h);
            const p = Os(g => this._model.currentElement.read(g) === u);
            e.add(Kc(g => {
              const f = p.read(g);
              h.tabIndex = f ? 0 : -1, f && h.focus();
            })), e.add(Yt(h, "focus", () => {
              this._model.goToLine(u);
            }));
          }
          this._scrollbar.scanDomNode();
        }
        _createRow(e, t, n, i, r, s, o, a, c) {
          const l = i.get(151),
            u = l.glyphMarginWidth + l.lineNumbersWidth,
            h = o.get(151),
            p = 10 + h.glyphMarginWidth + h.lineNumbersWidth;
          let g = "diff-review-row",
            f = "";
          const v = "diff-review-spacer";
          let b = null;
          switch (e.type) {
            case 3:
              g = "diff-review-row line-insert", f = " char-insert", b = Jel;
              break;
            case 2:
              g = "diff-review-row line-delete", f = " char-delete", b = etl;
              break;
          }
          const y = document.createElement("div");
          y.style.minWidth = n + "px", y.className = g, y.setAttribute("role", "listitem"), y.ariaLevel = "";
          const w = document.createElement("div");
          w.className = "diff-review-cell", w.style.height = `${t}px`, y.appendChild(w);
          const E = document.createElement("span");
          E.style.width = u + "px", E.style.minWidth = u + "px", E.className = "diff-review-line-number" + f, e.originalLineNumber !== void 0 ? E.appendChild(document.createTextNode(String(e.originalLineNumber))) : E.innerText = "\xA0", w.appendChild(E);
          const x = document.createElement("span");
          x.style.width = p + "px", x.style.minWidth = p + "px", x.style.paddingRight = "10px", x.className = "diff-review-line-number" + f, e.modifiedLineNumber !== void 0 ? x.appendChild(document.createTextNode(String(e.modifiedLineNumber))) : x.innerText = "\xA0", w.appendChild(x);
          const A = document.createElement("span");
          if (A.className = v, b) {
            const L = document.createElement("span");
            L.className = Ft.asClassName(b), L.innerText = "\xA0\xA0", A.appendChild(L);
          } else A.innerText = "\xA0\xA0";
          w.appendChild(A);
          let M;
          if (e.modifiedLineNumber !== void 0) {
            let L = this._getLineHtml(a, o, c.tabSize, e.modifiedLineNumber, this._languageService.languageIdCodec);
            v6e._ttPolicy && (L = v6e._ttPolicy.createHTML(L)), w.insertAdjacentHTML("beforeend", L), M = a.getLineContent(e.modifiedLineNumber);
          } else {
            let L = this._getLineHtml(r, i, s.tabSize, e.originalLineNumber, this._languageService.languageIdCodec);
            v6e._ttPolicy && (L = v6e._ttPolicy.createHTML(L)), w.insertAdjacentHTML("beforeend", L), M = r.getLineContent(e.originalLineNumber);
          }
          M.length === 0 && (M = k(225, null));
          let D = "";
          switch (e.type) {
            case 1:
              e.originalLineNumber === e.modifiedLineNumber ? D = k(226, null, M, e.originalLineNumber) : D = k(227, null, M, e.originalLineNumber, e.modifiedLineNumber);
              break;
            case 3:
              D = k(228, null, M, e.modifiedLineNumber);
              break;
            case 2:
              D = k(229, null, M, e.originalLineNumber);
              break;
          }
          return y.setAttribute("aria-label", D), y;
        }
        _getLineHtml(e, t, n, i, r) {
          const s = e.getLineContent(i),
            o = t.get(52),
            a = vA.createEmpty(s, r),
            c = XBt.isBasicASCII(s, e.mightContainNonBasicASCII()),
            l = XBt.containsRTL(s, c, e.mightContainRTL());
          return YGg(new nXe(o.isMonospace && !t.get(33), o.canUseHalfwidthRightwardsArrow, s, !1, c, l, 0, a, [], n, 0, o.spaceWidth, o.middotWidth, o.wsmiddotWidth, t.get(122), t.get(104), t.get(99), t.get(53) !== H9e.OFF, null)).html;
        }
      }, t1i = re([C(5, gc)], t1i), atl = class {
        constructor(e) {
          this.editors = e;
        }
        getOriginalModel() {
          return this.editors.original.getModel();
        }
        getOriginalOptions() {
          return this.editors.original.getOptions();
        }
        originalReveal(e) {
          this.editors.original.revealRange(e), this.editors.original.setSelection(e), this.editors.original.focus();
        }
        getModifiedModel() {
          return this.editors.modified.getModel();
        }
        getModifiedOptions() {
          return this.editors.modified.getOptions();
        }
        modifiedReveal(e) {
          e && (this.editors.modified.revealRange(e), this.editors.modified.setSelection(e)), this.editors.modified.focus();
        }
        modifiedSetSelection(e) {
          this.editors.modified.setSelection(e);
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
  wzg,
  Czg,
  Tzg,
  ctl,
  bds,
  yds,
  Sds,
  kds,
  wds,
  n1i,
  Cds,
  ltl,
  NSn,
  utl,
  dtl,
  OSn = W({
    "registrations.contribution.js"() {
      "use strict";

      I(), Si(), Ar(), Av(), ut(), oc(), hh(), wzg = Nt("diffEditor.move.border", "#8b8b8b9c", k(259, null)), Czg = Nt("diffEditor.moveActive.border", "#FFA500", k(260, null)), Tzg = Nt("diffEditor.unchangedRegionShadow", {
        dark: "#000000",
        light: "#737373BF",
        hcDark: "#000000",
        hcLight: "#737373BF"
      }, k(261, null)), ctl = Fi("diff-insert", Oe.add, k(262, null)), bds = Fi("diff-remove", Oe.remove, k(263, null)), yds = Zd.register({
        className: "line-insert",
        description: "line-insert",
        isWholeLine: !0,
        linesDecorationsClassName: "insert-sign " + Ft.asClassName(ctl),
        marginClassName: "gutter-insert"
      }), Sds = Zd.register({
        className: "line-delete",
        description: "line-delete",
        isWholeLine: !0,
        linesDecorationsClassName: "delete-sign " + Ft.asClassName(bds),
        marginClassName: "gutter-delete"
      }), kds = Zd.register({
        className: "line-insert",
        description: "line-insert",
        isWholeLine: !0,
        marginClassName: "gutter-insert"
      }), wds = Zd.register({
        className: "line-delete",
        description: "line-delete",
        isWholeLine: !0,
        marginClassName: "gutter-delete"
      }), n1i = Zd.register({
        className: "char-insert",
        description: "char-insert",
        shouldFillLineOnLineBreak: !0
      }), Cds = Zd.register({
        className: "char-insert",
        description: "char-insert",
        isWholeLine: !0
      }), ltl = Zd.register({
        className: "char-insert diff-range-empty",
        description: "char-insert diff-range-empty"
      }), NSn = Zd.register({
        className: "char-delete",
        description: "char-delete",
        shouldFillLineOnLineBreak: !0
      }), utl = Zd.register({
        className: "char-delete",
        description: "char-delete",
        isWholeLine: !0
      }), dtl = Zd.register({
        className: "char-delete diff-range-empty",
        description: "char-delete diff-range-empty"
      });
    }
  }),
  ZC,
  TD = W({
    "editorWorker.js"() {
      "use strict";

      I(), nt(), ZC = vn("editorWorkerService");
    }
  }),
  i1i,
  r1i,
  GMe,
  htl = W({
    "diffProviderFactoryService.js"() {
      "use strict";

      I(), Mn(), nt(), Ct(), we(), bA(), Due(), TD(), i1i = vn("diffProviderFactoryService"), r1i = class {
        constructor(e) {
          this.instantiationService = e;
        }
        createDiffProvider(e) {
          return this.instantiationService.createInstance(GMe, e);
        }
      }, r1i = re([C(0, wt)], r1i), un(i1i, r1i, 1), GMe = class {
        constructor(e, t) {
          this.editorWorkerService = t, this.onDidChangeEventEmitter = new be(), this.onDidChange = this.onDidChangeEventEmitter.event, this.diffAlgorithm = "advanced", this.diffAlgorithmOnDidChangeSubscription = new on(), this.setOptions(e);
        }
        dispose() {
          this.diffAlgorithmOnDidChangeSubscription.clear();
        }
        async computeDiff(e, t, n, i) {
          if (typeof this.diffAlgorithm != "string") return this.diffAlgorithm.computeDiff(e, t, n, i);
          if (e.isDisposed() || t.isDisposed()) return {
            changes: [],
            identical: !0,
            quitEarly: !1,
            moves: []
          };
          if (e.getLineCount() === 1 && e.getLineMaxColumn(1) === 1) return t.getLineCount() === 1 && t.getLineMaxColumn(1) === 1 ? {
            changes: [],
            identical: !0,
            quitEarly: !1,
            moves: []
          } : {
            changes: [new j3(new Zl(1, 2), new Zl(1, t.getLineCount() + 1), [new FV(e.getFullModelRange(), t.getFullModelRange())])],
            identical: !1,
            quitEarly: !1,
            moves: []
          };
          const r = JSON.stringify([e.uri.toString(), t.uri.toString()]),
            s = JSON.stringify([e.id, t.id, e.getAlternativeVersionId(), t.getAlternativeVersionId(), JSON.stringify(n)]),
            o = GMe.diffCache.get(r);
          if (o && o.context === s) return o.result;
          const a = await this.editorWorkerService.computeDiff(e.uri, t.uri, n, this.diffAlgorithm);
          if (i.isCancellationRequested) return {
            changes: [],
            identical: !1,
            quitEarly: !0,
            moves: []
          };
          if (!a) throw new Error("no diff result available");
          return GMe.diffCache.size > 10 && GMe.diffCache.delete(GMe.diffCache.keys().next().value), GMe.diffCache.set(r, {
            result: a,
            context: s
          }), a;
        }
        setOptions(e) {
          let t = !1;
          e.diffAlgorithm && this.diffAlgorithm !== e.diffAlgorithm && (this.diffAlgorithmOnDidChangeSubscription.clear(), this.diffAlgorithm = e.diffAlgorithm, typeof e.diffAlgorithm != "string" && (this.diffAlgorithmOnDidChangeSubscription.value = e.diffAlgorithm.onDidChange(() => this.onDidChangeEventEmitter.fire())), t = !0), t && this.onDidChangeEventEmitter.fire();
        }
      }, GMe.diffCache = new Map(), GMe = re([C(1, ZC)], GMe);
    }
  }),
  _ve,
  nF,
  $5t,
  SXe,
  s1i,
  FSn,
  ptl,
  H5t = W({
    "diffAlgorithm.js"() {
      "use strict";

      I(), br(), ii(), uR(), _ve = class lUa {
        constructor(t, n) {
          this.diffs = t, this.hitTimeout = n;
        }
        static trivial(t, n) {
          return new lUa([new nF(Oh.ofLength(t.length), Oh.ofLength(n.length))], !1);
        }
        static trivialTimedOut(t, n) {
          return new lUa([new nF(Oh.ofLength(t.length), Oh.ofLength(n.length))], !0);
        }
      }, nF = class lVe {
        constructor(t, n) {
          this.seq1Range = t, this.seq2Range = n;
        }
        static invert(t, n) {
          const i = [];
          return r6c(t, (r, s) => {
            i.push(lVe.fromOffsetPairs(r ? r.getEndExclusives() : SXe.zero, s ? s.getStarts() : new SXe(n, (r ? r.seq2Range.endExclusive - r.seq1Range.endExclusive : 0) + n)));
          }), i;
        }
        static fromOffsetPairs(t, n) {
          return new lVe(new Oh(t.offset1, n.offset1), new Oh(t.offset2, n.offset2));
        }
        static assertSorted(t) {
          let n;
          for (const i of t) {
            if (n && !(n.seq1Range.endExclusive <= i.seq1Range.start && n.seq2Range.endExclusive <= i.seq2Range.start)) throw new ld("Sequence diffs must be sorted");
            n = i;
          }
        }
        swap() {
          return new lVe(this.seq2Range, this.seq1Range);
        }
        toString() {
          return `${this.seq1Range} <-> ${this.seq2Range}`;
        }
        join(t) {
          return new lVe(this.seq1Range.join(t.seq1Range), this.seq2Range.join(t.seq2Range));
        }
        delta(t) {
          return t === 0 ? this : new lVe(this.seq1Range.delta(t), this.seq2Range.delta(t));
        }
        deltaStart(t) {
          return t === 0 ? this : new lVe(this.seq1Range.deltaStart(t), this.seq2Range.deltaStart(t));
        }
        deltaEnd(t) {
          return t === 0 ? this : new lVe(this.seq1Range.deltaEnd(t), this.seq2Range.deltaEnd(t));
        }
        intersectsOrTouches(t) {
          return this.seq1Range.intersectsOrTouches(t.seq1Range) || this.seq2Range.intersectsOrTouches(t.seq2Range);
        }
        intersect(t) {
          const n = this.seq1Range.intersect(t.seq1Range),
            i = this.seq2Range.intersect(t.seq2Range);
          if (!(!n || !i)) return new lVe(n, i);
        }
        getStarts() {
          return new SXe(this.seq1Range.start, this.seq2Range.start);
        }
        getEndExclusives() {
          return new SXe(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
        }
      }, $5t = class kYm {
        constructor(t, n) {
          this.offset1 = t, this.offset2 = n;
        }
        toString() {
          return `${this.offset1} <-> ${this.offset2}`;
        }
        delta(t) {
          return t === 0 ? this : new kYm(this.offset1 + t, this.offset2 + t);
        }
        equals(t) {
          return this.offset1 === t.offset1 && this.offset2 === t.offset2;
        }
      }, $5t.zero = new $5t(0, 0), $5t.max = new $5t(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER), SXe = $5t, s1i = class {
        isValid() {
          return !0;
        }
      }, s1i.instance = new s1i(), FSn = s1i, ptl = class {
        constructor(e, t) {
          if (this.timeout = e, this.shouldGracefullyFallBackOnTimeout = t, this.startTime = Date.now(), this.numChecks = 0, this.valid = !0, e <= 0) throw new ld("timeout must be positive");
          this.expireTime = this.startTime + e;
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
function Tds(e) {
  return e === Cn.Space || e === Cn.Tab;
}
var W5t,
  Eds,
  Ids,
  o1i = W({
    "utils.js"() {
      "use strict";

      I(), jy(), W5t = class {
        constructor(e, t) {
          this.width = e, this.height = t, this.array = [], this.array = new Array(e * t);
        }
        get(e, t) {
          return this.array[e + t * this.width];
        }
        set(e, t, n) {
          this.array[e + t * this.width] = n;
        }
      }, Eds = class uUa {
        constructor(t, n, i) {
          this.range = t, this.lines = n, this.source = i, this.histogram = [];
          let r = 0;
          for (let s = t.startLineNumber - 1; s < t.endLineNumberExclusive - 1; s++) {
            const o = n[s];
            for (let c = 0; c < o.length; c++) {
              r++;
              const l = o[c],
                u = uUa.getKey(l);
              this.histogram[u] = (this.histogram[u] || 0) + 1;
            }
            r++;
            const a = uUa.getKey(`
`);
            this.histogram[a] = (this.histogram[a] || 0) + 1;
          }
          this.totalCount = r;
        }
        static getKey(t) {
          let n = this.chrKeys.get(t);
          return n === void 0 && (n = this.chrKeys.size, this.chrKeys.set(t, n)), n;
        }
        computeSimilarity(t) {
          let n = 0;
          const i = Math.max(this.histogram.length, t.histogram.length);
          for (let r = 0; r < i; r++) n += Math.abs((this.histogram[r] ?? 0) - (t.histogram[r] ?? 0));
          return 1 - n / (this.totalCount + t.totalCount);
        }
      }, Eds.chrKeys = new Map(), Ids = Eds;
    }
  }),
  mtl,
  Ezg = W({
    "streamingDPDiffing.js"() {
      "use strict";

      I(), uR(), H5t(), o1i(), mtl = class {
        compute(e, t, n = FSn.instance, i) {
          if (e.length === 0 || t.length === 0) return _ve.trivial(e, t);
          const r = new W5t(2 * e.length + 1, t.length + 1),
            s = new W5t(2 * e.length + 1, t.length + 1);
          for (let p = 0; p <= t.length; p++) r.set(0, p, p), p > 0 ? s.set(0, p, !0) : s.set(0, p, !1);
          for (let p = 0; p <= 2 * e.length; p++) r.set(p, 0, Math.floor((p + 1) / 2)), s.set(p, 0, !1);
          for (let p = 1; p <= t.length; p++) for (let g = 1; g <= 2 * e.length; g++) {
            if (!n.isValid()) return _ve.trivialTimedOut(e, t);
            if (g % 2 === 0) {
              const f = r.get(g, p - 1) + 1,
                v = r.get(g - 1, p);
              f < v ? (r.set(g, p, f), s.set(g, p, !0)) : (r.set(g, p, v), s.set(g, p, !1));
            } else {
              const f = r.get(g - 1, p) + .4,
                v = e.getElement(Math.floor(g / 2)) === t.getElement(p - 1) ? r.get(g - 1, p - 1) : Number.MAX_VALUE;
              v < f ? (r.set(g, p, v), s.set(g, p, !0)) : (r.set(g, p, f), s.set(g, p, !1));
            }
          }
          let o = Number.MAX_VALUE,
            a = -1;
          for (let p = 0; p <= 2 * e.length; p++) {
            const g = r.get(p, t.length);
            g < o && (o = g, a = p);
          }
          let c = [],
            l = a,
            u = t.length;
          l <= 2 * e.length - 2 && c.push(new nF(new Oh(Math.floor((l + 1) / 2), e.length), new Oh(u, u)));
          let h;
          for (; l >= 0 && u >= 0;) s.get(l, u) ? l % 2 === 0 ? (h === void 0 && (h = {
            x: Math.floor(l / 2),
            y: u
          }), u -= 1) : (h !== void 0 && ((h.x !== Math.floor(l / 2) + 1 || h.y !== u) && c.push(new nF(new Oh(Math.floor(l / 2) + 1, h.x), new Oh(u, h.y))), h = void 0), l -= 1, u -= 1) : (l % 2, h === void 0 && (h = {
            x: Math.floor((l + 1) / 2),
            y: u
          }), l -= 1);
          return h !== void 0 && ((h.x !== Math.floor(l / 2) + 1 || h.y !== u) && c.push(new nF(new Oh(Math.floor(l / 2) + 1, h.x), new Oh(u, h.y))), h = void 0), c.reverse(), new _ve(c, !1);
        }
      };
    }
  }),
  nG,
  xds,
  BSn = W({
    "linesDiffComputer.js"() {
      "use strict";

      I(), nG = class {
        constructor(e, t, n) {
          this.changes = e, this.moves = t, this.hitTimeout = n;
        }
      }, xds = class wYm {
        constructor(t, n) {
          this.lineRangeMapping = t, this.changes = n;
        }
        flip() {
          return new wYm(this.lineRangeMapping.flip(), this.changes.map(t => t.flip()));
        }
      };
    }
  }),
  gtl,
  Izg = W({
    "dynamicProgrammingDiffing.js"() {
      "use strict";

      I(), uR(), H5t(), o1i(), gtl = class {
        compute(e, t, n = FSn.instance, i) {
          if (e.length === 0 || t.length === 0) return _ve.trivial(e, t);
          const r = new W5t(e.length, t.length),
            s = new W5t(e.length, t.length),
            o = new W5t(e.length, t.length);
          for (let g = 0; g < e.length; g++) for (let f = 0; f < t.length; f++) {
            if (!n.isValid()) return _ve.trivialTimedOut(e, t);
            const v = g === 0 ? 0 : r.get(g - 1, f),
              b = f === 0 ? 0 : r.get(g, f - 1);
            let y;
            e.getElement(g) === t.getElement(f) ? (g === 0 || f === 0 ? y = 0 : y = r.get(g - 1, f - 1), g > 0 && f > 0 && s.get(g - 1, f - 1) === 3 && (y += o.get(g - 1, f - 1)), y += i ? i(g, f) : 1) : y = -1;
            const w = Math.max(v, b, y);
            if (w === y) {
              const E = g > 0 && f > 0 ? o.get(g - 1, f - 1) : 0;
              o.set(g, f, E + 1), s.set(g, f, 3);
            } else w === v ? (o.set(g, f, 0), s.set(g, f, 1)) : w === b && (o.set(g, f, 0), s.set(g, f, 2));
            r.set(g, f, w);
          }
          const a = [];
          let c = e.length,
            l = t.length;
          function u(g, f) {
            (g + 1 !== c || f + 1 !== l) && a.push(new nF(new Oh(g + 1, c), new Oh(f + 1, l))), c = g, l = f;
          }
          let h = e.length - 1,
            p = t.length - 1;
          for (; h >= 0 && p >= 0;) s.get(h, p) === 3 ? (u(h, p), h--, p--) : s.get(h, p) === 1 ? h-- : p--;
          return u(-1, -1), a.reverse(), new _ve(a, !1);
        }
      };
    }
  }),
  Ads,
  Rds,
  ftl,
  vtl,
  _tl = W({
    "myersDiffAlgorithm.js"() {
      "use strict";

      I(), uR(), H5t(), Ads = class {
        compute(e, t, n = FSn.instance) {
          if (e.length === 0 || t.length === 0) return _ve.trivial(e, t);
          const i = e,
            r = t;
          function s(f, v) {
            for (; f < i.length && v < r.length && i.getElement(f) === r.getElement(v);) f++, v++;
            return f;
          }
          let o = 0;
          const a = new ftl();
          a.set(0, s(0, 0));
          const c = new vtl();
          c.set(0, a.get(0) === 0 ? null : new Rds(null, 0, 0, a.get(0)));
          let l = 0;
          e: for (;;) {
            if (o++, !n.isValid()) return _ve.trivialTimedOut(i, r);
            const f = -Math.min(o, r.length + o % 2),
              v = Math.min(o, i.length + o % 2);
            for (l = f; l <= v; l += 2) {
              if (!n.isValid()) return _ve.trivialTimedOut(i, r);
              let b = 0;
              const y = l === v ? -1 : a.get(l + 1),
                w = l === f ? -1 : a.get(l - 1) + 1;
              b++;
              const E = Math.min(Math.max(y, w), i.length),
                x = E - l;
              if (b++, E > i.length || x > r.length) continue;
              const A = s(E, x);
              a.set(l, A);
              const M = E === y ? c.get(l + 1) : c.get(l - 1);
              if (c.set(l, A !== E ? new Rds(M, E, x, A - E) : M), a.get(l) === i.length && a.get(l) - l === r.length) break e;
            }
          }
          let u = c.get(l);
          const h = [];
          let p = i.length,
            g = r.length;
          for (;;) {
            const f = u ? u.x + u.length : 0,
              v = u ? u.y + u.length : 0;
            if ((f !== p || v !== g) && h.push(new nF(new Oh(f, p), new Oh(v, g))), !u) break;
            p = u.x, g = u.y, u = u.prev;
          }
          return h.reverse(), new _ve(h, !1);
        }
      }, Rds = class {
        constructor(e, t, n, i) {
          this.prev = e, this.x = t, this.y = n, this.length = i;
        }
      }, ftl = class {
        constructor() {
          this.positiveArr = new Int32Array(10), this.negativeArr = new Int32Array(10);
        }
        get(e) {
          return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
        }
        set(e, t) {
          if (e < 0) {
            if (e = -e - 1, e >= this.negativeArr.length) {
              const n = this.negativeArr;
              this.negativeArr = new Int32Array(n.length * 2), this.negativeArr.set(n);
            }
            this.negativeArr[e] = t;
          } else {
            if (e >= this.positiveArr.length) {
              const n = this.positiveArr;
              this.positiveArr = new Int32Array(n.length * 2), this.positiveArr.set(n);
            }
            this.positiveArr[e] = t;
          }
        }
      }, vtl = class {
        constructor() {
          this.positiveArr = [], this.negativeArr = [];
        }
        get(e) {
          return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
        }
        set(e, t) {
          e < 0 ? (e = -e - 1, this.negativeArr[e] = t) : this.positiveArr[e] = t;
        }
      };
    }
  });
function G5t(e) {
  return e >= Cn.a && e <= Cn.z || e >= Cn.A && e <= Cn.Z || e >= Cn.Digit0 && e <= Cn.Digit9;
}
function btl(e) {
  return e >= Cn.A && e <= Cn.Z;
}
function ytl(e) {
  return ktl[e];
}
function Stl(e) {
  return e === Cn.LineFeed ? 8 : e === Cn.CarriageReturn ? 7 : Tds(e) ? 6 : e >= Cn.a && e <= Cn.z ? 0 : e >= Cn.A && e <= Cn.Z ? 1 : e >= Cn.Digit0 && e <= Cn.Digit9 ? 2 : e === -1 ? 3 : e === Cn.Comma || e === Cn.Semicolon ? 5 : 4;
}