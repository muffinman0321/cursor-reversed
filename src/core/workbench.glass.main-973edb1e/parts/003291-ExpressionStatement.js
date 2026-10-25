Ui.as(_p.Configuration).registerConfiguration({
  id: "breadcrumbs",
  title: D(3297, null),
  order: 101,
  type: "object",
  properties: {
    "breadcrumbs.enabled": {
      description: D(3298, null),
      type: "boolean",
      default: !0
    },
    "breadcrumbs.filePath": {
      description: D(3299, null),
      type: "string",
      default: "on",
      enum: ["on", "off", "last"],
      enumDescriptions: [D(3300, null), D(3301, null), D(3302, null)]
    },
    "breadcrumbs.symbolPath": {
      description: D(3303, null),
      type: "string",
      default: "on",
      enum: ["on", "off", "last"],
      enumDescriptions: [D(3304, null), D(3305, null), D(3306, null)]
    },
    "breadcrumbs.symbolSortOrder": {
      description: D(3307, null),
      type: "string",
      default: "position",
      scope: 6,
      enum: ["position", "name", "type"],
      enumDescriptions: [D(3308, null), D(3309, null), D(3310, null)]
    },
    "breadcrumbs.icons": {
      description: D(3311, null),
      type: "boolean",
      default: !0
    },
    "breadcrumbs.showFiles": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3312, null)
    },
    "breadcrumbs.showModules": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3313, null)
    },
    "breadcrumbs.showNamespaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3314, null)
    },
    "breadcrumbs.showPackages": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3315, null)
    },
    "breadcrumbs.showClasses": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3316, null)
    },
    "breadcrumbs.showMethods": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3317, null)
    },
    "breadcrumbs.showProperties": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3318, null)
    },
    "breadcrumbs.showFields": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3319, null)
    },
    "breadcrumbs.showConstructors": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3320, null)
    },
    "breadcrumbs.showEnums": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3321, null)
    },
    "breadcrumbs.showInterfaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3322, null)
    },
    "breadcrumbs.showFunctions": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3323, null)
    },
    "breadcrumbs.showVariables": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3324, null)
    },
    "breadcrumbs.showConstants": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3325, null)
    },
    "breadcrumbs.showStrings": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3326, null)
    },
    "breadcrumbs.showNumbers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3327, null)
    },
    "breadcrumbs.showBooleans": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3328, null)
    },
    "breadcrumbs.showArrays": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3329, null)
    },
    "breadcrumbs.showObjects": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3330, null)
    },
    "breadcrumbs.showKeys": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3331, null)
    },
    "breadcrumbs.showNull": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3332, null)
    },
    "breadcrumbs.showEnumMembers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3333, null)
    },
    "breadcrumbs.showStructs": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3334, null)
    },
    "breadcrumbs.showEvents": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3335, null)
    },
    "breadcrumbs.showOperators": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3336, null)
    },
    "breadcrumbs.showTypeParameters": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(3337, null)
    }
  }
});
var V1E = class {
  register(t, e) {
    return at.None;
  }
  getWidget(t) {}
};
Cn(JXe, V1E, 2), E(), Ve(), Qc(), Un(), Xk(), Sgs();
var K1E = class extends at {
  constructor() {
    super(...arguments), this.showing = this._register(new Pb(!1)), this.version = this._register(new Pb(void 0)), this.shouldShowReleaseNotes = this._register(new Pb(!1)), this.lastUpdateHiddenTimeInUnixSeconds = Sc("NoOpUpdateNotificationService.lastUpdateHiddenTimeInUnixSeconds", 0), this.lastUpdateHiddenVersion = Sc("NoOpUpdateNotificationService.lastUpdateHiddenVersion", ""), this.lastPromptTime = Sc("NoOpUpdateNotificationService.lastPromptTime", 0), this.promptsShownForVersion = Sc("NoOpUpdateNotificationService.promptsShownForVersion", {}), this.promptsShownToday = Sc("NoOpUpdateNotificationService.promptsShownToday", 0), this.promptsShownTodayDate = Sc("NoOpUpdateNotificationService.promptsShownTodayDate", ""), this.snoozedUntilTime = Sc("NoOpUpdateNotificationService.snoozedUntilTime", 0), this.forceUpdate = Sc("NoOpUpdateNotificationService.forceUpdate", !1);
  }
  setShowing(t) {}
  setVersion(t) {}
  setShouldShowReleaseNotes(t) {}
  recordPromptShown(t) {}
  setSnooze(t) {}
  clearSnooze() {}
  shouldShowPrompt(t, e) {
    return !1;
  }
  setForceUpdate(t) {}
  cleanupOldVersionEntries(t) {}
};
Cn($Pi, K1E, 2), E(), ug(), Un(), kt(), E(), kt();
var gzs = Qn("keybindingResolveFilter"),
  Y1E = class {
    shouldSkipCandidate(t, e) {
      return !1;
    }
    rewriteCommand(t, e) {
      return t;
    }
  };
IR(), l_();
var X1E = new Set(["actions.find", "actions.findWithSelection", "acceptAlternativeSelectedSuggestion", "acceptSelectedSuggestion", "closeFindWidget", "closeQuickDiff", "closeReferenceSearch", "_lineSelect", "_lineSelectDrag", "createCursor", "cursorBottom", "cursorBottomSelect", "cursorColumnSelectDown", "cursorColumnSelectLeft", "cursorColumnSelectPageDown", "cursorColumnSelectPageUp", "cursorColumnSelectRight", "cursorColumnSelectUp", "cursorDown", "cursorDownSelect", "cursorEnd", "cursorEndSelect", "cursorHome", "cursorHomeSelect", "cursorLeft", "cursorLeftSelect", "cursorLineEnd", "cursorLineEndSelect", "cursorLineStart", "cursorLineStartSelect", "cursorMove", "cursorPageDown", "cursorPageDownSelect", "cursorPageUp", "cursorPageUpSelect", "cursorRight", "cursorRightSelect", "cursorTop", "cursorTopSelect", "cursorUp", "cursorUpSelect", "cursorWordEndRight", "cursorWordEndRightSelect", "cursorWordLeft", "cursorWordLeftSelect", "cursorWordRight", "cursorWordRightSelect", "cursorWordStartLeft", "cursorWordStartLeftSelect", "deleteAllLeft", "deleteAllRight", "deleteLeft", "deleteRight", "deleteWordEndRight", "deleteWordLeft", "deleteWordRight", "deleteWordStartLeft", "editorScroll", "lineBreakInsert", "outdent", "revealLine", "scrollEditorBottom", "scrollEditorTop", "scrollLineDown", "scrollLineUp", "scrollPageDown", "scrollPageUp", "scrollLeft", "scrollRight", "setSelection", "tab", "type", "replacePreviousChar", "undo", "redo", "toggleVim", "focusAndAcceptSuggestion", "focusSuggestion", "hideSuggestWidget", "insertBestCompletion", "insertNextSuggestion", "insertPrevSuggestion", "selectFirstSuggestion", "selectLastSuggestion", "selectNextPageSuggestion", "selectNextSuggestion", "selectPrevPageSuggestion", "selectPrevSuggestion", "toggleExplainMode", "toggleSuggestionDetails", "toggleSuggestionFocus"]),
  Q1E = new Set(["closeReferenceSearch", "goToNextReference", "goToPreviousReference", "openReferenceToSide", "revealReference", "togglePeekWidgetFocus"]),
  Z1E = new Set(["aiSettings.action.focusSearch", "toggleSearchCaseSensitive", "toggleSearchPreserveCase", "toggleSearchRegex", "toggleSearchWholeWord", "workbench.action.navigateBack"]),
  J1E = new Set(["editor.action.clipboardCutAction", "editor.action.clipboardCopyAction", "editor.action.clipboardPasteAction", "editor.action.selectAll"]),
  eSE = new Set(["deleteLeft", "deleteRight", "undo", "redo"]),
  tSE = "workbench.action.terminal.sendSequence",
  nSE = new Set([tSE, "workbench.action.terminal.copySelection", "workbench.action.terminal.copyAndClearSelection", "workbench.action.terminal.copySelectionAsHtml", "workbench.action.terminal.paste", "workbench.action.terminal.pasteSelection", "workbench.action.terminal.selectAll"]);
function G9c(t) {
  return t.getValue("terminalFocusInAny") === !0 ? !1 : t.getValue("glassTilesetRemovableTileFocused") === !0 ? !0 : t.getValue("glassProjectConversationPanesActive") === !0 && t.getValue("glassEditorPanelFocused") !== !0;
}
var vmb = new Map([["workbench.action.navigateBack", {
  overrideCommand: "glass.filesNavigateBack",
  appliesTo: t => t.getValue("glassActiveTabKind") === Ot.File
}], ["workbench.action.navigateEditorGroups", {
  overrideCommand: "glass.focusNextTile",
  appliesTo: G9c
}], ["workbench.action.focusNextGroup", {
  overrideCommand: "glass.focusNextTile",
  appliesTo: G9c
}], ["workbench.action.focusPreviousGroup", {
  overrideCommand: "glass.focusPreviousTile",
  appliesTo: G9c
}], ["saveAll", {
  overrideCommand: "glass.saveAllFiles",
  appliesTo: () => !0
}]]);
function iSE(t, e) {
  return t.startsWith("editor.") ? !0 : t.startsWith("extension.vim") || t.startsWith("vscode-neovim.") ? e === "vim" : t.startsWith("emacs-mcx.") ? e === "emacs" : X1E.has(t);
}
function rSE(t) {
  return t.startsWith("list.") ? !0 : Q1E.has(t);
}
function sSE(t, e, n) {
  return Z1E.has(t) ? !0 : n > 1 ? !1 : vmb.get(t)?.appliesTo(e) === !0;
}
function oSE(t) {
  return J1E.has(t);
}
function aSE(t) {
  return eSE.has(t);
}
function lSE(t, e) {
  return nSE.has(t) && e.getValue("terminalFocus") === !0;
}
var cSE = new Set(["editor.action.triggerSuggest", "focusSuggestion", "toggleSuggestionDetails"]);
function uSE(t) {
  return t !== null && t.startsWith("glass.") && DTe.getCommand(t)?.activeInAuxiliaryWindow !== !0;
}
var _mb = class {
    shouldSkipCandidate(t, e) {
      if (e.getValue(BA.key) !== !0) return !1;
      if (e.getValue(FE.key) === !0 && uSE(this.rewriteCommand(t.command, e))) return !0;
      if (t.command?.startsWith("glass.")) return !1;
      const n = t.command ?? "";
      if (t.isDefault && cSE.has(n)) return !0;
      const r = !!e.getValue("textInputFocus") && !!e.getValue("suggestWidgetVisible") || !!e.getValue("editorTextFocus") || !!e.getValue("editorFocus"),
        s = !!e.getValue("textInputFocus"),
        o = s && !!e.getValue("glassEnvironmentSetupScriptEditor"),
        a = !!e.getValue("listFocus"),
        l = e.getValue("glassKeybindingStyle") ?? "default",
        c = iSE(n, l),
        u = oSE(n),
        d = aSE(n),
        h = rSE(n),
        p = sSE(n, e, t.chords.length),
        f = lSE(n, e);
      return !p && !(r && c) && !(s && u) && !(o && d) && !(a && h) && !f;
    }
    rewriteCommand(t, e) {
      if (!t || e.getValue(BA.key) !== !0) return t;
      const n = vmb.get(t);
      return n === void 0 || !n.appliesTo(e) ? t : n.overrideCommand;
    }
  },
  dSE = gzs;
Cn(dSE, _mb, 1, 1), E(), qt(), Un(), fL(), fu();
var hSE = class extends fzs {
    constructor(t, e) {
      super(e), this.container = t, this.height = 22, this.id = "glass.noop.auxiliaryStatusbar", this.minimumWidth = 0, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = this.height, this.maximumHeight = this.height, this.onDidChange = sn.None, this.element = t;
    }
    layout(t, e, n, i) {}
    focus() {}
    isVisible() {
      return !1;
    }
    isBodyVisible() {
      return !1;
    }
    setExpanded(t) {
      return !1;
    }
    getProgressIndicator() {}
  },
  q9c = class extends fzs {
    constructor(t) {
      super(t), this.storageService = t;
    }
    getPart(t) {
      return this;
    }
    createAuxiliaryStatusbarPart(t) {
      return new hSE(t, this.storageService);
    }
    createScoped(t, e) {
      return e.add(this), this;
    }
  };
q9c = Ae([F(0, Vu)], q9c), Cn(zD, q9c, 2), E(), Un(), PT(), qt(), E(), Ve(), Lt(), kt(), id(), d5(), fL(), Cy(), Rk(), pRe(), yy(), qt(), Un(), PT(), M0(), E(), ho(), za(), bi(), Rk(), hu(), SDi(), tB(), Da(), Eo(), Sn(), ta(), M0(), fs(), AM(), oU();
var bmb = t => {
    throw TypeError(t);
  },
  z9c = (t, e, n) => e.has(t) || bmb("Cannot " + n),
  gq = (t, e, n) => (z9c(t, e, "read from private field"), n ? n.call(t) : e.get(t)),
  vzs = (t, e, n) => e.has(t) ? bmb("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, n),
  V9c = (t, e, n, i) => (z9c(t, e, "write to private field"), i ? i.call(t, n) : e.set(t, n), n),
  _zs = (t, e, n) => (z9c(t, e, "access private method"), n),
  Q8n,
  Jce,
  s3t,
  Z8n,
  Uqi;
function p_(t) {
  return Object.assign(t, {
    apply: function (...n) {
      if (n.length === 0) return Reflect.construct(t, []);
      {
        const i = n.length === 1 ? [] : n[1];
        return Reflect.construct(t, i, n[0].constructor);
      }
    },
    call: function (...n) {
      if (n.length === 0) return Reflect.construct(t, []);
      {
        const [i, ...r] = n;
        return Reflect.construct(t, r, i.constructor);
      }
    }
  });
}
var bzs = class {
  constructor(t) {
    vzs(this, Q8n), V9c(this, Q8n, t);
  }
  static from(...t) {
    let e = t;
    return new bzs(function () {
      if (e) {
        for (const n of e) n && typeof n.dispose == "function" && n.dispose();
        e = void 0;
      }
    });
  }
  dispose() {
    typeof gq(this, Q8n) == "function" && (gq(this, Q8n).call(this), V9c(this, Q8n, void 0));
  }
};
Q8n = new WeakMap(), bzs = Ae([p_], bzs);
var zA = class {
  static Min(...t) {
    if (t.length === 0) throw new TypeError();
    let e = t[0];
    for (let n = 1; n < t.length; n++) {
      const i = t[n];
      i.isBefore(e) && (e = i);
    }
    return e;
  }
  static Max(...t) {
    if (t.length === 0) throw new TypeError();
    let e = t[0];
    for (let n = 1; n < t.length; n++) {
      const i = t[n];
      i.isAfter(e) && (e = i);
    }
    return e;
  }
  static isPosition(t) {
    if (!t) return !1;
    if (t instanceof zA) return !0;
    const {
      line: e,
      character: n
    } = t;
    return typeof e == "number" && typeof n == "number";
  }
  static of(t) {
    if (t instanceof zA) return t;
    if (this.isPosition(t)) return new zA(t.line, t.character);
    throw new Error("Invalid argument, is NOT a position-like object");
  }
  get line() {
    return this._line;
  }
  get character() {
    return this._character;
  }
  constructor(t, e) {
    if (t < 0) throw _S("line must be non-negative");
    if (e < 0) throw _S("character must be non-negative");
    this._line = t, this._character = e;
  }
  isBefore(t) {
    return this._line < t._line ? !0 : t._line < this._line ? !1 : this._character < t._character;
  }
  isBeforeOrEqual(t) {
    return this._line < t._line ? !0 : t._line < this._line ? !1 : this._character <= t._character;
  }
  isAfter(t) {
    return !this.isBeforeOrEqual(t);
  }
  isAfterOrEqual(t) {
    return !this.isBefore(t);
  }
  isEqual(t) {
    return this._line === t._line && this._character === t._character;
  }
  compareTo(t) {
    return this._line < t._line ? -1 : this._line > t.line ? 1 : this._character < t._character ? -1 : this._character > t._character ? 1 : 0;
  }
  translate(t, e = 0) {
    if (t === null || e === null) throw _S();
    let n;
    return typeof t > "u" ? n = 0 : typeof t == "number" ? n = t : (n = typeof t.lineDelta == "number" ? t.lineDelta : 0, e = typeof t.characterDelta == "number" ? t.characterDelta : 0), n === 0 && e === 0 ? this : new zA(this.line + n, this.character + e);
  }
  with(t, e = this.character) {
    if (t === null || e === null) throw _S();
    let n;
    return typeof t > "u" ? n = this.line : typeof t == "number" ? n = t : (n = typeof t.line == "number" ? t.line : this.line, e = typeof t.character == "number" ? t.character : this.character), n === this.line && e === this.character ? this : new zA(n, e);
  }
  toJSON() {
    return {
      line: this.line,
      character: this.character
    };
  }
  [Symbol.for("debug.description")]() {
    return `(${this.line}:${this.character})`;
  }
};
zA = Ae([p_], zA);
var PL = class {
  static isRange(t) {
    return t instanceof PL ? !0 : t ? zA.isPosition(t.start) && zA.isPosition(t.end) : !1;
  }
  static of(t) {
    if (t instanceof PL) return t;
    if (this.isRange(t)) return new PL(t.start, t.end);
    throw new Error("Invalid argument, is NOT a range-like object");
  }
  get start() {
    return this._start;
  }
  get end() {
    return this._end;
  }
  constructor(t, e, n, i) {
    let r, s;
    if (typeof t == "number" && typeof e == "number" && typeof n == "number" && typeof i == "number" ? (r = new zA(t, e), s = new zA(n, i)) : zA.isPosition(t) && zA.isPosition(e) && (r = zA.of(t), s = zA.of(e)), !r || !s) throw new Error("Invalid arguments");
    r.isBefore(s) ? (this._start = r, this._end = s) : (this._start = s, this._end = r);
  }
  contains(t) {
    return PL.isRange(t) ? this.contains(t.start) && this.contains(t.end) : zA.isPosition(t) ? !(zA.of(t).isBefore(this._start) || this._end.isBefore(t)) : !1;
  }
  isEqual(t) {
    return this._start.isEqual(t._start) && this._end.isEqual(t._end);
  }
  intersection(t) {
    const e = zA.Max(t.start, this._start),
      n = zA.Min(t.end, this._end);
    if (!e.isAfter(n)) return new PL(e, n);
  }
  union(t) {
    if (this.contains(t)) return this;
    if (t.contains(this)) return t;
    const e = zA.Min(t.start, this._start),
      n = zA.Max(t.end, this.end);
    return new PL(e, n);
  }
  get isEmpty() {
    return this._start.isEqual(this._end);
  }
  get isSingleLine() {
    return this._start.line === this._end.line;
  }
  with(t, e = this.end) {
    if (t === null || e === null) throw _S();
    let n;
    return t ? zA.isPosition(t) ? n = t : (n = t.start || this.start, e = t.end || this.end) : n = this.start, n.isEqual(this._start) && e.isEqual(this.end) ? this : new PL(n, e);
  }
  toJSON() {
    return [this.start, this.end];
  }
  [Symbol.for("debug.description")]() {
    return ymb(this);
  }
};
PL = Ae([p_], PL);
var yzs = class extends PL {
  static isSelection(t) {
    return t instanceof yzs ? !0 : t ? PL.isRange(t) && zA.isPosition(t.anchor) && zA.isPosition(t.active) && typeof t.isReversed == "boolean" : !1;
  }
  get anchor() {
    return this._anchor;
  }
  get active() {
    return this._active;
  }
  constructor(t, e, n, i) {
    let r, s;
    if (typeof t == "number" && typeof e == "number" && typeof n == "number" && typeof i == "number" ? (r = new zA(t, e), s = new zA(n, i)) : zA.isPosition(t) && zA.isPosition(e) && (r = zA.of(t), s = zA.of(e)), !r || !s) throw new Error("Invalid arguments");
    super(r, s), this._anchor = r, this._active = s;
  }
  get isReversed() {
    return this._anchor === this._end;
  }
  toJSON() {
    return {
      start: this.start,
      end: this.end,
      active: this.active,
      anchor: this.anchor
    };
  }
  [Symbol.for("debug.description")]() {
    return pSE(this);
  }
};
yzs = Ae([p_], yzs);
function ymb(t) {
  return t.isEmpty ? `[${t.start.line}:${t.start.character})` : `[${t.start.line}:${t.start.character} -> ${t.end.line}:${t.end.character})`;
}
function pSE(t) {
  let e = ymb(t);
  return t.isEmpty || (t.active.isEqual(t.start) ? e = `|${e}` : e = `${e}|`), e;
}
var jqi = (t => (t[t.LF = 1] = "LF", t[t.CRLF = 2] = "CRLF", t))(jqi || {}),
  v8e = class {
    static isTextEdit(t) {
      return t instanceof v8e ? !0 : t ? PL.isRange(t) && typeof t.newText == "string" : !1;
    }
    static replace(t, e) {
      return new v8e(t, e);
    }
    static insert(t, e) {
      return v8e.replace(new PL(t, t), e);
    }
    static delete(t) {
      return v8e.replace(t, "");
    }
    static setEndOfLine(t) {
      const e = new v8e(new PL(new zA(0, 0), new zA(0, 0)), "");
      return e.newEol = t, e;
    }
    get range() {
      return this._range;
    }
    set range(t) {
      if (t && !PL.isRange(t)) throw _S("range");
      this._range = t;
    }
    get newText() {
      return this._newText || "";
    }
    set newText(t) {
      if (t && typeof t != "string") throw _S("newText");
      this._newText = t;
    }
    get newEol() {
      return this._newEol;
    }
    set newEol(t) {
      if (t && typeof t != "number") throw _S("newEol");
      this._newEol = t;
    }
    constructor(t, e) {
      this._range = t, this._newText = e;
    }
    toJSON() {
      return {
        range: this.range,
        newText: this.newText,
        newEol: this._newEol
      };
    }
  };
v8e = Ae([p_], v8e);
var wpt = class {
  static isNotebookCellEdit(t) {
    return t instanceof wpt ? !0 : t ? Vqi.isNotebookRange(t) && Array.isArray(t.newCells) : !1;
  }
  static replaceCells(t, e) {
    return new wpt(t, e);
  }
  static insertCells(t, e) {
    return new wpt(new Vqi(t, t), e);
  }
  static deleteCells(t) {
    return new wpt(t, []);
  }
  static updateCellMetadata(t, e) {
    const n = new wpt(new Vqi(t, t), []);
    return n.newCellMetadata = e, n;
  }
  static updateNotebookMetadata(t) {
    const e = new wpt(new Vqi(0, 0), []);
    return e.newNotebookMetadata = t, e;
  }
  constructor(t, e) {
    this.range = t, this.newCells = e;
  }
};
wpt = Ae([p_], wpt);
var Smb = class noo {
    static isSnippetTextEdit(e) {
      return e instanceof noo ? !0 : e ? PL.isRange(e.range) && eQe.isSnippetString(e.snippet) : !1;
    }
    static replace(e, n) {
      return new noo(e, n);
    }
    static insert(e, n) {
      return noo.replace(new PL(e, e), n);
    }
    constructor(e, n) {
      this.range = e, this.snippet = n;
    }
  },
  $rn = (t => (t[t.File = 1] = "File", t[t.Text = 2] = "Text", t[t.Cell = 3] = "Cell", t[t.CellReplace = 5] = "CellReplace", t[t.Snippet = 6] = "Snippet", t))($rn || {}),
  Szs = class {
    constructor() {
      this._edits = [];
    }
    _allEntries() {
      return this._edits;
    }
    renameFile(t, e, n, i) {
      this._edits.push({
        _type: 1,
        from: t,
        to: e,
        options: n,
        metadata: i
      });
    }
    createFile(t, e, n) {
      this._edits.push({
        _type: 1,
        from: void 0,
        to: t,
        options: e,
        metadata: n
      });
    }
    deleteFile(t, e, n) {
      this._edits.push({
        _type: 1,
        from: t,
        to: void 0,
        options: e,
        metadata: n
      });
    }
    replaceNotebookMetadata(t, e, n) {
      this._edits.push({
        _type: 3,
        metadata: n,
        uri: t,
        edit: {
          editType: 5,
          metadata: e
        }
      });
    }
    replaceNotebookCells(t, e, n, i) {
      const r = e.start,
        s = e.end;
      (r !== s || n.length > 0) && this._edits.push({
        _type: 5,
        uri: t,
        index: r,
        count: s - r,
        cells: n,
        metadata: i
      });
    }
    replaceNotebookCellMetadata(t, e, n, i) {
      this._edits.push({
        _type: 3,
        metadata: i,
        uri: t,
        edit: {
          editType: 3,
          index: e,
          metadata: n
        }
      });
    }
    replace(t, e, n, i) {
      this._edits.push({
        _type: 2,
        uri: t,
        edit: new v8e(e, n),
        metadata: i
      });
    }
    insert(t, e, n, i) {
      this.replace(t, new PL(e, e), n, i);
    }
    delete(t, e, n) {
      this.replace(t, e, "", n);
    }
    has(t) {
      return this._edits.some(e => e._type === 2 && e.uri.toString() === t.toString());
    }
    set(t, e) {
      if (e) for (const n of e) {
        if (!n) continue;
        let i, r;
        Array.isArray(n) ? (i = n[0], r = n[1]) : i = n, wpt.isNotebookCellEdit(i) ? i.newCellMetadata ? this.replaceNotebookCellMetadata(t, i.range.start, i.newCellMetadata, r) : i.newNotebookMetadata ? this.replaceNotebookMetadata(t, i.newNotebookMetadata, r) : this.replaceNotebookCells(t, i.range, i.newCells, r) : Smb.isSnippetTextEdit(i) ? this._edits.push({
          _type: 6,
          uri: t,
          range: i.range,
          edit: i.snippet,
          metadata: r,
          keepWhitespace: i.keepWhitespace
        }) : this._edits.push({
          _type: 2,
          uri: t,
          edit: i,
          metadata: r
        });
      } else {
        for (let n = 0; n < this._edits.length; n++) {
          const i = this._edits[n];
          switch (i._type) {
            case 2:
            case 6:
            case 3:
            case 5:
              i.uri.toString() === t.toString() && (this._edits[n] = void 0);
              break;
          }
        }
        Pbr(this._edits);
      }
    }
    get(t) {
      const e = [];
      for (const n of this._edits) n._type === 2 && n.uri.toString() === t.toString() && e.push(n.edit);
      return e;
    }
    entries() {
      const t = new od();
      for (const e of this._edits) if (e._type === 2) {
        let n = t.get(e.uri);
        n || (n = [e.uri, []], t.set(e.uri, n)), n[1].push(e.edit);
      }
      return [...t.values()];
    }
    get size() {
      return this.entries().length;
    }
    toJSON() {
      return this.entries();
    }
  };
Szs = Ae([p_], Szs);
var eQe = class {
  constructor(t) {
    this._tabstop = 1, this.value = t || "";
  }
  static isSnippetString(t) {
    return t instanceof eQe ? !0 : t ? typeof t.value == "string" : !1;
  }
  static _escape(t) {
    return t.replace(/\$|}|\\/g, "\\$&");
  }
  appendText(t) {
    return this.value += eQe._escape(t), this;
  }
  appendTabstop(t = this._tabstop++) {
    return this.value += "$", this.value += t, this;
  }
  appendPlaceholder(t, e = this._tabstop++) {
    if (typeof t == "function") {
      const n = new eQe();
      n._tabstop = this._tabstop, t(n), this._tabstop = n._tabstop, t = n.value;
    } else t = eQe._escape(t);
    return this.value += "${", this.value += e, this.value += ":", this.value += t, this.value += "}", this;
  }
  appendChoice(t, e = this._tabstop++) {
    const n = t.map(i => i.replaceAll(/[|\\,]/g, "\\$&")).join(",");
    return this.value += "${", this.value += e, this.value += "|", this.value += n, this.value += "|}", this;
  }
  appendVariable(t, e) {
    if (typeof e == "function") {
      const n = new eQe();
      n._tabstop = this._tabstop, e(n), this._tabstop = n._tabstop, e = n.value;
    } else typeof e == "string" && (e = e.replace(/\$|}/g, "\\$&"));
    return this.value += "${", this.value += t, e && (this.value += ":", this.value += e), this.value += "}", this;
  }
};
eQe = Ae([p_], eQe);
var $qi = (t => (t[t.Unnecessary = 1] = "Unnecessary", t[t.Deprecated = 2] = "Deprecated", t))($qi || {}),
  _8e = (t => (t[t.Hint = 3] = "Hint", t[t.Information = 2] = "Information", t[t.Warning = 1] = "Warning", t[t.Error = 0] = "Error", t))(_8e || {}),
  o3t = class {
    static isLocation(t) {
      return t instanceof o3t ? !0 : t ? PL.isRange(t.range) && st.isUri(t.uri) : !1;
    }
    constructor(t, e) {
      if (this.uri = t, e) if (PL.isRange(e)) this.range = PL.of(e);else if (zA.isPosition(e)) this.range = new PL(e, e);else throw new Error("Illegal argument");
    }
    toJSON() {
      return {
        uri: this.uri,
        range: this.range
      };
    }
  };
o3t = Ae([p_], o3t);
var kzs = class {
  static is(t) {
    return t ? typeof t.message == "string" && t.location && PL.isRange(t.location.range) && st.isUri(t.location.uri) : !1;
  }
  constructor(t, e) {
    this.location = t, this.message = e;
  }
  static isEqual(t, e) {
    return t === e ? !0 : !t || !e ? !1 : t.message === e.message && t.location.range.isEqual(e.location.range) && t.location.uri.toString() === e.location.uri.toString();
  }
};
kzs = Ae([p_], kzs);
var K9c = class {
  constructor(t, e, n = 0) {
    if (!PL.isRange(t)) throw new TypeError("range must be set");
    if (!e) throw new TypeError("message must be set");
    this.range = t, this.message = e, this.severity = n;
  }
  toJSON() {
    return {
      severity: _8e[this.severity],
      message: this.message,
      range: this.range,
      source: this.source,
      code: this.code
    };
  }
  static isEqual(t, e) {
    return t === e ? !0 : !t || !e ? !1 : t.message === e.message && t.severity === e.severity && t.code === e.code && t.severity === e.severity && t.source === e.source && t.range.isEqual(e.range) && dm(t.tags, e.tags) && dm(t.relatedInformation, e.relatedInformation, kzs.isEqual);
  }
};
K9c = Ae([p_], K9c);
var Y9c = class {
  constructor(t, e) {
    if (!t) throw new Error("Illegal argument, contents must be defined");
    Array.isArray(t) ? this.contents = t : this.contents = [t], this.range = e;
  }
};
Y9c = Ae([p_], Y9c);
var X9c = class extends Y9c {
  constructor(t, e, n, i) {
    super(t, e), this.canIncreaseVerbosity = n, this.canDecreaseVerbosity = i;
  }
};
X9c = Ae([p_], X9c);
var kmb = (t => (t[t.Text = 0] = "Text", t[t.Read = 1] = "Read", t[t.Write = 2] = "Write", t))(kmb || {}),
  Q9c = class {
    constructor(t, e = 0) {
      this.range = t, this.kind = e;
    }
    toJSON() {
      return {
        range: this.range,
        kind: kmb[this.kind]
      };
    }
  };
Q9c = Ae([p_], Q9c);
var Z9c = class {
  constructor(t, e) {
    this.uri = t, this.highlights = e;
  }
  toJSON() {
    return {
      uri: this.uri,
      highlights: this.highlights.map(t => t.toJSON())
    };
  }
};
Z9c = Ae([p_], Z9c);
var ML = (t => (t[t.File = 0] = "File", t[t.Module = 1] = "Module", t[t.Namespace = 2] = "Namespace", t[t.Package = 3] = "Package", t[t.Class = 4] = "Class", t[t.Method = 5] = "Method", t[t.Property = 6] = "Property", t[t.Field = 7] = "Field", t[t.Constructor = 8] = "Constructor", t[t.Enum = 9] = "Enum", t[t.Interface = 10] = "Interface", t[t.Function = 11] = "Function", t[t.Variable = 12] = "Variable", t[t.Constant = 13] = "Constant", t[t.String = 14] = "String", t[t.Number = 15] = "Number", t[t.Boolean = 16] = "Boolean", t[t.Array = 17] = "Array", t[t.Object = 18] = "Object", t[t.Key = 19] = "Key", t[t.Null = 20] = "Null", t[t.EnumMember = 21] = "EnumMember", t[t.Struct = 22] = "Struct", t[t.Event = 23] = "Event", t[t.Operator = 24] = "Operator", t[t.TypeParameter = 25] = "TypeParameter", t))(ML || {}),
  J9c = (t => (t[t.Deprecated = 1] = "Deprecated", t))(J9c || {}),
  wzs = class {
    static validate(t) {
      if (!t.name) throw new Error("name must not be falsy");
    }
    constructor(t, e, n, i, r) {
      this.name = t, this.kind = e, this.containerName = r, typeof n == "string" && (this.containerName = n), i instanceof o3t ? this.location = i : n instanceof PL && (this.location = new o3t(i, n)), wzs.validate(this);
    }
    toJSON() {
      return {
        name: this.name,
        kind: ML[this.kind],
        location: this.location,
        containerName: this.containerName
      };
    }
  };
wzs = Ae([p_], wzs);
var Hqi = class {
  static validate(t) {
    if (!t.name) throw new Error("name must not be falsy");
    if (!t.range.contains(t.selectionRange)) throw new Error("selectionRange must be contained in fullRange");
    t.children?.forEach(Hqi.validate);
  }
  constructor(t, e, n, i, r) {
    this.name = t, this.detail = e, this.kind = n, this.range = i, this.selectionRange = r, this.children = [], Hqi.validate(this);
  }
};
Hqi = Ae([p_], Hqi);
var eBc = (t => (t[t.Invoke = 1] = "Invoke", t[t.Automatic = 2] = "Automatic", t))(eBc || {}),
  wmb = class {
    constructor(t, e) {
      this.title = t, this.kind = e;
    }
  };
wmb = Ae([p_], wmb);
var d6 = class {
  constructor(t) {
    this.value = t;
  }
  append(t) {
    return new d6(this.value ? this.value + d6.sep + t : t);
  }
  intersects(t) {
    return this.contains(t) || t.contains(this);
  }
  contains(t) {
    return this.value === t.value || t.value.startsWith(this.value + d6.sep);
  }
};
d6.sep = ".", d6 = Ae([p_], d6), d6.Empty = new d6(""), d6.QuickFix = d6.Empty.append("quickfix"), d6.Refactor = d6.Empty.append("refactor"), d6.RefactorExtract = d6.Refactor.append("extract"), d6.RefactorInline = d6.Refactor.append("inline"), d6.RefactorMove = d6.Refactor.append("move"), d6.RefactorRewrite = d6.Refactor.append("rewrite"), d6.Source = d6.Empty.append("source"), d6.SourceOrganizeImports = d6.Source.append("organizeImports"), d6.SourceFixAll = d6.Source.append("fixAll"), d6.Notebook = d6.Empty.append("notebook");
var tBc = class {
  constructor(t, e) {
    if (this.range = t, this.parent = e, e && !e.range.contains(this.range)) throw new Error("Invalid argument: parent must contain this range");
  }
};
tBc = Ae([p_], tBc);
var mSE = class {
    constructor(t, e, n, i, r, s) {
      this.kind = t, this.name = e, this.detail = n, this.uri = i, this.range = r, this.selectionRange = s;
    }
  },
  fSE = class {
    constructor(t, e) {
      this.fromRanges = e, this.from = t;
    }
  },
  gSE = class {
    constructor(t, e) {
      this.fromRanges = e, this.to = t;
    }
  },
  Cmb = class {
    constructor(t, e) {
      this.range = t, this.command = e;
    }
    get isResolved() {
      return !!this.command;
    }
  };
Cmb = Ae([p_], Cmb);
var J8n = class {
  constructor(t, e = !1) {
    vzs(this, Jce), V9c(this, Jce, new zg(t, {
      supportThemeIcons: e
    }));
  }
  static isMarkdownString(t) {
    return t instanceof J8n ? !0 : t && t.appendCodeblock && t.appendMarkdown && t.appendText && t.value !== void 0;
  }
  get value() {
    return gq(this, Jce).value;
  }
  set value(t) {
    gq(this, Jce).value = t;
  }
  get isTrusted() {
    return gq(this, Jce).isTrusted;
  }
  set isTrusted(t) {
    gq(this, Jce).isTrusted = t;
  }
  get supportThemeIcons() {
    return gq(this, Jce).supportThemeIcons;
  }
  set supportThemeIcons(t) {
    gq(this, Jce).supportThemeIcons = t;
  }
  get supportHtml() {
    return gq(this, Jce).supportHtml;
  }
  set supportHtml(t) {
    gq(this, Jce).supportHtml = t;
  }
  get baseUri() {
    return gq(this, Jce).baseUri;
  }
  set baseUri(t) {
    gq(this, Jce).baseUri = t;
  }
  appendText(t) {
    return gq(this, Jce).appendText(t), this;
  }
  appendMarkdown(t) {
    return gq(this, Jce).appendMarkdown(t), this;
  }
  appendCodeblock(t, e) {
    return gq(this, Jce).appendCodeblock(e ?? "", t), this;
  }
};
Jce = new WeakMap(), J8n = Ae([p_], J8n);
var Tmb = class {
  constructor(t, e) {
    this.label = t, this.documentation = e;
  }
};
Tmb = Ae([p_], Tmb);
var Emb = class {
  constructor(t, e) {
    this.label = t, this.documentation = e, this.parameters = [];
  }
};
Emb = Ae([p_], Emb);
var Imb = class {
  constructor() {
    this.activeSignature = 0, this.activeParameter = 0, this.signatures = [];
  }
};
Imb = Ae([p_], Imb);
var nBc = class {
  constructor(t) {
    this.value = t;
  }
};
nBc = Ae([p_], nBc);
var iBc = class {
  constructor(t, e, n) {
    this.position = t, this.label = e, this.kind = n;
  }
};
iBc = Ae([p_], iBc);