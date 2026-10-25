v0_ = class extends u9 {
        #e = null;
        #t = null;
        #i = null;
        #n = null;
        #r = null;
        #s = "";
        #o = null;
        #a = !1;
        #c = null;
        #l = !1;
        #h = !1;
        static _type = "stamp";
        static _editorType = Fw.STAMP;
        constructor(t) {
          super({
            ...t,
            name: "stampEditor"
          }), this.#n = t.bitmapUrl, this.#r = t.bitmapFile, this.defaultL10nId = "pdfjs-editor-stamp-editor";
        }
        static initialize(t, e) {
          u9.initialize(t, e);
        }
        static isHandlingMimeForPasting(t) {
          return Nji.includes(t);
        }
        static paste(t, e) {
          e.pasteEditor({
            mode: Fw.STAMP
          }, {
            bitmapFile: t.getAsFile()
          });
        }
        altTextFinish() {
          this._uiManager.useNewAltTextFlow && (this.div.hidden = !1), super.altTextFinish();
        }
        get telemetryFinalData() {
          return {
            type: "stamp",
            hasAltText: !!this.altTextData?.altText
          };
        }
        static computeTelemetryFinalData(t) {
          const e = t.get("hasAltText");
          return {
            hasAltText: e.get(!0) ?? 0,
            hasNoAltText: e.get(!1) ?? 0
          };
        }
        #d(t, e = !1) {
          t ? (this.#e = t.bitmap, e || (this.#t = t.id, this.#l = t.isSvg), t.file && (this.#s = t.file.name), this.#m()) : this.remove();
        }
        #p() {
          if (this.#i = null, this._uiManager.enableWaiting(!1), this.#o) if (this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && this.#e) this.addEditToolbar().then(() => {
            this._editToolbar.hide(), this._uiManager.editAltText(this, !0);
          });else {
            if (!this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && this.#e) {
              this._reportTelemetry({
                action: "pdfjs.image.image_added",
                data: {
                  alt_text_modal: !1,
                  alt_text_type: "empty"
                }
              });
              try {
                this.mlGuessAltText();
              } catch {}
            }
            this.div.focus();
          }
        }
        async mlGuessAltText(t = null, e = !0) {
          if (this.hasAltTextData()) return null;
          const {
            mlManager: n
          } = this._uiManager;
          if (!n) throw new Error("No ML.");
          if (!(await n.isEnabledFor("altText"))) throw new Error("ML isn't enabled for alt text.");
          const {
              data: i,
              width: r,
              height: s
            } = t || this.copyCanvas(null, null, !0).imageData,
            o = await n.guess({
              name: "altText",
              request: {
                data: i,
                width: r,
                height: s,
                channels: i.length / (r * s)
              }
            });
          if (!o) throw new Error("No response from the AI service.");
          if (o.error) throw new Error("Error from the AI service.");
          if (o.cancel) return null;
          if (!o.output) throw new Error("No valid response from the AI service.");
          const a = o.output;
          return await this.setGuessedAltText(a), e && !this.hasAltTextData() && (this.altTextData = {
            alt: a,
            decorative: !1
          }), a;
        }
        #g() {
          if (this.#t) {
            this._uiManager.enableWaiting(!0), this._uiManager.imageManager.getFromId(this.#t).then(n => this.#d(n, !0)).finally(() => this.#p());
            return;
          }
          if (this.#n) {
            const n = this.#n;
            this.#n = null, this._uiManager.enableWaiting(!0), this.#i = this._uiManager.imageManager.getFromUrl(n).then(i => this.#d(i)).finally(() => this.#p());
            return;
          }
          if (this.#r) {
            const n = this.#r;
            this.#r = null, this._uiManager.enableWaiting(!0), this.#i = this._uiManager.imageManager.getFromFile(n).then(i => this.#d(i)).finally(() => this.#p());
            return;
          }
          const t = document.createElement("input");
          t.type = "file", t.accept = Nji.join(",");
          const e = this._uiManager._signal;
          this.#i = new Promise(n => {
            t.addEventListener("change", async () => {
              if (t.files && t.files.length !== 0) {
                this._uiManager.enableWaiting(!0);
                const i = await this._uiManager.imageManager.getFromFile(t.files[0]);
                this._reportTelemetry({
                  action: "pdfjs.image.image_selected",
                  data: {
                    alt_text_modal: this._uiManager.useNewAltTextFlow
                  }
                }), this.#d(i);
              } else this.remove();
              n();
            }, {
              signal: e
            }), t.addEventListener("cancel", () => {
              this.remove(), n();
            }, {
              signal: e
            });
          }).finally(() => this.#p()), t.click();
        }
        remove() {
          this.#t && (this.#e = null, this._uiManager.imageManager.deleteId(this.#t), this.#o?.remove(), this.#o = null, this.#c && (clearTimeout(this.#c), this.#c = null)), super.remove();
        }
        rebuild() {
          this.parent ? (super.rebuild(), this.div !== null && (this.#t && this.#o === null && this.#g(), this.isAttachedToDOM || this.parent.add(this))) : this.#t && this.#g();
        }
        onceAdded(t) {
          this._isDraggable = !0, t && this.div.focus();
        }
        isEmpty() {
          return !(this.#i || this.#e || this.#n || this.#r || this.#t || this.#a);
        }
        get toolbarButtons() {
          return [["altText", this.createAltText()]];
        }
        get isResizable() {
          return !0;
        }
        render() {
          if (this.div) return this.div;
          let t, e;
          return this._isCopy && (t = this.x, e = this.y), super.render(), this.div.hidden = !0, this.createAltText(), this.#a || (this.#e ? this.#m() : this.#g()), this._isCopy && this._moveAfterPaste(t, e), this._uiManager.addShouldRescale(this), this.div;
        }
        setCanvas(t, e) {
          const {
            id: n,
            bitmap: i
          } = this._uiManager.imageManager.getFromCanvas(t, e);
          e.remove(), n && this._uiManager.imageManager.isValidId(n) && (this.#t = n, i && (this.#e = i), this.#a = !1, this.#m());
        }
        _onResized() {
          this.onScaleChanging();
        }
        onScaleChanging() {
          this.parent && (this.#c !== null && clearTimeout(this.#c), this.#c = setTimeout(() => {
            this.#c = null, this.#f();
          }, 200));
        }
        #m() {
          const {
            div: t
          } = this;
          let {
            width: e,
            height: n
          } = this.#e;
          const [i, r] = this.pageDimensions,
            s = .75;
          if (this.width) e = this.width * i, n = this.height * r;else if (e > s * i || n > s * r) {
            const a = Math.min(s * i / e, s * r / n);
            e *= a, n *= a;
          }
          this._uiManager.enableWaiting(!1);
          const o = this.#o = document.createElement("canvas");
          o.setAttribute("role", "img"), this.addContainer(o), this.width = e / i, this.height = n / r, this.setDims(), this._initialOptions?.isCentered ? this.center() : this.fixAndSetPosition(), this._initialOptions = null, this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && !this.annotationElementId || (t.hidden = !1), this.#f(), this.#h || (this.parent.addUndoableEditor(this), this.#h = !0), this._reportTelemetry({
            action: "inserted_image"
          }), this.#s && this.div.setAttribute("aria-description", this.#s), this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-stamp-added-alert");
        }
        copyCanvas(t, e, n = !1) {
          t || (t = 224);
          const {
              width: i,
              height: r
            } = this.#e,
            s = new yht();
          let o = this.#e,
            a = i,
            l = r,
            c = null;
          if (e) {
            if (i > e || r > e) {
              const w = Math.min(e / i, e / r);
              a = Math.floor(i * w), l = Math.floor(r * w);
            }
            c = document.createElement("canvas");
            const d = c.width = Math.ceil(a * s.sx),
              h = c.height = Math.ceil(l * s.sy);
            this.#l || (o = this.#u(d, h));
            const p = c.getContext("2d");
            p.filter = this._uiManager.hcmFilter;
            let f = "white",
              g = "#cfcfd8";
            this._uiManager.hcmFilter !== "none" ? g = "black" : jS_.isDarkMode && (f = "#8f8f9d", g = "#42414d");
            const _ = 15,
              b = _ * s.sx,
              y = _ * s.sy,
              S = new OffscreenCanvas(2 * b, 2 * y),
              k = S.getContext("2d");
            k.fillStyle = f, k.fillRect(0, 0, 2 * b, 2 * y), k.fillStyle = g, k.fillRect(0, 0, b, y), k.fillRect(b, y, b, y), p.fillStyle = p.createPattern(S, "repeat"), p.fillRect(0, 0, d, h), p.drawImage(o, 0, 0, o.width, o.height, 0, 0, d, h);
          }
          let u = null;
          if (n) {
            let d, h;
            if (s.symmetric && o.width < t && o.height < t) d = o.width, h = o.height;else if (o = this.#e, i > t || r > t) {
              const f = Math.min(t / i, t / r);
              d = Math.floor(i * f), h = Math.floor(r * f), this.#l || (o = this.#u(d, h));
            }
            const p = new OffscreenCanvas(d, h).getContext("2d", {
              willReadFrequently: !0
            });
            p.drawImage(o, 0, 0, o.width, o.height, 0, 0, d, h), u = {
              width: d,
              height: h,
              data: p.getImageData(0, 0, d, h).data
            };
          }
          return {
            canvas: c,
            width: a,
            height: l,
            imageData: u
          };
        }
        #u(t, e) {
          const {
            width: n,
            height: i
          } = this.#e;
          let r = n,
            s = i,
            o = this.#e;
          for (; r > 2 * t || s > 2 * e;) {
            const a = r,
              l = s;
            r > 2 * t && (r = r >= 16384 ? Math.floor(r / 2) - 1 : Math.ceil(r / 2)), s > 2 * e && (s = s >= 16384 ? Math.floor(s / 2) - 1 : Math.ceil(s / 2));
            const c = new OffscreenCanvas(r, s);
            c.getContext("2d").drawImage(o, 0, 0, a, l, 0, 0, r, s), o = c.transferToImageBitmap();
          }
          return o;
        }
        #f() {
          const [t, e] = this.parentDimensions,
            {
              width: n,
              height: i
            } = this,
            r = new yht(),
            s = Math.ceil(n * t * r.sx),
            o = Math.ceil(i * e * r.sy),
            a = this.#o;
          if (!a || a.width === s && a.height === o) return;
          a.width = s, a.height = o;
          const l = this.#l ? this.#e : this.#u(s, o),
            c = a.getContext("2d");
          c.filter = this._uiManager.hcmFilter, c.drawImage(l, 0, 0, l.width, l.height, 0, 0, s, o);
        }
        #v(t) {
          if (t) {
            if (this.#l) {
              const n = this._uiManager.imageManager.getSvgUrl(this.#t);
              if (n) return n;
            }
            const e = document.createElement("canvas");
            return {
              width: e.width,
              height: e.height
            } = this.#e, e.getContext("2d").drawImage(this.#e, 0, 0), e.toDataURL();
          }
          if (this.#l) {
            const [e, n] = this.pageDimensions,
              i = Math.round(this.width * e * wMt.PDF_TO_CSS_UNITS),
              r = Math.round(this.height * n * wMt.PDF_TO_CSS_UNITS),
              s = new OffscreenCanvas(i, r);
            return s.getContext("2d").drawImage(this.#e, 0, 0, this.#e.width, this.#e.height, 0, 0, i, r), s.transferToImageBitmap();
          }
          return structuredClone(this.#e);
        }
        static async deserialize(t, e, n) {
          let i = null,
            r = !1;
          if (t instanceof uwc) {
            const {
              data: {
                rect: f,
                rotation: g,
                id: _,
                structParent: b,
                popupRef: y,
                richText: S,
                contentsObj: k,
                creationDate: w,
                modificationDate: T
              },
              container: I,
              parent: {
                page: {
                  pageNumber: A
                }
              },
              canvas: P
            } = t;
            let M, N;
            P ? (delete t.canvas, {
              id: M,
              bitmap: N
            } = n.imageManager.getFromCanvas(I.id, P), P.remove()) : (r = !0, t._hasNoCanvas = !0);
            const O = (await e._structTree.getAriaAttributes(`${DBs}${_}`))?.get("aria-label") || "";
            i = t = {
              annotationType: Fw.STAMP,
              bitmapId: M,
              bitmap: N,
              pageIndex: A - 1,
              rect: f.slice(0),
              rotation: g,
              annotationElementId: _,
              id: _,
              deleted: !1,
              accessibilityData: {
                decorative: !1,
                altText: O
              },
              isSvg: !1,
              structParent: b,
              popupRef: y,
              richText: S,
              comment: k?.str || null,
              creationDate: w,
              modificationDate: T
            };
          }
          const s = await super.deserialize(t, e, n),
            {
              rect: o,
              bitmap: a,
              bitmapUrl: l,
              bitmapId: c,
              isSvg: u,
              accessibilityData: d
            } = t;
          r ? (n.addMissingCanvas(t.id, s), s.#a = !0) : c && n.imageManager.isValidId(c) ? (s.#t = c, a && (s.#e = a)) : s.#n = l, s.#l = u;
          const [h, p] = s.pageDimensions;
          return s.width = (o[2] - o[0]) / h, s.height = (o[3] - o[1]) / p, d && (s.altTextData = d), s._initialData = i, t.comment && s.setCommentData(t), s.#h = !!i, s;
        }
        serialize(t = !1, e = null) {
          if (this.isEmpty()) return null;
          if (this.deleted) return this.serializeDeleted();
          const n = Object.assign(super.serialize(t), {
            bitmapId: this.#t,
            isSvg: this.#l
          });
          if (this.addComment(n), t) return n.bitmapUrl = this.#v(!0), n.accessibilityData = this.serializeAltText(!0), n.isCopy = !0, n;
          const {
            decorative: i,
            altText: r
          } = this.serializeAltText(!1);
          if (!i && r && (n.accessibilityData = {
            type: "Figure",
            alt: r
          }), this.annotationElementId) {
            const o = this.#b(n);
            return o.isSame ? null : (o.isSameAltText ? delete n.accessibilityData : n.accessibilityData.structParent = this._initialData.structParent ?? -1, n.id = this.annotationElementId, delete n.bitmapId, n);
          }
          if (e === null) return n;
          e.stamps ||= new Map();
          const s = this.#l ? (n.rect[2] - n.rect[0]) * (n.rect[3] - n.rect[1]) : null;
          if (e.stamps.has(this.#t)) {
            if (this.#l) {
              const o = e.stamps.get(this.#t);
              s > o.area && (o.area = s, o.serialized.bitmap.close(), o.serialized.bitmap = this.#v(!1));
            }
          } else e.stamps.set(this.#t, {
            area: s,
            serialized: n
          }), n.bitmap = this.#v(!1);
          return n;
        }
        #b(t) {
          const {
              pageIndex: e,
              accessibilityData: {
                altText: n
              }
            } = this._initialData,
            i = t.pageIndex === e,
            r = (t.accessibilityData?.alt || "") === n;
          return {
            isSame: !this.hasEditedComment && !this._hasBeenMoved && !this._hasBeenResized && i && r,
            isSameAltText: r
          };
        }
        renderAnnotationElement(t) {
          return this.deleted ? (t.hide(), null) : (t.updateEdited({
            rect: this.getPDFRect(),
            popup: this.comment
          }), null);
        }
      }, _wc = class ULt {
        #e;
        #t = !1;
        #i = null;
        #n = null;
        #r = null;
        #s = new Map();
        #o = !1;
        #a = !1;
        #c = !1;
        #l = null;
        #h = null;
        #d = null;
        #p = null;
        #g = null;
        #m = -1;
        #u;
        static _initialized = !1;
        static #f = new Map([c0_, p0_, v0_, mwc, g0_].map(e => [e._editorType, e]));
        constructor({
          uiManager: e,
          pageIndex: n,
          div: i,
          structTreeLayer: r,
          accessibilityManager: s,
          annotationLayer: o,
          drawLayer: a,
          textLayer: l,
          viewport: c,
          l10n: u
        }) {
          const d = [...ULt.#f.values()];
          if (!ULt._initialized) {
            ULt._initialized = !0;
            for (const h of d) h.initialize(u, e);
          }
          e.registerEditorTypes(d), this.#u = e, this.pageIndex = n, this.div = i, this.#e = s, this.#i = o, this.viewport = c, this.#d = l, this.drawLayer = a, this._structTree = r, this.#u.addLayer(this);
        }
        get isEmpty() {
          return this.#s.size === 0;
        }
        get isInvisible() {
          return this.isEmpty && this.#u.getMode() === Fw.NONE;
        }
        updateToolbar(e) {
          this.#u.updateToolbar(e);
        }
        updateMode(e = this.#u.getMode()) {
          switch (this.#y(), e) {
            case Fw.NONE:
              this.div.classList.toggle("nonEditing", !0), this.disableTextSelection(), this.togglePointerEvents(!1), this.toggleAnnotationLayerPointerEvents(!0), this.disableClick();
              return;
            case Fw.INK:
              this.disableTextSelection(), this.togglePointerEvents(!0), this.enableClick();
              break;
            case Fw.HIGHLIGHT:
              this.enableTextSelection(), this.togglePointerEvents(!1), this.disableClick();
              break;
            default:
              this.disableTextSelection(), this.togglePointerEvents(!0), this.enableClick();
          }
          this.toggleAnnotationLayerPointerEvents(!1);
          const {
            classList: n
          } = this.div;
          if (n.toggle("nonEditing", !1), e === Fw.POPUP) n.toggle("commentEditing", !0);else {
            n.toggle("commentEditing", !1);
            for (const i of ULt.#f.values()) n.toggle(`${i._type}Editing`, e === i._editorType);
          }
          this.div.hidden = !1;
        }
        hasTextLayer(e) {
          return e === this.#d?.div;
        }
        setEditingState(e) {
          this.#u.setEditingState(e);
        }
        addCommands(e) {
          this.#u.addCommands(e);
        }
        cleanUndoStack(e) {
          this.#u.cleanUndoStack(e);
        }
        toggleDrawing(e = !1) {
          this.div.classList.toggle("drawing", !e);
        }
        togglePointerEvents(e = !1) {
          this.div.classList.toggle("disabled", !e);
        }
        toggleAnnotationLayerPointerEvents(e = !1) {
          this.#i?.div.classList.toggle("disabled", !e);
        }
        get #v() {
          return this.#s.size !== 0 ? this.#s.values() : this.#u.getEditors(this.pageIndex);
        }
        async enable() {
          this.#c = !0, this.div.tabIndex = 0, this.togglePointerEvents(!0), this.div.classList.toggle("nonEditing", !1), this.#g?.abort(), this.#g = null;
          const e = new Set();
          for (const i of this.#v) i.enableEditing(), i.show(!0), i.annotationElementId && (this.#u.removeChangedExistingAnnotation(i), e.add(i.annotationElementId));
          const n = this.#i;
          if (n) for (const i of n.getEditableAnnotations()) {
            if (i.hide(), this.#u.isDeletedAnnotationElement(i.data.id) || e.has(i.data.id)) continue;
            const r = await this.deserialize(i);
            r && (this.addOrRebuild(r), r.enableEditing());
          }
          this.#c = !1, this.#u._eventBus.dispatch("editorsrendered", {
            source: this,
            pageNumber: this.pageIndex + 1
          });
        }
        disable() {
          if (this.#a = !0, this.div.tabIndex = -1, this.togglePointerEvents(!1), this.div.classList.toggle("nonEditing", !0), this.#d && !this.#g) {
            this.#g = new AbortController();
            const i = this.#u.combinedSignal(this.#g);
            this.#d.div.addEventListener("pointerdown", r => {
              const {
                clientX: s,
                clientY: o,
                timeStamp: a
              } = r;
              if (a - this.#m > 500) {
                this.#m = a;
                return;
              }
              this.#m = -1;
              const {
                classList: l
              } = this.div;
              l.toggle("getElements", !0);
              const c = document.elementsFromPoint(s, o);
              if (l.toggle("getElements", !1), !this.div.contains(c[0])) return;
              let u;
              const d = new RegExp(`^${k9n}[0-9]+$`);
              for (const p of c) if (d.test(p.id)) {
                u = p.id;
                break;
              }
              if (!u) return;
              const h = this.#s.get(u);
              h?.annotationElementId === null && (r.stopPropagation(), r.preventDefault(), h.dblclick(r));
            }, {
              signal: i,
              capture: !0
            });
          }
          const e = this.#i;
          if (e) {
            const i = new Map(),
              r = new Map();
            for (const o of this.#v) o.disableEditing(), o.annotationElementId ? o.serialize() === null ? (r.set(o.annotationElementId, o), this.getEditableAnnotation(o.annotationElementId)?.show(), o.remove()) : i.set(o.annotationElementId, o) : o.updateFakeAnnotationElement(e);
            const s = e.getEditableAnnotations();
            for (const o of s) {
              const {
                id: a
              } = o.data;
              if (this.#u.isDeletedAnnotationElement(a)) {
                o.updateEdited({
                  deleted: !0
                });
                continue;
              }
              let l = r.get(a);
              l ? (l.resetAnnotationElement(o), l.show(!1), o.show()) : (l = i.get(a), l && (this.#u.addChangedExistingAnnotation(l), l.renderAnnotationElement(o) && l.show(!1)), o.show());
            }
          }
          this.#y(), this.isEmpty && (this.div.hidden = !0);
          const {
            classList: n
          } = this.div;
          for (const i of ULt.#f.values()) n.remove(`${i._type}Editing`);
          this.disableTextSelection(), this.toggleAnnotationLayerPointerEvents(!0), this.#a = !1;
        }
        getEditableAnnotation(e) {
          return this.#i?.getEditableAnnotation(e) || null;
        }
        setActiveEditor(e) {
          this.#u.getActive() !== e && this.#u.setActiveEditor(e);
        }
        enableTextSelection() {
          if (this.div.tabIndex = -1, this.#d?.div && !this.#p) {
            this.#p = new AbortController();
            const e = this.#u.combinedSignal(this.#p);
            this.#d.div.addEventListener("pointerdown", this.#b.bind(this), {
              signal: e
            }), this.#d.div.classList.add("highlighting");
          }
        }
        disableTextSelection() {
          this.div.tabIndex = 0, this.#d?.div && this.#p && (this.#p.abort(), this.#p = null, this.#d.div.classList.remove("highlighting"));
        }
        #b(e) {
          this.#u.unselectAll();
          const {
            target: n
          } = e;
          if (n === this.#d.div || (n.getAttribute("role") === "img" || n.classList.contains("endOfContent")) && this.#d.div.contains(n)) {
            const {
              isMac: i
            } = sQ.platform;
            if (e.button !== 0 || e.ctrlKey && i) return;
            this.#u.showAllEditors("highlight", !0, !0), this.#d.div.classList.add("free"), this.toggleDrawing(), mwc.startHighlighting(this, this.#u.direction === "ltr", {
              target: this.#d.div,
              x: e.x,
              y: e.y
            }), this.#d.div.addEventListener("pointerup", () => {
              this.#d.div.classList.remove("free"), this.toggleDrawing(!0);
            }, {
              once: !0,
              signal: this.#u._signal
            }), e.preventDefault();
          }
        }
        enableClick() {
          if (this.#n) return;
          this.#n = new AbortController();
          const e = this.#u.combinedSignal(this.#n);
          this.div.addEventListener("pointerdown", this.pointerdown.bind(this), {
            signal: e
          });
          const n = this.pointerup.bind(this);
          this.div.addEventListener("pointerup", n, {
            signal: e
          }), this.div.addEventListener("pointercancel", n, {
            signal: e
          });
        }
        disableClick() {
          this.#n?.abort(), this.#n = null;
        }
        attach(e) {
          this.#s.set(e.id, e);
          const {
            annotationElementId: n
          } = e;
          n && this.#u.isDeletedAnnotationElement(n) && this.#u.removeDeletedAnnotationElement(e);
        }
        detach(e) {
          this.#s.delete(e.id), this.#e?.removePointerInTextLayer(e.contentDiv), !this.#a && e.annotationElementId && this.#u.addDeletedAnnotationElement(e);
        }
        remove(e) {
          this.detach(e), this.#u.removeEditor(e), e.div.remove(), e.isAttachedToDOM = !1;
        }
        changeParent(e) {
          e.parent !== this && (e.parent && e.annotationElementId && (this.#u.addDeletedAnnotationElement(e.annotationElementId), u9.deleteAnnotationElement(e), e.annotationElementId = null), this.attach(e), e.parent?.detach(e), e.setParent(this), e.div && e.isAttachedToDOM && (e.div.remove(), this.div.append(e.div)));
        }
        add(e) {
          if (e.parent !== this || !e.isAttachedToDOM) {
            if (this.changeParent(e), this.#u.addEditor(e), this.attach(e), !e.isAttachedToDOM) {
              const n = e.render();
              this.div.append(n), e.isAttachedToDOM = !0;
            }
            e.fixAndSetPosition(), e.onceAdded(!this.#c), this.#u.addToAnnotationStorage(e), e._reportTelemetry(e.telemetryInitialData);
          }
        }
        moveEditorInDOM(e) {
          if (!e.isAttachedToDOM) return;
          const {
            activeElement: n
          } = document;
          e.div.contains(n) && !this.#r && (e._focusEventsAllowed = !1, this.#r = setTimeout(() => {
            this.#r = null, e.div.contains(document.activeElement) ? e._focusEventsAllowed = !0 : (e.div.addEventListener("focusin", () => {
              e._focusEventsAllowed = !0;
            }, {
              once: !0,
              signal: this.#u._signal
            }), n.focus());
          }, 0)), e._structTreeParentId = this.#e?.moveElementInDOM(this.div, e.div, e.contentDiv, !0);
        }
        addOrRebuild(e) {
          e.needsToBeRebuilt() ? (e.parent ||= this, e.rebuild(), e.show()) : this.add(e);
        }
        addUndoableEditor(e) {
          this.addCommands({
            cmd: () => e._uiManager.rebuild(e),
            undo: () => {
              e.remove();
            },
            mustExec: !1
          });
        }
        getEditorByUID(e) {
          for (const n of this.#s.values()) if (n.uid === e) return n;
          return null;
        }
        getNextId() {
          return this.#u.getId();
        }
        get #_() {
          return ULt.#f.get(this.#u.getMode());
        }
        combinedSignal(e) {
          return this.#u.combinedSignal(e);
        }
        #C(e) {
          const n = this.#_;
          return n ? new n.prototype.constructor(e) : null;
        }
        canCreateNewEmptyEditor() {
          return this.#_?.canCreateNewEmptyEditor();
        }
        async pasteEditor(e, n) {
          this.updateToolbar(e), await this.#u.updateMode(e.mode);
          const {
              offsetX: i,
              offsetY: r
            } = this.#k(),
            s = this.getNextId(),
            o = this.#C({
              parent: this,
              id: s,
              x: i,
              y: r,
              uiManager: this.#u,
              isCentered: !0,
              ...n
            });
          o && this.add(o);
        }
        async deserialize(e) {
          return (await ULt.#f.get(e.annotationType ?? e.annotationEditorType)?.deserialize(e, this, this.#u)) || null;
        }
        createAndAddNewEditor(e, n, i = {}) {
          const r = this.getNextId(),
            s = this.#C({
              parent: this,
              id: r,
              x: e.offsetX,
              y: e.offsetY,
              uiManager: this.#u,
              isCentered: n,
              ...i
            });
          return s && this.add(s), s;
        }
        get boundingClientRect() {
          return this.div.getBoundingClientRect();
        }
        #k() {
          const {
              x: e,
              y: n,
              width: i,
              height: r
            } = this.boundingClientRect,
            s = Math.max(0, e),
            o = Math.max(0, n),
            a = (s + Math.min(window.innerWidth, e + i)) / 2 - e,
            l = (o + Math.min(window.innerHeight, n + r)) / 2 - n,
            [c, u] = this.viewport.rotation % 180 == 0 ? [a, l] : [l, a];
          return {
            offsetX: c,
            offsetY: u
          };
        }
        addNewEditor(e = {}) {
          this.createAndAddNewEditor(this.#k(), !0, e);
        }
        setSelected(e) {
          this.#u.setSelected(e);
        }
        toggleSelected(e) {
          this.#u.toggleSelected(e);
        }
        unselect(e) {
          this.#u.unselect(e);
        }
        pointerup(e) {
          const {
            isMac: n
          } = sQ.platform;
          if (e.button !== 0 || e.ctrlKey && n || e.target !== this.div || !this.#o || (this.#o = !1, this.#_?.isDrawer && this.#_.supportMultipleDrawings)) return;
          if (!this.#t) {
            this.#t = !0;
            return;
          }
          const i = this.#u.getMode();
          i !== Fw.STAMP && i !== Fw.SIGNATURE ? this.createAndAddNewEditor(e, !1) : this.#u.unselectAll();
        }
        pointerdown(e) {
          if (this.#u.getMode() === Fw.HIGHLIGHT && this.enableTextSelection(), this.#o) {
            this.#o = !1;
            return;
          }
          const {
            isMac: n
          } = sQ.platform;
          if (e.button !== 0 || e.ctrlKey && n || e.target !== this.div) return;
          if (this.#o = !0, this.#_?.isDrawer) {
            this.startDrawingSession(e);
            return;
          }
          const i = this.#u.getActive();
          this.#t = !i || i.isEmpty();
        }
        startDrawingSession(e) {
          if (this.div.focus({
            preventScroll: !0
          }), this.#l) {
            this.#_.startDrawing(this, this.#u, !1, e);
            return;
          }
          this.#u.setCurrentDrawingSession(this), this.#l = new AbortController();
          const n = this.#u.combinedSignal(this.#l);
          this.div.addEventListener("blur", ({
            relatedTarget: i
          }) => {
            i && !this.div.contains(i) && (this.#h = null, this.commitOrRemove());
          }, {
            signal: n
          }), this.#_.startDrawing(this, this.#u, !1, e);
        }
        pause(e) {
          if (e) {
            const {
              activeElement: n
            } = document;
            this.div.contains(n) && (this.#h = n);
            return;
          }
          this.#h && setTimeout(() => {
            this.#h?.focus(), this.#h = null;
          }, 0);
        }
        endDrawingSession(e = !1) {
          return this.#l ? (this.#u.setCurrentDrawingSession(null), this.#l.abort(), this.#l = null, this.#h = null, this.#_.endDrawing(e)) : null;
        }
        findNewParent(e, n, i) {
          const r = this.#u.findParent(n, i);
          return r === null || r === this ? !1 : (r.changeParent(e), !0);
        }
        commitOrRemove() {
          return this.#l ? (this.endDrawingSession(), !0) : !1;
        }
        onScaleChanging() {
          this.#l && this.#_.onScaleChangingWhenDrawing(this);
        }
        destroy() {
          this.commitOrRemove(), this.#u.getActive()?.parent === this && (this.#u.commitOrRemove(), this.#u.setActiveEditor(null)), this.#r && (clearTimeout(this.#r), this.#r = null);
          for (const e of this.#s.values()) this.#e?.removePointerInTextLayer(e.contentDiv), e.setParent(null), e.isAttachedToDOM = !1, e.div.remove();
          this.div = null, this.#s.clear(), this.#u.removeLayer(this);
        }
        #y() {
          for (const e of this.#s.values()) e.isEmpty() && e.remove();
        }
        render({
          viewport: e
        }) {
          this.viewport = e, SMt(this.div, e);
          for (const n of this.#u.getEditors(this.pageIndex)) this.add(n), n.rebuild();
          this.updateMode();
        }
        update({
          viewport: e
        }) {
          this.#u.commitOrRemove(), this.#y();
          const n = this.viewport.rotation,
            i = e.rotation;
          if (this.viewport = e, SMt(this.div, {
            rotation: i
          }), n !== i) for (const r of this.#s.values()) r.rotate(i);
        }
        get pageDimensions() {
          const {
            pageWidth: e,
            pageHeight: n
          } = this.viewport.rawDims;
          return [e, n];
        }
        get scale() {
          return this.#u.viewParameters.realScale;
        }
      }