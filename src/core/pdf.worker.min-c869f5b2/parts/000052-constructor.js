constructor({
    xref: e,
    handler: t,
    pageIndex: a,
    idFactory: r,
    fontCache: i,
    builtInCMapCache: n,
    standardFontDataCache: s,
    globalColorSpaceCache: o,
    globalImageCache: c,
    systemFontCache: l,
    options: h = null
  }) {
    this.xref = e;
    this.handler = t;
    this.pageIndex = a;
    this.idFactory = r;
    this.fontCache = i;
    this.builtInCMapCache = n;
    this.standardFontDataCache = s;
    this.globalColorSpaceCache = o;
    this.globalImageCache = c;
    this.systemFontCache = l;
    this.options = h || pn;
    this.type3FontRefs = null;
    this._regionalImageCache = new RegionalImageCache();
    this._fetchBuiltInCMapBound = this.fetchBuiltInCMap.bind(this);
  }
  get _pdfFunctionFactory() {
    return shadow(this, "_pdfFunctionFactory", new PDFFunctionFactory({
      xref: this.xref,
      isEvalSupported: this.options.isEvalSupported
    }));
  }
  get parsingType3Font() {
    return !!this.type3FontRefs;
  }
  clone(e = null) {
    const t = Object.create(this);
    t.options = Object.assign(Object.create(null), this.options, e);
    return t;
  }
  hasBlendModes(e, t) {
    if (!(e instanceof Dict)) return !1;
    if (e.objId && t.has(e.objId)) return !1;
    const a = new RefSet(t);
    e.objId && a.put(e.objId);
    const r = [e],
      i = this.xref;
    for (; r.length;) {
      const e = r.shift(),
        t = e.get("ExtGState");
      if (t instanceof Dict) for (let e of t.getRawValues()) {
        if (e instanceof Ref) {
          if (a.has(e)) continue;
          try {
            e = i.fetch(e);
          } catch (t) {
            a.put(e);
            info(`hasBlendModes - ignoring ExtGState: "${t}".`);
            continue;
          }
        }
        if (!(e instanceof Dict)) continue;
        e.objId && a.put(e.objId);
        const t = e.get("BM");
        if (t instanceof Name) {
          if ("Normal" !== t.name) return !0;
        } else if (void 0 !== t && Array.isArray(t)) for (const e of t) if (e instanceof Name && "Normal" !== e.name) return !0;
      }
      const n = e.get("XObject");
      if (n instanceof Dict) for (let e of n.getRawValues()) {
        if (e instanceof Ref) {
          if (a.has(e)) continue;
          try {
            e = i.fetch(e);
          } catch (t) {
            a.put(e);
            info(`hasBlendModes - ignoring XObject: "${t}".`);
            continue;
          }
        }
        if (!(e instanceof BaseStream)) continue;
        e.dict.objId && a.put(e.dict.objId);
        const t = e.dict.get("Resources");
        if (t instanceof Dict && (!t.objId || !a.has(t.objId))) {
          r.push(t);
          t.objId && a.put(t.objId);
        }
      }
    }
    for (const e of a) t.put(e);
    return !1;
  }
  async fetchBuiltInCMap(e) {
    const t = this.builtInCMapCache.get(e);
    if (t) return t;
    let a;
    a = this.options.useWorkerFetch ? {
      cMapData: await fetchBinaryData(`${this.options.cMapUrl}${e}.bcmap`),
      isCompressed: !0
    } : await this.handler.sendWithPromise("FetchBinaryData", {
      type: "cMapReaderFactory",
      name: e
    });
    this.builtInCMapCache.set(e, a);
    return a;
  }
  async fetchStandardFontData(e) {
    const t = this.standardFontDataCache.get(e);
    if (t) return new Stream(t);
    if (this.options.useSystemFonts && "Symbol" !== e && "ZapfDingbats" !== e) return null;
    const a = Nr()[e];
    let r;
    try {
      r = this.options.useWorkerFetch ? await fetchBinaryData(`${this.options.standardFontDataUrl}${a}`) : await this.handler.sendWithPromise("FetchBinaryData", {
        type: "standardFontDataFactory",
        filename: a
      });
    } catch (e) {
      warn(e);
      return null;
    }
    this.standardFontDataCache.set(e, r);
    return new Stream(r);
  }
  async buildFormXObject(e, t, a, r, i, n, s, o) {
    const {
        dict: c
      } = t,
      l = lookupMatrix(c.getArray("Matrix"), null),
      h = lookupNormalRect(c.getArray("BBox"), null);
    let u, d;
    c.has("OC") && (u = await this.parseMarkedContentProps(c.get("OC"), e));
    void 0 !== u && r.addOp(St, ["OC", u]);
    const f = c.get("Group");
    if (f) {
      d = {
        matrix: l,
        bbox: h,
        smask: a,
        isolated: !1,
        knockout: !1
      };
      let t = null;
      if (isName(f.get("S"), "Transparency")) {
        d.isolated = f.get("I") || !1;
        d.knockout = f.get("K") || !1;
        if (f.has("CS")) {
          const a = this._getColorSpace(f.getRaw("CS"), e, s);
          t = a instanceof ColorSpace ? a : await this._handleColorSpace(a);
        }
      }
      if (a?.backdrop) {
        t ||= ColorSpaceUtils.rgb;
        a.backdrop = t.getRgbHex(a.backdrop, 0);
      }
      r.addOp(It, [d]);
    }
    const g = [l && new Float32Array(l), !f && h && new Float32Array(h) || null];
    r.addOp(vt, g);
    const p = c.get("Resources");
    await this.getOperatorList({
      stream: t,
      task: i,
      resources: p instanceof Dict ? p : e,
      operatorList: r,
      initialState: n,
      prevRefs: o
    });
    r.addOp(Ft, []);
    f && r.addOp(Tt, [d]);
    void 0 !== u && r.addOp(At, []);
  }
  _sendImgData(e, t, a = !1) {
    const r = t ? [t.bitmap || t.data.buffer] : null;
    return this.parsingType3Font || a ? this.handler.send("commonobj", [e, "Image", t], r) : this.handler.send("obj", [e, this.pageIndex, "Image", t], r);
  }
  async buildPaintImageXObject({
    resources: e,
    image: t,
    isInline: a = !1,
    operatorList: r,
    cacheKey: i,
    localImageCache: n,
    localColorSpaceCache: s
  }) {
    const {
        maxImageSize: o,
        ignoreErrors: c,
        isOffscreenCanvasSupported: l
      } = this.options,
      {
        dict: h
      } = t,
      u = h.objId,
      d = h.get("W", "Width"),
      f = h.get("H", "Height");
    if (!d || "number" != typeof d || !f || "number" != typeof f) {
      warn("Image dimensions are missing, or not numbers.");
      return;
    }
    if (-1 !== o && d * f > o) {
      const e = "Image exceeded maximum allowed size and was removed.";
      if (!c) throw new Error(e);
      warn(e);
      return;
    }
    let g;
    h.has("OC") && (g = await this.parseMarkedContentProps(h.get("OC"), e));
    let p, m, b;
    if (h.get("IM", "ImageMask") || !1) {
      p = await PDFImage.createMask({
        image: t,
        isOffscreenCanvasSupported: l && !this.parsingType3Font
      });
      if (p.isSingleOpaquePixel) {
        m = _t;
        b = [];
        r.addImageOps(m, b, g);
        if (i) {
          const e = {
            fn: m,
            args: b,
            optionalContent: g
          };
          n.set(i, u, e);
          u && this._regionalImageCache.set(null, u, e);
        }
        return;
      }
      if (this.parsingType3Font) {
        b = function compileType3Glyph({
          data: e,
          width: t,
          height: a
        }) {
          if (t > 1e3 || a > 1e3) return null;
          const r = new Uint8Array([0, 2, 4, 0, 1, 0, 5, 4, 8, 10, 0, 8, 0, 2, 1, 0]),
            i = t + 1,
            n = new Uint8Array(i * (a + 1));
          let s, o, c;
          const l = t + 7 & -8,
            h = new Uint8Array(l * a);
          let u = 0;
          for (const t of e) {
            let e = 128;
            for (; e > 0;) {
              h[u++] = t & e ? 0 : 255;
              e >>= 1;
            }
          }
          let d = 0;
          u = 0;
          if (0 !== h[u]) {
            n[0] = 1;
            ++d;
          }
          for (o = 1; o < t; o++) {
            if (h[u] !== h[u + 1]) {
              n[o] = h[u] ? 2 : 1;
              ++d;
            }
            u++;
          }
          if (0 !== h[u]) {
            n[o] = 2;
            ++d;
          }
          for (s = 1; s < a; s++) {
            u = s * l;
            c = s * i;
            if (h[u - l] !== h[u]) {
              n[c] = h[u] ? 1 : 8;
              ++d;
            }
            let e = (h[u] ? 4 : 0) + (h[u - l] ? 8 : 0);
            for (o = 1; o < t; o++) {
              e = (e >> 2) + (h[u + 1] ? 4 : 0) + (h[u - l + 1] ? 8 : 0);
              if (r[e]) {
                n[c + o] = r[e];
                ++d;
              }
              u++;
            }
            if (h[u - l] !== h[u]) {
              n[c + o] = h[u] ? 2 : 4;
              ++d;
            }
            if (d > 1e3) return null;
          }
          u = l * (a - 1);
          c = s * i;
          if (0 !== h[u]) {
            n[c] = 8;
            ++d;
          }
          for (o = 1; o < t; o++) {
            if (h[u] !== h[u + 1]) {
              n[c + o] = h[u] ? 4 : 8;
              ++d;
            }
            u++;
          }
          if (0 !== h[u]) {
            n[c + o] = 4;
            ++d;
          }
          if (d > 1e3) return null;
          const f = new Int32Array([0, i, -1, 0, -i, 0, 0, 0, 1]),
            g = [],
            {
              a: p,
              b: m,
              c: b,
              d: y,
              e: w,
              f: x
            } = new DOMMatrix().scaleSelf(1 / t, -1 / a).translateSelf(0, -a);
          for (s = 0; d && s <= a; s++) {
            let e = s * i;
            const a = e + t;
            for (; e < a && !n[e];) e++;
            if (e === a) continue;
            let r = e % i,
              o = s;
            g.push(Ht, p * r + b * o + w, m * r + y * o + x);
            const c = e;
            let l = n[e];
            do {
              const t = f[l];
              do {
                e += t;
              } while (!n[e]);
              const a = n[e];
              if (5 !== a && 10 !== a) {
                l = a;
                n[e] = 0;
              } else {
                l = a & 51 * l >> 4;
                n[e] &= l >> 2 | l << 2;
              }
              r = e % i;
              o = e / i | 0;
              g.push(Wt, p * r + b * o + w, m * r + y * o + x);
              n[e] || --d;
            } while (c !== e);
            --s;
          }
          return [qt, [new Float32Array(g)], new Float32Array([0, 0, t, a])];
        }(p);
        if (b) {
          r.addImageOps(jt, b, g);
          return;
        }
        warn("Cannot compile Type3 glyph.");
        r.addImageOps(Dt, [p], g);
        return;
      }
      const e = `mask_${this.idFactory.createObjId()}`;
      r.addDependency(e);
      p.dataLen = p.bitmap ? p.width * p.height * 4 : p.data.length;
      this._sendImgData(e, p);
      m = Dt;
      b = [{
        data: e,
        width: p.width,
        height: p.height,
        interpolate: p.interpolate,
        count: 1
      }];
      r.addImageOps(m, b, g);
      if (i) {
        const t = {
          objId: e,
          fn: m,
          args: b,
          optionalContent: g
        };
        n.set(i, u, t);
        u && this._regionalImageCache.set(null, u, t);
      }
      return;
    }
    const y = h.has("SMask") || h.has("Mask");
    if (a && d + f < 200 && !y) {
      try {
        const i = new PDFImage({
          xref: this.xref,
          res: e,
          image: t,
          isInline: a,
          pdfFunctionFactory: this._pdfFunctionFactory,
          globalColorSpaceCache: this.globalColorSpaceCache,
          localColorSpaceCache: s
        });
        p = await i.createImageData(!0, !1);
        r.addImageOps(Nt, [p], g);
      } catch (e) {
        const t = `Unable to decode inline image: "${e}".`;
        if (!c) throw new Error(t);
        warn(t);
      }
      return;
    }
    let w = `img_${this.idFactory.createObjId()}`,
      x = !1,
      S = null;
    if (this.parsingType3Font) w = `${this.idFactory.getDocId()}_type3_${w}`;else if (i && u) {
      x = this.globalImageCache.shouldCache(u, this.pageIndex);
      if (x) {
        assert(!a, "Cannot cache an inline image globally.");
        w = `${this.idFactory.getDocId()}_${w}`;
      }
    }
    r.addDependency(w);
    m = Rt;
    b = [w, d, f];
    r.addImageOps(m, b, g, y);
    if (x) {
      S = {
        objId: w,
        fn: m,
        args: b,
        optionalContent: g,
        hasMask: y,
        byteSize: 0
      };
      if (this.globalImageCache.hasDecodeFailed(u)) {
        this.globalImageCache.setData(u, S);
        this._sendImgData(w, null, x);
        return;
      }
      if (d * f > 25e4 || y) {
        const e = await this.handler.sendWithPromise("commonobj", [w, "CopyLocalImage", {
          imageRef: u
        }]);
        if (e) {
          this.globalImageCache.setData(u, S);
          this.globalImageCache.addByteSize(u, e);
          return;
        }
      }
    }
    PDFImage.buildImage({
      xref: this.xref,
      res: e,
      image: t,
      isInline: a,
      pdfFunctionFactory: this._pdfFunctionFactory,
      globalColorSpaceCache: this.globalColorSpaceCache,
      localColorSpaceCache: s
    }).then(async e => {
      p = await e.createImageData(!1, l);
      p.dataLen = p.bitmap ? p.width * p.height * 4 : p.data.length;
      p.ref = u;
      x && this.globalImageCache.addByteSize(u, p.dataLen);
      return this._sendImgData(w, p, x);
    }).catch(e => {
      warn(`Unable to decode image "${w}": "${e}".`);
      u && this.globalImageCache.addDecodeFailed(u);
      return this._sendImgData(w, null, x);
    });
    if (i) {
      const e = {
        objId: w,
        fn: m,
        args: b,
        optionalContent: g,
        hasMask: y
      };
      n.set(i, u, e);
      if (u) {
        this._regionalImageCache.set(null, u, e);
        if (x) {
          assert(S, "The global cache-data must be available.");
          this.globalImageCache.setData(u, S);
        }
      }
    }
  }
  handleSMask(e, t, a, r, i, n, s) {
    const o = e.get("G"),
      c = {
        subtype: e.get("S").name,
        backdrop: e.get("BC")
      },
      l = e.get("TR");
    if (isPDFFunction(l)) {
      const e = this._pdfFunctionFactory.create(l),
        t = new Uint8Array(256),
        a = new Float32Array(1);
      for (let r = 0; r < 256; r++) {
        a[0] = r / 255;
        e(a, 0, a, 0);
        t[r] = 255 * a[0] | 0;
      }
      c.transferMap = t;
    }
    return this.buildFormXObject(t, o, c, a, r, i.state.clone({
      newPath: !0
    }), n, s);
  }
  handleTransferFunction(e) {
    let t;
    if (Array.isArray(e)) t = e;else {
      if (!isPDFFunction(e)) return null;
      t = [e];
    }
    const a = [];
    let r = 0,
      i = 0;
    for (const e of t) {
      const t = this.xref.fetchIfRef(e);
      r++;
      if (isName(t, "Identity")) {
        a.push(null);
        continue;
      }
      if (!isPDFFunction(t)) return null;
      const n = this._pdfFunctionFactory.create(t),
        s = new Uint8Array(256),
        o = new Float32Array(1);
      for (let e = 0; e < 256; e++) {
        o[0] = e / 255;
        n(o, 0, o, 0);
        s[e] = 255 * o[0] | 0;
      }
      a.push(s);
      i++;
    }
    return 1 !== r && 4 !== r || 0 === i ? null : a;
  }
  handleTilingType(e, t, a, r, i, n, s, o) {
    const c = new OperatorList(),
      l = Dict.merge({
        xref: this.xref,
        dictArray: [i.get("Resources"), a]
      });
    return this.getOperatorList({
      stream: r,
      task: s,
      resources: l,
      operatorList: c
    }).then(function () {
      const a = c.getIR(),
        r = getTilingPatternIR(a, i, t);
      n.addDependencies(c.dependencies);
      n.addOp(e, r);
      i.objId && o.set(null, i.objId, {
        operatorListIR: a,
        dict: i
      });
    }).catch(e => {
      if (!(e instanceof AbortException)) {
        if (!this.options.ignoreErrors) throw e;
        warn(`handleTilingType - ignoring pattern: "${e}".`);
      }
    });
  }
  async handleSetFont(e, t, a, r, i, n, s = null, o = null) {
    const c = t?.[0] instanceof Name ? t[0].name : null,
      l = await this.loadFont(c, a, e, i, s, o);
    l.font.isType3Font && r.addDependencies(l.type3Dependencies);
    n.font = l.font;
    l.send(this.handler);
    return l.loadedName;
  }
  handleText(e, t) {
    const a = t.font,
      r = a.charsToGlyphs(e);
    if (a.data) {
      (!!(t.textRenderingMode & S) || "Pattern" === t.fillColorSpace.name || a.disableFontFace) && PartialEvaluator.buildFontPaths(a, r, this.handler, this.options);
    }
    return r;
  }
  ensureStateFont(e) {
    if (e.font) return;
    const t = new FormatError("Missing setFont (Tf) operator before text rendering operator.");
    if (!this.options.ignoreErrors) throw t;
    warn(`ensureStateFont: "${t}".`);
  }
  async setGState({
    resources: e,
    gState: t,
    operatorList: a,
    cacheKey: r,
    task: i,
    stateManager: n,
    localGStateCache: s,
    localColorSpaceCache: o,
    seenRefs: c
  }) {
    const l = t.objId;
    let h = !0;
    const u = [];
    let d = Promise.resolve();
    for (const [r, s] of t) switch (r) {
      case "Type":
        break;
      case "LW":
        if ("number" != typeof s) {
          warn(`Invalid LW (line width): ${s}`);
          break;
        }
        u.push([r, Math.abs(s)]);
        break;
      case "LC":
      case "LJ":
      case "ML":
      case "D":
      case "RI":
      case "FL":
      case "CA":
      case "ca":
        u.push([r, s]);
        break;
      case "Font":
        h = !1;
        d = d.then(() => this.handleSetFont(e, null, s[0], a, i, n.state).then(function (e) {
          a.addDependency(e);
          u.push([r, [e, s[1]]]);
        }));
        break;
      case "BM":
        u.push([r, normalizeBlendMode(s)]);
        break;
      case "SMask":
        if (isName(s, "None")) {
          u.push([r, !1]);
          break;
        }
        if (s instanceof Dict) {
          h = !1;
          d = d.then(() => this.handleSMask(s, e, a, i, n, o, c));
          u.push([r, !0]);
        } else warn("Unsupported SMask type");
        break;
      case "TR":
        const t = this.handleTransferFunction(s);
        u.push([r, t]);
        break;
      case "OP":
      case "op":
      case "OPM":
      case "BG":
      case "BG2":
      case "UCR":
      case "UCR2":
      case "TR2":
      case "HT":
      case "SM":
      case "SA":
      case "AIS":
      case "TK":
        info("graphic state operator " + r);
        break;
      default:
        info("Unknown graphic state operator " + r);
    }
    await d;
    u.length > 0 && a.addOp(ge, [u]);
    h && s.set(r, l, u);
  }
  loadFont(e, t, a, r, i = null, n = null) {
    const errorFont = async () => new TranslatedFont({
      loadedName: "g_font_error",
      font: new ErrorFont(`Font "${e}" is not available.`),
      dict: t
    });
    let s;
    if (t) t instanceof Ref && (s = t);else {
      const t = a.get("Font");
      t && (s = t.getRaw(e));
    }
    if (s) {
      if (this.type3FontRefs?.has(s)) return errorFont();
      if (this.fontCache.has(s)) return this.fontCache.get(s);
      try {
        t = this.xref.fetchIfRef(s);
      } catch (e) {
        warn(`loadFont - lookup failed: "${e}".`);
      }
    }
    if (!(t instanceof Dict)) {
      if (!this.options.ignoreErrors && !this.parsingType3Font) {
        warn(`Font "${e}" is not available.`);
        return errorFont();
      }
      warn(`Font "${e}" is not available -- attempting to fallback to a default font.`);
      t = i || PartialEvaluator.fallbackFontDict;
    }
    if (t.cacheKey && this.fontCache.has(t.cacheKey)) return this.fontCache.get(t.cacheKey);
    const {
      promise: o,
      resolve: c
    } = Promise.withResolvers();
    let l;
    try {
      l = this.preEvaluateFont(t);
      l.cssFontInfo = n;
    } catch (e) {
      warn(`loadFont - preEvaluateFont failed: "${e}".`);
      return errorFont();
    }
    const {
        descriptor: h,
        hash: u
      } = l,
      d = s instanceof Ref;
    let f;
    if (u && h instanceof Dict) {
      const e = h.fontAliases ||= Object.create(null);
      if (e[u]) {
        const t = e[u].aliasRef;
        if (d && t && this.fontCache.has(t)) {
          this.fontCache.putAlias(s, t);
          return this.fontCache.get(s);
        }
      } else e[u] = {
        fontID: this.idFactory.createFontId()
      };
      d && (e[u].aliasRef = s);
      f = e[u].fontID;
    } else f = this.idFactory.createFontId();
    assert(f?.startsWith("f"), 'The "fontID" must be (correctly) defined.');
    if (d) this.fontCache.put(s, o);else {
      t.cacheKey = `cacheKey_${f}`;
      this.fontCache.put(t.cacheKey, o);
    }
    t.loadedName = `${this.idFactory.getDocId()}_${f}`;
    this.translateFont(l).then(async e => {
      const i = new TranslatedFont({
        loadedName: t.loadedName,
        font: e,
        dict: t
      });
      if (e.isType3Font) try {
        await i.loadType3Data(this, a, r);
      } catch (e) {
        throw new Error(`Type3 font load error: ${e}`);
      }
      c(i);
    }).catch(e => {
      warn(`loadFont - translateFont failed: "${e}".`);
      c(new TranslatedFont({
        loadedName: t.loadedName,
        font: new ErrorFont(e?.message),
        dict: t
      }));
    });
    return o;
  }
  buildPath(e, t, a) {
    const {
      pathMinMax: r,
      pathBuffer: i
    } = a;
    switch (0 | e) {
      case Ce:
        {
          const e = a.currentPointX = t[0],
            n = a.currentPointY = t[1],
            s = t[2],
            o = t[3],
            c = e + s,
            l = n + o;
          0 === s || 0 === o ? i.push(Ht, e, n, Wt, c, l, $t) : i.push(Ht, e, n, Wt, c, n, Wt, c, l, Wt, e, l, $t);
          Util.rectBoundingBox(e, n, c, l, r);
          break;
        }
      case ye:
        {
          const e = a.currentPointX = t[0],
            n = a.currentPointY = t[1];
          i.push(Ht, e, n);
          Util.pointBoundingBox(e, n, r);
          break;
        }
      case we:
        {
          const e = a.currentPointX = t[0],
            n = a.currentPointY = t[1];
          i.push(Wt, e, n);
          Util.pointBoundingBox(e, n, r);
          break;
        }
      case xe:
        {
          const e = a.currentPointX,
            n = a.currentPointY,
            [s, o, c, l, h, u] = t;
          a.currentPointX = h;
          a.currentPointY = u;
          i.push(zt, s, o, c, l, h, u);
          Util.bezierBoundingBox(e, n, s, o, c, l, h, u, r);
          break;
        }
      case Se:
        {
          const e = a.currentPointX,
            n = a.currentPointY,
            [s, o, c, l] = t;
          a.currentPointX = c;
          a.currentPointY = l;
          i.push(zt, e, n, s, o, c, l);
          Util.bezierBoundingBox(e, n, e, n, s, o, c, l, r);
          break;
        }
      case Ae:
        {
          const e = a.currentPointX,
            n = a.currentPointY,
            [s, o, c, l] = t;
          a.currentPointX = c;
          a.currentPointY = l;
          i.push(zt, s, o, c, l, c, l);
          Util.bezierBoundingBox(e, n, s, o, c, l, c, l, r);
          break;
        }
      case ke:
        i.push($t);
    }
  }
  _getColorSpace(e, t, a) {
    return ColorSpaceUtils.parse({
      cs: e,
      xref: this.xref,
      resources: t,
      pdfFunctionFactory: this._pdfFunctionFactory,
      globalColorSpaceCache: this.globalColorSpaceCache,
      localColorSpaceCache: a,
      asyncIfNotCached: !0
    });
  }
  async _handleColorSpace(e) {
    try {
      return await e;
    } catch (e) {
      if (e instanceof AbortException) return null;
      if (this.options.ignoreErrors) {
        warn(`_handleColorSpace - ignoring ColorSpace: "${e}".`);
        return null;
      }
      throw e;
    }
  }
  parseShading({
    shading: e,
    resources: t,
    localColorSpaceCache: a,
    localShadingPatternCache: r
  }) {
    let i,
      n = r.get(e);
    if (n) return n;
    try {
      i = Pattern.parseShading(e, this.xref, t, this._pdfFunctionFactory, this.globalColorSpaceCache, a).getIR();
    } catch (t) {
      if (t instanceof AbortException) return null;
      if (this.options.ignoreErrors) {
        warn(`parseShading - ignoring shading: "${t}".`);
        r.set(e, null);
        return null;
      }
      throw t;
    }
    n = `pattern_${this.idFactory.createObjId()}`;
    this.parsingType3Font && (n = `${this.idFactory.getDocId()}_type3_${n}`);
    r.set(e, n);
    this.parsingType3Font ? this.handler.send("commonobj", [n, "Pattern", i]) : this.handler.send("obj", [n, this.pageIndex, "Pattern", i]);
    return n;
  }
  handleColorN(e, t, a, r, i, n, s, o, c, l) {
    const h = a.pop();
    if (h instanceof Name) {
      const u = i.getRaw(h.name),
        d = u instanceof Ref && c.getByRef(u);
      if (d) try {
        const i = r.base ? r.base.getRgbHex(a, 0) : null,
          n = getTilingPatternIR(d.operatorListIR, d.dict, i);
        e.addOp(t, n);
        return;
      } catch {}
      const f = this.xref.fetchIfRef(u);
      if (f) {
        const i = f instanceof BaseStream ? f.dict : f,
          h = i.get("PatternType");
        if (h === mn) {
          const o = r.base ? r.base.getRgbHex(a, 0) : null;
          return this.handleTilingType(t, o, n, f, i, e, s, c);
        }
        if (h === bn) {
          const a = i.get("Shading"),
            r = this.parseShading({
              shading: a,
              resources: n,
              localColorSpaceCache: o,
              localShadingPatternCache: l
            });
          if (r) {
            const a = lookupMatrix(i.getArray("Matrix"), null);
            e.addOp(t, ["Shading", r, a]);
          }
          return;
        }
        throw new FormatError(`Unknown PatternType: ${h}`);
      }
    }
    throw new FormatError(`Unknown PatternName: ${h}`);
  }
  _parseVisibilityExpression(e, t, a) {
    if (++t > 10) {
      warn("Visibility expression is too deeply nested");
      return;
    }
    const r = e.length,
      i = this.xref.fetchIfRef(e[0]);
    if (!(r < 2) && i instanceof Name) {
      switch (i.name) {
        case "And":
        case "Or":
        case "Not":
          a.push(i.name);
          break;
        default:
          warn(`Invalid operator ${i.name} in visibility expression`);
          return;
      }
      for (let i = 1; i < r; i++) {
        const r = e[i],
          n = this.xref.fetchIfRef(r);
        if (Array.isArray(n)) {
          const e = [];
          a.push(e);
          this._parseVisibilityExpression(n, t, e);
        } else r instanceof Ref && a.push(r.toString());
      }
    } else warn("Invalid visibility expression");
  }
  async parseMarkedContentProps(e, t) {
    let a;
    if (e instanceof Name) {
      a = t.get("Properties").get(e.name);
    } else {
      if (!(e instanceof Dict)) throw new FormatError("Optional content properties malformed.");
      a = e;
    }
    const r = a.get("Type")?.name;
    if ("OCG" === r) return {
      type: r,
      id: a.objId
    };
    if ("OCMD" === r) {
      const e = a.get("VE");
      if (Array.isArray(e)) {
        const t = [];
        this._parseVisibilityExpression(e, 0, t);
        if (t.length > 0) return {
          type: "OCMD",
          expression: t
        };
      }
      const t = a.get("OCGs");
      if (Array.isArray(t) || t instanceof Dict) {
        const e = [];
        if (Array.isArray(t)) for (const a of t) e.push(a.toString());else e.push(t.objId);
        return {
          type: r,
          ids: e,
          policy: a.get("P") instanceof Name ? a.get("P").name : null,
          expression: null
        };
      }
      if (t instanceof Ref) return {
        type: r,
        id: t.toString()
      };
    }
    return null;
  }