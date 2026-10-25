function oJp(t) {
  const e = spd.createSortPermutation(t, x6(r => r.range, zt.compareRangesUsingStarts)),
    i = new mhe(e.apply(t)).getNewRanges();
  return e.inverse().apply(i);
}
function lvk(t, e) {
  const n = Sc("result", []),
    i = [];
  return e.add(eh(r => {
    const s = t.read(r);
    vf(o => {
      if (s.length !== i.length) {
        i.length = s.length;
        for (let a = 0; a < i.length; a++) i[a] || (i[a] = Sc("item", s[a]));
        n.set([...i], o);
      }
      i.forEach((a, l) => a.set(s[l], o));
    });
  })), n;
}
var aJp,
  lJp,
  cJp,
  T0i = L({
    "utils.js"() {
      "use strict";

      E(), ho(), bi(), Qc(), uRe(), qc(), FZo(), Js(), IZ(), aJp = [], lJp = class {
        constructor(t, e) {
          if (this.startColumn = t, this.endColumnExclusive = e, t > e) throw new Ph(`startColumn ${t} cannot be after endColumnExclusive ${e}`);
        }
        toRange(t) {
          return new zt(t, this.startColumn, t, this.endColumnExclusive);
        }
        equals(t) {
          return this.startColumn === t.startColumn && this.endColumnExclusive === t.endColumnExclusive;
        }
      }, cJp = class {
        constructor(t) {
          this._contextKeyService = t;
        }
        bind(t, e) {
          return bHe(t, this._contextKeyService, e instanceof Function ? e : n => e.read(n));
        }
      };
    }
  });
function uJp(t, e) {
  return dm(t, e, dJp);
}
function dJp(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t instanceof NEn && e instanceof NEn || t instanceof WXr && e instanceof WXr ? t.equals(e) : !1;
}
var NEn,
  E0i,
  WXr,
  GXr = L({
    "ghostText.js"() {
      "use strict";

      E(), ho(), Da(), qc(), Js(), IZ(), E1t(), NEn = class {
        constructor(t, e) {
          this.lineNumber = t, this.parts = e;
        }
        equals(t) {
          return this.lineNumber === t.lineNumber && this.parts.length === t.parts.length && this.parts.every((e, n) => e.equals(t.parts[n]));
        }
        render(t, e = !1) {
          return new mhe([...this.parts.map(n => new f2(zt.fromPositions(new rr(this.lineNumber, n.column)), e ? `[${n.lines.map(i => i.line).join(`
`)}]` : n.lines.map(i => i.line).join(`
`)))]).applyToString(t);
        }
        renderForScreenReader(t) {
          if (this.parts.length === 0) return "";
          const e = this.parts[this.parts.length - 1],
            n = t.substr(0, e.column - 1);
          return new mhe([...this.parts.map(r => new f2(zt.fromPositions(new rr(1, r.column)), r.lines.map(s => s.line).join(`
`)))]).applyToString(n).substring(this.parts[0].column - 1);
        }
        isEmpty() {
          return this.parts.every(t => t.lines.length === 0);
        }
        get lineCount() {
          return 1 + this.parts.reduce((t, e) => t + e.lines.length - 1, 0);
        }
      }, E0i = class {
        constructor(t, e, n, i = []) {
          this.column = t, this.text = e, this.preview = n, this._inlineDecorations = i, this.lines = C0(this.text).map((r, s) => ({
            line: r,
            lineDecorations: kZ.filter(this._inlineDecorations, s + 1, 1, r.length + 1)
          }));
        }
        equals(t) {
          return this.column === t.column && this.lines.length === t.lines.length && this.lines.every((e, n) => e.line === t.lines[n].line && kZ.equalsArr(e.lineDecorations, t.lines[n].lineDecorations));
        }
      }, WXr = class {
        constructor(t, e, n, i = 0) {
          this.lineNumber = t, this.columnRange = e, this.text = n, this.additionalReservedLineCount = i, this.parts = [new E0i(this.columnRange.endColumnExclusive, this.text, !1)], this.newLines = C0(this.text);
        }
        renderForScreenReader(t) {
          return this.newLines.join(`
`);
        }
        render(t, e = !1) {
          const n = this.columnRange.toRange(this.lineNumber);
          return e ? new mhe([new f2(zt.fromPositions(n.getStartPosition()), "("), new f2(zt.fromPositions(n.getEndPosition()), `)[${this.newLines.join(`
`)}]`)]).applyToString(t) : new mhe([new f2(n, this.newLines.join(`
`))]).applyToString(t);
        }
        get lineCount() {
          return this.newLines.length;
        }
        isEmpty() {
          return this.parts.every(t => t.lines.length === 0);
        }
        equals(t) {
          return this.lineNumber === t.lineNumber && this.columnRange.equals(t.columnRange) && this.newLines.length === t.newLines.length && this.newLines.every((e, n) => e === t.newLines[n]) && this.additionalReservedLineCount === t.additionalReservedLineCount;
        }
      };
    }
  });
function cvk(t, e) {
  if (t = t.normalize(), e = e.normalize(), t.isEmpty) return e;
  if (e.isEmpty) return t;
  const n = [...t.edits],
    i = [];
  let r = 0;
  for (const s of e.edits) {
    for (;;) {
      const c = n[0];
      if (!c || c.replaceRange.start + r + c.newText.length >= s.replaceRange.start) break;
      n.shift(), i.push(c), r += c.newText.length - c.replaceRange.length;
    }
    const o = r;
    let a, l;
    for (;;) {
      const c = n[0];
      if (!c || c.replaceRange.start + r > s.replaceRange.endExclusive) break;
      a || (a = c), l = c, n.shift(), r += c.newText.length - c.replaceRange.length;
    }
    if (!a) i.push(new yF(s.replaceRange.delta(-r), s.newText));else {
      let c = "";
      const u = s.replaceRange.start - (a.replaceRange.start + o);
      u > 0 && (c = a.newText.slice(0, u));
      const d = l.replaceRange.endExclusive + r - s.replaceRange.endExclusive;
      if (d > 0) {
        const f = new yF(km.ofStartAndLength(l.replaceRange.endExclusive, 0), l.newText.slice(-d));
        n.unshift(f), r -= f.newText.length - f.replaceRange.length;
      }
      const h = c + s.newText,
        p = new km(Math.min(a.replaceRange.start, s.replaceRange.start - o), s.replaceRange.endExclusive - r);
      i.push(new yF(p, h));
    }
  }
  for (;;) {
    const s = n.shift();
    if (!s) break;
    i.push(s);
  }
  return new bot(i).normalize();
}
function uvk(t, e) {
  t = t.slice();
  const n = [];
  let i = 0;
  for (const r of e.edits) {
    for (;;) {
      const o = t[0];
      if (!o || o.endExclusive >= r.replaceRange.start) break;
      t.shift(), n.push(o.delta(i));
    }
    const s = [];
    for (;;) {
      const o = t[0];
      if (!o || !o.intersectsOrTouches(r.replaceRange)) break;
      t.shift(), s.push(o);
    }
    for (let o = s.length - 1; o >= 0; o--) {
      let a = s[o];
      const l = a.intersect(r.replaceRange).length;
      a = a.deltaEnd(-l + (o === 0 ? r.newText.length : 0));
      const c = a.start - r.replaceRange.start;
      c > 0 && (a = a.delta(-c)), o !== 0 && (a = a.delta(r.newText.length)), a = a.delta(-(r.newText.length - r.replaceRange.length)), t.unshift(a);
    }
    i += r.newText.length - r.replaceRange.length;
  }
  for (;;) {
    const r = t[0];
    if (!r) break;
    t.shift(), n.push(r.delta(i));
  }
  return n;
}
var qXr,
  bot,
  yF,
  oqt = L({
    "offsetEdit.js"() {
      "use strict";

      E(), bi(), $3(), qXr = class nln {
        constructor(e) {
          this.edits = e;
          let n = -1;
          for (const i of e) {
            if (!(i.replaceRange.start >= n)) throw new Ph(`Edits must be disjoint and sorted. Found ${i} after ${n}`);
            n = i.replaceRange.endExclusive;
          }
        }
        static fromJson(e) {
          return new nln(e.map(yF.fromJson));
        }
        static replace(e, n) {
          return new nln([new yF(e, n)]);
        }
        static insert(e, n) {
          return nln.replace(km.emptyAt(e), n);
        }
        normalize() {
          const e = [];
          let n;
          for (const i of this.edits) i.newText.length === 0 && i.replaceRange.length === 0 || (n && n.replaceRange.endExclusive === i.replaceRange.start ? n = new yF(n.replaceRange.join(i.replaceRange), n.newText + i.newText) : (n && e.push(n), n = i));
          return n && e.push(n), new nln(e);
        }
        toString() {
          return `[${this.edits.map(n => n.toString()).join(", ")}]`;
        }
        apply(e) {
          const n = [];
          let i = 0;
          for (const r of this.edits) n.push(e.substring(i, r.replaceRange.start)), n.push(r.newText), i = r.replaceRange.endExclusive;
          return n.push(e.substring(i)), n.join("");
        }
        compose(e) {
          return cvk(this, e);
        }
        inverse(e) {
          const n = [];
          let i = 0;
          for (const r of this.edits) n.push(new yF(km.ofStartAndLength(r.replaceRange.start + i, r.newText.length), e.substring(r.replaceRange.start, r.replaceRange.endExclusive))), i += r.newText.length - r.replaceRange.length;
          return new nln(n);
        }
        getNewTextRanges() {
          const e = [];
          let n = 0;
          for (const i of this.edits) e.push(km.ofStartAndLength(i.replaceRange.start + n, i.newText.length)), n += i.newText.length - i.replaceRange.length;
          return e;
        }
        get isEmpty() {
          return this.edits.length === 0;
        }
        tryRebase(e, n) {
          const i = [];
          let r = 0,
            s = 0,
            o = 0;
          for (; s < this.edits.length || r < e.edits.length;) {
            const a = e.edits[r],
              l = this.edits[s];
            if (l) {
              if (!a) i.push(new yF(l.replaceRange.delta(o), l.newText)), s++;else if (l.replaceRange.intersectsOrTouches(a.replaceRange)) {
                if (s++, n) return;
              } else l.replaceRange.start < a.replaceRange.start ? (i.push(new yF(l.replaceRange.delta(o), l.newText)), s++) : (r++, o += a.newText.length - a.replaceRange.length);
            } else break;
          }
          return new nln(i);
        }
        applyToOffset(e) {
          let n = 0;
          for (const i of this.edits) if (i.replaceRange.start <= e) {
            if (e < i.replaceRange.endExclusive) return i.replaceRange.start + n;
            n += i.newText.length - i.replaceRange.length;
          } else break;
          return e + n;
        }
        applyToOffsetRange(e) {
          return new km(this.applyToOffset(e.start), this.applyToOffset(e.endExclusive));
        }
        applyInverseToOffset(e) {
          let n = 0;
          for (const i of this.edits) {
            const r = i.newText.length;
            if (i.replaceRange.start <= e - n) {
              if (e - n < i.replaceRange.start + r) return i.replaceRange.start;
              n += r - i.replaceRange.length;
            } else break;
          }
          return e - n;
        }
        equals(e) {
          if (this.edits.length !== e.edits.length) return !1;
          for (let n = 0; n < this.edits.length; n++) if (!this.edits[n].equals(e.edits[n])) return !1;
          return !0;
        }
      }, qXr.empty = new qXr([]), bot = qXr, yF = class kso {
        constructor(e, n) {
          this.replaceRange = e, this.newText = n;
        }
        static fromJson(e) {
          return new kso(km.ofStartAndLength(e.pos, e.len), e.txt);
        }
        static insert(e, n) {
          return new kso(km.emptyAt(e), n);
        }
        static replace(e, n) {
          return new kso(e, n);
        }
        toString() {
          return `${this.replaceRange} -> "${this.newText}"`;
        }
        get isEmpty() {
          return this.newText.length === 0 && this.replaceRange.length === 0;
        }
        apply(e) {
          return e.substring(0, this.replaceRange.start) + this.newText + e.substring(this.replaceRange.endExclusive);
        }
        getRangeAfterApply() {
          return new km(this.replaceRange.start, this.replaceRange.start + this.newText.length);
        }
        equals(e) {
          return this.replaceRange.equals(e.replaceRange) && this.newText === e.newText;
        }
      };
    }
  });
function hJp(t, e, n, i) {
  return new Jbn(t, e, n).ComputeDiff(i);
}
function dvk(t) {
  if (t.length <= 1) return t;
  const e = [t[0]];
  let n = e[0];
  for (let i = 1, r = t.length; i < r; i++) {
    const s = t[i],
      o = s.originalStart - (n.originalStart + n.originalLength),
      a = s.modifiedStart - (n.modifiedStart + n.modifiedLength);
    Math.min(o, a) < mJp ? (n.originalLength = s.originalStart + s.originalLength - n.originalStart, n.modifiedLength = s.modifiedStart + s.modifiedLength - n.modifiedStart) : (e.push(s), n = s);
  }
  return e;
}
function DUa(t, e) {
  const n = vY(t);
  return n === -1 ? e : n + 1;
}
function NUa(t, e) {
  const n = cAe(t);
  return n === -1 ? e : n + 2;
}
function pJp(t) {
  if (t === 0) return () => !0;
  const e = Date.now();
  return () => Date.now() - e < t;
}