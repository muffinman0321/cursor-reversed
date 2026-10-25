var z8a,
  JQp,
  AXr,
  a0i,
  eZp,
  Dgk = L({
    "replacePattern.js"() {
      "use strict";

      E(), T0(), ZQp(), z8a = class {
        constructor(t) {
          this.staticValue = t, this.kind = 0;
        }
      }, JQp = class {
        constructor(t) {
          this.pieces = t, this.kind = 1;
        }
      }, AXr = class yvu {
        static fromStaticValue(e) {
          return new yvu([a0i.staticValue(e)]);
        }
        get hasReplacementPatterns() {
          return this._state.kind === 1;
        }
        constructor(e) {
          !e || e.length === 0 ? this._state = new z8a("") : e.length === 1 && e[0].staticValue !== null ? this._state = new z8a(e[0].staticValue) : this._state = new JQp(e);
        }
        buildReplaceString(e, n) {
          if (this._state.kind === 0) return n ? q8a(e, this._state.staticValue) : this._state.staticValue;
          let i = "";
          for (let r = 0, s = this._state.pieces.length; r < s; r++) {
            const o = this._state.pieces[r];
            if (o.staticValue !== null) {
              i += o.staticValue;
              continue;
            }
            let a = yvu._substitute(o.matchIndex, e);
            if (o.caseOps !== null && o.caseOps.length > 0) {
              const l = [],
                c = o.caseOps.length;
              let u = 0;
              for (let d = 0, h = a.length; d < h; d++) {
                if (u >= c) {
                  l.push(a.slice(d));
                  break;
                }
                switch (o.caseOps[u]) {
                  case "U":
                    l.push(a[d].toUpperCase());
                    break;
                  case "u":
                    l.push(a[d].toUpperCase()), u++;
                    break;
                  case "L":
                    l.push(a[d].toLowerCase());
                    break;
                  case "l":
                    l.push(a[d].toLowerCase()), u++;
                    break;
                  default:
                    l.push(a[d]);
                }
              }
              a = l.join("");
            }
            i += a;
          }
          return i;
        }
        static _substitute(e, n) {
          if (n === null) return "";
          if (e === 0) return n[0];
          let i = "";
          for (; e > 0;) {
            if (e < n.length) return (n[e] || "") + i;
            i = String(e % 10) + i, e = Math.floor(e / 10);
          }
          return "$" + i;
        }
      }, a0i = class yso {
        static staticValue(e) {
          return new yso(e, -1, null);
        }
        static matchIndex(e) {
          return new yso(null, e, null);
        }
        static caseOps(e, n) {
          return new yso(null, e, n);
        }
        constructor(e, n, i) {
          this.staticValue = e, this.matchIndex = n, !i || i.length === 0 ? this.caseOps = null : this.caseOps = i.slice(0);
        }
      }, eZp = class {
        constructor(t) {
          this._source = t, this._lastCharIndex = 0, this._result = [], this._resultLen = 0, this._currentStaticPiece = "";
        }
        emitUnchanged(t) {
          this._emitStatic(this._source.substring(this._lastCharIndex, t)), this._lastCharIndex = t;
        }
        emitStatic(t, e) {
          this._emitStatic(t), this._lastCharIndex = e;
        }
        _emitStatic(t) {
          t.length !== 0 && (this._currentStaticPiece += t);
        }
        emitMatchIndex(t, e, n) {
          this._currentStaticPiece.length !== 0 && (this._result[this._resultLen++] = a0i.staticValue(this._currentStaticPiece), this._currentStaticPiece = ""), this._result[this._resultLen++] = a0i.caseOps(t, n), this._lastCharIndex = e;
        }
        finalize() {
          return this.emitUnchanged(this._source.length), this._currentStaticPiece.length !== 0 && (this._result[this._resultLen++] = a0i.staticValue(this._currentStaticPiece), this._currentStaticPiece = ""), new AXr(this._result);
        }
      };
    }
  }),
  sqe,
  Ngk,
  nqt,
  RXr,
  kEn,
  wEn,
  CEn,
  l0i,
  TEn,
  NC,
  fot,
  tZp,
  nZp,
  hCt = L({
    "findModel.js"() {
      "use strict";

      E(), p4(), Xn(), Oa(), Ve(), Sz(), Gvn(), qc(), Js(), wy(), m1t(), KQp(), Pgk(), Dgk(), Vi(), sqe = new pn("findWidgetVisible", !1), Ngk = sqe.toNegated(), nqt = new pn("findInputFocussed", !1), RXr = new pn("replaceInputFocussed", !1), kEn = {
        primary: dt.Alt | Xe.KeyC,
        mac: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyC
        }
      }, wEn = {
        primary: dt.Alt | Xe.KeyW,
        mac: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyW
        }
      }, CEn = {
        primary: dt.Alt | Xe.KeyR,
        mac: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyR
        }
      }, l0i = {
        primary: dt.Alt | Xe.KeyL,
        mac: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyL
        }
      }, TEn = {
        primary: dt.Alt | Xe.KeyP,
        mac: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyP
        }
      }, NC = {
        StartFindAction: "actions.find",
        StartFindWithSelection: "actions.findWithSelection",
        StartFindWithArgs: "editor.actions.findWithArgs",
        NextMatchFindAction: "editor.action.nextMatchFindAction",
        PreviousMatchFindAction: "editor.action.previousMatchFindAction",
        GoToMatchFindAction: "editor.action.goToMatchFindAction",
        NextSelectionMatchFindAction: "editor.action.nextSelectionMatchFindAction",
        PreviousSelectionMatchFindAction: "editor.action.previousSelectionMatchFindAction",
        StartFindReplaceAction: "editor.action.startFindReplaceAction",
        CloseFindWidgetCommand: "closeFindWidget",
        ToggleCaseSensitiveCommand: "toggleFindCaseSensitive",
        ToggleWholeWordCommand: "toggleFindWholeWord",
        ToggleRegexCommand: "toggleFindRegex",
        ToggleSearchScopeCommand: "toggleFindInSelection",
        TogglePreserveCaseCommand: "togglePreserveCase",
        ReplaceOneAction: "editor.action.replaceOne",
        ReplaceAllAction: "editor.action.replaceAll",
        SelectAllMatchesAction: "editor.action.selectAllMatches",
        StartAiInstantSearchAction: "editor.action.startAiInstantSearch"
      }, fot = 19999, tZp = 240, nZp = class Sso {
        constructor(e, n) {
          this._toDispose = new Pt(), this._editor = e, this._state = n, this._isDisposed = !1, this._startSearchingTimer = new ZE(), this._decorations = new xXr(e), this._toDispose.add(this._decorations), this._updateDecorationsScheduler = new Wu(() => {
            if (this._editor.hasModel()) return this.research(!1);
          }, 100), this._toDispose.add(this._updateDecorationsScheduler), this._toDispose.add(this._editor.onDidChangeCursorPosition(i => {
            (i.reason === 3 || i.reason === 5 || i.reason === 6) && this._decorations.setStartPosition(this._editor.getPosition());
          })), this._ignoreModelContentChanged = !1, this._toDispose.add(this._editor.onDidChangeModelContent(i => {
            this._ignoreModelContentChanged || (i.isFlush && this._decorations.reset(), this._decorations.setStartPosition(this._editor.getPosition()), this._updateDecorationsScheduler.schedule());
          })), this._toDispose.add(this._state.onFindReplaceStateChange(i => this._onStateChanged(i))), this.research(!1, this._state.searchScope);
        }
        dispose() {
          this._isDisposed = !0, Bc(this._startSearchingTimer), this._toDispose.dispose();
        }
        _onStateChanged(e) {
          this._isDisposed || this._editor.hasModel() && (e.searchString || e.isReplaceRevealed || e.isRegex || e.wholeWord || e.matchCase || e.searchScope) && (this._editor.getModel().isTooLargeForSyncing() ? (this._startSearchingTimer.cancel(), this._startSearchingTimer.setIfNotSet(() => {
            e.searchScope ? this.research(e.moveCursor, this._state.searchScope) : this.research(e.moveCursor);
          }, tZp)) : e.searchScope ? this.research(e.moveCursor, this._state.searchScope) : this.research(e.moveCursor));
        }
        static _getSearchRange(e, n) {
          return n || e.getFullModelRange();
        }
        research(e, n) {
          let i = null;
          typeof n < "u" ? n !== null && (Array.isArray(n) ? i = n : i = [n]) : i = this._decorations.getFindScopes(), i !== null && (i = i.map(a => {
            if (a.startLineNumber !== a.endLineNumber) {
              let l = a.endLineNumber;
              return a.endColumn === 1 && (l = l - 1), new zt(a.startLineNumber, 1, l, this._editor.getModel().getLineMaxColumn(l));
            }
            return a;
          }));
          const r = this._findMatches(i, !1, fot);
          this._decorations.set(r, i);
          const s = this._editor.getSelection();
          let o = this._decorations.getCurrentMatchesPosition(s);
          if (o === 0 && r.length > 0) {
            const a = i$e(r.map(l => l.range), l => zt.compareRangesUsingStarts(l, s) >= 0);
            o = a > 0 ? a - 1 + 1 : o;
          }
          this._state.changeMatchInfo(o, this._decorations.getCount(), void 0), e && this._editor.getOption(43).cursorMoveOnType && this._moveToNextMatch(this._decorations.getStartPosition());
        }
        _hasMatches() {
          return this._state.matchesCount > 0;
        }
        _cannotFind() {
          if (!this._hasMatches()) {
            const e = this._decorations.getFindScope();
            return e && this._editor.revealRangeInCenterIfOutsideViewport(e, 0), !0;
          }
          return !1;
        }
        _setCurrentFindMatch(e) {
          const n = this._decorations.setCurrentFindMatch(e);
          this._state.changeMatchInfo(n, this._decorations.getCount(), e), this._editor.setSelection(e), this._editor.revealRangeInCenterIfOutsideViewport(e, 0);
        }
        _prevSearchPosition(e) {
          const n = this._state.isRegex && (this._state.searchString.indexOf("^") >= 0 || this._state.searchString.indexOf("$") >= 0);
          let {
            lineNumber: i,
            column: r
          } = e;
          const s = this._editor.getModel();
          return n || r === 1 ? (i === 1 ? i = s.getLineCount() : i--, r = s.getLineMaxColumn(i)) : r--, new rr(i, r);
        }
        _moveToPrevMatch(e, n = !1) {
          if (!this._state.canNavigateBack()) {
            const u = this._decorations.matchAfterPosition(e);
            u && this._setCurrentFindMatch(u);
            return;
          }
          if (this._decorations.getCount() < fot) {
            let u = this._decorations.matchBeforePosition(e);
            u && u.isEmpty() && u.getStartPosition().equals(e) && (e = this._prevSearchPosition(e), u = this._decorations.matchBeforePosition(e)), u && this._setCurrentFindMatch(u);
            return;
          }
          if (this._cannotFind()) return;
          const i = this._decorations.getFindScope(),
            r = Sso._getSearchRange(this._editor.getModel(), i);
          r.getEndPosition().isBefore(e) && (e = r.getEndPosition()), e.isBefore(r.getStartPosition()) && (e = r.getEndPosition());
          const {
              lineNumber: s,
              column: o
            } = e,
            a = this._editor.getModel();
          let l = new rr(s, o),
            c = a.findPreviousMatch(this._state.searchString, l, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, !1);
          if (c && c.range.isEmpty() && c.range.getStartPosition().equals(l) && (l = this._prevSearchPosition(l), c = a.findPreviousMatch(this._state.searchString, l, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, !1)), !!c) {
            if (!n && !r.containsRange(c.range)) return this._moveToPrevMatch(c.range.getStartPosition(), !0);
            this._setCurrentFindMatch(c.range);
          }
        }
        moveToPrevMatch() {
          this._moveToPrevMatch(this._editor.getSelection().getStartPosition());
        }
        _nextSearchPosition(e) {
          const n = this._state.isRegex && (this._state.searchString.indexOf("^") >= 0 || this._state.searchString.indexOf("$") >= 0);
          let {
            lineNumber: i,
            column: r
          } = e;
          const s = this._editor.getModel();
          return n || r === s.getLineMaxColumn(i) ? (i === s.getLineCount() ? i = 1 : i++, r = 1) : r++, new rr(i, r);
        }
        _moveToNextMatch(e) {
          if (!this._state.canNavigateForward()) {
            const i = this._decorations.matchBeforePosition(e);
            i && this._setCurrentFindMatch(i);
            return;
          }
          if (this._decorations.getCount() < fot) {
            let i = this._decorations.matchAfterPosition(e);
            i && i.isEmpty() && i.getStartPosition().equals(e) && (e = this._nextSearchPosition(e), i = this._decorations.matchAfterPosition(e)), i && this._setCurrentFindMatch(i);
            return;
          }
          const n = this._getNextMatch(e, !1, !0);
          n && this._setCurrentFindMatch(n.range);
        }
        _getNextMatch(e, n, i, r = !1) {
          if (this._cannotFind()) return null;
          const s = this._decorations.getFindScope(),
            o = Sso._getSearchRange(this._editor.getModel(), s);
          o.getEndPosition().isBefore(e) && (e = o.getStartPosition()), e.isBefore(o.getStartPosition()) && (e = o.getStartPosition());
          const {
              lineNumber: a,
              column: l
            } = e,
            c = this._editor.getModel();
          let u = new rr(a, l),
            d = c.findNextMatch(this._state.searchString, u, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, n);
          return i && d && d.range.isEmpty() && d.range.getStartPosition().equals(u) && (u = this._nextSearchPosition(u), d = c.findNextMatch(this._state.searchString, u, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, n)), d ? !r && !o.containsRange(d.range) ? this._getNextMatch(d.range.getEndPosition(), n, i, !0) : d : null;
        }
        moveToNextMatch() {
          this._moveToNextMatch(this._editor.getSelection().getEndPosition());
        }
        _moveToMatch(e) {
          const n = this._decorations.getDecorationRangeAt(e);
          n && this._setCurrentFindMatch(n);
        }
        moveToMatch(e) {
          this._moveToMatch(e);
        }
        _getReplacePattern() {
          return this._state.isRegex ? Mgk(this._state.replaceString) : AXr.fromStaticValue(this._state.replaceString);
        }
        replace() {
          if (!this._hasMatches()) return;
          const e = this._getReplacePattern(),
            n = this._editor.getSelection(),
            i = this._getNextMatch(n.getStartPosition(), !0, !1);
          if (i) if (n.equalsRange(i.range)) {
            const r = e.buildReplaceString(i.matches, this._state.preserveCase),
              s = new CW(n, r);
            this._executeEditorCommand("replace", s), this._decorations.setStartPosition(new rr(n.startLineNumber, n.startColumn + r.length)), this.research(!0);
          } else this._decorations.setStartPosition(this._editor.getPosition()), this._setCurrentFindMatch(i.range);
        }
        _findMatches(e, n, i) {
          const r = (e || [null]).map(s => Sso._getSearchRange(this._editor.getModel(), s));
          return this._editor.getModel().findMatches(this._state.searchString, r, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, n, i);
        }
        replaceAll() {
          if (!this._hasMatches()) return;
          const e = this._decorations.getFindScopes();
          e === null && this._state.matchesCount >= fot ? this._largeReplaceAll() : this._regularReplaceAll(e), this.research(!1);
        }
        _largeReplaceAll() {
          const n = new nRe(this._state.searchString, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null).parseSearchRequest();
          if (!n) return;
          let i = n.regex;
          if (!i.multiline) {
            let d = "mu";
            i.ignoreCase && (d += "i"), i.global && (d += "g"), i = new RegExp(i.source, d);
          }
          const r = this._editor.getModel(),
            s = r.getValue(1),
            o = r.getFullModelRange(),
            a = this._getReplacePattern();
          let l;
          const c = this._state.preserveCase;
          a.hasReplacementPatterns || c ? l = s.replace(i, function () {
            return a.buildReplaceString(arguments, c);
          }) : l = s.replace(i, a.buildReplaceString(null, c));
          const u = new zIr(o, l, this._editor.getSelection());
          this._executeEditorCommand("replaceAll", u);
        }
        _regularReplaceAll(e) {
          const n = this._getReplacePattern(),
            i = this._findMatches(e, n.hasReplacementPatterns || this._state.preserveCase, rI.MAX_SAFE_SMALL_INTEGER),
            r = [];
          for (let o = 0, a = i.length; o < a; o++) r[o] = n.buildReplaceString(i[o].matches, this._state.preserveCase);
          const s = new YQp(this._editor.getSelection(), i.map(o => o.range), r);
          this._executeEditorCommand("replaceAll", s);
        }
        selectAllMatches() {
          if (!this._hasMatches()) return;
          const e = this._decorations.getFindScopes();
          let i = this._findMatches(e, !1, rI.MAX_SAFE_SMALL_INTEGER).map(s => new _u(s.range.startLineNumber, s.range.startColumn, s.range.endLineNumber, s.range.endColumn));
          const r = this._editor.getSelection();
          for (let s = 0, o = i.length; s < o; s++) if (i[s].equalsRange(r)) {
            i = [r].concat(i.slice(0, s)).concat(i.slice(s + 1));
            break;
          }
          this._editor.setSelections(i);
        }
        _executeEditorCommand(e, n) {
          try {
            this._ignoreModelContentChanged = !0, this._editor.pushUndoStop(), this._editor.executeCommand(e, n), this._editor.pushUndoStop();
          } finally {
            this._ignoreModelContentChanged = !1;
          }
        }
      };
    }
  }),
  Lgk = L({
    "findOptionsWidget.css"() {}
  }),
  V8a,
  iZp,
  Ogk = L({
    "findOptionsWidget.js"() {
      "use strict";

      E(), qn(), Lgk(), Mph(), MY(), Xn(), hCt(), Ip(), lR(), V8a = class tdy extends S4 {
        constructor(e, n, i) {
          super(), this._hideSoon = this._register(new Wu(() => this._hide(), 2e3)), this._isVisible = !1, this._editor = e, this._state = n, this._keybindingService = i, this._domNode = document.createElement("div"), this._domNode.className = "findOptionsWidget", this._domNode.style.display = "none", this._domNode.style.top = "10px", this._domNode.style.zIndex = "12", this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true");
          const r = {
              inputActiveOptionBorder: tl(l_n),
              inputActiveOptionForeground: tl(c_n),
              inputActiveOptionBackground: tl(U7t)
            },
            s = this._register(yHe());
          this.caseSensitive = this._register(new ena({
            appendTitle: this._keybindingLabelFor(NC.ToggleCaseSensitiveCommand),
            isChecked: this._state.matchCase,
            hoverDelegate: s,
            ...r
          })), this._domNode.appendChild(this.caseSensitive.domNode), this._register(this.caseSensitive.onChange(() => {
            this._state.change({
              matchCase: this.caseSensitive.checked
            }, !1);
          })), this.wholeWords = this._register(new tna({
            appendTitle: this._keybindingLabelFor(NC.ToggleWholeWordCommand),
            isChecked: this._state.wholeWord,
            hoverDelegate: s,
            ...r
          })), this._domNode.appendChild(this.wholeWords.domNode), this._register(this.wholeWords.onChange(() => {
            this._state.change({
              wholeWord: this.wholeWords.checked
            }, !1);
          })), this.regex = this._register(new nna({
            appendTitle: this._keybindingLabelFor(NC.ToggleRegexCommand),
            isChecked: this._state.isRegex,
            hoverDelegate: s,
            ...r
          })), this._domNode.appendChild(this.regex.domNode), this._register(this.regex.onChange(() => {
            this._state.change({
              isRegex: this.regex.checked
            }, !1);
          })), this._editor.addOverlayWidget(this), this._register(this._state.onFindReplaceStateChange(o => {
            let a = !1;
            o.isRegex && (this.regex.checked = this._state.isRegex, a = !0), o.wholeWord && (this.wholeWords.checked = this._state.wholeWord, a = !0), o.matchCase && (this.caseSensitive.checked = this._state.matchCase, a = !0), !this._state.isRevealed && a && this._revealTemporarily();
          })), this._register(si(this._domNode, Mr.MOUSE_LEAVE, o => this._onMouseLeave())), this._register(si(this._domNode, "mouseover", o => this._onMouseOver()));
        }
        _keybindingLabelFor(e) {
          const n = this._keybindingService.lookupKeybinding(e);
          return n ? ` (${n.getLabel()})` : "";
        }
        dispose() {
          this._editor.removeOverlayWidget(this), super.dispose();
        }
        getId() {
          return tdy.ID;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return {
            preference: 0
          };
        }
        highlightFindOptions() {
          this._revealTemporarily();
        }
        _revealTemporarily() {
          this._show(), this._hideSoon.schedule();
        }
        _onMouseLeave() {
          this._hideSoon.schedule();
        }
        _onMouseOver() {
          this._hideSoon.cancel();
        }
        _show() {
          this._isVisible || (this._isVisible = !0, this._domNode.style.display = "block");
        }
        _hide() {
          this._isVisible && (this._isVisible = !1, this._domNode.style.display = "none");
        }
      }, V8a.ID = "editor.contrib.findOptionsWidget", iZp = V8a;
    }
  });
function PXr(t, e) {
  return t === 1 ? !0 : t === 2 ? !1 : e;
}
var K8a,
  Y8a = L({
    "findState.js"() {
      "use strict";

      E(), qt(), Ve(), Js(), hCt(), K8a = class extends at {
        constructor() {
          super(), this._onFindReplaceStateChange = this._register(new Ze()), this.onFindReplaceStateChange = this._onFindReplaceStateChange.event, this._searchString = "", this._replaceString = "", this._isRevealed = !1, this._isReplaceRevealed = !1, this._isRegex = !1, this._isRegexOverride = 0, this._wholeWord = !1, this._wholeWordOverride = 0, this._matchCase = !1, this._matchCaseOverride = 0, this._preserveCase = !1, this._preserveCaseOverride = 0, this._searchScope = null, this._matchesPosition = 0, this._matchesCount = 0, this._currentMatch = null, this._loop = !0, this._isSearching = !1, this._filters = null;
        }
        get searchString() {
          return this._searchString;
        }
        get replaceString() {
          return this._replaceString;
        }
        get isRevealed() {
          return this._isRevealed;
        }
        get isReplaceRevealed() {
          return this._isReplaceRevealed;
        }
        get isRegex() {
          return PXr(this._isRegexOverride, this._isRegex);
        }
        get wholeWord() {
          return PXr(this._wholeWordOverride, this._wholeWord);
        }
        get matchCase() {
          return PXr(this._matchCaseOverride, this._matchCase);
        }
        get preserveCase() {
          return PXr(this._preserveCaseOverride, this._preserveCase);
        }
        get actualIsRegex() {
          return this._isRegex;
        }
        get actualWholeWord() {
          return this._wholeWord;
        }
        get actualMatchCase() {
          return this._matchCase;
        }
        get actualPreserveCase() {
          return this._preserveCase;
        }
        get searchScope() {
          return this._searchScope;
        }
        get matchesPosition() {
          return this._matchesPosition;
        }
        get matchesCount() {
          return this._matchesCount;
        }
        get currentMatch() {
          return this._currentMatch;
        }
        get isSearching() {
          return this._isSearching;
        }
        get filters() {
          return this._filters;
        }
        changeMatchInfo(t, e, n) {
          const i = {
            moveCursor: !1,
            updateHistory: !1,
            searchString: !1,
            replaceString: !1,
            isRevealed: !1,
            isReplaceRevealed: !1,
            isRegex: !1,
            wholeWord: !1,
            matchCase: !1,
            preserveCase: !1,
            searchScope: !1,
            matchesPosition: !1,
            matchesCount: !1,
            currentMatch: !1,
            loop: !1,
            isSearching: !1,
            filters: !1
          };
          let r = !1;
          e === 0 && (t = 0), t > e && (t = e), this._matchesPosition !== t && (this._matchesPosition = t, i.matchesPosition = !0, r = !0), this._matchesCount !== e && (this._matchesCount = e, i.matchesCount = !0, r = !0), typeof n < "u" && (zt.equalsRange(this._currentMatch, n) || (this._currentMatch = n, i.currentMatch = !0, r = !0)), r && this._onFindReplaceStateChange.fire(i);
        }
        change(t, e, n = !0) {
          const i = {
            moveCursor: e,
            updateHistory: n,
            searchString: !1,
            replaceString: !1,
            isRevealed: !1,
            isReplaceRevealed: !1,
            isRegex: !1,
            wholeWord: !1,
            matchCase: !1,
            preserveCase: !1,
            searchScope: !1,
            matchesPosition: !1,
            matchesCount: !1,
            currentMatch: !1,
            loop: !1,
            isSearching: !1,
            filters: !1
          };
          let r = !1;
          const s = this.isRegex,
            o = this.wholeWord,
            a = this.matchCase,
            l = this.preserveCase;
          typeof t.searchString < "u" && this._searchString !== t.searchString && (this._searchString = t.searchString, i.searchString = !0, r = !0), typeof t.replaceString < "u" && this._replaceString !== t.replaceString && (this._replaceString = t.replaceString, i.replaceString = !0, r = !0), typeof t.isRevealed < "u" && this._isRevealed !== t.isRevealed && (this._isRevealed = t.isRevealed, i.isRevealed = !0, r = !0), typeof t.isReplaceRevealed < "u" && this._isReplaceRevealed !== t.isReplaceRevealed && (this._isReplaceRevealed = t.isReplaceRevealed, i.isReplaceRevealed = !0, r = !0), typeof t.isRegex < "u" && (this._isRegex = t.isRegex), typeof t.wholeWord < "u" && (this._wholeWord = t.wholeWord), typeof t.matchCase < "u" && (this._matchCase = t.matchCase), typeof t.preserveCase < "u" && (this._preserveCase = t.preserveCase), typeof t.searchScope < "u" && (t.searchScope?.every(c => this._searchScope?.some(u => !zt.equalsRange(u, c))) || (this._searchScope = t.searchScope, i.searchScope = !0, r = !0)), typeof t.loop < "u" && this._loop !== t.loop && (this._loop = t.loop, i.loop = !0, r = !0), typeof t.isSearching < "u" && this._isSearching !== t.isSearching && (this._isSearching = t.isSearching, i.isSearching = !0, r = !0), typeof t.filters < "u" && (this._filters ? this._filters.update(t.filters) : this._filters = t.filters, i.filters = !0, r = !0), this._isRegexOverride = typeof t.isRegexOverride < "u" ? t.isRegexOverride : 0, this._wholeWordOverride = typeof t.wholeWordOverride < "u" ? t.wholeWordOverride : 0, this._matchCaseOverride = typeof t.matchCaseOverride < "u" ? t.matchCaseOverride : 0, this._preserveCaseOverride = typeof t.preserveCaseOverride < "u" ? t.preserveCaseOverride : 0, s !== this.isRegex && (r = !0, i.isRegex = !0), o !== this.wholeWord && (r = !0, i.wholeWord = !0), a !== this.matchCase && (r = !0, i.matchCase = !0), l !== this.preserveCase && (r = !0, i.preserveCase = !0), r && this._onFindReplaceStateChange.fire(i);
        }
        canNavigateBack() {
          return this.canNavigateInLoop() || this.matchesPosition !== 1;
        }
        canNavigateForward() {
          return this.canNavigateInLoop() || this.matchesPosition < this.matchesCount;
        }
        canNavigateInLoop() {
          return this._loop || this.matchesCount >= fot;
        }
      };
    }
  }),
  Fgk = L({
    "findWidget.css"() {}
  }),
  rZp,
  sZp,
  oZp,
  X8a,
  Bgk = L({
    "replaceInput.js"() {
      "use strict";

      E(), qn(), N6e(), Jnt(), MY(), vs(), qt(), Oph(), Lt(), lR(), rZp = D(13, null), sZp = D(14, null), oZp = class extends fhe {
        constructor(t) {
          super({
            icon: yt.preserveCase,
            title: sZp + t.appendTitle,
            isChecked: t.isChecked,
            hoverDelegate: t.hoverDelegate ?? m2("element"),
            inputActiveOptionBorder: t.inputActiveOptionBorder,
            inputActiveOptionForeground: t.inputActiveOptionForeground,
            inputActiveOptionBackground: t.inputActiveOptionBackground
          });
        }
      }, X8a = class extends S4 {
        constructor(t, e, n, i) {
          super(), this._showOptionButtons = n, this.fixFocusOnOptionClickEnabled = !0, this.cachedOptionsWidth = 0, this._onDidOptionChange = this._register(new Ze()), this.onDidOptionChange = this._onDidOptionChange.event, this._onKeyDown = this._register(new Ze()), this.onKeyDown = this._onKeyDown.event, this._onMouseDown = this._register(new Ze()), this.onMouseDown = this._onMouseDown.event, this._onInput = this._register(new Ze()), this.onInput = this._onInput.event, this._onKeyUp = this._register(new Ze()), this.onKeyUp = this._onKeyUp.event, this._onPreserveCaseKeyDown = this._register(new Ze()), this.onPreserveCaseKeyDown = this._onPreserveCaseKeyDown.event, this._lastHighlightFindOptions = 0, this.contextViewProvider = e, this.placeholder = i.placeholder || "", this.validation = i.validation, this.label = i.label || rZp;
          const r = i.appendPreserveCaseLabel || "",
            s = i.history || new Set([]),
            o = !!i.flexibleHeight,
            a = !!i.flexibleWidth,
            l = i.flexibleMaxHeight;
          this.domNode = document.createElement("div"), this.domNode.classList.add("monaco-findInput"), this.inputBox = this._register(new NPr(this.domNode, this.contextViewProvider, {
            ariaLabel: this.label || "",
            placeholder: this.placeholder || "",
            validationOptions: {
              validation: this.validation
            },
            history: s,
            addCurrentToHistoryOnNavigate: i.addCurrentToHistoryOnNavigate,
            showHistoryHint: i.showHistoryHint,
            flexibleHeight: o,
            flexibleWidth: a,
            flexibleMaxHeight: l,
            inputBoxStyles: i.inputBoxStyles
          })), this.preserveCase = this._register(new oZp({
            appendTitle: r,
            isChecked: !1,
            ...i.toggleStyles
          })), this._register(this.preserveCase.onChange(d => {
            this._onDidOptionChange.fire(d), !d && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
          })), this._register(this.preserveCase.onKeyDown(d => {
            this._onPreserveCaseKeyDown.fire(d);
          })), this._showOptionButtons ? this.cachedOptionsWidth = this.preserveCase.width() : this.cachedOptionsWidth = 0;
          const c = [this.preserveCase.domNode];
          this.onkeydown(this.domNode, d => {
            if (d.equals(15) || d.equals(17) || d.equals(9)) {
              const h = c.indexOf(this.domNode.ownerDocument.activeElement);
              if (h >= 0) {
                let p = -1;
                d.equals(17) ? p = (h + 1) % c.length : d.equals(15) && (h === 0 ? p = c.length - 1 : p = h - 1), d.equals(9) ? (c[h].blur(), this.inputBox.focus()) : p >= 0 && c[p].focus(), Md.stop(d, !0);
              }
            }
          });
          const u = document.createElement("div");
          u.className = "controls", u.style.display = this._showOptionButtons ? "block" : "none", u.appendChild(this.preserveCase.domNode), this.domNode.appendChild(u), t?.appendChild(this.domNode), this.onkeydown(this.inputBox.inputElement, d => this._onKeyDown.fire(d)), this.onkeyup(this.inputBox.inputElement, d => this._onKeyUp.fire(d)), this.oninput(this.inputBox.inputElement, d => this._onInput.fire()), this.onmousedown(this.inputBox.inputElement, d => this._onMouseDown.fire(d));
        }
        enable() {
          this.domNode.classList.remove("disabled"), this.inputBox.enable(), this.preserveCase.enable();
        }
        disable() {
          this.domNode.classList.add("disabled"), this.inputBox.disable(), this.preserveCase.disable();
        }
        setFocusInputOnOptionClick(t) {
          this.fixFocusOnOptionClickEnabled = t;
        }
        setEnabled(t) {
          t ? this.enable() : this.disable();
        }
        clear() {
          this.clearValidation(), this.setValue(""), this.focus();
        }
        getValue() {
          return this.inputBox.value;
        }
        setValue(t) {
          this.inputBox.value !== t && (this.inputBox.value = t);
        }
        onSearchSubmit() {
          this.inputBox.addToHistory();
        }
        applyStyles() {}
        select() {
          this.inputBox.select();
        }
        focus() {
          this.inputBox.focus();
        }
        getPreserveCase() {
          return this.preserveCase.checked;
        }
        setPreserveCase(t) {
          this.preserveCase.checked = t;
        }
        focusOnPreserve() {
          this.preserveCase.focus();
        }
        highlightFindOptions() {
          this.domNode.classList.remove("highlight-" + this._lastHighlightFindOptions), this._lastHighlightFindOptions = 1 - this._lastHighlightFindOptions, this.domNode.classList.add("highlight-" + this._lastHighlightFindOptions);
        }
        validate() {
          this.inputBox?.validate();
        }
        showMessage(t) {
          this.inputBox?.showMessage(t);
        }
        clearMessage() {
          this.inputBox?.hideMessage();
        }
        clearValidation() {
          this.inputBox?.hideMessage();
        }
        set width(t) {
          this.inputBox.paddingRight = this.cachedOptionsWidth, this.domNode.style.width = t + "px";
        }
        dispose() {
          super.dispose();
        }
      }, X8a.OPTION_CHANGE = "optionChange";
    }
  });
function Q8a(t, e) {
  if (c0i.includes(e)) throw new Error("Cannot register the same widget multiple times");
  c0i.push(e);
  const n = new Pt(),
    i = new pn(DXr, !1).bindTo(t),
    r = new pn(Z8a, !0).bindTo(t),
    s = new pn(J8a, !0).bindTo(t),
    o = () => {
      i.set(!0), EEn = e;
    },
    a = () => {
      i.set(!1), EEn === e && (EEn = void 0);
    };
  return Hte(e.element) && o(), n.add(e.onDidFocus(() => o())), n.add(e.onDidBlur(() => a())), n.add(On(() => {
    c0i.splice(c0i.indexOf(e), 1), a();
  })), {
    historyNavigationForwardsEnablement: r,
    historyNavigationBackwardsEnablement: s,
    dispose() {
      n.dispose();
    }
  };
}