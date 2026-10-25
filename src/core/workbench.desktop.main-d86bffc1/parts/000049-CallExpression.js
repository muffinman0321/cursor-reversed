I(), ut(), e_(), Hr(), Ir(), gS(), Cc(), kd(), $7g(), nse(), vki(), nss(), Hki(), ya(), rr(), wd(), dn(), ob(), Jt(), kbn(), $ki(), Rss(), Vy = 0, dR = class extends h2 {
        runEditorCommand(e, t, n) {
          const i = t._getViewModel();
          i && this.runCoreEditorCommand(i, n || {});
        }
      }, (e => {
        const t = function (s) {
          if (!up(s)) return !1;
          const o = s;
          return !(!ns(o.to) || !dm(o.by) && !ns(o.by) || !dm(o.value) && !R0(o.value) || !dm(o.revealCursor) && !kI(o.revealCursor));
        };
        e.metadata = {
          description: "Scroll editor in the given direction",
          args: [{
            name: "Editor scroll argument object",
            description: "Property-value pairs that can be passed through this argument:\n					* 'to': A mandatory direction value.\n						```\n						'up', 'down'\n						```\n					* 'by': Unit to move. Default is computed based on 'to' value.\n						```\n						'line', 'wrappedLine', 'page', 'halfPage', 'editor'\n						```\n					* 'value': Number of units to move. Default is '1'.\n					* 'revealCursor': If 'true' reveals the cursor if it is outside view port.\n				",
            constraint: t,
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
        }, e.RawDirection = {
          Up: "up",
          Right: "right",
          Down: "down",
          Left: "left"
        }, e.RawUnit = {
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
            case e.RawDirection.Up:
              o = 1;
              break;
            case e.RawDirection.Right:
              o = 2;
              break;
            case e.RawDirection.Down:
              o = 3;
              break;
            case e.RawDirection.Left:
              o = 4;
              break;
            default:
              return null;
          }
          let a;
          switch (s.by) {
            case e.RawUnit.Line:
              a = 1;
              break;
            case e.RawUnit.WrappedLine:
              a = 2;
              break;
            case e.RawUnit.Page:
              a = 3;
              break;
            case e.RawUnit.HalfPage:
              a = 4;
              break;
            case e.RawUnit.Editor:
              a = 5;
              break;
            case e.RawUnit.Column:
              a = 6;
              break;
            default:
              a = 2;
          }
          const c = Math.floor(s.value || 1),
            l = !!s.revealCursor;
          return {
            direction: o,
            unit: a,
            value: c,
            revealCursor: l,
            select: !!s.select
          };
        }
        e.parse = n;
        let i;
        (s => {
          s[s.Up = 1] = "Up", s[s.Right = 2] = "Right", s[s.Down = 3] = "Down", s[s.Left = 4] = "Left";
        })(i = e.Direction || (e.Direction = {}));
        let r;
        (s => {
          s[s.Line = 1] = "Line", s[s.WrappedLine = 2] = "WrappedLine", s[s.Page = 3] = "Page", s[s.HalfPage = 4] = "HalfPage", s[s.Editor = 5] = "Editor", s[s.Column = 6] = "Column";
        })(r = e.Unit || (e.Unit = {}));
      })(xU || (xU = {})), (e => {
        const t = function (n) {
          if (!up(n)) return !1;
          const i = n;
          return !(!R0(i.lineNumber) && !ns(i.lineNumber) || !dm(i.at) && !ns(i.at));
        };
        e.metadata = {
          description: "Reveal the given line at the given logical position",
          args: [{
            name: "Reveal line argument object",
            description: "Property-value pairs that can be passed through this argument:\n					* 'lineNumber': A mandatory line number value.\n					* 'at': Logical position at which line has to be revealed.\n						```\n						'top', 'center', 'bottom'\n						```\n				",
            constraint: t,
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
        }, e.RawAtArgument = {
          Top: "top",
          Center: "center",
          Bottom: "bottom"
        };
      })(q3t || (q3t = {})), Wki = class {
        constructor(e) {
          e.addImplementation(1e4, "code-editor", (t, n) => {
            const i = t.get(ic).getFocusedCodeEditor();
            return i && i.hasTextFocus() ? this._runEditorCommand(t, i, n) : !1;
          }), e.addImplementation(1e3, "generic-dom-input-textarea", (t, n) => {
            const i = mS(),
              r = t.get(G3t).treatsContentEditableAsNativeTextInput;
            if (i && I7g({
              element: i,
              includeContentEditable: r
            })) return this.runDOMCommand(i), !0;
            const s = i?.ownerDocument,
              o = s ? EWc(s) : void 0;
            return o ? (this.runDOMCommand(o), !0) : !1;
          }), e.addImplementation(0, "generic-dom", (t, n) => {
            const i = t.get(ic).getActiveCodeEditor();
            return i ? (i.focus(), this._runEditorCommand(t, i, n)) : !1;
          });
        }
        _runEditorCommand(e, t, n) {
          const i = this.runEditorCommand(e, t, n);
          return i || !0;
        }
      }