var ZZc,
  mVg = W({
    "textureAtlasSlabAllocator.js"() {
      "use strict";

      I(), Jt(), ii(), lc(), o6e(), ZZc = class {
        constructor(e, t, n) {
          this._canvas = e, this._textureIndex = t, this._slabs = [], this._activeSlabsByDims = new Bvn(), this._unusedRects = [], this._openRegionsByHeight = new Map(), this._openRegionsByWidth = new Map(), this._allocatedGlyphs = new Set(), this._nextIndex = 0, this._ctx = Hft(this._canvas.getContext("2d", {
            willReadFrequently: !0
          })), this._slabW = Math.min(n?.slabW ?? 64 << Math.max(Math.floor(ua().devicePixelRatio) - 1, 0), this._canvas.width), this._slabH = Math.min(n?.slabH ?? this._slabW, this._canvas.height), this._slabsPerRow = Math.floor(this._canvas.width / this._slabW), this._slabsPerColumn = Math.floor(this._canvas.height / this._slabH);
        }
        allocate(e) {
          const t = e.boundingBox.right - e.boundingBox.left + 1,
            n = e.boundingBox.bottom - e.boundingBox.top + 1;
          if (t > this._canvas.width || n > this._canvas.height) throw new ld("Glyph is too large for the atlas page");
          if (t > this._slabW || n > this._slabH) {
            if (this._allocatedGlyphs.size > 0) return;
            let c = this._canvas.width;
            for (; t < c / 2 && n < c / 2;) c /= 2;
            this._slabW = c, this._slabH = c, this._slabsPerRow = Math.floor(this._canvas.width / this._slabW), this._slabsPerColumn = Math.floor(this._canvas.height / this._slabH);
          }
          const i = {
            w: t,
            h: n
          };
          let r = this._activeSlabsByDims.get(i.w, i.h);
          if (r) {
            const c = Math.floor(this._slabW / r.entryW) * Math.floor(this._slabH / r.entryH);
            r.count >= c && (r = void 0);
          }
          let s, o;
          if (!r) if (t < n) {
            const c = this._openRegionsByWidth.get(t);
            if (c?.length) for (let l = c.length - 1; l >= 0; l--) {
              const u = c[l];
              if (u.w >= t && u.h >= n) {
                s = u.x, o = u.y, t < u.w && this._unusedRects.push({
                  x: u.x + t,
                  y: u.y,
                  w: u.w - t,
                  h: n
                }), u.y += n, u.h -= n, u.h === 0 && (l === c.length - 1 ? c.pop() : this._unusedRects.splice(l, 1));
                break;
              }
            }
          } else {
            const c = this._openRegionsByHeight.get(n);
            if (c?.length) for (let l = c.length - 1; l >= 0; l--) {
              const u = c[l];
              if (u.w >= t && u.h >= n) {
                s = u.x, o = u.y, n < u.h && this._unusedRects.push({
                  x: u.x,
                  y: u.y + n,
                  w: t,
                  h: u.h - n
                }), u.x += t, u.w -= t, u.h === 0 && (l === c.length - 1 ? c.pop() : this._unusedRects.splice(l, 1));
                break;
              }
            }
          }
          if (s === void 0 || o === void 0) {
            if (!r) {
              if (this._slabs.length >= this._slabsPerRow * this._slabsPerColumn) return;
              r = {
                x: Math.floor(this._slabs.length % this._slabsPerRow) * this._slabW,
                y: Math.floor(this._slabs.length / this._slabsPerRow) * this._slabH,
                entryW: i.w,
                entryH: i.h,
                count: 0
              };
              const l = this._slabW % r.entryW,
                u = this._slabH % r.entryH;
              l && XZc(this._openRegionsByWidth, l, {
                x: r.x + this._slabW - l,
                w: l,
                y: r.y,
                h: this._slabH - (u ?? 0)
              }), u && XZc(this._openRegionsByHeight, u, {
                x: r.x,
                w: this._slabW,
                y: r.y + this._slabH - u,
                h: u
              }), this._slabs.push(r), this._activeSlabsByDims.set(r, i.w, i.h);
            }
            const c = Math.floor(this._slabW / r.entryW);
            s = r.x + Math.floor(r.count % c) * r.entryW, o = r.y + Math.floor(r.count / c) * r.entryH, r.count++;
          }
          this._ctx.drawImage(e.source, e.boundingBox.left, e.boundingBox.top, t, n, s, o, t, n);
          const a = {
            pageIndex: this._textureIndex,
            glyphIndex: this._nextIndex++,
            x: s,
            y: o,
            w: t,
            h: n,
            originOffsetX: e.originOffset.x,
            originOffsetY: e.originOffset.y,
            fontBoundingBoxAscent: e.fontBoundingBoxAscent,
            fontBoundingBoxDescent: e.fontBoundingBoxDescent
          };
          return this._allocatedGlyphs.add(a), a;
        }
        getUsagePreview() {
          const e = this._canvas.width,
            t = this._canvas.height,
            n = new OffscreenCanvas(e, t),
            i = Hft(n.getContext("2d"));
          i.fillStyle = "#808080", i.fillRect(0, 0, e, t);
          let r = 0,
            s = 0,
            o = 0,
            a = 0;
          const c = 64 << Math.floor(ua().devicePixelRatio) - 1,
            l = c;
          for (const h of this._slabs) {
            let p = 0,
              g = 0;
            for (let y = 0; y < h.count; y++) p + h.entryW > c && (p = 0, g += h.entryH), i.fillStyle = "#FF0000", i.fillRect(h.x + p, h.y + g, h.entryW, h.entryH), r += h.entryW * h.entryH, p += h.entryW;
            const f = Math.floor(c / h.entryW),
              v = Math.floor(l / h.entryH),
              b = h.entryW * f * h.entryH * v;
            o += c * l - b;
          }
          for (const h of this._allocatedGlyphs) s += h.w * h.h, i.fillStyle = "#4040FF", i.fillRect(h.x, h.y, h.w, h.h);
          const u = Array.from(this._openRegionsByWidth.values()).flat().concat(Array.from(this._openRegionsByHeight.values()).flat());
          for (const h of u) i.fillStyle = "#FF000088", i.fillRect(h.x, h.y, h.w, h.h), a += h.w * h.h;
          return i.globalAlpha = .5, i.drawImage(this._canvas, 0, 0), i.globalAlpha = 1, n.convertToBlob();
        }
        getStats() {
          const e = this._canvas.width,
            t = this._canvas.height;
          let n = 0,
            i = 0,
            r = 0,
            s = 0,
            o = 0;
          const a = e * t,
            c = 64 << Math.floor(ua().devicePixelRatio) - 1,
            l = c;
          for (const g of this._slabs) {
            let f = 0,
              v = 0;
            for (let E = 0; E < g.count; E++) f + g.entryW > c && (f = 0, v += g.entryH), n += g.entryW * g.entryH, f += g.entryW;
            const b = Math.floor(c / g.entryW),
              y = Math.floor(l / g.entryH),
              w = g.entryW * b * g.entryH * y;
            r += c * l - w;
          }
          for (const g of this._allocatedGlyphs) i += g.w * g.h;
          const u = Array.from(this._openRegionsByWidth.values()).flat().concat(Array.from(this._openRegionsByHeight.values()).flat());
          for (const g of u) o += g.w * g.h;
          const h = r - o;
          s = n - (i - h);
          const p = i / (i + s + o);
          return [`page[${this._textureIndex}]:`, `     Total: ${a}px (${e}x${t})`, `      Used: ${i}px (${(i / a * 100).toFixed(2)}%)`, `    Wasted: ${s}px (${(s / a * 100).toFixed(2)}%)`, `Restricted: ${o}px (${(o / a * 100).toFixed(2)}%) (hard to allocate)`, `Efficiency: ${p === 1 ? "100" : (p * 100).toFixed(2)}%`, `     Slabs: ${this._slabs.length} of ${Math.floor(this._canvas.width / c) * Math.floor(this._canvas.height / l)}`].join(`
`);
        }
      };
    }
  }),
  fse,
  nus = W({
    "textureAtlasPage.js"() {
      "use strict";

      I(), we(), lc(), Xn(), us(), pVg(), mVg(), fse = class extends Ee {
        constructor(e, t, n, i, r) {
          switch (super(), this._logService = i, this._version = 0, this._usedArea = {
            left: 0,
            top: 0,
            right: 0,
            bottom: 0
          }, this._glyphMap = new Bvn(), this._glyphInOrderSet = new Set(), this._canvas = new OffscreenCanvas(t, t), this._colorMap = r.getColorTheme().tokenColorMap, n) {
            case "shelf":
              this._allocator = new YZc(this._canvas, e);
              break;
            case "slab":
              this._allocator = new ZZc(this._canvas, e);
              break;
            default:
              this._allocator = n(this._canvas, e);
              break;
          }
          this._register(en(() => {
            this._canvas.width = 1, this._canvas.height = 1;
          }));
        }
        get version() {
          return this._version;
        }
        get usedArea() {
          return this._usedArea;
        }
        get source() {
          return this._canvas;
        }
        get glyphs() {
          return this._glyphInOrderSet.values();
        }
        getGlyph(e, t, n, i) {
          return this._glyphMap.get(t, n, i, e.cacheKey) ?? this._createGlyph(e, t, n, i);
        }
        _createGlyph(e, t, n, i) {
          if (this._glyphInOrderSet.size >= fse.maximumGlyphCount) return;
          const r = e.rasterizeGlyph(t, n, i, this._colorMap),
            s = this._allocator.allocate(r);
          if (s !== void 0) return this._glyphMap.set(s, t, n, i, e.cacheKey), this._glyphInOrderSet.add(s), this._version++, this._usedArea.right = Math.max(this._usedArea.right, s.x + s.w - 1), this._usedArea.bottom = Math.max(this._usedArea.bottom, s.y + s.h - 1), this._logService.getLevel() === Nh.Trace && this._logService.trace("New glyph", {
            chars: t,
            tokenMetadata: n,
            decorationStyleSetId: i,
            rasterizedGlyph: r,
            glyph: s
          }), s;
        }
        getUsagePreview() {
          return this._allocator.getUsagePreview();
        }
        getStats() {
          return this._allocator.getStats();
        }
      }, fse.maximumGlyphCount = 5e3, fse = re([C(3, Gn), C(4, Gr)], fse);
    }
  }),
  gve,
  ius = W({
    "textureAtlas.js"() {
      "use strict";

      I(), Jt(), jy(), ii(), Ct(), we(), lc(), nt(), us(), eus(), hVg(), nus(), gve = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this._maxTextureSize = e, this._decorationStyleCache = n, this._themeService = i, this._instantiationService = r, this._warmUpTask = this._register(new on()), this._warmedUpRasterizers = new Set(), this._pages = [], this._glyphPageIndex = new Bvn(), this._onDidDeleteGlyphs = this._register(new be()), this.onDidDeleteGlyphs = this._onDidDeleteGlyphs.event, this._allocatorType = t?.allocatorType ?? "slab", this._register(It.runAndSubscribe(this._themeService.onDidColorThemeChange, () => {
            this._colorMap && this.clear(), this._colorMap = this._themeService.getColorTheme().tokenColorMap;
          }));
          const s = Math.max(1, Math.floor(ua().devicePixelRatio));
          this.pageSize = Math.min(1024 * s, this._maxTextureSize), this._initFirstPage(), this._register(en(() => Oo(this._pages)));
        }
        get pages() {
          return this._pages;
        }
        _initFirstPage() {
          const e = this._instantiationService.createInstance(fse, 0, this.pageSize, this._allocatorType);
          this._pages.push(e);
          const t = new f5t(1, "", 1, this._decorationStyleCache);
          e.getGlyph(t, "", 0, 0), t.dispose();
        }
        clear() {
          for (const e of this._pages) e.dispose();
          this._pages.length = 0, this._glyphPageIndex.clear(), this._warmedUpRasterizers.clear(), this._warmUpTask.clear(), this._initFirstPage(), this._onDidDeleteGlyphs.fire();
        }
        getGlyph(e, t, n, i, r) {
          return n &= -2048, n |= Math.floor(r % 1 * 10), this._warmedUpRasterizers.has(e.id) || (this._warmUpAtlas(e), this._warmedUpRasterizers.add(e.id)), this._tryGetGlyph(this._glyphPageIndex.get(t, n, i, e.cacheKey) ?? 0, e, t, n, i);
        }
        _tryGetGlyph(e, t, n, i, r) {
          return this._glyphPageIndex.set(e, n, i, r, t.cacheKey), this._pages[e].getGlyph(t, n, i, r) ?? (e + 1 < this._pages.length ? this._tryGetGlyph(e + 1, t, n, i, r) : void 0) ?? this._getGlyphFromNewPage(t, n, i, r);
        }
        _getGlyphFromNewPage(e, t, n, i) {
          if (this._pages.length >= gve.maximumPageCount) throw new Error(`Attempt to create a texture atlas page past the limit ${gve.maximumPageCount}`);
          return this._pages.push(this._instantiationService.createInstance(fse, this._pages.length, this.pageSize, this._allocatorType)), this._glyphPageIndex.set(this._pages.length - 1, t, n, i, e.cacheKey), this._pages[this._pages.length - 1].getGlyph(e, t, n, i);
        }
        getUsagePreview() {
          return Promise.all(this._pages.map(e => e.getUsagePreview()));
        }
        getStats() {
          return this._pages.map(e => e.getStats());
        }
        _warmUpAtlas(e) {
          const t = this._colorMap;
          if (!t) throw new ld("Cannot warm atlas without color map");
          this._warmUpTask.value?.clear();
          const n = this._warmUpTask.value = new KZc();
          for (let i = Cn.A; i <= Cn.Z; i++) for (const r of t.keys()) n.enqueue(() => {
            for (let s = 0; s < 1; s += .1) this.getGlyph(e, String.fromCharCode(i), r << 15 & 16744448, 0, s);
          });
          for (let i = Cn.a; i <= Cn.z; i++) for (const r of t.keys()) n.enqueue(() => {
            for (let s = 0; s < 1; s += .1) this.getGlyph(e, String.fromCharCode(i), r << 15 & 16744448, 0, s);
          });
          for (let i = Cn.ExclamationMark; i <= Cn.Tilde; i++) for (const r of t.keys()) n.enqueue(() => {
            for (let s = 0; s < 1; s += .1) this.getGlyph(e, String.fromCharCode(i), r << 15 & 16744448, 0, s);
          });
        }
      }, gve.maximumPageCount = 16, gve = re([C(3, Gr), C(4, wt)], gve);
    }
  });
function rus(e) {
  const t = () => e.destroy();
  return {
    object: e,
    dispose: t,
    [Symbol.dispose]: t
  };
}
var FY,
  cSn = W({
    "gpuDisposable.js"() {
      "use strict";

      I(), Ir(), (e => {
        async function t(r) {
          try {
            if (!navigator.gpu) throw new Error("This browser does not support WebGPU");
            const s = await navigator.gpu.requestAdapter();
            if (!s) throw new Error("This browser supports WebGPU but it appears to be disabled");
            return rus(await s.requestDevice());
          } catch (s) {
            throw r && r(s.message), s;
          }
        }
        e.requestDevice = t;
        function n(r, s, o) {
          const a = r.createBuffer(s);
          return o && r.queue.writeBuffer(a, 0, FKe(o) ? o() : o), rus(a);
        }
        e.createBuffer = n;
        function i(r, s) {
          return rus(r.createTexture(s));
        }
        e.createTexture = i;
      })(FY || (FY = {}));
    }
  }),
  QZc,
  gVg = W({
    "bufferDirtyTracker.js"() {
      "use strict";

      I(), QZc = class {
        get dataOffset() {
          return this._startIndex;
        }
        get dirtySize() {
          if (!(this._startIndex === void 0 || this._endIndex === void 0)) return this._endIndex - this._startIndex + 1;
        }
        get isDirty() {
          return this._startIndex !== void 0;
        }
        flag(e, t = 1) {
          return this._flag(e), t > 1 && this._flag(e + t - 1), e;
        }
        _flag(e) {
          (this._startIndex === void 0 || e < this._startIndex) && (this._startIndex = e), (this._endIndex === void 0 || e > this._endIndex) && (this._endIndex = e);
        }
        clear() {
          this._startIndex = void 0, this._endIndex = void 0;
        }
      };
    }
  });
function fVg(e, t) {
  return new JZc(e, t);
}
var JZc,
  eQc,
  vVg = W({
    "objectCollectionBuffer.js"() {
      "use strict";

      I(), Ct(), we(), l2(), gVg(), JZc = class extends Ee {
        constructor(e, t) {
          super(), this.propertySpecs = e, this.capacity = t, this._dirtyTracker = new QZc(), this._propertySpecsMap = new Map(), this._entries = new hA(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onDidChangeBuffer = this._register(new be()), this.onDidChangeBuffer = this._onDidChangeBuffer.event, this.view = new Float32Array(t * e.length), this.buffer = this.view.buffer, this._entrySize = e.length;
          for (let n = 0; n < e.length; n++) {
            const i = {
              offset: n,
              ...e[n]
            };
            this._propertySpecsMap.set(i.name, i);
          }
          this._register(en(() => Oo(this._entries)));
        }
        get bufferUsedSize() {
          return this.viewUsedSize * Float32Array.BYTES_PER_ELEMENT;
        }
        get viewUsedSize() {
          return this._entries.size * this._entrySize;
        }
        get entryCount() {
          return this._entries.size;
        }
        get dirtyTracker() {
          return this._dirtyTracker;
        }
        createEntry(e) {
          this._entries.size === this.capacity && (this._expandBuffer(), this._onDidChangeBuffer.fire());
          const t = new eQc(this.view, this._propertySpecsMap, this._dirtyTracker, this._entries.size, e),
            n = this._entries.push(t),
            i = [];
          return i.push(It.forward(t.onDidChange, this._onDidChange)), i.push(t.onWillDispose(() => {
            const r = t.i;
            n(), this.view.set(this.view.subarray(r * this._entrySize + 2, this._entries.size * this._entrySize + 2), r * this._entrySize);
            for (const s of this._entries) s.i > r && s.i--;
            this._dirtyTracker.flag(r, (this._entries.size - r) * this._entrySize), Oo(i);
          })), t;
        }
        _expandBuffer() {
          this.capacity *= 2;
          const e = new Float32Array(this.capacity * this._entrySize);
          e.set(this.view), this.view = e, this.buffer = this.view.buffer;
        }
      }, eQc = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this._view = e, this._propertySpecsMap = t, this._dirtyTracker = n, this.i = i, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event;
          for (const s of this._propertySpecsMap.values()) this._view[this.i * this._propertySpecsMap.size + s.offset] = r[s.name];
          this._dirtyTracker.flag(this.i * this._propertySpecsMap.size, this._propertySpecsMap.size);
        }
        dispose() {
          this._onWillDispose.fire(), super.dispose();
        }
        set(e, t) {
          const n = this.i * this._propertySpecsMap.size + this._propertySpecsMap.get(e).offset;
          this._view[this._dirtyTracker.flag(n)] = t, this._onDidChange.fire();
        }
        get(e) {
          return this._view[this.i * this._propertySpecsMap.size + this._propertySpecsMap.get(e).offset];
        }
        setRaw(e) {
          if (e.length !== this._propertySpecsMap.size) throw new Error(`Data length ${e.length} does not match the number of properties in the collection (${this._propertySpecsMap.size})`);
          this._view.set(e, this.i * this._propertySpecsMap.size), this._dirtyTracker.flag(this.i * this._propertySpecsMap.size, this._propertySpecsMap.size);
        }
      };
    }
  }),
  tQc,
  _Vg = W({
    "rectangleRenderer.wgsl.js"() {
      "use strict";

      I(), tQc = `

struct Vertex {
	@location(0) position: vec2f,
};

struct LayoutInfo {
	canvasDims: vec2f,
	viewportOffset: vec2f,
	viewportDims: vec2f,
}

struct ScrollOffset {
	offset: vec2f,
}

struct Shape {
	position: vec2f,
	size: vec2f,
	color: vec4f,
};

struct VSOutput {
	@builtin(position) position: vec4f,
	@location(1)       color:    vec4f,
};

// Uniforms
@group(0) @binding(1) var<uniform>       layoutInfo:      LayoutInfo;

// Storage buffers
@group(0) @binding(0)            var<storage, read> shapes:          array<Shape>;
@group(0) @binding(2)      var<uniform>       scrollOffset:    ScrollOffset;

@vertex fn vs(
	vert: Vertex,
	@builtin(instance_index) instanceIndex: u32,
	@builtin(vertex_index) vertexIndex : u32
) -> VSOutput {
	let shape = shapes[instanceIndex];

	var vsOut: VSOutput;
	vsOut.position = vec4f(
		(
			// Top left corner
			vec2f(-1,  1) +
			// Convert pixel position to clipspace
			vec2f( 2, -2) / layoutInfo.canvasDims *
			// Shape position and size
			(layoutInfo.viewportOffset - scrollOffset.offset + shape.position + vert.position * shape.size)
		),
		0.0,
		1.0
	);
	vsOut.color = shape.color;
	return vsOut;
}

@fragment fn fs(vsOut: VSOutput) -> @location(0) vec4f {
	return vsOut.color;
}
`;
    }
  }),
  nQc,
  bVg = W({
    "rectangleRenderer.js"() {
      "use strict";

      I(), Jt(), Ct(), we(), Pft(), cSn(), o6e(), vVg(), _Vg(), nQc = class extends eXe {
        constructor(e, t, n, i, r, s) {
          super(), this._context = e, this._contentLeft = t, this._devicePixelRatio = n, this._canvas = i, this._ctx = r, this._shapeBindBuffer = this._register(new on()), this._initialized = !1, this._shapeCollection = this._register(fVg([{
            name: "x"
          }, {
            name: "y"
          }, {
            name: "width"
          }, {
            name: "height"
          }, {
            name: "red"
          }, {
            name: "green"
          }, {
            name: "blue"
          }, {
            name: "alpha"
          }], 32)), this._context.addEventHandler(this), this._initWebgpu(s);
        }
        async _initWebgpu(e) {
          if (this._device = await e, this._store.isDisposed) return;
          const t = navigator.gpu.getPreferredCanvasFormat();
          this._ctx.configure({
            device: this._device,
            format: t,
            alphaMode: "premultiplied"
          }), this._renderPassColorAttachment = {
            view: null,
            loadOp: "load",
            storeOp: "store"
          }, this._renderPassDescriptor = {
            label: "Monaco rectangle renderer render pass",
            colorAttachments: [this._renderPassColorAttachment]
          };
          let n;
          {
            let o;
            (l => {
              l[l.FloatsPerEntry = 6] = "FloatsPerEntry", l[l.BytesPerEntry = 24] = "BytesPerEntry", l[l.Offset_CanvasWidth____ = 0] = "Offset_CanvasWidth____", l[l.Offset_CanvasHeight___ = 1] = "Offset_CanvasHeight___", l[l.Offset_ViewportOffsetX = 2] = "Offset_ViewportOffsetX", l[l.Offset_ViewportOffsetY = 3] = "Offset_ViewportOffsetY", l[l.Offset_ViewportWidth__ = 4] = "Offset_ViewportWidth__", l[l.Offset_ViewportHeight_ = 5] = "Offset_ViewportHeight_";
            })(o || (o = {}));
            const a = new Float32Array(6),
              c = (l = this._canvas.width, u = this._canvas.height) => (a[0] = l, a[1] = u, a[2] = Math.ceil(this._context.configuration.options.get(151).contentLeft * ua().devicePixelRatio), a[3] = 0, a[4] = a[0] - a[2], a[5] = a[1] - a[3], a);
            n = this._register(FY.createBuffer(this._device, {
              label: "Monaco rectangle renderer uniform buffer",
              size: 24,
              usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            }, () => c())).object, this._register(jZc(this._canvas, ua(), (l, u) => {
              this._device.queue.writeBuffer(n, 0, c(l, u));
            }));
          }
          const i = 2;
          this._scrollOffsetBindBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco rectangle renderer scroll offset buffer",
            size: i * Float32Array.BYTES_PER_ELEMENT,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          })).object, this._scrollOffsetValueBuffer = new Float32Array(i);
          const r = () => FY.createBuffer(this._device, {
            label: "Monaco rectangle renderer shape buffer",
            size: this._shapeCollection.buffer.byteLength,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          });
          this._shapeBindBuffer.value = r(), this._register(It.runAndSubscribe(this._shapeCollection.onDidChangeBuffer, () => {
            this._shapeBindBuffer.value = r(), this._pipeline && this._updateBindGroup(this._pipeline, n);
          })), this._vertexBuffer = this._register(FY.createBuffer(this._device, {
            label: "Monaco rectangle renderer vertex buffer",
            size: sXe.byteLength,
            usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
          }, sXe)).object;
          const s = this._device.createShaderModule({
            label: "Monaco rectangle renderer shader module",
            code: tQc
          });
          this._pipeline = this._device.createRenderPipeline({
            label: "Monaco rectangle renderer render pipeline",
            layout: "auto",
            vertex: {
              module: s,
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
              module: s,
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
          }), this._updateBindGroup(this._pipeline, n), this._initialized = !0;
        }
        _updateBindGroup(e, t) {
          this._bindGroup = this._device.createBindGroup({
            label: "Monaco rectangle renderer bind group",
            layout: e.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: {
                buffer: this._shapeBindBuffer.value.object
              }
            }, {
              binding: 1,
              resource: {
                buffer: t
              }
            }, {
              binding: 2,
              resource: {
                buffer: this._scrollOffsetBindBuffer
              }
            }]
          });
        }
        register(e, t, n, i, r, s, o, a) {
          return this._shapeCollection.createEntry({
            x: e,
            y: t,
            width: n,
            height: i,
            red: r,
            green: s,
            blue: o,
            alpha: a
          });
        }
        onScrollChanged(e) {
          if (this._device) {
            const t = ua().devicePixelRatio;
            this._scrollOffsetValueBuffer[0] = this._context.viewLayout.getCurrentScrollLeft() * t, this._scrollOffsetValueBuffer[1] = this._context.viewLayout.getCurrentScrollTop() * t, this._device.queue.writeBuffer(this._scrollOffsetBindBuffer, 0, this._scrollOffsetValueBuffer);
          }
          return !0;
        }
        _update() {
          if (!this._device) return;
          const e = this._shapeCollection;
          e.dirtyTracker.isDirty && (this._device.queue.writeBuffer(this._shapeBindBuffer.value.object, 0, e.buffer, e.dirtyTracker.dataOffset, e.dirtyTracker.dirtySize * e.view.BYTES_PER_ELEMENT), e.dirtyTracker.clear());
        }
        draw(e) {
          if (!this._initialized) return;
          this._update();
          const t = this._device.createCommandEncoder({
            label: "Monaco rectangle renderer command encoder"
          });
          this._renderPassColorAttachment.view = this._ctx.getCurrentTexture().createView();
          const n = t.beginRenderPass(this._renderPassDescriptor);
          n.setPipeline(this._pipeline), n.setVertexBuffer(0, this._vertexBuffer), n.setBindGroup(0, this._bindGroup);
          const i = Math.ceil(this._contentLeft.get() * this._devicePixelRatio.get());
          n.setScissorRect(i, 0, this._canvas.width - i, this._canvas.height), n.draw(sXe.length / 2, this._shapeCollection.entryCount), n.end();
          const r = t.finish();
          this._device.queue.submit([r]);
        }
      };
    }
  }),
  yVg = W({
    "decorationCssRuleExtractor.css"() {}
  }),
  iQc,
  SVg = W({
    "decorationCssRuleExtractor.js"() {
      "use strict";

      I(), Jt(), we(), yVg(), iQc = class extends Ee {
        constructor() {
          super(), this._ruleCache = new Map(), this._container = ze("div.monaco-decoration-css-rule-extractor"), this._dummyElement = ze("span"), this._container.appendChild(this._dummyElement), this._register(en(() => this._container.remove()));
        }
        getStyleRules(e, t) {
          const n = this._ruleCache.get(t);
          if (n) return n;
          this._dummyElement.className = t, e.appendChild(this._container);
          const i = this._getStyleRules(t);
          return this._ruleCache.set(t, i), e.removeChild(this._container), i;
        }
        _getStyleRules(e) {
          const t = [],
            i = [..._C().styleSheets];
          for (let r = 0; r < i.length; r++) {
            const s = i[r];
            for (const o of s.cssRules) if (o instanceof CSSImportRule) o.styleSheet && i.push(o.styleSheet);else if (o instanceof CSSStyleRule) {
              const a = `.${e}`,
                c = o.selectorText.indexOf(a);
              if (c !== -1) {
                const l = c + a.length;
                (o.selectorText.length === l || o.selectorText.substring(l, l + 1).match(/[ :]/)) && t.push(o);
              }
            }
          }
          return t;
        }
      };
    }
  }),
  rQc,
  kVg = W({
    "decorationStyleCache.js"() {
      "use strict";

      I(), lc(), rQc = class {
        constructor() {
          this._nextId = 1, this._cacheById = new Map(), this._cacheByStyle = new Bvn();
        }
        getOrCreateEntry(e, t, n) {
          if (e === void 0 && t === void 0 && n === void 0) return 0;
          const i = this._cacheByStyle.get(e ?? 0, t ? 1 : 0, n === void 0 ? "" : n.toFixed(2));
          if (i) return i.id;
          const r = this._nextId++,
            s = {
              id: r,
              color: e,
              bold: t,
              opacity: n
            };
          return this._cacheById.set(r, s), this._cacheByStyle.set(s, e ?? 0, t ? 1 : 0, n === void 0 ? "" : n.toFixed(2)), r;
        }
        getStyleSet(e) {
          if (e !== 0) return this._cacheById.get(e);
        }
      };
    }
  });
function sQc(e, t) {
  return !!oQc.includes(e);
}
var eT,
  oQc,
  lSn = W({
    "viewGpuContext.js"() {
      "use strict";

      I(), ut(), Jt(), II(), ii(), we(), Ya(), nt(), ius(), Sn(), tr(), cSn(), o6e(), bVg(), SVg(), Ct(), kVg(), eT = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._instantiationService = t, this._notificationService = n, this.configurationService = i, this.maxGpuCols = 2e3, this.canvas = x_(document.createElement("canvas")), this.canvas.setClassName("editorCanvas"), this._register(It.runAndSubscribe(i.onDidChangeConfiguration, a => {
            if (!a || a.affectsConfiguration("editor.scrollbar.verticalScrollbarSize")) {
              const c = i.getValue("editor").scrollbar?.verticalScrollbarSize ?? 14;
              this.canvas.domNode.style.boxSizing = "border-box", this.canvas.domNode.style.paddingRight = `${c}px`;
            }
          })), this.ctx = Hft(this.canvas.domNode.getContext("webgpu")), eT.device || (eT.device = FY.requestDevice(a => {
            const c = [{
              label: k(199, null),
              run: () => this.configurationService.updateValue("editor.experimentalGpuAcceleration", "off")
            }];
            this._notificationService.prompt(_i.Warning, a, c);
          }).then(a => (eT.deviceSync = a.object, eT._atlas || (eT._atlas = this._instantiationService.createInstance(gve, a.object.limits.maxTextureDimension2D, void 0, eT.decorationStyleCache)), a.object)));
          const r = Qo(this, ua().devicePixelRatio);
          this._register(Yt(ua(), "resize", () => {
            r.set(ua().devicePixelRatio, void 0);
          })), this.devicePixelRatio = r, this._register(KO(this.devicePixelRatio, () => eT.atlas?.clear()));
          const s = Qo(this, {
            width: this.canvas.domNode.width,
            height: this.canvas.domNode.height
          });
          this._register(jZc(this.canvas.domNode, ua(), (a, c) => {
            this.canvas.domNode.width = a, this.canvas.domNode.height = c, s.set({
              width: a,
              height: c
            }, void 0);
          })), this.canvasDevicePixelDimensions = s;
          const o = Qo(this, 0);
          this._register(this.configurationService.onDidChangeConfiguration(a => {
            o.set(e.configuration.options.get(151).contentLeft, void 0);
          })), this.contentLeft = o, this.rectangleRenderer = this._instantiationService.createInstance(nQc, e, this.contentLeft, this.devicePixelRatio, this.canvas.domNode, this.ctx, eT.device);
        }
        static get decorationCssRuleExtractor() {
          return eT._decorationCssRuleExtractor;
        }
        static get decorationStyleCache() {
          return eT._decorationStyleCache;
        }
        static get atlas() {
          if (!eT._atlas) throw new ld("Cannot call ViewGpuContext.textureAtlas before device is resolved");
          return eT._atlas;
        }
        get atlas() {
          return eT.atlas;
        }
        canRender(e, t, n) {
          const i = t.getViewLineRenderingData(n);
          if (i.containsRTL || i.maxColumn > this.maxGpuCols) return !1;
          if (i.inlineDecorations.length > 0) {
            let r = !0;
            for (const s of i.inlineDecorations) {
              if (s.type !== 0) {
                r = !1;
                break;
              }
              const o = eT._decorationCssRuleExtractor.getStyleRules(this.canvas.domNode, s.inlineClassName);
              if (r &&= o.every(a => {
                if (a.selectorText.includes(":")) return !1;
                for (const c of a.style) if (!sQc(c, a.style)) return !1;
                return !0;
              }), !r) break;
            }
            return r;
          }
          return !0;
        }
        canRenderDetailed(e, t, n) {
          const i = t.getViewLineRenderingData(n),
            r = [];
          if (i.containsRTL && r.push("containsRTL"), i.maxColumn > this.maxGpuCols && r.push("maxColumn > maxGpuCols"), i.inlineDecorations.length > 0) {
            let s = !0;
            const o = [],
              a = [],
              c = [];
            for (const l of i.inlineDecorations) {
              if (l.type !== 0) {
                o.push(l.type), s = !1;
                continue;
              }
              const u = eT._decorationCssRuleExtractor.getStyleRules(this.canvas.domNode, l.inlineClassName);
              s &&= u.every(h => {
                if (h.selectorText.includes(":")) return a.push(h.selectorText), !1;
                for (const p of h.style) if (!sQc(p, h.style)) return c.push(`${p}: ${h.style[p]}`), !1;
                return !0;
              });
            }
            o.length > 0 && r.push(`inlineDecorations with unsupported types (${o.map(l => `\`${l}\``).join(", ")})`), c.length > 0 && r.push(`inlineDecorations with unsupported CSS rules (${c.map(l => `\`${l}\``).join(", ")})`), a.length > 0 && r.push(`inlineDecorations with unsupported CSS selectors (${a.map(l => `\`${l}\``).join(", ")})`);
          }
          return r;
        }
      }, eT._decorationCssRuleExtractor = new iQc(), eT._decorationStyleCache = new rQc(), eT = re([C(1, wt), C(2, pi), C(3, qt)], eT), oQc = ["color", "font-weight", "opacity"];
    }
  });
function JCi(e, t) {
  return e.isBasicASCII && t.useMonospaceOptimizations ? new aQc(e) : new cQc(e);
}