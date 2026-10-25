function Yqc(e, t, n, i) {
  if (e.kind === 4 || e.kind === 2) {
    const r = [];
    for (const s of e.children) n = yA(t, s.length), r.push({
      nodeOffsetStart: t,
      nodeOffsetEnd: n
    }), t = n;
    for (let s = r.length - 1; s >= 0; s--) {
      const {
        nodeOffsetStart: o,
        nodeOffsetEnd: a
      } = r[s];
      if (wBt(o, i)) {
        const c = Yqc(e.children[s], o, a, i);
        if (c) return c;
      }
    }
    return null;
  } else {
    if (e.kind === 3) return null;
    if (e.kind === 1) {
      const r = pft(t, n);
      return {
        bracketInfo: e.bracketInfo,
        range: r
      };
    }
  }
  return null;
}
function Xqc(e, t, n, i) {
  if (e.kind === 4 || e.kind === 2) {
    for (const r of e.children) {
      if (n = yA(t, r.length), wBt(i, n)) {
        const s = Xqc(r, t, n, i);
        if (s) return s;
      }
      t = n;
    }
    return null;
  } else {
    if (e.kind === 3) return null;
    if (e.kind === 1) {
      const r = pft(t, n);
      return {
        bracketInfo: e.bracketInfo,
        range: r
      };
    }
  }
  return null;
}
function bas(e, t, n, i, r, s, o, a, c, l, u = !1) {
  if (o > 200) return !0;
  e: for (;;) switch (e.kind) {
    case 4:
      {
        const h = e.childrenLength;
        for (let p = 0; p < h; p++) {
          const g = e.getChild(p);
          if (g) {
            if (n = yA(t, g.length), CBt(t, r) && lyn(n, i)) {
              if (lyn(n, r)) {
                e = g;
                continue e;
              }
              if (!bas(g, t, n, i, r, s, o, 0, c, l)) return !1;
            }
            t = n;
          }
        }
        return !0;
      }
    case 2:
      {
        const h = !l || !e.closingBracket || e.closingBracket.bracketInfo.closesColorized(e.openingBracket.bracketInfo);
        let p = 0;
        if (c) {
          let f = c.get(e.openingBracket.text);
          f === void 0 && (f = 0), p = f, h && (f++, c.set(e.openingBracket.text, f));
        }
        const g = e.childrenLength;
        for (let f = 0; f < g; f++) {
          const v = e.getChild(f);
          if (v) {
            if (n = yA(t, v.length), CBt(t, r) && lyn(n, i)) {
              if (lyn(n, r) && v.kind !== 1) {
                e = v, h ? (o++, a = p + 1) : a = p;
                continue e;
              }
              if ((h || v.kind !== 1 || !e.closingBracket) && !bas(v, t, n, i, r, s, h ? o + 1 : o, h ? p + 1 : p, c, l, !e.closingBracket)) return !1;
            }
            t = n;
          }
        }
        return c?.set(e.openingBracket.text, p), !0;
      }
    case 3:
      {
        const h = pft(t, n);
        return s(new aas(h, o - 1, 0, !0));
      }
    case 1:
      {
        const h = pft(t, n);
        return s(new aas(h, o - 1, a - 1, u));
      }
    case 0:
      return !0;
  }
}
function yas(e, t, n, i, r, s, o, a) {
  if (o > 200) return !0;
  let c = !0;
  if (e.kind === 2) {
    let l = 0;
    if (a) {
      let p = a.get(e.openingBracket.text);
      p === void 0 && (p = 0), l = p, p++, a.set(e.openingBracket.text, p);
    }
    const u = yA(t, e.openingBracket.length);
    let h = -1;
    if (s.includeMinIndentation && (h = e.computeMinIndentation(t, s.textModel)), c = s.push(new Mqc(pft(t, n), pft(t, u), e.closingBracket ? pft(yA(u, e.child?.length || VW), n) : void 0, o, l, e, h)), t = u, c && e.child) {
      const p = e.child;
      if (n = yA(t, p.length), CBt(t, r) && lyn(n, i) && (c = yas(p, t, n, i, r, s, o + 1, a), !c)) return !1;
    }
    a?.set(e.openingBracket.text, l);
  } else {
    let l = t;
    for (const u of e.children) {
      const h = l;
      if (l = yA(l, u.length), CBt(h, r) && CBt(i, l) && (c = yas(u, h, l, i, r, s, o, a), !c)) return !1;
    }
  }
  return c;
}
var Zqc,
  Qqc,
  TWg = W({
    "bracketPairsTree.js"() {
      "use strict";

      I(), Ct(), we(), gWg(), xwi(), Hqc(), j9e(), qqc(), EBt(), mas(), br(), Kqc(), Zqc = class extends Ee {
        constructor(e, t) {
          if (super(), this.textModel = e, this.getLanguageConfiguration = t, this.didChangeEmitter = this._register(new be()), this.denseKeyProvider = new las(), this.brackets = new gas(this.denseKeyProvider, this.getLanguageConfiguration), this.onDidChange = this.didChangeEmitter.event, this.queuedTextEditsForInitialAstWithoutTokens = [], this.queuedTextEdits = [], e.tokenization.hasTokens) e.tokenization.backgroundTokenizationState === 2 ? (this.initialAstWithoutTokens = void 0, this.astWithTokens = this.parseDocumentFromTextBuffer([], void 0, !1)) : (this.initialAstWithoutTokens = this.parseDocumentFromTextBuffer([], void 0, !0), this.astWithTokens = this.initialAstWithoutTokens);else {
            const n = this.brackets.getSingleLanguageBracketTokens(this.textModel.getLanguageId()),
              i = new Uqc(this.textModel.getValue(), n);
            this.initialAstWithoutTokens = _as(i, [], void 0, !0), this.astWithTokens = this.initialAstWithoutTokens;
          }
        }
        didLanguageChange(e) {
          return this.brackets.didLanguageChange(e);
        }
        handleDidChangeBackgroundTokenizationState() {
          if (this.textModel.tokenization.backgroundTokenizationState === 2) {
            const e = this.initialAstWithoutTokens === void 0;
            this.initialAstWithoutTokens = void 0, e || this.didChangeEmitter.fire();
          }
        }
        handleDidChangeTokens({
          ranges: e
        }) {
          const t = e.map(n => new FYe(VP(n.fromLineNumber - 1, 0), VP(n.toLineNumber, 0), VP(n.toLineNumber - n.fromLineNumber + 1, 0)));
          this.handleEdits(t, !0), this.initialAstWithoutTokens || this.didChangeEmitter.fire();
        }
        handleContentChanged(e) {
          const t = FYe.fromModelContentChanges(e.changes);
          this.handleEdits(t, !1);
        }
        handleEdits(e, t) {
          const n = Lwi(this.queuedTextEdits, e);
          this.queuedTextEdits = n, this.initialAstWithoutTokens && !t && (this.queuedTextEditsForInitialAstWithoutTokens = Lwi(this.queuedTextEditsForInitialAstWithoutTokens, e));
        }
        flushQueue() {
          this.queuedTextEdits.length > 0 && (this.astWithTokens = this.parseDocumentFromTextBuffer(this.queuedTextEdits, this.astWithTokens, !1), this.queuedTextEdits = []), this.queuedTextEditsForInitialAstWithoutTokens.length > 0 && (this.initialAstWithoutTokens && (this.initialAstWithoutTokens = this.parseDocumentFromTextBuffer(this.queuedTextEditsForInitialAstWithoutTokens, this.initialAstWithoutTokens, !1)), this.queuedTextEditsForInitialAstWithoutTokens = []);
        }
        parseDocumentFromTextBuffer(e, t, n) {
          const r = t,
            s = new pas(this.textModel, this.brackets);
          return _as(s, e, r, n);
        }
        getBracketsInRange(e, t) {
          this.flushQueue();
          const n = VP(e.startLineNumber - 1, e.startColumn - 1),
            i = VP(e.endLineNumber - 1, e.endColumn - 1);
          return new fFt(r => {
            const s = this.initialAstWithoutTokens || this.astWithTokens;
            bas(s, VW, s.length, n, i, r, 0, 0, new Map(), t);
          });
        }
        getBracketPairsInRange(e, t) {
          this.flushQueue();
          const n = TBt(e.getStartPosition()),
            i = TBt(e.getEndPosition());
          return new fFt(r => {
            const s = this.initialAstWithoutTokens || this.astWithTokens,
              o = new Qqc(r, t, this.textModel);
            yas(s, VW, s.length, n, i, o, 0, new Map());
          });
        }
        getFirstBracketAfter(e) {
          this.flushQueue();
          const t = this.initialAstWithoutTokens || this.astWithTokens;
          return Xqc(t, VW, t.length, TBt(e));
        }
        getFirstBracketBefore(e) {
          this.flushQueue();
          const t = this.initialAstWithoutTokens || this.astWithTokens;
          return Yqc(t, VW, t.length, TBt(e));
        }
      }, Qqc = class {
        constructor(e, t, n) {
          this.push = e, this.includeMinIndentation = t, this.textModel = n;
        }
      };
    }
  });
function EWg(e, t) {
  const n = () => t?.dispose();
  return {
    object: e,
    dispose: n,
    [Symbol.dispose]: n
  };
}
function Sas(e) {
  if (typeof e > "u") return () => !0;
  {
    const t = Date.now();
    return () => Date.now() - t <= e;
  }
}
function Owi(e) {
  return e instanceof UYe ? null : e;
}
var Jqc,
  Fwi,
  UYe,
  IWg = W({
    "bracketPairsImpl.js"() {
      "use strict";

      I(), br(), Ct(), we(), rr(), tbn(), wki(), TWg(), Jqc = class extends Ee {
        constructor(e, t) {
          super(), this.textModel = e, this.languageConfigurationService = t, this.bracketPairsTree = this._register(new on()), this.onDidChangeEmitter = this._register(new be()), this.onDidChange = this.onDidChangeEmitter.event, this.bracketsRequested = !1;
        }
        get canBuildAST() {
          return this.textModel.getValueLength() <= 5e6;
        }
        handleLanguageConfigurationServiceChange(e) {
          (!e.languageId || this.bracketPairsTree.value?.object.didLanguageChange(e.languageId)) && (this.bracketPairsTree.clear(), this.updateBracketPairsTree());
        }
        handleDidChangeOptions(e) {
          this.bracketPairsTree.clear(), this.updateBracketPairsTree();
        }
        handleDidChangeLanguage(e) {
          this.bracketPairsTree.clear(), this.updateBracketPairsTree();
        }
        handleDidChangeContent(e) {
          this.bracketPairsTree.value?.object.handleContentChanged(e);
        }
        handleDidChangeBackgroundTokenizationState() {
          this.bracketPairsTree.value?.object.handleDidChangeBackgroundTokenizationState();
        }
        handleDidChangeTokens(e) {
          this.bracketPairsTree.value?.object.handleDidChangeTokens(e);
        }
        updateBracketPairsTree() {
          if (this.bracketsRequested && this.canBuildAST) {
            if (!this.bracketPairsTree.value) {
              const e = new We();
              this.bracketPairsTree.value = EWg(e.add(new Zqc(this.textModel, t => this.languageConfigurationService.getLanguageConfiguration(t))), e), e.add(this.bracketPairsTree.value.object.onDidChange(t => this.onDidChangeEmitter.fire(t))), this.onDidChangeEmitter.fire();
            }
          } else this.bracketPairsTree.value && (this.bracketPairsTree.clear(), this.onDidChangeEmitter.fire());
        }
        getBracketPairsInRange(e) {
          return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getBracketPairsInRange(e, !1) || fFt.empty;
        }
        getBracketPairsInRangeWithMinIndentation(e) {
          return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getBracketPairsInRange(e, !0) || fFt.empty;
        }
        getBracketsInRange(e, t = !1) {
          return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getBracketsInRange(e, t) || fFt.empty;
        }
        findMatchingBracketUp(e, t, n) {
          const i = this.textModel.validatePosition(t),
            r = this.textModel.getLanguageIdAtPosition(i.lineNumber, i.column);
          if (this.canBuildAST) {
            const s = this.languageConfigurationService.getLanguageConfiguration(r).bracketsNew.getClosingBracketInfo(e);
            if (!s) return null;
            const o = this.getBracketPairsInRange(_t.fromPositions(t, t)).findLast(a => s.closes(a.openingBracketInfo));
            return o ? o.openingBracketRange : null;
          } else {
            const s = e.toLowerCase(),
              o = this.languageConfigurationService.getLanguageConfiguration(r).brackets;
            if (!o) return null;
            const a = o.textIsBracket[s];
            return a ? Owi(this._findMatchingBracketUp(a, i, Sas(n))) : null;
          }
        }
        matchBracket(e, t) {
          if (this.canBuildAST) {
            const n = this.getBracketPairsInRange(_t.fromPositions(e, e)).filter(i => i.closingBracketRange !== void 0 && (i.openingBracketRange.containsPosition(e) || i.closingBracketRange.containsPosition(e))).findLastMaxBy(OP(i => i.openingBracketRange.containsPosition(e) ? i.openingBracketRange : i.closingBracketRange, _t.compareRangesUsingStarts));
            return n ? [n.openingBracketRange, n.closingBracketRange] : null;
          } else {
            const n = Sas(t);
            return this._matchBracket(this.textModel.validatePosition(e), n);
          }
        }
        _establishBracketSearchOffsets(e, t, n, i) {
          const r = t.getCount(),
            s = t.getLanguageId(i);
          let o = Math.max(0, e.column - 1 - n.maxBracketLength);
          for (let c = i - 1; c >= 0; c--) {
            const l = t.getEndOffset(c);
            if (l <= o) break;
            if (mMe(t.getStandardTokenType(c)) || t.getLanguageId(c) !== s) {
              o = l;
              break;
            }
          }
          let a = Math.min(t.getLineContent().length, e.column - 1 + n.maxBracketLength);
          for (let c = i + 1; c < r; c++) {
            const l = t.getStartOffset(c);
            if (l >= a) break;
            if (mMe(t.getStandardTokenType(c)) || t.getLanguageId(c) !== s) {
              a = l;
              break;
            }
          }
          return {
            searchStartOffset: o,
            searchEndOffset: a
          };
        }
        _matchBracket(e, t) {
          const n = e.lineNumber,
            i = this.textModel.tokenization.getLineTokens(n),
            r = this.textModel.getLineContent(n),
            s = i.findTokenIndexAtOffset(e.column - 1);
          if (s < 0) return null;
          const o = this.languageConfigurationService.getLanguageConfiguration(i.getLanguageId(s)).brackets;
          if (o && !mMe(i.getStandardTokenType(s))) {
            let {
                searchStartOffset: a,
                searchEndOffset: c
              } = this._establishBracketSearchOffsets(e, i, o, s),
              l = null;
            for (;;) {
              const u = pue.findNextBracketInRange(o.forwardRegex, n, r, a, c);
              if (!u) break;
              if (u.startColumn <= e.column && e.column <= u.endColumn) {
                const h = r.substring(u.startColumn - 1, u.endColumn - 1).toLowerCase(),
                  p = this._matchFoundBracket(u, o.textIsBracket[h], o.textIsOpenBracket[h], t);
                if (p) {
                  if (p instanceof UYe) return null;
                  l = p;
                }
              }
              a = u.endColumn - 1;
            }
            if (l) return l;
          }
          if (s > 0 && i.getStartOffset(s) === e.column - 1) {
            const a = s - 1,
              c = this.languageConfigurationService.getLanguageConfiguration(i.getLanguageId(a)).brackets;
            if (c && !mMe(i.getStandardTokenType(a))) {
              const {
                  searchStartOffset: l,
                  searchEndOffset: u
                } = this._establishBracketSearchOffsets(e, i, c, a),
                h = pue.findPrevBracketInRange(c.reversedRegex, n, r, l, u);
              if (h && h.startColumn <= e.column && e.column <= h.endColumn) {
                const p = r.substring(h.startColumn - 1, h.endColumn - 1).toLowerCase(),
                  g = this._matchFoundBracket(h, c.textIsBracket[p], c.textIsOpenBracket[p], t);
                if (g) return g instanceof UYe ? null : g;
              }
            }
          }
          return null;
        }
        _matchFoundBracket(e, t, n, i) {
          if (!t) return null;
          const r = n ? this._findMatchingBracketDown(t, e.getEndPosition(), i) : this._findMatchingBracketUp(t, e.getStartPosition(), i);
          return r ? r instanceof UYe ? r : [e, r] : null;
        }
        _findMatchingBracketUp(e, t, n) {
          const i = e.languageId,
            r = e.reversedRegex;
          let s = -1,
            o = 0;
          const a = (c, l, u, h) => {
            for (;;) {
              if (n && ++o % 100 === 0 && !n()) return UYe.INSTANCE;
              const p = pue.findPrevBracketInRange(r, c, l, u, h);
              if (!p) break;
              const g = l.substring(p.startColumn - 1, p.endColumn - 1).toLowerCase();
              if (e.isOpen(g) ? s++ : e.isClose(g) && s--, s === 0) return p;
              h = p.startColumn - 1;
            }
            return null;
          };
          for (let c = t.lineNumber; c >= 1; c--) {
            const l = this.textModel.tokenization.getLineTokens(c),
              u = l.getCount(),
              h = this.textModel.getLineContent(c);
            let p = u - 1,
              g = h.length,
              f = h.length;
            c === t.lineNumber && (p = l.findTokenIndexAtOffset(t.column - 1), g = t.column - 1, f = t.column - 1);
            let v = !0;
            for (; p >= 0; p--) {
              const b = l.getLanguageId(p) === i && !mMe(l.getStandardTokenType(p));
              if (b) v ? g = l.getStartOffset(p) : (g = l.getStartOffset(p), f = l.getEndOffset(p));else if (v && g !== f) {
                const y = a(c, h, g, f);
                if (y) return y;
              }
              v = b;
            }
            if (v && g !== f) {
              const b = a(c, h, g, f);
              if (b) return b;
            }
          }
          return null;
        }
        _findMatchingBracketDown(e, t, n) {
          const i = e.languageId,
            r = e.forwardRegex;
          let s = 1,
            o = 0;
          const a = (l, u, h, p) => {
              for (;;) {
                if (n && ++o % 100 === 0 && !n()) return UYe.INSTANCE;
                const g = pue.findNextBracketInRange(r, l, u, h, p);
                if (!g) break;
                const f = u.substring(g.startColumn - 1, g.endColumn - 1).toLowerCase();
                if (e.isOpen(f) ? s++ : e.isClose(f) && s--, s === 0) return g;
                h = g.endColumn - 1;
              }
              return null;
            },
            c = this.textModel.getLineCount();
          for (let l = t.lineNumber; l <= c; l++) {
            const u = this.textModel.tokenization.getLineTokens(l),
              h = u.getCount(),
              p = this.textModel.getLineContent(l);
            let g = 0,
              f = 0,
              v = 0;
            l === t.lineNumber && (g = u.findTokenIndexAtOffset(t.column - 1), f = t.column - 1, v = t.column - 1);
            let b = !0;
            for (; g < h; g++) {
              const y = u.getLanguageId(g) === i && !mMe(u.getStandardTokenType(g));
              if (y) b || (f = u.getStartOffset(g)), v = u.getEndOffset(g);else if (b && f !== v) {
                const w = a(l, p, f, v);
                if (w) return w;
              }
              b = y;
            }
            if (b && f !== v) {
              const y = a(l, p, f, v);
              if (y) return y;
            }
          }
          return null;
        }
        findPrevBracket(e) {
          const t = this.textModel.validatePosition(e);
          if (this.canBuildAST) return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getFirstBracketBefore(t) || null;
          let n = null,
            i = null,
            r = null;
          for (let s = t.lineNumber; s >= 1; s--) {
            const o = this.textModel.tokenization.getLineTokens(s),
              a = o.getCount(),
              c = this.textModel.getLineContent(s);
            let l = a - 1,
              u = c.length,
              h = c.length;
            if (s === t.lineNumber) {
              l = o.findTokenIndexAtOffset(t.column - 1), u = t.column - 1, h = t.column - 1;
              const g = o.getLanguageId(l);
              n !== g && (n = g, i = this.languageConfigurationService.getLanguageConfiguration(n).brackets, r = this.languageConfigurationService.getLanguageConfiguration(n).bracketsNew);
            }
            let p = !0;
            for (; l >= 0; l--) {
              const g = o.getLanguageId(l);
              if (n !== g) {
                if (i && r && p && u !== h) {
                  const v = pue.findPrevBracketInRange(i.reversedRegex, s, c, u, h);
                  if (v) return this._toFoundBracket(r, v);
                  p = !1;
                }
                n = g, i = this.languageConfigurationService.getLanguageConfiguration(n).brackets, r = this.languageConfigurationService.getLanguageConfiguration(n).bracketsNew;
              }
              const f = !!i && !mMe(o.getStandardTokenType(l));
              if (f) p ? u = o.getStartOffset(l) : (u = o.getStartOffset(l), h = o.getEndOffset(l));else if (r && i && p && u !== h) {
                const v = pue.findPrevBracketInRange(i.reversedRegex, s, c, u, h);
                if (v) return this._toFoundBracket(r, v);
              }
              p = f;
            }
            if (r && i && p && u !== h) {
              const g = pue.findPrevBracketInRange(i.reversedRegex, s, c, u, h);
              if (g) return this._toFoundBracket(r, g);
            }
          }
          return null;
        }
        findNextBracket(e) {
          const t = this.textModel.validatePosition(e);
          if (this.canBuildAST) return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getFirstBracketAfter(t) || null;
          const n = this.textModel.getLineCount();
          let i = null,
            r = null,
            s = null;
          for (let o = t.lineNumber; o <= n; o++) {
            const a = this.textModel.tokenization.getLineTokens(o),
              c = a.getCount(),
              l = this.textModel.getLineContent(o);
            let u = 0,
              h = 0,
              p = 0;
            if (o === t.lineNumber) {
              u = a.findTokenIndexAtOffset(t.column - 1), h = t.column - 1, p = t.column - 1;
              const f = a.getLanguageId(u);
              i !== f && (i = f, r = this.languageConfigurationService.getLanguageConfiguration(i).brackets, s = this.languageConfigurationService.getLanguageConfiguration(i).bracketsNew);
            }
            let g = !0;
            for (; u < c; u++) {
              const f = a.getLanguageId(u);
              if (i !== f) {
                if (s && r && g && h !== p) {
                  const b = pue.findNextBracketInRange(r.forwardRegex, o, l, h, p);
                  if (b) return this._toFoundBracket(s, b);
                  g = !1;
                }
                i = f, r = this.languageConfigurationService.getLanguageConfiguration(i).brackets, s = this.languageConfigurationService.getLanguageConfiguration(i).bracketsNew;
              }
              const v = !!r && !mMe(a.getStandardTokenType(u));
              if (v) g || (h = a.getStartOffset(u)), p = a.getEndOffset(u);else if (s && r && g && h !== p) {
                const b = pue.findNextBracketInRange(r.forwardRegex, o, l, h, p);
                if (b) return this._toFoundBracket(s, b);
              }
              g = v;
            }
            if (s && r && g && h !== p) {
              const f = pue.findNextBracketInRange(r.forwardRegex, o, l, h, p);
              if (f) return this._toFoundBracket(s, f);
            }
          }
          return null;
        }
        findEnclosingBrackets(e, t) {
          const n = this.textModel.validatePosition(e);
          if (this.canBuildAST) {
            const p = _t.fromPositions(n),
              g = this.getBracketPairsInRange(_t.fromPositions(n, n)).findLast(f => f.closingBracketRange !== void 0 && f.range.strictContainsRange(p));
            return g ? [g.openingBracketRange, g.closingBracketRange] : null;
          }
          const i = Sas(t),
            r = this.textModel.getLineCount(),
            s = new Map();
          let o = [];
          const a = (p, g) => {
            if (!s.has(p)) {
              const f = [];
              for (let v = 0, b = g ? g.brackets.length : 0; v < b; v++) f[v] = 0;
              s.set(p, f);
            }
            o = s.get(p);
          };
          let c = 0;
          const l = (p, g, f, v, b) => {
            for (;;) {
              if (i && ++c % 100 === 0 && !i()) return UYe.INSTANCE;
              const y = pue.findNextBracketInRange(p.forwardRegex, g, f, v, b);
              if (!y) break;
              const w = f.substring(y.startColumn - 1, y.endColumn - 1).toLowerCase(),
                E = p.textIsBracket[w];
              if (E && (E.isOpen(w) ? o[E.index]++ : E.isClose(w) && o[E.index]--, o[E.index] === -1)) return this._matchFoundBracket(y, E, !1, i);
              v = y.endColumn - 1;
            }
            return null;
          };
          let u = null,
            h = null;
          for (let p = n.lineNumber; p <= r; p++) {
            const g = this.textModel.tokenization.getLineTokens(p),
              f = g.getCount(),
              v = this.textModel.getLineContent(p);
            let b = 0,
              y = 0,
              w = 0;
            if (p === n.lineNumber) {
              b = g.findTokenIndexAtOffset(n.column - 1), y = n.column - 1, w = n.column - 1;
              const x = g.getLanguageId(b);
              u !== x && (u = x, h = this.languageConfigurationService.getLanguageConfiguration(u).brackets, a(u, h));
            }
            let E = !0;
            for (; b < f; b++) {
              const x = g.getLanguageId(b);
              if (u !== x) {
                if (h && E && y !== w) {
                  const M = l(h, p, v, y, w);
                  if (M) return Owi(M);
                  E = !1;
                }
                u = x, h = this.languageConfigurationService.getLanguageConfiguration(u).brackets, a(u, h);
              }
              const A = !!h && !mMe(g.getStandardTokenType(b));
              if (A) E || (y = g.getStartOffset(b)), w = g.getEndOffset(b);else if (h && E && y !== w) {
                const M = l(h, p, v, y, w);
                if (M) return Owi(M);
              }
              E = A;
            }
            if (h && E && y !== w) {
              const x = l(h, p, v, y, w);
              if (x) return Owi(x);
            }
          }
          return null;
        }
        _toFoundBracket(e, t) {
          if (!t) return null;
          let n = this.textModel.getValueInRange(t);
          n = n.toLowerCase();
          const i = e.getBracketInfo(n);
          return i ? {
            range: t,
            bracketInfo: i
          } : null;
        }
      }, Fwi = class {
        constructor() {
          this._searchCanceledBrand = void 0;
        }
      }, Fwi.INSTANCE = new Fwi(), UYe = Fwi;
    }
  }),
  ezc,
  kas,
  xWg = W({
    "colorizedBracketPairsDecorationProvider.js"() {
      "use strict";

      I(), Ct(), we(), rr(), RV(), us(), ezc = class extends Ee {
        constructor(e) {
          super(), this.textModel = e, this.colorProvider = new kas(), this.onDidChangeEmitter = this._register(new be()), this.onDidChange = this.onDidChangeEmitter.event, this.colorizationOptions = e.getOptions().bracketPairColorizationOptions, this._register(e.bracketPairs.onDidChange(t => {
            this.onDidChangeEmitter.fire();
          }));
        }
        handleDidChangeOptions(e) {
          this.colorizationOptions = this.textModel.getOptions().bracketPairColorizationOptions;
        }
        getDecorationsInRange(e, t, n, i) {
          return i ? [] : t === void 0 ? [] : this.colorizationOptions.enabled ? this.textModel.bracketPairs.getBracketsInRange(e, !0).map(s => ({
            id: `bracket${s.range.toString()}-${s.nestingLevel}`,
            options: {
              description: "BracketPairColorization",
              inlineClassName: this.colorProvider.getInlineClassName(s, this.colorizationOptions.independentColorPoolPerBracketType)
            },
            ownerId: 0,
            range: s.range
          })).toArray() : [];
        }
        getAllDecorations(e, t) {
          return e === void 0 ? [] : this.colorizationOptions.enabled ? this.getDecorationsInRange(new _t(1, 1, this.textModel.getLineCount(), 1), e, t) : [];
        }
      }, kas = class {
        constructor() {
          this.unexpectedClosingBracketClassName = "unexpected-closing-bracket";
        }
        getInlineClassName(e, t) {
          return e.isInvalid ? this.unexpectedClosingBracketClassName : this.getInlineClassNameOfLevel(t ? e.nestingLevelOfEqualBracketType : e.nestingLevel);
        }
        getInlineClassNameOfLevel(e) {
          return `bracket-highlighting-${e % 30}`;
        }
      }, yx((e, t) => {
        const n = [Jos, eas, tas, nas, ias, ras],
          i = new kas();
        t.addRule(`.monaco-editor .${i.unexpectedClosingBracketClassName} { color: ${e.getColor(pqc)}; }`);
        const r = n.map(s => e.getColor(s)).filter(s => !!s).filter(s => !s.isTransparent());
        for (let s = 0; s < 30; s++) {
          const o = r[s % r.length];
          t.addRule(`.monaco-editor .${i.getInlineClassNameOfLevel(s)} { color: ${o}; }`);
        }
      });
    }
  });
function Bwi(e) {
  return e.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function AWg(e, t) {
  return e === null || e.length === 0 ? t : new tzc(e, t).compress();
}
var YCe,
  tzc,
  nzc = W({
    "textChange.js"() {
      "use strict";

      I(), Fo(), HCe(), YCe = class Wxe {
        constructor(t, n, i, r) {
          this.oldPosition = t, this.oldText = n, this.newPosition = i, this.newText = r;
        }
        get oldLength() {
          return this.oldText.length;
        }
        get oldEnd() {
          return this.oldPosition + this.oldText.length;
        }
        get newLength() {
          return this.newText.length;
        }
        get newEnd() {
          return this.newPosition + this.newText.length;
        }
        shift(t) {
          return new Wxe(this.oldPosition + t, this.oldText, this.newPosition + t, this.newText);
        }
        toString() {
          return this.oldText.length === 0 ? `(insert@${this.oldPosition} "${Bwi(this.newText)}")` : this.newText.length === 0 ? `(delete@${this.oldPosition} "${Bwi(this.oldText)}")` : `(replace@${this.oldPosition} "${Bwi(this.oldText)}" with "${Bwi(this.newText)}")`;
        }
        static _writeStringSize(t) {
          return 4 + 2 * t.length;
        }
        static _writeString(t, n, i) {
          const r = n.length;
          hY(t, r, i), i += 4;
          for (let s = 0; s < r; s++) vUg(t, n.charCodeAt(s), i), i += 2;
          return i;
        }
        static _readString(t, n) {
          const i = dY(t, n);
          return n += 4, q7g(t, n, i);
        }
        writeSize() {
          return 8 + Wxe._writeStringSize(this.oldText) + Wxe._writeStringSize(this.newText);
        }
        write(t, n) {
          return hY(t, this.oldPosition, n), n += 4, hY(t, this.newPosition, n), n += 4, n = Wxe._writeString(t, this.oldText, n), n = Wxe._writeString(t, this.newText, n), n;
        }
        static read(t, n, i) {
          const r = dY(t, n);
          n += 4;
          const s = dY(t, n);
          n += 4;
          const o = Wxe._readString(t, n);
          n += Wxe._writeStringSize(o);
          const a = Wxe._readString(t, n);
          return n += Wxe._writeStringSize(a), i.push(new Wxe(r, o, s, a)), n;
        }
      }, tzc = class oVe {
        constructor(t, n) {
          this._prevEdits = t, this._currEdits = n, this._result = [], this._resultLen = 0, this._prevLen = this._prevEdits.length, this._prevDeltaOffset = 0, this._currLen = this._currEdits.length, this._currDeltaOffset = 0;
        }
        compress() {
          let t = 0,
            n = 0,
            i = this._getPrev(t),
            r = this._getCurr(n);
          for (; t < this._prevLen || n < this._currLen;) {
            if (i === null) {
              this._acceptCurr(r), r = this._getCurr(++n);
              continue;
            }
            if (r === null) {
              this._acceptPrev(i), i = this._getPrev(++t);
              continue;
            }
            if (r.oldEnd <= i.newPosition) {
              this._acceptCurr(r), r = this._getCurr(++n);
              continue;
            }
            if (i.newEnd <= r.oldPosition) {
              this._acceptPrev(i), i = this._getPrev(++t);
              continue;
            }
            if (r.oldPosition < i.newPosition) {
              const [l, u] = oVe._splitCurr(r, i.newPosition - r.oldPosition);
              this._acceptCurr(l), r = u;
              continue;
            }
            if (i.newPosition < r.oldPosition) {
              const [l, u] = oVe._splitPrev(i, r.oldPosition - i.newPosition);
              this._acceptPrev(l), i = u;
              continue;
            }
            let a, c;
            if (r.oldEnd === i.newEnd) a = i, c = r, i = this._getPrev(++t), r = this._getCurr(++n);else if (r.oldEnd < i.newEnd) {
              const [l, u] = oVe._splitPrev(i, r.oldLength);
              a = l, c = r, i = u, r = this._getCurr(++n);
            } else {
              const [l, u] = oVe._splitCurr(r, i.newLength);
              a = i, c = l, i = this._getPrev(++t), r = u;
            }
            this._result[this._resultLen++] = new YCe(a.oldPosition, a.oldText, c.newPosition, c.newText), this._prevDeltaOffset += a.newLength - a.oldLength, this._currDeltaOffset += c.newLength - c.oldLength;
          }
          const s = oVe._merge(this._result);
          return oVe._removeNoOps(s);
        }
        _acceptCurr(t) {
          this._result[this._resultLen++] = oVe._rebaseCurr(this._prevDeltaOffset, t), this._currDeltaOffset += t.newLength - t.oldLength;
        }
        _getCurr(t) {
          return t < this._currLen ? this._currEdits[t] : null;
        }
        _acceptPrev(t) {
          this._result[this._resultLen++] = oVe._rebasePrev(this._currDeltaOffset, t), this._prevDeltaOffset += t.newLength - t.oldLength;
        }
        _getPrev(t) {
          return t < this._prevLen ? this._prevEdits[t] : null;
        }
        static _rebaseCurr(t, n) {
          return new YCe(n.oldPosition - t, n.oldText, n.newPosition, n.newText);
        }
        static _rebasePrev(t, n) {
          return new YCe(n.oldPosition, n.oldText, n.newPosition + t, n.newText);
        }
        static _splitPrev(t, n) {
          const i = t.newText.substr(0, n),
            r = t.newText.substr(n);
          return [new YCe(t.oldPosition, t.oldText, t.newPosition, i), new YCe(t.oldEnd, "", t.newPosition + n, r)];
        }
        static _splitCurr(t, n) {
          const i = t.oldText.substr(0, n),
            r = t.oldText.substr(n);
          return [new YCe(t.oldPosition, i, t.newPosition, t.newText), new YCe(t.oldPosition + n, r, t.newEnd, "")];
        }
        static _merge(t) {
          if (t.length === 0) return t;
          const n = [];
          let i = 0,
            r = t[0];
          for (let s = 1; s < t.length; s++) {
            const o = t[s];
            r.oldEnd === o.oldPosition ? r = new YCe(r.oldPosition, r.oldText + o.oldText, r.newPosition, r.newText + o.newText) : (n[i++] = r, r = o);
          }
          return n[i++] = r, n;
        }
        static _removeNoOps(t) {
          if (t.length === 0) return t;
          const n = [];
          let i = 0;
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            s.oldText !== s.newText && (n[i++] = s);
          }
          return n;
        }
      };
    }
  });
function IBt(e) {
  return e.toString();
}
function was(e) {
  return e.getEOL() === `
` ? 0 : 1;
}
function q9e(e) {
  return e ? e instanceof z9e || e instanceof mft : !1;
}