function lnh(t, e, n, i) {
  if (t.kind === 4 || t.kind === 2) {
    const r = [];
    for (const s of t.children) n = SD(e, s.length), r.push({
      nodeOffsetStart: e,
      nodeOffsetEnd: n
    }), e = n;
    for (let s = r.length - 1; s >= 0; s--) {
      const {
        nodeOffsetStart: o,
        nodeOffsetEnd: a
      } = r[s];
      if (y_n(o, i)) {
        const l = lnh(t.children[s], o, a, i);
        if (l) return l;
      }
    }
    return null;
  } else {
    if (t.kind === 3) return null;
    if (t.kind === 1) {
      const r = z7t(e, n);
      return {
        bracketInfo: t.bracketInfo,
        range: r
      };
    }
  }
  return null;
}
function cnh(t, e, n, i) {
  if (t.kind === 4 || t.kind === 2) {
    for (const r of t.children) {
      if (n = SD(e, r.length), y_n(i, n)) {
        const s = cnh(r, e, n, i);
        if (s) return s;
      }
      e = n;
    }
    return null;
  } else {
    if (t.kind === 3) return null;
    if (t.kind === 1) {
      const r = z7t(e, n);
      return {
        bracketInfo: t.bracketInfo,
        range: r
      };
    }
  }
  return null;
}
function QYo(t, e, n, i, r, s, o, a, l, c, u = !1) {
  if (o > 200) return !0;
  e: for (;;) switch (t.kind) {
    case 4:
      {
        const d = t.childrenLength;
        for (let h = 0; h < d; h++) {
          const p = t.getChild(h);
          if (p) {
            if (n = SD(e, p.length), S_n(e, r) && nli(n, i)) {
              if (nli(n, r)) {
                t = p;
                continue e;
              }
              if (!QYo(p, e, n, i, r, s, o, 0, l, c)) return !1;
            }
            e = n;
          }
        }
        return !0;
      }
    case 2:
      {
        const d = !c || !t.closingBracket || t.closingBracket.bracketInfo.closesColorized(t.openingBracket.bracketInfo);
        let h = 0;
        if (l) {
          let f = l.get(t.openingBracket.text);
          f === void 0 && (f = 0), h = f, d && (f++, l.set(t.openingBracket.text, f));
        }
        const p = t.childrenLength;
        for (let f = 0; f < p; f++) {
          const g = t.getChild(f);
          if (g) {
            if (n = SD(e, g.length), S_n(e, r) && nli(n, i)) {
              if (nli(n, r) && g.kind !== 1) {
                t = g, d ? (o++, a = h + 1) : a = h;
                continue e;
              }
              if ((d || g.kind !== 1 || !t.closingBracket) && !QYo(g, e, n, i, r, s, d ? o + 1 : o, d ? h + 1 : h, l, c, !t.closingBracket)) return !1;
            }
            e = n;
          }
        }
        return l?.set(t.openingBracket.text, h), !0;
      }
    case 3:
      {
        const d = z7t(e, n);
        return s(new UYo(d, o - 1, 0, !0));
      }
    case 1:
      {
        const d = z7t(e, n);
        return s(new UYo(d, o - 1, a - 1, u));
      }
    case 0:
      return !0;
  }
}
function ZYo(t, e, n, i, r, s, o, a) {
  if (o > 200) return !0;
  let l = !0;
  if (t.kind === 2) {
    let c = 0;
    if (a) {
      let h = a.get(t.openingBracket.text);
      h === void 0 && (h = 0), c = h, h++, a.set(t.openingBracket.text, h);
    }
    const u = SD(e, t.openingBracket.length);
    let d = -1;
    if (s.includeMinIndentation && (d = t.computeMinIndentation(e, s.textModel)), l = s.push(new Gth(z7t(e, n), z7t(e, u), t.closingBracket ? z7t(SD(u, t.child?.length || bZ), n) : void 0, o, c, t, d)), e = u, l && t.child) {
      const h = t.child;
      if (n = SD(e, h.length), S_n(e, r) && nli(n, i) && (l = ZYo(h, e, n, i, r, s, o + 1, a), !l)) return !1;
    }
    a?.set(t.openingBracket.text, c);
  } else {
    let c = e;
    for (const u of t.children) {
      const d = c;
      if (c = SD(c, u.length), S_n(d, r) && S_n(i, c) && (l = ZYo(u, d, c, i, r, s, o, a), !l)) return !1;
    }
  }
  return l;
}
var unh,
  dnh,
  Hd1 = L({
    "bracketPairsTree.js"() {
      "use strict";

      E(), qt(), Ve(), Md1(), nAr(), enh(), ynt(), snh(), w_n(), zYo(), ho(), anh(), unh = class extends at {
        constructor(t, e) {
          if (super(), this.textModel = t, this.getLanguageConfiguration = e, this.didChangeEmitter = this._register(new Ze()), this.denseKeyProvider = new $Yo(), this.brackets = new VYo(this.denseKeyProvider, this.getLanguageConfiguration), this.onDidChange = this.didChangeEmitter.event, this.queuedTextEditsForInitialAstWithoutTokens = [], this.queuedTextEdits = [], t.tokenization.hasTokens) t.tokenization.backgroundTokenizationState === 2 ? (this.initialAstWithoutTokens = void 0, this.astWithTokens = this.parseDocumentFromTextBuffer([], void 0, !1)) : (this.initialAstWithoutTokens = this.parseDocumentFromTextBuffer([], void 0, !0), this.astWithTokens = this.initialAstWithoutTokens);else {
            const n = this.brackets.getSingleLanguageBracketTokens(this.textModel.getLanguageId()),
              i = new Zth(this.textModel.getValue(), n);
            this.initialAstWithoutTokens = XYo(i, [], void 0, !0), this.astWithTokens = this.initialAstWithoutTokens;
          }
        }
        didLanguageChange(t) {
          return this.brackets.didLanguageChange(t);
        }
        handleDidChangeBackgroundTokenizationState() {
          if (this.textModel.tokenization.backgroundTokenizationState === 2) {
            const t = this.initialAstWithoutTokens === void 0;
            this.initialAstWithoutTokens = void 0, t || this.didChangeEmitter.fire();
          }
        }
        handleDidChangeTokens({
          ranges: t
        }) {
          const e = t.map(n => new l1t(L6(n.fromLineNumber - 1, 0), L6(n.toLineNumber, 0), L6(n.toLineNumber - n.fromLineNumber + 1, 0)));
          this.handleEdits(e, !0), this.initialAstWithoutTokens || this.didChangeEmitter.fire();
        }
        handleContentChanged(t) {
          const e = l1t.fromModelContentChanges(t.changes);
          this.handleEdits(e, !1);
        }
        handleEdits(t, e) {
          const n = lAr(this.queuedTextEdits, t);
          this.queuedTextEdits = n, this.initialAstWithoutTokens && !e && (this.queuedTextEditsForInitialAstWithoutTokens = lAr(this.queuedTextEditsForInitialAstWithoutTokens, t));
        }
        flushQueue() {
          this.queuedTextEdits.length > 0 && (this.astWithTokens = this.parseDocumentFromTextBuffer(this.queuedTextEdits, this.astWithTokens, !1), this.queuedTextEdits = []), this.queuedTextEditsForInitialAstWithoutTokens.length > 0 && (this.initialAstWithoutTokens && (this.initialAstWithoutTokens = this.parseDocumentFromTextBuffer(this.queuedTextEditsForInitialAstWithoutTokens, this.initialAstWithoutTokens, !1)), this.queuedTextEditsForInitialAstWithoutTokens = []);
        }
        parseDocumentFromTextBuffer(t, e, n) {
          const r = e,
            s = new qYo(this.textModel, this.brackets);
          return XYo(s, t, r, n);
        }
        getBracketsInRange(t, e) {
          this.flushQueue();
          const n = L6(t.startLineNumber - 1, t.startColumn - 1),
            i = L6(t.endLineNumber - 1, t.endColumn - 1);
          return new Tpn(r => {
            const s = this.initialAstWithoutTokens || this.astWithTokens;
            QYo(s, bZ, s.length, n, i, r, 0, 0, new Map(), e);
          });
        }
        getBracketPairsInRange(t, e) {
          this.flushQueue();
          const n = k_n(t.getStartPosition()),
            i = k_n(t.getEndPosition());
          return new Tpn(r => {
            const s = this.initialAstWithoutTokens || this.astWithTokens,
              o = new dnh(r, e, this.textModel);
            ZYo(s, bZ, s.length, n, i, o, 0, new Map());
          });
        }
        getFirstBracketAfter(t) {
          this.flushQueue();
          const e = this.initialAstWithoutTokens || this.astWithTokens;
          return cnh(e, bZ, e.length, k_n(t));
        }
        getFirstBracketBefore(t) {
          this.flushQueue();
          const e = this.initialAstWithoutTokens || this.astWithTokens;
          return lnh(e, bZ, e.length, k_n(t));
        }
      }, dnh = class {
        constructor(t, e, n) {
          this.push = t, this.includeMinIndentation = e, this.textModel = n;
        }
      };
    }
  });
function Wd1(t, e) {
  const n = () => e?.dispose();
  return {
    object: t,
    dispose: n,
    [Symbol.dispose]: n
  };
}
function JYo(t) {
  if (typeof t > "u") return () => !0;
  {
    const e = Date.now();
    return () => Date.now() - e <= t;
  }
}
function uAr(t) {
  return t instanceof u1t ? null : t;
}
var hnh,
  dAr,
  u1t,
  Gd1 = L({
    "bracketPairsImpl.js"() {
      "use strict";

      E(), ho(), qt(), Ve(), Js(), iai(), ixr(), Hd1(), hnh = class extends at {
        constructor(t, e) {
          super(), this.textModel = t, this.languageConfigurationService = e, this.bracketPairsTree = this._register(new ei()), this.onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this.onDidChangeEmitter.event, this.bracketsRequested = !1;
        }
        get canBuildAST() {
          return this.textModel.getValueLength() <= 5e6;
        }
        handleLanguageConfigurationServiceChange(t) {
          (!t.languageId || this.bracketPairsTree.value?.object.didLanguageChange(t.languageId)) && (this.bracketPairsTree.clear(), this.updateBracketPairsTree());
        }
        handleDidChangeOptions(t) {
          this.bracketPairsTree.clear(), this.updateBracketPairsTree();
        }
        handleDidChangeLanguage(t) {
          this.bracketPairsTree.clear(), this.updateBracketPairsTree();
        }
        handleDidChangeContent(t) {
          this.bracketPairsTree.value?.object.handleContentChanged(t);
        }
        handleDidChangeBackgroundTokenizationState() {
          this.bracketPairsTree.value?.object.handleDidChangeBackgroundTokenizationState();
        }
        handleDidChangeTokens(t) {
          this.bracketPairsTree.value?.object.handleDidChangeTokens(t);
        }
        updateBracketPairsTree() {
          if (this.bracketsRequested && this.canBuildAST) {
            if (!this.bracketPairsTree.value) {
              const t = new Pt();
              this.bracketPairsTree.value = Wd1(t.add(new unh(this.textModel, e => this.languageConfigurationService.getLanguageConfiguration(e))), t), t.add(this.bracketPairsTree.value.object.onDidChange(e => this.onDidChangeEmitter.fire(e))), this.onDidChangeEmitter.fire();
            }
          } else this.bracketPairsTree.value && (this.bracketPairsTree.clear(), this.onDidChangeEmitter.fire());
        }
        getBracketPairsInRange(t) {
          return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getBracketPairsInRange(t, !1) || Tpn.empty;
        }
        getBracketPairsInRangeWithMinIndentation(t) {
          return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getBracketPairsInRange(t, !0) || Tpn.empty;
        }
        getBracketsInRange(t, e = !1) {
          return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getBracketsInRange(t, e) || Tpn.empty;
        }
        findMatchingBracketUp(t, e, n) {
          const i = this.textModel.validatePosition(e),
            r = this.textModel.getLanguageIdAtPosition(i.lineNumber, i.column);
          if (this.canBuildAST) {
            const s = this.languageConfigurationService.getLanguageConfiguration(r).bracketsNew.getClosingBracketInfo(t);
            if (!s) return null;
            const o = this.getBracketPairsInRange(zt.fromPositions(e, e)).findLast(a => s.closes(a.openingBracketInfo));
            return o ? o.openingBracketRange : null;
          } else {
            const s = t.toLowerCase(),
              o = this.languageConfigurationService.getLanguageConfiguration(r).brackets;
            if (!o) return null;
            const a = o.textIsBracket[s];
            return a ? uAr(this._findMatchingBracketUp(a, i, JYo(n))) : null;
          }
        }
        matchBracket(t, e) {
          if (this.canBuildAST) {
            const n = this.getBracketPairsInRange(zt.fromPositions(t, t)).filter(i => i.closingBracketRange !== void 0 && (i.openingBracketRange.containsPosition(t) || i.closingBracketRange.containsPosition(t))).findLastMaxBy(x6(i => i.openingBracketRange.containsPosition(t) ? i.openingBracketRange : i.closingBracketRange, zt.compareRangesUsingStarts));
            return n ? [n.openingBracketRange, n.closingBracketRange] : null;
          } else {
            const n = JYo(e);
            return this._matchBracket(this.textModel.validatePosition(t), n);
          }
        }
        _establishBracketSearchOffsets(t, e, n, i) {
          const r = e.getCount(),
            s = e.getLanguageId(i);
          let o = Math.max(0, t.column - 1 - n.maxBracketLength);
          for (let l = i - 1; l >= 0; l--) {
            const c = e.getEndOffset(l);
            if (c <= o) break;
            if (tHe(e.getStandardTokenType(l)) || e.getLanguageId(l) !== s) {
              o = c;
              break;
            }
          }
          let a = Math.min(e.getLineContent().length, t.column - 1 + n.maxBracketLength);
          for (let l = i + 1; l < r; l++) {
            const c = e.getStartOffset(l);
            if (c >= a) break;
            if (tHe(e.getStandardTokenType(l)) || e.getLanguageId(l) !== s) {
              a = c;
              break;
            }
          }
          return {
            searchStartOffset: o,
            searchEndOffset: a
          };
        }
        _matchBracket(t, e) {
          const n = t.lineNumber,
            i = this.textModel.tokenization.getLineTokens(n),
            r = this.textModel.getLineContent(n),
            s = i.findTokenIndexAtOffset(t.column - 1);
          if (s < 0) return null;
          const o = this.languageConfigurationService.getLanguageConfiguration(i.getLanguageId(s)).brackets;
          if (o && !tHe(i.getStandardTokenType(s))) {
            let {
                searchStartOffset: a,
                searchEndOffset: l
              } = this._establishBracketSearchOffsets(t, i, o, s),
              c = null;
            for (;;) {
              const u = l0e.findNextBracketInRange(o.forwardRegex, n, r, a, l);
              if (!u) break;
              if (u.startColumn <= t.column && t.column <= u.endColumn) {
                const d = r.substring(u.startColumn - 1, u.endColumn - 1).toLowerCase(),
                  h = this._matchFoundBracket(u, o.textIsBracket[d], o.textIsOpenBracket[d], e);
                if (h) {
                  if (h instanceof u1t) return null;
                  c = h;
                }
              }
              a = u.endColumn - 1;
            }
            if (c) return c;
          }
          if (s > 0 && i.getStartOffset(s) === t.column - 1) {
            const a = s - 1,
              l = this.languageConfigurationService.getLanguageConfiguration(i.getLanguageId(a)).brackets;
            if (l && !tHe(i.getStandardTokenType(a))) {
              const {
                  searchStartOffset: c,
                  searchEndOffset: u
                } = this._establishBracketSearchOffsets(t, i, l, a),
                d = l0e.findPrevBracketInRange(l.reversedRegex, n, r, c, u);
              if (d && d.startColumn <= t.column && t.column <= d.endColumn) {
                const h = r.substring(d.startColumn - 1, d.endColumn - 1).toLowerCase(),
                  p = this._matchFoundBracket(d, l.textIsBracket[h], l.textIsOpenBracket[h], e);
                if (p) return p instanceof u1t ? null : p;
              }
            }
          }
          return null;
        }
        _matchFoundBracket(t, e, n, i) {
          if (!e) return null;
          const r = n ? this._findMatchingBracketDown(e, t.getEndPosition(), i) : this._findMatchingBracketUp(e, t.getStartPosition(), i);
          return r ? r instanceof u1t ? r : [t, r] : null;
        }
        _findMatchingBracketUp(t, e, n) {
          const i = t.languageId,
            r = t.reversedRegex;
          let s = -1,
            o = 0;
          const a = (l, c, u, d) => {
            for (;;) {
              if (n && ++o % 100 === 0 && !n()) return u1t.INSTANCE;
              const h = l0e.findPrevBracketInRange(r, l, c, u, d);
              if (!h) break;
              const p = c.substring(h.startColumn - 1, h.endColumn - 1).toLowerCase();
              if (t.isOpen(p) ? s++ : t.isClose(p) && s--, s === 0) return h;
              d = h.startColumn - 1;
            }
            return null;
          };
          for (let l = e.lineNumber; l >= 1; l--) {
            const c = this.textModel.tokenization.getLineTokens(l),
              u = c.getCount(),
              d = this.textModel.getLineContent(l);
            let h = u - 1,
              p = d.length,
              f = d.length;
            l === e.lineNumber && (h = c.findTokenIndexAtOffset(e.column - 1), p = e.column - 1, f = e.column - 1);
            let g = !0;
            for (; h >= 0; h--) {
              const _ = c.getLanguageId(h) === i && !tHe(c.getStandardTokenType(h));
              if (_) g ? p = c.getStartOffset(h) : (p = c.getStartOffset(h), f = c.getEndOffset(h));else if (g && p !== f) {
                const b = a(l, d, p, f);
                if (b) return b;
              }
              g = _;
            }
            if (g && p !== f) {
              const _ = a(l, d, p, f);
              if (_) return _;
            }
          }
          return null;
        }
        _findMatchingBracketDown(t, e, n) {
          const i = t.languageId,
            r = t.forwardRegex;
          let s = 1,
            o = 0;
          const a = (c, u, d, h) => {
              for (;;) {
                if (n && ++o % 100 === 0 && !n()) return u1t.INSTANCE;
                const p = l0e.findNextBracketInRange(r, c, u, d, h);
                if (!p) break;
                const f = u.substring(p.startColumn - 1, p.endColumn - 1).toLowerCase();
                if (t.isOpen(f) ? s++ : t.isClose(f) && s--, s === 0) return p;
                d = p.endColumn - 1;
              }
              return null;
            },
            l = this.textModel.getLineCount();
          for (let c = e.lineNumber; c <= l; c++) {
            const u = this.textModel.tokenization.getLineTokens(c),
              d = u.getCount(),
              h = this.textModel.getLineContent(c);
            let p = 0,
              f = 0,
              g = 0;
            c === e.lineNumber && (p = u.findTokenIndexAtOffset(e.column - 1), f = e.column - 1, g = e.column - 1);
            let _ = !0;
            for (; p < d; p++) {
              const b = u.getLanguageId(p) === i && !tHe(u.getStandardTokenType(p));
              if (b) _ || (f = u.getStartOffset(p)), g = u.getEndOffset(p);else if (_ && f !== g) {
                const y = a(c, h, f, g);
                if (y) return y;
              }
              _ = b;
            }
            if (_ && f !== g) {
              const b = a(c, h, f, g);
              if (b) return b;
            }
          }
          return null;
        }
        findPrevBracket(t) {
          const e = this.textModel.validatePosition(t);
          if (this.canBuildAST) return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getFirstBracketBefore(e) || null;
          let n = null,
            i = null,
            r = null;
          for (let s = e.lineNumber; s >= 1; s--) {
            const o = this.textModel.tokenization.getLineTokens(s),
              a = o.getCount(),
              l = this.textModel.getLineContent(s);
            let c = a - 1,
              u = l.length,
              d = l.length;
            if (s === e.lineNumber) {
              c = o.findTokenIndexAtOffset(e.column - 1), u = e.column - 1, d = e.column - 1;
              const p = o.getLanguageId(c);
              n !== p && (n = p, i = this.languageConfigurationService.getLanguageConfiguration(n).brackets, r = this.languageConfigurationService.getLanguageConfiguration(n).bracketsNew);
            }
            let h = !0;
            for (; c >= 0; c--) {
              const p = o.getLanguageId(c);
              if (n !== p) {
                if (i && r && h && u !== d) {
                  const g = l0e.findPrevBracketInRange(i.reversedRegex, s, l, u, d);
                  if (g) return this._toFoundBracket(r, g);
                  h = !1;
                }
                n = p, i = this.languageConfigurationService.getLanguageConfiguration(n).brackets, r = this.languageConfigurationService.getLanguageConfiguration(n).bracketsNew;
              }
              const f = !!i && !tHe(o.getStandardTokenType(c));
              if (f) h ? u = o.getStartOffset(c) : (u = o.getStartOffset(c), d = o.getEndOffset(c));else if (r && i && h && u !== d) {
                const g = l0e.findPrevBracketInRange(i.reversedRegex, s, l, u, d);
                if (g) return this._toFoundBracket(r, g);
              }
              h = f;
            }
            if (r && i && h && u !== d) {
              const p = l0e.findPrevBracketInRange(i.reversedRegex, s, l, u, d);
              if (p) return this._toFoundBracket(r, p);
            }
          }
          return null;
        }
        findNextBracket(t) {
          const e = this.textModel.validatePosition(t);
          if (this.canBuildAST) return this.bracketsRequested = !0, this.updateBracketPairsTree(), this.bracketPairsTree.value?.object.getFirstBracketAfter(e) || null;
          const n = this.textModel.getLineCount();
          let i = null,
            r = null,
            s = null;
          for (let o = e.lineNumber; o <= n; o++) {
            const a = this.textModel.tokenization.getLineTokens(o),
              l = a.getCount(),
              c = this.textModel.getLineContent(o);
            let u = 0,
              d = 0,
              h = 0;
            if (o === e.lineNumber) {
              u = a.findTokenIndexAtOffset(e.column - 1), d = e.column - 1, h = e.column - 1;
              const f = a.getLanguageId(u);
              i !== f && (i = f, r = this.languageConfigurationService.getLanguageConfiguration(i).brackets, s = this.languageConfigurationService.getLanguageConfiguration(i).bracketsNew);
            }
            let p = !0;
            for (; u < l; u++) {
              const f = a.getLanguageId(u);
              if (i !== f) {
                if (s && r && p && d !== h) {
                  const _ = l0e.findNextBracketInRange(r.forwardRegex, o, c, d, h);
                  if (_) return this._toFoundBracket(s, _);
                  p = !1;
                }
                i = f, r = this.languageConfigurationService.getLanguageConfiguration(i).brackets, s = this.languageConfigurationService.getLanguageConfiguration(i).bracketsNew;
              }
              const g = !!r && !tHe(a.getStandardTokenType(u));
              if (g) p || (d = a.getStartOffset(u)), h = a.getEndOffset(u);else if (s && r && p && d !== h) {
                const _ = l0e.findNextBracketInRange(r.forwardRegex, o, c, d, h);
                if (_) return this._toFoundBracket(s, _);
              }
              p = g;
            }
            if (s && r && p && d !== h) {
              const f = l0e.findNextBracketInRange(r.forwardRegex, o, c, d, h);
              if (f) return this._toFoundBracket(s, f);
            }
          }
          return null;
        }
        findEnclosingBrackets(t, e) {
          const n = this.textModel.validatePosition(t);
          if (this.canBuildAST) {
            const h = zt.fromPositions(n),
              p = this.getBracketPairsInRange(zt.fromPositions(n, n)).findLast(f => f.closingBracketRange !== void 0 && f.range.strictContainsRange(h));
            return p ? [p.openingBracketRange, p.closingBracketRange] : null;
          }
          const i = JYo(e),
            r = this.textModel.getLineCount(),
            s = new Map();
          let o = [];
          const a = (h, p) => {
            if (!s.has(h)) {
              const f = [];
              for (let g = 0, _ = p ? p.brackets.length : 0; g < _; g++) f[g] = 0;
              s.set(h, f);
            }
            o = s.get(h);
          };
          let l = 0;
          const c = (h, p, f, g, _) => {
            for (;;) {
              if (i && ++l % 100 === 0 && !i()) return u1t.INSTANCE;
              const b = l0e.findNextBracketInRange(h.forwardRegex, p, f, g, _);
              if (!b) break;
              const y = f.substring(b.startColumn - 1, b.endColumn - 1).toLowerCase(),
                S = h.textIsBracket[y];
              if (S && (S.isOpen(y) ? o[S.index]++ : S.isClose(y) && o[S.index]--, o[S.index] === -1)) return this._matchFoundBracket(b, S, !1, i);
              g = b.endColumn - 1;
            }
            return null;
          };
          let u = null,
            d = null;
          for (let h = n.lineNumber; h <= r; h++) {
            const p = this.textModel.tokenization.getLineTokens(h),
              f = p.getCount(),
              g = this.textModel.getLineContent(h);
            let _ = 0,
              b = 0,
              y = 0;
            if (h === n.lineNumber) {
              _ = p.findTokenIndexAtOffset(n.column - 1), b = n.column - 1, y = n.column - 1;
              const k = p.getLanguageId(_);
              u !== k && (u = k, d = this.languageConfigurationService.getLanguageConfiguration(u).brackets, a(u, d));
            }
            let S = !0;
            for (; _ < f; _++) {
              const k = p.getLanguageId(_);
              if (u !== k) {
                if (d && S && b !== y) {
                  const T = c(d, h, g, b, y);
                  if (T) return uAr(T);
                  S = !1;
                }
                u = k, d = this.languageConfigurationService.getLanguageConfiguration(u).brackets, a(u, d);
              }
              const w = !!d && !tHe(p.getStandardTokenType(_));
              if (w) S || (b = p.getStartOffset(_)), y = p.getEndOffset(_);else if (d && S && b !== y) {
                const T = c(d, h, g, b, y);
                if (T) return uAr(T);
              }
              S = w;
            }
            if (d && S && b !== y) {
              const k = c(d, h, g, b, y);
              if (k) return uAr(k);
            }
          }
          return null;
        }
        _toFoundBracket(t, e) {
          if (!e) return null;
          let n = this.textModel.getValueInRange(e);
          n = n.toLowerCase();
          const i = t.getBracketInfo(n);
          return i ? {
            range: e,
            bracketInfo: i
          } : null;
        }
      }, dAr = class {
        constructor() {
          this._searchCanceledBrand = void 0;
        }
      }, dAr.INSTANCE = new dAr(), u1t = dAr;
    }
  }),
  pnh,
  eXo,
  qd1 = L({
    "colorizedBracketPairsDecorationProvider.js"() {
      "use strict";

      E(), qt(), Ve(), Js(), doe(), jl(), pnh = class extends at {
        constructor(t) {
          super(), this.textModel = t, this.colorProvider = new eXo(), this.onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this.onDidChangeEmitter.event, this.colorizationOptions = t.getOptions().bracketPairColorizationOptions, this._register(t.bracketPairs.onDidChange(e => {
            this.onDidChangeEmitter.fire();
          }));
        }
        handleDidChangeOptions(t) {
          this.colorizationOptions = this.textModel.getOptions().bracketPairColorizationOptions;
        }
        getDecorationsInRange(t, e, n, i) {
          return i ? [] : e === void 0 ? [] : this.colorizationOptions.enabled ? this.textModel.bracketPairs.getBracketsInRange(t, !0).map(s => ({
            id: `bracket${s.range.toString()}-${s.nestingLevel}`,
            options: {
              description: "BracketPairColorization",
              inlineClassName: this.colorProvider.getInlineClassName(s, this.colorizationOptions.independentColorPoolPerBracketType)
            },
            ownerId: 0,
            range: s.range
          })).toArray() : [];
        }
        getAllDecorations(t, e) {
          return t === void 0 ? [] : this.colorizationOptions.enabled ? this.getDecorationsInRange(new zt(1, 1, this.textModel.getLineCount(), 1), t, e) : [];
        }
      }, eXo = class {
        constructor() {
          this.unexpectedClosingBracketClassName = "unexpected-closing-bracket";
        }
        getInlineClassName(t, e) {
          return t.isInvalid ? this.unexpectedClosingBracketClassName : this.getInlineClassNameOfLevel(e ? t.nestingLevelOfEqualBracketType : t.nestingLevel);
        }
        getInlineClassNameOfLevel(t) {
          return `bracket-highlighting-${t % 30}`;
        }
      }, Yte((t, e) => {
        const n = [MYo, DYo, NYo, LYo, OYo, FYo],
          i = new eXo();
        e.addRule(`.monaco-editor .${i.unexpectedClosingBracketClassName} { color: ${t.getColor(Eth)}; }`);
        const r = n.map(s => t.getColor(s)).filter(s => !!s).filter(s => !s.isTransparent());
        for (let s = 0; s < 30; s++) {
          const o = r[s % r.length];
          e.addRule(`.monaco-editor .${i.getInlineClassNameOfLevel(s)} { color: ${o}; }`);
        }
      });
    }
  });
function hAr(t) {
  return t.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function zd1(t, e) {
  return t === null || t.length === 0 ? e : new mnh(t, e).compress();
}
var C6e,
  mnh,
  fnh = L({
    "textChange.js"() {
      "use strict";

      E(), za(), iHe(), C6e = class eUe {
        constructor(e, n, i, r) {
          this.oldPosition = e, this.oldText = n, this.newPosition = i, this.newText = r;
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
        shift(e) {
          return new eUe(this.oldPosition + e, this.oldText, this.newPosition + e, this.newText);
        }
        toString() {
          return this.oldText.length === 0 ? `(insert@${this.oldPosition} "${hAr(this.newText)}")` : this.newText.length === 0 ? `(delete@${this.oldPosition} "${hAr(this.oldText)}")` : `(replace@${this.oldPosition} "${hAr(this.oldText)}" with "${hAr(this.newText)}")`;
        }
        static _writeStringSize(e) {
          return 4 + 2 * e.length;
        }
        static _writeString(e, n, i) {
          const r = n.length;
          Fse(e, r, i), i += 4;
          for (let s = 0; s < r; s++) $Xy(e, n.charCodeAt(s), i), i += 2;
          return i;
        }
        static _readString(e, n) {
          const i = Ose(e, n);
          return n += 4, fc1(e, n, i);
        }
        writeSize() {
          return 8 + eUe._writeStringSize(this.oldText) + eUe._writeStringSize(this.newText);
        }
        write(e, n) {
          return Fse(e, this.oldPosition, n), n += 4, Fse(e, this.newPosition, n), n += 4, n = eUe._writeString(e, this.oldText, n), n = eUe._writeString(e, this.newText, n), n;
        }
        static read(e, n, i) {
          const r = Ose(e, n);
          n += 4;
          const s = Ose(e, n);
          n += 4;
          const o = eUe._readString(e, n);
          n += eUe._writeStringSize(o);
          const a = eUe._readString(e, n);
          return n += eUe._writeStringSize(a), i.push(new eUe(r, o, s, a)), n;
        }
      }, mnh = class vft {
        constructor(e, n) {
          this._prevEdits = e, this._currEdits = n, this._result = [], this._resultLen = 0, this._prevLen = this._prevEdits.length, this._prevDeltaOffset = 0, this._currLen = this._currEdits.length, this._currDeltaOffset = 0;
        }
        compress() {
          let e = 0,
            n = 0,
            i = this._getPrev(e),
            r = this._getCurr(n);
          for (; e < this._prevLen || n < this._currLen;) {
            if (i === null) {
              this._acceptCurr(r), r = this._getCurr(++n);
              continue;
            }
            if (r === null) {
              this._acceptPrev(i), i = this._getPrev(++e);
              continue;
            }
            if (r.oldEnd <= i.newPosition) {
              this._acceptCurr(r), r = this._getCurr(++n);
              continue;
            }
            if (i.newEnd <= r.oldPosition) {
              this._acceptPrev(i), i = this._getPrev(++e);
              continue;
            }
            if (r.oldPosition < i.newPosition) {
              const [c, u] = vft._splitCurr(r, i.newPosition - r.oldPosition);
              this._acceptCurr(c), r = u;
              continue;
            }
            if (i.newPosition < r.oldPosition) {
              const [c, u] = vft._splitPrev(i, r.oldPosition - i.newPosition);
              this._acceptPrev(c), i = u;
              continue;
            }
            let a, l;
            if (r.oldEnd === i.newEnd) a = i, l = r, i = this._getPrev(++e), r = this._getCurr(++n);else if (r.oldEnd < i.newEnd) {
              const [c, u] = vft._splitPrev(i, r.oldLength);
              a = c, l = r, i = u, r = this._getCurr(++n);
            } else {
              const [c, u] = vft._splitCurr(r, i.newLength);
              a = i, l = c, i = this._getPrev(++e), r = u;
            }
            this._result[this._resultLen++] = new C6e(a.oldPosition, a.oldText, l.newPosition, l.newText), this._prevDeltaOffset += a.newLength - a.oldLength, this._currDeltaOffset += l.newLength - l.oldLength;
          }
          const s = vft._merge(this._result);
          return vft._removeNoOps(s);
        }
        _acceptCurr(e) {
          this._result[this._resultLen++] = vft._rebaseCurr(this._prevDeltaOffset, e), this._currDeltaOffset += e.newLength - e.oldLength;
        }
        _getCurr(e) {
          return e < this._currLen ? this._currEdits[e] : null;
        }
        _acceptPrev(e) {
          this._result[this._resultLen++] = vft._rebasePrev(this._currDeltaOffset, e), this._prevDeltaOffset += e.newLength - e.oldLength;
        }
        _getPrev(e) {
          return e < this._prevLen ? this._prevEdits[e] : null;
        }
        static _rebaseCurr(e, n) {
          return new C6e(n.oldPosition - e, n.oldText, n.newPosition, n.newText);
        }
        static _rebasePrev(e, n) {
          return new C6e(n.oldPosition, n.oldText, n.newPosition + e, n.newText);
        }
        static _splitPrev(e, n) {
          const i = e.newText.substr(0, n),
            r = e.newText.substr(n);
          return [new C6e(e.oldPosition, e.oldText, e.newPosition, i), new C6e(e.oldEnd, "", e.newPosition + n, r)];
        }
        static _splitCurr(e, n) {
          const i = e.oldText.substr(0, n),
            r = e.oldText.substr(n);
          return [new C6e(e.oldPosition, i, e.newPosition, e.newText), new C6e(e.oldPosition + n, r, e.newEnd, "")];
        }
        static _merge(e) {
          if (e.length === 0) return e;
          const n = [];
          let i = 0,
            r = e[0];
          for (let s = 1; s < e.length; s++) {
            const o = e[s];
            r.oldEnd === o.oldPosition ? r = new C6e(r.oldPosition, r.oldText + o.oldText, r.newPosition, r.newText + o.newText) : (n[i++] = r, r = o);
          }
          return n[i++] = r, n;
        }
        static _removeNoOps(e) {
          if (e.length === 0) return e;
          const n = [];
          let i = 0;
          for (let r = 0; r < e.length; r++) {
            const s = e[r];
            s.oldText !== s.newText && (n[i++] = s);
          }
          return n;
        }
      };
    }
  });
function C_n(t) {
  return t.toString();
}
function tXo(t) {
  return t.getEOL() === `
` ? 0 : 1;
}
function knt(t) {
  return t ? t instanceof oli || t instanceof ali : !1;
}