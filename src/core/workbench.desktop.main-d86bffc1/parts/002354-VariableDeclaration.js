var XHe = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.editor = e, this.openerService = t, this.notificationService = n, this.languageFeaturesService = i, this.providers = this.languageFeaturesService.linkProvider, this.debounceInformation = r.for(this.providers, "Links", {
      min: 1e3,
      max: 4e3
    }), this.computeLinks = this._register(new sc(() => this.computeLinksNow(), 1e3)), this.computePromise = null, this.activeLinksList = null, this.currentOccurrences = {}, this.activeLinkDecorationId = null;
    const s = this._register(new o9t(e));
    this._register(s.onMouseMoveOrRelevantKeyDown(([o, a]) => {
      this._onEditorMouseMove(o, a);
    })), this._register(s.onExecute(o => {
      this.onEditorMouseUp(o);
    })), this._register(s.onCancel(o => {
      this.cleanUpActiveLinkDecoration();
    })), this._register(e.onDidChangeConfiguration(o => {
      o.hasChanged(72) && (this.updateDecorations([]), this.stop(), this.computeLinks.schedule(0));
    })), this._register(e.onDidChangeModelContent(o => {
      this.editor.hasModel() && this.computeLinks.schedule(this.debounceInformation.get(this.editor.getModel()));
    })), this._register(e.onDidChangeModel(o => {
      this.currentOccurrences = {}, this.activeLinkDecorationId = null, this.stop(), this.computeLinks.schedule(0);
    })), this._register(e.onDidChangeModelLanguage(o => {
      this.stop(), this.computeLinks.schedule(0);
    })), this._register(this.providers.onDidChange(o => {
      this.stop(), this.computeLinks.schedule(0);
    })), this.computeLinks.schedule(0);
  }
  static get(e) {
    return e.getContribution(XHe.ID);
  }
  async computeLinksNow() {
    if (!this.editor.hasModel() || !this.editor.getOption(72)) return;
    const e = this.editor.getModel();
    if (!e.isTooLargeForSyncing() && this.providers.has(e)) {
      this.activeLinksList && (this.activeLinksList.dispose(), this.activeLinksList = null), this.computePromise = Vb(t => rLp(this.providers, e, t));
      try {
        const t = new Dk(!1);
        if (this.activeLinksList = await this.computePromise, this.debounceInformation.update(e, t.elapsed()), e.isDisposed()) return;
        this.updateDecorations(this.activeLinksList.links);
      } catch (t) {
        Vr(t);
      } finally {
        this.computePromise = null;
      }
    }
  }
  updateDecorations(e) {
    const t = this.editor.getOption(79) === "altKey",
      n = [],
      i = Object.keys(this.currentOccurrences);
    for (const s of i) {
      const o = this.currentOccurrences[s];
      n.push(o.decorationId);
    }
    const r = [];
    if (e) for (const s of e) r.push(oLp.decoration(s, t));
    this.editor.changeDecorations(s => {
      const o = s.deltaDecorations(n, r);
      this.currentOccurrences = {}, this.activeLinkDecorationId = null;
      for (let a = 0, c = o.length; a < c; a++) {
        const l = new oLp(e[a], o[a]);
        this.currentOccurrences[l.decorationId] = l;
      }
    });
  }
  _onEditorMouseMove(e, t) {
    const n = this.editor.getOption(79) === "altKey";
    if (this.isEnabled(e, t)) {
      this.cleanUpActiveLinkDecoration();
      const i = this.getLinkOccurrence(e.target.position);
      i && this.editor.changeDecorations(r => {
        i.activate(r, n), this.activeLinkDecorationId = i.decorationId;
      });
    } else this.cleanUpActiveLinkDecoration();
  }
  cleanUpActiveLinkDecoration() {
    const e = this.editor.getOption(79) === "altKey";
    if (this.activeLinkDecorationId) {
      const t = this.currentOccurrences[this.activeLinkDecorationId];
      t && this.editor.changeDecorations(n => {
        t.deactivate(n, e);
      }), this.activeLinkDecorationId = null;
    }
  }
  onEditorMouseUp(e) {
    if (!this.isEnabled(e)) return;
    const t = this.getLinkOccurrence(e.target.position);
    t && this.openLinkOccurrence(t, e.hasSideBySideModifier, !0);
  }
  openLinkOccurrence(e, t, n = !1) {
    if (!this.openerService) return;
    const {
      link: i
    } = e;
    i.resolve(ur.None).then(r => {
      if (typeof r == "string" && this.editor.hasModel()) {
        const s = this.editor.getModel().uri;
        if (s.scheme === ft.file && r.startsWith(`${ft.file}:`)) {
          const o = Ae.parse(r);
          if (o.scheme === ft.file) {
            const a = iMe(o);
            let c = null;
            a.startsWith("/./") || a.startsWith("\\.\\") ? c = `.${a.substr(1)}` : (a.startsWith("//./") || a.startsWith("\\\\.\\")) && (c = `.${a.substr(2)}`), c && (r = Zr(s, c));
          }
        }
      }
      return this.openerService.open(r, {
        openToSide: t,
        fromUserGesture: n,
        allowContributedOpeners: !0,
        allowCommands: !0,
        fromWorkspace: !0,
        suppressLocalhostAutoOpenToast: n,
        githubLinkTelemetrySource: "editor_link"
      });
    }, r => {
      const s = r instanceof Error ? r.message : r;
      s === "invalid" ? this.notificationService.warn(k(1419, null, i.url.toString())) : s === "missing" ? this.notificationService.warn(k(1420, null)) : Vr(r);
    });
  }
  getLinkOccurrence(e) {
    if (!this.editor.hasModel() || !e) return null;
    const t = this.editor.getModel().getDecorationsInRange({
      startLineNumber: e.lineNumber,
      startColumn: e.column,
      endLineNumber: e.lineNumber,
      endColumn: e.column
    }, 0, !0);
    for (const n of t) {
      const i = this.currentOccurrences[n.id];
      if (i) return i;
    }
    return null;
  }
  isEnabled(e, t) {
    return !!(e.target.type === 6 && (e.hasTriggerModifier || t && t.keyCodeIsTriggerKey));
  }
  stop() {
    this.computeLinks.cancel(), this.activeLinksList && (this.activeLinksList?.dispose(), this.activeLinksList = null), this.computePromise && (this.computePromise.cancel(), this.computePromise = null);
  }
  dispose() {
    super.dispose(), this.stop();
  }
};
XHe.ID = "editor.linkDetector", XHe = re([C(1, zs), C(2, pi), C(3, sl), C(4, Cee)], XHe);
var sLp = {
    general: Zd.register({
      description: "detected-link",
      stickiness: 1,
      collapseOnReplaceEdit: !0,
      inlineClassName: "detected-link"
    }),
    active: Zd.register({
      description: "detected-link-active",
      stickiness: 1,
      collapseOnReplaceEdit: !0,
      inlineClassName: "detected-link-active"
    })
  },
  oLp = class jPr {
    static decoration(t, n) {
      return {
        range: t.range,
        options: jPr._getOptions(t, n, !1)
      };
    }
    static _getOptions(t, n, i) {
      const r = {
        ...(i ? sLp.active : sLp.general)
      };
      return r.hoverMessage = jAb(t, n), r;
    }
    constructor(t, n) {
      this.link = t, this.decorationId = n;
    }
    activate(t, n) {
      t.changeDecorationOptions(this.decorationId, jPr._getOptions(this.link, n, !0));
    }
    deactivate(t, n) {
      t.changeDecorationOptions(this.decorationId, jPr._getOptions(this.link, n, !1));
    }
  };
function jAb(e, t) {
  const n = e.url && /^command:/i.test(e.url.toString()),
    i = e.tooltip ? e.tooltip : k(n ? 1421 : 1422, null),
    r = k(t ? Di ? 1423 : 1424 : Di ? 1425 : 1426, null);
  if (e.url) {
    let s = "";
    if (/^command:/i.test(e.url.toString())) {
      const a = e.url.toString().match(/^command:([^?#]+)/);
      if (a) {
        const c = a[1];
        s = k(1427, null, c);
      }
    }
    return new Lc("", !0).appendLink(e.url.toString(!0).replace(/ /g, "%20"), i, s).appendMarkdown(` (${r})`);
  } else return new Lc().appendText(`${i} (${r})`);
}
var VAb = class extends Ka {
  constructor() {
    super({
      id: "editor.action.openLink",
      label: De(1428, "Open Link"),
      precondition: void 0
    });
  }
  run(e, t) {
    const n = XHe.get(t);
    if (!n || !t.hasModel()) return;
    const i = t.getSelections();
    for (const r of i) {
      const s = n.getLinkOccurrence(r.getEndPosition());
      s && n.openLinkOccurrence(s, !1);
    }
  }
};
vp(XHe.ID, XHe, 1), vo(VAb), I(), we(), Cc();
var aLp = class fQm extends Ee {
  constructor(t) {
    super(), this._editor = t, this._register(this._editor.onMouseDown(n => {
      const i = this._editor.getOption(122);
      i >= 0 && n.target.type === 6 && n.target.position.column >= i && this._editor.updateOptions({
        stopRenderingLineAfter: -1
      });
    }));
  }
  static get(t) {
    return t.getContribution(fQm.ID);
  }
};
aLp.ID = "editor.contrib.longLinesHelper";
var cLp = aLp;
vp(cLp.ID, cLp, 2), I(), gS(), gn(), Hr(), we(), aN(), Cc(), nss(), rr(), vf(), wd(), $Wt(), ut(), ni(), dn(), Ih(), I(), Ab(), Av(), Vp(), ut(), oc(), us();
var qAb = Nt("editor.wordHighlightBackground", {
  dark: "#575757B8",
  light: "#57575740",
  hcDark: null,
  hcLight: null
}, k(1696, null), !0);
Nt("editor.wordHighlightStrongBackground", {
  dark: "#004972B8",
  light: "#0e639c40",
  hcDark: null,
  hcLight: null
}, k(1697, null), !0), Nt("editor.wordHighlightTextBackground", qAb, k(1698, null), !0);
var zAb = Nt("editor.wordHighlightBorder", {
  light: null,
  dark: null,
  hcDark: qb,
  hcLight: qb
}, k(1699, null));
Nt("editor.wordHighlightStrongBorder", {
  light: null,
  dark: null,
  hcDark: qb,
  hcLight: qb
}, k(1700, null)), Nt("editor.wordHighlightTextBorder", zAb, k(1701, null));
var KAb = Nt("editorOverviewRuler.wordHighlightForeground", "#A0A0A0CC", k(1702, null), !0),
  YAb = Nt("editorOverviewRuler.wordHighlightStrongForeground", "#C0A0C0CC", k(1703, null), !0),
  XAb = Nt("editorOverviewRuler.wordHighlightTextForeground", Bbn, k(1704, null), !0),
  ZAb = Zd.register({
    description: "word-highlight-strong",
    stickiness: 1,
    className: "wordHighlightStrong",
    overviewRuler: {
      color: jS(YAb),
      position: ME.Center
    },
    minimap: {
      color: jS(Ubn),
      position: 1
    }
  }),
  QAb = Zd.register({
    description: "word-highlight-text",
    stickiness: 1,
    className: "wordHighlightText",
    overviewRuler: {
      color: jS(XAb),
      position: ME.Center
    },
    minimap: {
      color: jS(Ubn),
      position: 1
    }
  }),
  JAb = Zd.register({
    description: "selection-highlight-overview",
    stickiness: 1,
    className: "selectionHighlight",
    overviewRuler: {
      color: jS(Bbn),
      position: ME.Center
    },
    minimap: {
      color: jS(Ubn),
      position: 1
    }
  }),
  eRb = Zd.register({
    description: "selection-highlight",
    stickiness: 1,
    className: "selectionHighlight"
  }),
  tRb = Zd.register({
    description: "word-highlight",
    stickiness: 1,
    className: "wordHighlight",
    overviewRuler: {
      color: jS(KAb),
      position: ME.Center
    },
    minimap: {
      color: jS(Ubn),
      position: 1
    }
  });
function nRb(e) {
  return e === DBt.Write ? ZAb : e === DBt.Text ? QAb : tRb;
}
function iRb(e) {
  return e ? eRb : JAb;
}
yx((e, t) => {
  const n = e.getColor(Uss);
  n && t.addRule(`.monaco-editor .selectionHighlight { background-color: ${n.transparent(.5)}; }`);
}), nt();
function tot(e, t) {
  const n = t.filter(i => !e.find(r => r.equals(i)));
  if (n.length >= 1) {
    const i = n.map(s => `line ${s.viewState.position.lineNumber} column ${s.viewState.position.column}`).join(", "),
      r = n.length === 1 ? k(1430, null, i) : k(1431, null, i);
    _x(r);
  }
}
var rRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.insertCursorAbove",
        label: De(1440, "Add Cursor Above"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Alt | ve.UpArrow,
          linux: {
            primary: Me.Shift | Me.Alt | ve.UpArrow,
            secondary: [Me.CtrlCmd | Me.Shift | ve.UpArrow]
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "3_multi",
          title: k(1432, null),
          order: 2
        }
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      let i = !0;
      n && n.logicalLine === !1 && (i = !1);
      const r = t._getViewModel();
      if (r.cursorConfig.readOnly) return;
      r.model.pushStackElement();
      const s = r.getCursorStates();
      r.setCursorStates(n.source, 3, I5.addCursorUp(r, s, i)), r.revealTopMostCursor(n.source), tot(s, r.getCursorStates());
    }
  },
  sRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.insertCursorBelow",
        label: De(1441, "Add Cursor Below"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Alt | ve.DownArrow,
          linux: {
            primary: Me.Shift | Me.Alt | ve.DownArrow,
            secondary: [Me.CtrlCmd | Me.Shift | ve.DownArrow]
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "3_multi",
          title: k(1433, null),
          order: 3
        }
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      let i = !0;
      n && n.logicalLine === !1 && (i = !1);
      const r = t._getViewModel();
      if (r.cursorConfig.readOnly) return;
      r.model.pushStackElement();
      const s = r.getCursorStates();
      r.setCursorStates(n.source, 3, I5.addCursorDown(r, s, i)), r.revealBottomMostCursor(n.source), tot(s, r.getCursorStates());
    }
  },
  oRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.insertCursorAtEndOfEachLineSelected",
        label: De(1442, "Add Cursors to Line Ends"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Shift | Me.Alt | ve.KeyI,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "3_multi",
          title: k(1434, null),
          order: 4
        }
      });
    }
    getCursorsForSelection(e, t, n) {
      if (!e.isEmpty()) {
        for (let i = e.startLineNumber; i < e.endLineNumber; i++) {
          const r = t.getLineMaxColumn(i);
          n.push(new Ja(i, r, i, r));
        }
        e.endColumn > 1 && n.push(new Ja(e.endLineNumber, e.endColumn, e.endLineNumber, e.endColumn));
      }
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getModel(),
        i = t.getSelections(),
        r = t._getViewModel(),
        s = r.getCursorStates(),
        o = [];
      i.forEach(a => this.getCursorsForSelection(a, n, o)), o.length > 0 && t.setSelections(o), tot(s, r.getCursorStates());
    }
  },
  aRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.addCursorsToBottom",
        label: De(1443, "Add Cursors to Bottom"),
        precondition: void 0
      });
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getSelections(),
        i = t.getModel().getLineCount(),
        r = [];
      for (let a = n[0].startLineNumber; a <= i; a++) r.push(new Ja(a, n[0].startColumn, a, n[0].endColumn));
      const s = t._getViewModel(),
        o = s.getCursorStates();
      r.length > 0 && t.setSelections(r), tot(o, s.getCursorStates());
    }
  },
  cRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.addCursorsToTop",
        label: De(1444, "Add Cursors to Top"),
        precondition: void 0
      });
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = t.getSelections(),
        i = [];
      for (let o = n[0].startLineNumber; o >= 1; o--) i.push(new Ja(o, n[0].startColumn, o, n[0].endColumn));
      const r = t._getViewModel(),
        s = r.getCursorStates();
      i.length > 0 && t.setSelections(i), tot(s, r.getCursorStates());
    }
  },
  sfr = class {
    constructor(e, t, n) {
      this.selections = e, this.revealRange = t, this.revealScrollType = n;
    }
  },
  lLp = class XUa {
    constructor(t, n, i, r, s, o, a) {
      this._editor = t, this.findController = n, this.isDisconnectedFromFindController = i, this.searchText = r, this.wholeWord = s, this.matchCase = o, this.currentMatch = a;
    }
    static create(t, n) {
      if (!t.hasModel()) return null;
      const i = n.getState();
      if (!t.hasTextFocus() && i.isRevealed && i.searchString.length > 0) return new XUa(t, n, !1, i.searchString, i.wholeWord, i.matchCase, null);
      let r = !1,
        s,
        o;
      const a = t.getSelections();
      a.length === 1 && a[0].isEmpty() ? (r = !0, s = !0, o = !0) : (s = i.wholeWord, o = i.matchCase);
      const c = t.getSelection();
      let l,
        u = null;
      if (c.isEmpty()) {
        const h = t.getConfiguredWordAtPosition(c.getStartPosition());
        if (!h) return null;
        l = h.word, u = new Ja(c.startLineNumber, h.startColumn, c.startLineNumber, h.endColumn);
      } else l = t.getModel().getValueInRange(c).replace(/\r\n/g, `
`);
      return new XUa(t, n, r, l, s, o, u);
    }
    addSelectionToNextFindMatch() {
      if (!this._editor.hasModel()) return null;
      const t = this._getNextMatch();
      if (!t) return null;
      const n = this._editor.getSelections();
      return new sfr(n.concat(t), t, 0);
    }
    moveSelectionToNextFindMatch() {
      if (!this._editor.hasModel()) return null;
      const t = this._getNextMatch();
      if (!t) return null;
      const n = this._editor.getSelections();
      return new sfr(n.slice(0, n.length - 1).concat(t), t, 0);
    }
    _getNextMatch() {
      if (!this._editor.hasModel()) return null;
      if (this.currentMatch) {
        const r = this.currentMatch;
        return this.currentMatch = null, r;
      }
      this.findController.highlightFindOptions();
      const t = this._editor.getSelections(),
        n = t[t.length - 1],
        i = this._editor.getModel().findNextMatch(this.searchText, n.getEndPosition(), !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1);
      return i ? new Ja(i.range.startLineNumber, i.range.startColumn, i.range.endLineNumber, i.range.endColumn) : null;
    }
    addSelectionToPreviousFindMatch() {
      if (!this._editor.hasModel()) return null;
      const t = this._getPreviousMatch();
      if (!t) return null;
      const n = this._editor.getSelections();
      return new sfr(n.concat(t), t, 0);
    }
    moveSelectionToPreviousFindMatch() {
      if (!this._editor.hasModel()) return null;
      const t = this._getPreviousMatch();
      if (!t) return null;
      const n = this._editor.getSelections();
      return new sfr(n.slice(0, n.length - 1).concat(t), t, 0);
    }
    _getPreviousMatch() {
      if (!this._editor.hasModel()) return null;
      if (this.currentMatch) {
        const r = this.currentMatch;
        return this.currentMatch = null, r;
      }
      this.findController.highlightFindOptions();
      const t = this._editor.getSelections(),
        n = t[t.length - 1],
        i = this._editor.getModel().findPreviousMatch(this.searchText, n.getStartPosition(), !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1);
      return i ? new Ja(i.range.startLineNumber, i.range.startColumn, i.range.endLineNumber, i.range.endColumn) : null;
    }
    selectAll(t) {
      if (!this._editor.hasModel()) return [];
      this.findController.highlightFindOptions();
      const n = this._editor.getModel();
      return t ? n.findMatches(this.searchText, t, !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1, Sy.MAX_SAFE_SMALL_INTEGER) : n.findMatches(this.searchText, !0, !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1, Sy.MAX_SAFE_SMALL_INTEGER);
    }
  },
  uLp = class vQm extends Ee {
    constructor(t) {
      super(), this._sessionDispose = this._register(new We()), this._editor = t, this._ignoreSelectionChange = !1, this._session = null;
    }
    static get(t) {
      return t.getContribution(vQm.ID);
    }
    dispose() {
      this._endSession(), super.dispose();
    }
    _beginSessionIfNeeded(t) {
      if (!this._session) {
        const n = lLp.create(this._editor, t);
        if (!n) return;
        this._session = n;
        const i = {
          searchString: this._session.searchText
        };
        this._session.isDisconnectedFromFindController && (i.wholeWordOverride = 1, i.matchCaseOverride = 1, i.isRegexOverride = 2), t.getState().change(i, !1), this._sessionDispose.add(this._editor.onDidChangeCursorSelection(r => {
          this._ignoreSelectionChange || this._endSession();
        })), this._sessionDispose.add(this._editor.onDidBlurEditorText(() => {
          this._endSession();
        })), this._sessionDispose.add(t.getState().onFindReplaceStateChange(r => {
          (r.matchCase || r.wholeWord) && this._endSession();
        }));
      }
    }
    _endSession() {
      if (this._sessionDispose.clear(), this._session && this._session.isDisconnectedFromFindController) {
        const t = {
          wholeWordOverride: 0,
          matchCaseOverride: 0,
          isRegexOverride: 0
        };
        this._session.findController.getState().change(t, !1);
      }
      this._session = null;
    }
    _setSelections(t) {
      this._ignoreSelectionChange = !0, this._editor.setSelections(t), this._ignoreSelectionChange = !1;
    }
    _expandEmptyToWord(t, n) {
      if (!n.isEmpty()) return n;
      const i = this._editor.getConfiguredWordAtPosition(n.getStartPosition());
      return i ? new Ja(n.startLineNumber, i.startColumn, n.startLineNumber, i.endColumn) : n;
    }
    _applySessionResult(t) {
      t && (this._setSelections(t.selections), t.revealRange && this._editor.revealRangeInCenterIfOutsideViewport(t.revealRange, t.revealScrollType));
    }
    getSession(t) {
      return this._session;
    }
    addSelectionToNextFindMatch(t) {
      if (this._editor.hasModel()) {
        if (!this._session) {
          const n = this._editor.getSelections();
          if (n.length > 1) {
            const r = t.getState().matchCase;
            if (!dLp(this._editor.getModel(), n, r)) {
              const o = this._editor.getModel(),
                a = [];
              for (let c = 0, l = n.length; c < l; c++) a[c] = this._expandEmptyToWord(o, n[c]);
              this._editor.setSelections(a);
              return;
            }
          }
        }
        this._beginSessionIfNeeded(t), this._session && this._applySessionResult(this._session.addSelectionToNextFindMatch());
      }
    }
    addSelectionToPreviousFindMatch(t) {
      this._beginSessionIfNeeded(t), this._session && this._applySessionResult(this._session.addSelectionToPreviousFindMatch());
    }
    moveSelectionToNextFindMatch(t) {
      this._beginSessionIfNeeded(t), this._session && this._applySessionResult(this._session.moveSelectionToNextFindMatch());
    }
    moveSelectionToPreviousFindMatch(t) {
      this._beginSessionIfNeeded(t), this._session && this._applySessionResult(this._session.moveSelectionToPreviousFindMatch());
    }
    selectAll(t) {
      if (!this._editor.hasModel()) return;
      let n = null;
      const i = t.getState();
      if (i.isRevealed && i.searchString.length > 0 && i.isRegex) {
        const r = this._editor.getModel();
        i.searchScope ? n = r.findMatches(i.searchString, i.searchScope, i.isRegex, i.matchCase, i.wholeWord ? this._editor.getOption(136) : null, !1, Sy.MAX_SAFE_SMALL_INTEGER) : n = r.findMatches(i.searchString, !0, i.isRegex, i.matchCase, i.wholeWord ? this._editor.getOption(136) : null, !1, Sy.MAX_SAFE_SMALL_INTEGER);
      } else {
        if (this._beginSessionIfNeeded(t), !this._session) return;
        n = this._session.selectAll(i.searchScope);
      }
      if (n.length > 0) {
        const r = this._editor.getSelection();
        for (let s = 0, o = n.length; s < o; s++) {
          const a = n[s];
          if (a.range.intersectRanges(r)) {
            n[s] = n[0], n[0] = a;
            break;
          }
        }
        this._setSelections(n.map(s => new Ja(s.range.startLineNumber, s.range.startColumn, s.range.endLineNumber, s.range.endColumn)));
      }
    }
    selectAllUsingSelections(t) {
      t.length > 0 && this._setSelections(t);
    }
  };
uLp.ID = "editor.contrib.multiCursorController";
var RHn = uLp,
  PQt = class extends Ka {
    run(e, t) {
      const n = RHn.get(t);
      if (!n) return;
      const i = t._getViewModel();
      if (i) {
        const r = i.getCursorStates(),
          s = sB.get(t);
        if (s) this._run(n, s);else {
          const o = e.get(wt).createInstance(sB, t);
          this._run(n, o), o.dispose();
        }
        tot(r, i.getCursorStates());
      }
    }
  },
  lRb = class extends PQt {
    constructor() {
      super({
        id: "editor.action.addSelectionToNextFindMatch",
        label: De(1445, "Add Selection to Next Find Match"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Me.CtrlCmd | ve.KeyD,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "3_multi",
          title: k(1435, null),
          order: 5
        }
      });
    }
    _run(e, t) {
      e.addSelectionToNextFindMatch(t);
    }
  },
  uRb = class extends PQt {
    constructor() {
      super({
        id: "editor.action.addSelectionToPreviousFindMatch",
        label: De(1446, "Add Selection to Previous Find Match"),
        precondition: void 0,
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "3_multi",
          title: k(1436, null),
          order: 6
        }
      });
    }
    _run(e, t) {
      e.addSelectionToPreviousFindMatch(t);
    }
  },
  dRb = class extends PQt {
    constructor() {
      super({
        id: "editor.action.moveSelectionToNextFindMatch",
        label: De(1447, "Move Last Selection to Next Find Match"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyD),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyD)
          },
          weight: 100
        }
      });
    }
    _run(e, t) {
      e.moveSelectionToNextFindMatch(t);
    }
  },
  hRb = class extends PQt {
    constructor() {
      super({
        id: "editor.action.moveSelectionToPreviousFindMatch",
        label: De(1448, "Move Last Selection to Previous Find Match"),
        precondition: void 0
      });
    }
    _run(e, t) {
      e.moveSelectionToPreviousFindMatch(t);
    }
  },
  pRb = class extends PQt {
    constructor() {
      super({
        id: "editor.action.selectHighlights",
        label: De(1449, "Select All Occurrences of Find Match"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.focus,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyL,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "3_multi",
          title: k(1437, null),
          order: 7
        }
      });
    }
    _run(e, t) {
      e.selectAll(t);
    }
  },
  mRb = class extends PQt {
    constructor() {
      super({
        id: "editor.action.changeAll",
        label: De(1450, "Change All Occurrences"),
        precondition: he.and(mn.writable, mn.editorTextFocus),
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | ve.F2,
          weight: 100
        },
        contextMenuOpts: {
          group: "1_modification",
          order: 1.2
        }
      });
    }
    _run(e, t) {
      e.selectAll(t);
    }
  },
  gRb = class {
    constructor(e, t, n, i, r) {
      this._model = e, this._searchText = t, this._matchCase = n, this._wordSeparators = i, this._cachedFindMatches = null, this._modelVersionId = this._model.getVersionId(), r && this._model === r._model && this._searchText === r._searchText && this._matchCase === r._matchCase && this._wordSeparators === r._wordSeparators && this._modelVersionId === r._modelVersionId && (this._cachedFindMatches = r._cachedFindMatches);
    }
    findMatches() {
      return this._cachedFindMatches === null && (this._cachedFindMatches = this._model.findMatches(this._searchText, !0, !1, this._matchCase, this._wordSeparators, !1).map(e => e.range), this._cachedFindMatches.sort(_t.compareRangesUsingStarts)), this._cachedFindMatches;
    }
  },
  LQt = class extends Ee {
    constructor(e, t) {
      super(), this._languageFeaturesService = t, this.editor = e, this._isEnabled = e.getOption(113), this._decorations = e.createDecorationsCollection(), this.updateSoon = this._register(new sc(() => this._update(), 300)), this.state = null, this._register(e.onDidChangeConfiguration(i => {
        this._isEnabled = e.getOption(113);
      })), this._register(e.onDidChangeCursorSelection(i => {
        this._isEnabled && (i.selection.isEmpty() ? i.reason === 3 ? (this.state && this._setState(null), this.updateSoon.schedule()) : this._setState(null) : this._update());
      })), this._register(e.onDidChangeModel(i => {
        this._setState(null);
      })), this._register(e.onDidChangeModelContent(i => {
        this._isEnabled && this.updateSoon.schedule();
      }));
      const n = sB.get(e);
      n && this._register(n.getState().onFindReplaceStateChange(i => {
        this._update();
      })), this.updateSoon.schedule();
    }
    _update() {
      this._setState(LQt._createState(this.state, this._isEnabled, this.editor));
    }
    static _createState(e, t, n) {
      if (!t || !n.hasModel()) return null;
      const i = n.getSelection();
      if (i.startLineNumber !== i.endLineNumber) return null;
      const r = RHn.get(n);
      if (!r) return null;
      const s = sB.get(n);
      if (!s) return null;
      let o = r.getSession(s);
      if (!o) {
        const l = n.getSelections();
        if (l.length > 1) {
          const h = s.getState().matchCase;
          if (!dLp(n.getModel(), l, h)) return null;
        }
        o = lLp.create(n, s);
      }
      if (!o || o.currentMatch || /^[ \t]+$/.test(o.searchText) || o.searchText.length > 200) return null;
      const a = s.getState(),
        c = a.matchCase;
      if (a.isRevealed) {
        let l = a.searchString;
        c || (l = l.toLowerCase());
        let u = o.searchText;
        if (c || (u = u.toLowerCase()), l === u && o.matchCase === a.matchCase && o.wholeWord === a.wholeWord && !a.isRegex) return null;
      }
      return new gRb(n.getModel(), o.searchText, o.matchCase, o.wholeWord ? n.getOption(136) : null, e);
    }
    _setState(e) {
      if (this.state = e, !this.state) {
        this._decorations.clear();
        return;
      }
      if (!this.editor.hasModel()) return;
      const t = this.editor.getModel();
      if (t.isTooLargeForTokenization()) return;
      const n = this.state.findMatches(),
        i = this.editor.getSelections();
      i.sort(_t.compareRangesUsingStarts);
      const r = [];
      for (let c = 0, l = 0, u = n.length, h = i.length; c < u;) {
        const p = n[c];
        if (l >= h) r.push(p), c++;else {
          const g = _t.compareRangesUsingStarts(p, i[l]);
          g < 0 ? ((i[l].isEmpty() || !_t.areIntersecting(p, i[l])) && r.push(p), c++) : (g > 0 || c++, l++);
        }
      }
      const s = this.editor.getOption(82) !== "off",
        o = this._languageFeaturesService.documentHighlightProvider.has(t) && s,
        a = r.map(c => ({
          range: c,
          options: iRb(o)
        }));
      this._decorations.set(a);
    }
    dispose() {
      this._setState(null), super.dispose();
    }
  };
LQt.ID = "editor.contrib.selectionHighlighter", LQt = re([C(1, sl)], LQt);
function dLp(e, t, n) {
  const i = hLp(e, t[0], !n);
  for (let r = 1, s = t.length; r < s; r++) {
    const o = t[r];
    if (o.isEmpty()) return !1;
    const a = hLp(e, o, !n);
    if (i !== a) return !1;
  }
  return !0;
}
function hLp(e, t, n) {
  const i = e.getValueInRange(t);
  return n ? i.toLowerCase() : i;
}
var fRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.focusNextCursor",
        label: De(1451, "Focus Next Cursor"),
        metadata: {
          description: k(1438, null),
          args: []
        },
        precondition: void 0
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      const i = t._getViewModel();
      if (i.cursorConfig.readOnly) return;
      i.model.pushStackElement();
      const r = Array.from(i.getCursorStates()),
        s = r.shift();
      s && (r.push(s), i.setCursorStates(n.source, 3, r), i.revealPrimaryCursor(n.source, !0), tot(r, i.getCursorStates()));
    }
  },
  vRb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.focusPreviousCursor",
        label: De(1452, "Focus Previous Cursor"),
        metadata: {
          description: k(1439, null),
          args: []
        },
        precondition: void 0
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      const i = t._getViewModel();
      if (i.cursorConfig.readOnly) return;
      i.model.pushStackElement();
      const r = Array.from(i.getCursorStates()),
        s = r.pop();
      s && (r.unshift(s), i.setCursorStates(n.source, 3, r), i.revealPrimaryCursor(n.source, !0), tot(r, i.getCursorStates()));
    }
  };
vp(RHn.ID, RHn, 4), vp(LQt.ID, LQt, 1), vo(rRb), vo(sRb), vo(oRb), vo(lRb), vo(uRb), vo(dRb), vo(hRb), vo(pRb), vo(mRb), vo(aRb), vo(cRb), vo(fRb), vo(vRb), I(), Hr(), zC(), we(), Cc(), wd(), Vp(), Ih(), I(), gn(), ii(), Ct(), we(), P3t(), Vp(), I(), Lr(), ii(), Ir(), Qt(), ya(), Vp(), Ih(), jl(), wi(), dn();
var FIt = {
  Visible: new Mt("parameterHintsVisible", !1),
  MultipleSignatures: new Mt("parameterHintsMultipleSignatures", !1)
};
async function pLp(e, t, n, i, r) {
  const s = e.ordered(t);
  for (const o of s) try {
    const a = await o.provideSignatureHelp(t, n, r, i);
    if (a) return a;
  } catch (a) {
    s1(a);
  }
}
xi.registerCommand("_executeSignatureHelpProvider", async (e, ...t) => {
  const [n, i, r] = t;
  Pm(Ae.isUri(n)), Pm(Yn.isIPosition(i)), Pm(typeof r == "string" || !r);
  const s = e.get(sl),
    o = await e.get(wc).createModelReference(n);
  try {
    const a = await pLp(s.signatureHelpProvider, o.object.textEditorModel, Yn.lift(i), {
      triggerKind: RMe.Invoke,
      isRetrigger: !1,
      triggerCharacter: r
    }, ur.None);
    return a ? (setTimeout(() => a.dispose(), 0), a.value) : void 0;
  } finally {
    o.dispose();
  }
});
var not;
(e => {
  let t;
  (r => {
    r[r.Default = 0] = "Default", r[r.Active = 1] = "Active", r[r.Pending = 2] = "Pending";
  })(t = e.Type || (e.Type = {})), e.Default = {
    type: 0
  };
  class n {
    constructor(s, o) {
      this.request = s, this.previouslyActiveHints = o, this.type = 2;
    }
  }
  e.Pending = n;
  class i {
    constructor(s) {
      this.hints = s, this.type = 1;
    }
  }
  e.Active = i;
})(not || (not = {}));