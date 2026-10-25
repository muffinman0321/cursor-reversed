var NNb = class zfy extends at {
  constructor(e, n, i, r, s) {
    super(), this.editor = e, this.overlayWidgetId = `fixedZoneWidget-${zfy.counter++}`, this.widgetDomNode = wv("div.fixed-zone-widget").root, this.overlayWidget = {
      getId: () => this.overlayWidgetId,
      getDomNode: () => this.widgetDomNode,
      getPosition: () => null
    }, this.viewZoneId = n.addZone({
      domNode: document.createElement("div"),
      afterLineNumber: i,
      heightInPx: r,
      ordinal: 50001,
      onComputedHeight: o => {
        this.widgetDomNode.style.height = `${o}px`;
      },
      onDomNodeTop: o => {
        this.widgetDomNode.style.top = `${o}px`;
      }
    }), s.push(this.viewZoneId), this._register(sn.runAndSubscribe(this.editor.onDidLayoutChange, () => {
      this.widgetDomNode.style.left = this.editor.getLayoutInfo().contentLeft + "px";
    })), this.editor.addOverlayWidget(this.overlayWidget), this._register({
      dispose: () => {
        this.editor.removeOverlayWidget(this.overlayWidget);
      }
    });
  }
};
NNb.counter = 0;
var FyI = NNb,
  UXc = class extends at {
    constructor(t) {
      super(), this._editor = t, this._register(this._editor.onDidChangeConfiguration(e => {
        (e.hasChanged(52) || e.hasChanged(19) || e.hasChanged(18)) && this._updateLensStyle();
      })), this._styleClassName = "_conflictActionsFactory_" + sR(this._editor.getId()).toString(16), this._styleElement = mP(Zoi(this._editor.getContainerDomNode()) ? this._editor.getContainerDomNode() : void 0, void 0, this._store), this._updateLensStyle();
    }
    _updateLensStyle() {
      const {
          codeLensHeight: t,
          fontSize: e
        } = this._getLayoutInfo(),
        n = this._editor.getOption(18),
        i = this._editor.getOption(52),
        r = `--codelens-font-family${this._styleClassName}`,
        s = `--codelens-font-features${this._styleClassName}`;
      let o = `
		.${this._styleClassName} { line-height: ${t}px; font-size: ${e}px; padding-right: ${Math.round(e * .5)}px; font-feature-settings: var(${s}) }
		.monaco-workbench .${this._styleClassName} span.codicon { line-height: ${t}px; font-size: ${e}px; }
		`;
      n && (o += `${this._styleClassName} { font-family: var(${r}), ${W3.fontFamily}}`), this._styleElement.textContent = o, this._editor.getContainerDomNode().style?.setProperty(r, n ?? "inherit"), this._editor.getContainerDomNode().style?.setProperty(s, i.fontFeatureSettings);
    }
    _getLayoutInfo() {
      const t = Math.max(1.3, this._editor.getOption(68) / this._editor.getOption(54));
      let e = this._editor.getOption(19);
      return (!e || e < 5) && (e = this._editor.getOption(54) * .9 | 0), {
        fontSize: e,
        codeLensHeight: e * t | 0
      };
    }
    createWidget(t, e, n, i) {
      const r = this._getLayoutInfo();
      return new UyI(this._editor, t, e, r.codeLensHeight + 2, this._styleClassName, n, i);
    }
  },
  ByI = class {
    constructor(t, e) {
      this.viewModel = t, this.modifiedBaseRange = e, this.itemsInput1 = this.getItemsInput(1), this.itemsInput2 = this.getItemsInput(2), this.resultItems = ea(this, n => {
        const i = this.viewModel,
          r = this.modifiedBaseRange,
          s = i.model.getState(r).read(n),
          o = i.model,
          a = [];
        if (s.kind === DL.unrecognized) a.push({
          text: D(7811, null),
          tooltip: D(7812, null)
        });else if (s.kind === DL.base) a.push({
          text: D(7813, null),
          tooltip: D(7814, null)
        });else {
          const c = [];
          s.includesInput1 && c.push(o.input1.title), s.includesInput2 && c.push(o.input2.title), s.kind === DL.both && s.firstInput === 2 && c.reverse(), a.push({
            text: `${c.join(" + ")}`
          });
        }
        const l = [];
        return s.includesInput1 && l.push(iNt(D(7815, null, o.input1.title), async () => {
          vf(c => {
            o.setState(r, s.withInputValue(1, !1), !0, c), o.telemetry.reportRemoveInvoked(1, s.includesInput(2));
          });
        }, D(7816, null, o.input1.title))), s.includesInput2 && l.push(iNt(D(7817, null, o.input2.title), async () => {
          vf(c => {
            o.setState(r, s.withInputValue(2, !1), !0, c), o.telemetry.reportRemoveInvoked(2, s.includesInput(1));
          });
        }, D(7818, null, o.input2.title))), s.kind === DL.both && s.firstInput === 2 && l.reverse(), a.push(...l), s.kind === DL.unrecognized && a.push(iNt(D(7819, null), async () => {
          vf(c => {
            o.setState(r, vq.base, !0, c), o.telemetry.reportResetToBaseInvoked();
          });
        }, D(7820, null))), a;
      }), this.isEmpty = ea(this, n => this.itemsInput1.read(n).length + this.itemsInput2.read(n).length + this.resultItems.read(n).length === 0), this.inputIsEmpty = ea(this, n => this.itemsInput1.read(n).length + this.itemsInput2.read(n).length === 0);
    }
    getItemsInput(t) {
      return ea(e => {
        const n = this.viewModel,
          i = this.modifiedBaseRange;
        if (!n.model.hasBaseRange(i)) return [];
        const r = n.model.getState(i).read(e),
          s = n.model.isHandled(i).read(e),
          o = n.model,
          a = [],
          l = t === 1 ? n.model.input1 : n.model.input2,
          c = n.showNonConflictingChanges.read(e);
        if (!i.isConflicting && s && !c) return [];
        const u = t === 1 ? 2 : 1;
        if (r.kind !== DL.unrecognized && !r.isInputIncluded(t)) {
          if (!r.isInputIncluded(u) || !this.viewModel.shouldUseAppendInsteadOfAccept.read(e)) {
            if (a.push(iNt(D(7800, null, l.title), async () => {
              vf(d => {
                o.setState(i, r.withInputValue(t, !0, !1), t, d), o.telemetry.reportAcceptInvoked(t, r.includesInput(u));
              });
            }, D(7801, null, l.title))), i.canBeCombined) {
              const d = i.isOrderRelevant ? D(7802, null, l.title) : D(7803, null);
              a.push(iNt(d, async () => {
                vf(h => {
                  o.setState(i, vq.base.withInputValue(t, !0).withInputValue(u, !0, !0), !0, h), o.telemetry.reportSmartCombinationInvoked(r.includesInput(u));
                });
              }, D(7804, null)));
            }
          } else a.push(iNt(D(7805, null, l.title), async () => {
            vf(d => {
              o.setState(i, r.withInputValue(t, !0, !1), t, d), o.telemetry.reportAcceptInvoked(t, r.includesInput(u));
            });
          }, D(7806, null, l.title))), i.canBeCombined && a.push(iNt(D(7807, null, l.title), async () => {
            vf(d => {
              o.setState(i, r.withInputValue(t, !0, !0), t, d), o.telemetry.reportSmartCombinationInvoked(r.includesInput(u));
            });
          }, D(7808, null)));
          o.isInputHandled(i, t).read(e) || a.push(iNt(D(7809, null), async () => {
            vf(d => {
              o.setInputHandled(i, t, !0, d);
            });
          }, D(7810, null)));
        }
        return a;
      });
    }
  };
function iNt(t, e, n) {
  return {
    text: t,
    action: e,
    tooltip: n
  };
}
var UyI = class extends FyI {
  constructor(t, e, n, i, r, s, o) {
    super(t, e, n, i, o), this._domNode = wv("div.merge-editor-conflict-actions").root, this.widgetDomNode.appendChild(this._domNode), this._domNode.classList.add(r), this._register(eh(a => {
      const l = s.read(a);
      this.setState(l);
    }));
  }
  setState(t) {
    const e = [];
    let n = !0;
    for (const i of t) {
      n ? n = !1 : e.push(wi("span", void 0, "\xA0|\xA0"));
      const r = O6(i.text);
      i.action ? e.push(wi("a", {
        title: i.tooltip,
        role: "button",
        onclick: () => i.action()
      }, ...r)) : e.push(wi("span", {
        title: i.tooltip
      }, ...r));
    }
    yE(this._domNode, ...e);
  }
};
E(), ho(), gE(), Eo(), qc(), Js(), tRe();
function jyI(t) {
  const e = LNb(t.input1Diffs.flatMap(a => a.rangeMappings), t.baseRange.toRange(), t.input1Range.toRange()),
    n = LNb(t.input2Diffs.flatMap(a => a.rangeMappings), t.baseRange.toRange(), t.input2Range.toRange()),
    i = $yI(e, n);
  let r = [];
  r.push([t.input1Range.startLineNumber - 1, t.baseRange.startLineNumber - 1, t.input2Range.startLineNumber - 1]);
  function s(a) {
    return a.every(l => l !== void 0);
  }
  for (const a of i) {
    const l = [a.output1Pos?.lineNumber, a.inputPos.lineNumber, a.output2Pos?.lineNumber],
      c = s(l);
    let u = !0;
    if (c) {
      const d = !r.some(h => s(h) && h.some((p, f) => p !== void 0 && p === l[f]));
      d && (r = r.filter(h => !h.some((p, f) => p !== void 0 && p === l[f]))), u = d;
    } else u = !r.some(h => h.some((p, f) => p !== void 0 && p === l[f]));
    u ? r.push(l) : a.length.isGreaterThan(new N6(1, 0)) && r.push([a.output1Pos ? a.output1Pos.lineNumber + 1 : void 0, a.inputPos.lineNumber + 1, a.output2Pos ? a.output2Pos.lineNumber + 1 : void 0]);
  }
  const o = [t.input1Range.endLineNumberExclusive, t.baseRange.endLineNumberExclusive, t.input2Range.endLineNumberExclusive];
  return r = r.filter(a => a.every((l, c) => l !== o[c])), r.push(o), Rde(() => s$e(r.map(a => a[0]).filter(Ym), (a, l) => a < l) && s$e(r.map(a => a[1]).filter(Ym), (a, l) => a <= l) && s$e(r.map(a => a[2]).filter(Ym), (a, l) => a < l) && r.every(a => a.filter(Ym).length >= 2)), r;
}
function LNb(t, e, n) {
  const i = [];
  let r = e.getStartPosition(),
    s = n.getStartPosition();
  for (const a of t) {
    const l = new zrn(zt.fromPositions(r, a.inputRange.getStartPosition()), zt.fromPositions(s, a.outputRange.getStartPosition()));
    Rde(() => Jzs(l.inputRange).equals(Jzs(l.outputRange))), l.inputRange.isEmpty() || i.push(l), r = a.inputRange.getEndPosition(), s = a.outputRange.getEndPosition();
  }
  const o = new zrn(zt.fromPositions(r, e.getEndPosition()), zt.fromPositions(s, n.getEndPosition()));
  return Rde(() => Jzs(o.inputRange).equals(Jzs(o.outputRange))), o.inputRange.isEmpty() || i.push(o), i;
}
function $yI(t, e) {
  const n = [],
    i = [];
  for (const [o, a] of [[0, t], [1, e]]) for (const l of a) i.push({
    input: o,
    start: !0,
    inputPos: l.inputRange.getStartPosition(),
    outputPos: l.outputRange.getStartPosition()
  }), i.push({
    input: o,
    start: !1,
    inputPos: l.inputRange.getEndPosition(),
    outputPos: l.outputRange.getEndPosition()
  });
  i.sort(x6(o => o.inputPos, rr.compare));
  const r = [void 0, void 0];
  let s;
  for (const o of i) {
    if (s && r.some(a => !!a)) {
      const a = qfb(s, o.inputPos);
      a.isZero() || (n.push({
        inputPos: s,
        length: a,
        output1Pos: r[0],
        output2Pos: r[1]
      }), r[0] && (r[0] = c7c(r[0], a)), r[1] && (r[1] = c7c(r[1], a)));
    }
    r[o.input] = o.start ? o.outputPos : void 0, s = o.inputPos;
  }
  return n;
}
var HyI = class {
    constructor(t, e, n) {
      this.input1Editor = t, this.input2Editor = e, this.resultEditor = n, this.conflictActionsFactoryInput1 = new UXc(this.input1Editor), this.conflictActionsFactoryInput2 = new UXc(this.input2Editor), this.conflictActionsFactoryResult = new UXc(this.resultEditor);
    }
    computeViewZones(t, e, n) {
      let i = 0,
        r = 0,
        s = 0,
        o = 0;
      const a = [],
        l = [],
        c = [],
        u = [],
        d = e.model,
        h = d.baseResultDiffs.read(t),
        p = Wfb(d.modifiedBaseRanges.read(t), h, (y, S) => y.baseRange.touches(S.inputRange) ? Ade.neitherLessOrGreaterThan : xre.compareByStart(y.baseRange, S.inputRange)),
        f = n.codeLensesVisible,
        g = n.showNonConflictingChanges;
      let _, b;
      for (const y of p) {
        if (f && y.left && (y.left.isConflicting || g || !d.isHandled(y.left).read(t))) {
          const w = new ByI(e, y.left);
          (n.shouldAlignResult || !w.inputIsEmpty.read(t)) && (a.push(new $Xc(this.conflictActionsFactoryInput1, y.left.input1Range.startLineNumber - 1, w.itemsInput1)), l.push(new $Xc(this.conflictActionsFactoryInput2, y.left.input2Range.startLineNumber - 1, w.itemsInput2)), n.shouldAlignBase && c.push(new GyI(y.left.baseRange.startLineNumber - 1, 16)));
          const T = y.left.baseRange.startLineNumber + (b?.resultingDeltaFromOriginalToModified ?? 0) - 1;
          u.push(new $Xc(this.conflictActionsFactoryResult, T, w.resultItems));
        }
        const S = y.rights.at(-1);
        S && (b = S);
        let k;
        y.left ? (k = jyI(y.left).map(w => ({
          input1Line: w[0],
          baseLine: w[1],
          input2Line: w[2],
          resultLine: void 0
        })), _ = y.left, k[k.length - 1].resultLine = y.left.baseRange.endLineNumberExclusive + (b ? b.resultingDeltaFromOriginalToModified : 0)) : k = [{
          baseLine: S.inputRange.endLineNumberExclusive,
          input1Line: S.inputRange.endLineNumberExclusive + (_ ? _.input1Range.endLineNumberExclusive - _.baseRange.endLineNumberExclusive : 0),
          input2Line: S.inputRange.endLineNumberExclusive + (_ ? _.input2Range.endLineNumberExclusive - _.baseRange.endLineNumberExclusive : 0),
          resultLine: S.outputRange.endLineNumberExclusive
        }];
        for (const {
          input1Line: w,
          baseLine: T,
          input2Line: I,
          resultLine: A
        } of k) {
          if (!n.shouldAlignBase && (w === void 0 || I === void 0)) continue;
          const P = w !== void 0 ? w + i : -1,
            M = I !== void 0 ? I + r : -1,
            N = T + s,
            O = A !== void 0 ? A + o : -1,
            U = Math.max(n.shouldAlignBase ? N : 0, P, M, n.shouldAlignResult ? O : 0);
          if (w !== void 0) {
            const j = U - P;
            j > 0 && (a.push(new xQs(w - 1, j)), i += j);
          }
          if (I !== void 0) {
            const j = U - M;
            j > 0 && (l.push(new xQs(I - 1, j)), r += j);
          }
          if (n.shouldAlignBase) {
            const j = U - N;
            j > 0 && (c.push(new xQs(T - 1, j)), s += j);
          }
          if (n.shouldAlignResult && A !== void 0) {
            const j = U - O;
            j > 0 && (u.push(new xQs(A - 1, j)), o += j);
          }
        }
      }
      return new WyI(a, l, c, u);
    }
  },
  WyI = class {
    constructor(t, e, n, i) {
      this.input1ViewZones = t, this.input2ViewZones = e, this.baseViewZones = n, this.resultViewZones = i;
    }
  },
  jXc = class {},
  xQs = class extends jXc {
    constructor(t, e) {
      super(), this.afterLineNumber = t, this.heightInLines = e;
    }
    create(t, e, n) {
      e.push(t.addZone({
        afterLineNumber: this.afterLineNumber,
        heightInLines: this.heightInLines,
        domNode: wi("div.diagonal-fill")
      }));
    }
  },
  GyI = class extends jXc {
    constructor(t, e) {
      super(), this.afterLineNumber = t, this.heightPx = e;
    }
    create(t, e, n) {
      e.push(t.addZone({
        afterLineNumber: this.afterLineNumber,
        heightInPx: this.heightPx,
        domNode: wi("div.conflict-actions-placeholder")
      }));
    }
  },
  $Xc = class extends jXc {
    constructor(t, e, n) {
      super(), this.conflictActionsFactory = t, this.lineNumber = e, this.items = n;
    }
    create(t, e, n) {
      n.add(this.conflictActionsFactory.createWidget(t, this.lineNumber, this.items, e));
    }
  };
E(), pb(), Lt(), Ip(), L2();
var qyI = bn("settings.headerForeground", {
    light: "#444444",
    dark: "#e7e7e7",
    hcDark: "#ffffff",
    hcLight: "#292929"
  }, D(8808, null)),
  EGR = bn("settings.settingsHeaderHoverForeground", lu(qyI, .7), D(8809, null)),
  IGR = bn("settings.modifiedItemIndicator", {
    light: new hs(new ca(102, 175, 224)),
    dark: new hs(new ca(12, 125, 157)),
    hcDark: new hs(new ca(0, 73, 122)),
    hcLight: new hs(new ca(102, 175, 224))
  }, D(8810, null)),
  xGR = bn("settings.headerBorder", k9e, D(8811, null)),
  zyI = bn("settings.sashBorder", k9e, D(8812, null)),
  AGR = bn("settings.dropdownBackground", u_n, D(8813, null)),
  RGR = bn("settings.dropdownForeground", jai, D(8814, null)),
  PGR = bn("settings.dropdownBorder", $ai, D(8815, null)),
  MGR = bn("settings.dropdownListBorder", Pai, D(8816, null)),
  DGR = bn("settings.checkboxBackground", XKo, D(8817, null)),
  NGR = bn("settings.checkboxForeground", QKo, D(8818, null)),
  LGR = bn("settings.checkboxBorder", ZKo, D(8819, null)),
  OGR = bn("settings.textInputBackground", a_n, D(8820, null)),
  FGR = bn("settings.textInputForeground", Uai, D(8821, null)),
  BGR = bn("settings.textInputBorder", Qyt, D(8822, null)),
  UGR = bn("settings.numberInputBackground", a_n, D(8823, null)),
  jGR = bn("settings.numberInputForeground", Uai, D(8824, null)),
  $GR = bn("settings.numberInputBorder", Qyt, D(8825, null)),
  HGR = bn("settings.focusedRowBackground", {
    dark: lu(vnt, .6),
    light: lu(vnt, .6),
    hcDark: null,
    hcLight: null
  }, D(8826, null)),
  WGR = bn("settings.rowHoverBackground", {
    dark: lu(vnt, .3),
    light: lu(vnt, .3),
    hcDark: null,
    hcLight: null
  }, D(8827, null)),
  GGR = bn("settings.focusedRowBorder", rhe, D(8828, null));
Nd(), LF(), $o(), E(), qn(), AW(), N6e(), gu(), vs(), Ve(), aF(), Qc(), Da(), Eo(), Jw(), Lt(), ss(), ur(), wg(), kt(), pM();
var AQs = class extends LXc {
  constructor(t, e, n, i, r) {
    super(n, e, r), this.inputNumber = t, this.otherInputNumber = this.inputNumber === 1 ? 2 : 1, this.modifiedBaseRangeGutterItemInfos = A8({
      debugName: `input${this.inputNumber}.modifiedBaseRangeGutterItemInfos`
    }, s => {
      const o = this.viewModel.read(s);
      if (!o) return [];
      const a = o.model,
        l = this.inputNumber,
        c = o.showNonConflictingChanges.read(s);
      return a.modifiedBaseRanges.read(s).filter(u => u.getInputDiffs(this.inputNumber).length > 0 && (c || u.isConflicting || !a.isHandled(u).read(s))).map((u, d) => new VyI(d.toString(), u, l, o));
    }), this.decorations = A8({
      debugName: `input${this.inputNumber}.decorations`
    }, s => {
      const o = this.viewModel.read(s);
      if (!o) return [];
      const a = o.model,
        l = (this.inputNumber === 1 ? a.input1 : a.input2).textModel,
        c = o.activeModifiedBaseRange.read(s),
        u = new Array(),
        d = o.showNonConflictingChanges.read(s),
        h = this.showDeletionMarkers.read(s),
        f = !(o.baseCodeEditorView.read(s) !== void 0 && o.baseShowDiffAgainst.read(s) === this.inputNumber) && this.useSimplifiedDecorations.read(s);
      for (const g of a.modifiedBaseRanges.read(s)) {
        const _ = g.getInputRange(this.inputNumber);
        if (!_) continue;
        const b = ["merge-editor-block"];
        let y = [0, 0, 0, 0];
        const S = a.isInputHandled(g, this.inputNumber).read(s);
        S && b.push("handled"), g === c && (b.push("focused"), y = [0, 2, 0, 2]), g.isConflicting && b.push("conflicting");
        const k = this.inputNumber === 1 ? "input i1" : "input i2";
        if (b.push(k), !(!g.isConflicting && !d && S) && (f && !S && b.push("use-simplified-decorations"), u.push({
          range: _.toInclusiveRangeOrEmpty(),
          options: {
            showIfCollapsed: !0,
            blockClassName: b.join(" "),
            blockPadding: y,
            blockIsAfterEnd: _.startLineNumber > l.getLineCount(),
            description: "Merge Editor",
            minimap: {
              position: 2,
              color: {
                id: S ? Xjn : Qjn
              }
            },
            overviewRuler: g.isConflicting ? {
              position: aO.Center,
              color: {
                id: S ? Xjn : Qjn
              }
            } : void 0
          }
        }), !f && (g.isConflicting || !a.isHandled(g).read(s)))) {
          const w = g.getInputDiffs(this.inputNumber);
          for (const T of w) {
            const I = T.outputRange.toInclusiveRange();
            if (I && u.push({
              range: I,
              options: {
                className: `merge-editor-diff ${k}`,
                description: "Merge Editor",
                isWholeLine: !0
              }
            }), T.rangeMappings) for (const A of T.rangeMappings) (h || !A.outputRange.isEmpty()) && u.push({
              range: A.outputRange,
              options: {
                className: A.outputRange.isEmpty() ? `merge-editor-diff-empty-word ${k}` : `merge-editor-diff-word ${k}`,
                description: "Merge Editor",
                showIfCollapsed: !0
              }
            });
          }
        }
      }
      return u;
    }), this.htmlElements.root.classList.add("input"), this._register(new NXc(this.editor, this.htmlElements.gutterDiv, {
      getIntersectingGutterItems: (s, o) => this.checkboxesVisible.read(o) ? this.modifiedBaseRangeGutterItemInfos.read(o) : [],
      createView: (s, o) => new KyI(s, o, i)
    })), this._register(OXc(this, (s, o) => o.model.translateBaseRangeToInput(this.inputNumber, s))), this._register(n.createInstance(aXi, t === 1 ? Nt.MergeInput1Toolbar : Nt.MergeInput2Toolbar, this.htmlElements.toolbar)), this._register(Pyt({
      debugName: `input${this.inputNumber}: update labels & text model`
    }, s => {
      const o = this.viewModel.read(s);
      if (!o) return;
      this.editor.setModel(this.inputNumber === 1 ? o.model.input1.textModel : o.model.input2.textModel);
      const a = this.inputNumber === 1 ? o.model.input1.title || D(7824, null) : o.model.input2.title || D(7825, null),
        l = this.inputNumber === 1 ? o.model.input1.description : o.model.input2.description,
        c = this.inputNumber === 1 ? o.model.input1.detail : o.model.input2.detail;
      yE(this.htmlElements.title, ...O6(a)), yE(this.htmlElements.description, ...(l ? O6(l) : [])), yE(this.htmlElements.detail, ...(c ? O6(c) : []));
    })), this._register(s7c(this.editor, this.decorations));
  }
};
AQs = Ae([F(2, _n), F(3, Og), F(4, fi)], AQs);
var VyI = class {
    constructor(t, e, n, i) {
      this.id = t, this.baseRange = e, this.inputNumber = n, this.viewModel = i, this.model = this.viewModel.model, this.range = this.baseRange.getInputRange(this.inputNumber), this.enabled = this.model.isUpToDate, this.toggleState = ea(this, r => {
        const s = this.model.getState(this.baseRange).read(r).getInput(this.inputNumber);
        return s === 2 && !this.baseRange.isOrderRelevant ? 1 : s;
      }), this.state = ea(this, r => {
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
    setState(t, e) {
      this.viewModel.setState(this.baseRange, this.model.getState(this.baseRange).get().withInputValue(this.inputNumber, t), e, this.inputNumber);
    }
    toggleBothSides() {
      vf(t => {
        const e = this.model.getState(this.baseRange).get();
        this.model.setState(this.baseRange, e.toggle(this.inputNumber).toggle(this.inputNumber === 1 ? 2 : 1), !0, t);
      });
    }
    getContextMenuActions() {
      const t = this.model.getState(this.baseRange).get(),
        e = this.model.isHandled(this.baseRange).get(),
        n = s => {
          vf(o => this.viewModel.setState(this.baseRange, s, o, this.inputNumber));
        };
      function i(s, o, a, l) {
        const c = new rl(s, o, void 0, !0, () => {
          n(a);
        });
        return c.checked = l, c;
      }
      const r = t.includesInput1 && t.includesInput2;
      return [this.baseRange.input1Diffs.length > 0 ? i("mergeEditor.acceptInput1", D(7826, null, this.model.input1.title), t.toggle(1), t.includesInput1) : void 0, this.baseRange.input2Diffs.length > 0 ? i("mergeEditor.acceptInput2", D(7827, null, this.model.input2.title), t.toggle(2), t.includesInput2) : void 0, this.baseRange.isConflicting ? o7c(i("mergeEditor.acceptBoth", D(7828, null), t.withInputValue(1, !r).withInputValue(2, !r), r), {
        enabled: this.baseRange.canBeCombined
      }) : void 0, new Qh(), this.baseRange.isConflicting ? o7c(i("mergeEditor.swap", D(7829, null), t.swap(), !1), {
        enabled: !t.kind && (!r || this.baseRange.isOrderRelevant)
      }) : void 0, o7c(new rl("mergeEditor.markAsHandled", D(7830, null), void 0, !0, () => {
        vf(s => {
          this.model.setHandled(this.baseRange, !e, s);
        });
      }), {
        checked: e
      })].filter(Ym);
    }
  },
  KyI = class extends at {
    constructor(t, e, n) {
      super(), this.isMultiLine = Sc(this, !1), this.item = Sc(this, t);
      const i = new fhe({
        isChecked: !1,
        title: "",
        icon: yt.check,
        ...CHe
      });
      i.domNode.classList.add("accept-conflict-group"), this._register(si(i.domNode, Mr.MOUSE_DOWN, r => {
        const s = this.item.get();
        s && (r.button === 2 ? (r.stopPropagation(), r.preventDefault(), n.showContextMenu({
          getAnchor: () => i.domNode,
          getActions: () => s.getContextMenuActions()
        })) : r.button === 1 && (r.stopPropagation(), r.preventDefault(), s.toggleBothSides()));
      })), this._register(eh(r => {
        const s = this.item.read(r),
          o = s.toggleState.read(r),
          l = {
            0: {
              icon: void 0,
              checked: !1,
              title: D(7831, null)
            },
            3: {
              icon: yt.circleFilled,
              checked: !1,
              title: D(7832, null)
            },
            1: {
              icon: yt.check,
              checked: !0,
              title: D(7833, null)
            },
            2: {
              icon: yt.checkAll,
              checked: !0,
              title: D(7834, null)
            }
          }[o];
        i.setIcon(l.icon), i.checked = l.checked, i.setTitle(l.title), s.enabled.read(r) ? i.enable() : i.disable();
      })), this._register(eh(r => {
        const s = this.item.read(r).state.read(r),
          o = ["merge-accept-gutter-marker", s.handled && "handled", s.focused && "focused", this.isMultiLine.read(r) ? "multi-line" : "single-line"];
        e.className = o.filter(a => typeof a == "string").join(" ");
      })), this._register(i.onChange(() => {
        vf(r => {
          this.item.get().setState(i.checked, r);
        });
      })), e.appendChild(wv("div.background", [lyr]).root), e.appendChild(this.checkboxDiv = wv("div.checkbox", [wv("div.checkbox-background", [i.domNode])]).root);
    }
    layout(t, e, n, i) {
      const r = this.checkboxDiv.clientHeight,
        s = e / 2 - r / 2,
        o = r;
      let a = t + s;
      const l = [o, n + i - o - r],
        c = [t + o, t + e - r - o];
      c[0] < c[1] && (a = R1(a, l[0], l[1]), a = R1(a, c[0], c[1])), this.checkboxDiv.style.top = `${a - t}px`, vf(u => {
        this.isMultiLine.set(e > 30, u);
      });
    }
    update(t) {
      vf(e => {
        this.item.set(t, e);
      });
    }
  };
E(), qn(), FT(), AW(), ho(), bi(), Ve(), Qc(), Jw(), Lt(), ss(), ur(), Vi(), kt(), Xf();
var HXc = class extends LXc {
  constructor(t, e, n, i) {
    super(e, t, i), this._labelService = n, this.decorations = ea(this, s => {
      const o = this.viewModel.read(s);
      if (!o) return [];
      const a = o.model,
        l = a.resultTextModel,
        c = new Array(),
        u = Wfb(a.modifiedBaseRanges.read(s), a.baseResultDiffs.read(s), (p, f) => p.baseRange.touches(f.inputRange) ? Ade.neitherLessOrGreaterThan : xre.compareByStart(p.baseRange, f.inputRange)),
        d = o.activeModifiedBaseRange.read(s),
        h = o.showNonConflictingChanges.read(s);
      for (const p of u) {
        const f = p.left;
        if (f) {
          const g = ["merge-editor-block"];
          let _ = [0, 0, 0, 0];
          const b = a.isHandled(f).read(s);
          if (b && g.push("handled"), f === d && (g.push("focused"), _ = [0, 2, 0, 2]), f.isConflicting && g.push("conflicting"), g.push("result"), !f.isConflicting && !h && b) continue;
          const y = a.getLineRangeInResult(f.baseRange, s);
          c.push({
            range: y.toInclusiveRangeOrEmpty(),
            options: {
              showIfCollapsed: !0,
              blockClassName: g.join(" "),
              blockPadding: _,
              blockIsAfterEnd: y.startLineNumber > l.getLineCount(),
              description: "Result Diff",
              minimap: {
                position: 2,
                color: {
                  id: b ? Xjn : Qjn
                }
              },
              overviewRuler: f.isConflicting ? {
                position: aO.Center,
                color: {
                  id: b ? Xjn : Qjn
                }
              } : void 0
            }
          });
        }
        if (!f || f.isConflicting) for (const g of p.rights) {
          const _ = g.outputRange.toInclusiveRange();
          if (_ && c.push({
            range: _,
            options: {
              className: "merge-editor-diff result",
              description: "Merge Editor",
              isWholeLine: !0
            }
          }), g.rangeMappings) for (const b of g.rangeMappings) c.push({
            range: b.outputRange,
            options: {
              className: "merge-editor-diff-word result",
              description: "Merge Editor"
            }
          });
        }
      }
      return c;
    }), this.editor.invokeWithinContext(s => {
      const o = s.get(Dr),
        a = m0E.bindTo(o);
      a.set(!0), this._register(On(() => a.reset()));
    }), this.htmlElements.gutterDiv.style.width = "5px", this.htmlElements.root.classList.add("result"), this._register(BI((s, o) => {
      this.checkboxesVisible.read(s) && o.add(new NXc(this.editor, this.htmlElements.gutterDiv, {
        getIntersectingGutterItems: (a, l) => [],
        createView: (a, l) => {
          throw new Ph();
        }
      }));
    })), this._register(eh(s => {
      const o = this.viewModel.read(s);
      o && (this.editor.setModel(o.model.resultTextModel), yE(this.htmlElements.title, ...O6(D(7835, null))), yE(this.htmlElements.description, ...O6(this._labelService.getUriLabel(o.model.resultTextModel.uri, {
        relative: !0
      }))));
    }));
    const r = this._register(new cR(this.htmlElements.detail));
    this._register(eh(s => {
      const o = this.viewModel.read(s);
      if (!o) return;
      const a = o.model;
      if (!a) return;
      const l = a.unhandledConflictsCount.read(s),
        c = D(l === 1 ? 7836 : 7837, null, l);
      r.clear(), r.push({
        class: void 0,
        enabled: l > 0,
        id: "nextConflict",
        label: c,
        run() {
          o.model.telemetry.reportConflictCounterClicked(), o.goToNextModifiedBaseRange(u => !a.isHandled(u).read(void 0));
        },
        tooltip: l > 0 ? D(7838, null) : D(7839, null)
      });
    })), this._register(s7c(this.editor, this.decorations)), this._register(OXc(this, (s, o) => o.model.translateBaseRangeToResult(s))), this._register(e.createInstance(aXi, Nt.MergeInputResultToolbar, this.htmlElements.toolbar));
  }
};
HXc = Ae([F(1, _n), F(2, Kp), F(3, fi)], HXc);