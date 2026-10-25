YBs = class wZe {
        #e = null;
        #t = null;
        #i;
        #n = null;
        #r = !1;
        #s = !1;
        #o = null;
        #a;
        #c = null;
        #l = null;
        static #h = null;
        static get _keyboardManager() {
          return nE(this, "_keyboardManager", new I9n([[["Escape", "mac+Escape"], wZe.prototype._hideDropdownFromKeyboard], [[" ", "mac+ "], wZe.prototype._colorSelectFromKeyboard], [["ArrowDown", "ArrowRight", "mac+ArrowDown", "mac+ArrowRight"], wZe.prototype._moveToNext], [["ArrowUp", "ArrowLeft", "mac+ArrowUp", "mac+ArrowLeft"], wZe.prototype._moveToPrevious], [["Home", "mac+Home"], wZe.prototype._moveToBeginning], [["End", "mac+End"], wZe.prototype._moveToEnd]]));
        }
        constructor({
          editor: e = null,
          uiManager: n = null
        }) {
          e ? (this.#s = !1, this.#o = e) : this.#s = !0, this.#l = e?._uiManager || n, this.#a = this.#l._eventBus, this.#i = e?.color?.toUpperCase() || this.#l?.highlightColors.values().next().value || "#FFFF98", wZe.#h ||= Object.freeze({
            blue: "pdfjs-editor-colorpicker-blue",
            green: "pdfjs-editor-colorpicker-green",
            pink: "pdfjs-editor-colorpicker-pink",
            red: "pdfjs-editor-colorpicker-red",
            yellow: "pdfjs-editor-colorpicker-yellow"
          });
        }
        renderButton() {
          const e = this.#e = document.createElement("button");
          e.className = "colorPicker", e.tabIndex = "0", e.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-button"), e.ariaHasPopup = "true", this.#o && (e.ariaControls = `${this.#o.id}_colorpicker_dropdown`);
          const n = this.#l._signal;
          e.addEventListener("click", this.#m.bind(this), {
            signal: n
          }), e.addEventListener("keydown", this.#g.bind(this), {
            signal: n
          });
          const i = this.#t = document.createElement("span");
          return i.className = "swatch", i.ariaHidden = "true", i.style.backgroundColor = this.#i, e.append(i), e;
        }
        renderMainDropdown() {
          const e = this.#n = this.#d();
          return e.ariaOrientation = "horizontal", e.ariaLabelledBy = "highlightColorPickerLabel", e;
        }
        #d() {
          const e = document.createElement("div"),
            n = this.#l._signal;
          e.addEventListener("contextmenu", AEe, {
            signal: n
          }), e.className = "dropdown", e.role = "listbox", e.ariaMultiSelectable = "false", e.ariaOrientation = "vertical", e.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-dropdown"), this.#o && (e.id = `${this.#o.id}_colorpicker_dropdown`);
          for (const [i, r] of this.#l.highlightColors) {
            const s = document.createElement("button");
            s.tabIndex = "0", s.role = "option", s.setAttribute("data-color", r), s.title = i, s.setAttribute("data-l10n-id", wZe.#h[i]);
            const o = document.createElement("span");
            s.append(o), o.className = "swatch", o.style.backgroundColor = r, s.ariaSelected = r === this.#i, s.addEventListener("click", this.#p.bind(this, r), {
              signal: n
            }), e.append(s);
          }
          return e.addEventListener("keydown", this.#g.bind(this), {
            signal: n
          }), e;
        }
        #p(e, n) {
          n.stopPropagation(), this.#a.dispatch("switchannotationeditorparams", {
            source: this,
            type: Jx.HIGHLIGHT_COLOR,
            value: e
          }), this.updateColor(e);
        }
        _colorSelectFromKeyboard(e) {
          if (e.target === this.#e) {
            this.#m(e);
            return;
          }
          const n = e.target.getAttribute("data-color");
          n && this.#p(n, e);
        }
        _moveToNext(e) {
          this.#f ? e.target !== this.#e ? e.target.nextSibling?.focus() : this.#n.firstChild?.focus() : this.#m(e);
        }
        _moveToPrevious(e) {
          e.target !== this.#n?.firstChild && e.target !== this.#e ? (this.#f || this.#m(e), e.target.previousSibling?.focus()) : this.#f && this._hideDropdownFromKeyboard();
        }
        _moveToBeginning(e) {
          this.#f ? this.#n.firstChild?.focus() : this.#m(e);
        }
        _moveToEnd(e) {
          this.#f ? this.#n.lastChild?.focus() : this.#m(e);
        }
        #g(e) {
          wZe._keyboardManager.exec(this, e);
        }
        #m(e) {
          if (this.#f) {
            this.hideDropdown();
            return;
          }
          if (this.#r = e.detail === 0, this.#c || (this.#c = new AbortController(), window.addEventListener("pointerdown", this.#u.bind(this), {
            signal: this.#l.combinedSignal(this.#c)
          })), this.#e.ariaExpanded = "true", this.#n) {
            this.#n.classList.remove("hidden");
            return;
          }
          const n = this.#n = this.#d();
          this.#e.append(n);
        }
        #u(e) {
          this.#n?.contains(e.target) || this.hideDropdown();
        }
        hideDropdown() {
          this.#n?.classList.add("hidden"), this.#e.ariaExpanded = "false", this.#c?.abort(), this.#c = null;
        }
        get #f() {
          return this.#n && !this.#n.classList.contains("hidden");
        }
        _hideDropdownFromKeyboard() {
          this.#s || (this.#f ? (this.hideDropdown(), this.#e.focus({
            preventScroll: !0,
            focusVisible: this.#r
          })) : this.#o?.unselect());
        }
        updateColor(e) {
          if (this.#t && (this.#t.style.backgroundColor = e), !this.#n) return;
          const n = this.#l.highlightColors.values();
          for (const i of this.#n.children) i.ariaSelected = n.next().value === e.toUpperCase();
        }
        destroy() {
          this.#e?.remove(), this.#e = null, this.#t = null, this.#n?.remove(), this.#n = null;
        }
      }, iwc = class Vvu {
        #e = null;
        #t = null;
        #i = null;
        static #n = null;
        constructor(e) {
          this.#t = e, this.#i = e._uiManager, Vvu.#n ||= Object.freeze({
            freetext: "pdfjs-editor-color-picker-free-text-input",
            ink: "pdfjs-editor-color-picker-ink-input"
          });
        }
        renderButton() {
          if (this.#e) return this.#e;
          const {
              editorType: e,
              colorType: n,
              colorValue: i
            } = this.#t,
            r = this.#e = document.createElement("input");
          return r.type = "color", r.value = i || "#000000", r.className = "basicColorPicker", r.tabIndex = 0, r.setAttribute("data-l10n-id", Vvu.#n[e]), r.addEventListener("input", () => {
            this.#i.updateParams(n, r.value);
          }, {
            signal: this.#i._signal
          }), r;
        }
        update(e) {
          this.#e && (this.#e.value = e);
        }
        destroy() {
          this.#e?.remove(), this.#e = null;
        }
        hideDropdown() {}
      }, rwc = class {
        static CMYK_G([t, e, n, i]) {
          return ["G", 1 - Math.min(1, .3 * t + .59 * n + .11 * e + i)];
        }
        static G_CMYK([t]) {
          return ["CMYK", 0, 0, 0, 1 - t];
        }
        static G_RGB([t]) {
          return ["RGB", t, t, t];
        }
        static G_rgb([t]) {
          return [t = Iji(t), t, t];
        }
        static G_HTML([t]) {
          const e = wS_(t);
          return `#${e}${e}${e}`;
        }
        static RGB_G([t, e, n]) {
          return ["G", .3 * t + .59 * e + .11 * n];
        }
        static RGB_rgb(t) {
          return t.map(Iji);
        }
        static RGB_HTML(t) {
          return `#${t.map(wS_).join("")}`;
        }
        static T_HTML() {
          return "#00000000";
        }
        static T_rgb() {
          return [null];
        }
        static CMYK_RGB([t, e, n, i]) {
          return ["RGB", 1 - Math.min(1, t + i), 1 - Math.min(1, n + i), 1 - Math.min(1, e + i)];
        }
        static CMYK_rgb([t, e, n, i]) {
          return [Iji(1 - Math.min(1, t + i)), Iji(1 - Math.min(1, n + i)), Iji(1 - Math.min(1, e + i))];
        }
        static CMYK_HTML(t) {
          const e = this.CMYK_RGB(t).slice(1);
          return this.RGB_HTML(e);
        }
        static RGB_CMYK([t, e, n]) {
          const i = 1 - t,
            r = 1 - e,
            s = 1 - n;
          return ["CMYK", i, r, s, Math.min(i, r, s)];
        }
      }, Gk_ = class {
        create(t, e, n = !1) {
          if (t <= 0 || e <= 0) throw new Error("Invalid SVG dimensions");
          const i = this._createSVG("svg:svg");
          return i.setAttribute("version", "1.1"), n || (i.setAttribute("width", `${t}px`), i.setAttribute("height", `${e}px`)), i.setAttribute("preserveAspectRatio", "none"), i.setAttribute("viewBox", `0 0 ${t} ${e}`), i;
        }
        createElement(t) {
          if (typeof t != "string") throw new Error("Invalid SVG element type");
          return this._createSVG(t);
        }
        _createSVG(t) {
          E5("Abstract method `_createSVG` called.");
        }
      }, M9n = class extends Gk_ {
        _createSVG(t) {
          return document.createElementNS(gXe, t);
        }
      }, TMt = new WeakSet(), qk_ = 60 * new Date().getTimezoneOffset() * 1e3, swc = class {
        static create(t) {
          switch (t.data.annotationType) {
            case iH.LINK:
              return new XBs(t);
            case iH.TEXT:
              return new Vk_(t);
            case iH.WIDGET:
              switch (t.data.fieldType) {
                case "Tx":
                  return new Kk_(t);
                case "Btn":
                  return t.data.radioButton ? new owc(t) : t.data.checkBox ? new Xk_(t) : new Qk_(t);
                case "Ch":
                  return new Zk_(t);
                case "Sig":
                  return new Yk_(t);
              }
              return new EMt(t);
            case iH.POPUP:
              return new QBs(t);
            case iH.FREETEXT:
              return new awc(t);
            case iH.LINE:
              return new e0_(t);
            case iH.SQUARE:
              return new t0_(t);
            case iH.CIRCLE:
              return new n0_(t);
            case iH.POLYLINE:
              return new lwc(t);
            case iH.CARET:
              return new r0_(t);
            case iH.INK:
              return new ZBs(t);
            case iH.POLYGON:
              return new i0_(t);
            case iH.HIGHLIGHT:
              return new cwc(t);
            case iH.UNDERLINE:
              return new s0_(t);
            case iH.SQUIGGLY:
              return new o0_(t);
            case iH.STRIKEOUT:
              return new a0_(t);
            case iH.STAMP:
              return new uwc(t);
            case iH.FILEATTACHMENT:
              return new l0_(t);
            default:
              return new rH(t);
          }
        }
      }, rH = class lpy {
        #e = null;
        #t = !1;
        #i = null;
        constructor(e, {
          isRenderable: n = !1,
          ignoreBorder: i = !1,
          createQuadrilaterals: r = !1
        } = {}) {
          this.isRenderable = n, this.data = e.data, this.layer = e.layer, this.linkService = e.linkService, this.downloadManager = e.downloadManager, this.imageResourcesPath = e.imageResourcesPath, this.renderForms = e.renderForms, this.svgFactory = e.svgFactory, this.annotationStorage = e.annotationStorage, this.enableComment = e.enableComment, this.enableScripting = e.enableScripting, this.hasJSActions = e.hasJSActions, this._fieldObjects = e.fieldObjects, this.parent = e.parent, n && (this.container = this._createContainer(i)), r && this._createQuadrilaterals();
        }
        static _hasPopupData({
          contentsObj: e,
          richText: n
        }) {
          return !(!e?.str && !n?.str);
        }
        get _isEditable() {
          return this.data.isEditable;
        }
        get hasPopupData() {
          return lpy._hasPopupData(this.data) || this.enableComment && !!this.commentText;
        }
        get commentData() {
          const {
              data: e
            } = this,
            n = this.annotationStorage?.getEditor(e.id);
          return n ? n.getData() : e;
        }
        get hasCommentButton() {
          return this.enableComment && this.hasPopupElement;
        }
        get commentButtonPosition() {
          const e = this.annotationStorage?.getEditor(this.data.id);
          if (e) return e.commentButtonPositionInPage;
          const {
            quadPoints: n,
            inkLists: i,
            rect: r
          } = this.data;
          let s = -1 / 0,
            o = -1 / 0;
          if (n?.length >= 8) {
            for (let a = 0; a < n.length; a += 8) n[a + 1] > o ? (o = n[a + 1], s = n[a + 2]) : n[a + 1] === o && (s = Math.max(s, n[a + 2]));
            return [s, o];
          }
          if (i?.length >= 1) {
            for (const a of i) for (let l = 0, c = a.length; l < c; l += 2) a[l + 1] > o ? (o = a[l + 1], s = a[l]) : a[l + 1] === o && (s = Math.max(s, a[l]));
            if (s !== 1 / 0) return [s, o];
          }
          return r ? [r[2], r[3]] : null;
        }
        _normalizePoint(e) {
          const {
            page: {
              view: n
            },
            viewport: {
              rawDims: {
                pageWidth: i,
                pageHeight: r,
                pageX: s,
                pageY: o
              }
            }
          } = this.parent;
          return e[1] = n[3] - e[1] + n[1], e[0] = 100 * (e[0] - s) / i, e[1] = 100 * (e[1] - o) / r, e;
        }
        get commentText() {
          const {
            data: e
          } = this;
          return this.annotationStorage.getRawValue(`${k9n}${e.id}`)?.popup?.contents || e.contentsObj?.str || "";
        }
        set commentText(e) {
          const {
              data: n
            } = this,
            i = {
              deleted: !e,
              contents: e || ""
            };
          this.annotationStorage.updateEditor(n.id, {
            popup: i
          }) || this.annotationStorage.setValue(`${k9n}${n.id}`, {
            id: n.id,
            annotationType: n.annotationType,
            pageIndex: this.parent.page._pageIndex,
            popup: i,
            popupRef: n.popupRef,
            modificationDate: new Date()
          }), e || this.removePopup();
        }
        removePopup() {
          (this.#i?.popup || this.popup)?.remove(), this.#i = this.popup = null;
        }
        updateEdited(e) {
          if (!this.container) return;
          e.rect && (this.#e ||= {
            rect: this.data.rect.slice(0)
          });
          const {
            rect: n,
            popup: i
          } = e;
          n && this.#n(n);
          let r = this.#i?.popup || this.popup;
          !r && i?.text && (this._createPopup(i), r = this.#i.popup), r && (r.updateEdited(e), i?.deleted && (r.remove(), this.#i = null, this.popup = null));
        }
        resetEdited() {
          this.#e && (this.#n(this.#e.rect), this.#i?.popup.resetEdited(), this.#e = null);
        }
        #n(e) {
          const {
            container: {
              style: n
            },
            data: {
              rect: i,
              rotation: r
            },
            parent: {
              viewport: {
                rawDims: {
                  pageWidth: s,
                  pageHeight: o,
                  pageX: a,
                  pageY: l
                }
              }
            }
          } = this;
          i?.splice(0, 4, ...e), n.left = 100 * (e[0] - a) / s + "%", n.top = 100 * (o - e[3] + l) / o + "%", r === 0 ? (n.width = 100 * (e[2] - e[0]) / s + "%", n.height = 100 * (e[3] - e[1]) / o + "%") : this.setRotation(r);
        }
        _createContainer(e) {
          const {
              data: n,
              parent: {
                page: i,
                viewport: r
              }
            } = this,
            s = document.createElement("section");
          s.setAttribute("data-annotation-id", n.id), this instanceof EMt || this instanceof XBs || (s.tabIndex = 0);
          const {
            style: o
          } = s;
          if (o.zIndex = this.parent.zIndex, this.parent.zIndex += 2, n.alternativeText && (s.title = n.alternativeText), n.noRotate && s.classList.add("norotate"), !n.rect || this instanceof QBs) {
            const {
              rotation: g
            } = n;
            return n.hasOwnCanvas || g === 0 || this.setRotation(g, s), s;
          }
          const {
            width: a,
            height: l
          } = this;
          if (!e && n.borderStyle.width > 0) {
            o.borderWidth = `${n.borderStyle.width}px`;
            const g = n.borderStyle.horizontalCornerRadius,
              _ = n.borderStyle.verticalCornerRadius;
            if (g > 0 || _ > 0) {
              const y = `calc(${g}px * var(--total-scale-factor)) / calc(${_}px * var(--total-scale-factor))`;
              o.borderRadius = y;
            } else if (this instanceof owc) {
              const y = `calc(${a}px * var(--total-scale-factor)) / calc(${l}px * var(--total-scale-factor))`;
              o.borderRadius = y;
            }
            switch (n.borderStyle.style) {
              case b0c:
                o.borderStyle = "solid";
                break;
              case PS_:
                o.borderStyle = "dashed";
                break;
              case MS_:
                SC("Unimplemented border style: beveled");
                break;
              case DS_:
                SC("Unimplemented border style: inset");
                break;
              case NS_:
                o.borderBottomStyle = "solid";
            }
            const b = n.borderColor || null;
            b ? (this.#t = !0, o.borderColor = u_.makeHexColor(0 | b[0], 0 | b[1], 0 | b[2])) : o.borderWidth = 0;
          }
          const c = u_.normalizeRect([n.rect[0], i.view[3] - n.rect[1] + i.view[1], n.rect[2], i.view[3] - n.rect[3] + i.view[1]]),
            {
              pageWidth: u,
              pageHeight: d,
              pageX: h,
              pageY: p
            } = r.rawDims;
          o.left = 100 * (c[0] - h) / u + "%", o.top = 100 * (c[1] - p) / d + "%";
          const {
            rotation: f
          } = n;
          return n.hasOwnCanvas || f === 0 ? (o.width = 100 * a / u + "%", o.height = 100 * l / d + "%") : this.setRotation(f, s), s;
        }
        setRotation(e, n = this.container) {
          if (!this.data.rect) return;
          const {
            pageWidth: i,
            pageHeight: r
          } = this.parent.viewport.rawDims;
          let {
            width: s,
            height: o
          } = this;
          e % 180 != 0 && ([s, o] = [o, s]), n.style.width = 100 * s / i + "%", n.style.height = 100 * o / r + "%", n.setAttribute("data-main-rotation", (360 - e) % 360);
        }
        get _commonActions() {
          const e = (n, i, r) => {
            const s = r.detail[n],
              o = s[0],
              a = s.slice(1);
            r.target.style[i] = rwc[`${o}_HTML`](a), this.annotationStorage.setValue(this.data.id, {
              [i]: rwc[`${o}_rgb`](a)
            });
          };
          return nE(this, "_commonActions", {
            display: n => {
              const {
                  display: i
                } = n.detail,
                r = i % 2 == 1;
              this.container.style.visibility = r ? "hidden" : "visible", this.annotationStorage.setValue(this.data.id, {
                noView: r,
                noPrint: i === 1 || i === 2
              });
            },
            print: n => {
              this.annotationStorage.setValue(this.data.id, {
                noPrint: !n.detail.print
              });
            },
            hidden: n => {
              const {
                hidden: i
              } = n.detail;
              this.container.style.visibility = i ? "hidden" : "visible", this.annotationStorage.setValue(this.data.id, {
                noPrint: i,
                noView: i
              });
            },
            focus: n => {
              setTimeout(() => n.target.focus({
                preventScroll: !1
              }), 0);
            },
            userName: n => {
              n.target.title = n.detail.userName;
            },
            readonly: n => {
              n.target.disabled = n.detail.readonly;
            },
            required: n => {
              this._setRequired(n.target, n.detail.required);
            },
            bgColor: n => {
              e("bgColor", "backgroundColor", n);
            },
            fillColor: n => {
              e("fillColor", "backgroundColor", n);
            },
            fgColor: n => {
              e("fgColor", "color", n);
            },
            textColor: n => {
              e("textColor", "color", n);
            },
            borderColor: n => {
              e("borderColor", "borderColor", n);
            },
            strokeColor: n => {
              e("strokeColor", "borderColor", n);
            },
            rotation: n => {
              const i = n.detail.rotation;
              this.setRotation(i), this.annotationStorage.setValue(this.data.id, {
                rotation: i
              });
            }
          });
        }
        _dispatchEventFromSandbox(e, n) {
          const i = this._commonActions;
          for (const r of Object.keys(n.detail)) (e[r] || i[r])?.(n);
        }
        _setDefaultPropertiesFromJS(e) {
          if (!this.enableScripting) return;
          const n = this.annotationStorage.getRawValue(this.data.id);
          if (!n) return;
          const i = this._commonActions;
          for (const [r, s] of Object.entries(n)) {
            const o = i[r];
            o && (o({
              detail: {
                [r]: s
              },
              target: e
            }), delete n[r]);
          }
        }
        _createQuadrilaterals() {
          if (!this.container) return;
          const {
            quadPoints: e
          } = this.data;
          if (!e) return;
          const [n, i, r, s] = this.data.rect.map(g => Math.fround(g));
          if (e.length === 8) {
            const [g, _, b, y] = e.subarray(2, 6);
            if (r === g && s === _ && n === b && i === y) return;
          }
          const {
            style: o
          } = this.container;
          let a;
          if (this.#t) {
            const {
              borderColor: g,
              borderWidth: _
            } = o;
            o.borderWidth = 0, a = ["url('data:image/svg+xml;utf8,", '<svg xmlns="http://www.w3.org/2000/svg"', ' preserveAspectRatio="none" viewBox="0 0 1 1">', `<g fill="transparent" stroke="${g}" stroke-width="${_}">`], this.container.classList.add("hasBorder");
          }
          const l = r - n,
            c = s - i,
            {
              svgFactory: u
            } = this,
            d = u.createElement("svg");
          d.classList.add("quadrilateralsContainer"), d.setAttribute("width", 0), d.setAttribute("height", 0), d.role = "none";
          const h = u.createElement("defs");
          d.append(h);
          const p = u.createElement("clipPath"),
            f = `clippath_${this.data.id}`;
          p.setAttribute("id", f), p.setAttribute("clipPathUnits", "objectBoundingBox"), h.append(p);
          for (let g = 2, _ = e.length; g < _; g += 8) {
            const b = e[g],
              y = e[g + 1],
              S = e[g + 2],
              k = e[g + 3],
              w = u.createElement("rect"),
              T = (S - n) / l,
              I = (s - y) / c,
              A = (b - S) / l,
              P = (y - k) / c;
            w.setAttribute("x", T), w.setAttribute("y", I), w.setAttribute("width", A), w.setAttribute("height", P), p.append(w), a?.push(`<rect vector-effect="non-scaling-stroke" x="${T}" y="${I}" width="${A}" height="${P}"/>`);
          }
          this.#t && (a.push("</g></svg>')"), o.backgroundImage = a.join("")), this.container.append(d), this.container.style.clipPath = `url(#${f})`;
        }
        _createPopup(e = null) {
          const {
            data: n
          } = this;
          let i, r;
          e ? (i = {
            str: e.text
          }, r = e.date) : (i = n.contentsObj, r = n.modificationDate);
          const s = this.#i = new QBs({
            data: {
              color: n.color,
              titleObj: n.titleObj,
              modificationDate: r,
              contentsObj: i,
              richText: n.richText,
              parentRect: n.rect,
              borderStyle: 0,
              id: `popup_${n.id}`,
              rotation: n.rotation,
              noRotate: !0
            },
            linkService: this.linkService,
            parent: this.parent,
            elements: [this]
          });
          this.parent._commentManager || this.parent.div.append(s.render());
        }
        get hasPopupElement() {
          return !!(this.#i || this.popup || this.data.popupRef);
        }
        get extraPopupElement() {
          return this.#i;
        }
        render() {
          E5("Abstract method `AnnotationElement.render` called");
        }
        _getElementsByName(e, n = null) {
          const i = [];
          if (this._fieldObjects) {
            const r = this._fieldObjects[e];
            if (r) for (const {
              page: s,
              id: o,
              exportValues: a
            } of r) {
              if (s === -1 || o === n) continue;
              const l = typeof a == "string" ? a : null,
                c = document.querySelector(`[data-element-id="${o}"]`);
              !c || TMt.has(c) ? i.push({
                id: o,
                exportValue: l,
                domElement: c
              }) : SC(`_getElementsByName - element not allowed: ${o}`);
            }
            return i;
          }
          for (const r of document.getElementsByName(e)) {
            const {
                exportValue: s
              } = r,
              o = r.getAttribute("data-element-id");
            o !== n && TMt.has(r) && i.push({
              id: o,
              exportValue: s,
              domElement: r
            });
          }
          return i;
        }
        show() {
          this.container && (this.container.hidden = !1), this.popup?.maybeShow();
        }
        hide() {
          this.container && (this.container.hidden = !0), this.popup?.forceHide();
        }
        getElementsToTriggerPopup() {
          return this.container;
        }
        addHighlightArea() {
          const e = this.getElementsToTriggerPopup();
          if (Array.isArray(e)) for (const n of e) n.classList.add("highlightArea");else e.classList.add("highlightArea");
        }
        _editOnDoubleClick() {
          if (!this._isEditable) return;
          const {
            annotationEditorType: e,
            data: {
              id: n
            }
          } = this;
          this.container.addEventListener("dblclick", () => {
            this.linkService.eventBus?.dispatch("switchannotationeditormode", {
              source: this,
              mode: e,
              editId: n,
              mustEnterInEditMode: !0
            });
          });
        }
        get width() {
          return this.data.rect[2] - this.data.rect[0];
        }
        get height() {
          return this.data.rect[3] - this.data.rect[1];
        }
      }, zk_ = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          }), this.editor = t.editor;
        }
        render() {
          return this.container.className = "editorAnnotation", this.container;
        }
        createOrUpdatePopup() {
          const {
            editor: t
          } = this;
          t.hasComment && (this._createPopup(t.comment), this.extraPopupElement.popup.renderCommentButton());
        }
        get hasCommentButton() {
          return this.enableComment && this.editor.hasComment;
        }
        get commentButtonPosition() {
          return this.editor.commentButtonPositionInPage;
        }
        get commentText() {
          return this.editor.comment.text;
        }
        set commentText(t) {
          this.editor.comment = t, t || this.removePopup();
        }
        get commentData() {
          return this.editor.getData();
        }
        remove() {
          this.container.remove(), this.container = null, this.removePopup();
        }
      }, XBs = class extends rH {
        constructor(t, e = null) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !!e?.ignoreBorder,
            createQuadrilaterals: !0
          }), this.isTooltipOnly = t.data.isTooltipOnly;
        }
        render() {
          const {
              data: t,
              linkService: e
            } = this,
            n = document.createElement("a");
          n.setAttribute("data-element-id", t.id);
          let i = !1;
          return t.url ? (e.addLinkAttributes(n, t.url, t.newWindow), i = !0) : t.action ? (this._bindNamedAction(n, t.action, t.overlaidText), i = !0) : t.attachment ? (this.#t(n, t.attachment, t.overlaidText, t.attachmentDest), i = !0) : t.setOCGState ? (this.#i(n, t.setOCGState, t.overlaidText), i = !0) : t.dest ? (this._bindLink(n, t.dest, t.overlaidText), i = !0) : (t.actions && (t.actions.Action || t.actions["Mouse Up"] || t.actions["Mouse Down"]) && this.enableScripting && this.hasJSActions && (this._bindJSAction(n, t), i = !0), t.resetForm ? (this._bindResetFormAction(n, t.resetForm), i = !0) : this.isTooltipOnly && !i && (this._bindLink(n, ""), i = !0)), this.container.classList.add("linkAnnotation"), i && this.container.append(n), this.container;
        }
        #e() {
          this.container.setAttribute("data-internal-link", "");
        }
        _bindLink(t, e, n = "") {
          t.href = this.linkService.getDestinationHash(e), t.onclick = () => (e && this.linkService.goToDestination(e), !1), (e || e === "") && this.#e(), n && (t.title = n);
        }
        _bindNamedAction(t, e, n = "") {
          t.href = this.linkService.getAnchorUrl(""), t.onclick = () => (this.linkService.executeNamedAction(e), !1), n && (t.title = n), this.#e();
        }
        #t(t, e, n = "", i = null) {
          t.href = this.linkService.getAnchorUrl(""), e.description ? t.title = e.description : n && (t.title = n), t.onclick = () => (this.downloadManager?.openOrDownloadData(e.content, e.filename, i), !1), this.#e();
        }
        #i(t, e, n = "") {
          t.href = this.linkService.getAnchorUrl(""), t.onclick = () => (this.linkService.executeSetOCGState(e), !1), n && (t.title = n), this.#e();
        }
        _bindJSAction(t, e) {
          t.href = this.linkService.getAnchorUrl("");
          const n = new Map([["Action", "onclick"], ["Mouse Up", "onmouseup"], ["Mouse Down", "onmousedown"]]);
          for (const i of Object.keys(e.actions)) {
            const r = n.get(i);
            r && (t[r] = () => (this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: e.id,
                name: i
              }
            }), !1));
          }
          e.overlaidText && (t.title = e.overlaidText), t.onclick || (t.onclick = () => !1), this.#e();
        }
        _bindResetFormAction(t, e) {
          const n = t.onclick;
          n || (t.href = this.linkService.getAnchorUrl("")), this.#e(), this._fieldObjects ? t.onclick = () => {
            n?.();
            const {
                fields: i,
                refs: r,
                include: s
              } = e,
              o = [];
            if (i.length !== 0 || r.length !== 0) {
              const c = new Set(r);
              for (const u of i) {
                const d = this._fieldObjects[u] || [];
                for (const {
                  id: h
                } of d) c.add(h);
              }
              for (const u of Object.values(this._fieldObjects)) for (const d of u) c.has(d.id) === s && o.push(d);
            } else for (const c of Object.values(this._fieldObjects)) o.push(...c);
            const a = this.annotationStorage,
              l = [];
            for (const c of o) {
              const {
                id: u
              } = c;
              switch (l.push(u), c.type) {
                case "text":
                  {
                    const h = c.defaultValue || "";
                    a.setValue(u, {
                      value: h
                    });
                    break;
                  }
                case "checkbox":
                case "radiobutton":
                  {
                    const h = c.defaultValue === c.exportValues;
                    a.setValue(u, {
                      value: h
                    });
                    break;
                  }
                case "combobox":
                case "listbox":
                  {
                    const h = c.defaultValue || "";
                    a.setValue(u, {
                      value: h
                    });
                    break;
                  }
                default:
                  continue;
              }
              const d = document.querySelector(`[data-element-id="${u}"]`);
              d && (TMt.has(d) ? d.dispatchEvent(new Event("resetform")) : SC(`_bindResetFormAction - element not allowed: ${u}`));
            }
            return this.enableScripting && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: {
                id: "app",
                ids: l,
                name: "ResetForm"
              }
            }), !1;
          } : (SC('_bindResetFormAction - "resetForm" action not supported, ensure that the `fieldObjects` parameter is provided.'), n || (t.onclick = () => !1));
        }
      }, Vk_ = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0
          });
        }
        render() {
          this.container.classList.add("textAnnotation");
          const t = document.createElement("img");
          return t.src = this.imageResourcesPath + "annotation-" + this.data.name.toLowerCase() + ".svg", t.setAttribute("data-l10n-id", "pdfjs-text-annotation-type"), t.setAttribute("data-l10n-args", JSON.stringify({
            type: this.data.name
          })), !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container.append(t), this.container;
        }
      }