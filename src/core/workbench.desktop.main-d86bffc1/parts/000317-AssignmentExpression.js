$_l = class extends D_l {
        constructor(e = {}) {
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
            getUpdatedPosition: Yrf,
            createMappablePosition: Xrf
          }, this.setOptions(e), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", {
            editor: this
          }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({
            event: i,
            slice: r,
            moved: s
          }) => this.options.onDrop(i, r, s)), this.on("paste", ({
            event: i,
            slice: r
          }) => this.options.onPaste(i, r)), this.on("delete", this.options.onDelete);
          const t = this.createDoc(),
            n = Xfl(t, this.options.autofocus);
          this.editorState = Gpl.create({
            doc: t,
            schema: this.schema,
            selection: n || void 0
          }), this.options.element && this.mount(this.options.element);
        }
        mount(e) {
          if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
          this.createView(e), this.emit("mount", {
            editor: this
          }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
            this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", {
              editor: this
            }), this.isInitialized = !0);
          }, 0);
        }
        unmount() {
          if (this.editorView) {
            const e = this.editorView.dom;
            e?.editor && delete e.editor, this.editorView.destroy();
          }
          if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
            typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
          } catch (e) {
            console.warn("Failed to remove CSS element:", e);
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
          this.options.injectCSS && typeof document < "u" && (this.css = isf(U_l, this.options.injectNonce));
        }
        setOptions(e = {}) {
          this.options = {
            ...this.options,
            ...e
          }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
        }
        setEditable(e, t = !0) {
          this.setOptions({
            editable: e
          }), t && this.emit("update", {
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
            updateState: e => {
              this.editorState = e;
            },
            dispatch: e => {
              this.dispatchTransaction(e);
            },
            composing: !1,
            dragging: null,
            editable: !0,
            isDestroyed: !1
          }, {
            get: (e, t) => {
              if (this.editorView) return this.editorView[t];
              if (t === "state") return this.editorState;
              if (t in e) return Reflect.get(e, t);
              throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${t}']. The editor may not be mounted yet.`);
            }
          });
        }
        get state() {
          return this.editorView && (this.editorState = this.view.state), this.editorState;
        }
        registerPlugin(e, t) {
          const n = ivl(t) ? t(e, [...this.state.plugins]) : [...this.state.plugins, e],
            i = this.state.reconfigure({
              plugins: n
            });
          return this.view.updateState(i), i;
        }
        unregisterPlugin(e) {
          if (this.isDestroyed) return;
          const t = this.state.plugins;
          let n = t;
          if ([].concat(e).forEach(r => {
            const s = typeof r == "string" ? `${r}$` : r.key;
            n = n.filter(o => !o.key.startsWith(s));
          }), t.length === n.length) return;
          const i = this.state.reconfigure({
            plugins: n
          });
          return this.view.updateState(i), i;
        }
        createExtensionManager() {
          var e, t;
          const i = [...(this.options.enableCoreExtensions ? [xbs, Cbs.configure({
            blockSeparator: (t = (e = this.options.coreExtensionOptions) == null ? void 0 : e.clipboardTextSerializer) == null ? void 0 : t.blockSeparator
          }), Tbs, Rbs, Mbs, Pbs, Ibs, Dbs, Ebs, Lbs.configure({
            direction: this.options.textDirection
          })].filter(r => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[r.name] !== !1 : !0) : []), ...this.options.extensions].filter(r => ["extension", "node", "mark"].includes(r?.type));
          this.extensionManager = new h0n(i, this);
        }
        createCommandManager() {
          this.commandManager = new l0n({
            editor: this
          });
        }
        createSchema() {
          this.schema = this.extensionManager.schema;
        }
        createDoc() {
          let e;
          try {
            e = lbs(this.options.content, this.schema, this.options.parseOptions, {
              errorOnInvalidContent: this.options.enableContentCheck
            });
          } catch (t) {
            if (!(t instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(t.message)) throw t;
            this.emit("contentError", {
              editor: this,
              error: t,
              disableCollaboration: () => {
                "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter(n => n.name !== "collaboration"), this.createExtensionManager();
              }
            }), e = lbs(this.options.content, this.schema, this.options.parseOptions, {
              errorOnInvalidContent: !1
            });
          }
          return e;
        }
        createView(e) {
          var t;
          this.editorView = new sbs(e, {
            ...this.options.editorProps,
            attributes: {
              role: "textbox",
              ...((t = this.options.editorProps) == null ? void 0 : t.attributes)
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
        captureTransaction(e) {
          this.isCapturingTransaction = !0, e(), this.isCapturingTransaction = !1;
          const t = this.capturedTransaction;
          return this.capturedTransaction = null, t;
        }
        dispatchTransaction(e) {
          if (this.view.isDestroyed) return;
          if (this.isCapturingTransaction) {
            if (!this.capturedTransaction) {
              this.capturedTransaction = e;
              return;
            }
            e.steps.forEach(l => {
              var u;
              return (u = this.capturedTransaction) == null ? void 0 : u.step(l);
            });
            return;
          }
          const {
              state: t,
              transactions: n
            } = this.state.applyTransaction(e),
            i = !this.state.selection.eq(t.selection),
            r = n.includes(e),
            s = this.state;
          if (this.emit("beforeTransaction", {
            editor: this,
            transaction: e,
            nextState: t
          }), !r) return;
          this.view.updateState(t), this.emit("transaction", {
            editor: this,
            transaction: e,
            appendedTransactions: n.slice(1)
          }), i && this.emit("selectionUpdate", {
            editor: this,
            transaction: e
          });
          const o = n.findLast(l => l.getMeta("focus") || l.getMeta("blur")),
            a = o?.getMeta("focus"),
            c = o?.getMeta("blur");
          a && this.emit("focus", {
            editor: this,
            event: a.event,
            transaction: o
          }), c && this.emit("blur", {
            editor: this,
            event: c.event,
            transaction: o
          }), !(e.getMeta("preventUpdate") || !n.some(l => l.docChanged) || s.doc.eq(t.doc)) && this.emit("update", {
            editor: this,
            transaction: e,
            appendedTransactions: n.slice(1)
          });
        }
        getAttributes(e) {
          return dvl(this.state, e);
        }
        isActive(e, t) {
          const n = typeof e == "string" ? e : null,
            i = typeof e == "string" ? t : e;
          return Krf(this.state, n, i);
        }
        getJSON() {
          return this.state.doc.toJSON();
        }
        getHTML() {
          return ubs(this.state.doc.content, this.schema);
        }
        getText(e) {
          const {
            blockSeparator: t = `

`,
            textSerializers: n = {}
          } = e || {};
          return uvl(this.state.doc, {
            blockSeparator: t,
            textSerializers: {
              ...pbs(this.schema),
              ...n
            }
          });
        }
        get isEmpty() {
          return c0n(this.state.doc);
        }
        destroy() {
          this.emit("destroy"), this.unmount(), this.removeAllListeners();
        }
        get isDestroyed() {
          var e, t;
          return (t = (e = this.editorView) == null ? void 0 : e.isDestroyed) != null ? t : !0;
        }
        $node(e, t) {
          var n;
          return ((n = this.$doc) == null ? void 0 : n.querySelector(e, t)) || null;
        }
        $nodes(e, t) {
          var n;
          return ((n = this.$doc) == null ? void 0 : n.querySelectorAll(e, t)) || null;
        }
        $pos(e) {
          const t = this.state.doc.resolve(e);
          return new B_l(t, this);
        }
        get $doc() {
          return this.$pos(0);
        }
      }, H_l = e => "touches" in e, W_l = class {
        constructor(e) {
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
            const c = a.clientX - this.startX,
              l = a.clientY - this.startY;
            this.handleResize(c, l);
          }, this.handleTouchMove = a => {
            if (!this.isResizing || !this.activeHandle) return;
            const c = a.touches[0];
            if (!c) return;
            const l = c.clientX - this.startX,
              u = c.clientY - this.startY;
            this.handleResize(l, u);
          }, this.handleMouseUp = () => {
            if (!this.isResizing) return;
            const a = this.element.offsetWidth,
              c = this.element.offsetHeight;
            this.onCommit(a, c), this.isResizing = !1, this.activeHandle = null, this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp);
          }, this.handleKeyDown = a => {
            a.key === "Shift" && (this.isShiftKeyPressed = !0);
          }, this.handleKeyUp = a => {
            a.key === "Shift" && (this.isShiftKeyPressed = !1);
          };
          var t, n, i, r, s, o;
          this.node = e.node, this.editor = e.editor, this.element = e.element, this.contentElement = e.contentElement, this.getPos = e.getPos, this.onResize = e.onResize, this.onCommit = e.onCommit, this.onUpdate = e.onUpdate, (t = e.options) != null && t.min && (this.minSize = {
            ...this.minSize,
            ...e.options.min
          }), (n = e.options) != null && n.max && (this.maxSize = e.options.max), (i = e?.options) != null && i.directions && (this.directions = e.options.directions), (r = e.options) != null && r.preserveAspectRatio && (this.preserveAspectRatio = e.options.preserveAspectRatio), (s = e.options) != null && s.className && (this.classNames = {
            container: e.options.className.container || "",
            wrapper: e.options.className.wrapper || "",
            handle: e.options.className.handle || "",
            resizing: e.options.className.resizing || ""
          }), (o = e.options) != null && o.createCustomHandle && (this.createCustomHandle = e.options.createCustomHandle), this.wrapper = this.createWrapper(), this.container = this.createContainer(), this.applyInitialSize(), this.attachHandles(), this.editor.on("update", this.handleEditorUpdate.bind(this));
        }
        get dom() {
          return this.container;
        }
        get contentDOM() {
          return this.contentElement;
        }
        handleEditorUpdate() {
          const e = this.editor.isEditable;
          e !== this.lastEditableState && (this.lastEditableState = e, e ? e && this.handleMap.size === 0 && this.attachHandles() : this.removeHandles());
        }
        update(e, t, n) {
          return e.type !== this.node.type ? !1 : (this.node = e, this.onUpdate ? this.onUpdate(e, t, n) : !0);
        }
        destroy() {
          this.isResizing && (this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp), this.isResizing = !1, this.activeHandle = null), this.editor.off("update", this.handleEditorUpdate.bind(this)), this.container.remove();
        }
        createContainer() {
          const e = document.createElement("div");
          return e.dataset.resizeContainer = "", e.dataset.node = this.node.type.name, e.style.display = "flex", this.classNames.container && (e.className = this.classNames.container), e.appendChild(this.wrapper), e;
        }
        createWrapper() {
          const e = document.createElement("div");
          return e.style.position = "relative", e.style.display = "block", e.dataset.resizeWrapper = "", this.classNames.wrapper && (e.className = this.classNames.wrapper), e.appendChild(this.element), e;
        }
        createHandle(e) {
          const t = document.createElement("div");
          return t.dataset.resizeHandle = e, t.style.position = "absolute", this.classNames.handle && (t.className = this.classNames.handle), t;
        }
        positionHandle(e, t) {
          const n = t.includes("top"),
            i = t.includes("bottom"),
            r = t.includes("left"),
            s = t.includes("right");
          n && (e.style.top = "0"), i && (e.style.bottom = "0"), r && (e.style.left = "0"), s && (e.style.right = "0"), (t === "top" || t === "bottom") && (e.style.left = "0", e.style.right = "0"), (t === "left" || t === "right") && (e.style.top = "0", e.style.bottom = "0");
        }
        attachHandles() {
          this.directions.forEach(e => {
            let t;
            this.createCustomHandle ? t = this.createCustomHandle(e) : t = this.createHandle(e), t instanceof HTMLElement || (console.warn(`[ResizableNodeView] createCustomHandle("${e}") did not return an HTMLElement. Falling back to default handle.`), t = this.createHandle(e)), this.createCustomHandle || this.positionHandle(t, e), t.addEventListener("mousedown", n => this.handleResizeStart(n, e)), t.addEventListener("touchstart", n => this.handleResizeStart(n, e)), this.handleMap.set(e, t), this.wrapper.appendChild(t);
          });
        }
        removeHandles() {
          this.handleMap.forEach(e => e.remove()), this.handleMap.clear();
        }
        applyInitialSize() {
          const e = this.node.attrs.width,
            t = this.node.attrs.height;
          e ? (this.element.style.width = `${e}px`, this.initialWidth = e) : this.initialWidth = this.element.offsetWidth, t ? (this.element.style.height = `${t}px`, this.initialHeight = t) : this.initialHeight = this.element.offsetHeight, this.initialWidth > 0 && this.initialHeight > 0 && (this.aspectRatio = this.initialWidth / this.initialHeight);
        }
        handleResizeStart(e, t) {
          e.preventDefault(), e.stopPropagation(), this.isResizing = !0, this.activeHandle = t, H_l(e) ? (this.startX = e.touches[0].clientX, this.startY = e.touches[0].clientY) : (this.startX = e.clientX, this.startY = e.clientY), this.startWidth = this.element.offsetWidth, this.startHeight = this.element.offsetHeight, this.startWidth > 0 && this.startHeight > 0 && (this.aspectRatio = this.startWidth / this.startHeight);
          const n = this.getPos();
          this.container.dataset.resizeState = "true", this.classNames.resizing && this.container.classList.add(this.classNames.resizing), document.addEventListener("mousemove", this.handleMouseMove), document.addEventListener("touchmove", this.handleTouchMove), document.addEventListener("mouseup", this.handleMouseUp), document.addEventListener("keydown", this.handleKeyDown), document.addEventListener("keyup", this.handleKeyUp);
        }
        handleResize(e, t) {
          if (!this.activeHandle) return;
          const n = this.preserveAspectRatio || this.isShiftKeyPressed,
            {
              width: i,
              height: r
            } = this.calculateNewDimensions(this.activeHandle, e, t),
            s = this.applyConstraints(i, r, n);
          this.element.style.width = `${s.width}px`, this.element.style.height = `${s.height}px`, this.onResize && this.onResize(s.width, s.height);
        }
        calculateNewDimensions(e, t, n) {
          let i = this.startWidth,
            r = this.startHeight;
          const s = e.includes("right"),
            o = e.includes("left"),
            a = e.includes("bottom"),
            c = e.includes("top");
          return s ? i = this.startWidth + t : o && (i = this.startWidth - t), a ? r = this.startHeight + n : c && (r = this.startHeight - n), (e === "right" || e === "left") && (i = this.startWidth + (s ? t : -t)), (e === "top" || e === "bottom") && (r = this.startHeight + (a ? n : -n)), this.preserveAspectRatio || this.isShiftKeyPressed ? this.applyAspectRatio(i, r, e) : {
            width: i,
            height: r
          };
        }
        applyConstraints(e, t, n) {
          var i, r, s, o;
          if (!n) {
            let l = Math.max(this.minSize.width, e),
              u = Math.max(this.minSize.height, t);
            return (i = this.maxSize) != null && i.width && (l = Math.min(this.maxSize.width, l)), (r = this.maxSize) != null && r.height && (u = Math.min(this.maxSize.height, u)), {
              width: l,
              height: u
            };
          }
          let a = e,
            c = t;
          return a < this.minSize.width && (a = this.minSize.width, c = a / this.aspectRatio), c < this.minSize.height && (c = this.minSize.height, a = c * this.aspectRatio), (s = this.maxSize) != null && s.width && a > this.maxSize.width && (a = this.maxSize.width, c = a / this.aspectRatio), (o = this.maxSize) != null && o.height && c > this.maxSize.height && (c = this.maxSize.height, a = c * this.aspectRatio), {
            width: a,
            height: c
          };
        }
        applyAspectRatio(e, t, n) {
          const i = n === "left" || n === "right",
            r = n === "top" || n === "bottom";
          return i ? {
            width: e,
            height: e / this.aspectRatio
          } : r ? {
            width: t * this.aspectRatio,
            height: t
          } : {
            width: e,
            height: e / this.aspectRatio
          };
        }
      }, G_l = {}, Vxi(G_l, {
        createAtomBlockMarkdownSpec: () => osf,
        createBlockMarkdownSpec: () => asf,
        createInlineMarkdownSpec: () => bvl,
        parseAttributes: () => _bs,
        parseIndentedBlocks: () => ybs,
        renderNestedMarkdownContent: () => Sbs,
        serializeAttributes: () => bbs
      }), k2 = class uXm extends Kxi {
        constructor() {
          super(...arguments), this.type = "node";
        }
        static create(t = {}) {
          const n = typeof t == "function" ? t() : t;
          return new uXm(n);
        }
        configure(t) {
          return super.configure(t);
        }
        extend(t) {
          const n = typeof t == "function" ? t() : t;
          return super.extend(n);
        }
      }, j_l = class {
        constructor(e, t, n) {
          this.isDragging = !1, this.component = e, this.editor = t.editor, this.options = {
            stopEvent: null,
            ignoreMutation: null,
            ...n
          }, this.extension = t.extension, this.node = t.node, this.decorations = t.decorations, this.innerDecorations = t.innerDecorations, this.view = t.view, this.HTMLAttributes = t.HTMLAttributes, this.getPos = t.getPos, this.mount();
        }
        mount() {}
        get dom() {
          return this.editor.view.dom;
        }
        get contentDOM() {
          return null;
        }
        onDragStart(e) {
          var t, n, i, r, s, o, a;
          const {
              view: c
            } = this.editor,
            l = e.target,
            u = l.nodeType === 3 ? (t = l.parentElement) == null ? void 0 : t.closest("[data-drag-handle]") : l.closest("[data-drag-handle]");
          if (!this.dom || (n = this.contentDOM) != null && n.contains(l) || !u) return;
          let h = 0,
            p = 0;
          if (this.dom !== u) {
            const w = this.dom.getBoundingClientRect(),
              E = u.getBoundingClientRect(),
              x = (r = e.offsetX) != null ? r : (i = e.nativeEvent) == null ? void 0 : i.offsetX,
              A = (o = e.offsetY) != null ? o : (s = e.nativeEvent) == null ? void 0 : s.offsetY;
            h = E.x - w.x + x, p = E.y - w.y + A;
          }
          const g = this.dom.cloneNode(!0);
          try {
            const w = this.dom.getBoundingClientRect();
            g.style.width = `${Math.round(w.width)}px`, g.style.height = `${Math.round(w.height)}px`, g.style.boxSizing = "border-box", g.style.pointerEvents = "none";
          } catch {}
          let f = null;
          try {
            f = document.createElement("div"), f.style.position = "absolute", f.style.top = "-9999px", f.style.left = "-9999px", f.style.pointerEvents = "none", f.appendChild(g), document.body.appendChild(f), (a = e.dataTransfer) == null || a.setDragImage(g, h, p);
          } finally {
            f && setTimeout(() => {
              try {
                f?.remove();
              } catch {}
            }, 0);
          }
          const v = this.getPos();
          if (typeof v != "number") return;
          const b = M_.create(c.state.doc, v),
            y = c.state.tr.setSelection(b);
          c.dispatch(y);
        }
        stopEvent(e) {
          var t;
          if (!this.dom) return !1;
          if (typeof this.options.stopEvent == "function") return this.options.stopEvent({
            event: e
          });
          const n = e.target;
          if (!(this.dom.contains(n) && !((t = this.contentDOM) != null && t.contains(n)))) return !1;
          const r = e.type.startsWith("drag"),
            s = e.type === "drop";
          if ((["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(n.tagName) || n.isContentEditable) && !s && !r) return !0;
          const {
              isEditable: a
            } = this.editor,
            {
              isDragging: c
            } = this,
            l = !!this.node.type.spec.draggable,
            u = M_.isSelectable(this.node),
            h = e.type === "copy",
            p = e.type === "paste",
            g = e.type === "cut",
            f = e.type === "mousedown";
          if (!l && u && r && e.target === this.dom && e.preventDefault(), l && r && !c && e.target === this.dom) return e.preventDefault(), !1;
          if (l && a && !c && f) {
            const v = n.closest("[data-drag-handle]");
            v && (this.dom === v || this.dom.contains(v)) && (this.isDragging = !0, document.addEventListener("dragend", () => {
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
          return !(c || s || h || p || g || f && u);
        }
        ignoreMutation(e) {
          return !this.dom || !this.contentDOM ? !0 : typeof this.options.ignoreMutation == "function" ? this.options.ignoreMutation({
            mutation: e
          }) : this.node.isLeaf || this.node.isAtom ? !0 : e.type === "selection" || this.dom.contains(e.target) && e.type === "childList" && (Bxi() || Zfl()) && this.editor.isFocused && [...Array.from(e.addedNodes), ...Array.from(e.removedNodes)].every(n => n.isContentEditable) ? !1 : this.contentDOM === e.target && e.type === "attributes" ? !0 : !this.contentDOM.contains(e.target);
        }
        updateAttributes(e) {
          this.editor.commands.command(({
            tr: t
          }) => {
            const n = this.getPos();
            return typeof n != "number" ? !1 : (t.setNodeMarkup(n, void 0, {
              ...this.node.attrs,
              ...e
            }), !0);
          });
        }
        deleteNode() {
          const e = this.getPos();
          if (typeof e != "number") return;
          const t = e + this.node.nodeSize;
          this.editor.commands.deleteRange({
            from: e,
            to: t
          });
        }
      }