ZS_ = class extends $0c {
        #e;
        #t;
        #i;
        #n;
        #r;
        #s;
        #o = 0;
        constructor({
          docId: t,
          ownerDocument: e = globalThis.document
        }) {
          super(), this.#n = t, this.#r = e;
        }
        get #a() {
          return this.#t ||= new Map();
        }
        get #c() {
          return this.#s ||= new Map();
        }
        get #l() {
          if (!this.#i) {
            const t = this.#r.createElement("div"),
              {
                style: e
              } = t;
            e.visibility = "hidden", e.contain = "strict", e.width = e.height = 0, e.position = "absolute", e.top = e.left = 0, e.zIndex = -1;
            const n = this.#r.createElementNS(gXe, "svg");
            n.setAttribute("width", 0), n.setAttribute("height", 0), this.#i = this.#r.createElementNS(gXe, "defs"), t.append(n), n.append(this.#i), this.#r.body.append(t);
          }
          return this.#i;
        }
        #h(t) {
          if (t.length === 1) {
            const a = t[0],
              l = new Array(256);
            for (let u = 0; u < 256; u++) l[u] = a[u] / 255;
            const c = l.join(",");
            return [c, c, c];
          }
          const [e, n, i] = t,
            r = new Array(256),
            s = new Array(256),
            o = new Array(256);
          for (let a = 0; a < 256; a++) r[a] = e[a] / 255, s[a] = n[a] / 255, o[a] = i[a] / 255;
          return [r.join(","), s.join(","), o.join(",")];
        }
        #d(t) {
          if (this.#e === void 0) {
            this.#e = "";
            const e = this.#r.URL;
            e !== this.#r.baseURI && (wji(e) ? SC('#createUrl: ignore "data:"-URL for performance reasons.') : this.#e = c0c(e, ""));
          }
          return `url(${this.#e}#${t})`;
        }
        addFilter(t) {
          if (!t) return "none";
          let e = this.#a.get(t);
          if (e) return e;
          const [n, i, r] = this.#h(t),
            s = t.length === 1 ? n : `${n}${i}${r}`;
          if (e = this.#a.get(s), e) return this.#a.set(t, e), e;
          const o = `g_${this.#n}_transfer_map_${this.#o++}`,
            a = this.#d(o);
          this.#a.set(t, a), this.#a.set(s, a);
          const l = this.#m(o);
          return this.#f(n, i, r, l), a;
        }
        addHCMFilter(t, e) {
          const n = `${t}-${e}`,
            i = "base";
          let r = this.#c.get(i);
          if (r?.key === n || (r ? (r.filter?.remove(), r.key = n, r.url = "none", r.filter = null) : (r = {
            key: n,
            url: "none",
            filter: null
          }, this.#c.set(i, r)), !t || !e)) return r.url;
          const s = this.#b(t);
          t = u_.makeHexColor(...s);
          const o = this.#b(e);
          if (e = u_.makeHexColor(...o), this.#l.style.color = "", t === "#000000" && e === "#ffffff" || t === e) return r.url;
          const a = new Array(256);
          for (let h = 0; h <= 255; h++) {
            const p = h / 255;
            a[h] = p <= .03928 ? p / 12.92 : ((p + .055) / 1.055) ** 2.4;
          }
          const l = a.join(","),
            c = `g_${this.#n}_hcm_filter`,
            u = r.filter = this.#m(c);
          this.#f(l, l, l, u), this.#g(u);
          const d = (h, p) => {
            const f = s[h] / 255,
              g = o[h] / 255,
              _ = new Array(p + 1);
            for (let b = 0; b <= p; b++) _[b] = f + b / p * (g - f);
            return _.join(",");
          };
          return this.#f(d(0, 5), d(1, 5), d(2, 5), u), r.url = this.#d(c), r.url;
        }
        addAlphaFilter(t) {
          let e = this.#a.get(t);
          if (e) return e;
          const [n] = this.#h([t]),
            i = `alpha_${n}`;
          if (e = this.#a.get(i), e) return this.#a.set(t, e), e;
          const r = `g_${this.#n}_alpha_map_${this.#o++}`,
            s = this.#d(r);
          this.#a.set(t, s), this.#a.set(i, s);
          const o = this.#m(r);
          return this.#v(n, o), s;
        }
        addLuminosityFilter(t) {
          let e,
            n,
            i = this.#a.get(t || "luminosity");
          if (i) return i;
          if (t ? ([e] = this.#h([t]), n = `luminosity_${e}`) : n = "luminosity", i = this.#a.get(n), i) return this.#a.set(t, i), i;
          const r = `g_${this.#n}_luminosity_map_${this.#o++}`,
            s = this.#d(r);
          this.#a.set(t, s), this.#a.set(n, s);
          const o = this.#m(r);
          return this.#p(o), t && this.#v(e, o), s;
        }
        addHighlightHCMFilter(t, e, n, i, r) {
          const s = `${e}-${n}-${i}-${r}`;
          let o = this.#c.get(t);
          if (o?.key === s || (o ? (o.filter?.remove(), o.key = s, o.url = "none", o.filter = null) : (o = {
            key: s,
            url: "none",
            filter: null
          }, this.#c.set(t, o)), !e || !n)) return o.url;
          const [a, l] = [e, n].map(this.#b.bind(this));
          let c = Math.round(.2126 * a[0] + .7152 * a[1] + .0722 * a[2]),
            u = Math.round(.2126 * l[0] + .7152 * l[1] + .0722 * l[2]),
            [d, h] = [i, r].map(this.#b.bind(this));
          u < c && ([c, u, d, h] = [u, c, h, d]), this.#l.style.color = "";
          const p = (_, b, y) => {
              const S = new Array(256),
                k = (u - c) / y,
                w = _ / 255,
                T = (b - _) / (255 * y);
              let I = 0;
              for (let A = 0; A <= y; A++) {
                const P = Math.round(c + A * k),
                  M = w + A * T;
                for (let N = I; N <= P; N++) S[N] = M;
                I = P + 1;
              }
              for (let A = I; A < 256; A++) S[A] = S[I - 1];
              return S.join(",");
            },
            f = `g_${this.#n}_hcm_${t}_filter`,
            g = o.filter = this.#m(f);
          return this.#g(g), this.#f(p(d[0], h[0], 5), p(d[1], h[1], 5), p(d[2], h[2], 5), g), o.url = this.#d(f), o.url;
        }
        destroy(t = !1) {
          (!t || !this.#s?.size) && (this.#i?.parentNode.parentNode.remove(), this.#i = null, this.#t?.clear(), this.#t = null, this.#s?.clear(), this.#s = null, this.#o = 0);
        }
        #p(t) {
          const e = this.#r.createElementNS(gXe, "feColorMatrix");
          e.setAttribute("type", "matrix"), e.setAttribute("values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0.59 0.11 0 0"), t.append(e);
        }
        #g(t) {
          const e = this.#r.createElementNS(gXe, "feColorMatrix");
          e.setAttribute("type", "matrix"), e.setAttribute("values", "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"), t.append(e);
        }
        #m(t) {
          const e = this.#r.createElementNS(gXe, "filter");
          return e.setAttribute("color-interpolation-filters", "sRGB"), e.setAttribute("id", t), this.#l.append(e), e;
        }
        #u(t, e, n) {
          const i = this.#r.createElementNS(gXe, e);
          i.setAttribute("type", "discrete"), i.setAttribute("tableValues", n), t.append(i);
        }
        #f(t, e, n, i) {
          const r = this.#r.createElementNS(gXe, "feComponentTransfer");
          i.append(r), this.#u(r, "feFuncR", t), this.#u(r, "feFuncG", e), this.#u(r, "feFuncB", n);
        }
        #v(t, e) {
          const n = this.#r.createElementNS(gXe, "feComponentTransfer");
          e.append(n), this.#u(n, "feFuncA", t);
        }
        #b(t) {
          return this.#l.style.color = t, S9n(getComputedStyle(this.#l).getPropertyValue("color"));
        }
      }, H0c = class {
        constructor({
          baseUrl: t = null
        }) {
          this.baseUrl = t;
        }
        async fetch({
          filename: t
        }) {
          if (!this.baseUrl) throw new Error("Ensure that the `standardFontDataUrl` API parameter is provided.");
          if (!t) throw new Error("Font filename must be specified.");
          const e = `${this.baseUrl}${t}`;
          return this._fetch(e).catch(n => {
            throw new Error(`Unable to load font data at: ${e}`);
          });
        }
        async _fetch(t) {
          E5("Abstract method `_fetch` called.");
        }
      }, W0c = class extends H0c {
        async _fetch(t) {
          const e = await y9n(t, "arraybuffer");
          return new Uint8Array(e);
        }
      }, G0c = class {
        constructor({
          baseUrl: t = null
        }) {
          this.baseUrl = t;
        }
        async fetch({
          filename: t
        }) {
          if (!this.baseUrl) throw new Error("Ensure that the `wasmUrl` API parameter is provided.");
          if (!t) throw new Error("Wasm filename must be specified.");
          const e = `${this.baseUrl}${t}`;
          return this._fetch(e).catch(n => {
            throw new Error(`Unable to load wasm data at: ${e}`);
          });
        }
        async _fetch(t) {
          E5("Abstract method `_fetch` called.");
        }
      }, q0c = class extends G0c {
        async _fetch(t) {
          const e = await y9n(t, "arraybuffer");
          return new Uint8Array(e);
        }
      }, jce && SC("Please use the `legacy` build in Node.js environments."), JS_ = class extends $0c {}, ek_ = class extends B0c {
        _createCanvas(t, e) {
          return process.getBuiltinModule("module").createRequire(import.meta.url)("@napi-rs/canvas").createCanvas(t, e);
        }
      }, tk_ = class extends U0c {
        async _fetch(t) {
          return p0c(t);
        }
      }, nk_ = class extends H0c {
        async _fetch(t) {
          return p0c(t);
        }
      }, ik_ = class extends G0c {
        async _fetch(t) {
          return p0c(t);
        }
      }, ynn = "__forcedDependency", {
        floor: z0c,
        ceil: V0c
      } = Math, WBs = new Uint32Array(new Uint8Array([255, 255, 0, 0]).buffer)[0], rk_ = class {
        #e;
        #t;
        constructor(t, e) {
          this.#e = t, this.#t = e;
        }
        get length() {
          return this.#e.length;
        }
        isEmpty(t) {
          return this.#e[t] === WBs;
        }
        minX(t) {
          return this.#t[4 * t + 0] / 256;
        }
        minY(t) {
          return this.#t[4 * t + 1] / 256;
        }
        maxX(t) {
          return (this.#t[4 * t + 2] + 1) / 256;
        }
        maxY(t) {
          return (this.#t[4 * t + 3] + 1) / 256;
        }
      }, Fji = (t, e) => {
        if (!t) return;
        let n = t.get(e);
        return n || (n = {
          dependencies: new Set(),
          isRenderingOperation: !1
        }, t.set(e, n)), n;
      }, sk_ = class {
        #e = {
          __proto__: null
        };
        #t = {
          __proto__: null,
          transform: [],
          moveText: [],
          sameLineText: [],
          [ynn]: []
        };
        #i = new Map();
        #n = [];
        #r = [];
        #s = [[1, 0, 0, 1, 0, 0]];
        #o = [-1 / 0, -1 / 0, 1 / 0, 1 / 0];
        #a = new Float64Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
        #c = -1;
        #l = new Set();
        #h = new Map();
        #d = new Map();
        #p;
        #g;
        #m;
        #u;
        #f;
        constructor(t, e, n = !1) {
          this.#p = t.width, this.#g = t.height, this.#v(e), n && (this.#f = new Map());
        }
        growOperationsCount(t) {
          t >= this.#u.length && this.#v(t, this.#u);
        }
        #v(t, e) {
          const n = new ArrayBuffer(4 * t);
          this.#m = new Uint8ClampedArray(n), this.#u = new Uint32Array(n), e && e.length > 0 ? (this.#u.set(e), this.#u.fill(WBs, e.length)) : this.#u.fill(WBs);
        }
        save(t) {
          return this.#e = {
            __proto__: this.#e
          }, this.#t = {
            __proto__: this.#t,
            transform: {
              __proto__: this.#t.transform
            },
            moveText: {
              __proto__: this.#t.moveText
            },
            sameLineText: {
              __proto__: this.#t.sameLineText
            },
            [ynn]: {
              __proto__: this.#t[ynn]
            }
          }, this.#o = {
            __proto__: this.#o
          }, this.#n.push(t), this;
        }
        restore(t) {
          const e = Object.getPrototypeOf(this.#e);
          if (e === null) return this;
          this.#e = e, this.#t = Object.getPrototypeOf(this.#t), this.#o = Object.getPrototypeOf(this.#o);
          const n = this.#n.pop();
          return n !== void 0 && (Fji(this.#f, t)?.dependencies.add(n), this.#u[t] = this.#u[n]), this;
        }
        recordOpenMarker(t) {
          return this.#n.push(t), this;
        }
        getOpenMarker() {
          return this.#n.length === 0 ? null : this.#n.at(-1);
        }
        recordCloseMarker(t) {
          const e = this.#n.pop();
          return e !== void 0 && (Fji(this.#f, t)?.dependencies.add(e), this.#u[t] = this.#u[e]), this;
        }
        beginMarkedContent(t) {
          return this.#r.push(t), this;
        }
        endMarkedContent(t) {
          const e = this.#r.pop();
          return e !== void 0 && (Fji(this.#f, t)?.dependencies.add(e), this.#u[t] = this.#u[e]), this;
        }
        pushBaseTransform(t) {
          return this.#s.push(u_.multiplyByDOMMatrix(this.#s.at(-1), t.getTransform())), this;
        }
        popBaseTransform() {
          return this.#s.length > 1 && this.#s.pop(), this;
        }
        recordSimpleData(t, e) {
          return this.#e[t] = e, this;
        }
        recordIncrementalData(t, e) {
          return this.#t[t].push(e), this;
        }
        resetIncrementalData(t, e) {
          return this.#t[t].length = 0, this;
        }
        recordNamedData(t, e) {
          return this.#i.set(t, e), this;
        }
        recordSimpleDataFromNamed(t, e, n) {
          this.#e[t] = this.#i.get(e) ?? n;
        }
        recordFutureForcedDependency(t, e) {
          return this.recordIncrementalData(ynn, e), this;
        }
        inheritSimpleDataAsFutureForcedDependencies(t) {
          for (const e of t) e in this.#e && this.recordFutureForcedDependency(e, this.#e[e]);
          return this;
        }
        inheritPendingDependenciesAsFutureForcedDependencies() {
          for (const t of this.#l) this.recordFutureForcedDependency(ynn, t);
          return this;
        }
        resetBBox(t) {
          return this.#c !== t && (this.#c = t, this.#a[0] = 1 / 0, this.#a[1] = 1 / 0, this.#a[2] = -1 / 0, this.#a[3] = -1 / 0), this;
        }
        recordClipBox(t, e, n, i, r, s) {
          const o = u_.multiplyByDOMMatrix(this.#s.at(-1), e.getTransform()),
            a = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
          u_.axialAlignedBoundingBox([n, r, i, s], o, a);
          const l = u_.intersect(this.#o, a);
          return l ? (this.#o[0] = l[0], this.#o[1] = l[1], this.#o[2] = l[2], this.#o[3] = l[3]) : (this.#o[0] = this.#o[1] = 1 / 0, this.#o[2] = this.#o[3] = -1 / 0), this;
        }
        recordBBox(t, e, n, i, r, s) {
          const o = this.#o;
          if (o[0] === 1 / 0) return this;
          const a = u_.multiplyByDOMMatrix(this.#s.at(-1), e.getTransform());
          if (o[0] === -1 / 0) return u_.axialAlignedBoundingBox([n, r, i, s], a, this.#a), this;
          const l = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
          return u_.axialAlignedBoundingBox([n, r, i, s], a, l), this.#a[0] = Math.min(this.#a[0], Math.max(l[0], o[0])), this.#a[1] = Math.min(this.#a[1], Math.max(l[1], o[1])), this.#a[2] = Math.max(this.#a[2], Math.min(l[2], o[2])), this.#a[3] = Math.max(this.#a[3], Math.min(l[3], o[3])), this;
        }
        recordCharacterBBox(t, e, n, i = 1, r = 0, s = 0, o) {
          const a = n.bbox;
          let l, c;
          if (a && (l = a[2] !== a[0] && a[3] !== a[1] && this.#d.get(n), l !== !1 && (c = [0, 0, 0, 0], u_.axialAlignedBoundingBox(a, n.fontMatrix, c), i === 1 && r === 0 && s === 0 || u_.scaleMinMax([i, 0, 0, -i, r, s], c), l))) return this.recordBBox(t, e, c[0], c[2], c[1], c[3]);
          if (!o) return this.recordFullPageBBox(t);
          const u = o();
          return a && c && l === void 0 && (l = c[0] <= r - u.actualBoundingBoxLeft && c[2] >= r + u.actualBoundingBoxRight && c[1] <= s - u.actualBoundingBoxAscent && c[3] >= s + u.actualBoundingBoxDescent, this.#d.set(n, l), l) ? this.recordBBox(t, e, c[0], c[2], c[1], c[3]) : this.recordBBox(t, e, r - u.actualBoundingBoxLeft, r + u.actualBoundingBoxRight, s - u.actualBoundingBoxAscent, s + u.actualBoundingBoxDescent);
        }
        recordFullPageBBox(t) {
          return this.#a[0] = Math.max(0, this.#o[0]), this.#a[1] = Math.max(0, this.#o[1]), this.#a[2] = Math.min(this.#p, this.#o[2]), this.#a[3] = Math.min(this.#g, this.#o[3]), this;
        }
        getSimpleIndex(t) {
          return this.#e[t];
        }
        recordDependencies(t, e) {
          const n = this.#l,
            i = this.#e,
            r = this.#t;
          for (const s of e) s in this.#e ? n.add(i[s]) : s in r && r[s].forEach(n.add, n);
          return this;
        }
        recordNamedDependency(t, e) {
          return this.#i.has(e) && this.#l.add(this.#i.get(e)), this;
        }
        recordOperation(t, e = !1) {
          if (this.recordDependencies(t, [ynn]), this.#f) {
            const n = Fji(this.#f, t),
              {
                dependencies: i
              } = n;
            this.#l.forEach(i.add, i), this.#n.forEach(i.add, i), this.#r.forEach(i.add, i), i.delete(t), n.isRenderingOperation = !0;
          }
          if (this.#c === t) {
            const n = z0c(256 * this.#a[0] / this.#p),
              i = z0c(256 * this.#a[1] / this.#g),
              r = V0c(256 * this.#a[2] / this.#p),
              s = V0c(256 * this.#a[3] / this.#g);
            kBs(this.#m, t, n, i, r, s);
            for (const o of this.#l) o !== t && kBs(this.#m, o, n, i, r, s);
            for (const o of this.#n) o !== t && kBs(this.#m, o, n, i, r, s);
            for (const o of this.#r) o !== t && kBs(this.#m, o, n, i, r, s);
            e || (this.#l.clear(), this.#c = -1);
          }
          return this;
        }
        recordShowTextOperation(t, e = !1) {
          const n = Array.from(this.#l);
          this.recordOperation(t, e), this.recordIncrementalData("sameLineText", t);
          for (const i of n) this.recordIncrementalData("sameLineText", i);
          return this;
        }
        bboxToClipBoxDropOperation(t, e = !1) {
          return this.#c === t && (this.#c = -1, this.#o[0] = Math.max(this.#o[0], this.#a[0]), this.#o[1] = Math.max(this.#o[1], this.#a[1]), this.#o[2] = Math.min(this.#o[2], this.#a[2]), this.#o[3] = Math.min(this.#o[3], this.#a[3]), e || this.#l.clear()), this;
        }
        _takePendingDependencies() {
          const t = this.#l;
          return this.#l = new Set(), t;
        }
        _extractOperation(t) {
          const e = this.#h.get(t);
          return this.#h.delete(t), e;
        }
        _pushPendingDependencies(t) {
          for (const e of t) this.#l.add(e);
        }
        take() {
          return this.#d.clear(), new rk_(this.#u, this.#m);
        }
        takeDebugMetadata() {
          return this.#f;
        }
      }, K0c = class rpy {
        #e;
        #t;
        #i;
        #n = 0;
        #r = 0;
        constructor(e, n, i) {
          if (e instanceof rpy && e.#i === !!i) return e;
          this.#e = e, this.#t = n, this.#i = !!i;
        }
        growOperationsCount() {
          throw new Error("Unreachable");
        }
        save(e) {
          return this.#r++, this.#e.save(this.#t), this;
        }
        restore(e) {
          return this.#r > 0 && (this.#e.restore(this.#t), this.#r--), this;
        }
        recordOpenMarker(e) {
          return this.#n++, this;
        }
        getOpenMarker() {
          return this.#n > 0 ? this.#t : this.#e.getOpenMarker();
        }
        recordCloseMarker(e) {
          return this.#n--, this;
        }
        beginMarkedContent(e) {
          return this;
        }
        endMarkedContent(e) {
          return this;
        }
        pushBaseTransform(e) {
          return this.#e.pushBaseTransform(e), this;
        }
        popBaseTransform() {
          return this.#e.popBaseTransform(), this;
        }
        recordSimpleData(e, n) {
          return this.#e.recordSimpleData(e, this.#t), this;
        }
        recordIncrementalData(e, n) {
          return this.#e.recordIncrementalData(e, this.#t), this;
        }
        resetIncrementalData(e, n) {
          return this.#e.resetIncrementalData(e, this.#t), this;
        }
        recordNamedData(e, n) {
          return this;
        }
        recordSimpleDataFromNamed(e, n, i) {
          return this.#e.recordSimpleDataFromNamed(e, n, this.#t), this;
        }
        recordFutureForcedDependency(e, n) {
          return this.#e.recordFutureForcedDependency(e, this.#t), this;
        }
        inheritSimpleDataAsFutureForcedDependencies(e) {
          return this.#e.inheritSimpleDataAsFutureForcedDependencies(e), this;
        }
        inheritPendingDependenciesAsFutureForcedDependencies() {
          return this.#e.inheritPendingDependenciesAsFutureForcedDependencies(), this;
        }
        resetBBox(e) {
          return this.#i || this.#e.resetBBox(this.#t), this;
        }
        recordClipBox(e, n, i, r, s, o) {
          return this.#i || this.#e.recordClipBox(this.#t, n, i, r, s, o), this;
        }
        recordBBox(e, n, i, r, s, o) {
          return this.#i || this.#e.recordBBox(this.#t, n, i, r, s, o), this;
        }
        recordCharacterBBox(e, n, i, r, s, o, a) {
          return this.#i || this.#e.recordCharacterBBox(this.#t, n, i, r, s, o, a), this;
        }
        recordFullPageBBox(e) {
          return this.#i || this.#e.recordFullPageBBox(this.#t), this;
        }
        getSimpleIndex(e) {
          return this.#e.getSimpleIndex(e);
        }
        recordDependencies(e, n) {
          return this.#e.recordDependencies(this.#t, n), this;
        }
        recordNamedDependency(e, n) {
          return this.#e.recordNamedDependency(this.#t, n), this;
        }
        recordOperation(e) {
          return this.#e.recordOperation(this.#t, !0), this;
        }
        recordShowTextOperation(e) {
          return this.#e.recordShowTextOperation(this.#t, !0), this;
        }
        bboxToClipBoxDropOperation(e) {
          return this.#i || this.#e.bboxToClipBoxDropOperation(this.#t, !0), this;
        }
        take() {
          throw new Error("Unreachable");
        }
        takeDebugMetadata() {
          throw new Error("Unreachable");
        }
      }, Y0c = ["path", "transform", "filter", "strokeColor", "strokeAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "dash"], GBs = ["path", "transform", "filter", "fillColor", "fillAlpha", "globalCompositeOperation", "SMask"], ok_ = ["transform", "SMask", "filter", "fillAlpha", "strokeAlpha", "globalCompositeOperation"], ak_ = ["filter", "fillColor", "fillAlpha"], lk_ = ["transform", "leading", "charSpacing", "wordSpacing", "hScale", "textRise", "moveText", "textMatrix", "font", "fontObj", "filter", "fillColor", "textRenderingMode", "SMask", "fillAlpha", "strokeAlpha", "globalCompositeOperation", "sameLineText"], ck_ = ["transform"], qBs = ["transform", "fillColor"], CMt = "Fill", A9n = "Stroke", R9n = "Shading", zBs = class {
        isModifyingCurrentTransform() {
          return !1;
        }
        getPattern() {
          E5("Abstract method `getPattern` called.");
        }
      }, uk_ = class extends zBs {
        constructor(t) {
          super(), this._type = t[1], this._bbox = t[2], this._colorStops = t[3], this._p0 = t[4], this._p1 = t[5], this._r0 = t[6], this._r1 = t[7], this.matrix = null;
        }
        _createGradient(t) {
          let e;
          this._type === "axial" ? e = t.createLinearGradient(this._p0[0], this._p0[1], this._p1[0], this._p1[1]) : this._type === "radial" && (e = t.createRadialGradient(this._p0[0], this._p0[1], this._r0, this._p1[0], this._p1[1], this._r1));
          for (const n of this._colorStops) e.addColorStop(n[0], n[1]);
          return e;
        }
        getPattern(t, e, n, i) {
          let r;
          if (i === A9n || i === CMt) {
            const s = e.current.getClippedPathBoundingBox(i, PU(t)) || [0, 0, 0, 0],
              o = Math.ceil(s[2] - s[0]) || 1,
              a = Math.ceil(s[3] - s[1]) || 1,
              l = e.cachedCanvases.getCanvas("pattern", o, a),
              c = l.context;
            c.clearRect(0, 0, c.canvas.width, c.canvas.height), c.beginPath(), c.rect(0, 0, c.canvas.width, c.canvas.height), c.translate(-s[0], -s[1]), n = u_.transform(n, [1, 0, 0, 1, s[0], s[1]]), c.transform(...e.baseTransform), this.matrix && c.transform(...this.matrix), m0c(c, this._bbox), c.fillStyle = this._createGradient(c), c.fill(), r = t.createPattern(l.canvas, "no-repeat");
            const u = new DOMMatrix(n);
            r.setTransform(u);
          } else m0c(t, this._bbox), r = this._createGradient(t);
          return r;
        }
      }, dk_ = class extends zBs {
        constructor(t) {
          super(), this._coords = t[2], this._colors = t[3], this._figures = t[4], this._bounds = t[5], this._bbox = t[6], this._background = t[7], this.matrix = null;
        }
        _createMeshCanvas(t, e, n) {
          const i = Math.floor(this._bounds[0]),
            r = Math.floor(this._bounds[1]),
            s = Math.ceil(this._bounds[2]) - i,
            o = Math.ceil(this._bounds[3]) - r,
            a = Math.min(Math.ceil(Math.abs(s * t[0] * 1.1)), 3e3),
            l = Math.min(Math.ceil(Math.abs(o * t[1] * 1.1)), 3e3),
            c = s / a,
            u = o / l,
            d = {
              coords: this._coords,
              colors: this._colors,
              offsetX: -i,
              offsetY: -r,
              scaleX: 1 / c,
              scaleY: 1 / u
            },
            h = a + 4,
            p = l + 4,
            f = n.getCanvas("mesh", h, p),
            g = f.context,
            _ = g.createImageData(a, l);
          if (e) {
            const b = _.data;
            for (let y = 0, S = b.length; y < S; y += 4) b[y] = e[0], b[y + 1] = e[1], b[y + 2] = e[2], b[y + 3] = 255;
          }
          for (const b of this._figures) AXC(_, b, d);
          return g.putImageData(_, 2, 2), {
            canvas: f.canvas,
            offsetX: i - 2 * c,
            offsetY: r - 2 * u,
            scaleX: c,
            scaleY: u
          };
        }
        isModifyingCurrentTransform() {
          return !0;
        }
        getPattern(t, e, n, i) {
          m0c(t, this._bbox);
          const r = new Float32Array(2);
          if (i === R9n) u_.singularValueDecompose2dScale(PU(t), r);else if (this.matrix) {
            u_.singularValueDecompose2dScale(this.matrix, r);
            const [o, a] = r;
            u_.singularValueDecompose2dScale(e.baseTransform, r), r[0] *= o, r[1] *= a;
          } else u_.singularValueDecompose2dScale(e.baseTransform, r);
          const s = this._createMeshCanvas(r, i === R9n ? null : this._background, e.cachedCanvases);
          return i !== R9n && (t.setTransform(...e.baseTransform), this.matrix && t.transform(...this.matrix)), t.translate(s.offsetX, s.offsetY), t.scale(s.scaleX, s.scaleY), t.createPattern(s.canvas, "no-repeat");
        }
      }, hk_ = class extends zBs {
        getPattern() {
          return "hotpink";
        }
      }, pk_ = 1, mk_ = 2, fk_ = class spy {
        static MAX_PATTERN_SIZE = 3e3;
        constructor(e, n, i, r) {
          this.color = e[1], this.operatorList = e[2], this.matrix = e[3], this.bbox = e[4], this.xstep = e[5], this.ystep = e[6], this.paintType = e[7], this.tilingType = e[8], this.ctx = n, this.canvasGraphicsFactory = i, this.baseTransform = r;
        }
        createPatternCanvas(e, n) {
          const {
            bbox: i,
            operatorList: r,
            paintType: s,
            tilingType: o,
            color: a,
            canvasGraphicsFactory: l
          } = this;
          let {
            xstep: c,
            ystep: u
          } = this;
          c = Math.abs(c), u = Math.abs(u), bBs("TilingType: " + o);
          const d = i[0],
            h = i[1],
            p = i[2],
            f = i[3],
            g = p - d,
            _ = f - h,
            b = new Float32Array(2);
          u_.singularValueDecompose2dScale(this.matrix, b);
          const [y, S] = b;
          u_.singularValueDecompose2dScale(this.baseTransform, b);
          const k = y * b[0],
            w = S * b[1];
          let T = g,
            I = _,
            A = !1,
            P = !1;
          const M = Math.ceil(c * k),
            N = Math.ceil(u * w);
          M >= Math.ceil(g * k) ? T = c : A = !0, N >= Math.ceil(_ * w) ? I = u : P = !0;
          const O = this.getSizeAndScale(T, this.ctx.canvas.width, k),
            U = this.getSizeAndScale(I, this.ctx.canvas.height, w),
            j = e.cachedCanvases.getCanvas("pattern", O.size, U.size),
            $ = j.context,
            H = l.createCanvasGraphics($, n);
          if (H.groupLevel = e.groupLevel, this.setFillAndStrokeStyleToContext(H, s, a), $.translate(-O.scale * d, -U.scale * h), H.transform(0, O.scale, 0, 0, U.scale, 0, 0), $.save(), H.dependencyTracker?.save(), this.clipBbox(H, d, h, p, f), H.baseTransform = PU(H.ctx), H.executeOperatorList(r), H.endDrawing(), H.dependencyTracker?.restore(), $.restore(), A || P) {
            const W = j.canvas;
            A && (T = c), P && (I = u);
            const z = this.getSizeAndScale(T, this.ctx.canvas.width, k),
              K = this.getSizeAndScale(I, this.ctx.canvas.height, w),
              G = z.size,
              Y = K.size,
              Q = e.cachedCanvases.getCanvas("pattern-workaround", G, Y),
              X = Q.context,
              ee = A ? Math.floor(g / c) : 0,
              te = P ? Math.floor(_ / u) : 0;
            for (let ie = 0; ie <= ee; ie++) for (let re = 0; re <= te; re++) X.drawImage(W, G * ie, Y * re, G, Y, 0, 0, G, Y);
            return {
              canvas: Q.canvas,
              scaleX: z.scale,
              scaleY: K.scale,
              offsetX: d,
              offsetY: h
            };
          }
          return {
            canvas: j.canvas,
            scaleX: O.scale,
            scaleY: U.scale,
            offsetX: d,
            offsetY: h
          };
        }
        getSizeAndScale(e, n, i) {
          const r = Math.max(spy.MAX_PATTERN_SIZE, n);
          let s = Math.ceil(e * i);
          return s >= r ? s = r : i = s / e, {
            scale: i,
            size: s
          };
        }
        clipBbox(e, n, i, r, s) {
          const o = r - n,
            a = s - i;
          e.ctx.rect(n, i, o, a), u_.axialAlignedBoundingBox([n, i, r, s], PU(e.ctx), e.current.minMax), e.clip(), e.endPath();
        }
        setFillAndStrokeStyleToContext(e, n, i) {
          const r = e.ctx,
            s = e.current;
          switch (n) {
            case pk_:
              const {
                fillStyle: o,
                strokeStyle: a
              } = this.ctx;
              r.fillStyle = s.fillColor = o, r.strokeStyle = s.strokeColor = a;
              break;
            case mk_:
              r.fillStyle = r.strokeStyle = i, s.fillColor = s.strokeColor = i;
              break;
            default:
              throw new US_(`Unsupported paint type: ${n}`);
          }
        }
        isModifyingCurrentTransform() {
          return !1;
        }
        getPattern(e, n, i, r, s) {
          let o = i;
          r !== R9n && (o = u_.transform(o, n.baseTransform), this.matrix && (o = u_.transform(o, this.matrix)));
          const a = this.createPatternCanvas(n, s);
          let l = new DOMMatrix(o);
          l = l.translate(a.offsetX, a.offsetY), l = l.scale(1 / a.scaleX, 1 / a.scaleY);
          const c = e.createPattern(a.canvas, "repeat");
          return c.setTransform(l), c;
        }
      }, rfe = 16, VBs = new DOMMatrix(), c1e = new Float32Array(2), Snn = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]), gk_ = class {
        constructor(t) {
          this.canvasFactory = t, this.cache = Object.create(null);
        }
        getCanvas(t, e, n) {
          let i;
          return this.cache[t] !== void 0 ? (i = this.cache[t], this.canvasFactory.reset(i, e, n)) : (i = this.canvasFactory.create(e, n), this.cache[t] = i), i;
        }
        delete(t) {
          delete this.cache[t];
        }
        clear() {
          for (const t in this.cache) {
            const e = this.cache[t];
            this.canvasFactory.destroy(e), delete this.cache[t];
          }
        }
      }, X0c = class {
        alphaIsShape = !1;
        fontSize = 0;
        fontSizeScale = 1;
        textMatrix = null;
        textMatrixScale = 1;
        fontMatrix = EBs;
        leading = 0;
        x = 0;
        y = 0;
        lineX = 0;
        lineY = 0;
        charSpacing = 0;
        wordSpacing = 0;
        textHScale = 1;
        textRenderingMode = Aji;
        textRise = 0;
        fillColor = "#000000";
        strokeColor = "#000000";
        patternFill = !1;
        patternStroke = !1;
        fillAlpha = 1;
        strokeAlpha = 1;
        lineWidth = 1;
        activeSMask = null;
        transferMaps = "none";
        constructor(t, e, n) {
          n?.(this), this.clipBox = new Float32Array([0, 0, t, e]), this.minMax = Snn.slice();
        }
        clone() {
          const t = Object.create(this);
          return t.clipBox = this.clipBox.slice(), t.minMax = this.minMax.slice(), t;
        }
        getPathBoundingBox(t = CMt, e = null) {
          const n = this.minMax.slice();
          if (t === A9n) {
            e || E5("Stroke bounding box must include transform."), u_.singularValueDecompose2dScale(e, c1e);
            const i = c1e[0] * this.lineWidth / 2,
              r = c1e[1] * this.lineWidth / 2;
            n[0] -= i, n[1] -= r, n[2] += i, n[3] += r;
          }
          return n;
        }
        updateClipFromPath() {
          const t = u_.intersect(this.clipBox, this.getPathBoundingBox());
          this.startNewPathAndClipBox(t || [0, 0, 0, 0]);
        }
        isEmptyClip() {
          return this.minMax[0] === 1 / 0;
        }
        startNewPathAndClipBox(t) {
          this.clipBox.set(t, 0), this.minMax.set(Snn, 0);
        }
        getClippedPathBoundingBox(t = CMt, e = null) {
          return u_.intersect(this.clipBox, this.getPathBoundingBox(t, e));
        }
      }, vk_ = ["butt", "round", "square"], _k_ = ["miter", "round", "bevel"], bk_ = {}, Q0c = {}