var mJp,
  LUa,
  fJp,
  OUa,
  gJp,
  I0i,
  zXr,
  FUa,
  vJp = L({
    "legacyLinesDiffComputer.js"() {
      "use strict";

      E(), T0(), mui(), Tci(), k0e(), Da(), Js(), gE(), yD(), mJp = 3, LUa = 1e5, fJp = class {
        computeDiff(t, e, n) {
          const r = new FUa(t, e, {
              maxComputationTime: n.maxComputationTimeMs,
              shouldIgnoreTrimWhitespace: n.ignoreTrimWhitespace,
              shouldComputeCharChanges: !0,
              shouldMakePrettyDiff: !0,
              shouldPostProcessCharChanges: !0
            }).computeDiff(),
            s = [];
          let o = null;
          for (const a of r.changes) {
            let l;
            a.originalEndLineNumber === 0 ? l = new md(a.originalStartLineNumber + 1, a.originalStartLineNumber + 1) : l = new md(a.originalStartLineNumber, a.originalEndLineNumber + 1);
            let c;
            a.modifiedEndLineNumber === 0 ? c = new md(a.modifiedStartLineNumber + 1, a.modifiedStartLineNumber + 1) : c = new md(a.modifiedStartLineNumber, a.modifiedEndLineNumber + 1);
            let u = new O8(l, c, a.charChanges?.map(d => new tne(new zt(d.originalStartLineNumber, d.originalStartColumn, d.originalEndLineNumber, d.originalEndColumn), new zt(d.modifiedStartLineNumber, d.modifiedStartColumn, d.modifiedEndLineNumber, d.modifiedEndColumn))));
            o && (o.modified.endLineNumberExclusive === u.modified.startLineNumber || o.original.endLineNumberExclusive === u.original.startLineNumber) && (u = new O8(o.original.join(u.original), o.modified.join(u.modified), o.innerChanges && u.innerChanges ? o.innerChanges.concat(u.innerChanges) : void 0), s.pop()), s.push(u), o = u;
          }
          return Rde(() => s$e(s, (a, l) => l.original.startLineNumber - a.original.endLineNumberExclusive === l.modified.startLineNumber - a.modified.endLineNumberExclusive && a.original.endLineNumberExclusive < l.original.startLineNumber && a.modified.endLineNumberExclusive < l.modified.startLineNumber)), new xZ(s, [], r.quitEarly);
        }
      }, OUa = class {
        constructor(t) {
          const e = [],
            n = [];
          for (let i = 0, r = t.length; i < r; i++) e[i] = DUa(t[i], 1), n[i] = NUa(t[i], 1);
          this.lines = t, this._startColumns = e, this._endColumns = n;
        }
        getElements() {
          const t = [];
          for (let e = 0, n = this.lines.length; e < n; e++) t[e] = this.lines[e].substring(this._startColumns[e] - 1, this._endColumns[e] - 1);
          return t;
        }
        getStrictElement(t) {
          return this.lines[t];
        }
        getStartLineNumber(t) {
          return t + 1;
        }
        getEndLineNumber(t) {
          return t + 1;
        }
        getCharLength(t, e, n) {
          let i = 0;
          for (let r = e; r <= n; r++) t ? i += this._endColumns[r] - this._startColumns[r] : (i += this.lines[r].length, r < n && (i += 1));
          return i;
        }
        createCharSequence(t, e, n) {
          const i = [],
            r = [],
            s = [];
          let o = 0;
          for (let a = e; a <= n; a++) {
            const l = this.lines[a],
              c = t ? this._startColumns[a] : 1,
              u = t ? this._endColumns[a] : l.length + 1;
            for (let d = c; d < u; d++) i[o] = l.charCodeAt(d - 1), r[o] = a + 1, s[o] = d, o++;
            !t && a < n && (i[o] = li.LineFeed, r[o] = a + 1, s[o] = l.length + 1, o++);
          }
          return new gJp(i, r, s);
        }
      }, gJp = class {
        constructor(t, e, n) {
          this._charCodes = t, this._lineNumbers = e, this._columns = n;
        }
        toString() {
          return "[" + this._charCodes.map((t, e) => (t === li.LineFeed ? "\\n" : String.fromCharCode(t)) + `-(${this._lineNumbers[e]},${this._columns[e]})`).join(", ") + "]";
        }
        _assertIndex(t, e) {
          if (t < 0 || t >= e.length) throw new Error("Illegal index");
        }
        getElements() {
          return this._charCodes;
        }
        getStartLineNumber(t) {
          return t > 0 && t === this._lineNumbers.length ? this.getEndLineNumber(t - 1) : (this._assertIndex(t, this._lineNumbers), this._lineNumbers[t]);
        }
        getEndLineNumber(t) {
          return t === -1 ? this.getStartLineNumber(t + 1) : (this._assertIndex(t, this._lineNumbers), this._charCodes[t] === li.LineFeed ? this._lineNumbers[t] + 1 : this._lineNumbers[t]);
        }
        getStartColumn(t) {
          return t > 0 && t === this._columns.length ? this.getEndColumn(t - 1) : (this._assertIndex(t, this._columns), this._columns[t]);
        }
        getEndColumn(t) {
          return t === -1 ? this.getStartColumn(t + 1) : (this._assertIndex(t, this._columns), this._charCodes[t] === li.LineFeed ? 1 : this._columns[t] + 1);
        }
      }, I0i = class idy {
        constructor(e, n, i, r, s, o, a, l) {
          this.originalStartLineNumber = e, this.originalStartColumn = n, this.originalEndLineNumber = i, this.originalEndColumn = r, this.modifiedStartLineNumber = s, this.modifiedStartColumn = o, this.modifiedEndLineNumber = a, this.modifiedEndColumn = l;
        }
        static createFromDiffChange(e, n, i) {
          const r = n.getStartLineNumber(e.originalStart),
            s = n.getStartColumn(e.originalStart),
            o = n.getEndLineNumber(e.originalStart + e.originalLength - 1),
            a = n.getEndColumn(e.originalStart + e.originalLength - 1),
            l = i.getStartLineNumber(e.modifiedStart),
            c = i.getStartColumn(e.modifiedStart),
            u = i.getEndLineNumber(e.modifiedStart + e.modifiedLength - 1),
            d = i.getEndColumn(e.modifiedStart + e.modifiedLength - 1);
          return new idy(r, s, o, a, l, c, u, d);
        }
      }, zXr = class rdy {
        constructor(e, n, i, r, s) {
          this.originalStartLineNumber = e, this.originalEndLineNumber = n, this.modifiedStartLineNumber = i, this.modifiedEndLineNumber = r, this.charChanges = s;
        }
        static createFromDiffResult(e, n, i, r, s, o, a) {
          let l, c, u, d, h;
          if (n.originalLength === 0 ? (l = i.getStartLineNumber(n.originalStart) - 1, c = 0) : (l = i.getStartLineNumber(n.originalStart), c = i.getEndLineNumber(n.originalStart + n.originalLength - 1)), n.modifiedLength === 0 ? (u = r.getStartLineNumber(n.modifiedStart) - 1, d = 0) : (u = r.getStartLineNumber(n.modifiedStart), d = r.getEndLineNumber(n.modifiedStart + n.modifiedLength - 1)), o && n.originalLength > 0 && n.originalLength < 20 && n.modifiedLength > 0 && n.modifiedLength < 20 && i.getCharLength(e, n.originalStart, n.originalStart + n.originalLength - 1) <= LUa && r.getCharLength(e, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1) <= LUa && s()) {
            const p = i.createCharSequence(e, n.originalStart, n.originalStart + n.originalLength - 1),
              f = r.createCharSequence(e, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1);
            if (p.getElements().length > 0 && f.getElements().length > 0) {
              let g = hJp(p, f, s, !0).changes;
              a && (g = dvk(g)), h = [];
              for (let _ = 0, b = g.length; _ < b; _++) h.push(I0i.createFromDiffChange(g[_], p, f));
            }
          }
          return new rdy(l, c, u, d, h);
        }
      }, FUa = class {
        constructor(t, e, n) {
          this.shouldComputeCharChanges = n.shouldComputeCharChanges, this.shouldPostProcessCharChanges = n.shouldPostProcessCharChanges, this.shouldIgnoreTrimWhitespace = n.shouldIgnoreTrimWhitespace, this.shouldMakePrettyDiff = n.shouldMakePrettyDiff, this.originalLines = t, this.modifiedLines = e, this.original = new OUa(t), this.modified = new OUa(e), this.continueLineDiff = pJp(n.maxComputationTime), this.continueCharDiff = pJp(n.maxComputationTime === 0 ? 0 : Math.min(n.maxComputationTime, 5e3));
        }
        computeDiff() {
          if (this.original.lines.length === 1 && this.original.lines[0].length === 0) return this.modified.lines.length === 1 && this.modified.lines[0].length === 0 ? {
            quitEarly: !1,
            changes: []
          } : {
            quitEarly: !1,
            changes: [{
              originalStartLineNumber: 1,
              originalEndLineNumber: 1,
              modifiedStartLineNumber: 1,
              modifiedEndLineNumber: this.modified.lines.length,
              charChanges: void 0
            }]
          };
          if (this.modified.lines.length === 1 && this.modified.lines[0].length === 0) return {
            quitEarly: !1,
            changes: [{
              originalStartLineNumber: 1,
              originalEndLineNumber: this.original.lines.length,
              modifiedStartLineNumber: 1,
              modifiedEndLineNumber: 1,
              charChanges: void 0
            }]
          };
          const t = hJp(this.original, this.modified, this.continueLineDiff, this.shouldMakePrettyDiff),
            e = t.changes,
            n = t.quitEarly;
          if (this.shouldIgnoreTrimWhitespace) {
            const o = [];
            for (let a = 0, l = e.length; a < l; a++) o.push(zXr.createFromDiffResult(this.shouldIgnoreTrimWhitespace, e[a], this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges));
            return {
              quitEarly: n,
              changes: o
            };
          }
          const i = [];
          let r = 0,
            s = 0;
          for (let o = -1, a = e.length; o < a; o++) {
            const l = o + 1 < a ? e[o + 1] : null,
              c = l ? l.originalStart : this.originalLines.length,
              u = l ? l.modifiedStart : this.modifiedLines.length;
            for (; r < c && s < u;) {
              const d = this.originalLines[r],
                h = this.modifiedLines[s];
              if (d !== h) {
                {
                  let p = DUa(d, 1),
                    f = DUa(h, 1);
                  for (; p > 1 && f > 1;) {
                    const g = d.charCodeAt(p - 2),
                      _ = h.charCodeAt(f - 2);
                    if (g !== _) break;
                    p--, f--;
                  }
                  (p > 1 || f > 1) && this._pushTrimWhitespaceCharChange(i, r + 1, 1, p, s + 1, 1, f);
                }
                {
                  let p = NUa(d, 1),
                    f = NUa(h, 1);
                  const g = d.length + 1,
                    _ = h.length + 1;
                  for (; p < g && f < _;) {
                    const b = d.charCodeAt(p - 1),
                      y = d.charCodeAt(f - 1);
                    if (b !== y) break;
                    p++, f++;
                  }
                  (p < g || f < _) && this._pushTrimWhitespaceCharChange(i, r + 1, p, g, s + 1, f, _);
                }
              }
              r++, s++;
            }
            l && (i.push(zXr.createFromDiffResult(this.shouldIgnoreTrimWhitespace, l, this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges)), r += l.originalLength, s += l.modifiedLength);
          }
          return {
            quitEarly: n,
            changes: i
          };
        }
        _pushTrimWhitespaceCharChange(t, e, n, i, r, s, o) {
          if (this._mergeTrimWhitespaceCharChange(t, e, n, i, r, s, o)) return;
          let a;
          this.shouldComputeCharChanges && (a = [new I0i(e, n, e, i, r, s, r, o)]), t.push(new zXr(e, e, r, r, a));
        }
        _mergeTrimWhitespaceCharChange(t, e, n, i, r, s, o) {
          const a = t.length;
          if (a === 0) return !1;
          const l = t[a - 1];
          return l.originalEndLineNumber === 0 || l.modifiedEndLineNumber === 0 ? !1 : l.originalEndLineNumber === e && l.modifiedEndLineNumber === r ? (this.shouldComputeCharChanges && l.charChanges && l.charChanges.push(new I0i(e, n, e, i, r, s, r, o)), !0) : l.originalEndLineNumber + 1 === e && l.modifiedEndLineNumber + 1 === r ? (l.originalEndLineNumber = e, l.modifiedEndLineNumber = r, this.shouldComputeCharChanges && l.charChanges && l.charChanges.push(new I0i(e, n, e, i, r, s, r, o)), !0) : !1;
        }
      };
    }
  }),
  lpe,
  aqt = L({
    "linesDiffComputers.js"() {
      "use strict";

      E(), vJp(), sea(), lpe = {
        getLegacy: () => new fJp(),
        getDefault: () => new T2r()
      };
    }
  }),
  VXr,
  BUa,
  _Jp,
  bJp,
  yot,
  x0i,
  yJp = L({
    "suggestMemory.js"() {
      "use strict";

      E(), Xn(), Ve(), hu(), cve(), Ey(), ur(), Un(), kt(), er(), VXr = class {
        constructor(t) {
          this.name = t;
        }
        select(t, e, n) {
          if (n.length === 0) return 0;
          const i = n[0].score[0];
          for (let r = 0; r < n.length; r++) {
            const {
              score: s,
              completion: o
            } = n[r];
            if (s[0] !== i) break;
            if (o.preselect) return r;
          }
          return 0;
        }
      }, BUa = class extends VXr {
        constructor() {
          super("first");
        }
        memorize(t, e, n) {}
        toJSON() {}
        fromJSON() {}
      }, _Jp = class extends VXr {
        constructor() {
          super("recentlyUsed"), this._cache = new Mv(300, .66), this._seq = 0;
        }
        memorize(t, e, n) {
          const i = `${t.getLanguageId()}/${n.textLabel}`;
          this._cache.set(i, {
            touch: this._seq++,
            type: n.completion.kind,
            insertText: n.completion.insertText
          });
        }
        select(t, e, n) {
          if (n.length === 0) return 0;
          const i = t.getLineContent(e.lineNumber).substr(e.column - 10, e.column - 1);
          if (/\s$/.test(i)) return super.select(t, e, n);
          const r = n[0].score[0];
          let s = -1,
            o = -1,
            a = -1;
          for (let l = 0; l < n.length && n[l].score[0] === r; l++) {
            const c = `${t.getLanguageId()}/${n[l].textLabel}`,
              u = this._cache.peek(c);
            if (u && u.touch > a && u.type === n[l].completion.kind && u.insertText === n[l].completion.insertText && (a = u.touch, o = l), n[l].completion.preselect && s === -1) return s = l;
          }
          return o !== -1 ? o : s !== -1 ? s : 0;
        }
        toJSON() {
          return this._cache.toJSON();
        }
        fromJSON(t) {
          this._cache.clear();
          const e = 0;
          for (const [n, i] of t) i.touch = e, i.type = typeof i.type == "number" ? i.type : x_n.fromString(i.type), this._cache.set(n, i);
          this._seq = this._cache.size;
        }
      }, bJp = class extends VXr {
        constructor() {
          super("recentlyUsedByPrefix"), this._trie = dz.forStrings(), this._seq = 0;
        }
        memorize(t, e, n) {
          const {
              word: i
            } = t.getWordUntilPosition(e),
            r = `${t.getLanguageId()}/${i}`;
          this._trie.set(r, {
            type: n.completion.kind,
            insertText: n.completion.insertText,
            touch: this._seq++
          });
        }
        select(t, e, n) {
          const {
            word: i
          } = t.getWordUntilPosition(e);
          if (!i) return super.select(t, e, n);
          const r = `${t.getLanguageId()}/${i}`;
          let s = this._trie.get(r);
          if (s || (s = this._trie.findSubstr(r)), s) for (let o = 0; o < n.length; o++) {
            const {
              kind: a,
              insertText: l
            } = n[o].completion;
            if (a === s.type && l === s.insertText) return o;
          }
          return super.select(t, e, n);
        }
        toJSON() {
          const t = [];
          return this._trie.forEach((e, n) => t.push([n, e])), t.sort((e, n) => -(e[1].touch - n[1].touch)).forEach((e, n) => e[1].touch = n), t.slice(0, 200);
        }
        fromJSON(t) {
          if (this._trie.clear(), t.length > 0) {
            this._seq = t[0][1].touch + 1;
            for (const [e, n] of t) n.type = typeof n.type == "number" ? n.type : x_n.fromString(n.type), this._trie.set(e, n);
          }
        }
      }, yot = class {
        constructor(t, e) {
          this._storageService = t, this._configService = e, this._disposables = new Pt(), this._persistSoon = new Wu(() => this._saveState(), 500), this._disposables.add(t.onWillSaveState(n => {
            n.reason === uve.SHUTDOWN && this._saveState();
          }));
        }
        dispose() {
          this._disposables.dispose(), this._persistSoon.dispose();
        }
        memorize(t, e, n) {
          this._withStrategy(t, e).memorize(t, e, n), this._persistSoon.schedule();
        }
        select(t, e, n) {
          return this._withStrategy(t, e).select(t, e, n);
        }
        _withStrategy(t, e) {
          const n = this._configService.getValue("editor.suggestSelection", {
            overrideIdentifier: t.getLanguageIdAtPosition(e.lineNumber, e.column),
            resource: t.uri
          });
          if (this._strategy?.name !== n) {
            this._saveState();
            const i = yot._strategyCtors.get(n) || BUa;
            this._strategy = new i();
            try {
              const s = this._configService.getValue("editor.suggest.shareSuggestSelections") ? 0 : 1,
                o = this._storageService.get(`${yot._storagePrefix}/${n}`, s);
              o && this._strategy.fromJSON(JSON.parse(o));
            } catch {}
          }
          return this._strategy;
        }
        _saveState() {
          if (this._strategy) {
            const e = this._configService.getValue("editor.suggest.shareSuggestSelections") ? 0 : 1,
              n = JSON.stringify(this._strategy);
            this._storageService.store(`${yot._storagePrefix}/${this._strategy.name}`, n, e, 1);
          }
        }
      }, yot._strategyCtors = new Map([["recentlyUsedByPrefix", bJp], ["recentlyUsed", _Jp], ["first", BUa]]), yot._storagePrefix = "suggest/memories", yot = Ae([F(0, yi), F(1, fi)], yot), x0i = Qn("ISuggestMemories"), Cn(x0i, yot, 1);
    }
  }),
  lqt,
  hvk = L({
    "wordContextKey.js"() {
      "use strict";

      E(), Ve(), Vi(), Lt(), lqt = class {
        constructor(t, e) {
          this._editor = t, this._enabled = !1, this._selectionListener = new ei(), this._ckAtEnd = lqt.AtEnd.bindTo(e), this._configListener = this._editor.onDidChangeConfiguration(n => n.hasChanged(128) && this._update()), this._update();
        }
        dispose() {
          this._configListener.dispose(), this._selectionListener.dispose(), this._ckAtEnd.reset();
        }
        _update() {
          const t = this._editor.getOption(128) === "on";
          if (this._enabled !== t) if (this._enabled = t, this._enabled) {
            const e = () => {
              if (!this._editor.hasModel()) {
                this._ckAtEnd.set(!1);
                return;
              }
              const n = this._editor.getModel(),
                i = this._editor.getSelection(),
                r = n.getWordAtPosition(i.getStartPosition());
              if (!r) {
                this._ckAtEnd.set(!1);
                return;
              }
              this._ckAtEnd.set(r.endColumn === i.getStartPosition().column && i.getStartPosition().lineNumber === i.getEndPosition().lineNumber);
            };
            this._selectionListener.value = this._editor.onDidChangeCursorSelection(e), e();
          } else this._selectionListener.value && (this._ckAtEnd.reset(), this._selectionListener.clear());
        }
      }, lqt.AtEnd = new pn("atEndOfWord", !1, {
        type: "boolean",
        description: D(1628, null)
      }), lqt = Ae([F(1, Dr)], lqt);
    }
  }),
  RFe,
  pvk = L({
    "suggestAlternatives.js"() {
      "use strict";

      E(), Ve(), Vi(), RFe = class extends at {
        constructor(t, e) {
          super(), this._editor = t, this._index = 0, this._listener = this._register(new ei()), this._ckOtherSuggestions = RFe.OtherSuggestions.bindTo(e);
        }
        dispose() {
          this.reset(), super.dispose();
        }
        reset() {
          this._ckOtherSuggestions.reset(), this._listener.clear(), this._model = void 0, this._acceptNext = void 0, this._ignore = !1;
        }
        set({
          model: t,
          index: e
        }, n) {
          if (t.items.length === 0) {
            this.reset();
            return;
          }
          if (RFe._moveIndex(!0, t, e) === e) {
            this.reset();
            return;
          }
          this._acceptNext = n, this._model = t, this._index = e, this._listener.value = this._editor.onDidChangeCursorPosition(() => {
            this._ignore || this.reset();
          }), this._ckOtherSuggestions.set(!0);
        }
        static _moveIndex(t, e, n) {
          let i = n;
          for (let r = e.items.length; r > 0 && (i = (i + e.items.length + (t ? 1 : -1)) % e.items.length, !(i === n || !e.items[i].completion.additionalTextEdits)); r--);
          return i;
        }
        next() {
          this._move(!0);
        }
        prev() {
          this._move(!1);
        }
        _move(t) {
          if (this._model) try {
            this._ignore = !0, this._index = RFe._moveIndex(t, this._model, this._index), this._acceptNext({
              index: this._index,
              item: this._model.items[this._index],
              model: this._model
            });
          } finally {
            this._ignore = !1;
          }
        }
      }, RFe.OtherSuggestions = new pn("hasOtherSuggestions", !1), RFe = Ae([F(1, Dr)], RFe);
    }
  }),
  SJp,
  mvk = L({
    "suggestCommitCharacters.js"() {
      "use strict";

      E(), ho(), Ve(), zvn(), SJp = class {
        constructor(t, e, n, i, r) {
          this._disposables = new Pt(), this._disposables.add(i.onDidSuggest(s => {
            s.completionModel.items.length === 0 && this.reset();
          })), this._disposables.add(i.onDidCancel(s => {
            this.reset();
          })), this._disposables.add(n.onDidShow(() => this._onItem(n.getFocusedItem()))), this._disposables.add(n.onDidFocus(this._onItem, this)), this._disposables.add(n.onDidHide(this.reset, this)), this._disposables.add(t.onWillType(s => {
            if (this._active && !n.isFrozen() && i.state !== 0) {
              const o = s.charCodeAt(s.length - 1);
              this._active.acceptCharacters.has(o) && t.getOption(0) && r(this._active.item);
            }
          }));
        }
        _onItem(t) {
          if (!t || !TC(t.item.completion.commitCharacters)) {
            this.reset();
            return;
          }
          if (this._active && this._active.item.item === t.item) return;
          const e = new lai();
          for (const n of t.item.completion.commitCharacters) n.length > 0 && e.add(n.charCodeAt(0));
          this._active = {
            acceptCharacters: e,
            item: t
          };
        }
        reset() {
          this._active = void 0;
        }
        dispose() {
          this._disposables.dispose();
        }
      };
    }
  }),
  KXr,
  UUa,
  kJp = L({
    "bracketSelections.js"() {
      "use strict";

      E(), v8(), qc(), Js(), KXr = class yZe {
        async provideSelectionRanges(e, n) {
          const i = [];
          for (const r of n) {
            const s = [];
            i.push(s);
            const o = new Map();
            await new Promise(a => yZe._bracketsRightYield(a, 0, e, r, o)), await new Promise(a => yZe._bracketsLeftYield(a, 0, e, r, o, s));
          }
          return i;
        }
        static _bracketsRightYield(e, n, i, r, s) {
          const o = new Map(),
            a = Date.now();
          for (;;) {
            if (n >= yZe._maxRounds) {
              e();
              break;
            }
            if (!r) {
              e();
              break;
            }
            const l = i.bracketPairs.findNextBracket(r);
            if (!l) {
              e();
              break;
            }
            if (Date.now() - a > yZe._maxDuration) {
              setTimeout(() => yZe._bracketsRightYield(e, n + 1, i, r, s));
              break;
            }
            if (l.bracketInfo.isOpeningBracket) {
              const u = l.bracketInfo.bracketText,
                d = o.has(u) ? o.get(u) : 0;
              o.set(u, d + 1);
            } else {
              const u = l.bracketInfo.getOpeningBrackets()[0].bracketText;
              let d = o.has(u) ? o.get(u) : 0;
              if (d -= 1, o.set(u, Math.max(0, d)), d < 0) {
                let h = s.get(u);
                h || (h = new WN(), s.set(u, h)), h.push(l.range);
              }
            }
            r = l.range.getEndPosition();
          }
        }
        static _bracketsLeftYield(e, n, i, r, s, o) {
          const a = new Map(),
            l = Date.now();
          for (;;) {
            if (n >= yZe._maxRounds && s.size === 0) {
              e();
              break;
            }
            if (!r) {
              e();
              break;
            }
            const c = i.bracketPairs.findPrevBracket(r);
            if (!c) {
              e();
              break;
            }
            if (Date.now() - l > yZe._maxDuration) {
              setTimeout(() => yZe._bracketsLeftYield(e, n + 1, i, r, s, o));
              break;
            }
            if (c.bracketInfo.isOpeningBracket) {
              const d = c.bracketInfo.bracketText;
              let h = a.has(d) ? a.get(d) : 0;
              if (h -= 1, a.set(d, Math.max(0, h)), h < 0) {
                const p = s.get(d);
                if (p) {
                  const f = p.shift();
                  p.size === 0 && s.delete(d);
                  const g = zt.fromPositions(c.range.getEndPosition(), f.getStartPosition()),
                    _ = zt.fromPositions(c.range.getStartPosition(), f.getEndPosition());
                  o.push({
                    range: g
                  }), o.push({
                    range: _
                  }), yZe._addBracketLeading(i, _, o);
                }
              }
            } else {
              const d = c.bracketInfo.getOpeningBrackets()[0].bracketText,
                h = a.has(d) ? a.get(d) : 0;
              a.set(d, h + 1);
            }
            r = c.range.getStartPosition();
          }
        }
        static _addBracketLeading(e, n, i) {
          if (n.startLineNumber === n.endLineNumber) return;
          const r = n.startLineNumber,
            s = e.getLineFirstNonWhitespaceColumn(r);
          s !== 0 && s !== n.startColumn && (i.push({
            range: zt.fromPositions(new rr(r, s), n.getEndPosition())
          }), i.push({
            range: zt.fromPositions(new rr(r, 1), n.getEndPosition())
          }));
          const o = r - 1;
          if (o > 0) {
            const a = e.getLineFirstNonWhitespaceColumn(o);
            a === n.startColumn && a !== e.getLineLastNonWhitespaceColumn(o) && (i.push({
              range: zt.fromPositions(new rr(o, a), n.getEndPosition())
            }), i.push({
              range: zt.fromPositions(new rr(o, 1), n.getEndPosition())
            }));
          }
        }
      }, KXr._maxDuration = 30, KXr._maxRounds = 2, UUa = KXr;
    }
  }),
  YXr,
  jUa,
  wJp = L({
    "wordDistance.js"() {
      "use strict";

      E(), ho(), Js(), kJp(), YXr = class iln {
        static async create(e, n) {
          if (!n.getOption(123).localityBonus || !n.hasModel()) return iln.None;
          const i = n.getModel(),
            r = n.getPosition();
          if (!e.canComputeWordRanges(i.uri)) return iln.None;
          const [s] = await new UUa().provideSelectionRanges(i, [r]);
          if (s.length === 0) return iln.None;
          const o = await e.computeWordRanges(i.uri, s[0].range);
          if (!o) return iln.None;
          const a = i.getWordUntilPosition(r);
          return delete o[a.word], new class extends iln {
            distance(l, c) {
              if (!r.equals(n.getPosition())) return 0;
              if (c.kind === 17) return 2 << 20;
              const u = typeof c.label == "string" ? c.label : c.label.label,
                d = o[u];
              if (NPo(d)) return 2 << 20;
              const h = q_t(d, zt.fromPositions(l), zt.compareRangesUsingStarts),
                p = h >= 0 ? d[h] : d[Math.max(0, ~h - 1)];
              let f = s.length;
              for (const g of s) {
                if (!zt.containsRange(g.range, p)) break;
                f -= 1;
              }
              return f;
            }
          }();
        }
      }, YXr.None = new class extends YXr {
        distance() {
          return 0;
        }
      }(), jUa = YXr;
    }
  }),
  $Ua,
  HUa,
  CJp = L({
    "completionModel.js"() {
      "use strict";

      E(), ho(), T0(), hF(), Da(), $Ua = class {
        constructor(t, e) {
          this.leadingLineContent = t, this.characterCountDelta = e;
        }
      }, HUa = class xGn {
        constructor(e, n, i, r, s, o, a = cbn.default, l = void 0) {
          this.clipboardText = l, this._snippetCompareFn = xGn._compareCompletionItems, this._items = e, this._column = n, this._wordDistance = r, this._options = s, this._refilterKind = 1, this._lineContext = i, this._fuzzyScoreOptions = a, o === "top" ? this._snippetCompareFn = xGn._compareCompletionItemsSnippetsUp : o === "bottom" && (this._snippetCompareFn = xGn._compareCompletionItemsSnippetsDown);
        }
        get lineContext() {
          return this._lineContext;
        }
        set lineContext(e) {
          (this._lineContext.leadingLineContent !== e.leadingLineContent || this._lineContext.characterCountDelta !== e.characterCountDelta) && (this._refilterKind = this._lineContext.characterCountDelta < e.characterCountDelta && this._filteredItems ? 2 : 1, this._lineContext = e);
        }
        get items() {
          return this._ensureCachedState(), this._filteredItems;
        }
        getItemsByProvider() {
          return this._ensureCachedState(), this._itemsByProvider;
        }
        getIncompleteProvider() {
          this._ensureCachedState();
          const e = new Set();
          for (const [n, i] of this.getItemsByProvider()) i.length > 0 && i[0].container.incomplete && e.add(n);
          return e;
        }
        get stats() {
          return this._ensureCachedState(), this._stats;
        }
        _ensureCachedState() {
          this._refilterKind !== 0 && this._createCachedState();
        }
        _createCachedState() {
          this._itemsByProvider = new Map();
          const e = [],
            {
              leadingLineContent: n,
              characterCountDelta: i
            } = this._lineContext;
          let r = "",
            s = "";
          const o = this._refilterKind === 1 ? this._items : this._filteredItems,
            a = [],
            l = !this._options.filterGraceful || o.length > 2e3 ? jnt : llh;
          for (let c = 0; c < o.length; c++) {
            const u = o[c];
            if (u.isInvalid) continue;
            const d = this._itemsByProvider.get(u.provider);
            d ? d.push(u) : this._itemsByProvider.set(u.provider, [u]);
            const h = u.position.column - u.editStart.column,
              p = h + i - (u.position.column - this._column);
            if (r.length !== p && (r = p === 0 ? "" : n.slice(-p), s = r.toLowerCase()), u.word = r, p === 0) u.score = ene.Default;else {
              let f = 0;
              for (; f < h;) {
                const g = r.charCodeAt(f);
                if (g === li.Space || g === li.Tab) f += 1;else break;
              }
              if (f >= p) u.score = ene.Default;else if (typeof u.completion.filterText == "string") {
                const g = l(r, s, f, u.completion.filterText, u.filterTextLow, 0, this._fuzzyScoreOptions);
                if (!g) continue;
                uAe(u.completion.filterText, u.textLabel) === 0 ? u.score = g : (u.score = ff1(r, s, f, u.textLabel, u.labelLow, 0), u.score[0] = g[0]);
              } else {
                const g = l(r, s, f, u.textLabel, u.labelLow, 0, this._fuzzyScoreOptions);
                if (!g) continue;
                u.score = g;
              }
            }
            u.idx = c, u.distance = this._wordDistance.distance(u.position, u.completion), a.push(u), e.push(u.textLabel.length);
          }
          this._filteredItems = a.sort(this._snippetCompareFn), this._refilterKind = 0, this._stats = {
            pLabelLen: e.length ? Abr(e.length - .85, e, (c, u) => c - u) : 0
          };
        }
        static _compareCompletionItems(e, n) {
          return e.score[0] > n.score[0] ? -1 : e.score[0] < n.score[0] ? 1 : e.distance < n.distance ? -1 : e.distance > n.distance ? 1 : e.idx < n.idx ? -1 : e.idx > n.idx ? 1 : 0;
        }
        static _compareCompletionItemsSnippetsDown(e, n) {
          if (e.completion.kind !== n.completion.kind) {
            if (e.completion.kind === 27) return 1;
            if (n.completion.kind === 27) return -1;
          }
          return xGn._compareCompletionItems(e, n);
        }
        static _compareCompletionItemsSnippetsUp(e, n) {
          if (e.completion.kind !== n.completion.kind) {
            if (e.completion.kind === 27) return -1;
            if (n.completion.kind === 27) return 1;
          }
          return xGn._compareCompletionItems(e, n);
        }
      };
    }
  });
function fvk(t, e, n) {
  if (!e.getContextKeyValue(VS.inlineSuggestionVisible.key)) return !0;
  const i = e.getContextKeyValue(VS.suppressSuggestions.key);
  return i !== void 0 ? !i : !t.getOption(64).suppressSuggestions;
}
function gvk(t, e, n) {
  if (!e.getContextKeyValue("inlineSuggestionVisible")) return !0;
  const i = e.getContextKeyValue(VS.suppressSuggestions.key);
  return i !== void 0 ? !i : !t.getOption(64).suppressSuggestions;
}