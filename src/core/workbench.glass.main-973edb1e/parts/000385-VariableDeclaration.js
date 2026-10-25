var Qnt,
  zhh,
  Vhh,
  x0e,
  Rta,
  Gbn,
  qbn,
  Khh,
  oui = L({
    "markdownHoverParticipant.js"() {
      "use strict";

      E(), qn(), ho(), fo(), Rk(), Ve(), Coe(), bPr(), Js(), Vp(), SRe(), Lt(), ur(), kc(), Bf(), Ey(), v_(), vs(), na(), bi(), nu(), x0(), Oa(), f1(), Xn(), Whh(), ds(), Qnt = wi, zhh = Xa("hover-increase-verbosity", yt.add, D(1272, null)), Vhh = Xa("hover-decrease-verbosity", yt.remove, D(1273, null)), x0e = class {
        constructor(t, e, n, i, r, s = void 0) {
          this.owner = t, this.range = e, this.contents = n, this.isBeforeContent = i, this.ordinal = r, this.source = s;
        }
        isValidForHoverAnchor(t) {
          return t.type === 1 && this.range.startColumn <= t.range.startColumn && this.range.endColumn >= t.range.endColumn;
        }
      }, Rta = class {
        constructor(t, e, n) {
          this.hover = t, this.hoverProvider = e, this.hoverPosition = n;
        }
        supportsVerbosityAction(t) {
          switch (t) {
            case D8.Increase:
              return this.hover.canIncreaseVerbosity ?? !1;
            case D8.Decrease:
              return this.hover.canDecreaseVerbosity ?? !1;
          }
        }
      }, Gbn = class {
        constructor(t, e, n, i, r, s, o, a) {
          this._editor = t, this._languageService = e, this._openerService = n, this._configurationService = i, this._languageFeaturesService = r, this._keybindingService = s, this._hoverService = o, this._commandService = a, this.hoverOrdinal = 3;
        }
        createLoadingMessage(t) {
          return new x0e(this, t.range, [new zg().appendText(D(1274, null))], !1, 2e3);
        }
        computeSync(t, e) {
          if (!this._editor.hasModel() || t.type !== 1) return [];
          if (this._editor.isChatCodeblock === !0) return [];
          const n = this._editor.getModel(),
            i = t.range.startLineNumber,
            r = n.getLineMaxColumn(i),
            s = [];
          let o = 1e3;
          const a = n.getLineLength(i),
            l = n.getLanguageIdAtPosition(t.range.startLineNumber, t.range.startColumn),
            c = this._editor.getOption(122),
            u = this._configurationService.getValue("editor.maxTokenizationLineLength", {
              overrideIdentifier: l
            });
          let d = !1;
          c >= 0 && a > c && t.range.startColumn >= c && (d = !0, s.push(new x0e(this, t.range, [{
            value: D(1275, null)
          }], !1, o++))), !d && typeof u == "number" && a >= u && s.push(new x0e(this, t.range, [{
            value: D(1276, null)
          }], !1, o++));
          let h = !1;
          for (const p of e) {
            const f = p.range.startLineNumber === i ? p.range.startColumn : 1,
              g = p.range.endLineNumber === i ? p.range.endColumn : r,
              _ = p.options.hoverMessage;
            if (!_ || dbn(_)) continue;
            p.options.beforeContentClassName && (h = !0);
            const b = new zt(t.range.startLineNumber, f, t.range.startLineNumber, g);
            s.push(new x0e(this, b, Tte(_), h, o++));
          }
          return s;
        }
        computeAsync(t, e, n, i) {
          if (!this._editor.hasModel() || t.type !== 1 || this._editor.isChatCodeblock === !0) return Ite.EMPTY;
          const r = this._editor.getModel(),
            s = this._languageFeaturesService.hoverProvider;
          return s.has(r) ? this._getMarkdownHovers(s, r, t, i) : Ite.EMPTY;
        }
        _getMarkdownHovers(t, e, n, i) {
          if (this._editor.isChatCodeblock === !0) return Ite.EMPTY;
          const r = n.range.getStartPosition();
          return Ata(t, e, r, i).filter(a => !dbn(a.hover.contents)).map(a => {
            const l = a.hover.range ? zt.lift(a.hover.range) : n.range,
              c = new Rta(a.hover, a.provider, r);
            return new x0e(this, l, a.hover.contents, !1, a.ordinal, c);
          });
        }
        renderHoverParts(t, e) {
          return this._renderedHoverParts = new Khh(e, t.fragment, this, this._editor, this._languageService, this._openerService, this._commandService, this._keybindingService, this._hoverService, this._configurationService, t.onContentsChanged), this._renderedHoverParts;
        }
        handleScroll(t) {
          this._renderedHoverParts?.handleScroll(t);
        }
        getAccessibleContent(t) {
          return this._renderedHoverParts?.getAccessibleContent(t) ?? "";
        }
        doesMarkdownHoverAtIndexSupportVerbosityAction(t, e) {
          return this._renderedHoverParts?.doesMarkdownHoverAtIndexSupportVerbosityAction(t, e) ?? !1;
        }
        updateMarkdownHoverVerbosityLevel(t, e) {
          return Promise.resolve(this._renderedHoverParts?.updateMarkdownHoverPartVerbosityLevel(t, e));
        }
      }, Gbn = Ae([F(1, Dh), F(2, oc), F(3, fi), F(4, Dd), F(5, Nl), F(6, iv), F(7, sr)], Gbn), qbn = class {
        constructor(t, e, n, i) {
          this.hoverPart = t, this.hoverElement = e, this.disposables = n, this.actionsContainer = i;
        }
        get hoverAccessibleContent() {
          return this.hoverElement.innerText.trim();
        }
        dispose() {
          this.disposables.dispose();
        }
      }, Khh = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          this._hoverParticipant = n, this._editor = i, this._languageService = r, this._openerService = s, this._commandService = o, this._keybindingService = a, this._hoverService = l, this._configurationService = c, this._onFinishedRendering = u, this._ongoingHoverOperations = new Map(), this._disposables = new Pt(), this.renderedHoverParts = this._renderHoverParts(t, e, this._onFinishedRendering), this._disposables.add(On(() => {
            this.renderedHoverParts.forEach(d => {
              d.dispose();
            }), this._ongoingHoverOperations.forEach(d => {
              d.tokenSource.dispose(!0);
            });
          }));
        }
        _renderHoverParts(t, e, n) {
          return t.sort(x6(i => i.ordinal, Ij)), t.map(i => {
            const r = this._renderHoverPart(i, n);
            return e.appendChild(r.hoverElement), r;
          });
        }
        _renderHoverPart(t, e) {
          const n = this._renderMarkdownHover(t, e),
            i = n.hoverElement,
            r = t.source,
            s = new Pt();
          if (s.add(n), !r) return new qbn(t, i, s);
          const o = r.supportsVerbosityAction(D8.Increase),
            a = r.supportsVerbosityAction(D8.Decrease);
          if (!o && !a) return new qbn(t, i, s);
          const l = Qnt("div.verbosity-actions"),
            c = i.firstElementChild;
          if (!Vc(c)) return new qbn(t, i, s);
          c.prepend(l);
          const u = Qnt("div.verbosity-actions-inner");
          return l.append(u), s.add(this._renderHoverExpansionAction(u, D8.Increase, o)), s.add(this._renderHoverExpansionAction(u, D8.Decrease, a)), new qbn(t, i, s, u);
        }
        _renderMarkdownHover(t, e) {
          const n = document.createElement("div"),
            i = Qnt("div.hover-row");
          n.appendChild(i), i.tabIndex = 0;
          const r = Ghh(this._editor, t, this._languageService, this._openerService, e);
          return i.appendChild(r.hoverElement), {
            hoverPart: t,
            hoverElement: n,
            dispose: () => {
              r.dispose();
            }
          };
        }
        _renderHoverExpansionAction(t, e, n) {
          const i = new Pt(),
            r = e === D8.Increase,
            s = gr(t, Qnt(ni.asCSSSelector(r ? zhh : Vhh)));
          s.tabIndex = 0;
          const o = i.add(new Knt("mouse", void 0, {
            target: t,
            position: {
              hoverPosition: $u.LEFT
            }
          }, this._configurationService, this._hoverService));
          if (i.add(this._hoverService.setupManagedHover(o, s, qhh(this._keybindingService, e))), !n) return s.classList.add("disabled"), i;
          s.classList.add("enabled");
          const a = () => this._commandService.executeCommand(e === D8.Increase ? D8t : N8t, {
            focus: !0
          });
          return i.add(new bea(s, a)), i.add(new yea(s, a, [Xe.Enter, Xe.Space])), i;
        }
        handleScroll(t) {
          this.renderedHoverParts.forEach(e => {
            const n = e.actionsContainer;
            if (!n) return;
            const i = e.hoverElement,
              s = t.scrollTop + t.height,
              o = i.offsetTop,
              a = i.clientHeight,
              l = o + a,
              c = 22;
            let u;
            l <= s || o >= s ? u = a - c : u = s - o - c, n.style.top = `${u}px`;
          });
        }
        async updateMarkdownHoverPartVerbosityLevel(t, e) {
          const n = this._editor.getModel();
          if (!n) return;
          const i = this._getRenderedHoverPartAtIndex(e),
            r = i?.hoverPart.source;
          if (!i || !r?.supportsVerbosityAction(t)) return;
          const s = await this._fetchHover(r, n, t);
          if (!s) return;
          const o = new Rta(s, r.hoverProvider, r.hoverPosition),
            a = i.hoverPart,
            l = new x0e(this._hoverParticipant, a.range, s.contents, a.isBeforeContent, a.ordinal, o),
            c = this._updateRenderedHoverPart(e, l);
          if (c) return {
            hoverPart: l,
            hoverElement: c.hoverElement
          };
        }
        getAccessibleContent(t) {
          const e = this.renderedHoverParts.findIndex(s => s.hoverPart === t);
          if (e === -1) return;
          const n = this._getRenderedHoverPartAtIndex(e);
          return n ? n.hoverElement.innerText.replace(/[^\S\n\r]+/gu, " ") : void 0;
        }
        doesMarkdownHoverAtIndexSupportVerbosityAction(t, e) {
          const n = this._getRenderedHoverPartAtIndex(t),
            i = n?.hoverPart.source;
          return !(!n || !i?.supportsVerbosityAction(e));
        }
        async _fetchHover(t, e, n) {
          let i = n === D8.Increase ? 1 : -1;
          const r = t.hoverProvider,
            s = this._ongoingHoverOperations.get(r);
          s && (s.tokenSource.cancel(), i += s.verbosityDelta);
          const o = new Al();
          this._ongoingHoverOperations.set(r, {
            verbosityDelta: i,
            tokenSource: o
          });
          const a = {
            verbosityRequest: {
              verbosityDelta: i,
              previousHover: t.hover
            }
          };
          let l;
          try {
            l = await Promise.resolve(r.provideHover(e, t.hoverPosition, o.token, a));
          } catch (c) {
            aP(c);
          }
          return o.dispose(), this._ongoingHoverOperations.delete(r), l;
        }
        _updateRenderedHoverPart(t, e) {
          if (t >= this.renderedHoverParts.length || t < 0) return;
          const n = this._renderHoverPart(e, this._onFinishedRendering),
            i = this.renderedHoverParts[t],
            r = i.hoverElement,
            s = n.hoverElement,
            o = Array.from(s.children);
          r.replaceChildren(...o);
          const a = new qbn(e, r, n.disposables, n.actionsContainer);
          return i.dispose(), this.renderedHoverParts[t] = a, a;
        }
        _getRenderedHoverPartAtIndex(t) {
          return this.renderedHoverParts[t];
        }
        dispose() {
          this._disposables.dispose();
        }
      };
    }
  }),
  sSt = L({
    "colorPicker.css"() {}
  }),
  Pta,
  Yhh,
  w_1 = L({
    "colorPickerSaturationBox.js"() {
      "use strict";

      E(), sSt(), qn(), G_n(), pb(), qt(), Ve(), Pta = wi, Yhh = class extends at {
        constructor(t, e, n) {
          super(), this.model = e, this.pixelRatio = n, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onColorFlushed = this._register(new Ze()), this.onColorFlushed = this._onColorFlushed.event, this._domNode = Pta(".saturation-wrap"), gr(t, this._domNode), this._canvas = document.createElement("canvas"), this._canvas.className = "saturation-box", gr(this._domNode, this._canvas), this.selection = Pta(".saturation-selection"), gr(this._domNode, this.selection), this.layout(), this._register(si(this._domNode, Mr.POINTER_DOWN, i => this.onPointerDown(i))), this._register(this.model.onDidChangeColor(this.onDidChangeColor, this)), this.monitor = null;
        }
        get domNode() {
          return this._domNode;
        }
        get canvas() {
          return this._canvas;
        }
        onPointerDown(t) {
          if (!t.target || !(t.target instanceof Element)) return;
          this.monitor = this._register(new n8t());
          const e = Ox(this._domNode);
          t.target !== this.selection && this.onDidChangePosition(t.offsetX, t.offsetY), this.monitor.startMonitoring(t.target, t.pointerId, t.buttons, i => this.onDidChangePosition(i.pageX - e.left, i.pageY - e.top), () => null);
          const n = si(t.target.ownerDocument, Mr.POINTER_UP, () => {
            this._onColorFlushed.fire(), n.dispose(), this.monitor && (this.monitor.stopMonitoring(!0), this.monitor = null);
          }, !0);
        }
        onDidChangePosition(t, e) {
          const n = Math.max(0, Math.min(1, t / this.width)),
            i = Math.max(0, Math.min(1, 1 - e / this.height));
          this.paintSelection(n, i), this._onDidChange.fire({
            s: n,
            v: i
          });
        }
        layout() {
          this.width = this._domNode.offsetWidth, this.height = this._domNode.offsetHeight, this._canvas.width = this.width * this.pixelRatio, this._canvas.height = this.height * this.pixelRatio, this.paint();
          const t = this.model.color.hsva;
          this.paintSelection(t.s, t.v);
        }
        paint() {
          const t = this.model.color.hsva,
            e = new hs(new unt(t.h, 1, 1, 1)),
            n = this._canvas.getContext("2d"),
            i = n.createLinearGradient(0, 0, this._canvas.width, 0);
          i.addColorStop(0, "rgba(255, 255, 255, 1)"), i.addColorStop(.5, "rgba(255, 255, 255, 0.5)"), i.addColorStop(1, "rgba(255, 255, 255, 0)");
          const r = n.createLinearGradient(0, 0, 0, this._canvas.height);
          r.addColorStop(0, "rgba(0, 0, 0, 0)"), r.addColorStop(1, "rgba(0, 0, 0, 1)"), n.rect(0, 0, this._canvas.width, this._canvas.height), n.fillStyle = hs.Format.CSS.format(e), n.fill(), n.fillStyle = i, n.fill(), n.fillStyle = r, n.fill();
        }
        paintSelection(t, e) {
          this.selection.style.left = `${t * this.width}px`, this.selection.style.top = `${this.height - e * this.height}px`;
        }
        onDidChangeColor(t) {
          if (this.monitor && this.monitor.isMonitoring()) return;
          this.paint();
          const e = t.hsva;
          this.paintSelection(e.s, e.v);
        }
      };
    }
  }),
  Xhh,
  C_1 = L({
    "colorPickerInsertButton.js"() {
      "use strict";

      E(), sSt(), qn(), qt(), Ve(), Xhh = class extends at {
        constructor(t) {
          super(), this._onClicked = this._register(new Ze()), this.onClicked = this._onClicked.event, this._button = gr(t, document.createElement("button")), this._button.classList.add("insert-button"), this._button.textContent = "Insert", this._register(si(this._button, Mr.CLICK, () => {
            this._onClicked.fire();
          }));
        }
        get button() {
          return this._button;
        }
      };
    }
  }),
  zbn,
  Mta,
  Qhh,
  Zhh,
  T_1 = L({
    "colorPickerStrip.js"() {
      "use strict";

      E(), sSt(), qn(), G_n(), pb(), qt(), Ve(), zbn = wi, Mta = class extends at {
        constructor(t, e, n) {
          super(), this.model = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onColorFlushed = this._register(new Ze()), this.onColorFlushed = this._onColorFlushed.event, n === "standalone" ? (this.domNode = gr(t, zbn(".standalone-strip")), this.overlay = gr(this.domNode, zbn(".standalone-overlay"))) : (this.domNode = gr(t, zbn(".strip")), this.overlay = gr(this.domNode, zbn(".overlay"))), this.slider = gr(this.domNode, zbn(".slider")), this.slider.style.top = "0px", this._register(si(this.domNode, Mr.POINTER_DOWN, i => this.onPointerDown(i))), this._register(e.onDidChangeColor(this.onDidChangeColor, this)), this.layout();
        }
        layout() {
          this.height = this.domNode.offsetHeight - this.slider.offsetHeight;
          const t = this.getValue(this.model.color);
          this.updateSliderPosition(t);
        }
        onDidChangeColor(t) {
          const e = this.getValue(t);
          this.updateSliderPosition(e);
        }
        onPointerDown(t) {
          if (!t.target || !(t.target instanceof Element)) return;
          const e = this._register(new n8t()),
            n = Ox(this.domNode);
          this.domNode.classList.add("grabbing"), t.target !== this.slider && this.onDidChangeTop(t.offsetY), e.startMonitoring(t.target, t.pointerId, t.buttons, r => this.onDidChangeTop(r.pageY - n.top), () => null);
          const i = si(t.target.ownerDocument, Mr.POINTER_UP, () => {
            this._onColorFlushed.fire(), i.dispose(), e.stopMonitoring(!0), this.domNode.classList.remove("grabbing");
          }, !0);
        }
        onDidChangeTop(t) {
          const e = Math.max(0, Math.min(1, 1 - t / this.height));
          this.updateSliderPosition(e), this._onDidChange.fire(e);
        }
        updateSliderPosition(t) {
          this.slider.style.top = `${(1 - t) * this.height}px`;
        }
      }, Qhh = class extends Mta {
        constructor(t, e, n) {
          super(t, e, n), this.domNode.classList.add("opacity-strip"), this.onDidChangeColor(this.model.color);
        }
        onDidChangeColor(t) {
          super.onDidChangeColor(t);
          const {
              r: e,
              g: n,
              b: i
            } = t.rgba,
            r = new hs(new ca(e, n, i, 1)),
            s = new hs(new ca(e, n, i, 0));
          this.overlay.style.background = `linear-gradient(to bottom, ${r} 0%, ${s} 100%)`;
        }
        getValue(t) {
          return t.hsva.a;
        }
      }, Zhh = class extends Mta {
        constructor(t, e, n) {
          super(t, e, n), this.domNode.classList.add("hue-strip");
        }
        getValue(t) {
          return 1 - t.hsva.h / 360;
        }
      };
    }
  }),
  Jhh,
  eph,
  E_1 = L({
    "colorPickerBody.js"() {
      "use strict";

      E(), sSt(), qn(), pb(), Ve(), w_1(), C_1(), T_1(), Jhh = wi, eph = class extends at {
        constructor(t, e, n, i) {
          super(), this.model = e, this.pixelRatio = n, this._insertButton = null, this._domNode = Jhh(".colorpicker-body"), gr(t, this._domNode), this._saturationBox = new Yhh(this._domNode, this.model, this.pixelRatio), this._register(this._saturationBox), this._register(this._saturationBox.onDidChange(this.onDidSaturationValueChange, this)), this._register(this._saturationBox.onColorFlushed(this.flushColor, this)), this._opacityStrip = new Qhh(this._domNode, this.model, i), this._register(this._opacityStrip), this._register(this._opacityStrip.onDidChange(this.onDidOpacityChange, this)), this._register(this._opacityStrip.onColorFlushed(this.flushColor, this)), this._hueStrip = new Zhh(this._domNode, this.model, i), this._register(this._hueStrip), this._register(this._hueStrip.onDidChange(this.onDidHueChange, this)), this._register(this._hueStrip.onColorFlushed(this.flushColor, this)), i === "standalone" && (this._insertButton = this._register(new Xhh(this._domNode)), this._domNode.classList.add("standalone-colorpicker"));
        }
        flushColor() {
          this.model.flushColor();
        }
        onDidSaturationValueChange({
          s: t,
          v: e
        }) {
          const n = this.model.color.hsva;
          this.model.color = new hs(new unt(n.h, t, e, n.a));
        }
        onDidOpacityChange(t) {
          const e = this.model.color.hsva;
          this.model.color = new hs(new unt(e.h, e.s, e.v, t));
        }
        onDidHueChange(t) {
          const e = this.model.color.hsva,
            n = (1 - t) * 360;
          this.model.color = new hs(new unt(n === 360 ? 0 : n, e.s, e.v, e.a));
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
  tph,
  nph,
  I_1 = L({
    "colorPickerCloseButton.js"() {
      "use strict";

      E(), sSt(), qn(), Ve(), Lt(), qt(), v_(), na(), vs(), tph = wi, nph = class extends at {
        constructor(t) {
          super(), this._onClicked = this._register(new Ze()), this.onClicked = this._onClicked.event, this._button = document.createElement("div"), this._button.classList.add("close-button"), gr(t, this._button);
          const e = document.createElement("div");
          e.classList.add("close-button-inner-div"), gr(this._button, e), gr(e, tph(".button" + ni.asCSSSelector(Xa("color-picker-close", yt.close, D(1021, null))))).classList.add("close-icon"), this._register(si(this._button, Mr.CLICK, () => {
            this._onClicked.fire();
          }));
        }
      };
    }
  }),
  aui,
  iph,
  x_1 = L({
    "colorPickerHeader.js"() {
      "use strict";

      E(), sSt(), qn(), pb(), Ve(), Lt(), Ip(), I_1(), aui = wi, iph = class extends at {
        constructor(t, e, n, i) {
          super(), this.model = e, this.type = i, this._closeButton = null, this._domNode = aui(".colorpicker-header"), gr(t, this._domNode), this._pickedColorNode = gr(this._domNode, aui(".picked-color")), gr(this._pickedColorNode, aui("span.codicon.codicon-color-mode")), this._pickedColorPresentation = gr(this._pickedColorNode, document.createElement("span")), this._pickedColorPresentation.classList.add("picked-color-presentation");
          const r = D(1022, null);
          this._pickedColorNode.setAttribute("title", r), this._originalColorNode = gr(this._domNode, aui(".original-color")), this._originalColorNode.style.backgroundColor = hs.Format.CSS.format(this.model.originalColor) || "", this.backgroundColor = n.getColorTheme().getColor(Mai) || hs.white, this._register(n.onDidColorThemeChange(s => {
            this.backgroundColor = s.getColor(Mai) || hs.white;
          })), this._register(si(this._pickedColorNode, Mr.CLICK, () => this.model.selectNextColorPresentation())), this._register(si(this._originalColorNode, Mr.CLICK, () => {
            this.model.color = this.model.originalColor, this.model.flushColor();
          })), this._register(e.onDidChangeColor(this.onDidChangeColor, this)), this._register(e.onDidChangePresentation(this.onDidChangePresentation, this)), this._pickedColorNode.style.backgroundColor = hs.Format.CSS.format(e.color) || "", this._pickedColorNode.classList.toggle("light", e.color.rgba.a < .5 ? this.backgroundColor.isLighter() : e.color.isLighter()), this.onDidChangeColor(this.model.color), this.type === "standalone" && (this._domNode.classList.add("standalone-colorpicker"), this._closeButton = this._register(new nph(this._domNode)));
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
        onDidChangeColor(t) {
          this._pickedColorNode.style.backgroundColor = hs.Format.CSS.format(t) || "", this._pickedColorNode.classList.toggle("light", t.rgba.a < .5 ? this.backgroundColor.isLighter() : t.isLighter()), this.onDidChangePresentation();
        }
        onDidChangePresentation() {
          this._pickedColorPresentation.textContent = this.model.presentation ? this.model.presentation.label : "";
        }
      };
    }
  }),
  rph,
  Dta,
  Nta,
  sph = L({
    "hoverColorPickerWidget.js"() {
      "use strict";

      E(), sSt(), Fli(), qn(), MY(), E_1(), x_1(), rph = wi, Dta = class ruy extends S4 {
        constructor(e, n, i, r, s) {
          super(), this.model = n, this.pixelRatio = i, this._register(Rnt.getInstance(Qr(e)).onDidChange(() => this.layout())), this._domNode = rph(".colorpicker-widget"), e.appendChild(this._domNode), this.header = this._register(new iph(this._domNode, this.model, r, s)), this.body = this._register(new eph(this._domNode, this.model, this.pixelRatio, s));
        }
        getId() {
          return ruy.ID;
        }
        layout() {
          this.body.layout();
        }
        get domNode() {
          return this._domNode;
        }
      }, Dta.ID = "editor.contrib.colorPickerWidget", Nta = Dta;
    }
  }),
  oph,
  A_1 = L({
    "colorPickerModel.js"() {
      "use strict";

      E(), qt(), oph = class {
        constructor(t, e, n) {
          this.presentationIndex = n, this._onColorFlushed = new Ze(), this.onColorFlushed = this._onColorFlushed.event, this._onDidChangeColor = new Ze(), this.onDidChangeColor = this._onDidChangeColor.event, this._onDidChangePresentation = new Ze(), this.onDidChangePresentation = this._onDidChangePresentation.event, this.originalColor = t, this._color = t, this._colorPresentations = e;
        }
        get color() {
          return this._color;
        }
        set color(t) {
          this._color.equals(t) || (this._color = t, this._onDidChangeColor.fire(t));
        }
        get presentation() {
          return this.colorPresentations[this.presentationIndex];
        }
        get colorPresentations() {
          return this._colorPresentations;
        }
        set colorPresentations(t) {
          this._colorPresentations = t, this.presentationIndex > t.length - 1 && (this.presentationIndex = 0), this._onDidChangePresentation.fire(this.presentation);
        }
        selectNextColorPresentation() {
          this.presentationIndex = (this.presentationIndex + 1) % this.colorPresentations.length, this.flushColor(), this._onDidChangePresentation.fire(this.presentation);
        }
        guessColorPresentation(t, e) {
          let n = -1;
          for (let i = 0; i < this.colorPresentations.length; i++) if (e.toLowerCase() === this.colorPresentations[i].label) {
            n = i;
            break;
          }
          if (n === -1) {
            const i = e.split("(")[0].toLowerCase();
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
async function aph(t, e, n) {
  const i = t.getValueInRange(e.range),
    {
      red: r,
      green: s,
      blue: o,
      alpha: a
    } = e.color,
    l = new ca(Math.round(r * 255), Math.round(s * 255), Math.round(o * 255), a),
    c = new hs(l),
    u = await lhh(t, e, n, Qs.None),
    d = new oph(c, [], 0);
  return d.colorPresentations = u || [], d.guessColorPresentation(c, i), {
    range: zt.lift(e.range),
    model: d,
    provider: n
  };
}
function lph(t, e, n) {
  const i = [],
    r = n.presentation.textEdit ?? {
      range: e,
      text: n.presentation.label,
      forceMoveMarkers: !1
    };
  i.push(r), n.presentation.additionalTextEdits && i.push(...n.presentation.additionalTextEdits);
  const s = zt.lift(r.range),
    o = t.getModel()._setTrackedRange(null, s, 3);
  return t.executeEdits("colorpicker", i), t.pushUndoStop(), t.getModel()._getTrackedRange(o) ?? s;
}
async function lui(t, e, n, i, r) {
  const s = await lhh(t, {
    range: i,
    color: {
      red: n.rgba.r / 255,
      green: n.rgba.g / 255,
      blue: n.rgba.b / 255,
      alpha: n.rgba.a
    }
  }, r.provider, Qs.None);
  e.colorPresentations = s || [];
}
var cph = L({
    "colorPickerParticipantUtils.js"() {
      "use strict";

      E(), fo(), pb(), _Pr(), A_1(), Js();
    }
  }),
  Lta,
  cui,
  uph = L({
    "hoverColorPickerParticipant.js"() {
      "use strict";

      E(), Xn(), Js(), iui(), sph(), SRe(), jl(), Lt(), cph(), qn(), Ve(), Lta = class suy {
        constructor(e, n, i, r) {
          this.owner = e, this.range = n, this.model = i, this.provider = r, this.forceShowAtRange = !0;
        }
        isValidForHoverAnchor(e) {
          return e.type === 1 && this.range.startColumn <= e.range.startColumn && this.range.endColumn >= e.range.endColumn;
        }
        static fromBaseColor(e, n) {
          return new suy(e, n.range, n.model, n.provider);
        }
      }, cui = class {
        constructor(t, e) {
          this._editor = t, this._themeService = e, this.hoverOrdinal = 2;
        }
        computeSync(t, e, n) {
          return [];
        }
        computeAsync(t, e, n, i) {
          return Ite.fromPromise(this._computeAsync(t, e, n));
        }
        async _computeAsync(t, e, n) {
          if (!this._editor.hasModel()) return [];
          if (!this._isValidRequest(n)) return [];
          const i = D6e.get(this._editor);
          if (!i) return [];
          for (const r of e) {
            if (!i.isColorDecoration(r)) continue;
            const s = i.getColorData(r.range.getStartPosition());
            if (s) return [Lta.fromBaseColor(this, await aph(this._editor.getModel(), s.colorInfo, s.provider))];
          }
          return [];
        }
        _isValidRequest(t) {
          const e = this._editor.getOption(154);
          switch (t) {
            case 0:
              return e === "hover" || e === "clickAndHover";
            case 1:
              return e === "click" || e === "clickAndHover";
            case 2:
              return !0;
          }
        }
        renderHoverParts(t, e) {
          const n = this._editor;
          if (e.length === 0 || !n.hasModel()) return new iSt([]);
          const i = n.getOption(68) + 8;
          t.setMinimumDimensions(new ed(302, i));
          const r = new Pt(),
            s = e[0],
            o = n.getModel(),
            a = s.model;
          this._colorPicker = r.add(new Nta(t.fragment, a, n.getOption(149), this._themeService, "hover"));
          let l = !1,
            c = new zt(s.range.startLineNumber, s.range.startColumn, s.range.endLineNumber, s.range.endColumn);
          r.add(a.onColorFlushed(async d => {
            await lui(o, a, d, c, s), l = !0, c = lph(n, c, a);
          })), r.add(a.onDidChangeColor(d => {
            lui(o, a, d, c, s);
          })), r.add(n.onDidChangeModelContent(d => {
            l ? l = !1 : (t.hide(), n.focus());
          }));
          const u = {
            hoverPart: Lta.fromBaseColor(this, s),
            hoverElement: this._colorPicker.domNode,
            dispose() {
              r.dispose();
            }
          };
          return new iSt([u]);
        }
        getAccessibleContent(t) {
          return D(1023, null);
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
      }, cui = Ae([F(1, Ul)], cui);
    }
  });
function Ota(t, e) {
  return !!t[e];
}
function dph(t) {
  return t === "altKey" ? vr ? new uui(Xe.Meta, "metaKey", Xe.Alt, "altKey") : new uui(Xe.Ctrl, "ctrlKey", Xe.Alt, "altKey") : vr ? new uui(Xe.Alt, "altKey", Xe.Meta, "metaKey") : new uui(Xe.Alt, "altKey", Xe.Ctrl, "ctrlKey");
}
var xPr,
  Fta,
  uui,
  dui,
  APr = L({
    "clickLinkGesture.js"() {
      "use strict";

      E(), qt(), Oa(), Ve(), Ri(), xPr = class {
        constructor(t, e) {
          this.target = t.target, this.isLeftClick = t.event.leftButton, this.isMiddleClick = t.event.middleButton, this.isRightClick = t.event.rightButton, this.hasTriggerModifier = Ota(t.event, e.triggerModifier), this.hasSideBySideModifier = Ota(t.event, e.triggerSideBySideModifier), this.isNoneOrSingleMouseDown = t.event.detail <= 1;
        }
      }, Fta = class {
        constructor(t, e) {
          this.keyCodeIsTriggerKey = t.keyCode === e.triggerKey, this.keyCodeIsSideBySideKey = t.keyCode === e.triggerSideBySideKey, this.hasTriggerModifier = Ota(t, e.triggerModifier);
        }
      }, uui = class {
        constructor(t, e, n, i) {
          this.triggerKey = t, this.triggerModifier = e, this.triggerSideBySideKey = n, this.triggerSideBySideModifier = i;
        }
        equals(t) {
          return this.triggerKey === t.triggerKey && this.triggerModifier === t.triggerModifier && this.triggerSideBySideKey === t.triggerSideBySideKey && this.triggerSideBySideModifier === t.triggerSideBySideModifier;
        }
      }, dui = class extends at {
        constructor(t, e) {
          super(), this._onMouseMoveOrRelevantKeyDown = this._register(new Ze()), this.onMouseMoveOrRelevantKeyDown = this._onMouseMoveOrRelevantKeyDown.event, this._onExecute = this._register(new Ze()), this.onExecute = this._onExecute.event, this._onCancel = this._register(new Ze()), this.onCancel = this._onCancel.event, this._editor = t, this._extractLineNumberFromMouseEvent = e?.extractLineNumberFromMouseEvent ?? (n => n.target.position ? n.target.position.lineNumber : 0), this._opts = dph(this._editor.getOption(79)), this._lastMouseMoveEvent = null, this._hasTriggerKeyOnMouseDown = !1, this._lineNumberOnMouseDown = 0, this._register(this._editor.onDidChangeConfiguration(n => {
            if (n.hasChanged(79)) {
              const i = dph(this._editor.getOption(79));
              if (this._opts.equals(i)) return;
              this._opts = i, this._lastMouseMoveEvent = null, this._hasTriggerKeyOnMouseDown = !1, this._lineNumberOnMouseDown = 0, this._onCancel.fire();
            }
          })), this._register(this._editor.onMouseMove(n => this._onEditorMouseMove(new xPr(n, this._opts)))), this._register(this._editor.onMouseDown(n => this._onEditorMouseDown(new xPr(n, this._opts)))), this._register(this._editor.onMouseUp(n => this._onEditorMouseUp(new xPr(n, this._opts)))), this._register(this._editor.onKeyDown(n => this._onEditorKeyDown(new Fta(n, this._opts)))), this._register(this._editor.onKeyUp(n => this._onEditorKeyUp(new Fta(n, this._opts)))), this._register(this._editor.onMouseDrag(() => this._resetHandler())), this._register(this._editor.onDidChangeCursorSelection(n => this._onDidChangeCursorSelection(n))), this._register(this._editor.onDidChangeModel(n => this._resetHandler())), this._register(this._editor.onDidChangeModelContent(() => this._resetHandler())), this._register(this._editor.onDidScrollChange(n => {
            (n.scrollTopChanged || n.scrollLeftChanged) && this._resetHandler();
          }));
        }
        _onDidChangeCursorSelection(t) {
          t.selection && t.selection.startColumn !== t.selection.endColumn && this._resetHandler();
        }
        _onEditorMouseMove(t) {
          this._lastMouseMoveEvent = t, this._onMouseMoveOrRelevantKeyDown.fire([t, null]);
        }
        _onEditorMouseDown(t) {
          this._hasTriggerKeyOnMouseDown = t.hasTriggerModifier, this._lineNumberOnMouseDown = this._extractLineNumberFromMouseEvent(t);
        }
        _onEditorMouseUp(t) {
          const e = this._extractLineNumberFromMouseEvent(t);
          this._hasTriggerKeyOnMouseDown && this._lineNumberOnMouseDown && this._lineNumberOnMouseDown === e && this._onExecute.fire(t);
        }
        _onEditorKeyDown(t) {
          this._lastMouseMoveEvent && (t.keyCodeIsTriggerKey || t.keyCodeIsSideBySideKey && t.hasTriggerModifier) ? this._onMouseMoveOrRelevantKeyDown.fire([this._lastMouseMoveEvent, t]) : t.hasTriggerModifier && this._onCancel.fire();
        }
        _onEditorKeyUp(t) {
          t.keyCodeIsTriggerKey && this._onCancel.fire();
        }
        _resetHandler() {
          this._lastMouseMoveEvent = null, this._hasTriggerKeyOnMouseDown = !1, this._onCancel.fire();
        }
      };
    }
  });
function hph(t) {
  return st.from({
    scheme: Mt.command,
    path: t.id,
    query: t.arguments && encodeURIComponent(JSON.stringify(t.arguments))
  }).toString();
}