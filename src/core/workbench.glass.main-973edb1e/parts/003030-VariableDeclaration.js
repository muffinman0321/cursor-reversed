var tT_,
  nT_,
  iT_,
  rT_,
  sT_,
  t$i,
  oT_,
  j9n,
  MZC = L({
    "CursorSemanticColorGallerySection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), vk(), tT_ = Ct('<div class="flex flex-col gap-3"><div class="flex flex-col gap-0.5"><div class="text-xs text-cursor-text-primary"></div><div class="text-xs text-cursor-text-secondary cursor-pointer hover:opacity-80">'), nT_ = Ct('<div class=flex><div class="h-16 w-16 rounded-l-md border border-cursor-stroke-secondary"></div><div class="h-16 w-16 rounded-r-md bg-editor-background flex items-center justify-center">Abc123'), iT_ = Ct('<div class="h-16 w-16 rounded-md bg-editor-background">'), rT_ = Ct('<div class="h-16 w-16 rounded-md border border-cursor-stroke-secondary">'), sT_ = Ct('<div class="flex flex-col gap-6 p-4 pb-32">'), t$i = Ct('<div class="flex flex-wrap gap-4">'), oT_ = Ct('<div class="flex flex-col gap-6"><div class=text-sm>'), j9n = ys(!1);
    }
  }),
  $9n,
  H9n,
  b7s = L({
    "cursorPredictionContextKeys.js"() {
      "use strict";

      E(), Vi(), $9n = new pn("tabPredictionGoToFileVisibleKey", !1, "Whether a cursor prediction for a target file is currently visible"), H9n = new pn("tabPredictionCodePreviewVisibleKey", !1, "Whether a code preview for a target file is currently visible");
    }
  }),
  Mnn,
  aT_ = L({
    "CursorPredictionHintLineWidget.js"() {
      "use strict";

      E(), Ve(), qn(), jl(), ur(), nu(), ba(), Mnn = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._editor = t, this._decorationId = e, this._configurationService = i, this._keybindingService = r, this._id = "cursorPredictionHintLineWidget." + Math.random().toString(36).substring(2, 15), this._domNode = wi("span.cursor-prediction-hint-line-widget"), this._textDomNode = wi("span", {}), this._tabKeyNode = wi("span.tab-key", {}), gr(this._textDomNode, this._tabKeyNode), gr(this._textDomNode, wi("span.jump-to-edit", {}, "to jump here")), this._register(this._keybindingService.onDidUpdateKeybindings(() => {
            const o = this._keybindingService.lookupKeybinding(T$e)?.getLabel();
            this._tabKeybinding = o ?? void 0, this.updateTabKeyText();
          }));
          const s = this._keybindingService.lookupKeybinding(T$e)?.getLabel();
          this._tabKeybinding = s ?? void 0, this.updateTabKeyText(), gr(this._domNode, this._textDomNode), this._domNode.classList.add("fancy"), this._domNode.style.height = this._editor.getOption(68) - 2 + "px", this._textDomNode.style.fontSize = this._editor.getOption(54) - 2 + "px", this._register(this._configurationService.onDidChangeConfiguration(o => {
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
          const t = this._editor.getModel();
          if (t === null) return;
          const e = t.getDecorationRange(this._decorationId);
          if (e === null) return;
          const n = t.getLineContent(e.startLineNumber);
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
          const t = this._editor.getModel();
          if (t === null) return null;
          const e = t.getDecorationRange(this._decorationId);
          if (e === null) return null;
          const n = t.getLineContent(e.startLineNumber),
            i = Math.max(n.length + 2, e.endColumn);
          return {
            position: {
              lineNumber: e.startLineNumber,
              column: i
            },
            preference: [0]
          };
        }
        updateMarginLeft(t) {}
      }, Mnn._posPref = [0], Mnn = Ae([F(2, Ul), F(3, fi), F(4, Nl)], Mnn);
    }
  }),
  DZC = L({
    "CursorPredictionOutOfRangeIndicator.css"() {}
  });
function Jwc(t) {
  const e = as(),
    n = e.contextKeyService,
    i = e.instantiationService.invokeFunction(U => U.get(FCt)),
    [r, s] = Yt("top"),
    [o, a] = Yt(!1),
    l = Z4(T$e),
    c = Z4(tCc),
    [u, d] = Yt(!1),
    [h, p] = Yt(void 0),
    [f, g] = Yt(!1);
  let _, b, y, S, k;
  jn(() => {
    _ = $9n.bindTo(n), b = H9n.bindTo(n);
  }), jn(() => {
    if (!_ || !t.editor) return;
    const U = e.codeEditorService.getActiveCodeEditor()?.getId(),
      j = t.editor.getId(),
      $ = U === j,
      H = !!t.targetFilePath && o() && $;
    _.set(H);
  }), jn(() => {
    t.forceVisible && a(!0), t.forcePosition && s(t.forcePosition);
  });
  const w = U => {
      if (!t.editor) return;
      if (t.isGoBackIndicator) {
        U === "selection" ? (a(!1), d(!0)) : !u() && c() && a(!0);
        return;
      }
      if (t.targetFilePath && e.codeEditorService.getActiveCodeEditor()?.getId() === t.editor.getId()) {
        a(!0);
        return;
      }
      const j = t.editor.getModel()?.getDecorationRange(t.cursorPrediction && t.cursorPrediction()?.decorationId || "")?.startLineNumber ?? -1,
        $ = t.editor.getVisibleRanges();
      if (j === -1 || $.length === 0) {
        a(!1);
        return;
      }
      let H = $[0].startLineNumber,
        W = $[0].endLineNumber;
      const z = $.some(K => K.startLineNumber <= j && j <= K.endLineNumber + 1 ? !0 : (K.startLineNumber < H && (H = K.startLineNumber), K.endLineNumber > W && (W = K.endLineNumber), !1));
      z || s(H > j ? "top" : "bottom"), a(!z);
    },
    T = async () => {
      if (!(!t.targetFilePath || !k || h())) try {
        if (!t.cursorPrediction) {
          console.error("[CURSOR PREDICTION] Cannot initialize code preview without cursorPrediction");
          return;
        }
        const U = t.cursorPrediction();
        if (!U) {
          console.error("[CURSOR PREDICTION] Cannot initialize code preview with undefined prediction");
          return;
        }
        const j = U.uri,
          $ = U.lineNumber,
          H = await LZC({
            targetUri: j,
            targetLineNumber: $,
            codePreviewRef: k,
            vsContext: e
          });
        H && p(H);
      } catch (U) {
        console.error("[CURSOR PREDICTION] Failed to create code preview:", U);
      }
    };
  jn(() => {
    if (!t.editor) return;
    const U = i.onDidChangePreviewVisibility(Q => {
      g(Q), b && b.set(Q);
    });
    jn(() => {
      t.targetFilePath && k && !h() && T();
    });
    const j = () => w("scroll"),
      $ = t.editor.onDidScrollChange(j),
      H = () => w("cursor"),
      W = t.editor.onDidChangeCursorPosition(H),
      z = () => w("selection"),
      K = t.editor.onDidChangeCursorSelection(z),
      G = () => {
        t.isGoBackIndicator && (a(!1), d(!0));
      },
      Y = t.editor.onDidBlurEditorWidget(G);
    Zn(() => {
      h() && (h()?.dispose(), p(void 0), b && b.set(!1)), $.dispose(), W.dispose(), K.dispose(), Y.dispose(), U.dispose(), _?.reset(), b?.reset(), clearTimeout(y), clearTimeout(S);
    });
  });
  const I = xC(e.inlineDiffService.inlineDiffs),
    A = vt(() => I().length > 0);
  jn(q_(() => t.cursorPrediction && t.cursorPrediction(), () => {
    w("cursorPrediction");
  }));
  const P = () => t.targetFilePath || t.isGoBackIndicator ? !1 : r() === "top",
    M = () => t.targetFilePath ? yt.arrowRight : r() === "top" ? yt.arrowUp : yt.arrowDown,
    N = () => t.targetFilePath && o() && f(),
    O = U => {
      U.stopPropagation(), U.preventDefault(), t.isGoBackIndicator ? e.commandService.executeCommand(tCc) : e.commandService.executeCommand(T$e);
    };
  return (() => {
    var U = lT_(),
      j = U.firstChild,
      $ = j.firstChild,
      H = $.nextSibling;
    j.style.setProperty("flex-direction", "column"), j.style.setProperty("align-items", "center"), j.style.setProperty("transform", "none"), j.style.setProperty("transform-origin", "none"), j.style.setProperty("opacity", "1"), j.style.setProperty("visibility", "visible"), j.style.setProperty("pointer-events", "auto");
    var W = k;
    return typeof W == "function" ? td(W, $) : k = $, H.addEventListener("mousedown", O), je(H, (() => {
      var z = Kr(() => !!t.isGoBackIndicator);
      return () => z() ? [(() => {
        var K = eCc();
        return je(K, c), K;
      })(), cT_()] : [(() => {
        var K = eCc();
        return je(K, () => l()?.toLocaleUpperCase() || "TAB"), K;
      })(), " ", (() => {
        var K = uT_(),
          G = K.firstChild;
        return je(K, () => t.targetFilePath ? "" : "next move", null), K;
      })(), Kr(() => Kr(() => !!t.targetFilePath)() && (() => {
        var K = dT_(),
          G = K.firstChild;
        return K.style.setProperty("display", "flex"), K.style.setProperty("align-items", "center"), je(K, Ie(AMe, {
          get fileName() {
            return t.targetFilePath;
          },
          get fileKind() {
            return Ek.FILE;
          },
          get workspaceContextService() {
            return e.workspaceContextService;
          },
          get modelService() {
            return e.modelService;
          },
          get languageService() {
            return e.languageService;
          },
          style: {
            transform: "scale(1.25)",
            height: "14px"
          },
          innerClass: ".cursorPredictionOutOfRangeIndicator .file-icon"
        }), G), je(G, () => t.targetFilePath.split("/").pop() ?? t.targetFilePath), K;
      })())];
    })(), null), je(H, (() => {
      var z = Kr(() => !t.isGoBackIndicator);
      return () => z() && (() => {
        var K = hT_();
        return K.style.setProperty("font-size", "14px"), K.style.setProperty("color", "var(--vscode-icon-foreground)"), Wn(() => Lr(K, ni.asClassName(M()))), K;
      })();
    })(), null), Wn(z => {
      var K = `tooltipEditorUiWidget ${t.class}`,
        G = {
          "z-index": "1000",
          display: "flex",
          "flex-direction": "column",
          "justify-content": P() ? "flex-start" : "flex-end",
          "align-items": "center",
          width: "100%",
          height: "100%",
          transform: `scale(${pT_})`,
          "transform-origin": P() ? "top" : "bottom",
          ...t.style
        },
        Y = o() ? "flex" : "none",
        Q = P() ? A() ? "56px" : "24px" : "",
        X = `code-preview-container ${N() ? "" : "hidden"}`;
      return K !== z.e && Lr(U, z.e = K), z.t = Ka(U, G, z.t), Y !== z.a && ((z.a = Y) != null ? j.style.setProperty("display", Y) : j.style.removeProperty("display")), Q !== z.o && ((z.o = Q) != null ? j.style.setProperty("margin-bottom", Q) : j.style.removeProperty("margin-bottom")), X !== z.i && Lr($, z.i = X), z;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), U;
  })();
}
function NZC(t, e, n, i, r = !1) {
  return mC(() => {
    const s = as(),
      o = xC(s.cursorPredictionService.cursorPrediction);
    return Ie(Bt, {
      get when() {
        return o() || r;
      },
      children: a => Ie(Jwc, {
        cursorPrediction: o,
        editor: n,
        targetFilePath: i,
        isGoBackIndicator: r
      })
    });
  }, t, e);
}
function LZC({
  targetUri: t,
  targetLineNumber: e,
  codePreviewRef: n,
  vsContext: i
}) {
  const [r, s] = Yt(void 0);
  return new Promise(o => {
    i.textModelService.createModelReference(t).then(a => {
      try {
        const l = a.object.textEditorModel,
          c = l.getValue(),
          u = i.languageService.createByFilepathOrFirstLine(t),
          d = st.parse(`cursor-prediction-preview-anysphere://${t.path}`);
        let h = i.modelService.getModel(d);
        h ? (h.setValue(c), h.setLanguage(u.languageId)) : h = i.modelService.createModel(c, u, d, !0, !0, !0);
        const p = i.instantiationService.createInstance(Ole, n, {
          ...Ole.getEditorOptions(i.configurationService),
          disableLayerHinting: !0,
          automaticLayout: !1
        }, {
          overwriteIsSimpleWidget: !0
        });
        p.setModel(h), p.updateOptions({
          readOnly: !0
        });
        const f = p.getOption(68),
          g = 7,
          _ = f * g,
          b = p.getDomNode();
        b && (b.style.height = `${_}px`, b.style.width = "300px");
        const y = Math.floor(g / 2),
          k = (Math.max(1, e - y) - 1) * f;
        p.setScrollTop(k);
        const w = l.getLineCount(),
          T = [];
        if (e > 1 && T.push({
          range: new zt(1, 1, e - 1, l.getLineMaxColumn(e - 1)),
          options: {
            isWholeLine: !0,
            className: "cursor-prediction-dimmed-line",
            inlineClassName: "cursor-prediction-dimmed-line-inline",
            stickiness: 1,
            description: "cursor-prediction-dimmed-before"
          }
        }), e < w && T.push({
          range: new zt(e + 1, 1, w, l.getLineMaxColumn(w)),
          options: {
            isWholeLine: !0,
            className: "cursor-prediction-dimmed-line",
            inlineClassName: "cursor-prediction-dimmed-line-inline",
            stickiness: 1,
            description: "cursor-prediction-dimmed-after"
          }
        }), p.deltaDecorations([], T), p.layout(), o(p), !r()) {
          const I = p.deltaDecorations([], [{
              range: {
                startLineNumber: e,
                endLineNumber: e,
                startColumn: 1,
                endColumn: l.getLineMaxColumn(e)
              },
              options: {
                description: "cursor-prediction-target-line"
              }
            }])[0],
            A = i.instantiationService.createInstance(Mnn, p, I);
          s(A), A.highlight();
        }
      } finally {
        a.dispose();
      }
    }).catch(a => {
      console.error("[CURSOR PREDICTION] Failed to create code preview:", a), o(void 0);
    });
  });
}
var lT_,
  eCc,
  cT_,
  uT_,
  dT_,
  hT_,
  pT_,
  tCc,
  mT_ = L({
    "renderCursorPredictionOutOfRangeIndicator.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), ba(), na(), Sn(), Js(), fs(), Xk(), sxt(), Ss(), nx(), CVe(), ITe(), b7s(), aT_(), DZC(), lT_ = Ct("<div><div class=cursorPredictionOutOfRangeIndicator><div></div><div class=cursorPredictionOutOfRangeIndicatorMinimized>"), eCc = Ct("<span class=tab-key>"), cT_ = Ct("<span class=jump-to-edit> to go back"), uT_ = Ct("<span class=jump-to-edit>to "), dT_ = Ct("<div><span class=file-path>"), hT_ = Ct("<span>"), pT_ = .9, tCc = "workbench.action.navigateBack";
    }
  });
function OZC() {
  const t = () => ({
    requestId: "mock-request-id",
    decorationId: "mock-decoration-id",
    uri: st.parse("file:///example/path/to/file.ts"),
    lineNumber: 42,
    text: "const result = await performComplexOperation();",
    source: boi.ALWAYS_ON,
    monotonicallyIncreasingPredictionId: 1,
    sourceCptRequestId: "mock-source-cpt-request-id",
    bindingId: void 0
  });
  return Ie(gk, {
    title: "Cursor Tab UI",
    style: {
      display: "flex",
      gap: "16px",
      "flex-direction": "column",
      width: "100%",
      "box-sizing": "border-box"
    },
    get children() {
      var e = fT_(),
        n = e.firstChild,
        i = n.firstChild;
      return je(n, Ie(Jwc, {
        cursorPrediction: t,
        editor: void 0,
        forceVisible: !0,
        forcePosition: "top",
        style: {
          "flex-direction": "row",
          "align-items": "center",
          "justify-content": "flex-start"
        }
      }), null), je(n, Ie(Jwc, {
        cursorPrediction: t,
        editor: void 0,
        forceVisible: !0,
        forcePosition: "bottom",
        style: {
          "flex-direction": "row",
          "align-items": "center",
          "justify-content": "flex-start"
        }
      }), null), e;
    }
  });
}
var fT_,
  FZC = L({
    "CursorTabUISection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _z(), Sn(), mT_(), vk(), fT_ = Ct('<div class="flex flex-col gap-4"><div class="p-4 rounded"><h3 class="mb-2 text-base font-medium">Cursor Prediction Out Of Range Indicator');
    }
  }),
  BZC = L({
    "diffSourceRegistryDebug.css"() {}
  });
function UZC() {
  const t = as(),
    e = t.diffChangeSourceRegistry,
    n = t.editorService,
    i = t.modelService,
    r = Hp(),
    [s, o] = Yt(r.get(n$i));
  Zn(r.sub(n$i, () => o(r.get(n$i))));
  const [a, l] = Yt(r.get(Dnn));
  Zn(r.sub(Dnn, () => l(r.get(Dnn))));
  const [c, u] = Yt(r.get(Nnn));
  Zn(r.sub(Nnn, () => u(r.get(Nnn))));
  const [d, h] = Yt(r.get(W9n));
  Zn(r.sub(W9n, () => h(r.get(W9n))));
  const [p, f] = Yt(r.get(Lnn));
  Zn(r.sub(Lnn, () => f(r.get(Lnn))));
  const [g, _] = Yt(r.get(MMt));
  Zn(r.sub(MMt, () => _(r.get(MMt))));
  const [b, y] = Yt(r.get(G9n));
  Zn(r.sub(G9n, () => y(r.get(G9n))));
  const [S, k] = Yt(r.get(y7s));
  Zn(r.sub(y7s, () => k(r.get(y7s))));
  const w = Y => r.set(Nnn, Y),
    T = Y => r.set(W9n, Y),
    I = Y => r.set(G9n, Y),
    A = (Y, Q) => {
      const X = i.getModel(Y.uri);
      if (!X) return [];
      const ee = Y.currentRange.startLineNumber + Q.addedRange.startLineNumber - 1,
        te = Y.currentRange.startLineNumber + Q.addedRange.endLineNumberExclusive - 1,
        ie = [];
      for (let re = ee; re < te; re++) re >= 1 && re <= X.getLineCount() && ie.push(X.getLineContent(re));
      return ie;
    },
    P = Y => Y.changes.map(Q => ({
      change: Q,
      beforeLines: Q.removedTextLines,
      afterLines: A(Y, Q)
    })),
    M = () => {
      const Y = e.getSources(),
        Q = [];
      for (const X of Y) for (const ee of X.getDescriptors()) Q.push({
        descriptor: ee,
        source: X
      });
      r.set(YT_, {
        sources: Y,
        descriptors: Q
      });
    },
    N = () => {
      const Q = n.activeEditor?.resource;
      r.set(Lnn, Q?.toString() ?? null);
    };
  tu(() => {
    M(), N();
    const Y = e.onDidChange(() => {
        M();
      }),
      Q = n.onDidActiveEditorChange(() => {
        N();
      });
    Zn(() => {
      Y.dispose(), Q.dispose();
    });
  });
  const O = Y => {
      r.set(XT_, Y);
    },
    U = () => {
      r.set(QT_);
    },
    j = () => {
      r.set(ZT_);
    },
    $ = Y => Y.split("/").pop() ?? Y,
    H = Y => `L${Y.startLineNumber}-${Y.endLineNumberExclusive - 1}`,
    W = Y => {
      const X = {
        patchGraph: "var(--vscode-terminal-ansiBlue)",
        inlineDiff: "var(--vscode-terminal-ansiMagenta)"
      }[Y] ?? "var(--vscode-terminal-ansiCyan)";
      return (() => {
        var ee = gT_(),
          te = ee.firstChild,
          ie = te.nextSibling,
          re = ie.nextSibling;
        return X != null ? ee.style.setProperty("color", X) : ee.style.removeProperty("color"), je(ee, Y, ie), ee;
      })();
    },
    z = Y => {
      const Q = () => g().has(Y.descriptor.id),
        X = () => c()?.descriptor.id === Y.descriptor.id;
      return (() => {
        var ee = bT_(),
          te = ee.firstChild,
          ie = te.firstChild,
          re = ie.nextSibling,
          se = re.nextSibling,
          oe = se.nextSibling,
          le = oe.firstChild,
          ce = oe.nextSibling,
          ae = ce.firstChild;
        return te.addEventListener("click", () => w(Y)), ie.addEventListener("click", de => {
          de.stopPropagation(), O(Y.descriptor.id);
        }), je(ie, () => Q() ? "\u25BC" : "\u25B6"), je(te, () => W(Y.descriptor.sourceId), re), je(re, () => $(Y.descriptor.uri.toString())), je(se, () => H(Y.descriptor.currentRange)), je(oe, () => Y.descriptor.changes.length, le), je(oe, () => Y.descriptor.changes.length !== 1 ? "s" : "", null), je(ce, () => Y.descriptor.id.substring(0, 8), null), je(te, Ie(Bt, {
          get when() {
            return Y.descriptor.streamingState;
          },
          get children() {
            return vT_();
          }
        }), null), je(ee, Ie(Bt, {
          get when() {
            return Q();
          },
          get children() {
            var de = _T_();
            return je(de, () => K(Y)), de;
          }
        }), null), Wn(de => {
          var ue = `descriptor-row ${X() ? "descriptor-row-selected" : ""}`,
            pe = Y.descriptor.uri.toString(),
            me = Y.descriptor.id;
          return ue !== de.e && Lr(te, de.e = ue), pe !== de.t && So(re, "title", de.t = pe), me !== de.a && So(ce, "title", de.a = me), de;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), ee;
      })();
    },
    K = Y => {
      const {
          descriptor: Q
        } = Y,
        X = Q.metadata;
      return (() => {
        var ee = DT_(),
          te = ee.firstChild,
          ie = te.firstChild,
          re = ie.nextSibling,
          se = te.nextSibling,
          oe = se.firstChild,
          le = oe.nextSibling,
          ce = se.nextSibling,
          ae = ce.firstChild,
          de = ae.nextSibling,
          ue = de.firstChild,
          pe = ue.nextSibling,
          me = pe.nextSibling,
          fe = me.nextSibling,
          be = fe.nextSibling,
          ge = be.nextSibling,
          _e = ge.nextSibling,
          Ee = ce.nextSibling,
          ye = Ee.firstChild,
          Te = ye.firstChild,
          Ce = Te.nextSibling,
          De = Ce.nextSibling,
          Re = ye.nextSibling;
        return je(re, () => Q.id), je(le, () => Q.uri.toString()), je(de, () => Q.currentRange.startLineNumber, pe), je(de, () => Q.currentRange.endLineNumberExclusive - 1, fe), je(de, () => Q.currentRange.endLineNumberExclusive - Q.currentRange.startLineNumber, ge), je(ee, Ie(Bt, {
          when: X,
          get children() {
            var Me = AT_(),
              Fe = Me.firstChild,
              we = Fe.nextSibling;
            return je(we, Ie(Bt, {
              get when() {
                return X?.generationId;
              },
              get children() {
                var $e = yT_(),
                  Le = $e.firstChild;
                return je($e, () => X?.generationId, null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.composerId;
              },
              get children() {
                var $e = ST_(),
                  Le = $e.firstChild;
                return je($e, () => X?.composerId, null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.toolCallId;
              },
              get children() {
                var $e = kT_(),
                  Le = $e.firstChild;
                return je($e, () => X?.toolCallId, null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.patchIds && X.patchIds.length > 0;
              },
              get children() {
                var $e = wT_(),
                  Le = $e.firstChild;
                return je($e, () => X?.patchIds?.join(", "), null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.source;
              },
              get children() {
                var $e = CT_(),
                  Le = $e.firstChild;
                return je($e, () => X?.source, null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.createdAt;
              },
              get children() {
                var $e = TT_(),
                  Le = $e.firstChild;
                return je($e, () => new Date(X?.createdAt ?? 0).toLocaleString(), null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.hideDeletionViewZones;
              },
              get children() {
                return ET_();
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.showNativeAcceptReject;
              },
              get children() {
                return IT_();
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return X?.hideDecorations;
              },
              get children() {
                return xT_();
              }
            }), null), Me;
          }
        }), Ee), je(ee, Ie(Bt, {
          get when() {
            return Q.streamingState;
          },
          get children() {
            var Me = MT_(),
              Fe = Me.firstChild,
              we = Fe.nextSibling;
            return je(we, Ie(Bt, {
              get when() {
                return Q.streamingState?.activeLine !== void 0;
              },
              get children() {
                var $e = RT_(),
                  Le = $e.firstChild;
                return je($e, () => Q.streamingState?.activeLine, null), $e;
              }
            }), null), je(we, Ie(Bt, {
              get when() {
                return Q.streamingState?.pendingRange;
              },
              get children() {
                var $e = PT_(),
                  Le = $e.firstChild,
                  qe = Le.nextSibling,
                  Ue = qe.nextSibling;
                return je($e, () => Q.streamingState?.pendingRange?.startLineNumber, qe), je($e, () => (Q.streamingState?.pendingRange?.endLineNumberExclusive ?? 1) - 1, null), $e;
              }
            }), null), Me;
          }
        }), Ee), je(ye, () => Q.changes.length, Ce), je(Re, Ie(Nu, {
          get each() {
            return P(Q);
          },
          children: (Me, Fe) => {
            const {
                change: we,
                beforeLines: $e,
                afterLines: Le
              } = Me,
              qe = we.removedLinesOriginalRange.startLineNumber === we.removedLinesOriginalRange.endLineNumberExclusive ? "Insert" : we.addedRange.startLineNumber === we.addedRange.endLineNumberExclusive ? "Delete" : "Modify";
            return (() => {
              var Ue = FT_(),
                Pe = Ue.firstChild,
                Oe = Pe.firstChild,
                Je = Oe.nextSibling,
                it = Je.nextSibling,
                rt = it.nextSibling,
                Ke = Pe.nextSibling,
                nt = Ke.firstChild,
                ze = nt.firstChild,
                ct = ze.nextSibling,
                ht = ct.nextSibling,
                xe = nt.nextSibling,
                lt = xe.firstChild,
                He = lt.nextSibling,
                Ne = He.nextSibling,
                tt = Ke.nextSibling;
              return je(Pe, () => Fe() + 1, Je), je(rt, qe), je(nt, () => we.removedLinesOriginalRange.startLineNumber, ct), je(nt, () => we.removedLinesOriginalRange.endLineNumberExclusive - 1, null), je(xe, () => we.addedRange.startLineNumber, He), je(xe, () => we.addedRange.endLineNumberExclusive - 1, null), je(tt, Ie(Bt, {
                get when() {
                  return $e.length > 0;
                },
                get children() {
                  var ot = NT_(),
                    gt = ot.firstChild,
                    pt = gt.firstChild,
                    mt = pt.nextSibling,
                    bt = mt.nextSibling,
                    It = bt.nextSibling,
                    Et = It.nextSibling,
                    Tt = gt.nextSibling;
                  return je(gt, () => $e.length, mt), je(gt, () => $e.length !== 1 ? "s" : "", It), je(Tt, Ie(Nu, {
                    each: $e,
                    children: Gt => (() => {
                      var jt = BT_(),
                        Ft = jt.firstChild,
                        Wt = Ft.nextSibling;
                      return je(Wt, Gt || "\xA0"), jt;
                    })()
                  })), ot;
                }
              }), null), je(tt, Ie(Bt, {
                get when() {
                  return Le.length > 0;
                },
                get children() {
                  var ot = LT_(),
                    gt = ot.firstChild,
                    pt = gt.firstChild,
                    mt = pt.nextSibling,
                    bt = mt.nextSibling,
                    It = bt.nextSibling,
                    Et = It.nextSibling,
                    Tt = gt.nextSibling;
                  return je(gt, () => Le.length, mt), je(gt, () => Le.length !== 1 ? "s" : "", It), je(Tt, Ie(Nu, {
                    each: Le,
                    children: Gt => (() => {
                      var jt = UT_(),
                        Ft = jt.firstChild,
                        Wt = Ft.nextSibling;
                      return je(Wt, Gt || "\xA0"), jt;
                    })()
                  })), ot;
                }
              }), null), je(tt, Ie(Bt, {
                get when() {
                  return $e.length === 0 && Le.length === 0;
                },
                get children() {
                  return OT_();
                }
              }), null), Wn(() => Lr(rt, `change-type change-type-${qe.toLowerCase()}`)), Ue;
            })();
          }
        })), ee;
      })();
    },
    G = () => (() => {
      var Y = jT_(),
        Q = Y.firstChild,
        X = Q.firstChild,
        ee = X.firstChild,
        te = ee.nextSibling,
        ie = te.nextSibling,
        re = Q.nextSibling;
      return je(X, () => s().length, te), je(re, Ie(Bt, {
        get when() {
          return s().length > 0;
        },
        get fallback() {
          return $T_();
        },
        get children() {
          return Ie(Nu, {
            get each() {
              return s();
            },
            children: se => (() => {
              var oe = HT_(),
                le = oe.firstChild,
                ce = le.firstChild;
              return oe.addEventListener("click", () => {
                b() === se.sourceId ? I(null) : I(se.sourceId);
              }), je(oe, () => W(se.sourceId), le), je(le, () => se.getDescriptors().length, ce), je(le, () => se.getDescriptors().length !== 1 ? "s" : "", null), Wn(() => Lr(oe, `source-item ${b() === se.sourceId ? "source-item-selected" : ""}`)), oe;
            })()
          });
        }
      })), Y;
    })();
  return Ie(gk, {
    title: "Diff Source Registry Debug",
    style: {
      display: "flex",
      "flex-direction": "column",
      gap: "16px",
      padding: "16px",
      height: "100%"
    },
    get children() {
      return [WT_(), (() => {
        var Y = qT_(),
          Q = Y.firstChild,
          X = Q.firstChild,
          ee = X.nextSibling,
          te = Q.nextSibling;
        return je(Y, Ie(dl, {
          onClick: M,
          variant: "secondary",
          children: "Refresh"
        }), Q), je(Y, Ie(dl, {
          onClick: U,
          variant: "secondary",
          children: "Expand All"
        }), Q), je(Y, Ie(dl, {
          onClick: j,
          variant: "secondary",
          children: "Collapse All"
        }), Q), X.addEventListener("change", ie => T(ie.currentTarget.checked)), je(Q, Ie(Bt, {
          get when() {
            return Kr(() => !!d())() && p();
          },
          get children() {
            var ie = GT_(),
              re = ie.firstChild,
              se = re.nextSibling,
              oe = se.nextSibling;
            return je(ie, () => $(p() ?? ""), se), Wn(() => So(ie, "title", p() ?? "")), ie;
          }
        }), null), je(te, Ie(Bt, {
          get when() {
            return S().length !== a().length;
          },
          get fallback() {
            return [Kr(() => a().length), " descriptor", Kr(() => a().length !== 1 ? "s" : "")];
          },
          get children() {
            return [Kr(() => S().length), " / ", Kr(() => a().length), " descriptors"];
          }
        })), Wn(() => X.checked = d()), Y;
      })(), (() => {
        var Y = VT_(),
          Q = Y.firstChild,
          X = Q.firstChild,
          ee = X.firstChild,
          te = ee.firstChild,
          ie = X.nextSibling;
        return je(Y, G, Q), je(ee, Ie(Bt, {
          get when() {
            return b();
          },
          get children() {
            var re = zT_(),
              se = re.firstChild,
              oe = se.nextSibling,
              le = oe.nextSibling,
              ce = le.nextSibling;
            return je(re, b, oe), ce.addEventListener("click", () => I(null)), re;
          }
        }), null), je(ie, Ie(Bt, {
          get when() {
            return S().length > 0;
          },
          get fallback() {
            return (() => {
              var re = KT_();
              return je(re, Ie(Bt, {
                get when() {
                  return a().length > 0;
                },
                fallback: "No descriptors. Make some edits to generate diffs.",
                children: "No descriptors match the current filter."
              })), re;
            })();
          },
          get children() {
            return Ie(Nu, {
              get each() {
                return S();
              },
              children: re => z(re)
            });
          }
        })), Y;
      })()];
    }
  });
}