Jk_ = class {
        #e = null;
        #t = this.#G.bind(this);
        #i = this.#U.bind(this);
        #n = this.#D.bind(this);
        #r = this.#S.bind(this);
        #s = null;
        #o = null;
        #a = null;
        #c = null;
        #l = null;
        #h = null;
        #d = null;
        #p = !1;
        #g = null;
        #m = null;
        #u = null;
        #f = null;
        #v = null;
        #b = null;
        #_ = null;
        #C = null;
        #k = null;
        #y = null;
        #E = !1;
        #w = null;
        #T = null;
        constructor({
          container: t,
          color: e,
          elements: n,
          titleObj: i,
          modificationDate: r,
          contentsObj: s,
          richText: o,
          parent: a,
          rect: l,
          parentRect: c,
          open: u,
          commentManager: d = null
        }) {
          this.#o = t, this.#k = i, this.#a = s, this.#C = o, this.#h = a, this.#s = e, this.#_ = l, this.#d = c, this.#l = n, this.#e = d, this.#w = n[0], this.#c = Dji.toDateObject(r), this.trigger = n.flatMap(h => h.getElementsToTriggerPopup()), d ? this.renderCommentButton() : (this.#R(), this.#o.hidden = !0, u && this.#S());
        }
        #R() {
          if (this.#m) return;
          this.#m = new AbortController();
          const {
            signal: t
          } = this.#m;
          for (const e of this.trigger) e.addEventListener("click", this.#r, {
            signal: t
          }), e.addEventListener("pointerenter", this.#n, {
            signal: t
          }), e.addEventListener("pointerleave", this.#i, {
            signal: t
          }), e.classList.add("popupTriggerArea");
          for (const e of this.#l) e.container?.addEventListener("keydown", this.#t, {
            signal: t
          });
        }
        #x() {
          const t = this.#l.find(e => e.hasCommentButton);
          t && (this.#v = t._normalizePoint(t.commentButtonPosition));
        }
        renderCommentButton() {
          if (this.#f || (this.#v || this.#x(), !this.#v)) return;
          const {
              signal: t
            } = this.#m = new AbortController(),
            e = !!this.#w.extraPopupElement,
            n = () => {
              this.#e.toggleCommentPopup(this, !0, void 0, !e);
            },
            i = () => {
              this.#e.toggleCommentPopup(this, !1, !0, !e);
            },
            r = () => {
              this.#e.toggleCommentPopup(this, !1, !1);
            };
          if (e) {
            this.#f = this.#w.container;
            for (const s of this.trigger) s.ariaHasPopup = "dialog", s.ariaControls = "commentPopup", s.addEventListener("keydown", this.#t, {
              signal: t
            }), s.addEventListener("click", n, {
              signal: t
            }), s.addEventListener("pointerenter", i, {
              signal: t
            }), s.addEventListener("pointerleave", r, {
              signal: t
            }), s.classList.add("popupTriggerArea");
          } else {
            const s = this.#f = document.createElement("button");
            s.className = "annotationCommentButton";
            const o = this.#w.container;
            s.style.zIndex = o.style.zIndex + 1, s.tabIndex = 0, s.ariaHasPopup = "dialog", s.ariaControls = "commentPopup", s.setAttribute("data-l10n-id", "pdfjs-show-comment-button"), this.#F(), this.#A(), s.addEventListener("keydown", this.#t, {
              signal: t
            }), s.addEventListener("click", n, {
              signal: t
            }), s.addEventListener("pointerenter", i, {
              signal: t
            }), s.addEventListener("pointerleave", r, {
              signal: t
            }), o.after(s);
          }
        }
        #A() {
          if (this.#w.extraPopupElement && !this.#w.editor) return;
          this.renderCommentButton();
          const [t, e] = this.#v,
            {
              style: n
            } = this.#f;
          n.left = `calc(${t}%)`, n.top = `calc(${e}% - var(--comment-button-dim))`;
        }
        #F() {
          this.#w.extraPopupElement || (this.renderCommentButton(), this.#f.style.backgroundColor = this.commentButtonColor || "");
        }
        get commentButtonColor() {
          const {
            color: t,
            opacity: e
          } = this.#w.commentData;
          return t ? this.#h._commentManager.makeCommentColor(t, e) : null;
        }
        focusCommentButton() {
          setTimeout(() => {
            this.#f?.focus();
          }, 0);
        }
        getData() {
          const {
            richText: t,
            color: e,
            opacity: n,
            creationDate: i,
            modificationDate: r
          } = this.#w.commentData;
          return {
            contentsObj: {
              str: this.comment
            },
            richText: t,
            color: e,
            opacity: n,
            creationDate: i,
            modificationDate: r
          };
        }
        get elementBeforePopup() {
          return this.#f;
        }
        get comment() {
          return this.#T ||= this.#w.commentText, this.#T;
        }
        set comment(t) {
          t !== this.comment && (this.#w.commentText = this.#T = t);
        }
        get parentBoundingClientRect() {
          return this.#w.layer.getBoundingClientRect();
        }
        setCommentButtonStates({
          selected: t,
          hasPopup: e
        }) {
          this.#f && (this.#f.classList.toggle("selected", t), this.#f.ariaExpanded = e);
        }
        setSelectedCommentButton(t) {
          this.#f.classList.toggle("selected", t);
        }
        get commentPopupPosition() {
          if (this.#b) return this.#b;
          const {
              x: t,
              y: e,
              height: n
            } = this.#f.getBoundingClientRect(),
            {
              x: i,
              y: r,
              width: s,
              height: o
            } = this.#w.layer.getBoundingClientRect();
          return [(t - i) / s, (e + n - r) / o];
        }
        set commentPopupPosition(t) {
          this.#b = t;
        }
        hasDefaultPopupPosition() {
          return this.#b === null;
        }
        get commentButtonPosition() {
          return this.#v;
        }
        get commentButtonWidth() {
          return this.#f.getBoundingClientRect().width / this.parentBoundingClientRect.width;
        }
        editComment(t) {
          const [e, n] = this.#b || this.commentButtonPosition.map(l => l / 100),
            i = this.parentBoundingClientRect,
            {
              x: r,
              y: s,
              width: o,
              height: a
            } = i;
          this.#e.showDialog(null, this, r + e * o, s + n * a, {
            ...t,
            parentDimensions: i
          });
        }
        render() {
          if (this.#g) return;
          const t = this.#g = document.createElement("div");
          if (t.className = "popup", this.#s) {
            const n = t.style.outlineColor = u_.makeHexColor(...this.#s);
            t.style.backgroundColor = `color-mix(in srgb, ${n} 30%, white)`;
          }
          const e = document.createElement("span");
          if (e.className = "header", this.#k?.str) {
            const n = document.createElement("span");
            n.className = "title", e.append(n), {
              dir: n.dir,
              str: n.textContent
            } = this.#k;
          }
          if (t.append(e), this.#c) {
            const n = document.createElement("time");
            n.className = "popupDate", n.setAttribute("data-l10n-id", "pdfjs-annotation-date-time-string"), n.setAttribute("data-l10n-args", JSON.stringify({
              dateObj: this.#c.valueOf()
            })), n.dateTime = this.#c.toISOString(), e.append(n);
          }
          h0c({
            html: this.#M || this.#a.str,
            dir: this.#a?.dir,
            className: "popupContent"
          }, t), this.#o.append(t);
        }
        get #M() {
          const t = this.#C,
            e = this.#a;
          return !t?.str || e?.str && e.str !== t.str ? null : this.#C.html || null;
        }
        get #N() {
          return this.#M?.attributes?.style?.fontSize || 0;
        }
        get #B() {
          return this.#M?.attributes?.style?.color || null;
        }
        #L(t) {
          const e = [],
            n = {
              str: t,
              html: {
                name: "div",
                attributes: {
                  dir: "auto"
                },
                children: [{
                  name: "p",
                  children: e
                }]
              }
            },
            i = {
              style: {
                color: this.#B,
                fontSize: this.#N ? `calc(${this.#N}px * var(--total-scale-factor))` : ""
              }
            };
          for (const r of t.split(`
`)) e.push({
            name: "span",
            value: r,
            attributes: i
          });
          return n;
        }
        #G(t) {
          t.altKey || t.shiftKey || t.ctrlKey || t.metaKey || (t.key === "Enter" || t.key === "Escape" && this.#p) && this.#S();
        }
        updateEdited({
          rect: t,
          popup: e,
          deleted: n
        }) {
          this.#e ? (n ? (this.remove(), this.#T = null) : e && (e.deleted ? this.remove() : (this.#F(), this.#T = e.text)), t && (this.#v = null, this.#x(), this.#A())) : n || e?.deleted ? this.remove() : (this.#R(), this.#y ||= {
            contentsObj: this.#a,
            richText: this.#C
          }, t && (this.#u = null), e && e.text && (this.#C = this.#L(e.text), this.#c = Dji.toDateObject(e.date), this.#a = null), this.#g?.remove(), this.#g = null);
        }
        resetEdited() {
          this.#y && ({
            contentsObj: this.#a,
            richText: this.#C
          } = this.#y, this.#y = null, this.#g?.remove(), this.#g = null, this.#u = null);
        }
        remove() {
          if (this.#m?.abort(), this.#m = null, this.#g?.remove(), this.#g = null, this.#E = !1, this.#p = !1, this.#f?.remove(), this.#f = null, this.trigger) for (const t of this.trigger) t.classList.remove("popupTriggerArea");
        }
        #I() {
          if (this.#u !== null) return;
          const {
            page: {
              view: t
            },
            viewport: {
              rawDims: {
                pageWidth: e,
                pageHeight: n,
                pageX: i,
                pageY: r
              }
            }
          } = this.#h;
          let s = !!this.#d,
            o = s ? this.#d : this.#_;
          for (const h of this.#l) if (!o || u_.intersect(h.data.rect, o) !== null) {
            o = h.data.rect, s = !0;
            break;
          }
          const a = u_.normalizeRect([o[0], t[3] - o[1] + t[1], o[2], t[3] - o[3] + t[1]]),
            l = s ? o[2] - o[0] + 5 : 0,
            c = a[0] + l,
            u = a[1];
          this.#u = [100 * (c - i) / e, 100 * (u - r) / n];
          const {
            style: d
          } = this.#o;
          d.left = `${this.#u[0]}%`, d.top = `${this.#u[1]}%`;
        }
        #S() {
          this.#e ? this.#e.toggleCommentPopup(this, !1) : (this.#p = !this.#p, this.#p ? (this.#D(), this.#o.addEventListener("click", this.#r), this.#o.addEventListener("keydown", this.#t)) : (this.#U(), this.#o.removeEventListener("click", this.#r), this.#o.removeEventListener("keydown", this.#t)));
        }
        #D() {
          this.#g || this.render(), this.isVisible ? this.#p && this.#o.classList.add("focused") : (this.#I(), this.#o.hidden = !1, this.#o.style.zIndex = parseInt(this.#o.style.zIndex) + 1e3);
        }
        #U() {
          this.#o.classList.remove("focused"), !this.#p && this.isVisible && (this.#o.hidden = !0, this.#o.style.zIndex = parseInt(this.#o.style.zIndex) - 1e3);
        }
        forceHide() {
          this.#E = this.isVisible, this.#E && (this.#o.hidden = !0);
        }
        maybeShow() {
          this.#e || (this.#R(), this.#E && (this.#g || this.#D(), this.#E = !1, this.#o.hidden = !1));
        }
        get isVisible() {
          return !this.#e && this.#o.hidden === !1;
        }
      }, awc = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          }), this.textContent = t.data.textContent, this.textPosition = t.data.textPosition, this.annotationEditorType = Fw.FREETEXT;
        }
        render() {
          if (this.container.classList.add("freeTextAnnotation"), this.textContent) {
            const t = document.createElement("div");
            t.classList.add("annotationTextContent"), t.setAttribute("role", "comment");
            for (const e of this.textContent) {
              const n = document.createElement("span");
              n.textContent = e, t.append(n);
            }
            this.container.append(t);
          }
          return !this.data.popupRef && this.hasPopupData && this._createPopup(), this._editOnDoubleClick(), this.container;
        }
      }, e0_ = class extends rH {
        #e = null;
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          });
        }
        render() {
          this.container.classList.add("lineAnnotation");
          const {
              data: t,
              width: e,
              height: n
            } = this,
            i = this.svgFactory.create(e, n, !0),
            r = this.#e = this.svgFactory.createElement("svg:line");
          return r.setAttribute("x1", t.rect[2] - t.lineCoordinates[0]), r.setAttribute("y1", t.rect[3] - t.lineCoordinates[1]), r.setAttribute("x2", t.rect[2] - t.lineCoordinates[2]), r.setAttribute("y2", t.rect[3] - t.lineCoordinates[3]), r.setAttribute("stroke-width", t.borderStyle.width || 1), r.setAttribute("stroke", "transparent"), r.setAttribute("fill", "transparent"), i.append(r), this.container.append(i), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
        }
        getElementsToTriggerPopup() {
          return this.#e;
        }
        addHighlightArea() {
          this.container.classList.add("highlightArea");
        }
      }, t0_ = class extends rH {
        #e = null;
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          });
        }
        render() {
          this.container.classList.add("squareAnnotation");
          const {
              data: t,
              width: e,
              height: n
            } = this,
            i = this.svgFactory.create(e, n, !0),
            r = t.borderStyle.width,
            s = this.#e = this.svgFactory.createElement("svg:rect");
          return s.setAttribute("x", r / 2), s.setAttribute("y", r / 2), s.setAttribute("width", e - r), s.setAttribute("height", n - r), s.setAttribute("stroke-width", r || 1), s.setAttribute("stroke", "transparent"), s.setAttribute("fill", "transparent"), i.append(s), this.container.append(i), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
        }
        getElementsToTriggerPopup() {
          return this.#e;
        }
        addHighlightArea() {
          this.container.classList.add("highlightArea");
        }
      }, n0_ = class extends rH {
        #e = null;
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          });
        }
        render() {
          this.container.classList.add("circleAnnotation");
          const {
              data: t,
              width: e,
              height: n
            } = this,
            i = this.svgFactory.create(e, n, !0),
            r = t.borderStyle.width,
            s = this.#e = this.svgFactory.createElement("svg:ellipse");
          return s.setAttribute("cx", e / 2), s.setAttribute("cy", n / 2), s.setAttribute("rx", e / 2 - r / 2), s.setAttribute("ry", n / 2 - r / 2), s.setAttribute("stroke-width", r || 1), s.setAttribute("stroke", "transparent"), s.setAttribute("fill", "transparent"), i.append(s), this.container.append(i), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
        }
        getElementsToTriggerPopup() {
          return this.#e;
        }
        addHighlightArea() {
          this.container.classList.add("highlightArea");
        }
      }, lwc = class extends rH {
        #e = null;
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          }), this.containerClassName = "polylineAnnotation", this.svgElementName = "svg:polyline";
        }
        render() {
          this.container.classList.add(this.containerClassName);
          const {
            data: {
              rect: t,
              vertices: e,
              borderStyle: n,
              popupRef: i
            },
            width: r,
            height: s
          } = this;
          if (!e) return this.container;
          const o = this.svgFactory.create(r, s, !0);
          let a = [];
          for (let c = 0, u = e.length; c < u; c += 2) {
            const d = e[c] - t[0],
              h = t[3] - e[c + 1];
            a.push(`${d},${h}`);
          }
          a = a.join(" ");
          const l = this.#e = this.svgFactory.createElement(this.svgElementName);
          return l.setAttribute("points", a), l.setAttribute("stroke-width", n.width || 1), l.setAttribute("stroke", "transparent"), l.setAttribute("fill", "transparent"), o.append(l), this.container.append(o), !i && this.hasPopupData && this._createPopup(), this.container;
        }
        getElementsToTriggerPopup() {
          return this.#e;
        }
        addHighlightArea() {
          this.container.classList.add("highlightArea");
        }
      }, i0_ = class extends lwc {
        constructor(t) {
          super(t), this.containerClassName = "polygonAnnotation", this.svgElementName = "svg:polygon";
        }
      }, r0_ = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          });
        }
        render() {
          return this.container.classList.add("caretAnnotation"), !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container;
        }
      }, ZBs = class extends rH {
        #e = null;
        #t = [];
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          }), this.containerClassName = "inkAnnotation", this.svgElementName = "svg:polyline", this.annotationEditorType = this.data.it === "InkHighlight" ? Fw.HIGHLIGHT : Fw.INK;
        }
        #i(t, e) {
          switch (t) {
            case 90:
              return {
                transform: `rotate(90) translate(${-e[0]},${e[1]}) scale(1,-1)`,
                width: e[3] - e[1],
                height: e[2] - e[0]
              };
            case 180:
              return {
                transform: `rotate(180) translate(${-e[2]},${e[1]}) scale(1,-1)`,
                width: e[2] - e[0],
                height: e[3] - e[1]
              };
            case 270:
              return {
                transform: `rotate(270) translate(${-e[2]},${e[3]}) scale(1,-1)`,
                width: e[3] - e[1],
                height: e[2] - e[0]
              };
            default:
              return {
                transform: `translate(${-e[0]},${e[3]}) scale(1,-1)`,
                width: e[2] - e[0],
                height: e[3] - e[1]
              };
          }
        }
        render() {
          this.container.classList.add(this.containerClassName);
          const {
              data: {
                rect: t,
                rotation: e,
                inkLists: n,
                borderStyle: i,
                popupRef: r
              }
            } = this,
            {
              transform: s,
              width: o,
              height: a
            } = this.#i(e, t),
            l = this.svgFactory.create(o, a, !0),
            c = this.#e = this.svgFactory.createElement("svg:g");
          l.append(c), c.setAttribute("stroke-width", i.width || 1), c.setAttribute("stroke-linecap", "round"), c.setAttribute("stroke-linejoin", "round"), c.setAttribute("stroke-miterlimit", 10), c.setAttribute("stroke", "transparent"), c.setAttribute("fill", "transparent"), c.setAttribute("transform", s);
          for (let u = 0, d = n.length; u < d; u++) {
            const h = this.svgFactory.createElement(this.svgElementName);
            this.#t.push(h), h.setAttribute("points", n[u].join(",")), c.append(h);
          }
          return !r && this.hasPopupData && this._createPopup(), this.container.append(l), this._editOnDoubleClick(), this.container;
        }
        updateEdited(t) {
          super.updateEdited(t);
          const {
              thickness: e,
              points: n,
              rect: i
            } = t,
            r = this.#e;
          if (e >= 0 && r.setAttribute("stroke-width", e || 1), n) for (let s = 0, o = this.#t.length; s < o; s++) this.#t[s].setAttribute("points", n[s].join(","));
          if (i) {
            const {
              transform: s,
              width: o,
              height: a
            } = this.#i(this.data.rotation, i);
            r.parentElement.setAttribute("viewBox", `0 0 ${o} ${a}`), r.setAttribute("transform", s);
          }
        }
        getElementsToTriggerPopup() {
          return this.#t;
        }
        addHighlightArea() {
          this.container.classList.add("highlightArea");
        }
      }, cwc = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0,
            createQuadrilaterals: !0
          }), this.annotationEditorType = Fw.HIGHLIGHT;
        }
        render() {
          const {
            data: {
              overlaidText: t,
              popupRef: e
            }
          } = this;
          if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("highlightAnnotation"), this._editOnDoubleClick(), t) {
            const n = document.createElement("mark");
            n.classList.add("overlaidText"), n.textContent = t, this.container.append(n);
          }
          return this.container;
        }
      }, s0_ = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0,
            createQuadrilaterals: !0
          });
        }
        render() {
          const {
            data: {
              overlaidText: t,
              popupRef: e
            }
          } = this;
          if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("underlineAnnotation"), t) {
            const n = document.createElement("u");
            n.classList.add("overlaidText"), n.textContent = t, this.container.append(n);
          }
          return this.container;
        }
      }, o0_ = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0,
            createQuadrilaterals: !0
          });
        }
        render() {
          const {
            data: {
              overlaidText: t,
              popupRef: e
            }
          } = this;
          if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("squigglyAnnotation"), t) {
            const n = document.createElement("u");
            n.classList.add("overlaidText"), n.textContent = t, this.container.append(n);
          }
          return this.container;
        }
      }, a0_ = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0,
            createQuadrilaterals: !0
          });
        }
        render() {
          const {
            data: {
              overlaidText: t,
              popupRef: e
            }
          } = this;
          if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("strikeoutAnnotation"), t) {
            const n = document.createElement("s");
            n.classList.add("overlaidText"), n.textContent = t, this.container.append(n);
          }
          return this.container;
        }
      }, uwc = class extends rH {
        constructor(t) {
          super(t, {
            isRenderable: !0,
            ignoreBorder: !0
          }), this.annotationEditorType = Fw.STAMP;
        }
        render() {
          return this.container.classList.add("stampAnnotation"), this.container.setAttribute("role", "img"), !this.data.popupRef && this.hasPopupData && this._createPopup(), this._editOnDoubleClick(), this.container;
        }
      }, l0_ = class extends rH {
        #e = null;
        constructor(t) {
          super(t, {
            isRenderable: !0
          });
          const {
            file: e
          } = this.data;
          this.filename = e.filename, this.content = e.content, this.linkService.eventBus?.dispatch("fileattachmentannotation", {
            source: this,
            ...e
          });
        }
        render() {
          this.container.classList.add("fileAttachmentAnnotation");
          const {
            container: t,
            data: e
          } = this;
          let n;
          e.hasAppearance || e.fillAlpha === 0 ? n = document.createElement("div") : (n = document.createElement("img"), n.src = `${this.imageResourcesPath}annotation-${/paperclip/i.test(e.name) ? "paperclip" : "pushpin"}.svg`, e.fillAlpha && e.fillAlpha < 1 && (n.style = `filter: opacity(${Math.round(100 * e.fillAlpha)}%);`)), n.addEventListener("dblclick", this.#t.bind(this)), this.#e = n;
          const {
            isMac: i
          } = sQ.platform;
          return t.addEventListener("keydown", r => {
            r.key === "Enter" && (i ? r.metaKey : r.ctrlKey) && this.#t();
          }), !e.popupRef && this.hasPopupData ? this._createPopup() : n.classList.add("popupTriggerArea"), t.append(n), t;
        }
        getElementsToTriggerPopup() {
          return this.#e;
        }
        addHighlightArea() {
          this.container.classList.add("highlightArea");
        }
        #t() {
          this.downloadManager?.openOrDownloadData(this.content, this.filename);
        }
      }, dwc = class cpy {
        #e = null;
        #t = null;
        #i = null;
        #n = new Map();
        #r = null;
        #s = null;
        constructor({
          div: e,
          accessibilityManager: n,
          annotationCanvasMap: i,
          annotationEditorUIManager: r,
          page: s,
          viewport: o,
          structTreeLayer: a,
          commentManager: l,
          linkService: c,
          annotationStorage: u
        }) {
          this.div = e, this.#e = n, this.#t = i, this.#r = a || null, this.#s = c || null, this.#i = u || new UBs(), this.page = s, this.viewport = o, this.zIndex = 0, this._annotationEditorUIManager = r, this._commentManager = l || null;
        }
        hasEditableAnnotations() {
          return this.#n.size > 0;
        }
        async #o(e, n, i) {
          const r = e.firstChild || e,
            s = r.id = `${DBs}${n}`,
            o = await this.#r?.getAriaAttributes(s);
          if (o) for (const [a, l] of o) r.setAttribute(a, l);
          i ? i.at(-1).container.after(e) : (this.div.append(e), this.#e?.moveElementInDOM(this.div, e, r, !1));
        }
        async render(e) {
          const {
              annotations: n
            } = e,
            i = this.div;
          SMt(i, this.viewport);
          const r = new Map(),
            s = {
              data: null,
              layer: i,
              linkService: this.#s,
              downloadManager: e.downloadManager,
              imageResourcesPath: e.imageResourcesPath || "",
              renderForms: e.renderForms !== !1,
              svgFactory: new M9n(),
              annotationStorage: this.#i,
              enableComment: e.enableComment === !0,
              enableScripting: e.enableScripting === !0,
              hasJSActions: e.hasJSActions,
              fieldObjects: e.fieldObjects,
              parent: this,
              elements: null
            };
          for (const o of n) {
            if (o.noHTML) continue;
            const a = o.annotationType === iH.POPUP;
            if (a) {
              const u = r.get(o.id);
              if (!u) continue;
              s.elements = u;
            } else if (o.rect[2] === o.rect[0] || o.rect[3] === o.rect[1]) continue;
            s.data = o;
            const l = swc.create(s);
            if (!l.isRenderable) continue;
            if (!a && o.popupRef) {
              const u = r.get(o.popupRef);
              u ? u.push(l) : r.set(o.popupRef, [l]);
            }
            const c = l.render();
            o.hidden && (c.style.visibility = "hidden"), await this.#o(c, o.id, s.elements), l.extraPopupElement?.popup?.renderCommentButton(), l._isEditable && (this.#n.set(l.data.id, l), this._annotationEditorUIManager?.renderAnnotationElement(l));
          }
          this.#a();
        }
        async addLinkAnnotations(e) {
          const n = {
            data: null,
            layer: this.div,
            linkService: this.#s,
            svgFactory: new M9n(),
            parent: this
          };
          for (const i of e) {
            i.borderStyle ||= cpy._defaultBorderStyle, n.data = i;
            const r = swc.create(n);
            if (!r.isRenderable) continue;
            const s = r.render();
            await this.#o(s, i.id, null);
          }
        }
        update({
          viewport: e
        }) {
          const n = this.div;
          this.viewport = e, SMt(n, {
            rotation: e.rotation
          }), this.#a(), n.hidden = !1;
        }
        #a() {
          if (!this.#t) return;
          const e = this.div;
          for (const [n, i] of this.#t) {
            const r = e.querySelector(`[data-annotation-id="${n}"]`);
            if (!r) continue;
            i.className = "annotationContent";
            const {
              firstChild: s
            } = r;
            s ? s.nodeName === "CANVAS" ? s.replaceWith(i) : s.classList.contains("annotationContent") ? s.after(i) : s.before(i) : r.append(i);
            const o = this.#n.get(n);
            o && (o._hasNoCanvas ? (this._annotationEditorUIManager?.setMissingCanvas(n, r.id, i), o._hasNoCanvas = !1) : o.canvas = i);
          }
          this.#t.clear();
        }
        getEditableAnnotations() {
          return Array.from(this.#n.values());
        }
        getEditableAnnotation(e) {
          return this.#n.get(e);
        }
        addFakeAnnotation(e) {
          const {
              div: n
            } = this,
            {
              id: i,
              rotation: r
            } = e,
            s = new zk_({
              data: {
                id: i,
                rect: e.getPDFRect(),
                rotation: r
              },
              editor: e,
              layer: n,
              parent: this,
              enableComment: !!this._commentManager,
              linkService: this.#s,
              annotationStorage: this.#i
            }),
            o = s.render();
          return n.append(o), this.#e?.moveElementInDOM(n, o, o, !1), s.createOrUpdatePopup(), s;
        }
        static get _defaultBorderStyle() {
          return nE(this, "_defaultBorderStyle", Object.freeze({
            width: 1,
            rawWidth: 1,
            style: b0c,
            dashArray: [3],
            horizontalCornerRadius: 0,
            verticalCornerRadius: 0
          }));
        }
      }, $ji = /\r\n?|\n/g