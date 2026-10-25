V5a = re([C(0, ic), C(1, Co), C(2, wc), C(3, Wn), C(4, F5a), C(5, ei), C(6, XQo), C(7, Xs), C(8, A1), C(9, jh), C(10, Uoe), C(11, tT), C(12, wt), C(13, yp), C(14, CS), C(15, wUn), C(16, A5a), C(17, sl), C(18, LH), C(19, hn), C(20, qt), C(21, ntt), C(22, bC), C(23, oH), C(24, Oc), C(25, BGm), C(26, UGm), C(27, D1), C(28, itt), C(29, nr), C(30, iP), C(31, Tn), C(32, Yr), C(33, ju), C(34, QD), C(35, _n), C(36, Yo), C(37, zr), C(38, U8), C(39, BR)], V5a), un(D2, V5a, 2);
var tow = class extends Ka {
  constructor() {
    super({
      id: dMe,
      label: "Accept Cursor Tab Suggestion",
      alias: "Accept Cursor Tab Suggestion",
      precondition: he.equals(H5a, !0),
      kbOpts: {
        primary: ve.Tab,
        weight: 500
      }
    });
  }
  async run(e, t) {
    const n = e.get(Tn),
      i = Hti.getValue(n),
      r = Wti.getValue(n);
    if (i && !r) {
      e.get(ntt).setPreviewVisible(!0);
      return;
    }
    await e.get(D2).handleTabAction();
  }
};
function now(e) {
  if (e === "searchView" || e === "problemsView") return !0;
  if (e === void 0) return !1;
  {
    const t = e;
    return !1;
  }
}
vo(tow), I(), ENe(), we(), lT(), ea(), Na(), di(), nt(), Dv(), RA(), qp(), ya(), hi(), Mn(), kd(), jl(), J$(), Ui(), xo(), I(), we(), Jt(), us(), Sn(), ao(), xo();
var han = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._editor = e, this._decorationId = t, this._configurationService = i, this._keybindingService = r, this._id = "cursorPredictionHintLineWidget." + Math.random().toString(36).substring(2, 15), this._domNode = ze("span.cursor-prediction-hint-line-widget"), this._textDomNode = ze("span", {}), this._tabKeyNode = ze("span.tab-key", {}), Ze(this._textDomNode, this._tabKeyNode), Ze(this._textDomNode, ze("span.jump-to-edit", {}, "to jump here")), this._register(this._keybindingService.onDidUpdateKeybindings(() => {
      const o = this._keybindingService.lookupKeybinding(dMe)?.getLabel();
      this._tabKeybinding = o ?? void 0, this.updateTabKeyText();
    }));
    const s = this._keybindingService.lookupKeybinding(dMe)?.getLabel();
    this._tabKeybinding = s ?? void 0, this.updateTabKeyText(), Ze(this._domNode, this._textDomNode), this._domNode.classList.add("fancy"), this._domNode.style.height = this._editor.getOption(68) - 2 + "px", this._textDomNode.style.fontSize = this._editor.getOption(54) - 2 + "px", this._register(this._configurationService.onDidChangeConfiguration(o => {
      o.affectsConfiguration("editor.lineHeight") && (this._domNode.style.height = this._editor.getOption(68) + "px"), o.affectsConfiguration("editor.fontSize") && (this._textDomNode.style.fontSize = this._editor.getOption(54) - 2 + "px");
    })), this.updateMarginLeft2(), this._editor.addContentWidget(this), this._register(this._editor.onDidScrollChange(() => {
      this._editor.layoutContentWidget(this);
    })), this._register(this._editor.onDidLayoutChange(() => {
      this._editor.layoutContentWidget(this);
    }));
  }
  highlight() {
    this._domNode.classList.add("highlight");
  }
  unhighlight() {
    this._domNode.classList.remove("highlight");
  }
  updateTabKeyText() {
    this._tabKeyNode.textContent = (this._tabKeybinding ?? "tab").toUpperCase();
  }
  dispose() {
    super.dispose(), this._editor.removeContentWidget(this), this._domNode.remove();
  }
  hide() {
    this._editor.removeContentWidget(this);
  }
  updateMarginLeft2() {
    const e = this._editor.getModel();
    if (e === null) return;
    const t = e.getDecorationRange(this._decorationId);
    if (t === null) return;
    const n = e.getLineContent(t.startLineNumber);
    n !== null && (this._textDomNode.style.marginLeft = n.length === 0 ? "2px" : "0.5rem");
  }
  show() {
    this._editor.addContentWidget(this), this._editor.layoutContentWidget(this);
  }
  getId() {
    return this._id;
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    const e = this._editor.getModel();
    if (e === null) return null;
    const t = e.getDecorationRange(this._decorationId);
    if (t === null) return null;
    const n = e.getLineContent(t.startLineNumber),
      i = Math.max(n.length + 2, t.endColumn);
    return {
      position: {
        lineNumber: t.startLineNumber,
        column: i
      },
      preference: [0]
    };
  }
  updateMarginLeft(e) {}
};
han._posPref = [0], han = re([C(2, Gr), C(3, qt), C(4, Yr)], han), M1(), I(), we(), Jt(), nt(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), xo(), Ar(), Qt(), rr(), Wi(), Yy(), ea(), _0(), qEe(), wae();
var iow = Et("<div><div class=cursorPredictionOutOfRangeIndicator><div></div><div class=cursorPredictionOutOfRangeIndicatorMinimized>"),
  YGm = Et("<span class=tab-key>"),
  row = Et("<span class=jump-to-edit> to go back"),
  sow = Et("<span class=jump-to-edit>to "),
  oow = Et("<div><span class=file-path>"),
  aow = Et("<span>"),
  cow = .9,
  XGm = "workbench.action.navigateBack";
function low(e) {
  const t = xr(),
    n = t.contextKeyService,
    i = t.instantiationService.invokeFunction(G => G.get(ntt)),
    [r, s] = $t("top"),
    [o, a] = $t(!1),
    c = UN(dMe),
    l = UN(XGm),
    [u, h] = $t(!1),
    [p, g] = $t(void 0),
    [f, v] = $t(!1);
  let b, y, w, E, x;
  sn(() => {
    b = Hti.bindTo(n), y = Wti.bindTo(n);
  }), sn(() => {
    if (!b || !e.editor) return;
    const G = t.codeEditorService.getActiveCodeEditor()?.getId(),
      j = e.editor.getId(),
      q = G === j,
      z = !!e.targetFilePath && o() && q;
    b.set(z);
  }), sn(() => {
    e.forceVisible && a(!0), e.forcePosition && s(e.forcePosition);
  });
  const A = G => {
      if (!e.editor) return;
      if (e.isGoBackIndicator) {
        G === "selection" ? (a(!1), h(!0)) : !u() && l() && a(!0);
        return;
      }
      if (e.targetFilePath && t.codeEditorService.getActiveCodeEditor()?.getId() === e.editor.getId()) {
        a(!0);
        return;
      }
      const j = e.editor.getModel()?.getDecorationRange(e.cursorPrediction && e.cursorPrediction()?.decorationId || "")?.startLineNumber ?? -1,
        q = e.editor.getVisibleRanges();
      if (j === -1 || q.length === 0) {
        a(!1);
        return;
      }
      let z = q[0].startLineNumber,
        Y = q[0].endLineNumber;
      const Z = q.some(X => X.startLineNumber <= j && j <= X.endLineNumber + 1 ? !0 : (X.startLineNumber < z && (z = X.startLineNumber), X.endLineNumber > Y && (Y = X.endLineNumber), !1));
      Z || s(z > j ? "top" : "bottom"), a(!Z);
    },
    M = async () => {
      if (!(!e.targetFilePath || !x || p())) try {
        if (!e.cursorPrediction) {
          console.error("[CURSOR PREDICTION] Cannot initialize code preview without cursorPrediction");
          return;
        }
        const G = e.cursorPrediction();
        if (!G) {
          console.error("[CURSOR PREDICTION] Cannot initialize code preview with undefined prediction");
          return;
        }
        const j = G.uri,
          q = G.lineNumber,
          z = await dow({
            targetUri: j,
            targetLineNumber: q,
            codePreviewRef: x,
            vsContext: t
          });
        z && g(z);
      } catch (G) {
        console.error("[CURSOR PREDICTION] Failed to create code preview:", G);
      }
    };
  sn(() => {
    if (!e.editor) return;
    const G = i.onDidChangePreviewVisibility(te => {
      v(te), y && y.set(te);
    });
    sn(() => {
      e.targetFilePath && x && !p() && M();
    });
    const j = () => A("scroll"),
      q = e.editor.onDidScrollChange(j),
      z = () => A("cursor"),
      Y = e.editor.onDidChangeCursorPosition(z),
      Z = () => A("selection"),
      X = e.editor.onDidChangeCursorSelection(Z),
      K = () => {
        e.isGoBackIndicator && (a(!1), h(!0));
      },
      Q = e.editor.onDidBlurEditorWidget(K);
    Rn(() => {
      p() && (p()?.dispose(), g(void 0), y && y.set(!1)), q.dispose(), Y.dispose(), X.dispose(), Q.dispose(), G.dispose(), b?.reset(), y?.reset(), clearTimeout(w), clearTimeout(E);
    });
  });
  const D = Bk(t.inlineDiffService.inlineDiffs),
    L = He(() => D().length > 0);
  sn(xv(() => e.cursorPrediction && e.cursorPrediction(), () => {
    A("cursorPrediction");
  }));
  const O = () => e.targetFilePath || e.isGoBackIndicator ? !1 : r() === "top",
    F = () => e.targetFilePath ? Oe.arrowRight : r() === "top" ? Oe.arrowUp : Oe.arrowDown,
    H = () => e.targetFilePath && o() && f(),
    B = G => {
      G.stopPropagation(), G.preventDefault(), e.isGoBackIndicator ? t.commandService.executeCommand(XGm) : t.commandService.executeCommand(dMe);
    };
  return (() => {
    var G = iow(),
      j = G.firstChild,
      q = j.firstChild,
      z = q.nextSibling;
    j.style.setProperty("flex-direction", "column"), j.style.setProperty("align-items", "center"), j.style.setProperty("transform", "none"), j.style.setProperty("transform-origin", "none"), j.style.setProperty("opacity", "1"), j.style.setProperty("visibility", "visible"), j.style.setProperty("pointer-events", "auto");
    var Y = x;
    return typeof Y == "function" ? ou(Y, q) : x = q, z.addEventListener("mousedown", B), Fe(z, (() => {
      var Z = Wr(() => !!e.isGoBackIndicator);
      return () => Z() ? [(() => {
        var X = YGm();
        return Fe(X, l), X;
      })(), row()] : [(() => {
        var X = YGm();
        return Fe(X, () => c()?.toLocaleUpperCase() || "TAB"), X;
      })(), " ", (() => {
        var X = sow(),
          K = X.firstChild;
        return Fe(X, () => e.targetFilePath ? "" : "next move", null), X;
      })(), Wr(() => Wr(() => !!e.targetFilePath)() && (() => {
        var X = oow(),
          K = X.firstChild;
        return X.style.setProperty("display", "flex"), X.style.setProperty("align-items", "center"), Fe(X, _e(Epe, {
          get fileName() {
            return e.targetFilePath;
          },
          get fileKind() {
            return Mg.FILE;
          },
          get workspaceContextService() {
            return t.workspaceContextService;
          },
          get modelService() {
            return t.modelService;
          },
          get languageService() {
            return t.languageService;
          },
          style: {
            transform: "scale(1.25)",
            height: "14px"
          },
          innerClass: ".cursorPredictionOutOfRangeIndicator .file-icon"
        }), K), Fe(K, () => e.targetFilePath.split("/").pop() ?? e.targetFilePath), X;
      })())];
    })(), null), Fe(z, (() => {
      var Z = Wr(() => !e.isGoBackIndicator);
      return () => Z() && (() => {
        var X = aow();
        return X.style.setProperty("font-size", "14px"), X.style.setProperty("color", "var(--vscode-icon-foreground)"), Dn(() => Ki(X, Ft.asClassName(F()))), X;
      })();
    })(), null), Dn(Z => {
      var X = `tooltipEditorUiWidget ${e.class}`,
        K = {
          "z-index": "1000",
          display: "flex",
          "flex-direction": "column",
          "justify-content": O() ? "flex-start" : "flex-end",
          "align-items": "center",
          width: "100%",
          height: "100%",
          transform: `scale(${cow})`,
          "transform-origin": O() ? "top" : "bottom",
          ...e.style
        },
        Q = o() ? "flex" : "none",
        te = O() ? L() ? "56px" : "24px" : "",
        ee = `code-preview-container ${H() ? "" : "hidden"}`;
      return X !== Z.e && Ki(G, Z.e = X), Z.t = Oa(G, K, Z.t), Q !== Z.a && ((Z.a = Q) != null ? j.style.setProperty("display", Q) : j.style.removeProperty("display")), te !== Z.o && ((Z.o = te) != null ? j.style.setProperty("margin-bottom", te) : j.style.removeProperty("margin-bottom")), ee !== Z.i && Ki(q, Z.i = ee), Z;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), G;
  })();
}
function uow(e, t, n, i, r = !1) {
  return IS(() => {
    const s = xr(),
      o = Bk(s.cursorPredictionService.cursorPrediction);
    return _e(Dt, {
      get when() {
        return o() || r;
      },
      children: a => _e(low, {
        cursorPrediction: o,
        editor: n,
        targetFilePath: i,
        isGoBackIndicator: r
      })
    });
  }, e, t);
}
function dow({
  targetUri: e,
  targetLineNumber: t,
  codePreviewRef: n,
  vsContext: i
}) {
  const [r, s] = $t(void 0);
  return new Promise(o => {
    i.textModelService.createModelReference(e).then(a => {
      try {
        const c = a.object.textEditorModel,
          l = c.getValue(),
          u = i.languageService.createByFilepathOrFirstLine(e),
          h = Ae.parse(`cursor-prediction-preview-anysphere://${e.path}`);
        let p = i.modelService.getModel(h);
        p ? (p.setValue(l), p.setLanguage(u.languageId)) : p = i.modelService.createModel(l, u, h, !0, !0, !0);
        const g = i.instantiationService.createInstance(Kpe, n, {
          ...Kpe.getEditorOptions(i.configurationService),
          disableLayerHinting: !0,
          automaticLayout: !1
        }, {
          overwriteIsSimpleWidget: !0
        });
        g.setModel(p), g.updateOptions({
          readOnly: !0
        });
        const f = g.getOption(68),
          v = 7,
          b = f * v,
          y = g.getDomNode();
        y && (y.style.height = `${b}px`, y.style.width = "300px");
        const w = Math.floor(v / 2),
          x = (Math.max(1, t - w) - 1) * f;
        g.setScrollTop(x);
        const A = c.getLineCount(),
          M = [];
        if (t > 1 && M.push({
          range: new _t(1, 1, t - 1, c.getLineMaxColumn(t - 1)),
          options: {
            isWholeLine: !0,
            className: "cursor-prediction-dimmed-line",
            inlineClassName: "cursor-prediction-dimmed-line-inline",
            stickiness: 1,
            description: "cursor-prediction-dimmed-before"
          }
        }), t < A && M.push({
          range: new _t(t + 1, 1, A, c.getLineMaxColumn(A)),
          options: {
            isWholeLine: !0,
            className: "cursor-prediction-dimmed-line",
            inlineClassName: "cursor-prediction-dimmed-line-inline",
            stickiness: 1,
            description: "cursor-prediction-dimmed-after"
          }
        }), g.deltaDecorations([], M), g.layout(), o(g), !r()) {
          const D = g.deltaDecorations([], [{
              range: {
                startLineNumber: t,
                endLineNumber: t,
                startColumn: 1,
                endColumn: c.getLineMaxColumn(t)
              },
              options: {
                description: "cursor-prediction-target-line"
              }
            }])[0],
            L = i.instantiationService.createInstance(han, g, D);
          s(L), L.highlight();
        }
      } finally {
        a.dispose();
      }
    }).catch(a => {
      console.error("[CURSOR PREDICTION] Failed to create code preview:", a), o(void 0);
    });
  });
}
dn();
var q5a = class extends Ee {
  constructor(e, t, n = !1, i, r) {
    super(), this._editor = e, this.targetFilePath = t, this.isGoBackIndicator = n, this.instantiationService = i, this.contextKeyService = r, this.disposed = !1, this.allowEditorOverflow = !0, this.isVisible = !1, this.goToFileVisibleContextKey = Hti.bindTo(this.contextKeyService), this.codePreviewVisibleContextKey = Wti.bindTo(this.contextKeyService), this._domNode = ze("div.tooltipEditorUiWidget"), this._domNode.style.zIndex = "1000", this._domNode.style.display = "flex", this._domNode.style.flexDirection = "column", this._domNode.style.justifyContent = "flex-start", this._domNode.style.alignItems = "center", this._domNode.style.width = "100%", this._domNode.style.height = "100%", this._domNode.style.top = "0px", this._domNode.style.bottom = "0px", this._domNode.style.left = "0px", this._domNode.style.right = "0px", this._domNode.style.pointerEvents = "none", this._editor.addOverlayWidget(this), this._editor.layoutOverlayWidget(this), this._indicatorSolidDisposable = uow(this._domNode, this.instantiationService, this._editor, this.targetFilePath, this.isGoBackIndicator);
  }
  getPosition() {
    return {
      preference: 2
    };
  }
  dispose() {
    this.disposed || (this.goToFileVisibleContextKey.set(!1), this.codePreviewVisibleContextKey.set(!1), super.dispose(), this._indicatorSolidDisposable.dispose(), this._editor.removeOverlayWidget(this), this._domNode.remove(), this.disposed = !0);
  }
  getId() {
    return "tooltip.editorUiWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  show() {
    this.isVisible || (this.isVisible = !0, this._domNode.style.display = "flex");
  }
  hide() {
    this.isVisible && (this.isVisible = !1, this._domNode.style.display = "none", this.goToFileVisibleContextKey.set(!1), this.codePreviewVisibleContextKey.set(!1));
  }
};
q5a = re([C(3, wt), C(4, Tn)], q5a), zy(), OTe(), I(), Mn(), nt();
var ZGm = vn("cursorPredictionBadHeuristics"),
  how = class {
    isValidCursorPredictionCase(e) {
      return e.cppSuggestionRange !== void 0 && e.predictedLineNumber >= e.cppSuggestionRange.startLineNumber && e.predictedLineNumber <= e.cppSuggestionRange.endLineNumberInclusive ? (console.log("[Cursor Prediction] Bad Case 1: Do not show prediction if it's in the accepted cpp suggestion range"), {
        valid: !1
      }) : {
        valid: !0
      };
    }
  };
un(ZGm, how, 2), Wi(), lo(), Gc(), xD(), Jt(), Ct(), dn(), Yy(), eh(), MN(), sd(), Vn(), lc();