c0_ = class Ure extends u9 {
        #e = "";
        #t = `${this.id}-editor`;
        #i = null;
        #n;
        _colorPicker = null;
        static _freeTextDefaultContent = "";
        static _internalPadding = 0;
        static _defaultColor = null;
        static _defaultFontSize = 10;
        static get _keyboardManager() {
          const e = Ure.prototype,
            n = s => s.isEmpty(),
            i = bnn.TRANSLATE_SMALL,
            r = bnn.TRANSLATE_BIG;
          return nE(this, "_keyboardManager", new I9n([[["ctrl+s", "mac+meta+s", "ctrl+p", "mac+meta+p"], e.commitOrRemove, {
            bubbles: !0
          }], [["ctrl+Enter", "mac+meta+Enter", "Escape", "mac+Escape"], e.commitOrRemove], [["ArrowLeft", "mac+ArrowLeft"], e._translateEmpty, {
            args: [-i, 0],
            checker: n
          }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], e._translateEmpty, {
            args: [-r, 0],
            checker: n
          }], [["ArrowRight", "mac+ArrowRight"], e._translateEmpty, {
            args: [i, 0],
            checker: n
          }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], e._translateEmpty, {
            args: [r, 0],
            checker: n
          }], [["ArrowUp", "mac+ArrowUp"], e._translateEmpty, {
            args: [0, -i],
            checker: n
          }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], e._translateEmpty, {
            args: [0, -r],
            checker: n
          }], [["ArrowDown", "mac+ArrowDown"], e._translateEmpty, {
            args: [0, i],
            checker: n
          }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], e._translateEmpty, {
            args: [0, r],
            checker: n
          }]]));
        }
        static _type = "freetext";
        static _editorType = Fw.FREETEXT;
        constructor(e) {
          super({
            ...e,
            name: "freeTextEditor"
          }), this.color = e.color || Ure._defaultColor || u9._defaultLineColor, this.#n = e.fontSize || Ure._defaultFontSize, this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-freetext-added-alert");
        }
        static initialize(e, n) {
          u9.initialize(e, n);
          const i = getComputedStyle(document.documentElement);
          this._internalPadding = parseFloat(i.getPropertyValue("--freetext-padding"));
        }
        static updateDefaultParams(e, n) {
          switch (e) {
            case Jx.FREETEXT_SIZE:
              Ure._defaultFontSize = n;
              break;
            case Jx.FREETEXT_COLOR:
              Ure._defaultColor = n;
          }
        }
        updateParams(e, n) {
          switch (e) {
            case Jx.FREETEXT_SIZE:
              this.#r(n);
              break;
            case Jx.FREETEXT_COLOR:
              this.#s(n);
          }
        }
        static get defaultPropertiesToUpdate() {
          return [[Jx.FREETEXT_SIZE, Ure._defaultFontSize], [Jx.FREETEXT_COLOR, Ure._defaultColor || u9._defaultLineColor]];
        }
        get propertiesToUpdate() {
          return [[Jx.FREETEXT_SIZE, this.#n], [Jx.FREETEXT_COLOR, this.color]];
        }
        get toolbarButtons() {
          return this._colorPicker ||= new iwc(this), [["colorPicker", this._colorPicker]];
        }
        get colorType() {
          return Jx.FREETEXT_COLOR;
        }
        #r(e) {
          const n = r => {
              this.editorDiv.style.fontSize = `calc(${r}px * var(--total-scale-factor))`, this.translate(0, -(r - this.#n) * this.parentScale), this.#n = r, this.#a();
            },
            i = this.#n;
          this.addCommands({
            cmd: n.bind(this, e),
            undo: n.bind(this, i),
            post: this._uiManager.updateUI.bind(this._uiManager, this),
            mustExec: !0,
            type: Jx.FREETEXT_SIZE,
            overwriteIfSameType: !0,
            keepUndo: !0
          });
        }
        onUpdatedColor() {
          this.editorDiv.style.color = this.color, this._colorPicker?.update(this.color), super.onUpdatedColor();
        }
        #s(e) {
          const n = r => {
              this.color = r, this.onUpdatedColor();
            },
            i = this.color;
          this.addCommands({
            cmd: n.bind(this, e),
            undo: n.bind(this, i),
            post: this._uiManager.updateUI.bind(this._uiManager, this),
            mustExec: !0,
            type: Jx.FREETEXT_COLOR,
            overwriteIfSameType: !0,
            keepUndo: !0
          });
        }
        _translateEmpty(e, n) {
          this._uiManager.translateSelectedEditors(e, n, !0);
        }
        getInitialTranslation() {
          const e = this.parentScale;
          return [-Ure._internalPadding * e, -(Ure._internalPadding + this.#n) * e];
        }
        rebuild() {
          this.parent && (super.rebuild(), this.div !== null && (this.isAttachedToDOM || this.parent.add(this)));
        }
        enableEditMode() {
          if (!super.enableEditMode()) return !1;
          this.overlayDiv.classList.remove("enabled"), this.editorDiv.contentEditable = !0, this._isDraggable = !1, this.div.removeAttribute("aria-activedescendant"), this.#i = new AbortController();
          const e = this._uiManager.combinedSignal(this.#i);
          return this.editorDiv.addEventListener("keydown", this.editorDivKeydown.bind(this), {
            signal: e
          }), this.editorDiv.addEventListener("focus", this.editorDivFocus.bind(this), {
            signal: e
          }), this.editorDiv.addEventListener("blur", this.editorDivBlur.bind(this), {
            signal: e
          }), this.editorDiv.addEventListener("input", this.editorDivInput.bind(this), {
            signal: e
          }), this.editorDiv.addEventListener("paste", this.editorDivPaste.bind(this), {
            signal: e
          }), !0;
        }
        disableEditMode() {
          return super.disableEditMode() ? (this.overlayDiv.classList.add("enabled"), this.editorDiv.contentEditable = !1, this.div.setAttribute("aria-activedescendant", this.#t), this._isDraggable = !0, this.#i?.abort(), this.#i = null, this.div.focus({
            preventScroll: !0
          }), this.isEditing = !1, this.parent.div.classList.add("freetextEditing"), !0) : !1;
        }
        focusin(e) {
          this._focusEventsAllowed && (super.focusin(e), e.target !== this.editorDiv && this.editorDiv.focus());
        }
        onceAdded(e) {
          this.width || (this.enableEditMode(), e && this.editorDiv.focus(), this._initialOptions?.isCentered && this.center(), this._initialOptions = null);
        }
        isEmpty() {
          return !this.editorDiv || this.editorDiv.innerText.trim() === "";
        }
        remove() {
          this.isEditing = !1, this.parent && (this.parent.setEditingState(!0), this.parent.div.classList.add("freetextEditing")), super.remove();
        }
        #o() {
          const e = [];
          this.editorDiv.normalize();
          let n = null;
          for (const i of this.editorDiv.childNodes) (n?.nodeType !== Node.TEXT_NODE || i.nodeName !== "BR") && (e.push(Ure.#c(i)), n = i);
          return e.join(`
`);
        }
        #a() {
          const [e, n] = this.parentDimensions;
          let i;
          if (this.isAttachedToDOM) i = this.div.getBoundingClientRect();else {
            const {
                currentLayer: r,
                div: s
              } = this,
              o = s.style.display,
              a = s.classList.contains("hidden");
            s.classList.remove("hidden"), s.style.display = "hidden", r.div.append(this.div), i = s.getBoundingClientRect(), s.remove(), s.style.display = o, s.classList.toggle("hidden", a);
          }
          this.rotation % 180 == this.parentRotation % 180 ? (this.width = i.width / e, this.height = i.height / n) : (this.width = i.height / e, this.height = i.width / n), this.fixAndSetPosition();
        }
        commit() {
          if (!this.isInEditMode()) return;
          super.commit(), this.disableEditMode();
          const e = this.#e,
            n = this.#e = this.#o().trimEnd();
          if (e === n) return;
          const i = r => {
            this.#e = r, r ? (this.#l(), this._uiManager.rebuild(this), this.#a()) : this.remove();
          };
          this.addCommands({
            cmd: () => {
              i(n);
            },
            undo: () => {
              i(e);
            },
            mustExec: !1
          }), this.#a();
        }
        shouldGetKeyboardEvents() {
          return this.isInEditMode();
        }
        enterInEditMode() {
          this.enableEditMode(), this.editorDiv.focus();
        }
        keydown(e) {
          e.target === this.div && e.key === "Enter" && (this.enterInEditMode(), e.preventDefault());
        }
        editorDivKeydown(e) {
          Ure._keyboardManager.exec(this, e);
        }
        editorDivFocus(e) {
          this.isEditing = !0;
        }
        editorDivBlur(e) {
          this.isEditing = !1;
        }
        editorDivInput(e) {
          this.parent.div.classList.toggle("freetextEditing", this.isEmpty());
        }
        disableEditing() {
          this.editorDiv.setAttribute("role", "comment"), this.editorDiv.removeAttribute("aria-multiline");
        }
        enableEditing() {
          this.editorDiv.setAttribute("role", "textbox"), this.editorDiv.setAttribute("aria-multiline", !0);
        }
        get canChangeContent() {
          return !0;
        }
        render() {
          if (this.div) return this.div;
          let e, n;
          (this._isCopy || this.annotationElementId) && (e = this.x, n = this.y), super.render(), this.editorDiv = document.createElement("div"), this.editorDiv.className = "internal", this.editorDiv.setAttribute("id", this.#t), this.editorDiv.setAttribute("data-l10n-id", "pdfjs-free-text2"), this.editorDiv.setAttribute("data-l10n-attrs", "default-content"), this.enableEditing(), this.editorDiv.contentEditable = !0;
          const {
            style: i
          } = this.editorDiv;
          if (i.fontSize = `calc(${this.#n}px * var(--total-scale-factor))`, i.color = this.color, this.div.append(this.editorDiv), this.overlayDiv = document.createElement("div"), this.overlayDiv.classList.add("overlay", "enabled"), this.div.append(this.overlayDiv), this._isCopy || this.annotationElementId) {
            const [r, s] = this.parentDimensions;
            if (this.annotationElementId) {
              const {
                position: o
              } = this._initialData;
              let [a, l] = this.getInitialTranslation();
              [a, l] = this.pageTranslationToScreen(a, l);
              const [c, u] = this.pageDimensions,
                [d, h] = this.pageTranslation;
              let p, f;
              switch (this.rotation) {
                case 0:
                  p = e + (o[0] - d) / c, f = n + this.height - (o[1] - h) / u;
                  break;
                case 90:
                  p = e + (o[0] - d) / c, f = n - (o[1] - h) / u, [a, l] = [l, -a];
                  break;
                case 180:
                  p = e - this.width + (o[0] - d) / c, f = n - (o[1] - h) / u, [a, l] = [-a, -l];
                  break;
                case 270:
                  p = e + (o[0] - d - this.height * u) / c, f = n + (o[1] - h - this.width * c) / u, [a, l] = [-l, a];
              }
              this.setAt(p * r, f * s, a, l);
            } else this._moveAfterPaste(e, n);
            this.#l(), this._isDraggable = !0, this.editorDiv.contentEditable = !1;
          } else this._isDraggable = !1, this.editorDiv.contentEditable = !0;
          return this.div;
        }
        static #c(e) {
          return (e.nodeType === Node.TEXT_NODE ? e.nodeValue : e.innerText).replaceAll($ji, "");
        }
        editorDivPaste(e) {
          const n = e.clipboardData || window.clipboardData,
            {
              types: i
            } = n;
          if (i.length === 1 && i[0] === "text/plain") return;
          e.preventDefault();
          const r = Ure.#d(n.getData("text") || "").replaceAll($ji, `
`);
          if (!r) return;
          const s = window.getSelection();
          if (!s.rangeCount) return;
          this.editorDiv.normalize(), s.deleteFromDocument();
          const o = s.getRangeAt(0);
          if (!r.includes(`
`)) {
            o.insertNode(document.createTextNode(r)), this.editorDiv.normalize(), s.collapseToStart();
            return;
          }
          const {
              startContainer: a,
              startOffset: l
            } = o,
            c = [],
            u = [];
          if (a.nodeType === Node.TEXT_NODE) {
            const p = a.parentElement;
            if (u.push(a.nodeValue.slice(l).replaceAll($ji, "")), p !== this.editorDiv) {
              let f = c;
              for (const g of this.editorDiv.childNodes) g !== p ? f.push(Ure.#c(g)) : f = u;
            }
            c.push(a.nodeValue.slice(0, l).replaceAll($ji, ""));
          } else if (a === this.editorDiv) {
            let p = c,
              f = 0;
            for (const g of this.editorDiv.childNodes) f++ === l && (p = u), p.push(Ure.#c(g));
          }
          this.#e = `${c.join(`
`)}${r}${u.join(`
`)}`, this.#l();
          const d = new Range();
          let h = Math.sumPrecise(c.map(p => p.length));
          for (const {
            firstChild: p
          } of this.editorDiv.childNodes) if (p.nodeType === Node.TEXT_NODE) {
            const f = p.nodeValue.length;
            if (h <= f) {
              d.setStart(p, h), d.setEnd(p, h);
              break;
            }
            h -= f;
          }
          s.removeAllRanges(), s.addRange(d);
        }
        #l() {
          if (this.editorDiv.replaceChildren(), this.#e) for (const e of this.#e.split(`
`)) {
            const n = document.createElement("div");
            n.append(e ? document.createTextNode(e) : document.createElement("br")), this.editorDiv.append(n);
          }
        }
        #h() {
          return this.#e.replaceAll("\xA0", " ");
        }
        static #d(e) {
          return e.replaceAll(" ", "\xA0");
        }
        get contentDiv() {
          return this.editorDiv;
        }
        getPDFRect() {
          const e = Ure._internalPadding * this.parentScale;
          return this.getRect(e, e);
        }
        static async deserialize(e, n, i) {
          let r = null;
          if (e instanceof awc) {
            const {
              data: {
                defaultAppearanceData: {
                  fontSize: o,
                  fontColor: a
                },
                rect: l,
                rotation: c,
                id: u,
                popupRef: d,
                richText: h,
                contentsObj: p,
                creationDate: f,
                modificationDate: g
              },
              textContent: _,
              textPosition: b,
              parent: {
                page: {
                  pageNumber: y
                }
              }
            } = e;
            if (!_ || _.length === 0) return null;
            r = e = {
              annotationType: Fw.FREETEXT,
              color: Array.from(a),
              fontSize: o,
              value: _.join(`
`),
              position: b,
              pageIndex: y - 1,
              rect: l.slice(0),
              rotation: c,
              annotationElementId: u,
              id: u,
              deleted: !1,
              popupRef: d,
              comment: p?.str || null,
              richText: h,
              creationDate: f,
              modificationDate: g
            };
          }
          const s = await super.deserialize(e, n, i);
          return s.#n = e.fontSize, s.color = u_.makeHexColor(...e.color), s.#e = Ure.#d(e.value), s._initialData = r, e.comment && s.setCommentData(e), s;
        }
        serialize(e = !1) {
          if (this.isEmpty()) return null;
          if (this.deleted) return this.serializeDeleted();
          const n = u9._colorManager.convert(this.isAttachedToDOM ? getComputedStyle(this.editorDiv).color : this.color),
            i = Object.assign(super.serialize(e), {
              color: n,
              fontSize: this.#n,
              value: this.#h()
            });
          return this.addComment(i), e ? (i.isCopy = !0, i) : this.annotationElementId && !this.#p(i) ? null : (i.id = this.annotationElementId, i);
        }
        #p(e) {
          const {
            value: n,
            fontSize: i,
            color: r,
            pageIndex: s
          } = this._initialData;
          return this.hasEditedComment || this._hasBeenMoved || e.value !== n || e.fontSize !== i || e.color.some((o, a) => o !== r[a]) || e.pageIndex !== s;
        }
        renderAnnotationElement(e) {
          const n = super.renderAnnotationElement(e);
          if (!n) return null;
          const {
            style: i
          } = n;
          i.fontSize = `calc(${this.#n}px * var(--total-scale-factor))`, i.color = this.color, n.replaceChildren();
          for (const r of this.#e.split(`
`)) {
            const s = document.createElement("div");
            s.append(r ? document.createTextNode(r) : document.createElement("br")), n.append(s);
          }
          return e.updateEdited({
            rect: this.getPDFRect(),
            popup: this._uiManager.hasCommentManager() || this.hasEditedComment ? this.comment : {
              text: this.#e
            }
          }), n;
        }
        resetAnnotationElement(e) {
          super.resetAnnotationElement(e), e.resetEdited();
        }
      }, d_ = class {
        static PRECISION = 1e-4;
        toSVGPath() {
          E5("Abstract method `toSVGPath` must be implemented.");
        }
        get box() {
          E5("Abstract getter `box` must be implemented.");
        }
        serialize(t, e) {
          E5("Abstract method `serialize` must be implemented.");
        }
        static _rescale(t, e, n, i, r, s) {
          s ||= new Float32Array(t.length);
          for (let o = 0, a = t.length; o < a; o += 2) s[o] = e + t[o] * i, s[o + 1] = n + t[o + 1] * r;
          return s;
        }
        static _rescaleAndSwap(t, e, n, i, r, s) {
          s ||= new Float32Array(t.length);
          for (let o = 0, a = t.length; o < a; o += 2) s[o] = e + t[o + 1] * i, s[o + 1] = n + t[o] * r;
          return s;
        }
        static _translate(t, e, n, i) {
          i ||= new Float32Array(t.length);
          for (let r = 0, s = t.length; r < s; r += 2) i[r] = e + t[r], i[r + 1] = n + t[r + 1];
          return i;
        }
        static svgRound(t) {
          return Math.round(1e4 * t);
        }
        static _normalizePoint(t, e, n, i, r) {
          switch (r) {
            case 90:
              return [1 - e / n, t / i];
            case 180:
              return [1 - t / n, 1 - e / i];
            case 270:
              return [e / n, 1 - t / i];
            default:
              return [t / n, e / i];
          }
        }
        static _normalizePagePoint(t, e, n) {
          switch (n) {
            case 90:
              return [1 - e, t];
            case 180:
              return [1 - t, 1 - e];
            case 270:
              return [e, 1 - t];
            default:
              return [t, e];
          }
        }
        static createBezierPoints(t, e, n, i, r, s) {
          return [(t + 5 * n) / 6, (e + 5 * i) / 6, (5 * n + r) / 6, (5 * i + s) / 6, (n + r) / 2, (i + s) / 2];
        }
      }, hwc = class Vir {
        #e;
        #t = [];
        #i;
        #n;
        #r = [];
        #s = new Float32Array(18);
        #o;
        #a;
        #c;
        #l;
        #h;
        #d;
        #p = [];
        static #g = 8;
        static #m = 2;
        static #u = Vir.#g + Vir.#m;
        constructor({
          x: e,
          y: n
        }, i, r, s, o, a = 0) {
          this.#e = i, this.#d = s * r, this.#n = o, this.#s.set([NaN, NaN, NaN, NaN, e, n], 6), this.#i = a, this.#l = Vir.#g * r, this.#c = Vir.#u * r, this.#h = r, this.#p.push(e, n);
        }
        isEmpty() {
          return isNaN(this.#s[8]);
        }
        #f() {
          const e = this.#s.subarray(4, 6),
            n = this.#s.subarray(16, 18),
            [i, r, s, o] = this.#e;
          return [(this.#o + (e[0] - n[0]) / 2 - i) / s, (this.#a + (e[1] - n[1]) / 2 - r) / o, (this.#o + (n[0] - e[0]) / 2 - i) / s, (this.#a + (n[1] - e[1]) / 2 - r) / o];
        }
        add({
          x: e,
          y: n
        }) {
          this.#o = e, this.#a = n;
          const [i, r, s, o] = this.#e;
          let [a, l, c, u] = this.#s.subarray(8, 12);
          const d = e - c,
            h = n - u,
            p = Math.hypot(d, h);
          if (p < this.#c) return !1;
          const f = p - this.#l,
            g = f / p,
            _ = g * d,
            b = g * h;
          let y = a,
            S = l;
          a = c, l = u, c += _, u += b, this.#p?.push(e, n);
          const k = _ / f,
            w = -b / f * this.#d,
            T = k * this.#d;
          return this.#s.set(this.#s.subarray(2, 8), 0), this.#s.set([c + w, u + T], 4), this.#s.set(this.#s.subarray(14, 18), 12), this.#s.set([c - w, u - T], 16), isNaN(this.#s[6]) ? (this.#r.length === 0 && (this.#s.set([a + w, l + T], 2), this.#r.push(NaN, NaN, NaN, NaN, (a + w - i) / s, (l + T - r) / o), this.#s.set([a - w, l - T], 14), this.#t.push(NaN, NaN, NaN, NaN, (a - w - i) / s, (l - T - r) / o)), this.#s.set([y, S, a, l, c, u], 6), !this.isEmpty()) : (this.#s.set([y, S, a, l, c, u], 6), Math.abs(Math.atan2(S - l, y - a) - Math.atan2(b, _)) < Math.PI / 2 ? ([a, l, c, u] = this.#s.subarray(2, 6), this.#r.push(NaN, NaN, NaN, NaN, ((a + c) / 2 - i) / s, ((l + u) / 2 - r) / o), [a, l, y, S] = this.#s.subarray(14, 18), this.#t.push(NaN, NaN, NaN, NaN, ((y + a) / 2 - i) / s, ((S + l) / 2 - r) / o), !0) : ([y, S, a, l, c, u] = this.#s.subarray(0, 6), this.#r.push(((y + 5 * a) / 6 - i) / s, ((S + 5 * l) / 6 - r) / o, ((5 * a + c) / 6 - i) / s, ((5 * l + u) / 6 - r) / o, ((a + c) / 2 - i) / s, ((l + u) / 2 - r) / o), [c, u, a, l, y, S] = this.#s.subarray(12, 18), this.#t.push(((y + 5 * a) / 6 - i) / s, ((S + 5 * l) / 6 - r) / o, ((5 * a + c) / 6 - i) / s, ((5 * l + u) / 6 - r) / o, ((a + c) / 2 - i) / s, ((l + u) / 2 - r) / o), !0));
        }
        toSVGPath() {
          if (this.isEmpty()) return "";
          const e = this.#r,
            n = this.#t;
          if (isNaN(this.#s[6]) && !this.isEmpty()) return this.#v();
          const i = [];
          i.push(`M${e[4]} ${e[5]}`);
          for (let r = 6; r < e.length; r += 6) isNaN(e[r]) ? i.push(`L${e[r + 4]} ${e[r + 5]}`) : i.push(`C${e[r]} ${e[r + 1]} ${e[r + 2]} ${e[r + 3]} ${e[r + 4]} ${e[r + 5]}`);
          this.#_(i);
          for (let r = n.length - 6; r >= 6; r -= 6) isNaN(n[r]) ? i.push(`L${n[r + 4]} ${n[r + 5]}`) : i.push(`C${n[r]} ${n[r + 1]} ${n[r + 2]} ${n[r + 3]} ${n[r + 4]} ${n[r + 5]}`);
          return this.#b(i), i.join(" ");
        }
        #v() {
          const [e, n, i, r] = this.#e,
            [s, o, a, l] = this.#f();
          return `M${(this.#s[2] - e) / i} ${(this.#s[3] - n) / r} L${(this.#s[4] - e) / i} ${(this.#s[5] - n) / r} L${s} ${o} L${a} ${l} L${(this.#s[16] - e) / i} ${(this.#s[17] - n) / r} L${(this.#s[14] - e) / i} ${(this.#s[15] - n) / r} Z`;
        }
        #b(e) {
          const n = this.#t;
          e.push(`L${n[4]} ${n[5]} Z`);
        }
        #_(e) {
          const [n, i, r, s] = this.#e,
            o = this.#s.subarray(4, 6),
            a = this.#s.subarray(16, 18),
            [l, c, u, d] = this.#f();
          e.push(`L${(o[0] - n) / r} ${(o[1] - i) / s} L${l} ${c} L${u} ${d} L${(a[0] - n) / r} ${(a[1] - i) / s}`);
        }
        newFreeDrawOutline(e, n, i, r, s, o) {
          return new pwc(e, n, i, r, s, o);
        }
        getOutlines() {
          const e = this.#r,
            n = this.#t,
            i = this.#s,
            [r, s, o, a] = this.#e,
            l = new Float32Array((this.#p?.length ?? 0) + 2);
          for (let d = 0, h = l.length - 2; d < h; d += 2) l[d] = (this.#p[d] - r) / o, l[d + 1] = (this.#p[d + 1] - s) / a;
          if (l[l.length - 2] = (this.#o - r) / o, l[l.length - 1] = (this.#a - s) / a, isNaN(i[6]) && !this.isEmpty()) return this.#C(l);
          const c = new Float32Array(this.#r.length + 24 + this.#t.length);
          let u = e.length;
          for (let d = 0; d < u; d += 2) isNaN(e[d]) ? c[d] = c[d + 1] = NaN : (c[d] = e[d], c[d + 1] = e[d + 1]);
          u = this.#y(c, u);
          for (let d = n.length - 6; d >= 6; d -= 6) for (let h = 0; h < 6; h += 2) isNaN(n[d + h]) ? (c[u] = c[u + 1] = NaN, u += 2) : (c[u] = n[d + h], c[u + 1] = n[d + h + 1], u += 2);
          return this.#k(c, u), this.newFreeDrawOutline(c, l, this.#e, this.#h, this.#i, this.#n);
        }
        #C(e) {
          const n = this.#s,
            [i, r, s, o] = this.#e,
            [a, l, c, u] = this.#f(),
            d = new Float32Array(36);
          return d.set([NaN, NaN, NaN, NaN, (n[2] - i) / s, (n[3] - r) / o, NaN, NaN, NaN, NaN, (n[4] - i) / s, (n[5] - r) / o, NaN, NaN, NaN, NaN, a, l, NaN, NaN, NaN, NaN, c, u, NaN, NaN, NaN, NaN, (n[16] - i) / s, (n[17] - r) / o, NaN, NaN, NaN, NaN, (n[14] - i) / s, (n[15] - r) / o], 0), this.newFreeDrawOutline(d, e, this.#e, this.#h, this.#i, this.#n);
        }
        #k(e, n) {
          const i = this.#t;
          return e.set([NaN, NaN, NaN, NaN, i[4], i[5]], n), n + 6;
        }
        #y(e, n) {
          const i = this.#s.subarray(4, 6),
            r = this.#s.subarray(16, 18),
            [s, o, a, l] = this.#e,
            [c, u, d, h] = this.#f();
          return e.set([NaN, NaN, NaN, NaN, (i[0] - s) / a, (i[1] - o) / l, NaN, NaN, NaN, NaN, c, u, NaN, NaN, NaN, NaN, d, h, NaN, NaN, NaN, NaN, (r[0] - s) / a, (r[1] - o) / l], n), n + 24;
        }
      }, pwc = class extends d_ {
        #e;
        #t = new Float32Array(4);
        #i;
        #n;
        #r;
        #s;
        #o;
        constructor(t, e, n, i, r, s) {
          super(), this.#o = t, this.#r = e, this.#e = n, this.#s = i, this.#i = r, this.#n = s, this.firstPoint = [NaN, NaN], this.lastPoint = [NaN, NaN], this.#a(s);
          const [o, a, l, c] = this.#t;
          for (let u = 0, d = t.length; u < d; u += 2) t[u] = (t[u] - o) / l, t[u + 1] = (t[u + 1] - a) / c;
          for (let u = 0, d = e.length; u < d; u += 2) e[u] = (e[u] - o) / l, e[u + 1] = (e[u + 1] - a) / c;
        }
        toSVGPath() {
          const t = [`M${this.#o[4]} ${this.#o[5]}`];
          for (let e = 6, n = this.#o.length; e < n; e += 6) isNaN(this.#o[e]) ? t.push(`L${this.#o[e + 4]} ${this.#o[e + 5]}`) : t.push(`C${this.#o[e]} ${this.#o[e + 1]} ${this.#o[e + 2]} ${this.#o[e + 3]} ${this.#o[e + 4]} ${this.#o[e + 5]}`);
          return t.push("Z"), t.join(" ");
        }
        serialize([t, e, n, i], r) {
          const s = n - t,
            o = i - e;
          let a, l;
          switch (r) {
            case 0:
              a = d_._rescale(this.#o, t, i, s, -o), l = d_._rescale(this.#r, t, i, s, -o);
              break;
            case 90:
              a = d_._rescaleAndSwap(this.#o, t, e, s, o), l = d_._rescaleAndSwap(this.#r, t, e, s, o);
              break;
            case 180:
              a = d_._rescale(this.#o, n, e, -s, o), l = d_._rescale(this.#r, n, e, -s, o);
              break;
            case 270:
              a = d_._rescaleAndSwap(this.#o, n, i, -s, -o), l = d_._rescaleAndSwap(this.#r, n, i, -s, -o);
          }
          return {
            outline: Array.from(a),
            points: [Array.from(l)]
          };
        }
        #a(t) {
          const e = this.#o;
          let n = e[4],
            i = e[5];
          const r = [n, i, n, i];
          let s = n,
            o = i,
            a = n,
            l = i;
          const c = t ? Math.max : Math.min,
            u = new Float32Array(4);
          for (let h = 6, p = e.length; h < p; h += 6) {
            const f = e[h + 4],
              g = e[h + 5];
            isNaN(e[h]) ? (u_.pointBoundingBox(f, g, r), o > g ? (s = f, o = g) : o === g && (s = c(s, f)), l < g ? (a = f, l = g) : l === g && (a = c(a, f))) : (u[0] = u[1] = 1 / 0, u[2] = u[3] = -1 / 0, u_.bezierBoundingBox(n, i, ...e.slice(h, h + 6), u), u_.rectBoundingBox(u[0], u[1], u[2], u[3], r), o > u[1] ? (s = u[0], o = u[1]) : o === u[1] && (s = c(s, u[0])), l < u[3] ? (a = u[2], l = u[3]) : l === u[3] && (a = c(a, u[2]))), n = f, i = g;
          }
          const d = this.#t;
          d[0] = r[0] - this.#i, d[1] = r[1] - this.#i, d[2] = r[2] - r[0] + 2 * this.#i, d[3] = r[3] - r[1] + 2 * this.#i, this.firstPoint = [s, o], this.lastPoint = [a, l];
        }
        get box() {
          return this.#t;
        }
        newOutliner(t, e, n, i, r, s = 0) {
          return new hwc(t, e, n, i, r, s);
        }
        getNewOutline(t, e) {
          const [n, i, r, s] = this.#t,
            [o, a, l, c] = this.#e,
            u = r * l,
            d = s * c,
            h = n * l + o,
            p = i * c + a,
            f = this.newOutliner({
              x: this.#r[0] * u + h,
              y: this.#r[1] * d + p
            }, this.#e, this.#s, t, this.#n, e ?? this.#i);
          for (let g = 2; g < this.#r.length; g += 2) f.add({
            x: this.#r[g] * u + h,
            y: this.#r[g + 1] * d + p
          });
          return f.getOutlines();
        }
      }, JBs = class {
        #e;
        #t;
        #i;
        #n = [];
        #r = [];
        constructor(t, e = 0, n = 0, i = !0) {
          const r = [1 / 0, 1 / 0, -1 / 0, -1 / 0],
            s = 10 ** -4;
          for (const {
            x: f,
            y: g,
            width: _,
            height: b
          } of t) {
            const y = Math.floor((f - e) / s) * s,
              S = Math.ceil((f + _ + e) / s) * s,
              k = Math.floor((g - e) / s) * s,
              w = Math.ceil((g + b + e) / s) * s,
              T = [y, k, w, !0],
              I = [S, k, w, !1];
            this.#n.push(T, I), u_.rectBoundingBox(y, k, S, w, r);
          }
          const o = r[2] - r[0] + 2 * n,
            a = r[3] - r[1] + 2 * n,
            l = r[0] - n,
            c = r[1] - n;
          let u = i ? -1 / 0 : 1 / 0,
            d = 1 / 0;
          const h = this.#n.at(i ? -1 : -2),
            p = [h[0], h[2]];
          for (const f of this.#n) {
            const [g, _, b, y] = f;
            !y && i ? _ < d ? (d = _, u = g) : _ === d && (u = Math.max(u, g)) : y && !i && (_ < d ? (d = _, u = g) : _ === d && (u = Math.min(u, g))), f[0] = (g - l) / o, f[1] = (_ - c) / a, f[2] = (b - c) / a;
          }
          this.#e = new Float32Array([l, c, o, a]), this.#t = [u, d], this.#i = p;
        }
        getOutlines() {
          this.#n.sort((e, n) => e[0] - n[0] || e[1] - n[1] || e[2] - n[2]);
          const t = [];
          for (const e of this.#n) e[3] ? (t.push(...this.#l(e)), this.#a(e)) : (this.#c(e), t.push(...this.#l(e)));
          return this.#s(t);
        }
        #s(t) {
          const e = [],
            n = new Set();
          for (const s of t) {
            const [o, a, l] = s;
            e.push([o, a, s], [o, l, s]);
          }
          e.sort((s, o) => s[1] - o[1] || s[0] - o[0]);
          for (let s = 0, o = e.length; s < o; s += 2) {
            const a = e[s][2],
              l = e[s + 1][2];
            a.push(l), l.push(a), n.add(a), n.add(l);
          }
          const i = [];
          let r;
          for (; n.size > 0;) {
            const s = n.values().next().value;
            let [o, a, l, c, u] = s;
            n.delete(s);
            let d = o,
              h = a;
            for (r = [o, l], i.push(r);;) {
              let p;
              if (n.has(c)) p = c;else {
                if (!n.has(u)) break;
                p = u;
              }
              n.delete(p), [o, a, l, c, u] = p, d !== o && (r.push(d, h, o, h === a ? a : l), d = o), h = h === a ? l : a;
            }
            r.push(d, h);
          }
          return new u0_(i, this.#e, this.#t, this.#i);
        }
        #o(t) {
          const e = this.#r;
          let n = 0,
            i = e.length - 1;
          for (; n <= i;) {
            const r = n + i >> 1,
              s = e[r][0];
            if (s === t) return r;
            s < t ? n = r + 1 : i = r - 1;
          }
          return i + 1;
        }
        #a([, t, e]) {
          const n = this.#o(t);
          this.#r.splice(n, 0, [t, e]);
        }
        #c([, t, e]) {
          const n = this.#o(t);
          for (let i = n; i < this.#r.length; i++) {
            const [r, s] = this.#r[i];
            if (r !== t) break;
            if (r === t && s === e) {
              this.#r.splice(i, 1);
              return;
            }
          }
          for (let i = n - 1; i >= 0; i--) {
            const [r, s] = this.#r[i];
            if (r !== t) break;
            if (r === t && s === e) {
              this.#r.splice(i, 1);
              return;
            }
          }
        }
        #l(t) {
          const [e, n, i] = t,
            r = [[e, n, i]],
            s = this.#o(i);
          for (let o = 0; o < s; o++) {
            const [a, l] = this.#r[o];
            for (let c = 0, u = r.length; c < u; c++) {
              const [, d, h] = r[c];
              if (!(l <= d || h <= a)) if (d >= a) {
                if (h > l) r[c][1] = l;else {
                  if (u === 1) return [];
                  r.splice(c, 1), c--, u--;
                }
              } else r[c][2] = a, h > l && r.push([e, l, h]);
            }
          }
          return r;
        }
      }, u0_ = class extends d_ {
        #e;
        #t;
        constructor(t, e, n, i) {
          super(), this.#t = t, this.#e = e, this.firstPoint = n, this.lastPoint = i;
        }
        toSVGPath() {
          const t = [];
          for (const e of this.#t) {
            let [n, i] = e;
            t.push(`M${n} ${i}`);
            for (let r = 2; r < e.length; r += 2) {
              const s = e[r],
                o = e[r + 1];
              s === n ? (t.push(`V${o}`), i = o) : o === i && (t.push(`H${s}`), n = s);
            }
            t.push("Z");
          }
          return t.join(" ");
        }
        serialize([t, e, n, i], r) {
          const s = [],
            o = n - t,
            a = i - e;
          for (const l of this.#t) {
            const c = new Array(l.length);
            for (let u = 0; u < l.length; u += 2) c[u] = t + l[u] * o, c[u + 1] = i - l[u + 1] * a;
            s.push(c);
          }
          return s;
        }
        get box() {
          return this.#e;
        }
        get classNamesForOutlining() {
          return ["highlightOutline"];
        }
      }, e7s = class extends hwc {
        newFreeDrawOutline(t, e, n, i, r, s) {
          return new d0_(t, e, n, i, r, s);
        }
      }, d0_ = class extends pwc {
        newOutliner(t, e, n, i, r, s = 0) {
          return new e7s(t, e, n, i, r, s);
        }
      }