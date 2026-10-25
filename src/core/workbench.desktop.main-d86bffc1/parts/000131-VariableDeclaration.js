var e0i,
  v5t,
  xVg = W({
    "fullFileRenderStrategy.js"() {
      "use strict";

      I(), Jt(), Tm(), ii(), tse(), sus(), uQc(), cSn(), o6e(), lSn(), lQc(), e0i = class vK extends ous {
        constructor(t, n, i, r) {
          super(t, n, i, r), this.type = "fullfile", this.wgsl = aus, this._activeDoubleBufferIndex = 0, this._upToDateLines = [new Set(), new Set()], this._visibleObjectCount = 0, this._finalRenderedLine = 0, this._scrollInitialized = !1, this._queuedBufferUpdates = [[], []];
          const s = vK.maxSupportedLines * vK.maxSupportedColumns * 6 * Float32Array.BYTES_PER_ELEMENT;
          this._cellBindBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco full file cell buffer",
            size: s,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          })).object, this._cellValueBuffers = [new ArrayBuffer(s), new ArrayBuffer(s)];
          const o = 2;
          this._scrollOffsetBindBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco scroll offset buffer",
            size: o * Float32Array.BYTES_PER_ELEMENT,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          })).object, this._scrollOffsetValueBuffer = new Float32Array(o);
        }
        get bindGroupEntries() {
          return [{
            binding: 1,
            resource: {
              buffer: this._cellBindBuffer
            }
          }, {
            binding: 6,
            resource: {
              buffer: this._scrollOffsetBindBuffer
            }
          }];
        }
        onConfigurationChanged(t) {
          return this._invalidateAllLines(), this._queueBufferUpdate(t), !0;
        }
        onDecorationsChanged(t) {
          return this._invalidateAllLines(), !0;
        }
        onTokensChanged(t) {
          for (const n of t.ranges) this._invalidateLineRange(n.fromLineNumber, n.toLineNumber);
          return !0;
        }
        onLinesDeleted(t) {
          return this._invalidateLinesFrom(t.fromLineNumber), this._queueBufferUpdate(t), !0;
        }
        onLinesInserted(t) {
          return this._invalidateLinesFrom(t.fromLineNumber), !0;
        }
        onLinesChanged(t) {
          return this._invalidateLineRange(t.fromLineNumber, t.fromLineNumber + t.count), !0;
        }
        onScrollChanged(t) {
          const n = ua().devicePixelRatio;
          return this._scrollOffsetValueBuffer[0] = (t?.scrollLeft ?? this._context.viewLayout.getCurrentScrollLeft()) * n, this._scrollOffsetValueBuffer[1] = (t?.scrollTop ?? this._context.viewLayout.getCurrentScrollTop()) * n, this._device.queue.writeBuffer(this._scrollOffsetBindBuffer, 0, this._scrollOffsetValueBuffer), !0;
        }
        onThemeChanged(t) {
          return this._invalidateAllLines(), !0;
        }
        onLineMappingChanged(t) {
          return this._invalidateAllLines(), this._queueBufferUpdate(t), !0;
        }
        onZonesChanged(t) {
          return this._invalidateAllLines(), this._queueBufferUpdate(t), !0;
        }
        _invalidateAllLines() {
          this._upToDateLines[0].clear(), this._upToDateLines[1].clear();
        }
        _invalidateLinesFrom(t) {
          for (const n of [0, 1]) {
            const i = this._upToDateLines[n];
            for (const r of i) r >= t && i.delete(r);
          }
        }
        _invalidateLineRange(t, n) {
          for (let i = t; i <= n; i++) this._upToDateLines[0].delete(i), this._upToDateLines[1].delete(i);
        }
        reset() {
          this._invalidateAllLines();
          for (const t of [0, 1]) {
            const n = new Float32Array(this._cellValueBuffers[t]);
            n.fill(0, 0, n.length), this._device.queue.writeBuffer(this._cellBindBuffer, 0, n.buffer, 0, n.byteLength);
          }
          this._finalRenderedLine = 0;
        }
        update(t, n) {
          let i = "",
            r,
            s = 0,
            o = 0,
            a = 0,
            c = 0,
            l = 0,
            u = 0,
            h,
            p = 0,
            g = 0,
            f = 0,
            v = 0,
            b,
            y,
            w,
            E,
            x,
            A = 0,
            M = 0,
            D;
          const L = ua().devicePixelRatio;
          let O;
          this._scrollInitialized || (this.onScrollChanged(), this._scrollInitialized = !0);
          const F = new Float32Array(this._cellValueBuffers[this._activeDoubleBufferIndex]),
            H = vK.maxSupportedColumns * 6,
            B = this._upToDateLines[this._activeDoubleBufferIndex];
          let G = 3e3,
            j = 0;
          const q = this._queuedBufferUpdates[this._activeDoubleBufferIndex];
          for (; q.length;) {
            const Y = q.shift();
            switch (Y.type) {
              case 2:
              case 8:
              case 17:
                {
                  F.fill(0), G = 1, j = Math.max(j, this._finalRenderedLine), this._finalRenderedLine = 0;
                  break;
                }
              case 10:
                {
                  const Z = (Y.fromLineNumber - 1) * vK.maxSupportedColumns * 6,
                    X = Y.toLineNumber * vK.maxSupportedColumns * 6,
                    K = (this._finalRenderedLine - (Y.toLineNumber - Y.fromLineNumber + 1)) * vK.maxSupportedColumns * 6;
                  F.set(F.subarray(X), Z), F.fill(0, K), G = Math.min(G, Y.fromLineNumber), j = Math.max(j, this._finalRenderedLine), this._finalRenderedLine -= Y.toLineNumber - Y.fromLineNumber + 1;
                  break;
                }
            }
          }
          for (o = t.startLineNumber; o <= t.endLineNumber; o++) {
            if (!this._viewGpuContext.canRender(n, t, o)) {
              A = (o - 1) * vK.maxSupportedColumns * 6, M = o * vK.maxSupportedColumns * 6, F.fill(0, A, M), G = Math.min(G, o), j = Math.max(j, o);
              continue;
            }
            if (!B.has(o)) {
              G = Math.min(G, o), j = Math.max(j, o), E = t.getViewLineRenderingData(o), u = 0, O = JCi(E, n), s = n.spaceWidth * L, c = 0, D = E.tokens, g = E.minColumn - 1, f = 0;
              for (let Y = 0, Z = D.getCount(); Y < Z; Y++) if (f = D.getEndOffset(Y), !(f <= g)) {
                for (v = D.getMetadata(Y), a = g; a < f && !(a > vK.maxSupportedColumns); a++) {
                  if (r = O.getSegmentAtIndex(a), r === void 0) continue;
                  i = r, E.isBasicASCII && n.useMonospaceOptimizations || (s = this.glyphRasterizer.getTextMetrics(i).width), y = void 0, b = void 0, w = void 0;
                  for (x of E.inlineDecorations) {
                    if (o < x.range.startLineNumber || o > x.range.endLineNumber || o === x.range.startLineNumber && a < x.range.startColumn - 1 || o === x.range.endLineNumber && a >= x.range.endColumn - 1) continue;
                    const K = eT.decorationCssRuleExtractor.getStyleRules(this._viewGpuContext.canvas.domNode, x.inlineClassName);
                    for (const Q of K) for (const te of Q.style) {
                      const ee = Q.styleMap.get(te)?.toString() ?? "";
                      switch (te) {
                        case "color":
                          {
                            const ne = Ri.Format.CSS.parse(ee);
                            if (!ne) throw new ld("Invalid color format " + ee);
                            y = ne.toNumber32Bit();
                            break;
                          }
                        case "font-weight":
                          {
                            EVg(ee) >= 400 ? b = !0 : b = !1;
                            break;
                          }
                        case "opacity":
                          {
                            w = IVg(ee);
                            break;
                          }
                        default:
                          throw new ld("Unexpected inline decoration style");
                      }
                    }
                  }
                  if (i === " " || i === "	") {
                    if (p = ((o - 1) * vK.maxSupportedColumns + a) * 6, F.fill(0, p, p + 6), i === "	") {
                      const K = a + u;
                      u = kM.nextRenderTabStop(a + u, E.tabSize), c += s * (u - K), u -= a + 1;
                    } else c += s;
                    continue;
                  }
                  const X = eT.decorationStyleCache.getOrCreateEntry(y, b, w);
                  h = this._viewGpuContext.atlas.getGlyph(this.glyphRasterizer, i, v, X, c), l = Math.round(t.relativeVerticalOffset[o - t.startLineNumber] * L + Math.floor((t.lineHeight * L - (h.fontBoundingBoxAscent + h.fontBoundingBoxDescent)) / 2) + h.fontBoundingBoxAscent), p = ((o - 1) * vK.maxSupportedColumns + a) * 6, F[p + 0] = Math.floor(c), F[p + 1] = l, F[p + 4] = h.glyphIndex, F[p + 5] = h.pageIndex, c += s;
                }
                g = f;
              }
              A = ((o - 1) * vK.maxSupportedColumns + f) * 6, M = o * vK.maxSupportedColumns * 6, F.fill(0, A, M), B.add(o);
            }
          }
          const z = (t.endLineNumber - t.startLineNumber + 1) * H;
          return G = Math.min(G, vK.maxSupportedLines), j = Math.min(j, vK.maxSupportedLines), G <= j && this._device.queue.writeBuffer(this._cellBindBuffer, (G - 1) * H * Float32Array.BYTES_PER_ELEMENT, F.buffer, (G - 1) * H * Float32Array.BYTES_PER_ELEMENT, (j - G + 1) * H * Float32Array.BYTES_PER_ELEMENT), this._finalRenderedLine = Math.max(this._finalRenderedLine, j), this._activeDoubleBufferIndex = this._activeDoubleBufferIndex ? 0 : 1, this._visibleObjectCount = z, z;
        }
        draw(t, n) {
          if (this._visibleObjectCount <= 0) throw new ld("Attempt to draw 0 objects");
          t.draw(sXe.length / 2, this._visibleObjectCount, void 0, (n.startLineNumber - 1) * vK.maxSupportedColumns);
        }
        _queueBufferUpdate(t) {
          this._queuedBufferUpdates[0].push(t), this._queuedBufferUpdates[1].push(t);
        }
      }, e0i.maxSupportedLines = 3e3, e0i.maxSupportedColumns = 200, v5t = e0i;
    }
  }),
  t0i,
  AVg = W({
    "viewLinesGpu.js"() {
      "use strict";

      I(), Jt(), ii(), Ya(), nt(), Xn(), ya(), rr(), nus(), cSn(), o6e(), lSn(), r5t(), OU(), Nls(), tse(), ius(), sus(), TVg(), xVg(), we(), eus(), t0i = class extends YW {
        constructor(e, t, n, i) {
          super(e), this._viewGpuContext = t, this._instantiationService = n, this._logService = i, this._atlasGpuTextureVersions = [], this._initialized = !1, this._glyphRasterizer = this._register(new on()), this._renderStrategy = this._register(new on()), this._renderStrategyBindGroupListener = this._register(new on()), this.canvas = this._viewGpuContext.canvas.domNode, this._register(Kc(r => {
            this._viewGpuContext.canvasDevicePixelDimensions.read(r);
            const s = this._lastViewportData;
            s && setTimeout(() => {
              s === this._lastViewportData && this.renderText(s);
            });
          })), this.initWebgpu();
        }
        async initWebgpu() {
          if (this._device = eT.deviceSync || (await eT.device), this._store.isDisposed) return;
          const e = eT.atlas;
          this._register(e.onDidDeleteGlyphs(() => {
            this._atlasGpuTextureVersions.length = 0, this._atlasGpuTextureVersions[0] = 0, this._atlasGpuTextureVersions[1] = 0, this._renderStrategy.value.reset();
          }));
          const t = navigator.gpu.getPreferredCanvasFormat();
          this._viewGpuContext.ctx.configure({
            device: this._device,
            format: t,
            alphaMode: "premultiplied"
          }), this._renderPassColorAttachment = {
            view: null,
            loadOp: "load",
            storeOp: "store"
          }, this._renderPassDescriptor = {
            label: "Monaco render pass",
            colorAttachments: [this._renderPassColorAttachment]
          };
          let n;
          {
            let a;
            (u => {
              u[u.FloatsPerEntry = 6] = "FloatsPerEntry", u[u.BytesPerEntry = 24] = "BytesPerEntry", u[u.Offset_CanvasWidth____ = 0] = "Offset_CanvasWidth____", u[u.Offset_CanvasHeight___ = 1] = "Offset_CanvasHeight___", u[u.Offset_ViewportOffsetX = 2] = "Offset_ViewportOffsetX", u[u.Offset_ViewportOffsetY = 3] = "Offset_ViewportOffsetY", u[u.Offset_ViewportWidth__ = 4] = "Offset_ViewportWidth__", u[u.Offset_ViewportHeight_ = 5] = "Offset_ViewportHeight_";
            })(a || (a = {}));
            const c = new Float32Array(6),
              l = (u = this.canvas.width, h = this.canvas.height) => (c[0] = u, c[1] = h, c[2] = Math.ceil(this._context.configuration.options.get(151).contentLeft * ua().devicePixelRatio), c[3] = 0, c[4] = c[0] - c[2], c[5] = c[1] - c[3], c);
            n = this._register(FY.createBuffer(this._device, {
              label: "Monaco uniform buffer",
              size: 24,
              usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            }, () => l())).object, this._register(KO(this._viewGpuContext.canvasDevicePixelDimensions, ({
              width: u,
              height: h
            }) => {
              this._device.queue.writeBuffer(n, 0, l(u, h));
            })), this._register(KO(this._viewGpuContext.contentLeft, () => {
              this._device.queue.writeBuffer(n, 0, l());
            }));
          }
          let i;
          {
            let a;
            (c => {
              c[c.FloatsPerEntry = 2] = "FloatsPerEntry", c[c.BytesPerEntry = 8] = "BytesPerEntry", c[c.Offset_Width_ = 0] = "Offset_Width_", c[c.Offset_Height = 1] = "Offset_Height";
            })(a || (a = {})), i = this._register(FY.createBuffer(this._device, {
              label: "Monaco atlas info uniform buffer",
              size: 8,
              usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            }, () => {
              const c = new Float32Array(2);
              return c[0] = e.pageSize, c[1] = e.pageSize, c;
            })).object;
          }
          const r = this._context.configuration.options.get(51),
            s = this._context.configuration.options.get(54);
          this._glyphRasterizer.value = this._register(new f5t(s, r, this._viewGpuContext.devicePixelRatio.get(), eT.decorationStyleCache)), this._register(KO(this._viewGpuContext.devicePixelRatio, () => {
            this._refreshGlyphRasterizer();
          })), this._renderStrategy.value = this._instantiationService.createInstance(v5t, this._context, this._viewGpuContext, this._device, this._glyphRasterizer), this._glyphStorageBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco glyph storage buffer",
            size: gve.maximumPageCount * (fse.maximumGlyphCount * 24),
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          })).object, this._atlasGpuTextureVersions[0] = 0, this._atlasGpuTextureVersions[1] = 0, this._atlasGpuTexture = this._register(FY.createTexture(this._device, {
            label: "Monaco atlas texture",
            format: "rgba8unorm",
            size: {
              width: e.pageSize,
              height: e.pageSize,
              depthOrArrayLayers: gve.maximumPageCount
            },
            dimension: "2d",
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          })).object, this._updateAtlasStorageBufferAndTexture(), this._vertexBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco vertex buffer",
            size: sXe.byteLength,
            usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
          }, sXe)).object;
          const o = this._device.createShaderModule({
            label: "Monaco shader module",
            code: this._renderStrategy.value.wgsl
          });
          if (this._pipeline = this._device.createRenderPipeline({
            label: "Monaco render pipeline",
            layout: "auto",
            vertex: {
              module: o,
              buffers: [{
                arrayStride: 2 * Float32Array.BYTES_PER_ELEMENT,
                attributes: [{
                  shaderLocation: 0,
                  offset: 0,
                  format: "float32x2"
                }]
              }]
            },
            fragment: {
              module: o,
              targets: [{
                format: t,
                blend: {
                  color: {
                    srcFactor: "src-alpha",
                    dstFactor: "one-minus-src-alpha"
                  },
                  alpha: {
                    srcFactor: "src-alpha",
                    dstFactor: "one-minus-src-alpha"
                  }
                }
              }]
            }
          }), this._rebuildBindGroup = () => {
            this._bindGroup = this._device.createBindGroup({
              label: "Monaco bind group",
              layout: this._pipeline.getBindGroupLayout(0),
              entries: [{
                binding: 0,
                resource: {
                  buffer: this._glyphStorageBuffer
                }
              }, {
                binding: 2,
                resource: this._device.createSampler({
                  label: "Monaco atlas sampler",
                  magFilter: "nearest",
                  minFilter: "nearest"
                })
              }, {
                binding: 3,
                resource: this._atlasGpuTexture.createView()
              }, {
                binding: 4,
                resource: {
                  buffer: n
                }
              }, {
                binding: 5,
                resource: {
                  buffer: i
                }
              }, ...this._renderStrategy.value.bindGroupEntries]
            });
          }, this._rebuildBindGroup(), this._initialized = !0, this._initViewportData) {
            for (const a of this._initViewportData) this.renderText(a);
            this._initViewportData = void 0;
          }
        }
        _refreshRenderStrategy(e) {
          if (this._renderStrategy.value?.type === "viewport" || e.endLineNumber < v5t.maxSupportedLines && this._viewportMaxColumn(e) < v5t.maxSupportedColumns) return;
          this._logService.trace(`File is larger than ${v5t.maxSupportedLines} lines or ${v5t.maxSupportedColumns} columns, switching to viewport render strategy`);
          const t = this._instantiationService.createInstance(dQc, this._context, this._viewGpuContext, this._device, this._glyphRasterizer);
          this._renderStrategy.value = t, this._renderStrategyBindGroupListener.value = t.onDidChangeBindGroupEntries(() => this._rebuildBindGroup?.()), this._rebuildBindGroup?.();
        }
        _viewportMaxColumn(e) {
          let t = 0,
            n;
          for (let i = e.startLineNumber; i <= e.endLineNumber; i++) n = e.getViewLineRenderingData(i), t = Math.max(t, n.maxColumn);
          return t;
        }
        _updateAtlasStorageBufferAndTexture() {
          for (const [e, t] of eT.atlas.pages.entries()) {
            if (e >= gve.maximumPageCount) {
              console.log(`Attempt to upload atlas page [${e}], only ${gve.maximumPageCount} are supported currently`);
              continue;
            }
            if (t.version === this._atlasGpuTextureVersions[e]) continue;
            this._logService.trace("Updating atlas page[", e, "] from version ", this._atlasGpuTextureVersions[e], " to version ", t.version);
            const n = 6 * fse.maximumGlyphCount,
              i = new Float32Array(n);
            let r = 0;
            for (const s of t.glyphs) i[r + 0] = s.x, i[r + 0 + 1] = s.y, i[r + 2] = s.w, i[r + 2 + 1] = s.h, i[r + 4] = s.originOffsetX, i[r + 4 + 1] = s.originOffsetY, r += 6;
            if (r / 6 > fse.maximumGlyphCount) throw new Error(`Attempting to write more glyphs (${r / 6}) than the GPUBuffer can hold (${fse.maximumGlyphCount})`);
            this._device.queue.writeBuffer(this._glyphStorageBuffer, e * 6 * fse.maximumGlyphCount * Float32Array.BYTES_PER_ELEMENT, i, 0, 6 * fse.maximumGlyphCount), t.usedArea.right - t.usedArea.left > 0 && t.usedArea.bottom - t.usedArea.top > 0 && this._device.queue.copyExternalImageToTexture({
              source: t.source
            }, {
              texture: this._atlasGpuTexture,
              origin: {
                x: t.usedArea.left,
                y: t.usedArea.top,
                z: e
              }
            }, {
              width: t.usedArea.right - t.usedArea.left + 1,
              height: t.usedArea.bottom - t.usedArea.top + 1
            }), this._atlasGpuTextureVersions[e] = t.version;
          }
        }
        prepareRender(e) {
          throw new ld("Should not be called");
        }
        render(e) {
          throw new ld("Should not be called");
        }
        onConfigurationChanged(e) {
          return this._refreshGlyphRasterizer(), !0;
        }
        onCursorStateChanged(e) {
          return !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onLinesChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onLineMappingChanged(e) {
          return !0;
        }
        onRevealRangeRequest(e) {
          return !0;
        }
        onScrollChanged(e) {
          return !0;
        }
        onThemeChanged(e) {
          return !0;
        }
        onZonesChanged(e) {
          return !0;
        }
        _refreshGlyphRasterizer() {
          const e = this._glyphRasterizer.value;
          if (!e) return;
          const t = this._context.configuration.options.get(51),
            n = this._context.configuration.options.get(54),
            i = this._viewGpuContext.devicePixelRatio.get();
          (e.fontFamily !== t || e.fontSize !== n || e.devicePixelRatio !== i) && (this._glyphRasterizer.value = new f5t(n, t, i, eT.decorationStyleCache));
        }
        renderText(e) {
          if (this._initialized) return this._refreshRenderStrategy(e), this._renderText(e);
          this._initViewportData = this._initViewportData ?? [], this._initViewportData.push(e);
        }
        _renderText(e) {
          this._viewGpuContext.rectangleRenderer.draw(e);
          const t = new aSn(this._context.configuration, this._context.theme.type);
          this._renderStrategy.value.update(e, t), this._updateAtlasStorageBufferAndTexture();
          const n = this._device.createCommandEncoder({
            label: "Monaco command encoder"
          });
          this._renderPassColorAttachment.view = this._viewGpuContext.ctx.getCurrentTexture().createView({
            label: "Monaco canvas texture view"
          });
          const i = n.beginRenderPass(this._renderPassDescriptor);
          i.setPipeline(this._pipeline), i.setVertexBuffer(0, this._vertexBuffer);
          const r = Math.ceil(this._viewGpuContext.contentLeft.get() * this._viewGpuContext.devicePixelRatio.get());
          i.setScissorRect(r, 0, this.canvas.width - r, this.canvas.height), i.setBindGroup(0, this._bindGroup), this._renderStrategy.value.draw(i, e), i.end();
          const s = n.finish();
          this._device.queue.submit([s]), this._lastViewportData = e, this._lastViewLineOptions = t;
        }
        linesVisibleRangesForRange(e, t) {
          if (!this._lastViewportData) return null;
          const n = e.endLineNumber,
            i = _t.intersectRanges(e, this._lastViewportData.visibleRange);
          if (!i) return null;
          const r = this._lastViewportData.startLineNumber,
            s = this._lastViewportData.endLineNumber,
            o = this._lastViewportData,
            a = this._lastViewLineOptions;
          if (!o || !a) return null;
          const c = [];
          let l = 0;
          t && (l = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(i.startLineNumber, 1)).lineNumber);
          for (let u = i.startLineNumber; u <= i.endLineNumber; u++) {
            if (u < r || u > s) continue;
            const h = u === i.startLineNumber ? i.startColumn : 1,
              p = u !== i.endLineNumber,
              g = p ? this._context.viewModel.getLineMaxColumn(u) : i.endColumn,
              f = this._visibleRangesForLineRange(u, h, g);
            if (f) {
              if (t && u < n) {
                const v = l;
                l = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(u + 1, 1)).lineNumber, v !== l && (f.ranges[f.ranges.length - 1].width += a.spaceWidth);
              }
              c.push(new ils(f.outsideRenderedLine, u, MCi.from(f.ranges), p));
            }
          }
          return c.length === 0 ? null : c;
        }
        _visibleRangesForLineRange(e, t, n) {
          if (this.shouldRender()) return null;
          const i = this._lastViewportData,
            r = this._lastViewLineOptions;
          if (!i || !r || e < i.startLineNumber || e > i.endLineNumber) return null;
          const s = i.getViewLineRenderingData(e),
            o = s.content;
          let a;
          s.isBasicASCII && r.useMonospaceOptimizations || (a = JCi(s, r));
          let c = "",
            l = 0,
            u = 0;
          for (let f = 0; f < t - 1; f++) {
            if (s.isBasicASCII && r.useMonospaceOptimizations) c = o.charAt(f);else {
              if (c = a.getSegmentAtIndex(f), c === void 0) continue;
              u += this._renderStrategy.value.glyphRasterizer.getTextMetrics(c).width / ua().devicePixelRatio - r.spaceWidth;
            }
            c === "	" ? l = kM.nextRenderTabStop(l, s.tabSize) : l++;
          }
          let h = l,
            p = 0;
          for (let f = t - 1; f < n - 1; f++) {
            if (s.isBasicASCII && r.useMonospaceOptimizations) c = o.charAt(f);else {
              if (c = a.getSegmentAtIndex(f), c === void 0) continue;
              p += this._renderStrategy.value.glyphRasterizer.getTextMetrics(c).width / ua().devicePixelRatio - r.spaceWidth;
            }
            c === "	" ? h = kM.nextRenderTabStop(h, s.tabSize) : h++;
          }
          return new DCi(!1, [new n6e(l * r.spaceWidth + u, (h - l) * r.spaceWidth + p)]);
        }
        visibleRangeForPosition(e) {
          const t = this._visibleRangesForLineRange(e.lineNumber, e.column, e.column);
          return t ? new rls(t.outsideRenderedLine, t.ranges[0].left) : null;
        }
        getLineWidth(e) {
          if (!this._lastViewportData || !this._lastViewLineOptions || !this._viewGpuContext.canRender(this._lastViewLineOptions, this._lastViewportData, e)) return;
          const t = this._lastViewportData.getViewLineRenderingData(e),
            i = this._visibleRangesForLineRange(e, 1, t.maxColumn)?.ranges.at(-1);
          if (i) return i.width;
        }
        getPositionAtCoordinate(e, t) {
          if (!this._lastViewportData || !this._lastViewLineOptions || !this._viewGpuContext.canRender(this._lastViewLineOptions, this._lastViewportData, e)) return;
          const n = this._lastViewportData.getViewLineRenderingData(e),
            i = n.content,
            r = ua().devicePixelRatio,
            s = t * r,
            o = this._lastViewLineOptions.spaceWidth * r,
            a = JCi(n, this._lastViewLineOptions);
          let c = 0,
            l = 0,
            u = 0,
            h = 0;
          for (let p = 0; p < i.length; p++) {
            const g = a.getSegmentAtIndex(p);
            if (g === void 0) {
              h++;
              continue;
            }
            if (g === "	") {
              const f = p + u;
              u = kM.nextRenderTabStop(p + u, n.tabSize), l = o * (u - f), u -= p + 1;
            } else n.isBasicASCII && this._lastViewLineOptions.useMonospaceOptimizations ? l = o : l = this._renderStrategy.value.glyphRasterizer.getTextMetrics(g).width;
            if (s < c + l / 2) break;
            c += l, h++;
          }
          return new Yn(e, h + 1);
        }
      }, t0i = re([C(2, wt), C(3, Gn)], t0i);
    }
  }),
  RVg = W({
    "textAreaEditContext.css"() {}
  }),
  hQc,
  _5t,
  pQc = W({
    "ime.js"() {
      "use strict";

      I(), Ct(), hQc = class {
        constructor() {
          this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._enabled = !0;
        }
        get enabled() {
          return this._enabled;
        }
        enable() {
          this._enabled = !0, this._onDidChange.fire();
        }
        disable() {
          this._enabled = !1, this._onDidChange.fire();
        }
      }, _5t = new hQc();
    }
  }),
  Yr,
  ao = W({
    "keybinding.js"() {
      "use strict";

      I(), nt(), Yr = vn("keybindingService");
    }
  }),
  lus,
  mQc = W({
    "editContext.js"() {
      "use strict";

      I(), OU(), lus = class extends YW {};
    }
  });
function uus(e, t) {
  if (e.get(2) === 1) {
    const i = t.lookupKeybinding("editor.action.toggleScreenReaderAccessibilityMode")?.getAriaLabel(),
      r = t.lookupKeybinding("workbench.action.showCommands")?.getAriaLabel(),
      s = t.lookupKeybinding("workbench.action.openGlobalKeybindings")?.getAriaLabel(),
      o = k(182, null);
    return i ? k(183, null, o, i) : r ? k(184, null, o, r) : s ? k(185, null, o, s) : o;
  }
  return e.get(4);
}
function gQc(e) {
  let t = 0,
    n = -1;
  do {
    if (n = e.indexOf(`
`, n + 1), n === -1) break;
    t++;
  } while (!0);
  return t;
}
var dus,
  fQc = W({
    "screenReaderUtils.js"() {
      "use strict";

      I(), rr(), ut(), dus = class Qni {
        static _getPageOfLine(t, n) {
          return Math.floor((t - 1) / n);
        }
        static _getRangeForPage(t, n) {
          const i = t * n,
            r = i + 1,
            s = i + n;
          return new _t(r, 1, s + 1, 1);
        }
        static fromEditorSelection(t, n, i, r) {
          const o = Qni._getPageOfLine(n.startLineNumber, i),
            a = Qni._getRangeForPage(o, i),
            c = Qni._getPageOfLine(n.endLineNumber, i),
            l = Qni._getRangeForPage(c, i);
          let u = a.intersectRanges(new _t(1, 1, n.startLineNumber, n.startColumn));
          if (r && t.getValueLengthInRange(u, 1) > 500) {
            const y = t.modifyPosition(u.getEndPosition(), -500);
            u = _t.fromPositions(y, u.getEndPosition());
          }
          const h = t.getValueInRange(u, 1),
            p = t.getLineCount(),
            g = t.getLineMaxColumn(p);
          let f = l.intersectRanges(new _t(n.endLineNumber, n.endColumn, p, g));
          if (r && t.getValueLengthInRange(f, 1) > 500) {
            const y = t.modifyPosition(f.getStartPosition(), 500);
            f = _t.fromPositions(f.getStartPosition(), y);
          }
          const v = t.getValueInRange(f, 1);
          let b;
          if (o === c || o + 1 === c) b = t.getValueInRange(n, 1);else {
            const y = a.intersectRanges(n),
              w = l.intersectRanges(n);
            b = t.getValueInRange(y, 1) + "\u2026" + t.getValueInRange(w, 1);
          }
          return r && b.length > 2 * 500 && (b = b.substring(0, 500) + "\u2026" + b.substring(b.length - 500, b.length)), {
            value: h + b + v,
            selection: n,
            selectionStart: h.length,
            selectionEnd: h.length + b.length,
            startPositionWithinEditor: u.getStartPosition(),
            newlineCountBeforeSelection: u.endLineNumber - u.startLineNumber
          };
        }
      };
    }
  });
function MVg(e, t, n, i) {
  if (t.length === 0) return 0;
  const r = e.createElement("div");
  r.style.position = "absolute", r.style.top = "-50000px", r.style.width = "50000px";
  const s = e.createElement("span");
  v2(s, n), s.style.whiteSpace = "pre", s.style.tabSize = `${i * n.spaceWidth}px`, s.append(t), r.appendChild(s), e.body.appendChild(r);
  const o = s.offsetWidth;
  return r.remove(), o;
}