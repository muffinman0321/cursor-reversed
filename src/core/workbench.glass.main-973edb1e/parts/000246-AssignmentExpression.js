CZd = ft.and(ui.textInputFocus, ui.columnSelection), Xvn(nB.CursorColumnSelectLeft.id, dt.Shift | Xe.LeftArrow), Xvn(nB.CursorColumnSelectRight.id, dt.Shift | Xe.RightArrow), Xvn(nB.CursorColumnSelectUp.id, dt.Shift | Xe.UpArrow), Xvn(nB.CursorColumnSelectPageUp.id, dt.Shift | Xe.PageUp), Xvn(nB.CursorColumnSelectDown.id, dt.Shift | Xe.DownArrow), Xvn(nB.CursorColumnSelectPageDown.id, dt.Shift | Xe.PageDown), (t => {
        class e extends Uj {
          runEditorCommand(i, r, s) {
            const o = r._getViewModel();
            o && this.runCoreEditingCommand(r, o, s || {});
          }
        }
        t.CoreEditingCommand = e, t.LineBreakInsert = Zc(new class extends e {
          constructor() {
            super({
              id: "lineBreakInsert",
              precondition: ui.writable,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: 0,
                mac: {
                  primary: dt.WinCtrl | Xe.KeyO
                }
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            n.pushUndoStop(), n.executeCommands(this.id, kai.lineBreakInsert(i.cursorConfig, i.model, i.getCursorStates().map(s => s.modelState.selection)));
          }
        }()), t.Outdent = Zc(new class extends e {
          constructor() {
            super({
              id: "outdent",
              precondition: ui.writable,
              kbOpts: {
                weight: E0,
                kbExpr: ft.and(ui.editorTextFocus, ui.tabDoesNotMoveFocus),
                primary: dt.Shift | Xe.Tab
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            n.pushUndoStop(), n.executeCommands(this.id, sHe.outdent(i.cursorConfig, i.model, i.getCursorStates().map(s => s.modelState.selection))), n.pushUndoStop();
          }
        }()), t.Tab = Zc(new class extends e {
          constructor() {
            super({
              id: "tab",
              precondition: ui.writable,
              kbOpts: {
                weight: E0,
                kbExpr: ft.and(ui.editorTextFocus, ui.tabDoesNotMoveFocus),
                primary: Xe.Tab
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            n.pushUndoStop(), n.executeCommands(this.id, sHe.tab(i.cursorConfig, i.model, i.getCursorStates().map(s => s.modelState.selection))), n.pushUndoStop();
          }
        }()), t.DeleteLeft = Zc(new class extends e {
          constructor() {
            super({
              id: "deleteLeft",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: Xe.Backspace,
                secondary: [dt.Shift | Xe.Backspace],
                mac: {
                  primary: Xe.Backspace,
                  secondary: [dt.Shift | Xe.Backspace, dt.WinCtrl | Xe.KeyH, dt.WinCtrl | Xe.Backspace]
                }
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            const [s, o] = oai.deleteLeft(i.getPrevEditOperationType(), i.cursorConfig, i.model, i.getCursorStates().map(a => a.modelState.selection), i.getCursorAutoClosedCharacters());
            s && n.pushUndoStop(), n.executeCommands(this.id, o), i.setPrevEditOperationType(2);
          }
        }()), t.DeleteRight = Zc(new class extends e {
          constructor() {
            super({
              id: "deleteRight",
              precondition: void 0,
              kbOpts: {
                weight: E0,
                kbExpr: ui.textInputFocus,
                primary: Xe.Delete,
                mac: {
                  primary: Xe.Delete,
                  secondary: [dt.WinCtrl | Xe.KeyD, dt.WinCtrl | Xe.Delete]
                }
              }
            });
          }
          runCoreEditingCommand(n, i, r) {
            const [s, o] = oai.deleteRight(i.getPrevEditOperationType(), i.cursorConfig, i.model, i.getCursorStates().map(a => a.modelState.selection));
            s && n.pushUndoStop(), n.executeCommands(this.id, o), i.setPrevEditOperationType(3);
          }
        }()), t.Undo = new class extends wxr {
          constructor() {
            super($vn);
          }
          runDOMCommand(n) {
            kZd(n, "undo") || n.ownerDocument.execCommand("undo");
          }
          runEditorCommand(n, i, r) {
            if (!(!i.hasModel() || i.getOption(96) === !0)) return i.getModel().undo();
          }
        }(), t.Redo = new class extends wxr {
          constructor() {
            super(Hvn);
          }
          runDOMCommand(n) {
            kZd(n, "redo") || n.ownerDocument.execCommand("redo");
          }
          runEditorCommand(n, i, r) {
            if (!(!i.hasModel() || i.getOption(96) === !0)) return i.getModel().redo();
          }
        }();
      })(Gyt || (Gyt = {})), DKo = class extends nai {
        constructor(t, e, n) {
          super({
            id: t,
            precondition: void 0,
            metadata: n
          }), this._handlerId = e;
        }
        runCommand(t, e) {
          const n = t.get(Xu).getFocusedCodeEditor();
          n && n.trigger("keyboard", this._handlerId, e);
        }
      }, R7t("type", {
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
      }), R7t("replacePreviousChar"), R7t("compositionType"), R7t("compositionStart"), R7t("compositionEnd"), R7t("paste"), R7t("cut")