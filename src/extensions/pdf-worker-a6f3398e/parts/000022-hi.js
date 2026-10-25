class hi {
    constructor(t, e, i, s, n, {
      optionalContentConfig: r,
      markedContentStack: a = null
    }, o, l, h) {
      this.ctx = t, this.current = new Ze(this.ctx.canvas.width, this.ctx.canvas.height), this.stateStack = [], this.pendingClip = null, this.pendingEOFill = !1, this.res = null, this.xobjs = null, this.commonObjs = e, this.objs = i, this.canvasFactory = s, this.filterFactory = n, this.groupStack = [], this.baseTransform = null, this.baseTransformStack = [], this.groupLevel = 0, this.smaskStack = [], this.smaskCounter = 0, this.tempSMask = null, this.suspendedCtx = null, this.contentVisible = !0, this.markedContentStack = a || [], this.optionalContentConfig = r, this.cachedCanvases = new Qe(this.canvasFactory), this.cachedPatterns = new Map(), this.annotationCanvasMap = o, this.viewportScale = 1, this.outputScaleX = 1, this.outputScaleY = 1, this.pageColors = l, this._cachedScaleForStroking = [-1, 0], this._cachedGetSinglePixelWidth = null, this._cachedBitmapsMap = new Map(), this.dependencyTracker = h ?? null;
    }
    getObject(t, e, i = null) {
      return "string" == typeof e ? (this.dependencyTracker?.recordNamedDependency(t, e), e.startsWith("g_") ? this.commonObjs.get(e) : this.objs.get(e)) : i;
    }
    beginDrawing({
      transform: t,
      viewport: e,
      transparency: i = !1,
      background: s = null
    }) {
      const n = this.ctx.canvas.width,
        r = this.ctx.canvas.height,
        a = this.ctx.fillStyle;
      if (this.ctx.fillStyle = s || "#ffffff", this.ctx.fillRect(0, 0, n, r), this.ctx.fillStyle = a, i) {
        const t = this.cachedCanvases.getCanvas("transparent", n, r);
        this.compositeCtx = this.ctx, this.transparentCanvas = t.canvas, this.ctx = t.context, this.ctx.save(), this.ctx.transform(...ut(this.compositeCtx));
      }
      this.ctx.save(), si(this.ctx), t && (this.ctx.transform(...t), this.outputScaleX = t[0], this.outputScaleY = t[0]), this.ctx.transform(...e.transform), this.viewportScale = e.scale, this.baseTransform = ut(this.ctx);
    }
    executeOperatorList(t, e, i, s, n) {
      const r = t.argsArray,
        a = t.fnArray;
      let o = e || 0;
      const l = r.length;
      if (l === o) return o;
      const h = l - o > 10 && "function" == typeof i,
        c = h ? Date.now() + 15 : 0;
      let d = 0;
      const u = this.commonObjs,
        p = this.objs;
      let g, m;
      for (;;) {
        if (void 0 !== s && o === s.nextBreakPoint) return s.breakIt(o, i), o;
        if (!n || n(o)) if (g = a[o], m = r[o] ?? null, g !== b.dependency) null === m ? this[g](o) : this[g](o, ...m);else for (const t of m) {
          this.dependencyTracker?.recordNamedData(t, o);
          const e = t.startsWith("g_") ? u : p;
          if (!e.has(t)) return e.get(t, i), o;
        }
        if (o++, o === l) return o;
        if (h && ++d > 10) {
          if (Date.now() > c) return i(), o;
          d = 0;
        }
      }
    }
    #ys() {
      for (; this.stateStack.length || this.inSMaskMode;) this.restore();
      this.current.activeSMask = null, this.ctx.restore(), this.transparentCanvas && (this.ctx = this.compositeCtx, this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.drawImage(this.transparentCanvas, 0, 0), this.ctx.restore(), this.transparentCanvas = null);
    }
    endDrawing() {
      this.#ys(), this.cachedCanvases.clear(), this.cachedPatterns.clear();
      for (const t of this._cachedBitmapsMap.values()) {
        for (const e of t.values()) "undefined" != typeof HTMLCanvasElement && e instanceof HTMLCanvasElement && (e.width = e.height = 0);
        t.clear();
      }
      this._cachedBitmapsMap.clear(), this.#ws();
    }
    #ws() {
      if (this.pageColors) {
        const t = this.filterFactory.addHCMFilter(this.pageColors.foreground, this.pageColors.background);
        if ("none" !== t) {
          const e = this.ctx.filter;
          this.ctx.filter = t, this.ctx.drawImage(this.ctx.canvas, 0, 0), this.ctx.filter = e;
        }
      }
    }
    _scaleImage(t, e) {
      const i = t.width ?? t.displayWidth,
        s = t.height ?? t.displayHeight;
      let n,
        r,
        a = Math.max(Math.hypot(e[0], e[1]), 1),
        o = Math.max(Math.hypot(e[2], e[3]), 1),
        l = i,
        h = s,
        c = "prescale1";
      for (; a > 2 && l > 1 || o > 2 && h > 1;) {
        let e = l,
          i = h;
        a > 2 && l > 1 && (e = l >= 16384 ? Math.floor(l / 2) - 1 || 1 : Math.ceil(l / 2), a /= l / e), o > 2 && h > 1 && (i = h >= 16384 ? Math.floor(h / 2) - 1 || 1 : Math.ceil(h) / 2, o /= h / i), n = this.cachedCanvases.getCanvas(c, e, i), r = n.context, r.clearRect(0, 0, e, i), r.drawImage(t, 0, 0, l, h, 0, 0, e, i), t = n.canvas, l = e, h = i, c = "prescale1" === c ? "prescale2" : "prescale1";
      }
      return {
        img: t,
        paintWidth: l,
        paintHeight: h
      };
    }
    _createMaskCanvas(t, e) {
      const i = this.ctx,
        {
          width: s,
          height: n
        } = e,
        r = this.current.fillColor,
        a = this.current.patternFill,
        o = ut(i);
      let l, h, c, d;
      if ((e.bitmap || e.data) && e.count > 1) {
        const i = e.bitmap || e.data.buffer;
        h = JSON.stringify(a ? o : [o.slice(0, 4), r]), l = this._cachedBitmapsMap.get(i), l || (l = new Map(), this._cachedBitmapsMap.set(i, l));
        const s = l.get(h);
        if (s && !a) {
          const e = Math.round(Math.min(o[0], o[2]) + o[4]),
            i = Math.round(Math.min(o[1], o[3]) + o[5]);
          return this.dependencyTracker?.recordDependencies(t, Le), {
            canvas: s,
            offsetX: e,
            offsetY: i
          };
        }
        c = s;
      }
      c || (d = this.cachedCanvases.getCanvas("maskCanvas", s, n), ei(d.context, e));
      let u = z.transform(o, [1 / s, 0, 0, -1 / n, 0, 0]);
      u = z.transform(u, [1, 0, 0, 1, 0, -n]);
      const p = Ke.slice();
      z.axialAlignedBoundingBox([0, 0, s, n], u, p);
      const [g, m, f, b] = p,
        v = Math.round(f - g) || 1,
        y = Math.round(b - m) || 1,
        w = this.cachedCanvases.getCanvas("fillCanvas", v, y),
        x = w.context,
        A = g,
        _ = m;
      x.translate(-A, -_), x.transform(...u), c || (c = this._scaleImage(d.canvas, pt(x)), c = c.img, l && a && l.set(h, c)), x.imageSmoothingEnabled = ni(ut(x), e.interpolate), Je(x, c, 0, 0, c.width, c.height, 0, 0, s, n), x.globalCompositeOperation = "source-in";
      const S = z.transform(pt(x), [1, 0, 0, 1, -A, -_]);
      return x.fillStyle = a ? r.getPattern(i, this, S, Be, t) : r, x.fillRect(0, 0, s, n), l && !a && (this.cachedCanvases.delete("fillCanvas"), l.set(h, w.canvas)), this.dependencyTracker?.recordDependencies(t, Le), {
        canvas: w.canvas,
        offsetX: Math.round(A),
        offsetY: Math.round(_)
      };
    }
    setLineWidth(t, e) {
      this.dependencyTracker?.recordSimpleData("lineWidth", t), e !== this.current.lineWidth && (this._cachedScaleForStroking[0] = -1), this.current.lineWidth = e, this.ctx.lineWidth = e;
    }
    setLineCap(t, e) {
      this.dependencyTracker?.recordSimpleData("lineCap", t), this.ctx.lineCap = ri[e];
    }
    setLineJoin(t, e) {
      this.dependencyTracker?.recordSimpleData("lineJoin", t), this.ctx.lineJoin = ai[e];
    }
    setMiterLimit(t, e) {
      this.dependencyTracker?.recordSimpleData("miterLimit", t), this.ctx.miterLimit = e;
    }
    setDash(t, e, i) {
      this.dependencyTracker?.recordSimpleData("dash", t);
      const s = this.ctx;
      void 0 !== s.setLineDash && (s.setLineDash(e), s.lineDashOffset = i);
    }
    setRenderingIntent(t, e) {}
    setFlatness(t, e) {}
    setGState(t, e) {
      for (const [i, s] of e) switch (i) {
        case "LW":
          this.setLineWidth(t, s);
          break;
        case "LC":
          this.setLineCap(t, s);
          break;
        case "LJ":
          this.setLineJoin(t, s);
          break;
        case "ML":
          this.setMiterLimit(t, s);
          break;
        case "D":
          this.setDash(t, s[0], s[1]);
          break;
        case "RI":
          this.setRenderingIntent(t, s);
          break;
        case "FL":
          this.setFlatness(t, s);
          break;
        case "Font":
          this.setFont(t, s[0], s[1]);
          break;
        case "CA":
          this.dependencyTracker?.recordSimpleData("strokeAlpha", t), this.current.strokeAlpha = s;
          break;
        case "ca":
          this.dependencyTracker?.recordSimpleData("fillAlpha", t), this.ctx.globalAlpha = this.current.fillAlpha = s;
          break;
        case "BM":
          this.dependencyTracker?.recordSimpleData("globalCompositeOperation", t), this.ctx.globalCompositeOperation = s;
          break;
        case "SMask":
          this.dependencyTracker?.recordSimpleData("SMask", t), this.current.activeSMask = s ? this.tempSMask : null, this.tempSMask = null, this.checkSMaskState();
          break;
        case "TR":
          this.dependencyTracker?.recordSimpleData("filter", t), this.ctx.filter = this.current.transferMaps = this.filterFactory.addFilter(s);
      }
    }
    get inSMaskMode() {
      return !!this.suspendedCtx;
    }
    checkSMaskState() {
      const t = this.inSMaskMode;
      this.current.activeSMask && !t ? this.beginSMaskMode() : !this.current.activeSMask && t && this.endSMaskMode();
    }
    beginSMaskMode(t) {
      if (this.inSMaskMode) throw new Error("beginSMaskMode called while already in smask mode");
      const e = this.ctx.canvas.width,
        i = this.ctx.canvas.height,
        s = "smaskGroupAt" + this.groupLevel,
        n = this.cachedCanvases.getCanvas(s, e, i);
      this.suspendedCtx = this.ctx;
      const r = this.ctx = n.context;
      r.setTransform(this.suspendedCtx.getTransform()), ii(this.suspendedCtx, r), function (t, e) {
        if (t._removeMirroring) throw new Error("Context is already forwarding operations.");
        t.__originalSave = t.save, t.__originalRestore = t.restore, t.__originalRotate = t.rotate, t.__originalScale = t.scale, t.__originalTranslate = t.translate, t.__originalTransform = t.transform, t.__originalSetTransform = t.setTransform, t.__originalResetTransform = t.resetTransform, t.__originalClip = t.clip, t.__originalMoveTo = t.moveTo, t.__originalLineTo = t.lineTo, t.__originalBezierCurveTo = t.bezierCurveTo, t.__originalRect = t.rect, t.__originalClosePath = t.closePath, t.__originalBeginPath = t.beginPath, t._removeMirroring = () => {
          t.save = t.__originalSave, t.restore = t.__originalRestore, t.rotate = t.__originalRotate, t.scale = t.__originalScale, t.translate = t.__originalTranslate, t.transform = t.__originalTransform, t.setTransform = t.__originalSetTransform, t.resetTransform = t.__originalResetTransform, t.clip = t.__originalClip, t.moveTo = t.__originalMoveTo, t.lineTo = t.__originalLineTo, t.bezierCurveTo = t.__originalBezierCurveTo, t.rect = t.__originalRect, t.closePath = t.__originalClosePath, t.beginPath = t.__originalBeginPath, delete t._removeMirroring;
        }, t.save = function () {
          e.save(), this.__originalSave();
        }, t.restore = function () {
          e.restore(), this.__originalRestore();
        }, t.translate = function (t, i) {
          e.translate(t, i), this.__originalTranslate(t, i);
        }, t.scale = function (t, i) {
          e.scale(t, i), this.__originalScale(t, i);
        }, t.transform = function (t, i, s, n, r, a) {
          e.transform(t, i, s, n, r, a), this.__originalTransform(t, i, s, n, r, a);
        }, t.setTransform = function (t, i, s, n, r, a) {
          e.setTransform(t, i, s, n, r, a), this.__originalSetTransform(t, i, s, n, r, a);
        }, t.resetTransform = function () {
          e.resetTransform(), this.__originalResetTransform();
        }, t.rotate = function (t) {
          e.rotate(t), this.__originalRotate(t);
        }, t.clip = function (t) {
          e.clip(t), this.__originalClip(t);
        }, t.moveTo = function (t, i) {
          e.moveTo(t, i), this.__originalMoveTo(t, i);
        }, t.lineTo = function (t, i) {
          e.lineTo(t, i), this.__originalLineTo(t, i);
        }, t.bezierCurveTo = function (t, i, s, n, r, a) {
          e.bezierCurveTo(t, i, s, n, r, a), this.__originalBezierCurveTo(t, i, s, n, r, a);
        }, t.rect = function (t, i, s, n) {
          e.rect(t, i, s, n), this.__originalRect(t, i, s, n);
        }, t.closePath = function () {
          e.closePath(), this.__originalClosePath();
        }, t.beginPath = function () {
          e.beginPath(), this.__originalBeginPath();
        };
      }(r, this.suspendedCtx), this.setGState(t, [["BM", "source-over"]]);
    }
    endSMaskMode() {
      if (!this.inSMaskMode) throw new Error("endSMaskMode called while not in smask mode");
      this.ctx._removeMirroring(), ii(this.ctx, this.suspendedCtx), this.ctx = this.suspendedCtx, this.suspendedCtx = null;
    }
    compose(t) {
      if (!this.current.activeSMask) return;
      t ? (t[0] = Math.floor(t[0]), t[1] = Math.floor(t[1]), t[2] = Math.ceil(t[2]), t[3] = Math.ceil(t[3])) : t = [0, 0, this.ctx.canvas.width, this.ctx.canvas.height];
      const e = this.current.activeSMask,
        i = this.suspendedCtx;
      this.composeSMask(i, e, this.ctx, t), this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height), this.ctx.restore();
    }
    composeSMask(t, e, i, s) {
      const n = s[0],
        r = s[1],
        a = s[2] - n,
        o = s[3] - r;
      0 !== a && 0 !== o && (this.genericComposeSMask(e.context, i, a, o, e.subtype, e.backdrop, e.transferMap, n, r, e.offsetX, e.offsetY), t.save(), t.globalAlpha = 1, t.globalCompositeOperation = "source-over", t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(i.canvas, 0, 0), t.restore());
    }
    genericComposeSMask(t, e, i, s, n, r, a, o, l, h, c) {
      let d = t.canvas,
        u = o - h,
        p = l - c;
      if (r) if (u < 0 || p < 0 || u + i > d.width || p + s > d.height) {
        const t = this.cachedCanvases.getCanvas("maskExtension", i, s),
          e = t.context;
        e.drawImage(d, -u, -p), e.globalCompositeOperation = "destination-atop", e.fillStyle = r, e.fillRect(0, 0, i, s), e.globalCompositeOperation = "source-over", d = t.canvas, u = p = 0;
      } else {
        t.save(), t.globalAlpha = 1, t.setTransform(1, 0, 0, 1, 0, 0);
        const e = new Path2D();
        e.rect(u, p, i, s), t.clip(e), t.globalCompositeOperation = "destination-atop", t.fillStyle = r, t.fillRect(u, p, i, s), t.restore();
      }
      e.save(), e.globalAlpha = 1, e.setTransform(1, 0, 0, 1, 0, 0), "Alpha" === n && a ? e.filter = this.filterFactory.addAlphaFilter(a) : "Luminosity" === n && (e.filter = this.filterFactory.addLuminosityFilter(a));
      const g = new Path2D();
      g.rect(o, l, i, s), e.clip(g), e.globalCompositeOperation = "destination-in", e.drawImage(d, u, p, i, s, o, l, i, s), e.restore();
    }
    save(t) {
      this.inSMaskMode && ii(this.ctx, this.suspendedCtx), this.ctx.save();
      const e = this.current;
      this.stateStack.push(e), this.current = e.clone(), this.dependencyTracker?.save(t);
    }
    restore(t) {
      this.dependencyTracker?.restore(t), 0 !== this.stateStack.length ? (this.current = this.stateStack.pop(), this.ctx.restore(), this.inSMaskMode && ii(this.suspendedCtx, this.ctx), this.checkSMaskState(), this.pendingClip = null, this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null) : this.inSMaskMode && this.endSMaskMode();
    }
    transform(t, e, i, s, n, r, a) {
      this.dependencyTracker?.recordIncrementalData("transform", t), this.ctx.transform(e, i, s, n, r, a), this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null;
    }
    constructPath(t, e, i, s) {
      let [n] = i;
      if (!s) return n ||= i[0] = new Path2D(), void this[e](t, n);
      if (null !== this.dependencyTracker) {
        const i = e === b.stroke ? this.current.lineWidth / 2 : 0;
        this.dependencyTracker.resetBBox(t).recordBBox(t, this.ctx, s[0] - i, s[2] + i, s[1] - i, s[3] + i).recordDependencies(t, ["transform"]);
      }
      if (!(n instanceof Path2D)) {
        const t = i[0] = new Path2D();
        for (let e = 0, i = n.length; e < i;) switch (n[e++]) {
          case 0:
            t.moveTo(n[e++], n[e++]);
            break;
          case 1:
            t.lineTo(n[e++], n[e++]);
            break;
          case 2:
            t.bezierCurveTo(n[e++], n[e++], n[e++], n[e++], n[e++], n[e++]);
            break;
          case 3:
            t.closePath();
            break;
          default:
            _(`Unrecognized drawing path operator: ${n[e - 1]}`);
        }
        n = t;
      }
      z.axialAlignedBoundingBox(s, ut(this.ctx), this.current.minMax), this[e](t, n), this._pathStartIdx = t;
    }
    closePath(t) {
      this.ctx.closePath();
    }
    stroke(t, e, i = !0) {
      const s = this.ctx,
        n = this.current.strokeColor;
      if (s.globalAlpha = this.current.strokeAlpha, this.contentVisible) if ("object" == typeof n && n?.getPattern) {
        const i = n.isModifyingCurrentTransform() ? s.getTransform() : null;
        if (s.save(), s.strokeStyle = n.getPattern(s, this, pt(s), Fe, t), i) {
          const t = new Path2D();
          t.addPath(e, s.getTransform().invertSelf().multiplySelf(i)), e = t;
        }
        this.rescaleAndStroke(e, !1), s.restore();
      } else this.rescaleAndStroke(e, !0);
      this.dependencyTracker?.recordDependencies(t, Me), i && this.consumePath(t, e, this.current.getClippedPathBoundingBox(Fe, ut(this.ctx))), s.globalAlpha = this.current.fillAlpha;
    }
    closeStroke(t, e) {
      this.stroke(t, e);
    }
    fill(t, e, i = !0) {
      const s = this.ctx,
        n = this.current.fillColor;
      let r = !1;
      if (this.current.patternFill) {
        const i = n.isModifyingCurrentTransform() ? s.getTransform() : null;
        if (this.dependencyTracker?.save(t), s.save(), s.fillStyle = n.getPattern(s, this, pt(s), Be, t), i) {
          const t = new Path2D();
          t.addPath(e, s.getTransform().invertSelf().multiplySelf(i)), e = t;
        }
        r = !0;
      }
      const a = this.current.getClippedPathBoundingBox();
      this.contentVisible && null !== a && (this.pendingEOFill ? (s.fill(e, "evenodd"), this.pendingEOFill = !1) : s.fill(e)), this.dependencyTracker?.recordDependencies(t, ke), r && (s.restore(), this.dependencyTracker?.restore(t)), i && this.consumePath(t, e, a);
    }
    eoFill(t, e) {
      this.pendingEOFill = !0, this.fill(t, e);
    }
    fillStroke(t, e) {
      this.fill(t, e, !1), this.stroke(t, e, !1), this.consumePath(t, e);
    }
    eoFillStroke(t, e) {
      this.pendingEOFill = !0, this.fillStroke(t, e);
    }
    closeFillStroke(t, e) {
      this.fillStroke(t, e);
    }
    closeEOFillStroke(t, e) {
      this.pendingEOFill = !0, this.fillStroke(t, e);
    }
    endPath(t, e) {
      this.consumePath(t, e);
    }
    rawFillPath(t, e) {
      this.ctx.fill(e), this.dependencyTracker?.recordDependencies(t, Pe).recordOperation(t);
    }
    clip(t) {
      this.dependencyTracker?.recordFutureForcedDependency("clipMode", t), this.pendingClip = oi;
    }
    eoClip(t) {
      this.dependencyTracker?.recordFutureForcedDependency("clipMode", t), this.pendingClip = li;
    }
    beginText(t) {
      this.current.textMatrix = null, this.current.textMatrixScale = 1, this.current.x = this.current.lineX = 0, this.current.y = this.current.lineY = 0, this.dependencyTracker?.recordOpenMarker(t).resetIncrementalData("sameLineText").resetIncrementalData("moveText", t);
    }
    endText(t) {
      const e = this.pendingTextPaths,
        i = this.ctx;
      if (this.dependencyTracker) {
        const {
          dependencyTracker: i
        } = this;
        void 0 !== e && i.recordFutureForcedDependency("textClip", i.getOpenMarker()).recordFutureForcedDependency("textClip", t), i.recordCloseMarker(t);
      }
      if (void 0 !== e) {
        const t = new Path2D(),
          s = i.getTransform().invertSelf();
        for (const {
          transform: i,
          x: n,
          y: r,
          fontSize: a,
          path: o
        } of e) o && t.addPath(o, new DOMMatrix(i).preMultiplySelf(s).translate(n, r).scale(a, -a));
        i.clip(t);
      }
      delete this.pendingTextPaths;
    }
    setCharSpacing(t, e) {
      this.dependencyTracker?.recordSimpleData("charSpacing", t), this.current.charSpacing = e;
    }
    setWordSpacing(t, e) {
      this.dependencyTracker?.recordSimpleData("wordSpacing", t), this.current.wordSpacing = e;
    }
    setHScale(t, e) {
      this.dependencyTracker?.recordSimpleData("hScale", t), this.current.textHScale = e / 100;
    }
    setLeading(t, e) {
      this.dependencyTracker?.recordSimpleData("leading", t), this.current.leading = -e;
    }
    setFont(t, e, i) {
      this.dependencyTracker?.recordSimpleData("font", t).recordSimpleDataFromNamed("fontObj", e, t);
      const s = this.commonObjs.get(e),
        n = this.current;
      if (!s) throw new Error(`Can't find font for ${e}`);
      if (n.fontMatrix = s.fontMatrix || o, 0 !== n.fontMatrix[0] && 0 !== n.fontMatrix[3] || _("Invalid font matrix for font " + e), i < 0 ? (i = -i, n.fontDirection = -1) : n.fontDirection = 1, this.current.font = s, this.current.fontSize = i, s.isType3Font) return;
      const r = s.loadedName || "sans-serif",
        a = s.systemFontInfo?.css || `"${r}", ${s.fallbackName}`;
      let l = "normal";
      s.black ? l = "900" : s.bold && (l = "bold");
      const h = s.italic ? "italic" : "normal";
      let c = i;
      i < 16 ? c = 16 : i > 100 && (c = 100), this.current.fontSizeScale = i / c, this.ctx.font = `${h} ${l} ${c}px ${a}`;
    }
    setTextRenderingMode(t, e) {
      this.dependencyTracker?.recordSimpleData("textRenderingMode", t), this.current.textRenderingMode = e;
    }
    setTextRise(t, e) {
      this.dependencyTracker?.recordSimpleData("textRise", t), this.current.textRise = e;
    }
    moveText(t, e, i) {
      this.dependencyTracker?.resetIncrementalData("sameLineText").recordIncrementalData("moveText", t), this.current.x = this.current.lineX += e, this.current.y = this.current.lineY += i;
    }
    setLeadingMoveText(t, e, i) {
      this.setLeading(t, -i), this.moveText(t, e, i);
    }
    setTextMatrix(t, e) {
      this.dependencyTracker?.recordSimpleData("textMatrix", t);
      const {
        current: i
      } = this;
      i.textMatrix = e, i.textMatrixScale = Math.hypot(e[0], e[1]), i.x = i.lineX = 0, i.y = i.lineY = 0;
    }
    nextLine(t) {
      this.moveText(t, 0, this.current.leading), this.dependencyTracker?.recordIncrementalData("moveText", this.dependencyTracker.getSimpleIndex("leading") ?? t);
    }
    #xs(t, e, i) {
      const s = new Path2D();
      return s.addPath(t, new DOMMatrix(i).invertSelf().multiplySelf(e)), s;
    }
    paintChar(t, e, i, s, n, r) {
      const a = this.ctx,
        o = this.current,
        l = o.font,
        h = o.textRenderingMode,
        c = o.fontSize / o.fontSizeScale,
        d = 3 & h,
        u = !!(4 & h),
        p = o.patternFill && !l.missingFile,
        g = o.patternStroke && !l.missingFile;
      let m;
      if ((l.disableFontFace || u || p || g) && !l.missingFile && (m = l.getPathGenerator(this.commonObjs, e)), m && (l.disableFontFace || p || g)) {
        let e;
        if (a.save(), a.translate(i, s), a.scale(c, -c), this.dependencyTracker?.recordCharacterBBox(t, a, l), 0 === d || 2 === d) if (n) {
          e = a.getTransform(), a.setTransform(...n);
          const t = this.#xs(m, e, n);
          a.fill(t);
        } else a.fill(m);
        if (1 === d || 2 === d) if (r) {
          e ||= a.getTransform(), a.setTransform(...r);
          const {
              a: t,
              b: i,
              c: s,
              d: n
            } = e,
            o = z.inverseTransform(r),
            l = z.transform([t, i, s, n, 0, 0], o);
          z.singularValueDecompose2dScale(l, Ye), a.lineWidth *= Math.max(Ye[0], Ye[1]) / c, a.stroke(this.#xs(m, e, r));
        } else a.lineWidth /= c, a.stroke(m);
        a.restore();
      } else 0 !== d && 2 !== d || (a.fillText(e, i, s), this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s, () => a.measureText(e))), 1 !== d && 2 !== d || (this.dependencyTracker && this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s, () => a.measureText(e)).recordDependencies(t, Me), a.strokeText(e, i, s));
      u && ((this.pendingTextPaths ||= []).push({
        transform: ut(a),
        x: i,
        y: s,
        fontSize: c,
        path: m
      }), this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s));
    }
    get isFontSubpixelAAEnabled() {
      const {
        context: t
      } = this.cachedCanvases.getCanvas("isFontSubpixelAAEnabled", 10, 10);
      t.scale(1.5, 1), t.fillText("I", 0, 10);
      const e = t.getImageData(0, 0, 10, 10).data;
      let i = !1;
      for (let t = 3; t < e.length; t += 4) if (e[t] > 0 && e[t] < 255) {
        i = !0;
        break;
      }
      return M(this, "isFontSubpixelAAEnabled", i);
    }
    showText(t, e) {
      this.dependencyTracker && (this.dependencyTracker.recordDependencies(t, Ie).resetBBox(t), 4 & this.current.textRenderingMode && this.dependencyTracker.recordFutureForcedDependency("textClip", t).inheritPendingDependenciesAsFutureForcedDependencies());
      const i = this.current,
        s = i.font;
      if (s.isType3Font) return this.showType3Text(t, e), void this.dependencyTracker?.recordShowTextOperation(t);
      const n = i.fontSize;
      if (0 === n) return void this.dependencyTracker?.recordOperation(t);
      const r = this.ctx,
        a = i.fontSizeScale,
        o = i.charSpacing,
        l = i.wordSpacing,
        h = i.fontDirection,
        c = i.textHScale * h,
        d = e.length,
        u = s.vertical,
        p = u ? 1 : -1,
        g = s.defaultVMetrics,
        m = n * i.fontMatrix[0],
        f = 0 === i.textRenderingMode && !s.disableFontFace && !i.patternFill;
      let b, v;
      if (r.save(), i.textMatrix && r.transform(...i.textMatrix), r.translate(i.x, i.y + i.textRise), h > 0 ? r.scale(c, -1) : r.scale(c, 1), i.patternFill) {
        r.save();
        const e = i.fillColor.getPattern(r, this, pt(r), Be, t);
        b = ut(r), r.restore(), r.fillStyle = e;
      }
      if (i.patternStroke) {
        r.save();
        const e = i.strokeColor.getPattern(r, this, pt(r), Fe, t);
        v = ut(r), r.restore(), r.strokeStyle = e;
      }
      let y = i.lineWidth;
      const w = i.textMatrixScale;
      if (0 === w || 0 === y) {
        const t = 3 & i.textRenderingMode;
        1 !== t && 2 !== t || (y = this.getSinglePixelWidth());
      } else y /= w;
      if (1 !== a && (r.scale(a, a), y /= a), r.lineWidth = y, s.isInvalidPDFjsFont) {
        const s = [];
        let n = 0;
        for (const t of e) s.push(t.unicode), n += t.width;
        const a = s.join("");
        if (r.fillText(a, 0, 0), null !== this.dependencyTracker) {
          const e = r.measureText(a);
          this.dependencyTracker.recordBBox(t, this.ctx, -e.actualBoundingBoxLeft, e.actualBoundingBoxRight, -e.actualBoundingBoxAscent, e.actualBoundingBoxDescent).recordShowTextOperation(t);
        }
        return i.x += n * m * c, r.restore(), void this.compose();
      }
      let x,
        A = 0;
      for (x = 0; x < d; ++x) {
        const i = e[x];
        if ("number" == typeof i) {
          A += p * i * n / 1e3;
          continue;
        }
        let c = !1;
        const d = (i.isSpace ? l : 0) + o,
          y = i.fontChar,
          w = i.accent;
        let _,
          S,
          E,
          C = i.width;
        if (u) {
          const t = i.vmetric || g,
            e = -(i.vmetric ? t[1] : .5 * C) * m,
            s = t[2] * m;
          C = t ? -t[0] : C, _ = e / a, S = (A + s) / a;
        } else _ = A / a, S = 0;
        if (s.remeasure && C > 0) {
          E = r.measureText(y);
          const t = 1e3 * E.width / n * a;
          if (C < t && this.isFontSubpixelAAEnabled) {
            const e = C / t;
            c = !0, r.save(), r.scale(e, 1), _ /= e;
          } else C !== t && (_ += (C - t) / 2e3 * n / a);
        }
        if (this.contentVisible && (i.isInFont || s.missingFile)) if (f && !w) r.fillText(y, _, S), this.dependencyTracker?.recordCharacterBBox(t, r, E ? {
          bbox: null
        } : s, n / a, _, S, () => E ?? r.measureText(y));else if (this.paintChar(t, y, _, S, b, v), w) {
          const e = _ + n * w.offset.x / a,
            i = S - n * w.offset.y / a;
          this.paintChar(t, w.fontChar, e, i, b, v);
        }
        A += u ? C * m - d * h : C * m + d * h, c && r.restore();
      }
      u ? i.y -= A : i.x += A * c, r.restore(), this.compose(), this.dependencyTracker?.recordShowTextOperation(t);
    }
    showType3Text(t, e) {
      const i = this.ctx,
        s = this.current,
        n = s.font,
        r = s.fontSize,
        a = s.fontDirection,
        l = n.vertical ? 1 : -1,
        h = s.charSpacing,
        c = s.wordSpacing,
        d = s.textHScale * a,
        u = s.fontMatrix || o,
        p = e.length;
      let g, m, f, b;
      if (3 === s.textRenderingMode || 0 === r) return;
      this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null, i.save(), s.textMatrix && i.transform(...s.textMatrix), i.translate(s.x, s.y + s.textRise), i.scale(d, a);
      const v = this.dependencyTracker;
      for (this.dependencyTracker = v ? new Te(v, t) : null, g = 0; g < p; ++g) {
        if (m = e[g], "number" == typeof m) {
          b = l * m * r / 1e3, this.ctx.translate(b, 0), s.x += b * d;
          continue;
        }
        const t = (m.isSpace ? c : 0) + h,
          a = n.charProcOperatorList[m.operatorListId];
        a ? this.contentVisible && (this.save(), i.scale(r, r), i.transform(...u), this.executeOperatorList(a), this.restore()) : _(`Type3 character "${m.operatorListId}" is not available.`);
        const o = [m.width, 0];
        z.applyTransform(o, u), f = o[0] * r + t, i.translate(f, 0), s.x += f * d;
      }
      i.restore(), v && (this.dependencyTracker = v);
    }
    setCharWidth(t, e, i) {}
    setCharWidthAndBounds(t, e, i, s, n, r, a) {
      const o = new Path2D();
      o.rect(s, n, r - s, a - n), this.ctx.clip(o), this.dependencyTracker?.recordBBox(t, this.ctx, s, r, n, a).recordClipBox(t, this.ctx, s, r, n, a), this.endPath(t);
    }
    getColorN_Pattern(t, e) {
      let i;
      if ("TilingPattern" === e[0]) {
        const t = this.baseTransform || ut(this.ctx),
          s = {
            createCanvasGraphics: (t, e) => new hi(t, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
              optionalContentConfig: this.optionalContentConfig,
              markedContentStack: this.markedContentStack
            }, void 0, void 0, this.dependencyTracker ? new Te(this.dependencyTracker, e, !0) : null)
          };
        i = new Ge(e, this.ctx, s, t);
      } else i = this._getPattern(t, e[1], e[2]);
      return i;
    }
    setStrokeColorN(t, ...e) {
      this.dependencyTracker?.recordSimpleData("strokeColor", t), this.current.strokeColor = this.getColorN_Pattern(t, e), this.current.patternStroke = !0;
    }
    setFillColorN(t, ...e) {
      this.dependencyTracker?.recordSimpleData("fillColor", t), this.current.fillColor = this.getColorN_Pattern(t, e), this.current.patternFill = !0;
    }
    setStrokeRGBColor(t, e) {
      this.dependencyTracker?.recordSimpleData("strokeColor", t), this.ctx.strokeStyle = this.current.strokeColor = e, this.current.patternStroke = !1;
    }
    setStrokeTransparent(t) {
      this.dependencyTracker?.recordSimpleData("strokeColor", t), this.ctx.strokeStyle = this.current.strokeColor = "transparent", this.current.patternStroke = !1;
    }
    setFillRGBColor(t, e) {
      this.dependencyTracker?.recordSimpleData("fillColor", t), this.ctx.fillStyle = this.current.fillColor = e, this.current.patternFill = !1;
    }
    setFillTransparent(t) {
      this.dependencyTracker?.recordSimpleData("fillColor", t), this.ctx.fillStyle = this.current.fillColor = "transparent", this.current.patternFill = !1;
    }
    _getPattern(t, e, i = null) {
      let s;
      return this.cachedPatterns.has(e) ? s = this.cachedPatterns.get(e) : (s = function (t) {
        switch (t[0]) {
          case "RadialAxial":
            return new ze(t);
          case "Mesh":
            return new $e(t);
          case "Dummy":
            return new Ve();
        }
        throw new Error(`Unknown IR type: ${t[0]}`);
      }(this.getObject(t, e)), this.cachedPatterns.set(e, s)), i && (s.matrix = i), s;
    }
    shadingFill(t, e) {
      if (!this.contentVisible) return;
      const i = this.ctx;
      this.save(t);
      const s = this._getPattern(t, e);
      i.fillStyle = s.getPattern(i, this, pt(i), Oe, t);
      const n = pt(i);
      if (n) {
        const {
            width: t,
            height: e
          } = i.canvas,
          s = Ke.slice();
        z.axialAlignedBoundingBox([0, 0, t, e], n, s);
        const [r, a, o, l] = s;
        this.ctx.fillRect(r, a, o - r, l - a);
      } else this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
      this.dependencyTracker?.resetBBox(t).recordFullPageBBox(t).recordDependencies(t, Re).recordDependencies(t, ke).recordOperation(t), this.compose(this.current.getClippedPathBoundingBox()), this.restore(t);
    }
    beginInlineImage() {
      S("Should not call beginInlineImage");
    }
    beginImageData() {
      S("Should not call beginImageData");
    }
    paintFormXObjectBegin(t, e, i) {
      if (this.contentVisible && (this.save(t), this.baseTransformStack.push(this.baseTransform), e && this.transform(t, ...e), this.baseTransform = ut(this.ctx), i)) {
        z.axialAlignedBoundingBox(i, this.baseTransform, this.current.minMax);
        const [e, s, n, r] = i,
          a = new Path2D();
        a.rect(e, s, n - e, r - s), this.ctx.clip(a), this.dependencyTracker?.recordClipBox(t, this.ctx, e, n, s, r), this.endPath(t);
      }
    }
    paintFormXObjectEnd(t) {
      this.contentVisible && (this.restore(t), this.baseTransform = this.baseTransformStack.pop());
    }
    beginGroup(t, e) {
      if (!this.contentVisible) return;
      this.save(t), this.inSMaskMode && (this.endSMaskMode(), this.current.activeSMask = null);
      const i = this.ctx;
      e.isolated || A("TODO: Support non-isolated groups."), e.knockout && _("Knockout groups not supported.");
      const s = ut(i);
      if (e.matrix && i.transform(...e.matrix), !e.bbox) throw new Error("Bounding box is required.");
      let n = Ke.slice();
      z.axialAlignedBoundingBox(e.bbox, ut(i), n);
      const r = [0, 0, i.canvas.width, i.canvas.height];
      n = z.intersect(n, r) || [0, 0, 0, 0];
      const a = Math.floor(n[0]),
        o = Math.floor(n[1]),
        l = Math.max(Math.ceil(n[2]) - a, 1),
        h = Math.max(Math.ceil(n[3]) - o, 1);
      this.current.startNewPathAndClipBox([0, 0, l, h]);
      let c = "groupAt" + this.groupLevel;
      e.smask && (c += "_smask_" + this.smaskCounter++ % 2);
      const d = this.cachedCanvases.getCanvas(c, l, h),
        u = d.context;
      u.translate(-a, -o), u.transform(...s);
      let p = new Path2D();
      const [g, m, f, b] = e.bbox;
      if (p.rect(g, m, f - g, b - m), e.matrix) {
        const t = new Path2D();
        t.addPath(p, new DOMMatrix(e.matrix)), p = t;
      }
      u.clip(p), e.smask && this.smaskStack.push({
        canvas: d.canvas,
        context: u,
        offsetX: a,
        offsetY: o,
        subtype: e.smask.subtype,
        backdrop: e.smask.backdrop,
        transferMap: e.smask.transferMap || null,
        startTransformInverse: null
      }), e.smask && !this.dependencyTracker || (i.setTransform(1, 0, 0, 1, 0, 0), i.translate(a, o), i.save()), ii(i, u), this.ctx = u, this.dependencyTracker?.inheritSimpleDataAsFutureForcedDependencies(["fillAlpha", "strokeAlpha", "globalCompositeOperation"]).pushBaseTransform(i), this.setGState(t, [["BM", "source-over"], ["ca", 1], ["CA", 1]]), this.groupStack.push(i), this.groupLevel++;
    }
    endGroup(t, e) {
      if (!this.contentVisible) return;
      this.groupLevel--;
      const i = this.ctx,
        s = this.groupStack.pop();
      if (this.ctx = s, this.ctx.imageSmoothingEnabled = !1, this.dependencyTracker?.popBaseTransform(), e.smask) this.tempSMask = this.smaskStack.pop(), this.restore(t), this.dependencyTracker && this.ctx.restore();else {
        this.ctx.restore();
        const e = ut(this.ctx);
        this.restore(t), this.ctx.save(), this.ctx.setTransform(...e);
        const s = Ke.slice();
        z.axialAlignedBoundingBox([0, 0, i.canvas.width, i.canvas.height], e, s), this.ctx.drawImage(i.canvas, 0, 0), this.ctx.restore(), this.compose(s);
      }
    }
    beginAnnotation(t, e, i, s, n, r) {
      if (this.#ys(), si(this.ctx), this.ctx.save(), this.save(t), this.baseTransform && this.ctx.setTransform(...this.baseTransform), i) {
        const n = i[2] - i[0],
          a = i[3] - i[1];
        if (r && this.annotationCanvasMap) {
          (s = s.slice())[4] -= i[0], s[5] -= i[1], (i = i.slice())[0] = i[1] = 0, i[2] = n, i[3] = a, z.singularValueDecompose2dScale(ut(this.ctx), Ye);
          const {
              viewportScale: t
            } = this,
            r = Math.ceil(n * this.outputScaleX * t),
            o = Math.ceil(a * this.outputScaleY * t);
          this.annotationCanvas = this.canvasFactory.create(r, o);
          const {
            canvas: l,
            context: h
          } = this.annotationCanvas;
          this.annotationCanvasMap.set(e, l), this.annotationCanvas.savedCtx = this.ctx, this.ctx = h, this.ctx.save(), this.ctx.setTransform(Ye[0], 0, 0, -Ye[1], 0, a * Ye[1]), si(this.ctx);
        } else {
          si(this.ctx), this.endPath(t);
          const e = new Path2D();
          e.rect(i[0], i[1], n, a), this.ctx.clip(e);
        }
      }
      this.current = new Ze(this.ctx.canvas.width, this.ctx.canvas.height), this.transform(t, ...s), this.transform(t, ...n);
    }
    endAnnotation(t) {
      this.annotationCanvas && (this.ctx.restore(), this.#ws(), this.ctx = this.annotationCanvas.savedCtx, delete this.annotationCanvas.savedCtx, delete this.annotationCanvas);
    }
    paintImageMaskXObject(t, e) {
      if (!this.contentVisible) return;
      const i = e.count;
      (e = this.getObject(t, e.data, e)).count = i;
      const s = this.ctx,
        n = this._createMaskCanvas(t, e),
        r = n.canvas;
      s.save(), s.setTransform(1, 0, 0, 1, 0, 0), s.drawImage(r, n.offsetX, n.offsetY), this.dependencyTracker?.resetBBox(t).recordBBox(t, this.ctx, n.offsetX, n.offsetX + r.width, n.offsetY, n.offsetY + r.height).recordOperation(t), s.restore(), this.compose();
    }
    paintImageMaskXObjectRepeat(t, e, i, s = 0, n = 0, r, a) {
      if (!this.contentVisible) return;
      e = this.getObject(t, e.data, e);
      const o = this.ctx;
      o.save();
      const l = ut(o);
      o.transform(i, s, n, r, 0, 0);
      const h = this._createMaskCanvas(t, e);
      o.setTransform(1, 0, 0, 1, h.offsetX - l[4], h.offsetY - l[5]), this.dependencyTracker?.resetBBox(t);
      for (let e = 0, c = a.length; e < c; e += 2) {
        const c = z.transform(l, [i, s, n, r, a[e], a[e + 1]]);
        o.drawImage(h.canvas, c[4], c[5]), this.dependencyTracker?.recordBBox(t, this.ctx, c[4], c[4] + h.canvas.width, c[5], c[5] + h.canvas.height);
      }
      o.restore(), this.compose(), this.dependencyTracker?.recordOperation(t);
    }
    paintImageMaskXObjectGroup(t, e) {
      if (!this.contentVisible) return;
      const i = this.ctx,
        s = this.current.fillColor,
        n = this.current.patternFill;
      this.dependencyTracker?.resetBBox(t).recordDependencies(t, Le);
      for (const r of e) {
        const {
            data: e,
            width: a,
            height: o,
            transform: l
          } = r,
          h = this.cachedCanvases.getCanvas("maskCanvas", a, o),
          c = h.context;
        c.save(), ei(c, this.getObject(t, e, r)), c.globalCompositeOperation = "source-in", c.fillStyle = n ? s.getPattern(c, this, pt(i), Be, t) : s, c.fillRect(0, 0, a, o), c.restore(), i.save(), i.transform(...l), i.scale(1, -1), Je(i, h.canvas, 0, 0, a, o, 0, -1, 1, 1), this.dependencyTracker?.recordBBox(t, i, 0, a, 0, o), i.restore();
      }
      this.compose(), this.dependencyTracker?.recordOperation(t);
    }
    paintImageXObject(t, e) {
      if (!this.contentVisible) return;
      const i = this.getObject(t, e);
      i ? this.paintInlineImageXObject(t, i) : _("Dependent image isn't ready yet");
    }
    paintImageXObjectRepeat(t, e, i, s, n) {
      if (!this.contentVisible) return;
      const r = this.getObject(t, e);
      if (!r) return void _("Dependent image isn't ready yet");
      const a = r.width,
        o = r.height,
        l = [];
      for (let t = 0, e = n.length; t < e; t += 2) l.push({
        transform: [i, 0, 0, s, n[t], n[t + 1]],
        x: 0,
        y: 0,
        w: a,
        h: o
      });
      this.paintInlineImageXObjectGroup(t, r, l);
    }
    applyTransferMapsToCanvas(t) {
      return "none" !== this.current.transferMaps && (t.filter = this.current.transferMaps, t.drawImage(t.canvas, 0, 0), t.filter = "none"), t.canvas;
    }
    applyTransferMapsToBitmap(t) {
      if ("none" === this.current.transferMaps) return t.bitmap;
      const {
          bitmap: e,
          width: i,
          height: s
        } = t,
        n = this.cachedCanvases.getCanvas("inlineImage", i, s),
        r = n.context;
      return r.filter = this.current.transferMaps, r.drawImage(e, 0, 0), r.filter = "none", n.canvas;
    }
    paintInlineImageXObject(t, e) {
      if (!this.contentVisible) return;
      const i = e.width,
        s = e.height,
        n = this.ctx;
      this.save(t);
      const {
        filter: r
      } = n;
      let a;
      if ("none" !== r && "" !== r && (n.filter = "none"), n.scale(1 / i, -1 / s), e.bitmap) a = this.applyTransferMapsToBitmap(e);else if ("function" == typeof HTMLElement && e instanceof HTMLElement || !e.data) a = e;else {
        const t = this.cachedCanvases.getCanvas("inlineImage", i, s).context;
        ti(t, e), a = this.applyTransferMapsToCanvas(t);
      }
      const o = this._scaleImage(a, pt(n));
      n.imageSmoothingEnabled = ni(ut(n), e.interpolate), this.dependencyTracker?.resetBBox(t).recordBBox(t, n, 0, i, -s, 0).recordDependencies(t, De).recordOperation(t), Je(n, o.img, 0, 0, o.paintWidth, o.paintHeight, 0, -s, i, s), this.compose(), this.restore(t);
    }
    paintInlineImageXObjectGroup(t, e, i) {
      if (!this.contentVisible) return;
      const s = this.ctx;
      let n;
      if (e.bitmap) n = e.bitmap;else {
        const t = e.width,
          i = e.height,
          s = this.cachedCanvases.getCanvas("inlineImage", t, i).context;
        ti(s, e), n = this.applyTransferMapsToCanvas(s);
      }
      this.dependencyTracker?.resetBBox(t);
      for (const e of i) s.save(), s.transform(...e.transform), s.scale(1, -1), Je(s, n, e.x, e.y, e.w, e.h, 0, -1, 1, 1), this.dependencyTracker?.recordBBox(t, s, 0, 1, -1, 0), s.restore();
      this.dependencyTracker?.recordOperation(t), this.compose();
    }
    paintSolidColorImageMask(t) {
      this.contentVisible && (this.dependencyTracker?.resetBBox(t).recordBBox(t, this.ctx, 0, 1, 0, 1).recordDependencies(t, ke).recordOperation(t), this.ctx.fillRect(0, 0, 1, 1), this.compose());
    }
    markPoint(t, e) {}
    markPointProps(t, e, i) {}
    beginMarkedContent(t, e) {
      this.dependencyTracker?.beginMarkedContent(t), this.markedContentStack.push({
        visible: !0
      });
    }
    beginMarkedContentProps(t, e, i) {
      this.dependencyTracker?.beginMarkedContent(t), "OC" === e ? this.markedContentStack.push({
        visible: this.optionalContentConfig.isVisible(i)
      }) : this.markedContentStack.push({
        visible: !0
      }), this.contentVisible = this.isContentVisible();
    }
    endMarkedContent(t) {
      this.dependencyTracker?.endMarkedContent(t), this.markedContentStack.pop(), this.contentVisible = this.isContentVisible();
    }
    beginCompat(t) {}
    endCompat(t) {}
    consumePath(t, e, i) {
      const s = this.current.isEmptyClip();
      this.pendingClip && this.current.updateClipFromPath(), this.pendingClip || this.compose(i);
      const n = this.ctx;
      this.pendingClip ? (s || (this.pendingClip === li ? n.clip(e, "evenodd") : n.clip(e)), this.pendingClip = null, this.dependencyTracker?.bboxToClipBoxDropOperation(t).recordFutureForcedDependency("clipPath", t)) : this.dependencyTracker?.recordOperation(t), this.current.startNewPathAndClipBox(this.current.clipBox);
    }
    getSinglePixelWidth() {
      if (!this._cachedGetSinglePixelWidth) {
        const t = ut(this.ctx);
        if (0 === t[1] && 0 === t[2]) this._cachedGetSinglePixelWidth = 1 / Math.min(Math.abs(t[0]), Math.abs(t[3]));else {
          const e = Math.abs(t[0] * t[3] - t[2] * t[1]),
            i = Math.hypot(t[0], t[2]),
            s = Math.hypot(t[1], t[3]);
          this._cachedGetSinglePixelWidth = Math.max(i, s) / e;
        }
      }
      return this._cachedGetSinglePixelWidth;
    }
    getScaleForStroking() {
      if (-1 === this._cachedScaleForStroking[0]) {
        const {
            lineWidth: t
          } = this.current,
          {
            a: e,
            b: i,
            c: s,
            d: n
          } = this.ctx.getTransform();
        let r, a;
        if (0 === i && 0 === s) {
          const i = Math.abs(e),
            s = Math.abs(n);
          if (i === s) {
            if (0 === t) r = a = 1 / i;else {
              const e = i * t;
              r = a = e < 1 ? 1 / e : 1;
            }
          } else if (0 === t) r = 1 / i, a = 1 / s;else {
            const e = i * t,
              n = s * t;
            r = e < 1 ? 1 / e : 1, a = n < 1 ? 1 / n : 1;
          }
        } else {
          const o = Math.abs(e * n - i * s),
            l = Math.hypot(e, i),
            h = Math.hypot(s, n);
          if (0 === t) r = h / o, a = l / o;else {
            const e = t * o;
            r = h > e ? h / e : 1, a = l > e ? l / e : 1;
          }
        }
        this._cachedScaleForStroking[0] = r, this._cachedScaleForStroking[1] = a;
      }
      return this._cachedScaleForStroking;
    }
    rescaleAndStroke(t, e) {
      const {
          ctx: i,
          current: {
            lineWidth: s
          }
        } = this,
        [n, r] = this.getScaleForStroking();
      if (n === r) return i.lineWidth = (s || 1) * n, void i.stroke(t);
      const a = i.getLineDash();
      e && i.save(), i.scale(n, r), Xe.a = 1 / n, Xe.d = 1 / r;
      const o = new Path2D();
      if (o.addPath(t, Xe), a.length > 0) {
        const t = Math.max(n, r);
        i.setLineDash(a.map(e => e / t)), i.lineDashOffset /= t;
      }
      i.lineWidth = s || 1, i.stroke(o), e && i.restore();
    }
    isContentVisible() {
      for (let t = this.markedContentStack.length - 1; t >= 0; t--) if (!this.markedContentStack[t].visible) return !1;
      return !0;
    }
  }