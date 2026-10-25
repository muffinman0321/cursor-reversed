var fzo = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this._editorObs = e, this._originalRange = t, this._verticalOffset = n, this._host = i, this._model = r, this._isHoveringOverInlineEdit = s, this._focusIsInMenu = o, this._hoverService = a, this._instantiationService = c, this._storageService = l, this._accessibilityService = u, this._activeCompletionId = Os(p => {
      if (!this._layout.read(p)) return;
      const f = this._model.read(p);
      if (f) return f.inlineEdit.inlineCompletion.id;
    }), this._newUserAnimationDisposable = this._register(new on()), this._firstToSecondTimeUserDisposable = this._register(new on()), this._secondTimeToActiveUserDisposable = this._register(new on()), this._state = lee((p, g) => {
      const f = this._originalRangeObs.read(p);
      if (f) return {
        range: f,
        lineOffsetRange: this._editorObs.observeLineOffsetRange(f, g)
      };
    }), this._lineNumberToRender = Os(this, p => {
      if (this._verticalOffset.read(p) !== 0) return "";
      const g = this._originalRange.read(p)?.startLineNumber,
        f = this._editorObs.getOption(69).read(p);
      if (g === void 0 || f.renderType === 0) return "";
      if (f.renderType === 3) {
        const v = this._editorObs.cursorPosition.read(p);
        return g % 10 === 0 || v && v.lineNumber === g ? g.toString() : "";
      }
      if (f.renderType === 2) {
        const v = this._editorObs.cursorPosition.read(p);
        if (!v) return "";
        const b = Math.abs(g - v.lineNumber);
        return b === 0 ? g.toString() : b.toString();
      }
      return f.renderType === 4 ? f.renderFn ? f.renderFn(g) : "" : g.toString();
    }), this._layout = Os(this, p => {
      const g = this._state.read(p);
      if (!g) return;
      const f = this._editorObs.layoutInfo.read(p),
        v = this._editorObs.getOption(68).read(p),
        b = 1,
        y = 1,
        w = 1,
        E = EN.fromLeftTopRightBottom(0, 0, f.width, f.height - b),
        x = E.withTop(this._stickyScrollHeight.read(p)),
        A = g.lineOffsetRange.read(p),
        M = EN.fromRanges(Oh.fromTo(y + f.glyphMarginLeft, f.decorationsLeft + f.decorationsWidth - w), A),
        D = this._verticalOffset.read(p);
      let L = M.withHeight(v).withWidth(22).translateY(D);
      const O = L.moveToBeContainedIn(x),
        F = M;
      L = M.containsRect(O) ? O : O.moveToBeContainedIn(E.intersect(M.union(E.withHeight(v))));
      const H = F.containsRect(L) && x.containsRect(L);
      let B = M.containsRect(L) ? "right" : L.top > M.top ? "top" : "bottom",
        G = L.withWidth(0),
        j = L;
      H && L.top === M.top + D && (L = L.withWidth(f.decorationsLeft + f.decorationsWidth - f.glyphMarginLeft - y - w), G = L.intersectHorizontal(new Oh(0, Math.max(f.lineNumbersLeft + f.lineNumbersWidth - y - 1, 0))), j = j.translateX(G.width));
      let q;
      H && (this._isHoveredOverIconDebounced.read(p) || this._isHoveredOverInlineEditDebounced.read(p)) ? (q = D5(Oe.check), B = "right") : q = this._tabAction.read(p) === pQ.Accept ? D5(Oe.keyboardTab) : D5(Oe.arrowRight);
      let z = 0;
      switch (B) {
        case "right":
          z = 0;
          break;
        case "bottom":
          z = 90;
          break;
        case "top":
          z = -90;
          break;
      }
      return {
        rect: F,
        icon: q,
        rotation: z,
        docked: H,
        iconRect: j,
        pillRect: L,
        lineHeight: v,
        lineNumberRect: G
      };
    }), this._iconRef = Qg.ref(), this._hoverVisible = Qo(this, !1), this.isHoverVisible = this._hoverVisible, this._isHoveredOverIcon = Qo(this, !1), this._isHoveredOverIconDebounced = trs(this._isHoveredOverIcon, 100), this._tabAction = Os(this, p => {
      const g = this._model.read(p);
      return g ? g.tabAction.read(p) : pQ.Inactive;
    }), this._indicator = Qg.div({
      class: "inline-edits-view-gutter-indicator",
      onclick: () => {
        const p = this._layout.map(g => g && g.docked).get();
        this._editorObs.editor.focus(), p ? this.model.accept() : this.model.jump();
      },
      tabIndex: 0,
      style: {
        position: "absolute",
        overflow: "visible"
      }
    }, Xst(this._layout).map(p => p ? [Qg.div({
      style: {
        position: "absolute",
        background: Ps(WIb),
        borderRadius: "4px",
        ...Zst(g => p.read(g).rect)
      }
    }), Qg.div({
      class: "icon",
      ref: this._iconRef,
      onmouseenter: () => {
        this._showHover();
      },
      style: {
        cursor: "pointer",
        zIndex: "1000",
        position: "absolute",
        backgroundColor: this._gutterIndicatorStyles.map(g => g.background),
        "--vscodeIconForeground": this._gutterIndicatorStyles.map(g => g.foreground),
        border: this._gutterIndicatorStyles.map(g => `1px solid ${g.border}`),
        boxSizing: "border-box",
        borderRadius: "4px",
        display: "flex",
        justifyContent: "center",
        transition: "background-color 0.2s ease-in-out, width 0.2s ease-in-out",
        ...Zst(g => p.read(g).pillRect)
      }
    }, [Qg.div({
      className: "line-number",
      style: {
        lineHeight: p.map(g => `${g.lineHeight}px`),
        display: p.map(g => g.lineNumberRect.width > 0 ? "flex" : "none"),
        alignItems: "center",
        justifyContent: "flex-end",
        width: p.map(g => g.lineNumberRect.width),
        height: "100%",
        color: this._gutterIndicatorStyles.map(g => g.foreground)
      }
    }, this._lineNumberToRender), Qg.div({
      style: {
        rotate: p.map(g => `${g.rotation}deg`),
        transition: "rotate 0.2s ease-in-out",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        width: p.map(g => `${g.iconRect.width}px`)
      }
    }, [p.map(g => g.icon)])])] : [])).keepUpdated(this._store), this._originalRangeObs = Xst(this._originalRange), this._stickyScrollController = Oae.get(this._editorObs.editor), this._stickyScrollHeight = this._stickyScrollController ? Yp(this._stickyScrollController.onDidChangeStickyScrollHeight, () => this._stickyScrollController.stickyScrollWidgetHeight) : Nw(0), this._gutterIndicatorStyles = this._tabAction.map((p, g) => {
      switch (p) {
        case pQ.Inactive:
          return {
            background: Jye(UIb, h).read(g).toString(),
            foreground: Jye(BIb, h).read(g).toString(),
            border: Jye(ePp, h).read(g).toString()
          };
        case pQ.Jump:
          return {
            background: Jye(FIb, h).read(g).toString(),
            foreground: Jye(OIb, h).read(g).toString(),
            border: Jye(xQt, h).read(g).toString()
          };
        case pQ.Accept:
          return {
            background: Jye(HIb, h).read(g).toString(),
            foreground: Jye($Ib, h).read(g).toString(),
            border: Jye(tPp, h).read(g).toString()
          };
      }
    }), this._register(this._editorObs.createOverlayWidget({
      domNode: this._indicator.element,
      position: Nw(null),
      allowEditorOverflow: !1,
      minContentWidthInPx: Nw(0)
    })), this._register(this._editorObs.editor.onMouseMove(p => {
      const f = this._iconRef.element.getBoundingClientRect(),
        v = EN.fromLeftTopWidthHeight(f.left, f.top, f.width, f.height),
        b = new bse(p.event.posx, p.event.posy);
      this._isHoveredOverIcon.set(v.containsPoint(b), void 0);
    })), this._register(this._editorObs.editor.onDidScrollChange(() => {
      this._isHoveredOverIcon.set(!1, void 0);
    })), this._isHoveredOverInlineEditDebounced = trs(this._isHoveringOverInlineEdit, 100), this._register(KO(this._isHoveredOverInlineEditDebounced, p => {
      p && this._triggerAnimation();
    })), this._newUserType === "active" && this._register(this.setupNewUserExperience()), this._register(Kc(p => {
      this._indicator.readEffect(p), this._indicator.element && this._editorObs.editor.applyFontInfo(this._indicator.element);
    })), this._register(aw((p, g) => {
      const f = this._host.read(p);
      f && g.add(f.onDidAccept(() => {
        this._storageService.store("inlineEditsGutterIndicatorUserKind", "active", -1, 0);
      }));
    }));
  }
  get model() {
    const e = this._model.get();
    if (!e) throw new ld("Inline Edit Model not available");
    return e;
  }
  get _newUserType() {
    return this._storageService.get("inlineEditsGutterIndicatorUserKind", -1, "firstTime");
  }
  set _newUserType(e) {
    switch (e) {
      case "firstTime":
        throw new ld("UserKind should not be set to first time");
      case "secondTime":
        this._firstToSecondTimeUserDisposable.clear();
        break;
      case "active":
        this._newUserAnimationDisposable.clear(), this._firstToSecondTimeUserDisposable.clear(), this._secondTimeToActiveUserDisposable.clear();
        break;
    }
    this._storageService.store("inlineEditsGutterIndicatorUserKind", e, -1, 0);
  }
  setupNewUserExperience() {
    if (this._newUserType === "active") return Ee.None;
    const e = new We();
    let t = !1,
      n = !1,
      i = 0,
      r = 0;
    return e.add(KO(this._activeCompletionId, async s => {
      if (s === void 0) return;
      const o = this._newUserType;
      switch (o) {
        case "firstTime":
          {
            for (let a = 0; a < 3 && this._activeCompletionId.get() === s; a++) await this._triggerAnimation(), await $l(500);
            break;
          }
        case "secondTime":
          {
            this._triggerAnimation();
            break;
          }
      }
      switch (o) {
        case "firstTime":
          {
            (++i >= 5 || t) && (this._newUserType = "secondTime");
            break;
          }
        case "secondTime":
          {
            ++r >= 5 && n && (this._newUserType = "active");
            break;
          }
      }
    })), e.add(KO(this._isHoveredOverIconDebounced, async s => {
      s && (t = !0);
    })), e.add(aw((s, o) => {
      const a = this._host.read(s);
      a && o.add(a.onDidAccept(() => {
        n = !0;
      }));
    })), e;
  }
  _triggerAnimation() {
    return this._accessibilityService.isMotionReduced() ? new Animation(null, null).finished : this._iconRef.element.animate([{
      outline: `2px solid ${this._gutterIndicatorStyles.map(t => t.border).get()}`,
      outlineOffset: "-1px",
      offset: 0
    }, {
      outline: "2px solid transparent",
      outlineOffset: "10px",
      offset: 1
    }], {
      duration: 500
    }).finished;
  }
  _showHover() {
    if (this._hoverVisible.get()) return;
    const e = new We(),
      t = e.add(this._instantiationService.createInstance(gzo, this.model, r => {
        r && this._editorObs.editor.focus(), i?.dispose();
      }, this._editorObs).toDisposableLiveElement()),
      n = e.add(uw(t.element));
    e.add(n.onDidBlur(() => this._focusIsInMenu.set(!1, void 0))), e.add(n.onDidFocus(() => this._focusIsInMenu.set(!0, void 0))), e.add(en(() => this._focusIsInMenu.set(!1, void 0)));
    const i = this._hoverService.showInstantHover({
      target: this._iconRef.element,
      content: t.element
    });
    i ? (this._hoverVisible.set(!0, void 0), e.add(this._editorObs.editor.onDidScrollChange(() => i.dispose())), e.add(i.onDispose(() => {
      this._hoverVisible.set(!1, void 0), e.dispose();
    }))) : e.dispose();
  }
};
fzo = re([C(7, _a), C(8, wt), C(9, _n), C(10, Cm), C(11, Gr)], fzo), I(), Jt(), Ct(), we(), Ya(), HP(), iG(), z5t();
var JIb = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._edit = t, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this.isHovered = Nw(!1), this._editorObs = fR(this._editor);
    const i = this._edit.map(a => a?.edit.edits[0] ?? null).map(a => a ? VHe(a, this._editor.getModel()).range.getStartPosition() : null),
      r = this._editorObs.observePosition(i, this._store),
      s = Os(a => {
        const c = r.read(a);
        if (!c) return null;
        const l = this._editorObs.layoutInfoContentLeft.read(a),
          u = this._editorObs.scrollLeft.read(a);
        return new bse(l + c.x - u, c.y);
      }),
      o = Qg.div({
        class: "inline-edits-collapsed-view",
        style: {
          position: "absolute",
          overflow: "visible",
          top: "0px",
          left: "0px",
          zIndex: "0",
          display: "block"
        }
      }, [[this.getCollapsedIndicator(s)]]).keepUpdated(this._store).element;
    this._register(this._editorObs.createOverlayWidget({
      domNode: o,
      position: Nw(null),
      allowEditorOverflow: !1,
      minContentWidthInPx: Nw(0)
    }));
  }
  getCollapsedIndicator(e) {
    const t = this._editorObs.layoutInfoContentLeft,
      n = e.map((r, s) => r ? r.deltaX(-t.read(s)) : null),
      i = this.createIconPath(n);
    return Qg.svg({
      class: "collapsedView",
      style: {
        position: "absolute",
        top: 0,
        left: t,
        width: this._editorObs.contentWidth,
        height: this._editorObs.editor.getContentHeight(),
        overflow: "hidden",
        pointerEvents: "none"
      }
    }, [Qg.svgElem("path", {
      class: "collapsedViewPath",
      d: i,
      fill: Ps(xQt)
    })]);
  }
  createIconPath(e) {
    return e.map(r => {
      if (!r) return new mzo().build();
      const s = r.deltaX(-6 / 2).deltaY(-1),
        o = s.deltaX(6),
        a = s.deltaY(1),
        c = o.deltaY(1),
        l = a.deltaX(6 / 2).deltaY(3);
      return new mzo().moveTo(s).lineTo(o).lineTo(c).lineTo(l).lineTo(a).lineTo(s).build();
    });
  }
};
I(), Jt(), Ct(), we(), Ya(), oc(), HP(), iG(), Fet(), uR(), ya();
var exb = 0,
  txb = 0,
  vzo = 1,
  _zo = 1,
  bzo = 4,
  nxb = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._editor = e, this._edit = t, this._uiState = n, this._tabAction = i, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._display = Os(this, o => this._uiState.read(o) ? "block" : "none"), this._editorMaxContentWidthInRange = Os(this, o => {
        const a = this._originalDisplayRange.read(o);
        return a ? (this._editorObs.versionId.read(o), v9e(this, (c, l) => {
          const u = Zgr(this._editorObs, a, c);
          return Math.max(u, l ?? 0);
        })) : Nw(0);
      }).map((o, a) => o.read(a)), this._maxPrefixTrim = Os(o => {
        const a = this._uiState.read(o);
        return a ? hzo(a.deletions, a.originalRange, [], this._editor) : {
          prefixTrim: 0,
          prefixLeftOffset: 0
        };
      }), this._editorLayoutInfo = Os(this, o => {
        const a = this._edit.read(o);
        if (!a || !this._uiState.read(o)) return null;
        const l = this._editorObs.layoutInfo.read(o),
          u = this._editorObs.scrollLeft.read(o),
          h = this._editorObs.getOption(52).map(w => w.typicalHalfwidthCharacterWidth).read(o),
          p = l.contentLeft + Math.max(this._editorMaxContentWidthInRange.read(o), h) - u,
          g = a.originalLineRange,
          f = this._originalVerticalStartPosition.read(o) ?? this._editor.getTopForLineNumber(g.startLineNumber) - this._editorObs.scrollTop.read(o),
          v = this._originalVerticalEndPosition.read(o) ?? this._editor.getTopForLineNumber(g.endLineNumberExclusive) - this._editorObs.scrollTop.read(o),
          b = l.contentLeft + this._maxPrefixTrim.read(o).prefixLeftOffset - u;
        return p <= b ? null : {
          codeRect: EN.fromLeftTopRightBottom(b, f, p, v).withMargin(txb, exb),
          contentLeft: l.contentLeft
        };
      }).recomputeInitiallyAndOnChange(this._store), this._originalOverlay = Qg.div({
        style: {
          pointerEvents: "none"
        }
      }, Os(o => {
        const a = Xst(this._editorLayoutInfo).read(o);
        if (!a) return;
        const c = a.map(h => EN.fromLeftTopRightBottom(h.contentLeft - bzo - vzo, h.codeRect.top, h.contentLeft, h.codeRect.bottom)),
          l = Os(h => {
            const p = a.read(h).codeRect,
              g = c.read(h);
            return p.intersectHorizontal(new Oh(g.left, Number.MAX_SAFE_INTEGER));
          }),
          u = l.map(h => h.withMargin(_zo, _zo));
        return [Qg.div({
          class: "originalSeparatorDeletion",
          style: {
            ...u.read(o).toStyles(),
            borderRadius: `${bzo}px`,
            border: `${vzo + _zo}px solid ${Ps(Fh)}`,
            boxSizing: "border-box"
          }
        }), Qg.div({
          class: "originalOverlayDeletion",
          style: {
            ...l.read(o).toStyles(),
            borderRadius: `${bzo}px`,
            border: Xgr(this._tabAction).map(h => `${vzo}px solid ${Ps(h)}`),
            boxSizing: "border-box",
            backgroundColor: Ps(yHn)
          }
        }), Qg.div({
          class: "originalOverlayHiderDeletion",
          style: {
            ...c.read(o).toStyles(),
            backgroundColor: Ps(Fh)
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
      }, [[this._originalOverlay]]).keepUpdated(this._store), this.isHovered = Nw(!1), this._editorObs = fR(this._editor);
      const r = Os(this, o => {
          const a = this._edit.read(o);
          return a ? new Yn(a.originalLineRange.startLineNumber, 1) : null;
        }),
        s = Os(this, o => {
          const a = this._edit.read(o);
          return a ? new Yn(a.originalLineRange.endLineNumberExclusive, 1) : null;
        });
      this._originalDisplayRange = this._uiState.map(o => o?.originalRange), this._originalVerticalStartPosition = this._editorObs.observePosition(r, this._store).map(o => o?.y), this._originalVerticalEndPosition = this._editorObs.observePosition(s, this._store).map(o => o?.y), this._register(this._editorObs.createOverlayWidget({
        domNode: this._nonOverflowView.element,
        position: Nw(null),
        allowEditorOverflow: !1,
        minContentWidthInPx: Os(o => {
          const a = this._editorLayoutInfo.read(o);
          return a === null ? 0 : a.codeRect.width;
        })
      }));
    }
  };
I(), Jt(), Ct(), we(), Ya(), nt(), oc(), HP(), iG(), Fet(), jSn(), bA(), uR(), ya(), rr(), El(), u$(), Dki(), wue(), HHi(), VHi();
var CHn = 1,
  yzo = 1,
  Szo = 4,
  kzo = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._editor = e, this._input = t, this._tabAction = n, this._languageService = r, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._state = Os(this, s => {
        const o = this._input.read(s);
        if (!o) return;
        const a = this._editor.getModel(),
          c = a.getEOL();
        if (o.startColumn === 1 && o.lineNumber > 1 && a.getLineLength(o.lineNumber) !== 0 && o.text.endsWith(c) && !o.text.startsWith(c)) {
          const l = a.getLineLength(o.lineNumber - 1) + 1;
          return {
            lineNumber: o.lineNumber - 1,
            column: l,
            text: c + o.text.slice(0, -c.length)
          };
        }
        return {
          lineNumber: o.lineNumber,
          column: o.startColumn,
          text: o.text
        };
      }), this._trimVertically = Os(this, s => {
        const o = this._state.read(s);
        if (!o) return {
          topOffset: 0,
          contentHeight: 0,
          linesTop: 0,
          linesBottom: 0
        };
        const a = o.text,
          c = this._editor.getOption(68),
          l = this._editor.getModel().getEOL(),
          u = a.split(l).length;
        let h = 0,
          p = 0;
        if (a.trim() !== "") {
          let g = 0;
          for (; g < a.length && a.startsWith(l, g); g += l.length) h += 1;
          for (let f = a.length; f > g && a.endsWith(l, f); f -= l.length) p += 1;
        }
        return {
          topOffset: h * c,
          contentHeight: (u - h - p) * c,
          linesTop: h,
          linesBottom: p
        };
      }), this._maxPrefixTrim = Os(s => {
        const o = this._state.read(s);
        if (!o) return {
          prefixLeftOffset: 0,
          prefixTrim: 0
        };
        const a = this._editor.getModel(),
          c = a.getEOL(),
          l = this._trimVertically.read(s),
          u = o.text.split(c),
          h = u.slice(l.linesTop, u.length - l.linesBottom);
        l.linesTop === 0 && (h[0] = a.getLineContent(o.lineNumber) + h[0]);
        const p = new Zl(o.lineNumber, o.lineNumber + (l.linesTop > 0 ? 0 : 1));
        return hzo([], p, h, this._editor);
      }), this._ghostText = Os(s => {
        const o = this._state.read(s),
          a = this._maxPrefixTrim.read(s);
        if (!o) return;
        const l = this._editor.getModel().getEOL(),
          h = o.text.split(l).map((p, g) => new JCe(new _t(g + 1, g === 0 ? 1 : a.prefixTrim + 1, g + 1, p.length + 1), "modified-background", 0));
        return new VWt(o.lineNumber, [new MLn(o.column, o.text, !1, h)]);
      }), this._display = Os(this, s => this._state.read(s) ? "block" : "none"), this._editorMaxContentWidthInRange = Os(this, s => {
        const o = this._state.read(s);
        if (!o) return 0;
        this._editorObs.versionId.read(s);
        const a = this._editor.getModel(),
          c = a.getEOL(),
          l = o.text.startsWith(c) ? "" : a.getValueInRange(new _t(o.lineNumber, 1, o.lineNumber, o.column)),
          u = a.getValueInRange(new _t(o.lineNumber, o.column, o.lineNumber, a.getLineLength(o.lineNumber) + 1)),
          p = (l + o.text + u).split(c),
          g = q5t.fromEditor(this._editor).withSetWidth(!1).withScrollBeyondLastColumn(0),
          f = p.map(v => {
            const b = a.tokenization.tokenizeLinesAt(o.lineNumber, [v])?.[0];
            let y;
            return b ? y = fbn.fromLineTokens(b).toLineTokens(v, this._languageService.languageIdCodec) : y = vA.createEmpty(v, this._languageService.languageIdCodec), GSn(new V5t([y]), g, [], ze("div"), !0).minWidthInPx;
          });
        return Math.max(...f);
      }), this.startLineOffset = this._trimVertically.map(s => s.topOffset), this.originalLines = this._state.map(s => s ? new Zl(s.lineNumber, Math.min(s.lineNumber + 2, this._editor.getModel().getLineCount() + 1)) : void 0), this._overlayLayout = lee(this, (s, o) => {
        this._ghostText.read(s);
        const a = this._state.read(s);
        if (!a) return null;
        this._editorObs.observePosition(Qo(this, new Yn(a.lineNumber, a.column)), o).read(s);
        const c = this._editorObs.layoutInfo.read(s),
          l = this._editorObs.scrollLeft.read(s),
          u = this._editorObs.layoutInfoVerticalScrollbarWidth.read(s),
          h = c.contentLeft + this._editorMaxContentWidthInRange.read(s) - l,
          p = this._maxPrefixTrim.read(s).prefixLeftOffset ?? 0,
          g = c.contentLeft + p - l;
        if (h <= g) return null;
        const {
            topOffset: f,
            contentHeight: v
          } = this._trimVertically.read(s),
          b = this._editorObs.scrollTop.read(s),
          y = this._editor.getTopForLineNumber(a.lineNumber) - b + f,
          w = y + v,
          E = new EN(g, y, h, w);
        return {
          overlay: E,
          startsAtContentLeft: p === 0,
          contentLeft: c.contentLeft,
          minContentWidthRequired: p + E.width + u
        };
      }).recomputeInitiallyAndOnChange(this._store), this._modifiedOverlay = Qg.div({
        style: {
          pointerEvents: "none"
        }
      }, Os(s => {
        const o = Xst(this._overlayLayout).read(s);
        if (!o) return;
        const a = o.map(u => EN.fromLeftTopRightBottom(u.contentLeft - Szo - CHn, u.overlay.top, u.contentLeft, u.overlay.bottom)).read(s),
          c = o.map(u => u.overlay.withMargin(0, CHn, 0, u.startsAtContentLeft ? 0 : CHn).intersectHorizontal(new Oh(a.left, Number.MAX_SAFE_INTEGER))),
          l = c.map(u => u.withMargin(yzo, yzo));
        return [Qg.div({
          class: "originalUnderlayInsertion",
          style: {
            ...l.read(s).toStyles(),
            borderRadius: Szo,
            border: `${CHn + yzo}px solid ${Ps(Fh)}`,
            boxSizing: "border-box"
          }
        }), Qg.div({
          class: "originalOverlayInsertion",
          style: {
            ...c.read(s).toStyles(),
            borderRadius: Szo,
            border: wHn(this._tabAction).map(u => `${CHn}px solid ${Ps(u)}`),
            boxSizing: "border-box",
            backgroundColor: Ps(JDp)
          }
        }), Qg.div({
          class: "originalOverlayHiderInsertion",
          style: {
            ...a.toStyles(),
            backgroundColor: Ps(Fh)
          }
        })];
      })).keepUpdated(this._store), this._view = Qg.div({
        class: "inline-edits-view",
        style: {
          position: "absolute",
          overflow: "visible",
          top: "0px",
          left: "0px",
          zIndex: "0",
          display: this._display
        }
      }, [[this._modifiedOverlay]]).keepUpdated(this._store), this._editorObs = fR(this._editor), this._ghostTextView = this._register(i.createInstance(Oet, this._editor, {
        ghostText: this._ghostText,
        minReservedLineCount: Nw(0),
        targetTextModel: this._editorObs.model.map(s => s ?? void 0),
        warning: Nw(void 0)
      }, Qo(this, {
        syntaxHighlightingEnabled: !0,
        extraClasses: ["inline-edit"]
      }), !0, !0)), this.isHovered = this._ghostTextView.isHovered, this._register(this._ghostTextView.onDidClick(s => {
        this._onDidClick.fire(s);
      })), this._register(this._editorObs.createOverlayWidget({
        domNode: this._view.element,
        position: Nw(null),
        allowEditorOverflow: !1,
        minContentWidthInPx: Os(s => {
          const o = this._overlayLayout.read(s);
          return o === null ? 0 : o.minContentWidthRequired;
        })
      }));
    }
  };
kzo = re([C(3, wt), C(4, gc)], kzo), I(), Jt(), ow(), Ct(), we(), Ya(), oc(), HP(), us(), i5t(), z5t(), Fet(), jSn(), uR(), rr(), El(), u$(), Dki(), wue();
var wzo = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._editor = e, this._edit = t, this._tabAction = n, this._languageService = i, this._themeService = r, this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._originalBubblesDecorationOptions = {
      description: "inlineCompletions-original-bubble",
      className: "inlineCompletions-original-bubble",
      stickiness: 1
    }, this._modifiedLineElements = Os(s => {
      const o = [];
      let a = 0;
      const c = this._maxPrefixTrim.read(s),
        l = this._edit.read(s);
      if (!l || !c) return;
      const u = c.prefixTrim,
        h = rPp(l.replacements.map(f => f.modifiedRange)).map(f => new _t(f.startLineNumber, f.startColumn - u, f.endLineNumber, f.endColumn - u)),
        p = this._editor.model.get(),
        g = l.modifiedRange.startLineNumber;
      for (let f = 0; f < l.modifiedRange.length; f++) {
        const v = document.createElement("div"),
          b = g + f,
          y = l.modifiedLines[f].slice(u),
          w = p.tokenization.tokenizeLinesAt(b, [y])?.[0];
        let E;
        w ? E = fbn.fromLineTokens(w).toLineTokens(y, this._languageService.languageIdCodec) : E = vA.createEmpty(y, this._languageService.languageIdCodec);
        const x = [];
        for (const M of h.filter(D => D.startLineNumber === b)) {
          const D = Math.min(M.endColumn, y.length + 1);
          x.push(new JCe(new _t(1, M.startColumn, 1, D), "inlineCompletions-modified-bubble", 0)), x.push(new JCe(new _t(1, M.startColumn, 1, M.startColumn + 1), "start", 0)), x.push(new JCe(new _t(1, D - 1, 1, D), "end", 0));
        }
        const A = GSn(new V5t([E]), q5t.fromEditor(this._editor.editor).withSetWidth(!1).withScrollBeyondLastColumn(0), x, v, !0);
        this._editor.getOption(52).read(s), a = Math.max(a, A.minWidthInPx), o.push(v);
      }
      return {
        lines: o,
        requiredWidth: a
      };
    }), this._layout = Os(this, s => {
      const o = this._modifiedLineElements.read(s),
        a = this._maxPrefixTrim.read(s),
        c = this._edit.read(s);
      if (!o || !a || !c) return;
      const {
          prefixLeftOffset: l
        } = a,
        {
          requiredWidth: u
        } = o,
        h = this._editor.getOption(68).read(s),
        p = this._editor.layoutInfoContentLeft.read(s),
        g = this._editor.layoutInfoVerticalScrollbarWidth.read(s),
        f = this._editor.scrollLeft.read(s),
        v = this._editor.scrollTop.read(s),
        b = p - f,
        y = this._editor.editor.getModel(),
        w = c.originalRange.mapToLineArray(G => this._editor.editor.getOffsetForColumn(G, y.getLineMaxColumn(G)) - l),
        E = Math.max(...w, u),
        x = c.originalRange.startLineNumber,
        A = c.originalRange.endLineNumberExclusive - 1,
        M = this._editor.editor.getTopForLineNumber(x) - v,
        D = this._editor.editor.getBottomForLineNumber(A) - v,
        L = EN.fromLeftTopWidthHeight(b + l, M, E, D - M),
        O = EN.fromLeftTopWidthHeight(L.left, L.bottom, L.width, c.modifiedRange.length * h),
        F = EN.hull([L, O]),
        H = F.intersectVertical(new Oh(L.bottom, Number.MAX_SAFE_INTEGER)),
        B = new EN(H.left, H.top, H.right, H.bottom);
      return {
        originalLinesOverlay: L,
        modifiedLinesOverlay: O,
        background: F,
        lowerBackground: H,
        lowerText: B,
        minContentWidthRequired: l + E + g
      };
    }), this._viewZoneInfo = Os(s => {
      if (!this._editor.getOption(64).map(h => h.edits.allowCodeShifting === "always").read(s)) return;
      const a = this._layout.read(s),
        c = this._edit.read(s);
      if (!a || !c) return;
      const l = a.lowerBackground.height,
        u = c.originalRange.endLineNumberExclusive;
      return {
        height: l,
        lineNumber: u
      };
    }), this._div = Qg.div({
      class: "line-replacement"
    }, [Os(s => {
      const o = Xst(this._layout).read(s),
        a = this._modifiedLineElements.read(s);
      if (!o || !a) return [];
      const c = o.read(s),
        l = this._editor.layoutInfoContentLeft.read(s),
        u = this._editor.contentWidth.read(s),
        h = this._editor.editor.getContentHeight(),
        p = this._editor.getOption(68).read(s);
      a.lines.forEach(v => {
        v.style.width = `${c.lowerText.width}px`, v.style.height = `${p}px`, v.style.position = "relative";
      });
      const g = wHn(this._tabAction).read(s),
        f = Xgr(this._tabAction).read(s);
      return [Qg.div({
        style: {
          position: "absolute",
          top: 0,
          left: l,
          width: u,
          height: h,
          overflow: "hidden",
          pointerEvents: "none"
        }
      }, [Qg.div({
        class: "originalOverlayLineReplacement",
        style: {
          position: "absolute",
          ...Zst(v => o.read(v).background.translateX(-l)),
          borderRadius: "4px",
          border: Jye(f, this._themeService).map(v => `1px solid ${v.toString()}`),
          pointerEvents: "none",
          boxSizing: "border-box",
          background: Ps(yHn)
        }
      }), Qg.div({
        class: "modifiedOverlayLineReplacement",
        style: {
          position: "absolute",
          ...Zst(v => o.read(v).lowerBackground.translateX(-l)),
          borderRadius: "4px",
          background: Ps(Fh),
          boxShadow: `${Ps(R9e)} 0 6px 6px -6px`,
          border: `1px solid ${Ps(g)}`,
          boxSizing: "border-box",
          overflow: "hidden",
          cursor: "pointer",
          pointerEvents: "auto"
        },
        onmousedown: v => {
          v.preventDefault();
        },
        onclick: v => this._onDidClick.fire(new sb(Ii(v), v))
      }, [Qg.div({
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: Ps(LIb)
        }
      })]), Qg.div({
        class: "modifiedLinesLineReplacement",
        style: {
          position: "absolute",
          boxSizing: "border-box",
          ...Zst(v => o.read(v).lowerText.translateX(-l)),
          fontFamily: this._editor.getOption(51),
          fontSize: this._editor.getOption(54),
          fontWeight: this._editor.getOption(55),
          pointerEvents: "none",
          whiteSpace: "nowrap",
          borderRadius: "4px",
          overflow: "hidden"
        }
      }, [...a.lines])])];
    })]).keepUpdated(this._store), this._previousViewZoneInfo = void 0, this._originalBubblesDecorationCollection = this._editor.editor.createDecorationsCollection(), this._maxPrefixTrim = this._edit.map(s => s ? hzo(s.replacements.flatMap(o => [o.originalRange, o.modifiedRange]), s.originalRange, s.modifiedLines, this._editor.editor) : void 0), this.isHovered = this._editor.isTargetHovered(s => this._isMouseOverWidget(s), this._store), this._register(en(() => this._originalBubblesDecorationCollection.clear())), this._register(en(() => this._editor.editor.changeViewZones(s => this.removePreviousViewZone(s)))), this._register(P8g(this._viewZoneInfo, ({
      lastValue: s,
      newValue: o
    }) => {
      s === o || s?.height === o?.height && s?.lineNumber === o?.lineNumber || this._editor.editor.changeViewZones(a => {
        this.removePreviousViewZone(a), o && this.addViewZone(o, a);
      });
    })), this._register(Kc(s => {
      const o = this._edit.read(s),
        a = [];
      o && a.push(...rPp(o.replacements.map(c => c.originalRange))), this._originalBubblesDecorationCollection.set(a.map(c => ({
        range: c,
        options: this._originalBubblesDecorationOptions
      })));
    })), this._register(this._editor.createOverlayWidget({
      domNode: this._div.element,
      minContentWidthInPx: Os(s => this._layout.read(s)?.minContentWidthRequired ?? 0),
      position: Nw({
        preference: {
          top: 0,
          left: 0
        }
      }),
      allowEditorOverflow: !1
    }));
  }
  _isMouseOverWidget(e) {
    const t = this._layout.get();
    return !t || !(e.event instanceof FMe) ? !1 : t.lowerBackground.containsPoint(new bse(e.event.relativePos.x, e.event.relativePos.y));
  }
  removePreviousViewZone(e) {
    if (!this._previousViewZoneInfo) return;
    e.removeZone(this._previousViewZoneInfo.id);
    const t = this._editor.cursorLineNumber.get();
    t !== null && t >= this._previousViewZoneInfo.lineNumber && this._editor.editor.setScrollTop(this._editor.scrollTop.get() - this._previousViewZoneInfo.height), this._previousViewZoneInfo = void 0;
  }
  addViewZone(e, t) {
    const n = t.addZone({
      afterLineNumber: e.lineNumber - 1,
      heightInPx: e.height,
      domNode: ze("div")
    });
    this._previousViewZoneInfo = {
      height: e.height,
      lineNumber: e.lineNumber,
      id: n
    };
    const i = this._editor.cursorLineNumber.get();
    i !== null && i >= e.lineNumber && this._editor.editor.setScrollTop(this._editor.scrollTop.get() + e.height);
  }
};
wzo = re([C(3, gc), C(4, Gr)], wzo);
function rPp(e) {
  const t = [];
  for (; e.length;) {
    let n = e.shift();
    n.startLineNumber !== n.endLineNumber && (e.push(new _t(n.startLineNumber + 1, 1, n.endLineNumber, n.endColumn)), n = new _t(n.startLineNumber, n.startColumn, n.startLineNumber, Number.MAX_SAFE_INTEGER)), t.push(n);
  }
  return t;
}
I(), Jt(), ow(), Tm(), Ct(), we(), Ya(), nt(), oc(), HP(), us(), iG(), Fet(), E$(), uR(), ya(), rr();