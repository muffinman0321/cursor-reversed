function DPw() {
  return new QEv();
}
function NPw(t, e) {
  for (let n = t.classList.length; n--;) {
    const i = t.classList[n];
    if (e.test(i)) return !0;
  }
  return !1;
}
function gec(t, e, n = 1 / 0, i = 0) {
  return !t || t.nodeType !== t.ELEMENT_NODE || i > n ? -1 : e(t) ? i : gec(t.parentNode, e, n, i + 1);
}
function GEv(t, e) {
  return n => {
    const i = n;
    if (i === null) return !1;
    try {
      if (t) {
        if (typeof t == "string") {
          if (i.matches(`.${t}`)) return !0;
        } else if (NPw(i, t)) return !0;
      }
      return !!(e && i.matches(e));
    } catch {
      return !1;
    }
  };
}
function vec(t, e, n, i, r = window) {
  const s = r.Object.getOwnPropertyDescriptor(t, e);
  return r.Object.defineProperty(t, e, i ? n : {
    set(o) {
      zEv(() => {
        n.set.call(this, o);
      }, 0), s && s.set && s.set.call(this, o);
    }
  }), () => vec(t, e, s || {}, !0);
}
function _ec(t, e, n) {
  try {
    if (!(e in t)) return () => {};
    const i = t[e],
      r = n(i);
    return typeof r == "function" && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
      __rrweb_original__: {
        enumerable: !1,
        value: i
      }
    })), t[e] = r, () => {
      t[e] = i;
    };
  } catch {
    return () => {};
  }
}
function LPw(t) {
  if (!t) return null;
  try {
    return t.nodeType === t.ELEMENT_NODE ? t : t.parentElement;
  } catch {
    return null;
  }
}
function yPs(t, e, n, i, r) {
  if (!t) return !1;
  const s = LPw(t);
  if (!s) return !1;
  const o = GEv(e, n);
  if (!r) {
    const c = i && s.matches(i);
    return o(s) && !c;
  }
  const a = gec(s, o);
  let l = -1;
  return a < 0 ? !1 : (i && (l = gec(s, GEv(null, i))), a > -1 && l < 0 ? !0 : a < l);
}
function qEv(t) {
  const e = Sec[t];
  if (e) return e;
  const n = window.document;
  let i = window[t];
  if (n && typeof n.createElement == "function") try {
    const r = n.createElement("iframe");
    r.hidden = !0, n.head.appendChild(r);
    const s = r.contentWindow;
    s && s[t] && (i = s[t]), n.head.removeChild(r);
  } catch {}
  return Sec[t] = i.bind(window);
}
function zJt(...t) {
  return qEv("requestAnimationFrame")(...t);
}
function zEv(...t) {
  return qEv("setTimeout")(...t);
}
function OPw(t) {
  kPs = t;
}
function FPw(t, e) {
  let n = kec.get(t);
  return n || (n = new Map(), kec.set(t, n)), n.has(e) || n.set(e, []), n.get(e);
}
function SPs(t, e, n) {
  if (t instanceof Array) return t.map(i => SPs(i, e, n));
  if (t === null) return t;
  if (t instanceof Float32Array || t instanceof Float64Array || t instanceof Int32Array || t instanceof Uint32Array || t instanceof Uint8Array || t instanceof Uint16Array || t instanceof Int16Array || t instanceof Int8Array || t instanceof Uint8ClampedArray) return {
    rr_type: t.constructor.name,
    args: [Object.values(t)]
  };
  if (t instanceof ArrayBuffer) {
    const i = t.constructor.name,
      r = JEv(t);
    return {
      rr_type: i,
      base64: r
    };
  } else {
    if (t instanceof DataView) return {
      rr_type: t.constructor.name,
      args: [SPs(t.buffer, e, n), t.byteOffset, t.byteLength]
    };
    if (t instanceof HTMLImageElement) {
      const i = t.constructor.name,
        {
          src: r
        } = t;
      return {
        rr_type: i,
        src: r
      };
    } else if (t instanceof HTMLCanvasElement) {
      const i = "HTMLImageElement",
        r = t.toDataURL();
      return {
        rr_type: i,
        src: r
      };
    } else {
      if (t instanceof ImageData) return {
        rr_type: t.constructor.name,
        args: [SPs(t.data, e, n), t.width, t.height]
      };
      if (Tec(t, e) || typeof t == "object") {
        const i = t.constructor.name,
          r = wec(t, e, n);
        return {
          rr_type: i,
          index: r
        };
      }
    }
  }
  return t;
}
function BPw(t, e, n, i, r) {
  const s = [],
    o = Object.getOwnPropertyNames(e.CanvasRenderingContext2D.prototype);
  for (const a of o) try {
    if (typeof e.CanvasRenderingContext2D.prototype[a] != "function") continue;
    const l = _ec(e.CanvasRenderingContext2D.prototype, a, function (c) {
      return function (...u) {
        return yPs(this.canvas, n, i, r, !0) || zEv(() => {
          const d = Cec(u, e, this);
          t(this.canvas, {
            type: KJt["2D"],
            property: a,
            args: d
          });
        }, 0), c.apply(this, u);
      };
    });
    s.push(l);
  } catch {
    const l = vec(e.CanvasRenderingContext2D.prototype, a, {
      set(c) {
        t(this.canvas, {
          type: KJt["2D"],
          property: a,
          args: [c],
          setter: !0
        });
      }
    });
    s.push(l);
  }
  return () => {
    s.forEach(a => a());
  };
}
function UPw(t) {
  return t === "experimental-webgl" ? "webgl" : t;
}
function VEv(t, e, n, i, r) {
  const s = [];
  try {
    const o = _ec(t.HTMLCanvasElement.prototype, "getContext", function (a) {
      return function (l, ...c) {
        if (!yPs(this, e, n, i, !0)) {
          const u = UPw(l);
          if ("__context" in this || (this.__context = u), r && ["webgl", "webgl2"].includes(u)) if (c[0] && typeof c[0] == "object") {
            const d = c[0];
            d.preserveDrawingBuffer || (d.preserveDrawingBuffer = !0);
          } else c.splice(0, 1, {
            preserveDrawingBuffer: !0
          });
        }
        return a.apply(this, [l, ...c]);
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
function KEv(t, e, n, i, r, s, o, a) {
  const l = [],
    c = Object.getOwnPropertyNames(t);
  for (const u of c) if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(u)) try {
    if (typeof t[u] != "function") continue;
    const d = _ec(t, u, function (h) {
      return function (...p) {
        const f = h.apply(this, p);
        if (wec(f, a, this), "tagName" in this.canvas && !yPs(this.canvas, i, r, s, !0)) {
          const g = Cec(p, a, this),
            _ = {
              type: e,
              property: u,
              args: g
            };
          n(this.canvas, _);
        }
        return f;
      };
    });
    l.push(d);
  } catch {
    const d = vec(t, u, {
      set(h) {
        n(this.canvas, {
          type: e,
          property: u,
          args: [h],
          setter: !0
        });
      }
    });
    l.push(d);
  }
  return l;
}
function jPw(t, e, n, i, r, s) {
  const o = [];
  return o.push(...KEv(e.WebGLRenderingContext.prototype, KJt.WebGL, t, n, i, r, s, e)), typeof e.WebGL2RenderingContext < "u" && o.push(...KEv(e.WebGL2RenderingContext.prototype, KJt.WebGL2, t, n, i, r, s, e)), () => {
    o.forEach(a => a());
  };
}
function $Pw() {
  const t = new Blob([eIv]);
  return URL.createObjectURL(t);
}
var YEv,
  XEv,
  bec,
  QEv,
  VJt,
  yec,
  Sec,
  KJt,
  kPs,
  wPs,
  YJt,
  ZEv,
  nUe,
  JEv,
  kec,
  wec,
  Cec,
  Tec,
  eIv,
  tIv,
  nIv,
  Eec,
  iIv,
  k4i,
  rIv,
  sIv,
  HPw = L({
    "index.js"() {
      for (E(), vh(), YEv = Object.defineProperty, XEv = (t, e, n) => (e in t) ? YEv(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, bec = (t, e, n) => XEv(t, typeof e != "symbol" ? e + "" : e, n), QEv = class {
        constructor() {
          bec(this, "idNodeMap", new Map()), bec(this, "nodeMetaMap", new WeakMap());
        }
        getId(t) {
          return t ? this.getMeta(t)?.id ?? -1 : -1;
        }
        getNode(t) {
          return this.idNodeMap.get(t) || null;
        }
        getIds() {
          return Array.from(this.idNodeMap.keys());
        }
        getMeta(t) {
          return this.nodeMetaMap.get(t) || null;
        }
        removeNodeFromMap(t) {
          const e = this.getId(t);
          this.idNodeMap.delete(e), t.childNodes && t.childNodes.forEach(n => this.removeNodeFromMap(n));
        }
        has(t) {
          return this.idNodeMap.has(t);
        }
        hasNode(t) {
          return this.nodeMetaMap.has(t);
        }
        add(t, e) {
          const n = e.id;
          this.idNodeMap.set(n, t), this.nodeMetaMap.set(t, e);
        }
        replace(t, e) {
          const n = this.getNode(t);
          if (n) {
            const i = this.nodeMetaMap.get(n);
            i && this.nodeMetaMap.set(e, i);
          }
          this.idNodeMap.set(t, e);
        }
        reset() {
          this.idNodeMap = new Map(), this.nodeMetaMap = new WeakMap();
        }
      }, VJt = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`, yec = {
        map: {},
        getId() {
          return console.error(VJt), -1;
        },
        getNode() {
          return console.error(VJt), null;
        },
        removeNodeFromMap() {
          console.error(VJt);
        },
        has() {
          return console.error(VJt), !1;
        },
        reset() {
          console.error(VJt);
        }
      }, typeof window < "u" && window.Proxy && window.Reflect && (yec = new Proxy(yec, {
        get(t, e, n) {
          return e === "map" && console.error(VJt), Reflect.get(t, e, n);
        }
      })), Date.now().toString(), Sec = {}, KJt = (t => (t[t["2D"] = 0] = "2D", t[t.WebGL = 1] = "WebGL", t[t.WebGL2 = 2] = "WebGL2", t))(KJt || {}), wPs = t => kPs ? (...n) => {
        try {
          return t(...n);
        } catch (i) {
          if (kPs && kPs(i) === !0) return () => {};
          throw i;
        }
      } : t, YJt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ZEv = typeof Uint8Array > "u" ? [] : new Uint8Array(256), nUe = 0; nUe < YJt.length; nUe++) ZEv[YJt.charCodeAt(nUe)] = nUe;
      JEv = function (t) {
        var e = new Uint8Array(t),
          n,
          i = e.length,
          r = "";
        for (n = 0; n < i; n += 3) r += YJt[e[n] >> 2], r += YJt[(e[n] & 3) << 4 | e[n + 1] >> 4], r += YJt[(e[n + 1] & 15) << 2 | e[n + 2] >> 6], r += YJt[e[n + 2] & 63];
        return i % 3 === 2 ? r = r.substring(0, r.length - 1) + "=" : i % 3 === 1 && (r = r.substring(0, r.length - 2) + "=="), r;
      }, kec = new Map(), wec = (t, e, n) => {
        if (!t || !(Tec(t, e) || typeof t == "object")) return;
        const i = t.constructor.name,
          r = FPw(n, i);
        let s = r.indexOf(t);
        return s === -1 && (s = r.length, r.push(t)), s;
      }, Cec = (t, e, n) => t.map(i => SPs(i, e, n)), Tec = (t, e) => !!["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter(r => typeof e[r] == "function").find(r => t instanceof e[r]), eIv = 'for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",t="undefined"==typeof Uint8Array?[]:new Uint8Array(256),a=0;a<64;a++)t[e.charCodeAt(a)]=a;var n=function(t){var a,n=new Uint8Array(t),r=n.length,s="";for(a=0;a<r;a+=3)s+=e[n[a]>>2],s+=e[(3&n[a])<<4|n[a+1]>>4],s+=e[(15&n[a+1])<<2|n[a+2]>>6],s+=e[63&n[a+2]];return r%3==2?s=s.substring(0,s.length-1)+"=":r%3==1&&(s=s.substring(0,s.length-2)+"=="),s};const r=new Map,s=new Map;const i=self;i.onmessage=async function(e){if(!("OffscreenCanvas"in globalThis))return i.postMessage({id:e.data.id});{const{id:t,bitmap:a,width:o,height:f,maxCanvasSize:c,dataURLOptions:g}=e.data,u=async function(e,t,a){const r=e+"-"+t;if("OffscreenCanvas"in globalThis){if(s.has(r))return s.get(r);const i=new OffscreenCanvas(e,t);i.getContext("2d");const o=await i.convertToBlob(a),f=await o.arrayBuffer(),c=n(f);return s.set(r,c),c}return""}(o,f,g),[h,d]=function(e,t,a){if(!a)return[e,t];const[n,r]=a;if(e<=n&&t<=r)return[e,t];let s=e,i=t;return s>n&&(i=Math.floor(n*t/e),s=n),i>r&&(s=Math.floor(r*e/t),i=r),[s,i]}(o,f,c),l=new OffscreenCanvas(h,d),w=l.getContext("bitmaprenderer"),p=h===o&&d===f?a:await createImageBitmap(a,{resizeWidth:h,resizeHeight:d,resizeQuality:"low"});w?.transferFromImageBitmap(p),a.close();const y=await l.convertToBlob(g),v=y.type,b=await y.arrayBuffer(),m=n(b);if(p.close(),!r.has(t)&&await u===m)return r.set(t,m),i.postMessage({id:t});if(r.get(t)===m)return i.postMessage({id:t});i.postMessage({id:t,type:v,base64:m,width:o,height:f}),r.set(t,m)}};', tIv = class {
        constructor(t) {
          this.pendingCanvasMutations = new Map(), this.rafStamps = {
            latestId: 0,
            invokeId: null
          }, this.shadowDoms = new Set(), this.windowsSet = new WeakSet(), this.windows = [], this.restoreHandlers = [], this.frozen = !1, this.locked = !1, this.snapshotInProgressMap = new Map(), this.worker = null, this.lastSnapshotTime = 0, this.processMutation = (o, a) => {
            (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(o) || this.pendingCanvasMutations.set(o, []), this.pendingCanvasMutations.get(o).push(a);
          };
          const {
            enableManualSnapshot: e,
            sampling: n = "all",
            win: i,
            recordCanvas: r,
            errorHandler: s
          } = t;
          t.sampling = n, this.mutationCb = t.mutationCb, this.mirror = t.mirror, this.options = t, s && OPw(s), (r && typeof n == "number" || e) && (this.worker = this.initFPSWorker()), this.addWindow(i), !e && wPs(() => {
            r && n === "all" && (this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher()), r && typeof n == "number" && this.initCanvasFPSObserver();
          })();
        }
        reset() {
          this.pendingCanvasMutations.clear(), this.restoreHandlers.forEach(t => {
            try {
              t();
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
        addWindow(t) {
          const {
            sampling: e = "all",
            blockClass: n,
            blockSelector: i,
            unblockSelector: r,
            recordCanvas: s,
            enableManualSnapshot: o
          } = this.options;
          if (!this.windowsSet.has(t)) {
            if (o) {
              this.windowsSet.add(t), this.windows.push(new WeakRef(t));
              return;
            }
            wPs(() => {
              if (s && e === "all" && this.initCanvasMutationObserver(t, n, i, r), s && typeof e == "number") {
                const a = VEv(t, n, i, r, !0);
                this.restoreHandlers.push(() => {
                  a();
                });
              }
            })(), this.windowsSet.add(t), this.windows.push(new WeakRef(t));
          }
        }
        addShadowRoot(t) {
          this.shadowDoms.add(new WeakRef(t));
        }
        resetShadowRoots() {
          this.shadowDoms = new Set();
        }
        snapshot(t, e) {
          if (e?.skipRequestAnimationFrame) {
            this.takeSnapshot(performance.now(), !0, t);
            return;
          }
          zJt(n => this.takeSnapshot(n, !0, t));
        }
        initFPSWorker() {
          const t = new Worker($Pw());
          return t.onmessage = e => {
            const n = e.data,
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
              type: KJt["2D"],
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
          }, t;
        }
        initCanvasFPSObserver() {
          let t;
          if (!this.windows.length && !this.shadowDoms.size) return;
          const e = n => {
            this.takeSnapshot(n, !1), t = zJt(e);
          };
          t = zJt(e), this.restoreHandlers.push(() => {
            t && cancelAnimationFrame(t);
          });
        }
        initCanvasMutationObserver(t, e, n, i) {
          const r = VEv(t, e, n, i, !1),
            s = BPw(this.processMutation.bind(this), t, e, n, i),
            o = jPw(this.processMutation.bind(this), t, e, n, i, this.mirror);
          this.restoreHandlers.push(() => {
            r(), s(), o();
          });
        }
        getCanvasElements(t, e, n) {
          const i = [],
            r = s => {
              s.querySelectorAll("canvas").forEach(o => {
                yPs(o, t, e, n, !0) || i.push(o);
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
        takeSnapshot(t, e, n) {
          const {
              sampling: i,
              blockClass: r,
              blockSelector: s,
              unblockSelector: o,
              dataURLOptions: a,
              maxCanvasSize: l
            } = this.options,
            u = 1e3 / (i === "all" ? 2 : i || 2);
          return this.lastSnapshotTime && t - this.lastSnapshotTime < u ? !1 : (this.lastSnapshotTime = t, (n ? [n] : this.getCanvasElements(r, s, o)).forEach(p => {
            const f = this.mirror.getId(p);
            if (!(!this.mirror.hasNode(p) || !p.width || !p.height || this.snapshotInProgressMap.get(f))) {
              if (this.snapshotInProgressMap.set(f, !0), !e && ["webgl", "webgl2"].includes(p.__context)) {
                const g = p.getContext(p.__context);
                g?.getContextAttributes()?.preserveDrawingBuffer === !1 && g.clear(g.COLOR_BUFFER_BIT);
              }
              createImageBitmap(p).then(g => {
                this.worker?.postMessage({
                  id: f,
                  bitmap: g,
                  width: p.width,
                  height: p.height,
                  dataURLOptions: a,
                  maxCanvasSize: l
                }, [g]);
              }).catch(g => {
                wPs(() => {
                  throw this.snapshotInProgressMap.delete(f), g;
                })();
              });
            }
          }), !0);
        }
        startPendingCanvasMutationFlusher() {
          zJt(() => this.flushPendingCanvasMutations());
        }
        startRAFTimestamping() {
          const t = e => {
            this.rafStamps.latestId = e, zJt(t);
          };
          zJt(t);
        }
        flushPendingCanvasMutations() {
          this.pendingCanvasMutations.forEach((t, e) => {
            const n = this.mirror.getId(e);
            this.flushPendingCanvasMutationFor(e, n);
          }), zJt(() => this.flushPendingCanvasMutations());
        }
        flushPendingCanvasMutationFor(t, e) {
          if (this.frozen || this.locked) return;
          const n = this.pendingCanvasMutations.get(t);
          if (!n || e === -1) return;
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
            id: e,
            type: r,
            commands: i
          }), this.pendingCanvasMutations.delete(t);
        }
      };
      try {
        if (Array.from([1], t => t * 2)[0] !== 2) {
          const t = document.createElement("iframe");
          document.body.appendChild(t), Array.from = t.contentWindow?.Array.from || Array.from, document.body.removeChild(t);
        }
      } catch (t) {
        console.debug("Unable to override Array.from", t);
      }
      DPw(), (function (t) {
        t[t.NotStarted = 0] = "NotStarted", t[t.Running = 1] = "Running", t[t.Stopped = 2] = "Stopped";
      })(nIv || (nIv = {})), Eec = {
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
      }, iIv = "ReplayCanvas", k4i = 1280, rIv = (t = {}) => {
        const [e, n] = t.maxCanvasSize || [],
          i = {
            quality: t.quality || "medium",
            enableManualSnapshot: t.enableManualSnapshot,
            maxCanvasSize: [e ? Math.min(e, k4i) : k4i, n ? Math.min(n, k4i) : k4i]
          };
        let r;
        const s = new Promise(o => r = o);
        return {
          name: iIv,
          getOptions() {
            const {
              quality: o,
              enableManualSnapshot: a,
              maxCanvasSize: l
            } = i;
            return {
              enableManualSnapshot: a,
              recordCanvas: !0,
              getCanvasManager: c => {
                const u = new tIv({
                  ...c,
                  enableManualSnapshot: a,
                  maxCanvasSize: l,
                  errorHandler: d => {
                    try {
                      typeof d == "object" && (d.__rrweb__ = !0);
                    } catch {}
                  }
                });
                return r(u), u;
              },
              ...(Eec[o] || Eec.medium)
            };
          },
          async snapshot(o, a) {
            (await s).snapshot(o, a);
          }
        };
      }, sIv = rIv;
    }
  });
function WPw(t) {
  return t.split(",").some(e => e.trim().startsWith("sentry-"));
}
function oIv(t) {
  try {
    return new URL(t, uS.location.origin).href;
  } catch {
    return;
  }
}
function GPw(t) {
  return t.entryType === "resource" && "initiatorType" in t && typeof t.nextHopProtocol == "string" && (t.initiatorType === "fetch" || t.initiatorType === "xmlhttprequest");
}
function aIv(t) {
  try {
    return new Headers(t);
  } catch {
    return;
  }
}
var qPw = L({
  "utils.js"() {
    E(), qX();
  }
});
function lIv(t, e) {
  const {
      traceFetch: n,
      traceXHR: i,
      trackFetchStreamPerformance: r,
      shouldCreateSpanForRequest: s,
      enableHTTPTimings: o,
      tracePropagationTargets: a,
      onRequestSpanStart: l,
      onRequestSpanEnd: c
    } = {
      ...TPs,
      ...e
    },
    u = typeof s == "function" ? s : f => !0,
    d = f => zPw(f, a),
    h = {},
    p = t.getOptions().propagateTraceparent;
  n && (t.addEventProcessor(f => (f.type === "transaction" && f.spans && f.spans.forEach(g => {
    if (g.op === "http.client") {
      const _ = CPs.get(g.span_id);
      _ && (g.timestamp = _ / 1e3, CPs.delete(g.span_id));
    }
  }), f)), r && tPo(f => {
    if (f.response) {
      const g = Iec.get(f.response);
      g && f.endTimestamp && CPs.set(g, f.endTimestamp);
    }
  }), L4t(f => {
    const g = m2o(f, u, d, h, {
      propagateTraceparent: p,
      onRequestSpanEnd: c
    });
    if (f.response && f.fetchData.__span && Iec.set(f.response, f.fetchData.__span), g) {
      const _ = oIv(f.fetchData.url),
        b = _ ? Jge(_).host : void 0;
      g.setAttributes({
        "http.url": _,
        "server.address": b
      }), o && cIv(g), l?.(g, {
        headers: f.headers
      });
    }
  })), i && ypn(f => {
    const g = VPw(f, u, d, h, p, c);
    g && (o && cIv(g), l?.(g, {
      headers: aIv(f.xhr.__sentry_xhr_v3__?.request_headers)
    }));
  });
}
function cIv(t) {
  const {
    url: e
  } = zb(t).data;
  if (!e || typeof e != "string") return;
  const n = W_t("resource", ({
    entries: i
  }) => {
    i.forEach(r => {
      GPw(r) && r.name.endsWith(e) && (t.setAttributes(yPo(r)), setTimeout(n));
    });
  });
}
function zPw(t, e) {
  const n = fke();
  if (n) {
    let i, r;
    try {
      i = new URL(t, n), r = new URL(n).origin;
    } catch {
      return !1;
    }
    const s = i.origin === r;
    return e ? kte(i.toString(), e) || s && kte(i.pathname, e) : s;
  } else {
    const i = !!t.match(/^\/(?!\/)/);
    return e ? kte(t, e) : i;
  }
}
function VPw(t, e, n, i, r, s) {
  const o = t.xhr,
    a = o?.[rve];
  if (!o || o.__sentry_own_request__ || !a) return;
  const {
      url: l,
      method: c
    } = a,
    u = dY() && e(l);
  if (t.endTimestamp && u) {
    const b = o.__sentry_xhr_span_id__;
    if (!b) return;
    const y = i[b];
    y && a.status_code !== void 0 && (f4t(y, a.status_code), y.end(), s?.(y, {
      headers: aIv(TPo(o)),
      error: t.error
    }), delete i[b]);
    return;
  }
  const d = oIv(l),
    h = Jge(d || l),
    p = PJn(l),
    f = !!HN(),
    g = u && f ? POe({
      name: `${c} ${p}`,
      attributes: {
        url: l,
        type: "xhr",
        "http.method": c,
        "http.url": d,
        "server.address": h?.host,
        [YE]: "auto.http.browser",
        [Ax]: "http.client",
        ...(h?.search && {
          "http.query": h?.search
        }),
        ...(h?.hash && {
          "http.fragment": h?.hash
        })
      }
    }) : new Zxe();
  o.__sentry_xhr_span_id__ = g.spanContext().spanId, i[o.__sentry_xhr_span_id__] = g, n(l) && KPw(o, dY() && f ? g : void 0, r);
  const _ = lh();
  return _ && _.emit("beforeOutgoingRequestSpan", g, t), g;
}
function KPw(t, e, n) {
  const {
    "sentry-trace": i,
    baggage: r,
    traceparent: s
  } = T4t({
    span: e,
    propagateTraceparent: n
  });
  i && YPw(t, i, r, s);
}
function YPw(t, e, n, i) {
  const r = t.__sentry_xhr_v3__?.request_headers;
  if (!(r?.["sentry-trace"] || !t.setRequestHeader)) try {
    if (t.setRequestHeader("sentry-trace", e), i && !r?.traceparent && t.setRequestHeader("traceparent", i), n) {
      const s = r?.baggage;
      (!s || !WPw(s)) && t.setRequestHeader("baggage", n);
    }
  } catch {}
}
var Iec,
  CPs,
  TPs,
  uIv = L({
    "request.js"() {
      E(), vh(), oZ(), qPw(), Iec = new WeakMap(), CPs = new Map(), TPs = {
        traceFetch: !0,
        traceXHR: !0,
        enableHTTPTimings: !0,
        trackFetchStreamPerformance: !1
      };
    }
  });
function XPw() {
  uS.document ? uS.document.addEventListener("visibilitychange", () => {
    const t = HN();
    if (!t) return;
    const e = $N(t);
    if (uS.document.hidden && e) {
      const n = "cancelled",
        {
          op: i,
          status: r
        } = zb(e);
      Bv && so.log(`[Tracing] Transaction: ${n} -> since tab moved to the background, op: ${i}`), r || e.setStatus({
        code: DI,
        message: n
      }), e.setAttribute("sentry.cancellation_reason", "document.hidden"), e.end();
    }
  }) : Bv && so.warn("[Tracing] Could not set up background tab detection due to lack of global document");
}
var QPw = L({
  "backgroundtab.js"() {
    E(), vh(), hce(), qX();
  }
});
function ZPw(t, {
  linkPreviousTrace: e,
  consistentTraceSampling: n
}) {
  const i = e === "session-storage";
  let r = i ? tMw() : void 0;
  t.on("spanStart", o => {
    if ($N(o) !== o) return;
    const a = qb().getPropagationContext();
    r = JPw(r, o, a), i && eMw(r);
  });
  let s = !0;
  n && t.on("beforeSampling", o => {
    if (!r) return;
    const a = qb(),
      l = a.getPropagationContext();
    if (s && l.parentSpanId) {
      s = !1;
      return;
    }
    a.setPropagationContext({
      ...l,
      dsc: {
        ...l.dsc,
        sample_rate: String(r.sampleRate),
        sampled: String(xec(r.spanContext))
      },
      sampleRand: r.sampleRand
    }), o.parentSampled = xec(r.spanContext), o.parentSampleRate = r.sampleRate, o.spanAttributes = {
      ...o.spanAttributes,
      [oJn]: r.sampleRate
    };
  });
}
function JPw(t, e, n) {
  const i = zb(e);
  function r() {
    try {
      return Number(n.dsc?.sample_rate) ?? Number(i.data?.[R_t]);
    } catch {
      return 0;
    }
  }
  const s = {
    spanContext: e.spanContext(),
    startTimestamp: i.start_timestamp,
    sampleRate: r(),
    sampleRand: n.sampleRand
  };
  if (!t) return s;
  const o = t.spanContext;
  return o.traceId === i.trace_id ? t : (Date.now() / 1e3 - t.startTimestamp <= dIv && (Bv && so.log(`Adding previous_trace ${o} link to span ${{
    op: i.op,
    ...e.spanContext()
  }}`), e.addLink({
    context: o,
    attributes: {
      [Jvr]: "previous_trace"
    }
  }), e.setAttribute(hIv, `${o.traceId}-${o.spanId}-${xec(o) ? 1 : 0}`)), s);
}
function eMw(t) {
  try {
    uS.sessionStorage.setItem(Aec, JSON.stringify(t));
  } catch (e) {
    Bv && so.warn("Could not store previous trace in sessionStorage", e);
  }
}
function tMw() {
  try {
    const t = uS.sessionStorage?.getItem(Aec);
    return JSON.parse(t);
  } catch {
    return;
  }
}
function xec(t) {
  return t.traceFlags === 1;
}
var dIv,
  Aec,
  hIv,
  nMw = L({
    "linkedTraces.js"() {
      E(), vh(), hce(), qX(), oZ(), dIv = 3600, Aec = "sentry_previous_trace", hIv = "sentry.previous_trace";
    }
  });
function pIv(t, e, n) {
  t.emit("startPageLoadSpan", e, n), qb().setTransactionName(e.name);
  const i = w4i(t);
  return i && t.emit("afterStartPageLoadSpan", i), i;
}
function mIv(t, e, n) {
  const {
    url: i,
    isRedirect: r
  } = n || {};
  t.emit("beforeStartNavigationSpan", e, {
    isRedirect: r
  }), t.emit("startNavigationSpan", e, {
    isRedirect: r
  });
  const s = qb();
  return s.setTransactionName(e.name), i && !r && s.setSDKProcessingMetadata({
    normalizedRequest: {
      ...oJl(),
      url: i
    }
  }), w4i(t);
}
function fIv(t) {
  return uS.document?.querySelector(`meta[name=${t}]`)?.getAttribute("content") || void 0;
}
function iMw(t, e, n, i, r) {
  const s = uS.document;
  let o;
  const a = () => {
    const l = "ui.action.click",
      c = w4i(t);
    if (c) {
      const u = zb(c).op;
      if (["navigation", "pageload"].includes(u)) {
        Bv && so.warn(`[Tracing] Did not create ${l} span because a pageload or navigation span is in progress.`);
        return;
      }
    }
    if (o && (o.setAttribute(Vje, "interactionInterrupted"), o.end(), o = void 0), !r.name) {
      Bv && so.warn(`[Tracing] Did not create ${l} transaction because _latestRouteName is missing.`);
      return;
    }
    o = SJn({
      name: r.name,
      op: l,
      attributes: {
        [tF]: r.source || "url"
      }
    }, {
      idleTimeout: e,
      finalTimeout: n,
      childSpanTimeout: i
    });
  };
  s && addEventListener("click", a, {
    capture: !0
  });
}
function w4i(t) {
  return t[Rec];
}
function gIv(t, e) {
  tZ(t, Rec, e);
}
function rMw(t, e) {
  const n = zb(t),
    i = zje(),
    r = n.start_timestamp;
  return !(i - r > Pec || e && i - e <= Pec);
}