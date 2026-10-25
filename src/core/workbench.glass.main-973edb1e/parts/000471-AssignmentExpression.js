_kh = class extends ukh {
        constructor(t = {}) {
          super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.options = {
            element: typeof document < "u" ? document.createElement("div") : null,
            content: "",
            injectCSS: !0,
            injectNonce: void 0,
            extensions: [],
            autofocus: !1,
            editable: !0,
            textDirection: void 0,
            editorProps: {},
            parseOptions: {},
            coreExtensionOptions: {},
            enableInputRules: !0,
            enablePasteRules: !0,
            enableCoreExtensions: !0,
            enableContentCheck: !1,
            emitContentError: !1,
            onBeforeCreate: () => null,
            onCreate: () => null,
            onMount: () => null,
            onUnmount: () => null,
            onUpdate: () => null,
            onSelectionUpdate: () => null,
            onTransaction: () => null,
            onFocus: () => null,
            onBlur: () => null,
            onDestroy: () => null,
            onContentError: ({
              error: i
            }) => {
              throw i;
            },
            onPaste: () => null,
            onDrop: () => null,
            onDelete: () => null
          }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = {
            getUpdatedPosition: L01,
            createMappablePosition: O01
          }, this.setOptions(t), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", {
            editor: this
          }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({
            event: i,
            slice: r,
            moved: s
          }) => this.options.onDrop(i, r, s)), this.on("paste", ({
            event: i,
            slice: r
          }) => this.options.onPaste(i, r)), this.on("delete", this.options.onDelete);
          const e = this.createDoc(),
            n = x1h(e, this.options.autofocus);
          this.editorState = y_h.create({
            doc: e,
            schema: this.schema,
            selection: n || void 0
          }), this.options.element && this.mount(this.options.element);
        }
        mount(t) {
          if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
          this.createView(t), this.emit("mount", {
            editor: this
          }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
            this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", {
              editor: this
            }), this.isInitialized = !0);
          }, 0);
        }
        unmount() {
          if (this.editorView) {
            const t = this.editorView.dom;
            t?.editor && delete t.editor, this.editorView.destroy();
          }
          if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
            typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
          } catch (t) {
            console.warn("Failed to remove CSS element:", t);
          }
          this.css = null, this.emit("unmount", {
            editor: this
          });
        }
        get storage() {
          return this.extensionStorage;
        }
        get commands() {
          return this.commandManager.commands;
        }
        chain() {
          return this.commandManager.chain();
        }
        can() {
          return this.commandManager.can();
        }
        injectCSS() {
          this.options.injectCSS && typeof document < "u" && (this.css = W01(vkh, this.options.injectNonce));
        }
        setOptions(t = {}) {
          this.options = {
            ...this.options,
            ...t
          }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
        }
        setEditable(t, e = !0) {
          this.setOptions({
            editable: t
          }), e && this.emit("update", {
            editor: this,
            transaction: this.state.tr,
            appendedTransactions: []
          });
        }
        get isEditable() {
          return this.options.editable && this.view && this.view.editable;
        }
        get view() {
          return this.editorView ? this.editorView : new Proxy({
            state: this.editorState,
            updateState: t => {
              this.editorState = t;
            },
            dispatch: t => {
              this.dispatchTransaction(t);
            },
            composing: !1,
            dragging: null,
            editable: !0,
            isDestroyed: !1
          }, {
            get: (t, e) => {
              if (this.editorView) return this.editorView[e];
              if (e === "state") return this.editorState;
              if (e in t) return Reflect.get(t, e);
              throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${e}']. The editor may not be mounted yet.`);
            }
          });
        }
        get state() {
          return this.editorView && (this.editorState = this.view.state), this.editorState;
        }
        registerPlugin(t, e) {
          const n = L1h(e) ? e(t, [...this.state.plugins]) : [...this.state.plugins, t],
            i = this.state.reconfigure({
              plugins: n
            });
          return this.view.updateState(i), i;
        }
        unregisterPlugin(t) {
          if (this.isDestroyed) return;
          const e = this.state.plugins;
          let n = e;
          if ([].concat(t).forEach(r => {
            const s = typeof r == "string" ? `${r}$` : r.key;
            n = n.filter(o => !o.key.startsWith(s));
          }), e.length === n.length) return;
          const i = this.state.reconfigure({
            plugins: n
          });
          return this.view.updateState(i), i;
        }
        createExtensionManager() {
          var t, e;
          const i = [...(this.options.enableCoreExtensions ? [Boa, Noa.configure({
            blockSeparator: (e = (t = this.options.coreExtensionOptions) == null ? void 0 : t.clipboardTextSerializer) == null ? void 0 : e.blockSeparator
          }), Loa, joa, $oa, Woa, Foa, Hoa, Ooa, Goa.configure({
            direction: this.options.textDirection
          })].filter(r => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[r.name] !== !1 : !0) : []), ...this.options.extensions].filter(r => ["extension", "node", "mark"].includes(r?.type));
          this.extensionManager = new jdi(i, this);
        }
        createCommandManager() {
          this.commandManager = new Fdi({
            editor: this
          });
        }
        createSchema() {
          this.schema = this.extensionManager.schema;
        }
        createDoc() {
          let t;
          try {
            t = boa(this.options.content, this.schema, this.options.parseOptions, {
              errorOnInvalidContent: this.options.enableContentCheck
            });
          } catch (e) {
            if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
            this.emit("contentError", {
              editor: this,
              error: e,
              disableCollaboration: () => {
                "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter(n => n.name !== "collaboration"), this.createExtensionManager();
              }
            }), t = boa(this.options.content, this.schema, this.options.parseOptions, {
              errorOnInvalidContent: !1
            });
          }
          return t;
        }
        createView(t) {
          var e;
          this.editorView = new foa(t, {
            ...this.options.editorProps,
            attributes: {
              role: "textbox",
              ...((e = this.options.editorProps) == null ? void 0 : e.attributes)
            },
            dispatchTransaction: this.dispatchTransaction.bind(this),
            state: this.editorState,
            markViews: this.extensionManager.markViews,
            nodeViews: this.extensionManager.nodeViews
          });
          const n = this.state.reconfigure({
            plugins: this.extensionManager.plugins
          });
          this.view.updateState(n), this.prependClass(), this.injectCSS();
          const i = this.view.dom;
          i.editor = this;
        }
        createNodeViews() {
          this.view.isDestroyed || this.view.setProps({
            markViews: this.extensionManager.markViews,
            nodeViews: this.extensionManager.nodeViews
          });
        }
        prependClass() {
          this.view.dom.className = `${this.className} ${this.view.dom.className}`;
        }
        captureTransaction(t) {
          this.isCapturingTransaction = !0, t(), this.isCapturingTransaction = !1;
          const e = this.capturedTransaction;
          return this.capturedTransaction = null, e;
        }
        dispatchTransaction(t) {
          if (this.view.isDestroyed) return;
          if (this.isCapturingTransaction) {
            if (!this.capturedTransaction) {
              this.capturedTransaction = t;
              return;
            }
            t.steps.forEach(c => {
              var u;
              return (u = this.capturedTransaction) == null ? void 0 : u.step(c);
            });
            return;
          }
          const {
              state: e,
              transactions: n
            } = this.state.applyTransaction(t),
            i = !this.state.selection.eq(e.selection),
            r = n.includes(t),
            s = this.state;
          if (this.emit("beforeTransaction", {
            editor: this,
            transaction: t,
            nextState: e
          }), !r) return;
          this.view.updateState(e), this.emit("transaction", {
            editor: this,
            transaction: t,
            appendedTransactions: n.slice(1)
          }), i && this.emit("selectionUpdate", {
            editor: this,
            transaction: t
          });
          const o = n.findLast(c => c.getMeta("focus") || c.getMeta("blur")),
            a = o?.getMeta("focus"),
            l = o?.getMeta("blur");
          a && this.emit("focus", {
            editor: this,
            event: a.event,
            transaction: o
          }), l && this.emit("blur", {
            editor: this,
            event: l.event,
            transaction: o
          }), !(t.getMeta("preventUpdate") || !n.some(c => c.docChanged) || s.doc.eq(e.doc)) && this.emit("update", {
            editor: this,
            transaction: t,
            appendedTransactions: n.slice(1)
          });
        }
        getAttributes(t) {
          return W1h(this.state, t);
        }
        isActive(t, e) {
          const n = typeof t == "string" ? t : null,
            i = typeof t == "string" ? e : t;
          return N01(this.state, n, i);
        }
        getJSON() {
          return this.state.doc.toJSON();
        }
        getHTML() {
          return yoa(this.state.doc.content, this.schema);
        }
        getText(t) {
          const {
            blockSeparator: e = `

`,
            textSerializers: n = {}
          } = t || {};
          return H1h(this.state.doc, {
            blockSeparator: e,
            textSerializers: {
              ...woa(this.schema),
              ...n
            }
          });
        }
        get isEmpty() {
          return Odi(this.state.doc);
        }
        destroy() {
          this.emit("destroy"), this.unmount(), this.removeAllListeners();
        }
        get isDestroyed() {
          var t, e;
          return (e = (t = this.editorView) == null ? void 0 : t.isDestroyed) != null ? e : !0;
        }
        $node(t, e) {
          var n;
          return ((n = this.$doc) == null ? void 0 : n.querySelector(t, e)) || null;
        }
        $nodes(t, e) {
          var n;
          return ((n = this.$doc) == null ? void 0 : n.querySelectorAll(t, e)) || null;
        }
        $pos(t) {
          const e = this.state.doc.resolve(t);
          return new gkh(e, this);
        }
        get $doc() {
          return this.$pos(0);
        }
      }, bkh = t => "touches" in t, ykh = class {
        constructor(t) {
          this.directions = ["bottom-left", "bottom-right", "top-left", "top-right"], this.minSize = {
            height: 8,
            width: 8
          }, this.preserveAspectRatio = !1, this.classNames = {
            container: "",
            wrapper: "",
            handle: "",
            resizing: ""
          }, this.initialWidth = 0, this.initialHeight = 0, this.aspectRatio = 1, this.isResizing = !1, this.activeHandle = null, this.startX = 0, this.startY = 0, this.startWidth = 0, this.startHeight = 0, this.isShiftKeyPressed = !1, this.lastEditableState = void 0, this.handleMap = new Map(), this.handleMouseMove = a => {
            if (!this.isResizing || !this.activeHandle) return;
            const l = a.clientX - this.startX,
              c = a.clientY - this.startY;
            this.handleResize(l, c);
          }, this.handleTouchMove = a => {
            if (!this.isResizing || !this.activeHandle) return;
            const l = a.touches[0];
            if (!l) return;
            const c = l.clientX - this.startX,
              u = l.clientY - this.startY;
            this.handleResize(c, u);
          }, this.handleMouseUp = () => {
            if (!this.isResizing) return;
            const a = this.element.offsetWidth,
              l = this.element.offsetHeight;
            this.onCommit(a, l), this.isResizing = !1, this.activeHandle = null, this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp);
          }, this.handleKeyDown = a => {
            a.key === "Shift" && (this.isShiftKeyPressed = !0);
          }, this.handleKeyUp = a => {
            a.key === "Shift" && (this.isShiftKeyPressed = !1);
          };
          var e, n, i, r, s, o;
          this.node = t.node, this.editor = t.editor, this.element = t.element, this.contentElement = t.contentElement, this.getPos = t.getPos, this.onResize = t.onResize, this.onCommit = t.onCommit, this.onUpdate = t.onUpdate, (e = t.options) != null && e.min && (this.minSize = {
            ...this.minSize,
            ...t.options.min
          }), (n = t.options) != null && n.max && (this.maxSize = t.options.max), (i = t?.options) != null && i.directions && (this.directions = t.options.directions), (r = t.options) != null && r.preserveAspectRatio && (this.preserveAspectRatio = t.options.preserveAspectRatio), (s = t.options) != null && s.className && (this.classNames = {
            container: t.options.className.container || "",
            wrapper: t.options.className.wrapper || "",
            handle: t.options.className.handle || "",
            resizing: t.options.className.resizing || ""
          }), (o = t.options) != null && o.createCustomHandle && (this.createCustomHandle = t.options.createCustomHandle), this.wrapper = this.createWrapper(), this.container = this.createContainer(), this.applyInitialSize(), this.attachHandles(), this.editor.on("update", this.handleEditorUpdate.bind(this));
        }
        get dom() {
          return this.container;
        }
        get contentDOM() {
          return this.contentElement;
        }
        handleEditorUpdate() {
          const t = this.editor.isEditable;
          t !== this.lastEditableState && (this.lastEditableState = t, t ? t && this.handleMap.size === 0 && this.attachHandles() : this.removeHandles());
        }
        update(t, e, n) {
          return t.type !== this.node.type ? !1 : (this.node = t, this.onUpdate ? this.onUpdate(t, e, n) : !0);
        }
        destroy() {
          this.isResizing && (this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp), this.isResizing = !1, this.activeHandle = null), this.editor.off("update", this.handleEditorUpdate.bind(this)), this.container.remove();
        }
        createContainer() {
          const t = document.createElement("div");
          return t.dataset.resizeContainer = "", t.dataset.node = this.node.type.name, t.style.display = "flex", this.classNames.container && (t.className = this.classNames.container), t.appendChild(this.wrapper), t;
        }
        createWrapper() {
          const t = document.createElement("div");
          return t.style.position = "relative", t.style.display = "block", t.dataset.resizeWrapper = "", this.classNames.wrapper && (t.className = this.classNames.wrapper), t.appendChild(this.element), t;
        }
        createHandle(t) {
          const e = document.createElement("div");
          return e.dataset.resizeHandle = t, e.style.position = "absolute", this.classNames.handle && (e.className = this.classNames.handle), e;
        }
        positionHandle(t, e) {
          const n = e.includes("top"),
            i = e.includes("bottom"),
            r = e.includes("left"),
            s = e.includes("right");
          n && (t.style.top = "0"), i && (t.style.bottom = "0"), r && (t.style.left = "0"), s && (t.style.right = "0"), (e === "top" || e === "bottom") && (t.style.left = "0", t.style.right = "0"), (e === "left" || e === "right") && (t.style.top = "0", t.style.bottom = "0");
        }
        attachHandles() {
          this.directions.forEach(t => {
            let e;
            this.createCustomHandle ? e = this.createCustomHandle(t) : e = this.createHandle(t), e instanceof HTMLElement || (console.warn(`[ResizableNodeView] createCustomHandle("${t}") did not return an HTMLElement. Falling back to default handle.`), e = this.createHandle(t)), this.createCustomHandle || this.positionHandle(e, t), e.addEventListener("mousedown", n => this.handleResizeStart(n, t)), e.addEventListener("touchstart", n => this.handleResizeStart(n, t)), this.handleMap.set(t, e), this.wrapper.appendChild(e);
          });
        }
        removeHandles() {
          this.handleMap.forEach(t => t.remove()), this.handleMap.clear();
        }
        applyInitialSize() {
          const t = this.node.attrs.width,
            e = this.node.attrs.height;
          t ? (this.element.style.width = `${t}px`, this.initialWidth = t) : this.initialWidth = this.element.offsetWidth, e ? (this.element.style.height = `${e}px`, this.initialHeight = e) : this.initialHeight = this.element.offsetHeight, this.initialWidth > 0 && this.initialHeight > 0 && (this.aspectRatio = this.initialWidth / this.initialHeight);
        }
        handleResizeStart(t, e) {
          t.preventDefault(), t.stopPropagation(), this.isResizing = !0, this.activeHandle = e, bkh(t) ? (this.startX = t.touches[0].clientX, this.startY = t.touches[0].clientY) : (this.startX = t.clientX, this.startY = t.clientY), this.startWidth = this.element.offsetWidth, this.startHeight = this.element.offsetHeight, this.startWidth > 0 && this.startHeight > 0 && (this.aspectRatio = this.startWidth / this.startHeight);
          const n = this.getPos();
          this.container.dataset.resizeState = "true", this.classNames.resizing && this.container.classList.add(this.classNames.resizing), document.addEventListener("mousemove", this.handleMouseMove), document.addEventListener("touchmove", this.handleTouchMove), document.addEventListener("mouseup", this.handleMouseUp), document.addEventListener("keydown", this.handleKeyDown), document.addEventListener("keyup", this.handleKeyUp);
        }
        handleResize(t, e) {
          if (!this.activeHandle) return;
          const n = this.preserveAspectRatio || this.isShiftKeyPressed,
            {
              width: i,
              height: r
            } = this.calculateNewDimensions(this.activeHandle, t, e),
            s = this.applyConstraints(i, r, n);
          this.element.style.width = `${s.width}px`, this.element.style.height = `${s.height}px`, this.onResize && this.onResize(s.width, s.height);
        }
        calculateNewDimensions(t, e, n) {
          let i = this.startWidth,
            r = this.startHeight;
          const s = t.includes("right"),
            o = t.includes("left"),
            a = t.includes("bottom"),
            l = t.includes("top");
          return s ? i = this.startWidth + e : o && (i = this.startWidth - e), a ? r = this.startHeight + n : l && (r = this.startHeight - n), (t === "right" || t === "left") && (i = this.startWidth + (s ? e : -e)), (t === "top" || t === "bottom") && (r = this.startHeight + (a ? n : -n)), this.preserveAspectRatio || this.isShiftKeyPressed ? this.applyAspectRatio(i, r, t) : {
            width: i,
            height: r
          };
        }
        applyConstraints(t, e, n) {
          var i, r, s, o;
          if (!n) {
            let c = Math.max(this.minSize.width, t),
              u = Math.max(this.minSize.height, e);
            return (i = this.maxSize) != null && i.width && (c = Math.min(this.maxSize.width, c)), (r = this.maxSize) != null && r.height && (u = Math.min(this.maxSize.height, u)), {
              width: c,
              height: u
            };
          }
          let a = t,
            l = e;
          return a < this.minSize.width && (a = this.minSize.width, l = a / this.aspectRatio), l < this.minSize.height && (l = this.minSize.height, a = l * this.aspectRatio), (s = this.maxSize) != null && s.width && a > this.maxSize.width && (a = this.maxSize.width, l = a / this.aspectRatio), (o = this.maxSize) != null && o.height && l > this.maxSize.height && (l = this.maxSize.height, a = l * this.aspectRatio), {
            width: a,
            height: l
          };
        }
        applyAspectRatio(t, e, n) {
          const i = n === "left" || n === "right",
            r = n === "top" || n === "bottom";
          return i ? {
            width: t,
            height: t / this.aspectRatio
          } : r ? {
            width: e * this.aspectRatio,
            height: e
          } : {
            width: t,
            height: t / this.aspectRatio
          };
        }
      }, Skh = {}, x3r(Skh, {
        createAtomBlockMarkdownSpec: () => z01,
        createBlockMarkdownSpec: () => V01,
        createInlineMarkdownSpec: () => Q1h,
        parseAttributes: () => xoa,
        parseIndentedBlocks: () => Roa,
        renderNestedMarkdownContent: () => Poa,
        serializeAttributes: () => Aoa
      }), B6 = class Luy extends P3r {
        constructor() {
          super(...arguments), this.type = "node";
        }
        static create(e = {}) {
          const n = typeof e == "function" ? e() : e;
          return new Luy(n);
        }
        configure(e) {
          return super.configure(e);
        }
        extend(e) {
          const n = typeof e == "function" ? e() : e;
          return super.extend(n);
        }
      }, kkh = class {
        constructor(t, e, n) {
          this.isDragging = !1, this.component = t, this.editor = e.editor, this.options = {
            stopEvent: null,
            ignoreMutation: null,
            ...n
          }, this.extension = e.extension, this.node = e.node, this.decorations = e.decorations, this.innerDecorations = e.innerDecorations, this.view = e.view, this.HTMLAttributes = e.HTMLAttributes, this.getPos = e.getPos, this.mount();
        }
        mount() {}
        get dom() {
          return this.editor.view.dom;
        }
        get contentDOM() {
          return null;
        }
        onDragStart(t) {
          var e, n, i, r, s, o, a;
          const {
              view: l
            } = this.editor,
            c = t.target,
            u = c.nodeType === 3 ? (e = c.parentElement) == null ? void 0 : e.closest("[data-drag-handle]") : c.closest("[data-drag-handle]");
          if (!this.dom || (n = this.contentDOM) != null && n.contains(c) || !u) return;
          let d = 0,
            h = 0;
          if (this.dom !== u) {
            const y = this.dom.getBoundingClientRect(),
              S = u.getBoundingClientRect(),
              k = (r = t.offsetX) != null ? r : (i = t.nativeEvent) == null ? void 0 : i.offsetX,
              w = (o = t.offsetY) != null ? o : (s = t.nativeEvent) == null ? void 0 : s.offsetY;
            d = S.x - y.x + k, h = S.y - y.y + w;
          }
          const p = this.dom.cloneNode(!0);
          try {
            const y = this.dom.getBoundingClientRect();
            p.style.width = `${Math.round(y.width)}px`, p.style.height = `${Math.round(y.height)}px`, p.style.boxSizing = "border-box", p.style.pointerEvents = "none";
          } catch {}
          let f = null;
          try {
            f = document.createElement("div"), f.style.position = "absolute", f.style.top = "-9999px", f.style.left = "-9999px", f.style.pointerEvents = "none", f.appendChild(p), document.body.appendChild(f), (a = t.dataTransfer) == null || a.setDragImage(p, d, h);
          } finally {
            f && setTimeout(() => {
              try {
                f?.remove();
              } catch {}
            }, 0);
          }
          const g = this.getPos();
          if (typeof g != "number") return;
          const _ = O1.create(l.state.doc, g),
            b = l.state.tr.setSelection(_);
          l.dispatch(b);
        }
        stopEvent(t) {
          var e;
          if (!this.dom) return !1;
          if (typeof this.options.stopEvent == "function") return this.options.stopEvent({
            event: t
          });
          const n = t.target;
          if (!(this.dom.contains(n) && !((e = this.contentDOM) != null && e.contains(n)))) return !1;
          const r = t.type.startsWith("drag"),
            s = t.type === "drop";
          if ((["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(n.tagName) || n.isContentEditable) && !s && !r) return !0;
          const {
              isEditable: a
            } = this.editor,
            {
              isDragging: l
            } = this,
            c = !!this.node.type.spec.draggable,
            u = O1.isSelectable(this.node),
            d = t.type === "copy",
            h = t.type === "paste",
            p = t.type === "cut",
            f = t.type === "mousedown";
          if (!c && u && r && t.target === this.dom && t.preventDefault(), c && r && !l && t.target === this.dom) return t.preventDefault(), !1;
          if (c && a && !l && f) {
            const g = n.closest("[data-drag-handle]");
            g && (this.dom === g || this.dom.contains(g)) && (this.isDragging = !0, document.addEventListener("dragend", () => {
              this.isDragging = !1;
            }, {
              once: !0
            }), document.addEventListener("drop", () => {
              this.isDragging = !1;
            }, {
              once: !0
            }), document.addEventListener("mouseup", () => {
              this.isDragging = !1;
            }, {
              once: !0
            }));
          }
          return !(l || s || d || h || p || f && u);
        }
        ignoreMutation(t) {
          return !this.dom || !this.contentDOM ? !0 : typeof this.options.ignoreMutation == "function" ? this.options.ignoreMutation({
            mutation: t
          }) : this.node.isLeaf || this.node.isAtom ? !0 : t.type === "selection" || this.dom.contains(t.target) && t.type === "childList" && (S3r() || A1h()) && this.editor.isFocused && [...Array.from(t.addedNodes), ...Array.from(t.removedNodes)].every(n => n.isContentEditable) ? !1 : this.contentDOM === t.target && t.type === "attributes" ? !0 : !this.contentDOM.contains(t.target);
        }
        updateAttributes(t) {
          this.editor.commands.command(({
            tr: e
          }) => {
            const n = this.getPos();
            return typeof n != "number" ? !1 : (e.setNodeMarkup(n, void 0, {
              ...this.node.attrs,
              ...t
            }), !0);
          });
        }
        deleteNode() {
          const t = this.getPos();
          if (typeof t != "number") return;
          const e = t + this.node.nodeSize;
          this.editor.commands.deleteRange({
            from: t,
            to: e
          });
        }
      }