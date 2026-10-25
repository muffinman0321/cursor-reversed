E(), Lt(), R_(), Oa(), Eo(), gD(), Fd(), lf(), cc1(), o0e(), uKo(), fKo(), yxr(), qc(), Js(), hf(), Vi(), NT(), qn(), A7t(), bxr(), Cai(), E0 = 0, H3 = class extends Uj {
        runEditorCommand(t, e, n) {
          const i = e._getViewModel();
          i && this.runCoreEditorCommand(i, n || {});
        }
      }, (t => {
        const e = function (s) {
          if (!Sg(s)) return !1;
          const o = s;
          return !(!Zo(o.to) || !Dv(o.by) && !Zo(o.by) || !Dv(o.value) && !ZR(o.value) || !Dv(o.revealCursor) && !lP(o.revealCursor));
        };
        t.metadata = {
          description: "Scroll editor in the given direction",
          args: [{
            name: "Editor scroll argument object",
            description: "Property-value pairs that can be passed through this argument:\n					* 'to': A mandatory direction value.\n						```\n						'up', 'down'\n						```\n					* 'by': Unit to move. Default is computed based on 'to' value.\n						```\n						'line', 'wrappedLine', 'page', 'halfPage', 'editor'\n						```\n					* 'value': Number of units to move. Default is '1'.\n					* 'revealCursor': If 'true' reveals the cursor if it is outside view port.\n				",
            constraint: e,
            schema: {
              type: "object",
              required: ["to"],
              properties: {
                to: {
                  type: "string",
                  enum: ["up", "down"]
                },
                by: {
                  type: "string",
                  enum: ["line", "wrappedLine", "page", "halfPage", "editor"]
                },
                value: {
                  type: "number",
                  default: 1
                },
                revealCursor: {
                  type: "boolean"
                }
              }
            }
          }]
        }, t.RawDirection = {
          Up: "up",
          Right: "right",
          Down: "down",
          Left: "left"
        }, t.RawUnit = {
          Line: "line",
          WrappedLine: "wrappedLine",
          Page: "page",
          HalfPage: "halfPage",
          Editor: "editor",
          Column: "column"
        };
        function n(s) {
          let o;
          switch (s.to) {
            case t.RawDirection.Up:
              o = 1;
              break;
            case t.RawDirection.Right:
              o = 2;
              break;
            case t.RawDirection.Down:
              o = 3;
              break;
            case t.RawDirection.Left:
              o = 4;
              break;
            default:
              return null;
          }
          let a;
          switch (s.by) {
            case t.RawUnit.Line:
              a = 1;
              break;
            case t.RawUnit.WrappedLine:
              a = 2;
              break;
            case t.RawUnit.Page:
              a = 3;
              break;
            case t.RawUnit.HalfPage:
              a = 4;
              break;
            case t.RawUnit.Editor:
              a = 5;
              break;
            case t.RawUnit.Column:
              a = 6;
              break;
            default:
              a = 2;
          }
          const l = Math.floor(s.value || 1),
            c = !!s.revealCursor;
          return {
            direction: o,
            unit: a,
            value: l,
            revealCursor: c,
            select: !!s.select
          };
        }
        t.parse = n;
        let i;
        (s => {
          s[s.Up = 1] = "Up", s[s.Right = 2] = "Right", s[s.Down = 3] = "Down", s[s.Left = 4] = "Left";
        })(i = t.Direction || (t.Direction = {}));
        let r;
        (s => {
          s[s.Line = 1] = "Line", s[s.WrappedLine = 2] = "WrappedLine", s[s.Page = 3] = "Page", s[s.HalfPage = 4] = "HalfPage", s[s.Editor = 5] = "Editor", s[s.Column = 6] = "Column";
        })(r = t.Unit || (t.Unit = {}));
      })(kz || (kz = {})), (t => {
        const e = function (n) {
          if (!Sg(n)) return !1;
          const i = n;
          return !(!ZR(i.lineNumber) && !Zo(i.lineNumber) || !Dv(i.at) && !Zo(i.at));
        };
        t.metadata = {
          description: "Reveal the given line at the given logical position",
          args: [{
            name: "Reveal line argument object",
            description: "Property-value pairs that can be passed through this argument:\n					* 'lineNumber': A mandatory line number value.\n					* 'at': Logical position at which line has to be revealed.\n						```\n						'top', 'center', 'bottom'\n						```\n				",
            constraint: e,
            schema: {
              type: "object",
              required: ["lineNumber"],
              properties: {
                lineNumber: {
                  type: ["number", "string"]
                },
                at: {
                  type: "string",
                  enum: ["top", "center", "bottom"]
                }
              }
            }
          }]
        }, t.RawAtArgument = {
          Top: "top",
          Center: "center",
          Bottom: "bottom"
        };
      })(Qvn || (Qvn = {})), wxr = class {
        constructor(t) {
          t.addImplementation(1e4, "code-editor", (e, n) => {
            const i = e.get(Xu).getFocusedCodeEditor();
            return i && i.hasTextFocus() ? this._runEditorCommand(e, i, n) : !1;
          }), t.addImplementation(1e3, "generic-dom-input-textarea", (e, n) => {
            const i = Y0(),
              r = e.get(x7t).treatsContentEditableAsNativeTextInput;
            if (i && MIr({
              element: i,
              includeContentEditable: r
            })) return this.runDOMCommand(i), !0;
            const s = i?.ownerDocument,
              o = s ? bZd(s) : void 0;
            return o ? (this.runDOMCommand(o), !0) : !1;
          }), t.addImplementation(0, "generic-dom", (e, n) => {
            const i = e.get(Xu).getActiveCodeEditor();
            return i ? (i.focus(), this._runEditorCommand(e, i, n)) : !1;
          });
        }
        _runEditorCommand(t, e, n) {
          const i = this.runEditorCommand(t, e, n);
          return i || !0;
        }
      }