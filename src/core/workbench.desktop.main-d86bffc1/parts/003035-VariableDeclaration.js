var ZCk = OOm,
  yAa = class extends Ee {
    constructor(e) {
      super(), this._editor = e, this._register(this._editor.onDidChangeConfiguration(t => {
        (t.hasChanged(52) || t.hasChanged(19) || t.hasChanged(18)) && this._updateLensStyle();
      })), this._styleClassName = "_conflictActionsFactory_" + vC(this._editor.getId()).toString(16), this._styleElement = pS(q_n(this._editor.getContainerDomNode()) ? this._editor.getContainerDomNode() : void 0, void 0, this._store), this._updateLensStyle();
    }
    _updateLensStyle() {
      const {
          codeLensHeight: e,
          fontSize: t
        } = this._getLayoutInfo(),
        n = this._editor.getOption(18),
        i = this._editor.getOption(52),
        r = `--codelens-font-family${this._styleClassName}`,
        s = `--codelens-font-features${this._styleClassName}`;
      let o = `
		.${this._styleClassName} { line-height: ${e}px; font-size: ${t}px; padding-right: ${Math.round(t * .5)}px; font-feature-settings: var(${s}) }
		.monaco-workbench .${this._styleClassName} span.codicon { line-height: ${e}px; font-size: ${t}px; }
		`;
      n && (o += `${this._styleClassName} { font-family: var(${r}), ${_A.fontFamily}}`), this._styleElement.textContent = o, this._editor.getContainerDomNode().style?.setProperty(r, n ?? "inherit"), this._editor.getContainerDomNode().style?.setProperty(s, i.fontFeatureSettings);
    }
    _getLayoutInfo() {
      const e = Math.max(1.3, this._editor.getOption(68) / this._editor.getOption(54));
      let t = this._editor.getOption(19);
      return (!t || t < 5) && (t = this._editor.getOption(54) * .9 | 0), {
        fontSize: t,
        codeLensHeight: t * e | 0
      };
    }
    createWidget(e, t, n, i) {
      const r = this._getLayoutInfo();
      return new JCk(this._editor, e, t, r.codeLensHeight + 2, this._styleClassName, n, i);
    }
  },
  QCk = class {
    constructor(e, t) {
      this.viewModel = e, this.modifiedBaseRange = t, this.itemsInput1 = this.getItemsInput(1), this.itemsInput2 = this.getItemsInput(2), this.resultItems = Os(this, n => {
        const i = this.viewModel,
          r = this.modifiedBaseRange,
          s = i.model.getState(r).read(n),
          o = i.model,
          a = [];
        if (s.kind === ZM.unrecognized) a.push({
          text: k(7811, null),
          tooltip: k(7812, null)
        });else if (s.kind === ZM.base) a.push({
          text: k(7813, null),
          tooltip: k(7814, null)
        });else {
          const l = [];
          s.includesInput1 && l.push(o.input1.title), s.includesInput2 && l.push(o.input2.title), s.kind === ZM.both && s.firstInput === 2 && l.reverse(), a.push({
            text: `${l.join(" + ")}`
          });
        }
        const c = [];
        return s.includesInput1 && c.push(Yct(k(7815, null, o.input1.title), async () => {
          Gh(l => {
            o.setState(r, s.withInputValue(1, !1), !0, l), o.telemetry.reportRemoveInvoked(1, s.includesInput(2));
          });
        }, k(7816, null, o.input1.title))), s.includesInput2 && c.push(Yct(k(7817, null, o.input2.title), async () => {
          Gh(l => {
            o.setState(r, s.withInputValue(2, !1), !0, l), o.telemetry.reportRemoveInvoked(2, s.includesInput(1));
          });
        }, k(7818, null, o.input2.title))), s.kind === ZM.both && s.firstInput === 2 && c.reverse(), a.push(...c), s.kind === ZM.unrecognized && a.push(Yct(k(7819, null), async () => {
          Gh(l => {
            o.setState(r, O4.base, !0, l), o.telemetry.reportResetToBaseInvoked();
          });
        }, k(7820, null))), a;
      }), this.isEmpty = Os(this, n => this.itemsInput1.read(n).length + this.itemsInput2.read(n).length + this.resultItems.read(n).length === 0), this.inputIsEmpty = Os(this, n => this.itemsInput1.read(n).length + this.itemsInput2.read(n).length === 0);
    }
    getItemsInput(e) {
      return Os(t => {
        const n = this.viewModel,
          i = this.modifiedBaseRange;
        if (!n.model.hasBaseRange(i)) return [];
        const r = n.model.getState(i).read(t),
          s = n.model.isHandled(i).read(t),
          o = n.model,
          a = [],
          c = e === 1 ? n.model.input1 : n.model.input2,
          l = n.showNonConflictingChanges.read(t);
        if (!i.isConflicting && s && !l) return [];
        const u = e === 1 ? 2 : 1;
        if (r.kind !== ZM.unrecognized && !r.isInputIncluded(e)) {
          if (!r.isInputIncluded(u) || !this.viewModel.shouldUseAppendInsteadOfAccept.read(t)) {
            if (a.push(Yct(k(7800, null, c.title), async () => {
              Gh(h => {
                o.setState(i, r.withInputValue(e, !0, !1), e, h), o.telemetry.reportAcceptInvoked(e, r.includesInput(u));
              });
            }, k(7801, null, c.title))), i.canBeCombined) {
              const h = i.isOrderRelevant ? k(7802, null, c.title) : k(7803, null);
              a.push(Yct(h, async () => {
                Gh(p => {
                  o.setState(i, O4.base.withInputValue(e, !0).withInputValue(u, !0, !0), !0, p), o.telemetry.reportSmartCombinationInvoked(r.includesInput(u));
                });
              }, k(7804, null)));
            }
          } else a.push(Yct(k(7805, null, c.title), async () => {
            Gh(h => {
              o.setState(i, r.withInputValue(e, !0, !1), e, h), o.telemetry.reportAcceptInvoked(e, r.includesInput(u));
            });
          }, k(7806, null, c.title))), i.canBeCombined && a.push(Yct(k(7807, null, c.title), async () => {
            Gh(h => {
              o.setState(i, r.withInputValue(e, !0, !0), e, h), o.telemetry.reportSmartCombinationInvoked(r.includesInput(u));
            });
          }, k(7808, null)));
          o.isInputHandled(i, e).read(t) || a.push(Yct(k(7809, null), async () => {
            Gh(h => {
              o.setInputHandled(i, e, !0, h);
            });
          }, k(7810, null)));
        }
        return a;
      });
    }
  };
function Yct(e, t, n) {
  return {
    text: e,
    action: t,
    tooltip: n
  };
}
var JCk = class extends ZCk {
  constructor(e, t, n, i, r, s, o) {
    super(e, t, n, i, o), this._domNode = _u("div.merge-editor-conflict-actions").root, this.widgetDomNode.appendChild(this._domNode), this._domNode.classList.add(r), this._register(Kc(a => {
      const c = s.read(a);
      this.setState(c);
    }));
  }
  setState(e) {
    const t = [];
    let n = !0;
    for (const i of e) {
      n ? n = !1 : t.push(ze("span", void 0, "\xA0|\xA0"));
      const r = bS(i.text);
      i.action ? t.push(ze("a", {
        title: i.tooltip,
        role: "button",
        onclick: () => i.action()
      }, ...r)) : t.push(ze("span", {
        title: i.tooltip
      }, ...r));
    }
    Cp(this._domNode, ...t);
  }
};
I(), br(), qC(), Ir(), ya(), rr(), lve();
function e0k(e) {
  const t = FOm(e.input1Diffs.flatMap(a => a.rangeMappings), e.baseRange.toRange(), e.input1Range.toRange()),
    n = FOm(e.input2Diffs.flatMap(a => a.rangeMappings), e.baseRange.toRange(), e.input2Range.toRange()),
    i = t0k(t, n);
  let r = [];
  r.push([e.input1Range.startLineNumber - 1, e.baseRange.startLineNumber - 1, e.input2Range.startLineNumber - 1]);
  function s(a) {
    return a.every(c => c !== void 0);
  }
  for (const a of i) {
    const c = [a.output1Pos?.lineNumber, a.inputPos.lineNumber, a.output2Pos?.lineNumber],
      l = s(c);
    let u = !0;
    if (l) {
      const h = !r.some(p => s(p) && p.some((g, f) => g !== void 0 && g === c[f]));
      h && (r = r.filter(p => !p.some((g, f) => g !== void 0 && g === c[f]))), u = h;
    } else u = !r.some(p => p.some((g, f) => g !== void 0 && g === c[f]));
    u ? r.push(c) : a.length.isGreaterThan(new jP(1, 0)) && r.push([a.output1Pos ? a.output1Pos.lineNumber + 1 : void 0, a.inputPos.lineNumber + 1, a.output2Pos ? a.output2Pos.lineNumber + 1 : void 0]);
  }
  const o = [e.input1Range.endLineNumberExclusive, e.baseRange.endLineNumberExclusive, e.input2Range.endLineNumberExclusive];
  return r = r.filter(a => a.every((c, l) => c !== o[l])), r.push(o), nee(() => YRe(r.map(a => a[0]).filter(Pl), (a, c) => a < c) && YRe(r.map(a => a[1]).filter(Pl), (a, c) => a <= c) && YRe(r.map(a => a[2]).filter(Pl), (a, c) => a < c) && r.every(a => a.filter(Pl).length >= 2)), r;
}
function FOm(e, t, n) {
  const i = [];
  let r = t.getStartPosition(),
    s = n.getStartPosition();
  for (const a of e) {
    const c = new ixt(_t.fromPositions(r, a.inputRange.getStartPosition()), _t.fromPositions(s, a.outputRange.getStartPosition()));
    nee(() => Pvr(c.inputRange).equals(Pvr(c.outputRange))), c.inputRange.isEmpty() || i.push(c), r = a.inputRange.getEndPosition(), s = a.outputRange.getEndPosition();
  }
  const o = new ixt(_t.fromPositions(r, t.getEndPosition()), _t.fromPositions(s, n.getEndPosition()));
  return nee(() => Pvr(o.inputRange).equals(Pvr(o.outputRange))), o.inputRange.isEmpty() || i.push(o), i;
}
function t0k(e, t) {
  const n = [],
    i = [];
  for (const [o, a] of [[0, e], [1, t]]) for (const c of a) i.push({
    input: o,
    start: !0,
    inputPos: c.inputRange.getStartPosition(),
    outputPos: c.outputRange.getStartPosition()
  }), i.push({
    input: o,
    start: !1,
    inputPos: c.inputRange.getEndPosition(),
    outputPos: c.outputRange.getEndPosition()
  });
  i.sort(OP(o => o.inputPos, Yn.compare));
  const r = [void 0, void 0];
  let s;
  for (const o of i) {
    if (s && r.some(a => !!a)) {
      const a = k3p(s, o.inputPos);
      a.isZero() || (n.push({
        inputPos: s,
        length: a,
        output1Pos: r[0],
        output2Pos: r[1]
      }), r[0] && (r[0] = RZo(r[0], a)), r[1] && (r[1] = RZo(r[1], a)));
    }
    r[o.input] = o.start ? o.outputPos : void 0, s = o.inputPos;
  }
  return n;
}
var n0k = class {
    constructor(e, t, n) {
      this.input1Editor = e, this.input2Editor = t, this.resultEditor = n, this.conflictActionsFactoryInput1 = new yAa(this.input1Editor), this.conflictActionsFactoryInput2 = new yAa(this.input2Editor), this.conflictActionsFactoryResult = new yAa(this.resultEditor);
    }
    computeViewZones(e, t, n) {
      let i = 0,
        r = 0,
        s = 0,
        o = 0;
      const a = [],
        c = [],
        l = [],
        u = [],
        h = t.model,
        p = h.baseResultDiffs.read(e),
        g = y3p(h.modifiedBaseRanges.read(e), p, (w, E) => w.baseRange.touches(E.inputRange) ? tee.neitherLessOrGreaterThan : Uz.compareByStart(w.baseRange, E.inputRange)),
        f = n.codeLensesVisible,
        v = n.showNonConflictingChanges;
      let b, y;
      for (const w of g) {
        if (f && w.left && (w.left.isConflicting || v || !h.isHandled(w.left).read(e))) {
          const A = new QCk(t, w.left);
          (n.shouldAlignResult || !A.inputIsEmpty.read(e)) && (a.push(new kAa(this.conflictActionsFactoryInput1, w.left.input1Range.startLineNumber - 1, A.itemsInput1)), c.push(new kAa(this.conflictActionsFactoryInput2, w.left.input2Range.startLineNumber - 1, A.itemsInput2)), n.shouldAlignBase && l.push(new r0k(w.left.baseRange.startLineNumber - 1, 16)));
          const M = w.left.baseRange.startLineNumber + (y?.resultingDeltaFromOriginalToModified ?? 0) - 1;
          u.push(new kAa(this.conflictActionsFactoryResult, M, A.resultItems));
        }
        const E = w.rights.at(-1);
        E && (y = E);
        let x;
        w.left ? (x = e0k(w.left).map(A => ({
          input1Line: A[0],
          baseLine: A[1],
          input2Line: A[2],
          resultLine: void 0
        })), b = w.left, x[x.length - 1].resultLine = w.left.baseRange.endLineNumberExclusive + (y ? y.resultingDeltaFromOriginalToModified : 0)) : x = [{
          baseLine: E.inputRange.endLineNumberExclusive,
          input1Line: E.inputRange.endLineNumberExclusive + (b ? b.input1Range.endLineNumberExclusive - b.baseRange.endLineNumberExclusive : 0),
          input2Line: E.inputRange.endLineNumberExclusive + (b ? b.input2Range.endLineNumberExclusive - b.baseRange.endLineNumberExclusive : 0),
          resultLine: E.outputRange.endLineNumberExclusive
        }];
        for (const {
          input1Line: A,
          baseLine: M,
          input2Line: D,
          resultLine: L
        } of x) {
          if (!n.shouldAlignBase && (A === void 0 || D === void 0)) continue;
          const O = A !== void 0 ? A + i : -1,
            F = D !== void 0 ? D + r : -1,
            H = M + s,
            B = L !== void 0 ? L + o : -1,
            G = Math.max(n.shouldAlignBase ? H : 0, O, F, n.shouldAlignResult ? B : 0);
          if (A !== void 0) {
            const j = G - O;
            j > 0 && (a.push(new Mxr(A - 1, j)), i += j);
          }
          if (D !== void 0) {
            const j = G - F;
            j > 0 && (c.push(new Mxr(D - 1, j)), r += j);
          }
          if (n.shouldAlignBase) {
            const j = G - H;
            j > 0 && (l.push(new Mxr(M - 1, j)), s += j);
          }
          if (n.shouldAlignResult && L !== void 0) {
            const j = G - B;
            j > 0 && (u.push(new Mxr(L - 1, j)), o += j);
          }
        }
      }
      return new i0k(a, c, l, u);
    }
  },
  i0k = class {
    constructor(e, t, n, i) {
      this.input1ViewZones = e, this.input2ViewZones = t, this.baseViewZones = n, this.resultViewZones = i;
    }
  },
  SAa = class {},
  Mxr = class extends SAa {
    constructor(e, t) {
      super(), this.afterLineNumber = e, this.heightInLines = t;
    }
    create(e, t, n) {
      t.push(e.addZone({
        afterLineNumber: this.afterLineNumber,
        heightInLines: this.heightInLines,
        domNode: ze("div.diagonal-fill")
      }));
    }
  },
  r0k = class extends SAa {
    constructor(e, t) {
      super(), this.afterLineNumber = e, this.heightPx = t;
    }
    create(e, t, n) {
      t.push(e.addZone({
        afterLineNumber: this.afterLineNumber,
        heightInPx: this.heightPx,
        domNode: ze("div.conflict-actions-placeholder")
      }));
    }
  },
  kAa = class extends SAa {
    constructor(e, t, n) {
      super(), this.conflictActionsFactory = e, this.lineNumber = t, this.items = n;
    }
    create(e, t, n) {
      n.add(this.conflictActionsFactory.createWidget(e, this.lineNumber, this.items, t));
    }
  };
Gc(), qx(), $i(), I(), Jt(), NE(), $U(), zo(), Si(), we(), mA(), Ya(), Ls(), Ir(), Ab(), ut(), ni(), Sn(), ka(), nt(), rf();
var Dxr = class extends fAa {
  constructor(e, t, n, i, r) {
    super(n, t, r), this.inputNumber = e, this.otherInputNumber = this.inputNumber === 1 ? 2 : 1, this.modifiedBaseRangeGutterItemInfos = O3({
      debugName: `input${this.inputNumber}.modifiedBaseRangeGutterItemInfos`
    }, s => {
      const o = this.viewModel.read(s);
      if (!o) return [];
      const a = o.model,
        c = this.inputNumber,
        l = o.showNonConflictingChanges.read(s);
      return a.modifiedBaseRanges.read(s).filter(u => u.getInputDiffs(this.inputNumber).length > 0 && (l || u.isConflicting || !a.isHandled(u).read(s))).map((u, h) => new s0k(h.toString(), u, c, o));
    }), this.decorations = O3({
      debugName: `input${this.inputNumber}.decorations`
    }, s => {
      const o = this.viewModel.read(s);
      if (!o) return [];
      const a = o.model,
        c = (this.inputNumber === 1 ? a.input1 : a.input2).textModel,
        l = o.activeModifiedBaseRange.read(s),
        u = new Array(),
        h = o.showNonConflictingChanges.read(s),
        p = this.showDeletionMarkers.read(s),
        f = !(o.baseCodeEditorView.read(s) !== void 0 && o.baseShowDiffAgainst.read(s) === this.inputNumber) && this.useSimplifiedDecorations.read(s);
      for (const v of a.modifiedBaseRanges.read(s)) {
        const b = v.getInputRange(this.inputNumber);
        if (!b) continue;
        const y = ["merge-editor-block"];
        let w = [0, 0, 0, 0];
        const E = a.isInputHandled(v, this.inputNumber).read(s);
        E && y.push("handled"), v === l && (y.push("focused"), w = [0, 2, 0, 2]), v.isConflicting && y.push("conflicting");
        const x = this.inputNumber === 1 ? "input i1" : "input i2";
        if (y.push(x), !(!v.isConflicting && !h && E) && (f && !E && y.push("use-simplified-decorations"), u.push({
          range: b.toInclusiveRangeOrEmpty(),
          options: {
            showIfCollapsed: !0,
            blockClassName: y.join(" "),
            blockPadding: w,
            blockIsAfterEnd: b.startLineNumber > c.getLineCount(),
            description: "Merge Editor",
            minimap: {
              position: 2,
              color: {
                id: E ? rsn : ssn
              }
            },
            overviewRuler: v.isConflicting ? {
              position: ME.Center,
              color: {
                id: E ? rsn : ssn
              }
            } : void 0
          }
        }), !f && (v.isConflicting || !a.isHandled(v).read(s)))) {
          const A = v.getInputDiffs(this.inputNumber);
          for (const M of A) {
            const D = M.outputRange.toInclusiveRange();
            if (D && u.push({
              range: D,
              options: {
                className: `merge-editor-diff ${x}`,
                description: "Merge Editor",
                isWholeLine: !0
              }
            }), M.rangeMappings) for (const L of M.rangeMappings) (p || !L.outputRange.isEmpty()) && u.push({
              range: L.outputRange,
              options: {
                className: L.outputRange.isEmpty() ? `merge-editor-diff-empty-word ${x}` : `merge-editor-diff-word ${x}`,
                description: "Merge Editor",
                showIfCollapsed: !0
              }
            });
          }
        }
      }
      return u;
    }), this.htmlElements.root.classList.add("input"), this._register(new gAa(this.editor, this.htmlElements.gutterDiv, {
      getIntersectingGutterItems: (s, o) => this.checkboxesVisible.read(o) ? this.modifiedBaseRangeGutterItemInfos.read(o) : [],
      createView: (s, o) => new o0k(s, o, i)
    })), this._register(vAa(this, (s, o) => o.model.translateBaseRangeToInput(this.inputNumber, s))), this._register(n.createInstance(cQn, e === 1 ? Le.MergeInput1Toolbar : Le.MergeInput2Toolbar, this.htmlElements.toolbar)), this._register(m9e({
      debugName: `input${this.inputNumber}: update labels & text model`
    }, s => {
      const o = this.viewModel.read(s);
      if (!o) return;
      this.editor.setModel(this.inputNumber === 1 ? o.model.input1.textModel : o.model.input2.textModel);
      const a = this.inputNumber === 1 ? o.model.input1.title || k(7824, null) : o.model.input2.title || k(7825, null),
        c = this.inputNumber === 1 ? o.model.input1.description : o.model.input2.description,
        l = this.inputNumber === 1 ? o.model.input1.detail : o.model.input2.detail;
      Cp(this.htmlElements.title, ...bS(a)), Cp(this.htmlElements.description, ...(c ? bS(c) : [])), Cp(this.htmlElements.detail, ...(l ? bS(l) : []));
    })), this._register(EZo(this.editor, this.decorations));
  }
};
Dxr = re([C(2, wt), C(3, Jo), C(4, qt)], Dxr);
var s0k = class {
    constructor(e, t, n, i) {
      this.id = e, this.baseRange = t, this.inputNumber = n, this.viewModel = i, this.model = this.viewModel.model, this.range = this.baseRange.getInputRange(this.inputNumber), this.enabled = this.model.isUpToDate, this.toggleState = Os(this, r => {
        const s = this.model.getState(this.baseRange).read(r).getInput(this.inputNumber);
        return s === 2 && !this.baseRange.isOrderRelevant ? 1 : s;
      }), this.state = Os(this, r => {
        const s = this.viewModel.activeModifiedBaseRange.read(r);
        return this.model.hasBaseRange(this.baseRange) ? {
          handled: this.model.isHandled(this.baseRange).read(r),
          focused: this.baseRange === s
        } : {
          handled: !1,
          focused: !1
        };
      });
    }
    setState(e, t) {
      this.viewModel.setState(this.baseRange, this.model.getState(this.baseRange).get().withInputValue(this.inputNumber, e), t, this.inputNumber);
    }
    toggleBothSides() {
      Gh(e => {
        const t = this.model.getState(this.baseRange).get();
        this.model.setState(this.baseRange, t.toggle(this.inputNumber).toggle(this.inputNumber === 1 ? 2 : 1), !0, e);
      });
    }
    getContextMenuActions() {
      const e = this.model.getState(this.baseRange).get(),
        t = this.model.isHandled(this.baseRange).get(),
        n = s => {
          Gh(o => this.viewModel.setState(this.baseRange, s, o, this.inputNumber));
        };
      function i(s, o, a, c) {
        const l = new dr(s, o, void 0, !0, () => {
          n(a);
        });
        return l.checked = c, l;
      }
      const r = e.includesInput1 && e.includesInput2;
      return [this.baseRange.input1Diffs.length > 0 ? i("mergeEditor.acceptInput1", k(7826, null, this.model.input1.title), e.toggle(1), e.includesInput1) : void 0, this.baseRange.input2Diffs.length > 0 ? i("mergeEditor.acceptInput2", k(7827, null, this.model.input2.title), e.toggle(2), e.includesInput2) : void 0, this.baseRange.isConflicting ? IZo(i("mergeEditor.acceptBoth", k(7828, null), e.withInputValue(1, !r).withInputValue(2, !r), r), {
        enabled: this.baseRange.canBeCombined
      }) : void 0, new Jc(), this.baseRange.isConflicting ? IZo(i("mergeEditor.swap", k(7829, null), e.swap(), !1), {
        enabled: !e.kind && (!r || this.baseRange.isOrderRelevant)
      }) : void 0, IZo(new dr("mergeEditor.markAsHandled", k(7830, null), void 0, !0, () => {
        Gh(s => {
          this.model.setHandled(this.baseRange, !t, s);
        });
      }), {
        checked: t
      })].filter(Pl);
    }
  },
  o0k = class extends Ee {
    constructor(e, t, n) {
      super(), this.isMultiLine = Qo(this, !1), this.item = Qo(this, e);
      const i = new z3({
        isChecked: !1,
        title: "",
        icon: Oe.check,
        ...C$
      });
      i.domNode.classList.add("accept-conflict-group"), this._register(Yt(i.domNode, On.MOUSE_DOWN, r => {
        const s = this.item.get();
        s && (r.button === 2 ? (r.stopPropagation(), r.preventDefault(), n.showContextMenu({
          getAnchor: () => i.domNode,
          getActions: () => s.getContextMenuActions()
        })) : r.button === 1 && (r.stopPropagation(), r.preventDefault(), s.toggleBothSides()));
      })), this._register(Kc(r => {
        const s = this.item.read(r),
          o = s.toggleState.read(r),
          c = {
            0: {
              icon: void 0,
              checked: !1,
              title: k(7831, null)
            },
            3: {
              icon: Oe.circleFilled,
              checked: !1,
              title: k(7832, null)
            },
            1: {
              icon: Oe.check,
              checked: !0,
              title: k(7833, null)
            },
            2: {
              icon: Oe.checkAll,
              checked: !0,
              title: k(7834, null)
            }
          }[o];
        i.setIcon(c.icon), i.checked = c.checked, i.setTitle(c.title), s.enabled.read(r) ? i.enable() : i.disable();
      })), this._register(Kc(r => {
        const s = this.item.read(r).state.read(r),
          o = ["merge-accept-gutter-marker", s.handled && "handled", s.focused && "focused", this.isMultiLine.read(r) ? "multi-line" : "single-line"];
        t.className = o.filter(a => typeof a == "string").join(" ");
      })), this._register(i.onChange(() => {
        Gh(r => {
          this.item.get().setState(i.checked, r);
        });
      })), t.appendChild(_u("div.background", [qKe]).root), t.appendChild(this.checkboxDiv = _u("div.checkbox", [_u("div.checkbox-background", [i.domNode])]).root);
    }
    layout(e, t, n, i) {
      const r = this.checkboxDiv.clientHeight,
        s = t / 2 - r / 2,
        o = r;
      let a = e + s;
      const c = [o, n + i - o - r],
        l = [e + o, e + t - r - o];
      l[0] < l[1] && (a = H_(a, c[0], c[1]), a = H_(a, l[0], l[1])), this.checkboxDiv.style.top = `${a - e}px`, Gh(u => {
        this.isMultiLine.set(t > 30, u);
      });
    }
    update(e) {
      Gh(t => {
        this.item.set(e, t);
      });
    }
  };
I(), Jt(), tg(), NE(), br(), ii(), we(), Ya(), Ab(), ut(), ni(), Sn(), dn(), nt(), xu();
var wAa = class extends fAa {
  constructor(e, t, n, i) {
    super(t, e, i), this._labelService = n, this.decorations = Os(this, s => {
      const o = this.viewModel.read(s);
      if (!o) return [];
      const a = o.model,
        c = a.resultTextModel,
        l = new Array(),
        u = y3p(a.modifiedBaseRanges.read(s), a.baseResultDiffs.read(s), (g, f) => g.baseRange.touches(f.inputRange) ? tee.neitherLessOrGreaterThan : Uz.compareByStart(g.baseRange, f.inputRange)),
        h = o.activeModifiedBaseRange.read(s),
        p = o.showNonConflictingChanges.read(s);
      for (const g of u) {
        const f = g.left;
        if (f) {
          const v = ["merge-editor-block"];
          let b = [0, 0, 0, 0];
          const y = a.isHandled(f).read(s);
          if (y && v.push("handled"), f === h && (v.push("focused"), b = [0, 2, 0, 2]), f.isConflicting && v.push("conflicting"), v.push("result"), !f.isConflicting && !p && y) continue;
          const w = a.getLineRangeInResult(f.baseRange, s);
          l.push({
            range: w.toInclusiveRangeOrEmpty(),
            options: {
              showIfCollapsed: !0,
              blockClassName: v.join(" "),
              blockPadding: b,
              blockIsAfterEnd: w.startLineNumber > c.getLineCount(),
              description: "Result Diff",
              minimap: {
                position: 2,
                color: {
                  id: y ? rsn : ssn
                }
              },
              overviewRuler: f.isConflicting ? {
                position: ME.Center,
                color: {
                  id: y ? rsn : ssn
                }
              } : void 0
            }
          });
        }
        if (!f || f.isConflicting) for (const v of g.rights) {
          const b = v.outputRange.toInclusiveRange();
          if (b && l.push({
            range: b,
            options: {
              className: "merge-editor-diff result",
              description: "Merge Editor",
              isWholeLine: !0
            }
          }), v.rangeMappings) for (const y of v.rangeMappings) l.push({
            range: y.outputRange,
            options: {
              className: "merge-editor-diff-word result",
              description: "Merge Editor"
            }
          });
        }
      }
      return l;
    }), this.editor.invokeWithinContext(s => {
      const o = s.get(Tn),
        a = g9b.bindTo(o);
      a.set(!0), this._register(en(() => a.reset()));
    }), this.htmlElements.gutterDiv.style.width = "5px", this.htmlElements.root.classList.add("result"), this._register(aw((s, o) => {
      this.checkboxesVisible.read(s) && o.add(new gAa(this.editor, this.htmlElements.gutterDiv, {
        getIntersectingGutterItems: (a, c) => [],
        createView: (a, c) => {
          throw new ld();
        }
      }));
    })), this._register(Kc(s => {
      const o = this.viewModel.read(s);
      o && (this.editor.setModel(o.model.resultTextModel), Cp(this.htmlElements.title, ...bS(k(7835, null))), Cp(this.htmlElements.description, ...bS(this._labelService.getUriLabel(o.model.resultTextModel.uri, {
        relative: !0
      }))));
    }));
    const r = this._register(new pm(this.htmlElements.detail));
    this._register(Kc(s => {
      const o = this.viewModel.read(s);
      if (!o) return;
      const a = o.model;
      if (!a) return;
      const c = a.unhandledConflictsCount.read(s),
        l = k(c === 1 ? 7836 : 7837, null, c);
      r.clear(), r.push({
        class: void 0,
        enabled: c > 0,
        id: "nextConflict",
        label: l,
        run() {
          o.model.telemetry.reportConflictCounterClicked(), o.goToNextModifiedBaseRange(u => !a.isHandled(u).read(void 0));
        },
        tooltip: c > 0 ? k(7838, null) : k(7839, null)
      });
    })), this._register(EZo(this.editor, this.decorations)), this._register(vAa(this, (s, o) => o.model.translateBaseRangeToResult(s))), this._register(t.createInstance(cQn, Le.MergeInputResultToolbar, this.htmlElements.toolbar));
  }
};
wAa = re([C(1, wt), C(2, pc), C(3, qt)], wAa);