class FreeDrawOutliner {
  #xa;
  #Ea = [];
  #Ca;
  #_a;
  #Sa = [];
  #Ta = new Float32Array(18);
  #Da;
  #Ma;
  #ka;
  #Pa;
  #Ia;
  #Fa;
  #Ra = [];
  static #La = 8;
  static #Ba = 2;
  static #Oa = FreeDrawOutliner.#La + FreeDrawOutliner.#Ba;
  constructor({
    x: t,
    y: e
  }, i, s, n, r, a = 0) {
    this.#xa = i;
    this.#Fa = n * s;
    this.#_a = r;
    this.#Ta.set([NaN, NaN, NaN, NaN, t, e], 6);
    this.#Ca = a;
    this.#Pa = FreeDrawOutliner.#La * s;
    this.#ka = FreeDrawOutliner.#Oa * s;
    this.#Ia = s;
    this.#Ra.push(t, e);
  }
  isEmpty() {
    return isNaN(this.#Ta[8]);
  }
  #Na() {
    const t = this.#Ta.subarray(4, 6),
      e = this.#Ta.subarray(16, 18),
      [i, s, n, r] = this.#xa;
    return [(this.#Da + (t[0] - e[0]) / 2 - i) / n, (this.#Ma + (t[1] - e[1]) / 2 - s) / r, (this.#Da + (e[0] - t[0]) / 2 - i) / n, (this.#Ma + (e[1] - t[1]) / 2 - s) / r];
  }
  add({
    x: t,
    y: e
  }) {
    this.#Da = t;
    this.#Ma = e;
    const [i, s, n, r] = this.#xa;
    let [a, o, l, h] = this.#Ta.subarray(8, 12);
    const d = t - l,
      c = e - h,
      u = Math.hypot(d, c);
    if (u < this.#ka) return !1;
    const p = u - this.#Pa,
      g = p / u,
      m = g * d,
      f = g * c;
    let b = a,
      w = o;
    a = l;
    o = h;
    l += m;
    h += f;
    this.#Ra?.push(t, e);
    const y = m / p,
      A = -f / p * this.#Fa,
      v = y * this.#Fa;
    this.#Ta.set(this.#Ta.subarray(2, 8), 0);
    this.#Ta.set([l + A, h + v], 4);
    this.#Ta.set(this.#Ta.subarray(14, 18), 12);
    this.#Ta.set([l - A, h - v], 16);
    if (isNaN(this.#Ta[6])) {
      if (0 === this.#Sa.length) {
        this.#Ta.set([a + A, o + v], 2);
        this.#Sa.push(NaN, NaN, NaN, NaN, (a + A - i) / n, (o + v - s) / r);
        this.#Ta.set([a - A, o - v], 14);
        this.#Ea.push(NaN, NaN, NaN, NaN, (a - A - i) / n, (o - v - s) / r);
      }
      this.#Ta.set([b, w, a, o, l, h], 6);
      return !this.isEmpty();
    }
    this.#Ta.set([b, w, a, o, l, h], 6);
    if (Math.abs(Math.atan2(w - o, b - a) - Math.atan2(f, m)) < Math.PI / 2) {
      [a, o, l, h] = this.#Ta.subarray(2, 6);
      this.#Sa.push(NaN, NaN, NaN, NaN, ((a + l) / 2 - i) / n, ((o + h) / 2 - s) / r);
      [a, o, b, w] = this.#Ta.subarray(14, 18);
      this.#Ea.push(NaN, NaN, NaN, NaN, ((b + a) / 2 - i) / n, ((w + o) / 2 - s) / r);
      return !0;
    }
    [b, w, a, o, l, h] = this.#Ta.subarray(0, 6);
    this.#Sa.push(((b + 5 * a) / 6 - i) / n, ((w + 5 * o) / 6 - s) / r, ((5 * a + l) / 6 - i) / n, ((5 * o + h) / 6 - s) / r, ((a + l) / 2 - i) / n, ((o + h) / 2 - s) / r);
    [l, h, a, o, b, w] = this.#Ta.subarray(12, 18);
    this.#Ea.push(((b + 5 * a) / 6 - i) / n, ((w + 5 * o) / 6 - s) / r, ((5 * a + l) / 6 - i) / n, ((5 * o + h) / 6 - s) / r, ((a + l) / 2 - i) / n, ((o + h) / 2 - s) / r);
    return !0;
  }
  toSVGPath() {
    if (this.isEmpty()) return "";
    const t = this.#Sa,
      e = this.#Ea;
    if (isNaN(this.#Ta[6]) && !this.isEmpty()) return this.#Ua();
    const i = [];
    i.push(`M${t[4]} ${t[5]}`);
    for (let e = 6; e < t.length; e += 6) isNaN(t[e]) ? i.push(`L${t[e + 4]} ${t[e + 5]}`) : i.push(`C${t[e]} ${t[e + 1]} ${t[e + 2]} ${t[e + 3]} ${t[e + 4]} ${t[e + 5]}`);
    this.#Ha(i);
    for (let t = e.length - 6; t >= 6; t -= 6) isNaN(e[t]) ? i.push(`L${e[t + 4]} ${e[t + 5]}`) : i.push(`C${e[t]} ${e[t + 1]} ${e[t + 2]} ${e[t + 3]} ${e[t + 4]} ${e[t + 5]}`);
    this.#za(i);
    return i.join(" ");
  }
  #Ua() {
    const [t, e, i, s] = this.#xa,
      [n, r, a, o] = this.#Na();
    return `M${(this.#Ta[2] - t) / i} ${(this.#Ta[3] - e) / s} L${(this.#Ta[4] - t) / i} ${(this.#Ta[5] - e) / s} L${n} ${r} L${a} ${o} L${(this.#Ta[16] - t) / i} ${(this.#Ta[17] - e) / s} L${(this.#Ta[14] - t) / i} ${(this.#Ta[15] - e) / s} Z`;
  }
  #za(t) {
    const e = this.#Ea;
    t.push(`L${e[4]} ${e[5]} Z`);
  }
  #Ha(t) {
    const [e, i, s, n] = this.#xa,
      r = this.#Ta.subarray(4, 6),
      a = this.#Ta.subarray(16, 18),
      [o, l, h, d] = this.#Na();
    t.push(`L${(r[0] - e) / s} ${(r[1] - i) / n} L${o} ${l} L${h} ${d} L${(a[0] - e) / s} ${(a[1] - i) / n}`);
  }
  newFreeDrawOutline(t, e, i, s, n, r) {
    return new FreeDrawOutline(t, e, i, s, n, r);
  }
  getOutlines() {
    const t = this.#Sa,
      e = this.#Ea,
      i = this.#Ta,
      [s, n, r, a] = this.#xa,
      o = new Float32Array((this.#Ra?.length ?? 0) + 2);
    for (let t = 0, e = o.length - 2; t < e; t += 2) {
      o[t] = (this.#Ra[t] - s) / r;
      o[t + 1] = (this.#Ra[t + 1] - n) / a;
    }
    o[o.length - 2] = (this.#Da - s) / r;
    o[o.length - 1] = (this.#Ma - n) / a;
    if (isNaN(i[6]) && !this.isEmpty()) return this.#Ga(o);
    const l = new Float32Array(this.#Sa.length + 24 + this.#Ea.length);
    let h = t.length;
    for (let e = 0; e < h; e += 2) if (isNaN(t[e])) l[e] = l[e + 1] = NaN;else {
      l[e] = t[e];
      l[e + 1] = t[e + 1];
    }
    h = this.#Wa(l, h);
    for (let t = e.length - 6; t >= 6; t -= 6) for (let i = 0; i < 6; i += 2) if (isNaN(e[t + i])) {
      l[h] = l[h + 1] = NaN;
      h += 2;
    } else {
      l[h] = e[t + i];
      l[h + 1] = e[t + i + 1];
      h += 2;
    }
    this.#Va(l, h);
    return this.newFreeDrawOutline(l, o, this.#xa, this.#Ia, this.#Ca, this.#_a);
  }
  #Ga(t) {
    const e = this.#Ta,
      [i, s, n, r] = this.#xa,
      [a, o, l, h] = this.#Na(),
      d = new Float32Array(36);
    d.set([NaN, NaN, NaN, NaN, (e[2] - i) / n, (e[3] - s) / r, NaN, NaN, NaN, NaN, (e[4] - i) / n, (e[5] - s) / r, NaN, NaN, NaN, NaN, a, o, NaN, NaN, NaN, NaN, l, h, NaN, NaN, NaN, NaN, (e[16] - i) / n, (e[17] - s) / r, NaN, NaN, NaN, NaN, (e[14] - i) / n, (e[15] - s) / r], 0);
    return this.newFreeDrawOutline(d, t, this.#xa, this.#Ia, this.#Ca, this.#_a);
  }
  #Va(t, e) {
    const i = this.#Ea;
    t.set([NaN, NaN, NaN, NaN, i[4], i[5]], e);
    return e + 6;
  }
  #Wa(t, e) {
    const i = this.#Ta.subarray(4, 6),
      s = this.#Ta.subarray(16, 18),
      [n, r, a, o] = this.#xa,
      [l, h, d, c] = this.#Na();
    t.set([NaN, NaN, NaN, NaN, (i[0] - n) / a, (i[1] - r) / o, NaN, NaN, NaN, NaN, l, h, NaN, NaN, NaN, NaN, d, c, NaN, NaN, NaN, NaN, (s[0] - n) / a, (s[1] - r) / o], e);
    return e + 24;
  }
}
class FreeDrawOutline extends Outline {
  #xa;
  #$a = new Float32Array(4);
  #Ca;
  #_a;
  #Ra;
  #Ia;
  #ja;
  constructor(t, e, i, s, n, r) {
    super();
    this.#ja = t;
    this.#Ra = e;
    this.#xa = i;
    this.#Ia = s;
    this.#Ca = n;
    this.#_a = r;
    this.firstPoint = [NaN, NaN];
    this.lastPoint = [NaN, NaN];
    this.#qa(r);
    const [a, o, l, h] = this.#$a;
    for (let e = 0, i = t.length; e < i; e += 2) {
      t[e] = (t[e] - a) / l;
      t[e + 1] = (t[e + 1] - o) / h;
    }
    for (let t = 0, i = e.length; t < i; t += 2) {
      e[t] = (e[t] - a) / l;
      e[t + 1] = (e[t + 1] - o) / h;
    }
  }
  toSVGPath() {
    const t = [`M${this.#ja[4]} ${this.#ja[5]}`];
    for (let e = 6, i = this.#ja.length; e < i; e += 6) isNaN(this.#ja[e]) ? t.push(`L${this.#ja[e + 4]} ${this.#ja[e + 5]}`) : t.push(`C${this.#ja[e]} ${this.#ja[e + 1]} ${this.#ja[e + 2]} ${this.#ja[e + 3]} ${this.#ja[e + 4]} ${this.#ja[e + 5]}`);
    t.push("Z");
    return t.join(" ");
  }
  serialize([t, e, i, s], n) {
    const r = i - t,
      a = s - e;
    let o, l;
    switch (n) {
      case 0:
        o = Outline._rescale(this.#ja, t, s, r, -a);
        l = Outline._rescale(this.#Ra, t, s, r, -a);
        break;
      case 90:
        o = Outline._rescaleAndSwap(this.#ja, t, e, r, a);
        l = Outline._rescaleAndSwap(this.#Ra, t, e, r, a);
        break;
      case 180:
        o = Outline._rescale(this.#ja, i, e, -r, a);
        l = Outline._rescale(this.#Ra, i, e, -r, a);
        break;
      case 270:
        o = Outline._rescaleAndSwap(this.#ja, i, s, -r, -a);
        l = Outline._rescaleAndSwap(this.#Ra, i, s, -r, -a);
    }
    return {
      outline: Array.from(o),
      points: [Array.from(l)]
    };
  }
  #qa(t) {
    const e = this.#ja;
    let i = e[4],
      s = e[5];
    const n = [i, s, i, s];
    let r = i,
      a = s,
      o = i,
      l = s;
    const h = t ? Math.max : Math.min,
      d = new Float32Array(4);
    for (let t = 6, c = e.length; t < c; t += 6) {
      const c = e[t + 4],
        u = e[t + 5];
      if (isNaN(e[t])) {
        Util.pointBoundingBox(c, u, n);
        if (a > u) {
          r = c;
          a = u;
        } else a === u && (r = h(r, c));
        if (l < u) {
          o = c;
          l = u;
        } else l === u && (o = h(o, c));
      } else {
        d[0] = d[1] = 1 / 0;
        d[2] = d[3] = -1 / 0;
        Util.bezierBoundingBox(i, s, ...e.slice(t, t + 6), d);
        Util.rectBoundingBox(d[0], d[1], d[2], d[3], n);
        if (a > d[1]) {
          r = d[0];
          a = d[1];
        } else a === d[1] && (r = h(r, d[0]));
        if (l < d[3]) {
          o = d[2];
          l = d[3];
        } else l === d[3] && (o = h(o, d[2]));
      }
      i = c;
      s = u;
    }
    const c = this.#$a;
    c[0] = n[0] - this.#Ca;
    c[1] = n[1] - this.#Ca;
    c[2] = n[2] - n[0] + 2 * this.#Ca;
    c[3] = n[3] - n[1] + 2 * this.#Ca;
    this.firstPoint = [r, a];
    this.lastPoint = [o, l];
  }
  get box() {
    return this.#$a;
  }
  newOutliner(t, e, i, s, n, r = 0) {
    return new FreeDrawOutliner(t, e, i, s, n, r);
  }
  getNewOutline(t, e) {
    const [i, s, n, r] = this.#$a,
      [a, o, l, h] = this.#xa,
      d = n * l,
      c = r * h,
      u = i * l + a,
      p = s * h + o,
      g = this.newOutliner({
        x: this.#Ra[0] * d + u,
        y: this.#Ra[1] * c + p
      }, this.#xa, this.#Ia, t, this.#_a, e ?? this.#Ca);
    for (let t = 2; t < this.#Ra.length; t += 2) g.add({
      x: this.#Ra[t] * d + u,
      y: this.#Ra[t + 1] * c + p
    });
    return g.getOutlines();
  }
}
class HighlightOutliner {
  #xa;
  #Xa;
  #Ka;
  #Ya = [];
  #Qa = [];
  constructor(t, e = 0, i = 0, s = !0) {
    const n = [1 / 0, 1 / 0, -1 / 0, -1 / 0],
      r = 10 ** -4;
    for (const {
      x: i,
      y: s,
      width: a,
      height: o
    } of t) {
      const t = Math.floor((i - e) / r) * r,
        l = Math.ceil((i + a + e) / r) * r,
        h = Math.floor((s - e) / r) * r,
        d = Math.ceil((s + o + e) / r) * r,
        c = [t, h, d, !0],
        u = [l, h, d, !1];
      this.#Ya.push(c, u);
      Util.rectBoundingBox(t, h, l, d, n);
    }
    const a = n[2] - n[0] + 2 * i,
      o = n[3] - n[1] + 2 * i,
      l = n[0] - i,
      h = n[1] - i;
    let d = s ? -1 / 0 : 1 / 0,
      c = 1 / 0;
    const u = this.#Ya.at(s ? -1 : -2),
      p = [u[0], u[2]];
    for (const t of this.#Ya) {
      const [e, i, n, r] = t;
      if (!r && s) {
        if (i < c) {
          c = i;
          d = e;
        } else i === c && (d = Math.max(d, e));
      } else if (r && !s) if (i < c) {
        c = i;
        d = e;
      } else i === c && (d = Math.min(d, e));
      t[0] = (e - l) / a;
      t[1] = (i - h) / o;
      t[2] = (n - h) / o;
    }
    this.#xa = new Float32Array([l, h, a, o]);
    this.#Xa = [d, c];
    this.#Ka = p;
  }
  getOutlines() {
    this.#Ya.sort((t, e) => t[0] - e[0] || t[1] - e[1] || t[2] - e[2]);
    const t = [];
    for (const e of this.#Ya) if (e[3]) {
      t.push(...this.#Ja(e));
      this.#Za(e);
    } else {
      this.#to(e);
      t.push(...this.#Ja(e));
    }
    return this.#eo(t);
  }
  #eo(t) {
    const e = [],
      i = new Set();
    for (const i of t) {
      const [t, s, n] = i;
      e.push([t, s, i], [t, n, i]);
    }
    e.sort((t, e) => t[1] - e[1] || t[0] - e[0]);
    for (let t = 0, s = e.length; t < s; t += 2) {
      const s = e[t][2],
        n = e[t + 1][2];
      s.push(n);
      n.push(s);
      i.add(s);
      i.add(n);
    }
    const s = [];
    let n;
    for (; i.size > 0;) {
      const t = i.values().next().value;
      let [e, r, a, o, l] = t;
      i.delete(t);
      let h = e,
        d = r;
      n = [e, a];
      s.push(n);
      for (;;) {
        let t;
        if (i.has(o)) t = o;else {
          if (!i.has(l)) break;
          t = l;
        }
        i.delete(t);
        [e, r, a, o, l] = t;
        if (h !== e) {
          n.push(h, d, e, d === r ? r : a);
          h = e;
        }
        d = d === r ? a : r;
      }
      n.push(h, d);
    }
    return new HighlightOutline(s, this.#xa, this.#Xa, this.#Ka);
  }
  #io(t) {
    const e = this.#Qa;
    let i = 0,
      s = e.length - 1;
    for (; i <= s;) {
      const n = i + s >> 1,
        r = e[n][0];
      if (r === t) return n;
      r < t ? i = n + 1 : s = n - 1;
    }
    return s + 1;
  }
  #Za([, t, e]) {
    const i = this.#io(t);
    this.#Qa.splice(i, 0, [t, e]);
  }
  #to([, t, e]) {
    const i = this.#io(t);
    for (let s = i; s < this.#Qa.length; s++) {
      const [i, n] = this.#Qa[s];
      if (i !== t) break;
      if (i === t && n === e) {
        this.#Qa.splice(s, 1);
        return;
      }
    }
    for (let s = i - 1; s >= 0; s--) {
      const [i, n] = this.#Qa[s];
      if (i !== t) break;
      if (i === t && n === e) {
        this.#Qa.splice(s, 1);
        return;
      }
    }
  }
  #Ja(t) {
    const [e, i, s] = t,
      n = [[e, i, s]],
      r = this.#io(s);
    for (let t = 0; t < r; t++) {
      const [i, s] = this.#Qa[t];
      for (let t = 0, r = n.length; t < r; t++) {
        const [, a, o] = n[t];
        if (!(s <= a || o <= i)) if (a >= i) {
          if (o > s) n[t][1] = s;else {
            if (1 === r) return [];
            n.splice(t, 1);
            t--;
            r--;
          }
        } else {
          n[t][2] = i;
          o > s && n.push([e, s, o]);
        }
      }
    }
    return n;
  }
}
class HighlightOutline extends Outline {
  #xa;
  #so;
  constructor(t, e, i, s) {
    super();
    this.#so = t;
    this.#xa = e;
    this.firstPoint = i;
    this.lastPoint = s;
  }
  toSVGPath() {
    const t = [];
    for (const e of this.#so) {
      let [i, s] = e;
      t.push(`M${i} ${s}`);
      for (let n = 2; n < e.length; n += 2) {
        const r = e[n],
          a = e[n + 1];
        if (r === i) {
          t.push(`V${a}`);
          s = a;
        } else if (a === s) {
          t.push(`H${r}`);
          i = r;
        }
      }
      t.push("Z");
    }
    return t.join(" ");
  }
  serialize([t, e, i, s], n) {
    const r = [],
      a = i - t,
      o = s - e;
    for (const e of this.#so) {
      const i = new Array(e.length);
      for (let n = 0; n < e.length; n += 2) {
        i[n] = t + e[n] * a;
        i[n + 1] = s - e[n + 1] * o;
      }
      r.push(i);
    }
    return r;
  }
  get box() {
    return this.#xa;
  }
  get classNamesForOutlining() {
    return ["highlightOutline"];
  }
}
class FreeHighlightOutliner extends FreeDrawOutliner {
  newFreeDrawOutline(t, e, i, s, n, r) {
    return new FreeHighlightOutline(t, e, i, s, n, r);
  }
}
class FreeHighlightOutline extends FreeDrawOutline {
  newOutliner(t, e, i, s, n, r = 0) {
    return new FreeHighlightOutliner(t, e, i, s, n, r);
  }
}
class HighlightEditor extends AnnotationEditor {
  #no = null;
  #ro = 0;
  #ao;
  #oo = null;
  #n = null;
  #lo = null;
  #ho = null;
  #do = 0;
  #co = null;
  #uo = null;
  #v = null;
  #po = !1;
  #Xa = null;
  #Ka = null;
  #go = null;
  #de = "";
  #Fa;
  #mo = "";
  static _defaultColor = null;
  static _defaultOpacity = 1;
  static _defaultThickness = 12;
  static _type = "highlight";
  static _editorType = p.HIGHLIGHT;
  static _freeHighlightId = -1;
  static _freeHighlight = null;
  static _freeHighlightClipId = "";
  static get _keyboardManager() {
    const t = HighlightEditor.prototype;
    return shadow(this, "_keyboardManager", new KeyboardManager([[["ArrowLeft", "mac+ArrowLeft"], t._moveCaret, {
      args: [0]
    }], [["ArrowRight", "mac+ArrowRight"], t._moveCaret, {
      args: [1]
    }], [["ArrowUp", "mac+ArrowUp"], t._moveCaret, {
      args: [2]
    }], [["ArrowDown", "mac+ArrowDown"], t._moveCaret, {
      args: [3]
    }]]));
  }
  constructor(t) {
    super({
      ...t,
      name: "highlightEditor"
    });
    this.color = t.color || HighlightEditor._defaultColor;
    this.#Fa = t.thickness || HighlightEditor._defaultThickness;
    this.opacity = t.opacity || HighlightEditor._defaultOpacity;
    this.#ao = t.boxes || null;
    this.#mo = t.methodOfCreation || "";
    this.#de = t.text || "";
    this._isDraggable = !1;
    this.defaultL10nId = "pdfjs-editor-highlight-editor";
    if (t.highlightId > -1) {
      this.#po = !0;
      this.#fo(t);
      this.#bo();
    } else if (this.#ao) {
      this.#no = t.anchorNode;
      this.#ro = t.anchorOffset;
      this.#ho = t.focusNode;
      this.#do = t.focusOffset;
      this.#wo();
      this.#bo();
      this.rotate(this.rotation);
    }
    this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-highlight-added-alert");
  }
  get telemetryInitialData() {
    return {
      action: "added",
      type: this.#po ? "free_highlight" : "highlight",
      color: this._uiManager.getNonHCMColorName(this.color),
      thickness: this.#Fa,
      methodOfCreation: this.#mo
    };
  }
  get telemetryFinalData() {
    return {
      type: "highlight",
      color: this._uiManager.getNonHCMColorName(this.color)
    };
  }
  static computeTelemetryFinalData(t) {
    return {
      numberOfColors: t.get("color").size
    };
  }
  #wo() {
    const t = new HighlightOutliner(this.#ao, .001);
    this.#uo = t.getOutlines();
    [this.x, this.y, this.width, this.height] = this.#uo.box;
    const e = new HighlightOutliner(this.#ao, .0025, .001, "ltr" === this._uiManager.direction);
    this.#lo = e.getOutlines();
    const {
      firstPoint: i
    } = this.#uo;
    this.#Xa = [(i[0] - this.x) / this.width, (i[1] - this.y) / this.height];
    const {
      lastPoint: s
    } = this.#lo;
    this.#Ka = [(s[0] - this.x) / this.width, (s[1] - this.y) / this.height];
  }
  #fo({
    highlightOutlines: t,
    highlightId: e,
    clipPathId: i
  }) {
    this.#uo = t;
    this.#lo = t.getNewOutline(this.#Fa / 2 + 1.5, .0025);
    if (e >= 0) {
      this.#v = e;
      this.#oo = i;
      this.parent.drawLayer.finalizeDraw(e, {
        bbox: t.box,
        path: {
          d: t.toSVGPath()
        }
      });
      this.#go = this.parent.drawLayer.drawOutline({
        rootClass: {
          highlightOutline: !0,
          free: !0
        },
        bbox: this.#lo.box,
        path: {
          d: this.#lo.toSVGPath()
        }
      }, !0);
    } else if (this.parent) {
      const e = this.parent.viewport.rotation;
      this.parent.drawLayer.updateProperties(this.#v, {
        bbox: HighlightEditor.#yo(this.#uo.box, (e - this.rotation + 360) % 360),
        path: {
          d: t.toSVGPath()
        }
      });
      this.parent.drawLayer.updateProperties(this.#go, {
        bbox: HighlightEditor.#yo(this.#lo.box, e),
        path: {
          d: this.#lo.toSVGPath()
        }
      });
    }
    const [s, n, r, a] = t.box;
    switch (this.rotation) {
      case 0:
        this.x = s;
        this.y = n;
        this.width = r;
        this.height = a;
        break;
      case 90:
        {
          const [t, e] = this.parentDimensions;
          this.x = n;
          this.y = 1 - s;
          this.width = r * e / t;
          this.height = a * t / e;
          break;
        }
      case 180:
        this.x = 1 - s;
        this.y = 1 - n;
        this.width = r;
        this.height = a;
        break;
      case 270:
        {
          const [t, e] = this.parentDimensions;
          this.x = 1 - n;
          this.y = s;
          this.width = r * e / t;
          this.height = a * t / e;
          break;
        }
    }
    const {
      firstPoint: o
    } = t;
    this.#Xa = [(o[0] - s) / r, (o[1] - n) / a];
    const {
      lastPoint: l
    } = this.#lo;
    this.#Ka = [(l[0] - s) / r, (l[1] - n) / a];
  }
  static initialize(t, e) {
    AnnotationEditor.initialize(t, e);
    HighlightEditor._defaultColor ||= e.highlightColors?.values().next().value || "#fff066";
  }
  static updateDefaultParams(t, e) {
    switch (t) {
      case g.HIGHLIGHT_COLOR:
        HighlightEditor._defaultColor = e;
        break;
      case g.HIGHLIGHT_THICKNESS:
        HighlightEditor._defaultThickness = e;
    }
  }
  translateInPage(t, e) {}
  get toolbarPosition() {
    return this.#Ka;
  }
  get commentButtonPosition() {
    return this.#Xa;
  }
  updateParams(t, e) {
    switch (t) {
      case g.HIGHLIGHT_COLOR:
        this.#Gr(e);
        break;
      case g.HIGHLIGHT_THICKNESS:
        this.#Ao(e);
    }
  }
  static get defaultPropertiesToUpdate() {
    return [[g.HIGHLIGHT_COLOR, HighlightEditor._defaultColor], [g.HIGHLIGHT_THICKNESS, HighlightEditor._defaultThickness]];
  }
  get propertiesToUpdate() {
    return [[g.HIGHLIGHT_COLOR, this.color || HighlightEditor._defaultColor], [g.HIGHLIGHT_THICKNESS, this.#Fa || HighlightEditor._defaultThickness], [g.HIGHLIGHT_FREE, this.#po]];
  }
  onUpdatedColor() {
    this.parent?.drawLayer.updateProperties(this.#v, {
      root: {
        fill: this.color,
        "fill-opacity": this.opacity
      }
    });
    this.#n?.updateColor(this.color);
    super.onUpdatedColor();
  }
  #Gr(t) {
    const setColorAndOpacity = (t, e) => {
        this.color = t;
        this.opacity = e;
        this.onUpdatedColor();
      },
      e = this.color,
      i = this.opacity;
    this.addCommands({
      cmd: setColorAndOpacity.bind(this, t, HighlightEditor._defaultOpacity),
      undo: setColorAndOpacity.bind(this, e, i),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: g.HIGHLIGHT_COLOR,
      overwriteIfSameType: !0,
      keepUndo: !0
    });
    this._reportTelemetry({
      action: "color_changed",
      color: this._uiManager.getNonHCMColorName(t)
    }, !0);
  }
  #Ao(t) {
    const e = this.#Fa,
      setThickness = t => {
        this.#Fa = t;
        this.#vo(t);
      };
    this.addCommands({
      cmd: setThickness.bind(this, t),
      undo: setThickness.bind(this, e),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: g.INK_THICKNESS,
      overwriteIfSameType: !0,
      keepUndo: !0
    });
    this._reportTelemetry({
      action: "thickness_changed",
      thickness: t
    }, !0);
  }
  get toolbarButtons() {
    if (this._uiManager.highlightColors) {
      return [["colorPicker", this.#n = new ColorPicker({
        editor: this
      })]];
    }
    return super.toolbarButtons;
  }
  disableEditing() {
    super.disableEditing();
    this.div.classList.toggle("disabled", !0);
  }
  enableEditing() {
    super.enableEditing();
    this.div.classList.toggle("disabled", !1);
  }
  fixAndSetPosition() {
    return super.fixAndSetPosition(this.#xo());
  }
  getBaseTranslation() {
    return [0, 0];
  }
  getRect(t, e) {
    return super.getRect(t, e, this.#xo());
  }
  onceAdded(t) {
    this.annotationElementId || this.parent.addUndoableEditor(this);
    t && this.div.focus();
  }
  remove() {
    this.#Eo();
    this._reportTelemetry({
      action: "deleted"
    });
    super.remove();
  }
  rebuild() {
    if (this.parent) {
      super.rebuild();
      if (null !== this.div) {
        this.#bo();
        this.isAttachedToDOM || this.parent.add(this);
      }
    }
  }
  setParent(t) {
    let e = !1;
    if (this.parent && !t) this.#Eo();else if (t) {
      this.#bo(t);
      e = !this.parent && this.div?.classList.contains("selectedEditor");
    }
    super.setParent(t);
    this.show(this._isVisible);
    e && this.select();
  }
  #vo(t) {
    if (this.#po) {
      this.#fo({
        highlightOutlines: this.#uo.getNewOutline(t / 2)
      });
      this.fixAndSetPosition();
      this.setDims(this.width, this.height);
    }
  }
  #Eo() {
    if (null !== this.#v && this.parent) {
      this.parent.drawLayer.remove(this.#v);
      this.#v = null;
      this.parent.drawLayer.remove(this.#go);
      this.#go = null;
    }
  }
  #bo(t = this.parent) {
    if (null === this.#v) {
      ({
        id: this.#v,
        clipPathId: this.#oo
      } = t.drawLayer.draw({
        bbox: this.#uo.box,
        root: {
          viewBox: "0 0 1 1",
          fill: this.color,
          "fill-opacity": this.opacity
        },
        rootClass: {
          highlight: !0,
          free: this.#po
        },
        path: {
          d: this.#uo.toSVGPath()
        }
      }, !1, !0));
      this.#go = t.drawLayer.drawOutline({
        rootClass: {
          highlightOutline: !0,
          free: this.#po
        },
        bbox: this.#lo.box,
        path: {
          d: this.#lo.toSVGPath()
        }
      }, this.#po);
      this.#co && (this.#co.style.clipPath = this.#oo);
    }
  }
  static #yo([t, e, i, s], n) {
    switch (n) {
      case 90:
        return [1 - e - s, t, s, i];
      case 180:
        return [1 - t - i, 1 - e - s, i, s];
      case 270:
        return [e, 1 - t - i, s, i];
    }
    return [t, e, i, s];
  }
  rotate(t) {
    const {
      drawLayer: e
    } = this.parent;
    let i;
    if (this.#po) {
      t = (t - this.rotation + 360) % 360;
      i = HighlightEditor.#yo(this.#uo.box, t);
    } else i = HighlightEditor.#yo([this.x, this.y, this.width, this.height], t);
    e.updateProperties(this.#v, {
      bbox: i,
      root: {
        "data-main-rotation": t
      }
    });
    e.updateProperties(this.#go, {
      bbox: HighlightEditor.#yo(this.#lo.box, t),
      root: {
        "data-main-rotation": t
      }
    });
  }
  render() {
    if (this.div) return this.div;
    const t = super.render();
    if (this.#de) {
      t.setAttribute("aria-label", this.#de);
      t.setAttribute("role", "mark");
    }
    this.#po ? t.classList.add("free") : this.div.addEventListener("keydown", this.#Co.bind(this), {
      signal: this._uiManager._signal
    });
    const e = this.#co = document.createElement("div");
    t.append(e);
    e.setAttribute("aria-hidden", "true");
    e.className = "internal";
    e.style.clipPath = this.#oo;
    this.setDims(this.width, this.height);
    bindEvents(this, this.#co, ["pointerover", "pointerleave"]);
    this.enableEditing();
    return t;
  }
  pointerover() {
    this.isSelected || this.parent?.drawLayer.updateProperties(this.#go, {
      rootClass: {
        hovered: !0
      }
    });
  }
  pointerleave() {
    this.isSelected || this.parent?.drawLayer.updateProperties(this.#go, {
      rootClass: {
        hovered: !1
      }
    });
  }
  #Co(t) {
    HighlightEditor._keyboardManager.exec(this, t);
  }
  _moveCaret(t) {
    this.parent.unselect(this);
    switch (t) {
      case 0:
      case 2:
        this.#_o(!0);
        break;
      case 1:
      case 3:
        this.#_o(!1);
    }
  }
  #_o(t) {
    if (!this.#no) return;
    const e = window.getSelection();
    t ? e.setPosition(this.#no, this.#ro) : e.setPosition(this.#ho, this.#do);
  }
  select() {
    super.select();
    this.#go && this.parent?.drawLayer.updateProperties(this.#go, {
      rootClass: {
        hovered: !1,
        selected: !0
      }
    });
  }
  unselect() {
    super.unselect();
    if (this.#go) {
      this.parent?.drawLayer.updateProperties(this.#go, {
        rootClass: {
          selected: !1
        }
      });
      this.#po || this.#_o(!1);
    }
  }
  get _mustFixPosition() {
    return !this.#po;
  }
  show(t = this._isVisible) {
    super.show(t);
    if (this.parent) {
      this.parent.drawLayer.updateProperties(this.#v, {
        rootClass: {
          hidden: !t
        }
      });
      this.parent.drawLayer.updateProperties(this.#go, {
        rootClass: {
          hidden: !t
        }
      });
    }
  }
  #xo() {
    return this.#po ? this.rotation : 0;
  }
  #So() {
    if (this.#po) return null;
    const [t, e] = this.pageDimensions,
      [i, s] = this.pageTranslation,
      n = this.#ao,
      r = new Float32Array(8 * n.length);
    let a = 0;
    for (const {
      x: o,
      y: l,
      width: h,
      height: d
    } of n) {
      const n = o * t + i,
        c = (1 - l) * e + s;
      r[a] = r[a + 4] = n;
      r[a + 1] = r[a + 3] = c;
      r[a + 2] = r[a + 6] = n + h * t;
      r[a + 5] = r[a + 7] = c - d * e;
      a += 8;
    }
    return r;
  }
  #To(t) {
    return this.#uo.serialize(t, this.#xo());
  }
  static startHighlighting(t, e, {
    target: i,
    x: s,
    y: n
  }) {
    const {
        x: r,
        y: a,
        width: o,
        height: l
      } = i.getBoundingClientRect(),
      h = new AbortController(),
      d = t.combinedSignal(h),
      pointerUpCallback = e => {
        h.abort();
        this.#Do(t, e);
      };
    window.addEventListener("blur", pointerUpCallback, {
      signal: d
    });
    window.addEventListener("pointerup", pointerUpCallback, {
      signal: d
    });
    window.addEventListener("pointerdown", stopEvent, {
      capture: !0,
      passive: !1,
      signal: d
    });
    window.addEventListener("contextmenu", noContextMenu, {
      signal: d
    });
    i.addEventListener("pointermove", this.#Mo.bind(this, t), {
      signal: d
    });
    this._freeHighlight = new FreeHighlightOutliner({
      x: s,
      y: n
    }, [r, a, o, l], t.scale, this._defaultThickness / 2, e, .001);
    ({
      id: this._freeHighlightId,
      clipPathId: this._freeHighlightClipId
    } = t.drawLayer.draw({
      bbox: [0, 0, 1, 1],
      root: {
        viewBox: "0 0 1 1",
        fill: this._defaultColor,
        "fill-opacity": this._defaultOpacity
      },
      rootClass: {
        highlight: !0,
        free: !0
      },
      path: {
        d: this._freeHighlight.toSVGPath()
      }
    }, !0, !0));
  }
  static #Mo(t, e) {
    this._freeHighlight.add(e) && t.drawLayer.updateProperties(this._freeHighlightId, {
      path: {
        d: this._freeHighlight.toSVGPath()
      }
    });
  }
  static #Do(t, e) {
    this._freeHighlight.isEmpty() ? t.drawLayer.remove(this._freeHighlightId) : t.createAndAddNewEditor(e, !1, {
      highlightId: this._freeHighlightId,
      highlightOutlines: this._freeHighlight.getOutlines(),
      clipPathId: this._freeHighlightClipId,
      methodOfCreation: "main_toolbar"
    });
    this._freeHighlightId = -1;
    this._freeHighlight = null;
    this._freeHighlightClipId = "";
  }
  static async deserialize(t, e, i) {
    let s = null;
    if (t instanceof HighlightAnnotationElement) {
      const {
        data: {
          quadPoints: e,
          rect: i,
          rotation: n,
          id: r,
          color: a,
          opacity: o,
          popupRef: l,
          richText: h,
          contentsObj: d,
          creationDate: c,
          modificationDate: u
        },
        parent: {
          page: {
            pageNumber: g
          }
        }
      } = t;
      s = t = {
        annotationType: p.HIGHLIGHT,
        color: Array.from(a),
        opacity: o,
        quadPoints: e,
        boxes: null,
        pageIndex: g - 1,
        rect: i.slice(0),
        rotation: n,
        annotationElementId: r,
        id: r,
        deleted: !1,
        popupRef: l,
        richText: h,
        comment: d?.str || null,
        creationDate: c,
        modificationDate: u
      };
    } else if (t instanceof InkAnnotationElement) {
      const {
        data: {
          inkLists: e,
          rect: i,
          rotation: n,
          id: r,
          color: a,
          borderStyle: {
            rawWidth: o
          },
          popupRef: l,
          richText: h,
          contentsObj: d,
          creationDate: c,
          modificationDate: u
        },
        parent: {
          page: {
            pageNumber: g
          }
        }
      } = t;
      s = t = {
        annotationType: p.HIGHLIGHT,
        color: Array.from(a),
        thickness: o,
        inkLists: e,
        boxes: null,
        pageIndex: g - 1,
        rect: i.slice(0),
        rotation: n,
        annotationElementId: r,
        id: r,
        deleted: !1,
        popupRef: l,
        richText: h,
        comment: d?.str || null,
        creationDate: c,
        modificationDate: u
      };
    }
    const {
        color: n,
        quadPoints: r,
        inkLists: a,
        opacity: o
      } = t,
      l = await super.deserialize(t, e, i);
    l.color = Util.makeHexColor(...n);
    l.opacity = o || 1;
    a && (l.#Fa = t.thickness);
    l._initialData = s;
    t.comment && l.setCommentData(t);
    const [h, d] = l.pageDimensions,
      [c, u] = l.pageTranslation;
    if (r) {
      const t = l.#ao = [];
      for (let e = 0; e < r.length; e += 8) t.push({
        x: (r[e] - c) / h,
        y: 1 - (r[e + 1] - u) / d,
        width: (r[e + 2] - r[e]) / h,
        height: (r[e + 1] - r[e + 5]) / d
      });
      l.#wo();
      l.#bo();
      l.rotate(l.rotation);
    } else if (a) {
      l.#po = !0;
      const t = a[0],
        i = {
          x: t[0] - c,
          y: d - (t[1] - u)
        },
        s = new FreeHighlightOutliner(i, [0, 0, h, d], 1, l.#Fa / 2, !0, .001);
      for (let e = 0, n = t.length; e < n; e += 2) {
        i.x = t[e] - c;
        i.y = d - (t[e + 1] - u);
        s.add(i);
      }
      const {
        id: n,
        clipPathId: r
      } = e.drawLayer.draw({
        bbox: [0, 0, 1, 1],
        root: {
          viewBox: "0 0 1 1",
          fill: l.color,
          "fill-opacity": l._defaultOpacity
        },
        rootClass: {
          highlight: !0,
          free: !0
        },
        path: {
          d: s.toSVGPath()
        }
      }, !0, !0);
      l.#fo({
        highlightOutlines: s.getOutlines(),
        highlightId: n,
        clipPathId: r
      });
      l.#bo();
      l.rotate(l.parentRotation);
    }
    return l;
  }
  serialize(t = !1) {
    if (this.isEmpty() || t) return null;
    if (this.deleted) return this.serializeDeleted();
    const e = AnnotationEditor._colorManager.convert(this._uiManager.getNonHCMColor(this.color)),
      i = super.serialize(t);
    Object.assign(i, {
      color: e,
      opacity: this.opacity,
      thickness: this.#Fa,
      quadPoints: this.#So(),
      outlines: this.#To(i.rect)
    });
    this.addComment(i);
    if (this.annotationElementId && !this.#va(i)) return null;
    i.id = this.annotationElementId;
    return i;
  }
  #va(t) {
    const {
      color: e
    } = this._initialData;
    return this.hasEditedComment || t.color.some((t, i) => t !== e[i]);
  }
  renderAnnotationElement(t) {
    if (this.deleted) {
      t.hide();
      return null;
    }
    t.updateEdited({
      rect: this.getPDFRect(),
      popup: this.comment
    });
    return null;
  }
  static canCreateNewEmptyEditor() {
    return !1;
  }
}
class DrawingOptions {
  #ko = Object.create(null);
  updateProperty(t, e) {
    this[t] = e;
    this.updateSVGProperty(t, e);
  }
  updateProperties(t) {
    if (t) for (const [e, i] of Object.entries(t)) e.startsWith("_") || this.updateProperty(e, i);
  }
  updateSVGProperty(t, e) {
    this.#ko[t] = e;
  }
  toSVGProperties() {
    const t = this.#ko;
    this.#ko = Object.create(null);
    return {
      root: t
    };
  }
  reset() {
    this.#ko = Object.create(null);
  }
  updateAll(t = this) {
    this.updateProperties(t);
  }
  clone() {
    unreachable("Not implemented");
  }
}