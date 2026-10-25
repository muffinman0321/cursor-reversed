class PDFPageProxy {
  #Tn = !1;
  constructor(t, e, i, s = !1) {
    this._pageIndex = t;
    this._pageInfo = e;
    this._transport = i;
    this._stats = s ? new StatTimer() : null;
    this._pdfBug = s;
    this.commonObjs = i.commonObjs;
    this.objs = new PDFObjects();
    this._intentStates = new Map();
    this.destroyed = !1;
    this.recordedBBoxes = null;
  }
  get pageNumber() {
    return this._pageIndex + 1;
  }
  get rotate() {
    return this._pageInfo.rotate;
  }
  get ref() {
    return this._pageInfo.ref;
  }
  get userUnit() {
    return this._pageInfo.userUnit;
  }
  get view() {
    return this._pageInfo.view;
  }
  getViewport({
    scale: t,
    rotation: e = this.rotate,
    offsetX: i = 0,
    offsetY: s = 0,
    dontFlip: n = !1
  } = {}) {
    return new PageViewport({
      viewBox: this.view,
      userUnit: this.userUnit,
      scale: t,
      rotation: e,
      offsetX: i,
      offsetY: s,
      dontFlip: n
    });
  }
  getAnnotations({
    intent: t = "display"
  } = {}) {
    const {
      renderingIntent: e
    } = this._transport.getRenderingIntent(t);
    return this._transport.getAnnotations(this._pageIndex, e);
  }
  getJSActions() {
    return this._transport.getPageJSActions(this._pageIndex);
  }
  get filterFactory() {
    return this._transport.filterFactory;
  }
  get isPureXfa() {
    return shadow(this, "isPureXfa", !!this._transport._htmlForXfa);
  }
  async getXfa() {
    return this._transport._htmlForXfa?.children[this._pageIndex] || null;
  }
  render({
    canvasContext: t,
    canvas: e = t.canvas,
    viewport: i,
    intent: s = "display",
    annotationMode: n = c.ENABLE,
    transform: a = null,
    background: o = null,
    optionalContentConfigPromise: l = null,
    annotationCanvasMap: h = null,
    pageColors: d = null,
    printAnnotationStorage: u = null,
    isEditing: p = !1,
    recordOperations: g = !1,
    operationsFilter: m = null
  }) {
    this._stats?.time("Overall");
    const f = this._transport.getRenderingIntent(s, n, u, p),
      {
        renderingIntent: b,
        cacheKey: w
      } = f;
    this.#Tn = !1;
    l ||= this._transport.getOptionalContentConfig(b);
    let y = this._intentStates.get(w);
    if (!y) {
      y = Object.create(null);
      this._intentStates.set(w, y);
    }
    if (y.streamReaderCancelTimeout) {
      clearTimeout(y.streamReaderCancelTimeout);
      y.streamReaderCancelTimeout = null;
    }
    const A = !!(b & r);
    if (!y.displayReadyCapability) {
      y.displayReadyCapability = Promise.withResolvers();
      y.operatorList = {
        fnArray: [],
        argsArray: [],
        lastChunk: !1,
        separateAnnots: null
      };
      this._stats?.time("Page Request");
      this._pumpOperatorList(f);
    }
    const v = Boolean(this._pdfBug && globalThis.StepperManager?.enabled),
      x = !this.recordedBBoxes && (g || v),
      complete = t => {
        y.renderTasks.delete(E);
        if (x) {
          const t = E.gfx?.dependencyTracker.take();
          if (t) {
            E.stepper && E.stepper.setOperatorBBoxes(t, E.gfx.dependencyTracker.takeDebugMetadata());
            g && (this.recordedBBoxes = t);
          }
        }
        A && (this.#Tn = !0);
        this.#Dn();
        if (t) {
          E.capability.reject(t);
          this._abortOperatorList({
            intentState: y,
            reason: t instanceof Error ? t : new Error(t)
          });
        } else E.capability.resolve();
        if (this._stats) {
          this._stats.timeEnd("Rendering");
          this._stats.timeEnd("Overall");
          globalThis.Stats?.enabled && globalThis.Stats.add(this.pageNumber, this._stats);
        }
      },
      E = new InternalRenderTask({
        callback: complete,
        params: {
          canvas: e,
          canvasContext: t,
          dependencyTracker: x ? new CanvasDependencyTracker(e, y.operatorList.length, v) : null,
          viewport: i,
          transform: a,
          background: o
        },
        objs: this.objs,
        commonObjs: this.commonObjs,
        annotationCanvasMap: h,
        operatorList: y.operatorList,
        pageIndex: this._pageIndex,
        canvasFactory: this._transport.canvasFactory,
        filterFactory: this._transport.filterFactory,
        useRequestAnimationFrame: !A,
        pdfBug: this._pdfBug,
        pageColors: d,
        enableHWA: this._transport.enableHWA,
        operationsFilter: m
      });
    (y.renderTasks ||= new Set()).add(E);
    const C = E.task;
    Promise.all([y.displayReadyCapability.promise, l]).then(([t, e]) => {
      if (this.destroyed) complete();else {
        this._stats?.time("Rendering");
        if (!(e.renderingIntent & b)) throw new Error("Must use the same `intent`-argument when calling the `PDFPageProxy.render` and `PDFDocumentProxy.getOptionalContentConfig` methods.");
        E.initializeGraphics({
          transparency: t,
          optionalContentConfig: e
        });
        E.operatorListChanged();
      }
    }).catch(complete);
    return C;
  }
  getOperatorList({
    intent: t = "display",
    annotationMode: e = c.ENABLE,
    printAnnotationStorage: i = null,
    isEditing: s = !1
  } = {}) {
    const n = this._transport.getRenderingIntent(t, e, i, s, !0);
    let r,
      a = this._intentStates.get(n.cacheKey);
    if (!a) {
      a = Object.create(null);
      this._intentStates.set(n.cacheKey, a);
    }
    if (!a.opListReadCapability) {
      r = Object.create(null);
      r.operatorListChanged = function operatorListChanged() {
        if (a.operatorList.lastChunk) {
          a.opListReadCapability.resolve(a.operatorList);
          a.renderTasks.delete(r);
        }
      };
      a.opListReadCapability = Promise.withResolvers();
      (a.renderTasks ||= new Set()).add(r);
      a.operatorList = {
        fnArray: [],
        argsArray: [],
        lastChunk: !1,
        separateAnnots: null
      };
      this._stats?.time("Page Request");
      this._pumpOperatorList(n);
    }
    return a.opListReadCapability.promise;
  }
  streamTextContent({
    includeMarkedContent: t = !1,
    disableNormalization: e = !1
  } = {}) {
    return this._transport.messageHandler.sendWithStream("GetTextContent", {
      pageIndex: this._pageIndex,
      includeMarkedContent: !0 === t,
      disableNormalization: !0 === e
    }, {
      highWaterMark: 100,
      size: t => t.items.length
    });
  }
  getTextContent(t = {}) {
    if (this._transport._htmlForXfa) return this.getXfa().then(t => XfaText.textContent(t));
    const e = this.streamTextContent(t);
    return new Promise(function (t, i) {
      const s = e.getReader(),
        n = {
          items: [],
          styles: Object.create(null),
          lang: null
        };
      !function pump() {
        s.read().then(function ({
          value: e,
          done: i
        }) {
          if (i) t(n);else {
            n.lang ??= e.lang;
            Object.assign(n.styles, e.styles);
            n.items.push(...e.items);
            pump();
          }
        }, i);
      }();
    });
  }
  getStructTree() {
    return this._transport.getStructTree(this._pageIndex);
  }
  _destroy() {
    this.destroyed = !0;
    const t = [];
    for (const e of this._intentStates.values()) {
      this._abortOperatorList({
        intentState: e,
        reason: new Error("Page was destroyed."),
        force: !0
      });
      if (!e.opListReadCapability) for (const i of e.renderTasks) {
        t.push(i.completed);
        i.cancel();
      }
    }
    this.objs.clear();
    this.#Tn = !1;
    return Promise.all(t);
  }
  cleanup(t = !1) {
    this.#Tn = !0;
    const e = this.#Dn();
    t && e && (this._stats &&= new StatTimer());
    return e;
  }
  #Dn() {
    if (!this.#Tn || this.destroyed) return !1;
    for (const {
      renderTasks: t,
      operatorList: e
    } of this._intentStates.values()) if (t.size > 0 || !e.lastChunk) return !1;
    this._intentStates.clear();
    this.objs.clear();
    this.#Tn = !1;
    return !0;
  }
  _startRenderPage(t, e) {
    const i = this._intentStates.get(e);
    if (i) {
      this._stats?.timeEnd("Page Request");
      i.displayReadyCapability?.resolve(t);
    }
  }
  _renderPageChunk(t, e) {
    for (let i = 0, s = t.length; i < s; i++) {
      e.operatorList.fnArray.push(t.fnArray[i]);
      e.operatorList.argsArray.push(t.argsArray[i]);
    }
    e.operatorList.lastChunk = t.lastChunk;
    e.operatorList.separateAnnots = t.separateAnnots;
    for (const t of e.renderTasks) t.operatorListChanged();
    t.lastChunk && this.#Dn();
  }
  _pumpOperatorList({
    renderingIntent: t,
    cacheKey: e,
    annotationStorageSerializable: i,
    modifiedIds: s
  }) {
    const {
        map: n,
        transfer: r
      } = i,
      a = this._transport.messageHandler.sendWithStream("GetOperatorList", {
        pageIndex: this._pageIndex,
        intent: t,
        cacheKey: e,
        annotationStorage: n,
        modifiedIds: s
      }, r).getReader(),
      o = this._intentStates.get(e);
    o.streamReader = a;
    const pump = () => {
      a.read().then(({
        value: t,
        done: e
      }) => {
        if (e) o.streamReader = null;else if (!this._transport.destroyed) {
          this._renderPageChunk(t, o);
          pump();
        }
      }, t => {
        o.streamReader = null;
        if (!this._transport.destroyed) {
          if (o.operatorList) {
            o.operatorList.lastChunk = !0;
            for (const t of o.renderTasks) t.operatorListChanged();
            this.#Dn();
          }
          if (o.displayReadyCapability) o.displayReadyCapability.reject(t);else {
            if (!o.opListReadCapability) throw t;
            o.opListReadCapability.reject(t);
          }
        }
      });
    };
    pump();
  }
  _abortOperatorList({
    intentState: t,
    reason: e,
    force: i = !1
  }) {
    if (t.streamReader) {
      if (t.streamReaderCancelTimeout) {
        clearTimeout(t.streamReaderCancelTimeout);
        t.streamReaderCancelTimeout = null;
      }
      if (!i) {
        if (t.renderTasks.size > 0) return;
        if (e instanceof RenderingCancelledException) {
          let i = 100;
          e.extraDelay > 0 && e.extraDelay < 1e3 && (i += e.extraDelay);
          t.streamReaderCancelTimeout = setTimeout(() => {
            t.streamReaderCancelTimeout = null;
            this._abortOperatorList({
              intentState: t,
              reason: e,
              force: !0
            });
          }, i);
          return;
        }
      }
      t.streamReader.cancel(new AbortException(e.message)).catch(() => {});
      t.streamReader = null;
      if (!this._transport.destroyed) {
        for (const [e, i] of this._intentStates) if (i === t) {
          this._intentStates.delete(e);
          break;
        }
        this.cleanup();
      }
    }
  }
  get stats() {
    return this._stats;
  }
}
class PDFWorker {
  #Xs = Promise.withResolvers();
  #Mn = null;
  #Fs = null;
  #kn = null;
  static #Pn = 0;
  static #In = !1;
  static #Fn = new WeakMap();
  static {
    if (t) {
      this.#In = !0;
      GlobalWorkerOptions.workerSrc ||= "./pdf.worker.mjs";
    }
    this._isSameOrigin = (t, e) => {
      const i = URL.parse(t);
      if (!i?.origin || "null" === i.origin) return !1;
      const s = new URL(e, i);
      return i.origin === s.origin;
    };
    this._createCDNWrapper = t => {
      const e = `await import("${t}");`;
      return URL.createObjectURL(new Blob([e], {
        type: "text/javascript"
      }));
    };
    this.fromPort = t => {
      !function deprecated(t) {
        console.log("Deprecated API usage: " + t);
      }("`PDFWorker.fromPort` - please use `PDFWorker.create` instead.");
      if (!t?.port) throw new Error("PDFWorker.fromPort - invalid method signature.");
      return this.create(t);
    };
  }
  constructor({
    name: t = null,
    port: e = null,
    verbosity: i = getVerbosityLevel()
  } = {}) {
    this.name = t;
    this.destroyed = !1;
    this.verbosity = i;
    if (e) {
      if (PDFWorker.#Fn.has(e)) throw new Error("Cannot use more than one PDFWorker per port.");
      PDFWorker.#Fn.set(e, this);
      this.#Rn(e);
    } else this.#Ln();
  }
  get promise() {
    return this.#Xs.promise;
  }
  #Bn() {
    this.#Xs.resolve();
    this.#Mn.send("configure", {
      verbosity: this.verbosity
    });
  }
  get port() {
    return this.#Fs;
  }
  get messageHandler() {
    return this.#Mn;
  }
  #Rn(t) {
    this.#Fs = t;
    this.#Mn = new MessageHandler("main", "worker", t);
    this.#Mn.on("ready", () => {});
    this.#Bn();
  }
  #Ln() {
    if (PDFWorker.#In || PDFWorker.#On) {
      this.#Nn();
      return;
    }
    let {
      workerSrc: t
    } = PDFWorker;
    try {
      PDFWorker._isSameOrigin(window.location, t) || (t = PDFWorker._createCDNWrapper(new URL(t, window.location).href));
      const e = new Worker(t, {
          type: "module"
        }),
        i = new MessageHandler("main", "worker", e),
        terminateEarly = () => {
          s.abort();
          i.destroy();
          e.terminate();
          this.destroyed ? this.#Xs.reject(new Error("Worker was destroyed")) : this.#Nn();
        },
        s = new AbortController();
      e.addEventListener("error", () => {
        this.#kn || terminateEarly();
      }, {
        signal: s.signal
      });
      i.on("test", t => {
        s.abort();
        if (!this.destroyed && t) {
          this.#Mn = i;
          this.#Fs = e;
          this.#kn = e;
          this.#Bn();
        } else terminateEarly();
      });
      i.on("ready", t => {
        s.abort();
        if (this.destroyed) terminateEarly();else try {
          sendTest();
        } catch {
          this.#Nn();
        }
      });
      const sendTest = () => {
        const t = new Uint8Array();
        i.send("test", t, [t.buffer]);
      };
      sendTest();
      return;
    } catch {
      info("The worker has been disabled.");
    }
    this.#Nn();
  }
  #Nn() {
    if (!PDFWorker.#In) {
      warn("Setting up fake worker.");
      PDFWorker.#In = !0;
    }
    PDFWorker._setupFakeWorkerGlobal.then(t => {
      if (this.destroyed) {
        this.#Xs.reject(new Error("Worker was destroyed"));
        return;
      }
      const e = new LoopbackPort();
      this.#Fs = e;
      const i = "fake" + PDFWorker.#Pn++,
        s = new MessageHandler(i + "_worker", i, e);
      t.setup(s, e);
      this.#Mn = new MessageHandler(i, i + "_worker", e);
      this.#Bn();
    }).catch(t => {
      this.#Xs.reject(new Error(`Setting up fake worker failed: "${t.message}".`));
    });
  }
  destroy() {
    this.destroyed = !0;
    this.#kn?.terminate();
    this.#kn = null;
    PDFWorker.#Fn.delete(this.#Fs);
    this.#Fs = null;
    this.#Mn?.destroy();
    this.#Mn = null;
  }
  static create(t) {
    const e = this.#Fn.get(t?.port);
    if (e) {
      if (e._pendingDestroy) throw new Error("PDFWorker.create - the worker is being destroyed.\nPlease remember to await `PDFDocumentLoadingTask.destroy()`-calls.");
      return e;
    }
    return new PDFWorker(t);
  }
  static get workerSrc() {
    if (GlobalWorkerOptions.workerSrc) return GlobalWorkerOptions.workerSrc;
    throw new Error('No "GlobalWorkerOptions.workerSrc" specified.');
  }
  static get #On() {
    try {
      return globalThis.pdfjsWorker?.WorkerMessageHandler || null;
    } catch {
      return null;
    }
  }
  static get _setupFakeWorkerGlobal() {
    return shadow(this, "_setupFakeWorkerGlobal", (async () => {
      if (this.#On) return this.#On;
      return (await import(/*webpackIgnore: true*/
      /*@vite-ignore*/
      this.workerSrc)).WorkerMessageHandler;
    })());
  }
}
class WorkerTransport {
  #Un = new Map();
  #Hn = new Map();
  #zn = new Map();
  #Gn = new Map();
  #Wn = null;
  constructor(t, e, i, s, n, r) {
    this.messageHandler = t;
    this.loadingTask = e;
    this.commonObjs = new PDFObjects();
    this.fontLoader = new FontLoader({
      ownerDocument: s.ownerDocument,
      styleElement: s.styleElement
    });
    this.loadingParams = s.loadingParams;
    this._params = s;
    this.canvasFactory = n.canvasFactory;
    this.filterFactory = n.filterFactory;
    this.cMapReaderFactory = n.cMapReaderFactory;
    this.standardFontDataFactory = n.standardFontDataFactory;
    this.wasmFactory = n.wasmFactory;
    this.destroyed = !1;
    this.destroyCapability = null;
    this._networkStream = i;
    this._fullReader = null;
    this._lastProgress = null;
    this.downloadInfoCapability = Promise.withResolvers();
    this.enableHWA = r;
    this.setupMessageHandler();
  }
  #Vn(t, e = null) {
    const i = this.#Un.get(t);
    if (i) return i;
    const s = this.messageHandler.sendWithPromise(t, e);
    this.#Un.set(t, s);
    return s;
  }
  get annotationStorage() {
    return shadow(this, "annotationStorage", new AnnotationStorage());
  }
  getRenderingIntent(t, e = c.ENABLE, i = null, u = !1, p = !1) {
    let g = n,
      m = X;
    switch (t) {
      case "any":
        g = s;
        break;
      case "display":
        break;
      case "print":
        g = r;
        break;
      default:
        warn(`getRenderingIntent - invalid intent: ${t}`);
    }
    const f = g & r && i instanceof PrintAnnotationStorage ? i : this.annotationStorage;
    switch (e) {
      case c.DISABLE:
        g += l;
        break;
      case c.ENABLE:
        break;
      case c.ENABLE_FORMS:
        g += a;
        break;
      case c.ENABLE_STORAGE:
        g += o;
        m = f.serializable;
        break;
      default:
        warn(`getRenderingIntent - invalid annotationMode: ${e}`);
    }
    u && (g += h);
    p && (g += d);
    const {
      ids: b,
      hash: w
    } = f.modifiedIds;
    return {
      renderingIntent: g,
      cacheKey: [g, m.hash, w].join("_"),
      annotationStorageSerializable: m,
      modifiedIds: b
    };
  }
  destroy() {
    if (this.destroyCapability) return this.destroyCapability.promise;
    this.destroyed = !0;
    this.destroyCapability = Promise.withResolvers();
    this.#Wn?.reject(new Error("Worker was destroyed during onPassword callback"));
    const t = [];
    for (const e of this.#Hn.values()) t.push(e._destroy());
    this.#Hn.clear();
    this.#zn.clear();
    this.#Gn.clear();
    this.hasOwnProperty("annotationStorage") && this.annotationStorage.resetModified();
    const e = this.messageHandler.sendWithPromise("Terminate", null);
    t.push(e);
    Promise.all(t).then(() => {
      this.commonObjs.clear();
      this.fontLoader.clear();
      this.#Un.clear();
      this.filterFactory.destroy();
      TextLayer.cleanup();
      this._networkStream?.cancelAllRequests(new AbortException("Worker was terminated."));
      this.messageHandler?.destroy();
      this.messageHandler = null;
      this.destroyCapability.resolve();
    }, this.destroyCapability.reject);
    return this.destroyCapability.promise;
  }
  setupMessageHandler() {
    const {
      messageHandler: t,
      loadingTask: e
    } = this;
    t.on("GetReader", (t, e) => {
      assert(this._networkStream, "GetReader - no `IPDFStream` instance available.");
      this._fullReader = this._networkStream.getFullReader();
      this._fullReader.onProgress = t => {
        this._lastProgress = {
          loaded: t.loaded,
          total: t.total
        };
      };
      e.onPull = () => {
        this._fullReader.read().then(function ({
          value: t,
          done: i
        }) {
          if (i) e.close();else {
            assert(t instanceof ArrayBuffer, "GetReader - expected an ArrayBuffer.");
            e.enqueue(new Uint8Array(t), 1, [t]);
          }
        }).catch(t => {
          e.error(t);
        });
      };
      e.onCancel = t => {
        this._fullReader.cancel(t);
        e.ready.catch(t => {
          if (!this.destroyed) throw t;
        });
      };
    });
    t.on("ReaderHeadersReady", async t => {
      await this._fullReader.headersReady;
      const {
        isStreamingSupported: i,
        isRangeSupported: s,
        contentLength: n
      } = this._fullReader;
      if (!i || !s) {
        this._lastProgress && e.onProgress?.(this._lastProgress);
        this._fullReader.onProgress = t => {
          e.onProgress?.({
            loaded: t.loaded,
            total: t.total
          });
        };
      }
      return {
        isStreamingSupported: i,
        isRangeSupported: s,
        contentLength: n
      };
    });
    t.on("GetRangeReader", (t, e) => {
      assert(this._networkStream, "GetRangeReader - no `IPDFStream` instance available.");
      const i = this._networkStream.getRangeReader(t.begin, t.end);
      if (i) {
        e.onPull = () => {
          i.read().then(function ({
            value: t,
            done: i
          }) {
            if (i) e.close();else {
              assert(t instanceof ArrayBuffer, "GetRangeReader - expected an ArrayBuffer.");
              e.enqueue(new Uint8Array(t), 1, [t]);
            }
          }).catch(t => {
            e.error(t);
          });
        };
        e.onCancel = t => {
          i.cancel(t);
          e.ready.catch(t => {
            if (!this.destroyed) throw t;
          });
        };
      } else e.close();
    });
    t.on("GetDoc", ({
      pdfInfo: t
    }) => {
      this._numPages = t.numPages;
      this._htmlForXfa = t.htmlForXfa;
      delete t.htmlForXfa;
      e._capability.resolve(new PDFDocumentProxy(t, this));
    });
    t.on("DocException", t => {
      e._capability.reject(wrapReason(t));
    });
    t.on("PasswordRequest", t => {
      this.#Wn = Promise.withResolvers();
      try {
        if (!e.onPassword) throw wrapReason(t);
        const updatePassword = t => {
          t instanceof Error ? this.#Wn.reject(t) : this.#Wn.resolve({
            password: t
          });
        };
        e.onPassword(updatePassword, t.code);
      } catch (t) {
        this.#Wn.reject(t);
      }
      return this.#Wn.promise;
    });
    t.on("DataLoaded", t => {
      e.onProgress?.({
        loaded: t.length,
        total: t.length
      });
      this.downloadInfoCapability.resolve(t);
    });
    t.on("StartRenderPage", t => {
      if (this.destroyed) return;
      this.#Hn.get(t.pageIndex)._startRenderPage(t.transparency, t.cacheKey);
    });
    t.on("commonobj", ([e, i, s]) => {
      if (this.destroyed) return null;
      if (this.commonObjs.has(e)) return null;
      switch (i) {
        case "Font":
          if ("error" in s) {
            const t = s.error;
            warn(`Error during font loading: ${t}`);
            this.commonObjs.resolve(e, t);
            break;
          }
          const n = new FontInfo(s),
            r = this._params.pdfBug && globalThis.FontInspector?.enabled ? (t, e) => globalThis.FontInspector.fontAdded(t, e) : null,
            a = new FontFaceObject(n, r, s.extra, s.charProcOperatorList);
          this.fontLoader.bind(a).catch(() => t.sendWithPromise("FontFallback", {
            id: e
          })).finally(() => {
            !a.fontExtraProperties && a.data && a.clearData();
            this.commonObjs.resolve(e, a);
          });
          break;
        case "CopyLocalImage":
          const {
            imageRef: o
          } = s;
          assert(o, "The imageRef must be defined.");
          for (const t of this.#Hn.values()) for (const [, i] of t.objs) if (i?.ref === o) {
            if (!i.dataLen) return null;
            this.commonObjs.resolve(e, structuredClone(i));
            return i.dataLen;
          }
          break;
        case "FontPath":
        case "Image":
        case "Pattern":
          this.commonObjs.resolve(e, s);
          break;
        default:
          throw new Error(`Got unknown common object type ${i}`);
      }
      return null;
    });
    t.on("obj", ([t, e, i, s]) => {
      if (this.destroyed) return;
      const n = this.#Hn.get(e);
      if (!n.objs.has(t)) if (0 !== n._intentStates.size) switch (i) {
        case "Image":
        case "Pattern":
          n.objs.resolve(t, s);
          break;
        default:
          throw new Error(`Got unknown object type ${i}`);
      } else s?.bitmap?.close();
    });
    t.on("DocProgress", t => {
      this.destroyed || e.onProgress?.({
        loaded: t.loaded,
        total: t.total
      });
    });
    t.on("FetchBinaryData", async t => {
      if (this.destroyed) throw new Error("Worker was destroyed.");
      const e = this[t.type];
      if (!e) throw new Error(`${t.type} not initialized, see the \`useWorkerFetch\` parameter.`);
      return e.fetch(t);
    });
  }
  getData() {
    return this.messageHandler.sendWithPromise("GetData", null);
  }
  saveDocument() {
    this.annotationStorage.size <= 0 && warn("saveDocument called while `annotationStorage` is empty, please use the getData-method instead.");
    const {
      map: t,
      transfer: e
    } = this.annotationStorage.serializable;
    return this.messageHandler.sendWithPromise("SaveDocument", {
      isPureXfa: !!this._htmlForXfa,
      numPages: this._numPages,
      annotationStorage: t,
      filename: this._fullReader?.filename ?? null
    }, e).finally(() => {
      this.annotationStorage.resetModified();
    });
  }
  getPage(t) {
    if (!Number.isInteger(t) || t <= 0 || t > this._numPages) return Promise.reject(new Error("Invalid page request."));
    const e = t - 1,
      i = this.#zn.get(e);
    if (i) return i;
    const s = this.messageHandler.sendWithPromise("GetPage", {
      pageIndex: e
    }).then(i => {
      if (this.destroyed) throw new Error("Transport destroyed");
      i.refStr && this.#Gn.set(i.refStr, t);
      const s = new PDFPageProxy(e, i, this, this._params.pdfBug);
      this.#Hn.set(e, s);
      return s;
    });
    this.#zn.set(e, s);
    return s;
  }
  getPageIndex(t) {
    return isRefProxy(t) ? this.messageHandler.sendWithPromise("GetPageIndex", {
      num: t.num,
      gen: t.gen
    }) : Promise.reject(new Error("Invalid pageIndex request."));
  }
  getAnnotations(t, e) {
    return this.messageHandler.sendWithPromise("GetAnnotations", {
      pageIndex: t,
      intent: e
    });
  }
  getFieldObjects() {
    return this.#Vn("GetFieldObjects");
  }
  hasJSActions() {
    return this.#Vn("HasJSActions");
  }
  getCalculationOrderIds() {
    return this.messageHandler.sendWithPromise("GetCalculationOrderIds", null);
  }
  getDestinations() {
    return this.messageHandler.sendWithPromise("GetDestinations", null);
  }
  getDestination(t) {
    return "string" != typeof t ? Promise.reject(new Error("Invalid destination request.")) : this.messageHandler.sendWithPromise("GetDestination", {
      id: t
    });
  }
  getPageLabels() {
    return this.messageHandler.sendWithPromise("GetPageLabels", null);
  }
  getPageLayout() {
    return this.messageHandler.sendWithPromise("GetPageLayout", null);
  }
  getPageMode() {
    return this.messageHandler.sendWithPromise("GetPageMode", null);
  }
  getViewerPreferences() {
    return this.messageHandler.sendWithPromise("GetViewerPreferences", null);
  }
  getOpenAction() {
    return this.messageHandler.sendWithPromise("GetOpenAction", null);
  }
  getAttachments() {
    return this.messageHandler.sendWithPromise("GetAttachments", null);
  }
  getAnnotationsByType(t, e) {
    return this.messageHandler.sendWithPromise("GetAnnotationsByType", {
      types: t,
      pageIndexesToSkip: e
    });
  }
  getDocJSActions() {
    return this.#Vn("GetDocJSActions");
  }
  getPageJSActions(t) {
    return this.messageHandler.sendWithPromise("GetPageJSActions", {
      pageIndex: t
    });
  }
  getStructTree(t) {
    return this.messageHandler.sendWithPromise("GetStructTree", {
      pageIndex: t
    });
  }
  getOutline() {
    return this.messageHandler.sendWithPromise("GetOutline", null);
  }
  getOptionalContentConfig(t) {
    return this.#Vn("GetOptionalContentConfig").then(e => new OptionalContentConfig(e, t));
  }
  getPermissions() {
    return this.messageHandler.sendWithPromise("GetPermissions", null);
  }
  getMetadata() {
    const t = "GetMetadata",
      e = this.#Un.get(t);
    if (e) return e;
    const i = this.messageHandler.sendWithPromise(t, null).then(t => ({
      info: t[0],
      metadata: t[1] ? new Metadata(t[1]) : null,
      contentDispositionFilename: this._fullReader?.filename ?? null,
      contentLength: this._fullReader?.contentLength ?? null
    }));
    this.#Un.set(t, i);
    return i;
  }
  getMarkInfo() {
    return this.messageHandler.sendWithPromise("GetMarkInfo", null);
  }
  async startCleanup(t = !1) {
    if (!this.destroyed) {
      await this.messageHandler.sendWithPromise("Cleanup", null);
      for (const t of this.#Hn.values()) {
        if (!t.cleanup()) throw new Error(`startCleanup: Page ${t.pageNumber} is currently rendering.`);
      }
      this.commonObjs.clear();
      t || this.fontLoader.clear();
      this.#Un.clear();
      this.filterFactory.destroy(!0);
      TextLayer.cleanup();
    }
  }
  cachedPageNumber(t) {
    if (!isRefProxy(t)) return null;
    const e = 0 === t.gen ? `${t.num}R` : `${t.num}R${t.gen}`;
    return this.#Gn.get(e) ?? null;
  }
}
class RenderTask {
  #$n = null;
  onContinue = null;
  onError = null;
  constructor(t) {
    this.#$n = t;
  }
  get promise() {
    return this.#$n.capability.promise;
  }
  cancel(t = 0) {
    this.#$n.cancel(null, t);
  }
  get separateAnnots() {
    const {
      separateAnnots: t
    } = this.#$n.operatorList;
    if (!t) return !1;
    const {
      annotationCanvasMap: e
    } = this.#$n;
    return t.form || t.canvas && e?.size > 0;
  }
}
class InternalRenderTask {
  #jn = null;
  static #qn = new WeakSet();
  constructor({
    callback: t,
    params: e,
    objs: i,
    commonObjs: s,
    annotationCanvasMap: n,
    operatorList: r,
    pageIndex: a,
    canvasFactory: o,
    filterFactory: l,
    useRequestAnimationFrame: h = !1,
    pdfBug: d = !1,
    pageColors: c = null,
    enableHWA: u = !1,
    operationsFilter: p = null
  }) {
    this.callback = t;
    this.params = e;
    this.objs = i;
    this.commonObjs = s;
    this.annotationCanvasMap = n;
    this.operatorListIdx = null;
    this.operatorList = r;
    this._pageIndex = a;
    this.canvasFactory = o;
    this.filterFactory = l;
    this._pdfBug = d;
    this.pageColors = c;
    this.running = !1;
    this.graphicsReadyCallback = null;
    this.graphicsReady = !1;
    this._useRequestAnimationFrame = !0 === h && "undefined" != typeof window;
    this.cancelled = !1;
    this.capability = Promise.withResolvers();
    this.task = new RenderTask(this);
    this._cancelBound = this.cancel.bind(this);
    this._continueBound = this._continue.bind(this);
    this._scheduleNextBound = this._scheduleNext.bind(this);
    this._nextBound = this._next.bind(this);
    this._canvas = e.canvas;
    this._canvasContext = e.canvas ? null : e.canvasContext;
    this._enableHWA = u;
    this._dependencyTracker = e.dependencyTracker;
    this._operationsFilter = p;
  }
  get completed() {
    return this.capability.promise.catch(function () {});
  }
  initializeGraphics({
    transparency: t = !1,
    optionalContentConfig: e
  }) {
    if (this.cancelled) return;
    if (this._canvas) {
      if (InternalRenderTask.#qn.has(this._canvas)) throw new Error("Cannot use the same canvas during multiple render() operations. Use different canvas or ensure previous operations were cancelled or completed.");
      InternalRenderTask.#qn.add(this._canvas);
    }
    if (this._pdfBug && globalThis.StepperManager?.enabled) {
      this.stepper = globalThis.StepperManager.create(this._pageIndex);
      this.stepper.init(this.operatorList);
      this.stepper.nextBreakPoint = this.stepper.getNextBreakPoint();
    }
    const {
        viewport: i,
        transform: s,
        background: n,
        dependencyTracker: r
      } = this.params,
      a = this._canvasContext || this._canvas.getContext("2d", {
        alpha: !1,
        willReadFrequently: !this._enableHWA
      });
    this.gfx = new CanvasGraphics(a, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
      optionalContentConfig: e
    }, this.annotationCanvasMap, this.pageColors, r);
    this.gfx.beginDrawing({
      transform: s,
      viewport: i,
      transparency: t,
      background: n
    });
    this.operatorListIdx = 0;
    this.graphicsReady = !0;
    this.graphicsReadyCallback?.();
  }
  cancel(t = null, e = 0) {
    this.running = !1;
    this.cancelled = !0;
    this.gfx?.endDrawing();
    if (this.#jn) {
      window.cancelAnimationFrame(this.#jn);
      this.#jn = null;
    }
    InternalRenderTask.#qn.delete(this._canvas);
    t ||= new RenderingCancelledException(`Rendering cancelled, page ${this._pageIndex + 1}`, e);
    this.callback(t);
    this.task.onError?.(t);
  }
  operatorListChanged() {
    if (this.graphicsReady) {
      this.gfx.dependencyTracker?.growOperationsCount(this.operatorList.fnArray.length);
      this.stepper?.updateOperatorList(this.operatorList);
      this.running || this._continue();
    } else this.graphicsReadyCallback ||= this._continueBound;
  }
  _continue() {
    this.running = !0;
    this.cancelled || (this.task.onContinue ? this.task.onContinue(this._scheduleNextBound) : this._scheduleNext());
  }
  _scheduleNext() {
    this._useRequestAnimationFrame ? this.#jn = window.requestAnimationFrame(() => {
      this.#jn = null;
      this._nextBound().catch(this._cancelBound);
    }) : Promise.resolve().then(this._nextBound).catch(this._cancelBound);
  }
  async _next() {
    if (!this.cancelled) {
      this.operatorListIdx = this.gfx.executeOperatorList(this.operatorList, this.operatorListIdx, this._continueBound, this.stepper, this._operationsFilter);
      if (this.operatorListIdx === this.operatorList.argsArray.length) {
        this.running = !1;
        if (this.operatorList.lastChunk) {
          this.gfx.endDrawing();
          InternalRenderTask.#qn.delete(this._canvas);
          this.callback();
        }
      }
    }
  }
}
const Ft = "5.4.296",
  Rt = "f56dc8601";