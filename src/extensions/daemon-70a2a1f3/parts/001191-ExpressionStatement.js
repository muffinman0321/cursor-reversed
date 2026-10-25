TextLayer = class _TextLayer {
      #capability = Promise.withResolvers();
      #container = null;
      #disableProcessItems = false;
      #fontInspectorEnabled = !!globalThis.FontInspector?.enabled;
      #lang = null;
      #layoutTextParams = null;
      #pageHeight = 0;
      #pageWidth = 0;
      #reader = null;
      #rootContainer = null;
      #rotation = 0;
      #scale = 0;
      #styleCache = Object.create(null);
      #textContentItemsStr = [];
      #textContentSource = null;
      #textDivs = [];
      #textDivProperties = new WeakMap();
      #transform = null;
      static #ascentCache = new Map();
      static #canvasContexts = new Map();
      static #canvasCtxFonts = new WeakMap();
      static #minFontSize = null;
      static #pendingTextLayers = new Set();
      constructor({
        textContentSource,
        container,
        viewport
      }) {
        if (textContentSource instanceof ReadableStream) {
          this.#textContentSource = textContentSource;
        } else if (typeof textContentSource === "object") {
          this.#textContentSource = new ReadableStream({
            start(controller) {
              controller.enqueue(textContentSource);
              controller.close();
            }
          });
        } else {
          throw new Error('No "textContentSource" parameter specified.');
        }
        this.#container = this.#rootContainer = container;
        this.#scale = viewport.scale * OutputScale.pixelRatio;
        this.#rotation = viewport.rotation;
        this.#layoutTextParams = {
          div: null,
          properties: null,
          ctx: null
        };
        const {
          pageWidth,
          pageHeight,
          pageX,
          pageY
        } = viewport.rawDims;
        this.#transform = [1, 0, 0, -1, -pageX, pageY + pageHeight];
        this.#pageWidth = pageWidth;
        this.#pageHeight = pageHeight;
        _TextLayer.#ensureMinFontSizeComputed();
        setLayerDimensions(container, viewport);
        this.#capability.promise.finally(() => {
          _TextLayer.#pendingTextLayers.delete(this);
          this.#layoutTextParams = null;
          this.#styleCache = null;
        }).catch(() => {});
      }
      static get fontFamilyMap() {
        const {
          isWindows: isWindows5,
          isFirefox
        } = util_FeatureTest.platform;
        return shadow(this, "fontFamilyMap", new Map([["sans-serif", `${isWindows5 && isFirefox ? "Calibri, " : ""}sans-serif`], ["monospace", `${isWindows5 && isFirefox ? "Lucida Console, " : ""}monospace`]]));
      }
      render() {
        const pump = () => {
          this.#reader.read().then(({
            value,
            done
          }) => {
            if (done) {
              this.#capability.resolve();
              return;
            }
            this.#lang ??= value.lang;
            Object.assign(this.#styleCache, value.styles);
            this.#processItems(value.items);
            pump();
          }, this.#capability.reject);
        };
        this.#reader = this.#textContentSource.getReader();
        _TextLayer.#pendingTextLayers.add(this);
        pump();
        return this.#capability.promise;
      }
      update({
        viewport,
        onBefore = null
      }) {
        const scale = viewport.scale * OutputScale.pixelRatio;
        const rotation = viewport.rotation;
        if (rotation !== this.#rotation) {
          onBefore?.();
          this.#rotation = rotation;
          setLayerDimensions(this.#rootContainer, {
            rotation
          });
        }
        if (scale !== this.#scale) {
          onBefore?.();
          this.#scale = scale;
          const params = {
            div: null,
            properties: null,
            ctx: _TextLayer.#getCtx(this.#lang)
          };
          for (const div of this.#textDivs) {
            params.properties = this.#textDivProperties.get(div);
            params.div = div;
            this.#layout(params);
          }
        }
      }
      cancel() {
        const abortEx = new AbortException("TextLayer task cancelled.");
        this.#reader?.cancel(abortEx).catch(() => {});
        this.#reader = null;
        this.#capability.reject(abortEx);
      }
      get textDivs() {
        return this.#textDivs;
      }
      get textContentItemsStr() {
        return this.#textContentItemsStr;
      }
      #processItems(items) {
        if (this.#disableProcessItems) {
          return;
        }
        this.#layoutTextParams.ctx ??= _TextLayer.#getCtx(this.#lang);
        const textDivs = this.#textDivs,
          textContentItemsStr = this.#textContentItemsStr;
        for (const item of items) {
          if (textDivs.length > MAX_TEXT_DIVS_TO_RENDER) {
            warn("Ignoring additional textDivs for performance reasons.");
            this.#disableProcessItems = true;
            return;
          }
          if (item.str === void 0) {
            if (item.type === "beginMarkedContentProps" || item.type === "beginMarkedContent") {
              const parent = this.#container;
              this.#container = document.createElement("span");
              this.#container.classList.add("markedContent");
              if (item.id) {
                this.#container.setAttribute("id", `${item.id}`);
              }
              parent.append(this.#container);
            } else if (item.type === "endMarkedContent") {
              this.#container = this.#container.parentNode;
            }
            continue;
          }
          textContentItemsStr.push(item.str);
          this.#appendText(item);
        }
      }
      #appendText(geom) {
        const textDiv = document.createElement("span");
        const textDivProperties = {
          angle: 0,
          canvasWidth: 0,
          hasText: geom.str !== "",
          hasEOL: geom.hasEOL,
          fontSize: 0
        };
        this.#textDivs.push(textDiv);
        const tx = Util.transform(this.#transform, geom.transform);
        let angle = Math.atan2(tx[1], tx[0]);
        const style = this.#styleCache[geom.fontName];
        if (style.vertical) {
          angle += Math.PI / 2;
        }
        let fontFamily = this.#fontInspectorEnabled && style.fontSubstitution || style.fontFamily;
        fontFamily = _TextLayer.fontFamilyMap.get(fontFamily) || fontFamily;
        const fontHeight = Math.hypot(tx[2], tx[3]);
        const fontAscent = fontHeight * _TextLayer.#getAscent(fontFamily, style, this.#lang);
        let left, top;
        if (angle === 0) {
          left = tx[4];
          top = tx[5] - fontAscent;
        } else {
          left = tx[4] + fontAscent * Math.sin(angle);
          top = tx[5] - fontAscent * Math.cos(angle);
        }
        const scaleFactorStr = "calc(var(--total-scale-factor) *";
        const divStyle = textDiv.style;
        if (this.#container === this.#rootContainer) {
          divStyle.left = `${(100 * left / this.#pageWidth).toFixed(2)}%`;
          divStyle.top = `${(100 * top / this.#pageHeight).toFixed(2)}%`;
        } else {
          divStyle.left = `${scaleFactorStr}${left.toFixed(2)}px)`;
          divStyle.top = `${scaleFactorStr}${top.toFixed(2)}px)`;
        }
        divStyle.fontSize = `${scaleFactorStr}${(_TextLayer.#minFontSize * fontHeight).toFixed(2)}px)`;
        divStyle.fontFamily = fontFamily;
        textDivProperties.fontSize = fontHeight;
        textDiv.setAttribute("role", "presentation");
        textDiv.textContent = geom.str;
        textDiv.dir = geom.dir;
        if (this.#fontInspectorEnabled) {
          textDiv.dataset.fontName = style.fontSubstitutionLoadedName || geom.fontName;
        }
        if (angle !== 0) {
          textDivProperties.angle = angle * (180 / Math.PI);
        }
        let shouldScaleText = false;
        if (geom.str.length > 1) {
          shouldScaleText = true;
        } else if (geom.str !== " " && geom.transform[0] !== geom.transform[3]) {
          const absScaleX = Math.abs(geom.transform[0]),
            absScaleY = Math.abs(geom.transform[3]);
          if (absScaleX !== absScaleY && Math.max(absScaleX, absScaleY) / Math.min(absScaleX, absScaleY) > 1.5) {
            shouldScaleText = true;
          }
        }
        if (shouldScaleText) {
          textDivProperties.canvasWidth = style.vertical ? geom.height : geom.width;
        }
        this.#textDivProperties.set(textDiv, textDivProperties);
        this.#layoutTextParams.div = textDiv;
        this.#layoutTextParams.properties = textDivProperties;
        this.#layout(this.#layoutTextParams);
        if (textDivProperties.hasText) {
          this.#container.append(textDiv);
        }
        if (textDivProperties.hasEOL) {
          const br2 = document.createElement("br");
          br2.setAttribute("role", "presentation");
          this.#container.append(br2);
        }
      }
      #layout(params) {
        const {
          div,
          properties,
          ctx
        } = params;
        const {
          style
        } = div;
        let transform2 = "";
        if (_TextLayer.#minFontSize > 1) {
          transform2 = `scale(${1 / _TextLayer.#minFontSize})`;
        }
        if (properties.canvasWidth !== 0 && properties.hasText) {
          const {
            fontFamily
          } = style;
          const {
            canvasWidth,
            fontSize
          } = properties;
          _TextLayer.#ensureCtxFont(ctx, fontSize * this.#scale, fontFamily);
          const {
            width
          } = ctx.measureText(div.textContent);
          if (width > 0) {
            transform2 = `scaleX(${canvasWidth * this.#scale / width}) ${transform2}`;
          }
        }
        if (properties.angle !== 0) {
          transform2 = `rotate(${properties.angle}deg) ${transform2}`;
        }
        if (transform2.length > 0) {
          style.transform = transform2;
        }
      }
      static cleanup() {
        if (this.#pendingTextLayers.size > 0) {
          return;
        }
        this.#ascentCache.clear();
        for (const {
          canvas
        } of this.#canvasContexts.values()) {
          canvas.remove();
        }
        this.#canvasContexts.clear();
      }
      static #getCtx(lang = null) {
        let ctx = this.#canvasContexts.get(lang ||= "");
        if (!ctx) {
          const canvas = document.createElement("canvas");
          canvas.className = "hiddenCanvasElement";
          canvas.lang = lang;
          document.body.append(canvas);
          ctx = canvas.getContext("2d", {
            alpha: false,
            willReadFrequently: true
          });
          this.#canvasContexts.set(lang, ctx);
          this.#canvasCtxFonts.set(ctx, {
            size: 0,
            family: ""
          });
        }
        return ctx;
      }
      static #ensureCtxFont(ctx, size, family) {
        const cached2 = this.#canvasCtxFonts.get(ctx);
        if (size === cached2.size && family === cached2.family) {
          return;
        }
        ctx.font = `${size}px ${family}`;
        cached2.size = size;
        cached2.family = family;
      }
      static #ensureMinFontSizeComputed() {
        if (this.#minFontSize !== null) {
          return;
        }
        const div = document.createElement("div");
        div.style.opacity = 0;
        div.style.lineHeight = 1;
        div.style.fontSize = "1px";
        div.style.position = "absolute";
        div.textContent = "X";
        document.body.append(div);
        this.#minFontSize = div.getBoundingClientRect().height;
        div.remove();
      }
      static #getAscent(fontFamily, style, lang) {
        const cachedAscent = this.#ascentCache.get(fontFamily);
        if (cachedAscent) {
          return cachedAscent;
        }
        const ctx = this.#getCtx(lang);
        ctx.canvas.width = ctx.canvas.height = DEFAULT_FONT_SIZE;
        this.#ensureCtxFont(ctx, DEFAULT_FONT_SIZE, fontFamily);
        const metrics = ctx.measureText("");
        const ascent = metrics.fontBoundingBoxAscent;
        const descent = Math.abs(metrics.fontBoundingBoxDescent);
        ctx.canvas.width = ctx.canvas.height = 0;
        let ratio = .8;
        if (ascent) {
          ratio = ascent / (ascent + descent);
        } else {
          if (util_FeatureTest.platform.isFirefox) {
            warn("Enable the `dom.textMetrics.fontBoundingBox.enabled` preference in `about:config` to improve TextLayer rendering.");
          }
          if (style.ascent) {
            ratio = style.ascent;
          } else if (style.descent) {
            ratio = 1 + style.descent;
          }
        }
        this.#ascentCache.set(fontFamily, ratio);
        return ratio;
      }
    };
    RENDERING_CANCELLED_TIMEOUT = 100;
    PDFDocumentLoadingTask = class _PDFDocumentLoadingTask {
      static #docId = 0;
      _capability = Promise.withResolvers();
      _transport = null;
      _worker = null;
      docId = `d${_PDFDocumentLoadingTask.#docId++}`;
      destroyed = false;
      onPassword = null;
      onProgress = null;
      get promise() {
        return this._capability.promise;
      }
      async destroy() {
        this.destroyed = true;
        try {
          if (this._worker?.port) {
            this._worker._pendingDestroy = true;
          }
          await this._transport?.destroy();
        } catch (ex) {
          if (this._worker?.port) {
            delete this._worker._pendingDestroy;
          }
          throw ex;
        }
        this._transport = null;
        this._worker?.destroy();
        this._worker = null;
      }
      async getData() {
        return this._transport.getData();
      }
    };
    PDFDataRangeTransport = class {
      #capability = Promise.withResolvers();
      #progressiveDoneListeners = [];
      #progressiveReadListeners = [];
      #progressListeners = [];
      #rangeListeners = [];
      constructor(length, initialData, progressiveDone = false, contentDispositionFilename = null) {
        this.length = length;
        this.initialData = initialData;
        this.progressiveDone = progressiveDone;
        this.contentDispositionFilename = contentDispositionFilename;
      }
      addRangeListener(listener) {
        this.#rangeListeners.push(listener);
      }
      addProgressListener(listener) {
        this.#progressListeners.push(listener);
      }
      addProgressiveReadListener(listener) {
        this.#progressiveReadListeners.push(listener);
      }
      addProgressiveDoneListener(listener) {
        this.#progressiveDoneListeners.push(listener);
      }
      onDataRange(begin, chunk) {
        for (const listener of this.#rangeListeners) {
          listener(begin, chunk);
        }
      }
      onDataProgress(loaded, total) {
        this.#capability.promise.then(() => {
          for (const listener of this.#progressListeners) {
            listener(loaded, total);
          }
        });
      }
      onDataProgressiveRead(chunk) {
        this.#capability.promise.then(() => {
          for (const listener of this.#progressiveReadListeners) {
            listener(chunk);
          }
        });
      }
      onDataProgressiveDone() {
        this.#capability.promise.then(() => {
          for (const listener of this.#progressiveDoneListeners) {
            listener();
          }
        });
      }
      transportReady() {
        this.#capability.resolve();
      }
      requestDataRange(begin, end) {
        unreachable("Abstract method PDFDataRangeTransport.requestDataRange");
      }
      abort() {}
    };
    PDFDocumentProxy = class {
      constructor(pdfInfo, transport) {
        this._pdfInfo = pdfInfo;
        this._transport = transport;
      }
      get annotationStorage() {
        return this._transport.annotationStorage;
      }
      get canvasFactory() {
        return this._transport.canvasFactory;
      }
      get filterFactory() {
        return this._transport.filterFactory;
      }
      get numPages() {
        return this._pdfInfo.numPages;
      }
      get fingerprints() {
        return this._pdfInfo.fingerprints;
      }
      get isPureXfa() {
        return shadow(this, "isPureXfa", !!this._transport._htmlForXfa);
      }
      get allXfaHtml() {
        return this._transport._htmlForXfa;
      }
      getPage(pageNumber) {
        return this._transport.getPage(pageNumber);
      }
      getPageIndex(ref) {
        return this._transport.getPageIndex(ref);
      }
      getDestinations() {
        return this._transport.getDestinations();
      }
      getDestination(id) {
        return this._transport.getDestination(id);
      }
      getPageLabels() {
        return this._transport.getPageLabels();
      }
      getPageLayout() {
        return this._transport.getPageLayout();
      }
      getPageMode() {
        return this._transport.getPageMode();
      }
      getViewerPreferences() {
        return this._transport.getViewerPreferences();
      }
      getOpenAction() {
        return this._transport.getOpenAction();
      }
      getAttachments() {
        return this._transport.getAttachments();
      }
      getAnnotationsByType(types3, pageIndexesToSkip) {
        return this._transport.getAnnotationsByType(types3, pageIndexesToSkip);
      }
      getJSActions() {
        return this._transport.getDocJSActions();
      }
      getOutline() {
        return this._transport.getOutline();
      }
      getOptionalContentConfig({
        intent = "display"
      } = {}) {
        const {
          renderingIntent
        } = this._transport.getRenderingIntent(intent);
        return this._transport.getOptionalContentConfig(renderingIntent);
      }
      getPermissions() {
        return this._transport.getPermissions();
      }
      getMetadata() {
        return this._transport.getMetadata();
      }
      getMarkInfo() {
        return this._transport.getMarkInfo();
      }
      getData() {
        return this._transport.getData();
      }
      saveDocument() {
        return this._transport.saveDocument();
      }
      getDownloadInfo() {
        return this._transport.downloadInfoCapability.promise;
      }
      cleanup(keepLoadedFonts = false) {
        return this._transport.startCleanup(keepLoadedFonts || this.isPureXfa);
      }
      destroy() {
        return this.loadingTask.destroy();
      }
      cachedPageNumber(ref) {
        return this._transport.cachedPageNumber(ref);
      }
      get loadingParams() {
        return this._transport.loadingParams;
      }
      get loadingTask() {
        return this._transport.loadingTask;
      }
      getFieldObjects() {
        return this._transport.getFieldObjects();
      }
      hasJSActions() {
        return this._transport.hasJSActions();
      }
      getCalculationOrderIds() {
        return this._transport.getCalculationOrderIds();
      }
    };
    PDFPageProxy = class {
      #pendingCleanup = false;
      constructor(pageIndex, pageInfo, transport, pdfBug = false) {
        this._pageIndex = pageIndex;
        this._pageInfo = pageInfo;
        this._transport = transport;
        this._stats = pdfBug ? new StatTimer() : null;
        this._pdfBug = pdfBug;
        this.commonObjs = transport.commonObjs;
        this.objs = new PDFObjects();
        this._intentStates = new Map();
        this.destroyed = false;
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
        scale,
        rotation = this.rotate,
        offsetX = 0,
        offsetY = 0,
        dontFlip = false
      } = {}) {
        return new PageViewport({
          viewBox: this.view,
          userUnit: this.userUnit,
          scale,
          rotation,
          offsetX,
          offsetY,
          dontFlip
        });
      }
      getAnnotations({
        intent = "display"
      } = {}) {
        const {
          renderingIntent
        } = this._transport.getRenderingIntent(intent);
        return this._transport.getAnnotations(this._pageIndex, renderingIntent);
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
        canvasContext,
        canvas = canvasContext.canvas,
        viewport,
        intent = "display",
        annotationMode = AnnotationMode.ENABLE,
        transform: transform2 = null,
        background = null,
        optionalContentConfigPromise = null,
        annotationCanvasMap = null,
        pageColors = null,
        printAnnotationStorage = null,
        isEditing = false,
        recordOperations = false,
        operationsFilter = null
      }) {
        this._stats?.time("Overall");
        const intentArgs = this._transport.getRenderingIntent(intent, annotationMode, printAnnotationStorage, isEditing);
        const {
          renderingIntent,
          cacheKey: cacheKey2
        } = intentArgs;
        this.#pendingCleanup = false;
        optionalContentConfigPromise ||= this._transport.getOptionalContentConfig(renderingIntent);
        let intentState = this._intentStates.get(cacheKey2);
        if (!intentState) {
          intentState = Object.create(null);
          this._intentStates.set(cacheKey2, intentState);
        }
        if (intentState.streamReaderCancelTimeout) {
          clearTimeout(intentState.streamReaderCancelTimeout);
          intentState.streamReaderCancelTimeout = null;
        }
        const intentPrint = !!(renderingIntent & RenderingIntentFlag.PRINT);
        if (!intentState.displayReadyCapability) {
          intentState.displayReadyCapability = Promise.withResolvers();
          intentState.operatorList = {
            fnArray: [],
            argsArray: [],
            lastChunk: false,
            separateAnnots: null
          };
          this._stats?.time("Page Request");
          this._pumpOperatorList(intentArgs);
        }
        const recordForDebugger = Boolean(this._pdfBug && globalThis.StepperManager?.enabled);
        const shouldRecordOperations = !this.recordedBBoxes && (recordOperations || recordForDebugger);
        const complete = error3 => {
          intentState.renderTasks.delete(internalRenderTask);
          if (shouldRecordOperations) {
            const recordedBBoxes = internalRenderTask.gfx?.dependencyTracker.take();
            if (recordedBBoxes) {
              if (internalRenderTask.stepper) {
                internalRenderTask.stepper.setOperatorBBoxes(recordedBBoxes, internalRenderTask.gfx.dependencyTracker.takeDebugMetadata());
              }
              if (recordOperations) {
                this.recordedBBoxes = recordedBBoxes;
              }
            }
          }
          if (intentPrint) {
            this.#pendingCleanup = true;
          }
          this.#tryCleanup();
          if (error3) {
            internalRenderTask.capability.reject(error3);
            this._abortOperatorList({
              intentState,
              reason: error3 instanceof Error ? error3 : new Error(error3)
            });
          } else {
            internalRenderTask.capability.resolve();
          }
          if (this._stats) {
            this._stats.timeEnd("Rendering");
            this._stats.timeEnd("Overall");
            if (globalThis.Stats?.enabled) {
              globalThis.Stats.add(this.pageNumber, this._stats);
            }
          }
        };
        const internalRenderTask = new InternalRenderTask({
          callback: complete,
          params: {
            canvas,
            canvasContext,
            dependencyTracker: shouldRecordOperations ? new CanvasDependencyTracker(canvas, intentState.operatorList.length, recordForDebugger) : null,
            viewport,
            transform: transform2,
            background
          },
          objs: this.objs,
          commonObjs: this.commonObjs,
          annotationCanvasMap,
          operatorList: intentState.operatorList,
          pageIndex: this._pageIndex,
          canvasFactory: this._transport.canvasFactory,
          filterFactory: this._transport.filterFactory,
          useRequestAnimationFrame: !intentPrint,
          pdfBug: this._pdfBug,
          pageColors,
          enableHWA: this._transport.enableHWA,
          operationsFilter
        });
        (intentState.renderTasks ||= new Set()).add(internalRenderTask);
        const renderTask = internalRenderTask.task;
        Promise.all([intentState.displayReadyCapability.promise, optionalContentConfigPromise]).then(([transparency, optionalContentConfig]) => {
          if (this.destroyed) {
            complete();
            return;
          }
          this._stats?.time("Rendering");
          if (!(optionalContentConfig.renderingIntent & renderingIntent)) {
            throw new Error("Must use the same `intent`-argument when calling the `PDFPageProxy.render` and `PDFDocumentProxy.getOptionalContentConfig` methods.");
          }
          internalRenderTask.initializeGraphics({
            transparency,
            optionalContentConfig
          });
          internalRenderTask.operatorListChanged();
        }).catch(complete);
        return renderTask;
      }
      getOperatorList({
        intent = "display",
        annotationMode = AnnotationMode.ENABLE,
        printAnnotationStorage = null,
        isEditing = false
      } = {}) {
        function operatorListChanged() {
          if (intentState.operatorList.lastChunk) {
            intentState.opListReadCapability.resolve(intentState.operatorList);
            intentState.renderTasks.delete(opListTask);
          }
        }
        const intentArgs = this._transport.getRenderingIntent(intent, annotationMode, printAnnotationStorage, isEditing, true);
        let intentState = this._intentStates.get(intentArgs.cacheKey);
        if (!intentState) {
          intentState = Object.create(null);
          this._intentStates.set(intentArgs.cacheKey, intentState);
        }
        let opListTask;
        if (!intentState.opListReadCapability) {
          opListTask = Object.create(null);
          opListTask.operatorListChanged = operatorListChanged;
          intentState.opListReadCapability = Promise.withResolvers();
          (intentState.renderTasks ||= new Set()).add(opListTask);
          intentState.operatorList = {
            fnArray: [],
            argsArray: [],
            lastChunk: false,
            separateAnnots: null
          };
          this._stats?.time("Page Request");
          this._pumpOperatorList(intentArgs);
        }
        return intentState.opListReadCapability.promise;
      }
      streamTextContent({
        includeMarkedContent = false,
        disableNormalization = false
      } = {}) {
        const TEXT_CONTENT_CHUNK_SIZE = 100;
        return this._transport.messageHandler.sendWithStream("GetTextContent", {
          pageIndex: this._pageIndex,
          includeMarkedContent: includeMarkedContent === true,
          disableNormalization: disableNormalization === true
        }, {
          highWaterMark: TEXT_CONTENT_CHUNK_SIZE,
          size(textContent) {
            return textContent.items.length;
          }
        });
      }
      getTextContent(params = {}) {
        if (this._transport._htmlForXfa) {
          return this.getXfa().then(xfa => XfaText.textContent(xfa));
        }
        const readableStream2 = this.streamTextContent(params);
        return new Promise(function (resolve31, reject2) {
          function pump() {
            reader.read().then(function ({
              value,
              done
            }) {
              if (done) {
                resolve31(textContent);
                return;
              }
              textContent.lang ??= value.lang;
              Object.assign(textContent.styles, value.styles);
              textContent.items.push(...value.items);
              pump();
            }, reject2);
          }
          const reader = readableStream2.getReader();
          const textContent = {
            items: [],
            styles: Object.create(null),
            lang: null
          };
          pump();
        });
      }
      getStructTree() {
        return this._transport.getStructTree(this._pageIndex);
      }
      _destroy() {
        this.destroyed = true;
        const waitOn = [];
        for (const intentState of this._intentStates.values()) {
          this._abortOperatorList({
            intentState,
            reason: new Error("Page was destroyed."),
            force: true
          });
          if (intentState.opListReadCapability) {
            continue;
          }
          for (const internalRenderTask of intentState.renderTasks) {
            waitOn.push(internalRenderTask.completed);
            internalRenderTask.cancel();
          }
        }
        this.objs.clear();
        this.#pendingCleanup = false;
        return Promise.all(waitOn);
      }
      cleanup(resetStats = false) {
        this.#pendingCleanup = true;
        const success = this.#tryCleanup();
        if (resetStats && success) {
          this._stats &&= new StatTimer();
        }
        return success;
      }
      #tryCleanup() {
        if (!this.#pendingCleanup || this.destroyed) {
          return false;
        }
        for (const {
          renderTasks,
          operatorList
        } of this._intentStates.values()) {
          if (renderTasks.size > 0 || !operatorList.lastChunk) {
            return false;
          }
        }
        this._intentStates.clear();
        this.objs.clear();
        this.#pendingCleanup = false;
        return true;
      }
      _startRenderPage(transparency, cacheKey2) {
        const intentState = this._intentStates.get(cacheKey2);
        if (!intentState) {
          return;
        }
        this._stats?.timeEnd("Page Request");
        intentState.displayReadyCapability?.resolve(transparency);
      }
      _renderPageChunk(operatorListChunk, intentState) {
        for (let i = 0, ii2 = operatorListChunk.length; i < ii2; i++) {
          intentState.operatorList.fnArray.push(operatorListChunk.fnArray[i]);
          intentState.operatorList.argsArray.push(operatorListChunk.argsArray[i]);
        }
        intentState.operatorList.lastChunk = operatorListChunk.lastChunk;
        intentState.operatorList.separateAnnots = operatorListChunk.separateAnnots;
        for (const internalRenderTask of intentState.renderTasks) {
          internalRenderTask.operatorListChanged();
        }
        if (operatorListChunk.lastChunk) {
          this.#tryCleanup();
        }
      }
      _pumpOperatorList({
        renderingIntent,
        cacheKey: cacheKey2,
        annotationStorageSerializable,
        modifiedIds
      }) {
        const {
          map: map4,
          transfer
        } = annotationStorageSerializable;
        const readableStream2 = this._transport.messageHandler.sendWithStream("GetOperatorList", {
          pageIndex: this._pageIndex,
          intent: renderingIntent,
          cacheKey: cacheKey2,
          annotationStorage: map4,
          modifiedIds
        }, transfer);
        const reader = readableStream2.getReader();
        const intentState = this._intentStates.get(cacheKey2);
        intentState.streamReader = reader;
        const pump = () => {
          reader.read().then(({
            value,
            done
          }) => {
            if (done) {
              intentState.streamReader = null;
              return;
            }
            if (this._transport.destroyed) {
              return;
            }
            this._renderPageChunk(value, intentState);
            pump();
          }, reason => {
            intentState.streamReader = null;
            if (this._transport.destroyed) {
              return;
            }
            if (intentState.operatorList) {
              intentState.operatorList.lastChunk = true;
              for (const internalRenderTask of intentState.renderTasks) {
                internalRenderTask.operatorListChanged();
              }
              this.#tryCleanup();
            }
            if (intentState.displayReadyCapability) {
              intentState.displayReadyCapability.reject(reason);
            } else if (intentState.opListReadCapability) {
              intentState.opListReadCapability.reject(reason);
            } else {
              throw reason;
            }
          });
        };
        pump();
      }
      _abortOperatorList({
        intentState,
        reason,
        force = false
      }) {
        if (!intentState.streamReader) {
          return;
        }
        if (intentState.streamReaderCancelTimeout) {
          clearTimeout(intentState.streamReaderCancelTimeout);
          intentState.streamReaderCancelTimeout = null;
        }
        if (!force) {
          if (intentState.renderTasks.size > 0) {
            return;
          }
          if (reason instanceof RenderingCancelledException) {
            let delay3 = RENDERING_CANCELLED_TIMEOUT;
            if (reason.extraDelay > 0 && reason.extraDelay < 1e3) {
              delay3 += reason.extraDelay;
            }
            intentState.streamReaderCancelTimeout = setTimeout(() => {
              intentState.streamReaderCancelTimeout = null;
              this._abortOperatorList({
                intentState,
                reason,
                force: true
              });
            }, delay3);
            return;
          }
        }
        intentState.streamReader.cancel(new AbortException(reason.message)).catch(() => {});
        intentState.streamReader = null;
        if (this._transport.destroyed) {
          return;
        }
        for (const [curCacheKey, curIntentState] of this._intentStates) {
          if (curIntentState === intentState) {
            this._intentStates.delete(curCacheKey);
            break;
          }
        }
        this.cleanup();
      }
      get stats() {
        return this._stats;
      }
    };