class Vn {
      #Mr = null;
      #nh = new Map();
      #rh = new Map();
      static #x = 0;
      constructor({
        pageIndex: t
      }) {
        this.pageIndex = t;
      }
      setParent(t) {
        if (this.#Mr) {
          if (this.#Mr !== t) {
            if (this.#nh.size > 0) for (const e of this.#nh.values()) e.remove(), t.append(e);
            this.#Mr = t;
          }
        } else this.#Mr = t;
      }
      static get _svgFactory() {
        return J(this, "_svgFactory", new js());
      }
      static #ah(t, [e, i, s, n]) {
        const {
          style: r
        } = t;
        r.top = 100 * i + "%", r.left = 100 * e + "%", r.width = 100 * s + "%", r.height = 100 * n + "%";
      }
      #oh() {
        const t = Vn._svgFactory.create(1, 1, !0);
        return this.#Mr.append(t), t.setAttribute("aria-hidden", !0), t;
      }
      #lh(t, e) {
        const i = Vn._svgFactory.createElement("clipPath");
        t.append(i);
        const s = `clip_${e}`;
        i.setAttribute("id", s), i.setAttribute("clipPathUnits", "objectBoundingBox");
        const n = Vn._svgFactory.createElement("use");
        return i.append(n), n.setAttribute("href", `#${e}`), n.classList.add("clip"), s;
      }
      #hh(t, e) {
        for (const [i, s] of Object.entries(e)) null === s ? t.removeAttribute(i) : t.setAttribute(i, s);
      }
      draw(t, e = !1, i = !1) {
        const s = Vn.#x++,
          n = this.#oh(),
          r = Vn._svgFactory.createElement("defs");
        n.append(r);
        const a = Vn._svgFactory.createElement("path");
        r.append(a);
        const o = `path_p${this.pageIndex}_${s}`;
        a.setAttribute("id", o), a.setAttribute("vector-effect", "non-scaling-stroke"), e && this.#rh.set(s, a);
        const l = i ? this.#lh(r, o) : null,
          h = Vn._svgFactory.createElement("use");
        return n.append(h), h.setAttribute("href", `#${o}`), this.updateProperties(n, t), this.#nh.set(s, n), {
          id: s,
          clipPathId: `url(#${l})`
        };
      }
      drawOutline(t, e) {
        const i = Vn.#x++,
          s = this.#oh(),
          n = Vn._svgFactory.createElement("defs");
        s.append(n);
        const r = Vn._svgFactory.createElement("path");
        n.append(r);
        const a = `path_p${this.pageIndex}_${i}`;
        let o;
        if (r.setAttribute("id", a), r.setAttribute("vector-effect", "non-scaling-stroke"), e) {
          const t = Vn._svgFactory.createElement("mask");
          n.append(t), o = `mask_p${this.pageIndex}_${i}`, t.setAttribute("id", o), t.setAttribute("maskUnits", "objectBoundingBox");
          const e = Vn._svgFactory.createElement("rect");
          t.append(e), e.setAttribute("width", "1"), e.setAttribute("height", "1"), e.setAttribute("fill", "white");
          const s = Vn._svgFactory.createElement("use");
          t.append(s), s.setAttribute("href", `#${a}`), s.setAttribute("stroke", "none"), s.setAttribute("fill", "black"), s.setAttribute("fill-rule", "nonzero"), s.classList.add("mask");
        }
        const l = Vn._svgFactory.createElement("use");
        s.append(l), l.setAttribute("href", `#${a}`), o && l.setAttribute("mask", `url(#${o})`);
        const h = l.cloneNode();
        return s.append(h), l.classList.add("mainOutline"), h.classList.add("secondaryOutline"), this.updateProperties(s, t), this.#nh.set(i, s), i;
      }
      finalizeDraw(t, e) {
        this.#rh.delete(t), this.updateProperties(t, e);
      }
      updateProperties(t, e) {
        if (!e) return;
        const {
            root: i,
            bbox: s,
            rootClass: n,
            path: r
          } = e,
          a = "number" == typeof t ? this.#nh.get(t) : t;
        if (a) {
          if (i && this.#hh(a, i), s && Vn.#ah(a, s), n) {
            const {
              classList: t
            } = a;
            for (const [e, i] of Object.entries(n)) t.toggle(e, i);
          }
          if (r) {
            const t = a.firstChild.firstChild;
            this.#hh(t, r);
          }
        }
      }
      updateParent(t, e) {
        if (e === this) return;
        const i = this.#nh.get(t);
        i && (e.#Mr.append(i), this.#nh.delete(t), e.#nh.set(t, i));
      }
      remove(t) {
        this.#rh.delete(t), null !== this.#Mr && (this.#nh.get(t).remove(), this.#nh.delete(t));
      }
      destroy() {
        this.#Mr = null;
        for (const t of this.#nh.values()) t.remove();
        this.#nh.clear(), this.#rh.clear();
      }
    }
    globalThis._pdfjsTestingUtils = {
      HighlightOutliner: Cn
    }, globalThis.pdfjsLib = {
      AbortException: rt,
      AnnotationEditorLayer: $n,
      AnnotationEditorParamsType: x,
      AnnotationEditorType: w,
      AnnotationEditorUIManager: re,
      AnnotationLayer: wn,
      AnnotationMode: v,
      AnnotationType: D,
      applyOpacity: $t,
      build: Bs,
      ColorPicker: Fs,
      createValidAbsoluteUrl: K,
      CSSConstants: jt,
      DOMSVGFactory: js,
      DrawLayer: Vn,
      FeatureTest: lt,
      fetchData: At,
      findContrastColor: Yt,
      getDocument: Es,
      getFilenameFromUrl: Tt,
      getPdfFilenameFromUrl: Mt,
      getRGB: Bt,
      getUuid: gt,
      getXfaPageViewport: Lt,
      GlobalWorkerOptions: Yi,
      ImageKind: k,
      InvalidPDFException: it,
      isDataScheme: Et,
      isPdfFile: Ct,
      isValidExplicitDest: Ae,
      MathClamp: ft,
      noContextMenu: Pt,
      normalizeUnicode: pt,
      OPS: O,
      OutputScale: Ut,
      PasswordResponses: j,
      PDFDataRangeTransport: Ts,
      PDFDateString: Rt,
      PDFWorker: Ds,
      PermissionFlag: A,
      PixelsPerInch: xt,
      RenderingCancelledException: St,
      renderRichText: Kt,
      ResponseException: st,
      setLayerDimensions: Nt,
      shadow: J,
      SignatureExtractor: Nn,
      stopEvent: It,
      SupportedImageMimeTypes: zt,
      TextLayer: Ss,
      TouchManager: le,
      updateUrlHash: Q,
      Util: ct,
      VerbosityLevel: F,
      version: Ls,
      XfaLayer: yt
    };
    class Gn extends Error {
      constructor(t, e) {
        void 0 !== e ? super(t ?? "Invalid PDF", {
          cause: e
        }) : super(t ?? "Invalid PDF"), this.name = "InvalidPDFException", Object.setPrototypeOf(this, Gn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, Gn);
      }
    }
    class Wn extends Error {
      constructor(t, e) {
        void 0 !== e ? super(t ?? "Password required or incorrect", {
          cause: e
        }) : super(t ?? "Password required or incorrect"), this.name = "PasswordException", Object.setPrototypeOf(this, Wn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, Wn);
      }
    }
    class qn extends Error {
      constructor(t, e) {
        void 0 !== e ? super(t ?? "PDF format error", {
          cause: e
        }) : super(t ?? "PDF format error"), this.name = "FormatError", Object.setPrototypeOf(this, qn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, qn);
      }
    }
    class Xn extends Error {
      constructor(t, e, i) {
        void 0 !== i ? super(t ?? "Unknown error", {
          cause: i
        }) : super(t ?? "Unknown error"), this.name = "UnknownErrorException", Object.setPrototypeOf(this, Xn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, Xn), this.details = e;
      }
    }
    class Yn extends Error {
      constructor(t, e, i, s) {
        void 0 !== s ? super(t ?? "Response error", {
          cause: s
        }) : super(t ?? "Response error"), this.name = "ResponseException", Object.setPrototypeOf(this, Yn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, Yn), this.status = e, this.missing = i;
      }
    }
    class Kn extends Error {
      constructor(t, e) {
        void 0 !== e ? super(t ?? "Operation aborted", {
          cause: e
        }) : super(t ?? "Operation aborted"), this.name = "AbortException", Object.setPrototypeOf(this, Kn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, Kn);
      }
    }
    class Qn {
      static tolerance = 2;
      static applyTransform(t, e) {
        return [t[0] * e[0] + t[1] * e[2] + e[4], t[0] * e[1] + t[1] * e[3] + e[5]];
      }
    }
    class Jn extends Qn {
      x;
      y;
      constructor(t, e) {
        super(), this.x = t, this.y = e;
      }
      equal(t) {
        return t.x === this.x && t.y === this.y;
      }
      transform(t) {
        const e = Qn.applyTransform([this.x, this.y], t);
        return this.x = e[0], this.y = e[1], this;
      }
    }
    var Zn;
    !function (t) {
      t[t.None = 0] = "None", t[t.Horizontal = 1] = "Horizontal", t[t.Vertical = 2] = "Vertical";
    }(Zn || (Zn = {}));
    class tr extends Qn {
      from;
      to;
      direction = Zn.None;
      length = 0;
      intersections = [];
      gaps = [];
      constructor(t, e) {
        super(), this.from = t, this.to = e, this.init();
      }
      init() {
        let t = this.from,
          e = this.to;
        if (Math.abs(t.y - e.y) < Qn.tolerance) {
          if (this.direction = Zn.Horizontal, e.y = t.y, t.x > e.x) {
            const i = t;
            t = e, e = i;
          }
          this.length = e.x - t.x;
        } else if (Math.abs(t.x - e.x) < Qn.tolerance) {
          if (this.direction = Zn.Vertical, e.x = t.x, t.y > e.y) {
            const i = t;
            t = e, e = i;
          }
          this.length = e.y - t.y;
        }
        this.from = t, this.to = e;
      }
      _valid = void 0;
      get valid() {
        return void 0 === this._valid && (this._valid = this.direction !== Zn.None && this.length > Qn.tolerance), this._valid;
      }
      get normalized() {
        return this.direction === Zn.Horizontal ? new tr(new Jn(this.from.x - Qn.tolerance, this.from.y), new Jn(this.to.x + Qn.tolerance, this.from.y)) : this.direction === Zn.Vertical ? new tr(new Jn(this.from.x, this.from.y - Qn.tolerance), new Jn(this.from.x, this.to.y + Qn.tolerance)) : this;
      }
      addGap(t) {
        this.gaps.push(t);
      }
      containsPoint(t) {
        return this.direction === Zn.Vertical ? this.from.x === t.x && t.y >= this.from.y && t.y <= this.to.y : this.direction === Zn.Horizontal && this.from.y === t.y && t.x >= this.from.x && t.x <= this.to.x;
      }
      addIntersectionPoint(t) {
        for (const e of this.intersections) if (e.equal(t)) return;
        this.intersections.push(t);
      }
      intersection(t) {
        let e;
        if (!this.valid || !t.valid) return e;
        const i = this.normalized,
          s = t.normalized;
        if (this.direction === Zn.Horizontal && t.direction === Zn.Vertical) {
          const n = s.from.x,
            r = i.from.y;
          if (n > i.from.x && n < i.to.x && r > s.from.y && r < s.to.y) {
            const i = new Jn(n, r);
            this.addIntersectionPoint(i), t.addIntersectionPoint(i), e = i;
          }
        } else if (this.direction === Zn.Vertical && t.direction === Zn.Horizontal) {
          const n = i.from.x,
            r = s.from.y;
          if (n > s.from.x && n < s.to.x && r > i.from.y && r < i.to.y) {
            const i = new Jn(n, r);
            this.addIntersectionPoint(i), t.addIntersectionPoint(i), e = i;
          }
        }
        return e;
      }
      transform(t) {
        const e = this.from.transform(t),
          i = this.to.transform(t),
          s = Math.min(e.x, i.x),
          n = Math.min(e.y, i.y),
          r = Math.abs(e.x - i.x),
          a = Math.abs(e.y - i.y);
        return this.from = new Jn(s, n), this.to = new Jn(s + r, n + a), this.init(), this;
      }
    }
    class er {
      minXY;
      maxXY;
      rows;
      rowPivots;
      colPivots;
      constructor(t, e, i, s) {
        this.minXY = t, this.maxXY = e, this.rows = [], this.rowPivots = i, this.colPivots = s;
      }
      findCell(t, e) {
        if (t >= this.minXY.x && e >= this.minXY.y && t <= this.maxXY.x && e <= this.maxXY.y) for (const i of this.rows) for (const s of i) if (s.minXY.x <= t && s.minXY.y <= e && s.maxXY.x >= t && s.maxXY.y >= e) return s;
      }
      get cellCount() {
        return this.rows.reduce((t, e) => t + e.length, 0);
      }
      get rowCount() {
        return this.rows.length;
      }
      check() {
        const t = (this.colPivots.length - 1) * (this.rowPivots.length - 1);
        let e = 0;
        for (const t of this.rows) for (const i of t) {
          e += (i.colspan || 1) * (i.rowspan || 1);
        }
        return t === e;
      }
      toArray() {
        const t = [];
        for (const e of this.rows) {
          const i = [];
          for (const t of e) {
            let e = t.text.join("");
            e = e.replace(/^[\s]+|[\s]+$/g, ""), e = e.trim(), i.push(e);
          }
          t.push(i);
        }
        return t;
      }
    }
    class ir {
      hLines = [];
      vLines = [];
      constructor(t) {
        t.direction === Zn.Horizontal ? this.hLines.push(t) : t.direction === Zn.Vertical && this.vLines.push(t);
      }
      get isValid() {
        return this.hLines.length + this.vLines.length > 4;
      }
      get rowPivots() {
        const t = new Set();
        for (const e of this.hLines) t.add(e.from.y);
        return [...t].sort((t, e) => t - e);
      }
      get colPivots() {
        const t = new Set();
        for (const e of this.vLines) t.add(e.from.x);
        return [...t].sort((t, e) => t - e);
      }
      add(t) {
        if (this.intersection(t)) {
          if (t.direction === Zn.Horizontal) return this.hLines.push(t), !0;
          if (t.direction === Zn.Vertical) return this.vLines.push(t), !0;
        }
        return !1;
      }
      intersection(t) {
        let e = !1;
        if (!t.valid) return e;
        if (t.direction === Zn.Horizontal) for (const i of this.vLines) {
          t.intersection(i) && (e = !0);
        } else if (t.direction === Zn.Vertical) for (const i of this.hLines) {
          t.intersection(i) && (e = !0);
        }
        return e;
      }
      getSameHorizontal(t) {
        const e = [t],
          i = [];
        for (; this.hLines.length > 0;) {
          const s = this.hLines.shift();
          s && (s.from.y === t.from.y ? e.push(s) : i.push(s));
        }
        return this.hLines = i, e;
      }
      getSameVertical(t) {
        const e = [t],
          i = [];
        for (; this.vLines.length > 0;) {
          const s = this.vLines.shift();
          s && (s.from.x === t.from.x ? e.push(s) : i.push(s));
        }
        return this.vLines = i, e;
      }
      mergeHorizontalLines(t) {
        t.sort((t, e) => t.from.x - e.from.x);
        const e = t[0].from.x,
          i = t[t.length - 1].to.x,
          s = new tr(new Jn(e, t[0].from.y), new Jn(i, t[0].from.y));
        for (let e = 1; e < t.length; e++) {
          const i = t[e - 1],
            n = t[e];
          if (Math.abs(i.to.x - n.from.x) > Qn.tolerance) {
            const t = new tr(new Jn(i.to.x, i.from.y), new Jn(n.from.x, n.from.y));
            s.addGap(t);
          }
        }
        return s;
      }
      mergeVerticalLines(t) {
        t.sort((t, e) => t.from.y - e.from.y);
        const e = t[0].from.y,
          i = t[t.length - 1].to.y,
          s = new tr(new Jn(t[0].from.x, e), new Jn(t[0].from.x, i));
        for (let e = 1; e < t.length; e++) {
          const i = t[e - 1],
            n = t[e];
          if (Math.abs(i.to.y - n.from.y) > Qn.tolerance) {
            const t = new tr(new Jn(i.to.x, i.to.y), new Jn(i.to.x, n.from.y));
            s.addGap(t);
          }
        }
        return s;
      }
      normalize() {
        this.hLines = this.hLines.filter(t => t.intersections.length > 1), this.vLines = this.vLines.filter(t => t.intersections.length > 1), this.hLines.sort((t, e) => t.from.y - e.from.y), this.vLines.sort((t, e) => t.from.x - e.from.x);
        const t = [];
        for (; this.hLines.length > 0;) {
          const e = this.hLines.shift();
          if (!e) continue;
          const i = this.getSameHorizontal(e),
            s = this.mergeHorizontalLines(i);
          t.push(s);
        }
        this.hLines = t;
        const e = [];
        for (; this.vLines.length > 0;) {
          const t = this.vLines.shift();
          if (!t) continue;
          const i = this.getSameVertical(t),
            s = this.mergeVerticalLines(i);
          e.push(s);
        }
        this.vLines = e;
      }
      verticalExists(t, e, i) {
        if (t.direction !== Zn.Vertical) throw new Error("Line is not vertical");
        if (e >= i) throw new Error("y1 must be less than y2");
        if (t.from.y <= e && t.to.y >= i) {
          for (const s of t.gaps) if (s.from.y <= e && s.to.y >= i) return !1;
          return !0;
        }
        return !1;
      }
      horizontalExists(t, e, i) {
        if (t.direction !== Zn.Horizontal) throw new Error("Line is not horizontal");
        if (e >= i) throw new Error("x1 must be less than x2");
        if (t.from.x <= e && t.to.x >= i) {
          for (const s of t.gaps) if (s.from.x <= e && s.to.x >= i) return !1;
          return !0;
        }
        return !1;
      }
      findBottomLineIndex(t, e) {
        for (let i = t; i < this.hLines.length; i++) {
          const t = this.hLines[i];
          if (t.from.x <= e && t.to.x >= e) return i;
        }
        return -1;
      }
      findVerticalLineIndexs(t, e) {
        const i = [];
        for (let s = 0; s < this.vLines.length; s++) {
          const n = this.vLines[s];
          n.from.y <= e && n.to.y >= e && t.intersection(n) && i.push(s);
        }
        return i;
      }
      getRow(t, e, i) {
        const s = [],
          n = this.hLines[t],
          r = this.findVerticalLineIndexs(n, i);
        for (let i = 1; i < r.length; i++) {
          const a = this.vLines[r[i - 1]],
            o = this.vLines[r[i]],
            l = (a.from.x + o.from.x) / 2,
            h = this.findBottomLineIndex(e, l),
            c = this.hLines[h],
            d = {
              minXY: new Jn(a.from.x, n.from.y),
              maxXY: new Jn(o.from.x, c.from.y),
              width: o.from.x - a.from.x,
              height: c.from.y - n.from.y,
              text: []
            },
            u = r[i] - r[i - 1],
            p = h - t;
          u > 1 && (d.colspan = u), p > 1 && (d.rowspan = p), s.push(d);
        }
        return s;
      }
      toData() {
        const t = this.rowPivots,
          e = this.colPivots,
          i = new Jn(e[0], t[0]),
          s = new Jn(e[e.length - 1], t[t.length - 1]),
          n = new er(i, s, t, e);
        for (let t = 1; t < this.hLines.length; t++) {
          const e = this.hLines[t - 1],
            i = this.hLines[t],
            s = (e.from.y + i.from.y) / 2,
            r = this.getRow(t - 1, t, s);
          n.rows.push(r);
        }
        return n;
      }
    }
    class sr {
      hLines = [];
      vLines = [];
      add(t) {
        t.valid && (t.direction === Zn.Horizontal ? this.hLines.push(t) : t.direction === Zn.Vertical && this.vLines.push(t));
      }
      addRectangle(t) {
        for (const e of t.getLines()) this.add(e);
      }
      getTableData() {
        const t = [],
          e = this.getTables();
        for (const i of e) {
          const e = i.toData();
          e && t.push(e);
        }
        return t;
      }
      getTables() {
        const t = [];
        for (; 0 !== this.hLines.length;) {
          const e = this.hLines.shift();
          if (!e) continue;
          if (this.tryFill(t, e)) continue;
          const i = new ir(e);
          this.fillTable(i), t.push(i);
        }
        for (; 0 !== this.vLines.length;) {
          const e = this.vLines.shift();
          if (!e) continue;
          if (this.tryFill(t, e)) continue;
          const i = new ir(e);
          this.fillTable(i), t.push(i);
        }
        const e = t.filter(t => t.isValid);
        for (const t of e) t.normalize();
        return e;
      }
      normalize() {
        this.normalizeHorizontal(), this.normalizeVertical();
      }
      normalizeHorizontal() {
        this.hLines.sort((t, e) => t.from.y - e.from.y);
        const t = [];
        let e = [];
        for (const i of this.hLines) if (0 === e.length) e.push(i);else if (Math.abs(e[0]?.from.y - i.from.y) < Qn.tolerance) e.push(i);else {
          const s = this.margeHorizontalLines(e);
          t.push(...s), e = [i];
        }
        if (e.length > 0) {
          const i = this.margeHorizontalLines(e);
          t.push(...i);
        }
        this.hLines = t;
      }
      normalizeVertical() {
        this.vLines.sort((t, e) => t.from.x - e.from.x);
        const t = [];
        let e = [];
        for (const i of this.vLines) if (0 === e.length) e.push(i);else if (Math.abs(e[0]?.from.x - i.from.x) < Qn.tolerance) e.push(i);else {
          const s = this.margeVerticalLines(e);
          t.push(...s), e = [i];
        }
        if (e.length > 0) {
          const i = this.margeVerticalLines(e);
          t.push(...i);
        }
        this.vLines = t;
      }
      fillTable(t) {
        const e = [],
          i = [];
        for (const i of this.vLines) t.add(i) || e.push(i);
        for (const e of this.hLines) t.add(e) || i.push(e);
        this.hLines = i, this.vLines = e;
      }
      tryFill(t, e) {
        for (const i of t) if (i.add(e)) return this.fillTable(i), !0;
        return !1;
      }
      margeHorizontalLines(t) {
        const e = [];
        t.sort((t, e) => t.from.x - e.from.x);
        const i = t[0]?.from.y;
        if (void 0 === i) return e;
        let s = Number.MAX_SAFE_INTEGER,
          n = Number.MIN_SAFE_INTEGER;
        for (const r of t) r.from.x - n < Qn.tolerance ? (r.from.x < s && (s = r.from.x), r.to.x > n && (n = r.to.x)) : (n > s && e.push(new tr(new Jn(s, i), new Jn(n, i))), s = r.from.x, n = r.to.x);
        const r = e[e.length - 1];
        return r ? r.from.x !== s && r.to.x !== n && e.push(new tr(new Jn(s, i), new Jn(n, i))) : e.push(new tr(new Jn(s, i), new Jn(n, i))), e;
      }
      margeVerticalLines(t) {
        const e = [];
        t.sort((t, e) => t.from.y - e.from.y);
        const i = t[0]?.from.x;
        if (void 0 === i) return e;
        let s = Number.MAX_SAFE_INTEGER,
          n = Number.MIN_SAFE_INTEGER;
        for (const r of t) r.from.y - n < Qn.tolerance ? (r.from.y < s && (s = r.from.y), r.to.y > n && (n = r.to.y)) : (n > s && e.push(new tr(new Jn(i, s), new Jn(i, n))), s = r.from.y, n = r.to.y);
        const r = e[e.length - 1];
        return r ? r.from.y !== s && r.to.y !== n && e.push(new tr(new Jn(i, s), new Jn(i, n))) : e.push(new tr(new Jn(i, s), new Jn(i, n))), e;
      }
    }
    class nr extends Qn {
      from;
      width;
      height;
      constructor(t, e, i) {
        super(), this.from = t, this.width = e, this.height = i;
      }
      get to() {
        return new Jn(this.from.x + this.width, this.from.y + this.height);
      }
      getLines() {
        const t = this.to;
        return [new tr(this.from, new Jn(t.x, this.from.y)), new tr(this.from, new Jn(this.from.x, t.y)), new tr(new Jn(t.x, this.from.y), t), new tr(new Jn(this.from.x, t.y), t)].filter(t => t.valid);
      }
      transform(t) {
        const e = Qn.applyTransform([this.from.x, this.from.y], t),
          i = Qn.applyTransform([this.from.x + this.width, this.from.y + this.height], t),
          s = Math.min(e[0], i[0]),
          n = Math.min(e[1], i[1]),
          r = Math.abs(e[0] - i[0]),
          a = Math.abs(e[1] - i[1]);
        return this.from = new Jn(s, n), this.width = r, this.height = a, this;
      }
    }
    class rr {
      pages = [];
      total = 0;
      getPageImage(t, e) {
        for (const i of this.pages) if (i.pageNumber === t) for (const t of i.images) if (t.name === e) return t;
        return null;
      }
      constructor(t) {
        this.total = t;
      }
    }
    const ar = ["xmp:createdate", "xmp:modifydate", "xmp:metadatadate", "xap:createdate", "xap:modifydate", "xap:metadatadate"];
    class or {
      total;
      info;
      metadata;
      fingerprints;
      permission;
      outline;
      pages = [];
      getDateNode() {
        const t = {},
          e = this.info?.CreationDate;
        e && (t.CreationDate = Rt.toDateObject(e));
        const i = this.info?.ModDate;
        if (i && (t.ModDate = Rt.toDateObject(i)), !this.metadata) return t;
        for (const e of ar) {
          const i = this.metadata?.get(e),
            s = this.parseISODateString(i);
          switch (e) {
            case ar[0]:
              t.XmpCreateDate = s;
              break;
            case ar[1]:
              t.XmpModifyDate = s;
              break;
            case ar[2]:
              t.XmpMetadataDate = s;
              break;
            case ar[3]:
              t.XapCreateDate = s;
              break;
            case ar[4]:
              t.XapModifyDate = s;
              break;
            case ar[5]:
              t.XapMetadataDate = s;
          }
        }
        return t;
      }
      parseISODateString(t) {
        if (!t) return;
        const e = Date.parse(t);
        return Number.isNaN(e) ? void 0 : new Date(e);
      }
      constructor(t) {
        this.total = t;
      }
    }
    function lr(t) {
      return t.lineThreshold = t?.lineThreshold ?? 4.6, t.cellThreshold = t?.cellThreshold ?? 7, t.cellSeparator = t?.cellSeparator ?? "\t", t.lineEnforce = t?.lineEnforce ?? !0, t.pageJoiner = t?.pageJoiner ?? "\n-- page_number of total_number --", t.imageThreshold = t?.imageThreshold ?? 80, t.imageDataUrl = t?.imageDataUrl ?? !0, t.imageBuffer = t?.imageBuffer ?? !0, t.scale = t?.scale ?? 1, t;
    }
    var hr, cr;
    !function (t) {
      t[t[void 0] = 0] = "undefined", t[t.hline = 1] = "hline", t[t.vline = 2] = "vline", t[t.rectangle = 3] = "rectangle";
    }(hr || (hr = {})), function (t) {
      t[t.moveTo = 0] = "moveTo", t[t.lineTo = 1] = "lineTo", t[t.curveTo = 2] = "curveTo", t[t.closePath = 3] = "closePath", t[t.rectangle = 4] = "rectangle";
    }(cr || (cr = {}));
    class dr {
      pages = [];
      total = 0;
      constructor(t) {
        this.total = t;
      }
    }
    class ur {
      pages = [];
      mergedTables = [];
      total = 0;
      constructor(t) {
        this.total = t;
      }
    }
    class pr {
      pages = [];
      text = "";
      total = 0;
      getPageText(t) {
        for (const e of this.pages) if (e.num === t) return e.text;
        return "";
      }
      constructor(t) {
        this.total = t;
      }
    }