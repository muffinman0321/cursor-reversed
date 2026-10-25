function Fcb() {
  return new l1p();
}
function Bcb(e, t) {
  for (let n = e.classList.length; n--;) {
    const i = e.classList[n];
    if (t.test(i)) return !0;
  }
  return !1;
}
function BGo(e, t, n = 1 / 0, i = 0) {
  return !e || e.nodeType !== e.ELEMENT_NODE || i > n ? -1 : t(e) ? i : BGo(e.parentNode, t, n, i + 1);
}
function n1p(e, t) {
  return n => {
    const i = n;
    if (i === null) return !1;
    try {
      if (e) {
        if (typeof e == "string") {
          if (i.matches(`.${e}`)) return !0;
        } else if (Bcb(i, e)) return !0;
      }
      return !!(t && i.matches(t));
    } catch {
      return !1;
    }
  };
}
function UGo(e, t, n, i, r = window) {
  const s = r.Object.getOwnPropertyDescriptor(e, t);
  return r.Object.defineProperty(e, t, i ? n : {
    set(o) {
      r1p(() => {
        n.set.call(this, o);
      }, 0), s && s.set && s.set.call(this, o);
    }
  }), () => UGo(e, t, s || {}, !0);
}
function $Go(e, t, n) {
  try {
    if (!(t in e)) return () => {};
    const i = e[t],
      r = n(i);
    return typeof r == "function" && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
      __rrweb_original__: {
        enumerable: !1,
        value: i
      }
    })), e[t] = r, () => {
      e[t] = i;
    };
  } catch {
    return () => {};
  }
}
function Ucb(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function pmr(e, t, n, i, r) {
  if (!e) return !1;
  const s = Ucb(e);
  if (!s) return !1;
  const o = n1p(t, n);
  if (!r) {
    const l = i && s.matches(i);
    return o(s) && !l;
  }
  const a = BGo(s, o);
  let c = -1;
  return a < 0 ? !1 : (i && (c = BGo(s, n1p(null, i))), a > -1 && c < 0 ? !0 : a < c);
}
function i1p(e) {
  const t = GGo[e];
  if (t) return t;
  const n = window.document;
  let i = window[e];
  if (n && typeof n.createElement == "function") try {
    const r = n.createElement("iframe");
    r.hidden = !0, n.head.appendChild(r);
    const s = r.contentWindow;
    s && s[e] && (i = s[e]), n.head.removeChild(r);
  } catch {}
  return GGo[e] = i.bind(window);
}
function pIt(...e) {
  return i1p("requestAnimationFrame")(...e);
}
function r1p(...e) {
  return i1p("setTimeout")(...e);
}
function $cb(e) {
  gmr = e;
}
function Hcb(e, t) {
  let n = jGo.get(e);
  return n || (n = new Map(), jGo.set(e, n)), n.has(t) || n.set(t, []), n.get(t);
}
function mmr(e, t, n) {
  if (e instanceof Array) return e.map(i => mmr(i, t, n));
  if (e === null) return e;
  if (e instanceof Float32Array || e instanceof Float64Array || e instanceof Int32Array || e instanceof Uint32Array || e instanceof Uint8Array || e instanceof Uint16Array || e instanceof Int16Array || e instanceof Int8Array || e instanceof Uint8ClampedArray) return {
    rr_type: e.constructor.name,
    args: [Object.values(e)]
  };
  if (e instanceof ArrayBuffer) {
    const i = e.constructor.name,
      r = d1p(e);
    return {
      rr_type: i,
      base64: r
    };
  } else {
    if (e instanceof DataView) return {
      rr_type: e.constructor.name,
      args: [mmr(e.buffer, t, n), e.byteOffset, e.byteLength]
    };
    if (e instanceof HTMLImageElement) {
      const i = e.constructor.name,
        {
          src: r
        } = e;
      return {
        rr_type: i,
        src: r
      };
    } else if (e instanceof HTMLCanvasElement) {
      const i = "HTMLImageElement",
        r = e.toDataURL();
      return {
        rr_type: i,
        src: r
      };
    } else {
      if (e instanceof ImageData) return {
        rr_type: e.constructor.name,
        args: [mmr(e.data, t, n), e.width, e.height]
      };
      if (zGo(e, t) || typeof e == "object") {
        const i = e.constructor.name,
          r = VGo(e, t, n);
        return {
          rr_type: i,
          index: r
        };
      }
    }
  }
  return e;
}
function Wcb(e, t, n, i, r) {
  const s = [],
    o = Object.getOwnPropertyNames(t.CanvasRenderingContext2D.prototype);
  for (const a of o) try {
    if (typeof t.CanvasRenderingContext2D.prototype[a] != "function") continue;
    const c = $Go(t.CanvasRenderingContext2D.prototype, a, function (l) {
      return function (...u) {
        return pmr(this.canvas, n, i, r, !0) || r1p(() => {
          const h = qGo(u, t, this);
          e(this.canvas, {
            type: gIt["2D"],
            property: a,
            args: h
          });
        }, 0), l.apply(this, u);
      };
    });
    s.push(c);
  } catch {
    const c = UGo(t.CanvasRenderingContext2D.prototype, a, {
      set(l) {
        e(this.canvas, {
          type: gIt["2D"],
          property: a,
          args: [l],
          setter: !0
        });
      }
    });
    s.push(c);
  }
  return () => {
    s.forEach(a => a());
  };
}
function Gcb(e) {
  return e === "experimental-webgl" ? "webgl" : e;
}
function s1p(e, t, n, i, r) {
  const s = [];
  try {
    const o = $Go(e.HTMLCanvasElement.prototype, "getContext", function (a) {
      return function (c, ...l) {
        if (!pmr(this, t, n, i, !0)) {
          const u = Gcb(c);
          if ("__context" in this || (this.__context = u), r && ["webgl", "webgl2"].includes(u)) if (l[0] && typeof l[0] == "object") {
            const h = l[0];
            h.preserveDrawingBuffer || (h.preserveDrawingBuffer = !0);
          } else l.splice(0, 1, {
            preserveDrawingBuffer: !0
          });
        }
        return a.apply(this, [c, ...l]);
      };
    });
    s.push(o);
  } catch {
    console.error("failed to patch HTMLCanvasElement.prototype.getContext");
  }
  return () => {
    s.forEach(o => o());
  };
}
function o1p(e, t, n, i, r, s, o, a) {
  const c = [],
    l = Object.getOwnPropertyNames(e);
  for (const u of l) if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(u)) try {
    if (typeof e[u] != "function") continue;
    const h = $Go(e, u, function (p) {
      return function (...g) {
        const f = p.apply(this, g);
        if (VGo(f, a, this), "tagName" in this.canvas && !pmr(this.canvas, i, r, s, !0)) {
          const v = qGo(g, a, this),
            b = {
              type: t,
              property: u,
              args: v
            };
          n(this.canvas, b);
        }
        return f;
      };
    });
    c.push(h);
  } catch {
    const h = UGo(e, u, {
      set(p) {
        n(this.canvas, {
          type: t,
          property: u,
          args: [p],
          setter: !0
        });
      }
    });
    c.push(h);
  }
  return c;
}
function jcb(e, t, n, i, r, s) {
  const o = [];
  return o.push(...o1p(t.WebGLRenderingContext.prototype, gIt.WebGL, e, n, i, r, s, t)), typeof t.WebGL2RenderingContext < "u" && o.push(...o1p(t.WebGL2RenderingContext.prototype, gIt.WebGL2, e, n, i, r, s, t)), () => {
    o.forEach(a => a());
  };
}
function Vcb() {
  const e = new Blob([h1p]);
  return URL.createObjectURL(e);
}
var a1p,
  c1p,
  HGo,
  l1p,
  mIt,
  WGo,
  GGo,
  gIt,
  gmr,
  fmr,
  fIt,
  u1p,
  jxe,
  d1p,
  jGo,
  VGo,
  qGo,
  zGo,
  h1p,
  p1p,
  m1p,
  KGo,
  g1p,
  T$n,
  f1p,
  v1p,
  qcb = W({
    "index.js"() {
      for (I(), Xu(), a1p = Object.defineProperty, c1p = (e, t, n) => (t in e) ? a1p(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, HGo = (e, t, n) => c1p(e, typeof t != "symbol" ? t + "" : t, n), l1p = class {
        constructor() {
          HGo(this, "idNodeMap", new Map()), HGo(this, "nodeMetaMap", new WeakMap());
        }
        getId(e) {
          return e ? this.getMeta(e)?.id ?? -1 : -1;
        }
        getNode(e) {
          return this.idNodeMap.get(e) || null;
        }
        getIds() {
          return Array.from(this.idNodeMap.keys());
        }
        getMeta(e) {
          return this.nodeMetaMap.get(e) || null;
        }
        removeNodeFromMap(e) {
          const t = this.getId(e);
          this.idNodeMap.delete(t), e.childNodes && e.childNodes.forEach(n => this.removeNodeFromMap(n));
        }
        has(e) {
          return this.idNodeMap.has(e);
        }
        hasNode(e) {
          return this.nodeMetaMap.has(e);
        }
        add(e, t) {
          const n = t.id;
          this.idNodeMap.set(n, e), this.nodeMetaMap.set(e, t);
        }
        replace(e, t) {
          const n = this.getNode(e);
          if (n) {
            const i = this.nodeMetaMap.get(n);
            i && this.nodeMetaMap.set(t, i);
          }
          this.idNodeMap.set(e, t);
        }
        reset() {
          this.idNodeMap = new Map(), this.nodeMetaMap = new WeakMap();
        }
      }, mIt = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`, WGo = {
        map: {},
        getId() {
          return console.error(mIt), -1;
        },
        getNode() {
          return console.error(mIt), null;
        },
        removeNodeFromMap() {
          console.error(mIt);
        },
        has() {
          return console.error(mIt), !1;
        },
        reset() {
          console.error(mIt);
        }
      }, typeof window < "u" && window.Proxy && window.Reflect && (WGo = new Proxy(WGo, {
        get(e, t, n) {
          return t === "map" && console.error(mIt), Reflect.get(e, t, n);
        }
      })), Date.now().toString(), GGo = {}, gIt = (e => (e[e["2D"] = 0] = "2D", e[e.WebGL = 1] = "WebGL", e[e.WebGL2 = 2] = "WebGL2", e))(gIt || {}), fmr = e => gmr ? (...n) => {
        try {
          return e(...n);
        } catch (i) {
          if (gmr && gmr(i) === !0) return () => {};
          throw i;
        }
      } : e, fIt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", u1p = typeof Uint8Array > "u" ? [] : new Uint8Array(256), jxe = 0; jxe < fIt.length; jxe++) u1p[fIt.charCodeAt(jxe)] = jxe;
      d1p = function (e) {
        var t = new Uint8Array(e),
          n,
          i = t.length,
          r = "";
        for (n = 0; n < i; n += 3) r += fIt[t[n] >> 2], r += fIt[(t[n] & 3) << 4 | t[n + 1] >> 4], r += fIt[(t[n + 1] & 15) << 2 | t[n + 2] >> 6], r += fIt[t[n + 2] & 63];
        return i % 3 === 2 ? r = r.substring(0, r.length - 1) + "=" : i % 3 === 1 && (r = r.substring(0, r.length - 2) + "=="), r;
      }, jGo = new Map(), VGo = (e, t, n) => {
        if (!e || !(zGo(e, t) || typeof e == "object")) return;
        const i = e.constructor.name,
          r = Hcb(n, i);
        let s = r.indexOf(e);
        return s === -1 && (s = r.length, r.push(e)), s;
      }, qGo = (e, t, n) => e.map(i => mmr(i, t, n)), zGo = (e, t) => !!["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter(r => typeof t[r] == "function").find(r => e instanceof t[r]), h1p = 'for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",t="undefined"==typeof Uint8Array?[]:new Uint8Array(256),a=0;a<64;a++)t[e.charCodeAt(a)]=a;var n=function(t){var a,n=new Uint8Array(t),r=n.length,s="";for(a=0;a<r;a+=3)s+=e[n[a]>>2],s+=e[(3&n[a])<<4|n[a+1]>>4],s+=e[(15&n[a+1])<<2|n[a+2]>>6],s+=e[63&n[a+2]];return r%3==2?s=s.substring(0,s.length-1)+"=":r%3==1&&(s=s.substring(0,s.length-2)+"=="),s};const r=new Map,s=new Map;const i=self;i.onmessage=async function(e){if(!("OffscreenCanvas"in globalThis))return i.postMessage({id:e.data.id});{const{id:t,bitmap:a,width:o,height:f,maxCanvasSize:c,dataURLOptions:g}=e.data,u=async function(e,t,a){const r=e+"-"+t;if("OffscreenCanvas"in globalThis){if(s.has(r))return s.get(r);const i=new OffscreenCanvas(e,t);i.getContext("2d");const o=await i.convertToBlob(a),f=await o.arrayBuffer(),c=n(f);return s.set(r,c),c}return""}(o,f,g),[h,d]=function(e,t,a){if(!a)return[e,t];const[n,r]=a;if(e<=n&&t<=r)return[e,t];let s=e,i=t;return s>n&&(i=Math.floor(n*t/e),s=n),i>r&&(s=Math.floor(r*e/t),i=r),[s,i]}(o,f,c),l=new OffscreenCanvas(h,d),w=l.getContext("bitmaprenderer"),p=h===o&&d===f?a:await createImageBitmap(a,{resizeWidth:h,resizeHeight:d,resizeQuality:"low"});w?.transferFromImageBitmap(p),a.close();const y=await l.convertToBlob(g),v=y.type,b=await y.arrayBuffer(),m=n(b);if(p.close(),!r.has(t)&&await u===m)return r.set(t,m),i.postMessage({id:t});if(r.get(t)===m)return i.postMessage({id:t});i.postMessage({id:t,type:v,base64:m,width:o,height:f}),r.set(t,m)}};', p1p = class {
        constructor(e) {
          this.pendingCanvasMutations = new Map(), this.rafStamps = {
            latestId: 0,
            invokeId: null
          }, this.shadowDoms = new Set(), this.windowsSet = new WeakSet(), this.windows = [], this.restoreHandlers = [], this.frozen = !1, this.locked = !1, this.snapshotInProgressMap = new Map(), this.worker = null, this.lastSnapshotTime = 0, this.processMutation = (o, a) => {
            (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(o) || this.pendingCanvasMutations.set(o, []), this.pendingCanvasMutations.get(o).push(a);
          };
          const {
            enableManualSnapshot: t,
            sampling: n = "all",
            win: i,
            recordCanvas: r,
            errorHandler: s
          } = e;
          e.sampling = n, this.mutationCb = e.mutationCb, this.mirror = e.mirror, this.options = e, s && $cb(s), (r && typeof n == "number" || t) && (this.worker = this.initFPSWorker()), this.addWindow(i), !t && fmr(() => {
            r && n === "all" && (this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher()), r && typeof n == "number" && this.initCanvasFPSObserver();
          })();
        }
        reset() {
          this.pendingCanvasMutations.clear(), this.restoreHandlers.forEach(e => {
            try {
              e();
            } catch {}
          }), this.restoreHandlers = [], this.windowsSet = new WeakSet(), this.windows = [], this.shadowDoms = new Set(), this.worker?.terminate(), this.worker = null, this.snapshotInProgressMap = new Map();
        }
        freeze() {
          this.frozen = !0;
        }
        unfreeze() {
          this.frozen = !1;
        }
        lock() {
          this.locked = !0;
        }
        unlock() {
          this.locked = !1;
        }
        addWindow(e) {
          const {
            sampling: t = "all",
            blockClass: n,
            blockSelector: i,
            unblockSelector: r,
            recordCanvas: s,
            enableManualSnapshot: o
          } = this.options;
          if (!this.windowsSet.has(e)) {
            if (o) {
              this.windowsSet.add(e), this.windows.push(new WeakRef(e));
              return;
            }
            fmr(() => {
              if (s && t === "all" && this.initCanvasMutationObserver(e, n, i, r), s && typeof t == "number") {
                const a = s1p(e, n, i, r, !0);
                this.restoreHandlers.push(() => {
                  a();
                });
              }
            })(), this.windowsSet.add(e), this.windows.push(new WeakRef(e));
          }
        }
        addShadowRoot(e) {
          this.shadowDoms.add(new WeakRef(e));
        }
        resetShadowRoots() {
          this.shadowDoms = new Set();
        }
        snapshot(e, t) {
          if (t?.skipRequestAnimationFrame) {
            this.takeSnapshot(performance.now(), !0, e);
            return;
          }
          pIt(n => this.takeSnapshot(n, !0, e));
        }
        initFPSWorker() {
          const e = new Worker(Vcb());
          return e.onmessage = t => {
            const n = t.data,
              {
                id: i
              } = n;
            if (this.snapshotInProgressMap.set(i, !1), !("base64" in n)) return;
            const {
              base64: r,
              type: s,
              width: o,
              height: a
            } = n;
            this.mutationCb({
              id: i,
              type: gIt["2D"],
              commands: [{
                property: "clearRect",
                args: [0, 0, o, a]
              }, {
                property: "drawImage",
                args: [{
                  rr_type: "ImageBitmap",
                  args: [{
                    rr_type: "Blob",
                    data: [{
                      rr_type: "ArrayBuffer",
                      base64: r
                    }],
                    type: s
                  }]
                }, 0, 0, o, a]
              }]
            });
          }, e;
        }
        initCanvasFPSObserver() {
          let e;
          if (!this.windows.length && !this.shadowDoms.size) return;
          const t = n => {
            this.takeSnapshot(n, !1), e = pIt(t);
          };
          e = pIt(t), this.restoreHandlers.push(() => {
            e && cancelAnimationFrame(e);
          });
        }
        initCanvasMutationObserver(e, t, n, i) {
          const r = s1p(e, t, n, i, !1),
            s = Wcb(this.processMutation.bind(this), e, t, n, i),
            o = jcb(this.processMutation.bind(this), e, t, n, i, this.mirror);
          this.restoreHandlers.push(() => {
            r(), s(), o();
          });
        }
        getCanvasElements(e, t, n) {
          const i = [],
            r = s => {
              s.querySelectorAll("canvas").forEach(o => {
                pmr(o, e, t, n, !0) || i.push(o);
              });
            };
          for (const s of this.windows) {
            const o = s.deref();
            let a;
            try {
              a = o && o.document;
            } catch {}
            a && r(a);
          }
          for (const s of this.shadowDoms) {
            const o = s.deref();
            o && r(o);
          }
          return i;
        }
        takeSnapshot(e, t, n) {
          const {
              sampling: i,
              blockClass: r,
              blockSelector: s,
              unblockSelector: o,
              dataURLOptions: a,
              maxCanvasSize: c
            } = this.options,
            u = 1e3 / (i === "all" ? 2 : i || 2);
          return this.lastSnapshotTime && e - this.lastSnapshotTime < u ? !1 : (this.lastSnapshotTime = e, (n ? [n] : this.getCanvasElements(r, s, o)).forEach(g => {
            const f = this.mirror.getId(g);
            if (!(!this.mirror.hasNode(g) || !g.width || !g.height || this.snapshotInProgressMap.get(f))) {
              if (this.snapshotInProgressMap.set(f, !0), !t && ["webgl", "webgl2"].includes(g.__context)) {
                const v = g.getContext(g.__context);
                v?.getContextAttributes()?.preserveDrawingBuffer === !1 && v.clear(v.COLOR_BUFFER_BIT);
              }
              createImageBitmap(g).then(v => {
                this.worker?.postMessage({
                  id: f,
                  bitmap: v,
                  width: g.width,
                  height: g.height,
                  dataURLOptions: a,
                  maxCanvasSize: c
                }, [v]);
              }).catch(v => {
                fmr(() => {
                  throw this.snapshotInProgressMap.delete(f), v;
                })();
              });
            }
          }), !0);
        }
        startPendingCanvasMutationFlusher() {
          pIt(() => this.flushPendingCanvasMutations());
        }
        startRAFTimestamping() {
          const e = t => {
            this.rafStamps.latestId = t, pIt(e);
          };
          pIt(e);
        }
        flushPendingCanvasMutations() {
          this.pendingCanvasMutations.forEach((e, t) => {
            const n = this.mirror.getId(t);
            this.flushPendingCanvasMutationFor(t, n);
          }), pIt(() => this.flushPendingCanvasMutations());
        }
        flushPendingCanvasMutationFor(e, t) {
          if (this.frozen || this.locked) return;
          const n = this.pendingCanvasMutations.get(e);
          if (!n || t === -1) return;
          const i = n.map(s => {
              const {
                type: o,
                ...a
              } = s;
              return a;
            }),
            {
              type: r
            } = n[0];
          this.mutationCb({
            id: t,
            type: r,
            commands: i
          }), this.pendingCanvasMutations.delete(e);
        }
      };
      try {
        if (Array.from([1], e => e * 2)[0] !== 2) {
          const e = document.createElement("iframe");
          document.body.appendChild(e), Array.from = e.contentWindow?.Array.from || Array.from, document.body.removeChild(e);
        }
      } catch (e) {
        console.debug("Unable to override Array.from", e);
      }
      Fcb(), (function (e) {
        e[e.NotStarted = 0] = "NotStarted", e[e.Running = 1] = "Running", e[e.Stopped = 2] = "Stopped";
      })(m1p || (m1p = {})), KGo = {
        low: {
          sampling: {
            canvas: 1
          },
          dataURLOptions: {
            type: "image/webp",
            quality: .25
          }
        },
        medium: {
          sampling: {
            canvas: 2
          },
          dataURLOptions: {
            type: "image/webp",
            quality: .4
          }
        },
        high: {
          sampling: {
            canvas: 4
          },
          dataURLOptions: {
            type: "image/webp",
            quality: .5
          }
        }
      }, g1p = "ReplayCanvas", T$n = 1280, f1p = (e = {}) => {
        const [t, n] = e.maxCanvasSize || [],
          i = {
            quality: e.quality || "medium",
            enableManualSnapshot: e.enableManualSnapshot,
            maxCanvasSize: [t ? Math.min(t, T$n) : T$n, n ? Math.min(n, T$n) : T$n]
          };
        let r;
        const s = new Promise(o => r = o);
        return {
          name: g1p,
          getOptions() {
            const {
              quality: o,
              enableManualSnapshot: a,
              maxCanvasSize: c
            } = i;
            return {
              enableManualSnapshot: a,
              recordCanvas: !0,
              getCanvasManager: l => {
                const u = new p1p({
                  ...l,
                  enableManualSnapshot: a,
                  maxCanvasSize: c,
                  errorHandler: h => {
                    try {
                      typeof h == "object" && (h.__rrweb__ = !0);
                    } catch {}
                  }
                });
                return r(u), u;
              },
              ...(KGo[o] || KGo.medium)
            };
          },
          async snapshot(o, a) {
            (await s).snapshot(o, a);
          }
        };
      }, v1p = f1p;
    }
  });
function zcb(e) {
  return e.split(",").some(t => t.trim().startsWith("sentry-"));
}
function _1p(e) {
  try {
    return new URL(e, Q_.location.origin).href;
  } catch {
    return;
  }
}
function Kcb(e) {
  return e.entryType === "resource" && "initiatorType" in e && typeof e.nextHopProtocol == "string" && (e.initiatorType === "fetch" || e.initiatorType === "xmlhttprequest");
}
function b1p(e) {
  try {
    return new Headers(e);
  } catch {
    return;
  }
}
var Ycb = W({
  "utils.js"() {
    I(), IH();
  }
});
function y1p(e, t) {
  const {
      traceFetch: n,
      traceXHR: i,
      trackFetchStreamPerformance: r,
      shouldCreateSpanForRequest: s,
      enableHTTPTimings: o,
      tracePropagationTargets: a,
      onRequestSpanStart: c,
      onRequestSpanEnd: l
    } = {
      ..._mr,
      ...t
    },
    u = typeof s == "function" ? s : f => !0,
    h = f => Xcb(f, a),
    p = {},
    g = e.getOptions().propagateTraceparent;
  n && (e.addEventProcessor(f => (f.type === "transaction" && f.spans && f.spans.forEach(v => {
    if (v.op === "http.client") {
      const b = vmr.get(v.span_id);
      b && (v.timestamp = b / 1e3, vmr.delete(v.span_id));
    }
  }), f)), r && des(f => {
    if (f.response) {
      const v = YGo.get(f.response);
      v && f.endTimestamp && vmr.set(v, f.endTimestamp);
    }
  }), Umt(f => {
    const v = CJr(f, u, h, p, {
      propagateTraceparent: g,
      onRequestSpanEnd: l
    });
    if (f.response && f.fetchData.__span && YGo.set(f.response, f.fetchData.__span), v) {
      const b = _1p(f.fetchData.url),
        y = b ? Pre(b).host : void 0;
      v.setAttributes({
        "http.url": b,
        "server.address": y
      }), o && S1p(v), c?.(v, {
        headers: f.headers
      });
    }
  })), i && lFt(f => {
    const v = Zcb(f, u, h, p, g, l);
    v && (o && S1p(v), c?.(v, {
      headers: b1p(f.xhr.__sentry_xhr_v3__?.request_headers)
    }));
  });
}
function S1p(e) {
  const {
    url: t
  } = nv(e).data;
  if (!t || typeof t != "string") return;
  const n = PKe("resource", ({
    entries: i
  }) => {
    i.forEach(r => {
      Kcb(r) && r.name.endsWith(t) && (e.setAttributes(Res(r)), setTimeout(n));
    });
  });
}
function Xcb(e, t) {
  const n = jle();
  if (n) {
    let i, r;
    try {
      i = new URL(e, n), r = new URL(n).origin;
    } catch {
      return !1;
    }
    const s = i.origin === r;
    return t ? mV(i.toString(), t) || s && mV(i.pathname, t) : s;
  } else {
    const i = !!e.match(/^\/(?!\/)/);
    return t ? mV(e, t) : i;
  }
}
function Zcb(e, t, n, i, r, s) {
  const o = e.xhr,
    a = o?.[Bre];
  if (!o || o.__sentry_own_request__ || !a) return;
  const {
      url: c,
      method: l
    } = a,
    u = i$() && t(c);
  if (e.endTimestamp && u) {
    const y = o.__sentry_xhr_span_id__;
    if (!y) return;
    const w = i[y];
    w && a.status_code !== void 0 && (bmt(w, a.status_code), w.end(), s?.(w, {
      headers: b1p(Nes(o)),
      error: e.error
    }), delete i[y]);
    return;
  }
  const h = _1p(c),
    p = Pre(h || c),
    g = tvn(c),
    f = !!bM(),
    v = u && f ? xCe({
      name: `${l} ${g}`,
      attributes: {
        url: c,
        type: "xhr",
        "http.method": l,
        "http.url": h,
        "server.address": p?.host,
        [VC]: "auto.http.browser",
        [r1]: "http.client",
        ...(p?.search && {
          "http.query": p?.search
        }),
        ...(p?.hash && {
          "http.fragment": p?.hash
        })
      }
    }) : new Tfe();
  o.__sentry_xhr_span_id__ = v.spanContext().spanId, i[o.__sentry_xhr_span_id__] = v, n(c) && Qcb(o, i$() && f ? v : void 0, r);
  const b = Gu();
  return b && b.emit("beforeOutgoingRequestSpan", v, e), v;
}
function Qcb(e, t, n) {
  const {
    "sentry-trace": i,
    baggage: r,
    traceparent: s
  } = Amt({
    span: t,
    propagateTraceparent: n
  });
  i && Jcb(e, i, r, s);
}
function Jcb(e, t, n, i) {
  const r = e.__sentry_xhr_v3__?.request_headers;
  if (!(r?.["sentry-trace"] || !e.setRequestHeader)) try {
    if (e.setRequestHeader("sentry-trace", t), i && !r?.traceparent && e.setRequestHeader("traceparent", i), n) {
      const s = r?.baggage;
      (!s || !zcb(s)) && e.setRequestHeader("baggage", n);
    }
  } catch {}
}
var YGo,
  vmr,
  _mr,
  k1p = W({
    "request.js"() {
      I(), Xu(), MW(), Ycb(), YGo = new WeakMap(), vmr = new Map(), _mr = {
        traceFetch: !0,
        traceXHR: !0,
        enableHTTPTimings: !0,
        trackFetchStreamPerformance: !1
      };
    }
  });
function elb() {
  Q_.document ? Q_.document.addEventListener("visibilitychange", () => {
    const e = bM();
    if (!e) return;
    const t = _M(e);
    if (Q_.document.hidden && t) {
      const n = "cancelled",
        {
          op: i,
          status: r
        } = nv(t);
      Eg && Jr.log(`[Tracing] Transaction: ${n} -> since tab moved to the background, op: ${i}`), r || t.setStatus({
        code: A0,
        message: n
      }), t.setAttribute("sentry.cancellation_reason", "document.hidden"), t.end();
    }
  }) : Eg && Jr.warn("[Tracing] Could not set up background tab detection due to lack of global document");
}
var tlb = W({
  "backgroundtab.js"() {
    I(), Xu(), uQ(), IH();
  }
});
function nlb(e, {
  linkPreviousTrace: t,
  consistentTraceSampling: n
}) {
  const i = t === "session-storage";
  let r = i ? slb() : void 0;
  e.on("spanStart", o => {
    if (_M(o) !== o) return;
    const a = tv().getPropagationContext();
    r = ilb(r, o, a), i && rlb(r);
  });
  let s = !0;
  n && e.on("beforeSampling", o => {
    if (!r) return;
    const a = tv(),
      c = a.getPropagationContext();
    if (s && c.parentSpanId) {
      s = !1;
      return;
    }
    a.setPropagationContext({
      ...c,
      dsc: {
        ...c.dsc,
        sample_rate: String(r.sampleRate),
        sampled: String(XGo(r.spanContext))
      },
      sampleRand: r.sampleRand
    }), o.parentSampled = XGo(r.spanContext), o.parentSampleRate = r.sampleRate, o.spanAttributes = {
      ...o.spanAttributes,
      [Rfn]: r.sampleRate
    };
  });
}
function ilb(e, t, n) {
  const i = nv(t);
  function r() {
    try {
      return Number(n.dsc?.sample_rate) ?? Number(i.data?.[yKe]);
    } catch {
      return 0;
    }
  }
  const s = {
    spanContext: t.spanContext(),
    startTimestamp: i.start_timestamp,
    sampleRate: r(),
    sampleRand: n.sampleRand
  };
  if (!e) return s;
  const o = e.spanContext;
  return o.traceId === i.trace_id ? e : (Date.now() / 1e3 - e.startTimestamp <= w1p && (Eg && Jr.log(`Adding previous_trace ${o} link to span ${{
    op: i.op,
    ...t.spanContext()
  }}`), t.addLink({
    context: o,
    attributes: {
      [m_i]: "previous_trace"
    }
  }), t.setAttribute(C1p, `${o.traceId}-${o.spanId}-${XGo(o) ? 1 : 0}`)), s);
}
function rlb(e) {
  try {
    Q_.sessionStorage.setItem(ZGo, JSON.stringify(e));
  } catch (t) {
    Eg && Jr.warn("Could not store previous trace in sessionStorage", t);
  }
}
function slb() {
  try {
    const e = Q_.sessionStorage?.getItem(ZGo);
    return JSON.parse(e);
  } catch {
    return;
  }
}
function XGo(e) {
  return e.traceFlags === 1;
}
var w1p,
  ZGo,
  C1p,
  olb = W({
    "linkedTraces.js"() {
      I(), Xu(), uQ(), IH(), MW(), w1p = 3600, ZGo = "sentry_previous_trace", C1p = "sentry.previous_trace";
    }
  });
function T1p(e, t, n) {
  e.emit("startPageLoadSpan", t, n), tv().setTransactionName(t.name);
  const i = E$n(e);
  return i && e.emit("afterStartPageLoadSpan", i), i;
}
function E1p(e, t, n) {
  const {
    url: i,
    isRedirect: r
  } = n || {};
  e.emit("beforeStartNavigationSpan", t, {
    isRedirect: r
  }), e.emit("startNavigationSpan", t, {
    isRedirect: r
  });
  const s = tv();
  return s.setTransactionName(t.name), i && !r && s.setSDKProcessingMetadata({
    normalizedRequest: {
      ...xWo(),
      url: i
    }
  }), E$n(e);
}
function I1p(e) {
  return Q_.document?.querySelector(`meta[name=${e}]`)?.getAttribute("content") || void 0;
}
function alb(e, t, n, i, r) {
  const s = Q_.document;
  let o;
  const a = () => {
    const c = "ui.action.click",
      l = E$n(e);
    if (l) {
      const u = nv(l).op;
      if (["navigation", "pageload"].includes(u)) {
        Eg && Jr.warn(`[Tracing] Did not create ${c} span because a pageload or navigation span is in progress.`);
        return;
      }
    }
    if (o && (o.setAttribute($Re, "interactionInterrupted"), o.end(), o = void 0), !r.name) {
      Eg && Jr.warn(`[Tracing] Did not create ${c} transaction because _latestRouteName is missing.`);
      return;
    }
    o = Vfn({
      name: r.name,
      op: c,
      attributes: {
        [JL]: r.source || "url"
      }
    }, {
      idleTimeout: t,
      finalTimeout: n,
      childSpanTimeout: i
    });
  };
  s && addEventListener("click", a, {
    capture: !0
  });
}
function E$n(e) {
  return e[QGo];
}
function x1p(e, t) {
  EW(e, QGo, t);
}
function clb(e, t) {
  const n = nv(e),
    i = URe(),
    r = n.start_timestamp;
  return !(i - r > JGo || t && i - t <= JGo);
}