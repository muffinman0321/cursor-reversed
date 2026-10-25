var Nhb = Dhb,
  JgE = class extends xu {
    constructor() {
      super({
        id: "editor.action.deleteLines",
        label: xt(1401, "Delete Line"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyK,
          weight: 100
        }
      });
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = this._getLinesToRemove(e),
        i = e.getModel();
      if (i.getLineCount() === 1 && i.getLineMaxColumn(1) === 1) return;
      let r = 0;
      const s = [],
        o = [];
      for (let a = 0, l = n.length; a < l; a++) {
        const c = n[a];
        let u = c.startLineNumber,
          d = c.endLineNumber,
          h = 1,
          p = i.getLineMaxColumn(d);
        d < i.getLineCount() ? (d += 1, p = 1) : u > 1 && (u -= 1, h = i.getLineMaxColumn(u)), s.push(Ak.replace(new _u(u, h, d, p), "")), o.push(new _u(u - r, c.positionColumn, u - r, c.positionColumn)), r += c.endLineNumber - c.startLineNumber + 1;
      }
      e.pushUndoStop(), e.executeEdits(this.id, s, o), e.pushUndoStop();
    }
    _getLinesToRemove(t) {
      const e = t.getSelections().map(r => {
        let s = r.endLineNumber;
        return r.startLineNumber < r.endLineNumber && r.endColumn === 1 && (s -= 1), {
          startLineNumber: r.startLineNumber,
          selectionStartColumn: r.selectionStartColumn,
          endLineNumber: s,
          positionColumn: r.positionColumn
        };
      });
      e.sort((r, s) => r.startLineNumber === s.startLineNumber ? r.endLineNumber - s.endLineNumber : r.startLineNumber - s.startLineNumber);
      const n = [];
      let i = e[0];
      for (let r = 1; r < e.length; r++) i.endLineNumber + 1 >= e[r].startLineNumber ? i.endLineNumber = e[r].endLineNumber : (n.push(i), i = e[r]);
      return n.push(i), n;
    }
  },
  evE = class extends xu {
    constructor() {
      super({
        id: "editor.action.indentLines",
        label: xt(1402, "Indent Line"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | Xe.BracketRight,
          weight: 100
        }
      });
    }
    run(t, e) {
      const n = e._getViewModel();
      n && (e.pushUndoStop(), e.executeCommands(this.id, sHe.indent(n.cursorConfig, e.getModel(), e.getSelections())), e.pushUndoStop());
    }
  },
  tvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.outdentLines",
        label: xt(1403, "Outdent Line"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | Xe.BracketLeft,
          weight: 100
        }
      });
    }
    run(t, e) {
      Gyt.Outdent.runEditorCommand(t, e, null);
    }
  },
  nvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.insertLineBefore",
        label: xt(1404, "Insert Line Above"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
          weight: 100
        }
      });
    }
    run(t, e) {
      const n = e._getViewModel();
      n && (e.pushUndoStop(), e.executeCommands(this.id, kai.lineInsertBefore(n.cursorConfig, e.getModel(), e.getSelections())));
    }
  },
  ivE = class extends xu {
    constructor() {
      super({
        id: "editor.action.insertLineAfter",
        label: xt(1405, "Insert Line Below"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | Xe.Enter,
          weight: 100
        }
      });
    }
    run(t, e) {
      const n = e._getViewModel();
      n && (e.pushUndoStop(), e.executeCommands(this.id, kai.lineInsertAfter(n.cursorConfig, e.getModel(), e.getSelections())));
    }
  },
  Lhb = class extends xu {
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getSelection(),
        i = this._getRangesToDelete(e),
        r = [];
      for (let a = 0, l = i.length - 1; a < l; a++) {
        const c = i[a],
          u = i[a + 1];
        zt.intersectRanges(c, u) === null ? r.push(c) : i[a + 1] = zt.plusRange(c, u);
      }
      r.push(i[i.length - 1]);
      const s = this._getEndCursorState(n, r),
        o = r.map(a => Ak.replace(a, ""));
      e.pushUndoStop(), e.executeEdits(this.id, o, s), e.pushUndoStop();
    }
  },
  rvE = class extends Lhb {
    constructor() {
      super({
        id: "deleteAllLeft",
        label: xt(1406, "Delete All Left"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.CtrlCmd | Xe.Backspace
          },
          weight: 100
        }
      });
    }
    _getEndCursorState(t, e) {
      let n = null;
      const i = [];
      let r = 0;
      return e.forEach(s => {
        let o;
        if (s.endColumn === 1 && r > 0) {
          const a = s.startLineNumber - r;
          o = new _u(a, s.startColumn, a, s.startColumn);
        } else o = new _u(s.startLineNumber, s.startColumn, s.startLineNumber, s.startColumn);
        r += s.endLineNumber - s.startLineNumber, s.intersectRanges(t) ? n = o : i.push(o);
      }), n && i.unshift(n), i;
    }
    _getRangesToDelete(t) {
      const e = t.getSelections();
      if (e === null) return [];
      let n = e;
      const i = t.getModel();
      return i === null ? [] : (n.sort(zt.compareRangesUsingStarts), n = n.map(r => {
        if (r.isEmpty()) {
          if (r.startColumn === 1) {
            const s = Math.max(1, r.startLineNumber - 1),
              o = r.startLineNumber === 1 ? 1 : i.getLineLength(s) + 1;
            return new zt(s, o, r.startLineNumber, 1);
          } else return new zt(r.startLineNumber, 1, r.startLineNumber, r.startColumn);
        } else return new zt(r.startLineNumber, 1, r.endLineNumber, r.endColumn);
      }), n);
    }
  },
  svE = class extends Lhb {
    constructor() {
      super({
        id: "deleteAllRight",
        label: xt(1407, "Delete All Right"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.CtrlCmd | Xe.Delete,
            secondary: [dt.WinCtrl | Xe.KeyK]
          },
          weight: 100
        }
      });
    }
    _getEndCursorState(t, e) {
      let n = null;
      const i = [];
      for (let r = 0, s = e.length, o = 0; r < s; r++) {
        const a = e[r],
          l = new _u(a.startLineNumber - o, a.startColumn, a.startLineNumber - o, a.startColumn);
        a.intersectRanges(t) ? n = l : i.push(l);
      }
      return n && i.unshift(n), i;
    }
    _getRangesToDelete(t) {
      const e = t.getModel();
      if (e === null) return [];
      const n = t.getSelections();
      if (n === null) return [];
      const i = n.map(r => {
        if (r.isEmpty()) {
          const s = e.getLineMaxColumn(r.startLineNumber);
          return r.startColumn === s ? new zt(r.startLineNumber, r.startColumn, r.startLineNumber + 1, 1) : new zt(r.startLineNumber, r.startColumn, r.startLineNumber, s);
        }
        return r;
      });
      return i.sort(zt.compareRangesUsingStarts), i;
    }
  },
  ovE = class extends xu {
    constructor() {
      super({
        id: "editor.action.joinLines",
        label: xt(1408, "Join Lines"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | Xe.KeyJ
          },
          weight: 100
        }
      });
    }
    run(t, e) {
      const n = e.getSelections();
      if (n === null) return;
      let i = e.getSelection();
      if (i === null) return;
      n.sort(zt.compareRangesUsingStarts);
      const r = [],
        s = n.reduce((d, h) => d.isEmpty() ? d.endLineNumber === h.startLineNumber ? (i.equalsSelection(d) && (i = h), h) : h.startLineNumber > d.endLineNumber + 1 ? (r.push(d), h) : new _u(d.startLineNumber, d.startColumn, h.endLineNumber, h.endColumn) : h.startLineNumber > d.endLineNumber ? (r.push(d), h) : new _u(d.startLineNumber, d.startColumn, h.endLineNumber, h.endColumn));
      r.push(s);
      const o = e.getModel();
      if (o === null) return;
      const a = [],
        l = [];
      let c = i,
        u = 0;
      for (let d = 0, h = r.length; d < h; d++) {
        const p = r[d],
          f = p.startLineNumber,
          g = 1;
        let _ = 0,
          b,
          y;
        const S = o.getLineLength(p.endLineNumber) - p.endColumn;
        if (p.isEmpty() || p.startLineNumber === p.endLineNumber) {
          const T = p.getStartPosition();
          T.lineNumber < o.getLineCount() ? (b = f + 1, y = o.getLineMaxColumn(b)) : (b = T.lineNumber, y = o.getLineMaxColumn(T.lineNumber));
        } else b = p.endLineNumber, y = o.getLineMaxColumn(b);
        let k = o.getLineContent(f);
        for (let T = f + 1; T <= b; T++) {
          const I = o.getLineContent(T),
            A = o.getLineFirstNonWhitespaceColumn(T);
          if (A >= 1) {
            let P = !0;
            k === "" && (P = !1), P && (k.charAt(k.length - 1) === " " || k.charAt(k.length - 1) === "	") && (P = !1, k = k.replace(/[\s\uFEFF\xA0]+$/g, " "));
            const M = I.substr(A - 1);
            k += (P ? " " : "") + M, P ? _ = M.length + 1 : _ = M.length;
          } else _ = 0;
        }
        const w = new zt(f, g, b, y);
        if (!w.isEmpty()) {
          let T;
          p.isEmpty() ? (a.push(Ak.replace(w, k)), T = new _u(w.startLineNumber - u, k.length - _ + 1, f - u, k.length - _ + 1)) : p.startLineNumber === p.endLineNumber ? (a.push(Ak.replace(w, k)), T = new _u(p.startLineNumber - u, p.startColumn, p.endLineNumber - u, p.endColumn)) : (a.push(Ak.replace(w, k)), T = new _u(p.startLineNumber - u, p.startColumn, p.startLineNumber - u, k.length - S)), zt.intersectRanges(w, i) !== null ? c = T : l.push(T);
        }
        u += w.endLineNumber - w.startLineNumber;
      }
      l.unshift(c), e.pushUndoStop(), e.executeEdits(this.id, a, l), e.pushUndoStop();
    }
  },
  avE = class extends xu {
    constructor() {
      super({
        id: "editor.action.transpose",
        label: xt(1409, "Transpose Characters around the Cursor"),
        precondition: ui.writable
      });
    }
    run(t, e) {
      const n = e.getSelections();
      if (n === null) return;
      const i = e.getModel();
      if (i === null) return;
      const r = [];
      for (let s = 0, o = n.length; s < o; s++) {
        const a = n[s];
        if (!a.isEmpty()) continue;
        const l = a.getStartPosition(),
          c = i.getLineMaxColumn(l.lineNumber);
        if (l.column >= c) {
          if (l.lineNumber === i.getLineCount()) continue;
          const u = new zt(l.lineNumber, Math.max(1, l.column - 1), l.lineNumber + 1, 1),
            d = i.getValueInRange(u).split("").reverse().join("");
          r.push(new CW(new _u(l.lineNumber, Math.max(1, l.column - 1), l.lineNumber + 1, 1), d));
        } else {
          const u = new zt(l.lineNumber, Math.max(1, l.column - 1), l.lineNumber, l.column + 1),
            d = i.getValueInRange(u).split("").reverse().join("");
          r.push(new zIr(u, d, new _u(l.lineNumber, l.column + 1, l.lineNumber, l.column + 1)));
        }
      }
      e.pushUndoStop(), e.executeCommands(this.id, r), e.pushUndoStop();
    }
  },
  Lrn = class extends xu {
    run(t, e) {
      const n = e.getSelections();
      if (n === null) return;
      const i = e.getModel();
      if (i === null) return;
      const r = e.getOption(136),
        s = [];
      for (const o of n) if (o.isEmpty()) {
        const a = o.getStartPosition(),
          l = e.getConfiguredWordAtPosition(a);
        if (!l) continue;
        const c = new zt(a.lineNumber, l.startColumn, a.lineNumber, l.endColumn),
          u = i.getValueInRange(c);
        s.push(Ak.replace(c, this._modifyText(u, r)));
      } else {
        const a = i.getValueInRange(o);
        s.push(Ak.replace(o, this._modifyText(a, r)));
      }
      e.pushUndoStop(), e.executeEdits(this.id, s), e.pushUndoStop();
    }
  },
  lvE = class extends Lrn {
    constructor() {
      super({
        id: "editor.action.transformToUppercase",
        label: xt(1410, "Transform to Uppercase"),
        precondition: ui.writable
      });
    }
    _modifyText(t, e) {
      return t.toLocaleUpperCase();
    }
  },
  cvE = class extends Lrn {
    constructor() {
      super({
        id: "editor.action.transformToLowercase",
        label: xt(1411, "Transform to Lowercase"),
        precondition: ui.writable
      });
    }
    _modifyText(t, e) {
      return t.toLocaleLowerCase();
    }
  },
  ypt = class {
    constructor(t, e) {
      this._pattern = t, this._flags = e, this._actual = null, this._evaluated = !1;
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
  Ohb = class $py extends Lrn {
    constructor() {
      super({
        id: "editor.action.transformToTitlecase",
        label: xt(1412, "Transform to Title Case"),
        precondition: ui.writable
      });
    }
    _modifyText(e, n) {
      const i = $py.titleBoundary.get();
      return i ? e.toLocaleLowerCase().replace(i, r => r.toLocaleUpperCase()) : e;
    }
  };
Ohb.titleBoundary = new ypt("(^|[^\\p{L}\\p{N}']|((^|\\P{L})'))\\p{L}", "gmu");
var Fhb = Ohb,
  G4c = class Qvu extends Lrn {
    constructor() {
      super({
        id: "editor.action.transformToSnakecase",
        label: xt(1413, "Transform to Snake Case"),
        precondition: ui.writable
      });
    }
    _modifyText(e, n) {
      const i = Qvu.caseBoundary.get(),
        r = Qvu.singleLetters.get();
      return !i || !r ? e : e.replace(i, "$1_$2").replace(r, "$1_$2$3").toLocaleLowerCase();
    }
  };
G4c.caseBoundary = new ypt("(\\p{Ll})(\\p{Lu})", "gmu"), G4c.singleLetters = new ypt("(\\p{Lu}|\\p{N})(\\p{Lu})(\\p{Ll})", "gmu");
var q4c = G4c,
  Bhb = class Hpy extends Lrn {
    constructor() {
      super({
        id: "editor.action.transformToCamelcase",
        label: xt(1414, "Transform to Camel Case"),
        precondition: ui.writable
      });
    }
    _modifyText(e, n) {
      const i = Hpy.wordBoundary.get();
      if (!i) return e;
      const r = e.split(i);
      return r.shift() + r.map(o => o.substring(0, 1).toLocaleUpperCase() + o.substring(1)).join("");
    }
  };
Bhb.wordBoundary = new ypt("[_\\s-]", "gm");
var Uhb = Bhb,
  z4c = class Zvu extends Lrn {
    constructor() {
      super({
        id: "editor.action.transformToPascalcase",
        label: xt(1415, "Transform to Pascal Case"),
        precondition: ui.writable
      });
    }
    _modifyText(e, n) {
      const i = Zvu.wordBoundary.get(),
        r = Zvu.wordBoundaryToMaintain.get();
      return !i || !r ? e : e.split(r).map(a => a.split(i)).flat().map(a => a.substring(0, 1).toLocaleUpperCase() + a.substring(1)).join("");
    }
  };
z4c.wordBoundary = new ypt("[_\\s-]", "gm"), z4c.wordBoundaryToMaintain = new ypt("(?<=\\.)", "gm");
var jhb = z4c,
  Zqs = class eoo extends Lrn {
    static isSupported() {
      return [this.caseBoundary, this.singleLetters, this.underscoreBoundary].every(n => n.isSupported());
    }
    constructor() {
      super({
        id: "editor.action.transformToKebabcase",
        label: xt(1416, "Transform to Kebab Case"),
        precondition: ui.writable
      });
    }
    _modifyText(e, n) {
      const i = eoo.caseBoundary.get(),
        r = eoo.singleLetters.get(),
        s = eoo.underscoreBoundary.get();
      return !i || !r || !s ? e : e.replace(s, "$1-$3").replace(i, "$1-$2").replace(r, "$1-$2").toLocaleLowerCase();
    }
  };
Zqs.caseBoundary = new ypt("(\\p{Ll})(\\p{Lu})", "gmu"), Zqs.singleLetters = new ypt("(\\p{Lu}|\\p{N})(\\p{Lu}\\p{Ll})", "gmu"), Zqs.underscoreBoundary = new ypt("(\\S)(_)(\\S)", "gm");
var $hb = Zqs;
Il(qgE), Il(zgE), Il(VgE), Il(KgE), Il(YgE), Il(XgE), Il(QgE), Il(ZgE), Il(Nhb), Il(JgE), Il(evE), Il(tvE), Il(nvE), Il(ivE), Il(rvE), Il(svE), Il(ovE), Il(avE), Il(lvE), Il(cvE), q4c.caseBoundary.isSupported() && q4c.singleLetters.isSupported() && Il(q4c), Uhb.wordBoundary.isSupported() && Il(Uhb), jhb.wordBoundary.isSupported() && Il(jhb), Fhb.titleBoundary.isSupported() && Il(Fhb), $hb.isSupported() && Il($hb), E(), Xn(), fo(), bi(), Rk(), Ve(), Yi(), Ri(), Rr(), GN(), Sn(), Fd(), AC(), MHe(), Bf(), APr(), E(), ho(), fo(), bi(), Ve(), Eo(), Sn(), Js(), Ep(), ds(), Bf();
var uvE = class {
    constructor(t, e) {
      this._link = t, this._provider = e;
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
    async resolve(t) {
      return this._link.url ? this._link.url : typeof this._provider.resolveLink == "function" ? Promise.resolve(this._provider.resolveLink(this._link, t)).then(e => (this._link = e || this._link, this._link.url ? this.resolve(t) : Promise.reject(new Error("missing")))) : Promise.reject(new Error("missing"));
    }
  },
  V4c = class Wpy {
    constructor(e) {
      this._disposables = new Pt();
      let n = [];
      for (const [i, r] of e) {
        const s = i.links.map(o => new uvE(o, r));
        n = Wpy._union(n, s), Cke(i) && (this._disposables ??= new Pt(), this._disposables.add(i));
      }
      this.links = n;
    }
    dispose() {
      this._disposables?.dispose(), this.links.length = 0;
    }
    static _union(e, n) {
      const i = [];
      let r, s, o, a;
      for (r = 0, o = 0, s = e.length, a = n.length; r < s && o < a;) {
        const l = e[r],
          c = n[o];
        if (zt.areIntersectingOrTouching(l.range, c.range)) {
          r++;
          continue;
        }
        zt.compareRangesUsingStarts(l.range, c.range) < 0 ? (i.push(l), r++) : (i.push(c), o++);
      }
      for (; r < s; r++) i.push(e[r]);
      for (; o < a; o++) i.push(n[o]);
      return i;
    }
  };
V4c.Empty = new V4c([]);
var Hhb = V4c;
async function Whb(t, e, n) {
  const i = [],
    r = t.ordered(e).reverse().map(async (o, a) => {
      try {
        const l = await o.provideLinks(e, n);
        l && (i[a] = [l, o]);
      } catch (l) {
        aP(l);
      }
    });
  await Promise.all(r);
  let s = new Hhb(xm(i));
  return n.isCancellationRequested && (s.dispose(), s = Hhb.Empty), s;
}
us.registerCommand("_executeLinkProvider", async (t, ...e) => {
  let [n, i] = e;
  Gv(n instanceof st), typeof i != "number" && (i = 0);
  const {
      linkProvider: r
    } = t.get(Dd),
    s = t.get(ld).getModel(n);
  if (!s) return [];
  const o = await Whb(r, s, Qs.None);
  if (!o) return [];
  for (let l = 0; l < Math.min(i, o.links.length); l++) await o.links[l].resolve(Qs.None);
  const a = o.links.slice(0);
  return o.dispose(), a;
}), Lt(), Gs(), kc();
var QDt = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.editor = t, this.openerService = e, this.notificationService = n, this.languageFeaturesService = i, this.providers = this.languageFeaturesService.linkProvider, this.debounceInformation = r.for(this.providers, "Links", {
      min: 1e3,
      max: 4e3
    }), this.computeLinks = this._register(new Wu(() => this.computeLinksNow(), 1e3)), this.computePromise = null, this.activeLinksList = null, this.currentOccurrences = {}, this.activeLinkDecorationId = null;
    const s = this._register(new dui(t));
    this._register(s.onMouseMoveOrRelevantKeyDown(([o, a]) => {
      this._onEditorMouseMove(o, a);
    })), this._register(s.onExecute(o => {
      this.onEditorMouseUp(o);
    })), this._register(s.onCancel(o => {
      this.cleanUpActiveLinkDecoration();
    })), this._register(t.onDidChangeConfiguration(o => {
      o.hasChanged(72) && (this.updateDecorations([]), this.stop(), this.computeLinks.schedule(0));
    })), this._register(t.onDidChangeModelContent(o => {
      this.editor.hasModel() && this.computeLinks.schedule(this.debounceInformation.get(this.editor.getModel()));
    })), this._register(t.onDidChangeModel(o => {
      this.currentOccurrences = {}, this.activeLinkDecorationId = null, this.stop(), this.computeLinks.schedule(0);
    })), this._register(t.onDidChangeModelLanguage(o => {
      this.stop(), this.computeLinks.schedule(0);
    })), this._register(this.providers.onDidChange(o => {
      this.stop(), this.computeLinks.schedule(0);
    })), this.computeLinks.schedule(0);
  }
  static get(t) {
    return t.getContribution(QDt.ID);
  }
  async computeLinksNow() {
    if (!this.editor.hasModel() || !this.editor.getOption(72)) return;
    const t = this.editor.getModel();
    if (!t.isTooLargeForSyncing() && this.providers.has(t)) {
      this.activeLinksList && (this.activeLinksList.dispose(), this.activeLinksList = null), this.computePromise = XE(e => Whb(this.providers, t, e));
      try {
        const e = new eT(!1);
        if (this.activeLinksList = await this.computePromise, this.debounceInformation.update(t, e.elapsed()), t.isDisposed()) return;
        this.updateDecorations(this.activeLinksList.links);
      } catch (e) {
        Sr(e);
      } finally {
        this.computePromise = null;
      }
    }
  }
  updateDecorations(t) {
    const e = this.editor.getOption(79) === "altKey",
      n = [],
      i = Object.keys(this.currentOccurrences);
    for (const s of i) {
      const o = this.currentOccurrences[s];
      n.push(o.decorationId);
    }
    const r = [];
    if (t) for (const s of t) r.push(qhb.decoration(s, e));
    this.editor.changeDecorations(s => {
      const o = s.deltaDecorations(n, r);
      this.currentOccurrences = {}, this.activeLinkDecorationId = null;
      for (let a = 0, l = o.length; a < l; a++) {
        const c = new qhb(t[a], o[a]);
        this.currentOccurrences[c.decorationId] = c;
      }
    });
  }
  _onEditorMouseMove(t, e) {
    const n = this.editor.getOption(79) === "altKey";
    if (this.isEnabled(t, e)) {
      this.cleanUpActiveLinkDecoration();
      const i = this.getLinkOccurrence(t.target.position);
      i && this.editor.changeDecorations(r => {
        i.activate(r, n), this.activeLinkDecorationId = i.decorationId;
      });
    } else this.cleanUpActiveLinkDecoration();
  }
  cleanUpActiveLinkDecoration() {
    const t = this.editor.getOption(79) === "altKey";
    if (this.activeLinkDecorationId) {
      const e = this.currentOccurrences[this.activeLinkDecorationId];
      e && this.editor.changeDecorations(n => {
        e.deactivate(n, t);
      }), this.activeLinkDecorationId = null;
    }
  }
  onEditorMouseUp(t) {
    if (!this.isEnabled(t)) return;
    const e = this.getLinkOccurrence(t.target.position);
    e && this.openLinkOccurrence(e, t.hasSideBySideModifier, !0);
  }
  openLinkOccurrence(t, e, n = !1) {
    if (!this.openerService) return;
    const {
      link: i
    } = t;
    i.resolve(Qs.None).then(r => {
      if (typeof r == "string" && this.editor.hasModel()) {
        const s = this.editor.getModel().uri;
        if (s.scheme === Mt.file && r.startsWith(`${Mt.file}:`)) {
          const o = st.parse(r);
          if (o.scheme === Mt.file) {
            const a = UOe(o);
            let l = null;
            a.startsWith("/./") || a.startsWith("\\.\\") ? l = `.${a.substr(1)}` : (a.startsWith("//./") || a.startsWith("\\\\.\\")) && (l = `.${a.substr(2)}`), l && (r = js(s, l));
          }
        }
      }
      return this.openerService.open(r, {
        openToSide: e,
        fromUserGesture: n,
        allowContributedOpeners: !0,
        allowCommands: !0,
        fromWorkspace: !0,
        suppressLocalhostAutoOpenToast: n,
        githubLinkTelemetrySource: "editor_link"
      });
    }, r => {
      const s = r instanceof Error ? r.message : r;
      s === "invalid" ? this.notificationService.warn(D(1419, null, i.url.toString())) : s === "missing" ? this.notificationService.warn(D(1420, null)) : Sr(r);
    });
  }
  getLinkOccurrence(t) {
    if (!this.editor.hasModel() || !t) return null;
    const e = this.editor.getModel().getDecorationsInRange({
      startLineNumber: t.lineNumber,
      startColumn: t.column,
      endLineNumber: t.lineNumber,
      endColumn: t.column
    }, 0, !0);
    for (const n of e) {
      const i = this.currentOccurrences[n.id];
      if (i) return i;
    }
    return null;
  }
  isEnabled(t, e) {
    return !!(t.target.type === 6 && (t.hasTriggerModifier || e && e.keyCodeIsTriggerKey));
  }
  stop() {
    this.computeLinks.cancel(), this.activeLinksList && (this.activeLinksList?.dispose(), this.activeLinksList = null), this.computePromise && (this.computePromise.cancel(), this.computePromise = null);
  }
  dispose() {
    super.dispose(), this.stop();
  }
};
QDt.ID = "editor.linkDetector", QDt = Ae([F(1, oc), F(2, $r), F(3, Dd), F(4, E0e)], QDt);
var Ghb = {
    general: eg.register({
      description: "detected-link",
      stickiness: 1,
      collapseOnReplaceEdit: !0,
      inlineClassName: "detected-link"
    }),
    active: eg.register({
      description: "detected-link-active",
      stickiness: 1,
      collapseOnReplaceEdit: !0,
      inlineClassName: "detected-link-active"
    })
  },
  qhb = class too {
    static decoration(e, n) {
      return {
        range: e.range,
        options: too._getOptions(e, n, !1)
      };
    }
    static _getOptions(e, n, i) {
      const r = {
        ...(i ? Ghb.active : Ghb.general)
      };
      return r.hoverMessage = dvE(e, n), r;
    }
    constructor(e, n) {
      this.link = e, this.decorationId = n;
    }
    activate(e, n) {
      e.changeDecorationOptions(this.decorationId, too._getOptions(this.link, n, !0));
    }
    deactivate(e, n) {
      e.changeDecorationOptions(this.decorationId, too._getOptions(this.link, n, !1));
    }
  };
function dvE(t, e) {
  const n = t.url && /^command:/i.test(t.url.toString()),
    i = t.tooltip ? t.tooltip : D(n ? 1421 : 1422, null),
    r = D(e ? vr ? 1423 : 1424 : vr ? 1425 : 1426, null);
  if (t.url) {
    let s = "";
    if (/^command:/i.test(t.url.toString())) {
      const a = t.url.toString().match(/^command:([^?#]+)/);
      if (a) {
        const l = a[1];
        s = D(1427, null, l);
      }
    }
    return new zg("", !0).appendLink(t.url.toString(!0).replace(/ /g, "%20"), i, s).appendMarkdown(` (${r})`);
  } else return new zg().appendText(`${i} (${r})`);
}
var hvE = class extends xu {
  constructor() {
    super({
      id: "editor.action.openLink",
      label: xt(1428, "Open Link"),
      precondition: void 0
    });
  }
  run(t, e) {
    const n = QDt.get(e);
    if (!n || !e.hasModel()) return;
    const i = e.getSelections();
    for (const r of i) {
      const s = n.getLinkOccurrence(r.getEndPosition());
      s && n.openLinkOccurrence(s, !1);
    }
  }
};
nv(QDt.ID, QDt, 1), Il(hvE), E(), Ve(), Fd();
var zhb = class Gpy extends at {
  constructor(e) {
    super(), this._editor = e, this._register(this._editor.onMouseDown(n => {
      const i = this._editor.getOption(122);
      i >= 0 && n.target.type === 6 && n.target.position.column >= i && this._editor.updateOptions({
        stopRenderingLineAfter: -1
      });
    }));
  }
  static get(e) {
    return e.getContribution(Gpy.ID);
  }
};
zhb.ID = "editor.contrib.longLinesHelper";
var Vhb = zhb;
nv(Vhb.ID, Vhb, 2), E(), gD(), Xn(), Oa(), Ve(), Sz(), Fd(), fKo(), Js(), wy(), hf(), iqt(), Lt(), ss(), Vi(), Bf(), E(), Jw(), AC(), Ey(), Lt(), Ip(), jl();
var pvE = bn("editor.wordHighlightBackground", {
  dark: "#575757B8",
  light: "#57575740",
  hcDark: null,
  hcLight: null
}, D(1696, null), !0);
bn("editor.wordHighlightStrongBackground", {
  dark: "#004972B8",
  light: "#0e639c40",
  hcDark: null,
  hcLight: null
}, D(1697, null), !0), bn("editor.wordHighlightTextBackground", pvE, D(1698, null), !0);
var mvE = bn("editor.wordHighlightBorder", {
  light: null,
  dark: null,
  hcDark: xk,
  hcLight: xk
}, D(1699, null));
bn("editor.wordHighlightStrongBorder", {
  light: null,
  dark: null,
  hcDark: xk,
  hcLight: xk
}, D(1700, null)), bn("editor.wordHighlightTextBorder", mvE, D(1701, null));
var fvE = bn("editorOverviewRuler.wordHighlightForeground", "#A0A0A0CC", D(1702, null), !0),
  gvE = bn("editorOverviewRuler.wordHighlightStrongForeground", "#C0A0C0CC", D(1703, null), !0),
  vvE = bn("editorOverviewRuler.wordHighlightTextForeground", Fai, D(1704, null), !0),
  _vE = eg.register({
    description: "word-highlight-strong",
    stickiness: 1,
    className: "wordHighlightStrong",
    overviewRuler: {
      color: jI(gvE),
      position: aO.Center
    },
    minimap: {
      color: jI(Bai),
      position: 1
    }
  }),
  bvE = eg.register({
    description: "word-highlight-text",
    stickiness: 1,
    className: "wordHighlightText",
    overviewRuler: {
      color: jI(vvE),
      position: aO.Center
    },
    minimap: {
      color: jI(Bai),
      position: 1
    }
  }),
  yvE = eg.register({
    description: "selection-highlight-overview",
    stickiness: 1,
    className: "selectionHighlight",
    overviewRuler: {
      color: jI(Fai),
      position: aO.Center
    },
    minimap: {
      color: jI(Bai),
      position: 1
    }
  }),
  SvE = eg.register({
    description: "selection-highlight",
    stickiness: 1,
    className: "selectionHighlight"
  }),
  kvE = eg.register({
    description: "word-highlight",
    stickiness: 1,
    className: "wordHighlight",
    overviewRuler: {
      color: jI(fvE),
      position: aO.Center
    },
    minimap: {
      color: jI(Bai),
      position: 1
    }
  });
function wvE(t) {
  return t === R_n.Write ? _vE : t === R_n.Text ? bvE : kvE;
}
function CvE(t) {
  return t ? SvE : yvE;
}
Yte((t, e) => {
  const n = t.getColor(BKo);
  n && e.addRule(`.monaco-editor .selectionHighlight { background-color: ${n.transparent(.5)}; }`);
}), kt();
function ZDt(t, e) {
  const n = e.filter(i => !t.find(r => r.equals(i)));
  if (n.length >= 1) {
    const i = n.map(s => `line ${s.viewState.position.lineNumber} column ${s.viewState.position.column}`).join(", "),
      r = n.length === 1 ? D(1430, null, i) : D(1431, null, i);
    nhe(r);
  }
}