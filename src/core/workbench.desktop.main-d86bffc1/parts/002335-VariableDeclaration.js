var Eqo = class extends Ka {
    constructor(e, t) {
      super(t), this._type = e;
    }
    run(e, t) {
      const n = e.get(bC);
      if (!t.hasModel()) return;
      const i = t.getModel(),
        r = [],
        s = i.getOptions(),
        o = t.getOption(23),
        a = t.getSelections().map((l, u) => ({
          selection: l,
          index: u,
          ignoreFirstLine: !1
        }));
      a.sort((l, u) => _t.compareRangesUsingStarts(l.selection, u.selection));
      let c = a[0];
      for (let l = 1; l < a.length; l++) {
        const u = a[l];
        c.selection.endLineNumber === u.selection.startLineNumber && (c.index < u.index ? u.ignoreFirstLine = !0 : (c.ignoreFirstLine = !0, c = u));
      }
      for (const l of a) r.push(new qMp(n, l.selection, s.indentSize, this._type, o.insertSpace, o.ignoreEmptyLines, l.ignoreFirstLine));
      t.pushUndoStop(), t.executeCommands(this.id, r), t.pushUndoStop();
    }
  },
  STb = class extends Eqo {
    constructor() {
      super(0, {
        id: "editor.action.commentLine",
        label: De(1033, "Toggle Line Comment"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | ve.Slash,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarEditMenu,
          group: "5_insert",
          title: k(1031, null),
          order: 1
        }
      });
    }
  },
  kTb = class extends Eqo {
    constructor() {
      super(1, {
        id: "editor.action.addCommentLine",
        label: De(1034, "Add Line Comment"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyC),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyC)
          },
          weight: 100
        }
      });
    }
  },
  wTb = class extends Eqo {
    constructor() {
      super(2, {
        id: "editor.action.removeCommentLine",
        label: De(1035, "Remove Line Comment"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyU),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyU)
          },
          weight: 100
        }
      });
    }
  },
  CTb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.blockComment",
        label: De(1036, "Toggle Block Comment"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Shift | Me.Alt | ve.KeyA,
          linux: {
            primary: Me.CtrlCmd | Me.Shift | ve.KeyA
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarEditMenu,
          group: "5_insert",
          title: k(1032, null),
          order: 2
        }
      });
    }
    run(e, t) {
      const n = e.get(bC);
      if (!t.hasModel()) return;
      const i = t.getOption(23),
        r = [],
        s = t.getSelections();
      for (const o of s) r.push(new lHn(o, i.insertSpace, n));
      t.pushUndoStop(), t.executeCommands(this.id, r), t.pushUndoStop();
    }
  };
vo(STb), vo(kTb), vo(wTb), vo(CTb), I(), Jt(), OE(), zo(), xo(), Hr(), we(), qn(), Cc(), wd(), ut(), ni(), dn(), ka(), ao(), Sn(), di();
var xH = class {
  constructor(e, t, n, i, r, s, o, a) {
    this._contextMenuService = t, this._contextViewService = n, this._contextKeyService = i, this._keybindingService = r, this._menuService = s, this._configurationService = o, this._workspaceContextService = a, this._toDispose = new We(), this._contextMenuIsBeingShownCount = 0, this._editor = e, this._toDispose.add(this._editor.onContextMenu(c => this._onContextMenu(c))), this._toDispose.add(this._editor.onMouseWheel(c => {
      if (this._contextMenuIsBeingShownCount > 0) {
        const l = this._contextViewService.getContextViewElement(),
          u = c.srcElement;
        u.shadowRoot && lYe(l) === u.shadowRoot || this._contextViewService.hideContextView();
      }
    })), this._toDispose.add(this._editor.onKeyDown(c => {
      this._editor.getOption(24) && c.keyCode === ve.ContextMenu && (c.preventDefault(), c.stopPropagation(), this.showContextMenu());
    }));
  }
  static get(e) {
    return e.getContribution(xH.ID);
  }
  _onContextMenu(e) {
    if (!this._editor.hasModel()) return;
    if (!this._editor.getOption(24)) {
      this._editor.focus(), e.target.position && !this._editor.getSelection().containsPosition(e.target.position) && this._editor.setPosition(e.target.position);
      return;
    }
    if (e.target.type === 12 || e.target.type === 6 && e.target.detail.injectedText) return;
    if (e.event.preventDefault(), e.event.stopPropagation(), e.target.type === 11) return this._showScrollbarContextMenu(e.event);
    if (e.target.type !== 6 && e.target.type !== 7 && e.target.type !== 1) return;
    if (this._editor.focus(), e.target.position) {
      let n = !1;
      for (const i of this._editor.getSelections()) if (i.containsPosition(e.target.position)) {
        n = !0;
        break;
      }
      n || this._editor.setPosition(e.target.position);
    }
    let t = null;
    e.target.type !== 1 && (t = e.event), this.showContextMenu(t);
  }
  showContextMenu(e) {
    if (!this._editor.getOption(24) || !this._editor.hasModel()) return;
    const t = this._getMenuActions(this._editor.getModel(), this._editor.contextMenuId);
    t.length > 0 && this._doShowContextMenu(t, e);
  }
  _getMenuActions(e, t) {
    const n = [],
      i = this._menuService.getMenuActions(t, this._contextKeyService, {
        arg: e.uri
      });
    for (const r of i) {
      const [, s] = r;
      let o = 0;
      for (const a of s) if (a instanceof d2) {
        const c = this._getMenuActions(e, a.item.submenu);
        c.length > 0 && (n.push(new oN(a.id, a.label, c)), o++);
      } else n.push(a), o++;
      o && n.push(new Jc());
    }
    return n.length && n.pop(), n;
  }
  _doShowContextMenu(e, t = null) {
    if (!this._editor.hasModel()) return;
    const n = this._editor.getOption(62);
    this._editor.updateOptions({
      hover: {
        enabled: !1
      }
    });
    let i = t;
    if (!i) {
      this._editor.revealPosition(this._editor.getPosition(), 1), this._editor.render();
      const s = this._editor.getScrolledVisiblePosition(this._editor.getPosition()),
        o = Nk(this._editor.getDomNode()),
        a = o.left + s.left,
        c = o.top + s.top + s.height;
      i = {
        x: a,
        y: c
      };
    }
    const r = this._editor.getOption(132) && !tN;
    this._contextMenuIsBeingShownCount++, this._contextMenuService.showContextMenu({
      domForShadowRoot: r ? this._editor.getOverflowWidgetsDomNode() ?? this._editor.getDomNode() : void 0,
      getAnchor: () => i,
      getActions: () => e,
      getActionViewItem: s => {
        const o = this._keybindingFor(s);
        if (o) return new TM(s, s, {
          label: !0,
          keybinding: o.getLabel(),
          isMenu: !0
        });
        const a = s;
        return typeof a.getActionViewItem == "function" ? a.getActionViewItem() : new TM(s, s, {
          icon: !0,
          label: !0,
          isMenu: !0
        });
      },
      getKeyBinding: s => this._keybindingFor(s),
      onHide: s => {
        this._contextMenuIsBeingShownCount--, this._editor.updateOptions({
          hover: n
        });
      }
    });
  }
  _showScrollbarContextMenu(e) {
    if (!this._editor.hasModel() || HHg(this._workspaceContextService.getWorkspace())) return;
    const t = this._editor.getOption(74);
    let n = 0;
    const i = c => ({
        id: `menu-action-${++n}`,
        label: c.label,
        tooltip: "",
        class: void 0,
        enabled: typeof c.enabled > "u" ? !0 : c.enabled,
        checked: c.checked,
        run: c.run
      }),
      r = (c, l) => new oN(`menu-action-${++n}`, c, l, void 0),
      s = (c, l, u, h, p) => {
        if (!l) return i({
          label: c,
          enabled: l,
          run: () => {}
        });
        const g = v => () => {
            this._configurationService.updateValue(u, v);
          },
          f = [];
        for (const v of p) f.push(i({
          label: v.label,
          checked: h === v.value,
          run: g(v.value)
        }));
        return r(c, f);
      },
      o = [];
    o.push(i({
      label: k(1037, null),
      checked: t.enabled,
      run: () => {
        this._configurationService.updateValue("editor.minimap.enabled", !t.enabled);
      }
    })), o.push(new Jc()), o.push(i({
      label: k(1038, null),
      enabled: t.enabled,
      checked: t.renderCharacters,
      run: () => {
        this._configurationService.updateValue("editor.minimap.renderCharacters", !t.renderCharacters);
      }
    })), o.push(s(k(1039, null), t.enabled, "editor.minimap.size", t.size, [{
      label: k(1040, null),
      value: "proportional"
    }, {
      label: k(1041, null),
      value: "fill"
    }, {
      label: k(1042, null),
      value: "fit"
    }])), o.push(s(k(1043, null), t.enabled, "editor.minimap.showSlider", t.showSlider, [{
      label: k(1044, null),
      value: "mouseover"
    }, {
      label: k(1045, null),
      value: "always"
    }]));
    const a = this._editor.getOption(132) && !tN;
    this._contextMenuIsBeingShownCount++, this._contextMenuService.showContextMenu({
      domForShadowRoot: a ? this._editor.getDomNode() : void 0,
      getAnchor: () => e,
      getActions: () => o,
      onHide: c => {
        this._contextMenuIsBeingShownCount--, this._editor.focus();
      }
    });
  }
  _keybindingFor(e) {
    const t = this._keybindingService.lookupKeybinding(e.id);
    if (t) return t;
    const n = gis.get(e.id);
    return n ? this._keybindingService.lookupKeybinding(n) : void 0;
  }
  dispose() {
    this._contextMenuIsBeingShownCount > 0 && this._contextViewService.hideContextView(), this._toDispose.dispose();
  }
};
xH.ID = "editor.contrib.contextmenu", xH = re([C(1, Jo), C(2, Mv), C(3, Tn), C(4, Yr), C(5, hu), C(6, qt), C(7, ei)], xH);
var TTb = class extends Ka {
  constructor() {
    super({
      id: "editor.action.showContextMenu",
      label: De(1046, "Show Editor Context Menu"),
      precondition: void 0,
      kbOpts: {
        kbExpr: mn.textInputFocus,
        primary: Me.Shift | ve.F10,
        weight: 100
      }
    });
  }
  run(e, t) {
    xH.get(t)?.showContextMenu();
  }
};
vp(xH.ID, xH, 2), vo(TTb), I(), Hr(), we(), Cc(), wd(), ut();
var Iqo = class {
    constructor(e) {
      this.selections = e;
    }
    equals(e) {
      const t = this.selections.length,
        n = e.selections.length;
      if (t !== n) return !1;
      for (let i = 0; i < t; i++) if (!this.selections[i].equalsSelection(e.selections[i])) return !1;
      return !0;
    }
  },
  xqo = class {
    constructor(e, t, n) {
      this.cursorState = e, this.scrollTop = t, this.scrollLeft = n;
    }
  },
  zMp = class jZm extends Ee {
    static get(t) {
      return t.getContribution(jZm.ID);
    }
    constructor(t) {
      super(), this._editor = t, this._isCursorUndoRedo = !1, this._undoStack = [], this._redoStack = [], this._register(t.onDidChangeModel(n => {
        this._undoStack = [], this._redoStack = [];
      })), this._register(t.onDidChangeModelContent(n => {
        this._undoStack = [], this._redoStack = [];
      })), this._register(t.onDidChangeCursorSelection(n => {
        if (this._isCursorUndoRedo || !n.oldSelections || n.oldModelVersionId !== n.modelVersionId) return;
        const i = new Iqo(n.oldSelections);
        this._undoStack.length > 0 && this._undoStack[this._undoStack.length - 1].cursorState.equals(i) || (this._undoStack.push(new xqo(i, t.getScrollTop(), t.getScrollLeft())), this._redoStack = [], this._undoStack.length > 50 && this._undoStack.shift());
      }));
    }
    cursorUndo() {
      !this._editor.hasModel() || this._undoStack.length === 0 || (this._redoStack.push(new xqo(new Iqo(this._editor.getSelections()), this._editor.getScrollTop(), this._editor.getScrollLeft())), this._applyState(this._undoStack.pop()));
    }
    cursorRedo() {
      !this._editor.hasModel() || this._redoStack.length === 0 || (this._undoStack.push(new xqo(new Iqo(this._editor.getSelections()), this._editor.getScrollTop(), this._editor.getScrollLeft())), this._applyState(this._redoStack.pop()));
    }
    _applyState(t) {
      this._isCursorUndoRedo = !0, this._editor.setSelections(t.cursorState.selections), this._editor.setScrollPosition({
        scrollTop: t.scrollTop,
        scrollLeft: t.scrollLeft
      }), this._isCursorUndoRedo = !1;
    }
  };
zMp.ID = "editor.contrib.cursorUndoRedoController";
var xgr = zMp,
  ETb = class extends Ka {
    constructor() {
      super({
        id: "cursorUndo",
        label: De(1047, "Cursor Undo"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.CtrlCmd | ve.KeyU,
          weight: 100
        }
      });
    }
    run(e, t, n) {
      xgr.get(t)?.cursorUndo();
    }
  },
  ITb = class extends Ka {
    constructor() {
      super({
        id: "cursorRedo",
        label: De(1048, "Cursor Redo"),
        precondition: void 0
      });
    }
    run(e, t, n) {
      xgr.get(t)?.cursorRedo();
    }
  };
vp(xgr.ID, xgr, 0), vo(ETb), vo(ITb), I(), Hr(), we(), qn(), Cc(), ya(), rr(), vf(), Av(), I(), rr(), vf();
var xTb = class {
  constructor(e, t, n) {
    this.selection = e, this.targetPosition = t, this.copy = n, this.targetSelection = null;
  }
  getEditOperations(e, t) {
    const n = e.getValueInRange(this.selection);
    if (this.copy || t.addEditOperation(this.selection, null), t.addEditOperation(new _t(this.targetPosition.lineNumber, this.targetPosition.column, this.targetPosition.lineNumber, this.targetPosition.column), n), this.selection.containsPosition(this.targetPosition) && !(this.copy && (this.selection.getEndPosition().equals(this.targetPosition) || this.selection.getStartPosition().equals(this.targetPosition)))) {
      this.targetSelection = this.selection;
      return;
    }
    if (this.copy) {
      this.targetSelection = new Ja(this.targetPosition.lineNumber, this.targetPosition.column, this.selection.endLineNumber - this.selection.startLineNumber + this.targetPosition.lineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column + this.selection.endColumn - this.selection.startColumn : this.selection.endColumn);
      return;
    }
    if (this.targetPosition.lineNumber > this.selection.endLineNumber) {
      this.targetSelection = new Ja(this.targetPosition.lineNumber - this.selection.endLineNumber + this.selection.startLineNumber, this.targetPosition.column, this.targetPosition.lineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column + this.selection.endColumn - this.selection.startColumn : this.selection.endColumn);
      return;
    }
    if (this.targetPosition.lineNumber < this.selection.endLineNumber) {
      this.targetSelection = new Ja(this.targetPosition.lineNumber, this.targetPosition.column, this.targetPosition.lineNumber + this.selection.endLineNumber - this.selection.startLineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column + this.selection.endColumn - this.selection.startColumn : this.selection.endColumn);
      return;
    }
    this.selection.endColumn <= this.targetPosition.column ? this.targetSelection = new Ja(this.targetPosition.lineNumber - this.selection.endLineNumber + this.selection.startLineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column - this.selection.endColumn + this.selection.startColumn : this.targetPosition.column - this.selection.endColumn + this.selection.startColumn, this.targetPosition.lineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column : this.selection.endColumn) : this.targetSelection = new Ja(this.targetPosition.lineNumber - this.selection.endLineNumber + this.selection.startLineNumber, this.targetPosition.column, this.targetPosition.lineNumber, this.targetPosition.column + this.selection.endColumn - this.selection.startColumn);
  }
  computeCursorState(e, t) {
    return this.targetSelection;
  }
};
function kQt(e) {
  return Di ? e.altKey : e.ctrlKey;
}
var Agr = class Eri extends Ee {
  static get(t) {
    return t.getContribution(Eri.ID);
  }
  constructor(t) {
    super(), this._editor = t, this._dndDecorationIds = this._editor.createDecorationsCollection(), this._register(this._editor.onMouseDown(n => this._onEditorMouseDown(n))), this._register(this._editor.onMouseUp(n => this._onEditorMouseUp(n))), this._register(this._editor.onMouseDrag(n => this._onEditorMouseDrag(n))), this._register(this._editor.onMouseDrop(n => this._onEditorMouseDrop(n))), this._register(this._editor.onMouseDropCanceled(() => this._onEditorMouseDropCanceled())), this._register(this._editor.onKeyDown(n => this.onEditorKeyDown(n))), this._register(this._editor.onKeyUp(n => this.onEditorKeyUp(n))), this._register(this._editor.onDidBlurEditorWidget(() => this.onEditorBlur())), this._register(this._editor.onDidBlurEditorText(() => this.onEditorBlur())), this._mouseDown = !1, this._modifierPressed = !1, this._dragSelection = null;
  }
  onEditorBlur() {
    this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1, this._modifierPressed = !1;
  }
  onEditorKeyDown(t) {
    !this._editor.getOption(35) || this._editor.getOption(22) || (kQt(t) && (this._modifierPressed = !0), this._mouseDown && kQt(t) && this._editor.updateOptions({
      mouseStyle: "copy"
    }));
  }
  onEditorKeyUp(t) {
    !this._editor.getOption(35) || this._editor.getOption(22) || (kQt(t) && (this._modifierPressed = !1), this._mouseDown && t.keyCode === Eri.TRIGGER_KEY_VALUE && this._editor.updateOptions({
      mouseStyle: "default"
    }));
  }
  _onEditorMouseDown(t) {
    this._mouseDown = !0;
  }
  _onEditorMouseUp(t) {
    this._mouseDown = !1, this._editor.updateOptions({
      mouseStyle: "text"
    });
  }
  _onEditorMouseDrag(t) {
    const n = t.target;
    if (this._dragSelection === null) {
      const r = (this._editor.getSelections() || []).filter(s => n.position && s.containsPosition(n.position));
      if (r.length === 1) this._dragSelection = r[0];else return;
    }
    kQt(t.event) ? this._editor.updateOptions({
      mouseStyle: "copy"
    }) : this._editor.updateOptions({
      mouseStyle: "default"
    }), n.position && (this._dragSelection.containsPosition(n.position) ? this._removeDecoration() : this.showAt(n.position));
  }
  _onEditorMouseDropCanceled() {
    this._editor.updateOptions({
      mouseStyle: "text"
    }), this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1;
  }
  _onEditorMouseDrop(t) {
    if (t.target && (this._hitContent(t.target) || this._hitMargin(t.target)) && t.target.position) {
      const n = new Yn(t.target.position.lineNumber, t.target.position.column);
      if (this._dragSelection === null) {
        let i = null;
        if (t.event.shiftKey) {
          const r = this._editor.getSelection();
          if (r) {
            const {
              selectionStartLineNumber: s,
              selectionStartColumn: o
            } = r;
            i = [new Ja(s, o, n.lineNumber, n.column)];
          }
        } else i = (this._editor.getSelections() || []).map(r => r.containsPosition(n) ? new Ja(n.lineNumber, n.column, n.lineNumber, n.column) : r);
        this._editor.setSelections(i || [], "mouse", 3);
      } else (!this._dragSelection.containsPosition(n) || (kQt(t.event) || this._modifierPressed) && (this._dragSelection.getEndPosition().equals(n) || this._dragSelection.getStartPosition().equals(n))) && (this._editor.pushUndoStop(), this._editor.executeCommand(Eri.ID, new xTb(this._dragSelection, n, kQt(t.event) || this._modifierPressed)), this._editor.pushUndoStop());
    }
    this._editor.updateOptions({
      mouseStyle: "text"
    }), this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1;
  }
  showAt(t) {
    this._dndDecorationIds.set([{
      range: new _t(t.lineNumber, t.column, t.lineNumber, t.column),
      options: Eri._DECORATION_OPTIONS
    }]), this._editor.revealPosition(t, 1);
  }
  _removeDecoration() {
    this._dndDecorationIds.clear();
  }
  _hitContent(t) {
    return t.type === 6 || t.type === 7;
  }
  _hitMargin(t) {
    return t.type === 2 || t.type === 3 || t.type === 4;
  }
  dispose() {
    this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1, this._modifierPressed = !1, super.dispose();
  }
};
Agr.ID = "editor.contrib.dragAndDrop", Agr.TRIGGER_KEY_VALUE = Di ? ve.Alt : ve.Ctrl, Agr._DECORATION_OPTIONS = Zd.register({
  description: "dnd-target",
  className: "dnd-target"
});
var Aqo = Agr;
vp(Aqo.ID, Aqo, 2), I(), Hr(), ut(), Cc(), wd();
var Rgr,
  KMp = "editor.action.pasteAs";
vp(CL.ID, CL, 0), Hc(new class extends h2 {
  constructor() {
    super({
      id: wMp,
      precondition: dqo,
      kbOpts: {
        weight: 100,
        primary: Me.CtrlCmd | ve.Period
      }
    });
  }
  runEditorCommand(e, t) {
    return CL.get(t)?.changePasteType();
  }
}()), Hc(new class extends h2 {
  constructor() {
    super({
      id: "editor.hidePasteWidget",
      precondition: dqo,
      kbOpts: {
        weight: 100,
        primary: ve.Escape
      }
    });
  }
  runEditorCommand(e, t) {
    CL.get(t)?.clearWidgets();
  }
}()), vo((Rgr = class extends Ka {
  constructor() {
    super({
      id: KMp,
      label: De(1051, "Paste As..."),
      precondition: mn.writable,
      metadata: {
        description: "Paste as",
        args: [{
          name: "args",
          schema: Rgr.argsSchema
        }]
      }
    });
  }
  run(e, t, n) {
    let i;
    return n && ("kind" in n ? i = {
      only: new Ck(n.kind)
    } : "preferences" in n && (i = {
      preferences: n.preferences.map(r => new Ck(r))
    })), CL.get(t)?.pasteAs(i);
  }
}, Rgr.argsSchema = {
  oneOf: [{
    type: "object",
    required: ["kind"],
    properties: {
      kind: {
        type: "string",
        description: k(1049, null)
      }
    }
  }, {
    type: "object",
    required: ["preferences"],
    properties: {
      preferences: {
        type: "array",
        description: k(1050, null),
        items: {
          type: "string"
        }
      }
    }
  }]
}, Rgr)), vo(class extends Ka {
  constructor() {
    super({
      id: "editor.action.pasteAsText",
      label: De(1052, "Paste as Text"),
      precondition: mn.writable
    });
  }
  run(e, t) {
    return CL.get(t)?.pasteAs({
      providerId: eHn.id
    });
  }
}), I(), Hr(), Cc(), I(), br(), gn(), we(), ii(), ut(), Sn(), dn(), pN(), nt(), rr(), Ih(), I();
var ATb = class {
    constructor() {
      this._dragOperations = new Map();
    }
    removeDragOperationTransfer(e) {
      if (e && this._dragOperations.has(e)) {
        const t = this._dragOperations.get(e);
        return this._dragOperations.delete(e), t;
      }
    }
    addDragOperationTransfer(e, t) {
      this._dragOperations.set(e, t);
    }
  },
  Qye = class {
    constructor(e) {
      this.identifier = e;
    }
  };
I(), Mn(), nt();
var uHn = vn("treeViewsDndService");
un(uHn, ATb, 1), wve();
var Rqo = "editor.dropIntoEditor.preferences",
  YMp = "editor.changeDropType",
  Mqo = new Mt("dropWidgetVisible", !1, k(1070, null)),
  AH = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._configService = n, this._languageFeaturesService = i, this._treeViewsDragAndDropService = r, this.treeItemsTransfer = SA.getInstance(), this._dropProgressManager = this._register(t.createInstance(kgr, "dropIntoEditor", e)), this._postDropWidgetManager = this._register(t.createInstance(wgr, "dropIntoEditor", e, Mqo, {
        id: YMp,
        label: k(1071, null)
      }, () => AH._configureDefaultAction ? [AH._configureDefaultAction] : [])), this._register(e.onDropIntoEditor(s => this.onDropIntoEditor(e, s.position, s.event)));
    }
    static get(e) {
      return e.getContribution(AH.ID);
    }
    static setConfigureDefaultAction(e) {
      this._configureDefaultAction = e;
    }
    clearWidgets() {
      this._postDropWidgetManager.clear();
    }
    changeDropType() {
      this._postDropWidgetManager.tryShowSelector();
    }
    async onDropIntoEditor(e, t, n) {
      if (!n.dataTransfer || !e.hasModel()) return;
      AH._currentDropOperation?.cancel(), e.focus(), e.setPosition(t);
      const i = Vb(async r => {
        const s = new We(),
          o = s.add(new zMe(e, 1, void 0, r));
        try {
          const a = await this.extractDataTransferData(n);
          if (a.size === 0 || o.token.isCancellationRequested) return;
          const c = e.getModel();
          if (!c) return;
          const l = this._languageFeaturesService.documentDropEditProvider.ordered(c).filter(h => h.dropMimeTypes ? h.dropMimeTypes.some(p => a.matches(p)) : !0),
            u = await vV(this.getDropEdits(l, c, t, a, o.token), s);
          if (o.token.isCancellationRequested) return;
          if (u.edits.length) {
            const h = this.getInitialActiveEditIndex(c, u.edits),
              p = e.getOption(36).showDropSelector === "afterDrop";
            await this._postDropWidgetManager.applyEditAndShowIfNeeded([_t.fromPositions(t)], {
              activeEditIndex: h,
              allEdits: u.edits
            }, p, async g => g, r);
          }
        } finally {
          s.dispose(), AH._currentDropOperation === i && (AH._currentDropOperation = void 0);
        }
      });
      this._dropProgressManager.showWhile(t, k(1072, null), i, {
        cancel: () => i.cancel()
      }), AH._currentDropOperation = i;
    }
    async getDropEdits(e, t, n, i, r) {
      const s = new We(),
        o = await Pk(Promise.all(e.map(async c => {
          try {
            const l = await c.provideDocumentDropEdits(t, n, i, r);
            if (s.isDisposed) {
              l?.dispose();
              return;
            }
            return l && s.add(l), l?.edits.map(u => ({
              ...u,
              providerId: c.id
            }));
          } catch (l) {
            Ia(l) || console.error(l), console.error(l);
          }
        })), r),
        a = id(o ?? []).flat();
      return {
        edits: fMp(a),
        dispose: () => s.dispose()
      };
    }
    getInitialActiveEditIndex(e, t) {
      const n = this._configService.getValue(Rqo, {
        resource: e.uri
      });
      for (const i of Array.isArray(n) ? n : []) {
        const r = new Ck(i),
          s = t.findIndex(o => o.kind && r.contains(o.kind));
        if (s >= 0) return s;
      }
      return 0;
    }
    async extractDataTransferData(e) {
      if (!e.dataTransfer) return new J$n();
      const t = vgr(e.dataTransfer);
      if (this.treeItemsTransfer.hasData(Qye.prototype)) {
        const n = this.treeItemsTransfer.getData(Qye.prototype);
        if (Array.isArray(n)) for (const i of n) {
          const r = await this._treeViewsDragAndDropService.removeDragOperationTransfer(i.identifier);
          if (r) for (const [s, o] of r) t.replace(s, o);
        }
      }
      return t;
    }
  };
AH.ID = "editor.contrib.dropIntoEditorController", AH = re([C(1, wt), C(2, qt), C(3, sl), C(4, uHn)], AH), vp(AH.ID, AH, 2), aHn(oqo), Hc(new class extends h2 {
  constructor() {
    super({
      id: YMp,
      precondition: Mqo,
      kbOpts: {
        weight: 100,
        primary: Me.CtrlCmd | ve.Period
      }
    });
  }
  runEditorCommand(e, t, n) {
    AH.get(t)?.changeDropType();
  }
}()), Hc(new class extends h2 {
  constructor() {
    super({
      id: "editor.hideDropWidget",
      precondition: Mqo,
      kbOpts: {
        weight: 100,
        primary: ve.Escape
      }
    });
  }
  runEditorCommand(e, t, n) {
    AH.get(t)?.clearWidgets();
  }
}()), $Wt(), I(), gn(), Lr(), ii(), Hr(), we(), Ls(), Ir(), jft(), Cc(), wd(), Vp(), VT(), I(), Ct(), I();
var RTb = {
    0: " ",
    1: "u",
    2: "r"
  },
  XMp = 65535,
  dIe = 16777215,
  ZMp = 4278190080,
  Dqo = class {
    constructor(e) {
      const t = Math.ceil(e / 32);
      this._states = new Uint32Array(t);
    }
    get(e) {
      const t = e / 32 | 0,
        n = e % 32;
      return (this._states[t] & 1 << n) !== 0;
    }
    set(e, t) {
      const n = e / 32 | 0,
        i = e % 32,
        r = this._states[n];
      t ? this._states[n] = r | 1 << i : this._states[n] = r & ~(1 << i);
    }
  },
  Gpe = class VZm {
    constructor(t, n, i) {
      if (t.length !== n.length || t.length > XMp) throw new Error("invalid startIndexes or endIndexes size");
      this._startIndexes = t, this._endIndexes = n, this._collapseStates = new Dqo(t.length), this._userDefinedStates = new Dqo(t.length), this._recoveredStates = new Dqo(t.length), this._types = i, this._parentsComputed = !1;
    }
    ensureParentIndices() {
      if (!this._parentsComputed) {
        this._parentsComputed = !0;
        const t = [],
          n = (i, r) => {
            const s = t[t.length - 1];
            return this.getStartLineNumber(s) <= i && this.getEndLineNumber(s) >= r;
          };
        for (let i = 0, r = this._startIndexes.length; i < r; i++) {
          const s = this._startIndexes[i],
            o = this._endIndexes[i];
          if (s > dIe || o > dIe) throw new Error("startLineNumber or endLineNumber must not exceed " + dIe);
          for (; t.length > 0 && !n(s, o);) t.pop();
          const a = t.length > 0 ? t[t.length - 1] : -1;
          t.push(i), this._startIndexes[i] = s + ((a & 255) << 24), this._endIndexes[i] = o + ((a & 65280) << 16);
        }
      }
    }
    get length() {
      return this._startIndexes.length;
    }
    getStartLineNumber(t) {
      return this._startIndexes[t] & dIe;
    }
    getEndLineNumber(t) {
      return this._endIndexes[t] & dIe;
    }
    getType(t) {
      return this._types ? this._types[t] : void 0;
    }
    hasTypes() {
      return !!this._types;
    }
    isCollapsed(t) {
      return this._collapseStates.get(t);
    }
    setCollapsed(t, n) {
      this._collapseStates.set(t, n);
    }
    isUserDefined(t) {
      return this._userDefinedStates.get(t);
    }
    setUserDefined(t, n) {
      return this._userDefinedStates.set(t, n);
    }
    isRecovered(t) {
      return this._recoveredStates.get(t);
    }
    setRecovered(t, n) {
      return this._recoveredStates.set(t, n);
    }
    getSource(t) {
      return this.isUserDefined(t) ? 1 : this.isRecovered(t) ? 2 : 0;
    }
    setSource(t, n) {
      n === 1 ? (this.setUserDefined(t, !0), this.setRecovered(t, !1)) : n === 2 ? (this.setUserDefined(t, !1), this.setRecovered(t, !0)) : (this.setUserDefined(t, !1), this.setRecovered(t, !1));
    }
    setCollapsedAllOfType(t, n) {
      let i = !1;
      if (this._types) for (let r = 0; r < this._types.length; r++) this._types[r] === t && (this.setCollapsed(r, n), i = !0);
      return i;
    }
    toRegion(t) {
      return new MTb(this, t);
    }
    getParentIndex(t) {
      this.ensureParentIndices();
      const n = ((this._startIndexes[t] & ZMp) >>> 24) + ((this._endIndexes[t] & ZMp) >>> 16);
      return n === XMp ? -1 : n;
    }
    contains(t, n) {
      return this.getStartLineNumber(t) <= n && this.getEndLineNumber(t) >= n;
    }
    findIndex(t) {
      let n = 0,
        i = this._startIndexes.length;
      if (i === 0) return -1;
      for (; n < i;) {
        const r = Math.floor((n + i) / 2);
        t < this.getStartLineNumber(r) ? i = r : n = r + 1;
      }
      return n - 1;
    }
    findRange(t) {
      let n = this.findIndex(t);
      if (n >= 0) {
        if (this.getEndLineNumber(n) >= t) return n;
        for (n = this.getParentIndex(n); n !== -1;) {
          if (this.contains(n, t)) return n;
          n = this.getParentIndex(n);
        }
      }
      return -1;
    }
    toString() {
      const t = [];
      for (let n = 0; n < this.length; n++) t[n] = `[${RTb[this.getSource(n)]}${this.isCollapsed(n) ? "+" : "-"}] ${this.getStartLineNumber(n)}/${this.getEndLineNumber(n)}`;
      return t.join(", ");
    }
    toFoldRange(t) {
      return {
        startLineNumber: this._startIndexes[t] & dIe,
        endLineNumber: this._endIndexes[t] & dIe,
        type: this._types ? this._types[t] : void 0,
        isCollapsed: this.isCollapsed(t),
        source: this.getSource(t)
      };
    }
    static fromFoldRanges(t) {
      const n = t.length,
        i = new Uint32Array(n),
        r = new Uint32Array(n);
      let s = [],
        o = !1;
      for (let c = 0; c < n; c++) {
        const l = t[c];
        i[c] = l.startLineNumber, r[c] = l.endLineNumber, s.push(l.type), l.type && (o = !0);
      }
      o || (s = void 0);
      const a = new VZm(i, r, s);
      for (let c = 0; c < n; c++) t[c].isCollapsed && a.setCollapsed(c, !0), a.setSource(c, t[c].source);
      return a;
    }
    static sanitizeAndMerge(t, n, i, r) {
      i = i ?? Number.MAX_VALUE;
      const s = (b, y) => Array.isArray(b) ? w => w < y ? b[w] : void 0 : w => w < y ? b.toFoldRange(w) : void 0,
        o = s(t, t.length),
        a = s(n, n.length);
      let c = 0,
        l = 0,
        u = o(0),
        h = a(0);
      const p = [];
      let g,
        f = 0;
      const v = [];
      for (; u || h;) {
        let b;
        if (h && (!u || u.startLineNumber >= h.startLineNumber)) u && u.startLineNumber === h.startLineNumber ? (h.source === 1 ? b = h : (b = u, b.isCollapsed = h.isCollapsed && (u.endLineNumber === h.endLineNumber || !r?.startsInside(u.startLineNumber + 1, u.endLineNumber + 1)), b.source = 0), u = o(++c)) : (b = h, h.isCollapsed && h.source === 0 && (b.source = 2)), h = a(++l);else {
          let y = l,
            w = h;
          for (;;) {
            if (!w || w.startLineNumber > u.endLineNumber) {
              b = u;
              break;
            }
            if (w.source === 1 && w.endLineNumber > u.endLineNumber) break;
            w = a(++y);
          }
          u = o(++c);
        }
        if (b) {
          for (; g && g.endLineNumber < b.startLineNumber;) g = p.pop();
          b.endLineNumber > b.startLineNumber && b.startLineNumber > f && b.endLineNumber <= i && (!g || g.endLineNumber >= b.endLineNumber) && (v.push(b), f = b.startLineNumber, g && p.push(g), g = b);
        }
      }
      return v;
    }
  },
  MTb = class {
    constructor(e, t) {
      this.ranges = e, this.index = t;
    }
    get startLineNumber() {
      return this.ranges.getStartLineNumber(this.index);
    }
    get endLineNumber() {
      return this.ranges.getEndLineNumber(this.index);
    }
    get regionIndex() {
      return this.index;
    }
    get parentIndex() {
      return this.ranges.getParentIndex(this.index);
    }
    get isCollapsed() {
      return this.ranges.isCollapsed(this.index);
    }
    containedBy(e) {
      return e.startLineNumber <= this.startLineNumber && e.endLineNumber >= this.endLineNumber;
    }
    containsLine(e) {
      return this.startLineNumber <= e && e <= this.endLineNumber;
    }
    hidesLine(e) {
      return this.startLineNumber < e && e <= this.endLineNumber;
    }
  };
t_();