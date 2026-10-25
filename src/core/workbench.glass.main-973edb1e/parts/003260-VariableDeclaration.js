var H8n = 0,
  Iqi = 0,
  LfE = !1,
  p8e = 1,
  YDt = 1,
  bpt = 4,
  T4c = 20,
  qdb = 12,
  Kqs = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._editor = t, this._edit = e, this._previewTextModel = n, this._uiState = i, this._tabAction = r, this._instantiationService = s, this._themeService = o, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._display = ea(this, a => this._uiState.read(a) ? "block" : "none"), this.previewRef = P_.ref(), this._editorContainer = P_.div({
        class: ["editorContainer"],
        style: {
          position: "absolute",
          overflow: "hidden",
          cursor: "pointer"
        },
        onmousedown: a => {
          a.preventDefault();
        },
        onclick: a => {
          this._onDidClick.fire(new rT(Qr(a), a));
        }
      }, [P_.div({
        class: "preview",
        style: {
          pointerEvents: "none"
        },
        ref: this.previewRef
      })]).keepUpdated(this._store), this.isHovered = this._editorContainer.didMouseMoveDuringHover, this._activeViewZones = [], this._updatePreviewEditor = ea(a => {
        this._editorContainer.readEffect(a), this._previewEditorObs.model.read(a), this._display.read(a), this._nonOverflowView && (this._nonOverflowView.element.style.display = this._display.read(a));
        const l = this._uiState.read(a),
          c = this._edit.read(a);
        if (!l || !c) return;
        const u = c.originalLineRange,
          d = [];
        u.startLineNumber > 1 && d.push(new zt(1, 1, u.startLineNumber - 1, 1)), u.startLineNumber + l.newTextLineCount < this._previewTextModel.getLineCount() + 1 && d.push(new zt(u.startLineNumber + l.newTextLineCount, 1, this._previewTextModel.getLineCount() + 1, 1)), this.previewEditor.setHiddenAreas(d, void 0, !0);
        const h = [...this._activeViewZones];
        this._activeViewZones = [];
        const p = u.endLineNumberExclusive - u.startLineNumber - l.newTextLineCount;
        this.previewEditor.changeViewZones(f => {
          h.forEach(g => f.removeZone(g)), p > 0 && this._activeViewZones.push(f.addZone({
            afterLineNumber: u.startLineNumber + l.newTextLineCount - 1,
            heightInLines: p,
            showInHiddenAreas: !0,
            domNode: wi("div.diagonal-fill.inline-edits-view-zone")
          }));
        });
      }), this._previewEditorWidth = ea(this, a => {
        const l = this._edit.read(a);
        return l ? (this._updatePreviewEditor.read(a), Vqs(this._previewEditorObs, l.modifiedLineRange, a)) : 0;
      }), this._cursorPosIfTouchesEdit = ea(this, a => {
        const l = this._editorObs.cursorPosition.read(a),
          c = this._edit.read(a);
        if (!(!c || !l)) return c.modifiedLineRange.contains(l.lineNumber) ? l : void 0;
      }), this._originalStartPosition = ea(this, a => {
        const l = this._edit.read(a);
        return l ? new rr(l.originalLineRange.startLineNumber, 1) : null;
      }), this._originalEndPosition = ea(this, a => {
        const l = this._edit.read(a);
        return l ? new rr(l.originalLineRange.endLineNumberExclusive, 1) : null;
      }), this._editorMaxContentWidthInRange = ea(this, a => {
        const l = this._originalDisplayRange.read(a);
        return l ? (this._editorObs.versionId.read(a), int(this, (c, u) => {
          const d = Vqs(this._editorObs, l, c);
          return Math.max(d, u ?? 0);
        })) : _E(0);
      }).map((a, l) => a.read(l)), this._previewEditorLayoutInfo = ea(this, a => {
        const l = this._edit.read(a);
        if (!l || !this._uiState.read(a)) return null;
        const u = l.originalLineRange,
          d = this._editorObs.scrollLeft.read(a),
          h = this._editorMaxContentWidthInRange.read(a),
          p = this._editorObs.layoutInfo.read(a),
          f = this._previewEditorWidth.read(a),
          g = p.contentWidth - p.verticalScrollbarWidth,
          _ = this._editor.getContainerDomNode().getBoundingClientRect(),
          b = p.contentLeft + p.contentWidth + _.left,
          y = Qr(this._editor.getContainerDomNode()).innerWidth - b,
          S = Qr(this._editor.getContainerDomNode()).innerWidth - _.right,
          k = Math.min(p.contentWidth * .3, f, 100),
          w = 0,
          T = w + y,
          I = this._cursorPosIfTouchesEdit.read(a),
          A = Math.max(g + d - w - Math.max(0, k - T), Math.min(I ? wfE(this._editorObs, I, a) + 50 : 0, g + d)),
          P = Math.min(h + T4c, A),
          M = h + T4c + f + 70,
          N = A - P;
        let O, U;
        P > d ? (O = 0, U = p.contentLeft + P - d) : (O = d - P, U = p.contentLeft);
        const j = this._originalVerticalStartPosition.read(a) ?? this._editor.getTopForLineNumber(u.startLineNumber) - this._editorObs.scrollTop.read(a),
          $ = this._originalVerticalEndPosition.read(a) ?? this._editor.getBottomForLineNumber(u.endLineNumberExclusive - 1) - this._editorObs.scrollTop.read(a),
          H = p.contentLeft - d;
        let W = SF.fromLeftTopRightBottom(H, j, U, $);
        const z = W.height === 0;
        z || (W = W.withMargin(Iqi, H8n));
        const K = this._editor.getOption(68) * l.modifiedLineRange.length,
          G = $ - j,
          Y = Math.max(G, K),
          Q = N === 0,
          X = 0,
          ee = Math.min(f + qdb, S + p.width - p.contentLeft - X);
        let te = SF.fromLeftTopWidthHeight(W.right + X, j, ee, Y);
        return z ? te = te.withMargin(Iqi, H8n).translateY(Iqi) : te = te.withMargin(Iqi, H8n).translateX(H8n + p8e), {
          codeRect: W,
          editRect: te,
          codeScrollLeft: d,
          contentLeft: p.contentLeft,
          isInsertion: z,
          maxContentWidth: M,
          shouldShowShadow: Q,
          desiredPreviewEditorScrollLeft: O,
          previewEditorWidth: ee
        };
      }), this._shouldOverflow = ea(a => {
        if (!LfE) return !1;
        const l = this._edit.read(a)?.originalLineRange;
        if (!l) return !1;
        const c = this._stickyScrollHeight.read(a);
        return !(this._editor.getTopForLineNumber(l.startLineNumber) - this._editorObs.scrollTop.read(a) <= c || this._editor.getTopForLineNumber(l.endLineNumberExclusive) - this._editorObs.scrollTop.read(a) >= this._editorObs.layoutInfo.read(a).height);
      }), this._backgroundSvg = P_.svg({
        transform: "translate(-0.5 -0.5)",
        style: {
          overflow: "visible",
          pointerEvents: "none",
          position: "absolute"
        }
      }, [P_.svgElem("path", {
        class: "rightOfModifiedBackgroundCoverUp",
        d: ea(a => {
          const l = this._previewEditorLayoutInfo.read(a);
          if (!(!l || this._originalBackgroundColor.read(a).isTransparent())) return new f4c().moveTo(l.codeRect.getRightTop()).lineTo(l.codeRect.getRightTop().deltaX(1e3)).lineTo(l.codeRect.getRightBottom().deltaX(1e3)).lineTo(l.codeRect.getRightBottom()).build();
        }),
        style: {
          fill: e_n(Jk, "transparent")
        }
      })]).keepUpdated(this._store), this._originalOverlay = P_.div({
        style: {
          pointerEvents: "none",
          display: this._previewEditorLayoutInfo.map(a => a?.isInsertion ? "none" : "block")
        }
      }, ea(a => {
        const l = VDt(this._previewEditorLayoutInfo).read(a);
        if (!l) return;
        const c = zqs(this._tabAction).map(S => `${p8e}px solid ${tl(S)}`),
          u = `${p8e + YDt}px solid ${tl(Jk)}`,
          d = l.read(a).codeScrollLeft !== 0,
          h = l.map(S => S.codeRect.bottom < S.editRect.bottom),
          p = bpt * 2 + p8e * 2,
          f = l.map(S => SF.fromLeftTopRightBottom(S.contentLeft - bpt - p8e, S.codeRect.top, S.contentLeft, S.codeRect.bottom + p)).read(a),
          g = new km(f.left, Number.MAX_SAFE_INTEGER),
          _ = l.map(S => S.codeRect.intersectHorizontal(g)),
          b = _.map(S => S.withMargin(YDt, 0, YDt, YDt).intersectHorizontal(g)),
          y = _.map(S => SF.fromLeftTopWidthHeight(S.right - p + p8e, S.bottom - p8e, p, p).intersectHorizontal(g));
        return [P_.div({
          class: "originalSeparatorSideBySide",
          style: {
            ...b.read(a).toStyles(),
            boxSizing: "border-box",
            borderRadius: `${bpt}px 0 0 ${bpt}px`,
            borderTop: u,
            borderBottom: u,
            borderLeft: d ? "none" : u
          }
        }), P_.div({
          class: "originalOverlaySideBySide",
          style: {
            ..._.read(a).toStyles(),
            boxSizing: "border-box",
            borderRadius: `${bpt}px 0 0 ${bpt}px`,
            borderTop: c,
            borderBottom: c,
            borderLeft: d ? "none" : c,
            backgroundColor: tl(kqi)
          }
        }), P_.div({
          class: "originalCornerCutoutSideBySide",
          style: {
            pointerEvents: "none",
            display: h.map(S => S ? "block" : "none"),
            ...y.read(a).toStyles()
          }
        }, [P_.div({
          class: "originalCornerCutoutBackground",
          style: {
            position: "absolute",
            top: "0px",
            left: "0px",
            width: "100%",
            height: "100%",
            backgroundColor: U3e(kqi, this._themeService).map(S => S.toString())
          }
        }), P_.div({
          class: "originalCornerCutoutBorder",
          style: {
            position: "absolute",
            top: "0px",
            left: "0px",
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            borderTop: c,
            borderRight: c,
            borderRadius: "0 100% 0 0",
            backgroundColor: tl(Jk)
          }
        })]), P_.div({
          class: "originalOverlaySideBySideHider",
          style: {
            ...f.toStyles(),
            backgroundColor: tl(Jk)
          }
        })];
      })).keepUpdated(this._store), this._modifiedOverlay = P_.div({
        style: {
          pointerEvents: "none"
        }
      }, ea(a => {
        const l = VDt(this._previewEditorLayoutInfo).read(a);
        if (!l) return;
        const u = l.map(_ => _.codeRect.bottom < _.editRect.bottom).map(_ => `0 ${bpt}px ${bpt}px ${_ ? bpt : 0}px`),
          d = U3e(Tqi(this._tabAction), this._themeService).map(_ => `1px solid ${_.toString()}`),
          h = `${p8e + YDt}px solid ${tl(Jk)}`,
          p = l.map(_ => _.editRect.withMargin(0, p8e)),
          f = p.map(_ => _.withMargin(YDt, YDt, YDt, 0)),
          g = ea(_ => {
            const b = p.read(_),
              y = l.read(_);
            return !y.isInsertion || y.contentLeft >= b.left ? SF.fromLeftTopWidthHeight(b.left, b.top, 0, 0) : new SF(y.contentLeft, b.top, b.left, b.top + p8e * 2);
          });
        return [P_.div({
          class: "modifiedInsertionSideBySide",
          style: {
            ...g.read(a).toStyles(),
            backgroundColor: Tqi(this._tabAction).map(_ => tl(_))
          }
        }), P_.div({
          class: "modifiedSeparatorSideBySide",
          style: {
            ...f.read(a).toStyles(),
            borderRadius: u,
            borderTop: h,
            borderBottom: h,
            borderRight: h,
            boxSizing: "border-box"
          }
        }), P_.div({
          class: "modifiedOverlaySideBySide",
          style: {
            ...p.read(a).toStyles(),
            borderRadius: u,
            border: d,
            boxSizing: "border-box",
            backgroundColor: tl(Udb)
          }
        })];
      })).keepUpdated(this._store), this._nonOverflowView = P_.div({
        class: "inline-edits-view",
        style: {
          position: "absolute",
          overflow: "visible",
          top: "0px",
          left: "0px",
          zIndex: "0",
          display: this._display
        }
      }, [this._backgroundSvg, ea(this, a => this._shouldOverflow.read(a) ? [] : [this._editorContainer, this._originalOverlay, this._modifiedOverlay])]).keepUpdated(this._store), this._originalDisplayRange = this._uiState.map(a => a?.originalDisplayRange), this._originalBackgroundColor = qv(this, this._themeService.onDidColorThemeChange, () => this._themeService.getColorTheme().getColor(kqi) ?? hs.transparent), this._editorObs = G3(this._editor), this._originalVerticalStartPosition = this._editorObs.observePosition(this._originalStartPosition, this._store).map(a => a?.y), this._originalVerticalEndPosition = this._editorObs.observePosition(this._originalEndPosition, this._store).map(a => a?.y), this._stickyScrollController = x1e.get(this._editorObs.editor), this._stickyScrollHeight = this._stickyScrollController ? qv(this._stickyScrollController.onDidChangeStickyScrollHeight, () => this._stickyScrollController.stickyScrollWidgetHeight) : _E(0), this._register(this._editorObs.createOverlayWidget({
        domNode: this._nonOverflowView.element,
        position: _E(null),
        allowEditorOverflow: !1,
        minContentWidthInPx: ea(a => {
          const l = this._previewEditorLayoutInfo.read(a)?.maxContentWidth;
          return l === void 0 ? 0 : l;
        })
      })), this.previewEditor = this._register(this._instantiationService.createInstance(Kve, this.previewRef.element, {
        glyphMargin: !1,
        lineNumbers: "off",
        minimap: {
          enabled: !1
        },
        guides: {
          indentation: !1,
          bracketPairs: !1,
          bracketPairsHorizontal: !1,
          highlightActiveIndentation: !1
        },
        rulers: [],
        padding: {
          top: 0,
          bottom: 0
        },
        folding: !1,
        selectOnLineNumbers: !1,
        selectionHighlight: !1,
        columnSelection: !1,
        overviewRulerBorder: !1,
        overviewRulerLanes: 0,
        lineDecorationsWidth: 0,
        lineNumbersMinChars: 0,
        revealHorizontalRightPadding: 0,
        bracketPairColorization: {
          enabled: !0,
          independentColorPoolPerBracketType: !1
        },
        scrollBeyondLastLine: !1,
        scrollbar: {
          vertical: "hidden",
          horizontal: "hidden",
          handleMouseWheel: !1
        },
        readOnly: !0,
        wordWrap: "off",
        wordWrapOverride1: "off",
        wordWrapOverride2: "off"
      }, {
        contextKeyValues: {
          [VS.inInlineEditsPreviewEditor.key]: !0
        },
        contributions: []
      }, this._editor)), this._previewEditorObs = G3(this.previewEditor), this.previewEditor.setModel(this._previewTextModel), this._register(eh(a => {
        const l = this._previewEditorLayoutInfo.read(a);
        if (!l) return;
        const c = l.editRect.withMargin(-Iqi, -H8n);
        this.previewEditor.layout({
          height: c.height,
          width: l.previewEditorWidth + 15
        }), this._editorContainer.element.style.top = `${c.top}px`, this._editorContainer.element.style.left = `${c.left}px`, this._editorContainer.element.style.width = `${l.previewEditorWidth + H8n}px`;
      })), this._register(eh(a => {
        const l = this._previewEditorLayoutInfo.read(a);
        l && this._previewEditorObs.editor.setScrollLeft(l.desiredPreviewEditorScrollLeft);
      })), this._updatePreviewEditor.recomputeInitiallyAndOnChange(this._store);
    }
    static fitsInsideViewport(t, e, n, i, r) {
      const s = G3(t),
        o = s.layoutInfoWidth.read(r),
        a = s.layoutInfoContentLeft.read(r),
        l = t.getLayoutInfo().verticalScrollbarWidth,
        c = s.layoutInfoMinimap.read(r).minimapLeft !== 0 ? s.layoutInfoMinimap.read(r).minimapWidth : 0,
        u = Vqs(s, i, void 0),
        d = n.lineEdit.newLines.reduce((f, g) => Math.max(f, Hdb(g, t, e)), 0),
        h = T4c,
        p = qdb + 2 * p8e;
      return u + d + h + p < o - a - l - c;
    }
  };
Kqs = Ae([F(5, _n), F(6, Ul)], Kqs), E(), qn(), l2(), qt(), Ve(), Qc(), Ip(), iB(), xbn(), gCt(), x2r(), oqt(), $3(), Vp(), AY(), dxr();
var Drn = class extends at {
  constructor(t, e, n, i) {
    super(), this._editor = t, this._edit = e, this._tabAction = n, this._languageService = i, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._start = this._editor.observePosition(_E(this._edit.range.getStartPosition()), this._store), this._end = this._editor.observePosition(_E(this._edit.range.getEndPosition()), this._store), this._line = document.createElement("div"), this._hoverableElement = Sc(this, null), this.isHovered = this._hoverableElement.map((r, s) => r?.didMouseMoveDuringHover.read(s) ?? !1), this._renderTextEffect = ea(r => {
      const s = this._editor.model.get(),
        o = s.getLineContent(this._edit.range.startLineNumber),
        a = yF.replace(new km(this._edit.range.startColumn - 1, this._edit.range.endColumn - 1), this._edit.text),
        l = a.apply(o),
        c = s.tokenization.tokenizeLinesAt(this._edit.range.startLineNumber, [l])?.[0];
      let u;
      c ? u = vai.fromLineTokens(c).slice(a.getRangeAfterApply()).toLineTokens(this._edit.text, this._languageService.languageIdCodec) : u = _D.createEmpty(this._edit.text, this._languageService.languageIdCodec);
      const d = I2r(new Rci([u]), Pci.fromEditor(this._editor.editor).withSetWidth(!1).withScrollBeyondLastColumn(0), [], this._line, !0);
      this._line.style.width = `${d.minWidthInPx}px`;
    }), this._layout = ea(this, r => {
      this._renderTextEffect.read(r);
      const s = this._start.read(r),
        o = this._end.read(r);
      if (!s || !o || s.x > o.x || s.y > o.y) return;
      const a = this._editor.getOption(68).read(r),
        l = this._editor.scrollLeft.read(r),
        c = this._editor.getOption(52).read(r).typicalHalfwidthCharacterWidth,
        u = 3 * c,
        d = 4,
        h = new qve(u, d),
        p = SF.fromPoints(s, o).withHeight(a).translateX(-l),
        f = SF.fromPointSize(p.getLeftBottom().add(h), new qve(this._edit.text.length * c, p.height)),
        g = f.withLeft(p.left);
      return {
        originalLine: p,
        modifiedLine: f,
        lowerBackground: g,
        lineHeight: a
      };
    }), this._root = P_.div({
      class: "word-replacement"
    }, [ea(r => {
      const s = VDt(this._layout).read(r);
      if (!s) return [];
      const o = this._editor.layoutInfoContentLeft.read(r),
        a = 1,
        l = zqs(this._tabAction).map(u => tl(u)).read(r),
        c = Tqi(this._tabAction).map(u => tl(u)).read(r);
      return [P_.div({
        style: {
          position: "absolute",
          top: 0,
          left: o,
          width: this._editor.contentWidth,
          height: this._editor.editor.getContentHeight(),
          overflow: "hidden",
          pointerEvents: "none"
        }
      }, [P_.div({
        style: {
          position: "absolute",
          ...KDt(u => s.read(u).lowerBackground.withMargin(a, 2 * a, a, 0)),
          background: tl(Jk),
          cursor: "pointer",
          pointerEvents: "auto"
        },
        onmousedown: u => {
          u.preventDefault();
        },
        onmouseup: u => this._onDidClick.fire(new rT(Qr(u), u)),
        obsRef: u => {
          this._hoverableElement.set(u, void 0);
        }
      }), P_.div({
        style: {
          position: "absolute",
          ...KDt(u => s.read(u).modifiedLine.withMargin(1, 2)),
          fontFamily: this._editor.getOption(51),
          fontSize: this._editor.getOption(54),
          fontWeight: this._editor.getOption(55),
          pointerEvents: "none",
          boxSizing: "border-box",
          borderRadius: "4px",
          border: `${a}px solid ${c}`,
          background: tl(pfE),
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          outline: `2px solid ${tl(Jk)}`
        }
      }, [this._line]), P_.div({
        style: {
          position: "absolute",
          ...KDt(u => s.read(u).originalLine.withMargin(1)),
          boxSizing: "border-box",
          borderRadius: "4px",
          border: `${a}px solid ${l}`,
          background: tl(dfE),
          pointerEvents: "none"
        }
      }, []), P_.svg({
        width: 11,
        height: 14,
        viewBox: "0 0 11 14",
        fill: "none",
        style: {
          position: "absolute",
          left: s.map(u => u.modifiedLine.left - 16),
          top: s.map(u => u.modifiedLine.top + Math.round((u.lineHeight - 14 - 5) / 2))
        }
      }, [P_.svgElem("path", {
        d: "M1 0C1 2.98966 1 5.92087 1 8.49952C1 9.60409 1.89543 10.5 3 10.5H10.5",
        stroke: tl(jKo)
      }), P_.svgElem("path", {
        d: "M6 7.5L9.99999 10.49998L6 13.5",
        stroke: tl(jKo)
      })])])];
    })]).keepUpdated(this._store), this._register(this._editor.createOverlayWidget({
      domNode: this._root.element,
      minContentWidthInPx: _E(0),
      position: _E({
        preference: {
          top: 0,
          left: 0
        }
      }),
      allowEditorOverflow: !1
    }));
  }
};
Drn.MAX_LENGTH = 100, Drn = Ae([F(3, Dh)], Drn), E(), qt(), Ve(), Qc(), AZ(), P2r(), $3(), Js(), Jw(), AC();
var OfE = class extends at {
    constructor(t, e, n) {
      super(), this._originalEditor = t, this._state = e, this._modifiedTextModel = n, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this.isHovered = G3(this._originalEditor).isTargetHovered(r => r.target.type === 6 && r.target.detail.injectedText?.options.attachedData instanceof E4c && r.target.detail.injectedText.options.attachedData.owner === this, this._store), this._tokenizationFinished = BfE(this._modifiedTextModel), this._decorations = ea(this, r => {
        const s = this._state.read(r);
        if (!s) return;
        const o = s.modifiedText,
          a = s.mode === "insertionInline",
          l = s.diff.length === 1 && s.diff[0].innerChanges?.length === 1,
          c = !0,
          u = [],
          d = [],
          h = eg.register({
            className: "inlineCompletions-line-insert",
            description: "line-insert",
            isWholeLine: !0,
            marginClassName: "gutter-insert"
          }),
          p = eg.register({
            className: "inlineCompletions-line-delete",
            description: "line-delete",
            isWholeLine: !0,
            marginClassName: "gutter-delete"
          }),
          f = eg.register({
            className: "inlineCompletions-char-delete",
            description: "char-delete",
            isWholeLine: !1
          }),
          g = eg.register({
            className: "inlineCompletions-char-insert",
            description: "char-insert",
            isWholeLine: !0
          }),
          _ = eg.register({
            className: "inlineCompletions-char-insert",
            description: "char-insert",
            shouldFillLineOnLineBreak: !0
          }),
          b = eg.register({
            className: "inlineCompletions-char-insert diff-range-empty",
            description: "char-insert diff-range-empty"
          });
        for (const y of s.diff) if (s.mode !== "sideBySide" && s.mode !== "deletion" && s.mode !== "insertionInline" && (y.original.isEmpty || u.push({
          range: y.original.toInclusiveRange(),
          options: p
        }), y.modified.isEmpty || d.push({
          range: y.modified.toInclusiveRange(),
          options: h
        })), y.modified.isEmpty || y.original.isEmpty) y.original.isEmpty || u.push({
          range: y.original.toInclusiveRange(),
          options: f
        }), y.modified.isEmpty || d.push({
          range: y.modified.toInclusiveRange(),
          options: g
        });else {
          const k = a && zdb(y);
          for (const w of y.innerChanges || []) {
            if (y.original.contains(w.originalRange.startLineNumber)) {
              const T = this._originalEditor.getModel()?.getValueInRange(w.originalRange, 1);
              u.push({
                range: w.originalRange,
                options: {
                  description: "char-delete",
                  shouldFillLineOnLineBreak: !1,
                  className: m4c("inlineCompletions-char-delete", w.originalRange.isSingleLine() && s.mode === "insertionInline" && "single-line-inline", w.originalRange.isEmpty() && "empty", (w.originalRange.isEmpty() && l || s.mode === "deletion" && T === `
`) && c && !k && "diff-range-empty"),
                  inlineClassName: k ? m4c("strike-through", "inlineCompletions") : null,
                  zIndex: 1
                }
              });
            }
            if (y.modified.contains(w.modifiedRange.startLineNumber) && d.push({
              range: w.modifiedRange,
              options: w.modifiedRange.isEmpty() && c && !k && l ? b : _
            }), k) {
              const T = o.getValueOfRange(w.modifiedRange),
                I = T.length > 3 ? [{
                  text: T.slice(0, 1),
                  extraClasses: ["start"],
                  offsetRange: new km(w.modifiedRange.startColumn - 1, w.modifiedRange.startColumn)
                }, {
                  text: T.slice(1, -1),
                  extraClasses: [],
                  offsetRange: new km(w.modifiedRange.startColumn, w.modifiedRange.endColumn - 2)
                }, {
                  text: T.slice(-1),
                  extraClasses: ["end"],
                  offsetRange: new km(w.modifiedRange.endColumn - 2, w.modifiedRange.endColumn - 1)
                }] : [{
                  text: T,
                  extraClasses: ["start", "end"],
                  offsetRange: new km(w.modifiedRange.startColumn - 1, w.modifiedRange.endColumn)
                }];
              this._tokenizationFinished.read(r);
              const A = this._modifiedTextModel.tokenization.getLineTokens(w.modifiedRange.startLineNumber);
              for (const {
                text: P,
                extraClasses: M,
                offsetRange: N
              } of I) u.push({
                range: zt.fromPositions(w.originalRange.getEndPosition()),
                options: {
                  description: "inserted-text",
                  before: {
                    tokens: A.getTokensInRange(N),
                    content: P,
                    inlineClassName: m4c("inlineCompletions-char-insert", w.modifiedRange.isSingleLine() && s.mode === "insertionInline" && "single-line-inline", ...M),
                    cursorStops: Lve.None,
                    attachedData: new E4c(this)
                  },
                  zIndex: 2,
                  showIfCollapsed: !0
                }
              });
            }
          }
        }
        return {
          originalDecorations: u,
          modifiedDecorations: d
        };
      }), this._register(G3(this._originalEditor).setDecorations(this._decorations.map(r => r?.originalDecorations ?? [])));
      const i = this._state.map(r => r?.modifiedCodeEditor);
      this._register(BI((r, s) => {
        const o = i.read(r);
        o && s.add(G3(o).setDecorations(this._decorations.map(a => a?.modifiedDecorations ?? [])));
      })), this._register(this._originalEditor.onMouseUp(r => {
        if (r.target.type !== 6) return;
        const s = r.target.detail.injectedText?.options.attachedData;
        s instanceof E4c && s.owner === this && this._onDidClick.fire(r.event);
      }));
    }
    static supportsInlineDiffRendering(t) {
      return zdb(t);
    }
  },
  E4c = class {
    constructor(t) {
      this.owner = t;
    }
  };
function zdb(t) {
  return t.innerChanges ? t.innerChanges.every(e => A2r(e.modifiedRange) && A2r(e.originalRange)) : !1;
}
var FfE = 0;
function BfE(t) {
  return qv(t.onDidChangeTokens, () => FfE++);
}