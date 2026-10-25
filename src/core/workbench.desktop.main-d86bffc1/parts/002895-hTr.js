async function hTr(e, t, n, i) {
  const {
    notebookEditor: r
  } = t;
  if (r.hasModel() && !r.isReadOnly) {
    if (t.ui && t.cell) {
      const {
        cell: s
      } = t;
      if (s.cellKind === e) return;
      const o = s.getText(),
        a = r.getCellIndex(s);
      n === void 0 && (n = (r.activeKernel?.supportedLanguages ?? [])[0] ?? ky), r.textModel.applyEdits([{
        editType: 1,
        index: a,
        count: 1,
        cells: [{
          cellKind: e,
          source: o,
          language: n,
          mime: i ?? s.mime,
          outputs: s.model.outputs,
          metadata: s.metadata
        }]
      }], !0, {
        kind: s_.Index,
        focus: r.getFocus(),
        selections: r.getSelections()
      }, () => ({
        kind: s_.Index,
        focus: r.getFocus(),
        selections: r.getSelections()
      }), void 0, !0);
      const c = r.cellAt(a);
      await r.focusNotebookCell(c, s.getEditState() === X_.Editing ? "editor" : "container");
    } else if (t.selectedCells) {
      const s = t.selectedCells,
        o = [];
      s.forEach(a => {
        if (a.cellKind === e) return;
        const c = a.getText(),
          l = r.getCellIndex(a);
        n === void 0 && (n = (r.activeKernel?.supportedLanguages ?? [])[0] ?? ky), o.push({
          editType: 1,
          index: l,
          count: 1,
          cells: [{
            cellKind: e,
            source: c,
            language: n,
            mime: i ?? a.mime,
            outputs: a.model.outputs,
            metadata: a.metadata
          }]
        });
      }), r.textModel.applyEdits(o, !0, {
        kind: s_.Index,
        focus: r.getFocus(),
        selections: r.getSelections()
      }, () => ({
        kind: s_.Index,
        focus: r.getFocus(),
        selections: r.getSelections()
      }), void 0, !0);
    }
  }
}
function lZS(e, t) {
  const n = e.textModel,
    i = e.getSelections(),
    r = e.getCellIndex(t),
    s = i.find(a => a.start <= r && r < a.end),
    o = !e.isReadOnly || n.viewType === "interactive";
  if (s) {
    const a = i.reverse().map(l => ({
        editType: 1,
        index: l.start,
        count: l.end - l.start,
        cells: []
      })),
      c = s.end >= e.getLength() ? void 0 : e.cellAt(s.end);
    n.applyEdits(a, !0, {
      kind: s_.Index,
      focus: e.getFocus(),
      selections: e.getSelections()
    }, () => {
      if (c) {
        const l = n.cells.findIndex(u => u.handle === c.handle);
        return {
          kind: s_.Index,
          focus: {
            start: l,
            end: l + 1
          },
          selections: [{
            start: l,
            end: l + 1
          }]
        };
      } else if (n.length) {
        const l = n.length - 1;
        return {
          kind: s_.Index,
          focus: {
            start: l,
            end: l + 1
          },
          selections: [{
            start: l,
            end: l + 1
          }]
        };
      } else return {
        kind: s_.Index,
        focus: {
          start: 0,
          end: 0
        },
        selections: [{
          start: 0,
          end: 0
        }]
      };
    }, void 0, o);
  } else {
    const a = e.getFocus(),
      c = [{
        editType: 1,
        index: r,
        count: 1,
        cells: []
      }],
      l = [];
    for (let u = 0; u < i.length; u++) {
      const h = i[u];
      h.end <= r ? l.push(h) : h.start > r ? l.push({
        start: h.start - 1,
        end: h.end - 1
      }) : l.push({
        start: r,
        end: r + 1
      });
    }
    if (e.cellAt(a.start) === t) {
      const u = a.end === n.length ? {
        start: a.start - 1,
        end: a.end - 1
      } : a;
      n.applyEdits(c, !0, {
        kind: s_.Index,
        focus: e.getFocus(),
        selections: e.getSelections()
      }, () => ({
        kind: s_.Index,
        focus: u,
        selections: l
      }), void 0, o);
    } else {
      const u = a.start > r ? {
        start: a.start - 1,
        end: a.end - 1
      } : a;
      n.applyEdits(c, !0, {
        kind: s_.Index,
        focus: e.getFocus(),
        selections: e.getSelections()
      }, () => ({
        kind: s_.Index,
        focus: u,
        selections: l
      }), void 0, o);
    }
  }
}
async function P1m(e, t) {
  if (!e.notebookEditor.hasModel()) return;
  const n = e.notebookEditor,
    i = n.textModel;
  if (n.isReadOnly) return;
  let r;
  if (e.cell) {
    const s = n.getCellIndex(e.cell);
    r = {
      start: s,
      end: s + 1
    };
  } else {
    const s = n.getSelections();
    r = yUn(n, s)[0];
  }
  if (!(!r || r.start === r.end)) if (t === "up") {
    if (r.start === 0) return;
    const s = r.start - 1,
      o = {
        start: r.start - 1,
        end: r.end - 1
      },
      a = e.notebookEditor.getFocus(),
      c = J3o(r, a) ? {
        start: a.start - 1,
        end: a.end - 1
      } : {
        start: r.start - 1,
        end: r.start
      };
    i.applyEdits([{
      editType: 6,
      index: s,
      length: 1,
      newIdx: r.end - 1
    }], !0, {
      kind: s_.Index,
      focus: n.getFocus(),
      selections: n.getSelections()
    }, () => ({
      kind: s_.Index,
      focus: c,
      selections: [o]
    }), void 0, !0);
    const l = n.getSelections()[0] ?? n.getFocus();
    n.revealCellRangeInView(l);
  } else {
    if (r.end >= i.length) return;
    const s = r.end,
      o = {
        start: r.start + 1,
        end: r.end + 1
      },
      a = n.getFocus(),
      c = J3o(r, a) ? {
        start: a.start + 1,
        end: a.end + 1
      } : {
        start: r.start + 1,
        end: r.start + 2
      };
    i.applyEdits([{
      editType: 6,
      index: s,
      length: 1,
      newIdx: r.start
    }], !0, {
      kind: s_.Index,
      focus: n.getFocus(),
      selections: n.getSelections()
    }, () => ({
      kind: s_.Index,
      focus: c,
      selections: [o]
    }), void 0, !0);
    const l = n.getSelections()[0] ?? n.getFocus();
    n.revealCellRangeInView(l);
  }
}
async function L1m(e, t) {
  const n = e.notebookEditor;
  if (!n.hasModel()) return;
  const i = n.textModel;
  if (n.isReadOnly) return;
  let r;
  if (e.ui) {
    const s = e.cell,
      o = n.getCellIndex(s);
    r = {
      start: o,
      end: o + 1
    };
  } else {
    const s = n.getSelections();
    r = yUn(n, s)[0];
  }
  if (!(!r || r.start === r.end)) if (t === "up") {
    const s = n.getFocus(),
      o = n.getSelections();
    i.applyEdits([{
      editType: 1,
      index: r.end,
      count: 0,
      cells: cne([r]).map(a => LRt(n.cellAt(a).model))
    }], !0, {
      kind: s_.Index,
      focus: s,
      selections: o
    }, () => ({
      kind: s_.Index,
      focus: s,
      selections: o
    }), void 0, !0);
  } else {
    const s = n.getFocus(),
      o = n.getSelections(),
      c = cne([r]).map(p => LRt(n.cellAt(p).model)).length,
      l = e.ui ? s : {
        start: s.start + c,
        end: s.end + c
      },
      u = e.ui ? o : [{
        start: r.start + c,
        end: r.end + c
      }];
    i.applyEdits([{
      editType: 1,
      index: r.end,
      count: 0,
      cells: cne([r]).map(p => LRt(n.cellAt(p).model))
    }], !0, {
      kind: s_.Index,
      focus: s,
      selections: o
    }, () => ({
      kind: s_.Index,
      focus: l,
      selections: u
    }), void 0, !0);
    const h = n.getSelections()[0] ?? n.getFocus();
    n.revealCellRangeInView(h);
  }
}
async function uZS(e, t, n) {
  const i = n.notebookEditor;
  if (i.isReadOnly) return;
  const r = [],
    s = [];
  for (const h of i.getSelections()) s.push(...i.getCellsInRange(h));
  if (s.length <= 1) return;
  const o = s[0].cellKind;
  if (!s.every(h => h.cellKind === o)) {
    const h = k(7992, null);
    return t.warn(h);
  }
  const c = s[0],
    l = s.map(h => h.getText()).join(c.textBuffer.getEOL()),
    u = i.getSelections()[0];
  r.push(new Ype(i.textModel.uri, {
    editType: 1,
    index: u.start,
    count: u.end - u.start,
    cells: [{
      cellKind: c.cellKind,
      source: l,
      language: c.language,
      mime: c.mime,
      outputs: c.model.outputs,
      metadata: c.metadata
    }]
  }));
  for (const h of i.getSelections().slice(1)) r.push(new Ype(i.textModel.uri, {
    editType: 1,
    index: h.start,
    count: h.end - h.start,
    cells: []
  }));
  r.length && (await e.apply(r, {
    quotableLabel: k(7993, null)
  }));
}
async function N1m(e, t, n, i) {
  if (e.isReadOnly) return null;
  const r = e.textModel,
    s = e.getCellsInRange(t);
  if (!s.length || t.start === 0 && n === "above" || t.end === r.length && n === "below") return null;
  for (let o = 0; o < s.length; o++) {
    const a = s[o];
    if (i && a.cellKind !== i) return null;
  }
  if (n === "above") {
    const o = e.cellAt(t.start - 1);
    if (i && o.cellKind !== i) return null;
    const a = s.map(u => (u.textBuffer.getEOL() ?? "") + u.getText()).join(""),
      c = o.textBuffer.getLineCount(),
      l = o.textBuffer.getLineLength(c);
    return {
      edits: [new zM(o.uri, {
        range: new _t(c, l + 1, c, l + 1),
        text: a
      }), new Ype(r.uri, {
        editType: 1,
        index: t.start,
        count: t.end - t.start,
        cells: []
      })],
      cell: o,
      endFocus: {
        start: t.start - 1,
        end: t.start
      },
      endSelections: [{
        start: t.start - 1,
        end: t.start
      }]
    };
  } else {
    const o = e.cellAt(t.end);
    if (i && o.cellKind !== i) return null;
    const a = s[0],
      l = [...s.slice(1), o].map(p => (p.textBuffer.getEOL() ?? "") + p.getText()).join(""),
      u = a.textBuffer.getLineCount(),
      h = a.textBuffer.getLineLength(u);
    return {
      edits: [new zM(a.uri, {
        range: new _t(u, h + 1, u, h + 1),
        text: l
      }), new Ype(r.uri, {
        editType: 1,
        index: t.start + 1,
        count: t.end - t.start,
        cells: []
      })],
      cell: a,
      endFocus: {
        start: t.start,
        end: t.start + 1
      },
      endSelections: [{
        start: t.start,
        end: t.start + 1
      }]
    };
  }
}
async function O1m(e, t, n) {
  const i = t.notebookEditor,
    r = i.textModel,
    s = i.getViewModel();
  let o = null;
  if (t.ui) {
    const a = t.cell.focusMode,
      c = i.getCellIndex(t.cell);
    if (o = await N1m(i, {
      start: c,
      end: c + 1
    }, n), !o) return;
    await e.apply(o?.edits, {
      quotableLabel: "Join Notebook Cells"
    }), s.updateSelectionsState({
      kind: s_.Index,
      focus: o.endFocus,
      selections: o.endSelections
    }), o.cell.updateEditState(X_.Editing, "joinCellsWithSurrounds"), i.revealCellRangeInView(i.getFocus()), a === Qw.Editor && (o.cell.focusMode = Qw.Editor);
  } else {
    const a = i.getSelections();
    if (!a.length) return;
    const c = i.getFocus(),
      l = i.cellAt(c.start)?.focusMode,
      u = [];
    let h = null;
    const p = [];
    for (let f = a.length - 1; f >= 0; f--) {
      const v = a[f],
        b = J3o(v, c);
      if (v.end >= r.length && n === "below" || v.start === 0 && n === "above") {
        b && (h = i.cellAt(c.start)), p.push(...i.getCellsInRange(v));
        continue;
      }
      const y = await N1m(i, v, n);
      if (!y) return;
      u.push(...y.edits), p.push(y.cell), b && (h = y.cell);
    }
    if (!u.length || !h || !p.length) return;
    await e.apply(u, {
      quotableLabel: "Join Notebook Cells"
    }), p.forEach(f => {
      f.updateEditState(X_.Editing, "joinCellsWithSurrounds");
    }), s.updateSelectionsState({
      kind: s_.Handle,
      primary: h.handle,
      selections: p.map(f => f.handle)
    }), i.revealCellRangeInView(i.getFocus());
    const g = i.cellAt(i.getFocus().start);
    l === Qw.Editor && g && (g.focusMode = Qw.Editor);
  }
}
function dZS(e, t) {
  const n = [],
    i = t.getLineCount(),
    r = a => t.getLineLength(a);
  e = e.sort((a, c) => {
    const l = a.lineNumber - c.lineNumber,
      u = a.column - c.column;
    return l !== 0 ? l : u;
  });
  for (let a of e) r(a.lineNumber) + 1 === a.column && a.column !== 1 && a.lineNumber < i && (a = new Yn(a.lineNumber + 1, 1)), hZS(n, a);
  if (n.length === 0) return null;
  const s = new Yn(1, 1),
    o = new Yn(i, r(i) + 1);
  return [s, ...n, o];
}
function hZS(e, t) {
  const n = e.length > 0 ? e[e.length - 1] : void 0;
  (!n || n.lineNumber !== t.lineNumber || n.column !== t.column) && e.push(t);
}
function pZS(e, t) {
  const n = dZS(t, e.textBuffer);
  if (!n) return null;
  const i = [];
  for (let r = 1; r < n.length; r++) {
    const s = n[r - 1],
      o = n[r];
    i.push(e.textBuffer.getValueInRange(new _t(s.lineNumber, s.column, o.lineNumber, o.column), 0));
  }
  return i;
}
function URt(e, t, n, i, r = "above", s = "", o = !1, a) {
  const c = t.getViewModel(),
    l = t.activeKernel;
  if (c.options.isReadOnly) return null;
  const u = t.cellAt(n),
    h = o ? c.getNextVisibleCellIndex(n) : n + 1;
  let p;
  if (i === eu.Code) {
    const f = l?.supportedLanguages ?? e.getRegisteredLanguageIds(),
      v = f[0] || ky;
    if (u?.cellKind === eu.Code) p = u.language;else if (u?.cellKind === eu.Markup) {
      const b = c.nearestCodeCellIndex(n);
      b > -1 ? p = c.cellAt(b).language : p = v;
    } else if (!u && c.length === 0) {
      const b = a?.getKernels(c.notebookDocument);
      b?.all.length ? p = b.all[0].supportedLanguages[0] || v : p = v;
    } else u === void 0 && r === "above" ? p = c.viewCells.find(b => b.cellKind === eu.Code)?.language || v : p = v;
    f.includes(p) || (p = v);
  } else p = "markdown";
  return mZS(c, u ? r === "above" ? n : h : n, s, p, i, void 0, [], !0, !0);
}
function mZS(e, t, n, i, r, s, o, a, c) {
  const l = {
    kind: s_.Index,
    focus: {
      start: t,
      end: t + 1
    },
    selections: [{
      start: t,
      end: t + 1
    }]
  };
  return e.notebookDocument.applyEdits([{
    editType: 1,
    index: t,
    count: 0,
    cells: [{
      cellKind: r,
      language: i,
      mime: void 0,
      outputs: o,
      metadata: s,
      source: n
    }]
  }], a, {
    kind: s_.Index,
    focus: e.getFocus(),
    selections: e.getSelections()
  }, () => l, void 0, c && !e.options.isReadOnly), e.cellAt(t);
}
dd();
var gZS = "notebook.cell.insertCodeCellAbove",
  pTr = "notebook.cell.insertCodeCellBelow",
  fZS = "notebook.cell.insertCodeCellAboveAndFocusContainer",
  vZS = "notebook.cell.insertCodeCellBelowAndFocusContainer",
  TSa = "notebook.cell.insertCodeCellAtTop",
  _ZS = "notebook.cell.insertMarkdownCellAbove",
  ESa = "notebook.cell.insertMarkdownCellBelow",
  F1m = "notebook.cell.insertMarkdownCellAtTop";
function bZS(e, t, n, i, r) {
  let s = null;
  t.ui && t.notebookEditor.focus();
  const o = e.get(gc),
    a = e.get(Got);
  if (t.cell) {
    const c = t.notebookEditor.getCellIndex(t.cell);
    s = URt(o, t.notebookEditor, c, n, i, void 0, !0, a);
  } else {
    const c = t.notebookEditor.getFocus(),
      l = Math.max(c.end - 1, 0);
    s = URt(o, t.notebookEditor, l, n, i, void 0, !0, a);
  }
  return s;
}
var Pnn = class extends Y4 {
  constructor(e, t, n, i) {
    super(e), this.kind = t, this.direction = n, this.focusEditor = i;
  }
  async runWithContext(e, t) {
    const n = await bZS(e, t, this.kind, this.direction, this.focusEditor);
    n && (await t.notebookEditor.focusNotebookCell(n, this.focusEditor ? "editor" : "container"));
  }
};
Ye(class extends Pnn {
  constructor() {
    super({
      id: gZS,
      title: k(8050, null),
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.Enter,
        when: he.and(R9, VU.toNegated()),
        weight: 200
      },
      menu: {
        id: Le.NotebookCellInsert,
        order: 0
      }
    }, eu.Code, "above", !0);
  }
}), Ye(class extends Pnn {
  constructor() {
    super({
      id: fZS,
      title: k(8051, null)
    }, eu.Code, "above", !1);
  }
}), Ye(class extends Pnn {
  constructor() {
    super({
      id: pTr,
      title: k(8052, null),
      keybinding: {
        primary: Me.CtrlCmd | ve.Enter,
        when: he.and(R9, VU.toNegated()),
        weight: 200
      },
      menu: {
        id: Le.NotebookCellInsert,
        order: 1
      }
    }, eu.Code, "below", !0);
  }
}), Ye(class extends Pnn {
  constructor() {
    super({
      id: vZS,
      title: k(8053, null)
    }, eu.Code, "below", !1);
  }
}), Ye(class extends Pnn {
  constructor() {
    super({
      id: _ZS,
      title: k(8054, null),
      menu: {
        id: Le.NotebookCellInsert,
        order: 2
      }
    }, eu.Markup, "above", !0);
  }
}), Ye(class extends Pnn {
  constructor() {
    super({
      id: ESa,
      title: k(8055, null),
      menu: {
        id: Le.NotebookCellInsert,
        order: 3
      }
    }, eu.Markup, "below", !0);
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: TSa,
      title: k(8056, null),
      f1: !1
    });
  }
  async run(t, n) {
    n = n ?? this.getEditorContextFromArgsOrActive(t), n && this.runWithContext(t, n);
  }
  async runWithContext(t, n) {
    const i = t.get(gc),
      r = t.get(Got),
      s = URt(i, n.notebookEditor, 0, eu.Code, "above", void 0, !0, r);
    s && (await n.notebookEditor.focusNotebookCell(s, "editor"));
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: F1m,
      title: k(8057, null),
      f1: !1
    });
  }
  async run(t, n) {
    n = n ?? this.getEditorContextFromArgsOrActive(t), n && this.runWithContext(t, n);
  }
  async runWithContext(t, n) {
    const i = t.get(gc),
      r = t.get(Got),
      s = URt(i, n.notebookEditor, 0, eu.Markup, "above", void 0, !0, r);
    s && (await n.notebookEditor.focusNotebookCell(s, "editor"));
  }
}), Fn.appendMenuItem(Le.NotebookCellBetween, {
  command: {
    id: pTr,
    title: k(8058, null)
  },
  order: 0,
  group: "inline",
  when: he.and(Zx.isEqualTo(!0), he.notEquals("config.notebook.experimental.insertToolbarAlignment", "left"))
}), Fn.appendMenuItem(Le.NotebookCellBetween, {
  command: {
    id: pTr,
    title: k(8059, null),
    icon: Oe.add
  },
  order: 0,
  group: "inline",
  when: he.and(Zx.isEqualTo(!0), he.equals("config.notebook.experimental.insertToolbarAlignment", "left"))
}), Fn.appendMenuItem(Le.NotebookToolbar, {
  command: {
    id: pTr,
    title: k(8060, null),
    tooltip: k(8061, null)
  },
  order: -5,
  group: "navigation/add",
  when: he.and(Zx.isEqualTo(!0), he.notEquals("config.notebook.insertToolbarLocation", "betweenCells"), he.notEquals("config.notebook.insertToolbarLocation", "hidden"))
}), Fn.appendMenuItem(Le.NotebookCellListTop, {
  command: {
    id: TSa,
    title: k(8062, null)
  },
  order: 0,
  group: "inline",
  when: he.and(Zx.isEqualTo(!0), he.notEquals("config.notebook.experimental.insertToolbarAlignment", "left"))
}), Fn.appendMenuItem(Le.NotebookCellListTop, {
  command: {
    id: TSa,
    title: k(8063, null),
    icon: Oe.add
  },
  order: 0,
  group: "inline",
  when: he.and(Zx.isEqualTo(!0), he.equals("config.notebook.experimental.insertToolbarAlignment", "left"))
}), Fn.appendMenuItem(Le.NotebookCellBetween, {
  command: {
    id: ESa,
    title: k(8064, null)
  },
  order: 1,
  group: "inline",
  when: he.and(Zx.isEqualTo(!0), he.notEquals("config.notebook.experimental.insertToolbarAlignment", "left"))
}), Fn.appendMenuItem(Le.NotebookToolbar, {
  command: {
    id: ESa,
    title: k(8065, null),
    tooltip: k(8066, null)
  },
  order: -5,
  group: "navigation/add",
  when: he.and(Zx.isEqualTo(!0), he.notEquals("config.notebook.insertToolbarLocation", "betweenCells"), he.notEquals("config.notebook.insertToolbarLocation", "hidden"), he.notEquals(`config.${Kr.globalToolbarShowLabel}`, !1), he.notEquals(`config.${Kr.globalToolbarShowLabel}`, "never"))
}), Fn.appendMenuItem(Le.NotebookCellListTop, {
  command: {
    id: F1m,
    title: k(8067, null)
  },
  order: 1,
  group: "inline",
  when: he.and(Zx.isEqualTo(!0), he.notEquals("config.notebook.experimental.insertToolbarAlignment", "left"))
}), I(), Ag(), Hr(), Ui(), El(), ut(), ni(), Sn(), dn(), Kg(), I(), Si(), ut(), hh();
var ISa = Fi("notebook-kernel-select", Oe.serverEnvironment, k(8293, null)),
  Lnn = Fi("notebook-execute", Oe.play, k(8294, null)),
  yZS = Fi("notebook-execute-above", Oe.runAbove, k(8295, null)),
  SZS = Fi("notebook-execute-below", Oe.runBelow, k(8296, null)),
  kZS = Fi("notebook-stop", Oe.primitiveSquare, k(8297, null)),
  wZS = Fi("notebook-delete-cell", Oe.trash, k(8298, null)),
  $IC = Fi("notebook-execute-all", Oe.runAll, k(8299, null)),
  CZS = Fi("notebook-edit", Oe.pencil, k(8300, null)),
  TZS = Fi("notebook-stop-edit", Oe.check, k(8301, null)),
  EZS = Fi("notebook-move-up", Oe.arrowUp, k(8302, null)),
  IZS = Fi("notebook-move-down", Oe.arrowDown, k(8303, null)),
  xZS = Fi("notebook-clear", Oe.clearAll, k(8304, null)),
  AZS = Fi("notebook-split-cell", Oe.splitVertical, k(8305, null)),
  B1m = Fi("notebook-state-success", Oe.check, k(8306, null)),
  U1m = Fi("notebook-state-error", Oe.error, k(8307, null)),
  $1m = Fi("notebook-state-pending", Oe.clock, k(8308, null)),
  $Ge = Fi("notebook-state-executing", Oe.sync, k(8309, null)),
  H1m = Fi("notebook-collapsed", Oe.chevronRight, k(8310, null)),
  W1m = Fi("notebook-expanded", Oe.chevronDown, k(8311, null)),
  RZS = Fi("notebook-open-as-text", Oe.fileCode, k(8312, null)),
  $Rt = Fi("notebook-revert", Oe.discard, k(8313, null)),
  MZS = Fi("notebook-diff-cell-toggle-whitespace", Oe.whitespace, k(8314, null)),
  DZS = Fi("notebook-render-output", Oe.preview, k(8315, null)),
  G1m = Fi("notebook-mimetype", Oe.code, k(8316, null)),
  j1m = Fi("notebook-copy", Oe.copy, k(8317, null)),
  PZS = Fi("notebook-diff-editor-previous-change", Oe.arrowUp, k(8318, null)),
  LZS = Fi("notebook-diff-editor-next-change", Oe.arrowDown, k(8319, null)),
  NZS = Fi("variables-view-icon", Oe.variableGroup, k(8320, null));
dd(), ZZ(), Gc(), $i();
var OZS = "notebook.execute",
  FZS = "notebook.cancelExecution",
  BZS = "notebook.interruptExecution",
  UZS = "notebook.cell.cancelExecution",
  $ZS = "notebook.cell.executeAndFocusContainer",
  V1m = "notebook.cell.executeAndSelectBelow",
  q1m = "notebook.cell.executeAndInsertBelow",
  HZS = "notebook.cell.executeCellAndBelow",
  WZS = "notebook.cell.executeCellsAbove",
  GZS = "notebook.renderAllMarkdownCells",
  jZS = "notebook.revealRunningCell",
  VZS = "notebook.revealLastFailedCell",
  HRt = he.and(NQ.isEqualTo("code"), he.or(he.greater(lTr.key, 0), he.greater(SSa.key, 0), x1m)),
  _Yn = he.and(HRt, T1m.toNegated()),
  qZS = he.and(NQ.isEqualTo("markup"));
function z1m(e) {
  for (let t = 0; t < e.notebookEditor.getLength(); t++) {
    const n = e.notebookEditor.cellAt(t);
    n.cellKind === eu.Markup && n.updateEditState(X_.Preview, "renderAllMarkdownCells");
  }
}
async function mTr(e, t) {
  const n = e.activeGroup;
  if (n && n.activeEditor && n.pinEditor(n.activeEditor), t.ui && t.cell) {
    if (await t.notebookEditor.executeNotebookCells(ba.single(t.cell)), t.autoReveal) {
      const r = t.notebookEditor.getCellIndex(t.cell);
      t.notebookEditor.revealCellRangeInView({
        start: r,
        end: r + 1
      });
    }
  } else if (t.selectedCells?.length || t.cell) {
    const r = t.selectedCells?.length ? t.selectedCells : [t.cell];
    await t.notebookEditor.executeNotebookCells(r);
    const s = r[0];
    if (s && t.autoReveal) {
      const o = t.notebookEditor.getCellIndex(s);
      t.notebookEditor.revealCellRangeInView({
        start: o,
        end: o + 1
      });
    }
  }
  let i;
  for (const [, r] of t.notebookEditor.codeEditors) if (xc(r.getModel()?.uri, (t.cell ?? t.selectedCells?.[0])?.uri)) {
    i = r;
    break;
  }
}
Ye(class extends Y4 {
  constructor() {
    super({
      id: GZS,
      title: k(8025, null)
    });
  }
  async runWithContext(t, n) {
    z1m(n);
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: OZS,
      title: k(8026, null),
      metadata: {
        description: k(8027, null),
        args: [{
          name: "uri",
          description: "The document uri"
        }]
      },
      menu: [{
        id: Le.EditorTitle,
        order: -1,
        group: "navigation",
        when: he.and(IT, he.or(UGe.toNegated(), FGe.toNegated()), he.notEquals("config.notebook.globalToolbar", !0))
      }, {
        id: Le.NotebookToolbar,
        order: -1,
        group: "navigation/execute",
        when: he.and(he.or(UGe.toNegated(), FGe.toNegated()), he.and(FGe, UGe.toNegated())?.negate(), he.equals("config.notebook.globalToolbar", !0))
      }]
    });
  }
  getEditorContextFromArgsOrActive(t, n) {
    return kSa(t, n) ?? dTr(t.get(hn));
  }
  async runWithContext(t, n) {
    z1m(n);
    const r = t.get(hn).getEditors(0).find(o => o.editor instanceof BC && o.editor.viewType === n.notebookEditor.textModel.viewType && o.editor.resource.toString() === n.notebookEditor.textModel.uri.toString()),
      s = t.get(ys);
    return r && s.getGroup(r.groupId)?.pinEditor(r.editor), n.notebookEditor.executeNotebookCells();
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: pXh,
      precondition: _Yn,
      title: k(8028, null),
      keybinding: {
        when: R9,
        primary: Me.WinCtrl | ve.Enter,
        win: {
          primary: Me.CtrlCmd | Me.Alt | ve.Enter
        },
        weight: v7
      },
      menu: {
        id: Le.NotebookCellExecutePrimary,
        when: _Yn,
        group: "inline"
      },
      metadata: {
        description: k(8029, null),
        args: CSa
      },
      icon: Lnn
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    const i = t.get(ys);
    n.ui && (await n.notebookEditor.focusNotebookCell(n.cell, "container", {
      skipReveal: !0
    })), await mTr(i, n);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: WZS,
      precondition: HRt,
      title: k(8030, null),
      menu: [{
        id: Le.NotebookCellExecute,
        when: he.and(HRt, he.equals(`config.${Kr.consolidatedRunButton}`, !0))
      }, {
        id: Le.NotebookCellTitle,
        order: 2,
        group: oct,
        when: he.and(HRt, he.equals(`config.${Kr.consolidatedRunButton}`, !1))
      }],
      icon: yZS
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    let i;
    if (n.ui ? (i = n.notebookEditor.getCellIndex(n.cell), await n.notebookEditor.focusNotebookCell(n.cell, "container", {
      skipReveal: !0
    })) : i = Math.min(...n.selectedCells.map(r => n.notebookEditor.getCellIndex(r))), typeof i == "number") {
      const r = {
          start: 0,
          end: i
        },
        s = n.notebookEditor.getCellsInRange(r);
      n.notebookEditor.executeNotebookCells(s);
    }
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: HZS,
      precondition: HRt,
      title: k(8031, null),
      menu: [{
        id: Le.NotebookCellExecute,
        when: he.and(HRt, he.equals(`config.${Kr.consolidatedRunButton}`, !0))
      }, {
        id: Le.NotebookCellTitle,
        order: 3,
        group: oct,
        when: he.and(HRt, he.equals(`config.${Kr.consolidatedRunButton}`, !1))
      }],
      icon: SZS
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    let i;
    if (n.ui ? (i = n.notebookEditor.getCellIndex(n.cell), await n.notebookEditor.focusNotebookCell(n.cell, "container", {
      skipReveal: !0
    })) : i = Math.min(...n.selectedCells.map(r => n.notebookEditor.getCellIndex(r))), typeof i == "number") {
      const r = {
          start: i,
          end: n.notebookEditor.getLength()
        },
        s = n.notebookEditor.getCellsInRange(r);
      n.notebookEditor.executeNotebookCells(s);
    }
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: $ZS,
      precondition: _Yn,
      title: k(8032, null),
      metadata: {
        description: k(8033, null),
        args: CSa
      },
      icon: Lnn
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    const i = t.get(ys);
    if (n.ui) await n.notebookEditor.focusNotebookCell(n.cell, "container", {
      skipReveal: !0
    });else {
      const r = n.selectedCells[0];
      r && (await n.notebookEditor.focusNotebookCell(r, "container", {
        skipReveal: !0
      }));
    }
    await mTr(i, n);
  }
});
var K1m = he.or(he.equals(aTr.key, "executing"), he.equals(aTr.key, "pending"));
Ye(class extends _7 {
  constructor() {
    super({
      id: UZS,
      precondition: K1m,
      title: k(8034, null),
      icon: kZS,
      menu: {
        id: Le.NotebookCellExecutePrimary,
        when: K1m,
        group: "inline"
      },
      metadata: {
        description: k(8035, null),
        args: [{
          name: "options",
          description: "The cell range options",
          schema: {
            type: "object",
            required: ["ranges"],
            properties: {
              ranges: {
                type: "array",
                items: [{
                  type: "object",
                  required: ["start", "end"],
                  properties: {
                    start: {
                      type: "number"
                    },
                    end: {
                      type: "number"
                    }
                  }
                }]
              },
              document: {
                type: "object",
                description: "The document uri"
              }
            }
          }
        }]
      }
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    return n.ui ? (await n.notebookEditor.focusNotebookCell(n.cell, "container", {
      skipReveal: !0
    }), n.notebookEditor.cancelNotebookCells(ba.single(n.cell))) : n.notebookEditor.cancelNotebookCells(n.selectedCells);
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: V1m,
      precondition: he.or(_Yn, NQ.isEqualTo("markup")),
      title: k(8036, null),
      keybinding: {
        when: R9,
        primary: Me.Shift | ve.Enter,
        weight: v7
      }
    });
  }
  async runWithContext(t, n) {
    const i = t.get(ys),
      r = n.notebookEditor.getCellIndex(n.cell);
    if (typeof r != "number") return;
    const s = t.get(gc),
      a = t.get(qt).getValue(Kr.scrollToRevealCell);
    let c;
    if (a === "none" ? c = {
      skipReveal: !0
    } : c = {
      revealBehavior: a === "fullCell" ? DYt.fullCell : DYt.firstLine
    }, n.cell.cellKind === eu.Markup) {
      const l = n.notebookEditor.cellAt(r + 1);
      if (n.cell.updateEditState(X_.Preview, V1m), l) await n.notebookEditor.focusNotebookCell(l, "container", c);else {
        const u = URt(s, n.notebookEditor, r, eu.Markup, "below");
        u && (await n.notebookEditor.focusNotebookCell(u, "editor", c));
      }
      return;
    } else {
      const l = n.notebookEditor.cellAt(r + 1);
      if (l) await n.notebookEditor.focusNotebookCell(l, "container", c);else {
        const u = URt(s, n.notebookEditor, r, eu.Code, "below");
        u && (await n.notebookEditor.focusNotebookCell(u, "editor", c));
      }
      return mTr(i, n);
    }
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: q1m,
      precondition: he.or(_Yn, NQ.isEqualTo("markup")),
      title: k(8037, null),
      keybinding: {
        when: R9,
        primary: Me.Alt | ve.Enter,
        weight: v7
      }
    });
  }
  async runWithContext(t, n) {
    const i = t.get(ys),
      r = n.notebookEditor.getCellIndex(n.cell),
      s = t.get(gc),
      o = n.cell.focusMode === Qw.Editor ? "editor" : "container",
      a = URt(s, n.notebookEditor, r, n.cell.cellKind, "below");
    a && (await n.notebookEditor.focusNotebookCell(a, o)), n.cell.cellKind === eu.Markup ? n.cell.updateEditState(X_.Preview, q1m) : mTr(i, n);
  }
});
var Y1m = class extends Y4 {
  getEditorContextFromArgsOrActive(e, t) {
    return kSa(e, t) ?? dTr(e.get(hn));
  }
  async runWithContext(e, t) {
    return t.notebookEditor.cancelNotebookCells();
  }
};
Ye(class extends Y1m {
  constructor() {
    super({
      id: FZS,
      title: De(8045, "Stop Execution"),
      menu: [{
        id: Le.EditorTitle,
        order: -1,
        group: "navigation",
        when: he.and(IT, FGe, UGe.toNegated(), he.notEquals("config.notebook.globalToolbar", !0))
      }, {
        id: Le.NotebookToolbar,
        order: -1,
        group: "navigation/execute",
        when: he.and(FGe, UGe.toNegated(), he.equals("config.notebook.globalToolbar", !0))
      }]
    });
  }
}), Ye(class extends Y1m {
  constructor() {
    super({
      id: BZS,
      title: De(8046, "Interrupt"),
      precondition: he.and(FGe, UGe),
      menu: [{
        id: Le.EditorTitle,
        order: -1,
        group: "navigation",
        when: he.and(IT, FGe, UGe, he.notEquals("config.notebook.globalToolbar", !0))
      }, {
        id: Le.NotebookToolbar,
        order: -1,
        group: "navigation/execute",
        when: he.and(FGe, UGe, he.equals("config.notebook.globalToolbar", !0))
      }, {
        id: Le.InteractiveToolbar,
        group: "navigation/execute"
      }]
    });
  }
}), Fn.appendMenuItem(Le.NotebookToolbar, {
  title: k(8038, null),
  submenu: Le.NotebookCellExecuteGoTo,
  group: "navigation/execute",
  order: 20
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: jZS,
      title: k(8039, null),
      tooltip: k(8040, null),
      shortTitle: k(8041, null),
      precondition: BRt,
      menu: [{
        id: Le.EditorTitle,
        when: he.and(IT, BRt, he.notEquals("config.notebook.globalToolbar", !0)),
        group: "navigation",
        order: 0
      }, {
        id: Le.NotebookCellExecuteGoTo,
        when: he.and(IT, BRt, he.equals("config.notebook.globalToolbar", !0)),
        group: "navigation/execute",
        order: 20
      }, {
        id: Le.InteractiveToolbar,
        when: he.and(BRt, he.equals("activeEditor", "workbench.editor.interactive")),
        group: "navigation",
        order: 10
      }]
    });
  }
  async runWithContext(t, n) {
    const i = t.get(ET),
      r = n.notebookEditor.textModel.uri,
      s = i.getCellExecutionsForNotebook(r);
    if (s[0]) {
      const a = this.findCellAtTopFrame(t, r) ?? s[0].cellHandle,
        c = n.notebookEditor.getCellByHandle(a);
      c && n.notebookEditor.focusNotebookCell(c, "container");
    }
  }
  findCellAtTopFrame(t, n) {
    const i = t.get(nu);
    for (const r of i.getModel().getSessions()) for (const s of r.getAllThreads()) {
      const o = s.getTopStackFrame();
      if (o) {
        const a = vm.parse(o.source.uri);
        if (a && a.notebook.toString() === n.toString()) return a.handle;
      }
    }
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: VZS,
      title: k(8042, null),
      tooltip: k(8043, null),
      shortTitle: k(8044, null),
      precondition: oTr,
      menu: [{
        id: Le.EditorTitle,
        when: he.and(IT, oTr, BRt.toNegated(), he.notEquals("config.notebook.globalToolbar", !0)),
        group: "navigation",
        order: 0
      }, {
        id: Le.NotebookCellExecuteGoTo,
        when: he.and(IT, oTr, BRt.toNegated(), he.equals("config.notebook.globalToolbar", !0)),
        group: "navigation/execute",
        order: 20
      }]
    });
  }
  async runWithContext(t, n) {
    const i = t.get(ET),
      r = n.notebookEditor.textModel.uri,
      s = i.getLastFailedCellForNotebook(r);
    if (s !== void 0) {
      const o = n.notebookEditor.getCellByHandle(s);
      o && n.notebookEditor.focusNotebookCell(o, "container");
    }
  }
}), I(), ut(), ni(), dn(), I(), dn();
var e3 = {
  CellKind: new Mt("notebookCellKind", void 0),
  CellHasChildren: new Mt("notebookCellHasChildren", !1),
  CellHasHeader: new Mt("notebookCellHasHeader", !1),
  CellFoldingState: new Mt("notebookCellFoldingState", 0),
  OutlineElementTarget: new Mt("notebookOutlineElementTarget", void 0)
};
I(), we(), Kg(), I(), S$(), Ct(), we(), P5t(), dd(), DEe();