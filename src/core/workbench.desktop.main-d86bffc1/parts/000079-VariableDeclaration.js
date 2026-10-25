var dse,
  z9e,
  mft,
  izc,
  pyn = W({
    "editStack.js"() {
      "use strict";

      I(), ut(), ii(), vf(), Qt(), nzc(), Fo(), Ui(), ya(), dse = class aVe {
        constructor(t, n, i, r, s, o, a) {
          this.beforeVersionId = t, this.afterVersionId = n, this.beforeEOL = i, this.afterEOL = r, this.beforeCursorState = s, this.afterCursorState = o, this.changes = a;
        }
        static create(t, n) {
          const i = t.getAlternativeVersionId(),
            r = was(t);
          return new aVe(i, i, r, r, n, n, []);
        }
        append(t, n, i, r, s) {
          n.length > 0 && (this.changes = AWg(this.changes, n)), this.afterEOL = i, this.afterVersionId = r, this.afterCursorState = s;
        }
        static _writeSelectionsSize(t) {
          return 4 + 16 * (t ? t.length : 0);
        }
        static _writeSelections(t, n, i) {
          if (hY(t, n ? n.length : 0, i), i += 4, n) for (const r of n) hY(t, r.selectionStartLineNumber, i), i += 4, hY(t, r.selectionStartColumn, i), i += 4, hY(t, r.positionLineNumber, i), i += 4, hY(t, r.positionColumn, i), i += 4;
          return i;
        }
        static _readSelections(t, n, i) {
          const r = dY(t, n);
          n += 4;
          for (let s = 0; s < r; s++) {
            const o = dY(t, n);
            n += 4;
            const a = dY(t, n);
            n += 4;
            const c = dY(t, n);
            n += 4;
            const l = dY(t, n);
            n += 4, i.push(new Ja(o, a, c, l));
          }
          return n;
        }
        serialize() {
          let t = 10 + aVe._writeSelectionsSize(this.beforeCursorState) + aVe._writeSelectionsSize(this.afterCursorState) + 4;
          for (const r of this.changes) t += r.writeSize();
          const n = new Uint8Array(t);
          let i = 0;
          hY(n, this.beforeVersionId, i), i += 4, hY(n, this.afterVersionId, i), i += 4, Yts(n, this.beforeEOL, i), i += 1, Yts(n, this.afterEOL, i), i += 1, i = aVe._writeSelections(n, this.beforeCursorState, i), i = aVe._writeSelections(n, this.afterCursorState, i), hY(n, this.changes.length, i), i += 4;
          for (const r of this.changes) i = r.write(n, i);
          return n.buffer;
        }
        static deserialize(t) {
          const n = new Uint8Array(t);
          let i = 0;
          const r = dY(n, i);
          i += 4;
          const s = dY(n, i);
          i += 4;
          const o = Kts(n, i);
          i += 1;
          const a = Kts(n, i);
          i += 1;
          const c = [];
          i = aVe._readSelections(n, i, c);
          const l = [];
          i = aVe._readSelections(n, i, l);
          const u = dY(n, i);
          i += 4;
          const h = [];
          for (let p = 0; p < u; p++) i = YCe.read(n, i, h);
          return new aVe(r, s, o, a, c, l, h);
        }
      }, z9e = class {
        constructor(e, t, n, i) {
          this.label = e, this.code = t, this.model = n, this._data = dse.create(n, i);
        }
        get type() {
          return 0;
        }
        get resource() {
          return Ae.isUri(this.model) ? this.model : this.model.uri;
        }
        toString() {
          return (this._data instanceof dse ? this._data : dse.deserialize(this._data)).changes.map(t => t.toString()).join(", ");
        }
        matchesResource(e) {
          return (Ae.isUri(this.model) ? this.model : this.model.uri).toString() === e.toString();
        }
        setModel(e) {
          this.model = e;
        }
        canAppend(e) {
          return this.model === e && this._data instanceof dse;
        }
        append(e, t, n, i, r) {
          this._data instanceof dse && this._data.append(e, t, n, i, r);
        }
        close() {
          this._data instanceof dse && (this._data = this._data.serialize());
        }
        open() {
          this._data instanceof dse || (this._data = dse.deserialize(this._data));
        }
        undo() {
          if (Ae.isUri(this.model)) throw new Error("Invalid SingleModelEditStackElement");
          this._data instanceof dse && (this._data = this._data.serialize());
          const e = dse.deserialize(this._data);
          this.model._applyUndo(e.changes, e.beforeEOL, e.beforeVersionId, e.beforeCursorState);
        }
        redo() {
          if (Ae.isUri(this.model)) throw new Error("Invalid SingleModelEditStackElement");
          this._data instanceof dse && (this._data = this._data.serialize());
          const e = dse.deserialize(this._data);
          this.model._applyRedo(e.changes, e.afterEOL, e.afterVersionId, e.afterCursorState);
        }
        rebase(e, t, n, i, r, s, o, a) {
          this.open();
          const c = n - (t - e),
            l = this._data,
            u = l.changes.map(g => (i ? g.newPosition : g.oldPosition) >= t ? g.shift(c) : g);
          l.changes = u;
          const h = g => g.lineNumber > r ? new Yn(g.lineNumber + o, g.column) : g.lineNumber === r && g.column >= s ? new Yn(g.lineNumber + o, g.column + a) : g,
            p = g => Ja.fromPositions(h(g.getStartPosition()), h(g.getEndPosition()));
          l.afterCursorState = l.afterCursorState?.map(p) ?? null, l.beforeCursorState = l.beforeCursorState?.map(p) ?? null, this.close();
        }
        heapSize() {
          return this._data instanceof dse && (this._data = this._data.serialize()), this._data.byteLength + 168;
        }
      }, mft = class {
        constructor(e, t, n) {
          this.label = e, this.code = t, this.type = 1, this._isOpen = !0, this._editStackElementsArr = n.slice(0), this._editStackElementsMap = new Map();
          for (const i of this._editStackElementsArr) {
            const r = IBt(i.resource);
            this._editStackElementsMap.set(r, i);
          }
          this._delegate = null;
        }
        get resources() {
          return this._editStackElementsArr.map(e => e.resource);
        }
        setDelegate(e) {
          this._delegate = e;
        }
        prepareUndoRedo() {
          if (this._delegate) return this._delegate.prepareUndoRedo(this);
        }
        getMissingModels() {
          const e = [];
          for (const t of this._editStackElementsArr) Ae.isUri(t.model) && e.push(t.model);
          return e;
        }
        matchesResource(e) {
          const t = IBt(e);
          return this._editStackElementsMap.has(t);
        }
        setModel(e) {
          const t = IBt(Ae.isUri(e) ? e : e.uri);
          this._editStackElementsMap.has(t) && this._editStackElementsMap.get(t).setModel(e);
        }
        canAppend(e) {
          if (!this._isOpen) return !1;
          const t = IBt(e.uri);
          return this._editStackElementsMap.has(t) ? this._editStackElementsMap.get(t).canAppend(e) : !1;
        }
        append(e, t, n, i, r) {
          const s = IBt(e.uri);
          this._editStackElementsMap.get(s).append(e, t, n, i, r);
        }
        close() {
          this._isOpen = !1;
        }
        open() {}
        undo() {
          this._isOpen = !1;
          for (const e of this._editStackElementsArr) e.undo();
        }
        redo() {
          for (const e of this._editStackElementsArr) e.redo();
        }
        heapSize(e) {
          const t = IBt(e);
          return this._editStackElementsMap.has(t) ? this._editStackElementsMap.get(t).heapSize() : 0;
        }
        split() {
          return this._editStackElementsArr;
        }
        toString() {
          const e = [];
          for (const t of this._editStackElementsArr) e.push(`${_o(t.resource)}: ${t}`);
          return `{${e.join(", ")}}`;
        }
      }, izc = class VKm {
        constructor(t, n) {
          this._model = t, this._undoRedoService = n;
        }
        pushStackElement() {
          const t = this._undoRedoService.getLastElement(this._model.uri);
          q9e(t) && t.close();
        }
        popStackElement() {
          const t = this._undoRedoService.getLastElement(this._model.uri);
          q9e(t) && t.open();
        }
        clear() {
          this._undoRedoService.removeElements(this._model.uri);
        }
        _getOrCreateEditStackElement(t, n, i) {
          const r = this._undoRedoService.getLastElement(this._model.uri);
          if (q9e(r) && r.canAppend(this._model) && i !== !0) return r;
          const s = new z9e(k(884, null), "undoredo.textBufferEdit", this._model, t);
          return this._undoRedoService.pushElement(s, n), s;
        }
        pushEOL(t) {
          const n = this._getOrCreateEditStackElement(null, void 0);
          this._model.setEOL(t), n.append(this._model, [], was(this._model), this._model.getAlternativeVersionId(), null);
        }
        pushEditOperation(t, n, i, r, s) {
          const o = this._getOrCreateEditStackElement(t, r, s),
            a = this._model.applyEdits(n, !0),
            c = VKm._computeCursorState(i, a),
            l = a.map((u, h) => ({
              index: h,
              textChange: u.textChange
            }));
          return l.sort((u, h) => u.textChange.oldPosition === h.textChange.oldPosition ? u.index - h.index : u.textChange.oldPosition - h.textChange.oldPosition), o.append(this._model, l.map(u => u.textChange), was(this._model), this._model.getAlternativeVersionId(), c), c;
        }
        static _computeCursorState(t, n) {
          try {
            return t ? t(n) : null;
          } catch (i) {
            return Vr(i), null;
          }
        }
      };
    }
  }),
  Cas,
  rzc = W({
    "textModelPart.js"() {
      "use strict";

      I(), we(), Cas = class extends Ee {
        constructor() {
          super(...arguments), this._isDisposed = !1;
        }
        dispose() {
          super.dispose(), this._isDisposed = !0;
        }
        assertNotDisposed() {
          if (this._isDisposed) throw new Error("TextModelPart is disposed!");
        }
      };
    }
  });
function Uwi(e, t) {
  let n = 0,
    i = 0;
  const r = e.length;
  for (; i < r;) {
    const s = e.charCodeAt(i);
    if (s === Cn.Space) n++;else if (s === Cn.Tab) n = n - n % t + t;else break;
    i++;
  }
  return i === r ? -1 : n;
}
var Tas = W({
    "utils.js"() {
      "use strict";

      I(), jy();
    }
  }),
  gft,
  $Ye,
  xBt,
  Eas = W({
    "textModelGuides.js"() {
      "use strict";

      I(), gft = (e => (e[e.Disabled = 0] = "Disabled", e[e.EnabledForActive = 1] = "EnabledForActive", e[e.Enabled = 2] = "Enabled", e))(gft || {}), $Ye = class {
        constructor(e, t, n, i, r, s) {
          if (this.visibleColumn = e, this.column = t, this.className = n, this.horizontalLine = i, this.forWrappedLinesAfterColumn = r, this.forWrappedLinesBeforeOrAtColumn = s, e !== -1 == (t !== -1)) throw new Error();
        }
      }, xBt = class {
        constructor(e, t) {
          this.top = e, this.endColumn = t;
        }
      };
    }
  }),
  szc,
  Ias,
  ozc = W({
    "guidesTextModelPart.js"() {
      "use strict";

      I(), HT(), Ls(), tse(), rr(), rzc(), Tas(), Eas(), ii(), szc = class extends Cas {
        constructor(e, t) {
          super(), this.textModel = e, this.languageConfigurationService = t;
        }
        getLanguageConfiguration(e) {
          return this.languageConfigurationService.getLanguageConfiguration(e);
        }
        _computeIndentLevel(e) {
          return Uwi(this.textModel.getLineContent(e + 1), this.textModel.getOptions().tabSize);
        }
        getActiveIndentGuide(e, t, n) {
          this.assertNotDisposed();
          const i = this.textModel.getLineCount();
          if (e < 1 || e > i) throw new ld("Illegal value for lineNumber");
          const r = this.getLanguageConfiguration(this.textModel.getLanguageId()).foldingRules,
            s = !!(r && r.offSide);
          let o = -2,
            a = -1,
            c = -2,
            l = -1;
          const u = M => {
            if (o !== -1 && (o === -2 || o > M - 1)) {
              o = -1, a = -1;
              for (let D = M - 2; D >= 0; D--) {
                const L = this._computeIndentLevel(D);
                if (L >= 0) {
                  o = D, a = L;
                  break;
                }
              }
            }
            if (c === -2) {
              c = -1, l = -1;
              for (let D = M; D < i; D++) {
                const L = this._computeIndentLevel(D);
                if (L >= 0) {
                  c = D, l = L;
                  break;
                }
              }
            }
          };
          let h = -2,
            p = -1,
            g = -2,
            f = -1;
          const v = M => {
            if (h === -2) {
              h = -1, p = -1;
              for (let D = M - 2; D >= 0; D--) {
                const L = this._computeIndentLevel(D);
                if (L >= 0) {
                  h = D, p = L;
                  break;
                }
              }
            }
            if (g !== -1 && (g === -2 || g < M - 1)) {
              g = -1, f = -1;
              for (let D = M; D < i; D++) {
                const L = this._computeIndentLevel(D);
                if (L >= 0) {
                  g = D, f = L;
                  break;
                }
              }
            }
          };
          let b = 0,
            y = !0,
            w = 0,
            E = !0,
            x = 0,
            A = 0;
          for (let M = 0; y || E; M++) {
            const D = e - M,
              L = e + M;
            M > 1 && (D < 1 || D < t) && (y = !1), M > 1 && (L > i || L > n) && (E = !1), M > 5e4 && (y = !1, E = !1);
            let O = -1;
            if (y && D >= 1) {
              const H = this._computeIndentLevel(D - 1);
              H >= 0 ? (c = D - 1, l = H, O = Math.ceil(H / this.textModel.getOptions().indentSize)) : (u(D), O = this._getIndentLevelForWhitespaceLine(s, a, l));
            }
            let F = -1;
            if (E && L <= i) {
              const H = this._computeIndentLevel(L - 1);
              H >= 0 ? (h = L - 1, p = H, F = Math.ceil(H / this.textModel.getOptions().indentSize)) : (v(L), F = this._getIndentLevelForWhitespaceLine(s, p, f));
            }
            if (M === 0) {
              A = O;
              continue;
            }
            if (M === 1) {
              if (L <= i && F >= 0 && A + 1 === F) {
                y = !1, b = L, w = L, x = F;
                continue;
              }
              if (D >= 1 && O >= 0 && O - 1 === A) {
                E = !1, b = D, w = D, x = O;
                continue;
              }
              if (b = e, w = e, x = A, x === 0) return {
                startLineNumber: b,
                endLineNumber: w,
                indent: x
              };
            }
            y && (O >= x ? b = D : y = !1), E && (F >= x ? w = L : E = !1);
          }
          return {
            startLineNumber: b,
            endLineNumber: w,
            indent: x
          };
        }
        getLinesBracketGuides(e, t, n, i) {
          const r = [];
          for (let u = e; u <= t; u++) r.push([]);
          const s = !0,
            o = this.textModel.bracketPairs.getBracketPairsInRangeWithMinIndentation(new _t(e, 1, t, this.textModel.getLineMaxColumn(t))).toArray();
          let a;
          if (n && o.length > 0) {
            const u = (e <= n.lineNumber && n.lineNumber <= t ? o : this.textModel.bracketPairs.getBracketPairsInRange(_t.fromPositions(n)).toArray()).filter(h => _t.strictContainsPosition(h.range, n));
            a = Ure(u, h => s || h.range.startLineNumber !== h.range.endLineNumber)?.range;
          }
          const c = this.textModel.getOptions().bracketPairColorizationOptions.independentColorPoolPerBracketType,
            l = new Ias();
          for (const u of o) {
            if (!u.closingBracketRange) continue;
            const h = a && u.range.equalsRange(a);
            if (!h && !i.includeInactive) continue;
            const p = l.getInlineClassName(u.nestingLevel, u.nestingLevelOfEqualBracketType, c) + (i.highlightActive && h ? " " + l.activeClassName : ""),
              g = u.openingBracketRange.getStartPosition(),
              f = u.closingBracketRange.getStartPosition(),
              v = i.horizontalGuides === gft.Enabled || i.horizontalGuides === gft.EnabledForActive && h;
            if (u.range.startLineNumber === u.range.endLineNumber) {
              s && v && r[u.range.startLineNumber - e].push(new $Ye(-1, u.openingBracketRange.getEndPosition().column, p, new xBt(!1, f.column), -1, -1));
              continue;
            }
            const b = this.getVisibleColumnFromPosition(f),
              y = this.getVisibleColumnFromPosition(u.openingBracketRange.getStartPosition()),
              w = Math.min(y, b, u.minVisibleColumnIndentation + 1);
            let E = !1;
            c$(this.textModel.getLineContent(u.closingBracketRange.startLineNumber)) < u.closingBracketRange.startColumn - 1 && (E = !0);
            const M = Math.max(g.lineNumber, e),
              D = Math.min(f.lineNumber, t),
              L = E ? 1 : 0;
            for (let O = M; O < D + L; O++) r[O - e].push(new $Ye(w, -1, p, null, O === g.lineNumber ? g.column : -1, O === f.lineNumber ? f.column : -1));
            v && (g.lineNumber >= e && y > w && r[g.lineNumber - e].push(new $Ye(w, -1, p, new xBt(!1, g.column), -1, -1)), f.lineNumber <= t && b > w && r[f.lineNumber - e].push(new $Ye(w, -1, p, new xBt(!E, f.column), -1, -1)));
          }
          for (const u of r) u.sort((h, p) => h.visibleColumn - p.visibleColumn);
          return r;
        }
        getVisibleColumnFromPosition(e) {
          return kM.visibleColumnFromColumn(this.textModel.getLineContent(e.lineNumber), e.column, this.textModel.getOptions().tabSize) + 1;
        }
        getLinesIndentGuides(e, t) {
          this.assertNotDisposed();
          const n = this.textModel.getLineCount();
          if (e < 1 || e > n) throw new Error("Illegal value for startLineNumber");
          if (t < 1 || t > n) throw new Error("Illegal value for endLineNumber");
          const i = this.textModel.getOptions(),
            r = this.getLanguageConfiguration(this.textModel.getLanguageId()).foldingRules,
            s = !!(r && r.offSide),
            o = new Array(t - e + 1);
          let a = -2,
            c = -1,
            l = -2,
            u = -1;
          for (let h = e; h <= t; h++) {
            const p = h - e,
              g = this._computeIndentLevel(h - 1);
            if (g >= 0) {
              a = h - 1, c = g, o[p] = Math.ceil(g / i.indentSize);
              continue;
            }
            if (a === -2) {
              a = -1, c = -1;
              for (let f = h - 2; f >= 0; f--) {
                const v = this._computeIndentLevel(f);
                if (v >= 0) {
                  a = f, c = v;
                  break;
                }
              }
            }
            if (l !== -1 && (l === -2 || l < h - 1)) {
              l = -1, u = -1;
              for (let f = h; f < n; f++) {
                const v = this._computeIndentLevel(f);
                if (v >= 0) {
                  l = f, u = v;
                  break;
                }
              }
            }
            o[p] = this._getIndentLevelForWhitespaceLine(s, c, u);
          }
          return o;
        }
        _getIndentLevelForWhitespaceLine(e, t, n) {
          const i = this.textModel.getOptions();
          return t === -1 || n === -1 ? 0 : t < n ? 1 + Math.floor(t / i.indentSize) : t === n || e ? Math.ceil(n / i.indentSize) : 1 + Math.floor(n / i.indentSize);
        }
      }, Ias = class {
        constructor() {
          this.activeClassName = "indent-active";
        }
        getInlineClassName(e, t, n) {
          return this.getInlineClassNameOfLevel(n ? t : e);
        }
        getInlineClassNameOfLevel(e) {
          return `bracket-indent-guide lvl-${e % 30}`;
        }
      };
    }
  });
function RWg(e, t, n, i, r) {
  r.spacesDiff = 0, r.looksLikeAlignment = !1;
  let s;
  for (s = 0; s < t && s < i; s++) {
    const p = e.charCodeAt(s),
      g = n.charCodeAt(s);
    if (p !== g) break;
  }
  let o = 0,
    a = 0;
  for (let p = s; p < t; p++) e.charCodeAt(p) === Cn.Space ? o++ : a++;
  let c = 0,
    l = 0;
  for (let p = s; p < i; p++) n.charCodeAt(p) === Cn.Space ? c++ : l++;
  if (o > 0 && a > 0 || c > 0 && l > 0) return;
  const u = Math.abs(a - l),
    h = Math.abs(o - c);
  if (u === 0) {
    r.spacesDiff = h, h > 0 && 0 <= c - 1 && c - 1 < e.length && c < n.length && n.charCodeAt(c) !== Cn.Space && e.charCodeAt(c - 1) === Cn.Space && e.charCodeAt(e.length - 1) === Cn.Comma && (r.looksLikeAlignment = !0);
    return;
  }
  if (h % u === 0) {
    r.spacesDiff = h / u;
    return;
  }
}
function azc(e, t, n) {
  const i = Math.min(e.getLineCount(), 1e4);
  let r = 0,
    s = 0,
    o = "",
    a = 0;
  const c = [2, 4, 6, 8, 3, 5, 7],
    l = 8,
    u = [0, 0, 0, 0, 0, 0, 0, 0, 0],
    h = new czc();
  for (let f = 1; f <= i; f++) {
    const v = e.getLineLength(f),
      b = e.getLineContent(f),
      y = v <= 65536;
    let w = !1,
      E = 0,
      x = 0,
      A = 0;
    for (let D = 0, L = v; D < L; D++) {
      const O = y ? b.charCodeAt(D) : e.getLineCharCode(f, D);
      if (O === Cn.Tab) A++;else if (O === Cn.Space) x++;else {
        w = !0, E = D;
        break;
      }
    }
    if (!w || (A > 0 ? r++ : x > 1 && s++, RWg(o, a, b, E, h), h.looksLikeAlignment && !(n && t === h.spacesDiff))) continue;
    const M = h.spacesDiff;
    M <= l && u[M]++, o = b, a = E;
  }
  let p = n;
  r !== s && (p = r < s);
  let g = t;
  if (p) {
    let f = p ? 0 : .1 * i;
    c.forEach(v => {
      const b = u[v];
      b > f && (f = b, g = v);
    }), g === 4 && u[4] > 0 && u[2] > 0 && u[2] >= u[4] / 2 && (g = 2);
  }
  return {
    insertSpaces: p,
    tabSize: g
  };
}
var czc,
  MWg = W({
    "indentationGuesser.js"() {
      "use strict";

      I(), jy(), czc = class {
        constructor() {
          this.spacesDiff = 0, this.looksLikeAlignment = !1;
        }
      };
    }
  });
function RY(e) {
  return (e.metadata & 1) >>> 0;
}
function DE(e, t) {
  e.metadata = e.metadata & 254 | t << 0;
}
function DU(e) {
  return (e.metadata & 2) >>> 1 === 1;
}
function YT(e, t) {
  e.metadata = e.metadata & 253 | (t ? 1 : 0) << 1;
}
function lzc(e) {
  return (e.metadata & 4) >>> 2 === 1;
}
function uzc(e, t) {
  e.metadata = e.metadata & 251 | (t ? 1 : 0) << 2;
}
function dzc(e) {
  return (e.metadata & 64) >>> 6 === 1;
}
function hzc(e, t) {
  e.metadata = e.metadata & 191 | (t ? 1 : 0) << 6;
}
function DWg(e) {
  return (e.metadata & 24) >>> 3;
}
function pzc(e, t) {
  e.metadata = e.metadata & 231 | t << 3;
}
function PWg(e) {
  return (e.metadata & 32) >>> 5 === 1;
}
function mzc(e, t) {
  e.metadata = e.metadata & 223 | (t ? 1 : 0) << 5;
}
function LWg(e) {
  let t = e.root,
    n = 0;
  for (; t !== Ev;) {
    if (t.left !== Ev && !DU(t.left)) {
      t = t.left;
      continue;
    }
    if (t.right !== Ev && !DU(t.right)) {
      n += t.delta, t = t.right;
      continue;
    }
    t.start = n + t.start, t.end = n + t.end, t.delta = 0, HYe(t), YT(t, !0), YT(t.left, !1), YT(t.right, !1), t === t.parent.right && (n -= t.parent.delta), t = t.parent;
  }
  YT(e.root, !1);
}
function ABt(e, t, n, i) {
  return e < n ? !0 : e > n || i === 1 ? !1 : i === 2 ? !0 : t;
}
function NWg(e, t, n, i, r) {
  const s = DWg(e),
    o = s === 0 || s === 2,
    a = s === 1 || s === 2,
    c = n - t,
    l = i,
    u = Math.min(c, l),
    h = e.start;
  let p = !1;
  const g = e.end;
  let f = !1;
  t <= h && g <= n && PWg(e) && (e.start = t, p = !0, e.end = t, f = !0);
  {
    const b = r ? 1 : c > 0 ? 2 : 0;
    !p && ABt(h, o, t, b) && (p = !0), !f && ABt(g, a, t, b) && (f = !0);
  }
  if (u > 0 && !r) {
    const b = c > l ? 2 : 0;
    !p && ABt(h, o, t + u, b) && (p = !0), !f && ABt(g, a, t + u, b) && (f = !0);
  }
  {
    const b = r ? 1 : 0;
    !p && ABt(h, o, n, b) && (e.start = t + l, p = !0), !f && ABt(g, a, n, b) && (e.end = t + l, f = !0);
  }
  const v = l - c;
  p || (e.start = Math.max(0, h + v)), f || (e.end = Math.max(0, g + v)), e.start > e.end && (e.end = e.start);
}
function OWg(e, t, n) {
  let i = e.root,
    r = 0,
    s = 0,
    o = 0,
    a = 0;
  const c = [];
  let l = 0;
  for (; i !== Ev;) {
    if (DU(i)) {
      YT(i.left, !1), YT(i.right, !1), i === i.parent.right && (r -= i.parent.delta), i = i.parent;
      continue;
    }
    if (!DU(i.left)) {
      if (s = r + i.maxEnd, s < t) {
        YT(i, !0);
        continue;
      }
      if (i.left !== Ev) {
        i = i.left;
        continue;
      }
    }
    if (o = r + i.start, o > n) {
      YT(i, !0);
      continue;
    }
    if (a = r + i.end, a >= t && (i.setCachedOffsets(o, a, 0), c[l++] = i), YT(i, !0), i.right !== Ev && !DU(i.right)) {
      r += i.delta, i = i.right;
      continue;
    }
  }
  return YT(e.root, !1), c;
}
function FWg(e, t, n, i) {
  let r = e.root,
    s = 0,
    o = 0,
    a = 0;
  const c = i - (n - t);
  for (; r !== Ev;) {
    if (DU(r)) {
      YT(r.left, !1), YT(r.right, !1), r === r.parent.right && (s -= r.parent.delta), HYe(r), r = r.parent;
      continue;
    }
    if (!DU(r.left)) {
      if (o = s + r.maxEnd, o < t) {
        YT(r, !0);
        continue;
      }
      if (r.left !== Ev) {
        r = r.left;
        continue;
      }
    }
    if (a = s + r.start, a > n) {
      r.start += c, r.end += c, r.delta += c, (r.delta < -1073741824 || r.delta > 1073741824) && (e.requestNormalizeDelta = !0), YT(r, !0);
      continue;
    }
    if (YT(r, !0), r.right !== Ev && !DU(r.right)) {
      s += r.delta, r = r.right;
      continue;
    }
  }
  YT(e.root, !1);
}
function BWg(e, t) {
  let n = e.root;
  const i = [];
  let r = 0;
  for (; n !== Ev;) {
    if (DU(n)) {
      YT(n.left, !1), YT(n.right, !1), n = n.parent;
      continue;
    }
    if (n.left !== Ev && !DU(n.left)) {
      n = n.left;
      continue;
    }
    if (n.ownerId === t && (i[r++] = n), YT(n, !0), n.right !== Ev && !DU(n.right)) {
      n = n.right;
      continue;
    }
  }
  return YT(e.root, !1), i;
}
function UWg(e) {
  let t = e.root;
  const n = [];
  let i = 0;
  for (; t !== Ev;) {
    if (DU(t)) {
      YT(t.left, !1), YT(t.right, !1), t = t.parent;
      continue;
    }
    if (t.left !== Ev && !DU(t.left)) {
      t = t.left;
      continue;
    }
    if (t.right !== Ev && !DU(t.right)) {
      t = t.right;
      continue;
    }
    n[i++] = t, YT(t, !0);
  }
  return YT(e.root, !1), n;
}
function gzc(e, t, n, i, r) {
  let s = e.root,
    o = 0,
    a = 0,
    c = 0;
  const l = [];
  let u = 0;
  for (; s !== Ev;) {
    if (DU(s)) {
      YT(s.left, !1), YT(s.right, !1), s === s.parent.right && (o -= s.parent.delta), s = s.parent;
      continue;
    }
    if (s.left !== Ev && !DU(s.left)) {
      s = s.left;
      continue;
    }
    a = o + s.start, c = o + s.end, s.setCachedOffsets(a, c, i);
    let h = !0;
    if (t && s.ownerId && s.ownerId !== t && (h = !1), n && lzc(s) && (h = !1), r && !dzc(s) && (h = !1), h && (l[u++] = s), YT(s, !0), s.right !== Ev && !DU(s.right)) {
      o += s.delta, s = s.right;
      continue;
    }
  }
  return YT(e.root, !1), l;
}
function $Wg(e, t, n, i, r, s, o) {
  let a = e.root,
    c = 0,
    l = 0,
    u = 0,
    h = 0;
  const p = [];
  let g = 0;
  for (; a !== Ev;) {
    if (DU(a)) {
      YT(a.left, !1), YT(a.right, !1), a === a.parent.right && (c -= a.parent.delta), a = a.parent;
      continue;
    }
    if (!DU(a.left)) {
      if (l = c + a.maxEnd, l < t) {
        YT(a, !0);
        continue;
      }
      if (a.left !== Ev) {
        a = a.left;
        continue;
      }
    }
    if (u = c + a.start, u > n) {
      YT(a, !0);
      continue;
    }
    if (h = c + a.end, h >= t) {
      a.setCachedOffsets(u, h, s);
      let f = !0;
      i && a.ownerId && a.ownerId !== i && (f = !1), r && lzc(a) && (f = !1), o && !dzc(a) && (f = !1), f && (p[g++] = a);
    }
    if (YT(a, !0), a.right !== Ev && !DU(a.right)) {
      c += a.delta, a = a.right;
      continue;
    }
  }
  return YT(e.root, !1), p;
}
function fzc(e, t) {
  if (e.root === Ev) return t.parent = Ev, t.left = Ev, t.right = Ev, DE(t, 0), e.root = t, e.root;
  HWg(e, t), WYe(t.parent);
  let n = t;
  for (; n !== e.root && RY(n.parent) === 1;) if (n.parent === n.parent.parent.left) {
    const i = n.parent.parent.right;
    RY(i) === 1 ? (DE(n.parent, 0), DE(i, 0), DE(n.parent.parent, 1), n = n.parent.parent) : (n === n.parent.right && (n = n.parent, myn(e, n)), DE(n.parent, 0), DE(n.parent.parent, 1), gyn(e, n.parent.parent));
  } else {
    const i = n.parent.parent.left;
    RY(i) === 1 ? (DE(n.parent, 0), DE(i, 0), DE(n.parent.parent, 1), n = n.parent.parent) : (n === n.parent.left && (n = n.parent, gyn(e, n)), DE(n.parent, 0), DE(n.parent.parent, 1), myn(e, n.parent.parent));
  }
  return DE(e.root, 0), t;
}
function HWg(e, t) {
  let n = 0,
    i = e.root;
  const r = t.start,
    s = t.end;
  for (;;) if (GWg(r, s, i.start + n, i.end + n) < 0) {
    if (i.left === Ev) {
      t.start -= n, t.end -= n, t.maxEnd -= n, i.left = t;
      break;
    } else i = i.left;
  } else if (i.right === Ev) {
    t.start -= n + i.delta, t.end -= n + i.delta, t.maxEnd -= n + i.delta, i.right = t;
    break;
  } else n += i.delta, i = i.right;
  t.parent = i, t.left = Ev, t.right = Ev, DE(t, 1);
}
function vzc(e, t) {
  let n, i;
  if (t.left === Ev ? (n = t.right, i = t, n.delta += t.delta, (n.delta < -1073741824 || n.delta > 1073741824) && (e.requestNormalizeDelta = !0), n.start += t.delta, n.end += t.delta) : t.right === Ev ? (n = t.left, i = t) : (i = WWg(t.right), n = i.right, n.start += i.delta, n.end += i.delta, n.delta += i.delta, (n.delta < -1073741824 || n.delta > 1073741824) && (e.requestNormalizeDelta = !0), i.start += t.delta, i.end += t.delta, i.delta = t.delta, (i.delta < -1073741824 || i.delta > 1073741824) && (e.requestNormalizeDelta = !0)), i === e.root) {
    e.root = n, DE(n, 0), t.detach(), xas(), HYe(n), e.root.parent = Ev;
    return;
  }
  const r = RY(i) === 1;
  if (i === i.parent.left ? i.parent.left = n : i.parent.right = n, i === t ? n.parent = i.parent : (i.parent === t ? n.parent = i : n.parent = i.parent, i.left = t.left, i.right = t.right, i.parent = t.parent, DE(i, RY(t)), t === e.root ? e.root = i : t === t.parent.left ? t.parent.left = i : t.parent.right = i, i.left !== Ev && (i.left.parent = i), i.right !== Ev && (i.right.parent = i)), t.detach(), r) {
    WYe(n.parent), i !== t && (WYe(i), WYe(i.parent)), xas();
    return;
  }
  WYe(n), WYe(n.parent), i !== t && (WYe(i), WYe(i.parent));
  let s;
  for (; n !== e.root && RY(n) === 0;) n === n.parent.left ? (s = n.parent.right, RY(s) === 1 && (DE(s, 0), DE(n.parent, 1), myn(e, n.parent), s = n.parent.right), RY(s.left) === 0 && RY(s.right) === 0 ? (DE(s, 1), n = n.parent) : (RY(s.right) === 0 && (DE(s.left, 0), DE(s, 1), gyn(e, s), s = n.parent.right), DE(s, RY(n.parent)), DE(n.parent, 0), DE(s.right, 0), myn(e, n.parent), n = e.root)) : (s = n.parent.left, RY(s) === 1 && (DE(s, 0), DE(n.parent, 1), gyn(e, n.parent), s = n.parent.left), RY(s.left) === 0 && RY(s.right) === 0 ? (DE(s, 1), n = n.parent) : (RY(s.left) === 0 && (DE(s.right, 0), DE(s, 1), myn(e, s), s = n.parent.left), DE(s, RY(n.parent)), DE(n.parent, 0), DE(s.left, 0), gyn(e, n.parent), n = e.root));
  DE(n, 0), xas();
}
function WWg(e) {
  for (; e.left !== Ev;) e = e.left;
  return e;
}
function xas() {
  Ev.parent = Ev, Ev.delta = 0, Ev.start = 0, Ev.end = 0;
}
function myn(e, t) {
  const n = t.right;
  n.delta += t.delta, (n.delta < -1073741824 || n.delta > 1073741824) && (e.requestNormalizeDelta = !0), n.start += t.delta, n.end += t.delta, t.right = n.left, n.left !== Ev && (n.left.parent = t), n.parent = t.parent, t.parent === Ev ? e.root = n : t === t.parent.left ? t.parent.left = n : t.parent.right = n, n.left = t, t.parent = n, HYe(t), HYe(n);
}
function gyn(e, t) {
  const n = t.left;
  t.delta -= n.delta, (t.delta < -1073741824 || t.delta > 1073741824) && (e.requestNormalizeDelta = !0), t.start -= n.delta, t.end -= n.delta, t.left = n.right, n.right !== Ev && (n.right.parent = t), n.parent = t.parent, t.parent === Ev ? e.root = n : t === t.parent.right ? t.parent.right = n : t.parent.left = n, n.right = t, t.parent = n, HYe(t), HYe(n);
}
function _zc(e) {
  let t = e.end;
  if (e.left !== Ev) {
    const n = e.left.maxEnd;
    n > t && (t = n);
  }
  if (e.right !== Ev) {
    const n = e.right.maxEnd + e.delta;
    n > t && (t = n);
  }
  return t;
}
function HYe(e) {
  e.maxEnd = _zc(e);
}
function WYe(e) {
  for (; e !== Ev;) {
    const t = _zc(e);
    if (e.maxEnd === t) return;
    e.maxEnd = t, e = e.parent;
  }
}
function GWg(e, t, n, i) {
  return e === n ? t - i : e - n;
}
var $wi,
  Ev,
  fyn,
  bzc = W({
    "intervalTree.js"() {
      "use strict";

      I(), $wi = class {
        constructor(e, t, n) {
          this.metadata = 0, this.parent = this, this.left = this, this.right = this, DE(this, 1), this.start = t, this.end = n, this.delta = 0, this.maxEnd = n, this.id = e, this.ownerId = 0, this.options = null, uzc(this, !1), hzc(this, !1), pzc(this, 1), mzc(this, !1), this.cachedVersionId = 0, this.cachedAbsoluteStart = t, this.cachedAbsoluteEnd = n, this.range = null, YT(this, !1);
        }
        reset(e, t, n, i) {
          this.start = t, this.end = n, this.maxEnd = n, this.cachedVersionId = e, this.cachedAbsoluteStart = t, this.cachedAbsoluteEnd = n, this.range = i;
        }
        setOptions(e) {
          this.options = e;
          const t = this.options.className;
          uzc(this, t === "squiggly-error" || t === "squiggly-warning" || t === "squiggly-info"), hzc(this, this.options.glyphMarginClassName !== null), pzc(this, this.options.stickiness), mzc(this, this.options.collapseOnReplaceEdit);
        }
        setCachedOffsets(e, t, n) {
          this.cachedVersionId !== n && (this.range = null), this.cachedVersionId = n, this.cachedAbsoluteStart = e, this.cachedAbsoluteEnd = t;
        }
        detach() {
          this.parent = null, this.left = null, this.right = null;
        }
      }, Ev = new $wi(null, 0, 0), Ev.parent = Ev, Ev.left = Ev, Ev.right = Ev, DE(Ev, 0), fyn = class {
        constructor() {
          this.root = Ev, this.requestNormalizeDelta = !1;
        }
        intervalSearch(e, t, n, i, r, s) {
          return this.root === Ev ? [] : $Wg(this, e, t, n, i, r, s);
        }
        search(e, t, n, i) {
          return this.root === Ev ? [] : gzc(this, e, t, n, i);
        }
        collectNodesFromOwner(e) {
          return BWg(this, e);
        }
        collectNodesPostOrder() {
          return UWg(this);
        }
        insert(e) {
          fzc(this, e), this._normalizeDeltaIfNecessary();
        }
        delete(e) {
          vzc(this, e), this._normalizeDeltaIfNecessary();
        }
        resolveNode(e, t) {
          const n = e;
          let i = 0;
          for (; e !== this.root;) e === e.parent.right && (i += e.parent.delta), e = e.parent;
          const r = n.start + i,
            s = n.end + i;
          n.setCachedOffsets(r, s, t);
        }
        acceptReplace(e, t, n, i) {
          const r = OWg(this, e, e + t);
          for (let s = 0, o = r.length; s < o; s++) {
            const a = r[s];
            vzc(this, a);
          }
          this._normalizeDeltaIfNecessary(), FWg(this, e, e + t, n), this._normalizeDeltaIfNecessary();
          for (let s = 0, o = r.length; s < o; s++) {
            const a = r[s];
            a.start = a.cachedAbsoluteStart, a.end = a.cachedAbsoluteEnd, NWg(a, e, e + t, n, i), a.maxEnd = a.end, fzc(this, a);
          }
          this._normalizeDeltaIfNecessary();
        }
        getAllInOrder() {
          return gzc(this, 0, !1, 0, !1);
        }
        _normalizeDeltaIfNecessary() {
          this.requestNormalizeDelta && (this.requestNormalizeDelta = !1, LWg(this));
        }
      };
    }
  });
function Aas(e) {
  for (; e.left !== yg;) e = e.left;
  return e;
}
function yzc(e) {
  for (; e.right !== yg;) e = e.right;
  return e;
}
function Ras(e) {
  return e === yg ? 0 : e.size_left + e.piece.length + Ras(e.right);
}
function Mas(e) {
  return e === yg ? 0 : e.lf_left + e.piece.lineFeedCnt + Mas(e.right);
}
function Das() {
  yg.parent = yg;
}
function vyn(e, t) {
  const n = t.right;
  n.size_left += t.size_left + (t.piece ? t.piece.length : 0), n.lf_left += t.lf_left + (t.piece ? t.piece.lineFeedCnt : 0), t.right = n.left, n.left !== yg && (n.left.parent = t), n.parent = t.parent, t.parent === yg ? e.root = n : t.parent.left === t ? t.parent.left = n : t.parent.right = n, n.left = t, t.parent = n;
}