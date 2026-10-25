var vXs,
  S5u,
  kLn,
  wLn,
  k5u,
  w5u = W({
    "replacePattern.js"() {
      "use strict";

      I(), jy(), b5u(), vXs = class {
        constructor(e) {
          this.staticValue = e, this.kind = 0;
        }
      }, S5u = class {
        constructor(e) {
          this.pieces = e, this.kind = 1;
        }
      }, kLn = class MUa {
        static fromStaticValue(t) {
          return new MUa([wLn.staticValue(t)]);
        }
        get hasReplacementPatterns() {
          return this._state.kind === 1;
        }
        constructor(t) {
          !t || t.length === 0 ? this._state = new vXs("") : t.length === 1 && t[0].staticValue !== null ? this._state = new vXs(t[0].staticValue) : this._state = new S5u(t);
        }
        buildReplaceString(t, n) {
          if (this._state.kind === 0) return n ? fXs(t, this._state.staticValue) : this._state.staticValue;
          let i = "";
          for (let r = 0, s = this._state.pieces.length; r < s; r++) {
            const o = this._state.pieces[r];
            if (o.staticValue !== null) {
              i += o.staticValue;
              continue;
            }
            let a = MUa._substitute(o.matchIndex, t);
            if (o.caseOps !== null && o.caseOps.length > 0) {
              const c = [],
                l = o.caseOps.length;
              let u = 0;
              for (let h = 0, p = a.length; h < p; h++) {
                if (u >= l) {
                  c.push(a.slice(h));
                  break;
                }
                switch (o.caseOps[u]) {
                  case "U":
                    c.push(a[h].toUpperCase());
                    break;
                  case "u":
                    c.push(a[h].toUpperCase()), u++;
                    break;
                  case "L":
                    c.push(a[h].toLowerCase());
                    break;
                  case "l":
                    c.push(a[h].toLowerCase()), u++;
                    break;
                  default:
                    c.push(a[h]);
                }
              }
              a = c.join("");
            }
            i += a;
          }
          return i;
        }
        static _substitute(t, n) {
          if (n === null) return "";
          if (t === 0) return n[0];
          let i = "";
          for (; t > 0;) {
            if (t < n.length) return (n[t] || "") + i;
            i = String(t % 10) + i, t = Math.floor(t / 10);
          }
          return "$" + i;
        }
      }, wLn = class CPr {
        static staticValue(t) {
          return new CPr(t, -1, null);
        }
        static matchIndex(t) {
          return new CPr(null, t, null);
        }
        static caseOps(t, n) {
          return new CPr(null, t, n);
        }
        constructor(t, n, i) {
          this.staticValue = t, this.matchIndex = n, !i || i.length === 0 ? this.caseOps = null : this.caseOps = i.slice(0);
        }
      }, k5u = class {
        constructor(e) {
          this._source = e, this._lastCharIndex = 0, this._result = [], this._resultLen = 0, this._currentStaticPiece = "";
        }
        emitUnchanged(e) {
          this._emitStatic(this._source.substring(this._lastCharIndex, e)), this._lastCharIndex = e;
        }
        emitStatic(e, t) {
          this._emitStatic(e), this._lastCharIndex = t;
        }
        _emitStatic(e) {
          e.length !== 0 && (this._currentStaticPiece += e);
        }
        emitMatchIndex(e, t, n) {
          this._currentStaticPiece.length !== 0 && (this._result[this._resultLen++] = wLn.staticValue(this._currentStaticPiece), this._currentStaticPiece = ""), this._result[this._resultLen++] = wLn.caseOps(e, n), this._lastCharIndex = t;
        }
        finalize() {
          return this.emitUnchanged(this._source.length), this._currentStaticPiece.length !== 0 && (this._result[this._resultLen++] = wLn.staticValue(this._currentStaticPiece), this._currentStaticPiece = ""), new kLn(this._result);
        }
      };
    }
  }),
  iLe,
  C5u,
  CLn,
  xHi,
  Jkt,
  ewt,
  twt,
  TLn,
  RWt,
  bw,
  rLe,
  T5u,
  E5u,
  a8e = W({
    "findModel.js"() {
      "use strict";

      I(), HT(), gn(), Hr(), we(), aN(), M3t(), ya(), rr(), vf(), Y9e(), gXs(), e7v(), w5u(), dn(), iLe = new Mt("findWidgetVisible", !1), C5u = iLe.toNegated(), CLn = new Mt("findInputFocussed", !1), xHi = new Mt("replaceInputFocussed", !1), Jkt = {
        primary: Me.Alt | ve.KeyC,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyC
        }
      }, ewt = {
        primary: Me.Alt | ve.KeyW,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyW
        }
      }, twt = {
        primary: Me.Alt | ve.KeyR,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyR
        }
      }, TLn = {
        primary: Me.Alt | ve.KeyL,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyL
        }
      }, RWt = {
        primary: Me.Alt | ve.KeyP,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyP
        }
      }, bw = {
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
      }, rLe = 19999, T5u = 240, E5u = class TPr {
        constructor(t, n) {
          this._toDispose = new We(), this._editor = t, this._state = n, this._isDisposed = !1, this._startSearchingTimer = new IE(), this._decorations = new AWt(t), this._toDispose.add(this._decorations), this._updateDecorationsScheduler = new sc(() => {
            if (this._editor.hasModel()) return this.research(!1);
          }, 100), this._toDispose.add(this._updateDecorationsScheduler), this._toDispose.add(this._editor.onDidChangeCursorPosition(i => {
            (i.reason === 3 || i.reason === 5 || i.reason === 6) && this._decorations.setStartPosition(this._editor.getPosition());
          })), this._ignoreModelContentChanged = !1, this._toDispose.add(this._editor.onDidChangeModelContent(i => {
            this._ignoreModelContentChanged || (i.isFlush && this._decorations.reset(), this._decorations.setStartPosition(this._editor.getPosition()), this._updateDecorationsScheduler.schedule());
          })), this._toDispose.add(this._state.onFindReplaceStateChange(i => this._onStateChanged(i))), this.research(!1, this._state.searchScope);
        }
        dispose() {
          this._isDisposed = !0, Oo(this._startSearchingTimer), this._toDispose.dispose();
        }
        _onStateChanged(t) {
          this._isDisposed || this._editor.hasModel() && (t.searchString || t.isReplaceRevealed || t.isRegex || t.wholeWord || t.matchCase || t.searchScope) && (this._editor.getModel().isTooLargeForSyncing() ? (this._startSearchingTimer.cancel(), this._startSearchingTimer.setIfNotSet(() => {
            t.searchScope ? this.research(t.moveCursor, this._state.searchScope) : this.research(t.moveCursor);
          }, T5u)) : t.searchScope ? this.research(t.moveCursor, this._state.searchScope) : this.research(t.moveCursor));
        }
        static _getSearchRange(t, n) {
          return n || t.getFullModelRange();
        }
        research(t, n) {
          let i = null;
          typeof n < "u" ? n !== null && (Array.isArray(n) ? i = n : i = [n]) : i = this._decorations.getFindScopes(), i !== null && (i = i.map(a => {
            if (a.startLineNumber !== a.endLineNumber) {
              let c = a.endLineNumber;
              return a.endColumn === 1 && (c = c - 1), new _t(a.startLineNumber, 1, c, this._editor.getModel().getLineMaxColumn(c));
            }
            return a;
          }));
          const r = this._findMatches(i, !1, rLe);
          this._decorations.set(r, i);
          const s = this._editor.getSelection();
          let o = this._decorations.getCurrentMatchesPosition(s);
          if (o === 0 && r.length > 0) {
            const a = Lfe(r.map(c => c.range), c => _t.compareRangesUsingStarts(c, s) >= 0);
            o = a > 0 ? a - 1 + 1 : o;
          }
          this._state.changeMatchInfo(o, this._decorations.getCount(), void 0), t && this._editor.getOption(43).cursorMoveOnType && this._moveToNextMatch(this._decorations.getStartPosition());
        }
        _hasMatches() {
          return this._state.matchesCount > 0;
        }
        _cannotFind() {
          if (!this._hasMatches()) {
            const t = this._decorations.getFindScope();
            return t && this._editor.revealRangeInCenterIfOutsideViewport(t, 0), !0;
          }
          return !1;
        }
        _setCurrentFindMatch(t) {
          const n = this._decorations.setCurrentFindMatch(t);
          this._state.changeMatchInfo(n, this._decorations.getCount(), t), this._editor.setSelection(t), this._editor.revealRangeInCenterIfOutsideViewport(t, 0);
        }
        _prevSearchPosition(t) {
          const n = this._state.isRegex && (this._state.searchString.indexOf("^") >= 0 || this._state.searchString.indexOf("$") >= 0);
          let {
            lineNumber: i,
            column: r
          } = t;
          const s = this._editor.getModel();
          return n || r === 1 ? (i === 1 ? i = s.getLineCount() : i--, r = s.getLineMaxColumn(i)) : r--, new Yn(i, r);
        }
        _moveToPrevMatch(t, n = !1) {
          if (!this._state.canNavigateBack()) {
            const u = this._decorations.matchAfterPosition(t);
            u && this._setCurrentFindMatch(u);
            return;
          }
          if (this._decorations.getCount() < rLe) {
            let u = this._decorations.matchBeforePosition(t);
            u && u.isEmpty() && u.getStartPosition().equals(t) && (t = this._prevSearchPosition(t), u = this._decorations.matchBeforePosition(t)), u && this._setCurrentFindMatch(u);
            return;
          }
          if (this._cannotFind()) return;
          const i = this._decorations.getFindScope(),
            r = TPr._getSearchRange(this._editor.getModel(), i);
          r.getEndPosition().isBefore(t) && (t = r.getEndPosition()), t.isBefore(r.getStartPosition()) && (t = r.getEndPosition());
          const {
              lineNumber: s,
              column: o
            } = t,
            a = this._editor.getModel();
          let c = new Yn(s, o),
            l = a.findPreviousMatch(this._state.searchString, c, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, !1);
          if (l && l.range.isEmpty() && l.range.getStartPosition().equals(c) && (c = this._prevSearchPosition(c), l = a.findPreviousMatch(this._state.searchString, c, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, !1)), !!l) {
            if (!n && !r.containsRange(l.range)) return this._moveToPrevMatch(l.range.getStartPosition(), !0);
            this._setCurrentFindMatch(l.range);
          }
        }
        moveToPrevMatch() {
          this._moveToPrevMatch(this._editor.getSelection().getStartPosition());
        }
        _nextSearchPosition(t) {
          const n = this._state.isRegex && (this._state.searchString.indexOf("^") >= 0 || this._state.searchString.indexOf("$") >= 0);
          let {
            lineNumber: i,
            column: r
          } = t;
          const s = this._editor.getModel();
          return n || r === s.getLineMaxColumn(i) ? (i === s.getLineCount() ? i = 1 : i++, r = 1) : r++, new Yn(i, r);
        }
        _moveToNextMatch(t) {
          if (!this._state.canNavigateForward()) {
            const i = this._decorations.matchBeforePosition(t);
            i && this._setCurrentFindMatch(i);
            return;
          }
          if (this._decorations.getCount() < rLe) {
            let i = this._decorations.matchAfterPosition(t);
            i && i.isEmpty() && i.getStartPosition().equals(t) && (t = this._nextSearchPosition(t), i = this._decorations.matchAfterPosition(t)), i && this._setCurrentFindMatch(i);
            return;
          }
          const n = this._getNextMatch(t, !1, !0);
          n && this._setCurrentFindMatch(n.range);
        }
        _getNextMatch(t, n, i, r = !1) {
          if (this._cannotFind()) return null;
          const s = this._decorations.getFindScope(),
            o = TPr._getSearchRange(this._editor.getModel(), s);
          o.getEndPosition().isBefore(t) && (t = o.getStartPosition()), t.isBefore(o.getStartPosition()) && (t = o.getStartPosition());
          const {
              lineNumber: a,
              column: c
            } = t,
            l = this._editor.getModel();
          let u = new Yn(a, c),
            h = l.findNextMatch(this._state.searchString, u, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, n);
          return i && h && h.range.isEmpty() && h.range.getStartPosition().equals(u) && (u = this._nextSearchPosition(u), h = l.findNextMatch(this._state.searchString, u, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, n)), h ? !r && !o.containsRange(h.range) ? this._getNextMatch(h.range.getEndPosition(), n, i, !0) : h : null;
        }
        moveToNextMatch() {
          this._moveToNextMatch(this._editor.getSelection().getEndPosition());
        }
        _moveToMatch(t) {
          const n = this._decorations.getDecorationRangeAt(t);
          n && this._setCurrentFindMatch(n);
        }
        moveToMatch(t) {
          this._moveToMatch(t);
        }
        _getReplacePattern() {
          return this._state.isRegex ? y5u(this._state.replaceString) : kLn.fromStaticValue(this._state.replaceString);
        }
        replace() {
          if (!this._hasMatches()) return;
          const t = this._getReplacePattern(),
            n = this._editor.getSelection(),
            i = this._getNextMatch(n.getStartPosition(), !0, !1);
          if (i) if (n.equalsRange(i.range)) {
            const r = t.buildReplaceString(i.matches, this._state.preserveCase),
              s = new w6(n, r);
            this._executeEditorCommand("replace", s), this._decorations.setStartPosition(new Yn(n.startLineNumber, n.startColumn + r.length)), this.research(!0);
          } else this._decorations.setStartPosition(this._editor.getPosition()), this._setCurrentFindMatch(i.range);
        }
        _findMatches(t, n, i) {
          const r = (t || [null]).map(s => TPr._getSearchRange(this._editor.getModel(), s));
          return this._editor.getModel().findMatches(this._state.searchString, r, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null, n, i);
        }
        replaceAll() {
          if (!this._hasMatches()) return;
          const t = this._decorations.getFindScopes();
          t === null && this._state.matchesCount >= rLe ? this._largeReplaceAll() : this._regularReplaceAll(t), this.research(!1);
        }
        _largeReplaceAll() {
          const n = new Sue(this._state.searchString, this._state.isRegex, this._state.matchCase, this._state.wholeWord ? this._editor.getOption(136) : null).parseSearchRequest();
          if (!n) return;
          let i = n.regex;
          if (!i.multiline) {
            let h = "mu";
            i.ignoreCase && (h += "i"), i.global && (h += "g"), i = new RegExp(i.source, h);
          }
          const r = this._editor.getModel(),
            s = r.getValue(1),
            o = r.getFullModelRange(),
            a = this._getReplacePattern();
          let c;
          const l = this._state.preserveCase;
          a.hasReplacementPatterns || l ? c = s.replace(i, function () {
            return a.buildReplaceString(arguments, l);
          }) : c = s.replace(i, a.buildReplaceString(null, l));
          const u = new pki(o, c, this._editor.getSelection());
          this._executeEditorCommand("replaceAll", u);
        }
        _regularReplaceAll(t) {
          const n = this._getReplacePattern(),
            i = this._findMatches(t, n.hasReplacementPatterns || this._state.preserveCase, Sy.MAX_SAFE_SMALL_INTEGER),
            r = [];
          for (let o = 0, a = i.length; o < a; o++) r[o] = n.buildReplaceString(i[o].matches, this._state.preserveCase);
          const s = new f5u(this._editor.getSelection(), i.map(o => o.range), r);
          this._executeEditorCommand("replaceAll", s);
        }
        selectAllMatches() {
          if (!this._hasMatches()) return;
          const t = this._decorations.getFindScopes();
          let i = this._findMatches(t, !1, Sy.MAX_SAFE_SMALL_INTEGER).map(s => new Ja(s.range.startLineNumber, s.range.startColumn, s.range.endLineNumber, s.range.endColumn));
          const r = this._editor.getSelection();
          for (let s = 0, o = i.length; s < o; s++) if (i[s].equalsRange(r)) {
            i = [r].concat(i.slice(0, s)).concat(i.slice(s + 1));
            break;
          }
          this._editor.setSelections(i);
        }
        _executeEditorCommand(t, n) {
          try {
            this._ignoreModelContentChanged = !0, this._editor.pushUndoStop(), this._editor.executeCommand(t, n), this._editor.pushUndoStop();
          } finally {
            this._ignoreModelContentChanged = !1;
          }
        }
      };
    }
  }),
  t7v = W({
    "findOptionsWidget.css"() {}
  }),
  _Xs,
  I5u,
  n7v = W({
    "findOptionsWidget.js"() {
      "use strict";

      I(), Jt(), t7v(), nrl(), QO(), gn(), a8e(), oc(), Ff(), _Xs = class AXm extends mR {
        constructor(t, n, i) {
          super(), this._hideSoon = this._register(new sc(() => this._hide(), 2e3)), this._isVisible = !1, this._editor = t, this._state = n, this._keybindingService = i, this._domNode = document.createElement("div"), this._domNode.className = "findOptionsWidget", this._domNode.style.display = "none", this._domNode.style.top = "10px", this._domNode.style.zIndex = "12", this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true");
          const r = {
              inputActiveOptionBorder: Ps(tft),
              inputActiveOptionForeground: Ps(nft),
              inputActiveOptionBackground: Ps(TYe)
            },
            s = this._register(PV());
          this.caseSensitive = this._register(new sps({
            appendTitle: this._keybindingLabelFor(bw.ToggleCaseSensitiveCommand),
            isChecked: this._state.matchCase,
            hoverDelegate: s,
            ...r
          })), this._domNode.appendChild(this.caseSensitive.domNode), this._register(this.caseSensitive.onChange(() => {
            this._state.change({
              matchCase: this.caseSensitive.checked
            }, !1);
          })), this.wholeWords = this._register(new ops({
            appendTitle: this._keybindingLabelFor(bw.ToggleWholeWordCommand),
            isChecked: this._state.wholeWord,
            hoverDelegate: s,
            ...r
          })), this._domNode.appendChild(this.wholeWords.domNode), this._register(this.wholeWords.onChange(() => {
            this._state.change({
              wholeWord: this.wholeWords.checked
            }, !1);
          })), this.regex = this._register(new aps({
            appendTitle: this._keybindingLabelFor(bw.ToggleRegexCommand),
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
          })), this._register(Yt(this._domNode, On.MOUSE_LEAVE, o => this._onMouseLeave())), this._register(Yt(this._domNode, "mouseover", o => this._onMouseOver()));
        }
        _keybindingLabelFor(t) {
          const n = this._keybindingService.lookupKeybinding(t);
          return n ? ` (${n.getLabel()})` : "";
        }
        dispose() {
          this._editor.removeOverlayWidget(this), super.dispose();
        }
        getId() {
          return AXm.ID;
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
      }, _Xs.ID = "editor.contrib.findOptionsWidget", I5u = _Xs;
    }
  });
function AHi(e, t) {
  return e === 1 ? !0 : e === 2 ? !1 : t;
}
var ELn,
  RHi = W({
    "findState.js"() {
      "use strict";

      I(), Ct(), we(), rr(), a8e(), ELn = class extends Ee {
        constructor() {
          super(), this._onFindReplaceStateChange = this._register(new be()), this.onFindReplaceStateChange = this._onFindReplaceStateChange.event, this._searchString = "", this._replaceString = "", this._isRevealed = !1, this._isReplaceRevealed = !1, this._isRegex = !1, this._isRegexOverride = 0, this._wholeWord = !1, this._wholeWordOverride = 0, this._matchCase = !1, this._matchCaseOverride = 0, this._preserveCase = !1, this._preserveCaseOverride = 0, this._searchScope = null, this._matchesPosition = 0, this._matchesCount = 0, this._currentMatch = null, this._loop = !0, this._isSearching = !1, this._filters = null;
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
          return AHi(this._isRegexOverride, this._isRegex);
        }
        get wholeWord() {
          return AHi(this._wholeWordOverride, this._wholeWord);
        }
        get matchCase() {
          return AHi(this._matchCaseOverride, this._matchCase);
        }
        get preserveCase() {
          return AHi(this._preserveCaseOverride, this._preserveCase);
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
        changeMatchInfo(e, t, n) {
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
          t === 0 && (e = 0), e > t && (e = t), this._matchesPosition !== e && (this._matchesPosition = e, i.matchesPosition = !0, r = !0), this._matchesCount !== t && (this._matchesCount = t, i.matchesCount = !0, r = !0), typeof n < "u" && (_t.equalsRange(this._currentMatch, n) || (this._currentMatch = n, i.currentMatch = !0, r = !0)), r && this._onFindReplaceStateChange.fire(i);
        }
        change(e, t, n = !0) {
          const i = {
            moveCursor: t,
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
            c = this.preserveCase;
          typeof e.searchString < "u" && this._searchString !== e.searchString && (this._searchString = e.searchString, i.searchString = !0, r = !0), typeof e.replaceString < "u" && this._replaceString !== e.replaceString && (this._replaceString = e.replaceString, i.replaceString = !0, r = !0), typeof e.isRevealed < "u" && this._isRevealed !== e.isRevealed && (this._isRevealed = e.isRevealed, i.isRevealed = !0, r = !0), typeof e.isReplaceRevealed < "u" && this._isReplaceRevealed !== e.isReplaceRevealed && (this._isReplaceRevealed = e.isReplaceRevealed, i.isReplaceRevealed = !0, r = !0), typeof e.isRegex < "u" && (this._isRegex = e.isRegex), typeof e.wholeWord < "u" && (this._wholeWord = e.wholeWord), typeof e.matchCase < "u" && (this._matchCase = e.matchCase), typeof e.preserveCase < "u" && (this._preserveCase = e.preserveCase), typeof e.searchScope < "u" && (e.searchScope?.every(l => this._searchScope?.some(u => !_t.equalsRange(u, l))) || (this._searchScope = e.searchScope, i.searchScope = !0, r = !0)), typeof e.loop < "u" && this._loop !== e.loop && (this._loop = e.loop, i.loop = !0, r = !0), typeof e.isSearching < "u" && this._isSearching !== e.isSearching && (this._isSearching = e.isSearching, i.isSearching = !0, r = !0), typeof e.filters < "u" && (this._filters ? this._filters.update(e.filters) : this._filters = e.filters, i.filters = !0, r = !0), this._isRegexOverride = typeof e.isRegexOverride < "u" ? e.isRegexOverride : 0, this._wholeWordOverride = typeof e.wholeWordOverride < "u" ? e.wholeWordOverride : 0, this._matchCaseOverride = typeof e.matchCaseOverride < "u" ? e.matchCaseOverride : 0, this._preserveCaseOverride = typeof e.preserveCaseOverride < "u" ? e.preserveCaseOverride : 0, s !== this.isRegex && (r = !0, i.isRegex = !0), o !== this.wholeWord && (r = !0, i.wholeWord = !0), a !== this.matchCase && (r = !0, i.matchCase = !0), c !== this.preserveCase && (r = !0, i.preserveCase = !0), r && this._onFindReplaceStateChange.fire(i);
        }
        canNavigateBack() {
          return this.canNavigateInLoop() || this.matchesPosition !== 1;
        }
        canNavigateForward() {
          return this.canNavigateInLoop() || this.matchesPosition < this.matchesCount;
        }
        canNavigateInLoop() {
          return this._loop || this.matchesCount >= rLe;
        }
      };
    }
  }),
  i7v = W({
    "findWidget.css"() {}
  }),
  x5u,
  A5u,
  R5u,
  bXs,
  r7v = W({
    "replaceInput.js"() {
      "use strict";

      I(), Jt(), $U(), sG(), QO(), Si(), Ct(), srl(), ut(), Ff(), x5u = k(13, null), A5u = k(14, null), R5u = class extends z3 {
        constructor(e) {
          super({
            icon: Oe.preserveCase,
            title: A5u + e.appendTitle,
            isChecked: e.isChecked,
            hoverDelegate: e.hoverDelegate ?? dh("element"),
            inputActiveOptionBorder: e.inputActiveOptionBorder,
            inputActiveOptionForeground: e.inputActiveOptionForeground,
            inputActiveOptionBackground: e.inputActiveOptionBackground
          });
        }
      }, bXs = class extends mR {
        constructor(e, t, n, i) {
          super(), this._showOptionButtons = n, this.fixFocusOnOptionClickEnabled = !0, this.cachedOptionsWidth = 0, this._onDidOptionChange = this._register(new be()), this.onDidOptionChange = this._onDidOptionChange.event, this._onKeyDown = this._register(new be()), this.onKeyDown = this._onKeyDown.event, this._onMouseDown = this._register(new be()), this.onMouseDown = this._onMouseDown.event, this._onInput = this._register(new be()), this.onInput = this._onInput.event, this._onKeyUp = this._register(new be()), this.onKeyUp = this._onKeyUp.event, this._onPreserveCaseKeyDown = this._register(new be()), this.onPreserveCaseKeyDown = this._onPreserveCaseKeyDown.event, this._lastHighlightFindOptions = 0, this.contextViewProvider = t, this.placeholder = i.placeholder || "", this.validation = i.validation, this.label = i.label || x5u;
          const r = i.appendPreserveCaseLabel || "",
            s = i.history || new Set([]),
            o = !!i.flexibleHeight,
            a = !!i.flexibleWidth,
            c = i.flexibleMaxHeight;
          this.domNode = document.createElement("div"), this.domNode.classList.add("monaco-findInput"), this.inputBox = this._register(new q1i(this.domNode, this.contextViewProvider, {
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
            flexibleMaxHeight: c,
            inputBoxStyles: i.inputBoxStyles
          })), this.preserveCase = this._register(new R5u({
            appendTitle: r,
            isChecked: !1,
            ...i.toggleStyles
          })), this._register(this.preserveCase.onChange(h => {
            this._onDidOptionChange.fire(h), !h && this.fixFocusOnOptionClickEnabled && this.inputBox.focus(), this.validate();
          })), this._register(this.preserveCase.onKeyDown(h => {
            this._onPreserveCaseKeyDown.fire(h);
          })), this._showOptionButtons ? this.cachedOptionsWidth = this.preserveCase.width() : this.cachedOptionsWidth = 0;
          const l = [this.preserveCase.domNode];
          this.onkeydown(this.domNode, h => {
            if (h.equals(15) || h.equals(17) || h.equals(9)) {
              const p = l.indexOf(this.domNode.ownerDocument.activeElement);
              if (p >= 0) {
                let g = -1;
                h.equals(17) ? g = (p + 1) % l.length : h.equals(15) && (p === 0 ? g = l.length - 1 : g = p - 1), h.equals(9) ? (l[p].blur(), this.inputBox.focus()) : g >= 0 && l[g].focus(), Xc.stop(h, !0);
              }
            }
          });
          const u = document.createElement("div");
          u.className = "controls", u.style.display = this._showOptionButtons ? "block" : "none", u.appendChild(this.preserveCase.domNode), this.domNode.appendChild(u), e?.appendChild(this.domNode), this.onkeydown(this.inputBox.inputElement, h => this._onKeyDown.fire(h)), this.onkeyup(this.inputBox.inputElement, h => this._onKeyUp.fire(h)), this.oninput(this.inputBox.inputElement, h => this._onInput.fire()), this.onmousedown(this.inputBox.inputElement, h => this._onMouseDown.fire(h));
        }
        enable() {
          this.domNode.classList.remove("disabled"), this.inputBox.enable(), this.preserveCase.enable();
        }
        disable() {
          this.domNode.classList.add("disabled"), this.inputBox.disable(), this.preserveCase.disable();
        }
        setFocusInputOnOptionClick(e) {
          this.fixFocusOnOptionClickEnabled = e;
        }
        setEnabled(e) {
          e ? this.enable() : this.disable();
        }
        clear() {
          this.clearValidation(), this.setValue(""), this.focus();
        }
        getValue() {
          return this.inputBox.value;
        }
        setValue(e) {
          this.inputBox.value !== e && (this.inputBox.value = e);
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
        setPreserveCase(e) {
          this.preserveCase.checked = e;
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
        showMessage(e) {
          this.inputBox?.showMessage(e);
        }
        clearMessage() {
          this.inputBox?.hideMessage();
        }
        clearValidation() {
          this.inputBox?.hideMessage();
        }
        set width(e) {
          this.inputBox.paddingRight = this.cachedOptionsWidth, this.domNode.style.width = e + "px";
        }
        dispose() {
          super.dispose();
        }
      }, bXs.OPTION_CHANGE = "optionChange";
    }
  });
function MWt(e, t) {
  if (ILn.includes(t)) throw new Error("Cannot register the same widget multiple times");
  ILn.push(t);
  const n = new We(),
    i = new Mt(DHi, !1).bindTo(e),
    r = new Mt(yXs, !0).bindTo(e),
    s = new Mt(SXs, !0).bindTo(e),
    o = () => {
      i.set(!0), DWt = t;
    },
    a = () => {
      i.set(!1), DWt === t && (DWt = void 0);
    };
  return yD(t.element) && o(), n.add(t.onDidFocus(() => o())), n.add(t.onDidBlur(() => a())), n.add(en(() => {
    ILn.splice(ILn.indexOf(t), 1), a();
  })), {
    historyNavigationForwardsEnablement: r,
    historyNavigationBackwardsEnablement: s,
    dispose() {
      n.dispose();
    }
  };
}