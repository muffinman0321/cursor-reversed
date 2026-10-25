class jn extends he {
      #wl = null;
      #xl = null;
      #Al = null;
      #_l = null;
      #Sl = null;
      #El = "";
      #Cl = null;
      #Tl = !1;
      #Ml = null;
      #kl = !1;
      #Dl = !1;
      static _type = "stamp";
      static _editorType = w.STAMP;
      constructor(t) {
        super({
          ...t,
          name: "stampEditor"
        }), this.#_l = t.bitmapUrl, this.#Sl = t.bitmapFile, this.defaultL10nId = "pdfjs-editor-stamp-editor";
      }
      static initialize(t, e) {
        he.initialize(t, e);
      }
      static isHandlingMimeForPasting(t) {
        return zt.includes(t);
      }
      static paste(t, e) {
        e.pasteEditor({
          mode: w.STAMP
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
      #Pl(t, e = !1) {
        t ? (this.#wl = t.bitmap, e || (this.#xl = t.id, this.#kl = t.isSvg), t.file && (this.#El = t.file.name), this.#Il()) : this.remove();
      }
      #Rl() {
        if (this.#Al = null, this._uiManager.enableWaiting(!1), this.#Cl) if (this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && this.#wl) this.addEditToolbar().then(() => {
          this._editToolbar.hide(), this._uiManager.editAltText(this, !0);
        });else {
          if (!this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && this.#wl) {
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
          mlManager: i
        } = this._uiManager;
        if (!i) throw new Error("No ML.");
        if (!(await i.isEnabledFor("altText"))) throw new Error("ML isn't enabled for alt text.");
        const {
            data: s,
            width: n,
            height: r
          } = t || this.copyCanvas(null, null, !0).imageData,
          a = await i.guess({
            name: "altText",
            request: {
              data: s,
              width: n,
              height: r,
              channels: s.length / (n * r)
            }
          });
        if (!a) throw new Error("No response from the AI service.");
        if (a.error) throw new Error("Error from the AI service.");
        if (a.cancel) return null;
        if (!a.output) throw new Error("No valid response from the AI service.");
        const o = a.output;
        return await this.setGuessedAltText(o), e && !this.hasAltTextData() && (this.altTextData = {
          alt: o,
          decorative: !1
        }), o;
      }
      #Ll() {
        if (this.#xl) return this._uiManager.enableWaiting(!0), void this._uiManager.imageManager.getFromId(this.#xl).then(t => this.#Pl(t, !0)).finally(() => this.#Rl());
        if (this.#_l) {
          const t = this.#_l;
          return this.#_l = null, this._uiManager.enableWaiting(!0), void (this.#Al = this._uiManager.imageManager.getFromUrl(t).then(t => this.#Pl(t)).finally(() => this.#Rl()));
        }
        if (this.#Sl) {
          const t = this.#Sl;
          return this.#Sl = null, this._uiManager.enableWaiting(!0), void (this.#Al = this._uiManager.imageManager.getFromFile(t).then(t => this.#Pl(t)).finally(() => this.#Rl()));
        }
        const t = document.createElement("input");
        t.type = "file", t.accept = zt.join(",");
        const e = this._uiManager._signal;
        this.#Al = new Promise(i => {
          t.addEventListener("change", async () => {
            if (t.files && 0 !== t.files.length) {
              this._uiManager.enableWaiting(!0);
              const e = await this._uiManager.imageManager.getFromFile(t.files[0]);
              this._reportTelemetry({
                action: "pdfjs.image.image_selected",
                data: {
                  alt_text_modal: this._uiManager.useNewAltTextFlow
                }
              }), this.#Pl(e);
            } else this.remove();
            i();
          }, {
            signal: e
          }), t.addEventListener("cancel", () => {
            this.remove(), i();
          }, {
            signal: e
          });
        }).finally(() => this.#Rl()), t.click();
      }
      remove() {
        this.#xl && (this.#wl = null, this._uiManager.imageManager.deleteId(this.#xl), this.#Cl?.remove(), this.#Cl = null, this.#Ml && (clearTimeout(this.#Ml), this.#Ml = null)), super.remove();
      }
      rebuild() {
        this.parent ? (super.rebuild(), null !== this.div && (this.#xl && null === this.#Cl && this.#Ll(), this.isAttachedToDOM || this.parent.add(this))) : this.#xl && this.#Ll();
      }
      onceAdded(t) {
        this._isDraggable = !0, t && this.div.focus();
      }
      isEmpty() {
        return !(this.#Al || this.#wl || this.#_l || this.#Sl || this.#xl || this.#Tl);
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
        return this._isCopy && (t = this.x, e = this.y), super.render(), this.div.hidden = !0, this.createAltText(), this.#Tl || (this.#wl ? this.#Il() : this.#Ll()), this._isCopy && this._moveAfterPaste(t, e), this._uiManager.addShouldRescale(this), this.div;
      }
      setCanvas(t, e) {
        const {
          id: i,
          bitmap: s
        } = this._uiManager.imageManager.getFromCanvas(t, e);
        e.remove(), i && this._uiManager.imageManager.isValidId(i) && (this.#xl = i, s && (this.#wl = s), this.#Tl = !1, this.#Il());
      }
      _onResized() {
        this.onScaleChanging();
      }
      onScaleChanging() {
        if (!this.parent) return;
        null !== this.#Ml && clearTimeout(this.#Ml);
        this.#Ml = setTimeout(() => {
          this.#Ml = null, this.#Bl();
        }, 200);
      }
      #Il() {
        const {
          div: t
        } = this;
        let {
          width: e,
          height: i
        } = this.#wl;
        const [s, n] = this.pageDimensions,
          r = .75;
        if (this.width) e = this.width * s, i = this.height * n;else if (e > r * s || i > r * n) {
          const t = Math.min(r * s / e, r * n / i);
          e *= t, i *= t;
        }
        this._uiManager.enableWaiting(!1);
        const a = this.#Cl = document.createElement("canvas");
        a.setAttribute("role", "img"), this.addContainer(a), this.width = e / s, this.height = i / n, this.setDims(), this._initialOptions?.isCentered ? this.center() : this.fixAndSetPosition(), this._initialOptions = null, this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && !this.annotationElementId || (t.hidden = !1), this.#Bl(), this.#Dl || (this.parent.addUndoableEditor(this), this.#Dl = !0), this._reportTelemetry({
          action: "inserted_image"
        }), this.#El && this.div.setAttribute("aria-description", this.#El), this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-stamp-added-alert");
      }
      copyCanvas(t, e, i = !1) {
        t || (t = 224);
        const {
            width: s,
            height: n
          } = this.#wl,
          r = new Ut();
        let a = this.#wl,
          o = s,
          l = n,
          h = null;
        if (e) {
          if (s > e || n > e) {
            const t = Math.min(e / s, e / n);
            o = Math.floor(s * t), l = Math.floor(n * t);
          }
          h = document.createElement("canvas");
          const t = h.width = Math.ceil(o * r.sx),
            i = h.height = Math.ceil(l * r.sy);
          this.#kl || (a = this.#Fl(t, i));
          const c = h.getContext("2d");
          c.filter = this._uiManager.hcmFilter;
          let d = "white",
            u = "#cfcfd8";
          "none" !== this._uiManager.hcmFilter ? u = "black" : Ht.isDarkMode && (d = "#8f8f9d", u = "#42414d");
          const p = 15,
            g = p * r.sx,
            m = p * r.sy,
            f = new OffscreenCanvas(2 * g, 2 * m),
            b = f.getContext("2d");
          b.fillStyle = d, b.fillRect(0, 0, 2 * g, 2 * m), b.fillStyle = u, b.fillRect(0, 0, g, m), b.fillRect(g, m, g, m), c.fillStyle = c.createPattern(f, "repeat"), c.fillRect(0, 0, t, i), c.drawImage(a, 0, 0, a.width, a.height, 0, 0, t, i);
        }
        let c = null;
        if (i) {
          let e, i;
          if (r.symmetric && a.width < t && a.height < t) e = a.width, i = a.height;else if (a = this.#wl, s > t || n > t) {
            const r = Math.min(t / s, t / n);
            e = Math.floor(s * r), i = Math.floor(n * r), this.#kl || (a = this.#Fl(e, i));
          }
          const o = new OffscreenCanvas(e, i).getContext("2d", {
            willReadFrequently: !0
          });
          o.drawImage(a, 0, 0, a.width, a.height, 0, 0, e, i), c = {
            width: e,
            height: i,
            data: o.getImageData(0, 0, e, i).data
          };
        }
        return {
          canvas: h,
          width: o,
          height: l,
          imageData: c
        };
      }
      #Fl(t, e) {
        const {
          width: i,
          height: s
        } = this.#wl;
        let n = i,
          r = s,
          a = this.#wl;
        for (; n > 2 * t || r > 2 * e;) {
          const i = n,
            s = r;
          n > 2 * t && (n = n >= 16384 ? Math.floor(n / 2) - 1 : Math.ceil(n / 2)), r > 2 * e && (r = r >= 16384 ? Math.floor(r / 2) - 1 : Math.ceil(r / 2));
          const o = new OffscreenCanvas(n, r);
          o.getContext("2d").drawImage(a, 0, 0, i, s, 0, 0, n, r), a = o.transferToImageBitmap();
        }
        return a;
      }
      #Bl() {
        const [t, e] = this.parentDimensions,
          {
            width: i,
            height: s
          } = this,
          n = new Ut(),
          r = Math.ceil(i * t * n.sx),
          a = Math.ceil(s * e * n.sy),
          o = this.#Cl;
        if (!o || o.width === r && o.height === a) return;
        o.width = r, o.height = a;
        const l = this.#kl ? this.#wl : this.#Fl(r, a),
          h = o.getContext("2d");
        h.filter = this._uiManager.hcmFilter, h.drawImage(l, 0, 0, l.width, l.height, 0, 0, r, a);
      }
      #Ol(t) {
        if (t) {
          if (this.#kl) {
            const t = this._uiManager.imageManager.getSvgUrl(this.#xl);
            if (t) return t;
          }
          const t = document.createElement("canvas");
          ({
            width: t.width,
            height: t.height
          } = this.#wl);
          return t.getContext("2d").drawImage(this.#wl, 0, 0), t.toDataURL();
        }
        if (this.#kl) {
          const [t, e] = this.pageDimensions,
            i = Math.round(this.width * t * xt.PDF_TO_CSS_UNITS),
            s = Math.round(this.height * e * xt.PDF_TO_CSS_UNITS),
            n = new OffscreenCanvas(i, s);
          return n.getContext("2d").drawImage(this.#wl, 0, 0, this.#wl.width, this.#wl.height, 0, 0, i, s), n.transferToImageBitmap();
        }
        return structuredClone(this.#wl);
      }
      static async deserialize(t, e, i) {
        let s = null,
          n = !1;
        if (t instanceof vn) {
          const {
            data: {
              rect: r,
              rotation: a,
              id: o,
              structParent: l,
              popupRef: h,
              richText: c,
              contentsObj: d,
              creationDate: u,
              modificationDate: p
            },
            container: g,
            parent: {
              page: {
                pageNumber: m
              }
            },
            canvas: f
          } = t;
          let b, v;
          f ? (delete t.canvas, {
            id: b,
            bitmap: v
          } = i.imageManager.getFromCanvas(g.id, f), f.remove()) : (n = !0, t._hasNoCanvas = !0);
          const y = (await e._structTree.getAriaAttributes(`${mt}${o}`))?.get("aria-label") || "";
          s = t = {
            annotationType: w.STAMP,
            bitmapId: b,
            bitmap: v,
            pageIndex: m - 1,
            rect: r.slice(0),
            rotation: a,
            annotationElementId: o,
            id: o,
            deleted: !1,
            accessibilityData: {
              decorative: !1,
              altText: y
            },
            isSvg: !1,
            structParent: l,
            popupRef: h,
            richText: c,
            comment: d?.str || null,
            creationDate: u,
            modificationDate: p
          };
        }
        const r = await super.deserialize(t, e, i),
          {
            rect: a,
            bitmap: o,
            bitmapUrl: l,
            bitmapId: h,
            isSvg: c,
            accessibilityData: d
          } = t;
        n ? (i.addMissingCanvas(t.id, r), r.#Tl = !0) : h && i.imageManager.isValidId(h) ? (r.#xl = h, o && (r.#wl = o)) : r.#_l = l, r.#kl = c;
        const [u, p] = r.pageDimensions;
        return r.width = (a[2] - a[0]) / u, r.height = (a[3] - a[1]) / p, d && (r.altTextData = d), r._initialData = s, t.comment && r.setCommentData(t), r.#Dl = !!s, r;
      }
      serialize(t = !1, e = null) {
        if (this.isEmpty()) return null;
        if (this.deleted) return this.serializeDeleted();
        const i = Object.assign(super.serialize(t), {
          bitmapId: this.#xl,
          isSvg: this.#kl
        });
        if (this.addComment(i), t) return i.bitmapUrl = this.#Ol(!0), i.accessibilityData = this.serializeAltText(!0), i.isCopy = !0, i;
        const {
          decorative: s,
          altText: n
        } = this.serializeAltText(!1);
        if (!s && n && (i.accessibilityData = {
          type: "Figure",
          alt: n
        }), this.annotationElementId) {
          const t = this.#xa(i);
          return t.isSame ? null : (t.isSameAltText ? delete i.accessibilityData : i.accessibilityData.structParent = this._initialData.structParent ?? -1, i.id = this.annotationElementId, delete i.bitmapId, i);
        }
        if (null === e) return i;
        e.stamps ||= new Map();
        const r = this.#kl ? (i.rect[2] - i.rect[0]) * (i.rect[3] - i.rect[1]) : null;
        if (e.stamps.has(this.#xl)) {
          if (this.#kl) {
            const t = e.stamps.get(this.#xl);
            r > t.area && (t.area = r, t.serialized.bitmap.close(), t.serialized.bitmap = this.#Ol(!1));
          }
        } else e.stamps.set(this.#xl, {
          area: r,
          serialized: i
        }), i.bitmap = this.#Ol(!1);
        return i;
      }
      #xa(t) {
        const {
            pageIndex: e,
            accessibilityData: {
              altText: i
            }
          } = this._initialData,
          s = t.pageIndex === e,
          n = (t.accessibilityData?.alt || "") === i;
        return {
          isSame: !this.hasEditedComment && !this._hasBeenMoved && !this._hasBeenResized && s && n,
          isSameAltText: n
        };
      }
      renderAnnotationElement(t) {
        return this.deleted ? (t.hide(), null) : (t.updateEdited({
          rect: this.getPDFRect(),
          popup: this.comment
        }), null);
      }
    }
    class $n {
      #na;
      #Nl = !1;
      #Ul = null;
      #zl = null;
      #Hl = null;
      #jl = new Map();
      #$l = !1;
      #Vl = !1;
      #Gl = !1;
      #Wl = null;
      #ql = null;
      #Xl = null;
      #Yl = null;
      #Kl = null;
      #Ql = -1;
      #b;
      static _initialized = !1;
      static #G = new Map([An, Fn, jn, Dn, Hn].map(t => [t._editorType, t]));
      constructor({
        uiManager: t,
        pageIndex: e,
        div: i,
        structTreeLayer: s,
        accessibilityManager: n,
        annotationLayer: r,
        drawLayer: a,
        textLayer: o,
        viewport: l,
        l10n: h
      }) {
        const c = [...$n.#G.values()];
        if (!$n._initialized) {
          $n._initialized = !0;
          for (const e of c) e.initialize(h, t);
        }
        t.registerEditorTypes(c), this.#b = t, this.pageIndex = e, this.div = i, this.#na = n, this.#Ul = r, this.viewport = l, this.#Xl = o, this.drawLayer = a, this._structTree = s, this.#b.addLayer(this);
      }
      get isEmpty() {
        return 0 === this.#jl.size;
      }
      get isInvisible() {
        return this.isEmpty && this.#b.getMode() === w.NONE;
      }
      updateToolbar(t) {
        this.#b.updateToolbar(t);
      }
      updateMode(t = this.#b.getMode()) {
        switch (this.#Jl(), t) {
          case w.NONE:
            return this.div.classList.toggle("nonEditing", !0), this.disableTextSelection(), this.togglePointerEvents(!1), this.toggleAnnotationLayerPointerEvents(!0), void this.disableClick();
          case w.INK:
            this.disableTextSelection(), this.togglePointerEvents(!0), this.enableClick();
            break;
          case w.HIGHLIGHT:
            this.enableTextSelection(), this.togglePointerEvents(!1), this.disableClick();
            break;
          default:
            this.disableTextSelection(), this.togglePointerEvents(!0), this.enableClick();
        }
        this.toggleAnnotationLayerPointerEvents(!1);
        const {
          classList: e
        } = this.div;
        if (e.toggle("nonEditing", !1), t === w.POPUP) e.toggle("commentEditing", !0);else {
          e.toggle("commentEditing", !1);
          for (const i of $n.#G.values()) e.toggle(`${i._type}Editing`, t === i._editorType);
        }
        this.div.hidden = !1;
      }
      hasTextLayer(t) {
        return t === this.#Xl?.div;
      }
      setEditingState(t) {
        this.#b.setEditingState(t);
      }
      addCommands(t) {
        this.#b.addCommands(t);
      }
      cleanUndoStack(t) {
        this.#b.cleanUndoStack(t);
      }
      toggleDrawing(t = !1) {
        this.div.classList.toggle("drawing", !t);
      }
      togglePointerEvents(t = !1) {
        this.div.classList.toggle("disabled", !t);
      }
      toggleAnnotationLayerPointerEvents(t = !1) {
        this.#Ul?.div.classList.toggle("disabled", !t);
      }
      get #Zl() {
        return 0 !== this.#jl.size ? this.#jl.values() : this.#b.getEditors(this.pageIndex);
      }
      async enable() {
        this.#Gl = !0, this.div.tabIndex = 0, this.togglePointerEvents(!0), this.div.classList.toggle("nonEditing", !1), this.#Kl?.abort(), this.#Kl = null;
        const t = new Set();
        for (const e of this.#Zl) e.enableEditing(), e.show(!0), e.annotationElementId && (this.#b.removeChangedExistingAnnotation(e), t.add(e.annotationElementId));
        const e = this.#Ul;
        if (e) for (const i of e.getEditableAnnotations()) {
          if (i.hide(), this.#b.isDeletedAnnotationElement(i.data.id)) continue;
          if (t.has(i.data.id)) continue;
          const e = await this.deserialize(i);
          e && (this.addOrRebuild(e), e.enableEditing());
        }
        this.#Gl = !1, this.#b._eventBus.dispatch("editorsrendered", {
          source: this,
          pageNumber: this.pageIndex + 1
        });
      }
      disable() {
        if (this.#Vl = !0, this.div.tabIndex = -1, this.togglePointerEvents(!1), this.div.classList.toggle("nonEditing", !0), this.#Xl && !this.#Kl) {
          this.#Kl = new AbortController();
          const t = this.#b.combinedSignal(this.#Kl);
          this.#Xl.div.addEventListener("pointerdown", t => {
            const {
              clientX: e,
              clientY: i,
              timeStamp: s
            } = t;
            if (s - this.#Ql > 500) return void (this.#Ql = s);
            this.#Ql = -1;
            const {
              classList: n
            } = this.div;
            n.toggle("getElements", !0);
            const r = document.elementsFromPoint(e, i);
            if (n.toggle("getElements", !1), !this.div.contains(r[0])) return;
            let a;
            const o = new RegExp(`^${y}[0-9]+$`);
            for (const t of r) if (o.test(t.id)) {
              a = t.id;
              break;
            }
            if (!a) return;
            const l = this.#jl.get(a);
            null === l?.annotationElementId && (t.stopPropagation(), t.preventDefault(), l.dblclick(t));
          }, {
            signal: t,
            capture: !0
          });
        }
        const t = this.#Ul;
        if (t) {
          const e = new Map(),
            i = new Map();
          for (const s of this.#Zl) s.disableEditing(), s.annotationElementId ? null === s.serialize() ? (i.set(s.annotationElementId, s), this.getEditableAnnotation(s.annotationElementId)?.show(), s.remove()) : e.set(s.annotationElementId, s) : s.updateFakeAnnotationElement(t);
          const s = t.getEditableAnnotations();
          for (const t of s) {
            const {
              id: s
            } = t.data;
            if (this.#b.isDeletedAnnotationElement(s)) {
              t.updateEdited({
                deleted: !0
              });
              continue;
            }
            let n = i.get(s);
            n ? (n.resetAnnotationElement(t), n.show(!1), t.show()) : (n = e.get(s), n && (this.#b.addChangedExistingAnnotation(n), n.renderAnnotationElement(t) && n.show(!1)), t.show());
          }
        }
        this.#Jl(), this.isEmpty && (this.div.hidden = !0);
        const {
          classList: e
        } = this.div;
        for (const t of $n.#G.values()) e.remove(`${t._type}Editing`);
        this.disableTextSelection(), this.toggleAnnotationLayerPointerEvents(!0), this.#Vl = !1;
      }
      getEditableAnnotation(t) {
        return this.#Ul?.getEditableAnnotation(t) || null;
      }
      setActiveEditor(t) {
        this.#b.getActive() !== t && this.#b.setActiveEditor(t);
      }
      enableTextSelection() {
        if (this.div.tabIndex = -1, this.#Xl?.div && !this.#Yl) {
          this.#Yl = new AbortController();
          const t = this.#b.combinedSignal(this.#Yl);
          this.#Xl.div.addEventListener("pointerdown", this.#th.bind(this), {
            signal: t
          }), this.#Xl.div.classList.add("highlighting");
        }
      }
      disableTextSelection() {
        this.div.tabIndex = 0, this.#Xl?.div && this.#Yl && (this.#Yl.abort(), this.#Yl = null, this.#Xl.div.classList.remove("highlighting"));
      }
      #th(t) {
        this.#b.unselectAll();
        const {
          target: e
        } = t;
        if (e === this.#Xl.div || ("img" === e.getAttribute("role") || e.classList.contains("endOfContent")) && this.#Xl.div.contains(e)) {
          const {
            isMac: e
          } = lt.platform;
          if (0 !== t.button || t.ctrlKey && e) return;
          this.#b.showAllEditors("highlight", !0, !0), this.#Xl.div.classList.add("free"), this.toggleDrawing(), Dn.startHighlighting(this, "ltr" === this.#b.direction, {
            target: this.#Xl.div,
            x: t.x,
            y: t.y
          }), this.#Xl.div.addEventListener("pointerup", () => {
            this.#Xl.div.classList.remove("free"), this.toggleDrawing(!0);
          }, {
            once: !0,
            signal: this.#b._signal
          }), t.preventDefault();
        }
      }
      enableClick() {
        if (this.#zl) return;
        this.#zl = new AbortController();
        const t = this.#b.combinedSignal(this.#zl);
        this.div.addEventListener("pointerdown", this.pointerdown.bind(this), {
          signal: t
        });
        const e = this.pointerup.bind(this);
        this.div.addEventListener("pointerup", e, {
          signal: t
        }), this.div.addEventListener("pointercancel", e, {
          signal: t
        });
      }
      disableClick() {
        this.#zl?.abort(), this.#zl = null;
      }
      attach(t) {
        this.#jl.set(t.id, t);
        const {
          annotationElementId: e
        } = t;
        e && this.#b.isDeletedAnnotationElement(e) && this.#b.removeDeletedAnnotationElement(t);
      }
      detach(t) {
        this.#jl.delete(t.id), this.#na?.removePointerInTextLayer(t.contentDiv), !this.#Vl && t.annotationElementId && this.#b.addDeletedAnnotationElement(t);
      }
      remove(t) {
        this.detach(t), this.#b.removeEditor(t), t.div.remove(), t.isAttachedToDOM = !1;
      }
      changeParent(t) {
        t.parent !== this && (t.parent && t.annotationElementId && (this.#b.addDeletedAnnotationElement(t.annotationElementId), he.deleteAnnotationElement(t), t.annotationElementId = null), this.attach(t), t.parent?.detach(t), t.setParent(this), t.div && t.isAttachedToDOM && (t.div.remove(), this.div.append(t.div)));
      }
      add(t) {
        if (t.parent !== this || !t.isAttachedToDOM) {
          if (this.changeParent(t), this.#b.addEditor(t), this.attach(t), !t.isAttachedToDOM) {
            const e = t.render();
            this.div.append(e), t.isAttachedToDOM = !0;
          }
          t.fixAndSetPosition(), t.onceAdded(!this.#Gl), this.#b.addToAnnotationStorage(t), t._reportTelemetry(t.telemetryInitialData);
        }
      }
      moveEditorInDOM(t) {
        if (!t.isAttachedToDOM) return;
        const {
          activeElement: e
        } = document;
        t.div.contains(e) && !this.#Hl && (t._focusEventsAllowed = !1, this.#Hl = setTimeout(() => {
          this.#Hl = null, t.div.contains(document.activeElement) ? t._focusEventsAllowed = !0 : (t.div.addEventListener("focusin", () => {
            t._focusEventsAllowed = !0;
          }, {
            once: !0,
            signal: this.#b._signal
          }), e.focus());
        }, 0)), t._structTreeParentId = this.#na?.moveElementInDOM(this.div, t.div, t.contentDiv, !0);
      }
      addOrRebuild(t) {
        t.needsToBeRebuilt() ? (t.parent ||= this, t.rebuild(), t.show()) : this.add(t);
      }
      addUndoableEditor(t) {
        this.addCommands({
          cmd: () => t._uiManager.rebuild(t),
          undo: () => {
            t.remove();
          },
          mustExec: !1
        });
      }
      getEditorByUID(t) {
        for (const e of this.#jl.values()) if (e.uid === t) return e;
        return null;
      }
      getNextId() {
        return this.#b.getId();
      }
      get #eh() {
        return $n.#G.get(this.#b.getMode());
      }
      combinedSignal(t) {
        return this.#b.combinedSignal(t);
      }
      #ih(t) {
        const e = this.#eh;
        return e ? new e.prototype.constructor(t) : null;
      }
      canCreateNewEmptyEditor() {
        return this.#eh?.canCreateNewEmptyEditor();
      }
      async pasteEditor(t, e) {
        this.updateToolbar(t), await this.#b.updateMode(t.mode);
        const {
            offsetX: i,
            offsetY: s
          } = this.#sh(),
          n = this.getNextId(),
          r = this.#ih({
            parent: this,
            id: n,
            x: i,
            y: s,
            uiManager: this.#b,
            isCentered: !0,
            ...e
          });
        r && this.add(r);
      }
      async deserialize(t) {
        return (await $n.#G.get(t.annotationType ?? t.annotationEditorType)?.deserialize(t, this, this.#b)) || null;
      }
      createAndAddNewEditor(t, e, i = {}) {
        const s = this.getNextId(),
          n = this.#ih({
            parent: this,
            id: s,
            x: t.offsetX,
            y: t.offsetY,
            uiManager: this.#b,
            isCentered: e,
            ...i
          });
        return n && this.add(n), n;
      }
      get boundingClientRect() {
        return this.div.getBoundingClientRect();
      }
      #sh() {
        const {
            x: t,
            y: e,
            width: i,
            height: s
          } = this.boundingClientRect,
          n = Math.max(0, t),
          r = Math.max(0, e),
          a = (n + Math.min(window.innerWidth, t + i)) / 2 - t,
          o = (r + Math.min(window.innerHeight, e + s)) / 2 - e,
          [l, h] = this.viewport.rotation % 180 == 0 ? [a, o] : [o, a];
        return {
          offsetX: l,
          offsetY: h
        };
      }
      addNewEditor(t = {}) {
        this.createAndAddNewEditor(this.#sh(), !0, t);
      }
      setSelected(t) {
        this.#b.setSelected(t);
      }
      toggleSelected(t) {
        this.#b.toggleSelected(t);
      }
      unselect(t) {
        this.#b.unselect(t);
      }
      pointerup(t) {
        const {
          isMac: e
        } = lt.platform;
        if (0 !== t.button || t.ctrlKey && e) return;
        if (t.target !== this.div) return;
        if (!this.#$l) return;
        if (this.#$l = !1, this.#eh?.isDrawer && this.#eh.supportMultipleDrawings) return;
        if (!this.#Nl) return void (this.#Nl = !0);
        const i = this.#b.getMode();
        i !== w.STAMP && i !== w.SIGNATURE ? this.createAndAddNewEditor(t, !1) : this.#b.unselectAll();
      }
      pointerdown(t) {
        if (this.#b.getMode() === w.HIGHLIGHT && this.enableTextSelection(), this.#$l) return void (this.#$l = !1);
        const {
          isMac: e
        } = lt.platform;
        if (0 !== t.button || t.ctrlKey && e) return;
        if (t.target !== this.div) return;
        if (this.#$l = !0, this.#eh?.isDrawer) return void this.startDrawingSession(t);
        const i = this.#b.getActive();
        this.#Nl = !i || i.isEmpty();
      }
      startDrawingSession(t) {
        if (this.div.focus({
          preventScroll: !0
        }), this.#Wl) return void this.#eh.startDrawing(this, this.#b, !1, t);
        this.#b.setCurrentDrawingSession(this), this.#Wl = new AbortController();
        const e = this.#b.combinedSignal(this.#Wl);
        this.div.addEventListener("blur", ({
          relatedTarget: t
        }) => {
          t && !this.div.contains(t) && (this.#ql = null, this.commitOrRemove());
        }, {
          signal: e
        }), this.#eh.startDrawing(this, this.#b, !1, t);
      }
      pause(t) {
        if (t) {
          const {
            activeElement: t
          } = document;
          this.div.contains(t) && (this.#ql = t);
        } else this.#ql && setTimeout(() => {
          this.#ql?.focus(), this.#ql = null;
        }, 0);
      }
      endDrawingSession(t = !1) {
        return this.#Wl ? (this.#b.setCurrentDrawingSession(null), this.#Wl.abort(), this.#Wl = null, this.#ql = null, this.#eh.endDrawing(t)) : null;
      }
      findNewParent(t, e, i) {
        const s = this.#b.findParent(e, i);
        return null !== s && s !== this && (s.changeParent(t), !0);
      }
      commitOrRemove() {
        return !!this.#Wl && (this.endDrawingSession(), !0);
      }
      onScaleChanging() {
        this.#Wl && this.#eh.onScaleChangingWhenDrawing(this);
      }
      destroy() {
        this.commitOrRemove(), this.#b.getActive()?.parent === this && (this.#b.commitOrRemove(), this.#b.setActiveEditor(null)), this.#Hl && (clearTimeout(this.#Hl), this.#Hl = null);
        for (const t of this.#jl.values()) this.#na?.removePointerInTextLayer(t.contentDiv), t.setParent(null), t.isAttachedToDOM = !1, t.div.remove();
        this.div = null, this.#jl.clear(), this.#b.removeLayer(this);
      }
      #Jl() {
        for (const t of this.#jl.values()) t.isEmpty() && t.remove();
      }
      render({
        viewport: t
      }) {
        this.viewport = t, Nt(this.div, t);
        for (const t of this.#b.getEditors(this.pageIndex)) this.add(t), t.rebuild();
        this.updateMode();
      }
      update({
        viewport: t
      }) {
        this.#b.commitOrRemove(), this.#Jl();
        const e = this.viewport.rotation,
          i = t.rotation;
        if (this.viewport = t, Nt(this.div, {
          rotation: i
        }), e !== i) for (const t of this.#jl.values()) t.rotate(i);
      }
      get pageDimensions() {
        const {
          pageWidth: t,
          pageHeight: e
        } = this.viewport.rawDims;
        return [t, e];
      }
      get scale() {
        return this.#b.viewParameters.realScale;
      }
    }