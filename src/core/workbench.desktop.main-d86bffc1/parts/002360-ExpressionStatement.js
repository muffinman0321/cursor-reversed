gfr.prototype = {
  diff(e, t, n = {}) {
    let i = n.callback;
    typeof n == "function" && (i = n, n = {}), this.options = n;
    let r = this;
    function s(y) {
      return i ? (setTimeout(function () {
        i(void 0, y);
      }, 0), !0) : y;
    }
    e = this.castInput(e), t = this.castInput(t), e = this.removeEmpty(this.tokenize(e)), t = this.removeEmpty(this.tokenize(t));
    let o = t.length,
      a = e.length,
      c = 1,
      l = o + a;
    n.maxEditLength && (l = Math.min(l, n.maxEditLength));
    const u = n.timeout ?? 1 / 0,
      h = Date.now() + u;
    let p = [{
        oldPos: -1,
        lastComponent: void 0
      }],
      g = this.extractCommon(p[0], t, e, 0);
    if (p[0].oldPos + 1 >= a && g + 1 >= o) return s([{
      value: this.join(t),
      count: t.length
    }]);
    let f = -1 / 0,
      v = 1 / 0;
    function b() {
      for (let y = Math.max(f, -c); y <= Math.min(v, c); y += 2) {
        let w,
          E = p[y - 1],
          x = p[y + 1];
        E && (p[y - 1] = void 0);
        let A = !1;
        if (x) {
          const D = x.oldPos - y;
          A = x && 0 <= D && D < o;
        }
        let M = E && E.oldPos + 1 < a;
        if (!A && !M) {
          p[y] = void 0;
          continue;
        }
        if (!M || A && E.oldPos + 1 < x.oldPos ? w = r.addToPath(x, !0, void 0, 0) : w = r.addToPath(E, void 0, !0, 1), g = r.extractCommon(w, t, e, y), w.oldPos + 1 >= a && g + 1 >= o) return s(QMb(r, w.lastComponent, t, e, r.useLongestToken));
        p[y] = w, w.oldPos + 1 >= a && (v = Math.min(v, y - 1)), g + 1 >= o && (f = Math.max(f, y + 1));
      }
      c++;
    }
    if (i) (function y() {
      setTimeout(function () {
        if (c > l || Date.now() > h) return i();
        b() || y();
      }, 0);
    })();else for (; c <= l && Date.now() <= h;) {
      let y = b();
      if (y) return y;
    }
  },
  addToPath(e, t, n, i) {
    let r = e.lastComponent;
    return r && r.added === t && r.removed === n ? {
      oldPos: e.oldPos + i,
      lastComponent: {
        count: r.count + 1,
        added: t,
        removed: n,
        previousComponent: r.previousComponent
      }
    } : {
      oldPos: e.oldPos + i,
      lastComponent: {
        count: 1,
        added: t,
        removed: n,
        previousComponent: r
      }
    };
  },
  extractCommon(e, t, n, i) {
    let r = t.length,
      s = n.length,
      o = e.oldPos,
      a = o - i,
      c = 0;
    for (; a + 1 < r && o + 1 < s && this.equals(t[a + 1], n[o + 1]);) a++, o++, c++;
    return c && (e.lastComponent = {
      count: c,
      previousComponent: e.lastComponent
    }), e.oldPos = o, a;
  },
  equals(e, t) {
    return this.options.comparator ? this.options.comparator(e, t) : e === t || this.options.ignoreCase && e.toLowerCase() === t.toLowerCase();
  },
  removeEmpty(e) {
    let t = [];
    for (let n = 0; n < e.length; n++) e[n] && t.push(e[n]);
    return t;
  },
  castInput(e) {
    return e;
  },
  tokenize(e) {
    return e.split("");
  },
  join(e) {
    return e.join("");
  }
};
function QMb(e, t, n, i, r) {
  const s = [];
  let o;
  for (; t;) s.push(t), o = t.previousComponent, delete t.previousComponent, t = o;
  s.reverse();
  let a = 0,
    c = s.length,
    l = 0,
    u = 0;
  for (; a < c; a++) {
    let p = s[a];
    if (p.removed) {
      if (p.value = e.join(i.slice(u, u + p.count)), u += p.count, a && s[a - 1].added) {
        let g = s[a - 1];
        s[a - 1] = s[a], s[a] = g;
      }
    } else {
      if (!p.added && r) {
        let g = n.slice(l, l + p.count);
        g = g.map(function (f, v) {
          let b = i[u + v];
          return b.length > f.length ? b : f;
        }), p.value = e.join(g);
      } else p.value = e.join(n.slice(l, l + p.count));
      l += p.count, p.added || (u += p.count);
    }
  }
  let h = s[c - 1];
  return c > 1 && typeof h.value == "string" && (h.added || h.removed) && e.equals("", h.value) && (s[c - 2].value += h.value, s.pop()), s;
}
I();
function JMb(e, t) {
  if (typeof e == "function") t.callback = e;else if (e) for (let n in e) e.hasOwnProperty(n) && (t[n] = e[n]);
  return t;
}
var eDb = new gfr();
eDb.tokenize = function (e) {
  this.options.stripTrailingCr && (e = e.replace(/\r\n/g, `
`));
  let t = [],
    n = e.split(/(\n|\r\n)/);
  n[n.length - 1] || n.pop();
  for (let i = 0; i < n.length; i++) {
    let r = n[i];
    i % 2 && !this.options.newlineIsToken ? t[t.length - 1] += r : (this.options.ignoreWhitespace && (r = r.trim()), t.push(r));
  }
  return t;
}, I();
var JLp = /^[a-zA-Z\u{C0}-\u{FF}\u{D8}-\u{F6}\u{F8}-\u{2C6}\u{2C8}-\u{2D7}\u{2DE}-\u{2FF}\u{1E00}-\u{1EFF}]+$/u,
  eNp = /\S/,
  OHn = new gfr();
OHn.equals = function (e, t) {
  return this.options.ignoreCase && (e = e.toLowerCase(), t = t.toLowerCase()), e === t || this.options.ignoreWhitespace && !eNp.test(e) && !eNp.test(t);
}, OHn.tokenize = function (e) {
  let t = e.split(/([^\S\r\n]+|[()[\]{}'"\r\n]|\b)/);
  for (let n = 0; n < t.length - 1; n++) !t[n + 1] && t[n + 2] && JLp.test(t[n]) && JLp.test(t[n + 2]) && (t[n] += t[n + 2], t.splice(n + 1, 2), n--);
  return t;
};
function tDb(e, t, n = {}, i = !0) {
  return e.length > 2e4 || t.length > 2e4 || OHn.tokenize(e).length > 2e3 || OHn.tokenize(t).length > 2e3 ? (console.error("BAD BAD BAD BAD BAD. THIS SHOULD NOT HAPPEN. PLEASE FIX THE CPP BUG. diffWords received strings that were too long. Returning the trivial diff.", e.length, t.length), [{
    value: e,
    removed: !0
  }, {
    value: t,
    added: !0
  }]) : (n = JMb(n, {
    ignoreWhitespace: i
  }), OHn.diff(e, t, n));
}
function nDb(e, t, n) {
  try {
    const {
      range: i,
      text: r
    } = t;
    if (i.startLineNumber > e.length + 1 || i.startLineNumber === e.length + 1 && i.startColumn !== 1) throw new Error("Start of the range is outside the file.");
    const {
        startLineNumber: s,
        startColumn: o,
        endLineNumber: a,
        endColumn: c
      } = i,
      u = (e[s - 1] ?? "").substring(0, o - 1),
      h = e[a - 1] ?? "",
      p = c === 1 ? h : h.substring(c - 1);
    n?.noNeedToMakeSureLinesAreLines === !0 ? e.splice(s - 1, a - s + 1, u + r + p) : e.splice(s - 1, a - s + 1, ...(u + r + p).split(`
`));
  } catch (i) {
    throw i;
  }
}
function tNp(e, t) {
  const n = e.split(`
`);
  return nDb(n, t, {
    noNeedToMakeSureLinesAreLines: !0
  }), n.join(`
`);
}
var iDb = "cursorhashversionC7wtBsDmlFaPg4ToTvIlm";
function CKo(e, t) {
  if (t === void 0 || t === 0) return `${nNp(e, 0)}`;
  if (t === 1) {
    const n = `${iDb}:1:`;
    return e.length > 1e4 ? `${n}${nNp(e, 0)}` : `${n}${e}`;
  } else throw new Error("Unsupported hash version");
}
function nNp(e, t) {
  t = iNp(149417, t);
  for (let n = 0, i = e.length; n < i; n++) t = iNp(e.charCodeAt(n), t);
  return t;
}
function iNp(e, t) {
  return (t << 5) - t + e | 0;
}
function rNp(e, t, n) {
  const i = [];
  let r = "",
    s = !1;
  for (const l of e) if (l.added) s = !0, r += l.value;else if (!l.removed) break;
  const o = s ? r.split(`
`).length : 0;
  let a = 1,
    c = 1;
  for (const l of e) {
    const u = l.value.split(`
`),
      h = a + u.length - 1,
      p = u.length > 1 ? u[u.length - 1].length + 1 : c + l.value.length;
    if (l.added === !0) {
      const g = {
        startLineNumber: a,
        startColumn: c,
        endLineNumber: h,
        endColumn: p
      };
      i.push({
        startLineNumber: g.startLineNumber + t.startLineNumber - 1 - (n === "pre-change" ? o : 0),
        startColumn: g.startColumn,
        endLineNumber: g.endLineNumber + t.startLineNumber - 1 - (n === "pre-change" ? o : 0),
        endColumn: g.endColumn
      }), c = p, a = h;
    }
    l.removed !== !0 && (c = p, a = h);
  }
  return {
    greenRanges: i,
    redRanges: []
  };
}
I(), I();
var rDb = new gfr();
function TKo(e, t, n) {
  return e.length > 2e3 || t.length > 2e3 ? (console.error("BAD BAD BAD BAD BAD. THIS SHOULD NOT HAPPEN. PLEASE FIX THE CPP BUG. diffChars received strings that were too long. Returning the trivial diff.", e.length, t.length), [{
    value: e,
    removed: !0
  }, {
    value: t,
    added: !0
  }]) : rDb.diff(e, t, n);
}
tXe(), Ls();
function sDb(e) {
  let t = "",
    n = "",
    i = "",
    r = 0;
  const s = [],
    o = [],
    a = c => {
      let l = i.split(`
`),
        u = t.split(`
`).length - 1;
      if (c !== "" && !c.startsWith(`
`) && l.length > 0) {
        const h = l.pop();
        let p;
        l.length > 0 ? p = 1 : p = (t.split(`
`).at(-1)?.length ?? 0) + 1, h !== void 0 && h !== "" && s.push({
          lineNumber: u,
          column: p,
          value: h
        }), u -= 1;
      } else {
        const h = l.shift();
        if (h !== void 0 && h !== "") {
          const g = t.split(`
`).at(-1)?.length ?? 0;
          s.push({
            lineNumber: u,
            column: g + 1,
            value: h
          });
        }
      }
      if (l.length > 0) for (const h of l) o.push({
        beforeLineNumber: u,
        indexInMultilineAddition: r++,
        value: h
      });
    };
  for (const c of e) c.added ? i += c.value : (i !== "" && (a(c.value), n += i, i = ""), t += c.value, n += c.value);
  return i !== "" && a(""), {
    inlineModifications: s,
    fullLineModifications: o
  };
}
function oDb(e, t) {
  return !!(e.fullLineModifications.some(i => i.beforeLineNumber < t.lineNumber && i.content.trim() !== "") || e.inlineModifications.filter(i => i.lineNumber === t.lineNumber).some(i => i.startColumn < t.column));
}
function aDb(e, t, n, i, r) {
  const s = r === `\r
` ? e.map(u => u.value.includes(`\r
`) ? {
      ...u,
      value: u.value.replace(/\r\n/g, `
`)
    } : u) : e,
    {
      inlineModifications: o,
      fullLineModifications: a
    } = sDb(s),
    c = [];
  for (const u of a) c.push({
    beforeLineNumber: u.beforeLineNumber + t,
    indexInMultilineAddition: u.indexInMultilineAddition,
    content: u.value,
    decorations: [new XW(1, u.value.length + 1, "ghost-text syntax-highlighted cursor-ghost-text", 0)]
  });
  const l = o.map(u => ({
    lineNumber: u.lineNumber + t,
    startColumn: u.column,
    newValue: u.value,
    oldValue: ""
  }));
  return oDb({
    inlineModifications: l,
    fullLineModifications: c
  }, n) ? {
    success: !1,
    inlineModifications: l,
    fullLineModifications: c
  } : {
    success: !0,
    inlineModifications: l,
    fullLineModifications: c
  };
}
function ffr(e, t, n) {
  const r = MFt(e, `
`),
    s = MFt(t, `
`),
    o = lDb(r, s, `
`),
    a = [],
    c = [];
  let l = [];
  const u = () => {
    if (l.length > 0) {
      const h = l.filter(v => v.removed).map(v => v.value).join(""),
        p = l.filter(v => v.added).map(v => v.value).join(""),
        g = tDb(h, p, {}, !1),
        f = TKo(h, p, {});
      a.push(...g), c.push(...f), l = [];
    }
  };
  for (const h of o) h.added || h.removed ? l.push(h) : (u(), a.push(h), c.push(h));
  if (u(), n === `\r
`) for (const h of [...a, ...c]) h.value.includes(`
`) && (h.value = h.value.replace(/\n/g, `\r
`));
  return {
    wordDiffs: a,
    charDiffs: c
  };
}
function cDb(e, t, n) {
  const i = e.split(n),
    r = t.split(n);
  let s = 0;
  for (; s < i.length && s < r.length && i[s] === r[s];) s++;
  const o = i.slice(s),
    a = r.slice(s);
  return {
    trimmedOldLines: o,
    trimmedNewLines: a,
    startIndex: s,
    removedStartLines: i.slice(0, s)
  };
}
function lDb(e, t, n) {
  const {
      trimmedOldLines: i,
      trimmedNewLines: r,
      startIndex: s,
      removedStartLines: o
    } = cDb(e, t, n),
    a = [],
    c = i,
    l = r;
  s > 0 && (a.push({
    value: o.join(n)
  }), i.length > 0 && r.length > 0 ? a[0].value += n : i.length > 0 ? c.unshift("") : r.length > 0 && l.unshift(""));
  const u = uDb(c, l),
    h = dDb(u, c, l),
    p = hDb(h);
  return a.push(...pDb(p)), a;
}
function uDb(e, t) {
  const n = e.length + 1,
    i = t.length + 1,
    r = Array.from({
      length: n
    }, () => Array(i).fill(0));
  for (let s = 1; s < n; s++) for (let o = 1; o < i; o++) e[s - 1] === t[o - 1] ? r[s][o] = r[s - 1][o - 1] + 1 : r[s][o] = Math.max(r[s - 1][o], r[s][o - 1]);
  return r;
}
function dDb(e, t, n) {
  const i = [];
  let r = t.length,
    s = n.length;
  for (; r > 0 || s > 0;) r > 0 && s > 0 && t[r - 1] === n[s - 1] ? (i.unshift({
    value: t[r - 1]
  }), r--, s--) : s > 0 && (r === 0 || e[r][s - 1] >= e[r - 1][s]) ? (i.unshift({
    added: !0,
    value: n[s - 1]
  }), s--) : r > 0 && (s === 0 || e[r][s - 1] < e[r - 1][s]) && (i.unshift({
    removed: !0,
    value: t[r - 1]
  }), r--);
  return i;
}
function hDb(e) {
  const t = [];
  let n = null;
  for (const i of e) n && n.added === i.added && n.removed === i.removed ? n.value += `
` + i.value : (n && t.push(n), n = {
    ...i
  });
  return n && t.push(n), t;
}
function pDb(e) {
  const t = [...e];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n],
      r = e.find((o, a) => a > n && !o.added),
      s = e.find((o, a) => a > n && !o.removed);
    i.removed ? r && (t[n].value += `
`) : i.added ? s && (t[n].value += `
`) : r && s ? t[n].value += `
` : r ? r.value = `
` + r.value : s && (s.value = `
` + s.value);
  }
  return t.filter(n => n.value !== "");
}
nt(), Qt(), Gl(), ea(), eo(), I(), UU(), nt(), rr(), Jt(), us(), Tm(), Gc(), Na(), Sse(), Gl(), El(), Qt(), ni(), mm(), dn(), ea();
var mDb = 10;
function sNp() {
  let e = "abcdefghijklmnopqrstuvwxyz",
    t = "";
  for (let n = 0; n < 10; n++) t += e.charAt(Math.floor(Math.random() * e.length));
  return t;
}
var BQt = class extends KMe {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(e, {
      showFrame: !0,
      showArrow: !1,
      isResizeable: !0,
      isAccessible: !0
    }, s), this._where = t, this.values = n, this.suggestion = i, this.reactiveStorageService = o, this.editorGroupsService = a, this.modelService = c, this.languageService = l, this.menuService = u, this.contextKeyService = h, this.cppService = p, this._editor = e, this._themeService = r, this.create(), this._applyTheme(this._themeService.getColorTheme()), this._disposables.add(this._themeService.onDidColorThemeChange(this._applyTheme, this)), this._disposables.add(this.editorGroupsService.onDidChangeActiveGroup(() => this.dispose())), this._disposables.add(this._editor.onDidDispose(() => this.dispose())), this._disposables.add(this._editor.onDidChangeModel(() => this.dispose())), this._disposables.add(this.cppService.peekViewSuggestion.event(g => {
      !g && !this._previousPeekViewSuggestion && this.dispose(), this._previousPeekViewSuggestion = g;
    })), this._previousPeekViewSuggestion = this.cppService.peekViewSuggestion.value, this._disposables.add(this.cppService.suggestion.event(g => {
      g && this.dispose();
    })), this._show();
  }
  dispose() {
    this._disposables.dispose(), super.dispose();
  }
  _applyTheme(e) {
    const t = e.getColor(f0e) || Ri.transparent;
    this.style({
      arrowColor: t,
      frameColor: t,
      headerBackgroundColor: e.getColor(DXe) || Ri.transparent,
      primaryHeadingColor: e.getColor(PXe),
      secondaryHeadingColor: e.getColor(LXe)
    });
  }
  _show() {
    this._isShowing || super.show(_t.fromPositions(this._where), mDb), this._isShowing = !0;
  }
  _fillHead(e) {
    const t = ze(".cpp-peek-view-title", {});
    e.appendChild(t), e.style.zIndex = "1000", e.style.position = "relative", e.style.padding = "0 8px";
    const n = Ze(t, ze("div.cpp-peek-view-title-text"));
    n.textContent = "Cursor Tab Preview", super._fillHead(e), this._disposables.add(this._actionbarWidget.actionRunner.onWillRun(() => this.editor.focus()));
    const i = this.menuService.createMenu(BQt.TitleMenu, this.contextKeyService),
      r = () => {
        const s = HY(i.getActions()),
          o = this._actionbarWidget.getAction(this._actionbarWidget.viewItems.length - 1);
        this._actionbarWidget.clear(), this._actionbarWidget.push(s, {
          label: !1,
          icon: !0
        }), o && this._actionbarWidget.push([o], {
          label: !1,
          icon: !0
        });
      };
    this._disposables.add(i), this._disposables.add(i.onDidChange(r)), r();
  }
  _fillBody(e) {
    const t = this._editor.getModel();
    if (!t) return;
    const n = this.languageService.createById(t.getLanguageId()),
      i = this.modelService.createModel(this.values.original, n, Ae.parse(`cpp-diff-peek-view-widget-anysphere://${sNp()}`), !1, !0, !0),
      r = this.languageService.createById(i.getLanguageId()),
      s = this.modelService.createModel(this.values.new, r, Ae.parse(`cpp-diff-peek-view-widget-anysphere://${sNp()}`), !1, !0, !0),
      o = this.editor.getLayoutInfo(),
      a = this.instantiationService.createInstance(hN, e, {
        stickyScroll: {
          enabled: !1
        },
        readOnly: !0,
        renderSideBySide: !1,
        dimension: {
          width: this._getWidth(o),
          height: e.clientHeight
        }
      }, {
        originalEditor: {
          isSimpleWidget: !0,
          contributions: []
        },
        modifiedEditor: {
          isSimpleWidget: !0,
          contributions: []
        }
      });
    a.setModel({
      original: i,
      modified: s
    }), a.waitForDiff().then(() => {
      a.revealFirstDiff();
    });
    const c = new ResizeObserver(() => {
      const l = this.editor.getLayoutInfo();
      a.layout({
        width: this._getWidth(l),
        height: e.clientHeight
      });
    });
    c.observe(e), this._disposables.add({
      dispose: () => {
        c.disconnect();
      }
    }), this.diffEditor = a;
  }
};
BQt.TitleMenu = new Le("cpp-diff-peek-view/title"), BQt = re([C(4, Gr), C(5, wt), C(6, Co), C(7, ys), C(8, yc), C(9, gc), C(10, hu), C(11, Tn), C(12, D2)], BQt);
function gDb(e, t, n, i, r) {
  return r.createInstance(BQt, e, t, n, i);
}
wi(), qp(), I(), rr(), I(), ya();
var vfr = class {
  constructor(e, t, n) {
    this.contents = e, this.uri = t, this.versionId = n;
  }
  getValueInRange(e, t) {
    return yDb(this.contents, e);
  }
  getLineMaxColumn(e) {
    return _Db(this.contents, e);
  }
  getPositionAt(e) {
    return fDb(this.contents, e);
  }
  getOffsetAt(e) {
    return vDb(this.contents, e);
  }
  getValue(e, t) {
    return this.contents;
  }
  getValueLength(e, t) {
    return this.contents.length;
  }
  getLineCount() {
    return this.contents.split(`
`).length;
  }
  getVersionId() {
    return this.versionId ?? 0;
  }
};
function fDb(e, t) {
  const n = e.split(`
`);
  let i = 0,
    r = 1;
  for (const s of n) {
    if (i + s.length + 1 > t) return new Yn(r, t - i + 1);
    i += s.length + 1, r++;
  }
  return new Yn(n.length, n[n.length - 1].length + 1);
}
function vDb(e, t) {
  const n = e.split(`
`);
  let i = 0;
  if (t.lineNumber > n.length || t.lineNumber < 1) return -1;
  for (let r = 0; r < t.lineNumber - 1; r++) i += n[r].length + 1;
  return i += Math.min(t.column - 1, n[t.lineNumber - 1].length), i;
}
function _Db(e, t) {
  if (t < 1) return 0;
  const n = e.split(`
`);
  return t > n.length ? n[n.length - 1].length + 1 : n[t - 1].length + 1;
}
function bDb(e, t) {
  const n = e.split(`
`),
    i = t.startLineNumber - 1,
    r = t.endLineNumberInclusive - 1,
    s = t.startColumn - 1;
  let o = t.endColumn - 1;
  const a = n.slice(i, r + 1);
  return a.length === 0 ? "" : (r >= n.length && (o = void 0), a.length === 1 ? a[0] = a[0].slice(s, o) : (a[0] = a[0].slice(s), a[a.length - 1] = a[a.length - 1].slice(0, o)), a.join(`
`));
}
function yDb(e, t) {
  return bDb(e, {
    startColumn: t.startColumn,
    startLineNumber: t.startLineNumber,
    endColumn: t.endColumn,
    endLineNumberInclusive: t.endLineNumber
  });
}
function EKo(e, t) {
  return new vfr(e, t);
}
function SDb(e) {
  const t = e.uri,
    n = e.getValue(),
    i = e.getVersionId();
  return new vfr(n, t, i);
}
function kDb(e, t) {
  const n = t.reduce((i, r) => tNp(i, r), e.getValue());
  return new vfr(n, e.uri, e.getVersionId() + 1);
}
function wDb(e, t) {
  const n = tNp(e.getValue(), t);
  return new vfr(n, e.uri, e.getVersionId() + 1);
}
ya(), Qt(), I();
var CDb = !1,
  TDb = !1,
  jR = CDb ? console.log : () => {},
  oNp = (e, t) => {
    const n = e.split(t),
      r = n.length.toString().length;
    return n.map((s, o) => `${(o + 1).toString().padStart(r, " ")}: ${s}`).join(t);
  },
  QHe = (e, t, n, i = !1) => {
    const r = e.split(n);
    if (i) {
      const s = r[0];
      s !== void 0 && s === "" && e !== `
` && r.shift();
      const o = r[r.length - 1];
      if (o !== void 0 && o === "" && e !== `
` && r.pop(), r.length === 0) return {
        lineNumber: t,
        column: 1
      };
    }
    return {
      lineNumber: t + r.length - 1,
      column: r[r.length - 1].length + 1
    };
  };
function EDb(e, t, n, i, r = !1) {
  let s = "",
    o = "",
    a,
    c,
    l;
  const u = [],
    h = g => {
      if (l !== void 0) {
        const f = QHe(g, i.startLineNumber, n, r);
        u.push({
          startLineNumber: l.lineNumber,
          startColumn: l.column,
          endLineNumber: f.lineNumber,
          endColumn: f.column
        });
      }
      l = void 0;
    };
  for (const g of t) g.removed ? (l = QHe(s, i.startLineNumber, n, r), a === void 0 && (a = l), c = QHe(s + g.value, i.startLineNumber, n, r)) : h(s), g.added || (s += g.value), g.removed || (o += g.value);
  if (h(s), a === void 0 || c === void 0) throw new Error("firstRemovedPositionInFullBeforeModel or lastRemovedPositionInFullBeforeModel is undefined");
  let p;
  return p = IKo(e, a, c, !0, !0), {
    changesRangeInBeforeFullModel: p,
    selectiveNewText: "",
    addedRangesInNewFullModel: [],
    lineCount: 0,
    deletion: !0,
    deletedRanges: u
  };
}
function aNp(e, t, n, i, r = !1) {
  const s = [];
  if (e.some(M => M.removed) && !e.some(M => M.added)) return EDb(t, e, n, i, r);
  jR("[ian] changes", e);
  let o = "",
    a = "",
    c,
    l,
    u,
    h,
    p,
    g,
    f;
  const v = M => {
    if (c !== void 0) {
      const D = QHe(M, i.startLineNumber, n);
      s.push({
        startLineNumber: c.lineNumber,
        startColumn: c.column,
        endLineNumber: D.lineNumber,
        endColumn: D.column
      });
    }
    c = void 0;
  };
  for (const M of e) {
    if (M.added) {
      c = QHe(a, i.startLineNumber, n, r);
      const D = QHe(o, i.startLineNumber, n, r);
      if (l === void 0) {
        let L = o;
        f !== void 0 && o.endsWith(f) && (L = o.slice(0, -f.length)), l = QHe(L, i.startLineNumber, n, r), g = M.value;
      }
      u = D, h === void 0 && (h = QHe(a, 1, n, r)), p = QHe(a + M.value, 1, n, r);
    } else v(a), M.removed && (f = M.value);
    M.added || (o += M.value), M.removed || (a += M.value);
  }
  v(a);
  const b = g !== void 0 && g.startsWith(`
`);
  jR("[ian] firstAddedPositionInFullBeforeModel", l), jR("[ian] lastAddedPositionInFullBeforeModel", u), jR("[ian] firstAddedPositionInSubsetAfterModel", h), jR("[ian] lastAddedPositionInSubsetAfterModel", p), jR("[ian] trimStart", b);
  let y = i;
  u !== void 0 && l !== void 0 && (y = IKo(t, l, u, b, !1));
  const w = EKo(a, Ae.parse(""));
  let E;
  p !== void 0 && h !== void 0 && (E = IKo(w, h, p, b, !0)), jR(`[ian] afterModel value:
` + oNp(w.getValue(), n)), jR("[ian] afterRange", E);
  const x = E ? w.getValueInRange(E) : "";
  return {
    changesRangeInBeforeFullModel: y,
    selectiveNewText: x,
    addedRangesInNewFullModel: s.map(M => _t.lift(M)),
    lineCount: x.split(n).length,
    deletion: !1
  };
}
function IDb(e, t) {
  return t.column > e.getLineMaxColumn(t.lineNumber) ? t.lineNumber < e.getLineCount() ? new Yn(t.lineNumber + 1, 1) : t : new Yn(t.lineNumber, 1);
}
function xDb(e, t) {
  return t.column === 1 && t.lineNumber > 1 ? new Yn(t.lineNumber - 1, e.getLineMaxColumn(t.lineNumber - 1)) : t;
}
function IKo(e, t, n, i, r) {
  if (t.lineNumber === n.lineNumber && t.column === n.column) return new _t(t.lineNumber, t.column, n.lineNumber, n.column);
  if (t.lineNumber === n.lineNumber) return new _t(t.lineNumber, 1, n.lineNumber, e.getLineMaxColumn(n.lineNumber));
  let s = t;
  if (i && (s = IDb(e, t)), s.lineNumber === n.lineNumber) return new _t(s.lineNumber, 1, n.lineNumber, e.getLineMaxColumn(n.lineNumber));
  let o = n;
  return r && (o = xDb(e, n)), new _t(s.lineNumber, 1, o.lineNumber, e.getLineMaxColumn(o.lineNumber));
}
KP(), I(), Hr(), we(), Cc();
var zpe = class extends Ee {
  constructor(e) {
    super(), this._editor = e, this._altListeningMouse = !1, this._altMouseTriggered = !1, this._register(this._editor.onMouseDown(t => {
      this._altListeningMouse && (this._altMouseTriggered = !0);
    })), this._register(this._editor.onKeyDown(t => {
      t.equals(Me.Alt) && (this._altListeningMouse || (this._altMouseTriggered = !1), this._altListeningMouse = !0);
    })), this._register(this._editor.onKeyUp(t => {
      t.equals(Me.Alt) && (this._altMouseTriggered && t.preventDefault(), this._altListeningMouse = !1, this._altMouseTriggered = !1);
    }));
  }
};
zpe.ID = "editor.contrib.menuPreventer", vp(zpe.ID, zpe, 2), Cc(), xo(), ao(), Tp(), iwt(), kd(), kbn();
var ADb = "cpp-suggestion-red-background",
  xKo = {
    readOnly: !0,
    wordWrap: "off",
    wordWrapOverride1: "off",
    wordWrapOverride2: "off",
    glyphMargin: !1,
    lineDecorationsWidth: 0,
    lineNumbersMinChars: 0,
    lineNumbers: "off",
    folding: !1,
    scrollBeyondLastLine: !1,
    renderLineHighlight: "none",
    renderWhitespace: "none",
    minimap: {
      enabled: !1
    },
    quickSuggestions: !1,
    automaticLayout: !1,
    automaticLayoutIgnoreHeight: !0,
    guides: {
      indentation: !1
    },
    scrollbar: {
      horizontal: void 0,
      vertical: void 0,
      horizontalScrollbarSize: 0,
      verticalScrollbarSize: 0,
      arrowSize: 0,
      verticalSliderSize: 0,
      horizontalSliderSize: 0,
      ignoreVerticalScrolling: !0,
      useShadows: !1,
      alwaysConsumeMouseWheel: !1
    },
    hover: {
      enabled: !1
    }
  };
function AKo() {
  let e = "abcdefghijklmnopqrstuvwxyz",
    t = "";
  for (let n = 0; n < 10; n++) t += e.charAt(Math.floor(Math.random() * e.length));
  return t;
}
var cNp = i0e("editorCppGhostText", {
    createHTML: e => e
  }),
  UQt;
(e => {
  let t;
  (i => {
    i[i.Hidden = 0] = "Hidden", i[i.Showing = 1] = "Showing";
  })(t = e.Type || (e.Type = {})), e.Hidden = {
    type: 0
  };
  class n {
    constructor(r, s) {
      this.editorPosition = r, this.widgetPosition = s, this.type = 1;
    }
  }
  e.Showing = n;
})(UQt || (UQt = {}));