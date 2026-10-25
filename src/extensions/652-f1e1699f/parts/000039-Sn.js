class Sn {
      #Aa;
      #_a = [];
      #Sa;
      #Ea;
      #Ca = [];
      #Ta = new Float32Array(18);
      #Ma;
      #ka;
      #Da;
      #Pa;
      #Ia;
      #Ra;
      #La = [];
      static #Ba = 8;
      static #Fa = 2;
      static #Oa = Sn.#Ba + Sn.#Fa;
      constructor({
        x: t,
        y: e
      }, i, s, n, r, a = 0) {
        this.#Aa = i, this.#Ra = n * s, this.#Ea = r, this.#Ta.set([NaN, NaN, NaN, NaN, t, e], 6), this.#Sa = a, this.#Pa = Sn.#Ba * s, this.#Da = Sn.#Oa * s, this.#Ia = s, this.#La.push(t, e);
      }
      isEmpty() {
        return isNaN(this.#Ta[8]);
      }
      #Na() {
        const t = this.#Ta.subarray(4, 6),
          e = this.#Ta.subarray(16, 18),
          [i, s, n, r] = this.#Aa;
        return [(this.#Ma + (t[0] - e[0]) / 2 - i) / n, (this.#ka + (t[1] - e[1]) / 2 - s) / r, (this.#Ma + (e[0] - t[0]) / 2 - i) / n, (this.#ka + (e[1] - t[1]) / 2 - s) / r];
      }
      add({
        x: t,
        y: e
      }) {
        this.#Ma = t, this.#ka = e;
        const [i, s, n, r] = this.#Aa;
        let [a, o, l, h] = this.#Ta.subarray(8, 12);
        const c = t - l,
          d = e - h,
          u = Math.hypot(c, d);
        if (u < this.#Da) return !1;
        const p = u - this.#Pa,
          g = p / u,
          m = g * c,
          f = g * d;
        let b = a,
          v = o;
        a = l, o = h, l += m, h += f, this.#La?.push(t, e);
        const y = m / p,
          w = -f / p * this.#Ra,
          x = y * this.#Ra;
        if (this.#Ta.set(this.#Ta.subarray(2, 8), 0), this.#Ta.set([l + w, h + x], 4), this.#Ta.set(this.#Ta.subarray(14, 18), 12), this.#Ta.set([l - w, h - x], 16), isNaN(this.#Ta[6])) return 0 === this.#Ca.length && (this.#Ta.set([a + w, o + x], 2), this.#Ca.push(NaN, NaN, NaN, NaN, (a + w - i) / n, (o + x - s) / r), this.#Ta.set([a - w, o - x], 14), this.#_a.push(NaN, NaN, NaN, NaN, (a - w - i) / n, (o - x - s) / r)), this.#Ta.set([b, v, a, o, l, h], 6), !this.isEmpty();
        this.#Ta.set([b, v, a, o, l, h], 6);
        return Math.abs(Math.atan2(v - o, b - a) - Math.atan2(f, m)) < Math.PI / 2 ? ([a, o, l, h] = this.#Ta.subarray(2, 6), this.#Ca.push(NaN, NaN, NaN, NaN, ((a + l) / 2 - i) / n, ((o + h) / 2 - s) / r), [a, o, b, v] = this.#Ta.subarray(14, 18), this.#_a.push(NaN, NaN, NaN, NaN, ((b + a) / 2 - i) / n, ((v + o) / 2 - s) / r), !0) : ([b, v, a, o, l, h] = this.#Ta.subarray(0, 6), this.#Ca.push(((b + 5 * a) / 6 - i) / n, ((v + 5 * o) / 6 - s) / r, ((5 * a + l) / 6 - i) / n, ((5 * o + h) / 6 - s) / r, ((a + l) / 2 - i) / n, ((o + h) / 2 - s) / r), [l, h, a, o, b, v] = this.#Ta.subarray(12, 18), this.#_a.push(((b + 5 * a) / 6 - i) / n, ((v + 5 * o) / 6 - s) / r, ((5 * a + l) / 6 - i) / n, ((5 * o + h) / 6 - s) / r, ((a + l) / 2 - i) / n, ((o + h) / 2 - s) / r), !0);
      }
      toSVGPath() {
        if (this.isEmpty()) return "";
        const t = this.#Ca,
          e = this.#_a;
        if (isNaN(this.#Ta[6]) && !this.isEmpty()) return this.#Ua();
        const i = [];
        i.push(`M${t[4]} ${t[5]}`);
        for (let e = 6; e < t.length; e += 6) isNaN(t[e]) ? i.push(`L${t[e + 4]} ${t[e + 5]}`) : i.push(`C${t[e]} ${t[e + 1]} ${t[e + 2]} ${t[e + 3]} ${t[e + 4]} ${t[e + 5]}`);
        this.#za(i);
        for (let t = e.length - 6; t >= 6; t -= 6) isNaN(e[t]) ? i.push(`L${e[t + 4]} ${e[t + 5]}`) : i.push(`C${e[t]} ${e[t + 1]} ${e[t + 2]} ${e[t + 3]} ${e[t + 4]} ${e[t + 5]}`);
        return this.#Ha(i), i.join(" ");
      }
      #Ua() {
        const [t, e, i, s] = this.#Aa,
          [n, r, a, o] = this.#Na();
        return `M${(this.#Ta[2] - t) / i} ${(this.#Ta[3] - e) / s} L${(this.#Ta[4] - t) / i} ${(this.#Ta[5] - e) / s} L${n} ${r} L${a} ${o} L${(this.#Ta[16] - t) / i} ${(this.#Ta[17] - e) / s} L${(this.#Ta[14] - t) / i} ${(this.#Ta[15] - e) / s} Z`;
      }
      #Ha(t) {
        const e = this.#_a;
        t.push(`L${e[4]} ${e[5]} Z`);
      }
      #za(t) {
        const [e, i, s, n] = this.#Aa,
          r = this.#Ta.subarray(4, 6),
          a = this.#Ta.subarray(16, 18),
          [o, l, h, c] = this.#Na();
        t.push(`L${(r[0] - e) / s} ${(r[1] - i) / n} L${o} ${l} L${h} ${c} L${(a[0] - e) / s} ${(a[1] - i) / n}`);
      }
      newFreeDrawOutline(t, e, i, s, n, r) {
        return new En(t, e, i, s, n, r);
      }
      getOutlines() {
        const t = this.#Ca,
          e = this.#_a,
          i = this.#Ta,
          [s, n, r, a] = this.#Aa,
          o = new Float32Array((this.#La?.length ?? 0) + 2);
        for (let t = 0, e = o.length - 2; t < e; t += 2) o[t] = (this.#La[t] - s) / r, o[t + 1] = (this.#La[t + 1] - n) / a;
        if (o[o.length - 2] = (this.#Ma - s) / r, o[o.length - 1] = (this.#ka - n) / a, isNaN(i[6]) && !this.isEmpty()) return this.#ja(o);
        const l = new Float32Array(this.#Ca.length + 24 + this.#_a.length);
        let h = t.length;
        for (let e = 0; e < h; e += 2) isNaN(t[e]) ? l[e] = l[e + 1] = NaN : (l[e] = t[e], l[e + 1] = t[e + 1]);
        h = this.#$a(l, h);
        for (let t = e.length - 6; t >= 6; t -= 6) for (let i = 0; i < 6; i += 2) isNaN(e[t + i]) ? (l[h] = l[h + 1] = NaN, h += 2) : (l[h] = e[t + i], l[h + 1] = e[t + i + 1], h += 2);
        return this.#Va(l, h), this.newFreeDrawOutline(l, o, this.#Aa, this.#Ia, this.#Sa, this.#Ea);
      }
      #ja(t) {
        const e = this.#Ta,
          [i, s, n, r] = this.#Aa,
          [a, o, l, h] = this.#Na(),
          c = new Float32Array(36);
        return c.set([NaN, NaN, NaN, NaN, (e[2] - i) / n, (e[3] - s) / r, NaN, NaN, NaN, NaN, (e[4] - i) / n, (e[5] - s) / r, NaN, NaN, NaN, NaN, a, o, NaN, NaN, NaN, NaN, l, h, NaN, NaN, NaN, NaN, (e[16] - i) / n, (e[17] - s) / r, NaN, NaN, NaN, NaN, (e[14] - i) / n, (e[15] - s) / r], 0), this.newFreeDrawOutline(c, t, this.#Aa, this.#Ia, this.#Sa, this.#Ea);
      }
      #Va(t, e) {
        const i = this.#_a;
        return t.set([NaN, NaN, NaN, NaN, i[4], i[5]], e), e + 6;
      }
      #$a(t, e) {
        const i = this.#Ta.subarray(4, 6),
          s = this.#Ta.subarray(16, 18),
          [n, r, a, o] = this.#Aa,
          [l, h, c, d] = this.#Na();
        return t.set([NaN, NaN, NaN, NaN, (i[0] - n) / a, (i[1] - r) / o, NaN, NaN, NaN, NaN, l, h, NaN, NaN, NaN, NaN, c, d, NaN, NaN, NaN, NaN, (s[0] - n) / a, (s[1] - r) / o], e), e + 24;
      }
    }
    class En extends _n {
      #Aa;
      #Ga = new Float32Array(4);
      #Sa;
      #Ea;
      #La;
      #Ia;
      #Wa;
      constructor(t, e, i, s, n, r) {
        super(), this.#Wa = t, this.#La = e, this.#Aa = i, this.#Ia = s, this.#Sa = n, this.#Ea = r, this.firstPoint = [NaN, NaN], this.lastPoint = [NaN, NaN], this.#qa(r);
        const [a, o, l, h] = this.#Ga;
        for (let e = 0, i = t.length; e < i; e += 2) t[e] = (t[e] - a) / l, t[e + 1] = (t[e + 1] - o) / h;
        for (let t = 0, i = e.length; t < i; t += 2) e[t] = (e[t] - a) / l, e[t + 1] = (e[t + 1] - o) / h;
      }
      toSVGPath() {
        const t = [`M${this.#Wa[4]} ${this.#Wa[5]}`];
        for (let e = 6, i = this.#Wa.length; e < i; e += 6) isNaN(this.#Wa[e]) ? t.push(`L${this.#Wa[e + 4]} ${this.#Wa[e + 5]}`) : t.push(`C${this.#Wa[e]} ${this.#Wa[e + 1]} ${this.#Wa[e + 2]} ${this.#Wa[e + 3]} ${this.#Wa[e + 4]} ${this.#Wa[e + 5]}`);
        return t.push("Z"), t.join(" ");
      }
      serialize([t, e, i, s], n) {
        const r = i - t,
          a = s - e;
        let o, l;
        switch (n) {
          case 0:
            o = _n._rescale(this.#Wa, t, s, r, -a), l = _n._rescale(this.#La, t, s, r, -a);
            break;
          case 90:
            o = _n._rescaleAndSwap(this.#Wa, t, e, r, a), l = _n._rescaleAndSwap(this.#La, t, e, r, a);
            break;
          case 180:
            o = _n._rescale(this.#Wa, i, e, -r, a), l = _n._rescale(this.#La, i, e, -r, a);
            break;
          case 270:
            o = _n._rescaleAndSwap(this.#Wa, i, s, -r, -a), l = _n._rescaleAndSwap(this.#La, i, s, -r, -a);
        }
        return {
          outline: Array.from(o),
          points: [Array.from(l)]
        };
      }
      #qa(t) {
        const e = this.#Wa;
        let i = e[4],
          s = e[5];
        const n = [i, s, i, s];
        let r = i,
          a = s,
          o = i,
          l = s;
        const h = t ? Math.max : Math.min,
          c = new Float32Array(4);
        for (let t = 6, d = e.length; t < d; t += 6) {
          const d = e[t + 4],
            u = e[t + 5];
          isNaN(e[t]) ? (ct.pointBoundingBox(d, u, n), a > u ? (r = d, a = u) : a === u && (r = h(r, d)), l < u ? (o = d, l = u) : l === u && (o = h(o, d))) : (c[0] = c[1] = 1 / 0, c[2] = c[3] = -1 / 0, ct.bezierBoundingBox(i, s, ...e.slice(t, t + 6), c), ct.rectBoundingBox(c[0], c[1], c[2], c[3], n), a > c[1] ? (r = c[0], a = c[1]) : a === c[1] && (r = h(r, c[0])), l < c[3] ? (o = c[2], l = c[3]) : l === c[3] && (o = h(o, c[2]))), i = d, s = u;
        }
        const d = this.#Ga;
        d[0] = n[0] - this.#Sa, d[1] = n[1] - this.#Sa, d[2] = n[2] - n[0] + 2 * this.#Sa, d[3] = n[3] - n[1] + 2 * this.#Sa, this.firstPoint = [r, a], this.lastPoint = [o, l];
      }
      get box() {
        return this.#Ga;
      }
      newOutliner(t, e, i, s, n, r = 0) {
        return new Sn(t, e, i, s, n, r);
      }
      getNewOutline(t, e) {
        const [i, s, n, r] = this.#Ga,
          [a, o, l, h] = this.#Aa,
          c = n * l,
          d = r * h,
          u = i * l + a,
          p = s * h + o,
          g = this.newOutliner({
            x: this.#La[0] * c + u,
            y: this.#La[1] * d + p
          }, this.#Aa, this.#Ia, t, this.#Ea, e ?? this.#Sa);
        for (let t = 2; t < this.#La.length; t += 2) g.add({
          x: this.#La[t] * c + u,
          y: this.#La[t + 1] * d + p
        });
        return g.getOutlines();
      }
    }
    class Cn {
      #Aa;
      #Xa;
      #Ya;
      #Ka = [];
      #Qa = [];
      constructor(t, e = 0, i = 0, s = !0) {
        const n = [1 / 0, 1 / 0, -1 / 0, -1 / 0],
          r = 1e-4;
        for (const {
          x: i,
          y: s,
          width: a,
          height: o
        } of t) {
          const t = Math.floor((i - e) / r) * r,
            l = Math.ceil((i + a + e) / r) * r,
            h = Math.floor((s - e) / r) * r,
            c = Math.ceil((s + o + e) / r) * r,
            d = [t, h, c, !0],
            u = [l, h, c, !1];
          this.#Ka.push(d, u), ct.rectBoundingBox(t, h, l, c, n);
        }
        const a = n[2] - n[0] + 2 * i,
          o = n[3] - n[1] + 2 * i,
          l = n[0] - i,
          h = n[1] - i;
        let c = s ? -1 / 0 : 1 / 0,
          d = 1 / 0;
        const u = this.#Ka.at(s ? -1 : -2),
          p = [u[0], u[2]];
        for (const t of this.#Ka) {
          const [e, i, n, r] = t;
          !r && s ? i < d ? (d = i, c = e) : i === d && (c = Math.max(c, e)) : r && !s && (i < d ? (d = i, c = e) : i === d && (c = Math.min(c, e))), t[0] = (e - l) / a, t[1] = (i - h) / o, t[2] = (n - h) / o;
        }
        this.#Aa = new Float32Array([l, h, a, o]), this.#Xa = [c, d], this.#Ya = p;
      }
      getOutlines() {
        this.#Ka.sort((t, e) => t[0] - e[0] || t[1] - e[1] || t[2] - e[2]);
        const t = [];
        for (const e of this.#Ka) e[3] ? (t.push(...this.#Ja(e)), this.#Za(e)) : (this.#to(e), t.push(...this.#Ja(e)));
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
          s.push(n), n.push(s), i.add(s), i.add(n);
        }
        const s = [];
        let n;
        for (; i.size > 0;) {
          const t = i.values().next().value;
          let [e, r, a, o, l] = t;
          i.delete(t);
          let h = e,
            c = r;
          for (n = [e, a], s.push(n);;) {
            let t;
            if (i.has(o)) t = o;else {
              if (!i.has(l)) break;
              t = l;
            }
            i.delete(t), [e, r, a, o, l] = t, h !== e && (n.push(h, c, e, c === r ? r : a), h = e), c = c === r ? a : r;
          }
          n.push(h, c);
        }
        return new Tn(s, this.#Aa, this.#Xa, this.#Ya);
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
          if (i === t && n === e) return void this.#Qa.splice(s, 1);
        }
        for (let s = i - 1; s >= 0; s--) {
          const [i, n] = this.#Qa[s];
          if (i !== t) break;
          if (i === t && n === e) return void this.#Qa.splice(s, 1);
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
                n.splice(t, 1), t--, r--;
              }
            } else n[t][2] = i, o > s && n.push([e, s, o]);
          }
        }
        return n;
      }
    }
    class Tn extends _n {
      #Aa;
      #so;
      constructor(t, e, i, s) {
        super(), this.#so = t, this.#Aa = e, this.firstPoint = i, this.lastPoint = s;
      }
      toSVGPath() {
        const t = [];
        for (const e of this.#so) {
          let [i, s] = e;
          t.push(`M${i} ${s}`);
          for (let n = 2; n < e.length; n += 2) {
            const r = e[n],
              a = e[n + 1];
            r === i ? (t.push(`V${a}`), s = a) : a === s && (t.push(`H${r}`), i = r);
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
          for (let n = 0; n < e.length; n += 2) i[n] = t + e[n] * a, i[n + 1] = s - e[n + 1] * o;
          r.push(i);
        }
        return r;
      }
      get box() {
        return this.#Aa;
      }
      get classNamesForOutlining() {
        return ["highlightOutline"];
      }
    }
    class Mn extends Sn {
      newFreeDrawOutline(t, e, i, s, n, r) {
        return new kn(t, e, i, s, n, r);
      }
    }
    class kn extends En {
      newOutliner(t, e, i, s, n, r = 0) {
        return new Mn(t, e, i, s, n, r);
      }
    }
    class Dn extends he {
      #no = null;
      #ro = 0;
      #ao;
      #oo = null;
      #n = null;
      #lo = null;
      #ho = null;
      #co = 0;
      #do = null;
      #uo = null;
      #x = null;
      #po = !1;
      #Xa = null;
      #Ya = null;
      #go = null;
      #ce = "";
      #Ra;
      #mo = "";
      static _defaultColor = null;
      static _defaultOpacity = 1;
      static _defaultThickness = 12;
      static _type = "highlight";
      static _editorType = w.HIGHLIGHT;
      static _freeHighlightId = -1;
      static _freeHighlight = null;
      static _freeHighlightClipId = "";
      static get _keyboardManager() {
        const t = Dn.prototype;
        return J(this, "_keyboardManager", new se([[["ArrowLeft", "mac+ArrowLeft"], t._moveCaret, {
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
        }), this.color = t.color || Dn._defaultColor, this.#Ra = t.thickness || Dn._defaultThickness, this.opacity = t.opacity || Dn._defaultOpacity, this.#ao = t.boxes || null, this.#mo = t.methodOfCreation || "", this.#ce = t.text || "", this._isDraggable = !1, this.defaultL10nId = "pdfjs-editor-highlight-editor", t.highlightId > -1 ? (this.#po = !0, this.#fo(t), this.#bo()) : this.#ao && (this.#no = t.anchorNode, this.#ro = t.anchorOffset, this.#ho = t.focusNode, this.#co = t.focusOffset, this.#vo(), this.#bo(), this.rotate(this.rotation)), this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-highlight-added-alert");
      }
      get telemetryInitialData() {
        return {
          action: "added",
          type: this.#po ? "free_highlight" : "highlight",
          color: this._uiManager.getNonHCMColorName(this.color),
          thickness: this.#Ra,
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
      #vo() {
        const t = new Cn(this.#ao, .001);
        this.#uo = t.getOutlines(), [this.x, this.y, this.width, this.height] = this.#uo.box;
        const e = new Cn(this.#ao, .0025, .001, "ltr" === this._uiManager.direction);
        this.#lo = e.getOutlines();
        const {
          firstPoint: i
        } = this.#uo;
        this.#Xa = [(i[0] - this.x) / this.width, (i[1] - this.y) / this.height];
        const {
          lastPoint: s
        } = this.#lo;
        this.#Ya = [(s[0] - this.x) / this.width, (s[1] - this.y) / this.height];
      }
      #fo({
        highlightOutlines: t,
        highlightId: e,
        clipPathId: i
      }) {
        this.#uo = t;
        if (this.#lo = t.getNewOutline(this.#Ra / 2 + 1.5, .0025), e >= 0) this.#x = e, this.#oo = i, this.parent.drawLayer.finalizeDraw(e, {
          bbox: t.box,
          path: {
            d: t.toSVGPath()
          }
        }), this.#go = this.parent.drawLayer.drawOutline({
          rootClass: {
            highlightOutline: !0,
            free: !0
          },
          bbox: this.#lo.box,
          path: {
            d: this.#lo.toSVGPath()
          }
        }, !0);else if (this.parent) {
          const e = this.parent.viewport.rotation;
          this.parent.drawLayer.updateProperties(this.#x, {
            bbox: Dn.#yo(this.#uo.box, (e - this.rotation + 360) % 360),
            path: {
              d: t.toSVGPath()
            }
          }), this.parent.drawLayer.updateProperties(this.#go, {
            bbox: Dn.#yo(this.#lo.box, e),
            path: {
              d: this.#lo.toSVGPath()
            }
          });
        }
        const [s, n, r, a] = t.box;
        switch (this.rotation) {
          case 0:
            this.x = s, this.y = n, this.width = r, this.height = a;
            break;
          case 90:
            {
              const [t, e] = this.parentDimensions;
              this.x = n, this.y = 1 - s, this.width = r * e / t, this.height = a * t / e;
              break;
            }
          case 180:
            this.x = 1 - s, this.y = 1 - n, this.width = r, this.height = a;
            break;
          case 270:
            {
              const [t, e] = this.parentDimensions;
              this.x = 1 - n, this.y = s, this.width = r * e / t, this.height = a * t / e;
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
        this.#Ya = [(l[0] - s) / r, (l[1] - n) / a];
      }
      static initialize(t, e) {
        he.initialize(t, e), Dn._defaultColor ||= e.highlightColors?.values().next().value || "#fff066";
      }
      static updateDefaultParams(t, e) {
        switch (t) {
          case x.HIGHLIGHT_COLOR:
            Dn._defaultColor = e;
            break;
          case x.HIGHLIGHT_THICKNESS:
            Dn._defaultThickness = e;
        }
      }
      translateInPage(t, e) {}
      get toolbarPosition() {
        return this.#Ya;
      }
      get commentButtonPosition() {
        return this.#Xa;
      }
      updateParams(t, e) {
        switch (t) {
          case x.HIGHLIGHT_COLOR:
            this.#jr(e);
            break;
          case x.HIGHLIGHT_THICKNESS:
            this.#wo(e);
        }
      }
      static get defaultPropertiesToUpdate() {
        return [[x.HIGHLIGHT_COLOR, Dn._defaultColor], [x.HIGHLIGHT_THICKNESS, Dn._defaultThickness]];
      }
      get propertiesToUpdate() {
        return [[x.HIGHLIGHT_COLOR, this.color || Dn._defaultColor], [x.HIGHLIGHT_THICKNESS, this.#Ra || Dn._defaultThickness], [x.HIGHLIGHT_FREE, this.#po]];
      }
      onUpdatedColor() {
        this.parent?.drawLayer.updateProperties(this.#x, {
          root: {
            fill: this.color,
            "fill-opacity": this.opacity
          }
        }), this.#n?.updateColor(this.color), super.onUpdatedColor();
      }
      #jr(t) {
        const e = (t, e) => {
            this.color = t, this.opacity = e, this.onUpdatedColor();
          },
          i = this.color,
          s = this.opacity;
        this.addCommands({
          cmd: e.bind(this, t, Dn._defaultOpacity),
          undo: e.bind(this, i, s),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: !0,
          type: x.HIGHLIGHT_COLOR,
          overwriteIfSameType: !0,
          keepUndo: !0
        }), this._reportTelemetry({
          action: "color_changed",
          color: this._uiManager.getNonHCMColorName(t)
        }, !0);
      }
      #wo(t) {
        const e = this.#Ra,
          i = t => {
            this.#Ra = t, this.#xo(t);
          };
        this.addCommands({
          cmd: i.bind(this, t),
          undo: i.bind(this, e),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: !0,
          type: x.INK_THICKNESS,
          overwriteIfSameType: !0,
          keepUndo: !0
        }), this._reportTelemetry({
          action: "thickness_changed",
          thickness: t
        }, !0);
      }
      get toolbarButtons() {
        if (this._uiManager.highlightColors) {
          return [["colorPicker", this.#n = new Fs({
            editor: this
          })]];
        }
        return super.toolbarButtons;
      }
      disableEditing() {
        super.disableEditing(), this.div.classList.toggle("disabled", !0);
      }
      enableEditing() {
        super.enableEditing(), this.div.classList.toggle("disabled", !1);
      }
      fixAndSetPosition() {
        return super.fixAndSetPosition(this.#Ao());
      }
      getBaseTranslation() {
        return [0, 0];
      }
      getRect(t, e) {
        return super.getRect(t, e, this.#Ao());
      }
      onceAdded(t) {
        this.annotationElementId || this.parent.addUndoableEditor(this), t && this.div.focus();
      }
      remove() {
        this.#_o(), this._reportTelemetry({
          action: "deleted"
        }), super.remove();
      }
      rebuild() {
        this.parent && (super.rebuild(), null !== this.div && (this.#bo(), this.isAttachedToDOM || this.parent.add(this)));
      }
      setParent(t) {
        let e = !1;
        this.parent && !t ? this.#_o() : t && (this.#bo(t), e = !this.parent && this.div?.classList.contains("selectedEditor")), super.setParent(t), this.show(this._isVisible), e && this.select();
      }
      #xo(t) {
        this.#po && (this.#fo({
          highlightOutlines: this.#uo.getNewOutline(t / 2)
        }), this.fixAndSetPosition(), this.setDims(this.width, this.height));
      }
      #_o() {
        null !== this.#x && this.parent && (this.parent.drawLayer.remove(this.#x), this.#x = null, this.parent.drawLayer.remove(this.#go), this.#go = null);
      }
      #bo(t = this.parent) {
        null === this.#x && ({
          id: this.#x,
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
        }, !1, !0), this.#go = t.drawLayer.drawOutline({
          rootClass: {
            highlightOutline: !0,
            free: this.#po
          },
          bbox: this.#lo.box,
          path: {
            d: this.#lo.toSVGPath()
          }
        }, this.#po), this.#do && (this.#do.style.clipPath = this.#oo));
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
        this.#po ? (t = (t - this.rotation + 360) % 360, i = Dn.#yo(this.#uo.box, t)) : i = Dn.#yo([this.x, this.y, this.width, this.height], t), e.updateProperties(this.#x, {
          bbox: i,
          root: {
            "data-main-rotation": t
          }
        }), e.updateProperties(this.#go, {
          bbox: Dn.#yo(this.#lo.box, t),
          root: {
            "data-main-rotation": t
          }
        });
      }
      render() {
        if (this.div) return this.div;
        const t = super.render();
        this.#ce && (t.setAttribute("aria-label", this.#ce), t.setAttribute("role", "mark")), this.#po ? t.classList.add("free") : this.div.addEventListener("keydown", this.#So.bind(this), {
          signal: this._uiManager._signal
        });
        const e = this.#do = document.createElement("div");
        return t.append(e), e.setAttribute("aria-hidden", "true"), e.className = "internal", e.style.clipPath = this.#oo, this.setDims(this.width, this.height), Zt(this, this.#do, ["pointerover", "pointerleave"]), this.enableEditing(), t;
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
      #So(t) {
        Dn._keyboardManager.exec(this, t);
      }
      _moveCaret(t) {
        switch (this.parent.unselect(this), t) {
          case 0:
          case 2:
            this.#Eo(!0);
            break;
          case 1:
          case 3:
            this.#Eo(!1);
        }
      }
      #Eo(t) {
        if (!this.#no) return;
        const e = window.getSelection();
        t ? e.setPosition(this.#no, this.#ro) : e.setPosition(this.#ho, this.#co);
      }
      select() {
        super.select(), this.#go && this.parent?.drawLayer.updateProperties(this.#go, {
          rootClass: {
            hovered: !1,
            selected: !0
          }
        });
      }
      unselect() {
        super.unselect(), this.#go && (this.parent?.drawLayer.updateProperties(this.#go, {
          rootClass: {
            selected: !1
          }
        }), this.#po || this.#Eo(!1));
      }
      get _mustFixPosition() {
        return !this.#po;
      }
      show(t = this._isVisible) {
        super.show(t), this.parent && (this.parent.drawLayer.updateProperties(this.#x, {
          rootClass: {
            hidden: !t
          }
        }), this.parent.drawLayer.updateProperties(this.#go, {
          rootClass: {
            hidden: !t
          }
        }));
      }
      #Ao() {
        return this.#po ? this.rotation : 0;
      }
      #Co() {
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
          height: c
        } of n) {
          const n = o * t + i,
            d = (1 - l) * e + s;
          r[a] = r[a + 4] = n, r[a + 1] = r[a + 3] = d, r[a + 2] = r[a + 6] = n + h * t, r[a + 5] = r[a + 7] = d - c * e, a += 8;
        }
        return r;
      }
      #To(t) {
        return this.#uo.serialize(t, this.#Ao());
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
          c = t.combinedSignal(h),
          d = e => {
            h.abort(), this.#Mo(t, e);
          };
        window.addEventListener("blur", d, {
          signal: c
        }), window.addEventListener("pointerup", d, {
          signal: c
        }), window.addEventListener("pointerdown", It, {
          capture: !0,
          passive: !1,
          signal: c
        }), window.addEventListener("contextmenu", Pt, {
          signal: c
        }), i.addEventListener("pointermove", this.#ko.bind(this, t), {
          signal: c
        }), this._freeHighlight = new Mn({
          x: s,
          y: n
        }, [r, a, o, l], t.scale, this._defaultThickness / 2, e, .001), {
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
        }, !0, !0);
      }
      static #ko(t, e) {
        this._freeHighlight.add(e) && t.drawLayer.updateProperties(this._freeHighlightId, {
          path: {
            d: this._freeHighlight.toSVGPath()
          }
        });
      }
      static #Mo(t, e) {
        this._freeHighlight.isEmpty() ? t.drawLayer.remove(this._freeHighlightId) : t.createAndAddNewEditor(e, !1, {
          highlightId: this._freeHighlightId,
          highlightOutlines: this._freeHighlight.getOutlines(),
          clipPathId: this._freeHighlightClipId,
          methodOfCreation: "main_toolbar"
        }), this._freeHighlightId = -1, this._freeHighlight = null, this._freeHighlightClipId = "";
      }
      static async deserialize(t, e, i) {
        let s = null;
        if (t instanceof gn) {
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
              contentsObj: c,
              creationDate: d,
              modificationDate: u
            },
            parent: {
              page: {
                pageNumber: p
              }
            }
          } = t;
          s = t = {
            annotationType: w.HIGHLIGHT,
            color: Array.from(a),
            opacity: o,
            quadPoints: e,
            boxes: null,
            pageIndex: p - 1,
            rect: i.slice(0),
            rotation: n,
            annotationElementId: r,
            id: r,
            deleted: !1,
            popupRef: l,
            richText: h,
            comment: c?.str || null,
            creationDate: d,
            modificationDate: u
          };
        } else if (t instanceof pn) {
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
              contentsObj: c,
              creationDate: d,
              modificationDate: u
            },
            parent: {
              page: {
                pageNumber: p
              }
            }
          } = t;
          s = t = {
            annotationType: w.HIGHLIGHT,
            color: Array.from(a),
            thickness: o,
            inkLists: e,
            boxes: null,
            pageIndex: p - 1,
            rect: i.slice(0),
            rotation: n,
            annotationElementId: r,
            id: r,
            deleted: !1,
            popupRef: l,
            richText: h,
            comment: c?.str || null,
            creationDate: d,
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
        l.color = ct.makeHexColor(...n), l.opacity = o || 1, a && (l.#Ra = t.thickness), l._initialData = s, t.comment && l.setCommentData(t);
        const [h, c] = l.pageDimensions,
          [d, u] = l.pageTranslation;
        if (r) {
          const t = l.#ao = [];
          for (let e = 0; e < r.length; e += 8) t.push({
            x: (r[e] - d) / h,
            y: 1 - (r[e + 1] - u) / c,
            width: (r[e + 2] - r[e]) / h,
            height: (r[e + 1] - r[e + 5]) / c
          });
          l.#vo(), l.#bo(), l.rotate(l.rotation);
        } else if (a) {
          l.#po = !0;
          const t = a[0],
            i = {
              x: t[0] - d,
              y: c - (t[1] - u)
            },
            s = new Mn(i, [0, 0, h, c], 1, l.#Ra / 2, !0, .001);
          for (let e = 0, n = t.length; e < n; e += 2) i.x = t[e] - d, i.y = c - (t[e + 1] - u), s.add(i);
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
          }), l.#bo(), l.rotate(l.parentRotation);
        }
        return l;
      }
      serialize(t = !1) {
        if (this.isEmpty() || t) return null;
        if (this.deleted) return this.serializeDeleted();
        const e = he._colorManager.convert(this._uiManager.getNonHCMColor(this.color)),
          i = super.serialize(t);
        return Object.assign(i, {
          color: e,
          opacity: this.opacity,
          thickness: this.#Ra,
          quadPoints: this.#Co(),
          outlines: this.#To(i.rect)
        }), this.addComment(i), this.annotationElementId && !this.#xa(i) ? null : (i.id = this.annotationElementId, i);
      }
      #xa(t) {
        const {
          color: e
        } = this._initialData;
        return this.hasEditedComment || t.color.some((t, i) => t !== e[i]);
      }
      renderAnnotationElement(t) {
        return this.deleted ? (t.hide(), null) : (t.updateEdited({
          rect: this.getPDFRect(),
          popup: this.comment
        }), null);
      }
      static canCreateNewEmptyEditor() {
        return !1;
      }
    }
    class Pn {
      #Do = Object.create(null);
      updateProperty(t, e) {
        this[t] = e, this.updateSVGProperty(t, e);
      }
      updateProperties(t) {
        if (t) for (const [e, i] of Object.entries(t)) e.startsWith("_") || this.updateProperty(e, i);
      }
      updateSVGProperty(t, e) {
        this.#Do[t] = e;
      }
      toSVGProperties() {
        const t = this.#Do;
        return this.#Do = Object.create(null), {
          root: t
        };
      }
      reset() {
        this.#Do = Object.create(null);
      }
      updateAll(t = this) {
        this.updateProperties(t);
      }
      clone() {
        X("Not implemented");
      }
    }