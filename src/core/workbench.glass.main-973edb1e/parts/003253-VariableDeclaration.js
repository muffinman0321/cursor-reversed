var LpE = {
    0: " ",
    1: "u",
    2: "r"
  },
  adb = 65535,
  d8e = 16777215,
  ldb = 4278190080,
  zFc = class {
    constructor(t) {
      const e = Math.ceil(t / 32);
      this._states = new Uint32Array(e);
    }
    get(t) {
      const e = t / 32 | 0,
        n = t % 32;
      return (this._states[e] & 1 << n) !== 0;
    }
    set(t, e) {
      const n = t / 32 | 0,
        i = t % 32,
        r = this._states[n];
      e ? this._states[n] = r | 1 << i : this._states[n] = r & ~(1 << i);
    }
  },
  B3e = class kpy {
    constructor(e, n, i) {
      if (e.length !== n.length || e.length > adb) throw new Error("invalid startIndexes or endIndexes size");
      this._startIndexes = e, this._endIndexes = n, this._collapseStates = new zFc(e.length), this._userDefinedStates = new zFc(e.length), this._recoveredStates = new zFc(e.length), this._types = i, this._parentsComputed = !1;
    }
    ensureParentIndices() {
      if (!this._parentsComputed) {
        this._parentsComputed = !0;
        const e = [],
          n = (i, r) => {
            const s = e[e.length - 1];
            return this.getStartLineNumber(s) <= i && this.getEndLineNumber(s) >= r;
          };
        for (let i = 0, r = this._startIndexes.length; i < r; i++) {
          const s = this._startIndexes[i],
            o = this._endIndexes[i];
          if (s > d8e || o > d8e) throw new Error("startLineNumber or endLineNumber must not exceed " + d8e);
          for (; e.length > 0 && !n(s, o);) e.pop();
          const a = e.length > 0 ? e[e.length - 1] : -1;
          e.push(i), this._startIndexes[i] = s + ((a & 255) << 24), this._endIndexes[i] = o + ((a & 65280) << 16);
        }
      }
    }
    get length() {
      return this._startIndexes.length;
    }
    getStartLineNumber(e) {
      return this._startIndexes[e] & d8e;
    }
    getEndLineNumber(e) {
      return this._endIndexes[e] & d8e;
    }
    getType(e) {
      return this._types ? this._types[e] : void 0;
    }
    hasTypes() {
      return !!this._types;
    }
    isCollapsed(e) {
      return this._collapseStates.get(e);
    }
    setCollapsed(e, n) {
      this._collapseStates.set(e, n);
    }
    isUserDefined(e) {
      return this._userDefinedStates.get(e);
    }
    setUserDefined(e, n) {
      return this._userDefinedStates.set(e, n);
    }
    isRecovered(e) {
      return this._recoveredStates.get(e);
    }
    setRecovered(e, n) {
      return this._recoveredStates.set(e, n);
    }
    getSource(e) {
      return this.isUserDefined(e) ? 1 : this.isRecovered(e) ? 2 : 0;
    }
    setSource(e, n) {
      n === 1 ? (this.setUserDefined(e, !0), this.setRecovered(e, !1)) : n === 2 ? (this.setUserDefined(e, !1), this.setRecovered(e, !0)) : (this.setUserDefined(e, !1), this.setRecovered(e, !1));
    }
    setCollapsedAllOfType(e, n) {
      let i = !1;
      if (this._types) for (let r = 0; r < this._types.length; r++) this._types[r] === e && (this.setCollapsed(r, n), i = !0);
      return i;
    }
    toRegion(e) {
      return new OpE(this, e);
    }
    getParentIndex(e) {
      this.ensureParentIndices();
      const n = ((this._startIndexes[e] & ldb) >>> 24) + ((this._endIndexes[e] & ldb) >>> 16);
      return n === adb ? -1 : n;
    }
    contains(e, n) {
      return this.getStartLineNumber(e) <= n && this.getEndLineNumber(e) >= n;
    }
    findIndex(e) {
      let n = 0,
        i = this._startIndexes.length;
      if (i === 0) return -1;
      for (; n < i;) {
        const r = Math.floor((n + i) / 2);
        e < this.getStartLineNumber(r) ? i = r : n = r + 1;
      }
      return n - 1;
    }
    findRange(e) {
      let n = this.findIndex(e);
      if (n >= 0) {
        if (this.getEndLineNumber(n) >= e) return n;
        for (n = this.getParentIndex(n); n !== -1;) {
          if (this.contains(n, e)) return n;
          n = this.getParentIndex(n);
        }
      }
      return -1;
    }
    toString() {
      const e = [];
      for (let n = 0; n < this.length; n++) e[n] = `[${LpE[this.getSource(n)]}${this.isCollapsed(n) ? "+" : "-"}] ${this.getStartLineNumber(n)}/${this.getEndLineNumber(n)}`;
      return e.join(", ");
    }
    toFoldRange(e) {
      return {
        startLineNumber: this._startIndexes[e] & d8e,
        endLineNumber: this._endIndexes[e] & d8e,
        type: this._types ? this._types[e] : void 0,
        isCollapsed: this.isCollapsed(e),
        source: this.getSource(e)
      };
    }
    static fromFoldRanges(e) {
      const n = e.length,
        i = new Uint32Array(n),
        r = new Uint32Array(n);
      let s = [],
        o = !1;
      for (let l = 0; l < n; l++) {
        const c = e[l];
        i[l] = c.startLineNumber, r[l] = c.endLineNumber, s.push(c.type), c.type && (o = !0);
      }
      o || (s = void 0);
      const a = new kpy(i, r, s);
      for (let l = 0; l < n; l++) e[l].isCollapsed && a.setCollapsed(l, !0), a.setSource(l, e[l].source);
      return a;
    }
    static sanitizeAndMerge(e, n, i, r) {
      i = i ?? Number.MAX_VALUE;
      const s = (_, b) => Array.isArray(_) ? y => y < b ? _[y] : void 0 : y => y < b ? _.toFoldRange(y) : void 0,
        o = s(e, e.length),
        a = s(n, n.length);
      let l = 0,
        c = 0,
        u = o(0),
        d = a(0);
      const h = [];
      let p,
        f = 0;
      const g = [];
      for (; u || d;) {
        let _;
        if (d && (!u || u.startLineNumber >= d.startLineNumber)) u && u.startLineNumber === d.startLineNumber ? (d.source === 1 ? _ = d : (_ = u, _.isCollapsed = d.isCollapsed && (u.endLineNumber === d.endLineNumber || !r?.startsInside(u.startLineNumber + 1, u.endLineNumber + 1)), _.source = 0), u = o(++l)) : (_ = d, d.isCollapsed && d.source === 0 && (_.source = 2)), d = a(++c);else {
          let b = c,
            y = d;
          for (;;) {
            if (!y || y.startLineNumber > u.endLineNumber) {
              _ = u;
              break;
            }
            if (y.source === 1 && y.endLineNumber > u.endLineNumber) break;
            y = a(++b);
          }
          u = o(++l);
        }
        if (_) {
          for (; p && p.endLineNumber < _.startLineNumber;) p = h.pop();
          _.endLineNumber > _.startLineNumber && _.startLineNumber > f && _.endLineNumber <= i && (!p || p.endLineNumber >= _.endLineNumber) && (g.push(_), f = _.startLineNumber, p && h.push(p), p = _);
        }
      }
      return g;
    }
  },
  OpE = class {
    constructor(t, e) {
      this.ranges = t, this.index = e;
    }
    get startLineNumber() {
      return this.ranges.getStartLineNumber(this.index);
    }
    get endLineNumber() {
      return this.ranges.getEndLineNumber(this.index);
    }
    get regionIndex() {
      return this.index;
    }
    get parentIndex() {
      return this.ranges.getParentIndex(this.index);
    }
    get isCollapsed() {
      return this.ranges.isCollapsed(this.index);
    }
    containedBy(t) {
      return t.startLineNumber <= this.startLineNumber && t.endLineNumber >= this.endLineNumber;
    }
    containsLine(t) {
      return this.startLineNumber <= t && t <= this.endLineNumber;
    }
    hidesLine(t) {
      return this.startLineNumber < t && t <= this.endLineNumber;
    }
  };
yy();
var FpE = class {
  constructor(t, e) {
    this._updateEventEmitter = new Ze(), this.onDidChange = this._updateEventEmitter.event, this._textModel = t, this._decorationProvider = e, this._regions = new B3e(new Uint32Array(0), new Uint32Array(0)), this._editorDecorationIds = [];
  }
  get regions() {
    return this._regions;
  }
  get textModel() {
    return this._textModel;
  }
  get decorationProvider() {
    return this._decorationProvider;
  }
  toggleCollapseState(t) {
    if (!t.length) return;
    t = t.sort((n, i) => n.regionIndex - i.regionIndex);
    const e = {};
    this._decorationProvider.changeDecorations(n => {
      let i = 0,
        r = -1,
        s = -1;
      const o = a => {
        for (; i < a;) {
          const l = this._regions.getEndLineNumber(i),
            c = this._regions.isCollapsed(i);
          if (l <= r) {
            const u = this.regions.getSource(i) !== 0;
            n.changeDecorationOptions(this._editorDecorationIds[i], this._decorationProvider.getDecorationOption(c, l <= s, u));
          }
          c && l > s && (s = l), i++;
        }
      };
      for (const a of t) {
        const l = a.regionIndex,
          c = this._editorDecorationIds[l];
        if (c && !e[c]) {
          e[c] = !0, o(l);
          const u = !this._regions.isCollapsed(l);
          this._regions.setCollapsed(l, u), r = Math.max(r, this._regions.getEndLineNumber(l));
        }
      }
      o(this._regions.length);
    }), this._updateEventEmitter.fire({
      model: this,
      collapseStateChanged: t
    });
  }
  removeManualRanges(t) {
    const e = new Array(),
      n = i => {
        for (const r of t) if (!(r.startLineNumber > i.endLineNumber || i.startLineNumber > r.endLineNumber)) return !0;
        return !1;
      };
    for (let i = 0; i < this._regions.length; i++) {
      const r = this._regions.toFoldRange(i);
      (r.source === 0 || !n(r)) && e.push(r);
    }
    this.updatePost(B3e.fromFoldRanges(e));
  }
  update(t, e) {
    const n = this._currentFoldedOrManualRanges(e),
      i = B3e.sanitizeAndMerge(t, n, this._textModel.getLineCount(), e);
    this.updatePost(B3e.fromFoldRanges(i));
  }
  updatePost(t) {
    const e = [];
    let n = -1;
    for (let i = 0, r = t.length; i < r; i++) {
      const s = t.getStartLineNumber(i),
        o = t.getEndLineNumber(i),
        a = t.isCollapsed(i),
        l = t.getSource(i) !== 0,
        c = {
          startLineNumber: s,
          startColumn: this._textModel.getLineMaxColumn(s),
          endLineNumber: o,
          endColumn: this._textModel.getLineMaxColumn(o) + 1
        };
      e.push({
        range: c,
        options: this._decorationProvider.getDecorationOption(a, o <= n, l)
      }), a && o > n && (n = o);
    }
    this._decorationProvider.changeDecorations(i => this._editorDecorationIds = i.deltaDecorations(this._editorDecorationIds, e)), this._regions = t, this._updateEventEmitter.fire({
      model: this
    });
  }
  _currentFoldedOrManualRanges(t) {
    const e = [];
    for (let n = 0, i = this._regions.length; n < i; n++) {
      let r = this.regions.isCollapsed(n);
      const s = this.regions.getSource(n);
      if (r || s !== 0) {
        const o = this._regions.toFoldRange(n),
          a = this._textModel.getDecorationRange(this._editorDecorationIds[n]);
        a && (r && t?.startsInside(a.startLineNumber + 1, a.endLineNumber) && (r = !1), e.push({
          startLineNumber: a.startLineNumber,
          endLineNumber: a.endLineNumber,
          type: o.type,
          isCollapsed: r,
          source: s
        }));
      }
    }
    return e;
  }
  getMemento() {
    const t = this._currentFoldedOrManualRanges(),
      e = [],
      n = this._textModel.getLineCount();
    for (let i = 0, r = t.length; i < r; i++) {
      const s = t[i];
      if (s.startLineNumber >= s.endLineNumber || s.startLineNumber < 1 || s.endLineNumber > n) continue;
      const o = this._getLinesChecksum(s.startLineNumber + 1, s.endLineNumber);
      e.push({
        startLineNumber: s.startLineNumber,
        endLineNumber: s.endLineNumber,
        isCollapsed: s.isCollapsed,
        source: s.source,
        checksum: o
      });
    }
    return e.length > 0 ? e : void 0;
  }
  applyMemento(t) {
    if (!Array.isArray(t)) return;
    const e = [],
      n = this._textModel.getLineCount();
    for (const r of t) {
      if (r.startLineNumber >= r.endLineNumber || r.startLineNumber < 1 || r.endLineNumber > n) continue;
      const s = this._getLinesChecksum(r.startLineNumber + 1, r.endLineNumber);
      (!r.checksum || s === r.checksum) && e.push({
        startLineNumber: r.startLineNumber,
        endLineNumber: r.endLineNumber,
        type: void 0,
        isCollapsed: r.isCollapsed ?? !0,
        source: r.source ?? 0
      });
    }
    const i = B3e.sanitizeAndMerge(this._regions, e, n);
    this.updatePost(B3e.fromFoldRanges(i));
  }
  _getLinesChecksum(t, e) {
    return sR(this._textModel.getLineContent(t) + this._textModel.getLineContent(e)) % 1e6;
  }
  dispose() {
    this._decorationProvider.removeDecorations(this._editorDecorationIds);
  }
  getAllRegionsAtLine(t, e) {
    const n = [];
    if (this._regions) {
      let i = this._regions.findRange(t),
        r = 1;
      for (; i >= 0;) {
        const s = this._regions.toRegion(i);
        (!e || e(s, r)) && n.push(s), r++, i = s.parentIndex;
      }
    }
    return n;
  }
  getRegionAtLine(t) {
    if (this._regions) {
      const e = this._regions.findRange(t);
      if (e >= 0) return this._regions.toRegion(e);
    }
    return null;
  }
  getRegionsInside(t, e) {
    const n = [],
      i = t ? t.regionIndex + 1 : 0,
      r = t ? t.endLineNumber : Number.MAX_VALUE;
    if (e && e.length === 2) {
      const s = [];
      for (let o = i, a = this._regions.length; o < a; o++) {
        const l = this._regions.toRegion(o);
        if (this._regions.getStartLineNumber(o) < r) {
          for (; s.length > 0 && !l.containedBy(s[s.length - 1]);) s.pop();
          s.push(l), e(l, s.length) && n.push(l);
        } else break;
      }
    } else for (let s = i, o = this._regions.length; s < o; s++) {
      const a = this._regions.toRegion(s);
      if (this._regions.getStartLineNumber(s) < r) (!e || e(a)) && n.push(a);else break;
    }
    return n;
  }
};
function VFc(t, e, n) {
  const i = [];
  for (const r of n) {
    const s = t.getRegionAtLine(r);
    if (s) {
      const o = !s.isCollapsed;
      if (i.push(s), e > 1) {
        const a = t.getRegionsInside(s, (l, c) => l.isCollapsed !== o && c < e);
        i.push(...a);
      }
    }
  }
  t.toggleCollapseState(i);
}
function B8n(t, e, n = Number.MAX_VALUE, i) {
  const r = [];
  if (i && i.length > 0) for (const s of i) {
    const o = t.getRegionAtLine(s);
    if (o && (o.isCollapsed !== e && r.push(o), n > 1)) {
      const a = t.getRegionsInside(o, (l, c) => l.isCollapsed !== e && c < n);
      r.push(...a);
    }
  } else {
    const s = t.getRegionsInside(null, (o, a) => o.isCollapsed !== e && a < n);
    r.push(...s);
  }
  t.toggleCollapseState(r);
}
function cdb(t, e, n, i) {
  const r = [];
  for (const s of i) {
    const o = t.getAllRegionsAtLine(s, (a, l) => a.isCollapsed !== e && l <= n);
    r.push(...o);
  }
  t.toggleCollapseState(r);
}
function BpE(t, e, n) {
  const i = [];
  for (const r of n) {
    const s = t.getAllRegionsAtLine(r, o => o.isCollapsed !== e);
    s.length > 0 && i.push(s[0]);
  }
  t.toggleCollapseState(i);
}
function UpE(t, e, n, i) {
  const r = (o, a) => a === e && o.isCollapsed !== n && !i.some(l => o.containsLine(l)),
    s = t.getRegionsInside(null, r);
  t.toggleCollapseState(s);
}
function udb(t, e, n) {
  const i = [];
  for (const o of n) {
    const a = t.getAllRegionsAtLine(o, void 0);
    a.length > 0 && i.push(a[0]);
  }
  const r = o => i.every(a => !a.containedBy(o) && !o.containedBy(a)) && o.isCollapsed !== e,
    s = t.getRegionsInside(null, r);
  t.toggleCollapseState(s);
}
function KFc(t, e, n) {
  const i = t.textModel,
    r = t.regions,
    s = [];
  for (let o = r.length - 1; o >= 0; o--) if (n !== r.isCollapsed(o)) {
    const a = r.getStartLineNumber(o);
    e.test(i.getLineContent(a)) && s.push(r.toRegion(o));
  }
  t.toggleCollapseState(s);
}
function YFc(t, e, n) {
  const i = t.regions,
    r = [];
  for (let s = i.length - 1; s >= 0; s--) n !== i.isCollapsed(s) && e === i.getType(s) && r.push(i.toRegion(s));
  t.toggleCollapseState(r);
}
function jpE(t, e) {
  let n = null;
  const i = e.getRegionAtLine(t);
  if (i !== null && (n = i.startLineNumber, t === n)) {
    const r = i.parentIndex;
    r !== -1 ? n = e.regions.getStartLineNumber(r) : n = null;
  }
  return n;
}
function $pE(t, e) {
  let n = e.getRegionAtLine(t);
  if (n !== null && n.startLineNumber === t) {
    if (t !== n.startLineNumber) return n.startLineNumber;
    {
      const i = n.parentIndex;
      let r = 0;
      for (i !== -1 && (r = e.regions.getStartLineNumber(n.parentIndex)); n !== null;) if (n.regionIndex > 0) {
        if (n = e.regions.toRegion(n.regionIndex - 1), n.startLineNumber <= r) return null;
        if (n.parentIndex === i) return n.startLineNumber;
      } else return null;
    }
  } else if (e.regions.length > 0) for (n = e.regions.toRegion(e.regions.length - 1); n !== null;) {
    if (n.startLineNumber < t) return n.startLineNumber;
    n.regionIndex > 0 ? n = e.regions.toRegion(n.regionIndex - 1) : n = null;
  }
  return null;
}
function HpE(t, e) {
  let n = e.getRegionAtLine(t);
  if (n !== null && n.startLineNumber === t) {
    const i = n.parentIndex;
    let r = 0;
    if (i !== -1) r = e.regions.getEndLineNumber(n.parentIndex);else {
      if (e.regions.length === 0) return null;
      r = e.regions.getEndLineNumber(e.regions.length - 1);
    }
    for (; n !== null;) if (n.regionIndex < e.regions.length) {
      if (n = e.regions.toRegion(n.regionIndex + 1), n.startLineNumber >= r) return null;
      if (n.parentIndex === i) return n.startLineNumber;
    } else return null;
  } else if (e.regions.length > 0) for (n = e.regions.toRegion(0); n !== null;) {
    if (n.startLineNumber > t) return n.startLineNumber;
    n.regionIndex < e.regions.length ? n = e.regions.toRegion(n.regionIndex + 1) : n = null;
  }
  return null;
}
E(), p4(), qt(), Ve(), Js(), o1t();
var WpE = class extends at {
  constructor(t) {
    super(), this._foldingModelListener = this._register(new ei()), this._updateEventEmitter = this._register(new Ze()), this._hasLineChanges = !1, this._foldingModel = t, this._foldingModelListener.value = t.onDidChange(e => this.updateHiddenRanges()), this._hiddenRanges = [], t.regions.length && this.updateHiddenRanges();
  }
  get onDidChange() {
    return this._updateEventEmitter.event;
  }
  get hiddenRanges() {
    return this._hiddenRanges;
  }
  notifyChangeModelContent(t) {
    this._hiddenRanges.length && !this._hasLineChanges && (this._hasLineChanges = t.changes.some(e => e.range.endLineNumber !== e.range.startLineNumber || s1t(e.text)[0] !== 0));
  }
  updateHiddenRanges() {
    let t = !1;
    const e = [];
    let n = 0,
      i = 0,
      r = Number.MAX_VALUE,
      s = -1;
    const o = this._foldingModel.regions;
    for (; n < o.length; n++) {
      if (!o.isCollapsed(n)) continue;
      const a = o.getStartLineNumber(n) + 1,
        l = o.getEndLineNumber(n);
      r <= a && l <= s || (!t && i < this._hiddenRanges.length && this._hiddenRanges[i].startLineNumber === a && this._hiddenRanges[i].endLineNumber === l ? (e.push(this._hiddenRanges[i]), i++) : (t = !0, e.push(new zt(a, 1, l, 1))), r = a, s = l);
    }
    (this._hasLineChanges || t || i < this._hiddenRanges.length) && this.applyHiddenRanges(e);
  }
  applyHiddenRanges(t) {
    this._hiddenRanges = t, this._hasLineChanges = !1, this._updateEventEmitter.fire(t);
  }
  hasRanges() {
    return this._hiddenRanges.length > 0;
  }
  isHidden(t) {
    return ddb(this._hiddenRanges, t) !== null;
  }
  adjustSelections(t) {
    let e = !1;
    const n = this._foldingModel.textModel;
    let i = null;
    const r = s => ((!i || !GpE(s, i)) && (i = ddb(this._hiddenRanges, s)), i ? i.startLineNumber - 1 : null);
    for (let s = 0, o = t.length; s < o; s++) {
      let a = t[s];
      const l = r(a.startLineNumber);
      l && (a = a.setStartPosition(l, n.getLineMaxColumn(l)), e = !0);
      const c = r(a.endLineNumber);
      c && (a = a.setEndPosition(c, n.getLineMaxColumn(c)), e = !0), t[s] = a;
    }
    return e;
  }
  dispose() {
    this.hiddenRanges.length > 0 && (this._hiddenRanges = [], this._updateEventEmitter.fire(this._hiddenRanges)), this._foldingModelListener.clear(), super.dispose();
  }
};
function GpE(t, e) {
  return t >= e.startLineNumber && t <= e.endLineNumber;
}
function ddb(t, e) {
  const n = i$e(t, i => e < i.startLineNumber) - 1;
  return n >= 0 && t[n].endLineNumber >= e ? t[n] : null;
}
E(), iXo();
var qpE = 5e3,
  zpE = "indent",
  XFc = class {
    constructor(t, e, n) {
      this.editorModel = t, this.languageConfigurationService = e, this.foldingRangesLimit = n, this.id = zpE;
    }
    dispose() {}
    compute(t) {
      const e = this.languageConfigurationService.getLanguageConfiguration(this.editorModel.getLanguageId()).foldingRules,
        n = e && !!e.offSide,
        i = e && e.markers;
      return Promise.resolve(YpE(this.editorModel, n, i, this.foldingRangesLimit));
    }
  },
  VpE = class {
    constructor(t) {
      this._startIndexes = [], this._endIndexes = [], this._indentOccurrences = [], this._length = 0, this._foldingRangesLimit = t;
    }
    insertFirst(t, e, n) {
      if (t > d8e || e > d8e) return;
      const i = this._length;
      this._startIndexes[i] = t, this._endIndexes[i] = e, this._length++, n < 1e3 && (this._indentOccurrences[n] = (this._indentOccurrences[n] || 0) + 1);
    }
    toIndentRanges(t) {
      const e = this._foldingRangesLimit.limit;
      if (this._length <= e) {
        this._foldingRangesLimit.update(this._length, !1);
        const n = new Uint32Array(this._length),
          i = new Uint32Array(this._length);
        for (let r = this._length - 1, s = 0; r >= 0; r--, s++) n[s] = this._startIndexes[r], i[s] = this._endIndexes[r];
        return new B3e(n, i);
      } else {
        this._foldingRangesLimit.update(this._length, e);
        let n = 0,
          i = this._indentOccurrences.length;
        for (let a = 0; a < this._indentOccurrences.length; a++) {
          const l = this._indentOccurrences[a];
          if (l) {
            if (l + n > e) {
              i = a;
              break;
            }
            n += l;
          }
        }
        const r = t.getOptions().tabSize,
          s = new Uint32Array(e),
          o = new Uint32Array(e);
        for (let a = this._length - 1, l = 0; a >= 0; a--) {
          const c = this._startIndexes[a],
            u = t.getLineContent(c),
            d = mAr(u, r);
          (d < i || d === i && n++ < e) && (s[l] = c, o[l] = this._endIndexes[a], l++);
        }
        return new B3e(s, o);
      }
    }
  },
  KpE = {
    limit: qpE,
    update: () => {}
  };
function YpE(t, e, n, i = KpE) {
  const r = t.getOptions().tabSize,
    s = new VpE(i);
  let o;
  n && (o = new RegExp(`(${n.start.source})|(?:${n.end.source})`));
  const a = [],
    l = t.getLineCount() + 1;
  a.push({
    indent: -1,
    endAbove: l,
    line: l
  });
  for (let c = t.getLineCount(); c > 0; c--) {
    const u = t.getLineContent(c),
      d = mAr(u, r);
    let h = a[a.length - 1];
    if (d === -1) {
      e && (h.endAbove = c);
      continue;
    }
    let p;
    if (o && (p = u.match(o))) if (p[1]) {
      let f = a.length - 1;
      for (; f > 0 && a[f].indent !== -2;) f--;
      if (f > 0) {
        a.length = f + 1, h = a[f], s.insertFirst(c, h.line, d), h.line = c, h.indent = d, h.endAbove = c;
        continue;
      }
    } else {
      a.push({
        indent: -2,
        endAbove: c,
        line: c
      });
      continue;
    }
    if (h.indent > d) {
      do a.pop(), h = a[a.length - 1]; while (h.indent > d);
      const f = h.endAbove - 1;
      f - c >= 1 && s.insertFirst(c, f, d);
    }
    h.indent === d ? h.endAbove = c : a.push({
      indent: d,
      endAbove: c,
      line: c
    });
  }
  return s.toIndentRanges(t);
}
Lt(), Vi(), E(), vs(), AC(), Lt(), Ip(), v_(), jl(), na();
var XpE = bn("editor.foldBackground", {
  light: lu(y6e, .3),
  dark: lu(y6e, .3),
  hcDark: null,
  hcLight: null
}, D(1139, null), !0);
bn("editor.foldPlaceholderForeground", {
  light: "#808080",
  dark: "#808080",
  hcDark: null,
  hcLight: null
}, D(1140, null)), bn("editorGutter.foldingControlForeground", i_n, D(1141, null));
var Oqs = Xa("folding-expanded", yt.chevronDown, D(1142, null)),
  Fqs = Xa("folding-collapsed", yt.chevronRight, D(1143, null)),
  hdb = Xa("folding-manual-collapsed", Fqs, D(1144, null)),
  pdb = Xa("folding-manual-expanded", Oqs, D(1145, null)),
  QFc = {
    color: jI(XpE),
    position: 1
  },
  U8n = D(1146, null),
  Bqs = D(1147, null),
  QEe = class DIe {
    constructor(e, n) {
      this.editor = e, this.reactiveStorageService = n, this.showFoldingControls = "mouseover", this.showFoldingHighlights = !0;
    }
    getDecorationOption(e, n, i) {
      return n ? DIe.HIDDEN_RANGE_DECORATION : this.showFoldingControls === "never" ? e ? this.showFoldingHighlights ? DIe.NO_CONTROLS_COLLAPSED_HIGHLIGHTED_RANGE_DECORATION : DIe.NO_CONTROLS_COLLAPSED_RANGE_DECORATION : DIe.NO_CONTROLS_EXPANDED_RANGE_DECORATION : e ? i ? this.showFoldingHighlights ? DIe.MANUALLY_COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION : DIe.MANUALLY_COLLAPSED_VISUAL_DECORATION : this.showFoldingHighlights ? DIe.COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION : DIe.COLLAPSED_VISUAL_DECORATION : this.showFoldingControls === "mouseover" ? i ? DIe.MANUALLY_EXPANDED_AUTO_HIDE_VISUAL_DECORATION : DIe.EXPANDED_AUTO_HIDE_VISUAL_DECORATION : i ? DIe.MANUALLY_EXPANDED_VISUAL_DECORATION : DIe.EXPANDED_VISUAL_DECORATION;
    }
    changeDecorations(e) {
      return this.editor.changeDecorations(e);
    }
    removeDecorations(e) {
      this.editor.removeDecorations(e);
    }
  };
QEe.COLLAPSED_VISUAL_DECORATION = eg.register({
  description: "folding-collapsed-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  isWholeLine: !0,
  linesDecorationsTooltip: U8n,
  firstLineDecorationClassName: ni.asClassName(Fqs)
}), QEe.COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION = eg.register({
  description: "folding-collapsed-highlighted-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  className: "folded-background",
  minimap: QFc,
  isWholeLine: !0,
  linesDecorationsTooltip: U8n,
  firstLineDecorationClassName: ni.asClassName(Fqs)
}), QEe.MANUALLY_COLLAPSED_VISUAL_DECORATION = eg.register({
  description: "folding-manually-collapsed-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  isWholeLine: !0,
  linesDecorationsTooltip: U8n,
  firstLineDecorationClassName: ni.asClassName(hdb)
}), QEe.MANUALLY_COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION = eg.register({
  description: "folding-manually-collapsed-highlighted-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  className: "folded-background",
  minimap: QFc,
  isWholeLine: !0,
  linesDecorationsTooltip: U8n,
  firstLineDecorationClassName: ni.asClassName(hdb)
}), QEe.NO_CONTROLS_COLLAPSED_RANGE_DECORATION = eg.register({
  description: "folding-no-controls-range-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  isWholeLine: !0,
  linesDecorationsTooltip: U8n
}), QEe.NO_CONTROLS_COLLAPSED_HIGHLIGHTED_RANGE_DECORATION = eg.register({
  description: "folding-no-controls-range-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  className: "folded-background",
  minimap: QFc,
  isWholeLine: !0,
  linesDecorationsTooltip: U8n
}), QEe.EXPANDED_VISUAL_DECORATION = eg.register({
  description: "folding-expanded-visual-decoration",
  stickiness: 1,
  isWholeLine: !0,
  firstLineDecorationClassName: "alwaysShowFoldIcons " + ni.asClassName(Oqs),
  linesDecorationsTooltip: Bqs
}), QEe.EXPANDED_AUTO_HIDE_VISUAL_DECORATION = eg.register({
  description: "folding-expanded-auto-hide-visual-decoration",
  stickiness: 1,
  isWholeLine: !0,
  firstLineDecorationClassName: ni.asClassName(Oqs),
  linesDecorationsTooltip: Bqs
}), QEe.MANUALLY_EXPANDED_VISUAL_DECORATION = eg.register({
  description: "folding-manually-expanded-visual-decoration",
  stickiness: 0,
  isWholeLine: !0,
  firstLineDecorationClassName: "alwaysShowFoldIcons " + ni.asClassName(pdb),
  linesDecorationsTooltip: Bqs
}), QEe.MANUALLY_EXPANDED_AUTO_HIDE_VISUAL_DECORATION = eg.register({
  description: "folding-manually-expanded-auto-hide-visual-decoration",
  stickiness: 0,
  isWholeLine: !0,
  firstLineDecorationClassName: ni.asClassName(pdb),
  linesDecorationsTooltip: Bqs
}), QEe.NO_CONTROLS_EXPANDED_RANGE_DECORATION = eg.register({
  description: "folding-no-controls-range-decoration",
  stickiness: 0,
  isWholeLine: !0
}), QEe.HIDDEN_RANGE_DECORATION = eg.register({
  description: "folding-hidden-range-decoration",
  stickiness: 1
});
var QpE = QEe;
E(), bi(), Ve();
var ZpE = {},
  JpE = "syntax",
  ZFc = class {
    constructor(t, e, n, i, r) {
      this.editorModel = t, this.providers = e, this.handleFoldingRangesChange = n, this.foldingRangesLimit = i, this.fallbackRangeProvider = r, this.id = JpE, this.disposables = new Pt(), r && this.disposables.add(r);
      for (const s of e) typeof s.onDidChange == "function" && this.disposables.add(s.onDidChange(n));
    }
    compute(t) {
      return emE(this.providers, this.editorModel, t).then(e => this.editorModel.isDisposed() ? null : e ? nmE(e, this.foldingRangesLimit) : this.fallbackRangeProvider?.compute(t) ?? null);
    }
    dispose() {
      this.disposables.dispose();
    }
  };
function emE(t, e, n) {
  let i = null;
  const r = t.map((s, o) => Promise.resolve(s.provideFoldingRanges(e, ZpE, n)).then(a => {
    if (!n.isCancellationRequested && Array.isArray(a)) {
      Array.isArray(i) || (i = []);
      const l = e.getLineCount();
      for (const c of a) c.start > 0 && c.end > c.start && c.end <= l && i.push({
        start: c.start,
        end: c.end,
        rank: o,
        kind: c.kind
      });
    }
  }, aP));
  return Promise.all(r).then(s => i);
}
var tmE = class {
  constructor(t) {
    this._startIndexes = [], this._endIndexes = [], this._nestingLevels = [], this._nestingLevelCounts = [], this._types = [], this._length = 0, this._foldingRangesLimit = t;
  }
  add(t, e, n, i) {
    if (t > d8e || e > d8e) return;
    const r = this._length;
    this._startIndexes[r] = t, this._endIndexes[r] = e, this._nestingLevels[r] = i, this._types[r] = n, this._length++, i < 30 && (this._nestingLevelCounts[i] = (this._nestingLevelCounts[i] || 0) + 1);
  }
  toIndentRanges() {
    const t = this._foldingRangesLimit.limit;
    if (this._length <= t) {
      this._foldingRangesLimit.update(this._length, !1);
      const e = new Uint32Array(this._length),
        n = new Uint32Array(this._length);
      for (let i = 0; i < this._length; i++) e[i] = this._startIndexes[i], n[i] = this._endIndexes[i];
      return new B3e(e, n, this._types);
    } else {
      this._foldingRangesLimit.update(this._length, t);
      let e = 0,
        n = this._nestingLevelCounts.length;
      for (let o = 0; o < this._nestingLevelCounts.length; o++) {
        const a = this._nestingLevelCounts[o];
        if (a) {
          if (a + e > t) {
            n = o;
            break;
          }
          e += a;
        }
      }
      const i = new Uint32Array(t),
        r = new Uint32Array(t),
        s = [];
      for (let o = 0, a = 0; o < this._length; o++) {
        const l = this._nestingLevels[o];
        (l < n || l === n && e++ < t) && (i[a] = this._startIndexes[o], r[a] = this._endIndexes[o], s[a] = this._types[o], a++);
      }
      return new B3e(i, r, s);
    }
  }
};
function nmE(t, e) {
  const n = t.sort((o, a) => {
      let l = o.start - a.start;
      return l === 0 && (l = o.rank - a.rank), l;
    }),
    i = new tmE(e);
  let r;
  const s = [];
  for (const o of n) if (!r) r = o, i.add(o.start, o.end, o.kind && o.kind.value, s.length);else if (o.start > r.start) if (o.end <= r.end) s.push(r), r = o, i.add(o.start, o.end, o.kind && o.kind.value, s.length);else {
    if (o.start > r.end) {
      do r = s.pop(); while (r && o.start > r.end);
      r && s.push(r), r = o;
    }
    i.add(o.start, o.end, o.kind && o.kind.value, s.length);
  }
  return i.toIndentRanges();
}
Gs(), MHe(), GN(), Bf(), qt(), ds(), Sn(), Ep(), ur(), Ja();