beginInlineImage() {
          E5("Should not call beginInlineImage");
        }
        beginImageData() {
          E5("Should not call beginImageData");
        }
        paintFormXObjectBegin(e, n, i) {
          if (this.contentVisible && (this.save(e), this.baseTransformStack.push(this.baseTransform), n && this.transform(e, ...n), this.baseTransform = PU(this.ctx), i)) {
            u_.axialAlignedBoundingBox(i, this.baseTransform, this.current.minMax);
            const [r, s, o, a] = i,
              l = new Path2D();
            l.rect(r, s, o - r, a - s), this.ctx.clip(l), this.dependencyTracker?.recordClipBox(e, this.ctx, r, o, s, a), this.endPath(e);
          }
        }
        paintFormXObjectEnd(e) {
          this.contentVisible && (this.restore(e), this.baseTransform = this.baseTransformStack.pop());
        }
        beginGroup(e, n) {
          if (!this.contentVisible) return;
          this.save(e), this.inSMaskMode && (this.endSMaskMode(), this.current.activeSMask = null);
          const i = this.ctx;
          n.isolated || bBs("TODO: Support non-isolated groups."), n.knockout && SC("Knockout groups not supported.");
          const r = PU(i);
          if (n.matrix && i.transform(...n.matrix), !n.bbox) throw new Error("Bounding box is required.");
          let s = Snn.slice();
          u_.axialAlignedBoundingBox(n.bbox, PU(i), s);
          const o = [0, 0, i.canvas.width, i.canvas.height];
          s = u_.intersect(s, o) || [0, 0, 0, 0];
          const a = Math.floor(s[0]),
            l = Math.floor(s[1]),
            c = Math.max(Math.ceil(s[2]) - a, 1),
            u = Math.max(Math.ceil(s[3]) - l, 1);
          this.current.startNewPathAndClipBox([0, 0, c, u]);
          let d = "groupAt" + this.groupLevel;
          n.smask && (d += "_smask_" + this.smaskCounter++ % 2);
          const h = this.cachedCanvases.getCanvas(d, c, u),
            p = h.context;
          p.translate(-a, -l), p.transform(...r);
          let f = new Path2D();
          const [g, _, b, y] = n.bbox;
          if (f.rect(g, _, b - g, y - _), n.matrix) {
            const S = new Path2D();
            S.addPath(f, new DOMMatrix(n.matrix)), f = S;
          }
          p.clip(f), n.smask && this.smaskStack.push({
            canvas: h.canvas,
            context: p,
            offsetX: a,
            offsetY: l,
            subtype: n.smask.subtype,
            backdrop: n.smask.backdrop,
            transferMap: n.smask.transferMap || null,
            startTransformInverse: null
          }), (!n.smask || this.dependencyTracker) && (i.setTransform(1, 0, 0, 1, 0, 0), i.translate(a, l), i.save()), Tji(i, p), this.ctx = p, this.dependencyTracker?.inheritSimpleDataAsFutureForcedDependencies(["fillAlpha", "strokeAlpha", "globalCompositeOperation"]).pushBaseTransform(i), this.setGState(e, [["BM", "source-over"], ["ca", 1], ["CA", 1]]), this.groupStack.push(i), this.groupLevel++;
        }
        endGroup(e, n) {
          if (!this.contentVisible) return;
          this.groupLevel--;
          const i = this.ctx,
            r = this.groupStack.pop();
          if (this.ctx = r, this.ctx.imageSmoothingEnabled = !1, this.dependencyTracker?.popBaseTransform(), n.smask) this.tempSMask = this.smaskStack.pop(), this.restore(e), this.dependencyTracker && this.ctx.restore();else {
            this.ctx.restore();
            const s = PU(this.ctx);
            this.restore(e), this.ctx.save(), this.ctx.setTransform(...s);
            const o = Snn.slice();
            u_.axialAlignedBoundingBox([0, 0, i.canvas.width, i.canvas.height], s, o), this.ctx.drawImage(i.canvas, 0, 0), this.ctx.restore(), this.compose(o);
          }
        }
        beginAnnotation(e, n, i, r, s, o) {
          if (this.#e(), CBs(this.ctx), this.ctx.save(), this.save(e), this.baseTransform && this.ctx.setTransform(...this.baseTransform), i) {
            const a = i[2] - i[0],
              l = i[3] - i[1];
            if (o && this.annotationCanvasMap) {
              (r = r.slice())[4] -= i[0], r[5] -= i[1], (i = i.slice())[0] = i[1] = 0, i[2] = a, i[3] = l, u_.singularValueDecompose2dScale(PU(this.ctx), c1e);
              const {
                  viewportScale: c
                } = this,
                u = Math.ceil(a * this.outputScaleX * c),
                d = Math.ceil(l * this.outputScaleY * c);
              this.annotationCanvas = this.canvasFactory.create(u, d);
              const {
                canvas: h,
                context: p
              } = this.annotationCanvas;
              this.annotationCanvasMap.set(n, h), this.annotationCanvas.savedCtx = this.ctx, this.ctx = p, this.ctx.save(), this.ctx.setTransform(c1e[0], 0, 0, -c1e[1], 0, l * c1e[1]), CBs(this.ctx);
            } else {
              CBs(this.ctx), this.endPath(e);
              const c = new Path2D();
              c.rect(i[0], i[1], a, l), this.ctx.clip(c);
            }
          }
          this.current = new X0c(this.ctx.canvas.width, this.ctx.canvas.height), this.transform(e, ...r), this.transform(e, ...s);
        }
        endAnnotation(e) {
          this.annotationCanvas && (this.ctx.restore(), this.#t(), this.ctx = this.annotationCanvas.savedCtx, delete this.annotationCanvas.savedCtx, delete this.annotationCanvas);
        }
        paintImageMaskXObject(e, n) {
          if (!this.contentVisible) return;
          const i = n.count;
          (n = this.getObject(e, n.data, n)).count = i;
          const r = this.ctx,
            s = this._createMaskCanvas(e, n),
            o = s.canvas;
          r.save(), r.setTransform(1, 0, 0, 1, 0, 0), r.drawImage(o, s.offsetX, s.offsetY), this.dependencyTracker?.resetBBox(e).recordBBox(e, this.ctx, s.offsetX, s.offsetX + o.width, s.offsetY, s.offsetY + o.height).recordOperation(e), r.restore(), this.compose();
        }
        paintImageMaskXObjectRepeat(e, n, i, r = 0, s = 0, o, a) {
          if (!this.contentVisible) return;
          n = this.getObject(e, n.data, n);
          const l = this.ctx;
          l.save();
          const c = PU(l);
          l.transform(i, r, s, o, 0, 0);
          const u = this._createMaskCanvas(e, n);
          l.setTransform(1, 0, 0, 1, u.offsetX - c[4], u.offsetY - c[5]), this.dependencyTracker?.resetBBox(e);
          for (let d = 0, h = a.length; d < h; d += 2) {
            const p = u_.transform(c, [i, r, s, o, a[d], a[d + 1]]);
            l.drawImage(u.canvas, p[4], p[5]), this.dependencyTracker?.recordBBox(e, this.ctx, p[4], p[4] + u.canvas.width, p[5], p[5] + u.canvas.height);
          }
          l.restore(), this.compose(), this.dependencyTracker?.recordOperation(e);
        }
        paintImageMaskXObjectGroup(e, n) {
          if (!this.contentVisible) return;
          const i = this.ctx,
            r = this.current.fillColor,
            s = this.current.patternFill;
          this.dependencyTracker?.resetBBox(e).recordDependencies(e, qBs);
          for (const o of n) {
            const {
                data: a,
                width: l,
                height: c,
                transform: u
              } = o,
              d = this.cachedCanvases.getCanvas("maskCanvas", l, c),
              h = d.context;
            h.save(), mS_(h, this.getObject(e, a, o)), h.globalCompositeOperation = "source-in", h.fillStyle = s ? r.getPattern(h, this, pXe(i), CMt, e) : r, h.fillRect(0, 0, l, c), h.restore(), i.save(), i.transform(...u), i.scale(1, -1), wBs(i, d.canvas, 0, 0, l, c, 0, -1, 1, 1), this.dependencyTracker?.recordBBox(e, i, 0, l, 0, c), i.restore();
          }
          this.compose(), this.dependencyTracker?.recordOperation(e);
        }
        paintImageXObject(e, n) {
          if (!this.contentVisible) return;
          const i = this.getObject(e, n);
          i ? this.paintInlineImageXObject(e, i) : SC("Dependent image isn't ready yet");
        }
        paintImageXObjectRepeat(e, n, i, r, s) {
          if (!this.contentVisible) return;
          const o = this.getObject(e, n);
          if (!o) {
            SC("Dependent image isn't ready yet");
            return;
          }
          const a = o.width,
            l = o.height,
            c = [];
          for (let u = 0, d = s.length; u < d; u += 2) c.push({
            transform: [i, 0, 0, r, s[u], s[u + 1]],
            x: 0,
            y: 0,
            w: a,
            h: l
          });
          this.paintInlineImageXObjectGroup(e, o, c);
        }
        applyTransferMapsToCanvas(e) {
          return this.current.transferMaps !== "none" && (e.filter = this.current.transferMaps, e.drawImage(e.canvas, 0, 0), e.filter = "none"), e.canvas;
        }
        applyTransferMapsToBitmap(e) {
          if (this.current.transferMaps === "none") return e.bitmap;
          const {
              bitmap: n,
              width: i,
              height: r
            } = e,
            s = this.cachedCanvases.getCanvas("inlineImage", i, r),
            o = s.context;
          return o.filter = this.current.transferMaps, o.drawImage(n, 0, 0), o.filter = "none", s.canvas;
        }
        paintInlineImageXObject(e, n) {
          if (!this.contentVisible) return;
          const i = n.width,
            r = n.height,
            s = this.ctx;
          this.save(e);
          const {
            filter: o
          } = s;
          o !== "none" && o !== "" && (s.filter = "none"), s.scale(1 / i, -1 / r);
          let a;
          if (n.bitmap) a = this.applyTransferMapsToBitmap(n);else if (typeof HTMLElement == "function" && n instanceof HTMLElement || !n.data) a = n;else {
            const c = this.cachedCanvases.getCanvas("inlineImage", i, r).context;
            pS_(c, n), a = this.applyTransferMapsToCanvas(c);
          }
          const l = this._scaleImage(a, pXe(s));
          s.imageSmoothingEnabled = fS_(PU(s), n.interpolate), this.dependencyTracker?.resetBBox(e).recordBBox(e, s, 0, i, -r, 0).recordDependencies(e, ok_).recordOperation(e), wBs(s, l.img, 0, 0, l.paintWidth, l.paintHeight, 0, -r, i, r), this.compose(), this.restore(e);
        }
        paintInlineImageXObjectGroup(e, n, i) {
          if (!this.contentVisible) return;
          const r = this.ctx;
          let s;
          if (n.bitmap) s = n.bitmap;else {
            const o = n.width,
              a = n.height,
              l = this.cachedCanvases.getCanvas("inlineImage", o, a).context;
            pS_(l, n), s = this.applyTransferMapsToCanvas(l);
          }
          this.dependencyTracker?.resetBBox(e);
          for (const o of i) r.save(), r.transform(...o.transform), r.scale(1, -1), wBs(r, s, o.x, o.y, o.w, o.h, 0, -1, 1, 1), this.dependencyTracker?.recordBBox(e, r, 0, 1, -1, 0), r.restore();
          this.dependencyTracker?.recordOperation(e), this.compose();
        }
        paintSolidColorImageMask(e) {
          this.contentVisible && (this.dependencyTracker?.resetBBox(e).recordBBox(e, this.ctx, 0, 1, 0, 1).recordDependencies(e, GBs).recordOperation(e), this.ctx.fillRect(0, 0, 1, 1), this.compose());
        }
        markPoint(e, n) {}
        markPointProps(e, n, i) {}
        beginMarkedContent(e, n) {
          this.dependencyTracker?.beginMarkedContent(e), this.markedContentStack.push({
            visible: !0
          });
        }
        beginMarkedContentProps(e, n, i) {
          this.dependencyTracker?.beginMarkedContent(e), n === "OC" ? this.markedContentStack.push({
            visible: this.optionalContentConfig.isVisible(i)
          }) : this.markedContentStack.push({
            visible: !0
          }), this.contentVisible = this.isContentVisible();
        }
        endMarkedContent(e) {
          this.dependencyTracker?.endMarkedContent(e), this.markedContentStack.pop(), this.contentVisible = this.isContentVisible();
        }
        beginCompat(e) {}
        endCompat(e) {}
        consumePath(e, n, i) {
          const r = this.current.isEmptyClip();
          this.pendingClip && this.current.updateClipFromPath(), this.pendingClip || this.compose(i);
          const s = this.ctx;
          this.pendingClip ? (r || (this.pendingClip === Q0c ? s.clip(n, "evenodd") : s.clip(n)), this.pendingClip = null, this.dependencyTracker?.bboxToClipBoxDropOperation(e).recordFutureForcedDependency("clipPath", e)) : this.dependencyTracker?.recordOperation(e), this.current.startNewPathAndClipBox(this.current.clipBox);
        }
        getSinglePixelWidth() {
          if (!this._cachedGetSinglePixelWidth) {
            const e = PU(this.ctx);
            if (e[1] === 0 && e[2] === 0) this._cachedGetSinglePixelWidth = 1 / Math.min(Math.abs(e[0]), Math.abs(e[3]));else {
              const n = Math.abs(e[0] * e[3] - e[2] * e[1]),
                i = Math.hypot(e[0], e[2]),
                r = Math.hypot(e[1], e[3]);
              this._cachedGetSinglePixelWidth = Math.max(i, r) / n;
            }
          }
          return this._cachedGetSinglePixelWidth;
        }
        getScaleForStroking() {
          if (this._cachedScaleForStroking[0] === -1) {
            const {
                lineWidth: e
              } = this.current,
              {
                a: n,
                b: i,
                c: r,
                d: s
              } = this.ctx.getTransform();
            let o, a;
            if (i === 0 && r === 0) {
              const l = Math.abs(n),
                c = Math.abs(s);
              if (l === c) {
                if (e === 0) o = a = 1 / l;else {
                  const u = l * e;
                  o = a = u < 1 ? 1 / u : 1;
                }
              } else if (e === 0) o = 1 / l, a = 1 / c;else {
                const u = l * e,
                  d = c * e;
                o = u < 1 ? 1 / u : 1, a = d < 1 ? 1 / d : 1;
              }
            } else {
              const l = Math.abs(n * s - i * r),
                c = Math.hypot(n, i),
                u = Math.hypot(r, s);
              if (e === 0) o = u / l, a = c / l;else {
                const d = e * l;
                o = u > d ? u / d : 1, a = c > d ? c / d : 1;
              }
            }
            this._cachedScaleForStroking[0] = o, this._cachedScaleForStroking[1] = a;
          }
          return this._cachedScaleForStroking;
        }
        rescaleAndStroke(e, n) {
          const {
              ctx: i,
              current: {
                lineWidth: r
              }
            } = this,
            [s, o] = this.getScaleForStroking();
          if (s === o) {
            i.lineWidth = (r || 1) * s, i.stroke(e);
            return;
          }
          const a = i.getLineDash();
          n && i.save(), i.scale(s, o), VBs.a = 1 / s, VBs.d = 1 / o;
          const l = new Path2D();
          if (l.addPath(e, VBs), a.length > 0) {
            const c = Math.max(s, o);
            i.setLineDash(a.map(u => u / c)), i.lineDashOffset /= c;
          }
          i.lineWidth = r || 1, i.stroke(l), n && i.restore();
        }
        isContentVisible() {
          for (let e = this.markedContentStack.length - 1; e >= 0; e--) if (!this.markedContentStack[e].visible) return !1;
          return !0;
        }