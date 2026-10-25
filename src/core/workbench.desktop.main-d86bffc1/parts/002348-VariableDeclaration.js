var RQt = 0,
  THn = 0,
  ixb = !1,
  hIe = 1,
  Qst = 1,
  zHe = 4,
  Czo = 20,
  sPp = 12,
  Qgr = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._editor = e, this._edit = t, this._previewTextModel = n, this._uiState = i, this._tabAction = r, this._instantiationService = s, this._themeService = o, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._display = Os(this, a => this._uiState.read(a) ? "block" : "none"), this.previewRef = Qg.ref(), this._editorContainer = Qg.div({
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
          this._onDidClick.fire(new sb(Ii(a), a));
        }
      }, [Qg.div({
        class: "preview",
        style: {
          pointerEvents: "none"
        },
        ref: this.previewRef
      })]).keepUpdated(this._store), this.isHovered = this._editorContainer.didMouseMoveDuringHover, this._activeViewZones = [], this._updatePreviewEditor = Os(a => {
        this._editorContainer.readEffect(a), this._previewEditorObs.model.read(a), this._display.read(a), this._nonOverflowView && (this._nonOverflowView.element.style.display = this._display.read(a));
        const c = this._uiState.read(a),
          l = this._edit.read(a);
        if (!c || !l) return;
        const u = l.originalLineRange,
          h = [];
        u.startLineNumber > 1 && h.push(new _t(1, 1, u.startLineNumber - 1, 1)), u.startLineNumber + c.newTextLineCount < this._previewTextModel.getLineCount() + 1 && h.push(new _t(u.startLineNumber + c.newTextLineCount, 1, this._previewTextModel.getLineCount() + 1, 1)), this.previewEditor.setHiddenAreas(h, void 0, !0);
        const p = [...this._activeViewZones];
        this._activeViewZones = [];
        const g = u.endLineNumberExclusive - u.startLineNumber - c.newTextLineCount;
        this.previewEditor.changeViewZones(f => {
          p.forEach(v => f.removeZone(v)), g > 0 && this._activeViewZones.push(f.addZone({
            afterLineNumber: u.startLineNumber + c.newTextLineCount - 1,
            heightInLines: g,
            showInHiddenAreas: !0,
            domNode: ze("div.diagonal-fill.inline-edits-view-zone")
          }));
        });
      }), this._previewEditorWidth = Os(this, a => {
        const c = this._edit.read(a);
        return c ? (this._updatePreviewEditor.read(a), Zgr(this._previewEditorObs, c.modifiedLineRange, a)) : 0;
      }), this._cursorPosIfTouchesEdit = Os(this, a => {
        const c = this._editorObs.cursorPosition.read(a),
          l = this._edit.read(a);
        if (!(!l || !c)) return l.modifiedLineRange.contains(c.lineNumber) ? c : void 0;
      }), this._originalStartPosition = Os(this, a => {
        const c = this._edit.read(a);
        return c ? new Yn(c.originalLineRange.startLineNumber, 1) : null;
      }), this._originalEndPosition = Os(this, a => {
        const c = this._edit.read(a);
        return c ? new Yn(c.originalLineRange.endLineNumberExclusive, 1) : null;
      }), this._editorMaxContentWidthInRange = Os(this, a => {
        const c = this._originalDisplayRange.read(a);
        return c ? (this._editorObs.versionId.read(a), v9e(this, (l, u) => {
          const h = Zgr(this._editorObs, c, l);
          return Math.max(h, u ?? 0);
        })) : Nw(0);
      }).map((a, c) => a.read(c)), this._previewEditorLayoutInfo = Os(this, a => {
        const c = this._edit.read(a);
        if (!c || !this._uiState.read(a)) return null;
        const u = c.originalLineRange,
          h = this._editorObs.scrollLeft.read(a),
          p = this._editorMaxContentWidthInRange.read(a),
          g = this._editorObs.layoutInfo.read(a),
          f = this._previewEditorWidth.read(a),
          v = g.contentWidth - g.verticalScrollbarWidth,
          b = this._editor.getContainerDomNode().getBoundingClientRect(),
          y = g.contentLeft + g.contentWidth + b.left,
          w = Ii(this._editor.getContainerDomNode()).innerWidth - y,
          E = Ii(this._editor.getContainerDomNode()).innerWidth - b.right,
          x = Math.min(g.contentWidth * .3, f, 100),
          A = 0,
          M = A + w,
          D = this._cursorPosIfTouchesEdit.read(a),
          L = Math.max(v + h - A - Math.max(0, x - M), Math.min(D ? VIb(this._editorObs, D, a) + 50 : 0, v + h)),
          O = Math.min(p + Czo, L),
          F = p + Czo + f + 70,
          H = L - O;
        let B, G;
        O > h ? (B = 0, G = g.contentLeft + O - h) : (B = h - O, G = g.contentLeft);
        const j = this._originalVerticalStartPosition.read(a) ?? this._editor.getTopForLineNumber(u.startLineNumber) - this._editorObs.scrollTop.read(a),
          q = this._originalVerticalEndPosition.read(a) ?? this._editor.getBottomForLineNumber(u.endLineNumberExclusive - 1) - this._editorObs.scrollTop.read(a),
          z = g.contentLeft - h;
        let Y = EN.fromLeftTopRightBottom(z, j, G, q);
        const Z = Y.height === 0;
        Z || (Y = Y.withMargin(THn, RQt));
        const X = this._editor.getOption(68) * c.modifiedLineRange.length,
          K = q - j,
          Q = Math.max(K, X),
          te = H === 0,
          ee = 0,
          ne = Math.min(f + sPp, E + g.width - g.contentLeft - ee);
        let oe = EN.fromLeftTopWidthHeight(Y.right + ee, j, ne, Q);
        return Z ? oe = oe.withMargin(THn, RQt).translateY(THn) : oe = oe.withMargin(THn, RQt).translateX(RQt + hIe), {
          codeRect: Y,
          editRect: oe,
          codeScrollLeft: h,
          contentLeft: g.contentLeft,
          isInsertion: Z,
          maxContentWidth: F,
          shouldShowShadow: te,
          desiredPreviewEditorScrollLeft: B,
          previewEditorWidth: ne
        };
      }), this._shouldOverflow = Os(a => {
        if (!ixb) return !1;
        const c = this._edit.read(a)?.originalLineRange;
        if (!c) return !1;
        const l = this._stickyScrollHeight.read(a);
        return !(this._editor.getTopForLineNumber(c.startLineNumber) - this._editorObs.scrollTop.read(a) <= l || this._editor.getTopForLineNumber(c.endLineNumberExclusive) - this._editorObs.scrollTop.read(a) >= this._editorObs.layoutInfo.read(a).height);
      }), this._backgroundSvg = Qg.svg({
        transform: "translate(-0.5 -0.5)",
        style: {
          overflow: "visible",
          pointerEvents: "none",
          position: "absolute"
        }
      }, [Qg.svgElem("path", {
        class: "rightOfModifiedBackgroundCoverUp",
        d: Os(a => {
          const c = this._previewEditorLayoutInfo.read(a);
          if (!(!c || this._originalBackgroundColor.read(a).isTransparent())) return new mzo().moveTo(c.codeRect.getRightTop()).lineTo(c.codeRect.getRightTop().deltaX(1e3)).lineTo(c.codeRect.getRightBottom().deltaX(1e3)).lineTo(c.codeRect.getRightBottom()).build();
        }),
        style: {
          fill: Kgt(Fh, "transparent")
        }
      })]).keepUpdated(this._store), this._originalOverlay = Qg.div({
        style: {
          pointerEvents: "none",
          display: this._previewEditorLayoutInfo.map(a => a?.isInsertion ? "none" : "block")
        }
      }, Os(a => {
        const c = Xst(this._previewEditorLayoutInfo).read(a);
        if (!c) return;
        const l = Xgr(this._tabAction).map(E => `${hIe}px solid ${Ps(E)}`),
          u = `${hIe + Qst}px solid ${Ps(Fh)}`,
          h = c.read(a).codeScrollLeft !== 0,
          p = c.map(E => E.codeRect.bottom < E.editRect.bottom),
          g = zHe * 2 + hIe * 2,
          f = c.map(E => EN.fromLeftTopRightBottom(E.contentLeft - zHe - hIe, E.codeRect.top, E.contentLeft, E.codeRect.bottom + g)).read(a),
          v = new Oh(f.left, Number.MAX_SAFE_INTEGER),
          b = c.map(E => E.codeRect.intersectHorizontal(v)),
          y = b.map(E => E.withMargin(Qst, 0, Qst, Qst).intersectHorizontal(v)),
          w = b.map(E => EN.fromLeftTopWidthHeight(E.right - g + hIe, E.bottom - hIe, g, g).intersectHorizontal(v));
        return [Qg.div({
          class: "originalSeparatorSideBySide",
          style: {
            ...y.read(a).toStyles(),
            boxSizing: "border-box",
            borderRadius: `${zHe}px 0 0 ${zHe}px`,
            borderTop: u,
            borderBottom: u,
            borderLeft: h ? "none" : u
          }
        }), Qg.div({
          class: "originalOverlaySideBySide",
          style: {
            ...b.read(a).toStyles(),
            boxSizing: "border-box",
            borderRadius: `${zHe}px 0 0 ${zHe}px`,
            borderTop: l,
            borderBottom: l,
            borderLeft: h ? "none" : l,
            backgroundColor: Ps(yHn)
          }
        }), Qg.div({
          class: "originalCornerCutoutSideBySide",
          style: {
            pointerEvents: "none",
            display: p.map(E => E ? "block" : "none"),
            ...w.read(a).toStyles()
          }
        }, [Qg.div({
          class: "originalCornerCutoutBackground",
          style: {
            position: "absolute",
            top: "0px",
            left: "0px",
            width: "100%",
            height: "100%",
            backgroundColor: Jye(yHn, this._themeService).map(E => E.toString())
          }
        }), Qg.div({
          class: "originalCornerCutoutBorder",
          style: {
            position: "absolute",
            top: "0px",
            left: "0px",
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            borderTop: l,
            borderRight: l,
            borderRadius: "0 100% 0 0",
            backgroundColor: Ps(Fh)
          }
        })]), Qg.div({
          class: "originalOverlaySideBySideHider",
          style: {
            ...f.toStyles(),
            backgroundColor: Ps(Fh)
          }
        })];
      })).keepUpdated(this._store), this._modifiedOverlay = Qg.div({
        style: {
          pointerEvents: "none"
        }
      }, Os(a => {
        const c = Xst(this._previewEditorLayoutInfo).read(a);
        if (!c) return;
        const u = c.map(b => b.codeRect.bottom < b.editRect.bottom).map(b => `0 ${zHe}px ${zHe}px ${b ? zHe : 0}px`),
          h = Jye(wHn(this._tabAction), this._themeService).map(b => `1px solid ${b.toString()}`),
          p = `${hIe + Qst}px solid ${Ps(Fh)}`,
          g = c.map(b => b.editRect.withMargin(0, hIe)),
          f = g.map(b => b.withMargin(Qst, Qst, Qst, 0)),
          v = Os(b => {
            const y = g.read(b),
              w = c.read(b);
            return !w.isInsertion || w.contentLeft >= y.left ? EN.fromLeftTopWidthHeight(y.left, y.top, 0, 0) : new EN(w.contentLeft, y.top, y.left, y.top + hIe * 2);
          });
        return [Qg.div({
          class: "modifiedInsertionSideBySide",
          style: {
            ...v.read(a).toStyles(),
            backgroundColor: wHn(this._tabAction).map(b => Ps(b))
          }
        }), Qg.div({
          class: "modifiedSeparatorSideBySide",
          style: {
            ...f.read(a).toStyles(),
            borderRadius: u,
            borderTop: p,
            borderBottom: p,
            borderRight: p,
            boxSizing: "border-box"
          }
        }), Qg.div({
          class: "modifiedOverlaySideBySide",
          style: {
            ...g.read(a).toStyles(),
            borderRadius: u,
            border: h,
            boxSizing: "border-box",
            backgroundColor: Ps(JDp)
          }
        })];
      })).keepUpdated(this._store), this._nonOverflowView = Qg.div({
        class: "inline-edits-view",
        style: {
          position: "absolute",
          overflow: "visible",
          top: "0px",
          left: "0px",
          zIndex: "0",
          display: this._display
        }
      }, [this._backgroundSvg, Os(this, a => this._shouldOverflow.read(a) ? [] : [this._editorContainer, this._originalOverlay, this._modifiedOverlay])]).keepUpdated(this._store), this._originalDisplayRange = this._uiState.map(a => a?.originalDisplayRange), this._originalBackgroundColor = Yp(this, this._themeService.onDidColorThemeChange, () => this._themeService.getColorTheme().getColor(yHn) ?? Ri.transparent), this._editorObs = fR(this._editor), this._originalVerticalStartPosition = this._editorObs.observePosition(this._originalStartPosition, this._store).map(a => a?.y), this._originalVerticalEndPosition = this._editorObs.observePosition(this._originalEndPosition, this._store).map(a => a?.y), this._stickyScrollController = Oae.get(this._editorObs.editor), this._stickyScrollHeight = this._stickyScrollController ? Yp(this._stickyScrollController.onDidChangeStickyScrollHeight, () => this._stickyScrollController.stickyScrollWidgetHeight) : Nw(0), this._register(this._editorObs.createOverlayWidget({
        domNode: this._nonOverflowView.element,
        position: Nw(null),
        allowEditorOverflow: !1,
        minContentWidthInPx: Os(a => {
          const c = this._previewEditorLayoutInfo.read(a)?.maxContentWidth;
          return c === void 0 ? 0 : c;
        })
      })), this.previewEditor = this._register(this._instantiationService.createInstance(M6, this.previewRef.element, {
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
          [Xb.inInlineEditsPreviewEditor.key]: !0
        },
        contributions: []
      }, this._editor)), this._previewEditorObs = fR(this.previewEditor), this.previewEditor.setModel(this._previewTextModel), this._register(Kc(a => {
        const c = this._previewEditorLayoutInfo.read(a);
        if (!c) return;
        const l = c.editRect.withMargin(-THn, -RQt);
        this.previewEditor.layout({
          height: l.height,
          width: c.previewEditorWidth + 15
        }), this._editorContainer.element.style.top = `${l.top}px`, this._editorContainer.element.style.left = `${l.left}px`, this._editorContainer.element.style.width = `${c.previewEditorWidth + RQt}px`;
      })), this._register(Kc(a => {
        const c = this._previewEditorLayoutInfo.read(a);
        c && this._previewEditorObs.editor.setScrollLeft(c.desiredPreviewEditorScrollLeft);
      })), this._updatePreviewEditor.recomputeInitiallyAndOnChange(this._store);
    }
    static fitsInsideViewport(e, t, n, i, r) {
      const s = fR(e),
        o = s.layoutInfoWidth.read(r),
        a = s.layoutInfoContentLeft.read(r),
        c = e.getLayoutInfo().verticalScrollbarWidth,
        l = s.layoutInfoMinimap.read(r).minimapLeft !== 0 ? s.layoutInfoMinimap.read(r).minimapWidth : 0,
        u = Zgr(s, i, void 0),
        h = n.lineEdit.newLines.reduce((f, v) => Math.max(f, nPp(v, e, t)), 0),
        p = Czo,
        g = sPp + 2 * hIe;
      return u + h + p + g < o - a - c - l;
    }
  };
Qgr = re([C(5, wt), C(6, Gr)], Qgr), I(), Jt(), ow(), Ct(), we(), Ya(), oc(), HP(), z5t(), Fet(), jSn(), iwt(), uR(), El(), u$(), Dki();
var LIt = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._editor = e, this._edit = t, this._tabAction = n, this._languageService = i, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._start = this._editor.observePosition(Nw(this._edit.range.getStartPosition()), this._store), this._end = this._editor.observePosition(Nw(this._edit.range.getEndPosition()), this._store), this._line = document.createElement("div"), this._hoverableElement = Qo(this, null), this.isHovered = this._hoverableElement.map((r, s) => r?.didMouseMoveDuringHover.read(s) ?? !1), this._renderTextEffect = Os(r => {
      const s = this._editor.model.get(),
        o = s.getLineContent(this._edit.range.startLineNumber),
        a = TN.replace(new Oh(this._edit.range.startColumn - 1, this._edit.range.endColumn - 1), this._edit.text),
        c = a.apply(o),
        l = s.tokenization.tokenizeLinesAt(this._edit.range.startLineNumber, [c])?.[0];
      let u;
      l ? u = fbn.fromLineTokens(l).slice(a.getRangeAfterApply()).toLineTokens(this._edit.text, this._languageService.languageIdCodec) : u = vA.createEmpty(this._edit.text, this._languageService.languageIdCodec);
      const h = GSn(new V5t([u]), q5t.fromEditor(this._editor.editor).withSetWidth(!1).withScrollBeyondLastColumn(0), [], this._line, !0);
      this._line.style.width = `${h.minWidthInPx}px`;
    }), this._layout = Os(this, r => {
      this._renderTextEffect.read(r);
      const s = this._start.read(r),
        o = this._end.read(r);
      if (!s || !o || s.x > o.x || s.y > o.y) return;
      const a = this._editor.getOption(68).read(r),
        c = this._editor.scrollLeft.read(r),
        l = this._editor.getOption(52).read(r).typicalHalfwidthCharacterWidth,
        u = 3 * l,
        h = 4,
        p = new bse(u, h),
        g = EN.fromPoints(s, o).withHeight(a).translateX(-c),
        f = EN.fromPointSize(g.getLeftBottom().add(p), new bse(this._edit.text.length * l, g.height)),
        v = f.withLeft(g.left);
      return {
        originalLine: g,
        modifiedLine: f,
        lowerBackground: v,
        lineHeight: a
      };
    }), this._root = Qg.div({
      class: "word-replacement"
    }, [Os(r => {
      const s = Xst(this._layout).read(r);
      if (!s) return [];
      const o = this._editor.layoutInfoContentLeft.read(r),
        a = 1,
        c = Xgr(this._tabAction).map(u => Ps(u)).read(r),
        l = wHn(this._tabAction).map(u => Ps(u)).read(r);
      return [Qg.div({
        style: {
          position: "absolute",
          top: 0,
          left: o,
          width: this._editor.contentWidth,
          height: this._editor.editor.getContentHeight(),
          overflow: "hidden",
          pointerEvents: "none"
        }
      }, [Qg.div({
        style: {
          position: "absolute",
          ...Zst(u => s.read(u).lowerBackground.withMargin(a, 2 * a, a, 0)),
          background: Ps(Fh),
          cursor: "pointer",
          pointerEvents: "auto"
        },
        onmousedown: u => {
          u.preventDefault();
        },
        onmouseup: u => this._onDidClick.fire(new sb(Ii(u), u)),
        obsRef: u => {
          this._hoverableElement.set(u, void 0);
        }
      }), Qg.div({
        style: {
          position: "absolute",
          ...Zst(u => s.read(u).modifiedLine.withMargin(1, 2)),
          fontFamily: this._editor.getOption(51),
          fontSize: this._editor.getOption(54),
          fontWeight: this._editor.getOption(55),
          pointerEvents: "none",
          boxSizing: "border-box",
          borderRadius: "4px",
          border: `${a}px solid ${l}`,
          background: Ps(NIb),
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          outline: `2px solid ${Ps(Fh)}`
        }
      }, [this._line]), Qg.div({
        style: {
          position: "absolute",
          ...Zst(u => s.read(u).originalLine.withMargin(1)),
          boxSizing: "border-box",
          borderRadius: "4px",
          border: `${a}px solid ${c}`,
          background: Ps(PIb),
          pointerEvents: "none"
        }
      }, []), Qg.svg({
        width: 11,
        height: 14,
        viewBox: "0 0 11 14",
        fill: "none",
        style: {
          position: "absolute",
          left: s.map(u => u.modifiedLine.left - 16),
          top: s.map(u => u.modifiedLine.top + Math.round((u.lineHeight - 14 - 5) / 2))
        }
      }, [Qg.svgElem("path", {
        d: "M1 0C1 2.98966 1 5.92087 1 8.49952C1 9.60409 1.89543 10.5 3 10.5H10.5",
        stroke: Ps(zki)
      }), Qg.svgElem("path", {
        d: "M6 7.5L9.99999 10.49998L6 13.5",
        stroke: Ps(zki)
      })])])];
    })]).keepUpdated(this._store), this._register(this._editor.createOverlayWidget({
      domNode: this._root.element,
      minContentWidthInPx: Nw(0),
      position: Nw({
        preference: {
          top: 0,
          left: 0
        }
      }),
      allowEditorOverflow: !1
    }));
  }
};
LIt.MAX_LENGTH = 100, LIt = re([C(3, gc)], LIt), I(), Ct(), we(), Ya(), iG(), u1i(), uR(), rr(), Ab(), Av();
var rxb = class extends Ee {
    constructor(e, t, n) {
      super(), this._originalEditor = e, this._state = t, this._modifiedTextModel = n, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this.isHovered = fR(this._originalEditor).isTargetHovered(r => r.target.type === 6 && r.target.detail.injectedText?.options.attachedData instanceof Tzo && r.target.detail.injectedText.options.attachedData.owner === this, this._store), this._tokenizationFinished = oxb(this._modifiedTextModel), this._decorations = Os(this, r => {
        const s = this._state.read(r);
        if (!s) return;
        const o = s.modifiedText,
          a = s.mode === "insertionInline",
          c = s.diff.length === 1 && s.diff[0].innerChanges?.length === 1,
          l = !0,
          u = [],
          h = [],
          p = Zd.register({
            className: "inlineCompletions-line-insert",
            description: "line-insert",
            isWholeLine: !0,
            marginClassName: "gutter-insert"
          }),
          g = Zd.register({
            className: "inlineCompletions-line-delete",
            description: "line-delete",
            isWholeLine: !0,
            marginClassName: "gutter-delete"
          }),
          f = Zd.register({
            className: "inlineCompletions-char-delete",
            description: "char-delete",
            isWholeLine: !1
          }),
          v = Zd.register({
            className: "inlineCompletions-char-insert",
            description: "char-insert",
            isWholeLine: !0
          }),
          b = Zd.register({
            className: "inlineCompletions-char-insert",
            description: "char-insert",
            shouldFillLineOnLineBreak: !0
          }),
          y = Zd.register({
            className: "inlineCompletions-char-insert diff-range-empty",
            description: "char-insert diff-range-empty"
          });
        for (const w of s.diff) if (s.mode !== "sideBySide" && s.mode !== "deletion" && s.mode !== "insertionInline" && (w.original.isEmpty || u.push({
          range: w.original.toInclusiveRange(),
          options: g
        }), w.modified.isEmpty || h.push({
          range: w.modified.toInclusiveRange(),
          options: p
        })), w.modified.isEmpty || w.original.isEmpty) w.original.isEmpty || u.push({
          range: w.original.toInclusiveRange(),
          options: f
        }), w.modified.isEmpty || h.push({
          range: w.modified.toInclusiveRange(),
          options: v
        });else {
          const x = a && oPp(w);
          for (const A of w.innerChanges || []) {
            if (w.original.contains(A.originalRange.startLineNumber)) {
              const M = this._originalEditor.getModel()?.getValueInRange(A.originalRange, 1);
              u.push({
                range: A.originalRange,
                options: {
                  description: "char-delete",
                  shouldFillLineOnLineBreak: !1,
                  className: pzo("inlineCompletions-char-delete", A.originalRange.isSingleLine() && s.mode === "insertionInline" && "single-line-inline", A.originalRange.isEmpty() && "empty", (A.originalRange.isEmpty() && c || s.mode === "deletion" && M === `
`) && l && !x && "diff-range-empty"),
                  inlineClassName: x ? pzo("strike-through", "inlineCompletions") : null,
                  zIndex: 1
                }
              });
            }
            if (w.modified.contains(A.modifiedRange.startLineNumber) && h.push({
              range: A.modifiedRange,
              options: A.modifiedRange.isEmpty() && l && !x && c ? y : b
            }), x) {
              const M = o.getValueOfRange(A.modifiedRange),
                D = M.length > 3 ? [{
                  text: M.slice(0, 1),
                  extraClasses: ["start"],
                  offsetRange: new Oh(A.modifiedRange.startColumn - 1, A.modifiedRange.startColumn)
                }, {
                  text: M.slice(1, -1),
                  extraClasses: [],
                  offsetRange: new Oh(A.modifiedRange.startColumn, A.modifiedRange.endColumn - 2)
                }, {
                  text: M.slice(-1),
                  extraClasses: ["end"],
                  offsetRange: new Oh(A.modifiedRange.endColumn - 2, A.modifiedRange.endColumn - 1)
                }] : [{
                  text: M,
                  extraClasses: ["start", "end"],
                  offsetRange: new Oh(A.modifiedRange.startColumn - 1, A.modifiedRange.endColumn)
                }];
              this._tokenizationFinished.read(r);
              const L = this._modifiedTextModel.tokenization.getLineTokens(A.modifiedRange.startLineNumber);
              for (const {
                text: O,
                extraClasses: F,
                offsetRange: H
              } of D) u.push({
                range: _t.fromPositions(A.originalRange.getEndPosition()),
                options: {
                  description: "inserted-text",
                  before: {
                    tokens: L.getTokensInRange(H),
                    content: O,
                    inlineClassName: pzo("inlineCompletions-char-insert", A.modifiedRange.isSingleLine() && s.mode === "insertionInline" && "single-line-inline", ...F),
                    cursorStops: jW.None,
                    attachedData: new Tzo(this)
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
          modifiedDecorations: h
        };
      }), this._register(fR(this._originalEditor).setDecorations(this._decorations.map(r => r?.originalDecorations ?? [])));
      const i = this._state.map(r => r?.modifiedCodeEditor);
      this._register(aw((r, s) => {
        const o = i.read(r);
        o && s.add(fR(o).setDecorations(this._decorations.map(a => a?.modifiedDecorations ?? [])));
      })), this._register(this._originalEditor.onMouseUp(r => {
        if (r.target.type !== 6) return;
        const s = r.target.detail.injectedText?.options.attachedData;
        s instanceof Tzo && s.owner === this && this._onDidClick.fire(r.event);
      }));
    }
    static supportsInlineDiffRendering(e) {
      return oPp(e);
    }
  },
  Tzo = class {
    constructor(e) {
      this.owner = e;
    }
  };
function oPp(e) {
  return e.innerChanges ? e.innerChanges.every(t => c1i(t.modifiedRange) && c1i(t.originalRange)) : !1;
}
var sxb = 0;
function oxb(e) {
  return Yp(e.onDidChangeTokens, () => sxb++);
}