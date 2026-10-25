var GPp = class extends Ka {
    constructor(e, t) {
      super(t), this.down = e;
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getSelections().map((s, o) => ({
        selection: s,
        index: o,
        ignore: !1
      }));
      n.sort((s, o) => _t.compareRangesUsingStarts(s.selection, o.selection));
      let i = n[0];
      for (let s = 1; s < n.length; s++) {
        const o = n[s];
        i.selection.endLineNumber === o.selection.startLineNumber && (i.index < o.index ? o.ignore = !0 : (i.ignore = !0, i = o));
      }
      const r = [];
      for (const s of n) r.push(new $Pp(s.selection, this.down, s.ignore));
      t.pushUndoStop(), t.executeCommands(this.id, r), t.pushUndoStop();
    }
  },
  SAb = class extends GPp {
    constructor() {
      super(!1, {
        id: "editor.action.copyLinesUpAction",
        label: De(1392, "Copy Line Up"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Alt | Me.Shift | ve.UpArrow,
          linux: {
            primary: Me.CtrlCmd | Me.Alt | Me.Shift | ve.UpArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "2_line",
          title: k(1387, null),
          order: 1
        }
      });
    }
  },
  kAb = class extends GPp {
    constructor() {
      super(!0, {
        id: "editor.action.copyLinesDownAction",
        label: De(1393, "Copy Line Down"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Alt | Me.Shift | ve.DownArrow,
          linux: {
            primary: Me.CtrlCmd | Me.Alt | Me.Shift | ve.DownArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "2_line",
          title: k(1388, null),
          order: 2
        }
      });
    }
  },
  wAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.duplicateSelection",
        label: De(1394, "Duplicate Selection"),
        precondition: mn.writable,
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "2_line",
          title: k(1389, null),
          order: 5
        }
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      const i = [],
        r = t.getSelections(),
        s = t.getModel();
      for (const o of r) if (o.isEmpty()) i.push(new $Pp(o, !0));else {
        const a = new Ja(o.endLineNumber, o.endColumn, o.endLineNumber, o.endColumn);
        i.push(new lHc(a, s.getValueInRange(o)));
      }
      t.pushUndoStop(), t.executeCommands(this.id, i), t.pushUndoStop();
    }
  },
  jPp = class extends Ka {
    constructor(e, t) {
      super(t), this.down = e;
    }
    run(e, t) {
      const n = e.get(bC),
        i = [],
        r = t.getSelections() || [],
        s = t.getOption(12);
      for (const o of r) i.push(new Gzo(o, this.down, s, n));
      t.pushUndoStop(), t.executeCommands(this.id, i), t.pushUndoStop();
    }
  },
  CAb = class extends jPp {
    constructor() {
      super(!1, {
        id: "editor.action.moveLinesUpAction",
        label: De(1395, "Move Line Up"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Alt | ve.UpArrow,
          linux: {
            primary: Me.Alt | ve.UpArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "2_line",
          title: k(1390, null),
          order: 3
        }
      });
    }
  },
  TAb = class extends jPp {
    constructor() {
      super(!0, {
        id: "editor.action.moveLinesDownAction",
        label: De(1396, "Move Line Down"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Alt | ve.DownArrow,
          linux: {
            primary: Me.Alt | ve.DownArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "2_line",
          title: k(1391, null),
          order: 4
        }
      });
    }
  },
  VPp = class extends Ka {
    constructor(e, t) {
      super(t), this.descending = e;
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getModel();
      let i = t.getSelections();
      i.length === 1 && i[0].isEmpty() && (i = [new Ja(1, 1, n.getLineCount(), n.getLineMaxColumn(n.getLineCount()))]);
      for (const s of i) if (!jzo.canRun(t.getModel(), s, this.descending)) return;
      const r = [];
      for (let s = 0, o = i.length; s < o; s++) r[s] = new jzo(i[s], this.descending);
      t.pushUndoStop(), t.executeCommands(this.id, r), t.pushUndoStop();
    }
  },
  EAb = class extends VPp {
    constructor() {
      super(!1, {
        id: "editor.action.sortLinesAscending",
        label: De(1397, "Sort Lines Ascending"),
        precondition: mn.writable
      });
    }
  },
  IAb = class extends VPp {
    constructor() {
      super(!0, {
        id: "editor.action.sortLinesDescending",
        label: De(1398, "Sort Lines Descending"),
        precondition: mn.writable
      });
    }
  },
  xAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.removeDuplicateLines",
        label: De(1399, "Delete Duplicate Lines"),
        precondition: mn.writable
      });
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getModel();
      if (n.getLineCount() === 1 && n.getLineMaxColumn(1) === 1) return;
      const i = [],
        r = [];
      let s = 0,
        o = !0,
        a = t.getSelections();
      a.length === 1 && a[0].isEmpty() && (a = [new Ja(1, 1, n.getLineCount(), n.getLineMaxColumn(n.getLineCount()))], o = !1);
      for (const c of a) {
        const l = new Set(),
          u = [];
        for (let f = c.startLineNumber; f <= c.endLineNumber; f++) {
          const v = n.getLineContent(f);
          l.has(v) || (u.push(v), l.add(v));
        }
        const h = new Ja(c.startLineNumber, 1, c.endLineNumber, n.getLineMaxColumn(c.endLineNumber)),
          p = c.startLineNumber - s,
          g = new Ja(p, 1, p + u.length - 1, u[u.length - 1].length);
        i.push(Iv.replace(h, u.join(`
`))), r.push(g), s += c.endLineNumber - c.startLineNumber + 1 - u.length;
      }
      t.pushUndoStop(), t.executeEdits(this.id, i, o ? r : void 0), t.pushUndoStop();
    }
  },
  qPp = class hQm extends Ka {
    constructor() {
      super({
        id: hQm.ID,
        label: De(1400, "Trim Trailing Whitespace"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyX),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyX)
          },
          weight: 100
        }
      });
    }
    run(t, n, i) {
      let r = [];
      i.reason === "auto-save" && (r = (n.getSelections() || []).map(u => new Yn(u.positionLineNumber, u.positionColumn)));
      const s = n.getSelection();
      if (s === null) return;
      const o = t.get(qt),
        a = n.getModel(),
        c = o.getValue("files.trimTrailingWhitespaceInRegexAndStrings", {
          overrideIdentifier: a?.getLanguageId(),
          resource: a?.uri
        }),
        l = new bAb(s, r, c);
      n.pushUndoStop(), n.executeCommands(this.id, [l]), n.pushUndoStop();
    }
  };
qPp.ID = "editor.action.trimTrailingWhitespace";
var zPp = qPp,
  AAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.deleteLines",
        label: De(1401, "Delete Line"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyK,
          weight: 100
        }
      });
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = this._getLinesToRemove(t),
        i = t.getModel();
      if (i.getLineCount() === 1 && i.getLineMaxColumn(1) === 1) return;
      let r = 0;
      const s = [],
        o = [];
      for (let a = 0, c = n.length; a < c; a++) {
        const l = n[a];
        let u = l.startLineNumber,
          h = l.endLineNumber,
          p = 1,
          g = i.getLineMaxColumn(h);
        h < i.getLineCount() ? (h += 1, g = 1) : u > 1 && (u -= 1, p = i.getLineMaxColumn(u)), s.push(Iv.replace(new Ja(u, p, h, g), "")), o.push(new Ja(u - r, l.positionColumn, u - r, l.positionColumn)), r += l.endLineNumber - l.startLineNumber + 1;
      }
      t.pushUndoStop(), t.executeEdits(this.id, s, o), t.pushUndoStop();
    }
    _getLinesToRemove(e) {
      const t = e.getSelections().map(r => {
        let s = r.endLineNumber;
        return r.startLineNumber < r.endLineNumber && r.endColumn === 1 && (s -= 1), {
          startLineNumber: r.startLineNumber,
          selectionStartColumn: r.selectionStartColumn,
          endLineNumber: s,
          positionColumn: r.positionColumn
        };
      });
      t.sort((r, s) => r.startLineNumber === s.startLineNumber ? r.endLineNumber - s.endLineNumber : r.startLineNumber - s.startLineNumber);
      const n = [];
      let i = t[0];
      for (let r = 1; r < t.length; r++) i.endLineNumber + 1 >= t[r].startLineNumber ? i.endLineNumber = t[r].endLineNumber : (n.push(i), i = t[r]);
      return n.push(i), n;
    }
  },
  RAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.indentLines",
        label: De(1402, "Indent Line"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | ve.BracketRight,
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = t._getViewModel();
      n && (t.pushUndoStop(), t.executeCommands(this.id, yMe.indent(n.cursorConfig, t.getModel(), t.getSelections())), t.pushUndoStop());
    }
  },
  MAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.outdentLines",
        label: De(1403, "Outdent Line"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | ve.BracketLeft,
          weight: 100
        }
      });
    }
    run(e, t) {
      SMe.Outdent.runEditorCommand(e, t, null);
    }
  },
  DAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.insertLineBefore",
        label: De(1404, "Insert Line Above"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.Enter,
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = t._getViewModel();
      n && (t.pushUndoStop(), t.executeCommands(this.id, Sbn.lineInsertBefore(n.cursorConfig, t.getModel(), t.getSelections())));
    }
  },
  PAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.insertLineAfter",
        label: De(1405, "Insert Line Below"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | ve.Enter,
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = t._getViewModel();
      n && (t.pushUndoStop(), t.executeCommands(this.id, Sbn.lineInsertAfter(n.cursorConfig, t.getModel(), t.getSelections())));
    }
  },
  KPp = class extends Ka {
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getSelection(),
        i = this._getRangesToDelete(t),
        r = [];
      for (let a = 0, c = i.length - 1; a < c; a++) {
        const l = i[a],
          u = i[a + 1];
        _t.intersectRanges(l, u) === null ? r.push(l) : i[a + 1] = _t.plusRange(l, u);
      }
      r.push(i[i.length - 1]);
      const s = this._getEndCursorState(n, r),
        o = r.map(a => Iv.replace(a, ""));
      t.pushUndoStop(), t.executeEdits(this.id, o, s), t.pushUndoStop();
    }
  },
  LAb = class extends KPp {
    constructor() {
      super({
        id: "deleteAllLeft",
        label: De(1406, "Delete All Left"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.CtrlCmd | ve.Backspace
          },
          weight: 100
        }
      });
    }
    _getEndCursorState(e, t) {
      let n = null;
      const i = [];
      let r = 0;
      return t.forEach(s => {
        let o;
        if (s.endColumn === 1 && r > 0) {
          const a = s.startLineNumber - r;
          o = new Ja(a, s.startColumn, a, s.startColumn);
        } else o = new Ja(s.startLineNumber, s.startColumn, s.startLineNumber, s.startColumn);
        r += s.endLineNumber - s.startLineNumber, s.intersectRanges(e) ? n = o : i.push(o);
      }), n && i.unshift(n), i;
    }
    _getRangesToDelete(e) {
      const t = e.getSelections();
      if (t === null) return [];
      let n = t;
      const i = e.getModel();
      return i === null ? [] : (n.sort(_t.compareRangesUsingStarts), n = n.map(r => {
        if (r.isEmpty()) {
          if (r.startColumn === 1) {
            const s = Math.max(1, r.startLineNumber - 1),
              o = r.startLineNumber === 1 ? 1 : i.getLineLength(s) + 1;
            return new _t(s, o, r.startLineNumber, 1);
          } else return new _t(r.startLineNumber, 1, r.startLineNumber, r.startColumn);
        } else return new _t(r.startLineNumber, 1, r.endLineNumber, r.endColumn);
      }), n);
    }
  },
  NAb = class extends KPp {
    constructor() {
      super({
        id: "deleteAllRight",
        label: De(1407, "Delete All Right"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.CtrlCmd | ve.Delete,
            secondary: [Me.WinCtrl | ve.KeyK]
          },
          weight: 100
        }
      });
    }
    _getEndCursorState(e, t) {
      let n = null;
      const i = [];
      for (let r = 0, s = t.length, o = 0; r < s; r++) {
        const a = t[r],
          c = new Ja(a.startLineNumber - o, a.startColumn, a.startLineNumber - o, a.startColumn);
        a.intersectRanges(e) ? n = c : i.push(c);
      }
      return n && i.unshift(n), i;
    }
    _getRangesToDelete(e) {
      const t = e.getModel();
      if (t === null) return [];
      const n = e.getSelections();
      if (n === null) return [];
      const i = n.map(r => {
        if (r.isEmpty()) {
          const s = t.getLineMaxColumn(r.startLineNumber);
          return r.startColumn === s ? new _t(r.startLineNumber, r.startColumn, r.startLineNumber + 1, 1) : new _t(r.startLineNumber, r.startColumn, r.startLineNumber, s);
        }
        return r;
      });
      return i.sort(_t.compareRangesUsingStarts), i;
    }
  },
  OAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.joinLines",
        label: De(1408, "Join Lines"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | ve.KeyJ
          },
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = t.getSelections();
      if (n === null) return;
      let i = t.getSelection();
      if (i === null) return;
      n.sort(_t.compareRangesUsingStarts);
      const r = [],
        s = n.reduce((h, p) => h.isEmpty() ? h.endLineNumber === p.startLineNumber ? (i.equalsSelection(h) && (i = p), p) : p.startLineNumber > h.endLineNumber + 1 ? (r.push(h), p) : new Ja(h.startLineNumber, h.startColumn, p.endLineNumber, p.endColumn) : p.startLineNumber > h.endLineNumber ? (r.push(h), p) : new Ja(h.startLineNumber, h.startColumn, p.endLineNumber, p.endColumn));
      r.push(s);
      const o = t.getModel();
      if (o === null) return;
      const a = [],
        c = [];
      let l = i,
        u = 0;
      for (let h = 0, p = r.length; h < p; h++) {
        const g = r[h],
          f = g.startLineNumber,
          v = 1;
        let b = 0,
          y,
          w;
        const E = o.getLineLength(g.endLineNumber) - g.endColumn;
        if (g.isEmpty() || g.startLineNumber === g.endLineNumber) {
          const M = g.getStartPosition();
          M.lineNumber < o.getLineCount() ? (y = f + 1, w = o.getLineMaxColumn(y)) : (y = M.lineNumber, w = o.getLineMaxColumn(M.lineNumber));
        } else y = g.endLineNumber, w = o.getLineMaxColumn(y);
        let x = o.getLineContent(f);
        for (let M = f + 1; M <= y; M++) {
          const D = o.getLineContent(M),
            L = o.getLineFirstNonWhitespaceColumn(M);
          if (L >= 1) {
            let O = !0;
            x === "" && (O = !1), O && (x.charAt(x.length - 1) === " " || x.charAt(x.length - 1) === "	") && (O = !1, x = x.replace(/[\s\uFEFF\xA0]+$/g, " "));
            const F = D.substr(L - 1);
            x += (O ? " " : "") + F, O ? b = F.length + 1 : b = F.length;
          } else b = 0;
        }
        const A = new _t(f, v, y, w);
        if (!A.isEmpty()) {
          let M;
          g.isEmpty() ? (a.push(Iv.replace(A, x)), M = new Ja(A.startLineNumber - u, x.length - b + 1, f - u, x.length - b + 1)) : g.startLineNumber === g.endLineNumber ? (a.push(Iv.replace(A, x)), M = new Ja(g.startLineNumber - u, g.startColumn, g.endLineNumber - u, g.endColumn)) : (a.push(Iv.replace(A, x)), M = new Ja(g.startLineNumber - u, g.startColumn, g.startLineNumber - u, x.length - E)), _t.intersectRanges(A, i) !== null ? l = M : c.push(M);
        }
        u += A.endLineNumber - A.startLineNumber;
      }
      c.unshift(l), t.pushUndoStop(), t.executeEdits(this.id, a, c), t.pushUndoStop();
    }
  },
  FAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.transpose",
        label: De(1409, "Transpose Characters around the Cursor"),
        precondition: mn.writable
      });
    }
    run(e, t) {
      const n = t.getSelections();
      if (n === null) return;
      const i = t.getModel();
      if (i === null) return;
      const r = [];
      for (let s = 0, o = n.length; s < o; s++) {
        const a = n[s];
        if (!a.isEmpty()) continue;
        const c = a.getStartPosition(),
          l = i.getLineMaxColumn(c.lineNumber);
        if (c.column >= l) {
          if (c.lineNumber === i.getLineCount()) continue;
          const u = new _t(c.lineNumber, Math.max(1, c.column - 1), c.lineNumber + 1, 1),
            h = i.getValueInRange(u).split("").reverse().join("");
          r.push(new w6(new Ja(c.lineNumber, Math.max(1, c.column - 1), c.lineNumber + 1, 1), h));
        } else {
          const u = new _t(c.lineNumber, Math.max(1, c.column - 1), c.lineNumber, c.column + 1),
            h = i.getValueInRange(u).split("").reverse().join("");
          r.push(new pki(u, h, new Ja(c.lineNumber, c.column + 1, c.lineNumber, c.column + 1)));
        }
      }
      t.pushUndoStop(), t.executeCommands(this.id, r), t.pushUndoStop();
    }
  },
  OIt = class extends Ka {
    run(e, t) {
      const n = t.getSelections();
      if (n === null) return;
      const i = t.getModel();
      if (i === null) return;
      const r = t.getOption(136),
        s = [];
      for (const o of n) if (o.isEmpty()) {
        const a = o.getStartPosition(),
          c = t.getConfiguredWordAtPosition(a);
        if (!c) continue;
        const l = new _t(a.lineNumber, c.startColumn, a.lineNumber, c.endColumn),
          u = i.getValueInRange(l);
        s.push(Iv.replace(l, this._modifyText(u, r)));
      } else {
        const a = i.getValueInRange(o);
        s.push(Iv.replace(o, this._modifyText(a, r)));
      }
      t.pushUndoStop(), t.executeEdits(this.id, s), t.pushUndoStop();
    }
  },
  BAb = class extends OIt {
    constructor() {
      super({
        id: "editor.action.transformToUppercase",
        label: De(1410, "Transform to Uppercase"),
        precondition: mn.writable
      });
    }
    _modifyText(e, t) {
      return e.toLocaleUpperCase();
    }
  },
  UAb = class extends OIt {
    constructor() {
      super({
        id: "editor.action.transformToLowercase",
        label: De(1411, "Transform to Lowercase"),
        precondition: mn.writable
      });
    }
    _modifyText(e, t) {
      return e.toLocaleLowerCase();
    }
  },
  YHe = class {
    constructor(e, t) {
      this._pattern = e, this._flags = t, this._actual = null, this._evaluated = !1;
    }
    get() {
      if (!this._evaluated) {
        this._evaluated = !0;
        try {
          this._actual = new RegExp(this._pattern, this._flags);
        } catch {}
      }
      return this._actual;
    }
    isSupported() {
      return this.get() !== null;
    }
  },
  YPp = class pQm extends OIt {
    constructor() {
      super({
        id: "editor.action.transformToTitlecase",
        label: De(1412, "Transform to Title Case"),
        precondition: mn.writable
      });
    }
    _modifyText(t, n) {
      const i = pQm.titleBoundary.get();
      return i ? t.toLocaleLowerCase().replace(i, r => r.toLocaleUpperCase()) : t;
    }
  };
YPp.titleBoundary = new YHe("(^|[^\\p{L}\\p{N}']|((^|\\P{L})'))\\p{L}", "gmu");
var XPp = YPp,
  Vzo = class KUa extends OIt {
    constructor() {
      super({
        id: "editor.action.transformToSnakecase",
        label: De(1413, "Transform to Snake Case"),
        precondition: mn.writable
      });
    }
    _modifyText(t, n) {
      const i = KUa.caseBoundary.get(),
        r = KUa.singleLetters.get();
      return !i || !r ? t : t.replace(i, "$1_$2").replace(r, "$1_$2$3").toLocaleLowerCase();
    }
  };
Vzo.caseBoundary = new YHe("(\\p{Ll})(\\p{Lu})", "gmu"), Vzo.singleLetters = new YHe("(\\p{Lu}|\\p{N})(\\p{Lu})(\\p{Ll})", "gmu");
var qzo = Vzo,
  ZPp = class mQm extends OIt {
    constructor() {
      super({
        id: "editor.action.transformToCamelcase",
        label: De(1414, "Transform to Camel Case"),
        precondition: mn.writable
      });
    }
    _modifyText(t, n) {
      const i = mQm.wordBoundary.get();
      if (!i) return t;
      const r = t.split(i);
      return r.shift() + r.map(o => o.substring(0, 1).toLocaleUpperCase() + o.substring(1)).join("");
    }
  };
ZPp.wordBoundary = new YHe("[_\\s-]", "gm");
var QPp = ZPp,
  zzo = class YUa extends OIt {
    constructor() {
      super({
        id: "editor.action.transformToPascalcase",
        label: De(1415, "Transform to Pascal Case"),
        precondition: mn.writable
      });
    }
    _modifyText(t, n) {
      const i = YUa.wordBoundary.get(),
        r = YUa.wordBoundaryToMaintain.get();
      return !i || !r ? t : t.split(r).map(a => a.split(i)).flat().map(a => a.substring(0, 1).toLocaleUpperCase() + a.substring(1)).join("");
    }
  };
zzo.wordBoundary = new YHe("[_\\s-]", "gm"), zzo.wordBoundaryToMaintain = new YHe("(?<=\\.)", "gm");
var JPp = zzo,
  rfr = class GPr extends OIt {
    static isSupported() {
      return [this.caseBoundary, this.singleLetters, this.underscoreBoundary].every(n => n.isSupported());
    }
    constructor() {
      super({
        id: "editor.action.transformToKebabcase",
        label: De(1416, "Transform to Kebab Case"),
        precondition: mn.writable
      });
    }
    _modifyText(t, n) {
      const i = GPr.caseBoundary.get(),
        r = GPr.singleLetters.get(),
        s = GPr.underscoreBoundary.get();
      return !i || !r || !s ? t : t.replace(s, "$1-$3").replace(i, "$1-$2").replace(r, "$1-$2").toLocaleLowerCase();
    }
  };
rfr.caseBoundary = new YHe("(\\p{Ll})(\\p{Lu})", "gmu"), rfr.singleLetters = new YHe("(\\p{Lu}|\\p{N})(\\p{Lu}\\p{Ll})", "gmu"), rfr.underscoreBoundary = new YHe("(\\S)(_)(\\S)", "gm");
var eLp = rfr;
vo(SAb), vo(kAb), vo(wAb), vo(CAb), vo(TAb), vo(EAb), vo(IAb), vo(xAb), vo(zPp), vo(AAb), vo(RAb), vo(MAb), vo(DAb), vo(PAb), vo(LAb), vo(NAb), vo(OAb), vo(FAb), vo(BAb), vo(UAb), qzo.caseBoundary.isSupported() && qzo.singleLetters.isSupported() && vo(qzo), QPp.wordBoundary.isSupported() && vo(QPp), JPp.wordBoundary.isSupported() && vo(JPp), XPp.titleBoundary.isSupported() && vo(XPp), eLp.isSupported() && vo(eLp), I(), br(), gn(), Lr(), Tm(), ii(), Ct(), Hr(), we(), Ls(), Qt(), Cc(), kd(), ya(), rr(), wd(), Av(), VT(), ut(), dn(), Ih(), oc(), Tve(), sR();
var tLp = new Mt("LinkedEditingInputVisible", !1),
  $Ab = "linked-editing-decoration",
  Z2e = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.languageConfigurationService = i, this._syncRangesToken = 0, this._localToDispose = this._register(new We()), this._editor = e, this._providers = n.linkedEditingRangeProvider, this._enabled = !1, this._visibleContextKey = tLp.bindTo(t), this._debounceInformation = r.for(this._providers, "Linked Editing", {
        max: 200
      }), this._currentDecorations = this._editor.createDecorationsCollection(), this._languageWordPattern = null, this._currentWordPattern = null, this._ignoreChangeEvent = !1, this._localToDispose = this._register(new We()), this._rangeUpdateTriggerPromise = null, this._rangeSyncTriggerPromise = null, this._currentRequestCts = null, this._currentRequestPosition = null, this._currentRequestModelVersion = null, this._register(this._editor.onDidChangeModel(() => this.reinitialize(!0))), this._register(this._editor.onDidChangeConfiguration(s => {
        (s.hasChanged(71) || s.hasChanged(98)) && this.reinitialize(!1);
      })), this._register(this._providers.onDidChange(() => this.reinitialize(!1))), this._register(this._editor.onDidChangeModelLanguage(() => this.reinitialize(!0))), this.reinitialize(!0);
    }
    static get(e) {
      return e.getContribution(Z2e.ID);
    }
    reinitialize(e) {
      const t = this._editor.getModel(),
        n = t !== null && (this._editor.getOption(71) || this._editor.getOption(98)) && this._providers.has(t);
      if (n === this._enabled && !e || (this._enabled = n, this.clearRanges(), this._localToDispose.clear(), !n || t === null)) return;
      this._localToDispose.add(It.runAndSubscribe(t.onDidChangeLanguageConfiguration, () => {
        this._languageWordPattern = this.languageConfigurationService.getLanguageConfiguration(t.getLanguageId()).getWordDefinition();
      }));
      const i = new bg(this._debounceInformation.get(t)),
        r = () => {
          this._rangeUpdateTriggerPromise = i.trigger(() => this.updateRanges(), this._debounceDuration ?? this._debounceInformation.get(t));
        },
        s = new bg(0),
        o = a => {
          this._rangeSyncTriggerPromise = s.trigger(() => this._syncRanges(a));
        };
      this._localToDispose.add(this._editor.onDidChangeCursorPosition(() => {
        r();
      })), this._localToDispose.add(this._editor.onDidChangeModelContent(a => {
        if (!this._ignoreChangeEvent && this._currentDecorations.length > 0) {
          const c = this._currentDecorations.getRange(0);
          if (c && a.changes.every(l => c.intersectRanges(l.range))) {
            o(this._syncRangesToken);
            return;
          }
        }
        r();
      })), this._localToDispose.add({
        dispose: () => {
          i.dispose(), s.dispose();
        }
      }), this.updateRanges();
    }
    _syncRanges(e) {
      if (!this._editor.hasModel() || e !== this._syncRangesToken || this._currentDecorations.length === 0) return;
      const t = this._editor.getModel(),
        n = this._currentDecorations.getRange(0);
      if (!n || n.startLineNumber !== n.endLineNumber) return this.clearRanges();
      const i = t.getValueInRange(n);
      if (this._currentWordPattern) {
        const s = i.match(this._currentWordPattern);
        if ((s ? s[0].length : 0) !== i.length) return this.clearRanges();
      }
      const r = [];
      for (let s = 1, o = this._currentDecorations.length; s < o; s++) {
        const a = this._currentDecorations.getRange(s);
        if (a) if (a.startLineNumber !== a.endLineNumber) r.push({
          range: a,
          text: i
        });else {
          let c = t.getValueInRange(a),
            l = i,
            u = a.startColumn,
            h = a.endColumn;
          const p = Vre(c, l);
          u += p, c = c.substr(p), l = l.substr(p);
          const g = GKe(c, l);
          h -= g, c = c.substr(0, c.length - g), l = l.substr(0, l.length - g), (u !== h || l.length !== 0) && r.push({
            range: new _t(a.startLineNumber, u, a.endLineNumber, h),
            text: l
          });
        }
      }
      if (r.length !== 0) try {
        this._editor.popUndoStop(), this._ignoreChangeEvent = !0;
        const s = this._editor._getViewModel().getPrevEditOperationType();
        this._editor.executeEdits("linkedEditing", r), this._editor._getViewModel().setPrevEditOperationType(s);
      } finally {
        this._ignoreChangeEvent = !1;
      }
    }
    dispose() {
      this.clearRanges(), super.dispose();
    }
    clearRanges() {
      this._visibleContextKey.set(!1), this._currentDecorations.clear(), this._currentRequestCts && (this._currentRequestCts.cancel(), this._currentRequestCts = null, this._currentRequestPosition = null);
    }
    get currentUpdateTriggerPromise() {
      return this._rangeUpdateTriggerPromise || Promise.resolve();
    }
    get currentSyncTriggerPromise() {
      return this._rangeSyncTriggerPromise || Promise.resolve();
    }
    async updateRanges(e = !1) {
      if (!this._editor.hasModel()) {
        this.clearRanges();
        return;
      }
      const t = this._editor.getPosition();
      if (!this._enabled && !e || this._editor.getSelections().length > 1) {
        this.clearRanges();
        return;
      }
      const n = this._editor.getModel(),
        i = n.getVersionId();
      if (this._currentRequestPosition && this._currentRequestModelVersion === i) {
        if (t.equals(this._currentRequestPosition)) return;
        if (this._currentDecorations.length > 0) {
          const s = this._currentDecorations.getRange(0);
          if (s && s.containsPosition(t)) return;
        }
      }
      this.clearRanges(), this._currentRequestPosition = t, this._currentRequestModelVersion = i;
      const r = this._currentRequestCts = new So();
      try {
        const s = new Dk(!1),
          o = await nLp(this._providers, n, t, r.token);
        if (this._debounceInformation.update(n, s.elapsed()), r !== this._currentRequestCts || (this._currentRequestCts = null, i !== n.getVersionId())) return;
        let a = [];
        o?.ranges && (a = o.ranges), this._currentWordPattern = o?.wordPattern || this._languageWordPattern;
        let c = !1;
        for (let u = 0, h = a.length; u < h; u++) if (_t.containsPosition(a[u], t)) {
          if (c = !0, u !== 0) {
            const p = a[u];
            a.splice(u, 1), a.unshift(p);
          }
          break;
        }
        if (!c) {
          this.clearRanges();
          return;
        }
        const l = a.map(u => ({
          range: u,
          options: Z2e.DECORATION
        }));
        this._visibleContextKey.set(!0), this._currentDecorations.set(l), this._syncRangesToken++;
      } catch (s) {
        Ia(s) || Vr(s), (this._currentRequestCts === r || !this._currentRequestCts) && this.clearRanges();
      }
    }
    setDebounceDuration(e) {
      this._debounceDuration = e;
    }
  };
Z2e.ID = "editor.contrib.linkedEditing", Z2e.DECORATION = Zd.register({
  description: "linked-editing",
  stickiness: 0,
  className: $Ab
}), Z2e = re([C(1, Tn), C(2, sl), C(3, bC), C(4, Cee)], Z2e);
var HAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.linkedEditing",
        label: De(1418, "Start Linked Editing"),
        precondition: he.and(mn.writable, mn.hasRenameProvider),
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.F2,
          weight: 100
        }
      });
    }
    runCommand(e, t) {
      const n = e.get(ic),
        [i, r] = Array.isArray(t) && t || [void 0, void 0];
      return Ae.isUri(i) && Yn.isIPosition(r) ? n.openCodeEditor({
        resource: i
      }, n.getActiveCodeEditor()).then(s => {
        s && (s.setPosition(r), s.invokeWithinContext(o => (this.reportTelemetry(o, s), this.run(o, s))));
      }, Vr) : super.runCommand(e, t);
    }
    run(e, t) {
      const n = Z2e.get(t);
      return n ? Promise.resolve(n.updateRanges(!0)) : Promise.resolve();
    }
  },
  WAb = h2.bindToContribution(Z2e.get);
Hc(new WAb({
  id: "cancelLinkedEditingInput",
  precondition: tLp,
  handler: e => e.clearRanges(),
  kbOpts: {
    kbExpr: mn.editorTextFocus,
    weight: 199,
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape]
  }
}));
function nLp(e, t, n, i) {
  const r = e.ordered(t);
  return Pyi(r.map(s => async () => {
    try {
      return await s.provideLinkedEditingRanges(t, n, i);
    } catch (o) {
      s1(o);
      return;
    }
  }), s => !!s && iy(s?.ranges));
}
var fvC = Nt("editor.linkedEditingBackground", {
  dark: Ri.fromHex("#f00").transparent(.3),
  light: Ri.fromHex("#f00").transparent(.3),
  hcDark: Ri.fromHex("#f00").transparent(.3),
  hcLight: Ri.white
}, k(1417, null));
yY("_executeLinkedEditingProvider", (e, t, n) => {
  const {
    linkedEditingRangeProvider: i
  } = e.get(sl);
  return nLp(i, t, n, ur.None);
}), vp(Z2e.ID, Z2e, 1), vo(HAb), I(), gn(), Lr(), ii(), kg(), we(), hi(), qn(), Ui(), sR(), Qt(), Cc(), Av(), Tve(), Ih(), pkn(), I(), br(), Lr(), ii(), we(), Ir(), Qt(), rr(), Gl(), wi(), Ih();
var GAb = class {
    constructor(e, t) {
      this._link = e, this._provider = t;
    }
    toJSON() {
      return {
        range: this.range,
        url: this.url,
        tooltip: this.tooltip
      };
    }
    get range() {
      return this._link.range;
    }
    get url() {
      return this._link.url;
    }
    get tooltip() {
      return this._link.tooltip;
    }
    async resolve(e) {
      return this._link.url ? this._link.url : typeof this._provider.resolveLink == "function" ? Promise.resolve(this._provider.resolveLink(this._link, e)).then(t => (this._link = t || this._link, this._link.url ? this.resolve(e) : Promise.reject(new Error("missing")))) : Promise.reject(new Error("missing"));
    }
  },
  Kzo = class gQm {
    constructor(t) {
      this._disposables = new We();
      let n = [];
      for (const [i, r] of t) {
        const s = i.links.map(o => new GAb(o, r));
        n = gQm._union(n, s), o$(i) && (this._disposables ??= new We(), this._disposables.add(i));
      }
      this.links = n;
    }
    dispose() {
      this._disposables?.dispose(), this.links.length = 0;
    }
    static _union(t, n) {
      const i = [];
      let r, s, o, a;
      for (r = 0, o = 0, s = t.length, a = n.length; r < s && o < a;) {
        const c = t[r],
          l = n[o];
        if (_t.areIntersectingOrTouching(c.range, l.range)) {
          r++;
          continue;
        }
        _t.compareRangesUsingStarts(c.range, l.range) < 0 ? (i.push(c), r++) : (i.push(l), o++);
      }
      for (; r < s; r++) i.push(t[r]);
      for (; o < a; o++) i.push(n[o]);
      return i;
    }
  };
Kzo.Empty = new Kzo([]);
var iLp = Kzo;
async function rLp(e, t, n) {
  const i = [],
    r = e.ordered(t).reverse().map(async (o, a) => {
      try {
        const c = await o.provideLinks(t, n);
        c && (i[a] = [c, o]);
      } catch (c) {
        s1(c);
      }
    });
  await Promise.all(r);
  let s = new iLp(id(i));
  return n.isCancellationRequested && (s.dispose(), s = iLp.Empty), s;
}
xi.registerCommand("_executeLinkProvider", async (e, ...t) => {
  let [n, i] = t;
  Pm(n instanceof Ae), typeof i != "number" && (i = 0);
  const {
      linkProvider: r
    } = e.get(sl),
    s = e.get(yc).getModel(n);
  if (!s) return [];
  const o = await rLp(r, s, ur.None);
  if (!o) return [];
  for (let c = 0; c < Math.min(i, o.links.length); c++) await o.links[c].resolve(ur.None);
  const a = o.links.slice(0);
  return o.dispose(), a;
}), ut(), tr(), lo();