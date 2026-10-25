var v4c = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this._editorObs = t, this._originalRange = e, this._verticalOffset = n, this._host = i, this._model = r, this._isHoveringOverInlineEdit = s, this._focusIsInMenu = o, this._hoverService = a, this._instantiationService = l, this._storageService = c, this._accessibilityService = u, this._activeCompletionId = ea(h => {
      if (!this._layout.read(h)) return;
      const f = this._model.read(h);
      if (f) return f.inlineEdit.inlineCompletion.id;
    }), this._newUserAnimationDisposable = this._register(new ei()), this._firstToSecondTimeUserDisposable = this._register(new ei()), this._secondTimeToActiveUserDisposable = this._register(new ei()), this._state = Jde((h, p) => {
      const f = this._originalRangeObs.read(h);
      if (f) return {
        range: f,
        lineOffsetRange: this._editorObs.observeLineOffsetRange(f, p)
      };
    }), this._lineNumberToRender = ea(this, h => {
      if (this._verticalOffset.read(h) !== 0) return "";
      const p = this._originalRange.read(h)?.startLineNumber,
        f = this._editorObs.getOption(69).read(h);
      if (p === void 0 || f.renderType === 0) return "";
      if (f.renderType === 3) {
        const g = this._editorObs.cursorPosition.read(h);
        return p % 10 === 0 || g && g.lineNumber === p ? p.toString() : "";
      }
      if (f.renderType === 2) {
        const g = this._editorObs.cursorPosition.read(h);
        if (!g) return "";
        const _ = Math.abs(p - g.lineNumber);
        return _ === 0 ? p.toString() : _.toString();
      }
      return f.renderType === 4 ? f.renderFn ? f.renderFn(p) : "" : p.toString();
    }), this._layout = ea(this, h => {
      const p = this._state.read(h);
      if (!p) return;
      const f = this._editorObs.layoutInfo.read(h),
        g = this._editorObs.getOption(68).read(h),
        _ = 1,
        b = 1,
        y = 1,
        S = SF.fromLeftTopRightBottom(0, 0, f.width, f.height - _),
        k = S.withTop(this._stickyScrollHeight.read(h)),
        w = p.lineOffsetRange.read(h),
        T = SF.fromRanges(km.fromTo(b + f.glyphMarginLeft, f.decorationsLeft + f.decorationsWidth - y), w),
        I = this._verticalOffset.read(h);
      let A = T.withHeight(g).withWidth(22).translateY(I);
      const P = A.moveToBeContainedIn(k),
        M = T;
      A = T.containsRect(P) ? P : P.moveToBeContainedIn(S.intersect(T.union(S.withHeight(g))));
      const N = M.containsRect(A) && k.containsRect(A);
      let O = T.containsRect(A) ? "right" : A.top > T.top ? "top" : "bottom",
        U = A.withWidth(0),
        j = A;
      N && A.top === T.top + I && (A = A.withWidth(f.decorationsLeft + f.decorationsWidth - f.glyphMarginLeft - b - y), U = A.intersectHorizontal(new km(0, Math.max(f.lineNumbersLeft + f.lineNumbersWidth - b - 1, 0))), j = j.translateX(U.width));
      let $;
      N && (this._isHoveredOverIconDebounced.read(h) || this._isHoveredOverInlineEditDebounced.read(h)) ? ($ = Hve(yt.check), O = "right") : $ = this._tabAction.read(h) === Zce.Accept ? Hve(yt.keyboardTab) : Hve(yt.arrowRight);
      let H = 0;
      switch (O) {
        case "right":
          H = 0;
          break;
        case "bottom":
          H = 90;
          break;
        case "top":
          H = -90;
          break;
      }
      return {
        rect: M,
        icon: $,
        rotation: H,
        docked: N,
        iconRect: j,
        pillRect: A,
        lineHeight: g,
        lineNumberRect: U
      };
    }), this._iconRef = P_.ref(), this._hoverVisible = Sc(this, !1), this.isHoverVisible = this._hoverVisible, this._isHoveredOverIcon = Sc(this, !1), this._isHoveredOverIconDebounced = NVo(this._isHoveredOverIcon, 100), this._tabAction = ea(this, h => {
      const p = this._model.read(h);
      return p ? p.tabAction.read(h) : Zce.Inactive;
    }), this._indicator = P_.div({
      class: "inline-edits-view-gutter-indicator",
      onclick: () => {
        const h = this._layout.map(p => p && p.docked).get();
        this._editorObs.editor.focus(), h ? this.model.accept() : this.model.jump();
      },
      tabIndex: 0,
      style: {
        position: "absolute",
        overflow: "visible"
      }
    }, VDt(this._layout).map(h => h ? [P_.div({
      style: {
        position: "absolute",
        background: tl(yfE),
        borderRadius: "4px",
        ...KDt(p => h.read(p).rect)
      }
    }), P_.div({
      class: "icon",
      ref: this._iconRef,
      onmouseenter: () => {
        this._showHover();
      },
      style: {
        cursor: "pointer",
        zIndex: "1000",
        position: "absolute",
        backgroundColor: this._gutterIndicatorStyles.map(p => p.background),
        "--vscodeIconForeground": this._gutterIndicatorStyles.map(p => p.foreground),
        border: this._gutterIndicatorStyles.map(p => `1px solid ${p.border}`),
        boxSizing: "border-box",
        borderRadius: "4px",
        display: "flex",
        justifyContent: "center",
        transition: "background-color 0.2s ease-in-out, width 0.2s ease-in-out",
        ...KDt(p => h.read(p).pillRect)
      }
    }, [P_.div({
      className: "line-number",
      style: {
        lineHeight: h.map(p => `${p.lineHeight}px`),
        display: h.map(p => p.lineNumberRect.width > 0 ? "flex" : "none"),
        alignItems: "center",
        justifyContent: "flex-end",
        width: h.map(p => p.lineNumberRect.width),
        height: "100%",
        color: this._gutterIndicatorStyles.map(p => p.foreground)
      }
    }, this._lineNumberToRender), P_.div({
      style: {
        rotate: h.map(p => `${p.rotation}deg`),
        transition: "rotate 0.2s ease-in-out",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        width: h.map(p => `${p.iconRect.width}px`)
      }
    }, [h.map(p => p.icon)])])] : [])).keepUpdated(this._store), this._originalRangeObs = VDt(this._originalRange), this._stickyScrollController = x1e.get(this._editorObs.editor), this._stickyScrollHeight = this._stickyScrollController ? qv(this._stickyScrollController.onDidChangeStickyScrollHeight, () => this._stickyScrollController.stickyScrollWidgetHeight) : _E(0), this._gutterIndicatorStyles = this._tabAction.map((h, p) => {
      switch (h) {
        case Zce.Inactive:
          return {
            background: U3e(vfE, d).read(p).toString(),
            foreground: U3e(gfE, d).read(p).toString(),
            border: U3e(jdb, d).read(p).toString()
          };
        case Zce.Jump:
          return {
            background: U3e(ffE, d).read(p).toString(),
            foreground: U3e(mfE, d).read(p).toString(),
            border: U3e(j8n, d).read(p).toString()
          };
        case Zce.Accept:
          return {
            background: U3e(bfE, d).read(p).toString(),
            foreground: U3e(_fE, d).read(p).toString(),
            border: U3e($db, d).read(p).toString()
          };
      }
    }), this._register(this._editorObs.createOverlayWidget({
      domNode: this._indicator.element,
      position: _E(null),
      allowEditorOverflow: !1,
      minContentWidthInPx: _E(0)
    })), this._register(this._editorObs.editor.onMouseMove(h => {
      const f = this._iconRef.element.getBoundingClientRect(),
        g = SF.fromLeftTopWidthHeight(f.left, f.top, f.width, f.height),
        _ = new qve(h.event.posx, h.event.posy);
      this._isHoveredOverIcon.set(g.containsPoint(_), void 0);
    })), this._register(this._editorObs.editor.onDidScrollChange(() => {
      this._isHoveredOverIcon.set(!1, void 0);
    })), this._isHoveredOverInlineEditDebounced = NVo(this._isHoveringOverInlineEdit, 100), this._register(lF(this._isHoveredOverInlineEditDebounced, h => {
      h && this._triggerAnimation();
    })), this._newUserType === "active" && this._register(this.setupNewUserExperience()), this._register(eh(h => {
      this._indicator.readEffect(h), this._indicator.element && this._editorObs.editor.applyFontInfo(this._indicator.element);
    })), this._register(BI((h, p) => {
      const f = this._host.read(h);
      f && p.add(f.onDidAccept(() => {
        this._storageService.store("inlineEditsGutterIndicatorUserKind", "active", -1, 0);
      }));
    }));
  }
  get model() {
    const t = this._model.get();
    if (!t) throw new Ph("Inline Edit Model not available");
    return t;
  }
  get _newUserType() {
    return this._storageService.get("inlineEditsGutterIndicatorUserKind", -1, "firstTime");
  }
  set _newUserType(t) {
    switch (t) {
      case "firstTime":
        throw new Ph("UserKind should not be set to first time");
      case "secondTime":
        this._firstToSecondTimeUserDisposable.clear();
        break;
      case "active":
        this._newUserAnimationDisposable.clear(), this._firstToSecondTimeUserDisposable.clear(), this._secondTimeToActiveUserDisposable.clear();
        break;
    }
    this._storageService.store("inlineEditsGutterIndicatorUserKind", t, -1, 0);
  }
  setupNewUserExperience() {
    if (this._newUserType === "active") return at.None;
    const t = new Pt();
    let e = !1,
      n = !1,
      i = 0,
      r = 0;
    return t.add(lF(this._activeCompletionId, async s => {
      if (s === void 0) return;
      const o = this._newUserType;
      switch (o) {
        case "firstTime":
          {
            for (let a = 0; a < 3 && this._activeCompletionId.get() === s; a++) await this._triggerAnimation(), await pd(500);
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
            (++i >= 5 || e) && (this._newUserType = "secondTime");
            break;
          }
        case "secondTime":
          {
            ++r >= 5 && n && (this._newUserType = "active");
            break;
          }
      }
    })), t.add(lF(this._isHoveredOverIconDebounced, async s => {
      s && (e = !0);
    })), t.add(BI((s, o) => {
      const a = this._host.read(s);
      a && o.add(a.onDidAccept(() => {
        n = !0;
      }));
    })), t;
  }
  _triggerAnimation() {
    return this._accessibilityService.isMotionReduced() ? new Animation(null, null).finished : this._iconRef.element.animate([{
      outline: `2px solid ${this._gutterIndicatorStyles.map(e => e.border).get()}`,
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
    const t = new Pt(),
      e = t.add(this._instantiationService.createInstance(g4c, this.model, r => {
        r && this._editorObs.editor.focus(), i?.dispose();
      }, this._editorObs).toDisposableLiveElement()),
      n = t.add(U3(e.element));
    t.add(n.onDidBlur(() => this._focusIsInMenu.set(!1, void 0))), t.add(n.onDidFocus(() => this._focusIsInMenu.set(!0, void 0))), t.add(On(() => this._focusIsInMenu.set(!1, void 0)));
    const i = this._hoverService.showInstantHover({
      target: this._iconRef.element,
      content: e.element
    });
    i ? (this._hoverVisible.set(!0, void 0), t.add(this._editorObs.editor.onDidScrollChange(() => i.dispose())), t.add(i.onDispose(() => {
      this._hoverVisible.set(!1, void 0), t.dispose();
    }))) : t.dispose();
  }
};
v4c = Ae([F(7, iv), F(8, _n), F(9, yi), F(10, Q1), F(11, Ul)], v4c), E(), qn(), qt(), Ve(), Qc(), iB(), AZ(), xbn();
var PfE = class extends at {
  constructor(t, e) {
    super(), this._editor = t, this._edit = e, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this.isHovered = _E(!1), this._editorObs = G3(this._editor);
    const i = this._edit.map(a => a?.edit.edits[0] ?? null).map(a => a ? _pt(a, this._editor.getModel()).range.getStartPosition() : null),
      r = this._editorObs.observePosition(i, this._store),
      s = ea(a => {
        const l = r.read(a);
        if (!l) return null;
        const c = this._editorObs.layoutInfoContentLeft.read(a),
          u = this._editorObs.scrollLeft.read(a);
        return new qve(c + l.x - u, l.y);
      }),
      o = P_.div({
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
      position: _E(null),
      allowEditorOverflow: !1,
      minContentWidthInPx: _E(0)
    }));
  }
  getCollapsedIndicator(t) {
    const e = this._editorObs.layoutInfoContentLeft,
      n = t.map((r, s) => r ? r.deltaX(-e.read(s)) : null),
      i = this.createIconPath(n);
    return P_.svg({
      class: "collapsedView",
      style: {
        position: "absolute",
        top: 0,
        left: e,
        width: this._editorObs.contentWidth,
        height: this._editorObs.editor.getContentHeight(),
        overflow: "hidden",
        pointerEvents: "none"
      }
    }, [P_.svgElem("path", {
      class: "collapsedViewPath",
      d: i,
      fill: tl(j8n)
    })]);
  }
  createIconPath(t) {
    return t.map(r => {
      if (!r) return new f4c().build();
      const s = r.deltaX(-6 / 2).deltaY(-1),
        o = s.deltaX(6),
        a = s.deltaY(1),
        l = o.deltaY(1),
        c = a.deltaX(6 / 2).deltaY(3);
      return new f4c().moveTo(s).lineTo(o).lineTo(l).lineTo(c).lineTo(a).lineTo(s).build();
    });
  }
};
E(), qn(), qt(), Ve(), Qc(), Ip(), iB(), AZ(), gCt(), $3(), qc();
var MfE = 0,
  DfE = 0,
  _4c = 1,
  b4c = 1,
  y4c = 4,
  NfE = class extends at {
    constructor(t, e, n, i) {
      super(), this._editor = t, this._edit = e, this._uiState = n, this._tabAction = i, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._display = ea(this, o => this._uiState.read(o) ? "block" : "none"), this._editorMaxContentWidthInRange = ea(this, o => {
        const a = this._originalDisplayRange.read(o);
        return a ? (this._editorObs.versionId.read(o), int(this, (l, c) => {
          const u = Vqs(this._editorObs, a, l);
          return Math.max(u, c ?? 0);
        })) : _E(0);
      }).map((o, a) => o.read(a)), this._maxPrefixTrim = ea(o => {
        const a = this._uiState.read(o);
        return a ? p4c(a.deletions, a.originalRange, [], this._editor) : {
          prefixTrim: 0,
          prefixLeftOffset: 0
        };
      }), this._editorLayoutInfo = ea(this, o => {
        const a = this._edit.read(o);
        if (!a || !this._uiState.read(o)) return null;
        const c = this._editorObs.layoutInfo.read(o),
          u = this._editorObs.scrollLeft.read(o),
          d = this._editorObs.getOption(52).map(y => y.typicalHalfwidthCharacterWidth).read(o),
          h = c.contentLeft + Math.max(this._editorMaxContentWidthInRange.read(o), d) - u,
          p = a.originalLineRange,
          f = this._originalVerticalStartPosition.read(o) ?? this._editor.getTopForLineNumber(p.startLineNumber) - this._editorObs.scrollTop.read(o),
          g = this._originalVerticalEndPosition.read(o) ?? this._editor.getTopForLineNumber(p.endLineNumberExclusive) - this._editorObs.scrollTop.read(o),
          _ = c.contentLeft + this._maxPrefixTrim.read(o).prefixLeftOffset - u;
        return h <= _ ? null : {
          codeRect: SF.fromLeftTopRightBottom(_, f, h, g).withMargin(DfE, MfE),
          contentLeft: c.contentLeft
        };
      }).recomputeInitiallyAndOnChange(this._store), this._originalOverlay = P_.div({
        style: {
          pointerEvents: "none"
        }
      }, ea(o => {
        const a = VDt(this._editorLayoutInfo).read(o);
        if (!a) return;
        const l = a.map(d => SF.fromLeftTopRightBottom(d.contentLeft - y4c - _4c, d.codeRect.top, d.contentLeft, d.codeRect.bottom)),
          c = ea(d => {
            const h = a.read(d).codeRect,
              p = l.read(d);
            return h.intersectHorizontal(new km(p.left, Number.MAX_SAFE_INTEGER));
          }),
          u = c.map(d => d.withMargin(b4c, b4c));
        return [P_.div({
          class: "originalSeparatorDeletion",
          style: {
            ...u.read(o).toStyles(),
            borderRadius: `${y4c}px`,
            border: `${_4c + b4c}px solid ${tl(Jk)}`,
            boxSizing: "border-box"
          }
        }), P_.div({
          class: "originalOverlayDeletion",
          style: {
            ...c.read(o).toStyles(),
            borderRadius: `${y4c}px`,
            border: zqs(this._tabAction).map(d => `${_4c}px solid ${tl(d)}`),
            boxSizing: "border-box",
            backgroundColor: tl(kqi)
          }
        }), P_.div({
          class: "originalOverlayHiderDeletion",
          style: {
            ...l.read(o).toStyles(),
            backgroundColor: tl(Jk)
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
      }, [[this._originalOverlay]]).keepUpdated(this._store), this.isHovered = _E(!1), this._editorObs = G3(this._editor);
      const r = ea(this, o => {
          const a = this._edit.read(o);
          return a ? new rr(a.originalLineRange.startLineNumber, 1) : null;
        }),
        s = ea(this, o => {
          const a = this._edit.read(o);
          return a ? new rr(a.originalLineRange.endLineNumberExclusive, 1) : null;
        });
      this._originalDisplayRange = this._uiState.map(o => o?.originalRange), this._originalVerticalStartPosition = this._editorObs.observePosition(r, this._store).map(o => o?.y), this._originalVerticalEndPosition = this._editorObs.observePosition(s, this._store).map(o => o?.y), this._register(this._editorObs.createOverlayWidget({
        domNode: this._nonOverflowView.element,
        position: _E(null),
        allowEditorOverflow: !1,
        minContentWidthInPx: ea(o => {
          const a = this._editorLayoutInfo.read(o);
          return a === null ? 0 : a.codeRect.width;
        })
      }));
    }
  };
E(), qn(), qt(), Ve(), Qc(), kt(), Ip(), iB(), AZ(), gCt(), x2r(), yD(), $3(), qc(), Js(), Vp(), AY(), dxr(), rRe(), GXr(), tQr();
var Eqi = 1,
  S4c = 1,
  k4c = 4,
  w4c = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._editor = t, this._input = e, this._tabAction = n, this._languageService = r, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._state = ea(this, s => {
        const o = this._input.read(s);
        if (!o) return;
        const a = this._editor.getModel(),
          l = a.getEOL();
        if (o.startColumn === 1 && o.lineNumber > 1 && a.getLineLength(o.lineNumber) !== 0 && o.text.endsWith(l) && !o.text.startsWith(l)) {
          const c = a.getLineLength(o.lineNumber - 1) + 1;
          return {
            lineNumber: o.lineNumber - 1,
            column: c,
            text: l + o.text.slice(0, -l.length)
          };
        }
        return {
          lineNumber: o.lineNumber,
          column: o.startColumn,
          text: o.text
        };
      }), this._trimVertically = ea(this, s => {
        const o = this._state.read(s);
        if (!o) return {
          topOffset: 0,
          contentHeight: 0,
          linesTop: 0,
          linesBottom: 0
        };
        const a = o.text,
          l = this._editor.getOption(68),
          c = this._editor.getModel().getEOL(),
          u = a.split(c).length;
        let d = 0,
          h = 0;
        if (a.trim() !== "") {
          let p = 0;
          for (; p < a.length && a.startsWith(c, p); p += c.length) d += 1;
          for (let f = a.length; f > p && a.endsWith(c, f); f -= c.length) h += 1;
        }
        return {
          topOffset: d * l,
          contentHeight: (u - d - h) * l,
          linesTop: d,
          linesBottom: h
        };
      }), this._maxPrefixTrim = ea(s => {
        const o = this._state.read(s);
        if (!o) return {
          prefixLeftOffset: 0,
          prefixTrim: 0
        };
        const a = this._editor.getModel(),
          l = a.getEOL(),
          c = this._trimVertically.read(s),
          u = o.text.split(l),
          d = u.slice(c.linesTop, u.length - c.linesBottom);
        c.linesTop === 0 && (d[0] = a.getLineContent(o.lineNumber) + d[0]);
        const h = new md(o.lineNumber, o.lineNumber + (c.linesTop > 0 ? 0 : 1));
        return p4c([], h, d, this._editor);
      }), this._ghostText = ea(s => {
        const o = this._state.read(s),
          a = this._maxPrefixTrim.read(s);
        if (!o) return;
        const c = this._editor.getModel().getEOL(),
          d = o.text.split(c).map((h, p) => new vHe(new zt(p + 1, p === 0 ? 1 : a.prefixTrim + 1, p + 1, h.length + 1), "modified-background", 0));
        return new NEn(o.lineNumber, [new E0i(o.column, o.text, !1, d)]);
      }), this._display = ea(this, s => this._state.read(s) ? "block" : "none"), this._editorMaxContentWidthInRange = ea(this, s => {
        const o = this._state.read(s);
        if (!o) return 0;
        this._editorObs.versionId.read(s);
        const a = this._editor.getModel(),
          l = a.getEOL(),
          c = o.text.startsWith(l) ? "" : a.getValueInRange(new zt(o.lineNumber, 1, o.lineNumber, o.column)),
          u = a.getValueInRange(new zt(o.lineNumber, o.column, o.lineNumber, a.getLineLength(o.lineNumber) + 1)),
          h = (c + o.text + u).split(l),
          p = Pci.fromEditor(this._editor).withSetWidth(!1).withScrollBeyondLastColumn(0),
          f = h.map(g => {
            const _ = a.tokenization.tokenizeLinesAt(o.lineNumber, [g])?.[0];
            let b;
            return _ ? b = vai.fromLineTokens(_).toLineTokens(g, this._languageService.languageIdCodec) : b = _D.createEmpty(g, this._languageService.languageIdCodec), I2r(new Rci([b]), p, [], wi("div"), !0).minWidthInPx;
          });
        return Math.max(...f);
      }), this.startLineOffset = this._trimVertically.map(s => s.topOffset), this.originalLines = this._state.map(s => s ? new md(s.lineNumber, Math.min(s.lineNumber + 2, this._editor.getModel().getLineCount() + 1)) : void 0), this._overlayLayout = Jde(this, (s, o) => {
        this._ghostText.read(s);
        const a = this._state.read(s);
        if (!a) return null;
        this._editorObs.observePosition(Sc(this, new rr(a.lineNumber, a.column)), o).read(s);
        const l = this._editorObs.layoutInfo.read(s),
          c = this._editorObs.scrollLeft.read(s),
          u = this._editorObs.layoutInfoVerticalScrollbarWidth.read(s),
          d = l.contentLeft + this._editorMaxContentWidthInRange.read(s) - c,
          h = this._maxPrefixTrim.read(s).prefixLeftOffset ?? 0,
          p = l.contentLeft + h - c;
        if (d <= p) return null;
        const {
            topOffset: f,
            contentHeight: g
          } = this._trimVertically.read(s),
          _ = this._editorObs.scrollTop.read(s),
          b = this._editor.getTopForLineNumber(a.lineNumber) - _ + f,
          y = b + g,
          S = new SF(p, b, d, y);
        return {
          overlay: S,
          startsAtContentLeft: h === 0,
          contentLeft: l.contentLeft,
          minContentWidthRequired: h + S.width + u
        };
      }).recomputeInitiallyAndOnChange(this._store), this._modifiedOverlay = P_.div({
        style: {
          pointerEvents: "none"
        }
      }, ea(s => {
        const o = VDt(this._overlayLayout).read(s);
        if (!o) return;
        const a = o.map(u => SF.fromLeftTopRightBottom(u.contentLeft - k4c - Eqi, u.overlay.top, u.contentLeft, u.overlay.bottom)).read(s),
          l = o.map(u => u.overlay.withMargin(0, Eqi, 0, u.startsAtContentLeft ? 0 : Eqi).intersectHorizontal(new km(a.left, Number.MAX_SAFE_INTEGER))),
          c = l.map(u => u.withMargin(S4c, S4c));
        return [P_.div({
          class: "originalUnderlayInsertion",
          style: {
            ...c.read(s).toStyles(),
            borderRadius: k4c,
            border: `${Eqi + S4c}px solid ${tl(Jk)}`,
            boxSizing: "border-box"
          }
        }), P_.div({
          class: "originalOverlayInsertion",
          style: {
            ...l.read(s).toStyles(),
            borderRadius: k4c,
            border: Tqi(this._tabAction).map(u => `${Eqi}px solid ${tl(u)}`),
            boxSizing: "border-box",
            backgroundColor: tl(Udb)
          }
        }), P_.div({
          class: "originalOverlayHiderInsertion",
          style: {
            ...a.toStyles(),
            backgroundColor: tl(Jk)
          }
        })];
      })).keepUpdated(this._store), this._view = P_.div({
        class: "inline-edits-view",
        style: {
          position: "absolute",
          overflow: "visible",
          top: "0px",
          left: "0px",
          zIndex: "0",
          display: this._display
        }
      }, [[this._modifiedOverlay]]).keepUpdated(this._store), this._editorObs = G3(this._editor), this._ghostTextView = this._register(i.createInstance(fCt, this._editor, {
        ghostText: this._ghostText,
        minReservedLineCount: _E(0),
        targetTextModel: this._editorObs.model.map(s => s ?? void 0),
        warning: _E(void 0)
      }, Sc(this, {
        syntaxHighlightingEnabled: !0,
        extraClasses: ["inline-edit"]
      }), !0, !0)), this.isHovered = this._ghostTextView.isHovered, this._register(this._ghostTextView.onDidClick(s => {
        this._onDidClick.fire(s);
      })), this._register(this._editorObs.createOverlayWidget({
        domNode: this._view.element,
        position: _E(null),
        allowEditorOverflow: !1,
        minContentWidthInPx: ea(s => {
          const o = this._overlayLayout.read(s);
          return o === null ? 0 : o.minContentWidthRequired;
        })
      }));
    }
  };
w4c = Ae([F(3, _n), F(4, Dh)], w4c), E(), qn(), l2(), qt(), Ve(), Qc(), Ip(), iB(), jl(), q_n(), xbn(), gCt(), x2r(), $3(), Js(), Vp(), AY(), dxr(), rRe();
var C4c = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._editor = t, this._edit = e, this._tabAction = n, this._languageService = i, this._themeService = r, this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._originalBubblesDecorationOptions = {
      description: "inlineCompletions-original-bubble",
      className: "inlineCompletions-original-bubble",
      stickiness: 1
    }, this._modifiedLineElements = ea(s => {
      const o = [];
      let a = 0;
      const l = this._maxPrefixTrim.read(s),
        c = this._edit.read(s);
      if (!c || !l) return;
      const u = l.prefixTrim,
        d = Gdb(c.replacements.map(f => f.modifiedRange)).map(f => new zt(f.startLineNumber, f.startColumn - u, f.endLineNumber, f.endColumn - u)),
        h = this._editor.model.get(),
        p = c.modifiedRange.startLineNumber;
      for (let f = 0; f < c.modifiedRange.length; f++) {
        const g = document.createElement("div"),
          _ = p + f,
          b = c.modifiedLines[f].slice(u),
          y = h.tokenization.tokenizeLinesAt(_, [b])?.[0];
        let S;
        y ? S = vai.fromLineTokens(y).toLineTokens(b, this._languageService.languageIdCodec) : S = _D.createEmpty(b, this._languageService.languageIdCodec);
        const k = [];
        for (const T of d.filter(I => I.startLineNumber === _)) {
          const I = Math.min(T.endColumn, b.length + 1);
          k.push(new vHe(new zt(1, T.startColumn, 1, I), "inlineCompletions-modified-bubble", 0)), k.push(new vHe(new zt(1, T.startColumn, 1, T.startColumn + 1), "start", 0)), k.push(new vHe(new zt(1, I - 1, 1, I), "end", 0));
        }
        const w = I2r(new Rci([S]), Pci.fromEditor(this._editor.editor).withSetWidth(!1).withScrollBeyondLastColumn(0), k, g, !0);
        this._editor.getOption(52).read(s), a = Math.max(a, w.minWidthInPx), o.push(g);
      }
      return {
        lines: o,
        requiredWidth: a
      };
    }), this._layout = ea(this, s => {
      const o = this._modifiedLineElements.read(s),
        a = this._maxPrefixTrim.read(s),
        l = this._edit.read(s);
      if (!o || !a || !l) return;
      const {
          prefixLeftOffset: c
        } = a,
        {
          requiredWidth: u
        } = o,
        d = this._editor.getOption(68).read(s),
        h = this._editor.layoutInfoContentLeft.read(s),
        p = this._editor.layoutInfoVerticalScrollbarWidth.read(s),
        f = this._editor.scrollLeft.read(s),
        g = this._editor.scrollTop.read(s),
        _ = h - f,
        b = this._editor.editor.getModel(),
        y = l.originalRange.mapToLineArray(U => this._editor.editor.getOffsetForColumn(U, b.getLineMaxColumn(U)) - c),
        S = Math.max(...y, u),
        k = l.originalRange.startLineNumber,
        w = l.originalRange.endLineNumberExclusive - 1,
        T = this._editor.editor.getTopForLineNumber(k) - g,
        I = this._editor.editor.getBottomForLineNumber(w) - g,
        A = SF.fromLeftTopWidthHeight(_ + c, T, S, I - T),
        P = SF.fromLeftTopWidthHeight(A.left, A.bottom, A.width, l.modifiedRange.length * d),
        M = SF.hull([A, P]),
        N = M.intersectVertical(new km(A.bottom, Number.MAX_SAFE_INTEGER)),
        O = new SF(N.left, N.top, N.right, N.bottom);
      return {
        originalLinesOverlay: A,
        modifiedLinesOverlay: P,
        background: M,
        lowerBackground: N,
        lowerText: O,
        minContentWidthRequired: c + S + p
      };
    }), this._viewZoneInfo = ea(s => {
      if (!this._editor.getOption(64).map(d => d.edits.allowCodeShifting === "always").read(s)) return;
      const a = this._layout.read(s),
        l = this._edit.read(s);
      if (!a || !l) return;
      const c = a.lowerBackground.height,
        u = l.originalRange.endLineNumberExclusive;
      return {
        height: c,
        lineNumber: u
      };
    }), this._div = P_.div({
      class: "line-replacement"
    }, [ea(s => {
      const o = VDt(this._layout).read(s),
        a = this._modifiedLineElements.read(s);
      if (!o || !a) return [];
      const l = o.read(s),
        c = this._editor.layoutInfoContentLeft.read(s),
        u = this._editor.contentWidth.read(s),
        d = this._editor.editor.getContentHeight(),
        h = this._editor.getOption(68).read(s);
      a.lines.forEach(g => {
        g.style.width = `${l.lowerText.width}px`, g.style.height = `${h}px`, g.style.position = "relative";
      });
      const p = Tqi(this._tabAction).read(s),
        f = zqs(this._tabAction).read(s);
      return [P_.div({
        style: {
          position: "absolute",
          top: 0,
          left: c,
          width: u,
          height: d,
          overflow: "hidden",
          pointerEvents: "none"
        }
      }, [P_.div({
        class: "originalOverlayLineReplacement",
        style: {
          position: "absolute",
          ...KDt(g => o.read(g).background.translateX(-c)),
          borderRadius: "4px",
          border: U3e(f, this._themeService).map(g => `1px solid ${g.toString()}`),
          pointerEvents: "none",
          boxSizing: "border-box",
          background: tl(kqi)
        }
      }), P_.div({
        class: "modifiedOverlayLineReplacement",
        style: {
          position: "absolute",
          ...KDt(g => o.read(g).lowerBackground.translateX(-c)),
          borderRadius: "4px",
          background: tl(Jk),
          boxShadow: `${tl(oHe)} 0 6px 6px -6px`,
          border: `1px solid ${tl(p)}`,
          boxSizing: "border-box",
          overflow: "hidden",
          cursor: "pointer",
          pointerEvents: "auto"
        },
        onmousedown: g => {
          g.preventDefault();
        },
        onclick: g => this._onDidClick.fire(new rT(Qr(g), g))
      }, [P_.div({
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: tl(hfE)
        }
      })]), P_.div({
        class: "modifiedLinesLineReplacement",
        style: {
          position: "absolute",
          boxSizing: "border-box",
          ...KDt(g => o.read(g).lowerText.translateX(-c)),
          fontFamily: this._editor.getOption(51),
          fontSize: this._editor.getOption(54),
          fontWeight: this._editor.getOption(55),
          pointerEvents: "none",
          whiteSpace: "nowrap",
          borderRadius: "4px",
          overflow: "hidden"
        }
      }, [...a.lines])])];
    })]).keepUpdated(this._store), this._previousViewZoneInfo = void 0, this._originalBubblesDecorationCollection = this._editor.editor.createDecorationsCollection(), this._maxPrefixTrim = this._edit.map(s => s ? p4c(s.replacements.flatMap(o => [o.originalRange, o.modifiedRange]), s.originalRange, s.modifiedLines, this._editor.editor) : void 0), this.isHovered = this._editor.isTargetHovered(s => this._isMouseOverWidget(s), this._store), this._register(On(() => this._originalBubblesDecorationCollection.clear())), this._register(On(() => this._editor.editor.changeViewZones(s => this.removePreviousViewZone(s)))), this._register(ol1(this._viewZoneInfo, ({
      lastValue: s,
      newValue: o
    }) => {
      s === o || s?.height === o?.height && s?.lineNumber === o?.lineNumber || this._editor.editor.changeViewZones(a => {
        this.removePreviousViewZone(a), o && this.addViewZone(o, a);
      });
    })), this._register(eh(s => {
      const o = this._edit.read(s),
        a = [];
      o && a.push(...Gdb(o.replacements.map(l => l.originalRange))), this._originalBubblesDecorationCollection.set(a.map(l => ({
        range: l,
        options: this._originalBubblesDecorationOptions
      })));
    })), this._register(this._editor.createOverlayWidget({
      domNode: this._div.element,
      minContentWidthInPx: ea(s => this._layout.read(s)?.minContentWidthRequired ?? 0),
      position: _E({
        preference: {
          top: 0,
          left: 0
        }
      }),
      allowEditorOverflow: !1
    }));
  }
  _isMouseOverWidget(t) {
    const e = this._layout.get();
    return !e || !(t.event instanceof _He) ? !1 : e.lowerBackground.containsPoint(new qve(t.event.relativePos.x, t.event.relativePos.y));
  }
  removePreviousViewZone(t) {
    if (!this._previousViewZoneInfo) return;
    t.removeZone(this._previousViewZoneInfo.id);
    const e = this._editor.cursorLineNumber.get();
    e !== null && e >= this._previousViewZoneInfo.lineNumber && this._editor.editor.setScrollTop(this._editor.scrollTop.get() - this._previousViewZoneInfo.height), this._previousViewZoneInfo = void 0;
  }
  addViewZone(t, e) {
    const n = e.addZone({
      afterLineNumber: t.lineNumber - 1,
      heightInPx: t.height,
      domNode: wi("div")
    });
    this._previousViewZoneInfo = {
      height: t.height,
      lineNumber: t.lineNumber,
      id: n
    };
    const i = this._editor.cursorLineNumber.get();
    i !== null && i >= t.lineNumber && this._editor.editor.setScrollTop(this._editor.scrollTop.get() + t.height);
  }
};
C4c = Ae([F(3, Dh), F(4, Ul)], C4c);
function Gdb(t) {
  const e = [];
  for (; t.length;) {
    let n = t.shift();
    n.startLineNumber !== n.endLineNumber && (t.push(new zt(n.startLineNumber + 1, 1, n.endLineNumber, n.endColumn)), n = new zt(n.startLineNumber, n.startColumn, n.startLineNumber, Number.MAX_SAFE_INTEGER)), e.push(n);
  }
  return e;
}
E(), qn(), l2(), pb(), qt(), Ve(), Qc(), kt(), Ip(), iB(), jl(), AZ(), gCt(), A0e(), $3(), qc(), Js(), y0i();