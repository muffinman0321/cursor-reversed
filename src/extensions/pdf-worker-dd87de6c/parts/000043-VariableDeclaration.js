var PDFParse = class {
  options;
  doc;
  progress = {
    loaded: -1,
    total: 0
  };
  /**
   * Create a new parser with `LoadParameters`.
   * Converts Node.js `Buffer` data to `Uint8Array` automatically and ensures a default verbosity level.
   * @param options - Initialization parameters.
   */
  constructor(options) {
    if (options.verbosity === void 0) {
      options.verbosity = VerbosityLevel.ERRORS;
    }
    if (typeof Buffer !== "undefined" && options.data instanceof Buffer) {
      options.data = new Uint8Array(options.data);
    }
    this.options = options;
  }
  async destroy() {
    if (this.doc) {
      await this.doc.destroy();
      this.doc = void 0;
    }
  }
  // biome-ignore-start lint/suspicious/noExplicitAny: unsupported underline type
  static get isNodeJS() {
    const isNodeJS2 = typeof process === "object" && `${process}` === "[object process]" && !process.versions.nw && !(process.versions.electron && typeof process.type !== "undefined" && process.type !== "browser");
    return isNodeJS2;
  }
  static setWorker(workerSrc) {
    if (typeof globalThis.pdfjs === "undefined") {
      globalThis.pdfjs = pdf_exports;
    }
    if (pdf_exports?.GlobalWorkerOptions === null) return "";
    if (workerSrc !== void 0) {
      GlobalWorkerOptions.workerSrc = workerSrc;
      return GlobalWorkerOptions.workerSrc;
    }
    return GlobalWorkerOptions.workerSrc;
  }
  // biome-ignore-end lint/suspicious/noExplicitAny: unsupported underline type
  /**
   * Load document-level metadata (info, outline, permissions, page labels) and optionally gather per-page link details.
   * @param params - Parse options; set `parsePageInfo` to collect per-page metadata described in `ParseParameters`.
   * @returns Aggregated document metadata in an `InfoResult`.
   */
  async getInfo(params = {}) {
    const doc = await this.load();
    const result = new InfoResult(doc.numPages);
    const {
      info: info2,
      metadata
    } = await doc.getMetadata();
    result.info = info2;
    result.metadata = metadata;
    result.fingerprints = doc.fingerprints;
    result.outline = await doc.getOutline();
    result.permission = await doc.getPermissions();
    const pageLabels = await doc.getPageLabels();
    if (params.parsePageInfo) {
      for (let i = 1; i <= result.total; i++) {
        if (this.shouldParse(i, result.total, params)) {
          const page = await doc.getPage(i);
          const pageLinkResult = await this.getPageLinks(page);
          pageLinkResult.pageLabel = pageLabels?.[page.pageNumber];
          result.pages.push(pageLinkResult);
          page.cleanup();
        }
      }
    }
    return result;
  }
  async getPageLinks(page) {
    const viewport = page.getViewport({
      scale: 1
    });
    const result = {
      pageNumber: page.pageNumber,
      links: [],
      width: viewport.width,
      height: viewport.height
    };
    const annotations = (await page.getAnnotations({
      intent: "display"
    })) || [];
    for (const i of annotations) {
      if (i.subtype !== "Link") continue;
      const url = i.url ?? i.unsafeUrl;
      if (!url) continue;
      const text = i.overlaidText || "";
      result.links.push({
        url,
        text
      });
    }
    return result;
  }
  /**
   * Extract plain text for each requested page, optionally enriching hyperlinks and enforcing line or cell separators.
   * @param params - Parse options controlling pagination, link handling, and line/cell thresholds.
   * @returns A `TextResult` containing page-wise text and a concatenated document string.
   */
  async getText(params = {}) {
    const doc = await this.load();
    const result = new TextResult(doc.numPages);
    for (let i = 1; i <= result.total; i++) {
      if (this.shouldParse(i, result.total, params)) {
        const page = await doc.getPage(i);
        const text = await this.getPageText(page, params, result.total);
        result.pages.push({
          text,
          num: i
        });
        page.cleanup();
      }
    }
    for (const page of result.pages) {
      if (params.pageJoiner) {
        let pageNumber = params.pageJoiner.replace("page_number", `${page.num}`);
        pageNumber = pageNumber.replace("total_number", `${result.total}`);
        result.text += `${page.text}
${pageNumber}

`;
      } else {
        result.text += `${page.text}

`;
      }
    }
    return result;
  }
  async load() {
    try {
      if (this.doc === void 0) {
        const loadingTask = getDocument(this.options);
        loadingTask.onProgress = progress => {
          this.progress = progress;
        };
        this.doc = await loadingTask.promise;
      }
      return this.doc;
    } catch (error) {
      throw getException(error);
    }
  }
  shouldParse(currentPage, totalPage, params) {
    params.partial = params?.partial ?? [];
    params.first = params?.first ?? 0;
    params.last = params?.last ?? 0;
    if (params.partial.length > 0) {
      if (params.partial.includes(currentPage)) {
        return true;
      }
      return false;
    }
    if (params.first > 0 && params.last > 0) {
      if (currentPage >= params.first && currentPage <= params.last) {
        return true;
      }
      return false;
    }
    if (params.first > 0) {
      if (currentPage <= params.first) {
        return true;
      }
      return false;
    }
    if (params.last > 0) {
      if (currentPage > totalPage - params.last) {
        return true;
      }
      return false;
    }
    return true;
  }
  async getPageText(page, parseParams, total) {
    const viewport = page.getViewport({
      scale: 1
    });
    const params = setDefaultParseParameters(parseParams);
    const textContent = await page.getTextContent({
      includeMarkedContent: !!params.includeMarkedContent,
      disableNormalization: !!params.disableNormalization
    });
    let links = /* @__PURE__ */new Map();
    if (params.parseHyperlinks) {
      links = await this.getHyperlinks(page, viewport);
    }
    const strBuf = [];
    let lastX;
    let lastY;
    let lineHeight = 0;
    for (const item of textContent.items) {
      if (!("str" in item)) continue;
      const tm = item.transform ?? item.transform;
      const [x, y] = viewport.convertToViewportPoint(tm[4], tm[5]);
      if (params.parseHyperlinks) {
        const posArr = links.get(item.str) || [];
        const hit = posArr.find(l => x >= l.rect.left && x <= l.rect.right && y >= l.rect.top && y <= l.rect.bottom);
        if (hit) {
          item.str = `[${item.str}](${hit.url})`;
        }
      }
      if (params.lineEnforce) {
        if (lastY !== void 0 && Math.abs(lastY - y) > params.lineThreshold) {
          const lastItem = strBuf.length ? strBuf[strBuf.length - 1] : void 0;
          const isCurrentItemHasNewLine = item.str.startsWith("\n") || item.str.trim() === "" && item.hasEOL;
          if (lastItem?.endsWith("\n") === false && !isCurrentItemHasNewLine) {
            const ydiff = Math.abs(lastY - y);
            if (ydiff - 1 > lineHeight) {
              strBuf.push("\n");
              lineHeight = 0;
            }
          }
        }
      }
      if (params.cellSeparator) {
        if (lastY !== void 0 && Math.abs(lastY - y) < params.lineThreshold) {
          if (lastX !== void 0 && Math.abs(lastX - x) > params.cellThreshold) {
            item.str = `${params.cellSeparator}${item.str}`;
          }
        }
      }
      strBuf.push(item.str);
      lastX = x + item.width;
      lastY = y;
      lineHeight = Math.max(lineHeight, item.height);
      if (item.hasEOL) {
        strBuf.push("\n");
      }
      if (item.hasEOL || item.str.endsWith("\n")) {
        lineHeight = 0;
      }
    }
    if (params.itemJoiner) {
      return strBuf.join(params.itemJoiner);
    }
    return strBuf.join("");
  }
  async getHyperlinks(page, viewport) {
    const result = /* @__PURE__ */new Map();
    const annotations = (await page.getAnnotations({
      intent: "display"
    })) || [];
    for (const i of annotations) {
      if (i.subtype !== "Link") continue;
      const url = i.url ?? i.unsafeUrl;
      if (!url) continue;
      const text = i.overlaidText;
      if (!text) continue;
      const rectVp = viewport.convertToViewportRectangle(i.rect);
      const left = Math.min(rectVp[0], rectVp[2]) - 0.5;
      const top = Math.min(rectVp[1], rectVp[3]) - 0.5;
      const right = Math.max(rectVp[0], rectVp[2]) + 0.5;
      const bottom = Math.max(rectVp[1], rectVp[3]) + 0.5;
      const pos = {
        rect: {
          left,
          top,
          right,
          bottom
        },
        url,
        text,
        used: false
      };
      const el = result.get(text);
      if (el) {
        el.push(pos);
      } else {
        result.set(text, [pos]);
      }
    }
    return result;
  }
  /**
   * Extract embedded images from requested pages.
   *
   * Behavior notes:
   * - Pages are selected according to ParseParameters (partial, first, last).
   * - Images smaller than `params.imageThreshold` (width OR height) are skipped.
   * - Returned ImageResult contains per-page PageImages; each image entry includes:
   *     - data: Uint8Array (present when params.imageBuffer === true)
   *     - dataUrl: string (present when params.imageDataUrl === true)
   *     - width, height, kind, name
   * - Works in both Node.js (canvas.toBuffer) and browser (canvas.toDataURL) environments.
   *
   * @param params - ParseParameters controlling page selection, thresholds and output format.
   * @returns Promise<ImageResult> with extracted images grouped by page.
   */
  async getImage(params = {}) {
    const doc = await this.load();
    const result = new ImageResult(doc.numPages);
    setDefaultParseParameters(params);
    for (let i = 1; i <= result.total; i++) {
      if (this.shouldParse(i, result.total, params)) {
        const page = await doc.getPage(i);
        const ops = await page.getOperatorList();
        const pageImages = {
          pageNumber: i,
          images: []
        };
        result.pages.push(pageImages);
        for (let j = 0; j < ops.fnArray.length; j++) {
          if (ops.fnArray[j] === OPS.paintInlineImageXObject || ops.fnArray[j] === OPS.paintImageXObject) {
            const name = ops.argsArray[j][0];
            const isCommon = page.commonObjs.has(name);
            const imgPromise = isCommon ? this.resolveEmbeddedImage(page.commonObjs, name) : this.resolveEmbeddedImage(page.objs, name);
            const {
              width,
              height,
              kind,
              data
            } = await imgPromise;
            if (params.imageThreshold) {
              if (params.imageThreshold >= width || params.imageThreshold >= height) {
                continue;
              }
            }
            const canvasFactory = doc.canvasFactory;
            const canvasAndContext = canvasFactory.create(width, height);
            const context = canvasAndContext.context;
            let imgData = null;
            if (kind === util_ImageKind.RGBA_32BPP) {
              imgData = context.createImageData(width, height);
              imgData.data.set(data);
            } else {
              imgData = context.createImageData(width, height);
              this.convertToRGBA({
                src: data,
                dest: new Uint32Array(imgData.data.buffer),
                width,
                height,
                kind
              });
            }
            context.putImageData(imgData, 0, 0);
            let buffer = new Uint8Array();
            let dataUrl = "";
            if (typeof canvasAndContext.canvas.toBuffer === "function") {
              let nodeBuffer;
              if (params.imageBuffer) {
                nodeBuffer = canvasAndContext.canvas.toBuffer("image/png");
                buffer = new Uint8Array(nodeBuffer);
              }
              if (params.imageDataUrl) {
                if (nodeBuffer) {
                  dataUrl = `data:image/png;base64,${nodeBuffer.toString("base64")}`;
                } else {
                  nodeBuffer = canvasAndContext.canvas.toBuffer("image/png");
                  buffer = new Uint8Array(nodeBuffer);
                  dataUrl = `data:image/png;base64,${nodeBuffer.toString("base64")}`;
                }
              }
            } else {
              if (params.imageBuffer) {
                const imageData = canvasAndContext.context.getImageData(0, 0, canvasAndContext.canvas.width, canvasAndContext.canvas.height);
                buffer = new Uint8Array(imageData.data);
              }
              if (params.imageDataUrl) {
                dataUrl = canvasAndContext.canvas.toDataURL("image/png");
              }
            }
            pageImages.images.push({
              data: buffer,
              dataUrl,
              name,
              height,
              width,
              kind
            });
          }
        }
      }
    }
    return result;
  }
  convertToRGBA({
    src,
    dest,
    width,
    height,
    kind
  }) {
    if (kind === util_ImageKind.RGB_24BPP) {
      for (let i = 0, j = 0; i < src.length; i += 3, j++) {
        const r = src[i];
        const g = src[i + 1];
        const b = src[i + 2];
        dest[j] = 255 << 24 | b << 16 | g << 8 | r;
      }
    } else if (kind === util_ImageKind.GRAYSCALE_1BPP) {
      let pixelIndex = 0;
      for (let i = 0; i < src.length; i++) {
        const byte = src[i];
        for (let bit = 7; bit >= 0; bit--) {
          if (pixelIndex >= width * height) break;
          const isWhite = (byte >> bit & 1) === 1;
          const gray = isWhite ? 255 : 0;
          dest[pixelIndex++] = 255 << 24 | gray << 16 | gray << 8 | gray;
        }
      }
    } else if (kind === void 0 || kind === null) {
      const bytesPerPixel = src.length / (width * height);
      if (Math.abs(bytesPerPixel - 3) < 0.1) {
        for (let i = 0, j = 0; i < src.length; i += 3, j++) {
          const r = src[i];
          const g = src[i + 1];
          const b = src[i + 2];
          dest[j] = 255 << 24 | b << 16 | g << 8 | r;
        }
      } else if (Math.abs(bytesPerPixel - 4) < 0.1) {
        for (let i = 0, j = 0; i < src.length; i += 4, j++) {
          const r = src[i];
          const g = src[i + 1];
          const b = src[i + 2];
          const a = src[i + 3];
          dest[j] = a << 24 | b << 16 | g << 8 | r;
        }
      } else if (Math.abs(bytesPerPixel - 1) < 0.1) {
        for (let i = 0; i < src.length; i++) {
          const gray = src[i];
          dest[i] = 255 << 24 | gray << 16 | gray << 8 | gray;
        }
      } else {
        throw new Error(`convertToRGBA: Cannot infer image format. kind: ${kind}, bytesPerPixel: ${bytesPerPixel}, width: ${width}, height: ${height}, dataLength: ${src.length}`);
      }
    } else {
      throw new Error(`convertToRGBA: Unsupported image kind: ${kind}. Available kinds: GRAYSCALE_1BPP=${util_ImageKind.GRAYSCALE_1BPP}, RGB_24BPP=${util_ImageKind.RGB_24BPP}, RGBA_32BPP=${util_ImageKind.RGBA_32BPP}`);
    }
  }
  resolveEmbeddedImage(pdfObjects, name) {
    return new Promise((resolve, reject) => {
      pdfObjects.get(name, imgData => {
        if (imgData) {
          let dataBuff;
          if (imgData.data instanceof Uint8Array) {
            dataBuff = imgData.data;
          } else if (imgData.data instanceof Uint8ClampedArray) {
            dataBuff = new Uint8Array(imgData.data);
          } else if (imgData.data?.buffer) {
            dataBuff = new Uint8Array(imgData.data.buffer);
          } else if (imgData.bitmap) {
            const canvasFactory = this.doc.canvasFactory;
            const canvasAndContext = canvasFactory.create(imgData.bitmap.width, imgData.bitmap.height);
            canvasAndContext.context.drawImage(imgData.bitmap, 0, 0);
            const imageData = canvasAndContext.context.getImageData(0, 0, imgData.bitmap.width, imgData.bitmap.height);
            dataBuff = new Uint8Array(imageData.data.buffer);
          } else if (ArrayBuffer.isView(imgData.data)) {
            dataBuff = new Uint8Array(imgData.data.buffer, imgData.data.byteOffset, imgData.data.byteLength);
          }
          if (!dataBuff) {
            reject(new Error(`Image object ${name}: data field is empty or invalid. Available fields: ${Object.keys(imgData).join(", ")}`));
            return;
          }
          if (dataBuff.length === 0) {
            reject(new Error(`Image object ${name}: data buffer is empty (length: 0)`));
            return;
          }
          resolve({
            width: imgData.width,
            height: imgData.height,
            kind: imgData.kind,
            data: dataBuff
          });
        } else {
          reject(new Error(`Image object ${name} not found`));
        }
      });
    });
  }
  /**
   * Render pages to raster screenshots.
   *
   * Behavior notes:
   * - Pages are selected according to ParseParameters (partial, first, last).
   * - Use params.scale for zoom; if params.desiredWidth is specified it takes precedence.
   * - Each ScreenshotResult page contains:
   *     - data: Uint8Array (when params.imageBuffer === true)
   *     - dataUrl: string (when params.imageDataUrl === true)
   *     - pageNumber, width, height, scale
   * - Works in both Node.js (canvas.toBuffer) and browser (canvas.toDataURL) environments.
   *
   * @param parseParams - ParseParameters controlling page selection and render options.
   * @returns Promise<ScreenshotResult> with rendered page images.
   */
  async getScreenshot(parseParams = {}) {
    const params = setDefaultParseParameters(parseParams);
    const doc = await this.load();
    const result = new ScreenshotResult(doc.numPages);
    if (this.doc === void 0) {
      throw new Error("PDF document not loaded");
    }
    for (let i = 1; i <= result.total; i++) {
      if (this.shouldParse(i, result.total, params)) {
        const page = await this.doc.getPage(i);
        let viewport = page.getViewport({
          scale: params.scale
        });
        if (params.desiredWidth) {
          viewport = page.getViewport({
            scale: 1
          });
          const scale = params.desiredWidth / viewport.width;
          viewport = page.getViewport({
            scale
          });
        }
        const canvasFactory = this.doc.canvasFactory;
        const canvasAndContext = canvasFactory.create(viewport.width, viewport.height);
        const renderContext = {
          canvasContext: canvasAndContext.context,
          viewport,
          canvas: canvasAndContext.canvas
        };
        const renderTask = page.render(renderContext);
        await renderTask.promise;
        let data = new Uint8Array();
        let dataUrl = "";
        if (typeof canvasAndContext.canvas.toBuffer === "function") {
          let nodeBuffer;
          if (params.imageBuffer) {
            nodeBuffer = canvasAndContext.canvas.toBuffer("image/png");
            data = new Uint8Array(nodeBuffer);
          }
          if (params.imageDataUrl) {
            if (nodeBuffer) {
              dataUrl = `data:image/png;base64,${nodeBuffer.toString("base64")}`;
            } else {
              nodeBuffer = canvasAndContext.canvas.toBuffer("image/png");
              data = new Uint8Array(nodeBuffer);
              dataUrl = `data:image/png;base64,${nodeBuffer.toString("base64")}`;
            }
          }
        } else {
          if (params.imageBuffer) {
            const imageData = canvasAndContext.context.getImageData(0, 0, canvasAndContext.canvas.width, canvasAndContext.canvas.height);
            data = new Uint8Array(imageData.data);
          }
          if (params.imageDataUrl) {
            dataUrl = canvasAndContext.canvas.toDataURL("image/png");
          }
        }
        result.pages.push({
          data,
          dataUrl,
          pageNumber: i,
          width: viewport.width,
          height: viewport.height,
          scale: viewport.scale
        });
        page.cleanup();
      }
    }
    return result;
  }
  /**
   * Detect and extract tables from pages by analysing vector drawing operators, then populate cells with text.
   *
   * Behavior notes:
   * - Scans operator lists for rectangles/lines that form table grids (uses PathGeometry and LineStore).
   * - Normalizes detected geometry and matches positioned text to table cells.
   * - Honors ParseParameters for page selection.
   *
   * @param params - ParseParameters controlling which pages to analyse (partial/first/last).
   * @returns Promise<TableResult> containing discovered tables per page.
   */
  async getTable(params = {}) {
    const doc = await this.load();
    const result = new TableResult(doc.numPages);
    if (this.doc === void 0) {
      throw new Error("PDF document not loaded");
    }
    for (let i = 1; i <= result.total; i++) {
      if (this.shouldParse(i, result.total, params)) {
        const page = await this.doc.getPage(i);
        const store = await this.getPageTables(page);
        store.normalize();
        const tableDataArr = store.getTableData();
        await this.fillPageTables(page, tableDataArr);
        const pageTableResult = {
          num: i,
          tables: []
        };
        for (const table of tableDataArr) {
          pageTableResult.tables.push(table.toArray());
        }
        result.pages.push(pageTableResult);
        page.cleanup();
      }
    }
    return result;
  }
  getPathGeometry(mm) {
    const width = mm[2] - mm[0];
    const height = mm[3] - mm[1];
    if (mm[0] === Infinity) {
      return PathGeometry.undefined;
    }
    if (width > 5 && height > 5) {
      return PathGeometry.rectangle;
    } else if (width > 5 && height === 0) {
      return PathGeometry.hline;
    } else if (width === 0 && height > 5) {
      return PathGeometry.vline;
    }
    return PathGeometry.undefined;
  }
  async getPageTables(page) {
    const lineStore = new LineStore();
    const viewport = page.getViewport({
      scale: 1
    });
    let transformMatrix = [1, 0, 0, 1, 0, 0];
    const transformStack = [];
    const opList = await page.getOperatorList();
    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];
      const op = args?.[0] ?? 0;
      const mm = args?.[2] ?? [Infinity, Infinity, -Infinity, -Infinity];
      if (fn === OPS.constructPath) {
        if (op === OPS.fill) {}
        if (op !== OPS.stroke) {
          continue;
        }
        const pg = this.getPathGeometry(mm);
        if (pg === PathGeometry.rectangle) {
          const rect = new Rectangle(new Point(mm[0], mm[1]), mm[2] - mm[0], mm[3] - mm[1]);
          rect.transform(transformMatrix);
          rect.transform(viewport.transform);
          lineStore.addRectangle(rect);
        } else if (pg === PathGeometry.hline || pg === PathGeometry.vline) {
          const from = new Point(mm[0], mm[1]);
          const to = new Point(mm[2], mm[3]);
          const line = new Line(from, to);
          line.transform(transformMatrix);
          line.transform(viewport.transform);
          lineStore.add(line);
        } else {}
      } else if (fn === OPS.setLineWidth) {} else if (fn === OPS.save) {
        transformStack.push(transformMatrix);
      } else if (fn === OPS.restore) {
        const restoredMatrix = transformStack.pop();
        if (restoredMatrix) {
          transformMatrix = restoredMatrix;
        }
      } else if (fn === OPS.transform) {
        transformMatrix = Util.transform(transformMatrix, args);
      }
    }
    return lineStore;
  }
  // private async getPageGeometry(page: PDFPageProxy): Promise<LineStore> {
  // 	const lineStore: LineStore = new LineStore();
  // 	const opList = await page.getOperatorList();
  // 	const viewport = page.getViewport({ scale: 1 });
  // 	let transformMatrix = [1, 0, 0, 1, 0, 0];
  // 	const transformStack: Array<Array<number>> = [];
  // 	let current_x: number = 0;
  // 	let current_y: number = 0;
  // 	for (let j = 0; j < opList.fnArray.length; j++) {
  // 		const fn = opList.fnArray[j];
  // 		const args = opList.argsArray[j];
  // 		if (fn === pdfjs.OPS.constructPath) {
  // 			while (args[0].length) {
  // 				const op = args[0].shift();
  // 				const combinedMatrix = pdfjs.Util.transform(viewport.transform, transformMatrix);
  // 				if (op === pdfjs.OPS.rectangle) {
  // 					const x = args[1].shift();
  // 					const y = args[1].shift();
  // 					const width = args[1].shift();
  // 					const height = args[1].shift();
  // 					if (Math.min(width, height) <= 2) {
  // 						// TODO remove
  // 						debugger;
  // 					}
  // 					const rect = new Rectangle(new Point(x, y), width, height);
  // 					rect.transform(combinedMatrix);
  // 					//rect.transform(viewport.transform);
  // 					lineStore.addRectangle(rect);
  // 				} else if (op === pdfjs.OPS.moveTo) {
  // 					current_x = args[1].shift();
  // 					current_y = args[1].shift();
  // 				} else if (op === pdfjs.OPS.lineTo) {
  // 					const x = args[1].shift();
  // 					const y = args[1].shift();
  // 					//default trasform
  // 					const from = new Point(current_x, current_y);
  // 					const to = new Point(x, y);
  // 					const line = new Line(from, to);
  // 					line.transform(combinedMatrix);
  // 					//line.transform(viewport.transform);
  // 					// // viewport transform
  // 					// const _from = viewport.convertToViewportPoint(line.from.x, line.from.y)
  // 					// const _to = viewport.convertToViewportPoint(line.to.x, line.to.y)
  // 					//
  // 					// const transformedLine = new Line(new Point(_from[0], _from[1]), new Point(_to[0], _to[1]))
  // 					lineStore.add(line);
  // 					current_x = x;
  // 					current_y = y;
  // 				}
  // 			}
  // 		} else if (fn === pdfjs.OPS.save) {
  // 			transformStack.push(transformMatrix);
  // 		} else if (fn === pdfjs.OPS.restore) {
  // 			const restoredMatrix = transformStack.pop();
  // 			if (restoredMatrix) {
  // 				transformMatrix = restoredMatrix;
  // 			}
  // 		} else if (fn === pdfjs.OPS.transform) {
  // 			//transformMatrix = this.transform_fn(transformMatrix, args);
  // 			transformMatrix = pdfjs.Util.transform(transformMatrix, args);
  // 		}
  // 	}
  // 	return lineStore;
  // }
  async fillPageTables(page, pageTables) {
    const viewport = page.getViewport({
      scale: 1
    });
    const textContent = await page.getTextContent({
      includeMarkedContent: false,
      disableNormalization: false
    });
    for (const textItem of textContent.items) {
      if (!("str" in textItem)) continue;
      const tx = Util.transform(Util.transform(viewport.transform, textItem.transform), [1, 0, 0, -1, 0, 0]);
      for (const pageTable of pageTables) {
        const cell = pageTable.findCell(tx[4], tx[5]);
        if (cell) {
          cell.text.push(textItem.str);
          if (textItem.hasEOL) {
            cell.text.push("\n");
          }
          break;
        }
      }
    }
  }
};

// ../agent/src/tools/core/read/pdf-worker.ts
async function extractPdfTextWorker(params) {
  const buffer = Buffer.isBuffer(params.bytes) ? params.bytes : Buffer.from(params.bytes);
  const parser = new PDFParse({
    data: buffer
  });
  try {
    const result = await parser.getText();
    return {
      text: typeof result.text === "string" ? result.text : ""
    };
  } finally {
    await parser.destroy();
  }
}