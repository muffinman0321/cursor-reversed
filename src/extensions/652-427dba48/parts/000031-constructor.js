constructor(t, e, i, s, n, {
        optionalContentConfig: r,
        markedContentStack: a = null
      }, o, l, h) {
        this.ctx = t, this.current = new Bi(this.ctx.canvas.width, this.ctx.canvas.height), this.stateStack = [], this.pendingClip = null, this.pendingEOFill = !1, this.res = null, this.xobjs = null, this.commonObjs = e, this.objs = i, this.canvasFactory = s, this.filterFactory = n, this.groupStack = [], this.baseTransform = null, this.baseTransformStack = [], this.groupLevel = 0, this.smaskStack = [], this.smaskCounter = 0, this.tempSMask = null, this.suspendedCtx = null, this.contentVisible = !0, this.markedContentStack = a || [], this.optionalContentConfig = r, this.cachedCanvases = new Ri(this.canvasFactory), this.cachedPatterns = new Map(), this.annotationCanvasMap = o, this.viewportScale = 1, this.outputScaleX = 1, this.outputScaleY = 1, this.pageColors = l, this._cachedScaleForStroking = [-1, 0], this._cachedGetSinglePixelWidth = null, this._cachedBitmapsMap = new Map(), this.dependencyTracker = h ?? null;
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
          this.compositeCtx = this.ctx, this.transparentCanvas = t.canvas, this.ctx = t.context, this.ctx.save(), this.ctx.transform(...Ft(this.compositeCtx));
        }
        this.ctx.save(), Ui(this.ctx), t && (this.ctx.transform(...t), this.outputScaleX = t[0], this.outputScaleY = t[0]), this.ctx.transform(...e.transform), this.viewportScale = e.scale, this.baseTransform = Ft(this.ctx);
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
          if (!n || n(o)) if (g = a[o], m = r[o] ?? null, g !== O.dependency) null === m ? this[g](o) : this[g](o, ...m);else for (const t of m) {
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
          o = Ft(i);
        let l, h, c, d;
        if ((e.bitmap || e.data) && e.count > 1) {
          const i = e.bitmap || e.data.buffer;
          h = JSON.stringify(a ? o : [o.slice(0, 4), r]), l = this._cachedBitmapsMap.get(i), l || (l = new Map(), this._cachedBitmapsMap.set(i, l));
          const s = l.get(h);
          if (s && !a) {
            const e = Math.round(Math.min(o[0], o[2]) + o[4]),
              i = Math.round(Math.min(o[1], o[3]) + o[5]);
            return this.dependencyTracker?.recordDependencies(t, gi), {
              canvas: s,
              offsetX: e,
              offsetY: i
            };
          }
          c = s;
        }
        c || (d = this.cachedCanvases.getCanvas("maskCanvas", s, n), Oi(d.context, e));
        let u = ct.transform(o, [1 / s, 0, 0, -1 / n, 0, 0]);
        u = ct.transform(u, [1, 0, 0, 1, 0, -n]);
        const p = Ii.slice();
        ct.axialAlignedBoundingBox([0, 0, s, n], u, p);
        const [g, m, f, b] = p,
          v = Math.round(f - g) || 1,
          y = Math.round(b - m) || 1,
          w = this.cachedCanvases.getCanvas("fillCanvas", v, y),
          x = w.context,
          A = g,
          _ = m;
        x.translate(-A, -_), x.transform(...u), c || (c = this._scaleImage(d.canvas, Ot(x)), c = c.img, l && a && l.set(h, c)), x.imageSmoothingEnabled = zi(Ft(x), e.interpolate), Li(x, c, 0, 0, c.width, c.height, 0, 0, s, n), x.globalCompositeOperation = "source-in";
        const S = ct.transform(Ot(x), [1, 0, 0, 1, -A, -_]);
        return x.fillStyle = a ? r.getPattern(i, this, S, mi, t) : r, x.fillRect(0, 0, s, n), l && !a && (this.cachedCanvases.delete("fillCanvas"), l.set(h, w.canvas)), this.dependencyTracker?.recordDependencies(t, gi), {
          canvas: w.canvas,
          offsetX: Math.round(A),
          offsetY: Math.round(_)
        };
      }
      setLineWidth(t, e) {
        this.dependencyTracker?.recordSimpleData("lineWidth", t), e !== this.current.lineWidth && (this._cachedScaleForStroking[0] = -1), this.current.lineWidth = e, this.ctx.lineWidth = e;
      }
      setLineCap(t, e) {
        this.dependencyTracker?.recordSimpleData("lineCap", t), this.ctx.lineCap = Hi[e];
      }
      setLineJoin(t, e) {
        this.dependencyTracker?.recordSimpleData("lineJoin", t), this.ctx.lineJoin = ji[e];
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
        r.setTransform(this.suspendedCtx.getTransform()), Ni(this.suspendedCtx, r), function (t, e) {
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
        this.ctx._removeMirroring(), Ni(this.ctx, this.suspendedCtx), this.ctx = this.suspendedCtx, this.suspendedCtx = null;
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
        this.inSMaskMode && Ni(this.ctx, this.suspendedCtx), this.ctx.save();
        const e = this.current;
        this.stateStack.push(e), this.current = e.clone(), this.dependencyTracker?.save(t);
      }
      restore(t) {
        this.dependencyTracker?.restore(t), 0 !== this.stateStack.length ? (this.current = this.stateStack.pop(), this.ctx.restore(), this.inSMaskMode && Ni(this.suspendedCtx, this.ctx), this.checkSMaskState(), this.pendingClip = null, this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null) : this.inSMaskMode && this.endSMaskMode();
      }
      transform(t, e, i, s, n, r, a) {
        this.dependencyTracker?.recordIncrementalData("transform", t), this.ctx.transform(e, i, s, n, r, a), this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null;
      }
      constructPath(t, e, i, s) {
        let [n] = i;
        if (!s) return n ||= i[0] = new Path2D(), void this[e](t, n);
        if (null !== this.dependencyTracker) {
          const i = e === O.stroke ? this.current.lineWidth / 2 : 0;
          this.dependencyTracker.resetBBox(t).recordBBox(t, this.ctx, s[0] - i, s[2] + i, s[1] - i, s[3] + i).recordDependencies(t, ["transform"]);
        }
        if (!(n instanceof Path2D)) {
          const t = i[0] = new Path2D();
          for (let e = 0, i = n.length; e < i;) switch (n[e++]) {
            case N:
              t.moveTo(n[e++], n[e++]);
              break;
            case U:
              t.lineTo(n[e++], n[e++]);
              break;
            case z:
              t.bezierCurveTo(n[e++], n[e++], n[e++], n[e++], n[e++], n[e++]);
              break;
            case H:
              t.closePath();
              break;
            default:
              q(`Unrecognized drawing path operator: ${n[e - 1]}`);
          }
          n = t;
        }
        ct.axialAlignedBoundingBox(s, Ft(this.ctx), this.current.minMax), this[e](t, n), this._pathStartIdx = t;
      }
      closePath(t) {
        this.ctx.closePath();
      }
      stroke(t, e, i = !0) {
        const s = this.ctx,
          n = this.current.strokeColor;
        if (s.globalAlpha = this.current.strokeAlpha, this.contentVisible) if ("object" == typeof n && n?.getPattern) {
          const i = n.isModifyingCurrentTransform() ? s.getTransform() : null;
          if (s.save(), s.strokeStyle = n.getPattern(s, this, Ot(s), fi, t), i) {
            const t = new Path2D();
            t.addPath(e, s.getTransform().invertSelf().multiplySelf(i)), e = t;
          }
          this.rescaleAndStroke(e, !1), s.restore();
        } else this.rescaleAndStroke(e, !0);
        this.dependencyTracker?.recordDependencies(t, li), i && this.consumePath(t, e, this.current.getClippedPathBoundingBox(fi, Ft(this.ctx))), s.globalAlpha = this.current.fillAlpha;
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
          if (this.dependencyTracker?.save(t), s.save(), s.fillStyle = n.getPattern(s, this, Ot(s), mi, t), i) {
            const t = new Path2D();
            t.addPath(e, s.getTransform().invertSelf().multiplySelf(i)), e = t;
          }
          r = !0;
        }
        const a = this.current.getClippedPathBoundingBox();
        this.contentVisible && null !== a && (this.pendingEOFill ? (s.fill(e, "evenodd"), this.pendingEOFill = !1) : s.fill(e)), this.dependencyTracker?.recordDependencies(t, hi), r && (s.restore(), this.dependencyTracker?.restore(t)), i && this.consumePath(t, e, a);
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
        this.ctx.fill(e), this.dependencyTracker?.recordDependencies(t, di).recordOperation(t);
      }
      clip(t) {
        this.dependencyTracker?.recordFutureForcedDependency("clipMode", t), this.pendingClip = $i;
      }
      eoClip(t) {
        this.dependencyTracker?.recordFutureForcedDependency("clipMode", t), this.pendingClip = Vi;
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
        if (n.fontMatrix = s.fontMatrix || l, 0 !== n.fontMatrix[0] && 0 !== n.fontMatrix[3] || q("Invalid font matrix for font " + e), i < 0 ? (i = -i, n.fontDirection = -1) : n.fontDirection = 1, this.current.font = s, this.current.fontSize = i, s.isType3Font) return;
        const r = s.loadedName || "sans-serif",
          a = s.systemFontInfo?.css || `"${r}", ${s.fallbackName}`;
        let o = "normal";
        s.black ? o = "900" : s.bold && (o = "bold");
        const h = s.italic ? "italic" : "normal";
        let c = i;
        i < 16 ? c = 16 : i > 100 && (c = 100), this.current.fontSizeScale = i / c, this.ctx.font = `${h} ${o} ${c}px ${a}`;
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
          d = h & T,
          u = !!(h & M),
          p = o.patternFill && !l.missingFile,
          g = o.patternStroke && !l.missingFile;
        let m;
        if ((l.disableFontFace || u || p || g) && !l.missingFile && (m = l.getPathGenerator(this.commonObjs, e)), m && (l.disableFontFace || p || g)) {
          let e;
          if (a.save(), a.translate(i, s), a.scale(c, -c), this.dependencyTracker?.recordCharacterBBox(t, a, l), d === _ || d === E) if (n) {
            e = a.getTransform(), a.setTransform(...n);
            const t = this.#xs(m, e, n);
            a.fill(t);
          } else a.fill(m);
          if (d === S || d === E) if (r) {
            e ||= a.getTransform(), a.setTransform(...r);
            const {
                a: t,
                b: i,
                c: s,
                d: n
              } = e,
              o = ct.inverseTransform(r),
              l = ct.transform([t, i, s, n, 0, 0], o);
            ct.singularValueDecompose2dScale(l, Pi), a.lineWidth *= Math.max(Pi[0], Pi[1]) / c, a.stroke(this.#xs(m, e, r));
          } else a.lineWidth /= c, a.stroke(m);
          a.restore();
        } else d !== _ && d !== E || (a.fillText(e, i, s), this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s, () => a.measureText(e))), d !== S && d !== E || (this.dependencyTracker && this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s, () => a.measureText(e)).recordDependencies(t, li), a.strokeText(e, i, s));
        if (u) {
          (this.pendingTextPaths ||= []).push({
            transform: Ft(a),
            x: i,
            y: s,
            fontSize: c,
            path: m
          }), this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s);
        }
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
        return J(this, "isFontSubpixelAAEnabled", i);
      }
      showText(t, e) {
        this.dependencyTracker && (this.dependencyTracker.recordDependencies(t, ui).resetBBox(t), this.current.textRenderingMode & M && this.dependencyTracker.recordFutureForcedDependency("textClip", t).inheritPendingDependenciesAsFutureForcedDependencies());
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
          f = i.textRenderingMode === _ && !s.disableFontFace && !i.patternFill;
        let b, v;
        if (r.save(), i.textMatrix && r.transform(...i.textMatrix), r.translate(i.x, i.y + i.textRise), h > 0 ? r.scale(c, -1) : r.scale(c, 1), i.patternFill) {
          r.save();
          const e = i.fillColor.getPattern(r, this, Ot(r), mi, t);
          b = Ft(r), r.restore(), r.fillStyle = e;
        }
        if (i.patternStroke) {
          r.save();
          const e = i.strokeColor.getPattern(r, this, Ot(r), fi, t);
          v = Ft(r), r.restore(), r.strokeStyle = e;
        }
        let y = i.lineWidth;
        const w = i.textMatrixScale;
        if (0 === w || 0 === y) {
          const t = i.textRenderingMode & T;
          t !== S && t !== E || (y = this.getSinglePixelWidth());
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
          o = n.vertical ? 1 : -1,
          h = s.charSpacing,
          c = s.wordSpacing,
          d = s.textHScale * a,
          u = s.fontMatrix || l,
          p = e.length;
        let g, m, f, b;
        if (s.textRenderingMode === C || 0 === r) return;
        this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null, i.save(), s.textMatrix && i.transform(...s.textMatrix), i.translate(s.x, s.y + s.textRise), i.scale(d, a);
        const v = this.dependencyTracker;
        for (this.dependencyTracker = v ? new oi(v, t) : null, g = 0; g < p; ++g) {
          if (m = e[g], "number" == typeof m) {
            b = o * m * r / 1e3, this.ctx.translate(b, 0), s.x += b * d;
            continue;
          }
          const t = (m.isSpace ? c : 0) + h,
            a = n.charProcOperatorList[m.operatorListId];
          a ? this.contentVisible && (this.save(), i.scale(r, r), i.transform(...u), this.executeOperatorList(a), this.restore()) : q(`Type3 character "${m.operatorListId}" is not available.`);
          const l = [m.width, 0];
          ct.applyTransform(l, u), f = l[0] * r + t, i.translate(f, 0), s.x += f * d;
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
          const t = this.baseTransform || Ft(this.ctx),
            s = {
              createCanvasGraphics: (t, e) => new Gi(t, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
                optionalContentConfig: this.optionalContentConfig,
                markedContentStack: this.markedContentStack
              }, void 0, void 0, this.dependencyTracker ? new oi(this.dependencyTracker, e, !0) : null)
            };
          i = new Ti(e, this.ctx, s, t);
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
              return new wi(t);
            case "Mesh":
              return new _i(t);
            case "Dummy":
              return new Si();
          }
          throw new Error(`Unknown IR type: ${t[0]}`);
        }(this.getObject(t, e)), this.cachedPatterns.set(e, s)), i && (s.matrix = i), s;
      }
      shadingFill(t, e) {
        if (!this.contentVisible) return;
        const i = this.ctx;
        this.save(t);
        const s = this._getPattern(t, e);
        i.fillStyle = s.getPattern(i, this, Ot(i), bi, t);
        const n = Ot(i);
        if (n) {
          const {
              width: t,
              height: e
            } = i.canvas,
            s = Ii.slice();
          ct.axialAlignedBoundingBox([0, 0, t, e], n, s);
          const [r, a, o, l] = s;
          this.ctx.fillRect(r, a, o - r, l - a);
        } else this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
        this.dependencyTracker?.resetBBox(t).recordFullPageBBox(t).recordDependencies(t, pi).recordDependencies(t, hi).recordOperation(t), this.compose(this.current.getClippedPathBoundingBox()), this.restore(t);
      }
      beginInlineImage() {
        X("Should not call beginInlineImage");
      }
      beginImageData() {
        X("Should not call beginImageData");
      }
      paintFormXObjectBegin(t, e, i) {
        if (this.contentVisible && (this.save(t), this.baseTransformStack.push(this.baseTransform), e && this.transform(t, ...e), this.baseTransform = Ft(this.ctx), i)) {
          ct.axialAlignedBoundingBox(i, this.baseTransform, this.current.minMax);
          const [e, s, n, r] = i,
            a = new Path2D();
          a.rect(e, s, n - e, r - s), this.ctx.clip(a), this.dependencyTracker?.recordClipBox(t, this.ctx, e, n, s, r), this.endPath(t);
        }
      }
      paintFormXObjectEnd(t) {
        this.contentVisible && (this.restore(t), this.baseTransform = this.baseTransformStack.pop());
      }