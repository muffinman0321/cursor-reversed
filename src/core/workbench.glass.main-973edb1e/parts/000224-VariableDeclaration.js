var nai,
  cnt,
  rKo,
  Uj,
  xu,
  sKo,
  fP,
  wW,
  aQd,
  WIr,
  s0e,
  $vn,
  Hvn,
  oKo,
  Fd = L({
    "editorExtensions.js"() {
      "use strict";

      E(), Lt(), Sn(), lf(), qc(), Ep(), Pm(), ss(), ds(), Vi(), kt(), NT(), To(), Eo(), Ve(), Oa(), Xi(), qn(), nai = class {
        constructor(t) {
          this.id = t.id, this.precondition = t.precondition, this._kbOpts = t.kbOpts, this._menuOpts = t.menuOpts, this.metadata = t.metadata;
        }
        register() {
          if (Array.isArray(this._menuOpts) ? this._menuOpts.forEach(this._registerMenuItem, this) : this._menuOpts && this._registerMenuItem(this._menuOpts), this._kbOpts) {
            const t = Array.isArray(this._kbOpts) ? this._kbOpts : [this._kbOpts];
            for (const e of t) {
              let n = e.kbExpr;
              this.precondition && (n ? n = ft.and(n, this.precondition) : n = this.precondition);
              const i = {
                id: this.id,
                weight: e.weight,
                args: e.args,
                when: n,
                primary: e.primary,
                secondary: e.secondary,
                win: e.win,
                linux: e.linux,
                mac: e.mac
              };
              nF(Ga.registerKeybindingRule(i));
            }
          }
          us.registerCommand({
            id: this.id,
            handler: (t, e) => this.runCommand(t, e),
            metadata: this.metadata
          });
        }
        _registerMenuItem(t) {
          Gi.appendMenuItem(t.menuId, {
            group: t.group,
            command: {
              id: this.id,
              title: t.title,
              icon: t.icon,
              precondition: this.precondition
            },
            when: t.when,
            order: t.order
          });
        }
      }, cnt = class extends nai {
        constructor() {
          super(...arguments), this._implementations = [];
        }
        addImplementation(t, e, n, i) {
          return this._implementations.push({
            priority: t,
            name: e,
            implementation: n,
            when: i
          }), this._implementations.sort((r, s) => s.priority - r.priority), {
            dispose: () => {
              for (let r = 0; r < this._implementations.length; r++) if (this._implementations[r].implementation === n) {
                this._implementations.splice(r, 1);
                return;
              }
            }
          };
        }
        runCommand(t, e) {
          const n = t.get(Ni),
            i = t.get(Dr);
          n.trace(`Executing Command '${this.id}' which has ${this._implementations.length} bound.`);
          for (const r of this._implementations) {
            if (r.when) {
              const o = i.getContext(Y0());
              if (!r.when.evaluate(o)) continue;
            }
            const s = r.implementation(t, e);
            if (s) return n.trace(`Command '${this.id}' was handled by '${r.name}'.`), typeof s == "boolean" ? void 0 : s;
          }
          n.trace(`The Command '${this.id}' was not handled by any implementation.`);
        }
      }, rKo = class extends nai {
        constructor(t, e) {
          super(e), this.command = t;
        }
        runCommand(t, e) {
          return this.command.runCommand(t, e);
        }
      }, Uj = class Cgu extends nai {
        static bindToContribution(e) {
          return class extends Cgu {
            constructor(i) {
              super(i), this._callback = i.handler;
            }
            runEditorCommand(i, r, s) {
              const o = e(r);
              o && this._callback(o, s);
            }
          };
        }
        static runEditorCommand(e, n, i, r) {
          const s = e.get(Xu),
            o = s.getFocusedCodeEditor() || s.getActiveCodeEditor();
          if (o) return o.invokeWithinContext(a => {
            if (a.get(Dr).contextMatchesRules(i ?? void 0)) return r(a, o, n);
          });
        }
        runCommand(e, n) {
          return Cgu.runEditorCommand(e, n, this.precondition, (i, r, s) => this.runEditorCommand(i, r, s));
        }
      }, xu = class $ly extends Uj {
        static convertOptions(e) {
          let n;
          Array.isArray(e.menuOpts) ? n = e.menuOpts : e.menuOpts ? n = [e.menuOpts] : n = [];
          function i(r) {
            return r.menuId || (r.menuId = Nt.EditorContext), r.title || (r.title = typeof e.label == "string" ? e.label : e.label.value), r.when = ft.and(e.precondition, r.when), r;
          }
          return Array.isArray(e.contextMenuOpts) ? n.push(...e.contextMenuOpts.map(i)) : e.contextMenuOpts && n.push(i(e.contextMenuOpts)), e.menuOpts = n, e;
        }
        constructor(e) {
          super($ly.convertOptions(e)), typeof e.label == "string" ? (this.label = e.label, this.alias = e.alias ?? e.label) : (this.label = e.label.value, this.alias = e.alias ?? e.label.original);
        }
        runEditorCommand(e, n, i) {
          return this.reportTelemetry(e, n), this.run(e, n, i || {});
        }
        reportTelemetry(e, n) {}
      }, sKo = class extends xu {
        constructor() {
          super(...arguments), this._implementations = [];
        }
        addImplementation(t, e) {
          return this._implementations.push([t, e]), this._implementations.sort((n, i) => i[0] - n[0]), {
            dispose: () => {
              for (let n = 0; n < this._implementations.length; n++) if (this._implementations[n][1] === e) {
                this._implementations.splice(n, 1);
                return;
              }
            }
          };
        }
        run(t, e, n) {
          for (const i of this._implementations) {
            const r = i[1](t, e, n);
            if (r) return typeof r == "boolean" ? void 0 : r;
          }
        }
      }, fP = class extends ln {
        run(t, ...e) {
          const n = t.get(Xu),
            i = n.getFocusedCodeEditor() || n.getActiveCodeEditor();
          if (i) return i.invokeWithinContext(r => {
            const s = r.get(Dr),
              o = r.get(Ni);
            if (!s.contextMatchesRules(this.desc.precondition ?? void 0)) {
              o.debug("[EditorAction2] NOT running command because its precondition is FALSE", this.desc.id, this.desc.precondition?.serialize());
              return;
            }
            return this.runEditorCommand(r, i, ...e);
          });
        }
      }, (t => {
        function e(o) {
          return s0e.INSTANCE.getEditorCommand(o);
        }
        t.getEditorCommand = e;
        function n() {
          return s0e.INSTANCE.getEditorActions();
        }
        t.getEditorActions = n;
        function i() {
          return s0e.INSTANCE.getEditorContributions();
        }
        t.getEditorContributions = i;
        function r(o) {
          return s0e.INSTANCE.getEditorContributions().filter(a => o.indexOf(a.id) >= 0);
        }
        t.getSomeEditorContributions = r;
        function s() {
          return s0e.INSTANCE.getDiffEditorContributions();
        }
        t.getDiffEditorContributions = s;
      })(wW || (wW = {})), aQd = {
        EditorCommonContributions: "editor.contributions"
      }, WIr = class {
        constructor() {
          this.editorContributions = [], this.diffEditorContributions = [], this.editorActions = [], this.editorCommands = Object.create(null);
        }
        registerEditorContribution(e, n, i) {
          this.editorContributions.push({
            id: e,
            ctor: n,
            instantiation: i
          });
        }
        getEditorContributions() {
          return this.editorContributions.slice(0);
        }
        registerDiffEditorContribution(e, n) {
          this.diffEditorContributions.push({
            id: e,
            ctor: n
          });
        }
        getDiffEditorContributions() {
          return this.diffEditorContributions.slice(0);
        }
        registerEditorAction(e) {
          e.register(), this.editorActions.push(e);
        }
        getEditorActions() {
          return this.editorActions;
        }
        registerEditorCommand(e) {
          e.register(), this.editorCommands[e.id] = e;
        }
        getEditorCommand(e) {
          return this.editorCommands[e] || null;
        }
      }, WIr.INSTANCE = new WIr(), s0e = WIr, Ui.add(aQd.EditorCommonContributions, s0e.INSTANCE), $vn = tai(new cnt({
        id: "undo",
        precondition: void 0,
        kbOpts: {
          weight: 0,
          primary: dt.CtrlCmd | Xe.KeyZ
        },
        menuOpts: [{
          menuId: Nt.MenubarEditMenu,
          group: "1_do",
          title: D(190, null),
          order: 1
        }, {
          menuId: Nt.CommandPalette,
          group: "",
          title: D(191, null),
          order: 1
        }, {
          menuId: Nt.SimpleEditorContext,
          group: "1_do",
          title: D(192, null),
          order: 1
        }]
      })), tai(new rKo($vn, {
        id: "default:undo",
        precondition: void 0
      })), Hvn = tai(new cnt({
        id: "redo",
        precondition: void 0,
        kbOpts: {
          weight: 0,
          primary: dt.CtrlCmd | Xe.KeyY,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyZ],
          mac: {
            primary: dt.CtrlCmd | dt.Shift | Xe.KeyZ
          }
        },
        menuOpts: [{
          menuId: Nt.MenubarEditMenu,
          group: "1_do",
          title: D(193, null),
          order: 2
        }, {
          menuId: Nt.CommandPalette,
          group: "",
          title: D(194, null),
          order: 1
        }, {
          menuId: Nt.SimpleEditorContext,
          group: "1_do",
          title: D(195, null),
          order: 2
        }]
      })), tai(new rKo(Hvn, {
        id: "default:redo",
        precondition: void 0
      })), oKo = tai(new cnt({
        id: "editor.action.selectAll",
        precondition: void 0,
        kbOpts: {
          weight: 0,
          kbExpr: null,
          primary: dt.CtrlCmd | Xe.KeyA
        },
        menuOpts: [{
          menuId: Nt.MenubarSelectionMenu,
          group: "1_basic",
          title: D(196, null),
          order: 1
        }, {
          menuId: Nt.CommandPalette,
          group: "",
          title: D(197, null),
          order: 1
        }, {
          menuId: Nt.SimpleEditorContext,
          group: "9_select",
          title: D(198, null),
          order: 1
        }]
      }));
    }
  }),
  zt,
  Js = L({
    "range.js"() {
      "use strict";

      E(), qc(), zt = class y9 {
        constructor(e, n, i, r) {
          let s, o, a, l;
          e == null || typeof e == "number" || Number.isNaN(e) ? (s = e, o = n, a = i, l = r) : "startLineNumber" in e && "startColumn" in e ? (s = e.startLineNumber, o = e.startColumn, a = e.endLineNumber, l = e.endColumn) : (s = e.startLineNumber, o = 1, a = e.endLineNumberExclusive, l = 1), s > a || s === a && o > l ? (this.startLineNumber = a, this.startColumn = l, this.endLineNumber = s, this.endColumn = o) : (this.startLineNumber = s, this.startColumn = o, this.endLineNumber = a, this.endColumn = l);
        }
        asIRange() {
          return {
            startLineNumber: this.startLineNumber,
            startColumn: this.startColumn,
            endLineNumber: this.endLineNumber,
            endColumn: this.endColumn
          };
        }
        isEmpty() {
          return y9.isEmpty(this);
        }
        static isEmpty(e) {
          return e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn;
        }
        containsPosition(e) {
          return y9.containsPosition(this, e);
        }
        static containsPosition(e, n) {
          return !(n.lineNumber < e.startLineNumber || n.lineNumber > e.endLineNumber || n.lineNumber === e.startLineNumber && n.column < e.startColumn || n.lineNumber === e.endLineNumber && n.column > e.endColumn);
        }
        static strictContainsPosition(e, n) {
          return !(n.lineNumber < e.startLineNumber || n.lineNumber > e.endLineNumber || n.lineNumber === e.startLineNumber && n.column <= e.startColumn || n.lineNumber === e.endLineNumber && n.column >= e.endColumn);
        }
        containsRange(e) {
          return y9.containsRange(this, e);
        }
        static containsRange(e, n) {
          return !(n.startLineNumber < e.startLineNumber || n.endLineNumber < e.startLineNumber || n.startLineNumber > e.endLineNumber || n.endLineNumber > e.endLineNumber || n.startLineNumber === e.startLineNumber && n.startColumn < e.startColumn || n.endLineNumber === e.endLineNumber && n.endColumn > e.endColumn);
        }
        strictContainsRange(e) {
          return y9.strictContainsRange(this, e);
        }
        static strictContainsRange(e, n) {
          return !(n.startLineNumber < e.startLineNumber || n.endLineNumber < e.startLineNumber || n.startLineNumber > e.endLineNumber || n.endLineNumber > e.endLineNumber || n.startLineNumber === e.startLineNumber && n.startColumn <= e.startColumn || n.endLineNumber === e.endLineNumber && n.endColumn >= e.endColumn);
        }
        plusRange(e) {
          return y9.plusRange(this, e);
        }
        static getRangeAbove(e, n) {
          const i = Math.max(e.startLineNumber - n, 1),
            r = e.startLineNumber;
          return new y9(i, e.startColumn, r, e.startColumn);
        }
        static getRangeOnBelow(e, n, i) {
          const r = e.endLineNumber,
            s = Math.min(e.endLineNumber + n, i);
          return new y9(r, e.endColumn, s, e.endColumn);
        }
        static getExtendedRange(e, n, i) {
          const r = Math.max(e.startLineNumber - n, 0),
            s = Math.min(e.endLineNumber + n, i);
          return new y9(r, e.startColumn, s, e.endColumn);
        }
        static plusRange(e, n) {
          let i, r, s, o;
          return n.startLineNumber < e.startLineNumber ? (i = n.startLineNumber, r = n.startColumn) : n.startLineNumber === e.startLineNumber ? (i = n.startLineNumber, r = Math.min(n.startColumn, e.startColumn)) : (i = e.startLineNumber, r = e.startColumn), n.endLineNumber > e.endLineNumber ? (s = n.endLineNumber, o = n.endColumn) : n.endLineNumber === e.endLineNumber ? (s = n.endLineNumber, o = Math.max(n.endColumn, e.endColumn)) : (s = e.endLineNumber, o = e.endColumn), new y9(i, r, s, o);
        }
        intersectRanges(e) {
          return y9.intersectRanges(this, e);
        }
        static intersectRanges(e, n) {
          let i = e.startLineNumber,
            r = e.startColumn,
            s = e.endLineNumber,
            o = e.endColumn;
          const a = n.startLineNumber,
            l = n.startColumn,
            c = n.endLineNumber,
            u = n.endColumn;
          return i < a ? (i = a, r = l) : i === a && (r = Math.max(r, l)), s > c ? (s = c, o = u) : s === c && (o = Math.min(o, u)), i > s || i === s && r > o ? null : new y9(i, r, s, o);
        }
        static inverseEditRange(e, n) {
          return {
            startLineNumber: e.startLineNumber,
            startColumn: e.startColumn,
            endLineNumber: e.startLineNumber + n.split(`
`).length - 1,
            endColumn: n.lastIndexOf(`
`) === -1 ? e.startColumn + n.length : n.length - n.lastIndexOf(`
`)
          };
        }
        whereIs(e) {
          return e.endLineNumber < this.startLineNumber || e.endLineNumber === this.startLineNumber && e.endColumn <= this.startColumn ? "before" : e.startLineNumber > this.endLineNumber || e.startLineNumber === this.endLineNumber && e.startColumn >= this.endColumn ? "after" : "overlapping";
        }
        static rangeAfterEdit(e, n) {
          const i = y9.lift(e).whereIs(n.range);
          switch (i) {
            case "overlapping":
              throw new Error("Range is overlapping. The range after edit is ambiguous.");
            case "after":
              return e;
            case "before":
              {
                const r = n.text.split(`
`).length - 1 - (n.range.endLineNumber - n.range.startLineNumber);
                if (n.range.endLineNumber < e.startLineNumber) return {
                  startLineNumber: e.startLineNumber + r,
                  startColumn: e.startColumn,
                  endLineNumber: e.endLineNumber + r,
                  endColumn: e.endColumn
                };
                {
                  const s = n.text.lastIndexOf(`
`) === -1 ? n.text.length : n.text.length - n.text.lastIndexOf(`
`) - 1,
                    o = n.range.startLineNumber === n.range.endLineNumber ? n.range.endColumn - n.range.startColumn : n.range.endColumn - 1,
                    a = s - o;
                  return {
                    startLineNumber: e.startLineNumber + r,
                    startColumn: e.startColumn + a,
                    endLineNumber: e.endLineNumber + r,
                    endColumn: e.startLineNumber === e.endLineNumber ? e.endColumn + a : e.endColumn
                  };
                }
              }
            default:
              {
                const r = i;
                return e;
              }
          }
        }
        equalsRange(e) {
          return y9.equalsRange(this, e);
        }
        static equalsRange(e, n) {
          return !e && !n ? !0 : !!e && !!n && e.startLineNumber === n.startLineNumber && e.startColumn === n.startColumn && e.endLineNumber === n.endLineNumber && e.endColumn === n.endColumn;
        }
        getEndPosition() {
          return y9.getEndPosition(this);
        }
        static getEndPosition(e) {
          return new rr(e.endLineNumber, e.endColumn);
        }
        getStartPosition() {
          return y9.getStartPosition(this);
        }
        static getStartPosition(e) {
          return new rr(e.startLineNumber, e.startColumn);
        }
        toString() {
          return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
        }
        setEndPosition(e, n) {
          return new y9(this.startLineNumber, this.startColumn, e, n);
        }
        setStartPosition(e, n) {
          return new y9(e, n, this.endLineNumber, this.endColumn);
        }
        collapseToStart() {
          return y9.collapseToStart(this);
        }
        static collapseToStart(e) {
          return new y9(e.startLineNumber, e.startColumn, e.startLineNumber, e.startColumn);
        }
        collapseToEnd() {
          return y9.collapseToEnd(this);
        }
        static collapseToEnd(e) {
          return new y9(e.endLineNumber, e.endColumn, e.endLineNumber, e.endColumn);
        }
        delta(e) {
          return new y9(this.startLineNumber + e, this.startColumn, this.endLineNumber + e, this.endColumn);
        }
        isSingleLine() {
          return this.startLineNumber === this.endLineNumber;
        }
        static fromPositions(e, n = e) {
          return new y9(e.lineNumber, e.column, n.lineNumber, n.column);
        }
        static lift(e) {
          return e ? new y9(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn) : null;
        }
        static isIRange(e) {
          return e && typeof e.startLineNumber == "number" && typeof e.startColumn == "number" && typeof e.endLineNumber == "number" && typeof e.endColumn == "number";
        }
        static areIntersectingOrTouching(e, n) {
          return !(e.endLineNumber < n.startLineNumber || e.endLineNumber === n.startLineNumber && e.endColumn < n.startColumn || n.endLineNumber < e.startLineNumber || n.endLineNumber === e.startLineNumber && n.endColumn < e.startColumn);
        }
        static areIntersecting(e, n) {
          return !(e.endLineNumber < n.startLineNumber || e.endLineNumber === n.startLineNumber && e.endColumn <= n.startColumn || n.endLineNumber < e.startLineNumber || n.endLineNumber === e.startLineNumber && n.endColumn <= e.startColumn);
        }
        static areOnlyIntersecting(e, n) {
          return !(e.endLineNumber < n.startLineNumber - 1 || e.endLineNumber === n.startLineNumber && e.endColumn < n.startColumn - 1 || n.endLineNumber < e.startLineNumber - 1 || n.endLineNumber === e.startLineNumber && n.endColumn < e.startColumn - 1);
        }
        static compareRangesUsingStarts(e, n) {
          if (e && n) {
            const s = e.startLineNumber | 0,
              o = n.startLineNumber | 0;
            if (s === o) {
              const a = e.startColumn | 0,
                l = n.startColumn | 0;
              if (a === l) {
                const c = e.endLineNumber | 0,
                  u = n.endLineNumber | 0;
                if (c === u) {
                  const d = e.endColumn | 0,
                    h = n.endColumn | 0;
                  return d - h;
                }
                return c - u;
              }
              return a - l;
            }
            return s - o;
          }
          return (e ? 1 : 0) - (n ? 1 : 0);
        }
        static compareRangesUsingEnds(e, n) {
          return e.endLineNumber === n.endLineNumber ? e.endColumn === n.endColumn ? e.startLineNumber === n.startLineNumber ? e.startColumn - n.startColumn : e.startLineNumber - n.startLineNumber : e.endColumn - n.endColumn : e.endLineNumber - n.endLineNumber;
        }
        static spansMultipleLines(e) {
          return e.endLineNumber > e.startLineNumber;
        }
        toJSON() {
          return this;
        }
      };
    }
  }),
  _u,
  wy = L({
    "selection.js"() {
      "use strict";

      E(), qc(), Js(), _u = class wNe extends zt {
        constructor(e, n, i, r) {
          super(e, n, i, r), this.selectionStartLineNumber = e, this.selectionStartColumn = n, this.positionLineNumber = i, this.positionColumn = r;
        }
        toString() {
          return "[" + this.selectionStartLineNumber + "," + this.selectionStartColumn + " -> " + this.positionLineNumber + "," + this.positionColumn + "]";
        }
        equalsSelection(e) {
          return wNe.selectionsEqual(this, e);
        }
        static selectionsEqual(e, n) {
          return e.selectionStartLineNumber === n.selectionStartLineNumber && e.selectionStartColumn === n.selectionStartColumn && e.positionLineNumber === n.positionLineNumber && e.positionColumn === n.positionColumn;
        }
        getDirection() {
          return this.selectionStartLineNumber === this.startLineNumber && this.selectionStartColumn === this.startColumn ? 0 : 1;
        }
        setEndPosition(e, n) {
          return this.getDirection() === 0 ? new wNe(this.startLineNumber, this.startColumn, e, n) : new wNe(e, n, this.startLineNumber, this.startColumn);
        }
        getPosition() {
          return new rr(this.positionLineNumber, this.positionColumn);
        }
        getSelectionStart() {
          return new rr(this.selectionStartLineNumber, this.selectionStartColumn);
        }
        setStartPosition(e, n) {
          return this.getDirection() === 0 ? new wNe(e, n, this.endLineNumber, this.endColumn) : new wNe(this.endLineNumber, this.endColumn, e, n);
        }
        static fromPositions(e, n = e) {
          return new wNe(e.lineNumber, e.column, n.lineNumber, n.column);
        }
        static fromRange(e, n) {
          return n === 0 ? new wNe(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn) : new wNe(e.endLineNumber, e.endColumn, e.startLineNumber, e.startColumn);
        }
        static liftSelection(e) {
          return new wNe(e.selectionStartLineNumber, e.selectionStartColumn, e.positionLineNumber, e.positionColumn);
        }
        static selectionsArrEqual(e, n) {
          if (e && !n || !e && n) return !1;
          if (!e && !n) return !0;
          if (e.length !== n.length) return !1;
          for (let i = 0, r = e.length; i < r; i++) if (!this.selectionsEqual(e[i], n[i])) return !1;
          return !0;
        }
        static isISelection(e) {
          return e && typeof e.selectionStartLineNumber == "number" && typeof e.selectionStartColumn == "number" && typeof e.positionLineNumber == "number" && typeof e.positionColumn == "number";
        }
        static createWithDirection(e, n, i, r, s) {
          return s === 0 ? new wNe(e, n, i, r) : new wNe(i, r, e, n);
        }
      };
    }
  });
function y7t(t, e) {
  const n = t.getCount(),
    i = t.findTokenIndexAtOffset(e),
    r = t.getLanguageId(i);
  let s = i;
  for (; s + 1 < n && t.getLanguageId(s + 1) === r;) s++;
  let o = i;
  for (; o > 0 && t.getLanguageId(o - 1) === r;) o--;
  return new lQd(t, r, o, s + 1, t.getStartOffset(o), t.getEndOffset(s));
}
function tHe(t) {
  return (t & 3) !== 0;
}
var lQd,
  iai = L({
    "supports.js"() {
      "use strict";

      E(), lQd = class {
        constructor(t, e, n, i, r, s) {
          this._scopedLineTokensBrand = void 0, this._actual = t, this.languageId = e, this._firstTokenIndex = n, this._lastTokenIndex = i, this.firstCharOffset = r, this._lastCharOffset = s, this.languageIdCodec = t.languageIdCodec;
        }
        getLineContent() {
          return this._actual.getLineContent().substring(this.firstCharOffset, this._lastCharOffset);
        }
        getLineLength() {
          return this._lastCharOffset - this.firstCharOffset;
        }
        getActualLineContentBefore(t) {
          return this._actual.getLineContent().substring(0, this.firstCharOffset + t);
        }
        getTokenCount() {
          return this._lastTokenIndex - this._firstTokenIndex;
        }
        findTokenIndexAtOffset(t) {
          return this._actual.findTokenIndexAtOffset(t + this.firstCharOffset) - this._firstTokenIndex;
        }
        getStandardTokenType(t) {
          return this._actual.getStandardTokenType(t + this._firstTokenIndex);
        }
        toIViewLineTokens() {
          return this._actual.sliceAndInflate(this.firstCharOffset, this._lastCharOffset, 0);
        }
      };
    }
  }),
  KN,
  Mve = L({
    "cursorColumns.js"() {
      "use strict";

      E(), T0(), Da(), KN = class pir {
        static _nextVisibleColumn(e, n, i) {
          return e === li.Tab ? pir.nextRenderTabStop(n, i) : Z_t(e) || EMo(e) ? n + 2 : n + 1;
        }
        static visibleColumnFromColumn(e, n, i) {
          const r = Math.min(n - 1, e.length),
            s = e.substring(0, r),
            o = new Cei(s);
          let a = 0;
          for (; !o.eol();) {
            const l = oyr(s, r, o.offset);
            o.nextGraphemeLength(), a = this._nextVisibleColumn(l, a, i);
          }
          return a;
        }
        static toStatusbarColumn(e, n, i) {
          const r = e.substring(0, Math.min(n - 1, e.length)),
            s = new wei(r);
          let o = 0;
          for (; !s.eol();) s.nextCodePoint() === li.Tab ? o = pir.nextRenderTabStop(o, i) : o = o + 1;
          return o + 1;
        }
        static columnFromVisibleColumn(e, n, i) {
          if (n <= 0) return 1;
          const r = e.length,
            s = new Cei(e);
          let o = 0,
            a = 1;
          for (; !s.eol();) {
            const l = oyr(e, r, s.offset);
            s.nextGraphemeLength();
            const c = this._nextVisibleColumn(l, o, i),
              u = s.offset + 1;
            if (c >= n) {
              const d = n - o;
              return c - n < d ? u : a;
            }
            o = c, a = u;
          }
          return r + 1;
        }
        static nextRenderTabStop(e, n) {
          return e + n - e % n;
        }
        static nextIndentTabStop(e, n) {
          return pir.nextRenderTabStop(e, n);
        }
        static prevRenderTabStop(e, n) {
          return Math.max(0, e - 1 - (e - 1) % n);
        }
        static prevIndentTabStop(e, n) {
          return pir.prevRenderTabStop(e, n);
        }
      };
    }
  });
function lc1(t, e, n) {
  let i = 0;
  for (let s = 0; s < t.length; s++) t.charAt(s) === "	" ? i = KN.nextIndentTabStop(i, e) : i++;
  let r = "";
  if (!n) {
    const s = Math.floor(i / e);
    i = i % e;
    for (let o = 0; o < s; o++) r += "	";
  }
  for (let s = 0; s < i; s++) r += " ";
  return r;
}
function aKo(t, e, n) {
  let i = vY(t);
  return i === -1 && (i = t.length), lc1(t.substring(0, i), e, n) + t.substring(i);
}
var lKo = L({
    "indentation.js"() {
      "use strict";

      E(), Da(), Mve();
    }
  }),
  cQd,
  Uyt,
  GIr = L({
    "inputMode.js"() {
      "use strict";

      E(), qt(), cQd = class {
        constructor() {
          this._inputMode = "insert", this._onDidChangeInputMode = new Ze(), this.onDidChangeInputMode = this._onDidChangeInputMode.event;
        }
        getInputMode() {
          return this._inputMode;
        }
        setInputMode(t) {
          this._inputMode = t, this._onDidChangeInputMode.fire(this._inputMode);
        }
      }, Uyt = new cQd();
    }
  });
function jyt(t) {
  return t === "'" || t === '"' || t === "`";
}