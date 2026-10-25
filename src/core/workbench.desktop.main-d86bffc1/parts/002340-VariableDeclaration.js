var QEb = class {
    constructor(e, t, n) {
      this.position = e, this.context = t, this.versionId = n;
    }
    satisfies(e) {
      return this.position.equals(e.position) && oYe(this.context.selectedSuggestionInfo, e.context.selectedSuggestionInfo, MSi()) && (e.context.triggerKind === uve.Automatic || this.context.triggerKind === uve.Explicit) && this.versionId === e.versionId;
    }
    get isExplicitRequest() {
      return this.context.triggerKind === uve.Explicit;
    }
  },
  JEb = class {
    constructor(e, t, n) {
      this.request = e, this.cancellationTokenSource = t, this.promise = n;
    }
    dispose() {
      this.cancellationTokenSource.cancel();
    }
  },
  eIb = class {
    constructor(e, t, n, i) {
      this.inlineCompletionProviderResult = e, this.request = t, this._textModel = n, this._versionId = i, this._refCount = 1, this._prependedInlineCompletionItems = [], this._inlineCompletions = e.completions.map(r => new PDp(r, void 0, this._textModel, this._versionId, this.request));
    }
    get inlineCompletions() {
      return this._inlineCompletions;
    }
    clone() {
      return this._refCount++, this;
    }
    dispose() {
      if (this._refCount--, this._refCount === 0) {
        this.inlineCompletionProviderResult.dispose();
        for (const e of this._prependedInlineCompletionItems) e.source.removeRef();
        this._inlineCompletions.forEach(e => e.dispose());
      }
    }
    prepend(e, t, n) {
      n && e.source.addRef(), this._inlineCompletions.unshift(new PDp(e, t, this._textModel, this._versionId, this.request)), this._prependedInlineCompletionItems.push(e);
    }
  },
  PDp = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.inlineCompletion = e, this._textModel = n, this._modelVersion = i, this.request = r, this._updatedRange = Os(s => {
        const o = this.updatedEdit.read(s);
        if (!(!o || o.edits.length === 0)) return _t.fromPositions(this._textModel.getPositionAt(o.edits[0].replaceRange.start), this._textModel.getPositionAt(o.edits[o.edits.length - 1].replaceRange.endExclusive));
      }), this.semanticId = JSON.stringify([this.inlineCompletion.filterText, this.inlineCompletion.insertText, this.inlineCompletion.range.getStartPosition().toString()]), this._updatedEditObj = this._register(this._toUpdatedEdit(t ?? this.inlineCompletion.range, this.inlineCompletion.insertText));
    }
    get forwardStable() {
      return this.source.inlineCompletions.enableForwardStability ?? !1;
    }
    get updatedEdit() {
      return this._updatedEditObj.offsetEdit;
    }
    get updatedEditModelVersion() {
      return this._updatedEditObj.modelVersion;
    }
    get source() {
      return this.inlineCompletion.source;
    }
    get sourceInlineCompletion() {
      return this.inlineCompletion.sourceInlineCompletion;
    }
    get isInlineEdit() {
      return this.inlineCompletion.isInlineEdit;
    }
    toInlineCompletion(e) {
      const t = this.toSingleTextEdit(e);
      return this.inlineCompletion.withRangeInsertTextAndFilterText(t.range, t.text, t.text);
    }
    toSingleTextEdit(e) {
      this._modelVersion.read(e);
      const t = this.updatedEdit.read(e);
      if (!t) return new FE(this._updatedRange.read(e) ?? iIb, this.inlineCompletion.insertText);
      const n = t.edits[0].replaceRange.start,
        i = t.edits[t.edits.length - 1].replaceRange.endExclusive,
        r = new Oh(n, i),
        s = _t.fromPositions(this._textModel.getPositionAt(r.start), this._textModel.getPositionAt(r.endExclusive));
      let o = this._textModel.getValueInRange(s);
      for (let a = t.edits.length - 1; a >= 0; a--) {
        const c = t.edits[a],
          l = c.replaceRange.start - n,
          u = c.replaceRange.endExclusive - n;
        o = o.substring(0, l) + c.newText + o.substring(u);
      }
      return new FE(s, o);
    }
    isVisible(e, t, n) {
      const i = VHe(this.toSingleTextEdit(n), e),
        r = this._updatedRange.read(n);
      if (!r || !this.inlineCompletion.range.getStartPosition().equals(r.getStartPosition()) || t.lineNumber !== i.range.startLineNumber || i.isEmpty) return !1;
      const s = e.getValueInRange(i.range, 1),
        o = i.text,
        a = Math.max(0, t.column - i.range.startColumn);
      let c = o.substring(0, a),
        l = o.substring(a),
        u = s.substring(0, a),
        h = s.substring(a);
      const p = e.getLineIndentColumn(i.range.startLineNumber);
      return i.range.startColumn <= p && (u = u.trimStart(), u.length === 0 && (h = h.trimStart()), c = c.trimStart(), c.length === 0 && (l = l.trimStart())), c.startsWith(u) && !!Cus(h, l);
    }
    reuse() {
      this._updatedEditObj.reuse();
    }
    canBeReused(e, t) {
      if (!this.updatedEdit.get()) return !1;
      if (this.sourceInlineCompletion.isInlineEdit) return this._updatedEditObj.lastChangePartOfInlineEdit;
      const n = this._updatedRange.read(void 0);
      return !!n && n.containsPosition(t) && this.isVisible(e, t, void 0) && jP.ofRange(n).isGreaterThanOrEqualTo(jP.ofRange(this.inlineCompletion.range));
    }
    _toUpdatedEdit(e, t) {
      return this.isInlineEdit ? this._toInlineEditEdit(e, t) : this._toInlineCompletionEdit(e, t);
    }
    _toInlineCompletionEdit(e, t) {
      const n = this._textModel.getOffsetAt(e.getStartPosition()),
        i = this._textModel.getOffsetAt(e.getEndPosition()),
        r = Oh.ofStartAndLength(n, i - n),
        s = new c8e([new TN(r, t)]);
      return new LDp(s, this._textModel, this._modelVersion, !1);
    }
    _toInlineEditEdit(e, t) {
      const n = this._textModel.getEOL(),
        i = this._textModel.getValueInRange(e),
        r = t.replace(/\r\n|\r|\n/g, n),
        a = pte.getDefault().computeDiff(ry(i), ry(r), {
          ignoreTrimWhitespace: !1,
          computeMoves: !1,
          extendToSubwords: !0,
          maxComputationTimeMs: 500
        }).changes.flatMap(h => h.innerChanges ?? []);
      function c(h, p) {
        const g = jP.fromPosition(p.getStartPosition());
        return jP.ofRange(p).createRange(g.addToPosition(h));
      }
      const l = new bXe(r),
        u = new c8e(a.map(h => {
          const p = c(e.getStartPosition(), h.originalRange),
            g = this._textModel.getOffsetAt(p.getStartPosition()),
            f = this._textModel.getOffsetAt(p.getEndPosition()),
            v = Oh.ofStartAndLength(g, f - g),
            b = l.getValueOfRange(h.modifiedRange),
            y = this._textModel.getValueInRange(p),
            w = new TN(v, b);
          return rIb(w, y, a.length, this._textModel);
        }));
      return new LDp(u, this._textModel, this._modelVersion, !0);
    }
  },
  LDp = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._textModel = t, this._modelVersion = n, this._lastChangePartOfInlineEdit = !1, this._updatedEdit = Jis({
        owner: this,
        equalityComparer: oYe((r, s) => r?.equals(s)),
        createEmptyChangeSummary: () => [],
        handleChange: (r, s) => (r.didChange(this._modelVersion) && r.change && s.push(WEb.fromContentChanges(r.change.changes)), !0)
      }, (r, s) => {
        this._modelVersion.read(r);
        for (const o of s) this._innerEdits = this._applyTextModelChanges(o, this._innerEdits);
        if (this._innerEdits.length !== 0) {
          if (this._innerEdits.some(o => o.edit === void 0)) throw new ld("UpdatedEdit: Invalid state");
          return new c8e(this._innerEdits.map(o => o.edit));
        }
      }), this._inlineEditModelVersion = this._modelVersion.get() ?? -1, this._innerEdits = e.edits.map(r => {
        if (i) {
          const s = _t.fromPositions(this._textModel.getPositionAt(r.replaceRange.start), this._textModel.getPositionAt(r.replaceRange.endExclusive)),
            o = this._textModel.getValueInRange(s);
          return new nIb(r, o);
        }
        return new tIb(r);
      }), this._updatedEdit.recomputeInitiallyAndOnChange(this._store);
    }
    get modelVersion() {
      return this._inlineEditModelVersion;
    }
    get lastChangePartOfInlineEdit() {
      return this._lastChangePartOfInlineEdit;
    }
    get offsetEdit() {
      return this._updatedEdit.map(e => e ?? void 0);
    }
    _applyTextModelChanges(e, t) {
      for (const i of t) i.applyTextModelChanges(e);
      if (t.some(i => i.edit === void 0)) return [];
      const n = this._modelVersion.get();
      return this._lastChangePartOfInlineEdit = t.some(i => i.lastChangeUpdatedEdit), this._lastChangePartOfInlineEdit && (this._inlineEditModelVersion = n ?? -1), n === null || this._inlineEditModelVersion + 20 < n ? [] : (t = t.filter(i => !i.edit.isEmpty), t.length === 0 ? [] : t);
    }
    reuse() {
      this._inlineEditModelVersion = this._modelVersion.get() ?? -1;
    }
  },
  NDp = class {
    constructor(e) {
      this._lastChangeUpdatedEdit = !1, this._edit = e;
    }
    get edit() {
      return this._edit;
    }
    get lastChangeUpdatedEdit() {
      return this._lastChangeUpdatedEdit;
    }
    applyTextModelChanges(e) {
      if (this._lastChangeUpdatedEdit = !1, !this._edit) throw new ld("UpdatedInnerEdits: No edit to apply changes to");
      const t = this.applyChanges(this._edit, e);
      if (!t) {
        this._edit = void 0;
        return;
      }
      this._edit = t.edit, this._lastChangeUpdatedEdit = t.editHasChanged;
    }
  },
  tIb = class extends NDp {
    constructor(e) {
      super(e);
    }
    applyChanges(e, t) {
      const n = y7v([e.replaceRange], t)[0];
      return {
        edit: new TN(n, e.newText),
        editHasChanged: !n.equals(e.replaceRange)
      };
    }
  },
  nIb = class extends NDp {
    constructor(e, t) {
      super(e), this._prefixLength = Vre(e.newText, t), this._suffixLength = GKe(e.newText, t), this._trimmedNewText = e.newText.substring(this._prefixLength, e.newText.length - this._suffixLength);
    }
    applyChanges(e, t) {
      let n = e.replaceRange.start,
        i = e.replaceRange.endExclusive,
        r = e.newText,
        s = !1;
      const o = this._prefixLength > 0 || this._suffixLength > 0;
      for (let a = t.edits.length - 1; a >= 0; a--) {
        const c = t.edits[a],
          l = c.newText.length > 0 && c.replaceRange.isEmpty;
        if (l && !o && c.replaceRange.start === n && r.startsWith(c.newText)) {
          n += c.newText.length, r = r.substring(c.newText.length), i = Math.max(n, i), s = !0;
          continue;
        }
        if (l && o && c.replaceRange.start === n + this._prefixLength && this._trimmedNewText.startsWith(c.newText)) {
          i += c.newText.length, s = !0, this._prefixLength += c.newText.length, this._trimmedNewText = this._trimmedNewText.substring(c.newText.length);
          continue;
        }
        if (c.newText.length === 0 && c.replaceRange.length > 0 && c.replaceRange.start >= n + this._prefixLength && c.replaceRange.endExclusive <= i - this._suffixLength) {
          i -= c.replaceRange.length, s = !0;
          continue;
        }
        if (c.equals(e)) {
          s = !0, n = c.replaceRange.endExclusive, r = "";
          continue;
        }
        if (!(c.replaceRange.start > i)) {
          if (c.replaceRange.endExclusive < n) {
            n += c.newText.length - c.replaceRange.length, i += c.newText.length - c.replaceRange.length;
            continue;
          }
          return;
        }
      }
      return this._trimmedNewText.length === 0 && n + this._prefixLength === i - this._suffixLength ? {
        edit: new TN(new Oh(n + this._prefixLength, n + this._prefixLength), ""),
        editHasChanged: !0
      } : {
        edit: new TN(new Oh(n, i), r),
        editHasChanged: s
      };
    }
  },
  iIb = new _t(1, 1, 1, 1);
function rIb(e, t, n, i) {
  const r = i.getEOL();
  if (e.newText.endsWith(r) && t.endsWith(r) && (e = new TN(e.replaceRange.deltaEnd(-r.length), e.newText.slice(0, -r.length))), n === 1 && e.replaceRange.isEmpty && e.newText.includes(r) && (e = sIb(e, i)), n === 1) {
    const s = Vre(t, e.newText),
      o = GKe(t.slice(s), e.newText.slice(s));
    if (s + o === t.length) return new TN(e.replaceRange.deltaStart(s).deltaEnd(-o), e.newText.substring(s, e.newText.length - o));
    if (s + o === e.newText.length) return new TN(e.replaceRange.deltaStart(s).deltaEnd(-o), "");
  }
  return e;
}
function sIb(e, t) {
  if (!e.replaceRange.isEmpty) throw new ld("Unexpected original range");
  if (e.replaceRange.start === 0) return e;
  const n = t.getEOL(),
    i = t.getPositionAt(e.replaceRange.start),
    r = i.column,
    s = i.lineNumber;
  return r === 1 && s > 1 && t.getLineLength(s) !== 0 && e.newText.endsWith(n) && !e.newText.startsWith(n) ? new TN(e.replaceRange.delta(-1), n + e.newText.slice(0, -n.length)) : e;
}
I();