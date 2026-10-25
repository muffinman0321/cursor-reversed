DWc = he.and(mn.textInputFocus, mn.columnSelection), V3t(XO.CursorColumnSelectLeft.id, Me.Shift | ve.LeftArrow), V3t(XO.CursorColumnSelectRight.id, Me.Shift | ve.RightArrow), V3t(XO.CursorColumnSelectUp.id, Me.Shift | ve.UpArrow), V3t(XO.CursorColumnSelectPageUp.id, Me.Shift | ve.PageUp), V3t(XO.CursorColumnSelectDown.id, Me.Shift | ve.DownArrow), V3t(XO.CursorColumnSelectPageDown.id, Me.Shift | ve.PageDown), (e => {
        class t extends h2 {
          runEditorCommand(i, r, s) {
            const o = r._getViewModel();
            o && this.runCoreEditingCommand(r, o, s || {});
          }
        }
        e.CoreEditingCommand = t, e.LineBreakInsert = Hc(new class extends t {
          constructor() {
            super({
              id: "lineBreakInsert",
              precondition: mn.writable,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: 0,
                mac: {
                  primary: Me.WinCtrl | ve.KeyO
                }
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            n.pushUndoStop(), n.executeCommands(this.id, Sbn.lineBreakInsert(i.cursorConfig, i.model, i.getCursorStates().map(s => s.modelState.selection)));
          }
        }()), e.Outdent = Hc(new class extends t {
          constructor() {
            super({
              id: "outdent",
              precondition: mn.writable,
              kbOpts: {
                weight: Vy,
                kbExpr: he.and(mn.editorTextFocus, mn.tabDoesNotMoveFocus),
                primary: Me.Shift | ve.Tab
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            n.pushUndoStop(), n.executeCommands(this.id, yMe.outdent(i.cursorConfig, i.model, i.getCursorStates().map(s => s.modelState.selection))), n.pushUndoStop();
          }
        }()), e.Tab = Hc(new class extends t {
          constructor() {
            super({
              id: "tab",
              precondition: mn.writable,
              kbOpts: {
                weight: Vy,
                kbExpr: he.and(mn.editorTextFocus, mn.tabDoesNotMoveFocus),
                primary: ve.Tab
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            n.pushUndoStop(), n.executeCommands(this.id, yMe.tab(i.cursorConfig, i.model, i.getCursorStates().map(s => s.modelState.selection))), n.pushUndoStop();
          }
        }()), e.DeleteLeft = Hc(new class extends t {
          constructor() {
            super({
              id: "deleteLeft",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: ve.Backspace,
                secondary: [Me.Shift | ve.Backspace],
                mac: {
                  primary: ve.Backspace,
                  secondary: [Me.Shift | ve.Backspace, Me.WinCtrl | ve.KeyH, Me.WinCtrl | ve.Backspace]
                }
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            const [s, o] = $gt.deleteLeft(i.getPrevEditOperationType(), i.cursorConfig, i.model, i.getCursorStates().map(a => a.modelState.selection), i.getCursorAutoClosedCharacters());
            s && n.pushUndoStop(), n.executeCommands(this.id, o), i.setPrevEditOperationType(2);
          }
        }()), e.DeleteRight = Hc(new class extends t {
          constructor() {
            super({
              id: "deleteRight",
              precondition: void 0,
              kbOpts: {
                weight: Vy,
                kbExpr: mn.textInputFocus,
                primary: ve.Delete,
                mac: {
                  primary: ve.Delete,
                  secondary: [Me.WinCtrl | ve.KeyD, Me.WinCtrl | ve.Delete]
                }
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            const [s, o] = $gt.deleteRight(i.getPrevEditOperationType(), i.cursorConfig, i.model, i.getCursorStates().map(a => a.modelState.selection));
            s && n.pushUndoStop(), n.executeCommands(this.id, o), i.setPrevEditOperationType(3);
          }
        }()), e.Undo = new class extends Wki {
          constructor() {
            super(T9e);
          }
          runDOMCommand(n) {
            RWc(n, "undo") || n.ownerDocument.execCommand("undo");
          }
          runEditorCommand(n, i, r) {
            if (!(!i.hasModel() || i.getOption(96) === !0)) return i.getModel().undo();
          }
        }(), e.Redo = new class extends Wki {
          constructor() {
            super(E9e);
          }
          runDOMCommand(n) {
            RWc(n, "redo") || n.ownerDocument.execCommand("redo");
          }
          runEditorCommand(n, i, r) {
            if (!(!i.hasModel() || i.getOption(96) === !0)) return i.getModel().redo();
          }
        }();
      })(SMe || (SMe = {})), Mss = class extends ebn {
        constructor(e, t, n) {
          super({
            id: e,
            precondition: void 0,
            metadata: n
          }), this._handlerId = t;
        }
        runCommand(e, t) {
          const n = e.get(ic).getFocusedCodeEditor();
          n && n.trigger("keyboard", this._handlerId, t);
        }
      }, qgt("type", {
        description: "Type",
        args: [{
          name: "args",
          schema: {
            type: "object",
            required: ["text"],
            properties: {
              text: {
                type: "string"
              }
            }
          }
        }]
      }), qgt("replacePreviousChar"), qgt("compositionType"), qgt("compositionStart"), qgt("compositionEnd"), qgt("paste"), qgt("cut")