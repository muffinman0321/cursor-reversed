var ebn,
  C9e,
  qrs,
  h2,
  Ka,
  zrs,
  bx,
  YC,
  eHc,
  uki,
  due,
  T9e,
  E9e,
  Krs,
  Cc = W({
    "editorExtensions.js"() {
      "use strict";

      I(), ut(), Qt(), kd(), ya(), Gl(), jl(), ni(), wi(), dn(), nt(), ob(), pr(), Ir(), we(), Hr(), Xn(), Jt(), ebn = class {
        constructor(e) {
          this.id = e.id, this.precondition = e.precondition, this._kbOpts = e.kbOpts, this._menuOpts = e.menuOpts, this.metadata = e.metadata;
        }
        register() {
          if (Array.isArray(this._menuOpts) ? this._menuOpts.forEach(this._registerMenuItem, this) : this._menuOpts && this._registerMenuItem(this._menuOpts), this._kbOpts) {
            const e = Array.isArray(this._kbOpts) ? this._kbOpts : [this._kbOpts];
            for (const t of e) {
              let n = t.kbExpr;
              this.precondition && (n ? n = he.and(n, this.precondition) : n = this.precondition);
              const i = {
                id: this.id,
                weight: t.weight,
                args: t.args,
                when: n,
                primary: t.primary,
                secondary: t.secondary,
                win: t.win,
                linux: t.linux,
                mac: t.mac
              };
              $O(rs.registerKeybindingRule(i));
            }
          }
          xi.registerCommand({
            id: this.id,
            handler: (e, t) => this.runCommand(e, t),
            metadata: this.metadata
          });
        }
        _registerMenuItem(e) {
          Fn.appendMenuItem(e.menuId, {
            group: e.group,
            command: {
              id: this.id,
              title: e.title,
              icon: e.icon,
              precondition: this.precondition
            },
            when: e.when,
            order: e.order
          });
        }
      }, C9e = class extends ebn {
        constructor() {
          super(...arguments), this._implementations = [];
        }
        addImplementation(e, t, n, i) {
          return this._implementations.push({
            priority: e,
            name: t,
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
        runCommand(e, t) {
          const n = e.get(Gn),
            i = e.get(Tn);
          n.trace(`Executing Command '${this.id}' which has ${this._implementations.length} bound.`);
          for (const r of this._implementations) {
            if (r.when) {
              const o = i.getContext(mS());
              if (!r.when.evaluate(o)) continue;
            }
            const s = r.implementation(e, t);
            if (s) return n.trace(`Command '${this.id}' was handled by '${r.name}'.`), typeof s == "boolean" ? void 0 : s;
          }
          n.trace(`The Command '${this.id}' was not handled by any implementation.`);
        }
      }, qrs = class extends ebn {
        constructor(e, t) {
          super(t), this.command = e;
        }
        runCommand(e, t) {
          return this.command.runCommand(e, t);
        }
      }, h2 = class N4a extends ebn {
        static bindToContribution(t) {
          return class extends N4a {
            constructor(i) {
              super(i), this._callback = i.handler;
            }
            runEditorCommand(i, r, s) {
              const o = t(r);
              o && this._callback(o, s);
            }
          };
        }
        static runEditorCommand(t, n, i, r) {
          const s = t.get(ic),
            o = s.getFocusedCodeEditor() || s.getActiveCodeEditor();
          if (o) return o.invokeWithinContext(a => {
            if (a.get(Tn).contextMatchesRules(i ?? void 0)) return r(a, o, n);
          });
        }
        runCommand(t, n) {
          return N4a.runEditorCommand(t, n, this.precondition, (i, r, s) => this.runEditorCommand(i, r, s));
        }
      }, Ka = class wKm extends h2 {
        static convertOptions(t) {
          let n;
          Array.isArray(t.menuOpts) ? n = t.menuOpts : t.menuOpts ? n = [t.menuOpts] : n = [];
          function i(r) {
            return r.menuId || (r.menuId = Le.EditorContext), r.title || (r.title = typeof t.label == "string" ? t.label : t.label.value), r.when = he.and(t.precondition, r.when), r;
          }
          return Array.isArray(t.contextMenuOpts) ? n.push(...t.contextMenuOpts.map(i)) : t.contextMenuOpts && n.push(i(t.contextMenuOpts)), t.menuOpts = n, t;
        }
        constructor(t) {
          super(wKm.convertOptions(t)), typeof t.label == "string" ? (this.label = t.label, this.alias = t.alias ?? t.label) : (this.label = t.label.value, this.alias = t.alias ?? t.label.original);
        }
        runEditorCommand(t, n, i) {
          return this.reportTelemetry(t, n), this.run(t, n, i || {});
        }
        reportTelemetry(t, n) {}
      }, zrs = class extends Ka {
        constructor() {
          super(...arguments), this._implementations = [];
        }
        addImplementation(e, t) {
          return this._implementations.push([e, t]), this._implementations.sort((n, i) => i[0] - n[0]), {
            dispose: () => {
              for (let n = 0; n < this._implementations.length; n++) if (this._implementations[n][1] === t) {
                this._implementations.splice(n, 1);
                return;
              }
            }
          };
        }
        run(e, t, n) {
          for (const i of this._implementations) {
            const r = i[1](e, t, n);
            if (r) return typeof r == "boolean" ? void 0 : r;
          }
        }
      }, bx = class extends vt {
        run(e, ...t) {
          const n = e.get(ic),
            i = n.getFocusedCodeEditor() || n.getActiveCodeEditor();
          if (i) return i.invokeWithinContext(r => {
            const s = r.get(Tn),
              o = r.get(Gn);
            if (!s.contextMatchesRules(this.desc.precondition ?? void 0)) {
              o.debug("[EditorAction2] NOT running command because its precondition is FALSE", this.desc.id, this.desc.precondition?.serialize());
              return;
            }
            return this.runEditorCommand(r, i, ...t);
          });
        }
      }, (e => {
        function t(o) {
          return due.INSTANCE.getEditorCommand(o);
        }
        e.getEditorCommand = t;
        function n() {
          return due.INSTANCE.getEditorActions();
        }
        e.getEditorActions = n;
        function i() {
          return due.INSTANCE.getEditorContributions();
        }
        e.getEditorContributions = i;
        function r(o) {
          return due.INSTANCE.getEditorContributions().filter(a => o.indexOf(a.id) >= 0);
        }
        e.getSomeEditorContributions = r;
        function s() {
          return due.INSTANCE.getDiffEditorContributions();
        }
        e.getDiffEditorContributions = s;
      })(YC || (YC = {})), eHc = {
        EditorCommonContributions: "editor.contributions"
      }, uki = class {
        constructor() {
          this.editorContributions = [], this.diffEditorContributions = [], this.editorActions = [], this.editorCommands = Object.create(null);
        }
        registerEditorContribution(t, n, i) {
          this.editorContributions.push({
            id: t,
            ctor: n,
            instantiation: i
          });
        }
        getEditorContributions() {
          return this.editorContributions.slice(0);
        }
        registerDiffEditorContribution(t, n) {
          this.diffEditorContributions.push({
            id: t,
            ctor: n
          });
        }
        getDiffEditorContributions() {
          return this.diffEditorContributions.slice(0);
        }
        registerEditorAction(t) {
          t.register(), this.editorActions.push(t);
        }
        getEditorActions() {
          return this.editorActions;
        }
        registerEditorCommand(t) {
          t.register(), this.editorCommands[t.id] = t;
        }
        getEditorCommand(t) {
          return this.editorCommands[t] || null;
        }
      }, uki.INSTANCE = new uki(), due = uki, yn.add(eHc.EditorCommonContributions, due.INSTANCE), T9e = J_n(new C9e({
        id: "undo",
        precondition: void 0,
        kbOpts: {
          weight: 0,
          primary: Me.CtrlCmd | ve.KeyZ
        },
        menuOpts: [{
          menuId: Le.MenubarEditMenu,
          group: "1_do",
          title: k(190, null),
          order: 1
        }, {
          menuId: Le.CommandPalette,
          group: "",
          title: k(191, null),
          order: 1
        }, {
          menuId: Le.SimpleEditorContext,
          group: "1_do",
          title: k(192, null),
          order: 1
        }]
      })), J_n(new qrs(T9e, {
        id: "default:undo",
        precondition: void 0
      })), E9e = J_n(new C9e({
        id: "redo",
        precondition: void 0,
        kbOpts: {
          weight: 0,
          primary: Me.CtrlCmd | ve.KeyY,
          secondary: [Me.CtrlCmd | Me.Shift | ve.KeyZ],
          mac: {
            primary: Me.CtrlCmd | Me.Shift | ve.KeyZ
          }
        },
        menuOpts: [{
          menuId: Le.MenubarEditMenu,
          group: "1_do",
          title: k(193, null),
          order: 2
        }, {
          menuId: Le.CommandPalette,
          group: "",
          title: k(194, null),
          order: 1
        }, {
          menuId: Le.SimpleEditorContext,
          group: "1_do",
          title: k(195, null),
          order: 2
        }]
      })), J_n(new qrs(E9e, {
        id: "default:redo",
        precondition: void 0
      })), Krs = J_n(new C9e({
        id: "editor.action.selectAll",
        precondition: void 0,
        kbOpts: {
          weight: 0,
          kbExpr: null,
          primary: Me.CtrlCmd | ve.KeyA
        },
        menuOpts: [{
          menuId: Le.MenubarSelectionMenu,
          group: "1_basic",
          title: k(196, null),
          order: 1
        }, {
          menuId: Le.CommandPalette,
          group: "",
          title: k(197, null),
          order: 1
        }, {
          menuId: Le.SimpleEditorContext,
          group: "9_select",
          title: k(198, null),
          order: 1
        }]
      }));
    }
  }),
  _t,
  rr = W({
    "range.js"() {
      "use strict";

      I(), ya(), _t = class cO {
        constructor(t, n, i, r) {
          let s, o, a, c;
          t == null || typeof t == "number" || Number.isNaN(t) ? (s = t, o = n, a = i, c = r) : "startLineNumber" in t && "startColumn" in t ? (s = t.startLineNumber, o = t.startColumn, a = t.endLineNumber, c = t.endColumn) : (s = t.startLineNumber, o = 1, a = t.endLineNumberExclusive, c = 1), s > a || s === a && o > c ? (this.startLineNumber = a, this.startColumn = c, this.endLineNumber = s, this.endColumn = o) : (this.startLineNumber = s, this.startColumn = o, this.endLineNumber = a, this.endColumn = c);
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
          return cO.isEmpty(this);
        }
        static isEmpty(t) {
          return t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn;
        }
        containsPosition(t) {
          return cO.containsPosition(this, t);
        }
        static containsPosition(t, n) {
          return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column < t.startColumn || n.lineNumber === t.endLineNumber && n.column > t.endColumn);
        }
        static strictContainsPosition(t, n) {
          return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column <= t.startColumn || n.lineNumber === t.endLineNumber && n.column >= t.endColumn);
        }
        containsRange(t) {
          return cO.containsRange(this, t);
        }
        static containsRange(t, n) {
          return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn < t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn > t.endColumn);
        }
        strictContainsRange(t) {
          return cO.strictContainsRange(this, t);
        }
        static strictContainsRange(t, n) {
          return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn <= t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn >= t.endColumn);
        }
        plusRange(t) {
          return cO.plusRange(this, t);
        }
        static getRangeAbove(t, n) {
          const i = Math.max(t.startLineNumber - n, 1),
            r = t.startLineNumber;
          return new cO(i, t.startColumn, r, t.startColumn);
        }
        static getRangeOnBelow(t, n, i) {
          const r = t.endLineNumber,
            s = Math.min(t.endLineNumber + n, i);
          return new cO(r, t.endColumn, s, t.endColumn);
        }
        static getExtendedRange(t, n, i) {
          const r = Math.max(t.startLineNumber - n, 0),
            s = Math.min(t.endLineNumber + n, i);
          return new cO(r, t.startColumn, s, t.endColumn);
        }
        static plusRange(t, n) {
          let i, r, s, o;
          return n.startLineNumber < t.startLineNumber ? (i = n.startLineNumber, r = n.startColumn) : n.startLineNumber === t.startLineNumber ? (i = n.startLineNumber, r = Math.min(n.startColumn, t.startColumn)) : (i = t.startLineNumber, r = t.startColumn), n.endLineNumber > t.endLineNumber ? (s = n.endLineNumber, o = n.endColumn) : n.endLineNumber === t.endLineNumber ? (s = n.endLineNumber, o = Math.max(n.endColumn, t.endColumn)) : (s = t.endLineNumber, o = t.endColumn), new cO(i, r, s, o);
        }
        intersectRanges(t) {
          return cO.intersectRanges(this, t);
        }
        static intersectRanges(t, n) {
          let i = t.startLineNumber,
            r = t.startColumn,
            s = t.endLineNumber,
            o = t.endColumn;
          const a = n.startLineNumber,
            c = n.startColumn,
            l = n.endLineNumber,
            u = n.endColumn;
          return i < a ? (i = a, r = c) : i === a && (r = Math.max(r, c)), s > l ? (s = l, o = u) : s === l && (o = Math.min(o, u)), i > s || i === s && r > o ? null : new cO(i, r, s, o);
        }
        static inverseEditRange(t, n) {
          return {
            startLineNumber: t.startLineNumber,
            startColumn: t.startColumn,
            endLineNumber: t.startLineNumber + n.split(`
`).length - 1,
            endColumn: n.lastIndexOf(`
`) === -1 ? t.startColumn + n.length : n.length - n.lastIndexOf(`
`)
          };
        }
        whereIs(t) {
          return t.endLineNumber < this.startLineNumber || t.endLineNumber === this.startLineNumber && t.endColumn <= this.startColumn ? "before" : t.startLineNumber > this.endLineNumber || t.startLineNumber === this.endLineNumber && t.startColumn >= this.endColumn ? "after" : "overlapping";
        }
        static rangeAfterEdit(t, n) {
          const i = cO.lift(t).whereIs(n.range);
          switch (i) {
            case "overlapping":
              throw new Error("Range is overlapping. The range after edit is ambiguous.");
            case "after":
              return t;
            case "before":
              {
                const r = n.text.split(`
`).length - 1 - (n.range.endLineNumber - n.range.startLineNumber);
                if (n.range.endLineNumber < t.startLineNumber) return {
                  startLineNumber: t.startLineNumber + r,
                  startColumn: t.startColumn,
                  endLineNumber: t.endLineNumber + r,
                  endColumn: t.endColumn
                };
                {
                  const s = n.text.lastIndexOf(`
`) === -1 ? n.text.length : n.text.length - n.text.lastIndexOf(`
`) - 1,
                    o = n.range.startLineNumber === n.range.endLineNumber ? n.range.endColumn - n.range.startColumn : n.range.endColumn - 1,
                    a = s - o;
                  return {
                    startLineNumber: t.startLineNumber + r,
                    startColumn: t.startColumn + a,
                    endLineNumber: t.endLineNumber + r,
                    endColumn: t.startLineNumber === t.endLineNumber ? t.endColumn + a : t.endColumn
                  };
                }
              }
            default:
              {
                const r = i;
                return t;
              }
          }
        }
        equalsRange(t) {
          return cO.equalsRange(this, t);
        }
        static equalsRange(t, n) {
          return !t && !n ? !0 : !!t && !!n && t.startLineNumber === n.startLineNumber && t.startColumn === n.startColumn && t.endLineNumber === n.endLineNumber && t.endColumn === n.endColumn;
        }
        getEndPosition() {
          return cO.getEndPosition(this);
        }
        static getEndPosition(t) {
          return new Yn(t.endLineNumber, t.endColumn);
        }
        getStartPosition() {
          return cO.getStartPosition(this);
        }
        static getStartPosition(t) {
          return new Yn(t.startLineNumber, t.startColumn);
        }
        toString() {
          return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
        }
        setEndPosition(t, n) {
          return new cO(this.startLineNumber, this.startColumn, t, n);
        }
        setStartPosition(t, n) {
          return new cO(t, n, this.endLineNumber, this.endColumn);
        }
        collapseToStart() {
          return cO.collapseToStart(this);
        }
        static collapseToStart(t) {
          return new cO(t.startLineNumber, t.startColumn, t.startLineNumber, t.startColumn);
        }
        collapseToEnd() {
          return cO.collapseToEnd(this);
        }
        static collapseToEnd(t) {
          return new cO(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn);
        }
        delta(t) {
          return new cO(this.startLineNumber + t, this.startColumn, this.endLineNumber + t, this.endColumn);
        }
        isSingleLine() {
          return this.startLineNumber === this.endLineNumber;
        }
        static fromPositions(t, n = t) {
          return new cO(t.lineNumber, t.column, n.lineNumber, n.column);
        }
        static lift(t) {
          return t ? new cO(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : null;
        }
        static isIRange(t) {
          return t && typeof t.startLineNumber == "number" && typeof t.startColumn == "number" && typeof t.endLineNumber == "number" && typeof t.endColumn == "number";
        }
        static areIntersectingOrTouching(t, n) {
          return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn);
        }
        static areIntersecting(t, n) {
          return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn <= n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn <= t.startColumn);
        }
        static areOnlyIntersecting(t, n) {
          return !(t.endLineNumber < n.startLineNumber - 1 || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn - 1 || n.endLineNumber < t.startLineNumber - 1 || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn - 1);
        }
        static compareRangesUsingStarts(t, n) {
          if (t && n) {
            const s = t.startLineNumber | 0,
              o = n.startLineNumber | 0;
            if (s === o) {
              const a = t.startColumn | 0,
                c = n.startColumn | 0;
              if (a === c) {
                const l = t.endLineNumber | 0,
                  u = n.endLineNumber | 0;
                if (l === u) {
                  const h = t.endColumn | 0,
                    p = n.endColumn | 0;
                  return h - p;
                }
                return l - u;
              }
              return a - c;
            }
            return s - o;
          }
          return (t ? 1 : 0) - (n ? 1 : 0);
        }
        static compareRangesUsingEnds(t, n) {
          return t.endLineNumber === n.endLineNumber ? t.endColumn === n.endColumn ? t.startLineNumber === n.startLineNumber ? t.startColumn - n.startColumn : t.startLineNumber - n.startLineNumber : t.endColumn - n.endColumn : t.endLineNumber - n.endLineNumber;
        }
        static spansMultipleLines(t) {
          return t.endLineNumber > t.startLineNumber;
        }
        toJSON() {
          return this;
        }
      };
    }
  }),
  Ja,
  vf = W({
    "selection.js"() {
      "use strict";

      I(), ya(), rr(), Ja = class pke extends _t {
        constructor(t, n, i, r) {
          super(t, n, i, r), this.selectionStartLineNumber = t, this.selectionStartColumn = n, this.positionLineNumber = i, this.positionColumn = r;
        }
        toString() {
          return "[" + this.selectionStartLineNumber + "," + this.selectionStartColumn + " -> " + this.positionLineNumber + "," + this.positionColumn + "]";
        }
        equalsSelection(t) {
          return pke.selectionsEqual(this, t);
        }
        static selectionsEqual(t, n) {
          return t.selectionStartLineNumber === n.selectionStartLineNumber && t.selectionStartColumn === n.selectionStartColumn && t.positionLineNumber === n.positionLineNumber && t.positionColumn === n.positionColumn;
        }
        getDirection() {
          return this.selectionStartLineNumber === this.startLineNumber && this.selectionStartColumn === this.startColumn ? 0 : 1;
        }
        setEndPosition(t, n) {
          return this.getDirection() === 0 ? new pke(this.startLineNumber, this.startColumn, t, n) : new pke(t, n, this.startLineNumber, this.startColumn);
        }
        getPosition() {
          return new Yn(this.positionLineNumber, this.positionColumn);
        }
        getSelectionStart() {
          return new Yn(this.selectionStartLineNumber, this.selectionStartColumn);
        }
        setStartPosition(t, n) {
          return this.getDirection() === 0 ? new pke(t, n, this.endLineNumber, this.endColumn) : new pke(this.endLineNumber, this.endColumn, t, n);
        }
        static fromPositions(t, n = t) {
          return new pke(t.lineNumber, t.column, n.lineNumber, n.column);
        }
        static fromRange(t, n) {
          return n === 0 ? new pke(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : new pke(t.endLineNumber, t.endColumn, t.startLineNumber, t.startColumn);
        }
        static liftSelection(t) {
          return new pke(t.selectionStartLineNumber, t.selectionStartColumn, t.positionLineNumber, t.positionColumn);
        }
        static selectionsArrEqual(t, n) {
          if (t && !n || !t && n) return !1;
          if (!t && !n) return !0;
          if (t.length !== n.length) return !1;
          for (let i = 0, r = t.length; i < r; i++) if (!this.selectionsEqual(t[i], n[i])) return !1;
          return !0;
        }
        static isISelection(t) {
          return t && typeof t.selectionStartLineNumber == "number" && typeof t.selectionStartColumn == "number" && typeof t.positionLineNumber == "number" && typeof t.positionColumn == "number";
        }
        static createWithDirection(t, n, i, r, s) {
          return s === 0 ? new pke(t, n, i, r) : new pke(i, r, t, n);
        }
      };
    }
  });
function Ugt(e, t) {
  const n = e.getCount(),
    i = e.findTokenIndexAtOffset(t),
    r = e.getLanguageId(i);
  let s = i;
  for (; s + 1 < n && e.getLanguageId(s + 1) === r;) s++;
  let o = i;
  for (; o > 0 && e.getLanguageId(o - 1) === r;) o--;
  return new tHc(e, r, o, s + 1, e.getStartOffset(o), e.getEndOffset(s));
}
function mMe(e) {
  return (e & 3) !== 0;
}
var tHc,
  tbn = W({
    "supports.js"() {
      "use strict";

      I(), tHc = class {
        constructor(e, t, n, i, r, s) {
          this._scopedLineTokensBrand = void 0, this._actual = e, this.languageId = t, this._firstTokenIndex = n, this._lastTokenIndex = i, this.firstCharOffset = r, this._lastCharOffset = s, this.languageIdCodec = e.languageIdCodec;
        }
        getLineContent() {
          return this._actual.getLineContent().substring(this.firstCharOffset, this._lastCharOffset);
        }
        getLineLength() {
          return this._lastCharOffset - this.firstCharOffset;
        }
        getActualLineContentBefore(e) {
          return this._actual.getLineContent().substring(0, this.firstCharOffset + e);
        }
        getTokenCount() {
          return this._lastTokenIndex - this._firstTokenIndex;
        }
        findTokenIndexAtOffset(e) {
          return this._actual.findTokenIndexAtOffset(e + this.firstCharOffset) - this._firstTokenIndex;
        }
        getStandardTokenType(e) {
          return this._actual.getStandardTokenType(e + this._firstTokenIndex);
        }
        toIViewLineTokens() {
          return this._actual.sliceAndInflate(this.firstCharOffset, this._lastCharOffset, 0);
        }
      };
    }
  }),
  kM,
  tse = W({
    "cursorColumns.js"() {
      "use strict";

      I(), jy(), Ls(), kM = class $ni {
        static _nextVisibleColumn(t, n, i) {
          return t === Cn.Tab ? $ni.nextRenderTabStop(n, i) : VKe(t) || Lts(t) ? n + 2 : n + 1;
        }
        static visibleColumnFromColumn(t, n, i) {
          const r = Math.min(n - 1, t.length),
            s = t.substring(0, r),
            o = new PFt(s);
          let a = 0;
          for (; !o.eol();) {
            const c = Syi(s, r, o.offset);
            o.nextGraphemeLength(), a = this._nextVisibleColumn(c, a, i);
          }
          return a;
        }
        static toStatusbarColumn(t, n, i) {
          const r = t.substring(0, Math.min(n - 1, t.length)),
            s = new Zvn(r);
          let o = 0;
          for (; !s.eol();) s.nextCodePoint() === Cn.Tab ? o = $ni.nextRenderTabStop(o, i) : o = o + 1;
          return o + 1;
        }
        static columnFromVisibleColumn(t, n, i) {
          if (n <= 0) return 1;
          const r = t.length,
            s = new PFt(t);
          let o = 0,
            a = 1;
          for (; !s.eol();) {
            const c = Syi(t, r, s.offset);
            s.nextGraphemeLength();
            const l = this._nextVisibleColumn(c, o, i),
              u = s.offset + 1;
            if (l >= n) {
              const h = n - o;
              return l - n < h ? u : a;
            }
            o = l, a = u;
          }
          return r + 1;
        }
        static nextRenderTabStop(t, n) {
          return t + n - t % n;
        }
        static nextIndentTabStop(t, n) {
          return $ni.nextRenderTabStop(t, n);
        }
        static prevRenderTabStop(t, n) {
          return Math.max(0, t - 1 - (t - 1) % n);
        }
        static prevIndentTabStop(t, n) {
          return $ni.prevRenderTabStop(t, n);
        }
      };
    }
  });
function U7g(e, t, n) {
  let i = 0;
  for (let s = 0; s < e.length; s++) e.charAt(s) === "	" ? i = kM.nextIndentTabStop(i, t) : i++;
  let r = "";
  if (!n) {
    const s = Math.floor(i / t);
    i = i % t;
    for (let o = 0; o < s; o++) r += "	";
  }
  for (let s = 0; s < i; s++) r += " ";
  return r;
}
function Yrs(e, t, n) {
  let i = c$(e);
  return i === -1 && (i = e.length), U7g(e.substring(0, i), t, n) + e.substring(i);
}
var Xrs = W({
    "indentation.js"() {
      "use strict";

      I(), Ls(), tse();
    }
  }),
  nHc,
  dYe,
  dki = W({
    "inputMode.js"() {
      "use strict";

      I(), Ct(), nHc = class {
        constructor() {
          this._inputMode = "insert", this._onDidChangeInputMode = new be(), this.onDidChangeInputMode = this._onDidChangeInputMode.event;
        }
        getInputMode() {
          return this._inputMode;
        }
        setInputMode(e) {
          this._inputMode = e, this._onDidChangeInputMode.fire(this._inputMode);
        }
      }, dYe = new nHc();
    }
  });
function hYe(e) {
  return e === "'" || e === '"' || e === "`";
}