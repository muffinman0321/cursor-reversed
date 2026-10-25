var DTb = class {
  constructor(e, t) {
    this._updateEventEmitter = new be(), this.onDidChange = this._updateEventEmitter.event, this._textModel = e, this._decorationProvider = t, this._regions = new Gpe(new Uint32Array(0), new Uint32Array(0)), this._editorDecorationIds = [];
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
  toggleCollapseState(e) {
    if (!e.length) return;
    e = e.sort((n, i) => n.regionIndex - i.regionIndex);
    const t = {};
    this._decorationProvider.changeDecorations(n => {
      let i = 0,
        r = -1,
        s = -1;
      const o = a => {
        for (; i < a;) {
          const c = this._regions.getEndLineNumber(i),
            l = this._regions.isCollapsed(i);
          if (c <= r) {
            const u = this.regions.getSource(i) !== 0;
            n.changeDecorationOptions(this._editorDecorationIds[i], this._decorationProvider.getDecorationOption(l, c <= s, u));
          }
          l && c > s && (s = c), i++;
        }
      };
      for (const a of e) {
        const c = a.regionIndex,
          l = this._editorDecorationIds[c];
        if (l && !t[l]) {
          t[l] = !0, o(c);
          const u = !this._regions.isCollapsed(c);
          this._regions.setCollapsed(c, u), r = Math.max(r, this._regions.getEndLineNumber(c));
        }
      }
      o(this._regions.length);
    }), this._updateEventEmitter.fire({
      model: this,
      collapseStateChanged: e
    });
  }
  removeManualRanges(e) {
    const t = new Array(),
      n = i => {
        for (const r of e) if (!(r.startLineNumber > i.endLineNumber || i.startLineNumber > r.endLineNumber)) return !0;
        return !1;
      };
    for (let i = 0; i < this._regions.length; i++) {
      const r = this._regions.toFoldRange(i);
      (r.source === 0 || !n(r)) && t.push(r);
    }
    this.updatePost(Gpe.fromFoldRanges(t));
  }
  update(e, t) {
    const n = this._currentFoldedOrManualRanges(t),
      i = Gpe.sanitizeAndMerge(e, n, this._textModel.getLineCount(), t);
    this.updatePost(Gpe.fromFoldRanges(i));
  }
  updatePost(e) {
    const t = [];
    let n = -1;
    for (let i = 0, r = e.length; i < r; i++) {
      const s = e.getStartLineNumber(i),
        o = e.getEndLineNumber(i),
        a = e.isCollapsed(i),
        c = e.getSource(i) !== 0,
        l = {
          startLineNumber: s,
          startColumn: this._textModel.getLineMaxColumn(s),
          endLineNumber: o,
          endColumn: this._textModel.getLineMaxColumn(o) + 1
        };
      t.push({
        range: l,
        options: this._decorationProvider.getDecorationOption(a, o <= n, c)
      }), a && o > n && (n = o);
    }
    this._decorationProvider.changeDecorations(i => this._editorDecorationIds = i.deltaDecorations(this._editorDecorationIds, t)), this._regions = e, this._updateEventEmitter.fire({
      model: this
    });
  }
  _currentFoldedOrManualRanges(e) {
    const t = [];
    for (let n = 0, i = this._regions.length; n < i; n++) {
      let r = this.regions.isCollapsed(n);
      const s = this.regions.getSource(n);
      if (r || s !== 0) {
        const o = this._regions.toFoldRange(n),
          a = this._textModel.getDecorationRange(this._editorDecorationIds[n]);
        a && (r && e?.startsInside(a.startLineNumber + 1, a.endLineNumber) && (r = !1), t.push({
          startLineNumber: a.startLineNumber,
          endLineNumber: a.endLineNumber,
          type: o.type,
          isCollapsed: r,
          source: s
        }));
      }
    }
    return t;
  }
  getMemento() {
    const e = this._currentFoldedOrManualRanges(),
      t = [],
      n = this._textModel.getLineCount();
    for (let i = 0, r = e.length; i < r; i++) {
      const s = e[i];
      if (s.startLineNumber >= s.endLineNumber || s.startLineNumber < 1 || s.endLineNumber > n) continue;
      const o = this._getLinesChecksum(s.startLineNumber + 1, s.endLineNumber);
      t.push({
        startLineNumber: s.startLineNumber,
        endLineNumber: s.endLineNumber,
        isCollapsed: s.isCollapsed,
        source: s.source,
        checksum: o
      });
    }
    return t.length > 0 ? t : void 0;
  }
  applyMemento(e) {
    if (!Array.isArray(e)) return;
    const t = [],
      n = this._textModel.getLineCount();
    for (const r of e) {
      if (r.startLineNumber >= r.endLineNumber || r.startLineNumber < 1 || r.endLineNumber > n) continue;
      const s = this._getLinesChecksum(r.startLineNumber + 1, r.endLineNumber);
      (!r.checksum || s === r.checksum) && t.push({
        startLineNumber: r.startLineNumber,
        endLineNumber: r.endLineNumber,
        type: void 0,
        isCollapsed: r.isCollapsed ?? !0,
        source: r.source ?? 0
      });
    }
    const i = Gpe.sanitizeAndMerge(this._regions, t, n);
    this.updatePost(Gpe.fromFoldRanges(i));
  }
  _getLinesChecksum(e, t) {
    return vC(this._textModel.getLineContent(e) + this._textModel.getLineContent(t)) % 1e6;
  }
  dispose() {
    this._decorationProvider.removeDecorations(this._editorDecorationIds);
  }
  getAllRegionsAtLine(e, t) {
    const n = [];
    if (this._regions) {
      let i = this._regions.findRange(e),
        r = 1;
      for (; i >= 0;) {
        const s = this._regions.toRegion(i);
        (!t || t(s, r)) && n.push(s), r++, i = s.parentIndex;
      }
    }
    return n;
  }
  getRegionAtLine(e) {
    if (this._regions) {
      const t = this._regions.findRange(e);
      if (t >= 0) return this._regions.toRegion(t);
    }
    return null;
  }
  getRegionsInside(e, t) {
    const n = [],
      i = e ? e.regionIndex + 1 : 0,
      r = e ? e.endLineNumber : Number.MAX_VALUE;
    if (t && t.length === 2) {
      const s = [];
      for (let o = i, a = this._regions.length; o < a; o++) {
        const c = this._regions.toRegion(o);
        if (this._regions.getStartLineNumber(o) < r) {
          for (; s.length > 0 && !c.containedBy(s[s.length - 1]);) s.pop();
          s.push(c), t(c, s.length) && n.push(c);
        } else break;
      }
    } else for (let s = i, o = this._regions.length; s < o; s++) {
      const a = this._regions.toRegion(s);
      if (this._regions.getStartLineNumber(s) < r) (!t || t(a)) && n.push(a);else break;
    }
    return n;
  }
};
function Pqo(e, t, n) {
  const i = [];
  for (const r of n) {
    const s = e.getRegionAtLine(r);
    if (s) {
      const o = !s.isCollapsed;
      if (i.push(s), t > 1) {
        const a = e.getRegionsInside(s, (c, l) => c.isCollapsed !== o && l < t);
        i.push(...a);
      }
    }
  }
  e.toggleCollapseState(i);
}
function wQt(e, t, n = Number.MAX_VALUE, i) {
  const r = [];
  if (i && i.length > 0) for (const s of i) {
    const o = e.getRegionAtLine(s);
    if (o && (o.isCollapsed !== t && r.push(o), n > 1)) {
      const a = e.getRegionsInside(o, (c, l) => c.isCollapsed !== t && l < n);
      r.push(...a);
    }
  } else {
    const s = e.getRegionsInside(null, (o, a) => o.isCollapsed !== t && a < n);
    r.push(...s);
  }
  e.toggleCollapseState(r);
}
function QMp(e, t, n, i) {
  const r = [];
  for (const s of i) {
    const o = e.getAllRegionsAtLine(s, (a, c) => a.isCollapsed !== t && c <= n);
    r.push(...o);
  }
  e.toggleCollapseState(r);
}
function PTb(e, t, n) {
  const i = [];
  for (const r of n) {
    const s = e.getAllRegionsAtLine(r, o => o.isCollapsed !== t);
    s.length > 0 && i.push(s[0]);
  }
  e.toggleCollapseState(i);
}
function LTb(e, t, n, i) {
  const r = (o, a) => a === t && o.isCollapsed !== n && !i.some(c => o.containsLine(c)),
    s = e.getRegionsInside(null, r);
  e.toggleCollapseState(s);
}
function JMp(e, t, n) {
  const i = [];
  for (const o of n) {
    const a = e.getAllRegionsAtLine(o, void 0);
    a.length > 0 && i.push(a[0]);
  }
  const r = o => i.every(a => !a.containedBy(o) && !o.containedBy(a)) && o.isCollapsed !== t,
    s = e.getRegionsInside(null, r);
  e.toggleCollapseState(s);
}
function Lqo(e, t, n) {
  const i = e.textModel,
    r = e.regions,
    s = [];
  for (let o = r.length - 1; o >= 0; o--) if (n !== r.isCollapsed(o)) {
    const a = r.getStartLineNumber(o);
    t.test(i.getLineContent(a)) && s.push(r.toRegion(o));
  }
  e.toggleCollapseState(s);
}
function Nqo(e, t, n) {
  const i = e.regions,
    r = [];
  for (let s = i.length - 1; s >= 0; s--) n !== i.isCollapsed(s) && t === i.getType(s) && r.push(i.toRegion(s));
  e.toggleCollapseState(r);
}
function NTb(e, t) {
  let n = null;
  const i = t.getRegionAtLine(e);
  if (i !== null && (n = i.startLineNumber, e === n)) {
    const r = i.parentIndex;
    r !== -1 ? n = t.regions.getStartLineNumber(r) : n = null;
  }
  return n;
}
function OTb(e, t) {
  let n = t.getRegionAtLine(e);
  if (n !== null && n.startLineNumber === e) {
    if (e !== n.startLineNumber) return n.startLineNumber;
    {
      const i = n.parentIndex;
      let r = 0;
      for (i !== -1 && (r = t.regions.getStartLineNumber(n.parentIndex)); n !== null;) if (n.regionIndex > 0) {
        if (n = t.regions.toRegion(n.regionIndex - 1), n.startLineNumber <= r) return null;
        if (n.parentIndex === i) return n.startLineNumber;
      } else return null;
    }
  } else if (t.regions.length > 0) for (n = t.regions.toRegion(t.regions.length - 1); n !== null;) {
    if (n.startLineNumber < e) return n.startLineNumber;
    n.regionIndex > 0 ? n = t.regions.toRegion(n.regionIndex - 1) : n = null;
  }
  return null;
}
function FTb(e, t) {
  let n = t.getRegionAtLine(e);
  if (n !== null && n.startLineNumber === e) {
    const i = n.parentIndex;
    let r = 0;
    if (i !== -1) r = t.regions.getEndLineNumber(n.parentIndex);else {
      if (t.regions.length === 0) return null;
      r = t.regions.getEndLineNumber(t.regions.length - 1);
    }
    for (; n !== null;) if (n.regionIndex < t.regions.length) {
      if (n = t.regions.toRegion(n.regionIndex + 1), n.startLineNumber >= r) return null;
      if (n.parentIndex === i) return n.startLineNumber;
    } else return null;
  } else if (t.regions.length > 0) for (n = t.regions.toRegion(0); n !== null;) {
    if (n.startLineNumber > e) return n.startLineNumber;
    n.regionIndex < t.regions.length ? n = t.regions.toRegion(n.regionIndex + 1) : n = null;
  }
  return null;
}
I(), HT(), Ct(), we(), rr(), NYe();
var BTb = class extends Ee {
  constructor(e) {
    super(), this._foldingModelListener = this._register(new on()), this._updateEventEmitter = this._register(new be()), this._hasLineChanges = !1, this._foldingModel = e, this._foldingModelListener.value = e.onDidChange(t => this.updateHiddenRanges()), this._hiddenRanges = [], e.regions.length && this.updateHiddenRanges();
  }
  get onDidChange() {
    return this._updateEventEmitter.event;
  }
  get hiddenRanges() {
    return this._hiddenRanges;
  }
  notifyChangeModelContent(e) {
    this._hiddenRanges.length && !this._hasLineChanges && (this._hasLineChanges = e.changes.some(t => t.range.endLineNumber !== t.range.startLineNumber || LYe(t.text)[0] !== 0));
  }
  updateHiddenRanges() {
    let e = !1;
    const t = [];
    let n = 0,
      i = 0,
      r = Number.MAX_VALUE,
      s = -1;
    const o = this._foldingModel.regions;
    for (; n < o.length; n++) {
      if (!o.isCollapsed(n)) continue;
      const a = o.getStartLineNumber(n) + 1,
        c = o.getEndLineNumber(n);
      r <= a && c <= s || (!e && i < this._hiddenRanges.length && this._hiddenRanges[i].startLineNumber === a && this._hiddenRanges[i].endLineNumber === c ? (t.push(this._hiddenRanges[i]), i++) : (e = !0, t.push(new _t(a, 1, c, 1))), r = a, s = c);
    }
    (this._hasLineChanges || e || i < this._hiddenRanges.length) && this.applyHiddenRanges(t);
  }
  applyHiddenRanges(e) {
    this._hiddenRanges = e, this._hasLineChanges = !1, this._updateEventEmitter.fire(e);
  }
  hasRanges() {
    return this._hiddenRanges.length > 0;
  }
  isHidden(e) {
    return eDp(this._hiddenRanges, e) !== null;
  }
  adjustSelections(e) {
    let t = !1;
    const n = this._foldingModel.textModel;
    let i = null;
    const r = s => ((!i || !UTb(s, i)) && (i = eDp(this._hiddenRanges, s)), i ? i.startLineNumber - 1 : null);
    for (let s = 0, o = e.length; s < o; s++) {
      let a = e[s];
      const c = r(a.startLineNumber);
      c && (a = a.setStartPosition(c, n.getLineMaxColumn(c)), t = !0);
      const l = r(a.endLineNumber);
      l && (a = a.setEndPosition(l, n.getLineMaxColumn(l)), t = !0), e[s] = a;
    }
    return t;
  }
  dispose() {
    this.hiddenRanges.length > 0 && (this._hiddenRanges = [], this._updateEventEmitter.fire(this._hiddenRanges)), this._foldingModelListener.clear(), super.dispose();
  }
};
function UTb(e, t) {
  return e >= t.startLineNumber && e <= t.endLineNumber;
}
function eDp(e, t) {
  const n = Lfe(e, i => t < i.startLineNumber) - 1;
  return n >= 0 && e[n].endLineNumber >= t ? e[n] : null;
}
I(), Tas();
var $Tb = 5e3,
  HTb = "indent",
  Oqo = class {
    constructor(e, t, n) {
      this.editorModel = e, this.languageConfigurationService = t, this.foldingRangesLimit = n, this.id = HTb;
    }
    dispose() {}
    compute(e) {
      const t = this.languageConfigurationService.getLanguageConfiguration(this.editorModel.getLanguageId()).foldingRules,
        n = t && !!t.offSide,
        i = t && t.markers;
      return Promise.resolve(jTb(this.editorModel, n, i, this.foldingRangesLimit));
    }
  },
  WTb = class {
    constructor(e) {
      this._startIndexes = [], this._endIndexes = [], this._indentOccurrences = [], this._length = 0, this._foldingRangesLimit = e;
    }
    insertFirst(e, t, n) {
      if (e > dIe || t > dIe) return;
      const i = this._length;
      this._startIndexes[i] = e, this._endIndexes[i] = t, this._length++, n < 1e3 && (this._indentOccurrences[n] = (this._indentOccurrences[n] || 0) + 1);
    }
    toIndentRanges(e) {
      const t = this._foldingRangesLimit.limit;
      if (this._length <= t) {
        this._foldingRangesLimit.update(this._length, !1);
        const n = new Uint32Array(this._length),
          i = new Uint32Array(this._length);
        for (let r = this._length - 1, s = 0; r >= 0; r--, s++) n[s] = this._startIndexes[r], i[s] = this._endIndexes[r];
        return new Gpe(n, i);
      } else {
        this._foldingRangesLimit.update(this._length, t);
        let n = 0,
          i = this._indentOccurrences.length;
        for (let a = 0; a < this._indentOccurrences.length; a++) {
          const c = this._indentOccurrences[a];
          if (c) {
            if (c + n > t) {
              i = a;
              break;
            }
            n += c;
          }
        }
        const r = e.getOptions().tabSize,
          s = new Uint32Array(t),
          o = new Uint32Array(t);
        for (let a = this._length - 1, c = 0; a >= 0; a--) {
          const l = this._startIndexes[a],
            u = e.getLineContent(l),
            h = Uwi(u, r);
          (h < i || h === i && n++ < t) && (s[c] = l, o[c] = this._endIndexes[a], c++);
        }
        return new Gpe(s, o);
      }
    }
  },
  GTb = {
    limit: $Tb,
    update: () => {}
  };
function jTb(e, t, n, i = GTb) {
  const r = e.getOptions().tabSize,
    s = new WTb(i);
  let o;
  n && (o = new RegExp(`(${n.start.source})|(?:${n.end.source})`));
  const a = [],
    c = e.getLineCount() + 1;
  a.push({
    indent: -1,
    endAbove: c,
    line: c
  });
  for (let l = e.getLineCount(); l > 0; l--) {
    const u = e.getLineContent(l),
      h = Uwi(u, r);
    let p = a[a.length - 1];
    if (h === -1) {
      t && (p.endAbove = l);
      continue;
    }
    let g;
    if (o && (g = u.match(o))) if (g[1]) {
      let f = a.length - 1;
      for (; f > 0 && a[f].indent !== -2;) f--;
      if (f > 0) {
        a.length = f + 1, p = a[f], s.insertFirst(l, p.line, h), p.line = l, p.indent = h, p.endAbove = l;
        continue;
      }
    } else {
      a.push({
        indent: -2,
        endAbove: l,
        line: l
      });
      continue;
    }
    if (p.indent > h) {
      do a.pop(), p = a[a.length - 1]; while (p.indent > h);
      const f = p.endAbove - 1;
      f - l >= 1 && s.insertFirst(l, f, h);
    }
    p.indent === h ? p.endAbove = l : a.push({
      indent: h,
      endAbove: l,
      line: l
    });
  }
  return s.toIndentRanges(e);
}
ut(), dn(), I(), Si(), Av(), ut(), oc(), hh(), us(), Ar();
var VTb = Nt("editor.foldBackground", {
  light: pa(nve, .3),
  dark: pa(nve, .3),
  hcDark: null,
  hcLight: null
}, k(1139, null), !0);
Nt("editor.foldPlaceholderForeground", {
  light: "#808080",
  dark: "#808080",
  hcDark: null,
  hcLight: null
}, k(1140, null)), Nt("editorGutter.foldingControlForeground", X3t, k(1141, null));
var dHn = Fi("folding-expanded", Oe.chevronDown, k(1142, null)),
  hHn = Fi("folding-collapsed", Oe.chevronRight, k(1143, null)),
  tDp = Fi("folding-manual-collapsed", hHn, k(1144, null)),
  nDp = Fi("folding-manual-expanded", dHn, k(1145, null)),
  Fqo = {
    color: jS(VTb),
    position: 1
  },
  CQt = k(1146, null),
  Mgr = k(1147, null),
  jpe = class sge {
    constructor(t, n) {
      this.editor = t, this.reactiveStorageService = n, this.showFoldingControls = "mouseover", this.showFoldingHighlights = !0;
    }
    getDecorationOption(t, n, i) {
      return n ? sge.HIDDEN_RANGE_DECORATION : this.showFoldingControls === "never" ? t ? this.showFoldingHighlights ? sge.NO_CONTROLS_COLLAPSED_HIGHLIGHTED_RANGE_DECORATION : sge.NO_CONTROLS_COLLAPSED_RANGE_DECORATION : sge.NO_CONTROLS_EXPANDED_RANGE_DECORATION : t ? i ? this.showFoldingHighlights ? sge.MANUALLY_COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION : sge.MANUALLY_COLLAPSED_VISUAL_DECORATION : this.showFoldingHighlights ? sge.COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION : sge.COLLAPSED_VISUAL_DECORATION : this.showFoldingControls === "mouseover" ? i ? sge.MANUALLY_EXPANDED_AUTO_HIDE_VISUAL_DECORATION : sge.EXPANDED_AUTO_HIDE_VISUAL_DECORATION : i ? sge.MANUALLY_EXPANDED_VISUAL_DECORATION : sge.EXPANDED_VISUAL_DECORATION;
    }
    changeDecorations(t) {
      return this.editor.changeDecorations(t);
    }
    removeDecorations(t) {
      this.editor.removeDecorations(t);
    }
  };
jpe.COLLAPSED_VISUAL_DECORATION = Zd.register({
  description: "folding-collapsed-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  isWholeLine: !0,
  linesDecorationsTooltip: CQt,
  firstLineDecorationClassName: Ft.asClassName(hHn)
}), jpe.COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION = Zd.register({
  description: "folding-collapsed-highlighted-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  className: "folded-background",
  minimap: Fqo,
  isWholeLine: !0,
  linesDecorationsTooltip: CQt,
  firstLineDecorationClassName: Ft.asClassName(hHn)
}), jpe.MANUALLY_COLLAPSED_VISUAL_DECORATION = Zd.register({
  description: "folding-manually-collapsed-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  isWholeLine: !0,
  linesDecorationsTooltip: CQt,
  firstLineDecorationClassName: Ft.asClassName(tDp)
}), jpe.MANUALLY_COLLAPSED_HIGHLIGHTED_VISUAL_DECORATION = Zd.register({
  description: "folding-manually-collapsed-highlighted-visual-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  className: "folded-background",
  minimap: Fqo,
  isWholeLine: !0,
  linesDecorationsTooltip: CQt,
  firstLineDecorationClassName: Ft.asClassName(tDp)
}), jpe.NO_CONTROLS_COLLAPSED_RANGE_DECORATION = Zd.register({
  description: "folding-no-controls-range-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  isWholeLine: !0,
  linesDecorationsTooltip: CQt
}), jpe.NO_CONTROLS_COLLAPSED_HIGHLIGHTED_RANGE_DECORATION = Zd.register({
  description: "folding-no-controls-range-decoration",
  stickiness: 0,
  afterContentClassName: "inline-folded",
  className: "folded-background",
  minimap: Fqo,
  isWholeLine: !0,
  linesDecorationsTooltip: CQt
}), jpe.EXPANDED_VISUAL_DECORATION = Zd.register({
  description: "folding-expanded-visual-decoration",
  stickiness: 1,
  isWholeLine: !0,
  firstLineDecorationClassName: "alwaysShowFoldIcons " + Ft.asClassName(dHn),
  linesDecorationsTooltip: Mgr
}), jpe.EXPANDED_AUTO_HIDE_VISUAL_DECORATION = Zd.register({
  description: "folding-expanded-auto-hide-visual-decoration",
  stickiness: 1,
  isWholeLine: !0,
  firstLineDecorationClassName: Ft.asClassName(dHn),
  linesDecorationsTooltip: Mgr
}), jpe.MANUALLY_EXPANDED_VISUAL_DECORATION = Zd.register({
  description: "folding-manually-expanded-visual-decoration",
  stickiness: 0,
  isWholeLine: !0,
  firstLineDecorationClassName: "alwaysShowFoldIcons " + Ft.asClassName(nDp),
  linesDecorationsTooltip: Mgr
}), jpe.MANUALLY_EXPANDED_AUTO_HIDE_VISUAL_DECORATION = Zd.register({
  description: "folding-manually-expanded-auto-hide-visual-decoration",
  stickiness: 0,
  isWholeLine: !0,
  firstLineDecorationClassName: Ft.asClassName(nDp),
  linesDecorationsTooltip: Mgr
}), jpe.NO_CONTROLS_EXPANDED_RANGE_DECORATION = Zd.register({
  description: "folding-no-controls-range-decoration",
  stickiness: 0,
  isWholeLine: !0
}), jpe.HIDDEN_RANGE_DECORATION = Zd.register({
  description: "folding-hidden-range-decoration",
  stickiness: 1
});
var qTb = jpe;
I(), ii(), we();
var zTb = {},
  KTb = "syntax",
  Bqo = class {
    constructor(e, t, n, i, r) {
      this.editorModel = e, this.providers = t, this.handleFoldingRangesChange = n, this.foldingRangesLimit = i, this.fallbackRangeProvider = r, this.id = KTb, this.disposables = new We(), r && this.disposables.add(r);
      for (const s of t) typeof s.onDidChange == "function" && this.disposables.add(s.onDidChange(n));
    }
    compute(e) {
      return YTb(this.providers, this.editorModel, e).then(t => this.editorModel.isDisposed() ? null : t ? iDp(t, this.foldingRangesLimit) : this.fallbackRangeProvider?.compute(e) ?? null);
    }
    dispose() {
      this.disposables.dispose();
    }
  };
function YTb(e, t, n) {
  let i = null;
  const r = e.map((s, o) => Promise.resolve(s.provideFoldingRanges(t, zTb, n)).then(a => {
    if (!n.isCancellationRequested && Array.isArray(a)) {
      Array.isArray(i) || (i = []);
      const c = t.getLineCount();
      for (const l of a) l.start > 0 && l.end > l.start && l.end <= c && i.push({
        start: l.start,
        end: l.end,
        rank: o,
        kind: l.kind
      });
    }
  }, s1));
  return Promise.all(r).then(s => i);
}
var XTb = class {
  constructor(e) {
    this._startIndexes = [], this._endIndexes = [], this._nestingLevels = [], this._nestingLevelCounts = [], this._types = [], this._length = 0, this._foldingRangesLimit = e;
  }
  add(e, t, n, i) {
    if (e > dIe || t > dIe) return;
    const r = this._length;
    this._startIndexes[r] = e, this._endIndexes[r] = t, this._nestingLevels[r] = i, this._types[r] = n, this._length++, i < 30 && (this._nestingLevelCounts[i] = (this._nestingLevelCounts[i] || 0) + 1);
  }
  toIndentRanges() {
    const e = this._foldingRangesLimit.limit;
    if (this._length <= e) {
      this._foldingRangesLimit.update(this._length, !1);
      const t = new Uint32Array(this._length),
        n = new Uint32Array(this._length);
      for (let i = 0; i < this._length; i++) t[i] = this._startIndexes[i], n[i] = this._endIndexes[i];
      return new Gpe(t, n, this._types);
    } else {
      this._foldingRangesLimit.update(this._length, e);
      let t = 0,
        n = this._nestingLevelCounts.length;
      for (let o = 0; o < this._nestingLevelCounts.length; o++) {
        const a = this._nestingLevelCounts[o];
        if (a) {
          if (a + t > e) {
            n = o;
            break;
          }
          t += a;
        }
      }
      const i = new Uint32Array(e),
        r = new Uint32Array(e),
        s = [];
      for (let o = 0, a = 0; o < this._length; o++) {
        const c = this._nestingLevels[o];
        (c < n || c === n && t++ < e) && (i[a] = this._startIndexes[o], r[a] = this._endIndexes[o], s[a] = this._types[o], a++);
      }
      return new Gpe(i, r, s);
    }
  }
};
function iDp(e, t) {
  const n = e.sort((o, a) => {
      let c = o.start - a.start;
      return c === 0 && (c = o.rank - a.rank), c;
    }),
    i = new XTb(t);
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
tr(), Tve(), sR(), Ih(), Ct(), wi(), Qt(), Gl(), Sn(), Na();
var P4 = new Mt("foldingEnabled", !1),
  T9 = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.contextKeyService = t, this.languageConfigurationService = n, this.reactiveStorageService = s, this.languageFeaturesService = o, this.localToDispose = this._register(new We()), this.editor = e, this._foldingLimitReporter = this._register(new rDp(e));
      const a = this.editor.getOptions();
      this._isEnabled = a.get(45), this._useFoldingProviders = a.get(46) !== "indentation", this._unfoldOnClickAfterEndOfLine = a.get(50), this._restoringViewState = !1, this._currentModelHasFoldedImports = !1, this._foldingImportsByDefault = a.get(48), this.updateDebounceInfo = r.for(o.foldingRangeProvider, "Folding", {
        min: 200
      }), this.foldingModel = null, this.hiddenRangeModel = null, this.rangeProvider = null, this.foldingRegionPromise = null, this.foldingModelPromise = null, this.updateScheduler = null, this.cursorChangedScheduler = null, this.mouseDownInfo = null, this.foldingDecorationProvider = new qTb(e, s), this.foldingDecorationProvider.showFoldingControls = a.get(115), this.foldingDecorationProvider.showFoldingHighlights = a.get(47), this.foldingEnabled = P4.bindTo(this.contextKeyService), this.foldingEnabled.set(this._isEnabled), this._register(this.editor.onDidChangeModel(() => this.onModelChanged())), this._register(this.editor.onDidChangeConfiguration(c => {
        if (c.hasChanged(45) && (this._isEnabled = this.editor.getOptions().get(45), this.foldingEnabled.set(this._isEnabled), this.onModelChanged()), c.hasChanged(49) && this.onModelChanged(), c.hasChanged(115) || c.hasChanged(47)) {
          const l = this.editor.getOptions();
          this.foldingDecorationProvider.showFoldingControls = l.get(115), this.foldingDecorationProvider.showFoldingHighlights = l.get(47), this.triggerFoldingModelChanged();
        }
        c.hasChanged(46) && (this._useFoldingProviders = this.editor.getOptions().get(46) !== "indentation", this.onFoldingStrategyChanged()), c.hasChanged(50) && (this._unfoldOnClickAfterEndOfLine = this.editor.getOptions().get(50)), c.hasChanged(48) && (this._foldingImportsByDefault = this.editor.getOptions().get(48));
      })), this.onModelChanged();
    }
    static get(e) {
      return e.getContribution(T9.ID);
    }
    static getFoldingRangeProviders(e, t) {
      const n = e.foldingRangeProvider.ordered(t);
      return T9._foldingRangeSelector?.(n, t) ?? n;
    }
    static setFoldingRangeProviderSelector(e) {
      return T9._foldingRangeSelector = e, {
        dispose: () => {
          T9._foldingRangeSelector = void 0;
        }
      };
    }
    get limitReporter() {
      return this._foldingLimitReporter;
    }
    saveViewState() {
      const e = this.editor.getModel();
      if (!e || !this._isEnabled || e.isTooLargeForTokenization()) return {};
      if (this.foldingModel) {
        const t = this.foldingModel.getMemento(),
          n = this.rangeProvider ? this.rangeProvider.id : void 0;
        return {
          collapsedRegions: t,
          lineCount: e.getLineCount(),
          provider: n,
          foldedImports: this._currentModelHasFoldedImports
        };
      }
    }
    restoreViewState(e) {
      const t = this.editor.getModel();
      if (!(!t || !this._isEnabled || t.isTooLargeForTokenization() || !this.hiddenRangeModel) && e && (this._currentModelHasFoldedImports = !!e.foldedImports, e.collapsedRegions && e.collapsedRegions.length > 0 && this.foldingModel)) {
        this._restoringViewState = !0;
        try {
          this.foldingModel.applyMemento(e.collapsedRegions);
        } finally {
          this._restoringViewState = !1;
        }
      }
    }
    onModelChanged() {
      this.localToDispose.clear();
      const e = this.editor.getModel();
      !this._isEnabled || !e || e.isTooLargeForTokenization() || (this._currentModelHasFoldedImports = !1, this.foldingModel = new DTb(e, this.foldingDecorationProvider), this.localToDispose.add(this.foldingModel), this.hiddenRangeModel = new BTb(this.foldingModel), this.localToDispose.add(this.hiddenRangeModel), this.localToDispose.add(this.hiddenRangeModel.onDidChange(t => this.onHiddenRangesChanges(t))), this.updateScheduler = new bg(this.updateDebounceInfo.get(e)), this.localToDispose.add(this.updateScheduler), this.cursorChangedScheduler = new sc(() => this.revealCursor(), 200), this.localToDispose.add(this.cursorChangedScheduler), this.localToDispose.add(this.languageFeaturesService.foldingRangeProvider.onDidChange(() => this.onFoldingStrategyChanged())), this.localToDispose.add(this.editor.onDidChangeModelLanguageConfiguration(() => this.onFoldingStrategyChanged())), this.localToDispose.add(this.editor.onDidChangeModelContent(t => this.onDidChangeModelContent(t))), this.localToDispose.add(this.editor.onDidChangeCursorPosition(() => this.onCursorPositionChanged())), this.localToDispose.add(this.editor.onMouseDown(t => this.onEditorMouseDown(t))), this.localToDispose.add(this.editor.onMouseUp(t => this.onEditorMouseUp(t))), this.localToDispose.add({
        dispose: () => {
          this.foldingRegionPromise && (this.foldingRegionPromise.cancel(), this.foldingRegionPromise = null), this.updateScheduler?.cancel(), this.updateScheduler = null, this.foldingModel = null, this.foldingModelPromise = null, this.hiddenRangeModel = null, this.cursorChangedScheduler = null, this.rangeProvider?.dispose(), this.rangeProvider = null;
        }
      }), this.triggerFoldingModelChanged());
    }
    onFoldingStrategyChanged() {
      this.rangeProvider?.dispose(), this.rangeProvider = null, this.triggerFoldingModelChanged();
    }
    getRangeProvider(e) {
      if (this.rangeProvider) return this.rangeProvider;
      const t = new Oqo(e, this.languageConfigurationService, this._foldingLimitReporter);
      if (this.rangeProvider = t, this._useFoldingProviders && this.foldingModel) {
        const n = T9.getFoldingRangeProviders(this.languageFeaturesService, e);
        n.length > 0 && (this.rangeProvider = new Bqo(e, n, () => this.triggerFoldingModelChanged(), this._foldingLimitReporter, t));
      }
      return this.rangeProvider;
    }
    getFoldingModel() {
      return this.foldingModelPromise;
    }
    onDidChangeModelContent(e) {
      this.hiddenRangeModel?.notifyChangeModelContent(e), this.triggerFoldingModelChanged();
    }
    triggerFoldingModelChanged() {
      this.updateScheduler && (this.foldingRegionPromise && (this.foldingRegionPromise.cancel(), this.foldingRegionPromise = null), this.foldingModelPromise = this.updateScheduler.trigger(() => {
        const e = this.foldingModel;
        if (!e) return null;
        const t = new Dk(),
          n = this.getRangeProvider(e.textModel),
          i = this.foldingRegionPromise = Vb(r => n.compute(r));
        return i.then(r => {
          if (r && i === this.foldingRegionPromise) {
            let s;
            if (this._foldingImportsByDefault && !this._currentModelHasFoldedImports) {
              const c = r.setCollapsedAllOfType(DY.Imports.value, !0);
              c && (s = BMe.capture(this.editor), this._currentModelHasFoldedImports = c);
            }
            const o = this.editor.getSelections();
            e.update(r, ZTb(o)), this.applyAutoFoldAgentLog(e, e.textModel), s?.restore(this.editor);
            const a = this.updateDebounceInfo.update(e.textModel, t.elapsed());
            this.updateScheduler && (this.updateScheduler.defaultDelay = a);
          }
          return e;
        });
      }).then(void 0, e => (Vr(e), null)));
    }
    onHiddenRangesChanges(e) {
      if (this.hiddenRangeModel && e.length && !this._restoringViewState) {
        const t = this.editor.getSelections();
        t && this.hiddenRangeModel.adjustSelections(t) && this.editor.setSelections(t);
      }
      this.editor.setHiddenAreas(e, this);
    }
    onCursorPositionChanged() {
      this.hiddenRangeModel && this.hiddenRangeModel.hasRanges() && this.cursorChangedScheduler.schedule();
    }
    revealCursor() {
      const e = this.getFoldingModel();
      e && e.then(t => {
        if (t) {
          const n = this.editor.getSelections();
          if (n && n.length > 0) {
            const i = [];
            for (const r of n) {
              const s = r.selectionStartLineNumber;
              this.hiddenRangeModel && this.hiddenRangeModel.isHidden(s) && i.push(...t.getAllRegionsAtLine(s, o => o.isCollapsed && s > o.startLineNumber));
            }
            i.length && (t.toggleCollapseState(i), this.reveal(n[0].getPosition()));
          }
        }
      }).then(void 0, Vr);
    }
    onEditorMouseDown(e) {
      if (this.mouseDownInfo = null, !this.hiddenRangeModel || !e.target || !e.target.range || !e.event.leftButton && !e.event.middleButton) return;
      const t = e.target.range;
      let n = !1;
      switch (e.target.type) {
        case 4:
          {
            const i = e.target.detail,
              r = e.target.element.offsetLeft;
            if (i.offsetX - r < 4) return;
            n = !0;
            break;
          }
        case 7:
          {
            if (this._unfoldOnClickAfterEndOfLine && this.hiddenRangeModel.hasRanges() && !e.target.detail.isAfterLines) break;
            return;
          }
        case 6:
          {
            if (this.hiddenRangeModel.hasRanges()) {
              const i = this.editor.getModel();
              if (i && t.startColumn === i.getLineMaxColumn(t.startLineNumber)) break;
            }
            return;
          }
        default:
          return;
      }
      this.mouseDownInfo = {
        lineNumber: t.startLineNumber,
        iconClicked: n
      };
    }
    onEditorMouseUp(e) {
      const t = this.foldingModel;
      if (!t || !this.mouseDownInfo || !e.target) return;
      const n = this.mouseDownInfo.lineNumber,
        i = this.mouseDownInfo.iconClicked,
        r = e.target.range;
      if (!r || r.startLineNumber !== n) return;
      if (i) {
        if (e.target.type !== 4) return;
      } else {
        const o = this.editor.getModel();
        if (!o || r.startColumn !== o.getLineMaxColumn(n)) return;
      }
      const s = t.getRegionAtLine(n);
      if (s && s.startLineNumber === n) {
        const o = s.isCollapsed;
        if (i || o) {
          const a = e.event.altKey;
          let c = [];
          if (a) {
            const l = h => !h.containedBy(s) && !s.containedBy(h),
              u = t.getRegionsInside(null, l);
            for (const h of u) h.isCollapsed && c.push(h);
            c.length === 0 && (c = u);
          } else {
            const l = e.event.middleButton || e.event.shiftKey;
            if (l) for (const u of t.getRegionsInside(s)) u.isCollapsed === o && c.push(u);
            (o || !l || c.length === 0) && c.push(s);
          }
          t.toggleCollapseState(c), this.reveal({
            lineNumber: n,
            column: 1
          });
        }
      }
    }
    reveal(e) {
      this.editor.revealPositionInCenterIfOutsideViewport(e, 0);
    }
    applyAutoFoldAgentLog(e, t) {
      if (!e || !t) return;
      const n = e.regions,
        i = [],
        r = /^\s*#\s*region\b/i,
        s = /^\s*\/\/\s*#?region\b/i;
      for (let o = 0; o < n.length; o++) {
        if (n.isCollapsed(o)) continue;
        const a = n.getType(o);
        if (a !== void 0 && a !== DY.Region.value) continue;
        const c = n.getStartLineNumber(o),
          l = t.getLineContent(c);
        if (!l.includes("agent log")) continue;
        (a === DY.Region.value || r.test(l) || s.test(l)) && i.push(n.toRegion(o));
      }
      i.length && e.toggleCollapseState(i);
    }
  };
T9.ID = "editor.contrib.folding", T9 = re([C(1, Tn), C(2, bC), C(3, pi), C(4, Cee), C(5, Co), C(6, sl)], T9);