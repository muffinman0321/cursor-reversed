u9 = class f3 {
        #e = null;
        #t = null;
        #i = null;
        #n = null;
        #r = null;
        #s = !1;
        #o = null;
        #a = "";
        #c = null;
        #l = null;
        #h = null;
        #d = null;
        #p = null;
        #g = "";
        #m = !1;
        #u = null;
        #f = !1;
        #v = !1;
        #b = !1;
        #_ = null;
        #C = 0;
        #k = 0;
        #y = null;
        #E = null;
        isSelected = !1;
        _isCopy = !1;
        _editToolbar = null;
        _initialOptions = Object.create(null);
        _initialData = null;
        _isVisible = !0;
        _uiManager = null;
        _focusEventsAllowed = !0;
        static _l10n = null;
        static _l10nResizer = null;
        #w = !1;
        #T = f3._zIndex++;
        static _borderLineWidth = -1;
        static _colorManager = new zS_();
        static _zIndex = 1;
        static _telemetryTimeout = 1e3;
        static get _resizerKeyboardManager() {
          const e = f3.prototype._resizeWithKeyboard,
            n = bnn.TRANSLATE_SMALL,
            i = bnn.TRANSLATE_BIG;
          return nE(this, "_resizerKeyboardManager", new I9n([[["ArrowLeft", "mac+ArrowLeft"], e, {
            args: [-n, 0]
          }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], e, {
            args: [-i, 0]
          }], [["ArrowRight", "mac+ArrowRight"], e, {
            args: [n, 0]
          }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], e, {
            args: [i, 0]
          }], [["ArrowUp", "mac+ArrowUp"], e, {
            args: [0, -n]
          }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], e, {
            args: [0, -i]
          }], [["ArrowDown", "mac+ArrowDown"], e, {
            args: [0, n]
          }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], e, {
            args: [0, i]
          }], [["Escape", "mac+Escape"], f3.prototype._stopResizingWithKeyboard]]));
        }
        constructor(e) {
          this.parent = e.parent, this.id = e.id, this.width = this.height = null, this.pageIndex = e.parent.pageIndex, this.name = e.name, this.div = null, this._uiManager = e.uiManager, this.annotationElementId = null, this._willKeepAspectRatio = !1, this._initialOptions.isCentered = e.isCentered, this._structTreeParentId = null, this.annotationElementId = e.annotationElementId || null, this.creationDate = e.creationDate || new Date(), this.modificationDate = e.modificationDate || null;
          const {
            rotation: n,
            rawDims: {
              pageWidth: i,
              pageHeight: r,
              pageX: s,
              pageY: o
            }
          } = this.parent.viewport;
          this.rotation = n, this.pageRotation = (360 + n - this._uiManager.viewParameters.rotation) % 360, this.pageDimensions = [i, r], this.pageTranslation = [s, o];
          const [a, l] = this.parentDimensions;
          this.x = e.x / a, this.y = e.y / l, this.isAttachedToDOM = !1, this.deleted = !1;
        }
        get editorType() {
          return Object.getPrototypeOf(this).constructor._type;
        }
        get mode() {
          return Object.getPrototypeOf(this).constructor._editorType;
        }
        static get isDrawer() {
          return !1;
        }
        static get _defaultLineColor() {
          return nE(this, "_defaultLineColor", this._colorManager.getHexCode("CanvasText"));
        }
        static deleteAnnotationElement(e) {
          const n = new VS_({
            id: e.parent.getNextId(),
            parent: e.parent,
            uiManager: e._uiManager
          });
          n.annotationElementId = e.annotationElementId, n.deleted = !0, n._uiManager.addToAnnotationStorage(n);
        }
        static initialize(e, n) {
          if (f3._l10n ??= e, f3._l10nResizer ||= Object.freeze({
            topLeft: "pdfjs-editor-resizer-top-left",
            topMiddle: "pdfjs-editor-resizer-top-middle",
            topRight: "pdfjs-editor-resizer-top-right",
            middleRight: "pdfjs-editor-resizer-middle-right",
            bottomRight: "pdfjs-editor-resizer-bottom-right",
            bottomMiddle: "pdfjs-editor-resizer-bottom-middle",
            bottomLeft: "pdfjs-editor-resizer-bottom-left",
            middleLeft: "pdfjs-editor-resizer-middle-left"
          }), f3._borderLineWidth !== -1) return;
          const i = getComputedStyle(document.documentElement);
          f3._borderLineWidth = parseFloat(i.getPropertyValue("--outline-width")) || 0;
        }
        static updateDefaultParams(e, n) {}
        static get defaultPropertiesToUpdate() {
          return [];
        }
        static isHandlingMimeForPasting(e) {
          return !1;
        }
        static paste(e, n) {
          E5("Not implemented");
        }
        get propertiesToUpdate() {
          return [];
        }
        get _isDraggable() {
          return this.#w;
        }
        set _isDraggable(e) {
          this.#w = e, this.div?.classList.toggle("draggable", e);
        }
        get uid() {
          return this.annotationElementId || this.id;
        }
        get isEnterHandled() {
          return !0;
        }
        center() {
          const [e, n] = this.pageDimensions;
          switch (this.parentRotation) {
            case 90:
              this.x -= this.height * n / (2 * e), this.y += this.width * e / (2 * n);
              break;
            case 180:
              this.x += this.width / 2, this.y += this.height / 2;
              break;
            case 270:
              this.x += this.height * n / (2 * e), this.y -= this.width * e / (2 * n);
              break;
            default:
              this.x -= this.width / 2, this.y -= this.height / 2;
          }
          this.fixAndSetPosition();
        }
        addCommands(e) {
          this._uiManager.addCommands(e);
        }
        get currentLayer() {
          return this._uiManager.currentLayer;
        }
        setInBackground() {
          this.div.style.zIndex = 0;
        }
        setInForeground() {
          this.div.style.zIndex = this.#T;
        }
        setParent(e) {
          e !== null ? (this.pageIndex = e.pageIndex, this.pageDimensions = e.pageDimensions) : (this.#O(), this.#d?.remove(), this.#d = null), this.parent = e;
        }
        focusin(e) {
          this._focusEventsAllowed && (this.#m ? this.#m = !1 : this.parent.setSelected(this));
        }
        focusout(e) {
          if (!this._focusEventsAllowed || !this.isAttachedToDOM) return;
          e.relatedTarget?.closest(`#${this.id}`) || (e.preventDefault(), this.parent?.isMultipleSelection || this.commitOrRemove());
        }
        commitOrRemove() {
          this.isEmpty() ? this.remove() : this.commit();
        }
        commit() {
          this.isInEditMode() && this.addToAnnotationStorage();
        }
        addToAnnotationStorage() {
          this._uiManager.addToAnnotationStorage(this);
        }
        setAt(e, n, i, r) {
          const [s, o] = this.parentDimensions;
          [i, r] = this.screenToPageTranslation(i, r), this.x = (e + i) / s, this.y = (n + r) / o, this.fixAndSetPosition();
        }
        _moveAfterPaste(e, n) {
          const [i, r] = this.parentDimensions;
          this.setAt(e * i, n * r, this.width * i, this.height * r), this._onTranslated();
        }
        #R([e, n], i, r) {
          [i, r] = this.screenToPageTranslation(i, r), this.x += i / e, this.y += r / n, this._onTranslating(this.x, this.y), this.fixAndSetPosition();
        }
        translate(e, n) {
          this.#R(this.parentDimensions, e, n);
        }
        translateInPage(e, n) {
          this.#u ||= [this.x, this.y, this.width, this.height], this.#R(this.pageDimensions, e, n), this.div.scrollIntoView({
            block: "nearest"
          });
        }
        translationDone() {
          this._onTranslated(this.x, this.y);
        }
        drag(e, n) {
          this.#u ||= [this.x, this.y, this.width, this.height];
          const {
            div: i,
            parentDimensions: [r, s]
          } = this;
          if (this.x += e / r, this.y += n / s, this.parent && (this.x < 0 || this.x > 1 || this.y < 0 || this.y > 1)) {
            const {
              x: d,
              y: h
            } = this.div.getBoundingClientRect();
            this.parent.findNewParent(this, d, h) && (this.x -= Math.floor(this.x), this.y -= Math.floor(this.y));
          }
          let {
            x: o,
            y: a
          } = this;
          const [l, c] = this.getBaseTranslation();
          o += l, a += c;
          const {
            style: u
          } = i;
          u.left = `${(100 * o).toFixed(2)}%`, u.top = `${(100 * a).toFixed(2)}%`, this._onTranslating(o, a), i.scrollIntoView({
            block: "nearest"
          });
        }
        _onTranslating(e, n) {}
        _onTranslated(e, n) {}
        get _hasBeenMoved() {
          return !!this.#u && (this.#u[0] !== this.x || this.#u[1] !== this.y);
        }
        get _hasBeenResized() {
          return !!this.#u && (this.#u[2] !== this.width || this.#u[3] !== this.height);
        }
        getBaseTranslation() {
          const [e, n] = this.parentDimensions,
            {
              _borderLineWidth: i
            } = f3,
            r = i / e,
            s = i / n;
          switch (this.rotation) {
            case 90:
              return [-r, s];
            case 180:
              return [r, s];
            case 270:
              return [r, -s];
            default:
              return [-r, -s];
          }
        }
        get _mustFixPosition() {
          return !0;
        }
        fixAndSetPosition(e = this.rotation) {
          const {
            div: {
              style: n
            },
            pageDimensions: [i, r]
          } = this;
          let {
            x: s,
            y: o,
            width: a,
            height: l
          } = this;
          if (a *= i, l *= r, s *= i, o *= r, this._mustFixPosition) switch (e) {
            case 0:
              s = Uce(s, 0, i - a), o = Uce(o, 0, r - l);
              break;
            case 90:
              s = Uce(s, 0, i - l), o = Uce(o, a, r);
              break;
            case 180:
              s = Uce(s, a, i), o = Uce(o, l, r);
              break;
            case 270:
              s = Uce(s, l, i), o = Uce(o, 0, r - a);
          }
          this.x = s /= i, this.y = o /= r;
          const [c, u] = this.getBaseTranslation();
          s += c, o += u, n.left = `${(100 * s).toFixed(2)}%`, n.top = `${(100 * o).toFixed(2)}%`, this.moveInDOM();
        }
        static #x(e, n, i) {
          switch (i) {
            case 90:
              return [n, -e];
            case 180:
              return [-e, -n];
            case 270:
              return [-n, e];
            default:
              return [e, n];
          }
        }
        screenToPageTranslation(e, n) {
          return f3.#x(e, n, this.parentRotation);
        }
        pageTranslationToScreen(e, n) {
          return f3.#x(e, n, 360 - this.parentRotation);
        }
        #A(e) {
          switch (e) {
            case 90:
              {
                const [n, i] = this.pageDimensions;
                return [0, -n / i, i / n, 0];
              }
            case 180:
              return [-1, 0, 0, -1];
            case 270:
              {
                const [n, i] = this.pageDimensions;
                return [0, n / i, -i / n, 0];
              }
            default:
              return [1, 0, 0, 1];
          }
        }
        get parentScale() {
          return this._uiManager.viewParameters.realScale;
        }
        get parentRotation() {
          return (this._uiManager.viewParameters.rotation + this.pageRotation) % 360;
        }
        get parentDimensions() {
          const {
            parentScale: e,
            pageDimensions: [n, i]
          } = this;
          return [n * e, i * e];
        }
        setDims() {
          const {
            div: {
              style: e
            },
            width: n,
            height: i
          } = this;
          e.width = `${(100 * n).toFixed(2)}%`, e.height = `${(100 * i).toFixed(2)}%`;
        }
        getInitialTranslation() {
          return [0, 0];
        }
        #F() {
          if (this.#c) return;
          this.#c = document.createElement("div"), this.#c.classList.add("resizers");
          const e = this._willKeepAspectRatio ? ["topLeft", "topRight", "bottomRight", "bottomLeft"] : ["topLeft", "topMiddle", "topRight", "middleRight", "bottomRight", "bottomMiddle", "bottomLeft", "middleLeft"],
            n = this._uiManager._signal;
          for (const i of e) {
            const r = document.createElement("div");
            this.#c.append(r), r.classList.add("resizer", i), r.setAttribute("data-resizer-name", i), r.addEventListener("pointerdown", this.#M.bind(this, i), {
              signal: n
            }), r.addEventListener("contextmenu", AEe, {
              signal: n
            }), r.tabIndex = -1;
          }
          this.div.prepend(this.#c);
        }
        #M(e, n) {
          n.preventDefault();
          const {
            isMac: i
          } = sQ.platform;
          if (n.button !== 0 || n.ctrlKey && i) return;
          this.#i?.toggle(!1);
          const r = this._isDraggable;
          this._isDraggable = !1, this.#l = [n.screenX, n.screenY];
          const s = new AbortController(),
            o = this._uiManager.combinedSignal(s);
          this.parent.togglePointerEvents(!1), window.addEventListener("pointermove", this.#L.bind(this, e), {
            passive: !0,
            capture: !0,
            signal: o
          }), window.addEventListener("touchmove", RU, {
            passive: !1,
            signal: o
          }), window.addEventListener("contextmenu", AEe, {
            signal: o
          }), this.#h = {
            savedX: this.x,
            savedY: this.y,
            savedWidth: this.width,
            savedHeight: this.height
          };
          const a = this.parent.div.style.cursor,
            l = this.div.style.cursor;
          this.div.style.cursor = this.parent.div.style.cursor = window.getComputedStyle(n.target).cursor;
          const c = () => {
            s.abort(), this.parent.togglePointerEvents(!0), this.#i?.toggle(!0), this._isDraggable = r, this.parent.div.style.cursor = a, this.div.style.cursor = l, this.#B();
          };
          window.addEventListener("pointerup", c, {
            signal: o
          }), window.addEventListener("blur", c, {
            signal: o
          });
        }
        #N(e, n, i, r) {
          this.width = i, this.height = r, this.x = e, this.y = n, this.setDims(), this.fixAndSetPosition(), this._onResized();
        }
        _onResized() {}
        #B() {
          if (!this.#h) return;
          const {
            savedX: e,
            savedY: n,
            savedWidth: i,
            savedHeight: r
          } = this.#h;
          this.#h = null;
          const s = this.x,
            o = this.y,
            a = this.width,
            l = this.height;
          s === e && o === n && a === i && l === r || this.addCommands({
            cmd: this.#N.bind(this, s, o, a, l),
            undo: this.#N.bind(this, e, n, i, r),
            mustExec: !0
          });
        }
        static _round(e) {
          return Math.round(1e4 * e) / 1e4;
        }
        #L(e, n) {
          const [i, r] = this.parentDimensions,
            s = this.x,
            o = this.y,
            a = this.width,
            l = this.height,
            c = f3.MIN_SIZE / i,
            u = f3.MIN_SIZE / r,
            d = this.#A(this.rotation),
            h = (W, z) => [d[0] * W + d[2] * z, d[1] * W + d[3] * z],
            p = this.#A(360 - this.rotation);
          let f,
            g,
            _ = !1,
            b = !1;
          switch (e) {
            case "topLeft":
              _ = !0, f = (W, z) => [0, 0], g = (W, z) => [W, z];
              break;
            case "topMiddle":
              f = (W, z) => [W / 2, 0], g = (W, z) => [W / 2, z];
              break;
            case "topRight":
              _ = !0, f = (W, z) => [W, 0], g = (W, z) => [0, z];
              break;
            case "middleRight":
              b = !0, f = (W, z) => [W, z / 2], g = (W, z) => [0, z / 2];
              break;
            case "bottomRight":
              _ = !0, f = (W, z) => [W, z], g = (W, z) => [0, 0];
              break;
            case "bottomMiddle":
              f = (W, z) => [W / 2, z], g = (W, z) => [W / 2, 0];
              break;
            case "bottomLeft":
              _ = !0, f = (W, z) => [0, z], g = (W, z) => [W, 0];
              break;
            case "middleLeft":
              b = !0, f = (W, z) => [0, z / 2], g = (W, z) => [W, z / 2];
          }
          const y = f(a, l),
            S = g(a, l);
          let k = h(...S);
          const w = f3._round(s + k[0]),
            T = f3._round(o + k[1]);
          let I,
            A,
            P = 1,
            M = 1;
          if (n.fromKeyboard) ({
            deltaX: I,
            deltaY: A
          } = n);else {
            const {
                screenX: W,
                screenY: z
              } = n,
              [K, G] = this.#l;
            [I, A] = this.screenToPageTranslation(W - K, z - G), this.#l[0] = W, this.#l[1] = z;
          }
          [I, A] = (N = I / i, O = A / r, [p[0] * N + p[2] * O, p[1] * N + p[3] * O]);
          var N, O;
          if (_) {
            const W = Math.hypot(a, l);
            P = M = Math.max(Math.min(Math.hypot(S[0] - y[0] - I, S[1] - y[1] - A) / W, 1 / a, 1 / l), c / a, u / l);
          } else b ? P = Uce(Math.abs(S[0] - y[0] - I), c, 1) / a : M = Uce(Math.abs(S[1] - y[1] - A), u, 1) / l;
          const U = f3._round(a * P),
            j = f3._round(l * M);
          k = h(...g(U, j));
          const $ = w - k[0],
            H = T - k[1];
          this.#u ||= [this.x, this.y, this.width, this.height], this.width = U, this.height = j, this.x = $, this.y = H, this.setDims(), this.fixAndSetPosition(), this._onResizing();
        }
        _onResizing() {}
        altTextFinish() {
          this.#i?.finish();
        }
        get toolbarButtons() {
          return null;
        }
        async addEditToolbar() {
          if (this._editToolbar || this.#v) return this._editToolbar;
          this._editToolbar = new $S_(this), this.div.append(this._editToolbar.render());
          const {
            toolbarButtons: e
          } = this;
          if (e) for (const [n, i] of e) await this._editToolbar.addButton(n, i);
          return this.hasComment || this._editToolbar.addButton("comment", this.addCommentButton()), this._editToolbar.addButton("delete"), this._editToolbar;
        }
        addCommentButtonInToolbar() {
          this._editToolbar?.addButtonBefore("comment", this.addCommentButton(), ".deleteButton");
        }
        removeCommentButtonFromToolbar() {
          this._editToolbar?.removeButton("comment");
        }
        removeEditToolbar() {
          this._editToolbar?.remove(), this._editToolbar = null, this.#i?.destroy();
        }
        addContainer(e) {
          const n = this._editToolbar?.div;
          n ? n.before(e) : this.div.append(e);
        }
        getClientDimensions() {
          return this.div.getBoundingClientRect();
        }
        createAltText() {
          return this.#i || (E0c.initialize(f3._l10n), this.#i = new E0c(this), this.#e && (this.#i.data = this.#e, this.#e = null)), this.#i;
        }
        get altTextData() {
          return this.#i?.data;
        }
        set altTextData(e) {
          this.#i && (this.#i.data = e);
        }
        get guessedAltText() {
          return this.#i?.guessedText;
        }
        async setGuessedAltText(e) {
          await this.#i?.setGuessedText(e);
        }
        serializeAltText(e) {
          return this.#i?.serialize(e);
        }
        hasAltText() {
          return !!this.#i && !this.#i.isEmpty();
        }
        hasAltTextData() {
          return this.#i?.hasData() ?? !1;
        }
        focusCommentButton() {
          this.#n?.focusButton();
        }
        addCommentButton() {
          return this.#n ||= new Lji(this);
        }
        addStandaloneCommentButton() {
          this.#r ? this._uiManager.isEditingMode() && this.#r.classList.remove("hidden") : this.hasComment && (this.#r = this.#n.renderForStandalone(), this.div.append(this.#r));
        }
        removeStandaloneCommentButton() {
          this.#n.removeStandaloneCommentButton(), this.#r = null;
        }
        hideStandaloneCommentButton() {
          this.#r?.classList.add("hidden");
        }
        get comment() {
          const {
            data: {
              richText: e,
              text: n,
              date: i,
              deleted: r
            }
          } = this.#n;
          return {
            text: n,
            richText: e,
            date: i,
            deleted: r,
            color: this.getNonHCMColor(),
            opacity: this.opacity ?? 1
          };
        }
        set comment(e) {
          this.#n ||= new Lji(this), this.#n.data = e, this.hasComment ? (this.removeCommentButtonFromToolbar(), this.addStandaloneCommentButton(), this._uiManager.updateComment(this)) : (this.addCommentButtonInToolbar(), this.removeStandaloneCommentButton(), this._uiManager.removeComment(this));
        }
        setCommentData({
          comment: e,
          popupRef: n,
          richText: i
        }) {
          if (!n || (this.#n ||= new Lji(this), this.#n.setInitialText(e, i), !this.annotationElementId)) return;
          const r = this._uiManager.getAndRemoveDataFromAnnotationStorage(this.annotationElementId);
          r && this.updateFromAnnotationLayer(r);
        }
        get hasEditedComment() {
          return this.#n?.hasBeenEdited();
        }
        get hasDeletedComment() {
          return this.#n?.isDeleted();
        }
        get hasComment() {
          return !!this.#n && !this.#n.isEmpty() && !this.#n.isDeleted();
        }
        async editComment(e) {
          this.#n ||= new Lji(this), this.#n.edit(e);
        }
        toggleComment(e, n = void 0) {
          this.hasComment && this._uiManager.toggleComment(this, e, n);
        }
        setSelectedCommentButton(e) {
          this.#n.setSelectedButton(e);
        }
        addComment(e) {
          if (this.hasEditedComment) {
            const [,,, r] = e.rect,
              [s] = this.pageDimensions,
              [o] = this.pageTranslation,
              a = o + s + 1,
              l = r - 100,
              c = a + 180;
            e.popup = {
              contents: this.comment.text,
              deleted: this.comment.deleted,
              rect: [a, l, c, r]
            };
          }
        }
        updateFromAnnotationLayer({
          popup: {
            contents: e,
            deleted: n
          }
        }) {
          this.#n.data = n ? null : e;
        }
        get parentBoundingClientRect() {
          return this.parent.boundingClientRect;
        }
        render() {
          const e = this.div = document.createElement("div");
          e.setAttribute("data-editor-rotation", (360 - this.rotation) % 360), e.className = this.name, e.setAttribute("id", this.id), e.tabIndex = this.#s ? -1 : 0, e.setAttribute("role", "application"), this.defaultL10nId && e.setAttribute("data-l10n-id", this.defaultL10nId), this._isVisible || e.classList.add("hidden"), this.setInForeground(), this.#$();
          const [n, i] = this.parentDimensions;
          this.parentRotation % 180 != 0 && (e.style.maxWidth = `${(100 * i / n).toFixed(2)}%`, e.style.maxHeight = `${(100 * n / i).toFixed(2)}%`);
          const [r, s] = this.getInitialTranslation();
          return this.translate(r, s), dS_(this, e, ["keydown", "pointerdown", "dblclick"]), this.isResizable && this._uiManager._supportsPinchToZoom && (this.#E ||= new FBs({
            container: e,
            isPinchingDisabled: () => !this.isSelected,
            onPinchStart: this.#G.bind(this),
            onPinching: this.#I.bind(this),
            onPinchEnd: this.#S.bind(this),
            signal: this._uiManager._signal
          })), this.addStandaloneCommentButton(), this._uiManager._editorUndoBar?.hide(), e;
        }
        #G() {
          this.#h = {
            savedX: this.x,
            savedY: this.y,
            savedWidth: this.width,
            savedHeight: this.height
          }, this.#i?.toggle(!1), this.parent.togglePointerEvents(!1);
        }
        #I(e, n, i) {
          let r = i / n * .7 + 1 - .7;
          if (r === 1) return;
          const s = this.#A(this.rotation),
            o = (w, T) => [s[0] * w + s[2] * T, s[1] * w + s[3] * T],
            [a, l] = this.parentDimensions,
            c = this.x,
            u = this.y,
            d = this.width,
            h = this.height,
            p = f3.MIN_SIZE / a,
            f = f3.MIN_SIZE / l;
          r = Math.max(Math.min(r, 1 / d, 1 / h), p / d, f / h);
          const g = f3._round(d * r),
            _ = f3._round(h * r);
          if (g === d && _ === h) return;
          this.#u ||= [c, u, d, h];
          const b = o(d / 2, h / 2),
            y = f3._round(c + b[0]),
            S = f3._round(u + b[1]),
            k = o(g / 2, _ / 2);
          this.x = y - k[0], this.y = S - k[1], this.width = g, this.height = _, this.setDims(), this.fixAndSetPosition(), this._onResizing();
        }
        #S() {
          this.#i?.toggle(!0), this.parent.togglePointerEvents(!0), this.#B();
        }
        pointerdown(e) {
          const {
            isMac: n
          } = sQ.platform;
          e.button !== 0 || e.ctrlKey && n ? e.preventDefault() : (this.#m = !0, this._isDraggable ? this.#U(e) : this.#D(e));
        }
        #D(e) {
          const {
            isMac: n
          } = sQ.platform;
          e.ctrlKey && !n || e.shiftKey || e.metaKey && n ? this.parent.toggleSelected(this) : this.parent.setSelected(this);
        }
        #U(e) {
          const {
            isSelected: n
          } = this;
          this._uiManager.setUpDragSession();
          let i = !1;
          const r = new AbortController(),
            s = this._uiManager.combinedSignal(r),
            o = {
              capture: !0,
              passive: !1,
              signal: s
            },
            a = c => {
              r.abort(), this.#o = null, this.#m = !1, this._uiManager.endDragSession() || this.#D(c), i && this._onStopDragging();
            };
          n && (this.#C = e.clientX, this.#k = e.clientY, this.#o = e.pointerId, this.#a = e.pointerType, window.addEventListener("pointermove", c => {
            i || (i = !0, this._uiManager.toggleComment(this, !0, !1), this._onStartDragging());
            const {
              clientX: u,
              clientY: d,
              pointerId: h
            } = c;
            if (h !== this.#o) {
              RU(c);
              return;
            }
            const [p, f] = this.screenToPageTranslation(u - this.#C, d - this.#k);
            this.#C = u, this.#k = d, this._uiManager.dragSelectedEditors(p, f);
          }, o), window.addEventListener("touchmove", RU, o), window.addEventListener("pointerdown", c => {
            c.pointerType === this.#a && (this.#E || c.isPrimary) && a(c), RU(c);
          }, o));
          const l = c => {
            this.#o && this.#o !== c.pointerId ? RU(c) : a(c);
          };
          window.addEventListener("pointerup", l, {
            signal: s
          }), window.addEventListener("blur", l, {
            signal: s
          });
        }
        _onStartDragging() {}
        _onStopDragging() {}
        moveInDOM() {
          this.#_ && clearTimeout(this.#_), this.#_ = setTimeout(() => {
            this.#_ = null, this.parent?.moveEditorInDOM(this);
          }, 0);
        }
        _setParentAndPosition(e, n, i) {
          e.changeParent(this), this.x = n, this.y = i, this.fixAndSetPosition(), this._onTranslated();
        }
        getRect(e, n, i = this.rotation) {
          const r = this.parentScale,
            [s, o] = this.pageDimensions,
            [a, l] = this.pageTranslation,
            c = e / r,
            u = n / r,
            d = this.x * s,
            h = this.y * o,
            p = this.width * s,
            f = this.height * o;
          switch (i) {
            case 0:
              return [d + c + a, o - h - u - f + l, d + c + p + a, o - h - u + l];
            case 90:
              return [d + u + a, o - h + c + l, d + u + f + a, o - h + c + p + l];
            case 180:
              return [d - c - p + a, o - h + u + l, d - c + a, o - h + u + f + l];
            case 270:
              return [d - u - f + a, o - h - c - p + l, d - u + a, o - h - c + l];
            default:
              throw new Error("Invalid rotation");
          }
        }
        getRectInCurrentCoords(e, n) {
          const [i, r, s, o] = e,
            a = s - i,
            l = o - r;
          switch (this.rotation) {
            case 0:
              return [i, n - o, a, l];
            case 90:
              return [i, n - r, l, a];
            case 180:
              return [s, n - r, a, l];
            case 270:
              return [s, n - o, l, a];
            default:
              throw new Error("Invalid rotation");
          }
        }
        getPDFRect() {
          return this.getRect(0, 0);
        }
        getNonHCMColor() {
          return this.color && f3._colorManager.convert(this._uiManager.getNonHCMColor(this.color));
        }
        onUpdatedColor() {
          this.#n?.onUpdatedColor();
        }
        getData() {
          const {
            comment: {
              text: e,
              color: n,
              date: i,
              opacity: r,
              deleted: s,
              richText: o
            },
            uid: a,
            pageIndex: l,
            creationDate: c,
            modificationDate: u
          } = this;
          return {
            id: a,
            pageIndex: l,
            rect: this.getPDFRect(),
            richText: o,
            contentsObj: {
              str: e
            },
            creationDate: c,
            modificationDate: i || u,
            popupRef: !s,
            color: n,
            opacity: r
          };
        }
        onceAdded(e) {}
        isEmpty() {
          return !1;
        }
        enableEditMode() {
          return this.isInEditMode() ? !1 : (this.parent.setEditingState(!1), this.#v = !0, !0);
        }
        disableEditMode() {
          return this.isInEditMode() ? (this.parent.setEditingState(!0), this.#v = !1, !0) : !1;
        }
        isInEditMode() {
          return this.#v;
        }
        shouldGetKeyboardEvents() {
          return this.#b;
        }
        needsToBeRebuilt() {
          return this.div && !this.isAttachedToDOM;
        }
        get isOnScreen() {
          const {
              top: e,
              left: n,
              bottom: i,
              right: r
            } = this.getClientDimensions(),
            {
              innerHeight: s,
              innerWidth: o
            } = window;
          return n < o && r > 0 && e < s && i > 0;
        }
        #$() {
          if (this.#p || !this.div) return;
          this.#p = new AbortController();
          const e = this._uiManager.combinedSignal(this.#p);
          this.div.addEventListener("focusin", this.focusin.bind(this), {
            signal: e
          }), this.div.addEventListener("focusout", this.focusout.bind(this), {
            signal: e
          });
        }
        rebuild() {
          this.#$();
        }
        rotate(e) {}
        resize() {}
        serializeDeleted() {
          return {
            id: this.annotationElementId,
            deleted: !0,
            pageIndex: this.pageIndex,
            popupRef: this._initialData?.popupRef || ""
          };
        }
        serialize(e = !1, n = null) {
          return {
            annotationType: this.mode,
            pageIndex: this.pageIndex,
            rect: this.getPDFRect(),
            rotation: this.rotation,
            structTreeParentId: this._structTreeParentId,
            popupRef: this._initialData?.popupRef || ""
          };
        }
        static async deserialize(e, n, i) {
          const r = new this.prototype.constructor({
            parent: n,
            id: n.getNextId(),
            uiManager: i,
            annotationElementId: e.annotationElementId,
            creationDate: e.creationDate,
            modificationDate: e.modificationDate
          });
          r.rotation = e.rotation, r.#e = e.accessibilityData, r._isCopy = e.isCopy || !1;
          const [s, o] = r.pageDimensions,
            [a, l, c, u] = r.getRectInCurrentCoords(e.rect, o);
          return r.x = a / s, r.y = l / o, r.width = c / s, r.height = u / o, r;
        }
        get hasBeenModified() {
          return !!this.annotationElementId && (this.deleted || this.serialize() !== null);
        }
        remove() {
          if (this.#p?.abort(), this.#p = null, this.isEmpty() || this.commit(), this.parent ? this.parent.remove(this) : this._uiManager.removeEditor(this), this.#_ && (clearTimeout(this.#_), this.#_ = null), this.#O(), this.removeEditToolbar(), this.#y) {
            for (const e of this.#y.values()) clearTimeout(e);
            this.#y = null;
          }
          this.parent = null, this.#E?.destroy(), this.#E = null;
        }
        get isResizable() {
          return !1;
        }
        makeResizable() {
          this.isResizable && (this.#F(), this.#c.classList.remove("hidden"));
        }
        get toolbarPosition() {
          return null;
        }
        get commentButtonPosition() {
          return this._uiManager.direction === "ltr" ? [1, 0] : [0, 0];
        }
        get commentButtonPositionInPage() {
          const {
              commentButtonPosition: [e, n]
            } = this,
            [i, r, s, o] = this.getPDFRect();
          return [f3._round(i + (s - i) * e), f3._round(r + (o - r) * (1 - n))];
        }
        get commentButtonColor() {
          return this._uiManager.makeCommentColor(this.getNonHCMColor(), this.opacity);
        }
        get commentPopupPosition() {
          return this.#n.commentPopupPositionInLayer;
        }
        set commentPopupPosition(e) {
          this.#n.commentPopupPositionInLayer = e;
        }
        hasDefaultPopupPosition() {
          return this.#n.hasDefaultPopupPosition();
        }
        get commentButtonWidth() {
          return this.#n.commentButtonWidth;
        }
        get elementBeforePopup() {
          return this.div;
        }
        setCommentButtonStates(e) {
          this.#n.setCommentButtonStates(e);
        }
        keydown(e) {
          if (!this.isResizable || e.target !== this.div || e.key !== "Enter") return;
          this._uiManager.setSelected(this), this.#h = {
            savedX: this.x,
            savedY: this.y,
            savedWidth: this.width,
            savedHeight: this.height
          };
          const n = this.#c.children;
          if (!this.#t) {
            this.#t = Array.from(n);
            const o = this.#V.bind(this),
              a = this.#z.bind(this),
              l = this._uiManager._signal;
            for (const c of this.#t) {
              const u = c.getAttribute("data-resizer-name");
              c.setAttribute("role", "spinbutton"), c.addEventListener("keydown", o, {
                signal: l
              }), c.addEventListener("blur", a, {
                signal: l
              }), c.addEventListener("focus", this.#K.bind(this, u), {
                signal: l
              }), c.setAttribute("data-l10n-id", f3._l10nResizer[u]);
            }
          }
          const i = this.#t[0];
          let r = 0;
          for (const o of n) {
            if (o === i) break;
            r++;
          }
          const s = (360 - this.rotation + this.parentRotation) % 360 / 90 * (this.#t.length / 4);
          if (s !== r) {
            if (s < r) for (let a = 0; a < r - s; a++) this.#c.append(this.#c.firstChild);else if (s > r) for (let a = 0; a < s - r; a++) this.#c.firstChild.before(this.#c.lastChild);
            let o = 0;
            for (const a of n) {
              const l = this.#t[o++].getAttribute("data-resizer-name");
              a.setAttribute("data-l10n-id", f3._l10nResizer[l]);
            }
          }
          this.#H(0), this.#b = !0, this.#c.firstChild.focus({
            focusVisible: !0
          }), e.preventDefault(), e.stopImmediatePropagation();
        }
        #V(e) {
          f3._resizerKeyboardManager.exec(this, e);
        }
        #z(e) {
          this.#b && e.relatedTarget?.parentNode !== this.#c && this.#O();
        }
        #K(e) {
          this.#g = this.#b ? e : "";
        }
        #H(e) {
          if (this.#t) for (const n of this.#t) n.tabIndex = e;
        }
        _resizeWithKeyboard(e, n) {
          this.#b && this.#L(this.#g, {
            deltaX: e,
            deltaY: n,
            fromKeyboard: !0
          });
        }
        #O() {
          this.#b = !1, this.#H(-1), this.#B();
        }
        _stopResizingWithKeyboard() {
          this.#O(), this.div.focus();
        }
        select() {
          this.isSelected && this._editToolbar ? this._editToolbar.show() : (this.isSelected = !0, this.makeResizable(), this.div?.classList.add("selectedEditor"), this._editToolbar ? (this._editToolbar?.show(), this.#i?.toggleAltTextBadge(!1)) : this.addEditToolbar().then(() => {
            this.div?.classList.contains("selectedEditor") && this._editToolbar?.show();
          }));
        }
        focus() {
          this.div && !this.div.contains(document.activeElement) && setTimeout(() => this.div?.focus({
            preventScroll: !0
          }), 0);
        }
        unselect() {
          this.isSelected && (this.isSelected = !1, this.#c?.classList.add("hidden"), this.div?.classList.remove("selectedEditor"), this.div?.contains(document.activeElement) && this._uiManager.currentLayer.div.focus({
            preventScroll: !0
          }), this._editToolbar?.hide(), this.#i?.toggleAltTextBadge(!0), this.hasComment && this._uiManager.toggleComment(this, !1, !1));
        }
        updateParams(e, n) {}
        disableEditing() {}
        enableEditing() {}
        get canChangeContent() {
          return !1;
        }
        enterInEditMode() {
          this.canChangeContent && (this.enableEditMode(), this.div.focus());
        }
        dblclick(e) {
          e.target.nodeName !== "BUTTON" && (this.enterInEditMode(), this.parent.updateToolbar({
            mode: this.constructor._editorType,
            editId: this.id
          }));
        }
        getElementForAltText() {
          return this.div;
        }
        get contentDiv() {
          return this.div;
        }
        get isEditing() {
          return this.#f;
        }
        set isEditing(e) {
          this.#f = e, this.parent && (e ? (this.parent.setSelected(this), this.parent.setActiveEditor(this)) : this.parent.setActiveEditor(null));
        }
        static get MIN_SIZE() {
          return 16;
        }
        static canCreateNewEmptyEditor() {
          return !0;
        }
        get telemetryInitialData() {
          return {
            action: "added"
          };
        }
        get telemetryFinalData() {
          return null;
        }
        _reportTelemetry(e, n = !1) {
          if (n) {
            this.#y ||= new Map();
            const {
              action: i
            } = e;
            let r = this.#y.get(i);
            r && clearTimeout(r), r = setTimeout(() => {
              this._reportTelemetry(e), this.#y.delete(i), this.#y.size === 0 && (this.#y = null);
            }, f3._telemetryTimeout), this.#y.set(i, r);
            return;
          }
          e.type ||= this.editorType, this._uiManager._eventBus.dispatch("reporttelemetry", {
            source: this,
            details: {
              type: "editing",
              data: e
            }
          });
        }
        show(e = this._isVisible) {
          this.div.classList.toggle("hidden", !e), this._isVisible = e;
        }
        enable() {
          this.div && (this.div.tabIndex = 0), this.#s = !1;
        }
        disable() {
          this.div && (this.div.tabIndex = -1), this.#s = !0;
        }
        updateFakeAnnotationElement(e) {
          this.#d || this.deleted ? this.deleted ? (this.#d.remove(), this.#d = null) : (this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized) && this.#d.updateEdited({
            rect: this.getPDFRect(),
            popup: this.comment
          }) : this.#d = e.addFakeAnnotation(this);
        }
        renderAnnotationElement(e) {
          if (this.deleted) return e.hide(), null;
          let n = e.container.querySelector(".annotationContent");
          if (n) {
            if (n.nodeName === "CANVAS") {
              const i = n;
              n = document.createElement("div"), n.classList.add("annotationContent", this.editorType), i.before(n);
            }
          } else n = document.createElement("div"), n.classList.add("annotationContent", this.editorType), e.container.prepend(n);
          return n;
        }
        resetAnnotationElement(e) {
          const {
            firstChild: n
          } = e.container;
          n?.nodeName === "DIV" && n.classList.contains("annotationContent") && n.remove();
        }
      }