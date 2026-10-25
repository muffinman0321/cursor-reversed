__webpack_module_cache__ = {};
    (() => {
      __webpack_require__.d = (exports2, definition) => {
        for (var key in definition) {
          if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports2, key)) {
            Object.defineProperty(exports2, key, {
              enumerable: true,
              get: definition[key]
            });
          }
        }
      };
    })();
    (() => {
      __webpack_require__.o = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);
    })();
    es_array_push = __webpack_require__(4114);
    es_array_buffer_detached = __webpack_require__(6573);
    es_array_buffer_transfer = __webpack_require__(8100);
    es_array_buffer_transfer_to_fixed_length = __webpack_require__(7936);
    es_iterator_constructor = __webpack_require__(8111);
    es_iterator_reduce = __webpack_require__(8237);
    es_promise_try = __webpack_require__(1689);
    es_typed_array_with = __webpack_require__(9577);
    esnext_math_sum_precise = __webpack_require__(4235);
    esnext_uint8_array_from_base64 = __webpack_require__(9432);
    esnext_uint8_array_set_from_base64 = __webpack_require__(1549);
    esnext_uint8_array_set_from_hex = __webpack_require__(9797);
    esnext_uint8_array_to_base64 = __webpack_require__(9631);
    esnext_uint8_array_to_hex = __webpack_require__(5623);
    web_dom_exception_stack = __webpack_require__(4979);
    web_url_parse = __webpack_require__(5781);
    isNodeJS = typeof process === "object" && process + "" === "[object process]" && !process.versions.nw && !(process.versions.electron && process.type && process.type !== "browser");
    FONT_IDENTITY_MATRIX = [.001, 0, 0, .001, 0, 0];
    LINE_FACTOR = 1.35;
    LINE_DESCENT_FACTOR = .35;
    BASELINE_FACTOR = LINE_DESCENT_FACTOR / LINE_FACTOR;
    RenderingIntentFlag = {
      ANY: 1,
      DISPLAY: 2,
      PRINT: 4,
      SAVE: 8,
      ANNOTATIONS_FORMS: 16,
      ANNOTATIONS_STORAGE: 32,
      ANNOTATIONS_DISABLE: 64,
      IS_EDITING: 128,
      OPLIST: 256
    };
    AnnotationMode = {
      DISABLE: 0,
      ENABLE: 1,
      ENABLE_FORMS: 2,
      ENABLE_STORAGE: 3
    };
    AnnotationEditorPrefix = "pdfjs_internal_editor_";
    AnnotationEditorType = {
      DISABLE: -1,
      NONE: 0,
      FREETEXT: 3,
      HIGHLIGHT: 9,
      STAMP: 13,
      INK: 15,
      POPUP: 16,
      SIGNATURE: 101,
      COMMENT: 102
    };
    AnnotationEditorParamsType = {
      RESIZE: 1,
      CREATE: 2,
      FREETEXT_SIZE: 11,
      FREETEXT_COLOR: 12,
      FREETEXT_OPACITY: 13,
      INK_COLOR: 21,
      INK_THICKNESS: 22,
      INK_OPACITY: 23,
      HIGHLIGHT_COLOR: 31,
      HIGHLIGHT_THICKNESS: 32,
      HIGHLIGHT_FREE: 33,
      HIGHLIGHT_SHOW_ALL: 34,
      DRAW_STEP: 41
    };
    PermissionFlag = {
      PRINT: 4,
      MODIFY_CONTENTS: 8,
      COPY: 16,
      MODIFY_ANNOTATIONS: 32,
      FILL_INTERACTIVE_FORMS: 256,
      COPY_FOR_ACCESSIBILITY: 512,
      ASSEMBLE: 1024,
      PRINT_HIGH_QUALITY: 2048
    };
    TextRenderingMode = {
      FILL: 0,
      STROKE: 1,
      FILL_STROKE: 2,
      INVISIBLE: 3,
      FILL_ADD_TO_PATH: 4,
      STROKE_ADD_TO_PATH: 5,
      FILL_STROKE_ADD_TO_PATH: 6,
      ADD_TO_PATH: 7,
      FILL_STROKE_MASK: 3,
      ADD_TO_PATH_FLAG: 4
    };
    util_ImageKind = {
      GRAYSCALE_1BPP: 1,
      RGB_24BPP: 2,
      RGBA_32BPP: 3
    };
    AnnotationType = {
      TEXT: 1,
      LINK: 2,
      FREETEXT: 3,
      LINE: 4,
      SQUARE: 5,
      CIRCLE: 6,
      POLYGON: 7,
      POLYLINE: 8,
      HIGHLIGHT: 9,
      UNDERLINE: 10,
      SQUIGGLY: 11,
      STRIKEOUT: 12,
      STAMP: 13,
      CARET: 14,
      INK: 15,
      POPUP: 16,
      FILEATTACHMENT: 17,
      SOUND: 18,
      MOVIE: 19,
      WIDGET: 20,
      SCREEN: 21,
      PRINTERMARK: 22,
      TRAPNET: 23,
      WATERMARK: 24,
      THREED: 25,
      REDACT: 26
    };
    AnnotationBorderStyleType = {
      SOLID: 1,
      DASHED: 2,
      BEVELED: 3,
      INSET: 4,
      UNDERLINE: 5
    };
    VerbosityLevel = {
      ERRORS: 0,
      WARNINGS: 1,
      INFOS: 5
    };
    OPS = {
      dependency: 1,
      setLineWidth: 2,
      setLineCap: 3,
      setLineJoin: 4,
      setMiterLimit: 5,
      setDash: 6,
      setRenderingIntent: 7,
      setFlatness: 8,
      setGState: 9,
      save: 10,
      restore: 11,
      transform: 12,
      moveTo: 13,
      lineTo: 14,
      curveTo: 15,
      curveTo2: 16,
      curveTo3: 17,
      closePath: 18,
      rectangle: 19,
      stroke: 20,
      closeStroke: 21,
      fill: 22,
      eoFill: 23,
      fillStroke: 24,
      eoFillStroke: 25,
      closeFillStroke: 26,
      closeEOFillStroke: 27,
      endPath: 28,
      clip: 29,
      eoClip: 30,
      beginText: 31,
      endText: 32,
      setCharSpacing: 33,
      setWordSpacing: 34,
      setHScale: 35,
      setLeading: 36,
      setFont: 37,
      setTextRenderingMode: 38,
      setTextRise: 39,
      moveText: 40,
      setLeadingMoveText: 41,
      setTextMatrix: 42,
      nextLine: 43,
      showText: 44,
      showSpacedText: 45,
      nextLineShowText: 46,
      nextLineSetSpacingShowText: 47,
      setCharWidth: 48,
      setCharWidthAndBounds: 49,
      setStrokeColorSpace: 50,
      setFillColorSpace: 51,
      setStrokeColor: 52,
      setStrokeColorN: 53,
      setFillColor: 54,
      setFillColorN: 55,
      setStrokeGray: 56,
      setFillGray: 57,
      setStrokeRGBColor: 58,
      setFillRGBColor: 59,
      setStrokeCMYKColor: 60,
      setFillCMYKColor: 61,
      shadingFill: 62,
      beginInlineImage: 63,
      beginImageData: 64,
      endInlineImage: 65,
      paintXObject: 66,
      markPoint: 67,
      markPointProps: 68,
      beginMarkedContent: 69,
      beginMarkedContentProps: 70,
      endMarkedContent: 71,
      beginCompat: 72,
      endCompat: 73,
      paintFormXObjectBegin: 74,
      paintFormXObjectEnd: 75,
      beginGroup: 76,
      endGroup: 77,
      beginAnnotation: 80,
      endAnnotation: 81,
      paintImageMaskXObject: 83,
      paintImageMaskXObjectGroup: 84,
      paintImageXObject: 85,
      paintInlineImageXObject: 86,
      paintInlineImageXObjectGroup: 87,
      paintImageXObjectRepeat: 88,
      paintImageMaskXObjectRepeat: 89,
      paintSolidColorImageMask: 90,
      constructPath: 91,
      setStrokeTransparent: 92,
      setFillTransparent: 93,
      rawFillPath: 94
    };
    DrawOPS = {
      moveTo: 0,
      lineTo: 1,
      curveTo: 2,
      closePath: 3
    };
    PasswordResponses = {
      NEED_PASSWORD: 1,
      INCORRECT_PASSWORD: 2
    };
    verbosity = VerbosityLevel.WARNINGS;
    BaseException = (function BaseExceptionClosure() {
      function BaseException2(message, name17) {
        this.message = message;
        this.name = name17;
      }
      BaseException2.prototype = new Error();
      BaseException2.constructor = BaseException2;
      return BaseException2;
    })();
    PasswordException = class extends BaseException {
      constructor(msg, code) {
        super(msg, "PasswordException");
        this.code = code;
      }
    };
    UnknownErrorException = class extends BaseException {
      constructor(msg, details) {
        super(msg, "UnknownErrorException");
        this.details = details;
      }
    };
    InvalidPDFException = class extends BaseException {
      constructor(msg) {
        super(msg, "InvalidPDFException");
      }
    };
    ResponseException = class extends BaseException {
      constructor(msg, status, missing) {
        super(msg, "ResponseException");
        this.status = status;
        this.missing = missing;
      }
    };
    FormatError = class extends BaseException {
      constructor(msg) {
        super(msg, "FormatError");
      }
    };
    AbortException = class extends BaseException {
      constructor(msg) {
        super(msg, "AbortException");
      }
    };
    util_FeatureTest = class {
      static get isLittleEndian() {
        return shadow(this, "isLittleEndian", isLittleEndian());
      }
      static get isEvalSupported() {
        return shadow(this, "isEvalSupported", isEvalSupported());
      }
      static get isOffscreenCanvasSupported() {
        return shadow(this, "isOffscreenCanvasSupported", typeof OffscreenCanvas !== "undefined");
      }
      static get isImageDecoderSupported() {
        return shadow(this, "isImageDecoderSupported", typeof ImageDecoder !== "undefined");
      }
      static get platform() {
        const {
          platform,
          userAgent
        } = navigator;
        return shadow(this, "platform", {
          isAndroid: userAgent.includes("Android"),
          isLinux: platform.includes("Linux"),
          isMac: platform.includes("Mac"),
          isWindows: platform.includes("Win"),
          isFirefox: userAgent.includes("Firefox")
        });
      }
      static get isCSSRoundSupported() {
        return shadow(this, "isCSSRoundSupported", globalThis.CSS?.supports?.("width: round(1.5px, 1px)"));
      }
    };
    hexNumbers = Array.from(Array(256).keys(), n => n.toString(16).padStart(2, "0"));
    Util = class {
      static makeHexColor(r, g2, b2) {
        return `#${hexNumbers[r]}${hexNumbers[g2]}${hexNumbers[b2]}`;
      }
      static domMatrixToTransform(dm) {
        return [dm.a, dm.b, dm.c, dm.d, dm.e, dm.f];
      }
      static scaleMinMax(transform2, minMax) {
        let temp;
        if (transform2[0]) {
          if (transform2[0] < 0) {
            temp = minMax[0];
            minMax[0] = minMax[2];
            minMax[2] = temp;
          }
          minMax[0] *= transform2[0];
          minMax[2] *= transform2[0];
          if (transform2[3] < 0) {
            temp = minMax[1];
            minMax[1] = minMax[3];
            minMax[3] = temp;
          }
          minMax[1] *= transform2[3];
          minMax[3] *= transform2[3];
        } else {
          temp = minMax[0];
          minMax[0] = minMax[1];
          minMax[1] = temp;
          temp = minMax[2];
          minMax[2] = minMax[3];
          minMax[3] = temp;
          if (transform2[1] < 0) {
            temp = minMax[1];
            minMax[1] = minMax[3];
            minMax[3] = temp;
          }
          minMax[1] *= transform2[1];
          minMax[3] *= transform2[1];
          if (transform2[2] < 0) {
            temp = minMax[0];
            minMax[0] = minMax[2];
            minMax[2] = temp;
          }
          minMax[0] *= transform2[2];
          minMax[2] *= transform2[2];
        }
        minMax[0] += transform2[4];
        minMax[1] += transform2[5];
        minMax[2] += transform2[4];
        minMax[3] += transform2[5];
      }
      static transform(m1, m2) {
        return [m1[0] * m2[0] + m1[2] * m2[1], m1[1] * m2[0] + m1[3] * m2[1], m1[0] * m2[2] + m1[2] * m2[3], m1[1] * m2[2] + m1[3] * m2[3], m1[0] * m2[4] + m1[2] * m2[5] + m1[4], m1[1] * m2[4] + m1[3] * m2[5] + m1[5]];
      }
      static multiplyByDOMMatrix(m2, md) {
        return [m2[0] * md.a + m2[2] * md.b, m2[1] * md.a + m2[3] * md.b, m2[0] * md.c + m2[2] * md.d, m2[1] * md.c + m2[3] * md.d, m2[0] * md.e + m2[2] * md.f + m2[4], m2[1] * md.e + m2[3] * md.f + m2[5]];
      }
      static applyTransform(p2, m2, pos = 0) {
        const p0 = p2[pos];
        const p1 = p2[pos + 1];
        p2[pos] = p0 * m2[0] + p1 * m2[2] + m2[4];
        p2[pos + 1] = p0 * m2[1] + p1 * m2[3] + m2[5];
      }
      static applyTransformToBezier(p2, transform2, pos = 0) {
        const m0 = transform2[0];
        const m1 = transform2[1];
        const m2 = transform2[2];
        const m3 = transform2[3];
        const m4 = transform2[4];
        const m5 = transform2[5];
        for (let i = 0; i < 6; i += 2) {
          const pI = p2[pos + i];
          const pI1 = p2[pos + i + 1];
          p2[pos + i] = pI * m0 + pI1 * m2 + m4;
          p2[pos + i + 1] = pI * m1 + pI1 * m3 + m5;
        }
      }
      static applyInverseTransform(p2, m2) {
        const p0 = p2[0];
        const p1 = p2[1];
        const d = m2[0] * m2[3] - m2[1] * m2[2];
        p2[0] = (p0 * m2[3] - p1 * m2[2] + m2[2] * m2[5] - m2[4] * m2[3]) / d;
        p2[1] = (-p0 * m2[1] + p1 * m2[0] + m2[4] * m2[1] - m2[5] * m2[0]) / d;
      }
      static axialAlignedBoundingBox(rect, transform2, output) {
        const m0 = transform2[0];
        const m1 = transform2[1];
        const m2 = transform2[2];
        const m3 = transform2[3];
        const m4 = transform2[4];
        const m5 = transform2[5];
        const r0 = rect[0];
        const r1 = rect[1];
        const r2 = rect[2];
        const r3 = rect[3];
        let a0 = m0 * r0 + m4;
        let a2 = a0;
        let a1 = m0 * r2 + m4;
        let a3 = a1;
        let b0 = m3 * r1 + m5;
        let b2 = b0;
        let b1 = m3 * r3 + m5;
        let b3 = b1;
        if (m1 !== 0 || m2 !== 0) {
          const m1r0 = m1 * r0;
          const m1r2 = m1 * r2;
          const m2r1 = m2 * r1;
          const m2r3 = m2 * r3;
          a0 += m2r1;
          a3 += m2r1;
          a1 += m2r3;
          a2 += m2r3;
          b0 += m1r0;
          b3 += m1r0;
          b1 += m1r2;
          b2 += m1r2;
        }
        output[0] = Math.min(output[0], a0, a1, a2, a3);
        output[1] = Math.min(output[1], b0, b1, b2, b3);
        output[2] = Math.max(output[2], a0, a1, a2, a3);
        output[3] = Math.max(output[3], b0, b1, b2, b3);
      }
      static inverseTransform(m2) {
        const d = m2[0] * m2[3] - m2[1] * m2[2];
        return [m2[3] / d, -m2[1] / d, -m2[2] / d, m2[0] / d, (m2[2] * m2[5] - m2[4] * m2[3]) / d, (m2[4] * m2[1] - m2[5] * m2[0]) / d];
      }
      static singularValueDecompose2dScale(matrix, output) {
        const m0 = matrix[0];
        const m1 = matrix[1];
        const m2 = matrix[2];
        const m3 = matrix[3];
        const a = m0 ** 2 + m1 ** 2;
        const b2 = m0 * m2 + m1 * m3;
        const c = m2 ** 2 + m3 ** 2;
        const first = (a + c) / 2;
        const second = Math.sqrt(first ** 2 - (a * c - b2 ** 2));
        output[0] = Math.sqrt(first + second || 1);
        output[1] = Math.sqrt(first - second || 1);
      }
      static normalizeRect(rect) {
        const r = rect.slice(0);
        if (rect[0] > rect[2]) {
          r[0] = rect[2];
          r[2] = rect[0];
        }
        if (rect[1] > rect[3]) {
          r[1] = rect[3];
          r[3] = rect[1];
        }
        return r;
      }
      static intersect(rect1, rect2) {
        const xLow = Math.max(Math.min(rect1[0], rect1[2]), Math.min(rect2[0], rect2[2]));
        const xHigh = Math.min(Math.max(rect1[0], rect1[2]), Math.max(rect2[0], rect2[2]));
        if (xLow > xHigh) {
          return null;
        }
        const yLow = Math.max(Math.min(rect1[1], rect1[3]), Math.min(rect2[1], rect2[3]));
        const yHigh = Math.min(Math.max(rect1[1], rect1[3]), Math.max(rect2[1], rect2[3]));
        if (yLow > yHigh) {
          return null;
        }
        return [xLow, yLow, xHigh, yHigh];
      }
      static pointBoundingBox(x, y, minMax) {
        minMax[0] = Math.min(minMax[0], x);
        minMax[1] = Math.min(minMax[1], y);
        minMax[2] = Math.max(minMax[2], x);
        minMax[3] = Math.max(minMax[3], y);
      }
      static rectBoundingBox(x0, y0, x1, y1, minMax) {
        minMax[0] = Math.min(minMax[0], x0, x1);
        minMax[1] = Math.min(minMax[1], y0, y1);
        minMax[2] = Math.max(minMax[2], x0, x1);
        minMax[3] = Math.max(minMax[3], y0, y1);
      }
      static #getExtremumOnCurve(x0, x1, x2, x3, y0, y1, y2, y3, t, minMax) {
        if (t <= 0 || t >= 1) {
          return;
        }
        const mt2 = 1 - t;
        const tt2 = t * t;
        const ttt = tt2 * t;
        const x = mt2 * (mt2 * (mt2 * x0 + 3 * t * x1) + 3 * tt2 * x2) + ttt * x3;
        const y = mt2 * (mt2 * (mt2 * y0 + 3 * t * y1) + 3 * tt2 * y2) + ttt * y3;
        minMax[0] = Math.min(minMax[0], x);
        minMax[1] = Math.min(minMax[1], y);
        minMax[2] = Math.max(minMax[2], x);
        minMax[3] = Math.max(minMax[3], y);
      }
      static #getExtremum(x0, x1, x2, x3, y0, y1, y2, y3, a, b2, c, minMax) {
        if (Math.abs(a) < 1e-12) {
          if (Math.abs(b2) >= 1e-12) {
            this.#getExtremumOnCurve(x0, x1, x2, x3, y0, y1, y2, y3, -c / b2, minMax);
          }
          return;
        }
        const delta = b2 ** 2 - 4 * c * a;
        if (delta < 0) {
          return;
        }
        const sqrtDelta = Math.sqrt(delta);
        const a2 = 2 * a;
        this.#getExtremumOnCurve(x0, x1, x2, x3, y0, y1, y2, y3, (-b2 + sqrtDelta) / a2, minMax);
        this.#getExtremumOnCurve(x0, x1, x2, x3, y0, y1, y2, y3, (-b2 - sqrtDelta) / a2, minMax);
      }
      static bezierBoundingBox(x0, y0, x1, y1, x2, y2, x3, y3, minMax) {
        minMax[0] = Math.min(minMax[0], x0, x3);
        minMax[1] = Math.min(minMax[1], y0, y3);
        minMax[2] = Math.max(minMax[2], x0, x3);
        minMax[3] = Math.max(minMax[3], y0, y3);
        this.#getExtremum(x0, x1, x2, x3, y0, y1, y2, y3, 3 * (-x0 + 3 * (x1 - x2) + x3), 6 * (x0 - 2 * x1 + x2), 3 * (x1 - x0), minMax);
        this.#getExtremum(x0, x1, x2, x3, y0, y1, y2, y3, 3 * (-y0 + 3 * (y1 - y2) + y3), 6 * (y0 - 2 * y1 + y2), 3 * (y1 - y0), minMax);
      }
    };
    NormalizeRegex = null;
    NormalizationMap = null;
    AnnotationPrefix = "pdfjs_internal_id_";
    if (typeof Math.sumPrecise !== "function") {
      Math.sumPrecise = function (numbers) {
        return numbers.reduce((a, b2) => a + b2, 0);
      };
    }
    if (typeof AbortSignal.any !== "function") {
      AbortSignal.any = function (iterable) {
        const ac = new AbortController();
        const {
          signal
        } = ac;
        for (const s3 of iterable) {
          if (s3.aborted) {
            ac.abort(s3.reason);
            return signal;
          }
        }
        for (const s3 of iterable) {
          s3.addEventListener("abort", () => {
            ac.abort(s3.reason);
          }, {
            signal
          });
        }
        return signal;
      };
    }
    es_iterator_map = __webpack_require__(1701);
    web_url_search_params_delete = __webpack_require__(4603);
    web_url_search_params_has = __webpack_require__(7566);
    web_url_search_params_size = __webpack_require__(8721);
    XfaText = class _XfaText {
      static textContent(xfa) {
        const items = [];
        const output = {
          items,
          styles: Object.create(null)
        };
        function walk2(node) {
          if (!node) {
            return;
          }
          let str3 = null;
          const name17 = node.name;
          if (name17 === "#text") {
            str3 = node.value;
          } else if (!_XfaText.shouldBuildText(name17)) {
            return;
          } else if (node?.attributes?.textContent) {
            str3 = node.attributes.textContent;
          } else if (node.value) {
            str3 = node.value;
          }
          if (str3 !== null) {
            items.push({
              str: str3
            });
          }
          if (!node.children) {
            return;
          }
          for (const child of node.children) {
            walk2(child);
          }
        }
        walk2(xfa);
        return output;
      }
      static shouldBuildText(name17) {
        return !(name17 === "textarea" || name17 === "input" || name17 === "option" || name17 === "select");
      }
    };
    XfaLayer = class {
      static setupStorage(html, id, element, storage, intent) {
        const storedData = storage.getValue(id, {
          value: null
        });
        switch (element.name) {
          case "textarea":
            if (storedData.value !== null) {
              html.textContent = storedData.value;
            }
            if (intent === "print") {
              break;
            }
            html.addEventListener("input", event => {
              storage.setValue(id, {
                value: event.target.value
              });
            });
            break;
          case "input":
            if (element.attributes.type === "radio" || element.attributes.type === "checkbox") {
              if (storedData.value === element.attributes.xfaOn) {
                html.setAttribute("checked", true);
              } else if (storedData.value === element.attributes.xfaOff) {
                html.removeAttribute("checked");
              }
              if (intent === "print") {
                break;
              }
              html.addEventListener("change", event => {
                storage.setValue(id, {
                  value: event.target.checked ? event.target.getAttribute("xfaOn") : event.target.getAttribute("xfaOff")
                });
              });
            } else {
              if (storedData.value !== null) {
                html.setAttribute("value", storedData.value);
              }
              if (intent === "print") {
                break;
              }
              html.addEventListener("input", event => {
                storage.setValue(id, {
                  value: event.target.value
                });
              });
            }
            break;
          case "select":
            if (storedData.value !== null) {
              html.setAttribute("value", storedData.value);
              for (const option of element.children) {
                if (option.attributes.value === storedData.value) {
                  option.attributes.selected = true;
                } else if (option.attributes.hasOwnProperty("selected")) {
                  delete option.attributes.selected;
                }
              }
            }
            html.addEventListener("input", event => {
              const options2 = event.target.options;
              const value = options2.selectedIndex === -1 ? "" : options2[options2.selectedIndex].value;
              storage.setValue(id, {
                value
              });
            });
            break;
        }
      }
      static setAttributes({
        html,
        element,
        storage = null,
        intent,
        linkService
      }) {
        const {
          attributes
        } = element;
        const isHTMLAnchorElement = html instanceof HTMLAnchorElement;
        if (attributes.type === "radio") {
          attributes.name = `${attributes.name}-${intent}`;
        }
        for (const [key, value] of Object.entries(attributes)) {
          if (value === null || value === void 0) {
            continue;
          }
          switch (key) {
            case "class":
              if (value.length) {
                html.setAttribute(key, value.join(" "));
              }
              break;
            case "dataId":
              break;
            case "id":
              html.setAttribute("data-element-id", value);
              break;
            case "style":
              Object.assign(html.style, value);
              break;
            case "textContent":
              html.textContent = value;
              break;
            default:
              if (!isHTMLAnchorElement || key !== "href" && key !== "newWindow") {
                html.setAttribute(key, value);
              }
          }
        }
        if (isHTMLAnchorElement) {
          linkService.addLinkAttributes(html, attributes.href, attributes.newWindow);
        }
        if (storage && attributes.dataId) {
          this.setupStorage(html, attributes.dataId, element, storage);
        }
      }
      static render(parameters2) {
        const storage = parameters2.annotationStorage;
        const linkService = parameters2.linkService;
        const root = parameters2.xfaHtml;
        const intent = parameters2.intent || "display";
        const rootHtml = document.createElement(root.name);
        if (root.attributes) {
          this.setAttributes({
            html: rootHtml,
            element: root,
            intent,
            linkService
          });
        }
        const isNotForRichText = intent !== "richText";
        const rootDiv = parameters2.div;
        rootDiv.append(rootHtml);
        if (parameters2.viewport) {
          const transform2 = `matrix(${parameters2.viewport.transform.join(",")})`;
          rootDiv.style.transform = transform2;
        }
        if (isNotForRichText) {
          rootDiv.setAttribute("class", "xfaLayer xfaFont");
        }
        const textDivs = [];
        if (root.children.length === 0) {
          if (root.value) {
            const node = document.createTextNode(root.value);
            rootHtml.append(node);
            if (isNotForRichText && XfaText.shouldBuildText(root.name)) {
              textDivs.push(node);
            }
          }
          return {
            textDivs
          };
        }
        const stack = [[root, -1, rootHtml]];
        while (stack.length > 0) {
          const [parent, i, html] = stack.at(-1);
          if (i + 1 === parent.children.length) {
            stack.pop();
            continue;
          }
          const child = parent.children[++stack.at(-1)[1]];
          if (child === null) {
            continue;
          }
          const {
            name: name17
          } = child;
          if (name17 === "#text") {
            const node = document.createTextNode(child.value);
            textDivs.push(node);
            html.append(node);
            continue;
          }
          const childHtml = child?.attributes?.xmlns ? document.createElementNS(child.attributes.xmlns, name17) : document.createElement(name17);
          html.append(childHtml);
          if (child.attributes) {
            this.setAttributes({
              html: childHtml,
              element: child,
              storage,
              intent,
              linkService
            });
          }
          if (child.children?.length > 0) {
            stack.push([child, -1, childHtml]);
          } else if (child.value) {
            const node = document.createTextNode(child.value);
            if (isNotForRichText && XfaText.shouldBuildText(name17)) {
              textDivs.push(node);
            }
            childHtml.append(node);
          }
        }
        for (const el of rootDiv.querySelectorAll(".xfaNonInteractive input, .xfaNonInteractive textarea")) {
          el.setAttribute("readOnly", true);
        }
        return {
          textDivs
        };
      }
      static update(parameters2) {
        const transform2 = `matrix(${parameters2.viewport.transform.join(",")})`;
        parameters2.div.style.transform = transform2;
        parameters2.div.hidden = false;
      }
    };
    SVG_NS = "http://www.w3.org/2000/svg";
    PixelsPerInch = class {
      static CSS = 96;
      static PDF = 72;
      static PDF_TO_CSS_UNITS = this.CSS / this.PDF;
    };
    PageViewport = class _PageViewport {
      constructor({
        viewBox,
        userUnit,
        scale,
        rotation,
        offsetX = 0,
        offsetY = 0,
        dontFlip = false
      }) {
        this.viewBox = viewBox;
        this.userUnit = userUnit;
        this.scale = scale;
        this.rotation = rotation;
        this.offsetX = offsetX;
        this.offsetY = offsetY;
        scale *= userUnit;
        const centerX = (viewBox[2] + viewBox[0]) / 2;
        const centerY = (viewBox[3] + viewBox[1]) / 2;
        let rotateA, rotateB, rotateC, rotateD;
        rotation %= 360;
        if (rotation < 0) {
          rotation += 360;
        }
        switch (rotation) {
          case 180:
            rotateA = -1;
            rotateB = 0;
            rotateC = 0;
            rotateD = 1;
            break;
          case 90:
            rotateA = 0;
            rotateB = 1;
            rotateC = 1;
            rotateD = 0;
            break;
          case 270:
            rotateA = 0;
            rotateB = -1;
            rotateC = -1;
            rotateD = 0;
            break;
          case 0:
            rotateA = 1;
            rotateB = 0;
            rotateC = 0;
            rotateD = -1;
            break;
          default:
            throw new Error("PageViewport: Invalid rotation, must be a multiple of 90 degrees.");
        }
        if (dontFlip) {
          rotateC = -rotateC;
          rotateD = -rotateD;
        }
        let offsetCanvasX, offsetCanvasY;
        let width, height;
        if (rotateA === 0) {
          offsetCanvasX = Math.abs(centerY - viewBox[1]) * scale + offsetX;
          offsetCanvasY = Math.abs(centerX - viewBox[0]) * scale + offsetY;
          width = (viewBox[3] - viewBox[1]) * scale;
          height = (viewBox[2] - viewBox[0]) * scale;
        } else {
          offsetCanvasX = Math.abs(centerX - viewBox[0]) * scale + offsetX;
          offsetCanvasY = Math.abs(centerY - viewBox[1]) * scale + offsetY;
          width = (viewBox[2] - viewBox[0]) * scale;
          height = (viewBox[3] - viewBox[1]) * scale;
        }
        this.transform = [rotateA * scale, rotateB * scale, rotateC * scale, rotateD * scale, offsetCanvasX - rotateA * scale * centerX - rotateC * scale * centerY, offsetCanvasY - rotateB * scale * centerX - rotateD * scale * centerY];
        this.width = width;
        this.height = height;
      }
      get rawDims() {
        const dims = this.viewBox;
        return shadow(this, "rawDims", {
          pageWidth: dims[2] - dims[0],
          pageHeight: dims[3] - dims[1],
          pageX: dims[0],
          pageY: dims[1]
        });
      }
      clone({
        scale = this.scale,
        rotation = this.rotation,
        offsetX = this.offsetX,
        offsetY = this.offsetY,
        dontFlip = false
      } = {}) {
        return new _PageViewport({
          viewBox: this.viewBox.slice(),
          userUnit: this.userUnit,
          scale,
          rotation,
          offsetX,
          offsetY,
          dontFlip
        });
      }
      convertToViewportPoint(x, y) {
        const p2 = [x, y];
        Util.applyTransform(p2, this.transform);
        return p2;
      }
      convertToViewportRectangle(rect) {
        const topLeft = [rect[0], rect[1]];
        Util.applyTransform(topLeft, this.transform);
        const bottomRight = [rect[2], rect[3]];
        Util.applyTransform(bottomRight, this.transform);
        return [topLeft[0], topLeft[1], bottomRight[0], bottomRight[1]];
      }
      convertToPdfPoint(x, y) {
        const p2 = [x, y];
        Util.applyInverseTransform(p2, this.transform);
        return p2;
      }
    };
    RenderingCancelledException = class extends BaseException {
      constructor(msg, extraDelay = 0) {
        super(msg, "RenderingCancelledException");
        this.extraDelay = extraDelay;
      }
    };
    StatTimer = class {
      started = Object.create(null);
      times = [];
      time(name17) {
        if (name17 in this.started) {
          warn(`Timer is already running for ${name17}`);
        }
        this.started[name17] = Date.now();
      }
      timeEnd(name17) {
        if (!(name17 in this.started)) {
          warn(`Timer has not been started for ${name17}`);
        }
        this.times.push({
          name: name17,
          start: this.started[name17],
          end: Date.now()
        });
        delete this.started[name17];
      }
      toString() {
        const outBuf = [];
        let longest = 0;
        for (const {
          name: name17
        } of this.times) {
          longest = Math.max(name17.length, longest);
        }
        for (const {
          name: name17,
          start,
          end
        } of this.times) {
          outBuf.push(`${name17.padEnd(longest)} ${end - start}ms
`);
        }
        return outBuf.join("");
      }
    };
    PDFDateString = class {
      static #regex;
      static toDateObject(input) {
        if (input instanceof Date) {
          return input;
        }
        if (!input || typeof input !== "string") {
          return null;
        }
        this.#regex ||= new RegExp("^D:(\\d{4})(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?([Z|+|-])?(\\d{2})?'?(\\d{2})?'?");
        const matches = this.#regex.exec(input);
        if (!matches) {
          return null;
        }
        const year = parseInt(matches[1], 10);
        let month = parseInt(matches[2], 10);
        month = month >= 1 && month <= 12 ? month - 1 : 0;
        let day = parseInt(matches[3], 10);
        day = day >= 1 && day <= 31 ? day : 1;
        let hour = parseInt(matches[4], 10);
        hour = hour >= 0 && hour <= 23 ? hour : 0;
        let minute = parseInt(matches[5], 10);
        minute = minute >= 0 && minute <= 59 ? minute : 0;
        let second = parseInt(matches[6], 10);
        second = second >= 0 && second <= 59 ? second : 0;
        const universalTimeRelation = matches[7] || "Z";
        let offsetHour = parseInt(matches[8], 10);
        offsetHour = offsetHour >= 0 && offsetHour <= 23 ? offsetHour : 0;
        let offsetMinute = parseInt(matches[9], 10) || 0;
        offsetMinute = offsetMinute >= 0 && offsetMinute <= 59 ? offsetMinute : 0;
        if (universalTimeRelation === "-") {
          hour += offsetHour;
          minute += offsetMinute;
        } else if (universalTimeRelation === "+") {
          hour -= offsetHour;
          minute -= offsetMinute;
        }
        return new Date(Date.UTC(year, month, day, hour, minute, second));
      }
    };
    OutputScale = class _OutputScale {
      constructor() {
        const {
          pixelRatio
        } = _OutputScale;
        this.sx = pixelRatio;
        this.sy = pixelRatio;
      }
      get scaled() {
        return this.sx !== 1 || this.sy !== 1;
      }
      get symmetric() {
        return this.sx === this.sy;
      }
      limitCanvas(width, height, maxPixels, maxDim, capAreaFactor = -1) {
        let maxAreaScale = Infinity,
          maxWidthScale = Infinity,
          maxHeightScale = Infinity;
        maxPixels = _OutputScale.capPixels(maxPixels, capAreaFactor);
        if (maxPixels > 0) {
          maxAreaScale = Math.sqrt(maxPixels / (width * height));
        }
        if (maxDim !== -1) {
          maxWidthScale = maxDim / width;
          maxHeightScale = maxDim / height;
        }
        const maxScale = Math.min(maxAreaScale, maxWidthScale, maxHeightScale);
        if (this.sx > maxScale || this.sy > maxScale) {
          this.sx = maxScale;
          this.sy = maxScale;
          return true;
        }
        return false;
      }
      static get pixelRatio() {
        return globalThis.devicePixelRatio || 1;
      }
      static capPixels(maxPixels, capAreaFactor) {
        if (capAreaFactor >= 0) {
          const winPixels = Math.ceil(window.screen.availWidth * window.screen.availHeight * this.pixelRatio ** 2 * (1 + capAreaFactor / 100));
          return maxPixels > 0 ? Math.min(maxPixels, winPixels) : winPixels;
        }
        return maxPixels;
      }
    };
    SupportedImageMimeTypes = ["image/apng", "image/avif", "image/bmp", "image/gif", "image/jpeg", "image/png", "image/svg+xml", "image/webp", "image/x-icon"];
    ColorScheme = class {
      static get isDarkMode() {
        return shadow(this, "isDarkMode", !!window?.matchMedia?.("(prefers-color-scheme: dark)").matches);
      }
    };
    CSSConstants = class {
      static get commentForegroundColor() {
        const element = document.createElement("span");
        element.classList.add("comment", "sidebar");
        const {
          style
        } = element;
        style.width = style.height = "0";
        style.display = "none";
        style.color = "var(--comment-fg-color)";
        document.body.append(element);
        const {
          color
        } = window.getComputedStyle(element);
        element.remove();
        return shadow(this, "commentForegroundColor", getRGB(color));
      }
    };
    contrastCache = new Map();
    es_iterator_take = __webpack_require__(4972);
    es_promise_with_resolvers = __webpack_require__(4628);
    es_set_difference_v2 = __webpack_require__(7642);
    es_set_intersection_v2 = __webpack_require__(8004);
    es_set_is_disjoint_from_v2 = __webpack_require__(3853);
    es_set_is_subset_of_v2 = __webpack_require__(5876);
    es_set_is_superset_of_v2 = __webpack_require__(2475);
    es_set_symmetric_difference_v2 = __webpack_require__(5024);
    es_set_union_v2 = __webpack_require__(1698);
    es_iterator_drop = __webpack_require__(9314);
    es_iterator_every = __webpack_require__(1148);
    es_iterator_some = __webpack_require__(3579);
    esnext_json_parse = __webpack_require__(8335);