var Yoh,
  Sm1 = L({
    "textureAtlasSlabAllocator.js"() {
      "use strict";

      E(), qn(), bi(), hu(), P1t(), Yoh = class {
        constructor(t, e, n) {
          this._canvas = t, this._textureIndex = e, this._slabs = [], this._activeSlabsByDims = new dei(), this._unusedRects = [], this._openRegionsByHeight = new Map(), this._openRegionsByWidth = new Map(), this._allocatedGlyphs = new Set(), this._nextIndex = 0, this._ctx = tbn(this._canvas.getContext("2d", {
            willReadFrequently: !0
          })), this._slabW = Math.min(n?.slabW ?? 64 << Math.max(Math.floor(al().devicePixelRatio) - 1, 0), this._canvas.width), this._slabH = Math.min(n?.slabH ?? this._slabW, this._canvas.height), this._slabsPerRow = Math.floor(this._canvas.width / this._slabW), this._slabsPerColumn = Math.floor(this._canvas.height / this._slabH);
        }
        allocate(t) {
          const e = t.boundingBox.right - t.boundingBox.left + 1,
            n = t.boundingBox.bottom - t.boundingBox.top + 1;
          if (e > this._canvas.width || n > this._canvas.height) throw new Ph("Glyph is too large for the atlas page");
          if (e > this._slabW || n > this._slabH) {
            if (this._allocatedGlyphs.size > 0) return;
            let l = this._canvas.width;
            for (; e < l / 2 && n < l / 2;) l /= 2;
            this._slabW = l, this._slabH = l, this._slabsPerRow = Math.floor(this._canvas.width / this._slabW), this._slabsPerColumn = Math.floor(this._canvas.height / this._slabH);
          }
          const i = {
            w: e,
            h: n
          };
          let r = this._activeSlabsByDims.get(i.w, i.h);
          if (r) {
            const l = Math.floor(this._slabW / r.entryW) * Math.floor(this._slabH / r.entryH);
            r.count >= l && (r = void 0);
          }
          let s, o;
          if (!r) if (e < n) {
            const l = this._openRegionsByWidth.get(e);
            if (l?.length) for (let c = l.length - 1; c >= 0; c--) {
              const u = l[c];
              if (u.w >= e && u.h >= n) {
                s = u.x, o = u.y, e < u.w && this._unusedRects.push({
                  x: u.x + e,
                  y: u.y,
                  w: u.w - e,
                  h: n
                }), u.y += n, u.h -= n, u.h === 0 && (c === l.length - 1 ? l.pop() : this._unusedRects.splice(c, 1));
                break;
              }
            }
          } else {
            const l = this._openRegionsByHeight.get(n);
            if (l?.length) for (let c = l.length - 1; c >= 0; c--) {
              const u = l[c];
              if (u.w >= e && u.h >= n) {
                s = u.x, o = u.y, n < u.h && this._unusedRects.push({
                  x: u.x,
                  y: u.y + n,
                  w: e,
                  h: u.h - n
                }), u.x += e, u.w -= e, u.h === 0 && (c === l.length - 1 ? l.pop() : this._unusedRects.splice(c, 1));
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
              const c = this._slabW % r.entryW,
                u = this._slabH % r.entryH;
              c && Koh(this._openRegionsByWidth, c, {
                x: r.x + this._slabW - c,
                w: c,
                y: r.y,
                h: this._slabH - (u ?? 0)
              }), u && Koh(this._openRegionsByHeight, u, {
                x: r.x,
                w: this._slabW,
                y: r.y + this._slabH - u,
                h: u
              }), this._slabs.push(r), this._activeSlabsByDims.set(r, i.w, i.h);
            }
            const l = Math.floor(this._slabW / r.entryW);
            s = r.x + Math.floor(r.count % l) * r.entryW, o = r.y + Math.floor(r.count / l) * r.entryH, r.count++;
          }
          this._ctx.drawImage(t.source, t.boundingBox.left, t.boundingBox.top, e, n, s, o, e, n);
          const a = {
            pageIndex: this._textureIndex,
            glyphIndex: this._nextIndex++,
            x: s,
            y: o,
            w: e,
            h: n,
            originOffsetX: t.originOffset.x,
            originOffsetY: t.originOffset.y,
            fontBoundingBoxAscent: t.fontBoundingBoxAscent,
            fontBoundingBoxDescent: t.fontBoundingBoxDescent
          };
          return this._allocatedGlyphs.add(a), a;
        }
        getUsagePreview() {
          const t = this._canvas.width,
            e = this._canvas.height,
            n = new OffscreenCanvas(t, e),
            i = tbn(n.getContext("2d"));
          i.fillStyle = "#808080", i.fillRect(0, 0, t, e);
          let r = 0,
            s = 0,
            o = 0,
            a = 0;
          const l = 64 << Math.floor(al().devicePixelRatio) - 1,
            c = l;
          for (const d of this._slabs) {
            let h = 0,
              p = 0;
            for (let b = 0; b < d.count; b++) h + d.entryW > l && (h = 0, p += d.entryH), i.fillStyle = "#FF0000", i.fillRect(d.x + h, d.y + p, d.entryW, d.entryH), r += d.entryW * d.entryH, h += d.entryW;
            const f = Math.floor(l / d.entryW),
              g = Math.floor(c / d.entryH),
              _ = d.entryW * f * d.entryH * g;
            o += l * c - _;
          }
          for (const d of this._allocatedGlyphs) s += d.w * d.h, i.fillStyle = "#4040FF", i.fillRect(d.x, d.y, d.w, d.h);
          const u = Array.from(this._openRegionsByWidth.values()).flat().concat(Array.from(this._openRegionsByHeight.values()).flat());
          for (const d of u) i.fillStyle = "#FF000088", i.fillRect(d.x, d.y, d.w, d.h), a += d.w * d.h;
          return i.globalAlpha = .5, i.drawImage(this._canvas, 0, 0), i.globalAlpha = 1, n.convertToBlob();
        }
        getStats() {
          const t = this._canvas.width,
            e = this._canvas.height;
          let n = 0,
            i = 0,
            r = 0,
            s = 0,
            o = 0;
          const a = t * e,
            l = 64 << Math.floor(al().devicePixelRatio) - 1,
            c = l;
          for (const p of this._slabs) {
            let f = 0,
              g = 0;
            for (let S = 0; S < p.count; S++) f + p.entryW > l && (f = 0, g += p.entryH), n += p.entryW * p.entryH, f += p.entryW;
            const _ = Math.floor(l / p.entryW),
              b = Math.floor(c / p.entryH),
              y = p.entryW * _ * p.entryH * b;
            r += l * c - y;
          }
          for (const p of this._allocatedGlyphs) i += p.w * p.h;
          const u = Array.from(this._openRegionsByWidth.values()).flat().concat(Array.from(this._openRegionsByHeight.values()).flat());
          for (const p of u) o += p.w * p.h;
          const d = r - o;
          s = n - (i - d);
          const h = i / (i + s + o);
          return [`page[${this._textureIndex}]:`, `     Total: ${a}px (${t}x${e})`, `      Used: ${i}px (${(i / a * 100).toFixed(2)}%)`, `    Wasted: ${s}px (${(s / a * 100).toFixed(2)}%)`, `Restricted: ${o}px (${(o / a * 100).toFixed(2)}%) (hard to allocate)`, `Efficiency: ${h === 1 ? "100" : (h * 100).toFixed(2)}%`, `     Slabs: ${this._slabs.length} of ${Math.floor(this._canvas.width / l) * Math.floor(this._canvas.height / c)}`].join(`
`);
        }
      };
    }
  }),
  $ve,
  IZo = L({
    "textureAtlasPage.js"() {
      "use strict";

      E(), Ve(), hu(), Xi(), jl(), ym1(), Sm1(), $ve = class extends at {
        constructor(t, e, n, i, r) {
          switch (super(), this._logService = i, this._version = 0, this._usedArea = {
            left: 0,
            top: 0,
            right: 0,
            bottom: 0
          }, this._glyphMap = new dei(), this._glyphInOrderSet = new Set(), this._canvas = new OffscreenCanvas(e, e), this._colorMap = r.getColorTheme().tokenColorMap, n) {
            case "shelf":
              this._allocator = new Voh(this._canvas, t);
              break;
            case "slab":
              this._allocator = new Yoh(this._canvas, t);
              break;
            default:
              this._allocator = n(this._canvas, t);
              break;
          }
          this._register(On(() => {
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
        getGlyph(t, e, n, i) {
          return this._glyphMap.get(e, n, i, t.cacheKey) ?? this._createGlyph(t, e, n, i);
        }
        _createGlyph(t, e, n, i) {
          if (this._glyphInOrderSet.size >= $ve.maximumGlyphCount) return;
          const r = t.rasterizeGlyph(e, n, i, this._colorMap),
            s = this._allocator.allocate(r);
          if (s !== void 0) return this._glyphMap.set(s, e, n, i, t.cacheKey), this._glyphInOrderSet.add(s), this._version++, this._usedArea.right = Math.max(this._usedArea.right, s.x + s.w - 1), this._usedArea.bottom = Math.max(this._usedArea.bottom, s.y + s.h - 1), this._logService.getLevel() === af.Trace && this._logService.trace("New glyph", {
            chars: e,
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
      }, $ve.maximumGlyphCount = 5e3, $ve = Ae([F(3, Ni), F(4, Ul)], $ve);
    }
  }),
  lRe,
  xZo = L({
    "textureAtlas.js"() {
      "use strict";

      E(), qn(), T0(), bi(), qt(), Ve(), hu(), kt(), jl(), Woh(), bm1(), IZo(), lRe = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._maxTextureSize = t, this._decorationStyleCache = n, this._themeService = i, this._instantiationService = r, this._warmUpTask = this._register(new ei()), this._warmedUpRasterizers = new Set(), this._pages = [], this._glyphPageIndex = new dei(), this._onDidDeleteGlyphs = this._register(new Ze()), this.onDidDeleteGlyphs = this._onDidDeleteGlyphs.event, this._allocatorType = e?.allocatorType ?? "slab", this._register(sn.runAndSubscribe(this._themeService.onDidColorThemeChange, () => {
            this._colorMap && this.clear(), this._colorMap = this._themeService.getColorTheme().tokenColorMap;
          }));
          const s = Math.max(1, Math.floor(al().devicePixelRatio));
          this.pageSize = Math.min(1024 * s, this._maxTextureSize), this._initFirstPage(), this._register(On(() => Bc(this._pages)));
        }
        get pages() {
          return this._pages;
        }
        _initFirstPage() {
          const t = this._instantiationService.createInstance($ve, 0, this.pageSize, this._allocatorType);
          this._pages.push(t);
          const e = new Qli(1, "", 1, this._decorationStyleCache);
          t.getGlyph(e, "", 0, 0), e.dispose();
        }
        clear() {
          for (const t of this._pages) t.dispose();
          this._pages.length = 0, this._glyphPageIndex.clear(), this._warmedUpRasterizers.clear(), this._warmUpTask.clear(), this._initFirstPage(), this._onDidDeleteGlyphs.fire();
        }
        getGlyph(t, e, n, i, r) {
          return n &= -2048, n |= Math.floor(r % 1 * 10), this._warmedUpRasterizers.has(t.id) || (this._warmUpAtlas(t), this._warmedUpRasterizers.add(t.id)), this._tryGetGlyph(this._glyphPageIndex.get(e, n, i, t.cacheKey) ?? 0, t, e, n, i);
        }
        _tryGetGlyph(t, e, n, i, r) {
          return this._glyphPageIndex.set(t, n, i, r, e.cacheKey), this._pages[t].getGlyph(e, n, i, r) ?? (t + 1 < this._pages.length ? this._tryGetGlyph(t + 1, e, n, i, r) : void 0) ?? this._getGlyphFromNewPage(e, n, i, r);
        }
        _getGlyphFromNewPage(t, e, n, i) {
          if (this._pages.length >= lRe.maximumPageCount) throw new Error(`Attempt to create a texture atlas page past the limit ${lRe.maximumPageCount}`);
          return this._pages.push(this._instantiationService.createInstance($ve, this._pages.length, this.pageSize, this._allocatorType)), this._glyphPageIndex.set(this._pages.length - 1, e, n, i, t.cacheKey), this._pages[this._pages.length - 1].getGlyph(t, e, n, i);
        }
        getUsagePreview() {
          return Promise.all(this._pages.map(t => t.getUsagePreview()));
        }
        getStats() {
          return this._pages.map(t => t.getStats());
        }
        _warmUpAtlas(t) {
          const e = this._colorMap;
          if (!e) throw new Ph("Cannot warm atlas without color map");
          this._warmUpTask.value?.clear();
          const n = this._warmUpTask.value = new zoh();
          for (let i = li.A; i <= li.Z; i++) for (const r of e.keys()) n.enqueue(() => {
            for (let s = 0; s < 1; s += .1) this.getGlyph(t, String.fromCharCode(i), r << 15 & 16744448, 0, s);
          });
          for (let i = li.a; i <= li.z; i++) for (const r of e.keys()) n.enqueue(() => {
            for (let s = 0; s < 1; s += .1) this.getGlyph(t, String.fromCharCode(i), r << 15 & 16744448, 0, s);
          });
          for (let i = li.ExclamationMark; i <= li.Tilde; i++) for (const r of e.keys()) n.enqueue(() => {
            for (let s = 0; s < 1; s += .1) this.getGlyph(t, String.fromCharCode(i), r << 15 & 16744448, 0, s);
          });
        }
      }, lRe.maximumPageCount = 16, lRe = Ae([F(3, Ul), F(4, _n)], lRe);
    }
  });
function AZo(t) {
  const e = () => t.destroy();
  return {
    object: t,
    dispose: e,
    [Symbol.dispose]: e
  };
}
var _oe,
  Zli = L({
    "gpuDisposable.js"() {
      "use strict";

      E(), Eo(), (t => {
        async function e(r) {
          try {
            if (!navigator.gpu) throw new Error("This browser does not support WebGPU");
            const s = await navigator.gpu.requestAdapter();
            if (!s) throw new Error("This browser supports WebGPU but it appears to be disabled");
            return AZo(await s.requestDevice());
          } catch (s) {
            throw r && r(s.message), s;
          }
        }
        t.requestDevice = e;
        function n(r, s, o) {
          const a = r.createBuffer(s);
          return o && r.queue.writeBuffer(a, 0, z_t(o) ? o() : o), AZo(a);
        }
        t.createBuffer = n;
        function i(r, s) {
          return AZo(r.createTexture(s));
        }
        t.createTexture = i;
      })(_oe || (_oe = {}));
    }
  }),
  Xoh,
  km1 = L({
    "bufferDirtyTracker.js"() {
      "use strict";

      E(), Xoh = class {
        get dataOffset() {
          return this._startIndex;
        }
        get dirtySize() {
          if (!(this._startIndex === void 0 || this._endIndex === void 0)) return this._endIndex - this._startIndex + 1;
        }
        get isDirty() {
          return this._startIndex !== void 0;
        }
        flag(t, e = 1) {
          return this._flag(t), e > 1 && this._flag(t + e - 1), t;
        }
        _flag(t) {
          (this._startIndex === void 0 || t < this._startIndex) && (this._startIndex = t), (this._endIndex === void 0 || t > this._endIndex) && (this._endIndex = t);
        }
        clear() {
          this._startIndex = void 0, this._endIndex = void 0;
        }
      };
    }
  });
function wm1(t, e) {
  return new Qoh(t, e);
}
var Qoh,
  Zoh,
  Cm1 = L({
    "objectCollectionBuffer.js"() {
      "use strict";

      E(), qt(), Ve(), v8(), km1(), Qoh = class extends at {
        constructor(t, e) {
          super(), this.propertySpecs = t, this.capacity = e, this._dirtyTracker = new Xoh(), this._propertySpecsMap = new Map(), this._entries = new WN(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onDidChangeBuffer = this._register(new Ze()), this.onDidChangeBuffer = this._onDidChangeBuffer.event, this.view = new Float32Array(e * t.length), this.buffer = this.view.buffer, this._entrySize = t.length;
          for (let n = 0; n < t.length; n++) {
            const i = {
              offset: n,
              ...t[n]
            };
            this._propertySpecsMap.set(i.name, i);
          }
          this._register(On(() => Bc(this._entries)));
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
        createEntry(t) {
          this._entries.size === this.capacity && (this._expandBuffer(), this._onDidChangeBuffer.fire());
          const e = new Zoh(this.view, this._propertySpecsMap, this._dirtyTracker, this._entries.size, t),
            n = this._entries.push(e),
            i = [];
          return i.push(sn.forward(e.onDidChange, this._onDidChange)), i.push(e.onWillDispose(() => {
            const r = e.i;
            n(), this.view.set(this.view.subarray(r * this._entrySize + 2, this._entries.size * this._entrySize + 2), r * this._entrySize);
            for (const s of this._entries) s.i > r && s.i--;
            this._dirtyTracker.flag(r, (this._entries.size - r) * this._entrySize), Bc(i);
          })), e;
        }
        _expandBuffer() {
          this.capacity *= 2;
          const t = new Float32Array(this.capacity * this._entrySize);
          t.set(this.view), this.view = t, this.buffer = this.view.buffer;
        }
      }, Zoh = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._view = t, this._propertySpecsMap = e, this._dirtyTracker = n, this.i = i, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event;
          for (const s of this._propertySpecsMap.values()) this._view[this.i * this._propertySpecsMap.size + s.offset] = r[s.name];
          this._dirtyTracker.flag(this.i * this._propertySpecsMap.size, this._propertySpecsMap.size);
        }
        dispose() {
          this._onWillDispose.fire(), super.dispose();
        }
        set(t, e) {
          const n = this.i * this._propertySpecsMap.size + this._propertySpecsMap.get(t).offset;
          this._view[this._dirtyTracker.flag(n)] = e, this._onDidChange.fire();
        }
        get(t) {
          return this._view[this.i * this._propertySpecsMap.size + this._propertySpecsMap.get(t).offset];
        }
        setRaw(t) {
          if (t.length !== this._propertySpecsMap.size) throw new Error(`Data length ${t.length} does not match the number of properties in the collection (${this._propertySpecsMap.size})`);
          this._view.set(t, this.i * this._propertySpecsMap.size), this._dirtyTracker.flag(this.i * this._propertySpecsMap.size, this._propertySpecsMap.size);
        }
      };
    }
  }),
  Joh,
  Tm1 = L({
    "rectangleRenderer.wgsl.js"() {
      "use strict";

      E(), Joh = `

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
  eah,
  Em1 = L({
    "rectangleRenderer.js"() {
      "use strict";

      E(), qn(), qt(), Ve(), i8t(), Zli(), P1t(), Cm1(), Tm1(), eah = class extends T1t {
        constructor(t, e, n, i, r, s) {
          super(), this._context = t, this._contentLeft = e, this._devicePixelRatio = n, this._canvas = i, this._ctx = r, this._shapeBindBuffer = this._register(new ei()), this._initialized = !1, this._shapeCollection = this._register(wm1([{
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
        async _initWebgpu(t) {
          if (this._device = await t, this._store.isDisposed) return;
          const e = navigator.gpu.getPreferredCanvasFormat();
          this._ctx.configure({
            device: this._device,
            format: e,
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
            (c => {
              c[c.FloatsPerEntry = 6] = "FloatsPerEntry", c[c.BytesPerEntry = 24] = "BytesPerEntry", c[c.Offset_CanvasWidth____ = 0] = "Offset_CanvasWidth____", c[c.Offset_CanvasHeight___ = 1] = "Offset_CanvasHeight___", c[c.Offset_ViewportOffsetX = 2] = "Offset_ViewportOffsetX", c[c.Offset_ViewportOffsetY = 3] = "Offset_ViewportOffsetY", c[c.Offset_ViewportWidth__ = 4] = "Offset_ViewportWidth__", c[c.Offset_ViewportHeight_ = 5] = "Offset_ViewportHeight_";
            })(o || (o = {}));
            const a = new Float32Array(6),
              l = (c = this._canvas.width, u = this._canvas.height) => (a[0] = c, a[1] = u, a[2] = Math.ceil(this._context.configuration.options.get(151).contentLeft * al().devicePixelRatio), a[3] = 0, a[4] = a[0] - a[2], a[5] = a[1] - a[3], a);
            n = this._register(_oe.createBuffer(this._device, {
              label: "Monaco rectangle renderer uniform buffer",
              size: 24,
              usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            }, () => l())).object, this._register($oh(this._canvas, al(), (c, u) => {
              this._device.queue.writeBuffer(n, 0, l(c, u));
            }));
          }
          const i = 2;
          this._scrollOffsetBindBuffer = this._register(_oe.createBuffer(this._device, {
            label: "Monaco rectangle renderer scroll offset buffer",
            size: i * Float32Array.BYTES_PER_ELEMENT,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          })).object, this._scrollOffsetValueBuffer = new Float32Array(i);
          const r = () => _oe.createBuffer(this._device, {
            label: "Monaco rectangle renderer shape buffer",
            size: this._shapeCollection.buffer.byteLength,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
          });
          this._shapeBindBuffer.value = r(), this._register(sn.runAndSubscribe(this._shapeCollection.onDidChangeBuffer, () => {
            this._shapeBindBuffer.value = r(), this._pipeline && this._updateBindGroup(this._pipeline, n);
          })), this._vertexBuffer = this._register(_oe.createBuffer(this._device, {
            label: "Monaco rectangle renderer vertex buffer",
            size: R1t.byteLength,
            usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
          }, R1t)).object;
          const s = this._device.createShaderModule({
            label: "Monaco rectangle renderer shader module",
            code: Joh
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
          }), this._updateBindGroup(this._pipeline, n), this._initialized = !0;
        }
        _updateBindGroup(t, e) {
          this._bindGroup = this._device.createBindGroup({
            label: "Monaco rectangle renderer bind group",
            layout: t.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: {
                buffer: this._shapeBindBuffer.value.object
              }
            }, {
              binding: 1,
              resource: {
                buffer: e
              }
            }, {
              binding: 2,
              resource: {
                buffer: this._scrollOffsetBindBuffer
              }
            }]
          });
        }
        register(t, e, n, i, r, s, o, a) {
          return this._shapeCollection.createEntry({
            x: t,
            y: e,
            width: n,
            height: i,
            red: r,
            green: s,
            blue: o,
            alpha: a
          });
        }
        onScrollChanged(t) {
          if (this._device) {
            const e = al().devicePixelRatio;
            this._scrollOffsetValueBuffer[0] = this._context.viewLayout.getCurrentScrollLeft() * e, this._scrollOffsetValueBuffer[1] = this._context.viewLayout.getCurrentScrollTop() * e, this._device.queue.writeBuffer(this._scrollOffsetBindBuffer, 0, this._scrollOffsetValueBuffer);
          }
          return !0;
        }
        _update() {
          if (!this._device) return;
          const t = this._shapeCollection;
          t.dirtyTracker.isDirty && (this._device.queue.writeBuffer(this._shapeBindBuffer.value.object, 0, t.buffer, t.dirtyTracker.dataOffset, t.dirtyTracker.dirtySize * t.view.BYTES_PER_ELEMENT), t.dirtyTracker.clear());
        }
        draw(t) {
          if (!this._initialized) return;
          this._update();
          const e = this._device.createCommandEncoder({
            label: "Monaco rectangle renderer command encoder"
          });
          this._renderPassColorAttachment.view = this._ctx.getCurrentTexture().createView();
          const n = e.beginRenderPass(this._renderPassDescriptor);
          n.setPipeline(this._pipeline), n.setVertexBuffer(0, this._vertexBuffer), n.setBindGroup(0, this._bindGroup);
          const i = Math.ceil(this._contentLeft.get() * this._devicePixelRatio.get());
          n.setScissorRect(i, 0, this._canvas.width - i, this._canvas.height), n.draw(R1t.length / 2, this._shapeCollection.entryCount), n.end();
          const r = e.finish();
          this._device.queue.submit([r]);
        }
      };
    }
  }),
  Im1 = L({
    "decorationCssRuleExtractor.css"() {}
  }),
  tah,
  xm1 = L({
    "decorationCssRuleExtractor.js"() {
      "use strict";

      E(), qn(), Ve(), Im1(), tah = class extends at {
        constructor() {
          super(), this._ruleCache = new Map(), this._container = wi("div.monaco-decoration-css-rule-extractor"), this._dummyElement = wi("span"), this._container.appendChild(this._dummyElement), this._register(On(() => this._container.remove()));
        }
        getStyleRules(t, e) {
          const n = this._ruleCache.get(e);
          if (n) return n;
          this._dummyElement.className = e, t.appendChild(this._container);
          const i = this._getStyleRules(e);
          return this._ruleCache.set(e, i), t.removeChild(this._container), i;
        }
        _getStyleRules(t) {
          const e = [],
            i = [...bE().styleSheets];
          for (let r = 0; r < i.length; r++) {
            const s = i[r];
            for (const o of s.cssRules) if (o instanceof CSSImportRule) o.styleSheet && i.push(o.styleSheet);else if (o instanceof CSSStyleRule) {
              const a = `.${t}`,
                l = o.selectorText.indexOf(a);
              if (l !== -1) {
                const c = l + a.length;
                (o.selectorText.length === c || o.selectorText.substring(c, c + 1).match(/[ :]/)) && e.push(o);
              }
            }
          }
          return e;
        }
      };
    }
  }),
  nah,
  Am1 = L({
    "decorationStyleCache.js"() {
      "use strict";

      E(), hu(), nah = class {
        constructor() {
          this._nextId = 1, this._cacheById = new Map(), this._cacheByStyle = new dei();
        }
        getOrCreateEntry(t, e, n) {
          if (t === void 0 && e === void 0 && n === void 0) return 0;
          const i = this._cacheByStyle.get(t ?? 0, e ? 1 : 0, n === void 0 ? "" : n.toFixed(2));
          if (i) return i.id;
          const r = this._nextId++,
            s = {
              id: r,
              color: t,
              bold: e,
              opacity: n
            };
          return this._cacheById.set(r, s), this._cacheByStyle.set(s, t ?? 0, e ? 1 : 0, n === void 0 ? "" : n.toFixed(2)), r;
        }
        getStyleSet(t) {
          if (t !== 0) return this._cacheById.get(t);
        }
      };
    }
  });
function iah(t, e) {
  return !!rah.includes(t);
}
var kD,
  rah,
  gRr = L({
    "viewGpuContext.js"() {
      "use strict";

      E(), Lt(), qn(), uF(), bi(), Ve(), Qc(), kt(), xZo(), ur(), Gs(), Zli(), P1t(), Em1(), xm1(), qt(), Am1(), kD = class extends at {
        constructor(t, e, n, i) {
          super(), this._instantiationService = e, this._notificationService = n, this.configurationService = i, this.maxGpuCols = 2e3, this.canvas = I0(document.createElement("canvas")), this.canvas.setClassName("editorCanvas"), this._register(sn.runAndSubscribe(i.onDidChangeConfiguration, a => {
            if (!a || a.affectsConfiguration("editor.scrollbar.verticalScrollbarSize")) {
              const l = i.getValue("editor").scrollbar?.verticalScrollbarSize ?? 14;
              this.canvas.domNode.style.boxSizing = "border-box", this.canvas.domNode.style.paddingRight = `${l}px`;
            }
          })), this.ctx = tbn(this.canvas.domNode.getContext("webgpu")), kD.device || (kD.device = _oe.requestDevice(a => {
            const l = [{
              label: D(199, null),
              run: () => this.configurationService.updateValue("editor.experimentalGpuAcceleration", "off")
            }];
            this._notificationService.prompt(ii.Warning, a, l);
          }).then(a => (kD.deviceSync = a.object, kD._atlas || (kD._atlas = this._instantiationService.createInstance(lRe, a.object.limits.maxTextureDimension2D, void 0, kD.decorationStyleCache)), a.object)));
          const r = Sc(this, al().devicePixelRatio);
          this._register(si(al(), "resize", () => {
            r.set(al().devicePixelRatio, void 0);
          })), this.devicePixelRatio = r, this._register(lF(this.devicePixelRatio, () => kD.atlas?.clear()));
          const s = Sc(this, {
            width: this.canvas.domNode.width,
            height: this.canvas.domNode.height
          });
          this._register($oh(this.canvas.domNode, al(), (a, l) => {
            this.canvas.domNode.width = a, this.canvas.domNode.height = l, s.set({
              width: a,
              height: l
            }, void 0);
          })), this.canvasDevicePixelDimensions = s;
          const o = Sc(this, 0);
          this._register(this.configurationService.onDidChangeConfiguration(a => {
            o.set(t.configuration.options.get(151).contentLeft, void 0);
          })), this.contentLeft = o, this.rectangleRenderer = this._instantiationService.createInstance(eah, t, this.contentLeft, this.devicePixelRatio, this.canvas.domNode, this.ctx, kD.device);
        }
        static get decorationCssRuleExtractor() {
          return kD._decorationCssRuleExtractor;
        }
        static get decorationStyleCache() {
          return kD._decorationStyleCache;
        }
        static get atlas() {
          if (!kD._atlas) throw new Ph("Cannot call ViewGpuContext.textureAtlas before device is resolved");
          return kD._atlas;
        }
        get atlas() {
          return kD.atlas;
        }
        canRender(t, e, n) {
          const i = e.getViewLineRenderingData(n);
          if (i.containsRTL || i.maxColumn > this.maxGpuCols) return !1;
          if (i.inlineDecorations.length > 0) {
            let r = !0;
            for (const s of i.inlineDecorations) {
              if (s.type !== 0) {
                r = !1;
                break;
              }
              const o = kD._decorationCssRuleExtractor.getStyleRules(this.canvas.domNode, s.inlineClassName);
              if (r &&= o.every(a => {
                if (a.selectorText.includes(":")) return !1;
                for (const l of a.style) if (!iah(l, a.style)) return !1;
                return !0;
              }), !r) break;
            }
            return r;
          }
          return !0;
        }
        canRenderDetailed(t, e, n) {
          const i = e.getViewLineRenderingData(n),
            r = [];
          if (i.containsRTL && r.push("containsRTL"), i.maxColumn > this.maxGpuCols && r.push("maxColumn > maxGpuCols"), i.inlineDecorations.length > 0) {
            let s = !0;
            const o = [],
              a = [],
              l = [];
            for (const c of i.inlineDecorations) {
              if (c.type !== 0) {
                o.push(c.type), s = !1;
                continue;
              }
              const u = kD._decorationCssRuleExtractor.getStyleRules(this.canvas.domNode, c.inlineClassName);
              s &&= u.every(d => {
                if (d.selectorText.includes(":")) return a.push(d.selectorText), !1;
                for (const h of d.style) if (!iah(h, d.style)) return l.push(`${h}: ${d.style[h]}`), !1;
                return !0;
              });
            }
            o.length > 0 && r.push(`inlineDecorations with unsupported types (${o.map(c => `\`${c}\``).join(", ")})`), l.length > 0 && r.push(`inlineDecorations with unsupported CSS rules (${l.map(c => `\`${c}\``).join(", ")})`), a.length > 0 && r.push(`inlineDecorations with unsupported CSS selectors (${a.map(c => `\`${c}\``).join(", ")})`);
          }
          return r;
        }
      }, kD._decorationCssRuleExtractor = new tah(), kD._decorationStyleCache = new nah(), kD = Ae([F(1, _n), F(2, $r), F(3, fi)], kD), rah = ["color", "font-weight", "opacity"];
    }
  });
function vRr(t, e) {
  return t.isBasicASCII && e.useMonospaceOptimizations ? new sah(t) : new oah(t);
}