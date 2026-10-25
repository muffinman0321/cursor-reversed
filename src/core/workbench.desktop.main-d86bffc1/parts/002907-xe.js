class xe {
    constructor(st) {
      this.data = st, this._onMessageEvent = de();
    }
    receiveMessage(st) {
      this._onMessageEvent.fire(st);
    }
    async renderOutputItem(st, tt, St) {
      try {
        await this.load();
      } catch (kt) {
        St.aborted || pe(`Error loading renderer '${this.data.id}'`, tt, kt instanceof Error ? [kt] : []);
        return;
      }
      if (!this._api) {
        St.aborted || pe(`Renderer '${this.data.id}' does not implement renderOutputItem`, tt, []);
        return;
      }
      try {
        const kt = performance.now();
        await this._api.renderOutputItem(st, tt, St), this.postDebugMessage("Rendered output item", {
          id: st.id,
          duration: `${performance.now() - kt}ms`
        });
      } catch (kt) {
        if (St.aborted) return;
        if (kt instanceof Error && kt.name === lt) throw kt;
        pe(`Error rendering output item using '${this.data.id}'`, tt, kt instanceof Error ? [kt] : []), this.postDebugMessage("Rendering output item failed", {
          id: st.id,
          error: kt + ""
        });
      }
    }
    disposeOutputItem(st) {
      this._api?.disposeOutputItem?.(st);
    }
    createRendererContext() {
      const {
          id: st,
          messaging: tt
        } = this.data,
        St = {
          setState: kt => h.setState({
            ...h.getState(),
            [st]: kt
          }),
          getState: () => {
            const kt = h.getState();
            return typeof kt == "object" && kt ? kt[st] : void 0;
          },
          getRenderer: async kt => {
            const bt = mt.getRenderer(kt);
            if (bt) return bt._api ? bt._api : bt.load();
          },
          workspace: {
            get isTrusted() {
              return a;
            }
          },
          settings: {
            get lineLimit() {
              return c.lineLimit;
            },
            get outputScrolling() {
              return c.outputScrolling;
            },
            get outputWordWrap() {
              return c.outputWordWrap;
            },
            get linkifyFilePaths() {
              return c.linkifyFilePaths;
            },
            get minimalError() {
              return c.minimalError;
            }
          },
          get onDidChangeSettings() {
            return l.event;
          }
        };
      return tt && (St.onDidReceiveMessage = this._onMessageEvent.event, St.postMessage = kt => Ht("customRendererMessage", {
        rendererId: st,
        message: kt
      })), Object.freeze(St);
    }
    load() {
      return this._loadPromise ??= this._load(), this._loadPromise;
    }
    async _load() {
      this.postDebugMessage("Start loading renderer");
      try {
        await rt.waitForAllCurrent();
        const st = performance.now(),
          tt = await __import(this.data.entrypoint.path);
        if (this.postDebugMessage("Imported renderer", {
          duration: `${performance.now() - st}ms`
        }), !tt) return;
        this._api = await tt.activate(this.createRendererContext()), this.postDebugMessage("Activated renderer", {
          duration: `${performance.now() - st}ms`
        });
        const St = e.rendererData.filter(kt => kt.entrypoint.extends === this.data.id);
        return St.length && this.postDebugMessage("Activating dependant renderers", {
          dependents: St.map(kt => kt.id).join(", ")
        }), await Promise.all(St.map(async kt => {
          const bt = mt.getRenderer(kt.id);
          if (!bt) throw new Error(`Could not find extending renderer: ${kt.id}`);
          try {
            return await bt.load();
          } catch (Bt) {
            console.error(Bt), this.postDebugMessage("Activating dependant renderer failed", {
              dependent: kt.id,
              error: Bt + ""
            });
            return;
          }
        })), this._api;
      } catch (st) {
        throw this.postDebugMessage("Loading renderer failed"), st;
      }
    }
    postDebugMessage(st, tt) {
      Ht("logRendererDebugMessage", {
        message: `[renderer ${this.data.id}] - ${st}`,
        data: tt
      });
    }
  }
  const rt = new class {
      constructor() {
        this.preloads = new Map();
      }
      waitFor(gt) {
        return this.preloads.get(gt) || Promise.resolve(new Error(`Preload not ready: ${gt}`));
      }
      load(gt) {
        const st = Promise.all([B(gt), this.waitForAllCurrent()]);
        return this.preloads.set(gt, st), st;
      }
      waitForAllCurrent() {
        return Promise.all([...this.preloads.values()].map(gt => gt.catch(st => st)));
      }
    }(),
    Ue = new class {
      constructor() {
        this.outputs = new Map(), this.pendingOutputCreationRequest = new Map();
      }
      enqueue(gt, st) {
        this.pendingOutputCreationRequest.get(gt)?.dispose(), this.pendingOutputCreationRequest.delete(gt);
        const tt = this.outputs.get(gt);
        if (tt) tt.queue = tt.queue.then(async St => {
          tt.abort.signal.aborted || (await st(tt.abort.signal));
        });else {
          const St = new AbortController();
          this.outputs.set(gt, {
            abort: St,
            queue: new Promise(kt => kt(st(St.signal)))
          });
        }
      }
      enqueueIdle(gt, st) {
        this.pendingOutputCreationRequest.get(gt)?.dispose(), Ue.pendingOutputCreationRequest.set(gt, g(() => {
          Ue.enqueue(gt, st), Ue.pendingOutputCreationRequest.delete(gt);
        }));
      }
      cancelAll() {
        this.pendingOutputCreationRequest.forEach(gt => gt.dispose()), this.pendingOutputCreationRequest.clear();
        for (const {
          abort: gt
        } of this.outputs.values()) gt.abort();
        this.outputs.clear();
      }
      cancelOutput(gt) {
        this.pendingOutputCreationRequest.get(gt)?.dispose(), this.pendingOutputCreationRequest.delete(gt);
        const st = this.outputs.get(gt);
        st && (st.abort.abort(), this.outputs.delete(gt));
      }
    }(),
    mt = new class {
      constructor() {
        this._renderers = new Map();
        for (const gt of e.rendererData) this.addRenderer(gt);
      }
      getRenderer(gt) {
        return this._renderers.get(gt);
      }
      rendererEqual(gt, st) {
        if (gt.id !== st.id || gt.entrypoint.path !== st.entrypoint.path || gt.entrypoint.extends !== st.entrypoint.extends || gt.messaging !== st.messaging || gt.mimeTypes.length !== st.mimeTypes.length) return !1;
        for (let tt = 0; tt < gt.mimeTypes.length; tt++) if (gt.mimeTypes[tt] !== st.mimeTypes[tt]) return !1;
        return !0;
      }
      updateRendererData(gt) {
        const st = new Set(this._renderers.keys()),
          tt = new Set(gt.map(St => St.id));
        for (const St of gt) {
          const kt = this._renderers.get(St.id);
          kt && this.rendererEqual(kt.data, St) || this.addRenderer(St);
        }
        for (const St of st) tt.has(St) || this._renderers.delete(St);
      }
      addRenderer(gt) {
        this._renderers.set(gt.id, new xe(gt));
      }
      clearAll() {
        Ue.cancelAll();
        for (const gt of this._renderers.values()) gt.disposeOutputItem();
      }
      clearOutput(gt, st) {
        Ue.cancelOutput(st), this._renderers.get(gt)?.disposeOutputItem(st);
      }
      async render(gt, st, tt, St) {
        const kt = this.findRenderer(st, gt);
        if (!kt) {
          const Bt = (window.document.documentElement.style.getPropertyValue("--notebook-cell-renderer-not-found-error") || "").replace("$0", () => gt.mime);
          this.showRenderError(gt, tt, Bt);
          return;
        }
        if (!(await this._doRender(gt, tt, kt, St)).continue) return;
        for (const Bt of gt._allOutputItems) {
          if (Bt.mime === gt.mime) continue;
          const Xt = await Bt.getItem();
          if (St.aborted) return;
          if (Xt) {
            const tn = this.findRenderer(void 0, Xt);
            if (tn && !(await this._doRender(Xt, tt, tn, St)).continue) return;
          }
        }
        const bt = (window.document.documentElement.style.getPropertyValue("--notebook-cell-renderer-fallbacks-exhausted") || "").replace("$0", () => gt.mime);
        this.showRenderError(gt, tt, bt);
      }
      async _doRender(gt, st, tt, St) {
        try {
          return await tt.renderOutputItem(gt, st, St), {
            continue: !1
          };
        } catch (kt) {
          if (St.aborted) return {
            continue: !1
          };
          if (kt instanceof Error && kt.name === lt) return {
            continue: !0
          };
          throw kt;
        }
      }
      findRenderer(gt, st) {
        let tt;
        if (typeof gt == "string") tt = Array.from(this._renderers.values()).find(St => St.data.id === gt);else {
          const St = Array.from(this._renderers.values()).filter(kt => kt.data.mimeTypes.includes(st.mime) && !kt.data.entrypoint.extends);
          St.length && (St.sort((kt, bt) => +kt.data.isBuiltin - +bt.data.isBuiltin), tt = St[0]);
        }
        return tt;
      }
      showRenderError(gt, st, tt) {
        const St = document.createElement("div"),
          kt = document.createElement("div");
        kt.className = "no-renderer-error", kt.innerText = tt;
        const bt = document.createElement("div");
        bt.innerText = gt.text(), St.appendChild(kt), St.appendChild(bt), st.innerText = "", st.appendChild(St);
      }
    }(),
    at = new class {
      constructor() {
        this._markupCells = new Map(), this._outputCells = new Map();
      }
      clearAll() {
        for (const st of this._markupCells.values()) st.dispose();
        this._markupCells.clear();
        for (const st of this._outputCells.values()) st.dispose();
        this._outputCells.clear();
      }
      async createMarkupCell(st, tt, St) {
        const kt = this._markupCells.get(st.cellId);
        if (kt) return console.error(`Trying to create markup that already exists: ${st.cellId}`), kt;
        const bt = new Ot(st.cellId, st.mime, st.content, tt, st.metadata);
        return bt.element.style.visibility = St ? "" : "hidden", this._markupCells.set(st.cellId, bt), await bt.ready, bt;
      }
      async ensureMarkupCell(st) {
        let tt = this._markupCells.get(st.cellId);
        tt ? (tt.element.style.visibility = st.visible ? "" : "hidden", await tt.updateContentAndRender(st.content, st.metadata)) : tt = await this.createMarkupCell(st, st.offset, st.visible);
      }
      deleteMarkupCell(st) {
        const tt = this.getExpectedMarkupCell(st);
        tt && (tt.remove(), tt.dispose(), this._markupCells.delete(st));
      }
      async updateMarkupContent(st, tt, St) {
        await this.getExpectedMarkupCell(st)?.updateContentAndRender(tt, St);
      }
      showMarkupCell(st, tt, St, kt) {
        this.getExpectedMarkupCell(st)?.show(tt, St, kt);
      }
      hideMarkupCell(st) {
        this.getExpectedMarkupCell(st)?.hide();
      }
      unhideMarkupCell(st) {
        this.getExpectedMarkupCell(st)?.unhide();
      }
      getExpectedMarkupCell(st) {
        const tt = this._markupCells.get(st);
        if (!tt) {
          console.log(`Could not find markup cell '${st}'`);
          return;
        }
        return tt;
      }
      updateSelectedCells(st) {
        const tt = new Set(st);
        for (const St of this._markupCells.values()) St.setSelected(tt.has(St.id));
      }
      toggleDragDropEnabled(st) {
        for (const tt of this._markupCells.values()) tt.toggleDragDropEnabled(st);
      }
      updateMarkupScrolls(st) {
        for (const {
          id: tt,
          top: St
        } of st) {
          const kt = this._markupCells.get(tt);
          kt && (kt.element.style.top = `${St}px`);
        }
      }
      async renderOutputCell(st, tt) {
        const St = await Promise.all(st.requiredPreloads.map(bt => rt.waitFor(bt.uri).then(() => {}, Bt => Bt)));
        return tt.aborted ? void 0 : this.ensureOutputCell(st.cellId, st.cellTop, !1).renderOutputElement(st, St, tt);
      }
      ensureOutputCell(st, tt, St) {
        let kt = this._outputCells.get(st);
        const bt = !!kt;
        return kt || (kt = new Tt(st), this._outputCells.set(st, kt)), bt && St || (kt.element.style.top = tt + "px"), kt;
      }
      clearOutput(st, tt, St) {
        this._outputCells.get(st)?.clearOutput(tt, St);
      }
      showOutput(st, tt, St) {
        this._outputCells.get(st)?.show(tt, St);
      }
      updateAndRerender(st, tt, St) {
        this._outputCells.get(st)?.updateContentAndRerender(tt, St);
      }
      hideOutput(st) {
        this._outputCells.get(st)?.hide();
      }
      updateOutputHeight(st, tt, St) {
        this._outputCells.get(st)?.updateOutputHeight(tt, St);
      }
      updateOutputsScroll(st) {
        for (const tt of st) this._outputCells.get(tt.cellId)?.updateScroll(tt);
      }
    }(),
    Je = class z8a {
      static highlightCodeBlock(st, tt) {
        const St = z8a.pendingCodeBlocksToHighlight.get(st);
        if (!St) return;
        const kt = ke?.createHTML(tt) ?? tt;
        St.innerHTML = kt;
        const bt = St.getRootNode();
        bt instanceof ShadowRoot && (bt.adoptedStyleSheets.includes(p) || bt.adoptedStyleSheets.push(p));
      }
      static requestHighlightCodeBlock(st) {
        const tt = [];
        let St = 0;
        for (const kt of st.querySelectorAll(".vscode-code-block")) {
          const bt = kt.getAttribute("data-vscode-code-block-lang");
          if (kt.textContent && bt) {
            const Bt = `${Date.now()}-${St++}`;
            tt.push({
              value: kt.textContent,
              lang: bt,
              id: Bt
            }), z8a.pendingCodeBlocksToHighlight.set(Bt, kt);
          }
        }
        return tt;
      }
    };
  Je.pendingCodeBlocksToHighlight = new Map();
  let ht = Je;
  class Ot {
    constructor(st, tt, St, kt, bt) {
      this._isDisposed = !1;
      const Bt = this;
      this.id = st, this._content = {
        value: St,
        version: 0,
        metadata: bt
      };
      const {
        promise: Xt,
        resolve: tn,
        reject: ln
      } = s();
      this.ready = Xt;
      let an;
      this.outputItem = Object.freeze({
        id: st,
        mime: tt,
        get metadata() {
          return Bt._content.metadata;
        },
        text: () => this._content.value,
        json: () => {},
        data: () => {
          if (an?.version === this._content.version) return an.value;
          const Nn = i.encode(this._content.value);
          return an = {
            version: this._content.version,
            value: Nn
          }, Nn;
        },
        blob() {
          return new Blob([this.data()], {
            type: this.mime
          });
        },
        _allOutputItems: [{
          mime: tt,
          getItem: async () => this.outputItem
        }]
      });
      const pn = window.document.getElementById("container"),
        In = document.createElement("div");
      In.className = "markup", In.style.position = "absolute", In.style.width = "100%", this.element = document.createElement("div"), this.element.id = this.id, this.element.classList.add("preview"), this.element.style.position = "absolute", this.element.style.top = kt + "px", this.toggleDragDropEnabled(o.dragAndDropEnabled), In.appendChild(this.element), pn.appendChild(In), this.addEventListeners(), this.updateContentAndRender(this._content.value, this._content.metadata).then(() => {
        this._isDisposed || z.observe(this.element, this.id, !1, this.id), tn();
      }, () => ln());
    }
    dispose() {
      this._isDisposed = !0, this.renderTaskAbort?.abort(), this.renderTaskAbort = void 0;
    }
    addEventListeners() {
      this.element.addEventListener("dblclick", () => {
        Ht("toggleMarkupPreview", {
          cellId: this.id
        });
      }), this.element.addEventListener("click", st => {
        Ht("clickMarkupCell", {
          cellId: this.id,
          altKey: st.altKey,
          ctrlKey: st.ctrlKey,
          metaKey: st.metaKey,
          shiftKey: st.shiftKey
        });
      }), this.element.addEventListener("contextmenu", st => {
        Ht("contextMenuMarkupCell", {
          cellId: this.id,
          clientX: st.clientX,
          clientY: st.clientY
        });
      }), this.element.addEventListener("mouseenter", () => {
        Ht("mouseEnterMarkupCell", {
          cellId: this.id
        });
      }), this.element.addEventListener("mouseleave", () => {
        Ht("mouseLeaveMarkupCell", {
          cellId: this.id
        });
      }), this.element.addEventListener("dragstart", st => {
        Kt.startDrag(st, this.id);
      }), this.element.addEventListener("drag", st => {
        Kt.updateDrag(st, this.id);
      }), this.element.addEventListener("dragend", st => {
        Kt.endDrag(st, this.id);
      });
    }
    async updateContentAndRender(st, tt) {
      this._content = {
        value: st,
        version: this._content.version + 1,
        metadata: tt
      }, this.renderTaskAbort?.abort();
      const St = new AbortController();
      this.renderTaskAbort = St;
      try {
        await mt.render(this.outputItem, void 0, this.element, this.renderTaskAbort.signal);
      } finally {
        this.renderTaskAbort === St && (this.renderTaskAbort = void 0);
      }
      const kt = this.element.shadowRoot ?? this.element,
        bt = [];
      for (const Xt of kt.children) switch (Xt.tagName) {
        case "LINK":
        case "SCRIPT":
        case "STYLE":
          break;
        default:
          bt.push(Xt.outerHTML);
          break;
      }
      const Bt = ht.requestHighlightCodeBlock(kt);
      Ht("renderedMarkup", {
        cellId: this.id,
        html: bt.join(""),
        codeBlocks: Bt
      }), j.updateHeight(this.id, this.element.offsetHeight, {
        isOutput: !1
      });
    }
    show(st, tt, St) {
      this.element.style.visibility = "", this.element.style.top = `${st}px`, typeof tt == "string" || St ? this.updateContentAndRender(tt ?? this._content.value, St ?? this._content.metadata) : this.updateMarkupDimensions();
    }
    hide() {
      this.element.style.visibility = "hidden";
    }
    unhide() {
      this.element.style.visibility = "", this.updateMarkupDimensions();
    }
    remove() {
      this.element.remove();
    }
    async updateMarkupDimensions() {
      j.updateHeight(this.id, this.element.offsetHeight, {
        isOutput: !1
      });
    }
    setSelected(st) {
      this.element.classList.toggle("selected", st);
    }
    toggleDragDropEnabled(st) {
      st ? (this.element.classList.add("draggable"), this.element.setAttribute("draggable", "true")) : (this.element.classList.remove("draggable"), this.element.removeAttribute("draggable"));
    }
  }
  class Tt {
    constructor(st) {
      this.outputElements = new Map();
      const tt = window.document.getElementById("container"),
        St = oe(st);
      tt.appendChild(St), this.element = document.createElement("div"), this.element.style.position = "absolute", this.element.style.outline = "0", this.element.id = st, this.element.classList.add("cell_container"), tt.appendChild(this.element), this.element = this.element;
      const kt = oe(st, !0);
      tt.appendChild(kt);
    }
    dispose() {
      for (const st of this.outputElements.values()) st.dispose();
      this.outputElements.clear();
    }
    createOutputElement(st) {
      let tt = this.outputElements.get(st.outputId);
      return tt || (tt = new Wt(st.outputId), this.element.appendChild(tt.element), this.outputElements.set(st.outputId, tt)), tt.createOutputElement(st.outputId, st.outputOffset, st.left, st.cellId);
    }
    async renderOutputElement(st, tt, St) {
      const kt = Date.now(),
        bt = this.createOutputElement(st);
      if (await bt.render(st.content, st.rendererId, tt, St), bt.element.style.visibility = st.initiallyHidden ? "hidden" : "", st.executionId && st.rendererId) {
        let Bt;
        st.content.type === 1 && (Bt = st.content.output.valueBytes.length), Bt !== void 0 && Bt > 0 && Bt < 100 * 1024 && Ht("notebookPerformanceMessage", {
          cellId: st.cellId,
          executionId: st.executionId,
          duration: Date.now() - kt,
          rendererId: st.rendererId,
          outputSize: Bt
        });
      }
    }
    clearOutput(st, tt) {
      const St = this.outputElements.get(st);
      St?.clear(tt), St?.dispose(), this.outputElements.delete(st);
    }
    show(st, tt) {
      this.outputElements.get(st) && (this.element.style.visibility = "", this.element.style.top = `${tt}px`);
    }
    hide() {
      this.element.style.visibility = "hidden";
    }
    updateContentAndRerender(st, tt) {
      this.outputElements.get(st)?.updateContentAndRender(tt);
    }
    updateOutputHeight(st, tt) {
      this.outputElements.get(st)?.updateHeight(tt);
    }
    updateScroll(st) {
      this.element.style.top = `${st.cellTop}px`;
      const tt = this.outputElements.get(st.outputId);
      tt && (tt.updateScroll(st.outputOffset), st.forceDisplay && tt.outputNode && (tt.outputNode.element.style.visibility = "")), st.forceDisplay && (this.element.style.visibility = "");
    }
  }
  class Wt {
    constructor(st) {
      this.outputId = st, this.element = document.createElement("div"), this.element.classList.add("output_container"), this.element.setAttribute("data-vscode-context", JSON.stringify({
        preventDefaultContextMenuItems: !0
      })), this.element.style.position = "absolute", this.element.style.overflow = "hidden";
    }
    get outputNode() {
      return this._outputNode;
    }
    dispose() {
      this._outputNode?.dispose();
    }
    clear(st) {
      st && mt.clearOutput(st, this.outputId), this.element.remove();
    }
    updateHeight(st) {
      this.element.style.maxHeight = `${st}px`, this.element.style.height = `${st}px`;
    }
    updateScroll(st) {
      this.element.style.top = `${st}px`;
    }
    createOutputElement(st, tt, St, kt) {
      return this.element.innerText = "", this.element.style.maxHeight = "0px", this.element.style.top = `${tt}px`, this._outputNode?.dispose(), this._outputNode = new Pt(st, St, kt), this.element.appendChild(this._outputNode.element), this._outputNode;
    }
    updateContentAndRender(st) {
      this._outputNode?.updateAndRerender(st);
    }
  }
  h.postMessage({
    __vscode_notebook_message: !0,
    type: "initialized"
  });
  for (const gt of e.staticPreloadsData) rt.load(gt.entrypoint);
  function Ht(gt, st) {
    h.postMessage({
      __vscode_notebook_message: !0,
      type: gt,
      ...st
    });
  }
  class Pt {
    constructor(st, tt, St) {
      this.outputId = st, this.cellId = St, this.hasResizeObserver = !1, this.element = document.createElement("div"), this.element.id = st, this.element.classList.add("output"), this.element.style.position = "absolute", this.element.style.top = "0px", this.element.style.left = tt + "px", this.element.style.padding = `${e.style.outputNodePadding}px ${e.style.outputNodePadding}px ${e.style.outputNodePadding}px ${e.style.outputNodeLeftPadding}`, this.element.addEventListener("mouseenter", () => {
        Ht("mouseenter", {
          id: st
        });
      }), this.element.addEventListener("mouseleave", () => {
        Ht("mouseleave", {
          id: st
        });
      });
    }
    dispose() {
      this.renderTaskAbort?.abort(), this.renderTaskAbort = void 0;
    }
    async render(st, tt, St, kt) {
      if (this.renderTaskAbort?.abort(), this.renderTaskAbort = void 0, this._content = {
        preferredRendererId: tt,
        preloadErrors: St
      }, st.type === 0) {
        const pn = ke?.createHTML(st.htmlContent) ?? st.htmlContent;
        this.element.innerHTML = pn;
      } else if (St.some(pn => pn instanceof Error)) {
        const pn = St.filter(In => In instanceof Error);
        pe("Error loading preloads", this.element, pn);
      } else {
        const pn = Ce(this.outputId, st.output.mime, st.metadata, st.output.valueBytes, st.allOutputs, st.output.appended),
          In = new AbortController();
        this.renderTaskAbort = In, kt?.addEventListener("abort", () => In.abort());
        try {
          await mt.render(pn, tt, this.element, In.signal);
        } finally {
          this.renderTaskAbort === In && (this.renderTaskAbort = void 0);
        }
      }
      this.hasResizeObserver || (this.hasResizeObserver = !0, z.observe(this.element, this.outputId, !0, this.cellId));
      const bt = this.element.offsetHeight,
        Bt = document.defaultView.getComputedStyle(this.element),
        Xt = parseFloat(Bt.paddingTop) + parseFloat(Bt.paddingBottom),
        tn = bt - Xt;
      q(tn) && Bt.padding === "0px" ? (j.updateHeight(this.outputId, bt + e.style.outputNodePadding * 2, {
        isOutput: !0,
        init: !0
      }), this.element.style.padding = `${e.style.outputNodePadding}px ${e.style.outputNodePadding}px ${e.style.outputNodePadding}px ${e.style.outputNodeLeftPadding}`) : q(tn) ? (j.updateHeight(this.outputId, this.element.offsetHeight, {
        isOutput: !0,
        init: !0
      }), this.element.style.padding = `0 ${e.style.outputNodePadding}px 0 ${e.style.outputNodeLeftPadding}`) : j.updateHeight(this.outputId, 0, {
        isOutput: !0,
        init: !0
      });
      const ln = this.element.shadowRoot ?? this.element,
        an = ht.requestHighlightCodeBlock(ln);
      an.length > 0 && Ht("renderedCellOutput", {
        codeBlocks: an
      });
    }
    updateAndRerender(st) {
      this._content && this.render(st, this._content.preferredRendererId, this._content.preloadErrors);
    }
  }
  const Kt = new class {
    constructor() {
      window.document.addEventListener("dragover", st => {
        st.preventDefault();
      }), window.document.addEventListener("drop", st => {
        st.preventDefault();
        const tt = this.currentDrag;
        tt && (this.currentDrag = void 0, Ht("cell-drop", {
          cellId: tt.cellId,
          ctrlKey: st.ctrlKey,
          altKey: st.altKey,
          dragOffsetY: st.clientY
        }));
      });
    }
    startDrag(st, tt) {
      if (!st.dataTransfer || !o.dragAndDropEnabled) return;
      this.currentDrag = {
        cellId: tt,
        clientY: st.clientY
      };
      const St = 9999;
      this.dragOverlay || (this.dragOverlay = document.createElement("div"), this.dragOverlay.style.position = "absolute", this.dragOverlay.style.top = "0", this.dragOverlay.style.left = "0", this.dragOverlay.style.zIndex = `${St}`, this.dragOverlay.style.width = "100%", this.dragOverlay.style.height = "100%", this.dragOverlay.style.background = "transparent", window.document.body.appendChild(this.dragOverlay)), st.target.style.zIndex = `${St + 1}`, st.target.classList.add("dragging"), Ht("cell-drag-start", {
        cellId: tt,
        dragOffsetY: st.clientY
      });
      const kt = () => {
        this.currentDrag?.cellId === tt && (Ht("cell-drag", {
          cellId: tt,
          dragOffsetY: this.currentDrag.clientY
        }), window.requestAnimationFrame(kt));
      };
      window.requestAnimationFrame(kt);
    }
    updateDrag(st, tt) {
      tt !== this.currentDrag?.cellId ? this.currentDrag = void 0 : this.currentDrag = {
        cellId: tt,
        clientY: st.clientY
      };
    }
    endDrag(st, tt) {
      this.currentDrag = void 0, st.target.classList.remove("dragging"), Ht("cell-drag-end", {
        cellId: tt
      }), this.dragOverlay && (this.dragOverlay.remove(), this.dragOverlay = void 0), st.target.style.zIndex = "";
    }
  }();