(t => {
        class e extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            if (!k.position) return;
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, [jj.moveTo(S, S.getPrimaryCursorState(), this._inSelectionMode, k.position, k.viewPosition)]) && k.revealType !== 2 && S.revealAllCursors(k.source, !0, !0);
          }
        }
        t.MoveTo = Zc(new e({
          id: "_moveTo",
          inSelectionMode: !1,
          precondition: void 0
        })), t.MoveToSelect = Zc(new e({
          id: "_moveToSelect",
          inSelectionMode: !0,
          precondition: void 0
        }));
        class n extends H3 {
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement();
            const w = this._getColumnSelectResult(S, S.getPrimaryCursorState(), S.getCursorColumnSelectData(), k);
            w !== null && (S.setCursorStates(k.source, 3, w.viewStates.map(T => jS.fromViewState(T))), S.setCursorColumnSelectData({
              isReal: !0,
              fromViewLineNumber: w.fromLineNumber,
              fromViewVisualColumn: w.fromVisualColumn,
              toViewLineNumber: w.toLineNumber,
              toViewVisualColumn: w.toVisualColumn
            }), w.reversed ? S.revealTopMostCursor(k.source) : S.revealBottomMostCursor(k.source));
          }
        }
        t.ColumnSelect = Zc(new class extends n {
          constructor() {
            super({
              id: "columnSelect",
              precondition: void 0
            });
          }
          _getColumnSelectResult(y, S, k, w) {
            if (typeof w.position > "u" || typeof w.viewPosition > "u" || typeof w.mouseColumn > "u") return null;
            const T = y.model.validatePosition(w.position),
              I = y.coordinatesConverter.validateViewPosition(new rr(w.viewPosition.lineNumber, w.viewPosition.column), T),
              A = w.doColumnSelect ? k.fromViewLineNumber : I.lineNumber,
              P = w.doColumnSelect ? k.fromViewVisualColumn : w.mouseColumn - 1;
            return Wvn.columnSelect(y.cursorConfig, y, A, P, I.lineNumber, w.mouseColumn - 1);
          }
        }()), t.CursorColumnSelectLeft = Zc(new class extends n {
          constructor() {
            super({
              id: "cursorColumnSelectLeft",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.LeftArrow,
                linux: {
                  primary: 0
                }
              }
            });
          }
          _getColumnSelectResult(y, S, k, w) {
            return Wvn.columnSelectLeft(y.cursorConfig, y, k);
          }
        }()), t.CursorColumnSelectRight = Zc(new class extends n {
          constructor() {
            super({
              id: "cursorColumnSelectRight",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.RightArrow,
                linux: {
                  primary: 0
                }
              }
            });
          }
          _getColumnSelectResult(y, S, k, w) {
            return Wvn.columnSelectRight(y.cursorConfig, y, k);
          }
        }());
        class i extends n {
          constructor(S) {
            super(S), this._isPaged = S.isPaged;
          }
          _getColumnSelectResult(S, k, w, T) {
            return Wvn.columnSelectUp(S.cursorConfig, S, w, this._isPaged);
          }
        }
        t.CursorColumnSelectUp = Zc(new i({
          isPaged: !1,
          id: "cursorColumnSelectUp",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.UpArrow,
            linux: {
              primary: 0
            }
          }
        })), t.CursorColumnSelectPageUp = Zc(new i({
          isPaged: !0,
          id: "cursorColumnSelectPageUp",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.PageUp,
            linux: {
              primary: 0
            }
          }
        }));
        class r extends n {
          constructor(S) {
            super(S), this._isPaged = S.isPaged;
          }
          _getColumnSelectResult(S, k, w, T) {
            return Wvn.columnSelectDown(S.cursorConfig, S, w, this._isPaged);
          }
        }
        t.CursorColumnSelectDown = Zc(new r({
          isPaged: !1,
          id: "cursorColumnSelectDown",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.DownArrow,
            linux: {
              primary: 0
            }
          }
        })), t.CursorColumnSelectPageDown = Zc(new r({
          isPaged: !0,
          id: "cursorColumnSelectPageDown",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | dt.Shift | dt.Alt | Xe.PageDown,
            linux: {
              primary: 0
            }
          }
        }));
        class s extends H3 {
          constructor() {
            super({
              id: "cursorMove",
              precondition: void 0,
              metadata: z_.metadata
            });
          }
          runCoreEditorCommand(S, k) {
            const w = z_.parse(k);
            w && this._runCursorMove(S, k.source, w);
          }
          _runCursorMove(S, k, w) {
            S.model.pushStackElement(), S.setCursorStates(k, 3, s._move(S, S.getCursorStates(), w)), S.revealAllCursors(k, !0);
          }
          static _move(S, k, w) {
            const T = w.select,
              I = w.value;
            switch (w.direction) {
              case z_.Direction.Left:
              case z_.Direction.Right:
              case z_.Direction.Up:
              case z_.Direction.Down:
              case z_.Direction.PrevBlankLine:
              case z_.Direction.NextBlankLine:
              case z_.Direction.WrappedLineStart:
              case z_.Direction.WrappedLineFirstNonWhitespaceCharacter:
              case z_.Direction.WrappedLineColumnCenter:
              case z_.Direction.WrappedLineEnd:
              case z_.Direction.WrappedLineLastNonWhitespaceCharacter:
                return jj.simpleMove(S, k, w.direction, T, I, w.unit);
              case z_.Direction.ViewPortTop:
              case z_.Direction.ViewPortBottom:
              case z_.Direction.ViewPortCenter:
              case z_.Direction.ViewPortIfOutside:
                return jj.viewportMove(S, k, w.direction, T, I);
              default:
                return null;
            }
          }
        }
        t.CursorMoveImpl = s, t.CursorMove = Zc(new s());
        let o;
        (y => {
          y[y.PAGE_SIZE_MARKER = -1] = "PAGE_SIZE_MARKER";
        })(o || (o = {}));
        class a extends H3 {
          constructor(S) {
            super(S), this._staticArgs = S.args;
          }
          runCoreEditorCommand(S, k) {
            let w = this._staticArgs;
            this._staticArgs.value === -1 && (w = {
              direction: this._staticArgs.direction,
              unit: this._staticArgs.unit,
              select: this._staticArgs.select,
              value: k.pageSize || S.cursorConfig.pageSize
            }), S.model.pushStackElement(), S.setCursorStates(k.source, 3, jj.simpleMove(S, S.getCursorStates(), w.direction, w.select, w.value, w.unit)), S.revealAllCursors(k.source, !0);
          }
        }
        t.CursorLeft = Zc(new a({
          args: {
            direction: z_.Direction.Left,
            unit: z_.Unit.None,
            select: !1,
            value: 1
          },
          id: "cursorLeft",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.LeftArrow,
            mac: {
              primary: Xe.LeftArrow,
              secondary: [dt.WinCtrl | Xe.KeyB]
            }
          }
        })), t.CursorLeftSelect = Zc(new a({
          args: {
            direction: z_.Direction.Left,
            unit: z_.Unit.None,
            select: !0,
            value: 1
          },
          id: "cursorLeftSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.LeftArrow
          }
        })), t.CursorRight = Zc(new a({
          args: {
            direction: z_.Direction.Right,
            unit: z_.Unit.None,
            select: !1,
            value: 1
          },
          id: "cursorRight",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.RightArrow,
            mac: {
              primary: Xe.RightArrow,
              secondary: [dt.WinCtrl | Xe.KeyF]
            }
          }
        })), t.CursorRightSelect = Zc(new a({
          args: {
            direction: z_.Direction.Right,
            unit: z_.Unit.None,
            select: !0,
            value: 1
          },
          id: "cursorRightSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.RightArrow
          }
        })), t.CursorUp = Zc(new a({
          args: {
            direction: z_.Direction.Up,
            unit: z_.Unit.WrappedLine,
            select: !1,
            value: 1
          },
          id: "cursorUp",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.UpArrow,
            mac: {
              primary: Xe.UpArrow,
              secondary: [dt.WinCtrl | Xe.KeyP]
            }
          }
        })), t.CursorUpSelect = Zc(new a({
          args: {
            direction: z_.Direction.Up,
            unit: z_.Unit.WrappedLine,
            select: !0,
            value: 1
          },
          id: "cursorUpSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.UpArrow,
            secondary: [dt.CtrlCmd | dt.Shift | Xe.UpArrow],
            mac: {
              primary: dt.Shift | Xe.UpArrow
            },
            linux: {
              primary: dt.Shift | Xe.UpArrow
            }
          }
        })), t.CursorPageUp = Zc(new a({
          args: {
            direction: z_.Direction.Up,
            unit: z_.Unit.WrappedLine,
            select: !1,
            value: -1
          },
          id: "cursorPageUp",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.PageUp
          }
        })), t.CursorPageUpSelect = Zc(new a({
          args: {
            direction: z_.Direction.Up,
            unit: z_.Unit.WrappedLine,
            select: !0,
            value: -1
          },
          id: "cursorPageUpSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.PageUp
          }
        })), t.CursorDown = Zc(new a({
          args: {
            direction: z_.Direction.Down,
            unit: z_.Unit.WrappedLine,
            select: !1,
            value: 1
          },
          id: "cursorDown",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.DownArrow,
            mac: {
              primary: Xe.DownArrow,
              secondary: [dt.WinCtrl | Xe.KeyN]
            }
          }
        })), t.CursorDownSelect = Zc(new a({
          args: {
            direction: z_.Direction.Down,
            unit: z_.Unit.WrappedLine,
            select: !0,
            value: 1
          },
          id: "cursorDownSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.DownArrow,
            secondary: [dt.CtrlCmd | dt.Shift | Xe.DownArrow],
            mac: {
              primary: dt.Shift | Xe.DownArrow
            },
            linux: {
              primary: dt.Shift | Xe.DownArrow
            }
          }
        })), t.CursorPageDown = Zc(new a({
          args: {
            direction: z_.Direction.Down,
            unit: z_.Unit.WrappedLine,
            select: !1,
            value: -1
          },
          id: "cursorPageDown",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.PageDown
          }
        })), t.CursorPageDownSelect = Zc(new a({
          args: {
            direction: z_.Direction.Down,
            unit: z_.Unit.WrappedLine,
            select: !0,
            value: -1
          },
          id: "cursorPageDownSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.PageDown
          }
        })), t.CreateCursor = Zc(new class extends H3 {
          constructor() {
            super({
              id: "createCursor",
              precondition: void 0
            });
          }
          runCoreEditorCommand(y, S) {
            if (!S.position) return;
            let k;
            S.wholeLine ? k = jj.line(y, y.getPrimaryCursorState(), !1, S.position, S.viewPosition) : k = jj.moveTo(y, y.getPrimaryCursorState(), !1, S.position, S.viewPosition);
            const w = y.getCursorStates();
            if (w.length > 1) {
              const T = k.modelState ? k.modelState.position : null,
                I = k.viewState ? k.viewState.position : null;
              for (let A = 0, P = w.length; A < P; A++) {
                const M = w[A];
                if (!(T && !M.modelState.selection.containsPosition(T)) && !(I && !M.viewState.selection.containsPosition(I))) {
                  w.splice(A, 1), y.model.pushStackElement(), y.setCursorStates(S.source, 3, w);
                  return;
                }
              }
            }
            w.push(k), y.model.pushStackElement(), y.setCursorStates(S.source, 3, w);
          }
        }()), t.LastCursorMoveToSelect = Zc(new class extends H3 {
          constructor() {
            super({
              id: "_lastCursorMoveToSelect",
              precondition: void 0
            });
          }
          runCoreEditorCommand(y, S) {
            if (!S.position) return;
            const k = y.getLastAddedCursorIndex(),
              w = y.getCursorStates(),
              T = w.slice(0);
            T[k] = jj.moveTo(y, w[k], !0, S.position, S.viewPosition), y.model.pushStackElement(), y.setCursorStates(S.source, 3, T);
          }
        }());
        class l extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, jj.moveToBeginningOfLine(S, S.getCursorStates(), this._inSelectionMode)), S.revealAllCursors(k.source, !0);
          }
        }
        t.CursorHome = Zc(new l({
          inSelectionMode: !1,
          id: "cursorHome",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.Home,
            mac: {
              primary: Xe.Home,
              secondary: [dt.CtrlCmd | Xe.LeftArrow]
            }
          }
        })), t.CursorHomeSelect = Zc(new l({
          inSelectionMode: !0,
          id: "cursorHomeSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.Home,
            mac: {
              primary: dt.Shift | Xe.Home,
              secondary: [dt.CtrlCmd | dt.Shift | Xe.LeftArrow]
            }
          }
        }));
        class c extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, this._exec(S.getCursorStates())), S.revealAllCursors(k.source, !0);
          }
          _exec(S) {
            const k = [];
            for (let w = 0, T = S.length; w < T; w++) {
              const I = S[w],
                A = I.modelState.position.lineNumber;
              k[w] = jS.fromModelState(I.modelState.move(this._inSelectionMode, A, 1, 0));
            }
            return k;
          }
        }
        t.CursorLineStart = Zc(new c({
          inSelectionMode: !1,
          id: "cursorLineStart",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: 0,
            mac: {
              primary: dt.WinCtrl | Xe.KeyA
            }
          }
        })), t.CursorLineStartSelect = Zc(new c({
          inSelectionMode: !0,
          id: "cursorLineStartSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: 0,
            mac: {
              primary: dt.WinCtrl | dt.Shift | Xe.KeyA
            }
          }
        }));
        class u extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, jj.moveToEndOfLine(S, S.getCursorStates(), this._inSelectionMode, k.sticky || !1)), S.revealAllCursors(k.source, !0);
          }
        }
        t.CursorEnd = Zc(new u({
          inSelectionMode: !1,
          id: "cursorEnd",
          precondition: void 0,
          kbOpts: {
            args: {
              sticky: !1
            },
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: Xe.End,
            mac: {
              primary: Xe.End,
              secondary: [dt.CtrlCmd | Xe.RightArrow]
            }
          },
          metadata: {
            description: "Go to End",
            args: [{
              name: "args",
              schema: {
                type: "object",
                properties: {
                  sticky: {
                    description: D(187, null),
                    type: "boolean",
                    default: !1
                  }
                }
              }
            }]
          }
        })), t.CursorEndSelect = Zc(new u({
          inSelectionMode: !0,
          id: "cursorEndSelect",
          precondition: void 0,
          kbOpts: {
            args: {
              sticky: !1
            },
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.Shift | Xe.End,
            mac: {
              primary: dt.Shift | Xe.End,
              secondary: [dt.CtrlCmd | dt.Shift | Xe.RightArrow]
            }
          },
          metadata: {
            description: "Select to End",
            args: [{
              name: "args",
              schema: {
                type: "object",
                properties: {
                  sticky: {
                    description: D(188, null),
                    type: "boolean",
                    default: !1
                  }
                }
              }
            }]
          }
        }));
        class d extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, this._exec(S, S.getCursorStates())), S.revealAllCursors(k.source, !0);
          }
          _exec(S, k) {
            const w = [];
            for (let T = 0, I = k.length; T < I; T++) {
              const A = k[T],
                P = A.modelState.position.lineNumber,
                M = S.model.getLineMaxColumn(P);
              w[T] = jS.fromModelState(A.modelState.move(this._inSelectionMode, P, M, 0));
            }
            return w;
          }
        }
        t.CursorLineEnd = Zc(new d({
          inSelectionMode: !1,
          id: "cursorLineEnd",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: 0,
            mac: {
              primary: dt.WinCtrl | Xe.KeyE
            }
          }
        })), t.CursorLineEndSelect = Zc(new d({
          inSelectionMode: !0,
          id: "cursorLineEndSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: 0,
            mac: {
              primary: dt.WinCtrl | dt.Shift | Xe.KeyE
            }
          }
        }));
        class h extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, jj.moveToBeginningOfBuffer(S, S.getCursorStates(), this._inSelectionMode)), S.revealAllCursors(k.source, !0);
          }
        }
        t.CursorTop = Zc(new h({
          inSelectionMode: !1,
          id: "cursorTop",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | Xe.Home,
            mac: {
              primary: dt.CtrlCmd | Xe.UpArrow
            }
          }
        })), t.CursorTopSelect = Zc(new h({
          inSelectionMode: !0,
          id: "cursorTopSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | dt.Shift | Xe.Home,
            mac: {
              primary: dt.CtrlCmd | dt.Shift | Xe.UpArrow
            }
          }
        }));
        class p extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            S.model.pushStackElement(), S.setCursorStates(k.source, 3, jj.moveToEndOfBuffer(S, S.getCursorStates(), this._inSelectionMode)), S.revealAllCursors(k.source, !0);
          }
        }
        t.CursorBottom = Zc(new p({
          inSelectionMode: !1,
          id: "cursorBottom",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | Xe.End,
            mac: {
              primary: dt.CtrlCmd | Xe.DownArrow
            }
          }
        })), t.CursorBottomSelect = Zc(new p({
          inSelectionMode: !0,
          id: "cursorBottomSelect",
          precondition: void 0,
          kbOpts: {
            weight: E0,
            kbExpr: ui.textInputFocus,
            primary: dt.CtrlCmd | dt.Shift | Xe.End,
            mac: {
              primary: dt.CtrlCmd | dt.Shift | Xe.DownArrow
            }
          }
        }));
        class f extends H3 {
          constructor() {
            super({
              id: "editorScroll",
              precondition: void 0,
              metadata: kz.metadata
            });
          }
          determineScrollMethod(S) {
            const k = [6],
              w = [1, 2, 3, 4, 5, 6],
              T = [4, 2],
              I = [1, 3];
            return k.includes(S.unit) && T.includes(S.direction) ? this._runHorizontalEditorScroll.bind(this) : w.includes(S.unit) && I.includes(S.direction) ? this._runVerticalEditorScroll.bind(this) : null;
          }
          runCoreEditorCommand(S, k) {
            const w = kz.parse(k);
            if (!w) return;
            const T = this.determineScrollMethod(w);
            T && T(S, k.source, w);
          }
          _runVerticalEditorScroll(S, k, w) {
            const T = this._computeDesiredScrollTop(S, w);
            if (w.revealCursor) {
              const I = S.getCompletelyVisibleViewRangeAtScrollTop(T);
              S.setCursorStates(k, 3, [jj.findPositionInViewportIfOutside(S, S.getPrimaryCursorState(), I, w.select)]);
            }
            S.viewLayout.setScrollPosition({
              scrollTop: T
            }, 0);
          }
          _computeDesiredScrollTop(S, k) {
            if (k.unit === 1) {
              const I = S.viewLayout.getFutureViewport(),
                A = S.getCompletelyVisibleViewRangeAtScrollTop(I.top),
                P = S.coordinatesConverter.convertViewRangeToModelRange(A);
              let M;
              k.direction === 1 ? M = Math.max(1, P.startLineNumber - k.value) : M = Math.min(S.model.getLineCount(), P.startLineNumber + k.value);
              const N = S.coordinatesConverter.convertModelPositionToViewPosition(new rr(M, 1));
              return S.viewLayout.getVerticalOffsetForLineNumber(N.lineNumber);
            }
            if (k.unit === 5) {
              let I = 0;
              return k.direction === 3 && (I = S.model.getLineCount() - S.cursorConfig.pageSize), S.viewLayout.getVerticalOffsetForLineNumber(I);
            }
            let w;
            k.unit === 3 ? w = S.cursorConfig.pageSize * k.value : k.unit === 4 ? w = Math.round(S.cursorConfig.pageSize / 2) * k.value : w = k.value;
            const T = (k.direction === 1 ? -1 : 1) * w;
            return S.viewLayout.getCurrentScrollTop() + T * S.cursorConfig.lineHeight;
          }
          _runHorizontalEditorScroll(S, k, w) {
            const T = this._computeDesiredScrollLeft(S, w);
            S.viewLayout.setScrollPosition({
              scrollLeft: T
            }, 0);
          }
          _computeDesiredScrollLeft(S, k) {
            const w = (k.direction === 4 ? -1 : 1) * k.value;
            return S.viewLayout.getCurrentScrollLeft() + w * S.cursorConfig.typicalHalfwidthCharacterWidth;
          }
        }
        t.EditorScrollImpl = f, t.EditorScroll = Zc(new f()), t.ScrollLineUp = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollLineUp",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: dt.CtrlCmd | Xe.UpArrow,
                mac: {
                  primary: dt.WinCtrl | Xe.PageUp
                }
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Up,
              by: kz.RawUnit.WrappedLine,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollPageUp = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollPageUp",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: dt.CtrlCmd | Xe.PageUp,
                win: {
                  primary: dt.Alt | Xe.PageUp
                },
                linux: {
                  primary: dt.Alt | Xe.PageUp
                }
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Up,
              by: kz.RawUnit.Page,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollEditorTop = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollEditorTop",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Up,
              by: kz.RawUnit.Editor,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollLineDown = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollLineDown",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: dt.CtrlCmd | Xe.DownArrow,
                mac: {
                  primary: dt.WinCtrl | Xe.PageDown
                }
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Down,
              by: kz.RawUnit.WrappedLine,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollPageDown = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollPageDown",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: dt.CtrlCmd | Xe.PageDown,
                win: {
                  primary: dt.Alt | Xe.PageDown
                },
                linux: {
                  primary: dt.Alt | Xe.PageDown
                }
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Down,
              by: kz.RawUnit.Page,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollEditorBottom = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollEditorBottom",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Down,
              by: kz.RawUnit.Editor,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollLeft = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollLeft",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Left,
              by: kz.RawUnit.Column,
              value: 2,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }()), t.ScrollRight = Zc(new class extends H3 {
          constructor() {
            super({
              id: "scrollRight",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus
              }
            });
          }
          runCoreEditorCommand(y, S) {
            t.EditorScroll.runCoreEditorCommand(y, {
              to: kz.RawDirection.Right,
              by: kz.RawUnit.Column,
              value: 2,
              revealCursor: !1,
              select: !1,
              source: S.source
            });
          }
        }());
        class g extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            k.position && (S.model.pushStackElement(), S.setCursorStates(k.source, 3, [jj.word(S, S.getPrimaryCursorState(), this._inSelectionMode, k.position)]), k.revealType !== 2 && S.revealAllCursors(k.source, !0, !0));
          }
        }
        t.WordSelect = Zc(new g({
          inSelectionMode: !1,
          id: "_wordSelect",
          precondition: void 0
        })), t.WordSelectDrag = Zc(new g({
          inSelectionMode: !0,
          id: "_wordSelectDrag",
          precondition: void 0
        })), t.LastCursorWordSelect = Zc(new class extends H3 {
          constructor() {
            super({
              id: "lastCursorWordSelect",
              precondition: void 0
            });
          }
          runCoreEditorCommand(y, S) {
            if (!S.position) return;
            const k = y.getLastAddedCursorIndex(),
              w = y.getCursorStates(),
              T = w.slice(0),
              I = w[k];
            T[k] = jj.word(y, I, I.modelState.hasSelection(), S.position), y.model.pushStackElement(), y.setCursorStates(S.source, 3, T);
          }
        }());
        class _ extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            k.position && (S.model.pushStackElement(), S.setCursorStates(k.source, 3, [jj.line(S, S.getPrimaryCursorState(), this._inSelectionMode, k.position, k.viewPosition)]), k.revealType !== 2 && S.revealAllCursors(k.source, !1, !0));
          }
        }
        t.LineSelect = Zc(new _({
          inSelectionMode: !1,
          id: "_lineSelect",
          precondition: void 0
        })), t.LineSelectDrag = Zc(new _({
          inSelectionMode: !0,
          id: "_lineSelectDrag",
          precondition: void 0
        }));
        class b extends H3 {
          constructor(S) {
            super(S), this._inSelectionMode = S.inSelectionMode;
          }
          runCoreEditorCommand(S, k) {
            if (!k.position) return;
            const w = S.getLastAddedCursorIndex(),
              T = S.getCursorStates(),
              I = T.slice(0);
            I[w] = jj.line(S, T[w], this._inSelectionMode, k.position, k.viewPosition), S.model.pushStackElement(), S.setCursorStates(k.source, 3, I);
          }
        }
        t.LastCursorLineSelect = Zc(new b({
          inSelectionMode: !1,
          id: "lastCursorLineSelect",
          precondition: void 0
        })), t.LastCursorLineSelectDrag = Zc(new b({
          inSelectionMode: !0,
          id: "lastCursorLineSelectDrag",
          precondition: void 0
        })), t.CancelSelection = Zc(new class extends H3 {
          constructor() {
            super({
              id: "cancelSelection",
              precondition: ui.hasNonEmptySelection,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: Xe.Escape,
                secondary: [dt.Shift | Xe.Escape]
              }
            });
          }
          runCoreEditorCommand(y, S) {
            y.model.pushStackElement(), y.setCursorStates(S.source, 3, [jj.cancelSelection(y, y.getPrimaryCursorState())]), y.revealAllCursors(S.source, !0);
          }
        }()), t.RemoveSecondaryCursors = Zc(new class extends H3 {
          constructor() {
            super({
              id: "removeSecondaryCursors",
              precondition: ui.hasMultipleSelections,
              kbOpts: {
                weight: E0 + 1,
                kbExpr: ui.textInputFocus,
                primary: Xe.Escape,
                secondary: [dt.Shift | Xe.Escape]
              }
            });
          }
          runCoreEditorCommand(y, S) {
            y.model.pushStackElement(), y.setCursorStates(S.source, 3, [y.getPrimaryCursorState()]), y.revealAllCursors(S.source, !0), nhe(D(189, null));
          }
        }()), t.RevealLine = Zc(new class extends H3 {
          constructor() {
            super({
              id: "revealLine",
              precondition: void 0,
              metadata: Qvn.metadata
            });
          }
          runCoreEditorCommand(y, S) {
            const k = S,
              w = k.lineNumber || 0;
            let T = typeof w == "number" ? w + 1 : parseInt(w) + 1;
            T < 1 && (T = 1);
            const I = y.model.getLineCount();
            T > I && (T = I);
            const A = new zt(T, 1, T, y.model.getLineMaxColumn(T));
            let P = 0;
            if (k.at) switch (k.at) {
              case Qvn.RawAtArgument.Top:
                P = 3;
                break;
              case Qvn.RawAtArgument.Center:
                P = 1;
                break;
              case Qvn.RawAtArgument.Bottom:
                P = 4;
                break;
              default:
                break;
            }
            const M = y.coordinatesConverter.convertModelRangeToViewRange(A);
            y.revealRange(S.source, !1, M, P, 0);
          }
        }()), t.SelectAll = new class extends wxr {
          constructor() {
            super(oKo);
          }
          runDOMCommand(y) {
            I8 && (y.focus(), y.select()), y.ownerDocument.execCommand("selectAll");
          }
          runEditorCommand(y, S, k) {
            const w = S._getViewModel();
            w && this.runCoreEditorCommand(w, k);
          }
          runCoreEditorCommand(y, S) {
            y.model.pushStackElement(), y.setCursorStates("keyboard", 3, [jj.selectAll(y, y.getPrimaryCursorState())]);
          }
        }(), t.SetSelection = Zc(new class extends H3 {
          constructor() {
            super({
              id: "setSelection",
              precondition: void 0
            });
          }
          runCoreEditorCommand(y, S) {
            S.selection && (y.model.pushStackElement(), y.setCursorStates(S.source, 3, [jS.fromModelSelection(S.selection)]));
          }
        }());
      })(nB || (nB = {}))