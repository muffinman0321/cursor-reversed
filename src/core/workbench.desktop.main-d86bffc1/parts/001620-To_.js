function To_(e, t, n) {
  const i = e.slice(n.original.startLineNumber - 1, n.original.endLineNumberExclusive - 1),
    r = t.slice(n.modified.startLineNumber - 1, n.modified.endLineNumberExclusive - 1);
  if (!i.length || !r.length) return;
  function s(a) {
    let c = 0;
    for (const l of a) if (l === " " || l === "	") c += 1;else break;
    return c;
  }
  const o = s(i[0]);
  for (let a = 0; a <= r.length - i.length; a++) {
    const c = r[a];
    if (c === void 0) continue;
    const l = s(c),
      u = l - o;
    let h = !0;
    for (let p = 0; p < i.length; p++) {
      const g = i[p],
        f = r[a + p];
      if (f === void 0) {
        h = !1;
        break;
      }
      let v;
      if (u >= 0 ? v = Eo_(f, u) : v = Io_(f, -u), g.trim() !== v.trim()) {
        h = !1;
        break;
      }
    }
    if (h) {
      const p = l - o;
      return {
        range: new Zl(n.modified.startLineNumber + a, n.modified.startLineNumber + a + i.length),
        level: p
      };
    }
  }
}
function Eo_(e, t) {
  let n = 0;
  const i = 4;
  let r = 0;
  for (; r < e.length && n < t; r++) if (e[r] === " ") n += 1;else if (e[r] === "	") n += i;else break;
  return e.substring(r);
}
function Io_(e, t) {
  let i = "";
  for (; t >= 4;) i += "	", t -= 4;
  return i += " ".repeat(t), i + e;
}
function xo_(e, t, n) {
  const i = n.object.textEditorModel,
    r = i.getLineCount();
  let s;
  if (r === 0) s = new _t(1, 1, 1, 1);else {
    const l = H_(t.currentRange.startLineNumber, 1, r),
      u = H_(t.currentRange.endLineNumberExclusive, 1, r + 1),
      h = Math.max(u, l);
    s = l < h ? new _t(l, 1, h - 1, i.getLineMaxColumn(h - 1)) : new _t(l, 1, l, 1);
  }
  const o = [],
    a = s.isEmpty() ? [] : i.getValueInRange(s).split(i.getEOL()),
    c = pte.getLegacy().computeDiff(a, e.newFullRangeTextLines, {
      ignoreTrimWhitespace: !1,
      computeMoves: !1,
      maxComputationTimeMs: 200
    });
  if (c.hitTimeout) {
    console.warn("INLINEDIFF QUITTING EARLY, doing big slow edit");
    let l = e.newFullRangeTextLines.join(i.getEOL());
    s.isEmpty() && (l += i.getEOL());
    const u = {
      range: s,
      text: l,
      forceMoveMarkers: !0
    };
    o.push(u);
  } else for (const l of c.changes) {
    let u = e.newFullRangeTextLines.slice(l.modified.startLineNumber - 1, l.modified.endLineNumberExclusive - 1).join(i.getEOL()),
      h;
    if (l.original.isEmpty) {
      const g = s.startLineNumber + l.original.startLineNumber - 1;
      h = new _t(g, 1, g, 1), g === i.getLineCount() && i.getLineLength(g) === 0 || (u += i.getEOL());
    } else if (l.modified.isEmpty) {
      if (h = new _t(s.startLineNumber + l.original.startLineNumber - 1, 1, s.startLineNumber + l.original.endLineNumberExclusive - 1, 1), h.endLineNumber > i.getLineCount()) {
        let g = i.getLineCount(),
          f = 1,
          v = h.startLineNumber;
        v > 1 && (v--, f = n.object.textEditorModel.getLineMaxColumn(v)), h = new _t(v, f, g, n.object.textEditorModel.getLineMaxColumn(g));
      }
      u = null;
    } else h = new _t(s.startLineNumber + l.original.startLineNumber - 1, 1, s.startLineNumber + l.original.endLineNumberExclusive - 1 - 1, i.getLineMaxColumn(s.startLineNumber + l.original.endLineNumberExclusive - 1 - 1));
    const p = {
      range: h,
      text: u,
      forceMoveMarkers: !0
    };
    o.push(p);
  }
  return o;
}
var cBn,
  Xhh = W({
    "inlineDiffServiceUtils.js"() {
      "use strict";

      I(), br(), rr(), bA(), rwt(), Due(), ryn(), aZ(), mA(), Qt(), cBn = (e => (e[e.Before = 0] = "Before", e[e.Overlap = 1] = "Overlap", e[e.After = 2] = "After", e))(cBn || {});
    }
  }),
  bZ,
  Zhh = W({
    "inlineDiffUndoRedoElement.js"() {
      "use strict";

      I(), bZ = class {
        constructor(e, t, n, i, r, s, o = !1) {
          this.label = e, this.code = t, this.diffId = n, this.resource = i, this.skipIntermediateSteps = o, this.undos = [], this.redos = [], this.confirmBeforeUndo = !1, this.undos.push(r), this.redos.push(s);
        }
        get type() {
          return 0;
        }
        push(e, t) {
          this.skipIntermediateSteps && t ? this.redos.push(...e.redos) : this.skipIntermediateSteps || (this.undos.push(...e.undos), this.redos.push(...e.redos));
        }
        async undo() {
          for (let e = this.undos.length - 1; e >= 0; e--) {
            const t = this.undos[e],
              n = t();
            n instanceof Promise && (await n);
          }
        }
        async redo() {
          for (let e = 0; e < this.redos.length; e++) {
            const t = this.redos[e],
              n = t();
            n instanceof Promise && (await n);
          }
        }
        rebase() {}
        toString() {
          return `InlineDiffUndoRedoElement: ${this.label}`;
        }
      };
    }
  });
function Ao_(e, t, n, i) {
  const {
      isThemed: r
    } = n,
    s = n.showRemovedChanges ?? !0,
    o = n.showInsertedLineBackgrounds ?? !0,
    a = [],
    c = e.currentRange.startLineNumber;
  for (const l of e.changes) {
    const u = c + l.addedRange.startLineNumber - 1;
    if (l.addedRange.startLineNumber === l.addedRange.endLineNumberExclusive && l.removedTextLines.length > 0) {
      if (!s) continue;
      const y = new _t(u, 0, u, 0);
      a.push({
        range: y,
        options: {
          description: "inline-diff-pure-deletion",
          overviewRuler: {
            position: ME.Left,
            color: ese(tBt)
          },
          minimap: {
            position: 1,
            color: ese(tBt)
          }
        }
      });
      continue;
    }
    if (l.addedRange.startLineNumber === l.addedRange.endLineNumberExclusive) continue;
    const p = new _t(u, 0, c + l.addedRange.endLineNumberExclusive - 1 - 1, 0);
    s && a.push({
      range: p,
      options: {
        description: "inline-diff-removed"
      }
    });
    const f = o ? `inline-diff-added ${r ? "inline-diff-added-color" : "inline-diff-added-color-unthemed"}` : "inline-diff-added",
      v = "inline-diff-added-lines",
      b = Ro_(l, c, u, p, r, o, f, v, i);
    b ? a.push(...b) : a.push({
      range: p,
      options: {
        description: f,
        className: f,
        inlineClassName: v,
        isWholeLine: !0,
        overviewRuler: {
          position: ME.Right,
          color: ese(wMe)
        },
        minimap: {
          position: 1,
          color: ese(wMe)
        }
      }
    });
  }
  if (t && e.streamingState) {
    const l = Mo_(e, c);
    a.push(...l);
  }
  return a;
}
function Ro_(e, t, n, i, r, s, o, a, c) {
  if (!e.indentation) return null;
  let l,
    u,
    h,
    p = "";
  try {
    l = t + e.indentation.range.startLineNumber - 1, u = t + e.indentation.range.endLineNumberExclusive - 1 - 1, c ? (h = new _t(l, 1, u, c.getLineMaxColumn(u)), p = c.getValueInRange(h)) : (h = new _t(l, 1, u, 1), p = "placeholder");
  } catch {
    return null;
  }
  if (!p.trim() || !l || !u || !h) return null;
  const g = [];
  if (s) for (let f = l; f <= u; f++) g.push({
    range: new _t(f, 1, f, e.indentation.level + 1),
    options: {
      description: "inline-diff-indent-change",
      className: e.indentation.level > 0 ? "inline-diff-indentation-increased" : "inline-diff-indentation-decreased"
    }
  });
  if (l > n) {
    const f = new _t(n, 0, l - 1, 0);
    g.push({
      range: f,
      options: {
        description: o,
        className: o,
        inlineClassName: a,
        isWholeLine: !0,
        overviewRuler: {
          position: ME.Right,
          color: ese(wMe)
        },
        minimap: {
          position: 1,
          color: ese(wMe)
        }
      }
    });
  }
  if (u < i.endLineNumber) {
    const f = new _t(u + 1, 0, i.endLineNumber, 0);
    g.push({
      range: f,
      options: {
        description: o,
        className: o,
        inlineClassName: a,
        isWholeLine: !0,
        overviewRuler: {
          position: ME.Right,
          color: ese(wMe)
        },
        minimap: {
          position: 1,
          color: ese(wMe)
        }
      }
    });
  }
  return s && g.push({
    range: h,
    options: {
      description: "inline-diff-indented-subset",
      className: r ? "inline-diff-indented-subset" : "inline-diff-indented-subset-unthemed",
      isWholeLine: !0
    }
  }), g;
}
function Mo_(e, t) {
  const n = [],
    i = e.streamingState;
  if (!i) return n;
  if (i.activeLine) {
    const r = t + i.activeLine - 1;
    n.push({
      range: new _t(r, 0, r, 0),
      options: {
        description: "inline-diff-current",
        className: "inline-diff-current",
        isWholeLine: !0
      }
    });
  }
  if (i.pendingRange) {
    const r = i.pendingRange.startLineNumber,
      s = i.pendingRange.endLineNumberExclusive;
    if (r !== s) {
      const o = new _t(t + r - 1, 0, t + s - 1 - 1, 0);
      n.push({
        range: o,
        options: {
          description: "inline-diff-pending",
          className: "inline-diff-pending",
          isWholeLine: !0
        }
      });
    }
  }
  return n;
}
function eqt(e, t) {
  if (e.changes.length === 0) return;
  const n = t.lineNumber,
    i = s => {
      const o = Rnt(e, s);
      return Math.min(Math.abs(n - o.startLineNumber), Math.abs(n - o.endLineNumber));
    };
  let r = 0;
  for (let s = 1; s < e.changes.length; s++) i(e.changes[s]) < i(e.changes[r]) && (r = s);
  return e.changes[r];
}
function EZi(e, t, n) {
  const i = Rnt(e, t);
  return t.addedRange.startLineNumber === t.addedRange.endLineNumberExclusive && t.removedTextLines.length > 0 ? Math.min(i.startLineNumber, n) : Math.min(i.endLineNumber + 1, n);
}
function Rnt(e, t) {
  const n = e.currentRange.startLineNumber,
    i = n + t.addedRange.startLineNumber - 1;
  if (t.addedRange.startLineNumber === t.addedRange.endLineNumberExclusive) return new _t(i, 1, i, 1);
  const r = n + t.addedRange.endLineNumberExclusive - 1 - 1;
  return new _t(i, 1, r, 1);
}
var IZi = W({
    "inlineDiffDecorationUtils.js"() {
      "use strict";

      I(), Ar(), oc(), Ab(), rr();
    }
  }),
  jhe,
  xZi,
  UTe = W({
    "diffDecorationVisibilityService.js"() {
      "use strict";

      I(), Ct(), we(), Mn(), nt(), sd(), Vn(), ea(), kbn(), jhe = vn("diffDecorationVisibilityService"), xZi = class extends Ee {
        constructor(e, t, n) {
          super(), this.storageService = e, this.analyticsService = t, this.editorHostPolicy = n, this._onDidChangeGlobal = this._register(new be()), this.onDidChangeGlobal = this._onDidChangeGlobal.event, this._noInlineDiffsProp = Rh(this.storageService, "noInlineDiffs"), this._register(this._noInlineDiffsProp), this._noInlineDiffsProp.recomputeInitiallyAndOnChange(this._store, () => {
            this._fireChangeEvent();
          });
        }
        _fireChangeEvent() {
          this._onDidChangeGlobal.fire({
            noInlineDiffs: this.getNoInlineDiffsSetting()
          });
        }
        shouldHideInlineDiffs() {
          if (this.editorHostPolicy.alwaysHidesInlineDiffDecorations) return !0;
          const e = this._noInlineDiffsProp.get();
          return e !== null ? e : !1;
        }
        getNoInlineDiffsSetting() {
          const e = this._noInlineDiffsProp.get();
          return e !== null ? e : !1;
        }
        setNoInlineDiffsSetting(e) {
          this.analyticsService.trackEvent("ide_settings.setting_changed", {
            settingId: "no_inline_diffs",
            section: "applying_changes",
            value: String(e)
          }), this._noInlineDiffsProp.set(e, void 0);
        }
      }, xZi = re([C(0, _n), C(1, Yo), C(2, G3t)], xZi), un(jhe, xZi, 1);
    }
  });
function Qhh(e) {
  return `${ySo}-${e}-${zn()}`;
}
function gSo(e, t, n) {
  let i = 0,
    r = 0;
  const s = (o, a) => {
    for (; i < o && r < a;) {
      const c = t[r];
      e[i] === c && (e[i] = c), i++, r++;
    }
    i = o, r = a;
  };
  for (const o of n) s(o.removedLinesOriginalRange.startLineNumber - 1, o.addedRange.startLineNumber - 1), i = o.removedLinesOriginalRange.endLineNumberExclusive - 1, r = o.addedRange.endLineNumberExclusive - 1;
  s(e.length, t.length);
}
function fSo(e, t, n, i) {
  const r = e.listCodeEditors();
  for (const s of r) if (s.hasModel() && Sl.isEqual(s.getModel().uri, n)) {
    const o = s.getPosition();
    o && o.lineNumber >= t.startLineNumber && o.lineNumber <= t.endLineNumber ? s.setPosition(i) : o && o.lineNumber > s.getModel().getLineCount() - (t.endLineNumber - t.startLineNumber + 1) && s.setPosition(new Yn(s.getModel().getLineCount() - (t.endLineNumber - t.startLineNumber + 1), o.column));
  }
}
function lBn(e, t) {
  try {
    e.applyEdits(t);
  } catch (n) {
    console.warn("Expected error. But if this error happens and something looks weird, then we should investigate. It is related to the feature of having the cursor state go back to its original place if you escape out of a cmd-k generate prompt bar.", n);
  }
}