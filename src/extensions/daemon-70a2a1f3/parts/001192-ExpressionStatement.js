PDFWorker = class _PDFWorker {
      #capability = Promise.withResolvers();
      #messageHandler = null;
      #port = null;
      #webWorker = null;
      static #fakeWorkerId = 0;
      static #isWorkerDisabled = false;
      static #workerPorts = new WeakMap();
      static {
        if (isNodeJS) {
          this.#isWorkerDisabled = true;
          GlobalWorkerOptions.workerSrc ||= "./pdf.worker.mjs";
        }
        this._isSameOrigin = (baseUrl, otherUrl) => {
          const base = URL.parse(baseUrl);
          if (!base?.origin || base.origin === "null") {
            return false;
          }
          const other = new URL(otherUrl, base);
          return base.origin === other.origin;
        };
        this._createCDNWrapper = url2 => {
          const wrapper = `await import("${url2}");`;
          return URL.createObjectURL(new Blob([wrapper], {
            type: "text/javascript"
          }));
        };
        this.fromPort = params => {
          deprecated("`PDFWorker.fromPort` - please use `PDFWorker.create` instead.");
          if (!params?.port) {
            throw new Error("PDFWorker.fromPort - invalid method signature.");
          }
          return this.create(params);
        };
      }
      constructor({
        name: name17 = null,
        port = null,
        verbosity: verbosity2 = getVerbosityLevel()
      } = {}) {
        this.name = name17;
        this.destroyed = false;
        this.verbosity = verbosity2;
        if (port) {
          if (_PDFWorker.#workerPorts.has(port)) {
            throw new Error("Cannot use more than one PDFWorker per port.");
          }
          _PDFWorker.#workerPorts.set(port, this);
          this.#initializeFromPort(port);
        } else {
          this.#initialize();
        }
      }
      get promise() {
        return this.#capability.promise;
      }
      #resolve() {
        this.#capability.resolve();
        this.#messageHandler.send("configure", {
          verbosity: this.verbosity
        });
      }
      get port() {
        return this.#port;
      }
      get messageHandler() {
        return this.#messageHandler;
      }
      #initializeFromPort(port) {
        this.#port = port;
        this.#messageHandler = new MessageHandler("main", "worker", port);
        this.#messageHandler.on("ready", () => {});
        this.#resolve();
      }
      #initialize() {
        if (_PDFWorker.#isWorkerDisabled || _PDFWorker.#mainThreadWorkerMessageHandler) {
          this.#setupFakeWorker();
          return;
        }
        let {
          workerSrc
        } = _PDFWorker;
        try {
          if (!_PDFWorker._isSameOrigin(window.location, workerSrc)) {
            workerSrc = _PDFWorker._createCDNWrapper(new URL(workerSrc, window.location).href);
          }
          const worker = new Worker(workerSrc, {
            type: "module"
          });
          const messageHandler = new MessageHandler("main", "worker", worker);
          const terminateEarly = () => {
            ac.abort();
            messageHandler.destroy();
            worker.terminate();
            if (this.destroyed) {
              this.#capability.reject(new Error("Worker was destroyed"));
            } else {
              this.#setupFakeWorker();
            }
          };
          const ac = new AbortController();
          worker.addEventListener("error", () => {
            if (!this.#webWorker) {
              terminateEarly();
            }
          }, {
            signal: ac.signal
          });
          messageHandler.on("test", data => {
            ac.abort();
            if (this.destroyed || !data) {
              terminateEarly();
              return;
            }
            this.#messageHandler = messageHandler;
            this.#port = worker;
            this.#webWorker = worker;
            this.#resolve();
          });
          messageHandler.on("ready", data => {
            ac.abort();
            if (this.destroyed) {
              terminateEarly();
              return;
            }
            try {
              sendTest();
            } catch {
              this.#setupFakeWorker();
            }
          });
          const sendTest = () => {
            const testObj = new Uint8Array();
            messageHandler.send("test", testObj, [testObj.buffer]);
          };
          sendTest();
          return;
        } catch {
          info("The worker has been disabled.");
        }
        this.#setupFakeWorker();
      }
      #setupFakeWorker() {
        if (!_PDFWorker.#isWorkerDisabled) {
          warn("Setting up fake worker.");
          _PDFWorker.#isWorkerDisabled = true;
        }
        _PDFWorker._setupFakeWorkerGlobal.then(WorkerMessageHandler => {
          if (this.destroyed) {
            this.#capability.reject(new Error("Worker was destroyed"));
            return;
          }
          const port = new LoopbackPort();
          this.#port = port;
          const id = `fake${_PDFWorker.#fakeWorkerId++}`;
          const workerHandler = new MessageHandler(id + "_worker", id, port);
          WorkerMessageHandler.setup(workerHandler, port);
          this.#messageHandler = new MessageHandler(id, id + "_worker", port);
          this.#resolve();
        }).catch(reason => {
          this.#capability.reject(new Error(`Setting up fake worker failed: "${reason.message}".`));
        });
      }
      destroy() {
        this.destroyed = true;
        this.#webWorker?.terminate();
        this.#webWorker = null;
        _PDFWorker.#workerPorts.delete(this.#port);
        this.#port = null;
        this.#messageHandler?.destroy();
        this.#messageHandler = null;
      }
      static create(params) {
        const cachedPort = this.#workerPorts.get(params?.port);
        if (cachedPort) {
          if (cachedPort._pendingDestroy) {
            throw new Error("PDFWorker.create - the worker is being destroyed.\nPlease remember to await `PDFDocumentLoadingTask.destroy()`-calls.");
          }
          return cachedPort;
        }
        return new _PDFWorker(params);
      }
      static get workerSrc() {
        if (GlobalWorkerOptions.workerSrc) {
          return GlobalWorkerOptions.workerSrc;
        }
        throw new Error('No "GlobalWorkerOptions.workerSrc" specified.');
      }
      static get #mainThreadWorkerMessageHandler() {
        try {
          return globalThis.pdfjsWorker?.WorkerMessageHandler || null;
        } catch {
          return null;
        }
      }
      static get _setupFakeWorkerGlobal() {
        const loader2 = async () => {
          if (this.#mainThreadWorkerMessageHandler) {
            return this.#mainThreadWorkerMessageHandler;
          }
          const worker = await import(this.workerSrc);
          return worker.WorkerMessageHandler;
        };
        return shadow(this, "_setupFakeWorkerGlobal", loader2());
      }
    };
    WorkerTransport = class {
      #methodPromises = new Map();
      #pageCache = new Map();
      #pagePromises = new Map();
      #pageRefCache = new Map();
      #passwordCapability = null;
      constructor(messageHandler, loadingTask, networkStream, params, factory, enableHWA) {
        this.messageHandler = messageHandler;
        this.loadingTask = loadingTask;
        this.commonObjs = new PDFObjects();
        this.fontLoader = new FontLoader({
          ownerDocument: params.ownerDocument,
          styleElement: params.styleElement
        });
        this.loadingParams = params.loadingParams;
        this._params = params;
        this.canvasFactory = factory.canvasFactory;
        this.filterFactory = factory.filterFactory;
        this.cMapReaderFactory = factory.cMapReaderFactory;
        this.standardFontDataFactory = factory.standardFontDataFactory;
        this.wasmFactory = factory.wasmFactory;
        this.destroyed = false;
        this.destroyCapability = null;
        this._networkStream = networkStream;
        this._fullReader = null;
        this._lastProgress = null;
        this.downloadInfoCapability = Promise.withResolvers();
        this.enableHWA = enableHWA;
        this.setupMessageHandler();
      }
      #cacheSimpleMethod(name17, data = null) {
        const cachedPromise = this.#methodPromises.get(name17);
        if (cachedPromise) {
          return cachedPromise;
        }
        const promise = this.messageHandler.sendWithPromise(name17, data);
        this.#methodPromises.set(name17, promise);
        return promise;
      }
      get annotationStorage() {
        return shadow(this, "annotationStorage", new AnnotationStorage());
      }
      getRenderingIntent(intent, annotationMode = AnnotationMode.ENABLE, printAnnotationStorage = null, isEditing = false, isOpList = false) {
        let renderingIntent = RenderingIntentFlag.DISPLAY;
        let annotationStorageSerializable = SerializableEmpty;
        switch (intent) {
          case "any":
            renderingIntent = RenderingIntentFlag.ANY;
            break;
          case "display":
            break;
          case "print":
            renderingIntent = RenderingIntentFlag.PRINT;
            break;
          default:
            warn(`getRenderingIntent - invalid intent: ${intent}`);
        }
        const annotationStorage = renderingIntent & RenderingIntentFlag.PRINT && printAnnotationStorage instanceof PrintAnnotationStorage ? printAnnotationStorage : this.annotationStorage;
        switch (annotationMode) {
          case AnnotationMode.DISABLE:
            renderingIntent += RenderingIntentFlag.ANNOTATIONS_DISABLE;
            break;
          case AnnotationMode.ENABLE:
            break;
          case AnnotationMode.ENABLE_FORMS:
            renderingIntent += RenderingIntentFlag.ANNOTATIONS_FORMS;
            break;
          case AnnotationMode.ENABLE_STORAGE:
            renderingIntent += RenderingIntentFlag.ANNOTATIONS_STORAGE;
            annotationStorageSerializable = annotationStorage.serializable;
            break;
          default:
            warn(`getRenderingIntent - invalid annotationMode: ${annotationMode}`);
        }
        if (isEditing) {
          renderingIntent += RenderingIntentFlag.IS_EDITING;
        }
        if (isOpList) {
          renderingIntent += RenderingIntentFlag.OPLIST;
        }
        const {
          ids: modifiedIds,
          hash: modifiedIdsHash
        } = annotationStorage.modifiedIds;
        const cacheKeyBuf = [renderingIntent, annotationStorageSerializable.hash, modifiedIdsHash];
        return {
          renderingIntent,
          cacheKey: cacheKeyBuf.join("_"),
          annotationStorageSerializable,
          modifiedIds
        };
      }
      destroy() {
        if (this.destroyCapability) {
          return this.destroyCapability.promise;
        }
        this.destroyed = true;
        this.destroyCapability = Promise.withResolvers();
        this.#passwordCapability?.reject(new Error("Worker was destroyed during onPassword callback"));
        const waitOn = [];
        for (const page of this.#pageCache.values()) {
          waitOn.push(page._destroy());
        }
        this.#pageCache.clear();
        this.#pagePromises.clear();
        this.#pageRefCache.clear();
        if (this.hasOwnProperty("annotationStorage")) {
          this.annotationStorage.resetModified();
        }
        const terminated = this.messageHandler.sendWithPromise("Terminate", null);
        waitOn.push(terminated);
        Promise.all(waitOn).then(() => {
          this.commonObjs.clear();
          this.fontLoader.clear();
          this.#methodPromises.clear();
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
          messageHandler,
          loadingTask
        } = this;
        messageHandler.on("GetReader", (data, sink) => {
          assert3(this._networkStream, "GetReader - no `IPDFStream` instance available.");
          this._fullReader = this._networkStream.getFullReader();
          this._fullReader.onProgress = evt => {
            this._lastProgress = {
              loaded: evt.loaded,
              total: evt.total
            };
          };
          sink.onPull = () => {
            this._fullReader.read().then(function ({
              value,
              done
            }) {
              if (done) {
                sink.close();
                return;
              }
              assert3(value instanceof ArrayBuffer, "GetReader - expected an ArrayBuffer.");
              sink.enqueue(new Uint8Array(value), 1, [value]);
            }).catch(reason => {
              sink.error(reason);
            });
          };
          sink.onCancel = reason => {
            this._fullReader.cancel(reason);
            sink.ready.catch(readyReason => {
              if (this.destroyed) {
                return;
              }
              throw readyReason;
            });
          };
        });
        messageHandler.on("ReaderHeadersReady", async data => {
          await this._fullReader.headersReady;
          const {
            isStreamingSupported,
            isRangeSupported,
            contentLength
          } = this._fullReader;
          if (!isStreamingSupported || !isRangeSupported) {
            if (this._lastProgress) {
              loadingTask.onProgress?.(this._lastProgress);
            }
            this._fullReader.onProgress = evt => {
              loadingTask.onProgress?.({
                loaded: evt.loaded,
                total: evt.total
              });
            };
          }
          return {
            isStreamingSupported,
            isRangeSupported,
            contentLength
          };
        });
        messageHandler.on("GetRangeReader", (data, sink) => {
          assert3(this._networkStream, "GetRangeReader - no `IPDFStream` instance available.");
          const rangeReader = this._networkStream.getRangeReader(data.begin, data.end);
          if (!rangeReader) {
            sink.close();
            return;
          }
          sink.onPull = () => {
            rangeReader.read().then(function ({
              value,
              done
            }) {
              if (done) {
                sink.close();
                return;
              }
              assert3(value instanceof ArrayBuffer, "GetRangeReader - expected an ArrayBuffer.");
              sink.enqueue(new Uint8Array(value), 1, [value]);
            }).catch(reason => {
              sink.error(reason);
            });
          };
          sink.onCancel = reason => {
            rangeReader.cancel(reason);
            sink.ready.catch(readyReason => {
              if (this.destroyed) {
                return;
              }
              throw readyReason;
            });
          };
        });
        messageHandler.on("GetDoc", ({
          pdfInfo
        }) => {
          this._numPages = pdfInfo.numPages;
          this._htmlForXfa = pdfInfo.htmlForXfa;
          delete pdfInfo.htmlForXfa;
          loadingTask._capability.resolve(new PDFDocumentProxy(pdfInfo, this));
        });
        messageHandler.on("DocException", ex => {
          loadingTask._capability.reject(wrapReason(ex));
        });
        messageHandler.on("PasswordRequest", ex => {
          this.#passwordCapability = Promise.withResolvers();
          try {
            if (!loadingTask.onPassword) {
              throw wrapReason(ex);
            }
            const updatePassword = password => {
              if (password instanceof Error) {
                this.#passwordCapability.reject(password);
              } else {
                this.#passwordCapability.resolve({
                  password
                });
              }
            };
            loadingTask.onPassword(updatePassword, ex.code);
          } catch (err) {
            this.#passwordCapability.reject(err);
          }
          return this.#passwordCapability.promise;
        });
        messageHandler.on("DataLoaded", data => {
          loadingTask.onProgress?.({
            loaded: data.length,
            total: data.length
          });
          this.downloadInfoCapability.resolve(data);
        });
        messageHandler.on("StartRenderPage", data => {
          if (this.destroyed) {
            return;
          }
          const page = this.#pageCache.get(data.pageIndex);
          page._startRenderPage(data.transparency, data.cacheKey);
        });
        messageHandler.on("commonobj", ([id, type2, exportedData]) => {
          if (this.destroyed) {
            return null;
          }
          if (this.commonObjs.has(id)) {
            return null;
          }
          switch (type2) {
            case "Font":
              if ("error" in exportedData) {
                const exportedError = exportedData.error;
                warn(`Error during font loading: ${exportedError}`);
                this.commonObjs.resolve(id, exportedError);
                break;
              }
              const fontData = new FontInfo(exportedData);
              const inspectFont = this._params.pdfBug && globalThis.FontInspector?.enabled ? (font2, url2) => globalThis.FontInspector.fontAdded(font2, url2) : null;
              const font = new FontFaceObject(fontData, inspectFont, exportedData.extra, exportedData.charProcOperatorList);
              this.fontLoader.bind(font).catch(() => messageHandler.sendWithPromise("FontFallback", {
                id
              })).finally(() => {
                if (!font.fontExtraProperties && font.data) {
                  font.clearData();
                }
                this.commonObjs.resolve(id, font);
              });
              break;
            case "CopyLocalImage":
              const {
                imageRef
              } = exportedData;
              assert3(imageRef, "The imageRef must be defined.");
              for (const pageProxy of this.#pageCache.values()) {
                for (const [, data] of pageProxy.objs) {
                  if (data?.ref !== imageRef) {
                    continue;
                  }
                  if (!data.dataLen) {
                    return null;
                  }
                  this.commonObjs.resolve(id, structuredClone(data));
                  return data.dataLen;
                }
              }
              break;
            case "FontPath":
            case "Image":
            case "Pattern":
              this.commonObjs.resolve(id, exportedData);
              break;
            default:
              throw new Error(`Got unknown common object type ${type2}`);
          }
          return null;
        });
        messageHandler.on("obj", ([id, pageIndex, type2, imageData]) => {
          if (this.destroyed) {
            return;
          }
          const pageProxy = this.#pageCache.get(pageIndex);
          if (pageProxy.objs.has(id)) {
            return;
          }
          if (pageProxy._intentStates.size === 0) {
            imageData?.bitmap?.close();
            return;
          }
          switch (type2) {
            case "Image":
            case "Pattern":
              pageProxy.objs.resolve(id, imageData);
              break;
            default:
              throw new Error(`Got unknown object type ${type2}`);
          }
        });
        messageHandler.on("DocProgress", data => {
          if (this.destroyed) {
            return;
          }
          loadingTask.onProgress?.({
            loaded: data.loaded,
            total: data.total
          });
        });
        messageHandler.on("FetchBinaryData", async data => {
          if (this.destroyed) {
            throw new Error("Worker was destroyed.");
          }
          const factory = this[data.type];
          if (!factory) {
            throw new Error(`${data.type} not initialized, see the \`useWorkerFetch\` parameter.`);
          }
          return factory.fetch(data);
        });
      }
      getData() {
        return this.messageHandler.sendWithPromise("GetData", null);
      }
      saveDocument() {
        if (this.annotationStorage.size <= 0) {
          warn("saveDocument called while `annotationStorage` is empty, please use the getData-method instead.");
        }
        const {
          map: map4,
          transfer
        } = this.annotationStorage.serializable;
        return this.messageHandler.sendWithPromise("SaveDocument", {
          isPureXfa: !!this._htmlForXfa,
          numPages: this._numPages,
          annotationStorage: map4,
          filename: this._fullReader?.filename ?? null
        }, transfer).finally(() => {
          this.annotationStorage.resetModified();
        });
      }
      getPage(pageNumber) {
        if (!Number.isInteger(pageNumber) || pageNumber <= 0 || pageNumber > this._numPages) {
          return Promise.reject(new Error("Invalid page request."));
        }
        const pageIndex = pageNumber - 1,
          cachedPromise = this.#pagePromises.get(pageIndex);
        if (cachedPromise) {
          return cachedPromise;
        }
        const promise = this.messageHandler.sendWithPromise("GetPage", {
          pageIndex
        }).then(pageInfo => {
          if (this.destroyed) {
            throw new Error("Transport destroyed");
          }
          if (pageInfo.refStr) {
            this.#pageRefCache.set(pageInfo.refStr, pageNumber);
          }
          const page = new PDFPageProxy(pageIndex, pageInfo, this, this._params.pdfBug);
          this.#pageCache.set(pageIndex, page);
          return page;
        });
        this.#pagePromises.set(pageIndex, promise);
        return promise;
      }
      getPageIndex(ref) {
        if (!isRefProxy(ref)) {
          return Promise.reject(new Error("Invalid pageIndex request."));
        }
        return this.messageHandler.sendWithPromise("GetPageIndex", {
          num: ref.num,
          gen: ref.gen
        });
      }
      getAnnotations(pageIndex, intent) {
        return this.messageHandler.sendWithPromise("GetAnnotations", {
          pageIndex,
          intent
        });
      }
      getFieldObjects() {
        return this.#cacheSimpleMethod("GetFieldObjects");
      }
      hasJSActions() {
        return this.#cacheSimpleMethod("HasJSActions");
      }
      getCalculationOrderIds() {
        return this.messageHandler.sendWithPromise("GetCalculationOrderIds", null);
      }
      getDestinations() {
        return this.messageHandler.sendWithPromise("GetDestinations", null);
      }
      getDestination(id) {
        if (typeof id !== "string") {
          return Promise.reject(new Error("Invalid destination request."));
        }
        return this.messageHandler.sendWithPromise("GetDestination", {
          id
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
      getAnnotationsByType(types3, pageIndexesToSkip) {
        return this.messageHandler.sendWithPromise("GetAnnotationsByType", {
          types: types3,
          pageIndexesToSkip
        });
      }
      getDocJSActions() {
        return this.#cacheSimpleMethod("GetDocJSActions");
      }
      getPageJSActions(pageIndex) {
        return this.messageHandler.sendWithPromise("GetPageJSActions", {
          pageIndex
        });
      }
      getStructTree(pageIndex) {
        return this.messageHandler.sendWithPromise("GetStructTree", {
          pageIndex
        });
      }
      getOutline() {
        return this.messageHandler.sendWithPromise("GetOutline", null);
      }
      getOptionalContentConfig(renderingIntent) {
        return this.#cacheSimpleMethod("GetOptionalContentConfig").then(data => new OptionalContentConfig(data, renderingIntent));
      }
      getPermissions() {
        return this.messageHandler.sendWithPromise("GetPermissions", null);
      }
      getMetadata() {
        const name17 = "GetMetadata",
          cachedPromise = this.#methodPromises.get(name17);
        if (cachedPromise) {
          return cachedPromise;
        }
        const promise = this.messageHandler.sendWithPromise(name17, null).then(results => ({
          info: results[0],
          metadata: results[1] ? new Metadata2(results[1]) : null,
          contentDispositionFilename: this._fullReader?.filename ?? null,
          contentLength: this._fullReader?.contentLength ?? null
        }));
        this.#methodPromises.set(name17, promise);
        return promise;
      }
      getMarkInfo() {
        return this.messageHandler.sendWithPromise("GetMarkInfo", null);
      }
      async startCleanup(keepLoadedFonts = false) {
        if (this.destroyed) {
          return;
        }
        await this.messageHandler.sendWithPromise("Cleanup", null);
        for (const page of this.#pageCache.values()) {
          const cleanupSuccessful = page.cleanup();
          if (!cleanupSuccessful) {
            throw new Error(`startCleanup: Page ${page.pageNumber} is currently rendering.`);
          }
        }
        this.commonObjs.clear();
        if (!keepLoadedFonts) {
          this.fontLoader.clear();
        }
        this.#methodPromises.clear();
        this.filterFactory.destroy(true);
        TextLayer.cleanup();
      }
      cachedPageNumber(ref) {
        if (!isRefProxy(ref)) {
          return null;
        }
        const refStr = ref.gen === 0 ? `${ref.num}R` : `${ref.num}R${ref.gen}`;
        return this.#pageRefCache.get(refStr) ?? null;
      }
    };
    RenderTask = class {
      #internalRenderTask = null;
      onContinue = null;
      onError = null;
      constructor(internalRenderTask) {
        this.#internalRenderTask = internalRenderTask;
      }
      get promise() {
        return this.#internalRenderTask.capability.promise;
      }
      cancel(extraDelay = 0) {
        this.#internalRenderTask.cancel(null, extraDelay);
      }
      get separateAnnots() {
        const {
          separateAnnots
        } = this.#internalRenderTask.operatorList;
        if (!separateAnnots) {
          return false;
        }
        const {
          annotationCanvasMap
        } = this.#internalRenderTask;
        return separateAnnots.form || separateAnnots.canvas && annotationCanvasMap?.size > 0;
      }
    };
    InternalRenderTask = class _InternalRenderTask {
      #rAF = null;
      static #canvasInUse = new WeakSet();
      constructor({
        callback,
        params,
        objs,
        commonObjs,
        annotationCanvasMap,
        operatorList,
        pageIndex,
        canvasFactory,
        filterFactory,
        useRequestAnimationFrame = false,
        pdfBug = false,
        pageColors = null,
        enableHWA = false,
        operationsFilter = null
      }) {
        this.callback = callback;
        this.params = params;
        this.objs = objs;
        this.commonObjs = commonObjs;
        this.annotationCanvasMap = annotationCanvasMap;
        this.operatorListIdx = null;
        this.operatorList = operatorList;
        this._pageIndex = pageIndex;
        this.canvasFactory = canvasFactory;
        this.filterFactory = filterFactory;
        this._pdfBug = pdfBug;
        this.pageColors = pageColors;
        this.running = false;
        this.graphicsReadyCallback = null;
        this.graphicsReady = false;
        this._useRequestAnimationFrame = useRequestAnimationFrame === true && typeof window !== "undefined";
        this.cancelled = false;
        this.capability = Promise.withResolvers();
        this.task = new RenderTask(this);
        this._cancelBound = this.cancel.bind(this);
        this._continueBound = this._continue.bind(this);
        this._scheduleNextBound = this._scheduleNext.bind(this);
        this._nextBound = this._next.bind(this);
        this._canvas = params.canvas;
        this._canvasContext = params.canvas ? null : params.canvasContext;
        this._enableHWA = enableHWA;
        this._dependencyTracker = params.dependencyTracker;
        this._operationsFilter = operationsFilter;
      }
      get completed() {
        return this.capability.promise.catch(function () {});
      }
      initializeGraphics({
        transparency = false,
        optionalContentConfig
      }) {
        if (this.cancelled) {
          return;
        }
        if (this._canvas) {
          if (_InternalRenderTask.#canvasInUse.has(this._canvas)) {
            throw new Error("Cannot use the same canvas during multiple render() operations. Use different canvas or ensure previous operations were cancelled or completed.");
          }
          _InternalRenderTask.#canvasInUse.add(this._canvas);
        }
        if (this._pdfBug && globalThis.StepperManager?.enabled) {
          this.stepper = globalThis.StepperManager.create(this._pageIndex);
          this.stepper.init(this.operatorList);
          this.stepper.nextBreakPoint = this.stepper.getNextBreakPoint();
        }
        const {
          viewport,
          transform: transform2,
          background,
          dependencyTracker
        } = this.params;
        const canvasContext = this._canvasContext || this._canvas.getContext("2d", {
          alpha: false,
          willReadFrequently: !this._enableHWA
        });
        this.gfx = new CanvasGraphics(canvasContext, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
          optionalContentConfig
        }, this.annotationCanvasMap, this.pageColors, dependencyTracker);
        this.gfx.beginDrawing({
          transform: transform2,
          viewport,
          transparency,
          background
        });
        this.operatorListIdx = 0;
        this.graphicsReady = true;
        this.graphicsReadyCallback?.();
      }
      cancel(error3 = null, extraDelay = 0) {
        this.running = false;
        this.cancelled = true;
        this.gfx?.endDrawing();
        if (this.#rAF) {
          window.cancelAnimationFrame(this.#rAF);
          this.#rAF = null;
        }
        _InternalRenderTask.#canvasInUse.delete(this._canvas);
        error3 ||= new RenderingCancelledException(`Rendering cancelled, page ${this._pageIndex + 1}`, extraDelay);
        this.callback(error3);
        this.task.onError?.(error3);
      }
      operatorListChanged() {
        if (!this.graphicsReady) {
          this.graphicsReadyCallback ||= this._continueBound;
          return;
        }
        this.gfx.dependencyTracker?.growOperationsCount(this.operatorList.fnArray.length);
        this.stepper?.updateOperatorList(this.operatorList);
        if (this.running) {
          return;
        }
        this._continue();
      }
      _continue() {
        this.running = true;
        if (this.cancelled) {
          return;
        }
        if (this.task.onContinue) {
          this.task.onContinue(this._scheduleNextBound);
        } else {
          this._scheduleNext();
        }
      }
      _scheduleNext() {
        if (this._useRequestAnimationFrame) {
          this.#rAF = window.requestAnimationFrame(() => {
            this.#rAF = null;
            this._nextBound().catch(this._cancelBound);
          });
        } else {
          Promise.resolve().then(this._nextBound).catch(this._cancelBound);
        }
      }
      async _next() {
        if (this.cancelled) {
          return;
        }
        this.operatorListIdx = this.gfx.executeOperatorList(this.operatorList, this.operatorListIdx, this._continueBound, this.stepper, this._operationsFilter);
        if (this.operatorListIdx === this.operatorList.argsArray.length) {
          this.running = false;
          if (this.operatorList.lastChunk) {
            this.gfx.endDrawing();
            _InternalRenderTask.#canvasInUse.delete(this._canvas);
            this.callback();
          }
        }
      }
    };
    version3 = "5.4.296";
    build = "f56dc8601";