MessageHandler = class {
      #messageAC = new AbortController();
      constructor(sourceName, targetName, comObj) {
        this.sourceName = sourceName;
        this.targetName = targetName;
        this.comObj = comObj;
        this.callbackId = 1;
        this.streamId = 1;
        this.streamSinks = Object.create(null);
        this.streamControllers = Object.create(null);
        this.callbackCapabilities = Object.create(null);
        this.actionHandler = Object.create(null);
        comObj.addEventListener("message", this.#onMessage.bind(this), {
          signal: this.#messageAC.signal
        });
      }
      #onMessage({
        data
      }) {
        if (data.targetName !== this.sourceName) {
          return;
        }
        if (data.stream) {
          this.#processStreamMessage(data);
          return;
        }
        if (data.callback) {
          const callbackId = data.callbackId;
          const capability = this.callbackCapabilities[callbackId];
          if (!capability) {
            throw new Error(`Cannot resolve callback ${callbackId}`);
          }
          delete this.callbackCapabilities[callbackId];
          if (data.callback === CallbackKind.DATA) {
            capability.resolve(data.data);
          } else if (data.callback === CallbackKind.ERROR) {
            capability.reject(wrapReason(data.reason));
          } else {
            throw new Error("Unexpected callback case");
          }
          return;
        }
        const action = this.actionHandler[data.action];
        if (!action) {
          throw new Error(`Unknown action from worker: ${data.action}`);
        }
        if (data.callbackId) {
          const sourceName = this.sourceName,
            targetName = data.sourceName,
            comObj = this.comObj;
          Promise.try(action, data.data).then(function (result) {
            comObj.postMessage({
              sourceName,
              targetName,
              callback: CallbackKind.DATA,
              callbackId: data.callbackId,
              data: result
            });
          }, function (reason) {
            comObj.postMessage({
              sourceName,
              targetName,
              callback: CallbackKind.ERROR,
              callbackId: data.callbackId,
              reason: wrapReason(reason)
            });
          });
          return;
        }
        if (data.streamId) {
          this.#createStreamSink(data);
          return;
        }
        action(data.data);
      }
      on(actionName, handler) {
        const ah = this.actionHandler;
        if (ah[actionName]) {
          throw new Error(`There is already an actionName called "${actionName}"`);
        }
        ah[actionName] = handler;
      }
      send(actionName, data, transfers) {
        this.comObj.postMessage({
          sourceName: this.sourceName,
          targetName: this.targetName,
          action: actionName,
          data
        }, transfers);
      }
      sendWithPromise(actionName, data, transfers) {
        const callbackId = this.callbackId++;
        const capability = Promise.withResolvers();
        this.callbackCapabilities[callbackId] = capability;
        try {
          this.comObj.postMessage({
            sourceName: this.sourceName,
            targetName: this.targetName,
            action: actionName,
            callbackId,
            data
          }, transfers);
        } catch (ex) {
          capability.reject(ex);
        }
        return capability.promise;
      }
      sendWithStream(actionName, data, queueingStrategy, transfers) {
        const streamId = this.streamId++,
          sourceName = this.sourceName,
          targetName = this.targetName,
          comObj = this.comObj;
        return new ReadableStream({
          start: controller => {
            const startCapability = Promise.withResolvers();
            this.streamControllers[streamId] = {
              controller,
              startCall: startCapability,
              pullCall: null,
              cancelCall: null,
              isClosed: false
            };
            comObj.postMessage({
              sourceName,
              targetName,
              action: actionName,
              streamId,
              data,
              desiredSize: controller.desiredSize
            }, transfers);
            return startCapability.promise;
          },
          pull: controller => {
            const pullCapability = Promise.withResolvers();
            this.streamControllers[streamId].pullCall = pullCapability;
            comObj.postMessage({
              sourceName,
              targetName,
              stream: StreamKind.PULL,
              streamId,
              desiredSize: controller.desiredSize
            });
            return pullCapability.promise;
          },
          cancel: reason => {
            assert3(reason instanceof Error, "cancel must have a valid reason");
            const cancelCapability = Promise.withResolvers();
            this.streamControllers[streamId].cancelCall = cancelCapability;
            this.streamControllers[streamId].isClosed = true;
            comObj.postMessage({
              sourceName,
              targetName,
              stream: StreamKind.CANCEL,
              streamId,
              reason: wrapReason(reason)
            });
            return cancelCapability.promise;
          }
        }, queueingStrategy);
      }
      #createStreamSink(data) {
        const streamId = data.streamId,
          sourceName = this.sourceName,
          targetName = data.sourceName,
          comObj = this.comObj;
        const self2 = this,
          action = this.actionHandler[data.action];
        const streamSink = {
          enqueue(chunk, size = 1, transfers) {
            if (this.isCancelled) {
              return;
            }
            const lastDesiredSize = this.desiredSize;
            this.desiredSize -= size;
            if (lastDesiredSize > 0 && this.desiredSize <= 0) {
              this.sinkCapability = Promise.withResolvers();
              this.ready = this.sinkCapability.promise;
            }
            comObj.postMessage({
              sourceName,
              targetName,
              stream: StreamKind.ENQUEUE,
              streamId,
              chunk
            }, transfers);
          },
          close() {
            if (this.isCancelled) {
              return;
            }
            this.isCancelled = true;
            comObj.postMessage({
              sourceName,
              targetName,
              stream: StreamKind.CLOSE,
              streamId
            });
            delete self2.streamSinks[streamId];
          },
          error(reason) {
            assert3(reason instanceof Error, "error must have a valid reason");
            if (this.isCancelled) {
              return;
            }
            this.isCancelled = true;
            comObj.postMessage({
              sourceName,
              targetName,
              stream: StreamKind.ERROR,
              streamId,
              reason: wrapReason(reason)
            });
          },
          sinkCapability: Promise.withResolvers(),
          onPull: null,
          onCancel: null,
          isCancelled: false,
          desiredSize: data.desiredSize,
          ready: null
        };
        streamSink.sinkCapability.resolve();
        streamSink.ready = streamSink.sinkCapability.promise;
        this.streamSinks[streamId] = streamSink;
        Promise.try(action, data.data, streamSink).then(function () {
          comObj.postMessage({
            sourceName,
            targetName,
            stream: StreamKind.START_COMPLETE,
            streamId,
            success: true
          });
        }, function (reason) {
          comObj.postMessage({
            sourceName,
            targetName,
            stream: StreamKind.START_COMPLETE,
            streamId,
            reason: wrapReason(reason)
          });
        });
      }
      #processStreamMessage(data) {
        const streamId = data.streamId,
          sourceName = this.sourceName,
          targetName = data.sourceName,
          comObj = this.comObj;
        const streamController = this.streamControllers[streamId],
          streamSink = this.streamSinks[streamId];
        switch (data.stream) {
          case StreamKind.START_COMPLETE:
            if (data.success) {
              streamController.startCall.resolve();
            } else {
              streamController.startCall.reject(wrapReason(data.reason));
            }
            break;
          case StreamKind.PULL_COMPLETE:
            if (data.success) {
              streamController.pullCall.resolve();
            } else {
              streamController.pullCall.reject(wrapReason(data.reason));
            }
            break;
          case StreamKind.PULL:
            if (!streamSink) {
              comObj.postMessage({
                sourceName,
                targetName,
                stream: StreamKind.PULL_COMPLETE,
                streamId,
                success: true
              });
              break;
            }
            if (streamSink.desiredSize <= 0 && data.desiredSize > 0) {
              streamSink.sinkCapability.resolve();
            }
            streamSink.desiredSize = data.desiredSize;
            Promise.try(streamSink.onPull || onFn).then(function () {
              comObj.postMessage({
                sourceName,
                targetName,
                stream: StreamKind.PULL_COMPLETE,
                streamId,
                success: true
              });
            }, function (reason) {
              comObj.postMessage({
                sourceName,
                targetName,
                stream: StreamKind.PULL_COMPLETE,
                streamId,
                reason: wrapReason(reason)
              });
            });
            break;
          case StreamKind.ENQUEUE:
            assert3(streamController, "enqueue should have stream controller");
            if (streamController.isClosed) {
              break;
            }
            streamController.controller.enqueue(data.chunk);
            break;
          case StreamKind.CLOSE:
            assert3(streamController, "close should have stream controller");
            if (streamController.isClosed) {
              break;
            }
            streamController.isClosed = true;
            streamController.controller.close();
            this.#deleteStreamController(streamController, streamId);
            break;
          case StreamKind.ERROR:
            assert3(streamController, "error should have stream controller");
            streamController.controller.error(wrapReason(data.reason));
            this.#deleteStreamController(streamController, streamId);
            break;
          case StreamKind.CANCEL_COMPLETE:
            if (data.success) {
              streamController.cancelCall.resolve();
            } else {
              streamController.cancelCall.reject(wrapReason(data.reason));
            }
            this.#deleteStreamController(streamController, streamId);
            break;
          case StreamKind.CANCEL:
            if (!streamSink) {
              break;
            }
            const dataReason = wrapReason(data.reason);
            Promise.try(streamSink.onCancel || onFn, dataReason).then(function () {
              comObj.postMessage({
                sourceName,
                targetName,
                stream: StreamKind.CANCEL_COMPLETE,
                streamId,
                success: true
              });
            }, function (reason) {
              comObj.postMessage({
                sourceName,
                targetName,
                stream: StreamKind.CANCEL_COMPLETE,
                streamId,
                reason: wrapReason(reason)
              });
            });
            streamSink.sinkCapability.reject(dataReason);
            streamSink.isCancelled = true;
            delete this.streamSinks[streamId];
            break;
          default:
            throw new Error("Unexpected stream case");
        }
      }
      async #deleteStreamController(streamController, streamId) {
        await Promise.allSettled([streamController.startCall?.promise, streamController.pullCall?.promise, streamController.cancelCall?.promise]);
        delete this.streamControllers[streamId];
      }
      destroy() {
        this.#messageAC?.abort();
        this.#messageAC = null;
      }
    };
    BaseCanvasFactory = class {
      #enableHWA = false;
      constructor({
        enableHWA = false
      }) {
        this.#enableHWA = enableHWA;
      }
      create(width, height) {
        if (width <= 0 || height <= 0) {
          throw new Error("Invalid canvas size");
        }
        const canvas = this._createCanvas(width, height);
        return {
          canvas,
          context: canvas.getContext("2d", {
            willReadFrequently: !this.#enableHWA
          })
        };
      }
      reset(canvasAndContext, width, height) {
        if (!canvasAndContext.canvas) {
          throw new Error("Canvas is not specified");
        }
        if (width <= 0 || height <= 0) {
          throw new Error("Invalid canvas size");
        }
        canvasAndContext.canvas.width = width;
        canvasAndContext.canvas.height = height;
      }
      destroy(canvasAndContext) {
        if (!canvasAndContext.canvas) {
          throw new Error("Canvas is not specified");
        }
        canvasAndContext.canvas.width = 0;
        canvasAndContext.canvas.height = 0;
        canvasAndContext.canvas = null;
        canvasAndContext.context = null;
      }
      _createCanvas(width, height) {
        unreachable("Abstract method `_createCanvas` called.");
      }
    };
    DOMCanvasFactory = class extends BaseCanvasFactory {
      constructor({
        ownerDocument = globalThis.document,
        enableHWA = false
      }) {
        super({
          enableHWA
        });
        this._document = ownerDocument;
      }
      _createCanvas(width, height) {
        const canvas = this._document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        return canvas;
      }
    };
    BaseCMapReaderFactory = class {
      constructor({
        baseUrl = null,
        isCompressed = true
      }) {
        this.baseUrl = baseUrl;
        this.isCompressed = isCompressed;
      }
      async fetch({
        name: name17
      }) {
        if (!this.baseUrl) {
          throw new Error("Ensure that the `cMapUrl` and `cMapPacked` API parameters are provided.");
        }
        if (!name17) {
          throw new Error("CMap name must be specified.");
        }
        const url2 = this.baseUrl + name17 + (this.isCompressed ? ".bcmap" : "");
        return this._fetch(url2).then(cMapData => ({
          cMapData,
          isCompressed: this.isCompressed
        })).catch(reason => {
          throw new Error(`Unable to load ${this.isCompressed ? "binary " : ""}CMap at: ${url2}`);
        });
      }
      async _fetch(url2) {
        unreachable("Abstract method `_fetch` called.");
      }
    };
    DOMCMapReaderFactory = class extends BaseCMapReaderFactory {
      async _fetch(url2) {
        const data = await fetchData(url2, this.isCompressed ? "arraybuffer" : "text");
        return data instanceof ArrayBuffer ? new Uint8Array(data) : stringToBytes2(data);
      }
    };
    es_iterator_filter = __webpack_require__(2489);
    BaseFilterFactory = class {
      addFilter(maps) {
        return "none";
      }
      addHCMFilter(fgColor, bgColor) {
        return "none";
      }
      addAlphaFilter(map4) {
        return "none";
      }
      addLuminosityFilter(map4) {
        return "none";
      }
      addHighlightHCMFilter(filterName, fgColor, bgColor, newFgColor, newBgColor) {
        return "none";
      }
      destroy(keepHCM = false) {}
    };
    DOMFilterFactory = class extends BaseFilterFactory {
      #baseUrl;
      #_cache;
      #_defs;
      #docId;
      #document;
      #_hcmCache;
      #id = 0;
      constructor({
        docId,
        ownerDocument = globalThis.document
      }) {
        super();
        this.#docId = docId;
        this.#document = ownerDocument;
      }
      get #cache() {
        return this.#_cache ||= new Map();
      }
      get #hcmCache() {
        return this.#_hcmCache ||= new Map();
      }
      get #defs() {
        if (!this.#_defs) {
          const div = this.#document.createElement("div");
          const {
            style
          } = div;
          style.visibility = "hidden";
          style.contain = "strict";
          style.width = style.height = 0;
          style.position = "absolute";
          style.top = style.left = 0;
          style.zIndex = -1;
          const svg = this.#document.createElementNS(SVG_NS, "svg");
          svg.setAttribute("width", 0);
          svg.setAttribute("height", 0);
          this.#_defs = this.#document.createElementNS(SVG_NS, "defs");
          div.append(svg);
          svg.append(this.#_defs);
          this.#document.body.append(div);
        }
        return this.#_defs;
      }
      #createTables(maps) {
        if (maps.length === 1) {
          const mapR2 = maps[0];
          const buffer = new Array(256);
          for (let i = 0; i < 256; i++) {
            buffer[i] = mapR2[i] / 255;
          }
          const table = buffer.join(",");
          return [table, table, table];
        }
        const [mapR, mapG, mapB] = maps;
        const bufferR = new Array(256);
        const bufferG = new Array(256);
        const bufferB = new Array(256);
        for (let i = 0; i < 256; i++) {
          bufferR[i] = mapR[i] / 255;
          bufferG[i] = mapG[i] / 255;
          bufferB[i] = mapB[i] / 255;
        }
        return [bufferR.join(","), bufferG.join(","), bufferB.join(",")];
      }
      #createUrl(id) {
        if (this.#baseUrl === void 0) {
          this.#baseUrl = "";
          const url2 = this.#document.URL;
          if (url2 !== this.#document.baseURI) {
            if (isDataScheme(url2)) {
              warn('#createUrl: ignore "data:"-URL for performance reasons.');
            } else {
              this.#baseUrl = updateUrlHash(url2, "");
            }
          }
        }
        return `url(${this.#baseUrl}#${id})`;
      }
      addFilter(maps) {
        if (!maps) {
          return "none";
        }
        let value = this.#cache.get(maps);
        if (value) {
          return value;
        }
        const [tableR, tableG, tableB] = this.#createTables(maps);
        const key = maps.length === 1 ? tableR : `${tableR}${tableG}${tableB}`;
        value = this.#cache.get(key);
        if (value) {
          this.#cache.set(maps, value);
          return value;
        }
        const id = `g_${this.#docId}_transfer_map_${this.#id++}`;
        const url2 = this.#createUrl(id);
        this.#cache.set(maps, url2);
        this.#cache.set(key, url2);
        const filter3 = this.#createFilter(id);
        this.#addTransferMapConversion(tableR, tableG, tableB, filter3);
        return url2;
      }
      addHCMFilter(fgColor, bgColor) {
        const key = `${fgColor}-${bgColor}`;
        const filterName = "base";
        let info2 = this.#hcmCache.get(filterName);
        if (info2?.key === key) {
          return info2.url;
        }
        if (info2) {
          info2.filter?.remove();
          info2.key = key;
          info2.url = "none";
          info2.filter = null;
        } else {
          info2 = {
            key,
            url: "none",
            filter: null
          };
          this.#hcmCache.set(filterName, info2);
        }
        if (!fgColor || !bgColor) {
          return info2.url;
        }
        const fgRGB = this.#getRGB(fgColor);
        fgColor = Util.makeHexColor(...fgRGB);
        const bgRGB = this.#getRGB(bgColor);
        bgColor = Util.makeHexColor(...bgRGB);
        this.#defs.style.color = "";
        if (fgColor === "#000000" && bgColor === "#ffffff" || fgColor === bgColor) {
          return info2.url;
        }
        const map4 = new Array(256);
        for (let i = 0; i <= 255; i++) {
          const x = i / 255;
          map4[i] = x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
        }
        const table = map4.join(",");
        const id = `g_${this.#docId}_hcm_filter`;
        const filter3 = info2.filter = this.#createFilter(id);
        this.#addTransferMapConversion(table, table, table, filter3);
        this.#addGrayConversion(filter3);
        const getSteps = (c, n) => {
          const start = fgRGB[c] / 255;
          const end = bgRGB[c] / 255;
          const arr = new Array(n + 1);
          for (let i = 0; i <= n; i++) {
            arr[i] = start + i / n * (end - start);
          }
          return arr.join(",");
        };
        this.#addTransferMapConversion(getSteps(0, 5), getSteps(1, 5), getSteps(2, 5), filter3);
        info2.url = this.#createUrl(id);
        return info2.url;
      }
      addAlphaFilter(map4) {
        let value = this.#cache.get(map4);
        if (value) {
          return value;
        }
        const [tableA] = this.#createTables([map4]);
        const key = `alpha_${tableA}`;
        value = this.#cache.get(key);
        if (value) {
          this.#cache.set(map4, value);
          return value;
        }
        const id = `g_${this.#docId}_alpha_map_${this.#id++}`;
        const url2 = this.#createUrl(id);
        this.#cache.set(map4, url2);
        this.#cache.set(key, url2);
        const filter3 = this.#createFilter(id);
        this.#addTransferMapAlphaConversion(tableA, filter3);
        return url2;
      }
      addLuminosityFilter(map4) {
        let value = this.#cache.get(map4 || "luminosity");
        if (value) {
          return value;
        }
        let tableA, key;
        if (map4) {
          [tableA] = this.#createTables([map4]);
          key = `luminosity_${tableA}`;
        } else {
          key = "luminosity";
        }
        value = this.#cache.get(key);
        if (value) {
          this.#cache.set(map4, value);
          return value;
        }
        const id = `g_${this.#docId}_luminosity_map_${this.#id++}`;
        const url2 = this.#createUrl(id);
        this.#cache.set(map4, url2);
        this.#cache.set(key, url2);
        const filter3 = this.#createFilter(id);
        this.#addLuminosityConversion(filter3);
        if (map4) {
          this.#addTransferMapAlphaConversion(tableA, filter3);
        }
        return url2;
      }
      addHighlightHCMFilter(filterName, fgColor, bgColor, newFgColor, newBgColor) {
        const key = `${fgColor}-${bgColor}-${newFgColor}-${newBgColor}`;
        let info2 = this.#hcmCache.get(filterName);
        if (info2?.key === key) {
          return info2.url;
        }
        if (info2) {
          info2.filter?.remove();
          info2.key = key;
          info2.url = "none";
          info2.filter = null;
        } else {
          info2 = {
            key,
            url: "none",
            filter: null
          };
          this.#hcmCache.set(filterName, info2);
        }
        if (!fgColor || !bgColor) {
          return info2.url;
        }
        const [fgRGB, bgRGB] = [fgColor, bgColor].map(this.#getRGB.bind(this));
        let fgGray = Math.round(.2126 * fgRGB[0] + .7152 * fgRGB[1] + .0722 * fgRGB[2]);
        let bgGray = Math.round(.2126 * bgRGB[0] + .7152 * bgRGB[1] + .0722 * bgRGB[2]);
        let [newFgRGB, newBgRGB] = [newFgColor, newBgColor].map(this.#getRGB.bind(this));
        if (bgGray < fgGray) {
          [fgGray, bgGray, newFgRGB, newBgRGB] = [bgGray, fgGray, newBgRGB, newFgRGB];
        }
        this.#defs.style.color = "";
        const getSteps = (fg, bg, n) => {
          const arr = new Array(256);
          const step = (bgGray - fgGray) / n;
          const newStart = fg / 255;
          const newStep = (bg - fg) / (255 * n);
          let prev = 0;
          for (let i = 0; i <= n; i++) {
            const k2 = Math.round(fgGray + i * step);
            const value = newStart + i * newStep;
            for (let j2 = prev; j2 <= k2; j2++) {
              arr[j2] = value;
            }
            prev = k2 + 1;
          }
          for (let i = prev; i < 256; i++) {
            arr[i] = arr[prev - 1];
          }
          return arr.join(",");
        };
        const id = `g_${this.#docId}_hcm_${filterName}_filter`;
        const filter3 = info2.filter = this.#createFilter(id);
        this.#addGrayConversion(filter3);
        this.#addTransferMapConversion(getSteps(newFgRGB[0], newBgRGB[0], 5), getSteps(newFgRGB[1], newBgRGB[1], 5), getSteps(newFgRGB[2], newBgRGB[2], 5), filter3);
        info2.url = this.#createUrl(id);
        return info2.url;
      }
      destroy(keepHCM = false) {
        if (keepHCM && this.#_hcmCache?.size) {
          return;
        }
        this.#_defs?.parentNode.parentNode.remove();
        this.#_defs = null;
        this.#_cache?.clear();
        this.#_cache = null;
        this.#_hcmCache?.clear();
        this.#_hcmCache = null;
        this.#id = 0;
      }
      #addLuminosityConversion(filter3) {
        const feColorMatrix = this.#document.createElementNS(SVG_NS, "feColorMatrix");
        feColorMatrix.setAttribute("type", "matrix");
        feColorMatrix.setAttribute("values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0.59 0.11 0 0");
        filter3.append(feColorMatrix);
      }
      #addGrayConversion(filter3) {
        const feColorMatrix = this.#document.createElementNS(SVG_NS, "feColorMatrix");
        feColorMatrix.setAttribute("type", "matrix");
        feColorMatrix.setAttribute("values", "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0");
        filter3.append(feColorMatrix);
      }
      #createFilter(id) {
        const filter3 = this.#document.createElementNS(SVG_NS, "filter");
        filter3.setAttribute("color-interpolation-filters", "sRGB");
        filter3.setAttribute("id", id);
        this.#defs.append(filter3);
        return filter3;
      }
      #appendFeFunc(feComponentTransfer, func, table) {
        const feFunc = this.#document.createElementNS(SVG_NS, func);
        feFunc.setAttribute("type", "discrete");
        feFunc.setAttribute("tableValues", table);
        feComponentTransfer.append(feFunc);
      }
      #addTransferMapConversion(rTable, gTable, bTable, filter3) {
        const feComponentTransfer = this.#document.createElementNS(SVG_NS, "feComponentTransfer");
        filter3.append(feComponentTransfer);
        this.#appendFeFunc(feComponentTransfer, "feFuncR", rTable);
        this.#appendFeFunc(feComponentTransfer, "feFuncG", gTable);
        this.#appendFeFunc(feComponentTransfer, "feFuncB", bTable);
      }
      #addTransferMapAlphaConversion(aTable, filter3) {
        const feComponentTransfer = this.#document.createElementNS(SVG_NS, "feComponentTransfer");
        filter3.append(feComponentTransfer);
        this.#appendFeFunc(feComponentTransfer, "feFuncA", aTable);
      }
      #getRGB(color) {
        this.#defs.style.color = color;
        return getRGB(getComputedStyle(this.#defs).getPropertyValue("color"));
      }
    };
    BaseStandardFontDataFactory = class {
      constructor({
        baseUrl = null
      }) {
        this.baseUrl = baseUrl;
      }
      async fetch({
        filename
      }) {
        if (!this.baseUrl) {
          throw new Error("Ensure that the `standardFontDataUrl` API parameter is provided.");
        }
        if (!filename) {
          throw new Error("Font filename must be specified.");
        }
        const url2 = `${this.baseUrl}${filename}`;
        return this._fetch(url2).catch(reason => {
          throw new Error(`Unable to load font data at: ${url2}`);
        });
      }
      async _fetch(url2) {
        unreachable("Abstract method `_fetch` called.");
      }
    };
    DOMStandardFontDataFactory = class extends BaseStandardFontDataFactory {
      async _fetch(url2) {
        const data = await fetchData(url2, "arraybuffer");
        return new Uint8Array(data);
      }
    };
    BaseWasmFactory = class {
      constructor({
        baseUrl = null
      }) {
        this.baseUrl = baseUrl;
      }
      async fetch({
        filename
      }) {
        if (!this.baseUrl) {
          throw new Error("Ensure that the `wasmUrl` API parameter is provided.");
        }
        if (!filename) {
          throw new Error("Wasm filename must be specified.");
        }
        const url2 = `${this.baseUrl}${filename}`;
        return this._fetch(url2).catch(reason => {
          throw new Error(`Unable to load wasm data at: ${url2}`);
        });
      }
      async _fetch(url2) {
        unreachable("Abstract method `_fetch` called.");
      }
    };
    DOMWasmFactory = class extends BaseWasmFactory {
      async _fetch(url2) {
        const data = await fetchData(url2, "arraybuffer");
        return new Uint8Array(data);
      }
    };
    if (isNodeJS) {
      let canvas;
      try {
        const require2 = process.getBuiltinModule("module").createRequire(import_meta_url);
        try {
          canvas = require2("@napi-rs/canvas");
        } catch (ex) {
          warn(`Cannot load "@napi-rs/canvas" package: "${ex}".`);
        }
      } catch (ex) {
        warn(`Cannot access the \`require\` function: "${ex}".`);
      }
      if (!globalThis.DOMMatrix) {
        if (canvas?.DOMMatrix) {
          globalThis.DOMMatrix = canvas.DOMMatrix;
        } else {
          warn("Cannot polyfill `DOMMatrix`, rendering may be broken.");
        }
      }
      if (!globalThis.ImageData) {
        if (canvas?.ImageData) {
          globalThis.ImageData = canvas.ImageData;
        } else {
          warn("Cannot polyfill `ImageData`, rendering may be broken.");
        }
      }
      if (!globalThis.Path2D) {
        if (canvas?.Path2D) {
          globalThis.Path2D = canvas.Path2D;
        } else {
          warn("Cannot polyfill `Path2D`, rendering may be broken.");
        }
      }
      if (!globalThis.navigator?.language) {
        globalThis.navigator = {
          language: "en-US",
          platform: "",
          userAgent: ""
        };
      }
    }
    NodeFilterFactory = class extends BaseFilterFactory {};
    NodeCanvasFactory = class extends BaseCanvasFactory {
      _createCanvas(width, height) {
        const require2 = process.getBuiltinModule("module").createRequire(import_meta_url);
        const canvas = require2("@napi-rs/canvas");
        return canvas.createCanvas(width, height);
      }
    };
    NodeCMapReaderFactory = class extends BaseCMapReaderFactory {
      async _fetch(url2) {
        return node_utils_fetchData(url2);
      }
    };
    NodeStandardFontDataFactory = class extends BaseStandardFontDataFactory {
      async _fetch(url2) {
        return node_utils_fetchData(url2);
      }
    };
    NodeWasmFactory = class extends BaseWasmFactory {
      async _fetch(url2) {
        return node_utils_fetchData(url2);
      }
    };
    es_iterator_for_each = __webpack_require__(7588);
    FORCED_DEPENDENCY_LABEL = "__forcedDependency";
    ({
      floor,
      ceil
    } = Math);
    EMPTY_BBOX = new Uint32Array(new Uint8Array([255, 255, 0, 0]).buffer)[0];
    BBoxReader = class {
      #bboxes;
      #coords;
      constructor(bboxes, coords) {
        this.#bboxes = bboxes;
        this.#coords = coords;
      }
      get length() {
        return this.#bboxes.length;
      }
      isEmpty(i) {
        return this.#bboxes[i] === EMPTY_BBOX;
      }
      minX(i) {
        return this.#coords[i * 4 + 0] / 256;
      }
      minY(i) {
        return this.#coords[i * 4 + 1] / 256;
      }
      maxX(i) {
        return (this.#coords[i * 4 + 2] + 1) / 256;
      }
      maxY(i) {
        return (this.#coords[i * 4 + 3] + 1) / 256;
      }
    };
    ensureDebugMetadata = (map4, key) => {
      if (!map4) {
        return void 0;
      }
      let value = map4.get(key);
      if (!value) {
        value = {
          dependencies: new Set(),
          isRenderingOperation: false
        };
        map4.set(key, value);
      }
      return value;
    };