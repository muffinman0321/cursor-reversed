var Fve,
  oli,
  ali,
  gnh,
  pAr = L({
    "editStack.js"() {
      "use strict";

      E(), Lt(), bi(), wy(), Sn(), fnh(), za(), Rr(), qc(), Fve = class _ft {
        constructor(e, n, i, r, s, o, a) {
          this.beforeVersionId = e, this.afterVersionId = n, this.beforeEOL = i, this.afterEOL = r, this.beforeCursorState = s, this.afterCursorState = o, this.changes = a;
        }
        static create(e, n) {
          const i = e.getAlternativeVersionId(),
            r = tXo(e);
          return new _ft(i, i, r, r, n, n, []);
        }
        append(e, n, i, r, s) {
          n.length > 0 && (this.changes = zd1(this.changes, n)), this.afterEOL = i, this.afterVersionId = r, this.afterCursorState = s;
        }
        static _writeSelectionsSize(e) {
          return 4 + 16 * (e ? e.length : 0);
        }
        static _writeSelections(e, n, i) {
          if (Fse(e, n ? n.length : 0, i), i += 4, n) for (const r of n) Fse(e, r.selectionStartLineNumber, i), i += 4, Fse(e, r.selectionStartColumn, i), i += 4, Fse(e, r.positionLineNumber, i), i += 4, Fse(e, r.positionColumn, i), i += 4;
          return i;
        }
        static _readSelections(e, n, i) {
          const r = Ose(e, n);
          n += 4;
          for (let s = 0; s < r; s++) {
            const o = Ose(e, n);
            n += 4;
            const a = Ose(e, n);
            n += 4;
            const l = Ose(e, n);
            n += 4;
            const c = Ose(e, n);
            n += 4, i.push(new _u(o, a, l, c));
          }
          return n;
        }
        serialize() {
          let e = 10 + _ft._writeSelectionsSize(this.beforeCursorState) + _ft._writeSelectionsSize(this.afterCursorState) + 4;
          for (const r of this.changes) e += r.writeSize();
          const n = new Uint8Array(e);
          let i = 0;
          Fse(n, this.beforeVersionId, i), i += 4, Fse(n, this.afterVersionId, i), i += 4, UMo(n, this.beforeEOL, i), i += 1, UMo(n, this.afterEOL, i), i += 1, i = _ft._writeSelections(n, this.beforeCursorState, i), i = _ft._writeSelections(n, this.afterCursorState, i), Fse(n, this.changes.length, i), i += 4;
          for (const r of this.changes) i = r.write(n, i);
          return n.buffer;
        }
        static deserialize(e) {
          const n = new Uint8Array(e);
          let i = 0;
          const r = Ose(n, i);
          i += 4;
          const s = Ose(n, i);
          i += 4;
          const o = BMo(n, i);
          i += 1;
          const a = BMo(n, i);
          i += 1;
          const l = [];
          i = _ft._readSelections(n, i, l);
          const c = [];
          i = _ft._readSelections(n, i, c);
          const u = Ose(n, i);
          i += 4;
          const d = [];
          for (let h = 0; h < u; h++) i = C6e.read(n, i, d);
          return new _ft(r, s, o, a, l, c, d);
        }
      }, oli = class {
        constructor(t, e, n, i) {
          this.label = t, this.code = e, this.model = n, this._data = Fve.create(n, i);
        }
        get type() {
          return 0;
        }
        get resource() {
          return st.isUri(this.model) ? this.model : this.model.uri;
        }
        toString() {
          return (this._data instanceof Fve ? this._data : Fve.deserialize(this._data)).changes.map(e => e.toString()).join(", ");
        }
        matchesResource(t) {
          return (st.isUri(this.model) ? this.model : this.model.uri).toString() === t.toString();
        }
        setModel(t) {
          this.model = t;
        }
        canAppend(t) {
          return this.model === t && this._data instanceof Fve;
        }
        append(t, e, n, i, r) {
          this._data instanceof Fve && this._data.append(t, e, n, i, r);
        }
        close() {
          this._data instanceof Fve && (this._data = this._data.serialize());
        }
        open() {
          this._data instanceof Fve || (this._data = Fve.deserialize(this._data));
        }
        undo() {
          if (st.isUri(this.model)) throw new Error("Invalid SingleModelEditStackElement");
          this._data instanceof Fve && (this._data = this._data.serialize());
          const t = Fve.deserialize(this._data);
          this.model._applyUndo(t.changes, t.beforeEOL, t.beforeVersionId, t.beforeCursorState);
        }
        redo() {
          if (st.isUri(this.model)) throw new Error("Invalid SingleModelEditStackElement");
          this._data instanceof Fve && (this._data = this._data.serialize());
          const t = Fve.deserialize(this._data);
          this.model._applyRedo(t.changes, t.afterEOL, t.afterVersionId, t.afterCursorState);
        }
        rebase(t, e, n, i, r, s, o, a) {
          this.open();
          const l = n - (e - t),
            c = this._data,
            u = c.changes.map(p => (i ? p.newPosition : p.oldPosition) >= e ? p.shift(l) : p);
          c.changes = u;
          const d = p => p.lineNumber > r ? new rr(p.lineNumber + o, p.column) : p.lineNumber === r && p.column >= s ? new rr(p.lineNumber + o, p.column + a) : p,
            h = p => _u.fromPositions(d(p.getStartPosition()), d(p.getEndPosition()));
          c.afterCursorState = c.afterCursorState?.map(h) ?? null, c.beforeCursorState = c.beforeCursorState?.map(h) ?? null, this.close();
        }
        heapSize() {
          return this._data instanceof Fve && (this._data = this._data.serialize()), this._data.byteLength + 168;
        }
      }, ali = class {
        constructor(t, e, n) {
          this.label = t, this.code = e, this.type = 1, this._isOpen = !0, this._editStackElementsArr = n.slice(0), this._editStackElementsMap = new Map();
          for (const i of this._editStackElementsArr) {
            const r = C_n(i.resource);
            this._editStackElementsMap.set(r, i);
          }
          this._delegate = null;
        }
        get resources() {
          return this._editStackElementsArr.map(t => t.resource);
        }
        setDelegate(t) {
          this._delegate = t;
        }
        prepareUndoRedo() {
          if (this._delegate) return this._delegate.prepareUndoRedo(this);
        }
        getMissingModels() {
          const t = [];
          for (const e of this._editStackElementsArr) st.isUri(e.model) && t.push(e.model);
          return t;
        }
        matchesResource(t) {
          const e = C_n(t);
          return this._editStackElementsMap.has(e);
        }
        setModel(t) {
          const e = C_n(st.isUri(t) ? t : t.uri);
          this._editStackElementsMap.has(e) && this._editStackElementsMap.get(e).setModel(t);
        }
        canAppend(t) {
          if (!this._isOpen) return !1;
          const e = C_n(t.uri);
          return this._editStackElementsMap.has(e) ? this._editStackElementsMap.get(e).canAppend(t) : !1;
        }
        append(t, e, n, i, r) {
          const s = C_n(t.uri);
          this._editStackElementsMap.get(s).append(t, e, n, i, r);
        }
        close() {
          this._isOpen = !1;
        }
        open() {}
        undo() {
          this._isOpen = !1;
          for (const t of this._editStackElementsArr) t.undo();
        }
        redo() {
          for (const t of this._editStackElementsArr) t.redo();
        }
        heapSize(t) {
          const e = C_n(t);
          return this._editStackElementsMap.has(e) ? this._editStackElementsMap.get(e).heapSize() : 0;
        }
        split() {
          return this._editStackElementsArr;
        }
        toString() {
          const t = [];
          for (const e of this._editStackElementsArr) t.push(`${Ta(e.resource)}: ${e}`);
          return `{${t.join(", ")}}`;
        }
      }, gnh = class ocy {
        constructor(e, n) {
          this._model = e, this._undoRedoService = n;
        }
        pushStackElement() {
          const e = this._undoRedoService.getLastElement(this._model.uri);
          knt(e) && e.close();
        }
        popStackElement() {
          const e = this._undoRedoService.getLastElement(this._model.uri);
          knt(e) && e.open();
        }
        clear() {
          this._undoRedoService.removeElements(this._model.uri);
        }
        _getOrCreateEditStackElement(e, n, i) {
          const r = this._undoRedoService.getLastElement(this._model.uri);
          if (knt(r) && r.canAppend(this._model) && i !== !0) return r;
          const s = new oli(D(884, null), "undoredo.textBufferEdit", this._model, e);
          return this._undoRedoService.pushElement(s, n), s;
        }
        pushEOL(e) {
          const n = this._getOrCreateEditStackElement(null, void 0);
          this._model.setEOL(e), n.append(this._model, [], tXo(this._model), this._model.getAlternativeVersionId(), null);
        }
        pushEditOperation(e, n, i, r, s) {
          const o = this._getOrCreateEditStackElement(e, r, s),
            a = this._model.applyEdits(n, !0),
            l = ocy._computeCursorState(i, a),
            c = a.map((u, d) => ({
              index: d,
              textChange: u.textChange
            }));
          return c.sort((u, d) => u.textChange.oldPosition === d.textChange.oldPosition ? u.index - d.index : u.textChange.oldPosition - d.textChange.oldPosition), o.append(this._model, c.map(u => u.textChange), tXo(this._model), this._model.getAlternativeVersionId(), l), l;
        }
        static _computeCursorState(e, n) {
          try {
            return e ? e(n) : null;
          } catch (i) {
            return Sr(i), null;
          }
        }
      };
    }
  }),
  nXo,
  vnh = L({
    "textModelPart.js"() {
      "use strict";

      E(), Ve(), nXo = class extends at {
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
function mAr(t, e) {
  let n = 0,
    i = 0;
  const r = t.length;
  for (; i < r;) {
    const s = t.charCodeAt(i);
    if (s === li.Space) n++;else if (s === li.Tab) n = n - n % e + e;else break;
    i++;
  }
  return i === r ? -1 : n;
}
var iXo = L({
    "utils.js"() {
      "use strict";

      E(), T0();
    }
  }),
  V7t,
  d1t,
  T_n,
  rXo = L({
    "textModelGuides.js"() {
      "use strict";

      E(), V7t = (t => (t[t.Disabled = 0] = "Disabled", t[t.EnabledForActive = 1] = "EnabledForActive", t[t.Enabled = 2] = "Enabled", t))(V7t || {}), d1t = class {
        constructor(t, e, n, i, r, s) {
          if (this.visibleColumn = t, this.column = e, this.className = n, this.horizontalLine = i, this.forWrappedLinesAfterColumn = r, this.forWrappedLinesBeforeOrAtColumn = s, t !== -1 == (e !== -1)) throw new Error();
        }
      }, T_n = class {
        constructor(t, e) {
          this.top = t, this.endColumn = e;
        }
      };
    }
  }),
  _nh,
  sXo,
  bnh = L({
    "guidesTextModelPart.js"() {
      "use strict";

      E(), p4(), Da(), Mve(), Js(), vnh(), iXo(), rXo(), bi(), _nh = class extends nXo {
        constructor(t, e) {
          super(), this.textModel = t, this.languageConfigurationService = e;
        }
        getLanguageConfiguration(t) {
          return this.languageConfigurationService.getLanguageConfiguration(t);
        }
        _computeIndentLevel(t) {
          return mAr(this.textModel.getLineContent(t + 1), this.textModel.getOptions().tabSize);
        }
        getActiveIndentGuide(t, e, n) {
          this.assertNotDisposed();
          const i = this.textModel.getLineCount();
          if (t < 1 || t > i) throw new Ph("Illegal value for lineNumber");
          const r = this.getLanguageConfiguration(this.textModel.getLanguageId()).foldingRules,
            s = !!(r && r.offSide);
          let o = -2,
            a = -1,
            l = -2,
            c = -1;
          const u = T => {
            if (o !== -1 && (o === -2 || o > T - 1)) {
              o = -1, a = -1;
              for (let I = T - 2; I >= 0; I--) {
                const A = this._computeIndentLevel(I);
                if (A >= 0) {
                  o = I, a = A;
                  break;
                }
              }
            }
            if (l === -2) {
              l = -1, c = -1;
              for (let I = T; I < i; I++) {
                const A = this._computeIndentLevel(I);
                if (A >= 0) {
                  l = I, c = A;
                  break;
                }
              }
            }
          };
          let d = -2,
            h = -1,
            p = -2,
            f = -1;
          const g = T => {
            if (d === -2) {
              d = -1, h = -1;
              for (let I = T - 2; I >= 0; I--) {
                const A = this._computeIndentLevel(I);
                if (A >= 0) {
                  d = I, h = A;
                  break;
                }
              }
            }
            if (p !== -1 && (p === -2 || p < T - 1)) {
              p = -1, f = -1;
              for (let I = T; I < i; I++) {
                const A = this._computeIndentLevel(I);
                if (A >= 0) {
                  p = I, f = A;
                  break;
                }
              }
            }
          };
          let _ = 0,
            b = !0,
            y = 0,
            S = !0,
            k = 0,
            w = 0;
          for (let T = 0; b || S; T++) {
            const I = t - T,
              A = t + T;
            T > 1 && (I < 1 || I < e) && (b = !1), T > 1 && (A > i || A > n) && (S = !1), T > 5e4 && (b = !1, S = !1);
            let P = -1;
            if (b && I >= 1) {
              const N = this._computeIndentLevel(I - 1);
              N >= 0 ? (l = I - 1, c = N, P = Math.ceil(N / this.textModel.getOptions().indentSize)) : (u(I), P = this._getIndentLevelForWhitespaceLine(s, a, c));
            }
            let M = -1;
            if (S && A <= i) {
              const N = this._computeIndentLevel(A - 1);
              N >= 0 ? (d = A - 1, h = N, M = Math.ceil(N / this.textModel.getOptions().indentSize)) : (g(A), M = this._getIndentLevelForWhitespaceLine(s, h, f));
            }
            if (T === 0) {
              w = P;
              continue;
            }
            if (T === 1) {
              if (A <= i && M >= 0 && w + 1 === M) {
                b = !1, _ = A, y = A, k = M;
                continue;
              }
              if (I >= 1 && P >= 0 && P - 1 === w) {
                S = !1, _ = I, y = I, k = P;
                continue;
              }
              if (_ = t, y = t, k = w, k === 0) return {
                startLineNumber: _,
                endLineNumber: y,
                indent: k
              };
            }
            b && (P >= k ? _ = I : b = !1), S && (M >= k ? y = A : S = !1);
          }
          return {
            startLineNumber: _,
            endLineNumber: y,
            indent: k
          };
        }
        getLinesBracketGuides(t, e, n, i) {
          const r = [];
          for (let u = t; u <= e; u++) r.push([]);
          const s = !0,
            o = this.textModel.bracketPairs.getBracketPairsInRangeWithMinIndentation(new zt(t, 1, e, this.textModel.getLineMaxColumn(e))).toArray();
          let a;
          if (n && o.length > 0) {
            const u = (t <= n.lineNumber && n.lineNumber <= e ? o : this.textModel.bracketPairs.getBracketPairsInRange(zt.fromPositions(n)).toArray()).filter(d => zt.strictContainsPosition(d.range, n));
            a = rAe(u, d => s || d.range.startLineNumber !== d.range.endLineNumber)?.range;
          }
          const l = this.textModel.getOptions().bracketPairColorizationOptions.independentColorPoolPerBracketType,
            c = new sXo();
          for (const u of o) {
            if (!u.closingBracketRange) continue;
            const d = a && u.range.equalsRange(a);
            if (!d && !i.includeInactive) continue;
            const h = c.getInlineClassName(u.nestingLevel, u.nestingLevelOfEqualBracketType, l) + (i.highlightActive && d ? " " + c.activeClassName : ""),
              p = u.openingBracketRange.getStartPosition(),
              f = u.closingBracketRange.getStartPosition(),
              g = i.horizontalGuides === V7t.Enabled || i.horizontalGuides === V7t.EnabledForActive && d;
            if (u.range.startLineNumber === u.range.endLineNumber) {
              s && g && r[u.range.startLineNumber - t].push(new d1t(-1, u.openingBracketRange.getEndPosition().column, h, new T_n(!1, f.column), -1, -1));
              continue;
            }
            const _ = this.getVisibleColumnFromPosition(f),
              b = this.getVisibleColumnFromPosition(u.openingBracketRange.getStartPosition()),
              y = Math.min(b, _, u.minVisibleColumnIndentation + 1);
            let S = !1;
            vY(this.textModel.getLineContent(u.closingBracketRange.startLineNumber)) < u.closingBracketRange.startColumn - 1 && (S = !0);
            const T = Math.max(p.lineNumber, t),
              I = Math.min(f.lineNumber, e),
              A = S ? 1 : 0;
            for (let P = T; P < I + A; P++) r[P - t].push(new d1t(y, -1, h, null, P === p.lineNumber ? p.column : -1, P === f.lineNumber ? f.column : -1));
            g && (p.lineNumber >= t && b > y && r[p.lineNumber - t].push(new d1t(y, -1, h, new T_n(!1, p.column), -1, -1)), f.lineNumber <= e && _ > y && r[f.lineNumber - t].push(new d1t(y, -1, h, new T_n(!S, f.column), -1, -1)));
          }
          for (const u of r) u.sort((d, h) => d.visibleColumn - h.visibleColumn);
          return r;
        }
        getVisibleColumnFromPosition(t) {
          return KN.visibleColumnFromColumn(this.textModel.getLineContent(t.lineNumber), t.column, this.textModel.getOptions().tabSize) + 1;
        }
        getLinesIndentGuides(t, e) {
          this.assertNotDisposed();
          const n = this.textModel.getLineCount();
          if (t < 1 || t > n) throw new Error("Illegal value for startLineNumber");
          if (e < 1 || e > n) throw new Error("Illegal value for endLineNumber");
          const i = this.textModel.getOptions(),
            r = this.getLanguageConfiguration(this.textModel.getLanguageId()).foldingRules,
            s = !!(r && r.offSide),
            o = new Array(e - t + 1);
          let a = -2,
            l = -1,
            c = -2,
            u = -1;
          for (let d = t; d <= e; d++) {
            const h = d - t,
              p = this._computeIndentLevel(d - 1);
            if (p >= 0) {
              a = d - 1, l = p, o[h] = Math.ceil(p / i.indentSize);
              continue;
            }
            if (a === -2) {
              a = -1, l = -1;
              for (let f = d - 2; f >= 0; f--) {
                const g = this._computeIndentLevel(f);
                if (g >= 0) {
                  a = f, l = g;
                  break;
                }
              }
            }
            if (c !== -1 && (c === -2 || c < d - 1)) {
              c = -1, u = -1;
              for (let f = d; f < n; f++) {
                const g = this._computeIndentLevel(f);
                if (g >= 0) {
                  c = f, u = g;
                  break;
                }
              }
            }
            o[h] = this._getIndentLevelForWhitespaceLine(s, l, u);
          }
          return o;
        }
        _getIndentLevelForWhitespaceLine(t, e, n) {
          const i = this.textModel.getOptions();
          return e === -1 || n === -1 ? 0 : e < n ? 1 + Math.floor(e / i.indentSize) : e === n || t ? Math.ceil(n / i.indentSize) : 1 + Math.floor(n / i.indentSize);
        }
      }, sXo = class {
        constructor() {
          this.activeClassName = "indent-active";
        }
        getInlineClassName(t, e, n) {
          return this.getInlineClassNameOfLevel(n ? e : t);
        }
        getInlineClassNameOfLevel(t) {
          return `bracket-indent-guide lvl-${t % 30}`;
        }
      };
    }
  });
function Vd1(t, e, n, i, r) {
  r.spacesDiff = 0, r.looksLikeAlignment = !1;
  let s;
  for (s = 0; s < e && s < i; s++) {
    const h = t.charCodeAt(s),
      p = n.charCodeAt(s);
    if (h !== p) break;
  }
  let o = 0,
    a = 0;
  for (let h = s; h < e; h++) t.charCodeAt(h) === li.Space ? o++ : a++;
  let l = 0,
    c = 0;
  for (let h = s; h < i; h++) n.charCodeAt(h) === li.Space ? l++ : c++;
  if (o > 0 && a > 0 || l > 0 && c > 0) return;
  const u = Math.abs(a - c),
    d = Math.abs(o - l);
  if (u === 0) {
    r.spacesDiff = d, d > 0 && 0 <= l - 1 && l - 1 < t.length && l < n.length && n.charCodeAt(l) !== li.Space && t.charCodeAt(l - 1) === li.Space && t.charCodeAt(t.length - 1) === li.Comma && (r.looksLikeAlignment = !0);
    return;
  }
  if (d % u === 0) {
    r.spacesDiff = d / u;
    return;
  }
}
function ynh(t, e, n) {
  const i = Math.min(t.getLineCount(), 1e4);
  let r = 0,
    s = 0,
    o = "",
    a = 0;
  const l = [2, 4, 6, 8, 3, 5, 7],
    c = 8,
    u = [0, 0, 0, 0, 0, 0, 0, 0, 0],
    d = new Snh();
  for (let f = 1; f <= i; f++) {
    const g = t.getLineLength(f),
      _ = t.getLineContent(f),
      b = g <= 65536;
    let y = !1,
      S = 0,
      k = 0,
      w = 0;
    for (let I = 0, A = g; I < A; I++) {
      const P = b ? _.charCodeAt(I) : t.getLineCharCode(f, I);
      if (P === li.Tab) w++;else if (P === li.Space) k++;else {
        y = !0, S = I;
        break;
      }
    }
    if (!y || (w > 0 ? r++ : k > 1 && s++, Vd1(o, a, _, S, d), d.looksLikeAlignment && !(n && e === d.spacesDiff))) continue;
    const T = d.spacesDiff;
    T <= c && u[T]++, o = _, a = S;
  }
  let h = n;
  r !== s && (h = r < s);
  let p = e;
  if (h) {
    let f = h ? 0 : .1 * i;
    l.forEach(g => {
      const _ = u[g];
      _ > f && (f = _, p = g);
    }), p === 4 && u[4] > 0 && u[2] > 0 && u[2] >= u[4] / 2 && (p = 2);
  }
  return {
    insertSpaces: h,
    tabSize: p
  };
}
var Snh,
  Kd1 = L({
    "indentationGuesser.js"() {
      "use strict";

      E(), T0(), Snh = class {
        constructor() {
          this.spacesDiff = 0, this.looksLikeAlignment = !1;
        }
      };
    }
  });
function poe(t) {
  return (t.metadata & 1) >>> 0;
}
function h2(t, e) {
  t.metadata = t.metadata & 254 | e << 0;
}
function Cz(t) {
  return (t.metadata & 2) >>> 1 === 1;
}
function aR(t, e) {
  t.metadata = t.metadata & 253 | (e ? 1 : 0) << 1;
}
function knh(t) {
  return (t.metadata & 4) >>> 2 === 1;
}
function wnh(t, e) {
  t.metadata = t.metadata & 251 | (e ? 1 : 0) << 2;
}
function Cnh(t) {
  return (t.metadata & 64) >>> 6 === 1;
}
function Tnh(t, e) {
  t.metadata = t.metadata & 191 | (e ? 1 : 0) << 6;
}
function Yd1(t) {
  return (t.metadata & 24) >>> 3;
}
function Enh(t, e) {
  t.metadata = t.metadata & 231 | e << 3;
}
function Xd1(t) {
  return (t.metadata & 32) >>> 5 === 1;
}
function Inh(t, e) {
  t.metadata = t.metadata & 223 | (e ? 1 : 0) << 5;
}
function Qd1(t) {
  let e = t.root,
    n = 0;
  for (; e !== Ty;) {
    if (e.left !== Ty && !Cz(e.left)) {
      e = e.left;
      continue;
    }
    if (e.right !== Ty && !Cz(e.right)) {
      n += e.delta, e = e.right;
      continue;
    }
    e.start = n + e.start, e.end = n + e.end, e.delta = 0, h1t(e), aR(e, !0), aR(e.left, !1), aR(e.right, !1), e === e.parent.right && (n -= e.parent.delta), e = e.parent;
  }
  aR(t.root, !1);
}
function E_n(t, e, n, i) {
  return t < n ? !0 : t > n || i === 1 ? !1 : i === 2 ? !0 : e;
}
function Zd1(t, e, n, i, r) {
  const s = Yd1(t),
    o = s === 0 || s === 2,
    a = s === 1 || s === 2,
    l = n - e,
    c = i,
    u = Math.min(l, c),
    d = t.start;
  let h = !1;
  const p = t.end;
  let f = !1;
  e <= d && p <= n && Xd1(t) && (t.start = e, h = !0, t.end = e, f = !0);
  {
    const _ = r ? 1 : l > 0 ? 2 : 0;
    !h && E_n(d, o, e, _) && (h = !0), !f && E_n(p, a, e, _) && (f = !0);
  }
  if (u > 0 && !r) {
    const _ = l > c ? 2 : 0;
    !h && E_n(d, o, e + u, _) && (h = !0), !f && E_n(p, a, e + u, _) && (f = !0);
  }
  {
    const _ = r ? 1 : 0;
    !h && E_n(d, o, n, _) && (t.start = e + c, h = !0), !f && E_n(p, a, n, _) && (t.end = e + c, f = !0);
  }
  const g = c - l;
  h || (t.start = Math.max(0, d + g)), f || (t.end = Math.max(0, p + g)), t.start > t.end && (t.end = t.start);
}
function Jd1(t, e, n) {
  let i = t.root,
    r = 0,
    s = 0,
    o = 0,
    a = 0;
  const l = [];
  let c = 0;
  for (; i !== Ty;) {
    if (Cz(i)) {
      aR(i.left, !1), aR(i.right, !1), i === i.parent.right && (r -= i.parent.delta), i = i.parent;
      continue;
    }
    if (!Cz(i.left)) {
      if (s = r + i.maxEnd, s < e) {
        aR(i, !0);
        continue;
      }
      if (i.left !== Ty) {
        i = i.left;
        continue;
      }
    }
    if (o = r + i.start, o > n) {
      aR(i, !0);
      continue;
    }
    if (a = r + i.end, a >= e && (i.setCachedOffsets(o, a, 0), l[c++] = i), aR(i, !0), i.right !== Ty && !Cz(i.right)) {
      r += i.delta, i = i.right;
      continue;
    }
  }
  return aR(t.root, !1), l;
}
function eh1(t, e, n, i) {
  let r = t.root,
    s = 0,
    o = 0,
    a = 0;
  const l = i - (n - e);
  for (; r !== Ty;) {
    if (Cz(r)) {
      aR(r.left, !1), aR(r.right, !1), r === r.parent.right && (s -= r.parent.delta), h1t(r), r = r.parent;
      continue;
    }
    if (!Cz(r.left)) {
      if (o = s + r.maxEnd, o < e) {
        aR(r, !0);
        continue;
      }
      if (r.left !== Ty) {
        r = r.left;
        continue;
      }
    }
    if (a = s + r.start, a > n) {
      r.start += l, r.end += l, r.delta += l, (r.delta < -1073741824 || r.delta > 1073741824) && (t.requestNormalizeDelta = !0), aR(r, !0);
      continue;
    }
    if (aR(r, !0), r.right !== Ty && !Cz(r.right)) {
      s += r.delta, r = r.right;
      continue;
    }
  }
  aR(t.root, !1);
}
function th1(t, e) {
  let n = t.root;
  const i = [];
  let r = 0;
  for (; n !== Ty;) {
    if (Cz(n)) {
      aR(n.left, !1), aR(n.right, !1), n = n.parent;
      continue;
    }
    if (n.left !== Ty && !Cz(n.left)) {
      n = n.left;
      continue;
    }
    if (n.ownerId === e && (i[r++] = n), aR(n, !0), n.right !== Ty && !Cz(n.right)) {
      n = n.right;
      continue;
    }
  }
  return aR(t.root, !1), i;
}
function nh1(t) {
  let e = t.root;
  const n = [];
  let i = 0;
  for (; e !== Ty;) {
    if (Cz(e)) {
      aR(e.left, !1), aR(e.right, !1), e = e.parent;
      continue;
    }
    if (e.left !== Ty && !Cz(e.left)) {
      e = e.left;
      continue;
    }
    if (e.right !== Ty && !Cz(e.right)) {
      e = e.right;
      continue;
    }
    n[i++] = e, aR(e, !0);
  }
  return aR(t.root, !1), n;
}
function xnh(t, e, n, i, r) {
  let s = t.root,
    o = 0,
    a = 0,
    l = 0;
  const c = [];
  let u = 0;
  for (; s !== Ty;) {
    if (Cz(s)) {
      aR(s.left, !1), aR(s.right, !1), s === s.parent.right && (o -= s.parent.delta), s = s.parent;
      continue;
    }
    if (s.left !== Ty && !Cz(s.left)) {
      s = s.left;
      continue;
    }
    a = o + s.start, l = o + s.end, s.setCachedOffsets(a, l, i);
    let d = !0;
    if (e && s.ownerId && s.ownerId !== e && (d = !1), n && knh(s) && (d = !1), r && !Cnh(s) && (d = !1), d && (c[u++] = s), aR(s, !0), s.right !== Ty && !Cz(s.right)) {
      o += s.delta, s = s.right;
      continue;
    }
  }
  return aR(t.root, !1), c;
}
function ih1(t, e, n, i, r, s, o) {
  let a = t.root,
    l = 0,
    c = 0,
    u = 0,
    d = 0;
  const h = [];
  let p = 0;
  for (; a !== Ty;) {
    if (Cz(a)) {
      aR(a.left, !1), aR(a.right, !1), a === a.parent.right && (l -= a.parent.delta), a = a.parent;
      continue;
    }
    if (!Cz(a.left)) {
      if (c = l + a.maxEnd, c < e) {
        aR(a, !0);
        continue;
      }
      if (a.left !== Ty) {
        a = a.left;
        continue;
      }
    }
    if (u = l + a.start, u > n) {
      aR(a, !0);
      continue;
    }
    if (d = l + a.end, d >= e) {
      a.setCachedOffsets(u, d, s);
      let f = !0;
      i && a.ownerId && a.ownerId !== i && (f = !1), r && knh(a) && (f = !1), o && !Cnh(a) && (f = !1), f && (h[p++] = a);
    }
    if (aR(a, !0), a.right !== Ty && !Cz(a.right)) {
      l += a.delta, a = a.right;
      continue;
    }
  }
  return aR(t.root, !1), h;
}
function Anh(t, e) {
  if (t.root === Ty) return e.parent = Ty, e.left = Ty, e.right = Ty, h2(e, 0), t.root = e, t.root;
  rh1(t, e), p1t(e.parent);
  let n = e;
  for (; n !== t.root && poe(n.parent) === 1;) if (n.parent === n.parent.parent.left) {
    const i = n.parent.parent.right;
    poe(i) === 1 ? (h2(n.parent, 0), h2(i, 0), h2(n.parent.parent, 1), n = n.parent.parent) : (n === n.parent.right && (n = n.parent, lli(t, n)), h2(n.parent, 0), h2(n.parent.parent, 1), cli(t, n.parent.parent));
  } else {
    const i = n.parent.parent.left;
    poe(i) === 1 ? (h2(n.parent, 0), h2(i, 0), h2(n.parent.parent, 1), n = n.parent.parent) : (n === n.parent.left && (n = n.parent, cli(t, n)), h2(n.parent, 0), h2(n.parent.parent, 1), lli(t, n.parent.parent));
  }
  return h2(t.root, 0), e;
}
function rh1(t, e) {
  let n = 0,
    i = t.root;
  const r = e.start,
    s = e.end;
  for (;;) if (oh1(r, s, i.start + n, i.end + n) < 0) {
    if (i.left === Ty) {
      e.start -= n, e.end -= n, e.maxEnd -= n, i.left = e;
      break;
    } else i = i.left;
  } else if (i.right === Ty) {
    e.start -= n + i.delta, e.end -= n + i.delta, e.maxEnd -= n + i.delta, i.right = e;
    break;
  } else n += i.delta, i = i.right;
  e.parent = i, e.left = Ty, e.right = Ty, h2(e, 1);
}
function Rnh(t, e) {
  let n, i;
  if (e.left === Ty ? (n = e.right, i = e, n.delta += e.delta, (n.delta < -1073741824 || n.delta > 1073741824) && (t.requestNormalizeDelta = !0), n.start += e.delta, n.end += e.delta) : e.right === Ty ? (n = e.left, i = e) : (i = sh1(e.right), n = i.right, n.start += i.delta, n.end += i.delta, n.delta += i.delta, (n.delta < -1073741824 || n.delta > 1073741824) && (t.requestNormalizeDelta = !0), i.start += e.delta, i.end += e.delta, i.delta = e.delta, (i.delta < -1073741824 || i.delta > 1073741824) && (t.requestNormalizeDelta = !0)), i === t.root) {
    t.root = n, h2(n, 0), e.detach(), oXo(), h1t(n), t.root.parent = Ty;
    return;
  }
  const r = poe(i) === 1;
  if (i === i.parent.left ? i.parent.left = n : i.parent.right = n, i === e ? n.parent = i.parent : (i.parent === e ? n.parent = i : n.parent = i.parent, i.left = e.left, i.right = e.right, i.parent = e.parent, h2(i, poe(e)), e === t.root ? t.root = i : e === e.parent.left ? e.parent.left = i : e.parent.right = i, i.left !== Ty && (i.left.parent = i), i.right !== Ty && (i.right.parent = i)), e.detach(), r) {
    p1t(n.parent), i !== e && (p1t(i), p1t(i.parent)), oXo();
    return;
  }
  p1t(n), p1t(n.parent), i !== e && (p1t(i), p1t(i.parent));
  let s;
  for (; n !== t.root && poe(n) === 0;) n === n.parent.left ? (s = n.parent.right, poe(s) === 1 && (h2(s, 0), h2(n.parent, 1), lli(t, n.parent), s = n.parent.right), poe(s.left) === 0 && poe(s.right) === 0 ? (h2(s, 1), n = n.parent) : (poe(s.right) === 0 && (h2(s.left, 0), h2(s, 1), cli(t, s), s = n.parent.right), h2(s, poe(n.parent)), h2(n.parent, 0), h2(s.right, 0), lli(t, n.parent), n = t.root)) : (s = n.parent.left, poe(s) === 1 && (h2(s, 0), h2(n.parent, 1), cli(t, n.parent), s = n.parent.left), poe(s.left) === 0 && poe(s.right) === 0 ? (h2(s, 1), n = n.parent) : (poe(s.left) === 0 && (h2(s.right, 0), h2(s, 1), lli(t, s), s = n.parent.left), h2(s, poe(n.parent)), h2(n.parent, 0), h2(s.left, 0), cli(t, n.parent), n = t.root));
  h2(n, 0), oXo();
}
function sh1(t) {
  for (; t.left !== Ty;) t = t.left;
  return t;
}
function oXo() {
  Ty.parent = Ty, Ty.delta = 0, Ty.start = 0, Ty.end = 0;
}
function lli(t, e) {
  const n = e.right;
  n.delta += e.delta, (n.delta < -1073741824 || n.delta > 1073741824) && (t.requestNormalizeDelta = !0), n.start += e.delta, n.end += e.delta, e.right = n.left, n.left !== Ty && (n.left.parent = e), n.parent = e.parent, e.parent === Ty ? t.root = n : e === e.parent.left ? e.parent.left = n : e.parent.right = n, n.left = e, e.parent = n, h1t(e), h1t(n);
}
function cli(t, e) {
  const n = e.left;
  e.delta -= n.delta, (e.delta < -1073741824 || e.delta > 1073741824) && (t.requestNormalizeDelta = !0), e.start -= n.delta, e.end -= n.delta, e.left = n.right, n.right !== Ty && (n.right.parent = e), n.parent = e.parent, e.parent === Ty ? t.root = n : e === e.parent.right ? e.parent.right = n : e.parent.left = n, n.right = e, e.parent = n, h1t(e), h1t(n);
}
function Pnh(t) {
  let e = t.end;
  if (t.left !== Ty) {
    const n = t.left.maxEnd;
    n > e && (e = n);
  }
  if (t.right !== Ty) {
    const n = t.right.maxEnd + t.delta;
    n > e && (e = n);
  }
  return e;
}
function h1t(t) {
  t.maxEnd = Pnh(t);
}
function p1t(t) {
  for (; t !== Ty;) {
    const e = Pnh(t);
    if (t.maxEnd === e) return;
    t.maxEnd = e, t = t.parent;
  }
}
function oh1(t, e, n, i) {
  return t === n ? e - i : t - n;
}
var aXo,
  Ty,
  fAr,
  ah1 = L({
    "intervalTree.js"() {
      "use strict";

      E(), aXo = class {
        constructor(t, e, n) {
          this.metadata = 0, this.parent = this, this.left = this, this.right = this, h2(this, 1), this.start = e, this.end = n, this.delta = 0, this.maxEnd = n, this.id = t, this.ownerId = 0, this.options = null, wnh(this, !1), Tnh(this, !1), Enh(this, 1), Inh(this, !1), this.cachedVersionId = 0, this.cachedAbsoluteStart = e, this.cachedAbsoluteEnd = n, this.range = null, aR(this, !1);
        }
        reset(t, e, n, i) {
          this.start = e, this.end = n, this.maxEnd = n, this.cachedVersionId = t, this.cachedAbsoluteStart = e, this.cachedAbsoluteEnd = n, this.range = i;
        }
        setOptions(t) {
          this.options = t;
          const e = this.options.className;
          wnh(this, e === "squiggly-error" || e === "squiggly-warning" || e === "squiggly-info"), Tnh(this, this.options.glyphMarginClassName !== null), Enh(this, this.options.stickiness), Inh(this, this.options.collapseOnReplaceEdit);
        }
        setCachedOffsets(t, e, n) {
          this.cachedVersionId !== n && (this.range = null), this.cachedVersionId = n, this.cachedAbsoluteStart = t, this.cachedAbsoluteEnd = e;
        }
        detach() {
          this.parent = null, this.left = null, this.right = null;
        }
      }, Ty = new aXo(null, 0, 0), Ty.parent = Ty, Ty.left = Ty, Ty.right = Ty, h2(Ty, 0), fAr = class {
        constructor() {
          this.root = Ty, this.requestNormalizeDelta = !1;
        }
        intervalSearch(t, e, n, i, r, s) {
          return this.root === Ty ? [] : ih1(this, t, e, n, i, r, s);
        }
        search(t, e, n, i) {
          return this.root === Ty ? [] : xnh(this, t, e, n, i);
        }
        collectNodesFromOwner(t) {
          return th1(this, t);
        }
        collectNodesPostOrder() {
          return nh1(this);
        }
        insert(t) {
          Anh(this, t), this._normalizeDeltaIfNecessary();
        }
        delete(t) {
          Rnh(this, t), this._normalizeDeltaIfNecessary();
        }
        resolveNode(t, e) {
          const n = t;
          let i = 0;
          for (; t !== this.root;) t === t.parent.right && (i += t.parent.delta), t = t.parent;
          const r = n.start + i,
            s = n.end + i;
          n.setCachedOffsets(r, s, e);
        }
        acceptReplace(t, e, n, i) {
          const r = Jd1(this, t, t + e);
          for (let s = 0, o = r.length; s < o; s++) {
            const a = r[s];
            Rnh(this, a);
          }
          this._normalizeDeltaIfNecessary(), eh1(this, t, t + e, n), this._normalizeDeltaIfNecessary();
          for (let s = 0, o = r.length; s < o; s++) {
            const a = r[s];
            a.start = a.cachedAbsoluteStart, a.end = a.cachedAbsoluteEnd, Zd1(a, t, t + e, n, i), a.maxEnd = a.end, Anh(this, a);
          }
          this._normalizeDeltaIfNecessary();
        }
        getAllInOrder() {
          return xnh(this, 0, !1, 0, !1);
        }
        _normalizeDeltaIfNecessary() {
          this.requestNormalizeDelta && (this.requestNormalizeDelta = !1, Qd1(this));
        }
      };
    }
  });
function lXo(t) {
  for (; t.left !== Nv;) t = t.left;
  return t;
}
function Mnh(t) {
  for (; t.right !== Nv;) t = t.right;
  return t;
}
function cXo(t) {
  return t === Nv ? 0 : t.size_left + t.piece.length + cXo(t.right);
}
function uXo(t) {
  return t === Nv ? 0 : t.lf_left + t.piece.lineFeedCnt + uXo(t.right);
}
function dXo() {
  Nv.parent = Nv;
}
function uli(t, e) {
  const n = e.right;
  n.size_left += e.size_left + (e.piece ? e.piece.length : 0), n.lf_left += e.lf_left + (e.piece ? e.piece.lineFeedCnt : 0), e.right = n.left, n.left !== Nv && (n.left.parent = e), n.parent = e.parent, e.parent === Nv ? t.root = n : e.parent.left === e ? e.parent.left = n : e.parent.right = n, n.left = e, e.parent = n;
}