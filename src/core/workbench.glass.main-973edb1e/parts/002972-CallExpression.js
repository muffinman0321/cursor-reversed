E(), jce = !(typeof process != "object" || process + "" != "[object process]" || process.versions.nw || process.versions.electron && process.type && process.type !== "browser"), EBs = [.001, 0, 0, .001, 0, 0], IBs = 1.35, CS_ = 1, xBs = 2, xji = 4, TS_ = 16, ES_ = 32, IS_ = 64, xS_ = 128, AS_ = 256, mXe = {
        DISABLE: 0,
        ENABLE: 1,
        ENABLE_FORMS: 2,
        ENABLE_STORAGE: 3
      }, k9n = "pdfjs_internal_editor_", Fw = {
        DISABLE: -1,
        NONE: 0,
        FREETEXT: 3,
        HIGHLIGHT: 9,
        STAMP: 13,
        INK: 15,
        POPUP: 16,
        SIGNATURE: 101,
        COMMENT: 102
      }, Jx = {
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
      }, g0c = {
        PRINT: 4,
        MODIFY_CONTENTS: 8,
        COPY: 16,
        MODIFY_ANNOTATIONS: 32,
        FILL_INTERACTIVE_FORMS: 256,
        COPY_FOR_ACCESSIBILITY: 512,
        ASSEMBLE: 1024,
        PRINT_HIGH_QUALITY: 2048
      }, Aji = 0, ABs = 1, w9n = 2, RS_ = 3, v0c = 3, _0c = 4, C9n = {
        GRAYSCALE_1BPP: 1,
        RGB_24BPP: 2,
        RGBA_32BPP: 3
      }, iH = {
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
      }, b0c = 1, PS_ = 2, MS_ = 3, DS_ = 4, NS_ = 5, T9n = {
        ERRORS: 0,
        WARNINGS: 1,
        INFOS: 5
      }, _nn = {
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
      }, LS_ = 0, OS_ = 1, FS_ = 2, BS_ = 3, y0c = {
        NEED_PASSWORD: 1,
        INCORRECT_PASSWORD: 2
      }, Rji = T9n.WARNINGS, kMt = (function () {
        function e(n, i) {
          this.message = n, this.name = i;
        }
        return e.prototype = new Error(), e.constructor = e, e;
      })(), S0c = class extends kMt {
        constructor(t, e) {
          super(t, "PasswordException"), this.code = e;
        }
      }, RBs = class extends kMt {
        constructor(t, e) {
          super(t, "UnknownErrorException"), this.details = e;
        }
      }, Pji = class extends kMt {
        constructor(t) {
          super(t, "InvalidPDFException");
        }
      }, E9n = class extends kMt {
        constructor(t, e, n) {
          super(t, "ResponseException"), this.status = e, this.missing = n;
        }
      }, US_ = class extends kMt {
        constructor(t) {
          super(t, "FormatError");
        }
      }, fXe = class extends kMt {
        constructor(t) {
          super(t, "AbortException");
        }
      }, sQ = class {
        static get isLittleEndian() {
          return nE(this, "isLittleEndian", (function () {
            const e = new Uint8Array(4);
            return e[0] = 1, new Uint32Array(e.buffer, 0, 1)[0] === 1;
          })());
        }
        static get isEvalSupported() {
          return nE(this, "isEvalSupported", (function () {
            try {
              return new Function(""), !0;
            } catch {
              return !1;
            }
          })());
        }
        static get isOffscreenCanvasSupported() {
          return nE(this, "isOffscreenCanvasSupported", typeof OffscreenCanvas < "u");
        }
        static get isImageDecoderSupported() {
          return nE(this, "isImageDecoderSupported", typeof ImageDecoder < "u");
        }
        static get platform() {
          const {
            platform: t,
            userAgent: e
          } = navigator;
          return nE(this, "platform", {
            isAndroid: e.includes("Android"),
            isLinux: t.includes("Linux"),
            isMac: t.includes("Mac"),
            isWindows: t.includes("Win"),
            isFirefox: e.includes("Firefox")
          });
        }
        static get isCSSRoundSupported() {
          return nE(this, "isCSSRoundSupported", globalThis.CSS?.supports?.("width: round(1.5px, 1px)"));
        }
      }, PBs = Array.from(Array(256).keys(), t => t.toString(16).padStart(2, "0")), u_ = class {
        static makeHexColor(t, e, n) {
          return `#${PBs[t]}${PBs[e]}${PBs[n]}`;
        }
        static domMatrixToTransform(t) {
          return [t.a, t.b, t.c, t.d, t.e, t.f];
        }
        static scaleMinMax(t, e) {
          let n;
          t[0] ? (t[0] < 0 && (n = e[0], e[0] = e[2], e[2] = n), e[0] *= t[0], e[2] *= t[0], t[3] < 0 && (n = e[1], e[1] = e[3], e[3] = n), e[1] *= t[3], e[3] *= t[3]) : (n = e[0], e[0] = e[1], e[1] = n, n = e[2], e[2] = e[3], e[3] = n, t[1] < 0 && (n = e[1], e[1] = e[3], e[3] = n), e[1] *= t[1], e[3] *= t[1], t[2] < 0 && (n = e[0], e[0] = e[2], e[2] = n), e[0] *= t[2], e[2] *= t[2]), e[0] += t[4], e[1] += t[5], e[2] += t[4], e[3] += t[5];
        }
        static transform(t, e) {
          return [t[0] * e[0] + t[2] * e[1], t[1] * e[0] + t[3] * e[1], t[0] * e[2] + t[2] * e[3], t[1] * e[2] + t[3] * e[3], t[0] * e[4] + t[2] * e[5] + t[4], t[1] * e[4] + t[3] * e[5] + t[5]];
        }
        static multiplyByDOMMatrix(t, e) {
          return [t[0] * e.a + t[2] * e.b, t[1] * e.a + t[3] * e.b, t[0] * e.c + t[2] * e.d, t[1] * e.c + t[3] * e.d, t[0] * e.e + t[2] * e.f + t[4], t[1] * e.e + t[3] * e.f + t[5]];
        }
        static applyTransform(t, e, n = 0) {
          const i = t[n],
            r = t[n + 1];
          t[n] = i * e[0] + r * e[2] + e[4], t[n + 1] = i * e[1] + r * e[3] + e[5];
        }
        static applyTransformToBezier(t, e, n = 0) {
          const i = e[0],
            r = e[1],
            s = e[2],
            o = e[3],
            a = e[4],
            l = e[5];
          for (let c = 0; c < 6; c += 2) {
            const u = t[n + c],
              d = t[n + c + 1];
            t[n + c] = u * i + d * s + a, t[n + c + 1] = u * r + d * o + l;
          }
        }
        static applyInverseTransform(t, e) {
          const n = t[0],
            i = t[1],
            r = e[0] * e[3] - e[1] * e[2];
          t[0] = (n * e[3] - i * e[2] + e[2] * e[5] - e[4] * e[3]) / r, t[1] = (-n * e[1] + i * e[0] + e[4] * e[1] - e[5] * e[0]) / r;
        }
        static axialAlignedBoundingBox(t, e, n) {
          const i = e[0],
            r = e[1],
            s = e[2],
            o = e[3],
            a = e[4],
            l = e[5],
            c = t[0],
            u = t[1],
            d = t[2],
            h = t[3];
          let p = i * c + a,
            f = p,
            g = i * d + a,
            _ = g,
            b = o * u + l,
            y = b,
            S = o * h + l,
            k = S;
          if (r !== 0 || s !== 0) {
            const w = r * c,
              T = r * d,
              I = s * u,
              A = s * h;
            p += I, _ += I, g += A, f += A, b += w, k += w, S += T, y += T;
          }
          n[0] = Math.min(n[0], p, g, f, _), n[1] = Math.min(n[1], b, S, y, k), n[2] = Math.max(n[2], p, g, f, _), n[3] = Math.max(n[3], b, S, y, k);
        }
        static inverseTransform(t) {
          const e = t[0] * t[3] - t[1] * t[2];
          return [t[3] / e, -t[1] / e, -t[2] / e, t[0] / e, (t[2] * t[5] - t[4] * t[3]) / e, (t[4] * t[1] - t[5] * t[0]) / e];
        }
        static singularValueDecompose2dScale(t, e) {
          const n = t[0],
            i = t[1],
            r = t[2],
            s = t[3],
            o = n ** 2 + i ** 2,
            a = n * r + i * s,
            l = r ** 2 + s ** 2,
            c = (o + l) / 2,
            u = Math.sqrt(c ** 2 - (o * l - a ** 2));
          e[0] = Math.sqrt(c + u || 1), e[1] = Math.sqrt(c - u || 1);
        }
        static normalizeRect(t) {
          const e = t.slice(0);
          return t[0] > t[2] && (e[0] = t[2], e[2] = t[0]), t[1] > t[3] && (e[1] = t[3], e[3] = t[1]), e;
        }
        static intersect(t, e) {
          const n = Math.max(Math.min(t[0], t[2]), Math.min(e[0], e[2])),
            i = Math.min(Math.max(t[0], t[2]), Math.max(e[0], e[2]));
          if (n > i) return null;
          const r = Math.max(Math.min(t[1], t[3]), Math.min(e[1], e[3])),
            s = Math.min(Math.max(t[1], t[3]), Math.max(e[1], e[3]));
          return r > s ? null : [n, r, i, s];
        }
        static pointBoundingBox(t, e, n) {
          n[0] = Math.min(n[0], t), n[1] = Math.min(n[1], e), n[2] = Math.max(n[2], t), n[3] = Math.max(n[3], e);
        }
        static rectBoundingBox(t, e, n, i, r) {
          r[0] = Math.min(r[0], t, n), r[1] = Math.min(r[1], e, i), r[2] = Math.max(r[2], t, n), r[3] = Math.max(r[3], e, i);
        }
        static #e(t, e, n, i, r, s, o, a, l, c) {
          if (l <= 0 || l >= 1) return;
          const u = 1 - l,
            d = l * l,
            h = d * l,
            p = u * (u * (u * t + 3 * l * e) + 3 * d * n) + h * i,
            f = u * (u * (u * r + 3 * l * s) + 3 * d * o) + h * a;
          c[0] = Math.min(c[0], p), c[1] = Math.min(c[1], f), c[2] = Math.max(c[2], p), c[3] = Math.max(c[3], f);
        }
        static #t(t, e, n, i, r, s, o, a, l, c, u, d) {
          if (Math.abs(l) < 1e-12) {
            Math.abs(c) >= 1e-12 && this.#e(t, e, n, i, r, s, o, a, -u / c, d);
            return;
          }
          const h = c ** 2 - 4 * u * l;
          if (h < 0) return;
          const p = Math.sqrt(h),
            f = 2 * l;
          this.#e(t, e, n, i, r, s, o, a, (-c + p) / f, d), this.#e(t, e, n, i, r, s, o, a, (-c - p) / f, d);
        }
        static bezierBoundingBox(t, e, n, i, r, s, o, a, l) {
          l[0] = Math.min(l[0], t, o), l[1] = Math.min(l[1], e, a), l[2] = Math.max(l[2], t, o), l[3] = Math.max(l[3], e, a), this.#t(t, n, r, o, e, i, s, a, 3 * (3 * (n - r) - t + o), 6 * (t - 2 * n + r), 3 * (n - t), l), this.#t(t, n, r, o, e, i, s, a, 3 * (3 * (i - s) - e + a), 6 * (e - 2 * i + s), 3 * (i - e), l);
        }
      }, MBs = null, k0c = null, DBs = "pdfjs_internal_id_", typeof Promise.try != "function" && (Promise.try = function (t, ...e) {
        return new Promise(n => {
          n(t(...e));
        });
      }), typeof Math.sumPrecise != "function" && (Math.sumPrecise = function (t) {
        return t.reduce((e, n) => e + n, 0);
      }), NBs = class Jhy {
        static textContent(e) {
          const n = [],
            i = {
              items: n,
              styles: Object.create(null)
            };
          return (function r(s) {
            if (!s) return;
            let o = null;
            const a = s.name;
            if (a === "#text") o = s.value;else {
              if (!Jhy.shouldBuildText(a)) return;
              s?.attributes?.textContent ? o = s.attributes.textContent : s.value && (o = s.value);
            }
            if (o !== null && n.push({
              str: o
            }), s.children) for (const l of s.children) r(l);
          })(e), i;
        }
        static shouldBuildText(e) {
          return !(e === "textarea" || e === "input" || e === "option" || e === "select");
        }
      }, LBs = class {
        static setupStorage(t, e, n, i, r) {
          const s = i.getValue(e, {
            value: null
          });
          switch (n.name) {
            case "textarea":
              if (s.value !== null && (t.textContent = s.value), r === "print") break;
              t.addEventListener("input", o => {
                i.setValue(e, {
                  value: o.target.value
                });
              });
              break;
            case "input":
              if (n.attributes.type === "radio" || n.attributes.type === "checkbox") {
                if (s.value === n.attributes.xfaOn ? t.setAttribute("checked", !0) : s.value === n.attributes.xfaOff && t.removeAttribute("checked"), r === "print") break;
                t.addEventListener("change", o => {
                  i.setValue(e, {
                    value: o.target.checked ? o.target.getAttribute("xfaOn") : o.target.getAttribute("xfaOff")
                  });
                });
              } else {
                if (s.value !== null && t.setAttribute("value", s.value), r === "print") break;
                t.addEventListener("input", o => {
                  i.setValue(e, {
                    value: o.target.value
                  });
                });
              }
              break;
            case "select":
              if (s.value !== null) {
                t.setAttribute("value", s.value);
                for (const o of n.children) o.attributes.value === s.value ? o.attributes.selected = !0 : o.attributes.hasOwnProperty("selected") && delete o.attributes.selected;
              }
              t.addEventListener("input", o => {
                const a = o.target.options,
                  l = a.selectedIndex === -1 ? "" : a[a.selectedIndex].value;
                i.setValue(e, {
                  value: l
                });
              });
          }
        }
        static setAttributes({
          html: t,
          element: e,
          storage: n = null,
          intent: i,
          linkService: r
        }) {
          const {
              attributes: s
            } = e,
            o = t instanceof HTMLAnchorElement;
          s.type === "radio" && (s.name = `${s.name}-${i}`);
          for (const [a, l] of Object.entries(s)) if (l != null) switch (a) {
            case "class":
              l.length && t.setAttribute(a, l.join(" "));
              break;
            case "dataId":
              break;
            case "id":
              t.setAttribute("data-element-id", l);
              break;
            case "style":
              Object.assign(t.style, l);
              break;
            case "textContent":
              t.textContent = l;
              break;
            default:
              (!o || a !== "href" && a !== "newWindow") && t.setAttribute(a, l);
          }
          o && r.addLinkAttributes(t, s.href, s.newWindow), n && s.dataId && this.setupStorage(t, s.dataId, e, n);
        }
        static render(t) {
          const e = t.annotationStorage,
            n = t.linkService,
            i = t.xfaHtml,
            r = t.intent || "display",
            s = document.createElement(i.name);
          i.attributes && this.setAttributes({
            html: s,
            element: i,
            intent: r,
            linkService: n
          });
          const o = r !== "richText",
            a = t.div;
          if (a.append(s), t.viewport) {
            const u = `matrix(${t.viewport.transform.join(",")})`;
            a.style.transform = u;
          }
          o && a.setAttribute("class", "xfaLayer xfaFont");
          const l = [];
          if (i.children.length === 0) {
            if (i.value) {
              const u = document.createTextNode(i.value);
              s.append(u), o && NBs.shouldBuildText(i.name) && l.push(u);
            }
            return {
              textDivs: l
            };
          }
          const c = [[i, -1, s]];
          for (; c.length > 0;) {
            const [u, d, h] = c.at(-1);
            if (d + 1 === u.children.length) {
              c.pop();
              continue;
            }
            const p = u.children[++c.at(-1)[1]];
            if (p === null) continue;
            const {
              name: f
            } = p;
            if (f === "#text") {
              const _ = document.createTextNode(p.value);
              l.push(_), h.append(_);
              continue;
            }
            const g = p?.attributes?.xmlns ? document.createElementNS(p.attributes.xmlns, f) : document.createElement(f);
            if (h.append(g), p.attributes && this.setAttributes({
              html: g,
              element: p,
              storage: e,
              intent: r,
              linkService: n
            }), p.children?.length > 0) c.push([p, -1, g]);else if (p.value) {
              const _ = document.createTextNode(p.value);
              o && NBs.shouldBuildText(f) && l.push(_), g.append(_);
            }
          }
          for (const u of a.querySelectorAll(".xfaNonInteractive input, .xfaNonInteractive textarea")) u.setAttribute("readOnly", !0);
          return {
            textDivs: l
          };
        }
        static update(t) {
          const e = `matrix(${t.viewport.transform.join(",")})`;
          t.div.style.transform = e, t.div.hidden = !1;
        }
      }, gXe = "http://www.w3.org/2000/svg", wMt = class {
        static CSS = 96;
        static PDF = 72;
        static PDF_TO_CSS_UNITS = this.CSS / this.PDF;
      }, OBs = class epy {
        constructor({
          viewBox: e,
          userUnit: n,
          scale: i,
          rotation: r,
          offsetX: s = 0,
          offsetY: o = 0,
          dontFlip: a = !1
        }) {
          this.viewBox = e, this.userUnit = n, this.scale = i, this.rotation = r, this.offsetX = s, this.offsetY = o, i *= n;
          const l = (e[2] + e[0]) / 2,
            c = (e[3] + e[1]) / 2;
          let u, d, h, p, f, g, _, b;
          switch ((r %= 360) < 0 && (r += 360), r) {
            case 180:
              u = -1, d = 0, h = 0, p = 1;
              break;
            case 90:
              u = 0, d = 1, h = 1, p = 0;
              break;
            case 270:
              u = 0, d = -1, h = -1, p = 0;
              break;
            case 0:
              u = 1, d = 0, h = 0, p = -1;
              break;
            default:
              throw new Error("PageViewport: Invalid rotation, must be a multiple of 90 degrees.");
          }
          a && (h = -h, p = -p), u === 0 ? (f = Math.abs(c - e[1]) * i + s, g = Math.abs(l - e[0]) * i + o, _ = (e[3] - e[1]) * i, b = (e[2] - e[0]) * i) : (f = Math.abs(l - e[0]) * i + s, g = Math.abs(c - e[1]) * i + o, _ = (e[2] - e[0]) * i, b = (e[3] - e[1]) * i), this.transform = [u * i, d * i, h * i, p * i, f - u * i * l - h * i * c, g - d * i * l - p * i * c], this.width = _, this.height = b;
        }
        get rawDims() {
          const e = this.viewBox;
          return nE(this, "rawDims", {
            pageWidth: e[2] - e[0],
            pageHeight: e[3] - e[1],
            pageX: e[0],
            pageY: e[1]
          });
        }
        clone({
          scale: e = this.scale,
          rotation: n = this.rotation,
          offsetX: i = this.offsetX,
          offsetY: r = this.offsetY,
          dontFlip: s = !1
        } = {}) {
          return new epy({
            viewBox: this.viewBox.slice(),
            userUnit: this.userUnit,
            scale: e,
            rotation: n,
            offsetX: i,
            offsetY: r,
            dontFlip: s
          });
        }
        convertToViewportPoint(e, n) {
          const i = [e, n];
          return u_.applyTransform(i, this.transform), i;
        }
        convertToViewportRectangle(e) {
          const n = [e[0], e[1]];
          u_.applyTransform(n, this.transform);
          const i = [e[2], e[3]];
          return u_.applyTransform(i, this.transform), [n[0], n[1], i[0], i[1]];
        }
        convertToPdfPoint(e, n) {
          const i = [e, n];
          return u_.applyInverseTransform(i, this.transform), i;
        }
      }, Mji = class extends kMt {
        constructor(t, e = 0) {
          super(t, "RenderingCancelledException"), this.extraDelay = e;
        }
      }, w0c = class {
        started = Object.create(null);
        times = [];
        time(t) {
          t in this.started && SC(`Timer is already running for ${t}`), this.started[t] = Date.now();
        }
        timeEnd(t) {
          t in this.started || SC(`Timer has not been started for ${t}`), this.times.push({
            name: t,
            start: this.started[t],
            end: Date.now()
          }), delete this.started[t];
        }
        toString() {
          const t = [];
          let e = 0;
          for (const {
            name: n
          } of this.times) e = Math.max(n.length, e);
          for (const {
            name: n,
            start: i,
            end: r
          } of this.times) t.push(`${n.padEnd(e)} ${r - i}ms
`);
          return t.join("");
        }
      }, Dji = class {
        static #e;
        static toDateObject(t) {
          if (t instanceof Date) return t;
          if (!t || typeof t != "string") return null;
          this.#e ||= new RegExp("^D:(\\d{4})(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?([Z|+|-])?(\\d{2})?'?(\\d{2})?'?");
          const e = this.#e.exec(t);
          if (!e) return null;
          const n = parseInt(e[1], 10);
          let i = parseInt(e[2], 10);
          i = i >= 1 && i <= 12 ? i - 1 : 0;
          let r = parseInt(e[3], 10);
          r = r >= 1 && r <= 31 ? r : 1;
          let s = parseInt(e[4], 10);
          s = s >= 0 && s <= 23 ? s : 0;
          let o = parseInt(e[5], 10);
          o = o >= 0 && o <= 59 ? o : 0;
          let a = parseInt(e[6], 10);
          a = a >= 0 && a <= 59 ? a : 0;
          const l = e[7] || "Z";
          let c = parseInt(e[8], 10);
          c = c >= 0 && c <= 23 ? c : 0;
          let u = parseInt(e[9], 10) || 0;
          return u = u >= 0 && u <= 59 ? u : 0, l === "-" ? (s += c, o += u) : l === "+" && (s -= c, o -= u), new Date(Date.UTC(n, i, r, s, o, a));
        }
      }, yht = class qvu {
        constructor() {
          const {
            pixelRatio: e
          } = qvu;
          this.sx = e, this.sy = e;
        }
        get scaled() {
          return this.sx !== 1 || this.sy !== 1;
        }
        get symmetric() {
          return this.sx === this.sy;
        }
        limitCanvas(e, n, i, r, s = -1) {
          let o = 1 / 0,
            a = 1 / 0,
            l = 1 / 0;
          (i = qvu.capPixels(i, s)) > 0 && (o = Math.sqrt(i / (e * n))), r !== -1 && (a = r / e, l = r / n);
          const c = Math.min(o, a, l);
          return this.sx > c || this.sy > c ? (this.sx = c, this.sy = c, !0) : !1;
        }
        static get pixelRatio() {
          return globalThis.devicePixelRatio || 1;
        }
        static capPixels(e, n) {
          if (n >= 0) {
            const i = Math.ceil(window.screen.availWidth * window.screen.availHeight * this.pixelRatio ** 2 * (1 + n / 100));
            return e > 0 ? Math.min(e, i) : i;
          }
          return e;
        }
      }, Nji = ["image/apng", "image/avif", "image/bmp", "image/gif", "image/jpeg", "image/png", "image/svg+xml", "image/webp", "image/x-icon"], jS_ = class {
        static get isDarkMode() {
          return nE(this, "isDarkMode", !!window?.matchMedia?.("(prefers-color-scheme: dark)").matches);
        }
      }, C0c = class {
        static get commentForegroundColor() {
          const t = document.createElement("span");
          t.classList.add("comment", "sidebar");
          const {
            style: e
          } = t;
          e.width = e.height = "0", e.display = "none", e.color = "var(--comment-fg-color)", document.body.append(t);
          const {
            color: n
          } = window.getComputedStyle(t);
          return t.remove(), nE(this, "commentForegroundColor", S9n(n));
        }
      }, T0c = new Map(), $S_ = class Gso {
        #e = null;
        #t = null;
        #i;
        #n = null;
        #r = null;
        #s = null;
        #o = null;
        #a = null;
        static #c = null;
        constructor(e) {
          this.#i = e, Gso.#c ||= Object.freeze({
            freetext: "pdfjs-editor-remove-freetext-button",
            highlight: "pdfjs-editor-remove-highlight-button",
            ink: "pdfjs-editor-remove-ink-button",
            stamp: "pdfjs-editor-remove-stamp-button",
            signature: "pdfjs-editor-remove-signature-button"
          });
        }
        render() {
          const e = this.#e = document.createElement("div");
          e.classList.add("editToolbar", "hidden"), e.setAttribute("role", "toolbar");
          const n = this.#i._uiManager._signal;
          n instanceof AbortSignal && !n.aborted && (e.addEventListener("contextmenu", AEe, {
            signal: n
          }), e.addEventListener("pointerdown", Gso.#l, {
            signal: n
          }));
          const i = this.#n = document.createElement("div");
          i.className = "buttons", e.append(i);
          const r = this.#i.toolbarPosition;
          if (r) {
            const {
                style: s
              } = e,
              o = this.#i._uiManager.direction === "ltr" ? 1 - r[0] : r[0];
            s.insetInlineEnd = 100 * o + "%", s.top = `calc(${100 * r[1]}% + var(--editor-toolbar-vert-offset))`;
          }
          return e;
        }
        get div() {
          return this.#e;
        }
        static #l(e) {
          e.stopPropagation();
        }
        #h(e) {
          this.#i._focusEventsAllowed = !1, RU(e);
        }
        #d(e) {
          this.#i._focusEventsAllowed = !0, RU(e);
        }
        #p(e) {
          const n = this.#i._uiManager._signal;
          return !(n instanceof AbortSignal) || n.aborted ? !1 : (e.addEventListener("focusin", this.#h.bind(this), {
            capture: !0,
            signal: n
          }), e.addEventListener("focusout", this.#d.bind(this), {
            capture: !0,
            signal: n
          }), e.addEventListener("contextmenu", AEe, {
            signal: n
          }), !0);
        }
        hide() {
          this.#e.classList.add("hidden"), this.#t?.hideDropdown();
        }
        show() {
          this.#e.classList.remove("hidden"), this.#r?.shown(), this.#s?.shown();
        }
        addDeleteButton() {
          const {
              editorType: e,
              _uiManager: n
            } = this.#i,
            i = document.createElement("button");
          i.classList.add("basic", "deleteButton"), i.tabIndex = 0, i.setAttribute("data-l10n-id", Gso.#c[e]), this.#p(i) && i.addEventListener("click", r => {
            n.delete();
          }, {
            signal: n._signal
          }), this.#n.append(i);
        }
        get #g() {
          const e = document.createElement("div");
          return e.className = "divider", e;
        }
        async addAltText(e) {
          const n = await e.render();
          this.#p(n), this.#n.append(n, this.#g), this.#r = e;
        }
        addComment(e, n = null) {
          if (this.#s) return;
          const i = e.renderForToolbar();
          if (!i) return;
          this.#p(i);
          const r = this.#o = this.#g;
          n ? (this.#n.insertBefore(i, n), this.#n.insertBefore(r, n)) : this.#n.append(i, r), this.#s = e, e.toolbar = this;
        }
        addColorPicker(e) {
          if (this.#t) return;
          this.#t = e;
          const n = e.renderButton();
          this.#p(n), this.#n.append(n, this.#g);
        }
        async addEditSignatureButton(e) {
          const n = this.#a = await e.renderEditButton(this.#i);
          this.#p(n), this.#n.append(n, this.#g);
        }
        removeButton(e) {
          e === "comment" && (this.#s?.removeToolbarCommentButton(), this.#s = null, this.#o?.remove(), this.#o = null);
        }
        async addButton(e, n) {
          switch (e) {
            case "colorPicker":
              this.addColorPicker(n);
              break;
            case "altText":
              await this.addAltText(n);
              break;
            case "editSignature":
              await this.addEditSignatureButton(n);
              break;
            case "delete":
              this.addDeleteButton();
              break;
            case "comment":
              this.addComment(n);
          }
        }
        async addButtonBefore(e, n, i) {
          const r = this.#n.querySelector(i);
          r && e === "comment" && this.addComment(n, r);
        }
        updateEditSignatureButton(e) {
          this.#a && (this.#a.title = e);
        }
        remove() {
          this.#e.remove(), this.#t?.destroy(), this.#t = null;
        }
      }, HS_ = class {
        #e = null;
        #t = null;
        #i;
        constructor(t) {
          this.#i = t;
        }
        #n() {
          const t = this.#t = document.createElement("div");
          t.className = "editToolbar", t.setAttribute("role", "toolbar");
          const e = this.#i._signal;
          e instanceof AbortSignal && !e.aborted && t.addEventListener("contextmenu", AEe, {
            signal: e
          });
          const n = this.#e = document.createElement("div");
          return n.className = "buttons", t.append(n), this.#i.hasCommentManager() && this.#s("commentButton", "pdfjs-comment-floating-button", "pdfjs-comment-floating-button-label", () => {
            this.#i.commentSelection("floating_button");
          }), this.#s("highlightButton", "pdfjs-highlight-floating-button1", "pdfjs-highlight-floating-button-label", () => {
            this.#i.highlightSelection("floating_button");
          }), t;
        }
        #r(t, e) {
          let n = 0,
            i = 0;
          for (const r of t) {
            const s = r.y + r.height;
            if (s < n) continue;
            const o = r.x + (e ? r.width : 0);
            s > n ? (i = o, n = s) : e ? o > i && (i = o) : o < i && (i = o);
          }
          return [e ? 1 - i : i, n];
        }
        show(t, e, n) {
          const [i, r] = this.#r(e, n),
            {
              style: s
            } = this.#t ||= this.#n();
          t.append(this.#t), s.insetInlineEnd = 100 * i + "%", s.top = `calc(${100 * r}% + var(--editor-toolbar-vert-offset))`;
        }
        hide() {
          this.#t.remove();
        }
        #s(t, e, n, i) {
          const r = document.createElement("button");
          r.classList.add("basic", t), r.tabIndex = 0, r.setAttribute("data-l10n-id", e);
          const s = document.createElement("span");
          r.append(s), s.className = "visuallyHidden", s.setAttribute("data-l10n-id", n);
          const o = this.#i._signal;
          o instanceof AbortSignal && !o.aborted && (r.addEventListener("contextmenu", AEe, {
            signal: o
          }), r.addEventListener("click", i, {
            signal: o
          })), this.#e.append(r);
        }
      }, WS_ = class {
        #e = 0;
        get id() {
          return `${k9n}${this.#e++}`;
        }
      }