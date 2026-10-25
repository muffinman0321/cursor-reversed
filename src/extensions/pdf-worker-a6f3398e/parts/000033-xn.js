class xn {
    hLines = [];
    vLines = [];
    add(t) {
      t.valid && (t.direction === bn.Horizontal ? this.hLines.push(t) : t.direction === bn.Vertical && this.vLines.push(t));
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
        const i = new wn(e);
        this.fillTable(i), t.push(i);
      }
      for (; 0 !== this.vLines.length;) {
        const e = this.vLines.shift();
        if (!e) continue;
        if (this.tryFill(t, e)) continue;
        const i = new wn(e);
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
      for (const i of this.hLines) if (0 === e.length) e.push(i);else if (Math.abs(e[0]?.from.y - i.from.y) < mn.tolerance) e.push(i);else {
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
      for (const i of this.vLines) if (0 === e.length) e.push(i);else if (Math.abs(e[0]?.from.x - i.from.x) < mn.tolerance) e.push(i);else {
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
      for (const r of t) r.from.x - n < mn.tolerance ? (r.from.x < s && (s = r.from.x), r.to.x > n && (n = r.to.x)) : (n > s && e.push(new vn(new fn(s, i), new fn(n, i))), s = r.from.x, n = r.to.x);
      const r = e[e.length - 1];
      return r ? r.from.x !== s && r.to.x !== n && e.push(new vn(new fn(s, i), new fn(n, i))) : e.push(new vn(new fn(s, i), new fn(n, i))), e;
    }
    margeVerticalLines(t) {
      const e = [];
      t.sort((t, e) => t.from.y - e.from.y);
      const i = t[0]?.from.x;
      if (void 0 === i) return e;
      let s = Number.MAX_SAFE_INTEGER,
        n = Number.MIN_SAFE_INTEGER;
      for (const r of t) r.from.y - n < mn.tolerance ? (r.from.y < s && (s = r.from.y), r.to.y > n && (n = r.to.y)) : (n > s && e.push(new vn(new fn(i, s), new fn(i, n))), s = r.from.y, n = r.to.y);
      const r = e[e.length - 1];
      return r ? r.from.y !== s && r.to.y !== n && e.push(new vn(new fn(i, s), new fn(i, n))) : e.push(new vn(new fn(i, s), new fn(i, n))), e;
    }
  }
  class An extends mn {
    from;
    width;
    height;
    constructor(t, e, i) {
      super(), this.from = t, this.width = e, this.height = i;
    }
    get to() {
      return new fn(this.from.x + this.width, this.from.y + this.height);
    }
    getLines() {
      const t = this.to;
      return [new vn(this.from, new fn(t.x, this.from.y)), new vn(this.from, new fn(this.from.x, t.y)), new vn(new fn(t.x, this.from.y), t), new vn(new fn(this.from.x, t.y), t)].filter(t => t.valid);
    }
    transform(t) {
      const e = mn.applyTransform([this.from.x, this.from.y], t),
        i = mn.applyTransform([this.from.x + this.width, this.from.y + this.height], t),
        s = Math.min(e[0], i[0]),
        n = Math.min(e[1], i[1]),
        r = Math.abs(e[0] - i[0]),
        a = Math.abs(e[1] - i[1]);
      return this.from = new fn(s, n), this.width = r, this.height = a, this;
    }
  }
  class _n {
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
  const Sn = ["xmp:createdate", "xmp:modifydate", "xmp:metadatadate", "xap:createdate", "xap:modifydate", "xap:metadatadate"];
  class En {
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
      e && (t.CreationDate = ht.toDateObject(e));
      const i = this.info?.ModDate;
      if (i && (t.ModDate = ht.toDateObject(i)), !this.metadata) return t;
      for (const e of Sn) {
        const i = this.metadata?.get(e),
          s = this.parseISODateString(i);
        switch (e) {
          case Sn[0]:
            t.XmpCreateDate = s;
            break;
          case Sn[1]:
            t.XmpModifyDate = s;
            break;
          case Sn[2]:
            t.XmpMetadataDate = s;
            break;
          case Sn[3]:
            t.XapCreateDate = s;
            break;
          case Sn[4]:
            t.XapModifyDate = s;
            break;
          case Sn[5]:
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
  function Cn(t) {
    return t.lineThreshold = t?.lineThreshold ?? 4.6, t.cellThreshold = t?.cellThreshold ?? 7, t.cellSeparator = t?.cellSeparator ?? "\t", t.lineEnforce = t?.lineEnforce ?? !0, t.pageJoiner = t?.pageJoiner ?? "\n-- page_number of total_number --", t.imageThreshold = t?.imageThreshold ?? 80, t.imageDataUrl = t?.imageDataUrl ?? !0, t.imageBuffer = t?.imageBuffer ?? !0, t.scale = t?.scale ?? 1, t;
  }
  var Tn, Mn, kn;
  !function (t) {
    t[t[void 0] = 0] = "undefined", t[t.hline = 1] = "hline", t[t.vline = 2] = "vline", t[t.rectangle = 3] = "rectangle";
  }(Tn || (Tn = {})), (kn = Mn || (Mn = {}))[kn.moveTo = 0] = "moveTo", kn[kn.lineTo = 1] = "lineTo", kn[kn.curveTo = 2] = "curveTo", kn[kn.closePath = 3] = "closePath", kn[kn.rectangle = 4] = "rectangle";
  class Dn {
    pages = [];
    total = 0;
    constructor(t) {
      this.total = t;
    }
  }
  class Pn {
    pages = [];
    mergedTables = [];
    total = 0;
    constructor(t) {
      this.total = t;
    }
  }
  class In {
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
  class Rn {
    options;
    doc;
    progress = {
      loaded: -1,
      total: 0
    };
    constructor(t) {
      void 0 === t.verbosity && (t.verbosity = f.ERRORS), "undefined" != typeof Buffer && t.data instanceof Buffer && (t.data = new Uint8Array(t.data)), this.options = t;
    }
    async destroy() {
      this.doc && (await this.doc.destroy(), this.doc = void 0);
    }
    static get isNodeJS() {
      return !("object" != typeof process || "[object process]" != `${process}` || process.versions.nw || process.versions.electron && void 0 !== process.type && "browser" !== process.type);
    }
    static setWorker(t) {
      return void 0 === globalThis.pdfjs && (globalThis.pdfjs = i), null === i?.GlobalWorkerOptions ? "" : void 0 !== t ? (pi.workerSrc = t, pi.workerSrc) : pi.workerSrc;
    }
    async getInfo(t = {}) {
      const e = await this.load(),
        i = new En(e.numPages),
        {
          info: s,
          metadata: n
        } = await e.getMetadata();
      i.info = s, i.metadata = n, i.fingerprints = e.fingerprints, i.outline = await e.getOutline(), i.permission = await e.getPermissions();
      const r = await e.getPageLabels();
      if (t.parsePageInfo) for (let s = 1; s <= i.total; s++) if (this.shouldParse(s, i.total, t)) {
        const t = await e.getPage(s),
          n = await this.getPageLinks(t);
        n.pageLabel = r?.[t.pageNumber], i.pages.push(n), t.cleanup();
      }
      return i;
    }
    async getPageLinks(t) {
      const e = t.getViewport({
          scale: 1
        }),
        i = {
          pageNumber: t.pageNumber,
          links: [],
          width: e.width,
          height: e.height
        },
        s = (await t.getAnnotations({
          intent: "display"
        })) || [];
      for (const t of s) {
        if ("Link" !== t.subtype) continue;
        const e = t.url ?? t.unsafeUrl;
        if (!e) continue;
        const s = t.overlaidText || "";
        i.links.push({
          url: e,
          text: s
        });
      }
      return i;
    }
    async getText(t = {}) {
      const e = await this.load(),
        i = new In(e.numPages);
      for (let s = 1; s <= i.total; s++) if (this.shouldParse(s, i.total, t)) {
        const n = await e.getPage(s),
          r = await this.getPageText(n, t, i.total);
        i.pages.push({
          text: r,
          num: s
        }), n.cleanup();
      }
      for (const e of i.pages) if (t.pageJoiner) {
        let s = t.pageJoiner.replace("page_number", `${e.num}`);
        s = s.replace("total_number", `${i.total}`), i.text += `${e.text}\n${s}\n\n`;
      } else i.text += `${e.text}\n\n`;
      return i;
    }
    async load() {
      try {
        if (void 0 === this.doc) {
          const t = $i(this.options);
          t.onProgress = t => {
            this.progress = t;
          }, this.doc = await t.promise;
        }
        return this.doc;
      } catch (t) {
        throw function (t) {
          if (t instanceof Error) switch (t.name) {
            case "InvalidPDFException":
              return new hn(t.message, t);
            case "PasswordException":
              return new cn(t.message, t);
            case "FormatError":
              return new dn(t.message, t);
            case "UnknownErrorException":
              return new un(t.message, t.details, t);
            case "ResponseException":
              return new pn(t.message, t.status, t.missing, t);
            case "AbortException":
              return new gn(t.message, t);
            default:
              return t;
          }
          return new Error(String(t));
        }(t);
      }
    }
    shouldParse(t, e, i) {
      return i.partial = i?.partial ?? [], i.first = i?.first ?? 0, i.last = i?.last ?? 0, i.partial.length > 0 ? !!i.partial.includes(t) : i.first > 0 && i.last > 0 ? t >= i.first && t <= i.last : i.first > 0 ? t <= i.first : !(i.last > 0) || t > e - i.last;
    }
    async getPageText(t, e, i) {
      const s = t.getViewport({
          scale: 1
        }),
        n = Cn(e),
        r = await t.getTextContent({
          includeMarkedContent: !!n.includeMarkedContent,
          disableNormalization: !!n.disableNormalization
        });
      let a = new Map();
      n.parseHyperlinks && (a = await this.getHyperlinks(t, s));
      const o = [];
      let l,
        h,
        c = 0;
      for (const t of r.items) {
        if (!("str" in t)) continue;
        const e = t.transform ?? t.transform,
          [i, r] = s.convertToViewportPoint(e[4], e[5]);
        if (n.parseHyperlinks) {
          const e = (a.get(t.str) || []).find(t => i >= t.rect.left && i <= t.rect.right && r >= t.rect.top && r <= t.rect.bottom);
          e && (t.str = `[${t.str}](${e.url})`);
        }
        if (n.lineEnforce && void 0 !== h && Math.abs(h - r) > n.lineThreshold) {
          const e = o.length ? o[o.length - 1] : void 0,
            i = t.str.startsWith("\n") || "" === t.str.trim() && t.hasEOL;
          !1 !== e?.endsWith("\n") || i || Math.abs(h - r) - 1 > c && (o.push("\n"), c = 0);
        }
        n.cellSeparator && void 0 !== h && Math.abs(h - r) < n.lineThreshold && void 0 !== l && Math.abs(l - i) > n.cellThreshold && (t.str = `${n.cellSeparator}${t.str}`), o.push(t.str), l = i + t.width, h = r, c = Math.max(c, t.height), t.hasEOL && o.push("\n"), (t.hasEOL || t.str.endsWith("\n")) && (c = 0);
      }
      return n.itemJoiner ? o.join(n.itemJoiner) : o.join("");
    }
    async getHyperlinks(t, e) {
      const i = new Map(),
        s = (await t.getAnnotations({
          intent: "display"
        })) || [];
      for (const t of s) {
        if ("Link" !== t.subtype) continue;
        const s = t.url ?? t.unsafeUrl;
        if (!s) continue;
        const n = t.overlaidText;
        if (!n) continue;
        const r = e.convertToViewportRectangle(t.rect),
          a = {
            rect: {
              left: Math.min(r[0], r[2]) - .5,
              top: Math.min(r[1], r[3]) - .5,
              right: Math.max(r[0], r[2]) + .5,
              bottom: Math.max(r[1], r[3]) + .5
            },
            url: s,
            text: n,
            used: !1
          },
          o = i.get(n);
        o ? o.push(a) : i.set(n, [a]);
      }
      return i;
    }
    async getImage(t = {}) {
      const e = await this.load(),
        i = new _n(e.numPages);
      Cn(t);
      for (let s = 1; s <= i.total; s++) if (this.shouldParse(s, i.total, t)) {
        const n = await e.getPage(s),
          r = await n.getOperatorList(),
          a = {
            pageNumber: s,
            images: []
          };
        i.pages.push(a);
        for (let i = 0; i < r.fnArray.length; i++) if (r.fnArray[i] === b.paintInlineImageXObject || r.fnArray[i] === b.paintImageXObject) {
          const s = r.argsArray[i][0],
            o = n.commonObjs.has(s) ? this.resolveEmbeddedImage(n.commonObjs, s) : this.resolveEmbeddedImage(n.objs, s),
            {
              width: l,
              height: h,
              kind: c,
              data: d
            } = await o;
          if (t.imageThreshold && (t.imageThreshold >= l || t.imageThreshold >= h)) continue;
          const u = e.canvasFactory.create(l, h),
            p = u.context;
          let m = null;
          c === g.RGBA_32BPP ? (m = p.createImageData(l, h), m.data.set(d)) : (m = p.createImageData(l, h), this.convertToRGBA({
            src: d,
            dest: new Uint32Array(m.data.buffer),
            width: l,
            height: h,
            kind: c
          })), p.putImageData(m, 0, 0);
          let f = new Uint8Array(),
            b = "";
          if ("function" == typeof u.canvas.toBuffer) {
            let e;
            t.imageBuffer && (e = u.canvas.toBuffer("image/png"), f = new Uint8Array(e)), t.imageDataUrl && (e || (e = u.canvas.toBuffer("image/png"), f = new Uint8Array(e)), b = `data:image/png;base64,${e.toString("base64")}`);
          } else {
            if (t.imageBuffer) {
              const t = u.context.getImageData(0, 0, u.canvas.width, u.canvas.height);
              f = new Uint8Array(t.data);
            }
            t.imageDataUrl && (b = u.canvas.toDataURL("image/png"));
          }
          a.images.push({
            data: f,
            dataUrl: b,
            name: s,
            height: h,
            width: l,
            kind: c
          });
        }
      }
      return i;
    }
    convertToRGBA({
      src: t,
      dest: e,
      width: i,
      height: s,
      kind: n
    }) {
      if (n === g.RGB_24BPP) for (let i = 0, s = 0; i < t.length; i += 3, s++) {
        const n = t[i],
          r = t[i + 1],
          a = t[i + 2];
        e[s] = 255 << 24 | a << 16 | r << 8 | n;
      } else if (n === g.GRAYSCALE_1BPP) {
        let n = 0;
        for (let r = 0; r < t.length; r++) {
          const a = t[r];
          for (let t = 7; t >= 0 && !(n >= i * s); t--) {
            const i = 1 == (a >> t & 1) ? 255 : 0;
            e[n++] = 255 << 24 | i << 16 | i << 8 | i;
          }
        }
      } else {
        if (null != n) throw new Error(`convertToRGBA: Unsupported image kind: ${n}. Available kinds: GRAYSCALE_1BPP=${g.GRAYSCALE_1BPP}, RGB_24BPP=${g.RGB_24BPP}, RGBA_32BPP=${g.RGBA_32BPP}`);
        {
          const r = t.length / (i * s);
          if (Math.abs(r - 3) < .1) for (let i = 0, s = 0; i < t.length; i += 3, s++) {
            const n = t[i],
              r = t[i + 1],
              a = t[i + 2];
            e[s] = 255 << 24 | a << 16 | r << 8 | n;
          } else if (Math.abs(r - 4) < .1) for (let i = 0, s = 0; i < t.length; i += 4, s++) {
            const n = t[i],
              r = t[i + 1],
              a = t[i + 2],
              o = t[i + 3];
            e[s] = o << 24 | a << 16 | r << 8 | n;
          } else {
            if (!(Math.abs(r - 1) < .1)) throw new Error(`convertToRGBA: Cannot infer image format. kind: ${n}, bytesPerPixel: ${r}, width: ${i}, height: ${s}, dataLength: ${t.length}`);
            for (let i = 0; i < t.length; i++) {
              const s = t[i];
              e[i] = 255 << 24 | s << 16 | s << 8 | s;
            }
          }
        }
      }
    }
    resolveEmbeddedImage(t, e) {
      return new Promise((i, s) => {
        t.get(e, t => {
          if (t) {
            let n;
            if (t.data instanceof Uint8Array) n = t.data;else if (t.data instanceof Uint8ClampedArray) n = new Uint8Array(t.data);else if (t.data?.buffer) n = new Uint8Array(t.data.buffer);else if (t.bitmap) {
              const e = this.doc.canvasFactory.create(t.bitmap.width, t.bitmap.height);
              e.context.drawImage(t.bitmap, 0, 0);
              const i = e.context.getImageData(0, 0, t.bitmap.width, t.bitmap.height);
              n = new Uint8Array(i.data.buffer);
            } else ArrayBuffer.isView(t.data) && (n = new Uint8Array(t.data.buffer, t.data.byteOffset, t.data.byteLength));
            if (!n) return void s(new Error(`Image object ${e}: data field is empty or invalid. Available fields: ${Object.keys(t).join(", ")}`));
            if (0 === n.length) return void s(new Error(`Image object ${e}: data buffer is empty (length: 0)`));
            i({
              width: t.width,
              height: t.height,
              kind: t.kind,
              data: n
            });
          } else s(new Error(`Image object ${e} not found`));
        });
      });
    }
    async getScreenshot(t = {}) {
      const e = Cn(t),
        i = await this.load(),
        s = new Dn(i.numPages);
      if (void 0 === this.doc) throw new Error("PDF document not loaded");
      for (let t = 1; t <= s.total; t++) if (this.shouldParse(t, s.total, e)) {
        const i = await this.doc.getPage(t);
        let n = i.getViewport({
          scale: e.scale
        });
        if (e.desiredWidth) {
          n = i.getViewport({
            scale: 1
          });
          const t = e.desiredWidth / n.width;
          n = i.getViewport({
            scale: t
          });
        }
        const r = this.doc.canvasFactory.create(n.width, n.height),
          a = {
            canvasContext: r.context,
            viewport: n,
            canvas: r.canvas
          },
          o = i.render(a);
        await o.promise;
        let l = new Uint8Array(),
          h = "";
        if ("function" == typeof r.canvas.toBuffer) {
          let t;
          e.imageBuffer && (t = r.canvas.toBuffer("image/png"), l = new Uint8Array(t)), e.imageDataUrl && (t || (t = r.canvas.toBuffer("image/png"), l = new Uint8Array(t)), h = `data:image/png;base64,${t.toString("base64")}`);
        } else {
          if (e.imageBuffer) {
            const t = r.context.getImageData(0, 0, r.canvas.width, r.canvas.height);
            l = new Uint8Array(t.data);
          }
          e.imageDataUrl && (h = r.canvas.toDataURL("image/png"));
        }
        s.pages.push({
          data: l,
          dataUrl: h,
          pageNumber: t,
          width: n.width,
          height: n.height,
          scale: n.scale
        }), i.cleanup();
      }
      return s;
    }
    async getTable(t = {}) {
      const e = await this.load(),
        i = new Pn(e.numPages);
      if (void 0 === this.doc) throw new Error("PDF document not loaded");
      for (let e = 1; e <= i.total; e++) if (this.shouldParse(e, i.total, t)) {
        const t = await this.doc.getPage(e),
          s = await this.getPageTables(t);
        s.normalize();
        const n = s.getTableData();
        await this.fillPageTables(t, n);
        const r = {
          num: e,
          tables: []
        };
        for (const t of n) r.tables.push(t.toArray());
        i.pages.push(r), t.cleanup();
      }
      return i;
    }
    getPathGeometry(t) {
      const e = t[2] - t[0],
        i = t[3] - t[1];
      return t[0] === 1 / 0 ? Tn.undefined : e > 5 && i > 5 ? Tn.rectangle : e > 5 && 0 === i ? Tn.hline : 0 === e && i > 5 ? Tn.vline : Tn.undefined;
    }
    async getPageTables(t) {
      const e = new xn(),
        i = t.getViewport({
          scale: 1
        });
      let s = [1, 0, 0, 1, 0, 0];
      const n = [],
        r = await t.getOperatorList();
      for (let t = 0; t < r.fnArray.length; t++) {
        const a = r.fnArray[t],
          o = r.argsArray[t],
          l = o?.[0] ?? 0,
          h = o?.[2] ?? [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        if (a === b.constructPath) {
          if (b.fill, l !== b.stroke) continue;
          const t = this.getPathGeometry(h);
          if (t === Tn.rectangle) {
            const t = new An(new fn(h[0], h[1]), h[2] - h[0], h[3] - h[1]);
            t.transform(s), t.transform(i.transform), e.addRectangle(t);
          } else if (t === Tn.hline || t === Tn.vline) {
            const t = new fn(h[0], h[1]),
              n = new fn(h[2], h[3]),
              r = new vn(t, n);
            r.transform(s), r.transform(i.transform), e.add(r);
          }
        } else if (a === b.setLineWidth) ;else if (a === b.save) n.push(s);else if (a === b.restore) {
          const t = n.pop();
          t && (s = t);
        } else a === b.transform && (s = z.transform(s, o));
      }
      return e;
    }
    async fillPageTables(t, e) {
      const i = t.getViewport({
          scale: 1
        }),
        s = await t.getTextContent({
          includeMarkedContent: !1,
          disableNormalization: !1
        });
      for (const t of s.items) {
        if (!("str" in t)) continue;
        const s = z.transform(z.transform(i.transform, t.transform), [1, 0, 0, -1, 0, 0]);
        for (const i of e) {
          const e = i.findCell(s[4], s[5]);
          if (e) {
            e.text.push(t.str), t.hasEOL && e.text.push("\n");
            break;
          }
        }
      }
    }
  }
  async function Ln(t) {
    const e = Buffer.isBuffer(t.bytes) ? t.bytes : Buffer.from(t.bytes),
      i = new Rn({
        data: e
      });
    try {
      const t = await i.getText();
      return {
        text: "string" == typeof t.text ? t.text : ""
      };
    } finally {
      await i.destroy();
    }
  }
  module.exports = e;