beginGroup(t, e) {
        if (!this.contentVisible) return;
        this.save(t), this.inSMaskMode && (this.endSMaskMode(), this.current.activeSMask = null);
        const i = this.ctx;
        e.isolated || W("TODO: Support non-isolated groups."), e.knockout && q("Knockout groups not supported.");
        const s = Ft(i);
        if (e.matrix && i.transform(...e.matrix), !e.bbox) throw new Error("Bounding box is required.");
        let n = Ii.slice();
        ct.axialAlignedBoundingBox(e.bbox, Ft(i), n);
        const r = [0, 0, i.canvas.width, i.canvas.height];
        n = ct.intersect(n, r) || [0, 0, 0, 0];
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
        }), e.smask && !this.dependencyTracker || (i.setTransform(1, 0, 0, 1, 0, 0), i.translate(a, o), i.save()), Ni(i, u), this.ctx = u, this.dependencyTracker?.inheritSimpleDataAsFutureForcedDependencies(["fillAlpha", "strokeAlpha", "globalCompositeOperation"]).pushBaseTransform(i), this.setGState(t, [["BM", "source-over"], ["ca", 1], ["CA", 1]]), this.groupStack.push(i), this.groupLevel++;
      }
      endGroup(t, e) {
        if (!this.contentVisible) return;
        this.groupLevel--;
        const i = this.ctx,
          s = this.groupStack.pop();
        if (this.ctx = s, this.ctx.imageSmoothingEnabled = !1, this.dependencyTracker?.popBaseTransform(), e.smask) this.tempSMask = this.smaskStack.pop(), this.restore(t), this.dependencyTracker && this.ctx.restore();else {
          this.ctx.restore();
          const e = Ft(this.ctx);
          this.restore(t), this.ctx.save(), this.ctx.setTransform(...e);
          const s = Ii.slice();
          ct.axialAlignedBoundingBox([0, 0, i.canvas.width, i.canvas.height], e, s), this.ctx.drawImage(i.canvas, 0, 0), this.ctx.restore(), this.compose(s);
        }
      }
      beginAnnotation(t, e, i, s, n, r) {
        if (this.#ys(), Ui(this.ctx), this.ctx.save(), this.save(t), this.baseTransform && this.ctx.setTransform(...this.baseTransform), i) {
          const n = i[2] - i[0],
            a = i[3] - i[1];
          if (r && this.annotationCanvasMap) {
            (s = s.slice())[4] -= i[0], s[5] -= i[1], (i = i.slice())[0] = i[1] = 0, i[2] = n, i[3] = a, ct.singularValueDecompose2dScale(Ft(this.ctx), Pi);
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
            this.annotationCanvasMap.set(e, l), this.annotationCanvas.savedCtx = this.ctx, this.ctx = h, this.ctx.save(), this.ctx.setTransform(Pi[0], 0, 0, -Pi[1], 0, a * Pi[1]), Ui(this.ctx);
          } else {
            Ui(this.ctx), this.endPath(t);
            const e = new Path2D();
            e.rect(i[0], i[1], n, a), this.ctx.clip(e);
          }
        }
        this.current = new Bi(this.ctx.canvas.width, this.ctx.canvas.height), this.transform(t, ...s), this.transform(t, ...n);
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
        const l = Ft(o);
        o.transform(i, s, n, r, 0, 0);
        const h = this._createMaskCanvas(t, e);
        o.setTransform(1, 0, 0, 1, h.offsetX - l[4], h.offsetY - l[5]), this.dependencyTracker?.resetBBox(t);
        for (let e = 0, c = a.length; e < c; e += 2) {
          const c = ct.transform(l, [i, s, n, r, a[e], a[e + 1]]);
          o.drawImage(h.canvas, c[4], c[5]), this.dependencyTracker?.recordBBox(t, this.ctx, c[4], c[4] + h.canvas.width, c[5], c[5] + h.canvas.height);
        }
        o.restore(), this.compose(), this.dependencyTracker?.recordOperation(t);
      }
      paintImageMaskXObjectGroup(t, e) {
        if (!this.contentVisible) return;
        const i = this.ctx,
          s = this.current.fillColor,
          n = this.current.patternFill;
        this.dependencyTracker?.resetBBox(t).recordDependencies(t, gi);
        for (const r of e) {
          const {
              data: e,
              width: a,
              height: o,
              transform: l
            } = r,
            h = this.cachedCanvases.getCanvas("maskCanvas", a, o),
            c = h.context;
          c.save();
          Oi(c, this.getObject(t, e, r)), c.globalCompositeOperation = "source-in", c.fillStyle = n ? s.getPattern(c, this, Ot(i), mi, t) : s, c.fillRect(0, 0, a, o), c.restore(), i.save(), i.transform(...l), i.scale(1, -1), Li(i, h.canvas, 0, 0, a, o, 0, -1, 1, 1), this.dependencyTracker?.recordBBox(t, i, 0, a, 0, o), i.restore();
        }
        this.compose(), this.dependencyTracker?.recordOperation(t);
      }
      paintImageXObject(t, e) {
        if (!this.contentVisible) return;
        const i = this.getObject(t, e);
        i ? this.paintInlineImageXObject(t, i) : q("Dependent image isn't ready yet");
      }
      paintImageXObjectRepeat(t, e, i, s, n) {
        if (!this.contentVisible) return;
        const r = this.getObject(t, e);
        if (!r) return void q("Dependent image isn't ready yet");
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
          Fi(t, e), a = this.applyTransferMapsToCanvas(t);
        }
        const o = this._scaleImage(a, Ot(n));
        n.imageSmoothingEnabled = zi(Ft(n), e.interpolate), this.dependencyTracker?.resetBBox(t).recordBBox(t, n, 0, i, -s, 0).recordDependencies(t, ci).recordOperation(t), Li(n, o.img, 0, 0, o.paintWidth, o.paintHeight, 0, -s, i, s), this.compose(), this.restore(t);
      }
      paintInlineImageXObjectGroup(t, e, i) {
        if (!this.contentVisible) return;
        const s = this.ctx;
        let n;
        if (e.bitmap) n = e.bitmap;else {
          const t = e.width,
            i = e.height,
            s = this.cachedCanvases.getCanvas("inlineImage", t, i).context;
          Fi(s, e), n = this.applyTransferMapsToCanvas(s);
        }
        this.dependencyTracker?.resetBBox(t);
        for (const e of i) s.save(), s.transform(...e.transform), s.scale(1, -1), Li(s, n, e.x, e.y, e.w, e.h, 0, -1, 1, 1), this.dependencyTracker?.recordBBox(t, s, 0, 1, -1, 0), s.restore();
        this.dependencyTracker?.recordOperation(t), this.compose();
      }
      paintSolidColorImageMask(t) {
        this.contentVisible && (this.dependencyTracker?.resetBBox(t).recordBBox(t, this.ctx, 0, 1, 0, 1).recordDependencies(t, hi).recordOperation(t), this.ctx.fillRect(0, 0, 1, 1), this.compose());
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
        this.pendingClip ? (s || (this.pendingClip === Vi ? n.clip(e, "evenodd") : n.clip(e)), this.pendingClip = null, this.dependencyTracker?.bboxToClipBoxDropOperation(t).recordFutureForcedDependency("clipPath", t)) : this.dependencyTracker?.recordOperation(t), this.current.startNewPathAndClipBox(this.current.clipBox);
      }
      getSinglePixelWidth() {
        if (!this._cachedGetSinglePixelWidth) {
          const t = Ft(this.ctx);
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
        e && i.save(), i.scale(n, r), Di.a = 1 / n, Di.d = 1 / r;
        const o = new Path2D();
        if (o.addPath(t, Di), a.length > 0) {
          const t = Math.max(n, r);
          i.setLineDash(a.map(e => e / t)), i.lineDashOffset /= t;
        }
        i.lineWidth = s || 1, i.stroke(o), e && i.restore();
      }
      isContentVisible() {
        for (let t = this.markedContentStack.length - 1; t >= 0; t--) if (!this.markedContentStack[t].visible) return !1;
        return !0;
      }