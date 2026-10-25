var NhE = bn("editorOverviewRuler.bracketMatchForeground", "#A0A0A0", D(939, null)),
  LhE = class extends xu {
    constructor() {
      super({
        id: "editor.action.jumpToBracket",
        label: xt(941, "Go to Bracket"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Shift | Xe.Backslash,
          weight: 100
        }
      });
    }
    run(t, e) {
      uqi.get(e)?.jumpToBracket();
    }
  },
  OhE = class extends xu {
    constructor() {
      super({
        id: "editor.action.selectToBracket",
        label: xt(942, "Select to Bracket"),
        precondition: void 0,
        metadata: {
          description: xt(943, "Select the text inside and including the brackets or curly braces"),
          args: [{
            name: "args",
            schema: {
              type: "object",
              properties: {
                selectBrackets: {
                  type: "boolean",
                  default: !0
                }
              }
            }
          }]
        }
      });
    }
    run(t, e, n) {
      let i = !0;
      n && n.selectBrackets === !1 && (i = !1), uqi.get(e)?.selectToBracket(i);
    }
  },
  FhE = class extends xu {
    constructor() {
      super({
        id: "editor.action.removeBrackets",
        label: xt(944, "Remove Brackets"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Alt | Xe.Backspace,
          weight: 100
        }
      });
    }
    run(t, e) {
      uqi.get(e)?.removeBrackets(this.id);
    }
  },
  BhE = class {
    constructor(t, e, n) {
      this.position = t, this.brackets = e, this.options = n;
    }
  },
  Tqs = class Vso extends at {
    static get(e) {
      return e.getContribution(Vso.ID);
    }
    constructor(e) {
      super(), this._editor = e, this._lastBracketsData = [], this._lastVersionId = 0, this._decorations = this._editor.createDecorationsCollection(), this._updateBracketsSoon = this._register(new Wu(() => this._updateBrackets(), 50)), this._matchBrackets = this._editor.getOption(73), this._updateBracketsSoon.schedule(), this._register(e.onDidChangeCursorPosition(n => {
        this._matchBrackets !== "never" && this._updateBracketsSoon.schedule();
      })), this._register(e.onDidChangeModelContent(n => {
        this._updateBracketsSoon.schedule();
      })), this._register(e.onDidChangeModel(n => {
        this._lastBracketsData = [], this._updateBracketsSoon.schedule();
      })), this._register(e.onDidChangeModelLanguageConfiguration(n => {
        this._lastBracketsData = [], this._updateBracketsSoon.schedule();
      })), this._register(e.onDidChangeConfiguration(n => {
        n.hasChanged(73) && (this._matchBrackets = this._editor.getOption(73), this._decorations.clear(), this._lastBracketsData = [], this._lastVersionId = 0, this._updateBracketsSoon.schedule());
      })), this._register(e.onDidBlurEditorWidget(() => {
        this._updateBracketsSoon.schedule();
      })), this._register(e.onDidFocusEditorWidget(() => {
        this._updateBracketsSoon.schedule();
      }));
    }
    jumpToBracket() {
      if (!this._editor.hasModel()) return;
      const e = this._editor.getModel(),
        n = this._editor.getSelections().map(i => {
          const r = i.getStartPosition(),
            s = e.bracketPairs.matchBracket(r);
          let o = null;
          if (s) s[0].containsPosition(r) && !s[1].containsPosition(r) ? o = s[1].getStartPosition() : s[1].containsPosition(r) && (o = s[0].getStartPosition());else {
            const a = e.bracketPairs.findEnclosingBrackets(r);
            if (a) o = a[1].getStartPosition();else {
              const l = e.bracketPairs.findNextBracket(r);
              l && l.range && (o = l.range.getStartPosition());
            }
          }
          return o ? new _u(o.lineNumber, o.column, o.lineNumber, o.column) : new _u(r.lineNumber, r.column, r.lineNumber, r.column);
        });
      this._editor.setSelections(n), this._editor.revealRange(n[0]);
    }
    selectToBracket(e) {
      if (!this._editor.hasModel()) return;
      const n = this._editor.getModel(),
        i = [];
      this._editor.getSelections().forEach(r => {
        const s = r.getStartPosition();
        let o = n.bracketPairs.matchBracket(s);
        if (!o && (o = n.bracketPairs.findEnclosingBrackets(s), !o)) {
          const c = n.bracketPairs.findNextBracket(s);
          c && c.range && (o = n.bracketPairs.matchBracket(c.range.getStartPosition()));
        }
        let a = null,
          l = null;
        if (o) {
          o.sort(zt.compareRangesUsingStarts);
          const [c, u] = o;
          if (a = e ? c.getStartPosition() : c.getEndPosition(), l = e ? u.getEndPosition() : u.getStartPosition(), u.containsPosition(s)) {
            const d = a;
            a = l, l = d;
          }
        }
        a && l && i.push(new _u(a.lineNumber, a.column, l.lineNumber, l.column));
      }), i.length > 0 && (this._editor.setSelections(i), this._editor.revealRange(i[0]));
    }
    removeBrackets(e) {
      if (!this._editor.hasModel()) return;
      const n = this._editor.getModel();
      this._editor.getSelections().forEach(i => {
        const r = i.getPosition();
        let s = n.bracketPairs.matchBracket(r);
        s || (s = n.bracketPairs.findEnclosingBrackets(r)), s && (this._editor.pushUndoStop(), this._editor.executeEdits(e, [{
          range: s[0],
          text: ""
        }, {
          range: s[1],
          text: ""
        }]), this._editor.pushUndoStop());
      });
    }
    _updateBrackets() {
      if (this._matchBrackets === "never") return;
      this._recomputeBrackets();
      const e = [];
      let n = 0;
      for (const i of this._lastBracketsData) {
        const r = i.brackets;
        r && (e[n++] = {
          range: r[0],
          options: i.options
        }, e[n++] = {
          range: r[1],
          options: i.options
        });
      }
      this._decorations.set(e);
    }
    _recomputeBrackets() {
      if (!this._editor.hasModel() || !this._editor.hasWidgetFocus()) {
        this._lastBracketsData = [], this._lastVersionId = 0;
        return;
      }
      const e = this._editor.getSelections();
      if (e.length > 100) {
        this._lastBracketsData = [], this._lastVersionId = 0;
        return;
      }
      const n = this._editor.getModel(),
        i = n.getVersionId();
      let r = [];
      this._lastVersionId === i && (r = this._lastBracketsData);
      const s = [];
      let o = 0;
      for (let d = 0, h = e.length; d < h; d++) {
        const p = e[d];
        p.isEmpty() && (s[o++] = p.getStartPosition());
      }
      s.length > 1 && s.sort(rr.compare);
      const a = [];
      let l = 0,
        c = 0;
      const u = r.length;
      for (let d = 0, h = s.length; d < h; d++) {
        const p = s[d];
        for (; c < u && r[c].position.isBefore(p);) c++;
        if (c < u && r[c].position.equals(p)) a[l++] = r[c];else {
          let f = n.bracketPairs.matchBracket(p, 20),
            g = Vso._DECORATION_OPTIONS_WITH_OVERVIEW_RULER;
          !f && this._matchBrackets === "always" && (f = n.bracketPairs.findEnclosingBrackets(p, 20), g = Vso._DECORATION_OPTIONS_WITHOUT_OVERVIEW_RULER), a[l++] = new BhE(p, f, g);
        }
      }
      this._lastBracketsData = a, this._lastVersionId = i;
    }
  };
Tqs.ID = "editor.contrib.bracketMatchingController", Tqs._DECORATION_OPTIONS_WITH_OVERVIEW_RULER = eg.register({
  description: "bracket-match-overview",
  stickiness: 1,
  className: "bracket-match",
  overviewRuler: {
    color: jI(NhE),
    position: aO.Center
  }
}), Tqs._DECORATION_OPTIONS_WITHOUT_OVERVIEW_RULER = eg.register({
  description: "bracket-match-no-overview",
  stickiness: 1,
  className: "bracket-match"
});
var uqi = Tqs;
nv(uqi.ID, uqi, 1), Il(OhE), Il(LhE), Il(FhE), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "5_infile_nav",
  command: {
    id: "editor.action.jumpToBracket",
    title: D(940, null)
  },
  order: 2
}), E(), Fd(), hf(), E(), Js(), wy();
var UhE = class {
  constructor(t, e) {
    this._selection = t, this._isMovingLeft = e;
  }
  getEditOperations(t, e) {
    if (this._selection.startLineNumber !== this._selection.endLineNumber || this._selection.isEmpty()) return;
    const n = this._selection.startLineNumber,
      i = this._selection.startColumn,
      r = this._selection.endColumn;
    if (!(this._isMovingLeft && i === 1) && !(!this._isMovingLeft && r === t.getLineMaxColumn(n))) if (this._isMovingLeft) {
      const s = new zt(n, i - 1, n, i),
        o = t.getValueInRange(s);
      e.addEditOperation(s, null), e.addEditOperation(new zt(n, r, n, r), o);
    } else {
      const s = new zt(n, r, n, r + 1),
        o = t.getValueInRange(s);
      e.addEditOperation(s, null), e.addEditOperation(new zt(n, i, n, i), o);
    }
  }
  computeCursorState(t, e) {
    return this._isMovingLeft ? new _u(this._selection.startLineNumber, this._selection.startColumn - 1, this._selection.endLineNumber, this._selection.endColumn - 1) : new _u(this._selection.startLineNumber, this._selection.startColumn + 1, this._selection.endLineNumber, this._selection.endColumn + 1);
  }
};
Lt();
var Oub = class extends xu {
    constructor(t, e) {
      super(e), this.left = t;
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = [],
        i = e.getSelections();
      for (const r of i) n.push(new UhE(r, this.left));
      e.pushUndoStop(), e.executeCommands(this.id, n), e.pushUndoStop();
    }
  },
  jhE = class extends Oub {
    constructor() {
      super(!0, {
        id: "editor.action.moveCarretLeftAction",
        label: xt(945, "Move Selected Text Left"),
        precondition: ui.writable
      });
    }
  },
  $hE = class extends Oub {
    constructor() {
      super(!1, {
        id: "editor.action.moveCarretRightAction",
        label: xt(946, "Move Selected Text Right"),
        precondition: ui.writable
      });
    }
  };
Il(jhE), Il($hE), E(), Oa(), Fd(), Gvn(), cKo(), Js(), hf(), Lt();
var HhE = class extends xu {
  constructor() {
    super({
      id: "editor.action.transposeLetters",
      label: xt(947, "Transpose Letters"),
      precondition: ui.writable,
      kbOpts: {
        kbExpr: ui.textInputFocus,
        primary: 0,
        mac: {
          primary: dt.WinCtrl | Xe.KeyT
        },
        weight: 100
      }
    });
  }
  run(t, e) {
    if (!e.hasModel()) return;
    const n = e.getModel(),
      i = [],
      r = e.getSelections();
    for (const s of r) {
      if (!s.isEmpty()) continue;
      const o = s.startLineNumber,
        a = s.startColumn,
        l = n.getLineMaxColumn(o);
      if (o === 1 && (a === 1 || a === 2 && l === 2)) continue;
      const c = a === l ? s.getPosition() : sO.rightPosition(n, s.getPosition().lineNumber, s.getPosition().column),
        u = sO.leftPosition(n, c),
        d = sO.leftPosition(n, u),
        h = n.getValueInRange(zt.fromPositions(d, u)),
        p = n.getValueInRange(zt.fromPositions(u, c)),
        f = zt.fromPositions(d, c);
      i.push(new CW(f, p + h));
    }
    i.length > 0 && (e.pushUndoStop(), e.executeCommands(this.id, i), e.pushUndoStop());
  }
};
Il(HhE), E(), R_(), qn(), Oa(), Ri(), Lt(), ss(), M_(), Vi(), Kli(), _ah(), Fd(), lf(), hf(), Ubn();
var Rrn = "9_cutcopypaste",
  WhE = vw || document.queryCommandSupported && document.queryCommandSupported("cut"),
  Fub = vw || document.queryCommandSupported && document.queryCommandSupported("copy"),
  GhE = typeof navigator.clipboard > "u" || I8 ? document.queryCommandSupported && document.queryCommandSupported("paste") : !0;
function xFc(t) {
  return t.register(), t;
}
var Eqs = WhE ? xFc(new cnt({
    id: "editor.action.clipboardCutAction",
    precondition: void 0,
    kbOpts: vw ? {
      primary: dt.CtrlCmd | Xe.KeyX,
      win: {
        primary: dt.CtrlCmd | Xe.KeyX,
        secondary: [dt.Shift | Xe.Delete]
      },
      weight: 100
    } : void 0,
    menuOpts: [{
      menuId: Nt.MenubarEditMenu,
      group: "2_ccp",
      title: D(948, null),
      order: 1
    }, {
      menuId: Nt.EditorContext,
      group: Rrn,
      title: D(949, null),
      when: ui.writable,
      order: 1
    }, {
      menuId: Nt.CommandPalette,
      group: "",
      title: D(950, null),
      order: 1
    }, {
      menuId: Nt.SimpleEditorContext,
      group: Rrn,
      title: D(951, null),
      when: ui.writable,
      order: 1
    }]
  })) : void 0,
  Iqs = Fub ? xFc(new cnt({
    id: "editor.action.clipboardCopyAction",
    precondition: void 0,
    kbOpts: vw ? {
      primary: dt.CtrlCmd | Xe.KeyC,
      win: {
        primary: dt.CtrlCmd | Xe.KeyC,
        secondary: [dt.CtrlCmd | Xe.Insert]
      },
      weight: 100
    } : void 0,
    menuOpts: [{
      menuId: Nt.MenubarEditMenu,
      group: "2_ccp",
      title: D(952, null),
      order: 2
    }, {
      menuId: Nt.EditorContext,
      group: Rrn,
      title: D(953, null),
      order: 2
    }, {
      menuId: Nt.CommandPalette,
      group: "",
      title: D(954, null),
      order: 1
    }, {
      menuId: Nt.SimpleEditorContext,
      group: Rrn,
      title: D(955, null),
      order: 2
    }]
  })) : void 0;
Gi.appendMenuItem(Nt.MenubarEditMenu, {
  submenu: Nt.MenubarCopy,
  title: xt(960, "Copy As"),
  group: "2_ccp",
  order: 3
}), Gi.appendMenuItem(Nt.EditorContext, {
  submenu: Nt.EditorContextCopy,
  title: xt(961, "Copy As"),
  group: Rrn,
  order: 3
}), Gi.appendMenuItem(Nt.EditorContext, {
  submenu: Nt.EditorContextShare,
  title: xt(962, "Share"),
  group: "11_share",
  order: -1,
  when: ft.and(ft.notEquals("resourceScheme", "output"), ui.editorTextFocus)
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  submenu: Nt.ExplorerContextShare,
  title: xt(963, "Share"),
  group: "11_share",
  order: -1
});
var L8n = GhE ? xFc(new cnt({
    id: "editor.action.clipboardPasteAction",
    precondition: void 0,
    kbOpts: vw ? {
      primary: dt.CtrlCmd | Xe.KeyV,
      win: {
        primary: dt.CtrlCmd | Xe.KeyV,
        secondary: [dt.Shift | Xe.Insert]
      },
      linux: {
        primary: dt.CtrlCmd | Xe.KeyV,
        secondary: [dt.Shift | Xe.Insert]
      },
      weight: 100
    } : void 0,
    menuOpts: [{
      menuId: Nt.MenubarEditMenu,
      group: "2_ccp",
      title: D(956, null),
      order: 4
    }, {
      menuId: Nt.EditorContext,
      group: Rrn,
      title: D(957, null),
      when: ui.writable,
      order: 4
    }, {
      menuId: Nt.CommandPalette,
      group: "",
      title: D(958, null),
      order: 1
    }, {
      menuId: Nt.SimpleEditorContext,
      group: Rrn,
      title: D(959, null),
      when: ui.writable,
      order: 4
    }]
  })) : void 0,
  qhE = class extends xu {
    constructor() {
      super({
        id: "editor.action.clipboardCopyWithSyntaxHighlightingAction",
        label: xt(964, "Copy with Syntax Highlighting"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          weight: 100
        }
      });
    }
    run(t, e) {
      !e.hasModel() || !e.getOption(38) && e.getSelection().isEmpty() || (sRr.forceCopyWithSyntaxHighlighting = !0, e.focus(), e.getContainerDomNode().ownerDocument.execCommand("copy"), sRr.forceCopyWithSyntaxHighlighting = !1);
    }
  };
function Bub(t, e) {
  t && (t.addImplementation(1e4, "code-editor", (n, i) => {
    const r = n.get(Xu).getFocusedCodeEditor();
    if (r && r.hasTextFocus()) {
      const s = r.getOption(38),
        o = r.getSelection();
      return o && o.isEmpty() && !s || (r.getOption(157) && e === "cut" ? (r.getContainerDomNode().ownerDocument.execCommand("copy"), r.trigger(void 0, "cut", void 0)) : r.getContainerDomNode().ownerDocument.execCommand(e)), !0;
    }
    return !1;
  }), t.addImplementation(0, "generic-dom", (n, i) => (bE().execCommand(e), !0)));
}
Bub(Eqs, "cut"), Bub(Iqs, "copy"), L8n && (L8n.addImplementation(1e4, "code-editor", (t, e) => {
  const n = t.get(Xu),
    i = t.get(Wf),
    r = n.getFocusedCodeEditor();
  if (r && r.hasModel() && r.hasTextFocus()) {
    let s;
    if (r.getOption(157)) {
      const a = UZo.get(r.getId());
      a ? s = a.executePaste() : s = !1;
    } else s = r.getContainerDomNode().ownerDocument.execCommand("paste");
    return s ? w4.get(r)?.finishedPaste() ?? Promise.resolve() : ih ? (async () => {
      const a = await i.readText();
      if (a !== "") {
        const l = Y_n.INSTANCE.get(a);
        let c = !1,
          u = null,
          d = null;
        l && (c = r.getOption(38) && !!l.isFromEmptySelection, u = typeof l.multicursorText < "u" ? l.multicursorText : null, d = l.mode), r.trigger("keyboard", "paste", {
          text: a,
          pasteOnNewLine: c,
          multicursorText: u,
          mode: d
        });
      }
    })() : !0;
  }
  return !1;
}), L8n.addImplementation(0, "generic-dom", (t, e) => (bE().execCommand("paste"), !0))), Fub && Il(qhE), E(), Fd(), E(), tdh(), u2(), Gxr(), Lt(), Jf(), To();
var c8e = Object.freeze({
    id: "editor",
    order: 5,
    type: "object",
    title: D(268, null),
    scope: 6
  }),
  O8n = {
    ...c8e,
    properties: {
      "editor.tabSize": {
        type: "number",
        default: wz.tabSize,
        minimum: 1,
        maximum: 16,
        markdownDescription: D(269, null, "`#editor.detectIndentation#`")
      },
      "editor.indentSize": {
        anyOf: [{
          type: "string",
          enum: ["tabSize"]
        }, {
          type: "number",
          minimum: 1
        }],
        default: "tabSize",
        markdownDescription: D(270, null)
      },
      "editor.insertSpaces": {
        type: "boolean",
        default: wz.insertSpaces,
        markdownDescription: D(271, null, "`#editor.detectIndentation#`")
      },
      "editor.detectIndentation": {
        type: "boolean",
        default: wz.detectIndentation,
        markdownDescription: D(272, null, "`#editor.tabSize#`", "`#editor.insertSpaces#`")
      },
      "editor.trimAutoWhitespace": {
        type: "boolean",
        default: wz.trimAutoWhitespace,
        description: D(273, null)
      },
      "editor.largeFileOptimizations": {
        type: "boolean",
        default: wz.largeFileOptimizations,
        description: D(274, null)
      },
      "editor.wordBasedSuggestions": {
        enum: ["off", "currentDocument", "matchingDocuments", "allDocuments"],
        default: "matchingDocuments",
        enumDescriptions: [D(275, null), D(276, null), D(277, null), D(278, null)],
        description: D(279, null)
      },
      "editor.semanticHighlighting.enabled": {
        enum: [!0, !1, "configuredByTheme"],
        enumDescriptions: [D(280, null), D(281, null), D(282, null)],
        default: "configuredByTheme",
        description: D(283, null)
      },
      "editor.stablePeek": {
        type: "boolean",
        default: !1,
        markdownDescription: D(284, null)
      },
      "editor.maxTokenizationLineLength": {
        type: "integer",
        default: 2e4,
        description: D(285, null)
      },
      "editor.experimental.asyncTokenization": {
        type: "boolean",
        default: !0,
        description: D(286, null),
        tags: ["experimental"]
      },
      "editor.experimental.asyncTokenizationLogging": {
        type: "boolean",
        default: !1,
        description: D(287, null)
      },
      "editor.experimental.asyncTokenizationVerification": {
        type: "boolean",
        default: !1,
        description: D(288, null),
        tags: ["experimental"]
      },
      "editor.experimental.treeSitterTelemetry": {
        type: "boolean",
        default: !1,
        markdownDescription: D(289, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.css": {
        type: "boolean",
        default: !1,
        markdownDescription: D(290, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.typescript": {
        type: "boolean",
        default: !1,
        markdownDescription: D(291, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.ini": {
        type: "boolean",
        default: !1,
        markdownDescription: D(292, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.regex": {
        type: "boolean",
        default: !1,
        markdownDescription: D(293, null),
        tags: ["experimental", "onExP"]
      },
      "editor.language.brackets": {
        type: ["array", "null"],
        default: null,
        description: D(294, null),
        items: {
          type: "array",
          items: [{
            type: "string",
            description: D(295, null)
          }, {
            type: "string",
            description: D(296, null)
          }]
        }
      },
      "editor.language.colorizedBracketPairs": {
        type: ["array", "null"],
        default: null,
        description: D(297, null),
        items: {
          type: "array",
          items: [{
            type: "string",
            description: D(298, null)
          }, {
            type: "string",
            description: D(299, null)
          }]
        }
      },
      "diffEditor.maxComputationTime": {
        type: "number",
        default: MW.maxComputationTime,
        description: D(300, null)
      },
      "diffEditor.maxFileSize": {
        type: "number",
        default: MW.maxFileSize,
        description: D(301, null)
      },
      "diffEditor.renderSideBySide": {
        type: "boolean",
        default: MW.renderSideBySide,
        description: D(302, null)
      },
      "diffEditor.renderSideBySideInlineBreakpoint": {
        type: "number",
        default: MW.renderSideBySideInlineBreakpoint,
        description: D(303, null)
      },
      "diffEditor.useInlineViewWhenSpaceIsLimited": {
        type: "boolean",
        default: MW.useInlineViewWhenSpaceIsLimited,
        description: D(304, null)
      },
      "diffEditor.renderMarginRevertIcon": {
        type: "boolean",
        default: MW.renderMarginRevertIcon,
        description: D(305, null)
      },
      "diffEditor.renderGutterMenu": {
        type: "boolean",
        default: MW.renderGutterMenu,
        description: D(306, null)
      },
      "diffEditor.ignoreTrimWhitespace": {
        type: "boolean",
        default: MW.ignoreTrimWhitespace,
        description: D(307, null)
      },
      "diffEditor.renderIndicators": {
        type: "boolean",
        default: MW.renderIndicators,
        description: D(308, null)
      },
      "diffEditor.codeLens": {
        type: "boolean",
        default: MW.diffCodeLens,
        description: D(309, null)
      },
      "diffEditor.wordWrap": {
        type: "string",
        enum: ["off", "on", "inherit"],
        default: MW.diffWordWrap,
        markdownEnumDescriptions: [D(310, null), D(311, null), D(312, null, "`#editor.wordWrap#`")]
      },
      "diffEditor.diffAlgorithm": {
        type: "string",
        enum: ["legacy", "advanced"],
        default: MW.diffAlgorithm,
        markdownEnumDescriptions: [D(313, null), D(314, null)]
      },
      "diffEditor.hideUnchangedRegions.enabled": {
        type: "boolean",
        default: MW.hideUnchangedRegions.enabled,
        markdownDescription: D(315, null)
      },
      "diffEditor.hideUnchangedRegions.revealLineCount": {
        type: "integer",
        default: MW.hideUnchangedRegions.revealLineCount,
        markdownDescription: D(316, null),
        minimum: 1
      },
      "diffEditor.hideUnchangedRegions.minimumLineCount": {
        type: "integer",
        default: MW.hideUnchangedRegions.minimumLineCount,
        markdownDescription: D(317, null),
        minimum: 1
      },
      "diffEditor.hideUnchangedRegions.contextLineCount": {
        type: "integer",
        default: MW.hideUnchangedRegions.contextLineCount,
        markdownDescription: D(318, null),
        minimum: 1
      },
      "diffEditor.experimental.showMoves": {
        type: "boolean",
        default: MW.experimental.showMoves,
        markdownDescription: D(319, null)
      },
      "diffEditor.experimental.showEmptyDecorations": {
        type: "boolean",
        default: MW.experimental.showEmptyDecorations,
        description: D(320, null)
      },
      "diffEditor.experimental.useTrueInlineView": {
        type: "boolean",
        default: MW.experimental.useTrueInlineView,
        description: D(321, null)
      }
    }
  };
function zhE(t) {
  return typeof t.type < "u" || typeof t.anyOf < "u";
}
for (const t of t1t) {
  const e = t.schema;
  if (typeof e < "u") if (zhE(e)) O8n.properties[`editor.${t.name}`] = e;else for (const n in e) Object.hasOwnProperty.call(e, n) && (O8n.properties[n] = e[n]);
}
var VhE = Ui.as(_p.Configuration);
VhE.registerConfiguration(O8n);
async function KhE(t) {
  const e = ["editor.fontFamily"],
    n = await t();
  for (const i of e) O8n.properties && O8n.properties[i] && (O8n.properties[i].defaultSnippets = n);
}
E(), zve(), Oa(), Da(), Fd(), hf(), E(), ho(), fo(), bi(), zve(), Ve(), Sn(), Lt(), p2(), ds(), Gs(), sb(), Wj(), Js(), wy(), Ey(), Bf(), Ep(), M6e(), E(), bi(), zve();
var dS = new class {
    constructor() {
      this.QuickFix = new PC("quickfix"), this.Refactor = new PC("refactor"), this.RefactorExtract = this.Refactor.append("extract"), this.RefactorInline = this.Refactor.append("inline"), this.RefactorMove = this.Refactor.append("move"), this.RefactorRewrite = this.Refactor.append("rewrite"), this.Notebook = new PC("notebook"), this.Source = new PC("source"), this.SourceOrganizeImports = this.Source.append("organizeImports"), this.SourceFixAll = this.Source.append("fixAll"), this.SurroundWith = this.Refactor.append("surround");
    }
  }(),
  Bee = (t => (t.Refactor = "refactor", t.RefactorPreview = "refactor preview", t.Lightbulb = "lightbulb", t.Default = "other (default)", t.SourceAction = "source action", t.QuickFix = "quick fix action", t.FixAll = "fix all", t.OrganizeImports = "organize imports", t.AutoFix = "auto fix", t.QuickFixHover = "quick fix hover window", t.OnSave = "save participants", t.ProblemsView = "problems view", t))(Bee || {});
function YhE(t, e) {
  return !(t.include && !t.include.intersects(e) || t.excludes && t.excludes.some(n => Uub(e, n, t.include)) || !t.includeSourceActions && dS.Source.contains(e));
}
function XhE(t, e) {
  const n = e.kind ? new PC(e.kind) : void 0;
  return !(t.include && (!n || !t.include.contains(n)) || t.excludes && n && t.excludes.some(i => Uub(n, i, t.include)) || !t.includeSourceActions && n && dS.Source.contains(n) || t.onlyIncludePreferredActions && !e.isPreferred);
}
function Uub(t, e, n) {
  return !(!e.contains(t) || n && e.contains(n));
}
var xqs = class NGn {
    constructor(e, n, i) {
      this.kind = e, this.apply = n, this.preferred = i;
    }
    static fromUser(e, n) {
      return !e || typeof e != "object" ? new NGn(n.kind, n.apply, !1) : new NGn(NGn.getKindFromUser(e, n.kind), NGn.getApplyFromUser(e, n.apply), NGn.getPreferredUser(e));
    }
    static getApplyFromUser(e, n) {
      switch (typeof e.apply == "string" ? e.apply.toLowerCase() : "") {
        case "first":
          return "first";
        case "never":
          return "never";
        case "ifsingle":
          return "ifSingle";
        default:
          return n;
      }
    }
    static getKindFromUser(e, n) {
      return typeof e.kind == "string" ? new PC(e.kind) : n;
    }
    static getPreferredUser(e) {
      return typeof e.preferred == "boolean" ? e.preferred : !1;
    }
  },
  QhE = class {
    constructor(t, e, n) {
      this.action = t, this.provider = e, this.highlightRange = n;
    }
    async resolve(t) {
      if (this.provider?.resolveCodeAction && !this.action.edit) {
        let e;
        try {
          e = await this.provider.resolveCodeAction(this.action, t);
        } catch (n) {
          aP(n);
        }
        e && (this.action.edit = e.edit);
      }
      return this;
    }
  },
  AFc = "editor.action.codeAction",
  RFc = "editor.action.quickFix",
  jub = "editor.action.autoFix",
  PFc = "editor.action.refactor",
  MFc = "editor.action.sourceAction",
  DFc = "editor.action.organizeImports",
  NFc = "editor.action.fixAll",
  ZhE = class Kso extends at {
    constructor(e, n, i) {
      super(), this.documentation = n, this._register(i), this.allActions = [...e].sort(Kso.codeActionsComparator), this.validActions = this.allActions.filter(({
        action: r
      }) => !r.disabled);
    }
    static codeActionsPreferredComparator(e, n) {
      return e.isPreferred && !n.isPreferred ? -1 : !e.isPreferred && n.isPreferred ? 1 : 0;
    }
    static codeActionsComparator({
      action: e
    }, {
      action: n
    }) {
      return e.isAI && !n.isAI ? 1 : !e.isAI && n.isAI ? -1 : TC(e.diagnostics) ? TC(n.diagnostics) ? Kso.codeActionsPreferredComparator(e, n) : -1 : TC(n.diagnostics) ? 1 : Kso.codeActionsPreferredComparator(e, n);
    }
    get hasAutoFix() {
      return this.validActions.some(({
        action: e
      }) => !!e.kind && dS.QuickFix.contains(new PC(e.kind)) && !!e.isPreferred);
    }
    get hasAIFix() {
      return this.validActions.some(({
        action: e
      }) => !!e.isAI);
    }
    get allAIFixes() {
      return this.validActions.every(({
        action: e
      }) => !!e.isAI);
    }
  },
  LFc = {
    actions: [],
    documentation: void 0
  };
async function KXe(t, e, n, i, r, s = {}) {
  const o = i.filter || {},
    a = {
      ...o,
      excludes: [...(o.excludes || []), dS.Notebook]
    },
    l = {
      only: o.include?.value,
      trigger: i.type
    },
    c = i.type === A_n.Auto,
    u = epE(t, e, c ? a : o),
    d = new Al(r),
    h = s.wrapper ?? ((_, b, y) => y(dRe.None)),
    p = new Pt(),
    f = u.map(async _ => {
      const b = new Zci(e, d.token);
      return p.add(b), h(_, b, S => JhE({
        provider: _,
        model: e,
        rangeOrSelection: n,
        codeActionContext: l,
        filter: o,
        cts: b,
        disposables: p,
        progress: S
      }));
    }),
    g = t.onDidChange(() => {
      const _ = t.all(e);
      dm(_, u) || d.cancel();
    });
  try {
    const _ = (await Promise.all(f)).filter(k => !!k),
      b = _.map(k => k.actions).flat(),
      y = [...xm(_.map(k => k.documentation).filter(k => !!k)), ...tpE(t, e, i, b)],
      S = new ZhE(b, y, p);
    return p.add(S), S;
  } catch (_) {
    throw p.dispose(), _;
  } finally {
    g.dispose(), d.dispose();
  }
}
async function JhE(t) {
  const {
      provider: e,
      model: n,
      rangeOrSelection: i,
      codeActionContext: r,
      filter: s,
      cts: o,
      progress: a,
      disposables: l
    } = t,
    c = setTimeout(() => {
      e.displayName && a.report({
        message: D(965, null, e.displayName, "command:workbench.action.openSettings?%5B%22editor.codeActionsOnSave%22%5D")
      });
    }, 1250);
  try {
    const u = await e.provideCodeActions(n, i, r, o.token);
    if (l.isDisposed) return u?.dispose(), LFc;
    if (u && l.add(u), o.token.isCancellationRequested) return LFc;
    const d = (u?.actions || []).filter(p => p && XhE(s, p)),
      h = npE(e, d, s.include);
    return {
      actions: d.map(p => new QhE(p, e)),
      documentation: h
    };
  } catch (u) {
    if (Ra(u)) throw u;
    return aP(u), LFc;
  } finally {
    clearTimeout(c);
  }
}
function epE(t, e, n) {
  return t.all(e).filter(i => i.providedCodeActionKinds ? i.providedCodeActionKinds.some(r => YhE(n, new PC(r))) : !0);
}
function* tpE(t, e, n, i) {
  if (e && i.length) for (const r of t.all(e)) r._getAdditionalMenuItems && (yield* r._getAdditionalMenuItems?.({
    trigger: n.type,
    only: n.filter?.include?.value
  }, i.map(s => s.action)));
}
function npE(t, e, n) {
  if (!t.documentation) return;
  const i = t.documentation.map(r => ({
    kind: new PC(r.kind),
    command: r.command
  }));
  if (n) {
    let r;
    for (const s of i) s.kind.contains(n) && (r ? r.kind.contains(s.kind) && (r = s) : r = s);
    if (r) return r?.command;
  }
  for (const r of e) if (r.kind) {
    for (const s of i) if (s.kind.contains(new PC(r.kind))) return s.command;
  }
}
var gpt = (t => (t.OnSave = "onSave", t.FromProblemsView = "fromProblemsView", t.FromCodeActions = "fromCodeActions", t.FromAILightbulb = "fromAILightbulb", t.FromProblemsHover = "fromProblemsHover", t))(gpt || {});
async function Aqs(t, e, n, i, r = Qs.None) {
  const s = t.get(R6e),
    o = t.get(sr),
    a = t.get($r),
    l = t.get(Fx);
  if (l.playSignal(Nb.codeActionTriggered), await e.resolve(r), !r.isCancellationRequested && !(e.action.edit?.edits.length && !(await s.apply(e.action.edit, {
    editor: i?.editor,
    label: e.action.title,
    quotableLabel: e.action.title,
    code: "undoredo.codeAction",
    respectAutoSaveConfig: n !== "onSave",
    showPreview: i?.preview
  })).isApplied)) {
    if (e.action.command) try {
      await o.executeCommand(e.action.command.id, ...(e.action.command.arguments || []));
    } catch (c) {
      const u = ipE(c);
      a.error(typeof u == "string" ? u : D(966, null));
    }
    setTimeout(() => l.playSignal(Nb.codeActionApplied), 100);
  }
}
function ipE(t) {
  return typeof t == "string" ? t : t instanceof Error && typeof t.message == "string" ? t.message : void 0;
}
us.registerCommand("_executeCodeActionProvider", async function (t, e, n, i, r) {
  if (!(e instanceof st)) throw _S();
  const {
      codeActionProvider: s
    } = t.get(Dd),
    o = t.get(ld).getModel(e);
  if (!o) throw _S();
  const a = _u.isISelection(n) ? _u.liftSelection(n) : zt.isIRange(n) ? o.validateRange(n) : void 0;
  if (!a) throw _S();
  const l = typeof i == "string" ? new PC(i) : void 0,
    c = await KXe(s, o, a, {
      type: A_n.Invoke,
      triggerAction: Bee.Default,
      filter: {
        includeSourceActions: !0,
        include: l
      }
    }, Qs.None, void 0),
    u = [],
    d = Math.min(c.validActions.length, typeof r == "number" ? r : 0);
  for (let h = 0; h < d; h++) u.push(c.validActions[h].resolve(Qs.None));
  try {
    return await Promise.all(u), c.validActions.map(h => h.action);
  } finally {
    setTimeout(() => c.dispose(), 100);
  }
}), Lt(), Vi(), E(), qn(), gD(), bi(), zve(), cP(), Ve(), Lt(), hta(), ds(), ur(), Vi(), kt(), oT(), sb(), Ip(), SE(), jl(), qt(), qc(), AC(), Bf(), eui(), E(), zve(), cP(), nu();
var dqi = class {
  constructor(t) {
    this.keybindingService = t;
  }
  getResolver() {
    const t = new A1(() => this.keybindingService.getKeybindings().filter(e => dqi.codeActionCommands.indexOf(e.command) >= 0).filter(e => e.resolvedKeybinding).map(e => {
      let n = e.commandArgs;
      return e.command === DFc ? n = {
        kind: dS.SourceOrganizeImports.value
      } : e.command === NFc && (n = {
        kind: dS.SourceFixAll.value
      }), {
        resolvedKeybinding: e.resolvedKeybinding,
        ...xqs.fromUser(n, {
          kind: PC.None,
          apply: "never"
        })
      };
    }));
    return e => {
      if (e.kind) return this.bestKeybindingForCodeAction(e, t.value)?.resolvedKeybinding;
    };
  }
  bestKeybindingForCodeAction(t, e) {
    if (!t.kind) return;
    const n = new PC(t.kind);
    return e.filter(i => i.kind.contains(n)).filter(i => i.preferred ? t.isPreferred : !0).reduceRight((i, r) => i ? i.kind.contains(r.kind) ? r : i : r, void 0);
  }
};
dqi.codeActionCommands = [PFc, AFc, MFc, DFc, NFc], dqi = Ae([F(0, Nl)], dqi), E(), mta(), vs(), pPr(), Lt(), zve();
var Rqs = "Fix in Agent",
  $ub = Object.freeze({
    kind: PC.Empty,
    title: D(1002, null)
  }),
  rpE = Object.freeze([{
    kind: dS.QuickFix,
    title: D(1003, null)
  }, {
    kind: dS.RefactorExtract,
    title: D(1004, null),
    icon: yt.wrench
  }, {
    kind: dS.RefactorInline,
    title: D(1005, null),
    icon: yt.wrench
  }, {
    kind: dS.RefactorRewrite,
    title: D(1006, null),
    icon: yt.wrench
  }, {
    kind: dS.RefactorMove,
    title: D(1007, null),
    icon: yt.wrench
  }, {
    kind: dS.SurroundWith,
    title: D(1008, null),
    icon: yt.surroundWith
  }, {
    kind: dS.Source,
    title: D(1009, null),
    icon: yt.symbolFile
  }, $ub]);