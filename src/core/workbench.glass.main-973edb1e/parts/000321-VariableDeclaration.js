var sah,
  oah,
  RZo = L({
    "contentSegmenter.js"() {
      "use strict";

      E(), xY(), sah = class {
        constructor(t) {
          this._content = t.content;
        }
        getSegmentAtIndex(t) {
          return this._content[t];
        }
        getSegmentData(t) {}
      }, oah = class {
        constructor(t) {
          this._segments = [];
          const e = t.content,
            n = C7t.Segmenter(void 0, {
              granularity: "grapheme"
            }),
            i = Array.from(n.segment(e));
          let r = 0;
          for (let s = 0; s < e.length; s++) {
            const o = i[r];
            if (!o) break;
            if (o.index !== s) {
              this._segments.push(void 0);
              continue;
            }
            r++, this._segments.push(o);
          }
        }
        getSegmentAtIndex(t) {
          return this._segments[t]?.segment;
        }
        getSegmentData(t) {
          return this._segments[t];
        }
      };
    }
  }),
  PZo,
  aah = L({
    "baseRenderStrategy.js"() {
      "use strict";

      E(), i8t(), PZo = class extends T1t {
        constructor(t, e, n, i) {
          super(), this._context = t, this._viewGpuContext = e, this._device = n, this._glyphRasterizer = i, this._context.addEventHandler(this);
        }
        get glyphRasterizer() {
          return this._glyphRasterizer.value;
        }
      };
    }
  }),
  MZo,
  lah = L({
    "fullFileRenderStrategy.wgsl.js"() {
      "use strict";

      E(), xZo(), IZo(), MZo = `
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
@group(0) @binding(0)               var<storage, read> glyphInfo:       array<array<GlyphInfo, ${$ve.maximumGlyphCount}>, ${lRe.maximumPageCount}>;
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
function Rm1(t) {
  switch (t) {
    case "lighter":
    case "normal":
      return 400;
    case "bolder":
    case "bold":
      return 700;
  }
  return parseInt(t);
}
function Pm1(t) {
  return t.endsWith("%") ? parseFloat(t.substring(0, t.length - 1)) / 100 : t.match(/^\d+(?:\.\d*)/) ? parseFloat(t) : 1;
}
var DZo,
  cah,
  Mm1 = L({
    "viewportRenderStrategy.js"() {
      "use strict";

      E(), qn(), pb(), bi(), qt(), Mve(), RZo(), Zli(), P1t(), gRr(), aah(), lah(), DZo = class RLt extends PZo {
        constructor(e, n, i, r) {
          super(e, n, i, r), this.type = "viewport", this.wgsl = MZo, this._cellBindBufferLineCapacity = 63, this._activeDoubleBufferIndex = 0, this._visibleObjectCount = 0, this._scrollInitialized = !1, this._onDidChangeBindGroupEntries = this._register(new Ze()), this.onDidChangeBindGroupEntries = this._onDidChangeBindGroupEntries.event, this._rebuildCellBuffer(this._cellBindBufferLineCapacity);
          const s = 2;
          this._scrollOffsetBindBuffer = this._register(_oe.createBuffer(this._device, {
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
        _rebuildCellBuffer(e) {
          this._cellBindBuffer?.destroy();
          const n = (Math.floor(e / 32) + 1) * 32,
            i = n * RLt.maxSupportedColumns * 6 * Float32Array.BYTES_PER_ELEMENT;
          this._cellBindBuffer = this._register(_oe.createBuffer(this._device, {
            label: "Monaco full file cell buffer",
            size: i,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          })).object, this._cellValueBuffers = [new ArrayBuffer(i), new ArrayBuffer(i)], this._cellBindBufferLineCapacity = n, this._onDidChangeBindGroupEntries.fire();
        }
        onConfigurationChanged(e) {
          return !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onTokensChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onLinesChanged(e) {
          return !0;
        }
        onScrollChanged(e) {
          const n = al().devicePixelRatio;
          return this._scrollOffsetValueBuffer[0] = (e?.scrollLeft ?? this._context.viewLayout.getCurrentScrollLeft()) * n, this._scrollOffsetValueBuffer[1] = (e?.scrollTop ?? this._context.viewLayout.getCurrentScrollTop()) * n, this._device.queue.writeBuffer(this._scrollOffsetBindBuffer, 0, this._scrollOffsetValueBuffer), !0;
        }
        onThemeChanged(e) {
          return !0;
        }
        onLineMappingChanged(e) {
          return !0;
        }
        onZonesChanged(e) {
          return !0;
        }
        reset() {
          for (const e of [0, 1]) {
            const n = new Float32Array(this._cellValueBuffers[e]);
            n.fill(0, 0, n.length), this._device.queue.writeBuffer(this._cellBindBuffer, 0, n.buffer, 0, n.byteLength);
          }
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
          this._scrollInitialized || (this.onScrollChanged(), this._scrollInitialized = !0), this._cellBindBufferLineCapacity < e.endLineNumber - e.startLineNumber + 1 && this._rebuildCellBuffer(e.endLineNumber - e.startLineNumber + 1);
          const M = new Float32Array(this._cellValueBuffers[this._activeDoubleBufferIndex]);
          M.fill(0);
          const N = RLt.maxSupportedColumns * 6;
          for (o = e.startLineNumber; o <= e.endLineNumber; o++) if (this._viewGpuContext.canRender(n, e, o)) {
            S = e.getViewLineRenderingData(o), u = 0, P = vRr(S, n), s = n.spaceWidth * A, l = 0, I = S.tokens, p = S.minColumn - 1, f = 0;
            for (let U = 0, j = I.getCount(); U < j; U++) if (f = I.getEndOffset(U), !(f <= p)) {
              for (g = I.getMetadata(U), a = p; a < f && !(a > RLt.maxSupportedColumns); a++) {
                if (r = P.getSegmentAtIndex(a), r === void 0) continue;
                i = r, S.isBasicASCII && n.useMonospaceOptimizations || (s = this.glyphRasterizer.getTextMetrics(i).width), b = void 0, _ = void 0, y = void 0;
                for (k of S.inlineDecorations) {
                  if (o < k.range.startLineNumber || o > k.range.endLineNumber || o === k.range.startLineNumber && a < k.range.startColumn - 1 || o === k.range.endLineNumber && a >= k.range.endColumn - 1) continue;
                  const H = kD.decorationCssRuleExtractor.getStyleRules(this._viewGpuContext.canvas.domNode, k.inlineClassName);
                  for (const W of H) for (const z of W.style) {
                    const K = W.styleMap.get(z)?.toString() ?? "";
                    switch (z) {
                      case "color":
                        {
                          const G = hs.Format.CSS.parse(K);
                          if (!G) throw new Ph("Invalid color format " + K);
                          b = G.toNumber32Bit();
                          break;
                        }
                      case "font-weight":
                        {
                          Rm1(K) >= 400 ? _ = !0 : _ = !1;
                          break;
                        }
                      case "opacity":
                        {
                          y = Pm1(K);
                          break;
                        }
                      default:
                        throw new Ph("Unexpected inline decoration style");
                    }
                  }
                }
                if (i === " " || i === "	") {
                  if (h = ((o - 1) * RLt.maxSupportedColumns + a) * 6, M.fill(0, h, h + 6), i === "	") {
                    const H = a + u;
                    u = KN.nextRenderTabStop(a + u, S.tabSize), l += s * (u - H), u -= a + 1;
                  } else l += s;
                  continue;
                }
                const $ = kD.decorationStyleCache.getOrCreateEntry(b, _, y);
                d = this._viewGpuContext.atlas.getGlyph(this.glyphRasterizer, i, g, $, l), c = Math.round(e.relativeVerticalOffset[o - e.startLineNumber] * A + Math.floor((e.lineHeight * A - (d.fontBoundingBoxAscent + d.fontBoundingBoxDescent)) / 2) + d.fontBoundingBoxAscent), h = ((o - e.startLineNumber) * RLt.maxSupportedColumns + a) * 6, M[h + 0] = Math.floor(l), M[h + 1] = c, M[h + 4] = d.glyphIndex, M[h + 5] = d.pageIndex, l += s;
              }
              p = f;
            }
            w = ((o - e.startLineNumber) * RLt.maxSupportedColumns + f) * 6, T = (o - e.startLineNumber) * RLt.maxSupportedColumns * 6, M.fill(0, w, T);
          }
          const O = (e.endLineNumber - e.startLineNumber + 1) * N;
          return this._device.queue.writeBuffer(this._cellBindBuffer, 0, M.buffer, 0, (e.endLineNumber - e.startLineNumber) * N * Float32Array.BYTES_PER_ELEMENT), this._activeDoubleBufferIndex = this._activeDoubleBufferIndex ? 0 : 1, this._visibleObjectCount = O, O;
        }
        draw(e, n) {
          if (this._visibleObjectCount <= 0) throw new Ph("Attempt to draw 0 objects");
          e.draw(R1t.length / 2, this._visibleObjectCount);
        }
      }, DZo.maxSupportedColumns = 2e3, cah = DZo;
    }
  });
function Dm1(t) {
  switch (t) {
    case "lighter":
    case "normal":
      return 400;
    case "bolder":
    case "bold":
      return 700;
  }
  return parseInt(t);
}
function Nm1(t) {
  return t.endsWith("%") ? parseFloat(t.substring(0, t.length - 1)) / 100 : t.match(/^\d+(?:\.\d*)/) ? parseFloat(t) : 1;
}