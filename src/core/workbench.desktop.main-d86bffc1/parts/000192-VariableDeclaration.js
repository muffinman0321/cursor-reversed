var y6e,
  fil,
  vil,
  Fue,
  Ohs,
  i9t,
  r9t,
  _il,
  ckn = W({
    "markdownHoverParticipant.js"() {
      "use strict";

      I(), Jt(), br(), Lr(), kg(), we(), P5(), L1i(), rr(), El(), Eve(), ut(), Sn(), lo(), Ih(), Vp(), hh(), Si(), Ar(), ii(), ao(), Rb(), Hr(), yu(), gn(), pil(), wi(), y6e = ze, fil = Fi("hover-increase-verbosity", Oe.add, k(1272, null)), vil = Fi("hover-decrease-verbosity", Oe.remove, k(1273, null)), Fue = class {
        constructor(e, t, n, i, r, s = void 0) {
          this.owner = e, this.range = t, this.contents = n, this.isBeforeContent = i, this.ordinal = r, this.source = s;
        }
        isValidForHoverAnchor(e) {
          return e.type === 1 && this.range.startColumn <= e.range.startColumn && this.range.endColumn >= e.range.endColumn;
        }
      }, Ohs = class {
        constructor(e, t, n) {
          this.hover = e, this.hoverProvider = t, this.hoverPosition = n;
        }
        supportsVerbosityAction(e) {
          switch (e) {
            case H3.Increase:
              return this.hover.canIncreaseVerbosity ?? !1;
            case H3.Decrease:
              return this.hover.canDecreaseVerbosity ?? !1;
          }
        }
      }, i9t = class {
        constructor(e, t, n, i, r, s, o, a) {
          this._editor = e, this._languageService = t, this._openerService = n, this._configurationService = i, this._languageFeaturesService = r, this._keybindingService = s, this._hoverService = o, this._commandService = a, this.hoverOrdinal = 3;
        }
        createLoadingMessage(e) {
          return new Fue(this, e.range, [new Lc().appendText(k(1274, null))], !1, 2e3);
        }
        computeSync(e, t) {
          if (!this._editor.hasModel() || e.type !== 1) return [];
          if (this._editor.isChatCodeblock === !0) return [];
          const n = this._editor.getModel(),
            i = e.range.startLineNumber,
            r = n.getLineMaxColumn(i),
            s = [];
          let o = 1e3;
          const a = n.getLineLength(i),
            c = n.getLanguageIdAtPosition(e.range.startLineNumber, e.range.startColumn),
            l = this._editor.getOption(122),
            u = this._configurationService.getValue("editor.maxTokenizationLineLength", {
              overrideIdentifier: c
            });
          let h = !1;
          l >= 0 && a > l && e.range.startColumn >= l && (h = !0, s.push(new Fue(this, e.range, [{
            value: k(1275, null)
          }], !1, o++))), !h && typeof u == "number" && a >= u && s.push(new Fue(this, e.range, [{
            value: k(1276, null)
          }], !1, o++));
          let p = !1;
          for (const g of t) {
            const f = g.range.startLineNumber === i ? g.range.startColumn : 1,
              v = g.range.endLineNumber === i ? g.range.endColumn : r,
              b = g.options.hoverMessage;
            if (!b || T5t(b)) continue;
            g.options.beforeContentClassName && (p = !0);
            const y = new _t(e.range.startLineNumber, f, e.range.startLineNumber, v);
            s.push(new Fue(this, y, fV(b), p, o++));
          }
          return s;
        }
        computeAsync(e, t, n, i) {
          if (!this._editor.hasModel() || e.type !== 1 || this._editor.isChatCodeblock === !0) return NW.EMPTY;
          const r = this._editor.getModel(),
            s = this._languageFeaturesService.hoverProvider;
          return s.has(r) ? this._getMarkdownHovers(s, r, e, i) : NW.EMPTY;
        }
        _getMarkdownHovers(e, t, n, i) {
          if (this._editor.isChatCodeblock === !0) return NW.EMPTY;
          const r = n.range.getStartPosition();
          return Nhs(e, t, r, i).filter(a => !T5t(a.hover.contents)).map(a => {
            const c = a.hover.range ? _t.lift(a.hover.range) : n.range,
              l = new Ohs(a.hover, a.provider, r);
            return new Fue(this, c, a.hover.contents, !1, a.ordinal, l);
          });
        }
        renderHoverParts(e, t) {
          return this._renderedHoverParts = new _il(t, e.fragment, this, this._editor, this._languageService, this._openerService, this._commandService, this._keybindingService, this._hoverService, this._configurationService, e.onContentsChanged), this._renderedHoverParts;
        }
        handleScroll(e) {
          this._renderedHoverParts?.handleScroll(e);
        }
        getAccessibleContent(e) {
          return this._renderedHoverParts?.getAccessibleContent(e) ?? "";
        }
        doesMarkdownHoverAtIndexSupportVerbosityAction(e, t) {
          return this._renderedHoverParts?.doesMarkdownHoverAtIndexSupportVerbosityAction(e, t) ?? !1;
        }
        updateMarkdownHoverVerbosityLevel(e, t) {
          return Promise.resolve(this._renderedHoverParts?.updateMarkdownHoverPartVerbosityLevel(e, t));
        }
      }, i9t = re([C(1, gc), C(2, zs), C(3, qt), C(4, sl), C(5, Yr), C(6, _a), C(7, Wn)], i9t), r9t = class {
        constructor(e, t, n, i) {
          this.hoverPart = e, this.hoverElement = t, this.disposables = n, this.actionsContainer = i;
        }
        get hoverAccessibleContent() {
          return this.hoverElement.innerText.trim();
        }
        dispose() {
          this.disposables.dispose();
        }
      }, _il = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u) {
          this._hoverParticipant = n, this._editor = i, this._languageService = r, this._openerService = s, this._commandService = o, this._keybindingService = a, this._hoverService = c, this._configurationService = l, this._onFinishedRendering = u, this._ongoingHoverOperations = new Map(), this._disposables = new We(), this.renderedHoverParts = this._renderHoverParts(e, t, this._onFinishedRendering), this._disposables.add(en(() => {
            this.renderedHoverParts.forEach(h => {
              h.dispose();
            }), this._ongoingHoverOperations.forEach(h => {
              h.tokenSource.dispose(!0);
            });
          }));
        }
        _renderHoverParts(e, t, n) {
          return e.sort(OP(i => i.ordinal, b5)), e.map(i => {
            const r = this._renderHoverPart(i, n);
            return t.appendChild(r.hoverElement), r;
          });
        }
        _renderHoverPart(e, t) {
          const n = this._renderMarkdownHover(e, t),
            i = n.hoverElement,
            r = e.source,
            s = new We();
          if (s.add(n), !r) return new r9t(e, i, s);
          const o = r.supportsVerbosityAction(H3.Increase),
            a = r.supportsVerbosityAction(H3.Decrease);
          if (!o && !a) return new r9t(e, i, s);
          const c = y6e("div.verbosity-actions"),
            l = i.firstElementChild;
          if (!cu(l)) return new r9t(e, i, s);
          l.prepend(c);
          const u = y6e("div.verbosity-actions-inner");
          return c.append(u), s.add(this._renderHoverExpansionAction(u, H3.Increase, o)), s.add(this._renderHoverExpansionAction(u, H3.Decrease, a)), new r9t(e, i, s, u);
        }
        _renderMarkdownHover(e, t) {
          const n = document.createElement("div"),
            i = y6e("div.hover-row");
          n.appendChild(i), i.tabIndex = 0;
          const r = mil(this._editor, e, this._languageService, this._openerService, t);
          return i.appendChild(r.hoverElement), {
            hoverPart: e,
            hoverElement: n,
            dispose: () => {
              r.dispose();
            }
          };
        }
        _renderHoverExpansionAction(e, t, n) {
          const i = new We(),
            r = t === H3.Increase,
            s = Ze(e, y6e(Ft.asCSSSelector(r ? fil : vil)));
          s.tabIndex = 0;
          const o = i.add(new Lue("mouse", void 0, {
            target: e,
            position: {
              hoverPosition: Al.LEFT
            }
          }, this._configurationService, this._hoverService));
          if (i.add(this._hoverService.setupManagedHover(o, s, gil(this._keybindingService, t))), !n) return s.classList.add("disabled"), i;
          s.classList.add("enabled");
          const a = () => this._commandService.executeCommand(t === H3.Increase ? cvt : lvt, {
            focus: !0
          });
          return i.add(new zds(s, a)), i.add(new Kds(s, a, [ve.Enter, ve.Space])), i;
        }
        handleScroll(e) {
          this.renderedHoverParts.forEach(t => {
            const n = t.actionsContainer;
            if (!n) return;
            const i = t.hoverElement,
              s = e.scrollTop + e.height,
              o = i.offsetTop,
              a = i.clientHeight,
              c = o + a,
              l = 22;
            let u;
            c <= s || o >= s ? u = a - l : u = s - o - l, n.style.top = `${u}px`;
          });
        }
        async updateMarkdownHoverPartVerbosityLevel(e, t) {
          const n = this._editor.getModel();
          if (!n) return;
          const i = this._getRenderedHoverPartAtIndex(t),
            r = i?.hoverPart.source;
          if (!i || !r?.supportsVerbosityAction(e)) return;
          const s = await this._fetchHover(r, n, e);
          if (!s) return;
          const o = new Ohs(s, r.hoverProvider, r.hoverPosition),
            a = i.hoverPart,
            c = new Fue(this._hoverParticipant, a.range, s.contents, a.isBeforeContent, a.ordinal, o),
            l = this._updateRenderedHoverPart(t, c);
          if (l) return {
            hoverPart: c,
            hoverElement: l.hoverElement
          };
        }
        getAccessibleContent(e) {
          const t = this.renderedHoverParts.findIndex(s => s.hoverPart === e);
          if (t === -1) return;
          const n = this._getRenderedHoverPartAtIndex(t);
          return n ? n.hoverElement.innerText.replace(/[^\S\n\r]+/gu, " ") : void 0;
        }
        doesMarkdownHoverAtIndexSupportVerbosityAction(e, t) {
          const n = this._getRenderedHoverPartAtIndex(e),
            i = n?.hoverPart.source;
          return !(!n || !i?.supportsVerbosityAction(t));
        }
        async _fetchHover(e, t, n) {
          let i = n === H3.Increase ? 1 : -1;
          const r = e.hoverProvider,
            s = this._ongoingHoverOperations.get(r);
          s && (s.tokenSource.cancel(), i += s.verbosityDelta);
          const o = new So();
          this._ongoingHoverOperations.set(r, {
            verbosityDelta: i,
            tokenSource: o
          });
          const a = {
            verbosityRequest: {
              verbosityDelta: i,
              previousHover: e.hover
            }
          };
          let c;
          try {
            c = await Promise.resolve(r.provideHover(t, e.hoverPosition, o.token, a));
          } catch (l) {
            s1(l);
          }
          return o.dispose(), this._ongoingHoverOperations.delete(r), c;
        }
        _updateRenderedHoverPart(e, t) {
          if (e >= this.renderedHoverParts.length || e < 0) return;
          const n = this._renderHoverPart(t, this._onFinishedRendering),
            i = this.renderedHoverParts[e],
            r = i.hoverElement,
            s = n.hoverElement,
            o = Array.from(s.children);
          r.replaceChildren(...o);
          const a = new r9t(t, r, n.disposables, n.actionsContainer);
          return i.dispose(), this.renderedHoverParts[e] = a, a;
        }
        _getRenderedHoverPartAtIndex(e) {
          return this.renderedHoverParts[e];
        }
        dispose() {
          this._disposables.dispose();
        }
      };
    }
  }),
  MXe = W({
    "colorPicker.css"() {}
  }),
  Fhs,
  bil,
  xKg = W({
    "colorPickerSaturationBox.js"() {
      "use strict";

      I(), MXe(), Jt(), n5t(), Tm(), Ct(), we(), Fhs = ze, bil = class extends Ee {
        constructor(e, t, n) {
          super(), this.model = t, this.pixelRatio = n, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onColorFlushed = this._register(new be()), this.onColorFlushed = this._onColorFlushed.event, this._domNode = Fhs(".saturation-wrap"), Ze(e, this._domNode), this._canvas = document.createElement("canvas"), this._canvas.className = "saturation-box", Ze(this._domNode, this._canvas), this.selection = Fhs(".saturation-selection"), Ze(this._domNode, this.selection), this.layout(), this._register(Yt(this._domNode, On.POINTER_DOWN, i => this.onPointerDown(i))), this._register(this.model.onDidChangeColor(this.onDidChangeColor, this)), this.monitor = null;
        }
        get domNode() {
          return this._domNode;
        }
        get canvas() {
          return this._canvas;
        }
        onPointerDown(e) {
          if (!e.target || !(e.target instanceof Element)) return;
          this.monitor = this._register(new Dft());
          const t = Nk(this._domNode);
          e.target !== this.selection && this.onDidChangePosition(e.offsetX, e.offsetY), this.monitor.startMonitoring(e.target, e.pointerId, e.buttons, i => this.onDidChangePosition(i.pageX - t.left, i.pageY - t.top), () => null);
          const n = Yt(e.target.ownerDocument, On.POINTER_UP, () => {
            this._onColorFlushed.fire(), n.dispose(), this.monitor && (this.monitor.stopMonitoring(!0), this.monitor = null);
          }, !0);
        }
        onDidChangePosition(e, t) {
          const n = Math.max(0, Math.min(1, e / this.width)),
            i = Math.max(0, Math.min(1, 1 - t / this.height));
          this.paintSelection(n, i), this._onDidChange.fire({
            s: n,
            v: i
          });
        }
        layout() {
          this.width = this._domNode.offsetWidth, this.height = this._domNode.offsetHeight, this._canvas.width = this.width * this.pixelRatio, this._canvas.height = this.height * this.pixelRatio, this.paint();
          const e = this.model.color.hsva;
          this.paintSelection(e.s, e.v);
        }
        paint() {
          const e = this.model.color.hsva,
            t = new Ri(new A9e(e.h, 1, 1, 1)),
            n = this._canvas.getContext("2d"),
            i = n.createLinearGradient(0, 0, this._canvas.width, 0);
          i.addColorStop(0, "rgba(255, 255, 255, 1)"), i.addColorStop(.5, "rgba(255, 255, 255, 0.5)"), i.addColorStop(1, "rgba(255, 255, 255, 0)");
          const r = n.createLinearGradient(0, 0, 0, this._canvas.height);
          r.addColorStop(0, "rgba(0, 0, 0, 0)"), r.addColorStop(1, "rgba(0, 0, 0, 1)"), n.rect(0, 0, this._canvas.width, this._canvas.height), n.fillStyle = Ri.Format.CSS.format(t), n.fill(), n.fillStyle = i, n.fill(), n.fillStyle = r, n.fill();
        }
        paintSelection(e, t) {
          this.selection.style.left = `${e * this.width}px`, this.selection.style.top = `${this.height - t * this.height}px`;
        }
        onDidChangeColor(e) {
          if (this.monitor && this.monitor.isMonitoring()) return;
          this.paint();
          const t = e.hsva;
          this.paintSelection(t.s, t.v);
        }
      };
    }
  }),
  yil,
  AKg = W({
    "colorPickerInsertButton.js"() {
      "use strict";

      I(), MXe(), Jt(), Ct(), we(), yil = class extends Ee {
        constructor(e) {
          super(), this._onClicked = this._register(new be()), this.onClicked = this._onClicked.event, this._button = Ze(e, document.createElement("button")), this._button.classList.add("insert-button"), this._button.textContent = "Insert", this._register(Yt(this._button, On.CLICK, () => {
            this._onClicked.fire();
          }));
        }
        get button() {
          return this._button;
        }
      };
    }
  }),
  s9t,
  Bhs,
  Sil,
  kil,
  RKg = W({
    "colorPickerStrip.js"() {
      "use strict";

      I(), MXe(), Jt(), n5t(), Tm(), Ct(), we(), s9t = ze, Bhs = class extends Ee {
        constructor(e, t, n) {
          super(), this.model = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onColorFlushed = this._register(new be()), this.onColorFlushed = this._onColorFlushed.event, n === "standalone" ? (this.domNode = Ze(e, s9t(".standalone-strip")), this.overlay = Ze(this.domNode, s9t(".standalone-overlay"))) : (this.domNode = Ze(e, s9t(".strip")), this.overlay = Ze(this.domNode, s9t(".overlay"))), this.slider = Ze(this.domNode, s9t(".slider")), this.slider.style.top = "0px", this._register(Yt(this.domNode, On.POINTER_DOWN, i => this.onPointerDown(i))), this._register(t.onDidChangeColor(this.onDidChangeColor, this)), this.layout();
        }
        layout() {
          this.height = this.domNode.offsetHeight - this.slider.offsetHeight;
          const e = this.getValue(this.model.color);
          this.updateSliderPosition(e);
        }
        onDidChangeColor(e) {
          const t = this.getValue(e);
          this.updateSliderPosition(t);
        }
        onPointerDown(e) {
          if (!e.target || !(e.target instanceof Element)) return;
          const t = this._register(new Dft()),
            n = Nk(this.domNode);
          this.domNode.classList.add("grabbing"), e.target !== this.slider && this.onDidChangeTop(e.offsetY), t.startMonitoring(e.target, e.pointerId, e.buttons, r => this.onDidChangeTop(r.pageY - n.top), () => null);
          const i = Yt(e.target.ownerDocument, On.POINTER_UP, () => {
            this._onColorFlushed.fire(), i.dispose(), t.stopMonitoring(!0), this.domNode.classList.remove("grabbing");
          }, !0);
        }
        onDidChangeTop(e) {
          const t = Math.max(0, Math.min(1, 1 - e / this.height));
          this.updateSliderPosition(t), this._onDidChange.fire(t);
        }
        updateSliderPosition(e) {
          this.slider.style.top = `${(1 - e) * this.height}px`;
        }
      }, Sil = class extends Bhs {
        constructor(e, t, n) {
          super(e, t, n), this.domNode.classList.add("opacity-strip"), this.onDidChangeColor(this.model.color);
        }
        onDidChangeColor(e) {
          super.onDidChangeColor(e);
          const {
              r: t,
              g: n,
              b: i
            } = e.rgba,
            r = new Ri(new Gs(t, n, i, 1)),
            s = new Ri(new Gs(t, n, i, 0));
          this.overlay.style.background = `linear-gradient(to bottom, ${r} 0%, ${s} 100%)`;
        }
        getValue(e) {
          return e.hsva.a;
        }
      }, kil = class extends Bhs {
        constructor(e, t, n) {
          super(e, t, n), this.domNode.classList.add("hue-strip");
        }
        getValue(e) {
          return 1 - e.hsva.h / 360;
        }
      };
    }
  }),
  wil,
  Cil,
  MKg = W({
    "colorPickerBody.js"() {
      "use strict";

      I(), MXe(), Jt(), Tm(), we(), xKg(), AKg(), RKg(), wil = ze, Cil = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.model = t, this.pixelRatio = n, this._insertButton = null, this._domNode = wil(".colorpicker-body"), Ze(e, this._domNode), this._saturationBox = new bil(this._domNode, this.model, this.pixelRatio), this._register(this._saturationBox), this._register(this._saturationBox.onDidChange(this.onDidSaturationValueChange, this)), this._register(this._saturationBox.onColorFlushed(this.flushColor, this)), this._opacityStrip = new Sil(this._domNode, this.model, i), this._register(this._opacityStrip), this._register(this._opacityStrip.onDidChange(this.onDidOpacityChange, this)), this._register(this._opacityStrip.onColorFlushed(this.flushColor, this)), this._hueStrip = new kil(this._domNode, this.model, i), this._register(this._hueStrip), this._register(this._hueStrip.onDidChange(this.onDidHueChange, this)), this._register(this._hueStrip.onColorFlushed(this.flushColor, this)), i === "standalone" && (this._insertButton = this._register(new yil(this._domNode)), this._domNode.classList.add("standalone-colorpicker"));
        }
        flushColor() {
          this.model.flushColor();
        }
        onDidSaturationValueChange({
          s: e,
          v: t
        }) {
          const n = this.model.color.hsva;
          this.model.color = new Ri(new A9e(n.h, e, t, n.a));
        }
        onDidOpacityChange(e) {
          const t = this.model.color.hsva;
          this.model.color = new Ri(new A9e(t.h, t.s, t.v, e));
        }
        onDidHueChange(e) {
          const t = this.model.color.hsva,
            n = (1 - e) * 360;
          this.model.color = new Ri(new A9e(n === 360 ? 0 : n, t.s, t.v, t.a));
        }
        get domNode() {
          return this._domNode;
        }
        get saturationBox() {
          return this._saturationBox;
        }
        get opacityStrip() {
          return this._opacityStrip;
        }
        get hueStrip() {
          return this._hueStrip;
        }
        get enterButton() {
          return this._insertButton;
        }
        layout() {
          this._saturationBox.layout(), this._opacityStrip.layout(), this._hueStrip.layout();
        }
      };
    }
  }),
  Til,
  Eil,
  DKg = W({
    "colorPickerCloseButton.js"() {
      "use strict";

      I(), MXe(), Jt(), we(), ut(), Ct(), hh(), Ar(), Si(), Til = ze, Eil = class extends Ee {
        constructor(e) {
          super(), this._onClicked = this._register(new be()), this.onClicked = this._onClicked.event, this._button = document.createElement("div"), this._button.classList.add("close-button"), Ze(e, this._button);
          const t = document.createElement("div");
          t.classList.add("close-button-inner-div"), Ze(this._button, t), Ze(t, Til(".button" + Ft.asCSSSelector(Fi("color-picker-close", Oe.close, k(1021, null))))).classList.add("close-icon"), this._register(Yt(this._button, On.CLICK, () => {
            this._onClicked.fire();
          }));
        }
      };
    }
  }),
  lkn,
  Iil,
  PKg = W({
    "colorPickerHeader.js"() {
      "use strict";

      I(), MXe(), Jt(), Tm(), we(), ut(), oc(), DKg(), lkn = ze, Iil = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.model = t, this.type = i, this._closeButton = null, this._domNode = lkn(".colorpicker-header"), Ze(e, this._domNode), this._pickedColorNode = Ze(this._domNode, lkn(".picked-color")), Ze(this._pickedColorNode, lkn("span.codicon.codicon-color-mode")), this._pickedColorPresentation = Ze(this._pickedColorNode, document.createElement("span")), this._pickedColorPresentation.classList.add("picked-color-presentation");
          const r = k(1022, null);
          this._pickedColorNode.setAttribute("title", r), this._originalColorNode = Ze(this._domNode, lkn(".original-color")), this._originalColorNode.style.backgroundColor = Ri.Format.CSS.format(this.model.originalColor) || "", this.backgroundColor = n.getColorTheme().getColor(wYe) || Ri.white, this._register(n.onDidColorThemeChange(s => {
            this.backgroundColor = s.getColor(wYe) || Ri.white;
          })), this._register(Yt(this._pickedColorNode, On.CLICK, () => this.model.selectNextColorPresentation())), this._register(Yt(this._originalColorNode, On.CLICK, () => {
            this.model.color = this.model.originalColor, this.model.flushColor();
          })), this._register(t.onDidChangeColor(this.onDidChangeColor, this)), this._register(t.onDidChangePresentation(this.onDidChangePresentation, this)), this._pickedColorNode.style.backgroundColor = Ri.Format.CSS.format(t.color) || "", this._pickedColorNode.classList.toggle("light", t.color.rgba.a < .5 ? this.backgroundColor.isLighter() : t.color.isLighter()), this.onDidChangeColor(this.model.color), this.type === "standalone" && (this._domNode.classList.add("standalone-colorpicker"), this._closeButton = this._register(new Eil(this._domNode)));
        }
        get domNode() {
          return this._domNode;
        }
        get closeButton() {
          return this._closeButton;
        }
        get pickedColorNode() {
          return this._pickedColorNode;
        }
        get originalColorNode() {
          return this._originalColorNode;
        }
        onDidChangeColor(e) {
          this._pickedColorNode.style.backgroundColor = Ri.Format.CSS.format(e) || "", this._pickedColorNode.classList.toggle("light", e.rgba.a < .5 ? this.backgroundColor.isLighter() : e.isLighter()), this.onDidChangePresentation();
        }
        onDidChangePresentation() {
          this._pickedColorPresentation.textContent = this.model.presentation ? this.model.presentation.label : "";
        }
      };
    }
  }),
  xil,
  Uhs,
  $hs,
  Ail = W({
    "hoverColorPickerWidget.js"() {
      "use strict";

      I(), MXe(), yee(), Jt(), QO(), MKg(), PKg(), xil = ze, Uhs = class PYm extends mR {
        constructor(t, n, i, r, s) {
          super(), this.model = n, this.pixelRatio = i, this._register(M5.getInstance(Ii(t)).onDidChange(() => this.layout())), this._domNode = xil(".colorpicker-widget"), t.appendChild(this._domNode), this.header = this._register(new Iil(this._domNode, this.model, r, s)), this.body = this._register(new Cil(this._domNode, this.model, this.pixelRatio, s));
        }
        getId() {
          return PYm.ID;
        }
        layout() {
          this.body.layout();
        }
        get domNode() {
          return this._domNode;
        }
      }, Uhs.ID = "editor.contrib.colorPickerWidget", $hs = Uhs;
    }
  }),
  Ril,
  LKg = W({
    "colorPickerModel.js"() {
      "use strict";

      I(), Ct(), Ril = class {
        constructor(e, t, n) {
          this.presentationIndex = n, this._onColorFlushed = new be(), this.onColorFlushed = this._onColorFlushed.event, this._onDidChangeColor = new be(), this.onDidChangeColor = this._onDidChangeColor.event, this._onDidChangePresentation = new be(), this.onDidChangePresentation = this._onDidChangePresentation.event, this.originalColor = e, this._color = e, this._colorPresentations = t;
        }
        get color() {
          return this._color;
        }
        set color(e) {
          this._color.equals(e) || (this._color = e, this._onDidChangeColor.fire(e));
        }
        get presentation() {
          return this.colorPresentations[this.presentationIndex];
        }
        get colorPresentations() {
          return this._colorPresentations;
        }
        set colorPresentations(e) {
          this._colorPresentations = e, this.presentationIndex > e.length - 1 && (this.presentationIndex = 0), this._onDidChangePresentation.fire(this.presentation);
        }
        selectNextColorPresentation() {
          this.presentationIndex = (this.presentationIndex + 1) % this.colorPresentations.length, this.flushColor(), this._onDidChangePresentation.fire(this.presentation);
        }
        guessColorPresentation(e, t) {
          let n = -1;
          for (let i = 0; i < this.colorPresentations.length; i++) if (t.toLowerCase() === this.colorPresentations[i].label) {
            n = i;
            break;
          }
          if (n === -1) {
            const i = t.split("(")[0].toLowerCase();
            for (let r = 0; r < this.colorPresentations.length; r++) if (this.colorPresentations[r].label.toLowerCase().startsWith(i)) {
              n = r;
              break;
            }
          }
          n !== -1 && n !== this.presentationIndex && (this.presentationIndex = n, this._onDidChangePresentation.fire(this.presentation));
        }
        flushColor() {
          this._onColorFlushed.fire(this._color);
        }
      };
    }
  });
async function Mil(e, t, n) {
  const i = e.getValueInRange(t.range),
    {
      red: r,
      green: s,
      blue: o,
      alpha: a
    } = t.color,
    c = new Gs(Math.round(r * 255), Math.round(s * 255), Math.round(o * 255), a),
    l = new Ri(c),
    u = await Dnl(e, t, n, ur.None),
    h = new Ril(l, [], 0);
  return h.colorPresentations = u || [], h.guessColorPresentation(l, i), {
    range: _t.lift(t.range),
    model: h,
    provider: n
  };
}
function Dil(e, t, n) {
  const i = [],
    r = n.presentation.textEdit ?? {
      range: t,
      text: n.presentation.label,
      forceMoveMarkers: !1
    };
  i.push(r), n.presentation.additionalTextEdits && i.push(...n.presentation.additionalTextEdits);
  const s = _t.lift(r.range),
    o = e.getModel()._setTrackedRange(null, s, 3);
  return e.executeEdits("colorpicker", i), e.pushUndoStop(), e.getModel()._getTrackedRange(o) ?? s;
}
async function ukn(e, t, n, i, r) {
  const s = await Dnl(e, {
    range: i,
    color: {
      red: n.rgba.r / 255,
      green: n.rgba.g / 255,
      blue: n.rgba.b / 255,
      alpha: n.rgba.a
    }
  }, r.provider, ur.None);
  t.colorPresentations = s || [];
}
var Pil = W({
    "colorPickerParticipantUtils.js"() {
      "use strict";

      I(), Lr(), Tm(), P1i(), LKg(), rr();
    }
  }),
  Hhs,
  dkn,
  Lil = W({
    "hoverColorPickerParticipant.js"() {
      "use strict";

      I(), gn(), rr(), e9t(), Ail(), Eve(), us(), ut(), Pil(), Jt(), we(), Hhs = class LYm {
        constructor(t, n, i, r) {
          this.owner = t, this.range = n, this.model = i, this.provider = r, this.forceShowAtRange = !0;
        }
        isValidForHoverAnchor(t) {
          return t.type === 1 && this.range.startColumn <= t.range.startColumn && this.range.endColumn >= t.range.endColumn;
        }
        static fromBaseColor(t, n) {
          return new LYm(t, n.range, n.model, n.provider);
        }
      }, dkn = class {
        constructor(e, t) {
          this._editor = e, this._themeService = t, this.hoverOrdinal = 2;
        }
        computeSync(e, t, n) {
          return [];
        }
        computeAsync(e, t, n, i) {
          return NW.fromPromise(this._computeAsync(e, t, n));
        }
        async _computeAsync(e, t, n) {
          if (!this._editor.hasModel()) return [];
          if (!this._isValidRequest(n)) return [];
          const i = Ive.get(this._editor);
          if (!i) return [];
          for (const r of t) {
            if (!i.isColorDecoration(r)) continue;
            const s = i.getColorData(r.range.getStartPosition());
            if (s) return [Hhs.fromBaseColor(this, await Mil(this._editor.getModel(), s.colorInfo, s.provider))];
          }
          return [];
        }
        _isValidRequest(e) {
          const t = this._editor.getOption(154);
          switch (e) {
            case 0:
              return t === "hover" || t === "clickAndHover";
            case 1:
              return t === "click" || t === "clickAndHover";
            case 2:
              return !0;
          }
        }
        renderHoverParts(e, t) {
          const n = this._editor;
          if (t.length === 0 || !n.hasModel()) return new AXe([]);
          const i = n.getOption(68) + 8;
          e.setMinimumDimensions(new Pc(302, i));
          const r = new We(),
            s = t[0],
            o = n.getModel(),
            a = s.model;
          this._colorPicker = r.add(new $hs(e.fragment, a, n.getOption(149), this._themeService, "hover"));
          let c = !1,
            l = new _t(s.range.startLineNumber, s.range.startColumn, s.range.endLineNumber, s.range.endColumn);
          r.add(a.onColorFlushed(async h => {
            await ukn(o, a, h, l, s), c = !0, l = Dil(n, l, a);
          })), r.add(a.onDidChangeColor(h => {
            ukn(o, a, h, l, s);
          })), r.add(n.onDidChangeModelContent(h => {
            c ? c = !1 : (e.hide(), n.focus());
          }));
          const u = {
            hoverPart: Hhs.fromBaseColor(this, s),
            hoverElement: this._colorPicker.domNode,
            dispose() {
              r.dispose();
            }
          };
          return new AXe([u]);
        }
        getAccessibleContent(e) {
          return k(1023, null);
        }
        handleResize() {
          this._colorPicker?.layout();
        }
        handleHide() {
          this._colorPicker?.dispose(), this._colorPicker = void 0;
        }
        isColorPickerVisible() {
          return !!this._colorPicker;
        }
      }, dkn = re([C(1, Gr)], dkn);
    }
  });
function Whs(e, t) {
  return !!e[t];
}
function Nil(e) {
  return e === "altKey" ? Di ? new hkn(ve.Meta, "metaKey", ve.Alt, "altKey") : new hkn(ve.Ctrl, "ctrlKey", ve.Alt, "altKey") : Di ? new hkn(ve.Alt, "altKey", ve.Meta, "metaKey") : new hkn(ve.Alt, "altKey", ve.Ctrl, "ctrlKey");
}
var G1i,
  Ghs,
  hkn,
  o9t,
  pkn = W({
    "clickLinkGesture.js"() {
      "use strict";

      I(), Ct(), Hr(), we(), qn(), G1i = class {
        constructor(e, t) {
          this.target = e.target, this.isLeftClick = e.event.leftButton, this.isMiddleClick = e.event.middleButton, this.isRightClick = e.event.rightButton, this.hasTriggerModifier = Whs(e.event, t.triggerModifier), this.hasSideBySideModifier = Whs(e.event, t.triggerSideBySideModifier), this.isNoneOrSingleMouseDown = e.event.detail <= 1;
        }
      }, Ghs = class {
        constructor(e, t) {
          this.keyCodeIsTriggerKey = e.keyCode === t.triggerKey, this.keyCodeIsSideBySideKey = e.keyCode === t.triggerSideBySideKey, this.hasTriggerModifier = Whs(e, t.triggerModifier);
        }
      }, hkn = class {
        constructor(e, t, n, i) {
          this.triggerKey = e, this.triggerModifier = t, this.triggerSideBySideKey = n, this.triggerSideBySideModifier = i;
        }
        equals(e) {
          return this.triggerKey === e.triggerKey && this.triggerModifier === e.triggerModifier && this.triggerSideBySideKey === e.triggerSideBySideKey && this.triggerSideBySideModifier === e.triggerSideBySideModifier;
        }
      }, o9t = class extends Ee {
        constructor(e, t) {
          super(), this._onMouseMoveOrRelevantKeyDown = this._register(new be()), this.onMouseMoveOrRelevantKeyDown = this._onMouseMoveOrRelevantKeyDown.event, this._onExecute = this._register(new be()), this.onExecute = this._onExecute.event, this._onCancel = this._register(new be()), this.onCancel = this._onCancel.event, this._editor = e, this._extractLineNumberFromMouseEvent = t?.extractLineNumberFromMouseEvent ?? (n => n.target.position ? n.target.position.lineNumber : 0), this._opts = Nil(this._editor.getOption(79)), this._lastMouseMoveEvent = null, this._hasTriggerKeyOnMouseDown = !1, this._lineNumberOnMouseDown = 0, this._register(this._editor.onDidChangeConfiguration(n => {
            if (n.hasChanged(79)) {
              const i = Nil(this._editor.getOption(79));
              if (this._opts.equals(i)) return;
              this._opts = i, this._lastMouseMoveEvent = null, this._hasTriggerKeyOnMouseDown = !1, this._lineNumberOnMouseDown = 0, this._onCancel.fire();
            }
          })), this._register(this._editor.onMouseMove(n => this._onEditorMouseMove(new G1i(n, this._opts)))), this._register(this._editor.onMouseDown(n => this._onEditorMouseDown(new G1i(n, this._opts)))), this._register(this._editor.onMouseUp(n => this._onEditorMouseUp(new G1i(n, this._opts)))), this._register(this._editor.onKeyDown(n => this._onEditorKeyDown(new Ghs(n, this._opts)))), this._register(this._editor.onKeyUp(n => this._onEditorKeyUp(new Ghs(n, this._opts)))), this._register(this._editor.onMouseDrag(() => this._resetHandler())), this._register(this._editor.onDidChangeCursorSelection(n => this._onDidChangeCursorSelection(n))), this._register(this._editor.onDidChangeModel(n => this._resetHandler())), this._register(this._editor.onDidChangeModelContent(() => this._resetHandler())), this._register(this._editor.onDidScrollChange(n => {
            (n.scrollTopChanged || n.scrollLeftChanged) && this._resetHandler();
          }));
        }
        _onDidChangeCursorSelection(e) {
          e.selection && e.selection.startColumn !== e.selection.endColumn && this._resetHandler();
        }
        _onEditorMouseMove(e) {
          this._lastMouseMoveEvent = e, this._onMouseMoveOrRelevantKeyDown.fire([e, null]);
        }
        _onEditorMouseDown(e) {
          this._hasTriggerKeyOnMouseDown = e.hasTriggerModifier, this._lineNumberOnMouseDown = this._extractLineNumberFromMouseEvent(e);
        }
        _onEditorMouseUp(e) {
          const t = this._extractLineNumberFromMouseEvent(e);
          this._hasTriggerKeyOnMouseDown && this._lineNumberOnMouseDown && this._lineNumberOnMouseDown === t && this._onExecute.fire(e);
        }
        _onEditorKeyDown(e) {
          this._lastMouseMoveEvent && (e.keyCodeIsTriggerKey || e.keyCodeIsSideBySideKey && e.hasTriggerModifier) ? this._onMouseMoveOrRelevantKeyDown.fire([this._lastMouseMoveEvent, e]) : e.hasTriggerModifier && this._onCancel.fire();
        }
        _onEditorKeyUp(e) {
          e.keyCodeIsTriggerKey && this._onCancel.fire();
        }
        _resetHandler() {
          this._lastMouseMoveEvent = null, this._hasTriggerKeyOnMouseDown = !1, this._onCancel.fire();
        }
      };
    }
  });
function Oil(e) {
  return Ae.from({
    scheme: ft.command,
    path: e.id,
    query: e.arguments && encodeURIComponent(JSON.stringify(e.arguments))
  }).toString();
}