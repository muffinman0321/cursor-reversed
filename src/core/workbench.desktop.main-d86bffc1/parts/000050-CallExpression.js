(e => {
        class t extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            if (!x.position) return;
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, [I5.moveTo(E, E.getPrimaryCursorState(), this._inSelectionMode, x.position, x.viewPosition)]) && x.revealType !== 2 && E.revealAllCursors(x.source, !0, !0);
          }
        }
        e.MoveTo = Hc(new t({
          id: "_moveTo",
          inSelectionMode: !1,
          precondition: void 0
        })), e.MoveToSelect = Hc(new t({
          id: "_moveToSelect",
          inSelectionMode: !0,
          precondition: void 0
        }));
        class n extends dR {
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement();
            const A = this._getColumnSelectResult(E, E.getPrimaryCursorState(), E.getCursorColumnSelectData(), x);
            A !== null && (E.setCursorStates(x.source, 3, A.viewStates.map(M => Ib.fromViewState(M))), E.setCursorColumnSelectData({
              isReal: !0,
              fromViewLineNumber: A.fromLineNumber,
              fromViewVisualColumn: A.fromVisualColumn,
              toViewLineNumber: A.toLineNumber,
              toViewVisualColumn: A.toVisualColumn
            }), A.reversed ? E.revealTopMostCursor(x.source) : E.revealBottomMostCursor(x.source));
          }
        }
        e.ColumnSelect = Hc(new class extends n {
          constructor() {
            super({
              id: "columnSelect",
              precondition: void 0
            });
          }
          _getColumnSelectResult(w, E, x, A) {
            if (typeof A.position > "u" || typeof A.viewPosition > "u" || typeof A.mouseColumn > "u") return null;
            const M = w.model.validatePosition(A.position),
              D = w.coordinatesConverter.validateViewPosition(new Yn(A.viewPosition.lineNumber, A.viewPosition.column), M),
              L = A.doColumnSelect ? x.fromViewLineNumber : D.lineNumber,
              O = A.doColumnSelect ? x.fromViewVisualColumn : A.mouseColumn - 1;
            return R3t.columnSelect(w.cursorConfig, w, L, O, D.lineNumber, A.mouseColumn - 1);
          }
        }()), e.CursorColumnSelectLeft = Hc(new class extends n {
          constructor() {
            super({
              id: "cursorColumnSelectLeft",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.LeftArrow,
                linux: {
                  primary: 0
                }
              }
            });
          }
          _getColumnSelectResult(w, E, x, A) {
            return R3t.columnSelectLeft(w.cursorConfig, w, x);
          }
        }()), e.CursorColumnSelectRight = Hc(new class extends n {
          constructor() {
            super({
              id: "cursorColumnSelectRight",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.RightArrow,
                linux: {
                  primary: 0
                }
              }
            });
          }
          _getColumnSelectResult(w, E, x, A) {
            return R3t.columnSelectRight(w.cursorConfig, w, x);
          }
        }());
        class i extends n {
          constructor(E) {
            super(E), this._isPaged = E.isPaged;
          }
          _getColumnSelectResult(E, x, A, M) {
            return R3t.columnSelectUp(E.cursorConfig, E, A, this._isPaged);
          }
        }
        e.CursorColumnSelectUp = Hc(new i({
          isPaged: !1,
          id: "cursorColumnSelectUp",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.UpArrow,
            linux: {
              primary: 0
            }
          }
        })), e.CursorColumnSelectPageUp = Hc(new i({
          isPaged: !0,
          id: "cursorColumnSelectPageUp",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.PageUp,
            linux: {
              primary: 0
            }
          }
        }));
        class r extends n {
          constructor(E) {
            super(E), this._isPaged = E.isPaged;
          }
          _getColumnSelectResult(E, x, A, M) {
            return R3t.columnSelectDown(E.cursorConfig, E, A, this._isPaged);
          }
        }
        e.CursorColumnSelectDown = Hc(new r({
          isPaged: !1,
          id: "cursorColumnSelectDown",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.DownArrow,
            linux: {
              primary: 0
            }
          }
        })), e.CursorColumnSelectPageDown = Hc(new r({
          isPaged: !0,
          id: "cursorColumnSelectPageDown",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | Me.Shift | Me.Alt | ve.PageDown,
            linux: {
              primary: 0
            }
          }
        }));
        class s extends dR {
          constructor() {
            super({
              id: "cursorMove",
              precondition: void 0,
              metadata: _f.metadata
            });
          }
          runCoreEditorCommand(E, x) {
            const A = _f.parse(x);
            A && this._runCursorMove(E, x.source, A);
          }
          _runCursorMove(E, x, A) {
            E.model.pushStackElement(), E.setCursorStates(x, 3, s._move(E, E.getCursorStates(), A)), E.revealAllCursors(x, !0);
          }
          static _move(E, x, A) {
            const M = A.select,
              D = A.value;
            switch (A.direction) {
              case _f.Direction.Left:
              case _f.Direction.Right:
              case _f.Direction.Up:
              case _f.Direction.Down:
              case _f.Direction.PrevBlankLine:
              case _f.Direction.NextBlankLine:
              case _f.Direction.WrappedLineStart:
              case _f.Direction.WrappedLineFirstNonWhitespaceCharacter:
              case _f.Direction.WrappedLineColumnCenter:
              case _f.Direction.WrappedLineEnd:
              case _f.Direction.WrappedLineLastNonWhitespaceCharacter:
                return I5.simpleMove(E, x, A.direction, M, D, A.unit);
              case _f.Direction.ViewPortTop:
              case _f.Direction.ViewPortBottom:
              case _f.Direction.ViewPortCenter:
              case _f.Direction.ViewPortIfOutside:
                return I5.viewportMove(E, x, A.direction, M, D);
              default:
                return null;
            }
          }
        }
        e.CursorMoveImpl = s, e.CursorMove = Hc(new s());
        let o;
        (w => {
          w[w.PAGE_SIZE_MARKER = -1] = "PAGE_SIZE_MARKER";
        })(o || (o = {}));
        class a extends dR {
          constructor(E) {
            super(E), this._staticArgs = E.args;
          }
          runCoreEditorCommand(E, x) {
            let A = this._staticArgs;
            this._staticArgs.value === -1 && (A = {
              direction: this._staticArgs.direction,
              unit: this._staticArgs.unit,
              select: this._staticArgs.select,
              value: x.pageSize || E.cursorConfig.pageSize
            }), E.model.pushStackElement(), E.setCursorStates(x.source, 3, I5.simpleMove(E, E.getCursorStates(), A.direction, A.select, A.value, A.unit)), E.revealAllCursors(x.source, !0);
          }
        }
        e.CursorLeft = Hc(new a({
          args: {
            direction: _f.Direction.Left,
            unit: _f.Unit.None,
            select: !1,
            value: 1
          },
          id: "cursorLeft",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.LeftArrow,
            mac: {
              primary: ve.LeftArrow,
              secondary: [Me.WinCtrl | ve.KeyB]
            }
          }
        })), e.CursorLeftSelect = Hc(new a({
          args: {
            direction: _f.Direction.Left,
            unit: _f.Unit.None,
            select: !0,
            value: 1
          },
          id: "cursorLeftSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.LeftArrow
          }
        })), e.CursorRight = Hc(new a({
          args: {
            direction: _f.Direction.Right,
            unit: _f.Unit.None,
            select: !1,
            value: 1
          },
          id: "cursorRight",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.RightArrow,
            mac: {
              primary: ve.RightArrow,
              secondary: [Me.WinCtrl | ve.KeyF]
            }
          }
        })), e.CursorRightSelect = Hc(new a({
          args: {
            direction: _f.Direction.Right,
            unit: _f.Unit.None,
            select: !0,
            value: 1
          },
          id: "cursorRightSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.RightArrow
          }
        })), e.CursorUp = Hc(new a({
          args: {
            direction: _f.Direction.Up,
            unit: _f.Unit.WrappedLine,
            select: !1,
            value: 1
          },
          id: "cursorUp",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.UpArrow,
            mac: {
              primary: ve.UpArrow,
              secondary: [Me.WinCtrl | ve.KeyP]
            }
          }
        })), e.CursorUpSelect = Hc(new a({
          args: {
            direction: _f.Direction.Up,
            unit: _f.Unit.WrappedLine,
            select: !0,
            value: 1
          },
          id: "cursorUpSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.UpArrow,
            secondary: [Me.CtrlCmd | Me.Shift | ve.UpArrow],
            mac: {
              primary: Me.Shift | ve.UpArrow
            },
            linux: {
              primary: Me.Shift | ve.UpArrow
            }
          }
        })), e.CursorPageUp = Hc(new a({
          args: {
            direction: _f.Direction.Up,
            unit: _f.Unit.WrappedLine,
            select: !1,
            value: -1
          },
          id: "cursorPageUp",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.PageUp
          }
        })), e.CursorPageUpSelect = Hc(new a({
          args: {
            direction: _f.Direction.Up,
            unit: _f.Unit.WrappedLine,
            select: !0,
            value: -1
          },
          id: "cursorPageUpSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.PageUp
          }
        })), e.CursorDown = Hc(new a({
          args: {
            direction: _f.Direction.Down,
            unit: _f.Unit.WrappedLine,
            select: !1,
            value: 1
          },
          id: "cursorDown",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.DownArrow,
            mac: {
              primary: ve.DownArrow,
              secondary: [Me.WinCtrl | ve.KeyN]
            }
          }
        })), e.CursorDownSelect = Hc(new a({
          args: {
            direction: _f.Direction.Down,
            unit: _f.Unit.WrappedLine,
            select: !0,
            value: 1
          },
          id: "cursorDownSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.DownArrow,
            secondary: [Me.CtrlCmd | Me.Shift | ve.DownArrow],
            mac: {
              primary: Me.Shift | ve.DownArrow
            },
            linux: {
              primary: Me.Shift | ve.DownArrow
            }
          }
        })), e.CursorPageDown = Hc(new a({
          args: {
            direction: _f.Direction.Down,
            unit: _f.Unit.WrappedLine,
            select: !1,
            value: -1
          },
          id: "cursorPageDown",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.PageDown
          }
        })), e.CursorPageDownSelect = Hc(new a({
          args: {
            direction: _f.Direction.Down,
            unit: _f.Unit.WrappedLine,
            select: !0,
            value: -1
          },
          id: "cursorPageDownSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.PageDown
          }
        })), e.CreateCursor = Hc(new class extends dR {
          constructor() {
            super({
              id: "createCursor",
              precondition: void 0
            });
          }
          runCoreEditorCommand(w, E) {
            if (!E.position) return;
            let x;
            E.wholeLine ? x = I5.line(w, w.getPrimaryCursorState(), !1, E.position, E.viewPosition) : x = I5.moveTo(w, w.getPrimaryCursorState(), !1, E.position, E.viewPosition);
            const A = w.getCursorStates();
            if (A.length > 1) {
              const M = x.modelState ? x.modelState.position : null,
                D = x.viewState ? x.viewState.position : null;
              for (let L = 0, O = A.length; L < O; L++) {
                const F = A[L];
                if (!(M && !F.modelState.selection.containsPosition(M)) && !(D && !F.viewState.selection.containsPosition(D))) {
                  A.splice(L, 1), w.model.pushStackElement(), w.setCursorStates(E.source, 3, A);
                  return;
                }
              }
            }
            A.push(x), w.model.pushStackElement(), w.setCursorStates(E.source, 3, A);
          }
        }()), e.LastCursorMoveToSelect = Hc(new class extends dR {
          constructor() {
            super({
              id: "_lastCursorMoveToSelect",
              precondition: void 0
            });
          }
          runCoreEditorCommand(w, E) {
            if (!E.position) return;
            const x = w.getLastAddedCursorIndex(),
              A = w.getCursorStates(),
              M = A.slice(0);
            M[x] = I5.moveTo(w, A[x], !0, E.position, E.viewPosition), w.model.pushStackElement(), w.setCursorStates(E.source, 3, M);
          }
        }());
        class c extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, I5.moveToBeginningOfLine(E, E.getCursorStates(), this._inSelectionMode)), E.revealAllCursors(x.source, !0);
          }
        }
        e.CursorHome = Hc(new c({
          inSelectionMode: !1,
          id: "cursorHome",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.Home,
            mac: {
              primary: ve.Home,
              secondary: [Me.CtrlCmd | ve.LeftArrow]
            }
          }
        })), e.CursorHomeSelect = Hc(new c({
          inSelectionMode: !0,
          id: "cursorHomeSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.Home,
            mac: {
              primary: Me.Shift | ve.Home,
              secondary: [Me.CtrlCmd | Me.Shift | ve.LeftArrow]
            }
          }
        }));
        class l extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, this._exec(E.getCursorStates())), E.revealAllCursors(x.source, !0);
          }
          _exec(E) {
            const x = [];
            for (let A = 0, M = E.length; A < M; A++) {
              const D = E[A],
                L = D.modelState.position.lineNumber;
              x[A] = Ib.fromModelState(D.modelState.move(this._inSelectionMode, L, 1, 0));
            }
            return x;
          }
        }
        e.CursorLineStart = Hc(new l({
          inSelectionMode: !1,
          id: "cursorLineStart",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: 0,
            mac: {
              primary: Me.WinCtrl | ve.KeyA
            }
          }
        })), e.CursorLineStartSelect = Hc(new l({
          inSelectionMode: !0,
          id: "cursorLineStartSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: 0,
            mac: {
              primary: Me.WinCtrl | Me.Shift | ve.KeyA
            }
          }
        }));
        class u extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, I5.moveToEndOfLine(E, E.getCursorStates(), this._inSelectionMode, x.sticky || !1)), E.revealAllCursors(x.source, !0);
          }
        }
        e.CursorEnd = Hc(new u({
          inSelectionMode: !1,
          id: "cursorEnd",
          precondition: void 0,
          kbOpts: {
            args: {
              sticky: !1
            },
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: ve.End,
            mac: {
              primary: ve.End,
              secondary: [Me.CtrlCmd | ve.RightArrow]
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
                    description: k(187, null),
                    type: "boolean",
                    default: !1
                  }
                }
              }
            }]
          }
        })), e.CursorEndSelect = Hc(new u({
          inSelectionMode: !0,
          id: "cursorEndSelect",
          precondition: void 0,
          kbOpts: {
            args: {
              sticky: !1
            },
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.Shift | ve.End,
            mac: {
              primary: Me.Shift | ve.End,
              secondary: [Me.CtrlCmd | Me.Shift | ve.RightArrow]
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
                    description: k(188, null),
                    type: "boolean",
                    default: !1
                  }
                }
              }
            }]
          }
        }));
        class h extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, this._exec(E, E.getCursorStates())), E.revealAllCursors(x.source, !0);
          }
          _exec(E, x) {
            const A = [];
            for (let M = 0, D = x.length; M < D; M++) {
              const L = x[M],
                O = L.modelState.position.lineNumber,
                F = E.model.getLineMaxColumn(O);
              A[M] = Ib.fromModelState(L.modelState.move(this._inSelectionMode, O, F, 0));
            }
            return A;
          }
        }
        e.CursorLineEnd = Hc(new h({
          inSelectionMode: !1,
          id: "cursorLineEnd",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: 0,
            mac: {
              primary: Me.WinCtrl | ve.KeyE
            }
          }
        })), e.CursorLineEndSelect = Hc(new h({
          inSelectionMode: !0,
          id: "cursorLineEndSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: 0,
            mac: {
              primary: Me.WinCtrl | Me.Shift | ve.KeyE
            }
          }
        }));
        class p extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, I5.moveToBeginningOfBuffer(E, E.getCursorStates(), this._inSelectionMode)), E.revealAllCursors(x.source, !0);
          }
        }
        e.CursorTop = Hc(new p({
          inSelectionMode: !1,
          id: "cursorTop",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | ve.Home,
            mac: {
              primary: Me.CtrlCmd | ve.UpArrow
            }
          }
        })), e.CursorTopSelect = Hc(new p({
          inSelectionMode: !0,
          id: "cursorTopSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | Me.Shift | ve.Home,
            mac: {
              primary: Me.CtrlCmd | Me.Shift | ve.UpArrow
            }
          }
        }));
        class g extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            E.model.pushStackElement(), E.setCursorStates(x.source, 3, I5.moveToEndOfBuffer(E, E.getCursorStates(), this._inSelectionMode)), E.revealAllCursors(x.source, !0);
          }
        }
        e.CursorBottom = Hc(new g({
          inSelectionMode: !1,
          id: "cursorBottom",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | ve.End,
            mac: {
              primary: Me.CtrlCmd | ve.DownArrow
            }
          }
        })), e.CursorBottomSelect = Hc(new g({
          inSelectionMode: !0,
          id: "cursorBottomSelect",
          precondition: void 0,
          kbOpts: {
            weight: Vy,
            kbExpr: mn.textInputFocus,
            primary: Me.CtrlCmd | Me.Shift | ve.End,
            mac: {
              primary: Me.CtrlCmd | Me.Shift | ve.DownArrow
            }
          }
        }));
        class f extends dR {
          constructor() {
            super({
              id: "editorScroll",
              precondition: void 0,
              metadata: xU.metadata
            });
          }
          determineScrollMethod(E) {
            const x = [6],
              A = [1, 2, 3, 4, 5, 6],
              M = [4, 2],
              D = [1, 3];
            return x.includes(E.unit) && M.includes(E.direction) ? this._runHorizontalEditorScroll.bind(this) : A.includes(E.unit) && D.includes(E.direction) ? this._runVerticalEditorScroll.bind(this) : null;
          }
          runCoreEditorCommand(E, x) {
            const A = xU.parse(x);
            if (!A) return;
            const M = this.determineScrollMethod(A);
            M && M(E, x.source, A);
          }
          _runVerticalEditorScroll(E, x, A) {
            const M = this._computeDesiredScrollTop(E, A);
            if (A.revealCursor) {
              const D = E.getCompletelyVisibleViewRangeAtScrollTop(M);
              E.setCursorStates(x, 3, [I5.findPositionInViewportIfOutside(E, E.getPrimaryCursorState(), D, A.select)]);
            }
            E.viewLayout.setScrollPosition({
              scrollTop: M
            }, 0);
          }
          _computeDesiredScrollTop(E, x) {
            if (x.unit === 1) {
              const D = E.viewLayout.getFutureViewport(),
                L = E.getCompletelyVisibleViewRangeAtScrollTop(D.top),
                O = E.coordinatesConverter.convertViewRangeToModelRange(L);
              let F;
              x.direction === 1 ? F = Math.max(1, O.startLineNumber - x.value) : F = Math.min(E.model.getLineCount(), O.startLineNumber + x.value);
              const H = E.coordinatesConverter.convertModelPositionToViewPosition(new Yn(F, 1));
              return E.viewLayout.getVerticalOffsetForLineNumber(H.lineNumber);
            }
            if (x.unit === 5) {
              let D = 0;
              return x.direction === 3 && (D = E.model.getLineCount() - E.cursorConfig.pageSize), E.viewLayout.getVerticalOffsetForLineNumber(D);
            }
            let A;
            x.unit === 3 ? A = E.cursorConfig.pageSize * x.value : x.unit === 4 ? A = Math.round(E.cursorConfig.pageSize / 2) * x.value : A = x.value;
            const M = (x.direction === 1 ? -1 : 1) * A;
            return E.viewLayout.getCurrentScrollTop() + M * E.cursorConfig.lineHeight;
          }
          _runHorizontalEditorScroll(E, x, A) {
            const M = this._computeDesiredScrollLeft(E, A);
            E.viewLayout.setScrollPosition({
              scrollLeft: M
            }, 0);
          }
          _computeDesiredScrollLeft(E, x) {
            const A = (x.direction === 4 ? -1 : 1) * x.value;
            return E.viewLayout.getCurrentScrollLeft() + A * E.cursorConfig.typicalHalfwidthCharacterWidth;
          }
        }
        e.EditorScrollImpl = f, e.EditorScroll = Hc(new f()), e.ScrollLineUp = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollLineUp",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: Me.CtrlCmd | ve.UpArrow,
                mac: {
                  primary: Me.WinCtrl | ve.PageUp
                }
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Up,
              by: xU.RawUnit.WrappedLine,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollPageUp = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollPageUp",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: Me.CtrlCmd | ve.PageUp,
                win: {
                  primary: Me.Alt | ve.PageUp
                },
                linux: {
                  primary: Me.Alt | ve.PageUp
                }
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Up,
              by: xU.RawUnit.Page,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollEditorTop = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollEditorTop",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Up,
              by: xU.RawUnit.Editor,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollLineDown = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollLineDown",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: Me.CtrlCmd | ve.DownArrow,
                mac: {
                  primary: Me.WinCtrl | ve.PageDown
                }
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Down,
              by: xU.RawUnit.WrappedLine,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollPageDown = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollPageDown",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: Me.CtrlCmd | ve.PageDown,
                win: {
                  primary: Me.Alt | ve.PageDown
                },
                linux: {
                  primary: Me.Alt | ve.PageDown
                }
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Down,
              by: xU.RawUnit.Page,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollEditorBottom = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollEditorBottom",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Down,
              by: xU.RawUnit.Editor,
              value: 1,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollLeft = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollLeft",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Left,
              by: xU.RawUnit.Column,
              value: 2,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }()), e.ScrollRight = Hc(new class extends dR {
          constructor() {
            super({
              id: "scrollRight",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus
              }
            });
          }
          runCoreEditorCommand(w, E) {
            e.EditorScroll.runCoreEditorCommand(w, {
              to: xU.RawDirection.Right,
              by: xU.RawUnit.Column,
              value: 2,
              revealCursor: !1,
              select: !1,
              source: E.source
            });
          }
        }());
        class v extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            x.position && (E.model.pushStackElement(), E.setCursorStates(x.source, 3, [I5.word(E, E.getPrimaryCursorState(), this._inSelectionMode, x.position)]), x.revealType !== 2 && E.revealAllCursors(x.source, !0, !0));
          }
        }
        e.WordSelect = Hc(new v({
          inSelectionMode: !1,
          id: "_wordSelect",
          precondition: void 0
        })), e.WordSelectDrag = Hc(new v({
          inSelectionMode: !0,
          id: "_wordSelectDrag",
          precondition: void 0
        })), e.LastCursorWordSelect = Hc(new class extends dR {
          constructor() {
            super({
              id: "lastCursorWordSelect",
              precondition: void 0
            });
          }
          runCoreEditorCommand(w, E) {
            if (!E.position) return;
            const x = w.getLastAddedCursorIndex(),
              A = w.getCursorStates(),
              M = A.slice(0),
              D = A[x];
            M[x] = I5.word(w, D, D.modelState.hasSelection(), E.position), w.model.pushStackElement(), w.setCursorStates(E.source, 3, M);
          }
        }());
        class b extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            x.position && (E.model.pushStackElement(), E.setCursorStates(x.source, 3, [I5.line(E, E.getPrimaryCursorState(), this._inSelectionMode, x.position, x.viewPosition)]), x.revealType !== 2 && E.revealAllCursors(x.source, !1, !0));
          }
        }
        e.LineSelect = Hc(new b({
          inSelectionMode: !1,
          id: "_lineSelect",
          precondition: void 0
        })), e.LineSelectDrag = Hc(new b({
          inSelectionMode: !0,
          id: "_lineSelectDrag",
          precondition: void 0
        }));
        class y extends dR {
          constructor(E) {
            super(E), this._inSelectionMode = E.inSelectionMode;
          }
          runCoreEditorCommand(E, x) {
            if (!x.position) return;
            const A = E.getLastAddedCursorIndex(),
              M = E.getCursorStates(),
              D = M.slice(0);
            D[A] = I5.line(E, M[A], this._inSelectionMode, x.position, x.viewPosition), E.model.pushStackElement(), E.setCursorStates(x.source, 3, D);
          }
        }
        e.LastCursorLineSelect = Hc(new y({
          inSelectionMode: !1,
          id: "lastCursorLineSelect",
          precondition: void 0
        })), e.LastCursorLineSelectDrag = Hc(new y({
          inSelectionMode: !0,
          id: "lastCursorLineSelectDrag",
          precondition: void 0
        })), e.CancelSelection = Hc(new class extends dR {
          constructor() {
            super({
              id: "cancelSelection",
              precondition: mn.hasNonEmptySelection,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: ve.Escape,
                secondary: [Me.Shift | ve.Escape]
              }
            });
          }
          runCoreEditorCommand(w, E) {
            w.model.pushStackElement(), w.setCursorStates(E.source, 3, [I5.cancelSelection(w, w.getPrimaryCursorState())]), w.revealAllCursors(E.source, !0);
          }
        }()), e.RemoveSecondaryCursors = Hc(new class extends dR {
          constructor() {
            super({
              id: "removeSecondaryCursors",
              precondition: mn.hasMultipleSelections,
              kbOpts: {
                weight: Vy + 1,
                kbExpr: mn.textInputFocus,
                primary: ve.Escape,
                secondary: [Me.Shift | ve.Escape]
              }
            });
          }
          runCoreEditorCommand(w, E) {
            w.model.pushStackElement(), w.setCursorStates(E.source, 3, [w.getPrimaryCursorState()]), w.revealAllCursors(E.source, !0), _x(k(189, null));
          }
        }()), e.RevealLine = Hc(new class extends dR {
          constructor() {
            super({
              id: "revealLine",
              precondition: void 0,
              metadata: q3t.metadata
            });
          }
          runCoreEditorCommand(w, E) {
            const x = E,
              A = x.lineNumber || 0;
            let M = typeof A == "number" ? A + 1 : parseInt(A) + 1;
            M < 1 && (M = 1);
            const D = w.model.getLineCount();
            M > D && (M = D);
            const L = new _t(M, 1, M, w.model.getLineMaxColumn(M));
            let O = 0;
            if (x.at) switch (x.at) {
              case q3t.RawAtArgument.Top:
                O = 3;
                break;
              case q3t.RawAtArgument.Center:
                O = 1;
                break;
              case q3t.RawAtArgument.Bottom:
                O = 4;
                break;
              default:
                break;
            }
            const F = w.coordinatesConverter.convertModelRangeToViewRange(L);
            w.revealRange(E.source, !1, F, O, 0);
          }
        }()), e.SelectAll = new class extends Wki {
          constructor() {
            super(Krs);
          }
          runDOMCommand(w) {
            w5 && (w.focus(), w.select()), w.ownerDocument.execCommand("selectAll");
          }
          runEditorCommand(w, E, x) {
            const A = E._getViewModel();
            A && this.runCoreEditorCommand(A, x);
          }
          runCoreEditorCommand(w, E) {
            w.model.pushStackElement(), w.setCursorStates("keyboard", 3, [I5.selectAll(w, w.getPrimaryCursorState())]);
          }
        }(), e.SetSelection = Hc(new class extends dR {
          constructor() {
            super({
              id: "setSelection",
              precondition: void 0
            });
          }
          runCoreEditorCommand(w, E) {
            E.selection && (w.model.pushStackElement(), w.setCursorStates(E.source, 3, [Ib.fromModelSelection(E.selection)]));
          }
        }());
      })(XO || (XO = {}))