var aQc,
  cQc,
  sus = W({
    "contentSegmenter.js"() {
      "use strict";

      I(), C6(), aQc = class {
        constructor(e) {
          this._content = e.content;
        }
        getSegmentAtIndex(e) {
          return this._content[e];
        }
        getSegmentData(e) {}
      }, cQc = class {
        constructor(e) {
          this._segments = [];
          const t = e.content,
            n = gYe.Segmenter(void 0, {
              granularity: "grapheme"
            }),
            i = Array.from(n.segment(t));
          let r = 0;
          for (let s = 0; s < t.length; s++) {
            const o = i[r];
            if (!o) break;
            if (o.index !== s) {
              this._segments.push(void 0);
              continue;
            }
            r++, this._segments.push(o);
          }
        }
        getSegmentAtIndex(e) {
          return this._segments[e]?.segment;
        }
        getSegmentData(e) {
          return this._segments[e];
        }
      };
    }
  }),
  ous,
  lQc = W({
    "baseRenderStrategy.js"() {
      "use strict";

      I(), Pft(), ous = class extends eXe {
        constructor(e, t, n, i) {
          super(), this._context = e, this._viewGpuContext = t, this._device = n, this._glyphRasterizer = i, this._context.addEventHandler(this);
        }
        get glyphRasterizer() {
          return this._glyphRasterizer.value;
        }
      };
    }
  }),
  aus,
  uQc = W({
    "fullFileRenderStrategy.wgsl.js"() {
      "use strict";

      I(), ius(), nus(), aus = `
struct GlyphInfo {
	position: vec2f,
	size: vec2f,
	origin: vec2f,
};

struct Vertex {
	@location(0) position: vec2f,
};

struct Cell {
	position: vec2f,
	unused1: vec2f,
	glyphIndex: f32,
	textureIndex: f32
};

struct LayoutInfo {
	canvasDims: vec2f,
	viewportOffset: vec2f,
	viewportDims: vec2f,
}

struct ScrollOffset {
	offset: vec2f
}

struct VSOutput {
	@builtin(position) position:   vec4f,
	@location(1)       layerIndex: f32,
	@location(0)       texcoord:   vec2f,
};

// Uniforms
@group(0) @binding(4)       var<uniform>       layoutInfo:      LayoutInfo;
@group(0) @binding(5)  var<uniform>       atlasDims:       vec2f;
@group(0) @binding(6)            var<uniform>       scrollOffset:    ScrollOffset;

// Storage buffers
@group(0) @binding(0)               var<storage, read> glyphInfo:       array<array<GlyphInfo, ${fse.maximumGlyphCount}>, ${gve.maximumPageCount}>;
@group(0) @binding(1)                   var<storage, read> cells:           array<Cell>;

@vertex fn vs(
	vert: Vertex,
	@builtin(instance_index) instanceIndex: u32,
	@builtin(vertex_index) vertexIndex : u32
) -> VSOutput {
	let cell = cells[instanceIndex];
	var glyph = glyphInfo[u32(cell.textureIndex)][u32(cell.glyphIndex)];

	var vsOut: VSOutput;
	// Multiple vert.position by 2,-2 to get it into clipspace which ranged from -1 to 1
	vsOut.position = vec4f(
		// Make everything relative to top left instead of center
		vec2f(-1, 1) +
		((vert.position * vec2f(2, -2)) / layoutInfo.canvasDims) * glyph.size +
		((cell.position * vec2f(2, -2)) / layoutInfo.canvasDims) +
		((glyph.origin * vec2f(2, -2)) / layoutInfo.canvasDims) +
		(((layoutInfo.viewportOffset - scrollOffset.offset * vec2(1, -1)) * 2) / layoutInfo.canvasDims),
		0.0,
		1.0
	);

	vsOut.layerIndex = cell.textureIndex;
	// Textures are flipped from natural direction on the y-axis, so flip it back
	vsOut.texcoord = vert.position;
	vsOut.texcoord = (
		// Glyph offset (0-1)
		(glyph.position / atlasDims) +
		// Glyph coordinate (0-1)
		(vsOut.texcoord * (glyph.size / atlasDims))
	);

	return vsOut;
}

@group(0) @binding(2) var ourSampler: sampler;
@group(0) @binding(3)        var ourTexture: texture_2d_array<f32>;

@fragment fn fs(vsOut: VSOutput) -> @location(0) vec4f {
	return textureSample(ourTexture, ourSampler, vsOut.texcoord, u32(vsOut.layerIndex));
}
`;
    }
  });
function wVg(e) {
  switch (e) {
    case "lighter":
    case "normal":
      return 400;
    case "bolder":
    case "bold":
      return 700;
  }
  return parseInt(e);
}
function CVg(e) {
  return e.endsWith("%") ? parseFloat(e.substring(0, e.length - 1)) / 100 : e.match(/^\d+(?:\.\d*)/) ? parseFloat(e) : 1;
}
var cus,
  dQc,
  TVg = W({
    "viewportRenderStrategy.js"() {
      "use strict";

      I(), Jt(), Tm(), ii(), Ct(), tse(), sus(), cSn(), o6e(), lSn(), lQc(), uQc(), cus = class Flt extends ous {
        constructor(t, n, i, r) {
          super(t, n, i, r), this.type = "viewport", this.wgsl = aus, this._cellBindBufferLineCapacity = 63, this._activeDoubleBufferIndex = 0, this._visibleObjectCount = 0, this._scrollInitialized = !1, this._onDidChangeBindGroupEntries = this._register(new be()), this.onDidChangeBindGroupEntries = this._onDidChangeBindGroupEntries.event, this._rebuildCellBuffer(this._cellBindBufferLineCapacity);
          const s = 2;
          this._scrollOffsetBindBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco scroll offset buffer",
            size: s * Float32Array.BYTES_PER_ELEMENT,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          })).object, this._scrollOffsetValueBuffer = new Float32Array(s);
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
        _rebuildCellBuffer(t) {
          this._cellBindBuffer?.destroy();
          const n = (Math.floor(t / 32) + 1) * 32,
            i = n * Flt.maxSupportedColumns * 6 * Float32Array.BYTES_PER_ELEMENT;
          this._cellBindBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco full file cell buffer",
            size: i,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          })).object, this._cellValueBuffers = [new ArrayBuffer(i), new ArrayBuffer(i)], this._cellBindBufferLineCapacity = n, this._onDidChangeBindGroupEntries.fire();
        }
        onConfigurationChanged(t) {
          return !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onTokensChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onLinesChanged(t) {
          return !0;
        }
        onScrollChanged(t) {
          const n = ua().devicePixelRatio;
          return this._scrollOffsetValueBuffer[0] = (t?.scrollLeft ?? this._context.viewLayout.getCurrentScrollLeft()) * n, this._scrollOffsetValueBuffer[1] = (t?.scrollTop ?? this._context.viewLayout.getCurrentScrollTop()) * n, this._device.queue.writeBuffer(this._scrollOffsetBindBuffer, 0, this._scrollOffsetValueBuffer), !0;
        }
        onThemeChanged(t) {
          return !0;
        }
        onLineMappingChanged(t) {
          return !0;
        }
        onZonesChanged(t) {
          return !0;
        }
        reset() {
          for (const t of [0, 1]) {
            const n = new Float32Array(this._cellValueBuffers[t]);
            n.fill(0, 0, n.length), this._device.queue.writeBuffer(this._cellBindBuffer, 0, n.buffer, 0, n.byteLength);
          }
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
          this._scrollInitialized || (this.onScrollChanged(), this._scrollInitialized = !0), this._cellBindBufferLineCapacity < t.endLineNumber - t.startLineNumber + 1 && this._rebuildCellBuffer(t.endLineNumber - t.startLineNumber + 1);
          const F = new Float32Array(this._cellValueBuffers[this._activeDoubleBufferIndex]);
          F.fill(0);
          const H = Flt.maxSupportedColumns * 6;
          for (o = t.startLineNumber; o <= t.endLineNumber; o++) if (this._viewGpuContext.canRender(n, t, o)) {
            E = t.getViewLineRenderingData(o), u = 0, O = JCi(E, n), s = n.spaceWidth * L, c = 0, D = E.tokens, g = E.minColumn - 1, f = 0;
            for (let G = 0, j = D.getCount(); G < j; G++) if (f = D.getEndOffset(G), !(f <= g)) {
              for (v = D.getMetadata(G), a = g; a < f && !(a > Flt.maxSupportedColumns); a++) {
                if (r = O.getSegmentAtIndex(a), r === void 0) continue;
                i = r, E.isBasicASCII && n.useMonospaceOptimizations || (s = this.glyphRasterizer.getTextMetrics(i).width), y = void 0, b = void 0, w = void 0;
                for (x of E.inlineDecorations) {
                  if (o < x.range.startLineNumber || o > x.range.endLineNumber || o === x.range.startLineNumber && a < x.range.startColumn - 1 || o === x.range.endLineNumber && a >= x.range.endColumn - 1) continue;
                  const z = eT.decorationCssRuleExtractor.getStyleRules(this._viewGpuContext.canvas.domNode, x.inlineClassName);
                  for (const Y of z) for (const Z of Y.style) {
                    const X = Y.styleMap.get(Z)?.toString() ?? "";
                    switch (Z) {
                      case "color":
                        {
                          const K = Ri.Format.CSS.parse(X);
                          if (!K) throw new ld("Invalid color format " + X);
                          y = K.toNumber32Bit();
                          break;
                        }
                      case "font-weight":
                        {
                          wVg(X) >= 400 ? b = !0 : b = !1;
                          break;
                        }
                      case "opacity":
                        {
                          w = CVg(X);
                          break;
                        }
                      default:
                        throw new ld("Unexpected inline decoration style");
                    }
                  }
                }
                if (i === " " || i === "	") {
                  if (p = ((o - 1) * Flt.maxSupportedColumns + a) * 6, F.fill(0, p, p + 6), i === "	") {
                    const z = a + u;
                    u = kM.nextRenderTabStop(a + u, E.tabSize), c += s * (u - z), u -= a + 1;
                  } else c += s;
                  continue;
                }
                const q = eT.decorationStyleCache.getOrCreateEntry(y, b, w);
                h = this._viewGpuContext.atlas.getGlyph(this.glyphRasterizer, i, v, q, c), l = Math.round(t.relativeVerticalOffset[o - t.startLineNumber] * L + Math.floor((t.lineHeight * L - (h.fontBoundingBoxAscent + h.fontBoundingBoxDescent)) / 2) + h.fontBoundingBoxAscent), p = ((o - t.startLineNumber) * Flt.maxSupportedColumns + a) * 6, F[p + 0] = Math.floor(c), F[p + 1] = l, F[p + 4] = h.glyphIndex, F[p + 5] = h.pageIndex, c += s;
              }
              g = f;
            }
            A = ((o - t.startLineNumber) * Flt.maxSupportedColumns + f) * 6, M = (o - t.startLineNumber) * Flt.maxSupportedColumns * 6, F.fill(0, A, M);
          }
          const B = (t.endLineNumber - t.startLineNumber + 1) * H;
          return this._device.queue.writeBuffer(this._cellBindBuffer, 0, F.buffer, 0, (t.endLineNumber - t.startLineNumber) * H * Float32Array.BYTES_PER_ELEMENT), this._activeDoubleBufferIndex = this._activeDoubleBufferIndex ? 0 : 1, this._visibleObjectCount = B, B;
        }
        draw(t, n) {
          if (this._visibleObjectCount <= 0) throw new ld("Attempt to draw 0 objects");
          t.draw(sXe.length / 2, this._visibleObjectCount);
        }
      }, cus.maxSupportedColumns = 2e3, dQc = cus;
    }
  });
function EVg(e) {
  switch (e) {
    case "lighter":
    case "normal":
      return 400;
    case "bolder":
    case "bold":
      return 700;
  }
  return parseInt(e);
}
function IVg(e) {
  return e.endsWith("%") ? parseFloat(e.substring(0, e.length - 1)) / 100 : e.match(/^\d+(?:\.\d*)/) ? parseFloat(e) : 1;
}