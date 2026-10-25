function mNk(t, e, n) {
  const i = t.slice(n.original.startLineNumber - 1, n.original.endLineNumberExclusive - 1),
    r = e.slice(n.modified.startLineNumber - 1, n.modified.endLineNumberExclusive - 1);
  if (!i.length || !r.length) return;
  function s(a) {
    let l = 0;
    for (const c of a) if (c === " " || c === "	") l += 1;else break;
    return l;
  }
  const o = s(i[0]);
  for (let a = 0; a <= r.length - i.length; a++) {
    const l = r[a];
    if (l === void 0) continue;
    const c = s(l),
      u = c - o;
    let d = !0;
    for (let h = 0; h < i.length; h++) {
      const p = i[h],
        f = r[a + h];
      if (f === void 0) {
        d = !1;
        break;
      }
      let g;
      if (u >= 0 ? g = fNk(f, u) : g = gNk(f, -u), p.trim() !== g.trim()) {
        d = !1;
        break;
      }
    }
    if (d) {
      const h = c - o;
      return {
        range: new md(n.modified.startLineNumber + a, n.modified.startLineNumber + a + i.length),
        level: h
      };
    }
  }
}
function fNk(t, e) {
  let n = 0;
  const i = 4;
  let r = 0;
  for (; r < t.length && n < e; r++) if (t[r] === " ") n += 1;else if (t[r] === "	") n += i;else break;
  return t.substring(r);
}
function gNk(t, e) {
  let i = "";
  for (; e >= 4;) i += "	", e -= 4;
  return i += " ".repeat(e), i + t;
}
function vNk(t, e, n) {
  const i = n.object.textEditorModel,
    r = i.getLineCount();
  let s;
  if (r === 0) s = new zt(1, 1, 1, 1);else {
    const c = R1(e.currentRange.startLineNumber, 1, r),
      u = R1(e.currentRange.endLineNumberExclusive, 1, r + 1),
      d = Math.max(u, c);
    s = c < d ? new zt(c, 1, d - 1, i.getLineMaxColumn(d - 1)) : new zt(c, 1, c, 1);
  }
  const o = [],
    a = s.isEmpty() ? [] : i.getValueInRange(s).split(i.getEOL()),
    l = lpe.getLegacy().computeDiff(a, t.newFullRangeTextLines, {
      ignoreTrimWhitespace: !1,
      computeMoves: !1,
      maxComputationTimeMs: 200
    });
  if (l.hitTimeout) {
    console.warn("INLINEDIFF QUITTING EARLY, doing big slow edit");
    let c = t.newFullRangeTextLines.join(i.getEOL());
    s.isEmpty() && (c += i.getEOL());
    const u = {
      range: s,
      text: c,
      forceMoveMarkers: !0
    };
    o.push(u);
  } else for (const c of l.changes) {
    let u = t.newFullRangeTextLines.slice(c.modified.startLineNumber - 1, c.modified.endLineNumberExclusive - 1).join(i.getEOL()),
      d;
    if (c.original.isEmpty) {
      const p = s.startLineNumber + c.original.startLineNumber - 1;
      d = new zt(p, 1, p, 1), p === i.getLineCount() && i.getLineLength(p) === 0 || (u += i.getEOL());
    } else if (c.modified.isEmpty) {
      if (d = new zt(s.startLineNumber + c.original.startLineNumber - 1, 1, s.startLineNumber + c.original.endLineNumberExclusive - 1, 1), d.endLineNumber > i.getLineCount()) {
        let p = i.getLineCount(),
          f = 1,
          g = d.startLineNumber;
        g > 1 && (g--, f = n.object.textEditorModel.getLineMaxColumn(g)), d = new zt(g, f, p, n.object.textEditorModel.getLineMaxColumn(p));
      }
      u = null;
    } else d = new zt(s.startLineNumber + c.original.startLineNumber - 1, 1, s.startLineNumber + c.original.endLineNumberExclusive - 1 - 1, i.getLineMaxColumn(s.startLineNumber + c.original.endLineNumberExclusive - 1 - 1));
    const h = {
      range: d,
      text: u,
      forceMoveMarkers: !0
    };
    o.push(h);
  }
  return o;
}
var IEi,
  Hsf = L({
    "inlineDiffServiceUtils.js"() {
      "use strict";

      E(), ho(), Js(), yD(), aqt(), k0e(), Zxr(), Fae(), aF(), Sn(), IEi = (t => (t[t.Before = 0] = "Before", t[t.Overlap = 1] = "Overlap", t[t.After = 2] = "After", t))(IEi || {});
    }
  }),
  Vae,
  Wsf = L({
    "inlineDiffUndoRedoElement.js"() {
      "use strict";

      E(), Vae = class {
        constructor(t, e, n, i, r, s, o = !1) {
          this.label = t, this.code = e, this.diffId = n, this.resource = i, this.skipIntermediateSteps = o, this.undos = [], this.redos = [], this.confirmBeforeUndo = !1, this.undos.push(r), this.redos.push(s);
        }
        get type() {
          return 0;
        }
        push(t, e) {
          this.skipIntermediateSteps && e ? this.redos.push(...t.redos) : this.skipIntermediateSteps || (this.undos.push(...t.undos), this.redos.push(...t.redos));
        }
        async undo() {
          for (let t = this.undos.length - 1; t >= 0; t--) {
            const e = this.undos[t],
              n = e();
            n instanceof Promise && (await n);
          }
        }
        async redo() {
          for (let t = 0; t < this.redos.length; t++) {
            const e = this.redos[t],
              n = e();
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
function _Nk(t, e, n, i) {
  const {
      isThemed: r
    } = n,
    s = n.showRemovedChanges ?? !0,
    o = n.showInsertedLineBackgrounds ?? !0,
    a = [],
    l = t.currentRange.startLineNumber;
  for (const c of t.changes) {
    const u = l + c.addedRange.startLineNumber - 1;
    if (c.addedRange.startLineNumber === c.addedRange.endLineNumberExclusive && c.removedTextLines.length > 0) {
      if (!s) continue;
      const b = new zt(u, 0, u, 0);
      a.push({
        range: b,
        options: {
          description: "inline-diff-pure-deletion",
          overviewRuler: {
            position: aO.Left,
            color: XAe(KKo)
          },
          minimap: {
            position: 1,
            color: XAe(KKo)
          }
        }
      });
      continue;
    }
    if (c.addedRange.startLineNumber === c.addedRange.endLineNumberExclusive) continue;
    const h = new zt(u, 0, l + c.addedRange.endLineNumberExclusive - 1 - 1, 0);
    s && a.push({
      range: h,
      options: {
        description: "inline-diff-removed"
      }
    });
    const f = o ? `inline-diff-added ${r ? "inline-diff-added-color" : "inline-diff-added-color-unthemed"}` : "inline-diff-added",
      g = "inline-diff-added-lines",
      _ = bNk(c, l, u, h, r, o, f, g, i);
    _ ? a.push(..._) : a.push({
      range: h,
      options: {
        description: f,
        className: f,
        inlineClassName: g,
        isWholeLine: !0,
        overviewRuler: {
          position: aO.Right,
          color: XAe(B7t)
        },
        minimap: {
          position: 1,
          color: XAe(B7t)
        }
      }
    });
  }
  if (e && t.streamingState) {
    const c = yNk(t, l);
    a.push(...c);
  }
  return a;
}
function bNk(t, e, n, i, r, s, o, a, l) {
  if (!t.indentation) return null;
  let c,
    u,
    d,
    h = "";
  try {
    c = e + t.indentation.range.startLineNumber - 1, u = e + t.indentation.range.endLineNumberExclusive - 1 - 1, l ? (d = new zt(c, 1, u, l.getLineMaxColumn(u)), h = l.getValueInRange(d)) : (d = new zt(c, 1, u, 1), h = "placeholder");
  } catch {
    return null;
  }
  if (!h.trim() || !c || !u || !d) return null;
  const p = [];
  if (s) for (let f = c; f <= u; f++) p.push({
    range: new zt(f, 1, f, t.indentation.level + 1),
    options: {
      description: "inline-diff-indent-change",
      className: t.indentation.level > 0 ? "inline-diff-indentation-increased" : "inline-diff-indentation-decreased"
    }
  });
  if (c > n) {
    const f = new zt(n, 0, c - 1, 0);
    p.push({
      range: f,
      options: {
        description: o,
        className: o,
        inlineClassName: a,
        isWholeLine: !0,
        overviewRuler: {
          position: aO.Right,
          color: XAe(B7t)
        },
        minimap: {
          position: 1,
          color: XAe(B7t)
        }
      }
    });
  }
  if (u < i.endLineNumber) {
    const f = new zt(u + 1, 0, i.endLineNumber, 0);
    p.push({
      range: f,
      options: {
        description: o,
        className: o,
        inlineClassName: a,
        isWholeLine: !0,
        overviewRuler: {
          position: aO.Right,
          color: XAe(B7t)
        },
        minimap: {
          position: 1,
          color: XAe(B7t)
        }
      }
    });
  }
  return s && p.push({
    range: d,
    options: {
      description: "inline-diff-indented-subset",
      className: r ? "inline-diff-indented-subset" : "inline-diff-indented-subset-unthemed",
      isWholeLine: !0
    }
  }), p;
}
function yNk(t, e) {
  const n = [],
    i = t.streamingState;
  if (!i) return n;
  if (i.activeLine) {
    const r = e + i.activeLine - 1;
    n.push({
      range: new zt(r, 0, r, 0),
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
      const o = new zt(e + r - 1, 0, e + s - 1 - 1, 0);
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
function Gxn(t, e) {
  if (t.changes.length === 0) return;
  const n = e.lineNumber,
    i = s => {
      const o = BTt(t, s);
      return Math.min(Math.abs(n - o.startLineNumber), Math.abs(n - o.endLineNumber));
    };
  let r = 0;
  for (let s = 1; s < t.changes.length; s++) i(t.changes[s]) < i(t.changes[r]) && (r = s);
  return t.changes[r];
}
function $rs(t, e, n) {
  const i = BTt(t, e);
  return e.addedRange.startLineNumber === e.addedRange.endLineNumberExclusive && e.removedTextLines.length > 0 ? Math.min(i.startLineNumber, n) : Math.min(i.endLineNumber + 1, n);
}
function BTt(t, e) {
  const n = t.currentRange.startLineNumber,
    i = n + e.addedRange.startLineNumber - 1;
  if (e.addedRange.startLineNumber === e.addedRange.endLineNumberExclusive) return new zt(i, 1, i, 1);
  const r = n + e.addedRange.endLineNumberExclusive - 1 - 1;
  return new zt(i, 1, r, 1);
}
var Hrs = L({
    "inlineDiffDecorationUtils.js"() {
      "use strict";

      E(), na(), Ip(), Jw(), Js();
    }
  }),
  RCe,
  Wrs,
  wPe = L({
    "diffDecorationVisibilityService.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), wu(), er(), Ss(), A7t(), RCe = Qn("diffDecorationVisibilityService"), Wrs = class extends at {
        constructor(t, e, n) {
          super(), this.storageService = t, this.analyticsService = e, this.editorHostPolicy = n, this._onDidChangeGlobal = this._register(new Ze()), this.onDidChangeGlobal = this._onDidChangeGlobal.event, this._noInlineDiffsProp = tp(this.storageService, "noInlineDiffs"), this._register(this._noInlineDiffsProp), this._noInlineDiffsProp.recomputeInitiallyAndOnChange(this._store, () => {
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
          const t = this._noInlineDiffsProp.get();
          return t !== null ? t : !1;
        }
        getNoInlineDiffsSetting() {
          const t = this._noInlineDiffsProp.get();
          return t !== null ? t : !1;
        }
        setNoInlineDiffsSetting(t) {
          this.analyticsService.trackEvent("ide_settings.setting_changed", {
            settingId: "no_inline_diffs",
            section: "applying_changes",
            value: String(t)
          }), this._noInlineDiffsProp.set(t, void 0);
        }
      }, Wrs = Ae([F(0, yi), F(1, Zr), F(2, x7t)], Wrs), Cn(RCe, Wrs, 1);
    }
  });
function Gsf(t) {
  return `${mil}-${t}-${xi()}`;
}
function cil(t, e, n) {
  let i = 0,
    r = 0;
  const s = (o, a) => {
    for (; i < o && r < a;) {
      const l = e[r];
      t[i] === l && (t[i] = l), i++, r++;
    }
    i = o, r = a;
  };
  for (const o of n) s(o.removedLinesOriginalRange.startLineNumber - 1, o.addedRange.startLineNumber - 1), i = o.removedLinesOriginalRange.endLineNumberExclusive - 1, r = o.addedRange.endLineNumberExclusive - 1;
  s(t.length, e.length);
}
function uil(t, e, n, i) {
  const r = t.listCodeEditors();
  for (const s of r) if (s.hasModel() && Iu.isEqual(s.getModel().uri, n)) {
    const o = s.getPosition();
    o && o.lineNumber >= e.startLineNumber && o.lineNumber <= e.endLineNumber ? s.setPosition(i) : o && o.lineNumber > s.getModel().getLineCount() - (e.endLineNumber - e.startLineNumber + 1) && s.setPosition(new rr(s.getModel().getLineCount() - (e.endLineNumber - e.startLineNumber + 1), o.column));
  }
}
function xEi(t, e) {
  try {
    t.applyEdits(e);
  } catch (n) {
    console.warn("Expected error. But if this error happens and something looks weird, then we should investigate. It is related to the feature of having the cursor state go back to its original place if you escape out of a cmd-k generate prompt bar.", n);
  }
}