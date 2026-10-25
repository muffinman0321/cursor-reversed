bwc = class Cue {
        #e = null;
        #t = new Map();
        #i = new Map();
        static #n = 0;
        constructor({
          pageIndex: e
        }) {
          this.pageIndex = e;
        }
        setParent(e) {
          if (this.#e) {
            if (this.#e !== e) {
              if (this.#t.size > 0) for (const n of this.#t.values()) n.remove(), e.append(n);
              this.#e = e;
            }
          } else this.#e = e;
        }
        static get _svgFactory() {
          return nE(this, "_svgFactory", new M9n());
        }
        static #r(e, [n, i, r, s]) {
          const {
            style: o
          } = e;
          o.top = 100 * i + "%", o.left = 100 * n + "%", o.width = 100 * r + "%", o.height = 100 * s + "%";
        }
        #s() {
          const e = Cue._svgFactory.create(1, 1, !0);
          return this.#e.append(e), e.setAttribute("aria-hidden", !0), e;
        }
        #o(e, n) {
          const i = Cue._svgFactory.createElement("clipPath");
          e.append(i);
          const r = `clip_${n}`;
          i.setAttribute("id", r), i.setAttribute("clipPathUnits", "objectBoundingBox");
          const s = Cue._svgFactory.createElement("use");
          return i.append(s), s.setAttribute("href", `#${n}`), s.classList.add("clip"), r;
        }
        #a(e, n) {
          for (const [i, r] of Object.entries(n)) r === null ? e.removeAttribute(i) : e.setAttribute(i, r);
        }
        draw(e, n = !1, i = !1) {
          const r = Cue.#n++,
            s = this.#s(),
            o = Cue._svgFactory.createElement("defs");
          s.append(o);
          const a = Cue._svgFactory.createElement("path");
          o.append(a);
          const l = `path_p${this.pageIndex}_${r}`;
          a.setAttribute("id", l), a.setAttribute("vector-effect", "non-scaling-stroke"), n && this.#i.set(r, a);
          const c = i ? this.#o(o, l) : null,
            u = Cue._svgFactory.createElement("use");
          return s.append(u), u.setAttribute("href", `#${l}`), this.updateProperties(s, e), this.#t.set(r, s), {
            id: r,
            clipPathId: `url(#${c})`
          };
        }
        drawOutline(e, n) {
          const i = Cue.#n++,
            r = this.#s(),
            s = Cue._svgFactory.createElement("defs");
          r.append(s);
          const o = Cue._svgFactory.createElement("path");
          s.append(o);
          const a = `path_p${this.pageIndex}_${i}`;
          o.setAttribute("id", a), o.setAttribute("vector-effect", "non-scaling-stroke");
          let l;
          if (n) {
            const d = Cue._svgFactory.createElement("mask");
            s.append(d), l = `mask_p${this.pageIndex}_${i}`, d.setAttribute("id", l), d.setAttribute("maskUnits", "objectBoundingBox");
            const h = Cue._svgFactory.createElement("rect");
            d.append(h), h.setAttribute("width", "1"), h.setAttribute("height", "1"), h.setAttribute("fill", "white");
            const p = Cue._svgFactory.createElement("use");
            d.append(p), p.setAttribute("href", `#${a}`), p.setAttribute("stroke", "none"), p.setAttribute("fill", "black"), p.setAttribute("fill-rule", "nonzero"), p.classList.add("mask");
          }
          const c = Cue._svgFactory.createElement("use");
          r.append(c), c.setAttribute("href", `#${a}`), l && c.setAttribute("mask", `url(#${l})`);
          const u = c.cloneNode();
          return r.append(u), c.classList.add("mainOutline"), u.classList.add("secondaryOutline"), this.updateProperties(r, e), this.#t.set(i, r), i;
        }
        finalizeDraw(e, n) {
          this.#i.delete(e), this.updateProperties(e, n);
        }
        updateProperties(e, n) {
          if (!n) return;
          const {
              root: i,
              bbox: r,
              rootClass: s,
              path: o
            } = n,
            a = typeof e == "number" ? this.#t.get(e) : e;
          if (a) {
            if (i && this.#a(a, i), r && Cue.#r(a, r), s) {
              const {
                classList: l
              } = a;
              for (const [c, u] of Object.entries(s)) l.toggle(c, u);
            }
            if (o) {
              const l = a.firstChild.firstChild;
              this.#a(l, o);
            }
          }
        }
        updateParent(e, n) {
          if (n === this) return;
          const i = this.#t.get(e);
          i && (n.#e.append(i), this.#t.delete(e), n.#t.set(e, i));
        }
        remove(e) {
          this.#i.delete(e), this.#e !== null && (this.#t.get(e).remove(), this.#t.delete(e));
        }
        destroy() {
          this.#e = null;
          for (const e of this.#t.values()) e.remove();
          this.#t.clear(), this.#i.clear();
        }
      }, globalThis._pdfjsTestingUtils = {
        HighlightOutliner: JBs
      }, globalThis.pdfjsLib = {
        AbortException: fXe,
        AnnotationEditorLayer: _wc,
        AnnotationEditorParamsType: Jx,
        AnnotationEditorType: Fw,
        AnnotationEditorUIManager: bnn,
        AnnotationLayer: dwc,
        AnnotationMode: mXe,
        AnnotationType: iH,
        applyOpacity: oS_,
        build: nwc,
        ColorPicker: YBs,
        createValidAbsoluteUrl: l0c,
        CSSConstants: C0c,
        DOMSVGFactory: M9n,
        DrawLayer: bwc,
        FeatureTest: sQ,
        fetchData: y9n,
        findContrastColor: uS_,
        getDocument: kS_,
        getFilenameFromUrl: iS_,
        getPdfFilenameFromUrl: rS_,
        getRGB: S9n,
        getUuid: u0c,
        getXfaPageViewport: sS_,
        GlobalWorkerOptions: knn,
        ImageKind: C9n,
        InvalidPDFException: Pji,
        isDataScheme: wji,
        isPdfFile: yBs,
        isValidExplicitDest: R0c,
        MathClamp: Uce,
        noContextMenu: AEe,
        normalizeUnicode: tS_,
        OPS: _nn,
        OutputScale: yht,
        PasswordResponses: y0c,
        PDFDataRangeTransport: KBs,
        PDFDateString: Dji,
        PDFWorker: jji,
        PermissionFlag: g0c,
        PixelsPerInch: wMt,
        RenderingCancelledException: Mji,
        renderRichText: h0c,
        ResponseException: E9n,
        setLayerDimensions: SMt,
        shadow: nE,
        SignatureExtractor: IMt,
        stopEvent: RU,
        SupportedImageMimeTypes: Nji,
        TextLayer: Uji,
        TouchManager: FBs,
        updateUrlHash: c0c,
        Util: u_,
        VerbosityLevel: T9n,
        version: twc,
        XfaLayer: LBs
      }