var _Rr,
  nbn,
  Lm1 = L({
    "fullFileRenderStrategy.js"() {
      "use strict";

      E(), qn(), pb(), bi(), Mve(), RZo(), lah(), Zli(), P1t(), gRr(), aah(), _Rr = class Lre extends PZo {
        constructor(e, n, i, r) {
          super(e, n, i, r), this.type = "fullfile", this.wgsl = MZo, this._activeDoubleBufferIndex = 0, this._upToDateLines = [new Set(), new Set()], this._visibleObjectCount = 0, this._finalRenderedLine = 0, this._scrollInitialized = !1, this._queuedBufferUpdates = [[], []];
          const s = Lre.maxSupportedLines * Lre.maxSupportedColumns * 6 * Float32Array.BYTES_PER_ELEMENT;
          this._cellBindBuffer = this._register(_oe.createBuffer(this._device, {
            label: "Monaco full file cell buffer",
            size: s,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          })).object, this._cellValueBuffers = [new ArrayBuffer(s), new ArrayBuffer(s)];
          const o = 2;
          this._scrollOffsetBindBuffer = this._register(_oe.createBuffer(this._device, {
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
        onConfigurationChanged(e) {
          return this._invalidateAllLines(), this._queueBufferUpdate(e), !0;
        }
        onDecorationsChanged(e) {
          return this._invalidateAllLines(), !0;
        }
        onTokensChanged(e) {
          for (const n of e.ranges) this._invalidateLineRange(n.fromLineNumber, n.toLineNumber);
          return !0;
        }
        onLinesDeleted(e) {
          return this._invalidateLinesFrom(e.fromLineNumber), this._queueBufferUpdate(e), !0;
        }
        onLinesInserted(e) {
          return this._invalidateLinesFrom(e.fromLineNumber), !0;
        }
        onLinesChanged(e) {
          return this._invalidateLineRange(e.fromLineNumber, e.fromLineNumber + e.count), !0;
        }
        onScrollChanged(e) {
          const n = al().devicePixelRatio;
          return this._scrollOffsetValueBuffer[0] = (e?.scrollLeft ?? this._context.viewLayout.getCurrentScrollLeft()) * n, this._scrollOffsetValueBuffer[1] = (e?.scrollTop ?? this._context.viewLayout.getCurrentScrollTop()) * n, this._device.queue.writeBuffer(this._scrollOffsetBindBuffer, 0, this._scrollOffsetValueBuffer), !0;
        }
        onThemeChanged(e) {
          return this._invalidateAllLines(), !0;
        }
        onLineMappingChanged(e) {
          return this._invalidateAllLines(), this._queueBufferUpdate(e), !0;
        }
        onZonesChanged(e) {
          return this._invalidateAllLines(), this._queueBufferUpdate(e), !0;
        }
        _invalidateAllLines() {
          this._upToDateLines[0].clear(), this._upToDateLines[1].clear();
        }
        _invalidateLinesFrom(e) {
          for (const n of [0, 1]) {
            const i = this._upToDateLines[n];
            for (const r of i) r >= e && i.delete(r);
          }
        }
        _invalidateLineRange(e, n) {
          for (let i = e; i <= n; i++) this._upToDateLines[0].delete(i), this._upToDateLines[1].delete(i);
        }
        reset() {
          this._invalidateAllLines();
          for (const e of [0, 1]) {
            const n = new Float32Array(this._cellValueBuffers[e]);
            n.fill(0, 0, n.length), this._device.queue.writeBuffer(this._cellBindBuffer, 0, n.buffer, 0, n.byteLength);
          }
          this._finalRenderedLine = 0;
        }
        update(e, n) {
          let i = "",
            r,
            s = 0,
            o = 0,
            a = 0,
            l = 0,
            c = 0,
            u = 0,
            d,
            h = 0,
            p = 0,
            f = 0,
            g = 0,
            _,
            b,
            y,
            S,
            k,
            w = 0,
            T = 0,
            I;
          const A = al().devicePixelRatio;
          let P;
          this._scrollInitialized || (this.onScrollChanged(), this._scrollInitialized = !0);
          const M = new Float32Array(this._cellValueBuffers[this._activeDoubleBufferIndex]),
            N = Lre.maxSupportedColumns * 6,
            O = this._upToDateLines[this._activeDoubleBufferIndex];
          let U = 3e3,
            j = 0;
          const $ = this._queuedBufferUpdates[this._activeDoubleBufferIndex];
          for (; $.length;) {
            const W = $.shift();
            switch (W.type) {
              case 2:
              case 8:
              case 17:
                {
                  M.fill(0), U = 1, j = Math.max(j, this._finalRenderedLine), this._finalRenderedLine = 0;
                  break;
                }
              case 10:
                {
                  const z = (W.fromLineNumber - 1) * Lre.maxSupportedColumns * 6,
                    K = W.toLineNumber * Lre.maxSupportedColumns * 6,
                    G = (this._finalRenderedLine - (W.toLineNumber - W.fromLineNumber + 1)) * Lre.maxSupportedColumns * 6;
                  M.set(M.subarray(K), z), M.fill(0, G), U = Math.min(U, W.fromLineNumber), j = Math.max(j, this._finalRenderedLine), this._finalRenderedLine -= W.toLineNumber - W.fromLineNumber + 1;
                  break;
                }
            }
          }
          for (o = e.startLineNumber; o <= e.endLineNumber; o++) {
            if (!this._viewGpuContext.canRender(n, e, o)) {
              w = (o - 1) * Lre.maxSupportedColumns * 6, T = o * Lre.maxSupportedColumns * 6, M.fill(0, w, T), U = Math.min(U, o), j = Math.max(j, o);
              continue;
            }
            if (!O.has(o)) {
              U = Math.min(U, o), j = Math.max(j, o), S = e.getViewLineRenderingData(o), u = 0, P = vRr(S, n), s = n.spaceWidth * A, l = 0, I = S.tokens, p = S.minColumn - 1, f = 0;
              for (let W = 0, z = I.getCount(); W < z; W++) if (f = I.getEndOffset(W), !(f <= p)) {
                for (g = I.getMetadata(W), a = p; a < f && !(a > Lre.maxSupportedColumns); a++) {
                  if (r = P.getSegmentAtIndex(a), r === void 0) continue;
                  i = r, S.isBasicASCII && n.useMonospaceOptimizations || (s = this.glyphRasterizer.getTextMetrics(i).width), b = void 0, _ = void 0, y = void 0;
                  for (k of S.inlineDecorations) {
                    if (o < k.range.startLineNumber || o > k.range.endLineNumber || o === k.range.startLineNumber && a < k.range.startColumn - 1 || o === k.range.endLineNumber && a >= k.range.endColumn - 1) continue;
                    const G = kD.decorationCssRuleExtractor.getStyleRules(this._viewGpuContext.canvas.domNode, k.inlineClassName);
                    for (const Y of G) for (const Q of Y.style) {
                      const X = Y.styleMap.get(Q)?.toString() ?? "";
                      switch (Q) {
                        case "color":
                          {
                            const ee = hs.Format.CSS.parse(X);
                            if (!ee) throw new Ph("Invalid color format " + X);
                            b = ee.toNumber32Bit();
                            break;
                          }
                        case "font-weight":
                          {
                            Dm1(X) >= 400 ? _ = !0 : _ = !1;
                            break;
                          }
                        case "opacity":
                          {
                            y = Nm1(X);
                            break;
                          }
                        default:
                          throw new Ph("Unexpected inline decoration style");
                      }
                    }
                  }
                  if (i === " " || i === "	") {
                    if (h = ((o - 1) * Lre.maxSupportedColumns + a) * 6, M.fill(0, h, h + 6), i === "	") {
                      const G = a + u;
                      u = KN.nextRenderTabStop(a + u, S.tabSize), l += s * (u - G), u -= a + 1;
                    } else l += s;
                    continue;
                  }
                  const K = kD.decorationStyleCache.getOrCreateEntry(b, _, y);
                  d = this._viewGpuContext.atlas.getGlyph(this.glyphRasterizer, i, g, K, l), c = Math.round(e.relativeVerticalOffset[o - e.startLineNumber] * A + Math.floor((e.lineHeight * A - (d.fontBoundingBoxAscent + d.fontBoundingBoxDescent)) / 2) + d.fontBoundingBoxAscent), h = ((o - 1) * Lre.maxSupportedColumns + a) * 6, M[h + 0] = Math.floor(l), M[h + 1] = c, M[h + 4] = d.glyphIndex, M[h + 5] = d.pageIndex, l += s;
                }
                p = f;
              }
              w = ((o - 1) * Lre.maxSupportedColumns + f) * 6, T = o * Lre.maxSupportedColumns * 6, M.fill(0, w, T), O.add(o);
            }
          }
          const H = (e.endLineNumber - e.startLineNumber + 1) * N;
          return U = Math.min(U, Lre.maxSupportedLines), j = Math.min(j, Lre.maxSupportedLines), U <= j && this._device.queue.writeBuffer(this._cellBindBuffer, (U - 1) * N * Float32Array.BYTES_PER_ELEMENT, M.buffer, (U - 1) * N * Float32Array.BYTES_PER_ELEMENT, (j - U + 1) * N * Float32Array.BYTES_PER_ELEMENT), this._finalRenderedLine = Math.max(this._finalRenderedLine, j), this._activeDoubleBufferIndex = this._activeDoubleBufferIndex ? 0 : 1, this._visibleObjectCount = H, H;
        }
        draw(e, n) {
          if (this._visibleObjectCount <= 0) throw new Ph("Attempt to draw 0 objects");
          e.draw(R1t.length / 2, this._visibleObjectCount, void 0, (n.startLineNumber - 1) * Lre.maxSupportedColumns);
        }
        _queueBufferUpdate(e) {
          this._queuedBufferUpdates[0].push(e), this._queuedBufferUpdates[1].push(e);
        }
      }, _Rr.maxSupportedLines = 3e3, _Rr.maxSupportedColumns = 200, nbn = _Rr;
    }
  }),
  bRr,
  Om1 = L({
    "viewLinesGpu.js"() {
      "use strict";

      E(), qn(), bi(), Qc(), kt(), Xi(), qc(), Js(), IZo(), Zli(), P1t(), gRr(), z_n(), Ez(), oZo(), Mve(), xZo(), RZo(), Mm1(), Lm1(), Ve(), Woh(), bRr = class extends SZ {
        constructor(t, e, n, i) {
          super(t), this._viewGpuContext = e, this._instantiationService = n, this._logService = i, this._atlasGpuTextureVersions = [], this._initialized = !1, this._glyphRasterizer = this._register(new ei()), this._renderStrategy = this._register(new ei()), this._renderStrategyBindGroupListener = this._register(new ei()), this.canvas = this._viewGpuContext.canvas.domNode, this._register(eh(r => {
            this._viewGpuContext.canvasDevicePixelDimensions.read(r);
            const s = this._lastViewportData;
            s && setTimeout(() => {
              s === this._lastViewportData && this.renderText(s);
            });
          })), this.initWebgpu();
        }
        async initWebgpu() {
          if (this._device = kD.deviceSync || (await kD.device), this._store.isDisposed) return;
          const t = kD.atlas;
          this._register(t.onDidDeleteGlyphs(() => {
            this._atlasGpuTextureVersions.length = 0, this._atlasGpuTextureVersions[0] = 0, this._atlasGpuTextureVersions[1] = 0, this._renderStrategy.value.reset();
          }));
          const e = navigator.gpu.getPreferredCanvasFormat();
          this._viewGpuContext.ctx.configure({
            device: this._device,
            format: e,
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
            const l = new Float32Array(6),
              c = (u = this.canvas.width, d = this.canvas.height) => (l[0] = u, l[1] = d, l[2] = Math.ceil(this._context.configuration.options.get(151).contentLeft * al().devicePixelRatio), l[3] = 0, l[4] = l[0] - l[2], l[5] = l[1] - l[3], l);
            n = this._register(_oe.createBuffer(this._device, {
              label: "Monaco uniform buffer",
              size: 24,
              usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            }, () => c())).object, this._register(lF(this._viewGpuContext.canvasDevicePixelDimensions, ({
              width: u,
              height: d
            }) => {
              this._device.queue.writeBuffer(n, 0, c(u, d));
            })), this._register(lF(this._viewGpuContext.contentLeft, () => {
              this._device.queue.writeBuffer(n, 0, c());
            }));
          }
          let i;
          {
            let a;
            (l => {
              l[l.FloatsPerEntry = 2] = "FloatsPerEntry", l[l.BytesPerEntry = 8] = "BytesPerEntry", l[l.Offset_Width_ = 0] = "Offset_Width_", l[l.Offset_Height = 1] = "Offset_Height";
            })(a || (a = {})), i = this._register(_oe.createBuffer(this._device, {
              label: "Monaco atlas info uniform buffer",
              size: 8,
              usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            }, () => {
              const l = new Float32Array(2);
              return l[0] = t.pageSize, l[1] = t.pageSize, l;
            })).object;
          }
          const r = this._context.configuration.options.get(51),
            s = this._context.configuration.options.get(54);
          this._glyphRasterizer.value = this._register(new Qli(s, r, this._viewGpuContext.devicePixelRatio.get(), kD.decorationStyleCache)), this._register(lF(this._viewGpuContext.devicePixelRatio, () => {
            this._refreshGlyphRasterizer();
          })), this._renderStrategy.value = this._instantiationService.createInstance(nbn, this._context, this._viewGpuContext, this._device, this._glyphRasterizer), this._glyphStorageBuffer = this._register(_oe.createBuffer(this._device, {
            label: "Monaco glyph storage buffer",
            size: lRe.maximumPageCount * ($ve.maximumGlyphCount * 24),
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          })).object, this._atlasGpuTextureVersions[0] = 0, this._atlasGpuTextureVersions[1] = 0, this._atlasGpuTexture = this._register(_oe.createTexture(this._device, {
            label: "Monaco atlas texture",
            format: "rgba8unorm",
            size: {
              width: t.pageSize,
              height: t.pageSize,
              depthOrArrayLayers: lRe.maximumPageCount
            },
            dimension: "2d",
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          })).object, this._updateAtlasStorageBufferAndTexture(), this._vertexBuffer = this._register(_oe.createBuffer(this._device, {
            label: "Monaco vertex buffer",
            size: R1t.byteLength,
            usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
          }, R1t)).object;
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
                format: e,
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
        _refreshRenderStrategy(t) {
          if (this._renderStrategy.value?.type === "viewport" || t.endLineNumber < nbn.maxSupportedLines && this._viewportMaxColumn(t) < nbn.maxSupportedColumns) return;
          this._logService.trace(`File is larger than ${nbn.maxSupportedLines} lines or ${nbn.maxSupportedColumns} columns, switching to viewport render strategy`);
          const e = this._instantiationService.createInstance(cah, this._context, this._viewGpuContext, this._device, this._glyphRasterizer);
          this._renderStrategy.value = e, this._renderStrategyBindGroupListener.value = e.onDidChangeBindGroupEntries(() => this._rebuildBindGroup?.()), this._rebuildBindGroup?.();
        }
        _viewportMaxColumn(t) {
          let e = 0,
            n;
          for (let i = t.startLineNumber; i <= t.endLineNumber; i++) n = t.getViewLineRenderingData(i), e = Math.max(e, n.maxColumn);
          return e;
        }
        _updateAtlasStorageBufferAndTexture() {
          for (const [t, e] of kD.atlas.pages.entries()) {
            if (t >= lRe.maximumPageCount) {
              console.log(`Attempt to upload atlas page [${t}], only ${lRe.maximumPageCount} are supported currently`);
              continue;
            }
            if (e.version === this._atlasGpuTextureVersions[t]) continue;
            this._logService.trace("Updating atlas page[", t, "] from version ", this._atlasGpuTextureVersions[t], " to version ", e.version);
            const n = 6 * $ve.maximumGlyphCount,
              i = new Float32Array(n);
            let r = 0;
            for (const s of e.glyphs) i[r + 0] = s.x, i[r + 0 + 1] = s.y, i[r + 2] = s.w, i[r + 2 + 1] = s.h, i[r + 4] = s.originOffsetX, i[r + 4 + 1] = s.originOffsetY, r += 6;
            if (r / 6 > $ve.maximumGlyphCount) throw new Error(`Attempting to write more glyphs (${r / 6}) than the GPUBuffer can hold (${$ve.maximumGlyphCount})`);
            this._device.queue.writeBuffer(this._glyphStorageBuffer, t * 6 * $ve.maximumGlyphCount * Float32Array.BYTES_PER_ELEMENT, i, 0, 6 * $ve.maximumGlyphCount), e.usedArea.right - e.usedArea.left > 0 && e.usedArea.bottom - e.usedArea.top > 0 && this._device.queue.copyExternalImageToTexture({
              source: e.source
            }, {
              texture: this._atlasGpuTexture,
              origin: {
                x: e.usedArea.left,
                y: e.usedArea.top,
                z: t
              }
            }, {
              width: e.usedArea.right - e.usedArea.left + 1,
              height: e.usedArea.bottom - e.usedArea.top + 1
            }), this._atlasGpuTextureVersions[t] = e.version;
          }
        }
        prepareRender(t) {
          throw new Ph("Should not be called");
        }
        render(t) {
          throw new Ph("Should not be called");
        }
        onConfigurationChanged(t) {
          return this._refreshGlyphRasterizer(), !0;
        }
        onCursorStateChanged(t) {
          return !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onLinesChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onLineMappingChanged(t) {
          return !0;
        }
        onRevealRangeRequest(t) {
          return !0;
        }
        onScrollChanged(t) {
          return !0;
        }
        onThemeChanged(t) {
          return !0;
        }
        onZonesChanged(t) {
          return !0;
        }
        _refreshGlyphRasterizer() {
          const t = this._glyphRasterizer.value;
          if (!t) return;
          const e = this._context.configuration.options.get(51),
            n = this._context.configuration.options.get(54),
            i = this._viewGpuContext.devicePixelRatio.get();
          (t.fontFamily !== e || t.fontSize !== n || t.devicePixelRatio !== i) && (this._glyphRasterizer.value = new Qli(n, e, i, kD.decorationStyleCache));
        }
        renderText(t) {
          if (this._initialized) return this._refreshRenderStrategy(t), this._renderText(t);
          this._initViewportData = this._initViewportData ?? [], this._initViewportData.push(t);
        }
        _renderText(t) {
          this._viewGpuContext.rectangleRenderer.draw(t);
          const e = new Yli(this._context.configuration, this._context.theme.type);
          this._renderStrategy.value.update(t, e), this._updateAtlasStorageBufferAndTexture();
          const n = this._device.createCommandEncoder({
            label: "Monaco command encoder"
          });
          this._renderPassColorAttachment.view = this._viewGpuContext.ctx.getCurrentTexture().createView({
            label: "Monaco canvas texture view"
          });
          const i = n.beginRenderPass(this._renderPassDescriptor);
          i.setPipeline(this._pipeline), i.setVertexBuffer(0, this._vertexBuffer);
          const r = Math.ceil(this._viewGpuContext.contentLeft.get() * this._viewGpuContext.devicePixelRatio.get());
          i.setScissorRect(r, 0, this.canvas.width - r, this.canvas.height), i.setBindGroup(0, this._bindGroup), this._renderStrategy.value.draw(i, t), i.end();
          const s = n.finish();
          this._device.queue.submit([s]), this._lastViewportData = t, this._lastViewLineOptions = e;
        }
        linesVisibleRangesForRange(t, e) {
          if (!this._lastViewportData) return null;
          const n = t.endLineNumber,
            i = zt.intersectRanges(t, this._lastViewportData.visibleRange);
          if (!i) return null;
          const r = this._lastViewportData.startLineNumber,
            s = this._lastViewportData.endLineNumber,
            o = this._lastViewportData,
            a = this._lastViewLineOptions;
          if (!o || !a) return null;
          const l = [];
          let c = 0;
          e && (c = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(i.startLineNumber, 1)).lineNumber);
          for (let u = i.startLineNumber; u <= i.endLineNumber; u++) {
            if (u < r || u > s) continue;
            const d = u === i.startLineNumber ? i.startColumn : 1,
              h = u !== i.endLineNumber,
              p = h ? this._context.viewModel.getLineMaxColumn(u) : i.endColumn,
              f = this._visibleRangesForLineRange(u, d, p);
            if (f) {
              if (e && u < n) {
                const g = c;
                c = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(u + 1, 1)).lineNumber, g !== c && (f.ranges[f.ranges.length - 1].width += a.spaceWidth);
              }
              l.push(new IQo(f.outsideRenderedLine, u, KAr.from(f.ranges), h));
            }
          }
          return l.length === 0 ? null : l;
        }
        _visibleRangesForLineRange(t, e, n) {
          if (this.shouldRender()) return null;
          const i = this._lastViewportData,
            r = this._lastViewLineOptions;
          if (!i || !r || t < i.startLineNumber || t > i.endLineNumber) return null;
          const s = i.getViewLineRenderingData(t),
            o = s.content;
          let a;
          s.isBasicASCII && r.useMonospaceOptimizations || (a = vRr(s, r));
          let l = "",
            c = 0,
            u = 0;
          for (let f = 0; f < e - 1; f++) {
            if (s.isBasicASCII && r.useMonospaceOptimizations) l = o.charAt(f);else {
              if (l = a.getSegmentAtIndex(f), l === void 0) continue;
              u += this._renderStrategy.value.glyphRasterizer.getTextMetrics(l).width / al().devicePixelRatio - r.spaceWidth;
            }
            l === "	" ? c = KN.nextRenderTabStop(c, s.tabSize) : c++;
          }
          let d = c,
            h = 0;
          for (let f = e - 1; f < n - 1; f++) {
            if (s.isBasicASCII && r.useMonospaceOptimizations) l = o.charAt(f);else {
              if (l = a.getSegmentAtIndex(f), l === void 0) continue;
              h += this._renderStrategy.value.glyphRasterizer.getTextMetrics(l).width / al().devicePixelRatio - r.spaceWidth;
            }
            l === "	" ? d = KN.nextRenderTabStop(d, s.tabSize) : d++;
          }
          return new YAr(!1, [new Pnt(c * r.spaceWidth + u, (d - c) * r.spaceWidth + h)]);
        }
        visibleRangeForPosition(t) {
          const e = this._visibleRangesForLineRange(t.lineNumber, t.column, t.column);
          return e ? new xQo(e.outsideRenderedLine, e.ranges[0].left) : null;
        }
        getLineWidth(t) {
          if (!this._lastViewportData || !this._lastViewLineOptions || !this._viewGpuContext.canRender(this._lastViewLineOptions, this._lastViewportData, t)) return;
          const e = this._lastViewportData.getViewLineRenderingData(t),
            i = this._visibleRangesForLineRange(t, 1, e.maxColumn)?.ranges.at(-1);
          if (i) return i.width;
        }
        getPositionAtCoordinate(t, e) {
          if (!this._lastViewportData || !this._lastViewLineOptions || !this._viewGpuContext.canRender(this._lastViewLineOptions, this._lastViewportData, t)) return;
          const n = this._lastViewportData.getViewLineRenderingData(t),
            i = n.content,
            r = al().devicePixelRatio,
            s = e * r,
            o = this._lastViewLineOptions.spaceWidth * r,
            a = vRr(n, this._lastViewLineOptions);
          let l = 0,
            c = 0,
            u = 0,
            d = 0;
          for (let h = 0; h < i.length; h++) {
            const p = a.getSegmentAtIndex(h);
            if (p === void 0) {
              d++;
              continue;
            }
            if (p === "	") {
              const f = h + u;
              u = KN.nextRenderTabStop(h + u, n.tabSize), c = o * (u - f), u -= h + 1;
            } else n.isBasicASCII && this._lastViewLineOptions.useMonospaceOptimizations ? c = o : c = this._renderStrategy.value.glyphRasterizer.getTextMetrics(p).width;
            if (s < l + c / 2) break;
            l += c, d++;
          }
          return new rr(t, d + 1);
        }
      }, bRr = Ae([F(2, _n), F(3, Ni)], bRr);
    }
  }),
  Fm1 = L({
    "textAreaEditContext.css"() {}
  }),
  uah,
  ibn,
  dah = L({
    "ime.js"() {
      "use strict";

      E(), qt(), uah = class {
        constructor() {
          this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._enabled = !0;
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
      }, ibn = new uah();
    }
  }),
  Nl,
  nu = L({
    "keybinding.js"() {
      "use strict";

      E(), kt(), Nl = Qn("keybindingService");
    }
  }),
  NZo,
  hah = L({
    "editContext.js"() {
      "use strict";

      E(), Ez(), NZo = class extends SZ {};
    }
  });
function LZo(t, e) {
  if (t.get(2) === 1) {
    const i = e.lookupKeybinding("editor.action.toggleScreenReaderAccessibilityMode")?.getAriaLabel(),
      r = e.lookupKeybinding("workbench.action.showCommands")?.getAriaLabel(),
      s = e.lookupKeybinding("workbench.action.openGlobalKeybindings")?.getAriaLabel(),
      o = D(182, null);
    return i ? D(183, null, o, i) : r ? D(184, null, o, r) : s ? D(185, null, o, s) : o;
  }
  return t.get(4);
}
function pah(t) {
  let e = 0,
    n = -1;
  do {
    if (n = t.indexOf(`
`, n + 1), n === -1) break;
    e++;
  } while (!0);
  return e;
}
var OZo,
  mah = L({
    "screenReaderUtils.js"() {
      "use strict";

      E(), Js(), Lt(), OZo = class Cir {
        static _getPageOfLine(e, n) {
          return Math.floor((e - 1) / n);
        }
        static _getRangeForPage(e, n) {
          const i = e * n,
            r = i + 1,
            s = i + n;
          return new zt(r, 1, s + 1, 1);
        }
        static fromEditorSelection(e, n, i, r) {
          const o = Cir._getPageOfLine(n.startLineNumber, i),
            a = Cir._getRangeForPage(o, i),
            l = Cir._getPageOfLine(n.endLineNumber, i),
            c = Cir._getRangeForPage(l, i);
          let u = a.intersectRanges(new zt(1, 1, n.startLineNumber, n.startColumn));
          if (r && e.getValueLengthInRange(u, 1) > 500) {
            const b = e.modifyPosition(u.getEndPosition(), -500);
            u = zt.fromPositions(b, u.getEndPosition());
          }
          const d = e.getValueInRange(u, 1),
            h = e.getLineCount(),
            p = e.getLineMaxColumn(h);
          let f = c.intersectRanges(new zt(n.endLineNumber, n.endColumn, h, p));
          if (r && e.getValueLengthInRange(f, 1) > 500) {
            const b = e.modifyPosition(f.getStartPosition(), 500);
            f = zt.fromPositions(f.getStartPosition(), b);
          }
          const g = e.getValueInRange(f, 1);
          let _;
          if (o === l || o + 1 === l) _ = e.getValueInRange(n, 1);else {
            const b = a.intersectRanges(n),
              y = c.intersectRanges(n);
            _ = e.getValueInRange(b, 1) + "\u2026" + e.getValueInRange(y, 1);
          }
          return r && _.length > 2 * 500 && (_ = _.substring(0, 500) + "\u2026" + _.substring(_.length - 500, _.length)), {
            value: d + _ + g,
            selection: n,
            selectionStart: d.length,
            selectionEnd: d.length + _.length,
            startPositionWithinEditor: u.getStartPosition(),
            newlineCountBeforeSelection: u.endLineNumber - u.startLineNumber
          };
        }
      };
    }
  });
function Bm1(t, e, n, i) {
  if (e.length === 0) return 0;
  const r = t.createElement("div");
  r.style.position = "absolute", r.style.top = "-50000px", r.style.width = "50000px";
  const s = t.createElement("span");
  oB(s, n), s.style.whiteSpace = "pre", s.style.tabSize = `${i * n.spaceWidth}px`, s.append(e), r.appendChild(s), t.body.appendChild(r);
  const o = s.offsetWidth;
  return r.remove(), o;
}