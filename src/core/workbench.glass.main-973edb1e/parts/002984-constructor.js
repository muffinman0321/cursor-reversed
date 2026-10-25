constructor(e, n, i, r, s, {
          optionalContentConfig: o,
          markedContentStack: a = null
        }, l, c, u) {
          this.ctx = e, this.current = new X0c(this.ctx.canvas.width, this.ctx.canvas.height), this.stateStack = [], this.pendingClip = null, this.pendingEOFill = !1, this.res = null, this.xobjs = null, this.commonObjs = n, this.objs = i, this.canvasFactory = r, this.filterFactory = s, this.groupStack = [], this.baseTransform = null, this.baseTransformStack = [], this.groupLevel = 0, this.smaskStack = [], this.smaskCounter = 0, this.tempSMask = null, this.suspendedCtx = null, this.contentVisible = !0, this.markedContentStack = a || [], this.optionalContentConfig = o, this.cachedCanvases = new gk_(this.canvasFactory), this.cachedPatterns = new Map(), this.annotationCanvasMap = l, this.viewportScale = 1, this.outputScaleX = 1, this.outputScaleY = 1, this.pageColors = c, this._cachedScaleForStroking = [-1, 0], this._cachedGetSinglePixelWidth = null, this._cachedBitmapsMap = new Map(), this.dependencyTracker = u ?? null;
        }
        getObject(e, n, i = null) {
          return typeof n == "string" ? (this.dependencyTracker?.recordNamedDependency(e, n), n.startsWith("g_") ? this.commonObjs.get(n) : this.objs.get(n)) : i;
        }
        beginDrawing({
          transform: e,
          viewport: n,
          transparency: i = !1,
          background: r = null
        }) {
          const s = this.ctx.canvas.width,
            o = this.ctx.canvas.height,
            a = this.ctx.fillStyle;
          if (this.ctx.fillStyle = r || "#ffffff", this.ctx.fillRect(0, 0, s, o), this.ctx.fillStyle = a, i) {
            const l = this.cachedCanvases.getCanvas("transparent", s, o);
            this.compositeCtx = this.ctx, this.transparentCanvas = l.canvas, this.ctx = l.context, this.ctx.save(), this.ctx.transform(...PU(this.compositeCtx));
          }
          this.ctx.save(), CBs(this.ctx), e && (this.ctx.transform(...e), this.outputScaleX = e[0], this.outputScaleY = e[0]), this.ctx.transform(...n.transform), this.viewportScale = n.scale, this.baseTransform = PU(this.ctx);
        }
        executeOperatorList(e, n, i, r, s) {
          const o = e.argsArray,
            a = e.fnArray;
          let l = n || 0;
          const c = o.length;
          if (c === l) return l;
          const u = c - l > 10 && typeof i == "function",
            d = u ? Date.now() + 15 : 0;
          let h = 0;
          const p = this.commonObjs,
            f = this.objs;
          let g, _;
          for (;;) {
            if (r !== void 0 && l === r.nextBreakPoint) return r.breakIt(l, i), l;
            if (!s || s(l)) if (g = a[l], _ = o[l] ?? null, g !== _nn.dependency) _ === null ? this[g](l) : this[g](l, ..._);else for (const b of _) {
              this.dependencyTracker?.recordNamedData(b, l);
              const y = b.startsWith("g_") ? p : f;
              if (!y.has(b)) return y.get(b, i), l;
            }
            if (l++, l === c) return l;
            if (u && ++h > 10) {
              if (Date.now() > d) return i(), l;
              h = 0;
            }
          }
        }
        #e() {
          for (; this.stateStack.length || this.inSMaskMode;) this.restore();
          this.current.activeSMask = null, this.ctx.restore(), this.transparentCanvas && (this.ctx = this.compositeCtx, this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.drawImage(this.transparentCanvas, 0, 0), this.ctx.restore(), this.transparentCanvas = null);
        }
        endDrawing() {
          this.#e(), this.cachedCanvases.clear(), this.cachedPatterns.clear();
          for (const e of this._cachedBitmapsMap.values()) {
            for (const n of e.values()) typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement && (n.width = n.height = 0);
            e.clear();
          }
          this._cachedBitmapsMap.clear(), this.#t();
        }
        #t() {
          if (this.pageColors) {
            const e = this.filterFactory.addHCMFilter(this.pageColors.foreground, this.pageColors.background);
            if (e !== "none") {
              const n = this.ctx.filter;
              this.ctx.filter = e, this.ctx.drawImage(this.ctx.canvas, 0, 0), this.ctx.filter = n;
            }
          }
        }
        _scaleImage(e, n) {
          const i = e.width ?? e.displayWidth,
            r = e.height ?? e.displayHeight;
          let s,
            o,
            a = Math.max(Math.hypot(n[0], n[1]), 1),
            l = Math.max(Math.hypot(n[2], n[3]), 1),
            c = i,
            u = r,
            d = "prescale1";
          for (; a > 2 && c > 1 || l > 2 && u > 1;) {
            let h = c,
              p = u;
            a > 2 && c > 1 && (h = c >= 16384 ? Math.floor(c / 2) - 1 || 1 : Math.ceil(c / 2), a /= c / h), l > 2 && u > 1 && (p = u >= 16384 ? Math.floor(u / 2) - 1 || 1 : Math.ceil(u) / 2, l /= u / p), s = this.cachedCanvases.getCanvas(d, h, p), o = s.context, o.clearRect(0, 0, h, p), o.drawImage(e, 0, 0, c, u, 0, 0, h, p), e = s.canvas, c = h, u = p, d = d === "prescale1" ? "prescale2" : "prescale1";
          }
          return {
            img: e,
            paintWidth: c,
            paintHeight: u
          };
        }
        _createMaskCanvas(e, n) {
          const i = this.ctx,
            {
              width: r,
              height: s
            } = n,
            o = this.current.fillColor,
            a = this.current.patternFill,
            l = PU(i);
          let c, u, d, h;
          if ((n.bitmap || n.data) && n.count > 1) {
            const M = n.bitmap || n.data.buffer;
            u = JSON.stringify(a ? l : [l.slice(0, 4), o]), c = this._cachedBitmapsMap.get(M), c || (c = new Map(), this._cachedBitmapsMap.set(M, c));
            const N = c.get(u);
            if (N && !a) {
              const O = Math.round(Math.min(l[0], l[2]) + l[4]),
                U = Math.round(Math.min(l[1], l[3]) + l[5]);
              return this.dependencyTracker?.recordDependencies(e, qBs), {
                canvas: N,
                offsetX: O,
                offsetY: U
              };
            }
            d = N;
          }
          d || (h = this.cachedCanvases.getCanvas("maskCanvas", r, s), mS_(h.context, n));
          let p = u_.transform(l, [1 / r, 0, 0, -1 / s, 0, 0]);
          p = u_.transform(p, [1, 0, 0, 1, 0, -s]);
          const f = Snn.slice();
          u_.axialAlignedBoundingBox([0, 0, r, s], p, f);
          const [g, _, b, y] = f,
            S = Math.round(b - g) || 1,
            k = Math.round(y - _) || 1,
            w = this.cachedCanvases.getCanvas("fillCanvas", S, k),
            T = w.context,
            I = g,
            A = _;
          T.translate(-I, -A), T.transform(...p), d || (d = this._scaleImage(h.canvas, pXe(T)), d = d.img, c && a && c.set(u, d)), T.imageSmoothingEnabled = fS_(PU(T), n.interpolate), wBs(T, d, 0, 0, d.width, d.height, 0, 0, r, s), T.globalCompositeOperation = "source-in";
          const P = u_.transform(pXe(T), [1, 0, 0, 1, -I, -A]);
          return T.fillStyle = a ? o.getPattern(i, this, P, CMt, e) : o, T.fillRect(0, 0, r, s), c && !a && (this.cachedCanvases.delete("fillCanvas"), c.set(u, w.canvas)), this.dependencyTracker?.recordDependencies(e, qBs), {
            canvas: w.canvas,
            offsetX: Math.round(I),
            offsetY: Math.round(A)
          };
        }
        setLineWidth(e, n) {
          this.dependencyTracker?.recordSimpleData("lineWidth", e), n !== this.current.lineWidth && (this._cachedScaleForStroking[0] = -1), this.current.lineWidth = n, this.ctx.lineWidth = n;
        }
        setLineCap(e, n) {
          this.dependencyTracker?.recordSimpleData("lineCap", e), this.ctx.lineCap = vk_[n];
        }
        setLineJoin(e, n) {
          this.dependencyTracker?.recordSimpleData("lineJoin", e), this.ctx.lineJoin = _k_[n];
        }
        setMiterLimit(e, n) {
          this.dependencyTracker?.recordSimpleData("miterLimit", e), this.ctx.miterLimit = n;
        }
        setDash(e, n, i) {
          this.dependencyTracker?.recordSimpleData("dash", e);
          const r = this.ctx;
          r.setLineDash !== void 0 && (r.setLineDash(n), r.lineDashOffset = i);
        }
        setRenderingIntent(e, n) {}
        setFlatness(e, n) {}
        setGState(e, n) {
          for (const [i, r] of n) switch (i) {
            case "LW":
              this.setLineWidth(e, r);
              break;
            case "LC":
              this.setLineCap(e, r);
              break;
            case "LJ":
              this.setLineJoin(e, r);
              break;
            case "ML":
              this.setMiterLimit(e, r);
              break;
            case "D":
              this.setDash(e, r[0], r[1]);
              break;
            case "RI":
              this.setRenderingIntent(e, r);
              break;
            case "FL":
              this.setFlatness(e, r);
              break;
            case "Font":
              this.setFont(e, r[0], r[1]);
              break;
            case "CA":
              this.dependencyTracker?.recordSimpleData("strokeAlpha", e), this.current.strokeAlpha = r;
              break;
            case "ca":
              this.dependencyTracker?.recordSimpleData("fillAlpha", e), this.ctx.globalAlpha = this.current.fillAlpha = r;
              break;
            case "BM":
              this.dependencyTracker?.recordSimpleData("globalCompositeOperation", e), this.ctx.globalCompositeOperation = r;
              break;
            case "SMask":
              this.dependencyTracker?.recordSimpleData("SMask", e), this.current.activeSMask = r ? this.tempSMask : null, this.tempSMask = null, this.checkSMaskState();
              break;
            case "TR":
              this.dependencyTracker?.recordSimpleData("filter", e), this.ctx.filter = this.current.transferMaps = this.filterFactory.addFilter(r);
          }
        }
        get inSMaskMode() {
          return !!this.suspendedCtx;
        }
        checkSMaskState() {
          const e = this.inSMaskMode;
          this.current.activeSMask && !e ? this.beginSMaskMode() : !this.current.activeSMask && e && this.endSMaskMode();
        }
        beginSMaskMode(e) {
          if (this.inSMaskMode) throw new Error("beginSMaskMode called while already in smask mode");
          const n = this.ctx.canvas.width,
            i = this.ctx.canvas.height,
            r = "smaskGroupAt" + this.groupLevel,
            s = this.cachedCanvases.getCanvas(r, n, i);
          this.suspendedCtx = this.ctx;
          const o = this.ctx = s.context;
          o.setTransform(this.suspendedCtx.getTransform()), Tji(this.suspendedCtx, o), (function (l, c) {
            if (l._removeMirroring) throw new Error("Context is already forwarding operations.");
            l.__originalSave = l.save, l.__originalRestore = l.restore, l.__originalRotate = l.rotate, l.__originalScale = l.scale, l.__originalTranslate = l.translate, l.__originalTransform = l.transform, l.__originalSetTransform = l.setTransform, l.__originalResetTransform = l.resetTransform, l.__originalClip = l.clip, l.__originalMoveTo = l.moveTo, l.__originalLineTo = l.lineTo, l.__originalBezierCurveTo = l.bezierCurveTo, l.__originalRect = l.rect, l.__originalClosePath = l.closePath, l.__originalBeginPath = l.beginPath, l._removeMirroring = () => {
              l.save = l.__originalSave, l.restore = l.__originalRestore, l.rotate = l.__originalRotate, l.scale = l.__originalScale, l.translate = l.__originalTranslate, l.transform = l.__originalTransform, l.setTransform = l.__originalSetTransform, l.resetTransform = l.__originalResetTransform, l.clip = l.__originalClip, l.moveTo = l.__originalMoveTo, l.lineTo = l.__originalLineTo, l.bezierCurveTo = l.__originalBezierCurveTo, l.rect = l.__originalRect, l.closePath = l.__originalClosePath, l.beginPath = l.__originalBeginPath, delete l._removeMirroring;
            }, l.save = function () {
              c.save(), this.__originalSave();
            }, l.restore = function () {
              c.restore(), this.__originalRestore();
            }, l.translate = function (u, d) {
              c.translate(u, d), this.__originalTranslate(u, d);
            }, l.scale = function (u, d) {
              c.scale(u, d), this.__originalScale(u, d);
            }, l.transform = function (u, d, h, p, f, g) {
              c.transform(u, d, h, p, f, g), this.__originalTransform(u, d, h, p, f, g);
            }, l.setTransform = function (u, d, h, p, f, g) {
              c.setTransform(u, d, h, p, f, g), this.__originalSetTransform(u, d, h, p, f, g);
            }, l.resetTransform = function () {
              c.resetTransform(), this.__originalResetTransform();
            }, l.rotate = function (u) {
              c.rotate(u), this.__originalRotate(u);
            }, l.clip = function (u) {
              c.clip(u), this.__originalClip(u);
            }, l.moveTo = function (u, d) {
              c.moveTo(u, d), this.__originalMoveTo(u, d);
            }, l.lineTo = function (u, d) {
              c.lineTo(u, d), this.__originalLineTo(u, d);
            }, l.bezierCurveTo = function (u, d, h, p, f, g) {
              c.bezierCurveTo(u, d, h, p, f, g), this.__originalBezierCurveTo(u, d, h, p, f, g);
            }, l.rect = function (u, d, h, p) {
              c.rect(u, d, h, p), this.__originalRect(u, d, h, p);
            }, l.closePath = function () {
              c.closePath(), this.__originalClosePath();
            }, l.beginPath = function () {
              c.beginPath(), this.__originalBeginPath();
            };
          })(o, this.suspendedCtx), this.setGState(e, [["BM", "source-over"]]);
        }
        endSMaskMode() {
          if (!this.inSMaskMode) throw new Error("endSMaskMode called while not in smask mode");
          this.ctx._removeMirroring(), Tji(this.ctx, this.suspendedCtx), this.ctx = this.suspendedCtx, this.suspendedCtx = null;
        }
        compose(e) {
          if (!this.current.activeSMask) return;
          e ? (e[0] = Math.floor(e[0]), e[1] = Math.floor(e[1]), e[2] = Math.ceil(e[2]), e[3] = Math.ceil(e[3])) : e = [0, 0, this.ctx.canvas.width, this.ctx.canvas.height];
          const n = this.current.activeSMask,
            i = this.suspendedCtx;
          this.composeSMask(i, n, this.ctx, e), this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height), this.ctx.restore();
        }
        composeSMask(e, n, i, r) {
          const s = r[0],
            o = r[1],
            a = r[2] - s,
            l = r[3] - o;
          a !== 0 && l !== 0 && (this.genericComposeSMask(n.context, i, a, l, n.subtype, n.backdrop, n.transferMap, s, o, n.offsetX, n.offsetY), e.save(), e.globalAlpha = 1, e.globalCompositeOperation = "source-over", e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(i.canvas, 0, 0), e.restore());
        }
        genericComposeSMask(e, n, i, r, s, o, a, l, c, u, d) {
          let h = e.canvas,
            p = l - u,
            f = c - d;
          if (o) if (p < 0 || f < 0 || p + i > h.width || f + r > h.height) {
            const _ = this.cachedCanvases.getCanvas("maskExtension", i, r),
              b = _.context;
            b.drawImage(h, -p, -f), b.globalCompositeOperation = "destination-atop", b.fillStyle = o, b.fillRect(0, 0, i, r), b.globalCompositeOperation = "source-over", h = _.canvas, p = f = 0;
          } else {
            e.save(), e.globalAlpha = 1, e.setTransform(1, 0, 0, 1, 0, 0);
            const _ = new Path2D();
            _.rect(p, f, i, r), e.clip(_), e.globalCompositeOperation = "destination-atop", e.fillStyle = o, e.fillRect(p, f, i, r), e.restore();
          }
          n.save(), n.globalAlpha = 1, n.setTransform(1, 0, 0, 1, 0, 0), s === "Alpha" && a ? n.filter = this.filterFactory.addAlphaFilter(a) : s === "Luminosity" && (n.filter = this.filterFactory.addLuminosityFilter(a));
          const g = new Path2D();
          g.rect(l, c, i, r), n.clip(g), n.globalCompositeOperation = "destination-in", n.drawImage(h, p, f, i, r, l, c, i, r), n.restore();
        }
        save(e) {
          this.inSMaskMode && Tji(this.ctx, this.suspendedCtx), this.ctx.save();
          const n = this.current;
          this.stateStack.push(n), this.current = n.clone(), this.dependencyTracker?.save(e);
        }
        restore(e) {
          this.dependencyTracker?.restore(e), this.stateStack.length !== 0 ? (this.current = this.stateStack.pop(), this.ctx.restore(), this.inSMaskMode && Tji(this.suspendedCtx, this.ctx), this.checkSMaskState(), this.pendingClip = null, this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null) : this.inSMaskMode && this.endSMaskMode();
        }
        transform(e, n, i, r, s, o, a) {
          this.dependencyTracker?.recordIncrementalData("transform", e), this.ctx.transform(n, i, r, s, o, a), this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null;
        }
        constructPath(e, n, i, r) {
          let [s] = i;
          if (r) {
            if (this.dependencyTracker !== null) {
              const o = n === _nn.stroke ? this.current.lineWidth / 2 : 0;
              this.dependencyTracker.resetBBox(e).recordBBox(e, this.ctx, r[0] - o, r[2] + o, r[1] - o, r[3] + o).recordDependencies(e, ["transform"]);
            }
            if (!(s instanceof Path2D)) {
              const o = i[0] = new Path2D();
              for (let a = 0, l = s.length; a < l;) switch (s[a++]) {
                case LS_:
                  o.moveTo(s[a++], s[a++]);
                  break;
                case OS_:
                  o.lineTo(s[a++], s[a++]);
                  break;
                case FS_:
                  o.bezierCurveTo(s[a++], s[a++], s[a++], s[a++], s[a++], s[a++]);
                  break;
                case BS_:
                  o.closePath();
                  break;
                default:
                  SC(`Unrecognized drawing path operator: ${s[a - 1]}`);
              }
              s = o;
            }
            u_.axialAlignedBoundingBox(r, PU(this.ctx), this.current.minMax), this[n](e, s), this._pathStartIdx = e;
          } else s ||= i[0] = new Path2D(), this[n](e, s);
        }
        closePath(e) {
          this.ctx.closePath();
        }
        stroke(e, n, i = !0) {
          const r = this.ctx,
            s = this.current.strokeColor;
          if (r.globalAlpha = this.current.strokeAlpha, this.contentVisible) if (typeof s == "object" && s?.getPattern) {
            const o = s.isModifyingCurrentTransform() ? r.getTransform() : null;
            if (r.save(), r.strokeStyle = s.getPattern(r, this, pXe(r), A9n, e), o) {
              const a = new Path2D();
              a.addPath(n, r.getTransform().invertSelf().multiplySelf(o)), n = a;
            }
            this.rescaleAndStroke(n, !1), r.restore();
          } else this.rescaleAndStroke(n, !0);
          this.dependencyTracker?.recordDependencies(e, Y0c), i && this.consumePath(e, n, this.current.getClippedPathBoundingBox(A9n, PU(this.ctx))), r.globalAlpha = this.current.fillAlpha;
        }
        closeStroke(e, n) {
          this.stroke(e, n);
        }
        fill(e, n, i = !0) {
          const r = this.ctx,
            s = this.current.fillColor;
          let o = !1;
          if (this.current.patternFill) {
            const l = s.isModifyingCurrentTransform() ? r.getTransform() : null;
            if (this.dependencyTracker?.save(e), r.save(), r.fillStyle = s.getPattern(r, this, pXe(r), CMt, e), l) {
              const c = new Path2D();
              c.addPath(n, r.getTransform().invertSelf().multiplySelf(l)), n = c;
            }
            o = !0;
          }
          const a = this.current.getClippedPathBoundingBox();
          this.contentVisible && a !== null && (this.pendingEOFill ? (r.fill(n, "evenodd"), this.pendingEOFill = !1) : r.fill(n)), this.dependencyTracker?.recordDependencies(e, GBs), o && (r.restore(), this.dependencyTracker?.restore(e)), i && this.consumePath(e, n, a);
        }
        eoFill(e, n) {
          this.pendingEOFill = !0, this.fill(e, n);
        }
        fillStroke(e, n) {
          this.fill(e, n, !1), this.stroke(e, n, !1), this.consumePath(e, n);
        }
        eoFillStroke(e, n) {
          this.pendingEOFill = !0, this.fillStroke(e, n);
        }
        closeFillStroke(e, n) {
          this.fillStroke(e, n);
        }
        closeEOFillStroke(e, n) {
          this.pendingEOFill = !0, this.fillStroke(e, n);
        }
        endPath(e, n) {
          this.consumePath(e, n);
        }
        rawFillPath(e, n) {
          this.ctx.fill(n), this.dependencyTracker?.recordDependencies(e, ak_).recordOperation(e);
        }
        clip(e) {
          this.dependencyTracker?.recordFutureForcedDependency("clipMode", e), this.pendingClip = bk_;
        }
        eoClip(e) {
          this.dependencyTracker?.recordFutureForcedDependency("clipMode", e), this.pendingClip = Q0c;
        }
        beginText(e) {
          this.current.textMatrix = null, this.current.textMatrixScale = 1, this.current.x = this.current.lineX = 0, this.current.y = this.current.lineY = 0, this.dependencyTracker?.recordOpenMarker(e).resetIncrementalData("sameLineText").resetIncrementalData("moveText", e);
        }
        endText(e) {
          const n = this.pendingTextPaths,
            i = this.ctx;
          if (this.dependencyTracker) {
            const {
              dependencyTracker: r
            } = this;
            n !== void 0 && r.recordFutureForcedDependency("textClip", r.getOpenMarker()).recordFutureForcedDependency("textClip", e), r.recordCloseMarker(e);
          }
          if (n !== void 0) {
            const r = new Path2D(),
              s = i.getTransform().invertSelf();
            for (const {
              transform: o,
              x: a,
              y: l,
              fontSize: c,
              path: u
            } of n) u && r.addPath(u, new DOMMatrix(o).preMultiplySelf(s).translate(a, l).scale(c, -c));
            i.clip(r);
          }
          delete this.pendingTextPaths;
        }
        setCharSpacing(e, n) {
          this.dependencyTracker?.recordSimpleData("charSpacing", e), this.current.charSpacing = n;
        }
        setWordSpacing(e, n) {
          this.dependencyTracker?.recordSimpleData("wordSpacing", e), this.current.wordSpacing = n;
        }
        setHScale(e, n) {
          this.dependencyTracker?.recordSimpleData("hScale", e), this.current.textHScale = n / 100;
        }
        setLeading(e, n) {
          this.dependencyTracker?.recordSimpleData("leading", e), this.current.leading = -n;
        }
        setFont(e, n, i) {
          this.dependencyTracker?.recordSimpleData("font", e).recordSimpleDataFromNamed("fontObj", n, e);
          const r = this.commonObjs.get(n),
            s = this.current;
          if (!r) throw new Error(`Can't find font for ${n}`);
          if (s.fontMatrix = r.fontMatrix || EBs, s.fontMatrix[0] !== 0 && s.fontMatrix[3] !== 0 || SC("Invalid font matrix for font " + n), i < 0 ? (i = -i, s.fontDirection = -1) : s.fontDirection = 1, this.current.font = r, this.current.fontSize = i, r.isType3Font) return;
          const o = r.loadedName || "sans-serif",
            a = r.systemFontInfo?.css || `"${o}", ${r.fallbackName}`;
          let l = "normal";
          r.black ? l = "900" : r.bold && (l = "bold");
          const c = r.italic ? "italic" : "normal";
          let u = i;
          i < 16 ? u = 16 : i > 100 && (u = 100), this.current.fontSizeScale = i / u, this.ctx.font = `${c} ${l} ${u}px ${a}`;
        }
        setTextRenderingMode(e, n) {
          this.dependencyTracker?.recordSimpleData("textRenderingMode", e), this.current.textRenderingMode = n;
        }
        setTextRise(e, n) {
          this.dependencyTracker?.recordSimpleData("textRise", e), this.current.textRise = n;
        }
        moveText(e, n, i) {
          this.dependencyTracker?.resetIncrementalData("sameLineText").recordIncrementalData("moveText", e), this.current.x = this.current.lineX += n, this.current.y = this.current.lineY += i;
        }
        setLeadingMoveText(e, n, i) {
          this.setLeading(e, -i), this.moveText(e, n, i);
        }
        setTextMatrix(e, n) {
          this.dependencyTracker?.recordSimpleData("textMatrix", e);
          const {
            current: i
          } = this;
          i.textMatrix = n, i.textMatrixScale = Math.hypot(n[0], n[1]), i.x = i.lineX = 0, i.y = i.lineY = 0;
        }
        nextLine(e) {
          this.moveText(e, 0, this.current.leading), this.dependencyTracker?.recordIncrementalData("moveText", this.dependencyTracker.getSimpleIndex("leading") ?? e);
        }
        #i(e, n, i) {
          const r = new Path2D();
          return r.addPath(e, new DOMMatrix(i).invertSelf().multiplySelf(n)), r;
        }
        paintChar(e, n, i, r, s, o) {
          const a = this.ctx,
            l = this.current,
            c = l.font,
            u = l.textRenderingMode,
            d = l.fontSize / l.fontSizeScale,
            h = u & v0c,
            p = !!(u & _0c),
            f = l.patternFill && !c.missingFile,
            g = l.patternStroke && !c.missingFile;
          let _;
          if ((c.disableFontFace || p || f || g) && !c.missingFile && (_ = c.getPathGenerator(this.commonObjs, n)), _ && (c.disableFontFace || f || g)) {
            a.save(), a.translate(i, r), a.scale(d, -d), this.dependencyTracker?.recordCharacterBBox(e, a, c);
            let b;
            if (h === Aji || h === w9n) if (s) {
              b = a.getTransform(), a.setTransform(...s);
              const y = this.#i(_, b, s);
              a.fill(y);
            } else a.fill(_);
            if (h === ABs || h === w9n) if (o) {
              b ||= a.getTransform(), a.setTransform(...o);
              const {
                  a: y,
                  b: S,
                  c: k,
                  d: w
                } = b,
                T = u_.inverseTransform(o),
                I = u_.transform([y, S, k, w, 0, 0], T);
              u_.singularValueDecompose2dScale(I, c1e), a.lineWidth *= Math.max(c1e[0], c1e[1]) / d, a.stroke(this.#i(_, b, o));
            } else a.lineWidth /= d, a.stroke(_);
            a.restore();
          } else (h === Aji || h === w9n) && (a.fillText(n, i, r), this.dependencyTracker?.recordCharacterBBox(e, a, c, d, i, r, () => a.measureText(n))), (h === ABs || h === w9n) && (this.dependencyTracker && this.dependencyTracker?.recordCharacterBBox(e, a, c, d, i, r, () => a.measureText(n)).recordDependencies(e, Y0c), a.strokeText(n, i, r));
          p && ((this.pendingTextPaths ||= []).push({
            transform: PU(a),
            x: i,
            y: r,
            fontSize: d,
            path: _
          }), this.dependencyTracker?.recordCharacterBBox(e, a, c, d, i, r));
        }
        get isFontSubpixelAAEnabled() {
          const {
            context: e
          } = this.cachedCanvases.getCanvas("isFontSubpixelAAEnabled", 10, 10);
          e.scale(1.5, 1), e.fillText("I", 0, 10);
          const n = e.getImageData(0, 0, 10, 10).data;
          let i = !1;
          for (let r = 3; r < n.length; r += 4) if (n[r] > 0 && n[r] < 255) {
            i = !0;
            break;
          }
          return nE(this, "isFontSubpixelAAEnabled", i);
        }
        showText(e, n) {
          this.dependencyTracker && (this.dependencyTracker.recordDependencies(e, lk_).resetBBox(e), this.current.textRenderingMode & _0c && this.dependencyTracker.recordFutureForcedDependency("textClip", e).inheritPendingDependenciesAsFutureForcedDependencies());
          const i = this.current,
            r = i.font;
          if (r.isType3Font) {
            this.showType3Text(e, n), this.dependencyTracker?.recordShowTextOperation(e);
            return;
          }
          const s = i.fontSize;
          if (s === 0) {
            this.dependencyTracker?.recordOperation(e);
            return;
          }
          const o = this.ctx,
            a = i.fontSizeScale,
            l = i.charSpacing,
            c = i.wordSpacing,
            u = i.fontDirection,
            d = i.textHScale * u,
            h = n.length,
            p = r.vertical,
            f = p ? 1 : -1,
            g = r.defaultVMetrics,
            _ = s * i.fontMatrix[0],
            b = i.textRenderingMode === Aji && !r.disableFontFace && !i.patternFill;
          o.save(), i.textMatrix && o.transform(...i.textMatrix), o.translate(i.x, i.y + i.textRise), u > 0 ? o.scale(d, -1) : o.scale(d, 1);
          let y, S;
          if (i.patternFill) {
            o.save();
            const A = i.fillColor.getPattern(o, this, pXe(o), CMt, e);
            y = PU(o), o.restore(), o.fillStyle = A;
          }
          if (i.patternStroke) {
            o.save();
            const A = i.strokeColor.getPattern(o, this, pXe(o), A9n, e);
            S = PU(o), o.restore(), o.strokeStyle = A;
          }
          let k = i.lineWidth;
          const w = i.textMatrixScale;
          if (w === 0 || k === 0) {
            const A = i.textRenderingMode & v0c;
            A !== ABs && A !== w9n || (k = this.getSinglePixelWidth());
          } else k /= w;
          if (a !== 1 && (o.scale(a, a), k /= a), o.lineWidth = k, r.isInvalidPDFjsFont) {
            const A = [];
            let P = 0;
            for (const N of n) A.push(N.unicode), P += N.width;
            const M = A.join("");
            if (o.fillText(M, 0, 0), this.dependencyTracker !== null) {
              const N = o.measureText(M);
              this.dependencyTracker.recordBBox(e, this.ctx, -N.actualBoundingBoxLeft, N.actualBoundingBoxRight, -N.actualBoundingBoxAscent, N.actualBoundingBoxDescent).recordShowTextOperation(e);
            }
            i.x += P * _ * d, o.restore(), this.compose();
            return;
          }
          let T,
            I = 0;
          for (T = 0; T < h; ++T) {
            const A = n[T];
            if (typeof A == "number") {
              I += f * A * s / 1e3;
              continue;
            }
            let P = !1;
            const M = (A.isSpace ? c : 0) + l,
              N = A.fontChar,
              O = A.accent;
            let U,
              j,
              $,
              H = A.width;
            if (p) {
              const W = A.vmetric || g,
                z = -(A.vmetric ? W[1] : .5 * H) * _,
                K = W[2] * _;
              H = W ? -W[0] : H, U = z / a, j = (I + K) / a;
            } else U = I / a, j = 0;
            if (r.remeasure && H > 0) {
              $ = o.measureText(N);
              const W = 1e3 * $.width / s * a;
              if (H < W && this.isFontSubpixelAAEnabled) {
                const z = H / W;
                P = !0, o.save(), o.scale(z, 1), U /= z;
              } else H !== W && (U += (H - W) / 2e3 * s / a);
            }
            if (this.contentVisible && (A.isInFont || r.missingFile)) {
              if (b && !O) o.fillText(N, U, j), this.dependencyTracker?.recordCharacterBBox(e, o, $ ? {
                bbox: null
              } : r, s / a, U, j, () => $ ?? o.measureText(N));else if (this.paintChar(e, N, U, j, y, S), O) {
                const W = U + s * O.offset.x / a,
                  z = j - s * O.offset.y / a;
                this.paintChar(e, O.fontChar, W, z, y, S);
              }
            }
            I += p ? H * _ - M * u : H * _ + M * u, P && o.restore();
          }
          p ? i.y -= I : i.x += I * d, o.restore(), this.compose(), this.dependencyTracker?.recordShowTextOperation(e);
        }
        showType3Text(e, n) {
          const i = this.ctx,
            r = this.current,
            s = r.font,
            o = r.fontSize,
            a = r.fontDirection,
            l = s.vertical ? 1 : -1,
            c = r.charSpacing,
            u = r.wordSpacing,
            d = r.textHScale * a,
            h = r.fontMatrix || EBs,
            p = n.length;
          let f, g, _, b;
          if (r.textRenderingMode === RS_ || o === 0) return;
          this._cachedScaleForStroking[0] = -1, this._cachedGetSinglePixelWidth = null, i.save(), r.textMatrix && i.transform(...r.textMatrix), i.translate(r.x, r.y + r.textRise), i.scale(d, a);
          const y = this.dependencyTracker;
          for (this.dependencyTracker = y ? new K0c(y, e) : null, f = 0; f < p; ++f) {
            if (g = n[f], typeof g == "number") {
              b = l * g * o / 1e3, this.ctx.translate(b, 0), r.x += b * d;
              continue;
            }
            const S = (g.isSpace ? u : 0) + c,
              k = s.charProcOperatorList[g.operatorListId];
            k ? this.contentVisible && (this.save(), i.scale(o, o), i.transform(...h), this.executeOperatorList(k), this.restore()) : SC(`Type3 character "${g.operatorListId}" is not available.`);
            const w = [g.width, 0];
            u_.applyTransform(w, h), _ = w[0] * o + S, i.translate(_, 0), r.x += _ * d;
          }
          i.restore(), y && (this.dependencyTracker = y);
        }
        setCharWidth(e, n, i) {}
        setCharWidthAndBounds(e, n, i, r, s, o, a) {
          const l = new Path2D();
          l.rect(r, s, o - r, a - s), this.ctx.clip(l), this.dependencyTracker?.recordBBox(e, this.ctx, r, o, s, a).recordClipBox(e, this.ctx, r, o, s, a), this.endPath(e);
        }
        getColorN_Pattern(e, n) {
          let i;
          if (n[0] === "TilingPattern") {
            const r = this.baseTransform || PU(this.ctx),
              s = {
                createCanvasGraphics: (o, a) => new opy(o, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
                  optionalContentConfig: this.optionalContentConfig,
                  markedContentStack: this.markedContentStack
                }, void 0, void 0, this.dependencyTracker ? new K0c(this.dependencyTracker, a, !0) : null)
              };
            i = new fk_(n, this.ctx, s, r);
          } else i = this._getPattern(e, n[1], n[2]);
          return i;
        }
        setStrokeColorN(e, ...n) {
          this.dependencyTracker?.recordSimpleData("strokeColor", e), this.current.strokeColor = this.getColorN_Pattern(e, n), this.current.patternStroke = !0;
        }
        setFillColorN(e, ...n) {
          this.dependencyTracker?.recordSimpleData("fillColor", e), this.current.fillColor = this.getColorN_Pattern(e, n), this.current.patternFill = !0;
        }
        setStrokeRGBColor(e, n) {
          this.dependencyTracker?.recordSimpleData("strokeColor", e), this.ctx.strokeStyle = this.current.strokeColor = n, this.current.patternStroke = !1;
        }
        setStrokeTransparent(e) {
          this.dependencyTracker?.recordSimpleData("strokeColor", e), this.ctx.strokeStyle = this.current.strokeColor = "transparent", this.current.patternStroke = !1;
        }
        setFillRGBColor(e, n) {
          this.dependencyTracker?.recordSimpleData("fillColor", e), this.ctx.fillStyle = this.current.fillColor = n, this.current.patternFill = !1;
        }
        setFillTransparent(e) {
          this.dependencyTracker?.recordSimpleData("fillColor", e), this.ctx.fillStyle = this.current.fillColor = "transparent", this.current.patternFill = !1;
        }
        _getPattern(e, n, i = null) {
          let r;
          return this.cachedPatterns.has(n) ? r = this.cachedPatterns.get(n) : (r = (function (o) {
            switch (o[0]) {
              case "RadialAxial":
                return new uk_(o);
              case "Mesh":
                return new dk_(o);
              case "Dummy":
                return new hk_();
            }
            throw new Error(`Unknown IR type: ${o[0]}`);
          })(this.getObject(e, n)), this.cachedPatterns.set(n, r)), i && (r.matrix = i), r;
        }
        shadingFill(e, n) {
          if (!this.contentVisible) return;
          const i = this.ctx;
          this.save(e);
          const r = this._getPattern(e, n);
          i.fillStyle = r.getPattern(i, this, pXe(i), R9n, e);
          const s = pXe(i);
          if (s) {
            const {
                width: o,
                height: a
              } = i.canvas,
              l = Snn.slice();
            u_.axialAlignedBoundingBox([0, 0, o, a], s, l);
            const [c, u, d, h] = l;
            this.ctx.fillRect(c, u, d - c, h - u);
          } else this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
          this.dependencyTracker?.resetBBox(e).recordFullPageBBox(e).recordDependencies(e, ck_).recordDependencies(e, GBs).recordOperation(e), this.compose(this.current.getClippedPathBoundingBox()), this.restore(e);
        }