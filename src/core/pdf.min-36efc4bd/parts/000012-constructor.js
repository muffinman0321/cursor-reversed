constructor(t, e, i, s, n, {
    optionalContentConfig: r,
    markedContentStack: a = null
  }, o, l, h) {
    this.ctx = t;
    this.current = new CanvasExtraState(this.ctx.canvas.width, this.ctx.canvas.height);
    this.stateStack = [];
    this.pendingClip = null;
    this.pendingEOFill = !1;
    this.res = null;
    this.xobjs = null;
    this.commonObjs = e;
    this.objs = i;
    this.canvasFactory = s;
    this.filterFactory = n;
    this.groupStack = [];
    this.baseTransform = null;
    this.baseTransformStack = [];
    this.groupLevel = 0;
    this.smaskStack = [];
    this.smaskCounter = 0;
    this.tempSMask = null;
    this.suspendedCtx = null;
    this.contentVisible = !0;
    this.markedContentStack = a || [];
    this.optionalContentConfig = r;
    this.cachedCanvases = new CachedCanvases(this.canvasFactory);
    this.cachedPatterns = new Map();
    this.annotationCanvasMap = o;
    this.viewportScale = 1;
    this.outputScaleX = 1;
    this.outputScaleY = 1;
    this.pageColors = l;
    this._cachedScaleForStroking = [-1, 0];
    this._cachedGetSinglePixelWidth = null;
    this._cachedBitmapsMap = new Map();
    this.dependencyTracker = h ?? null;
  }
  getObject(t, e, i = null) {
    if ("string" == typeof e) {
      this.dependencyTracker?.recordNamedDependency(t, e);
      return e.startsWith("g_") ? this.commonObjs.get(e) : this.objs.get(e);
    }
    return i;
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
    this.ctx.fillStyle = s || "#ffffff";
    this.ctx.fillRect(0, 0, n, r);
    this.ctx.fillStyle = a;
    if (i) {
      const t = this.cachedCanvases.getCanvas("transparent", n, r);
      this.compositeCtx = this.ctx;
      this.transparentCanvas = t.canvas;
      this.ctx = t.context;
      this.ctx.save();
      this.ctx.transform(...getCurrentTransform(this.compositeCtx));
    }
    this.ctx.save();
    resetCtxToDefault(this.ctx);
    if (t) {
      this.ctx.transform(...t);
      this.outputScaleX = t[0];
      this.outputScaleY = t[0];
    }
    this.ctx.transform(...e.transform);
    this.viewportScale = e.scale;
    this.baseTransform = getCurrentTransform(this.ctx);
  }
  executeOperatorList(t, e, i, s, n) {
    const r = t.argsArray,
      a = t.fnArray;
    let o = e || 0;
    const l = r.length;
    if (l === o) return o;
    const h = l - o > 10 && "function" == typeof i,
      d = h ? Date.now() + 15 : 0;
    let c = 0;
    const u = this.commonObjs,
      p = this.objs;
    let g, m;
    for (;;) {
      if (void 0 !== s && o === s.nextBreakPoint) {
        s.breakIt(o, i);
        return o;
      }
      if (!n || n(o)) {
        g = a[o];
        m = r[o] ?? null;
        if (g !== k.dependency) null === m ? this[g](o) : this[g](o, ...m);else for (const t of m) {
          this.dependencyTracker?.recordNamedData(t, o);
          const e = t.startsWith("g_") ? u : p;
          if (!e.has(t)) {
            e.get(t, i);
            return o;
          }
        }
      }
      o++;
      if (o === l) return o;
      if (h && ++c > 10) {
        if (Date.now() > d) {
          i();
          return o;
        }
        c = 0;
      }
    }
  }
  #ys() {
    for (; this.stateStack.length || this.inSMaskMode;) this.restore();
    this.current.activeSMask = null;
    this.ctx.restore();
    if (this.transparentCanvas) {
      this.ctx = this.compositeCtx;
      this.ctx.save();
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.drawImage(this.transparentCanvas, 0, 0);
      this.ctx.restore();
      this.transparentCanvas = null;
    }
  }
  endDrawing() {
    this.#ys();
    this.cachedCanvases.clear();
    this.cachedPatterns.clear();
    for (const t of this._cachedBitmapsMap.values()) {
      for (const e of t.values()) "undefined" != typeof HTMLCanvasElement && e instanceof HTMLCanvasElement && (e.width = e.height = 0);
      t.clear();
    }
    this._cachedBitmapsMap.clear();
    this.#As();
  }
  #As() {
    if (this.pageColors) {
      const t = this.filterFactory.addHCMFilter(this.pageColors.foreground, this.pageColors.background);
      if ("none" !== t) {
        const e = this.ctx.filter;
        this.ctx.filter = t;
        this.ctx.drawImage(this.ctx.canvas, 0, 0);
        this.ctx.filter = e;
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
      d = "prescale1";
    for (; a > 2 && l > 1 || o > 2 && h > 1;) {
      let e = l,
        i = h;
      if (a > 2 && l > 1) {
        e = l >= 16384 ? Math.floor(l / 2) - 1 || 1 : Math.ceil(l / 2);
        a /= l / e;
      }
      if (o > 2 && h > 1) {
        i = h >= 16384 ? Math.floor(h / 2) - 1 || 1 : Math.ceil(h) / 2;
        o /= h / i;
      }
      n = this.cachedCanvases.getCanvas(d, e, i);
      r = n.context;
      r.clearRect(0, 0, e, i);
      r.drawImage(t, 0, 0, l, h, 0, 0, e, i);
      t = n.canvas;
      l = e;
      h = i;
      d = "prescale1" === d ? "prescale2" : "prescale1";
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
      o = getCurrentTransform(i);
    let l, h, d, c;
    if ((e.bitmap || e.data) && e.count > 1) {
      const i = e.bitmap || e.data.buffer;
      h = JSON.stringify(a ? o : [o.slice(0, 4), r]);
      l = this._cachedBitmapsMap.get(i);
      if (!l) {
        l = new Map();
        this._cachedBitmapsMap.set(i, l);
      }
      const s = l.get(h);
      if (s && !a) {
        const e = Math.round(Math.min(o[0], o[2]) + o[4]),
          i = Math.round(Math.min(o[1], o[3]) + o[5]);
        this.dependencyTracker?.recordDependencies(t, ft);
        return {
          canvas: s,
          offsetX: e,
          offsetY: i
        };
      }
      d = s;
    }
    if (!d) {
      c = this.cachedCanvases.getCanvas("maskCanvas", s, n);
      putBinaryImageMask(c.context, e);
    }
    let u = Util.transform(o, [1 / s, 0, 0, -1 / n, 0, 0]);
    u = Util.transform(u, [1, 0, 0, 1, 0, -n]);
    const p = _t.slice();
    Util.axialAlignedBoundingBox([0, 0, s, n], u, p);
    const [g, m, f, b] = p,
      w = Math.round(f - g) || 1,
      y = Math.round(b - m) || 1,
      A = this.cachedCanvases.getCanvas("fillCanvas", w, y),
      v = A.context,
      x = g,
      E = m;
    v.translate(-x, -E);
    v.transform(...u);
    if (!d) {
      d = this._scaleImage(c.canvas, getCurrentTransformInverse(v));
      d = d.img;
      l && a && l.set(h, d);
    }
    v.imageSmoothingEnabled = getImageSmoothingEnabled(getCurrentTransform(v), e.interpolate);
    drawImageAtIntegerCoords(v, d, 0, 0, d.width, d.height, 0, 0, s, n);
    v.globalCompositeOperation = "source-in";
    const C = Util.transform(getCurrentTransformInverse(v), [1, 0, 0, 1, -x, -E]);
    v.fillStyle = a ? r.getPattern(i, this, C, bt, t) : r;
    v.fillRect(0, 0, s, n);
    if (l && !a) {
      this.cachedCanvases.delete("fillCanvas");
      l.set(h, A.canvas);
    }
    this.dependencyTracker?.recordDependencies(t, ft);
    return {
      canvas: A.canvas,
      offsetX: Math.round(x),
      offsetY: Math.round(E)
    };
  }
  setLineWidth(t, e) {
    this.dependencyTracker?.recordSimpleData("lineWidth", t);
    e !== this.current.lineWidth && (this._cachedScaleForStroking[0] = -1);
    this.current.lineWidth = e;
    this.ctx.lineWidth = e;
  }
  setLineCap(t, e) {
    this.dependencyTracker?.recordSimpleData("lineCap", t);
    this.ctx.lineCap = St[e];
  }
  setLineJoin(t, e) {
    this.dependencyTracker?.recordSimpleData("lineJoin", t);
    this.ctx.lineJoin = Tt[e];
  }
  setMiterLimit(t, e) {
    this.dependencyTracker?.recordSimpleData("miterLimit", t);
    this.ctx.miterLimit = e;
  }
  setDash(t, e, i) {
    this.dependencyTracker?.recordSimpleData("dash", t);
    const s = this.ctx;
    if (void 0 !== s.setLineDash) {
      s.setLineDash(e);
      s.lineDashOffset = i;
    }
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
        this.dependencyTracker?.recordSimpleData("strokeAlpha", t);
        this.current.strokeAlpha = s;
        break;
      case "ca":
        this.dependencyTracker?.recordSimpleData("fillAlpha", t);
        this.ctx.globalAlpha = this.current.fillAlpha = s;
        break;
      case "BM":
        this.dependencyTracker?.recordSimpleData("globalCompositeOperation", t);
        this.ctx.globalCompositeOperation = s;
        break;
      case "SMask":
        this.dependencyTracker?.recordSimpleData("SMask", t);
        this.current.activeSMask = s ? this.tempSMask : null;
        this.tempSMask = null;
        this.checkSMaskState();
        break;
      case "TR":
        this.dependencyTracker?.recordSimpleData("filter", t);
        this.ctx.filter = this.current.transferMaps = this.filterFactory.addFilter(s);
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
    r.setTransform(this.suspendedCtx.getTransform());
    copyCtxState(this.suspendedCtx, r);
    !function mirrorContextOperations(t, e) {
      if (t._removeMirroring) throw new Error("Context is already forwarding operations.");
      t.__originalSave = t.save;
      t.__originalRestore = t.restore;
      t.__originalRotate = t.rotate;
      t.__originalScale = t.scale;
      t.__originalTranslate = t.translate;
      t.__originalTransform = t.transform;
      t.__originalSetTransform = t.setTransform;
      t.__originalResetTransform = t.resetTransform;
      t.__originalClip = t.clip;
      t.__originalMoveTo = t.moveTo;
      t.__originalLineTo = t.lineTo;
      t.__originalBezierCurveTo = t.bezierCurveTo;
      t.__originalRect = t.rect;
      t.__originalClosePath = t.closePath;
      t.__originalBeginPath = t.beginPath;
      t._removeMirroring = () => {
        t.save = t.__originalSave;
        t.restore = t.__originalRestore;
        t.rotate = t.__originalRotate;
        t.scale = t.__originalScale;
        t.translate = t.__originalTranslate;
        t.transform = t.__originalTransform;
        t.setTransform = t.__originalSetTransform;
        t.resetTransform = t.__originalResetTransform;
        t.clip = t.__originalClip;
        t.moveTo = t.__originalMoveTo;
        t.lineTo = t.__originalLineTo;
        t.bezierCurveTo = t.__originalBezierCurveTo;
        t.rect = t.__originalRect;
        t.closePath = t.__originalClosePath;
        t.beginPath = t.__originalBeginPath;
        delete t._removeMirroring;
      };
      t.save = function () {
        e.save();
        this.__originalSave();
      };
      t.restore = function () {
        e.restore();
        this.__originalRestore();
      };
      t.translate = function (t, i) {
        e.translate(t, i);
        this.__originalTranslate(t, i);
      };
      t.scale = function (t, i) {
        e.scale(t, i);
        this.__originalScale(t, i);
      };
      t.transform = function (t, i, s, n, r, a) {
        e.transform(t, i, s, n, r, a);
        this.__originalTransform(t, i, s, n, r, a);
      };
      t.setTransform = function (t, i, s, n, r, a) {
        e.setTransform(t, i, s, n, r, a);
        this.__originalSetTransform(t, i, s, n, r, a);
      };
      t.resetTransform = function () {
        e.resetTransform();
        this.__originalResetTransform();
      };
      t.rotate = function (t) {
        e.rotate(t);
        this.__originalRotate(t);
      };
      t.clip = function (t) {
        e.clip(t);
        this.__originalClip(t);
      };
      t.moveTo = function (t, i) {
        e.moveTo(t, i);
        this.__originalMoveTo(t, i);
      };
      t.lineTo = function (t, i) {
        e.lineTo(t, i);
        this.__originalLineTo(t, i);
      };
      t.bezierCurveTo = function (t, i, s, n, r, a) {
        e.bezierCurveTo(t, i, s, n, r, a);
        this.__originalBezierCurveTo(t, i, s, n, r, a);
      };
      t.rect = function (t, i, s, n) {
        e.rect(t, i, s, n);
        this.__originalRect(t, i, s, n);
      };
      t.closePath = function () {
        e.closePath();
        this.__originalClosePath();
      };
      t.beginPath = function () {
        e.beginPath();
        this.__originalBeginPath();
      };
    }(r, this.suspendedCtx);
    this.setGState(t, [["BM", "source-over"]]);
  }
  endSMaskMode() {
    if (!this.inSMaskMode) throw new Error("endSMaskMode called while not in smask mode");
    this.ctx._removeMirroring();
    copyCtxState(this.ctx, this.suspendedCtx);
    this.ctx = this.suspendedCtx;
    this.suspendedCtx = null;
  }
  compose(t) {
    if (!this.current.activeSMask) return;
    if (t) {
      t[0] = Math.floor(t[0]);
      t[1] = Math.floor(t[1]);
      t[2] = Math.ceil(t[2]);
      t[3] = Math.ceil(t[3]);
    } else t = [0, 0, this.ctx.canvas.width, this.ctx.canvas.height];
    const e = this.current.activeSMask,
      i = this.suspendedCtx;
    this.composeSMask(i, e, this.ctx, t);
    this.ctx.save();
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    this.ctx.restore();
  }
  composeSMask(t, e, i, s) {
    const n = s[0],
      r = s[1],
      a = s[2] - n,
      o = s[3] - r;
    if (0 !== a && 0 !== o) {
      this.genericComposeSMask(e.context, i, a, o, e.subtype, e.backdrop, e.transferMap, n, r, e.offsetX, e.offsetY);
      t.save();
      t.globalAlpha = 1;
      t.globalCompositeOperation = "source-over";
      t.setTransform(1, 0, 0, 1, 0, 0);
      t.drawImage(i.canvas, 0, 0);
      t.restore();
    }
  }
  genericComposeSMask(t, e, i, s, n, r, a, o, l, h, d) {
    let c = t.canvas,
      u = o - h,
      p = l - d;
    if (r) if (u < 0 || p < 0 || u + i > c.width || p + s > c.height) {
      const t = this.cachedCanvases.getCanvas("maskExtension", i, s),
        e = t.context;
      e.drawImage(c, -u, -p);
      e.globalCompositeOperation = "destination-atop";
      e.fillStyle = r;
      e.fillRect(0, 0, i, s);
      e.globalCompositeOperation = "source-over";
      c = t.canvas;
      u = p = 0;
    } else {
      t.save();
      t.globalAlpha = 1;
      t.setTransform(1, 0, 0, 1, 0, 0);
      const e = new Path2D();
      e.rect(u, p, i, s);
      t.clip(e);
      t.globalCompositeOperation = "destination-atop";
      t.fillStyle = r;
      t.fillRect(u, p, i, s);
      t.restore();
    }
    e.save();
    e.globalAlpha = 1;
    e.setTransform(1, 0, 0, 1, 0, 0);
    "Alpha" === n && a ? e.filter = this.filterFactory.addAlphaFilter(a) : "Luminosity" === n && (e.filter = this.filterFactory.addLuminosityFilter(a));
    const g = new Path2D();
    g.rect(o, l, i, s);
    e.clip(g);
    e.globalCompositeOperation = "destination-in";
    e.drawImage(c, u, p, i, s, o, l, i, s);
    e.restore();
  }
  save(t) {
    this.inSMaskMode && copyCtxState(this.ctx, this.suspendedCtx);
    this.ctx.save();
    const e = this.current;
    this.stateStack.push(e);
    this.current = e.clone();
    this.dependencyTracker?.save(t);
  }
  restore(t) {
    this.dependencyTracker?.restore(t);
    if (0 !== this.stateStack.length) {
      this.current = this.stateStack.pop();
      this.ctx.restore();
      this.inSMaskMode && copyCtxState(this.suspendedCtx, this.ctx);
      this.checkSMaskState();
      this.pendingClip = null;
      this._cachedScaleForStroking[0] = -1;
      this._cachedGetSinglePixelWidth = null;
    } else this.inSMaskMode && this.endSMaskMode();
  }
  transform(t, e, i, s, n, r, a) {
    this.dependencyTracker?.recordIncrementalData("transform", t);
    this.ctx.transform(e, i, s, n, r, a);
    this._cachedScaleForStroking[0] = -1;
    this._cachedGetSinglePixelWidth = null;
  }
  constructPath(t, e, i, s) {
    let [n] = i;
    if (s) {
      if (null !== this.dependencyTracker) {
        const i = e === k.stroke ? this.current.lineWidth / 2 : 0;
        this.dependencyTracker.resetBBox(t).recordBBox(t, this.ctx, s[0] - i, s[2] + i, s[1] - i, s[3] + i).recordDependencies(t, ["transform"]);
      }
      if (!(n instanceof Path2D)) {
        const t = i[0] = new Path2D();
        for (let e = 0, i = n.length; e < i;) switch (n[e++]) {
          case P:
            t.moveTo(n[e++], n[e++]);
            break;
          case I:
            t.lineTo(n[e++], n[e++]);
            break;
          case F:
            t.bezierCurveTo(n[e++], n[e++], n[e++], n[e++], n[e++], n[e++]);
            break;
          case R:
            t.closePath();
            break;
          default:
            warn(`Unrecognized drawing path operator: ${n[e - 1]}`);
        }
        n = t;
      }
      Util.axialAlignedBoundingBox(s, getCurrentTransform(this.ctx), this.current.minMax);
      this[e](t, n);
      this._pathStartIdx = t;
    } else {
      n ||= i[0] = new Path2D();
      this[e](t, n);
    }
  }
  closePath(t) {
    this.ctx.closePath();
  }
  stroke(t, e, i = !0) {
    const s = this.ctx,
      n = this.current.strokeColor;
    s.globalAlpha = this.current.strokeAlpha;
    if (this.contentVisible) if ("object" == typeof n && n?.getPattern) {
      const i = n.isModifyingCurrentTransform() ? s.getTransform() : null;
      s.save();
      s.strokeStyle = n.getPattern(s, this, getCurrentTransformInverse(s), wt, t);
      if (i) {
        const t = new Path2D();
        t.addPath(e, s.getTransform().invertSelf().multiplySelf(i));
        e = t;
      }
      this.rescaleAndStroke(e, !1);
      s.restore();
    } else this.rescaleAndStroke(e, !0);
    this.dependencyTracker?.recordDependencies(t, dt);
    i && this.consumePath(t, e, this.current.getClippedPathBoundingBox(wt, getCurrentTransform(this.ctx)));
    s.globalAlpha = this.current.fillAlpha;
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
      this.dependencyTracker?.save(t);
      s.save();
      s.fillStyle = n.getPattern(s, this, getCurrentTransformInverse(s), bt, t);
      if (i) {
        const t = new Path2D();
        t.addPath(e, s.getTransform().invertSelf().multiplySelf(i));
        e = t;
      }
      r = !0;
    }
    const a = this.current.getClippedPathBoundingBox();
    if (this.contentVisible && null !== a) if (this.pendingEOFill) {
      s.fill(e, "evenodd");
      this.pendingEOFill = !1;
    } else s.fill(e);
    this.dependencyTracker?.recordDependencies(t, ct);
    if (r) {
      s.restore();
      this.dependencyTracker?.restore(t);
    }
    i && this.consumePath(t, e, a);
  }
  eoFill(t, e) {
    this.pendingEOFill = !0;
    this.fill(t, e);
  }
  fillStroke(t, e) {
    this.fill(t, e, !1);
    this.stroke(t, e, !1);
    this.consumePath(t, e);
  }
  eoFillStroke(t, e) {
    this.pendingEOFill = !0;
    this.fillStroke(t, e);
  }
  closeFillStroke(t, e) {
    this.fillStroke(t, e);
  }
  closeEOFillStroke(t, e) {
    this.pendingEOFill = !0;
    this.fillStroke(t, e);
  }
  endPath(t, e) {
    this.consumePath(t, e);
  }
  rawFillPath(t, e) {
    this.ctx.fill(e);
    this.dependencyTracker?.recordDependencies(t, pt).recordOperation(t);
  }
  clip(t) {
    this.dependencyTracker?.recordFutureForcedDependency("clipMode", t);
    this.pendingClip = Dt;
  }
  eoClip(t) {
    this.dependencyTracker?.recordFutureForcedDependency("clipMode", t);
    this.pendingClip = Mt;
  }
  beginText(t) {
    this.current.textMatrix = null;
    this.current.textMatrixScale = 1;
    this.current.x = this.current.lineX = 0;
    this.current.y = this.current.lineY = 0;
    this.dependencyTracker?.recordOpenMarker(t).resetIncrementalData("sameLineText").resetIncrementalData("moveText", t);
  }
  endText(t) {
    const e = this.pendingTextPaths,
      i = this.ctx;
    if (this.dependencyTracker) {
      const {
        dependencyTracker: i
      } = this;
      void 0 !== e && i.recordFutureForcedDependency("textClip", i.getOpenMarker()).recordFutureForcedDependency("textClip", t);
      i.recordCloseMarker(t);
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
    this.dependencyTracker?.recordSimpleData("charSpacing", t);
    this.current.charSpacing = e;
  }
  setWordSpacing(t, e) {
    this.dependencyTracker?.recordSimpleData("wordSpacing", t);
    this.current.wordSpacing = e;
  }
  setHScale(t, e) {
    this.dependencyTracker?.recordSimpleData("hScale", t);
    this.current.textHScale = e / 100;
  }
  setLeading(t, e) {
    this.dependencyTracker?.recordSimpleData("leading", t);
    this.current.leading = -e;
  }
  setFont(t, i, s) {
    this.dependencyTracker?.recordSimpleData("font", t).recordSimpleDataFromNamed("fontObj", i, t);
    const n = this.commonObjs.get(i),
      r = this.current;
    if (!n) throw new Error(`Can't find font for ${i}`);
    r.fontMatrix = n.fontMatrix || e;
    0 !== r.fontMatrix[0] && 0 !== r.fontMatrix[3] || warn("Invalid font matrix for font " + i);
    if (s < 0) {
      s = -s;
      r.fontDirection = -1;
    } else r.fontDirection = 1;
    this.current.font = n;
    this.current.fontSize = s;
    if (n.isType3Font) return;
    const a = n.loadedName || "sans-serif",
      o = n.systemFontInfo?.css || `"${a}", ${n.fallbackName}`;
    let l = "normal";
    n.black ? l = "900" : n.bold && (l = "bold");
    const h = n.italic ? "italic" : "normal";
    let d = s;
    s < 16 ? d = 16 : s > 100 && (d = 100);
    this.current.fontSizeScale = s / d;
    this.ctx.font = `${h} ${l} ${d}px ${o}`;
  }
  setTextRenderingMode(t, e) {
    this.dependencyTracker?.recordSimpleData("textRenderingMode", t);
    this.current.textRenderingMode = e;
  }
  setTextRise(t, e) {
    this.dependencyTracker?.recordSimpleData("textRise", t);
    this.current.textRise = e;
  }
  moveText(t, e, i) {
    this.dependencyTracker?.resetIncrementalData("sameLineText").recordIncrementalData("moveText", t);
    this.current.x = this.current.lineX += e;
    this.current.y = this.current.lineY += i;
  }
  setLeadingMoveText(t, e, i) {
    this.setLeading(t, -i);
    this.moveText(t, e, i);
  }
  setTextMatrix(t, e) {
    this.dependencyTracker?.recordSimpleData("textMatrix", t);
    const {
      current: i
    } = this;
    i.textMatrix = e;
    i.textMatrixScale = Math.hypot(e[0], e[1]);
    i.x = i.lineX = 0;
    i.y = i.lineY = 0;
  }
  nextLine(t) {
    this.moveText(t, 0, this.current.leading);
    this.dependencyTracker?.recordIncrementalData("moveText", this.dependencyTracker.getSimpleIndex("leading") ?? t);
  }
  #vs(t, e, i) {
    const s = new Path2D();
    s.addPath(t, new DOMMatrix(i).invertSelf().multiplySelf(e));
    return s;
  }
  paintChar(t, e, i, s, n, r) {
    const a = this.ctx,
      o = this.current,
      l = o.font,
      h = o.textRenderingMode,
      d = o.fontSize / o.fontSizeScale,
      c = h & A,
      u = !!(h & v),
      p = o.patternFill && !l.missingFile,
      g = o.patternStroke && !l.missingFile;
    let m;
    (l.disableFontFace || u || p || g) && !l.missingFile && (m = l.getPathGenerator(this.commonObjs, e));
    if (m && (l.disableFontFace || p || g)) {
      a.save();
      a.translate(i, s);
      a.scale(d, -d);
      this.dependencyTracker?.recordCharacterBBox(t, a, l);
      let e;
      if (c === f || c === w) if (n) {
        e = a.getTransform();
        a.setTransform(...n);
        const t = this.#vs(m, e, n);
        a.fill(t);
      } else a.fill(m);
      if (c === b || c === w) if (r) {
        e ||= a.getTransform();
        a.setTransform(...r);
        const {
            a: t,
            b: i,
            c: s,
            d: n
          } = e,
          o = Util.inverseTransform(r),
          l = Util.transform([t, i, s, n, 0, 0], o);
        Util.singularValueDecompose2dScale(l, Ct);
        a.lineWidth *= Math.max(Ct[0], Ct[1]) / d;
        a.stroke(this.#vs(m, e, r));
      } else {
        a.lineWidth /= d;
        a.stroke(m);
      }
      a.restore();
    } else {
      if (c === f || c === w) {
        a.fillText(e, i, s);
        this.dependencyTracker?.recordCharacterBBox(t, a, l, d, i, s, () => a.measureText(e));
      }
      if (c === b || c === w) {
        this.dependencyTracker && this.dependencyTracker?.recordCharacterBBox(t, a, l, d, i, s, () => a.measureText(e)).recordDependencies(t, dt);
        a.strokeText(e, i, s);
      }
    }
    if (u) {
      (this.pendingTextPaths ||= []).push({
        transform: getCurrentTransform(a),
        x: i,
        y: s,
        fontSize: d,
        path: m
      });
      this.dependencyTracker?.recordCharacterBBox(t, a, l, d, i, s);
    }
  }
  get isFontSubpixelAAEnabled() {
    const {
      context: t
    } = this.cachedCanvases.getCanvas("isFontSubpixelAAEnabled", 10, 10);
    t.scale(1.5, 1);
    t.fillText("I", 0, 10);
    const e = t.getImageData(0, 0, 10, 10).data;
    let i = !1;
    for (let t = 3; t < e.length; t += 4) if (e[t] > 0 && e[t] < 255) {
      i = !0;
      break;
    }
    return shadow(this, "isFontSubpixelAAEnabled", i);
  }
  showText(t, e) {
    if (this.dependencyTracker) {
      this.dependencyTracker.recordDependencies(t, gt).resetBBox(t);
      this.current.textRenderingMode & v && this.dependencyTracker.recordFutureForcedDependency("textClip", t).inheritPendingDependenciesAsFutureForcedDependencies();
    }
    const i = this.current,
      s = i.font;
    if (s.isType3Font) {
      this.showType3Text(t, e);
      this.dependencyTracker?.recordShowTextOperation(t);
      return;
    }
    const n = i.fontSize;
    if (0 === n) {
      this.dependencyTracker?.recordOperation(t);
      return;
    }
    const r = this.ctx,
      a = i.fontSizeScale,
      o = i.charSpacing,
      l = i.wordSpacing,
      h = i.fontDirection,
      d = i.textHScale * h,
      c = e.length,
      u = s.vertical,
      p = u ? 1 : -1,
      g = s.defaultVMetrics,
      m = n * i.fontMatrix[0],
      y = i.textRenderingMode === f && !s.disableFontFace && !i.patternFill;
    r.save();
    i.textMatrix && r.transform(...i.textMatrix);
    r.translate(i.x, i.y + i.textRise);
    h > 0 ? r.scale(d, -1) : r.scale(d, 1);
    let x, E;
    if (i.patternFill) {
      r.save();
      const e = i.fillColor.getPattern(r, this, getCurrentTransformInverse(r), bt, t);
      x = getCurrentTransform(r);
      r.restore();
      r.fillStyle = e;
    }
    if (i.patternStroke) {
      r.save();
      const e = i.strokeColor.getPattern(r, this, getCurrentTransformInverse(r), wt, t);
      E = getCurrentTransform(r);
      r.restore();
      r.strokeStyle = e;
    }
    let C = i.lineWidth;
    const _ = i.textMatrixScale;
    if (0 === _ || 0 === C) {
      const t = i.textRenderingMode & A;
      t !== b && t !== w || (C = this.getSinglePixelWidth());
    } else C /= _;
    if (1 !== a) {
      r.scale(a, a);
      C /= a;
    }
    r.lineWidth = C;
    if (s.isInvalidPDFjsFont) {
      const s = [];
      let n = 0;
      for (const t of e) {
        s.push(t.unicode);
        n += t.width;
      }
      const a = s.join("");
      r.fillText(a, 0, 0);
      if (null !== this.dependencyTracker) {
        const e = r.measureText(a);
        this.dependencyTracker.recordBBox(t, this.ctx, -e.actualBoundingBoxLeft, e.actualBoundingBoxRight, -e.actualBoundingBoxAscent, e.actualBoundingBoxDescent).recordShowTextOperation(t);
      }
      i.x += n * m * d;
      r.restore();
      this.compose();
      return;
    }
    let S,
      T = 0;
    for (S = 0; S < c; ++S) {
      const i = e[S];
      if ("number" == typeof i) {
        T += p * i * n / 1e3;
        continue;
      }
      let d = !1;
      const c = (i.isSpace ? l : 0) + o,
        f = i.fontChar,
        b = i.accent;
      let w,
        A,
        v,
        C = i.width;
      if (u) {
        const t = i.vmetric || g,
          e = -(i.vmetric ? t[1] : .5 * C) * m,
          s = t[2] * m;
        C = t ? -t[0] : C;
        w = e / a;
        A = (T + s) / a;
      } else {
        w = T / a;
        A = 0;
      }
      if (s.remeasure && C > 0) {
        v = r.measureText(f);
        const t = 1e3 * v.width / n * a;
        if (C < t && this.isFontSubpixelAAEnabled) {
          const e = C / t;
          d = !0;
          r.save();
          r.scale(e, 1);
          w /= e;
        } else C !== t && (w += (C - t) / 2e3 * n / a);
      }
      if (this.contentVisible && (i.isInFont || s.missingFile)) if (y && !b) {
        r.fillText(f, w, A);
        this.dependencyTracker?.recordCharacterBBox(t, r, v ? {
          bbox: null
        } : s, n / a, w, A, () => v ?? r.measureText(f));
      } else {
        this.paintChar(t, f, w, A, x, E);
        if (b) {
          const e = w + n * b.offset.x / a,
            i = A - n * b.offset.y / a;
          this.paintChar(t, b.fontChar, e, i, x, E);
        }
      }
      T += u ? C * m - c * h : C * m + c * h;
      d && r.restore();
    }
    u ? i.y -= T : i.x += T * d;
    r.restore();
    this.compose();
    this.dependencyTracker?.recordShowTextOperation(t);
  }
  showType3Text(t, i) {
    const s = this.ctx,
      n = this.current,
      r = n.font,
      a = n.fontSize,
      o = n.fontDirection,
      l = r.vertical ? 1 : -1,
      h = n.charSpacing,
      d = n.wordSpacing,
      c = n.textHScale * o,
      u = n.fontMatrix || e,
      p = i.length;
    let g, m, f, b;
    if (n.textRenderingMode === y || 0 === a) return;
    this._cachedScaleForStroking[0] = -1;
    this._cachedGetSinglePixelWidth = null;
    s.save();
    n.textMatrix && s.transform(...n.textMatrix);
    s.translate(n.x, n.y + n.textRise);
    s.scale(c, o);
    const w = this.dependencyTracker;
    this.dependencyTracker = w ? new CanvasNestedDependencyTracker(w, t) : null;
    for (g = 0; g < p; ++g) {
      m = i[g];
      if ("number" == typeof m) {
        b = l * m * a / 1e3;
        this.ctx.translate(b, 0);
        n.x += b * c;
        continue;
      }
      const t = (m.isSpace ? d : 0) + h,
        e = r.charProcOperatorList[m.operatorListId];
      if (e) {
        if (this.contentVisible) {
          this.save();
          s.scale(a, a);
          s.transform(...u);
          this.executeOperatorList(e);
          this.restore();
        }
      } else warn(`Type3 character "${m.operatorListId}" is not available.`);
      const o = [m.width, 0];
      Util.applyTransform(o, u);
      f = o[0] * a + t;
      s.translate(f, 0);
      n.x += f * c;
    }
    s.restore();
    w && (this.dependencyTracker = w);
  }
  setCharWidth(t, e, i) {}
  setCharWidthAndBounds(t, e, i, s, n, r, a) {
    const o = new Path2D();
    o.rect(s, n, r - s, a - n);
    this.ctx.clip(o);
    this.dependencyTracker?.recordBBox(t, this.ctx, s, r, n, a).recordClipBox(t, this.ctx, s, r, n, a);
    this.endPath(t);
  }
  getColorN_Pattern(t, e) {
    let i;
    if ("TilingPattern" === e[0]) {
      const t = this.baseTransform || getCurrentTransform(this.ctx),
        s = {
          createCanvasGraphics: (t, e) => new CanvasGraphics(t, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
            optionalContentConfig: this.optionalContentConfig,
            markedContentStack: this.markedContentStack
          }, void 0, void 0, this.dependencyTracker ? new CanvasNestedDependencyTracker(this.dependencyTracker, e, !0) : null)
        };
      i = new TilingPattern(e, this.ctx, s, t);
    } else i = this._getPattern(t, e[1], e[2]);
    return i;
  }
  setStrokeColorN(t, ...e) {
    this.dependencyTracker?.recordSimpleData("strokeColor", t);
    this.current.strokeColor = this.getColorN_Pattern(t, e);
    this.current.patternStroke = !0;
  }
  setFillColorN(t, ...e) {
    this.dependencyTracker?.recordSimpleData("fillColor", t);
    this.current.fillColor = this.getColorN_Pattern(t, e);
    this.current.patternFill = !0;
  }
  setStrokeRGBColor(t, e) {
    this.dependencyTracker?.recordSimpleData("strokeColor", t);
    this.ctx.strokeStyle = this.current.strokeColor = e;
    this.current.patternStroke = !1;
  }
  setStrokeTransparent(t) {
    this.dependencyTracker?.recordSimpleData("strokeColor", t);
    this.ctx.strokeStyle = this.current.strokeColor = "transparent";
    this.current.patternStroke = !1;
  }
  setFillRGBColor(t, e) {
    this.dependencyTracker?.recordSimpleData("fillColor", t);
    this.ctx.fillStyle = this.current.fillColor = e;
    this.current.patternFill = !1;
  }
  setFillTransparent(t) {
    this.dependencyTracker?.recordSimpleData("fillColor", t);
    this.ctx.fillStyle = this.current.fillColor = "transparent";
    this.current.patternFill = !1;
  }
  _getPattern(t, e, i = null) {
    let s;
    if (this.cachedPatterns.has(e)) s = this.cachedPatterns.get(e);else {
      s = function getShadingPattern(t) {
        switch (t[0]) {
          case "RadialAxial":
            return new RadialAxialShadingPattern(t);
          case "Mesh":
            return new MeshShadingPattern(t);
          case "Dummy":
            return new DummyShadingPattern();
        }
        throw new Error(`Unknown IR type: ${t[0]}`);
      }(this.getObject(t, e));
      this.cachedPatterns.set(e, s);
    }
    i && (s.matrix = i);
    return s;
  }
  shadingFill(t, e) {
    if (!this.contentVisible) return;
    const i = this.ctx;
    this.save(t);
    const s = this._getPattern(t, e);
    i.fillStyle = s.getPattern(i, this, getCurrentTransformInverse(i), yt, t);
    const n = getCurrentTransformInverse(i);
    if (n) {
      const {
          width: t,
          height: e
        } = i.canvas,
        s = _t.slice();
      Util.axialAlignedBoundingBox([0, 0, t, e], n, s);
      const [r, a, o, l] = s;
      this.ctx.fillRect(r, a, o - r, l - a);
    } else this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
    this.dependencyTracker?.resetBBox(t).recordFullPageBBox(t).recordDependencies(t, mt).recordDependencies(t, ct).recordOperation(t);
    this.compose(this.current.getClippedPathBoundingBox());
    this.restore(t);
  }
  beginInlineImage() {
    unreachable("Should not call beginInlineImage");
  }
  beginImageData() {
    unreachable("Should not call beginImageData");
  }
  paintFormXObjectBegin(t, e, i) {
    if (this.contentVisible) {
      this.save(t);
      this.baseTransformStack.push(this.baseTransform);
      e && this.transform(t, ...e);
      this.baseTransform = getCurrentTransform(this.ctx);
      if (i) {
        Util.axialAlignedBoundingBox(i, this.baseTransform, this.current.minMax);
        const [e, s, n, r] = i,
          a = new Path2D();
        a.rect(e, s, n - e, r - s);
        this.ctx.clip(a);
        this.dependencyTracker?.recordClipBox(t, this.ctx, e, n, s, r);
        this.endPath(t);
      }
    }
  }
  paintFormXObjectEnd(t) {
    if (this.contentVisible) {
      this.restore(t);
      this.baseTransform = this.baseTransformStack.pop();
    }
  }