jjg = W({
    "overlayWidgets.css"() {}
  }),
  IZc,
  Vjg = W({
    "overlayWidgets.js"() {
      "use strict";

      I(), jjg(), II(), OU(), Jt(), IZc = class extends YW {
        constructor(e, t) {
          super(e), this._viewDomNode = t;
          const i = this._context.configuration.options.get(151);
          this._widgets = {}, this._verticalScrollbarWidth = i.verticalScrollbarWidth, this._minimapWidth = i.minimap.minimapWidth, this._horizontalScrollbarHeight = i.horizontalScrollbarHeight, this._editorHeight = i.height, this._editorWidth = i.width, this._viewDomNodeRect = {
            top: 0,
            left: 0,
            width: 0,
            height: 0
          }, this._domNode = x_(document.createElement("div")), mve.write(this._domNode, 4), this._domNode.setClassName("overlayWidgets"), this.overflowingOverlayWidgetsDomNode = x_(document.createElement("div")), mve.write(this.overflowingOverlayWidgetsDomNode, 5), this.overflowingOverlayWidgetsDomNode.setClassName("overflowingOverlayWidgets");
        }
        dispose() {
          super.dispose();
          for (const e of Object.values(this._widgets)) {
            const t = e.domNode.domNode;
            (t.parentElement === this._domNode.domNode || t.parentElement === this.overflowingOverlayWidgetsDomNode.domNode) && t.remove();
          }
          this._widgets = {};
        }
        getDomNode() {
          return this._domNode;
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options.get(151);
          return this._verticalScrollbarWidth = n.verticalScrollbarWidth, this._minimapWidth = n.minimap.minimapWidth, this._horizontalScrollbarHeight = n.horizontalScrollbarHeight, this._editorHeight = n.height, this._editorWidth = n.width, !0;
        }
        addWidget(e) {
          const t = x_(e.getDomNode());
          this._widgets[e.getId()] = {
            widget: e,
            preference: null,
            domNode: t
          }, t.setPosition("absolute"), t.setAttribute("widgetId", e.getId()), e.allowEditorOverflow ? this.overflowingOverlayWidgetsDomNode.appendChild(t) : this._domNode.appendChild(t), this.setShouldRender(), this._updateMaxMinWidth();
        }
        setWidgetPosition(e, t) {
          const n = this._widgets[e.getId()],
            i = t ? t.preference : null,
            r = t?.stackOridinal;
          return n.preference === i && n.stack === r ? (this._updateMaxMinWidth(), !1) : (n.preference = i, n.stack = r, this.setShouldRender(), this._updateMaxMinWidth(), !0);
        }
        removeWidget(e) {
          const t = e.getId();
          if (this._widgets.hasOwnProperty(t)) {
            const i = this._widgets[t].domNode.domNode;
            delete this._widgets[t], i.remove(), this.setShouldRender(), this._updateMaxMinWidth();
          }
        }
        _updateMaxMinWidth() {
          let e = 0;
          const t = Object.keys(this._widgets);
          for (let n = 0, i = t.length; n < i; n++) {
            const r = t[n],
              o = this._widgets[r].widget.getMinContentWidthInPx?.();
            typeof o < "u" && (e = Math.max(e, o));
          }
          this._context.viewLayout.setOverlayWidgetsMinWidth(e);
        }
        _renderWidget(e, t) {
          const n = e.domNode;
          if (e.preference === null) {
            n.setTop("");
            return;
          }
          const i = 2 * this._verticalScrollbarWidth + this._minimapWidth;
          if (e.preference === 0 || e.preference === 1) {
            if (e.preference === 1) {
              const r = n.domNode.clientHeight;
              n.setTop(this._editorHeight - r - 2 * this._horizontalScrollbarHeight);
            } else n.setTop(0);
            e.stack !== void 0 ? (n.setTop(t[e.preference]), t[e.preference] += n.domNode.clientWidth) : n.setRight(i);
          } else if (e.preference === 2) n.domNode.style.right = "50%", e.stack !== void 0 ? (n.setTop(t[2]), t[2] += n.domNode.clientHeight) : n.setTop(0);else if (e.preference === 3) n.setTop(""), n.setBottom(this._horizontalScrollbarHeight), n.setWidth("100%");else {
            const {
              top: r,
              left: s
            } = e.preference;
            if (this._context.configuration.options.get(44) && e.widget.allowEditorOverflow) {
              const a = this._viewDomNodeRect;
              n.setTop(r + a.top), n.setLeft(s + a.left), n.setPosition("fixed");
            } else n.setTop(r), n.setLeft(s), n.setPosition("absolute");
          }
        }
        prepareRender(e) {
          this._viewDomNodeRect = Nk(this._viewDomNode.domNode);
        }
        render(e) {
          this._domNode.setWidth(this._editorWidth);
          const t = Object.keys(this._widgets),
            n = Array.from({
              length: 3
            }, () => 0);
          t.sort((i, r) => (this._widgets[i].stack || 0) - (this._widgets[r].stack || 0));
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i];
            this._renderWidget(this._widgets[s], n);
          }
        }
      };
    }
  }),
  xZc,
  AZc,
  qjg = W({
    "decorationsOverviewRuler.js"() {
      "use strict";

      I(), II(), Tm(), OU(), ya(), Vp(), RV(), wue(), br(), xZc = class {
        constructor(e, t) {
          const n = e.options;
          this.lineHeight = n.get(68), this.pixelRatio = n.get(149), this.overviewRulerLanes = n.get(87), this.renderBorder = n.get(86);
          const i = t.getColor(Zos);
          this.borderColor = i ? i.toString() : null, this.hideCursor = n.get(61);
          const r = t.getColor(SBt);
          this.cursorColorSingle = r ? r.transparent(.7).toString() : null;
          const s = t.getColor(zos);
          this.cursorColorPrimary = s ? s.transparent(.7).toString() : null;
          const o = t.getColor(Kos);
          this.cursorColorSecondary = o ? o.transparent(.7).toString() : null, this.themeType = t.type;
          const a = n.get(74),
            c = a.enabled,
            l = a.side,
            u = t.getColor(cqc),
            h = qy.getDefaultBackground();
          u ? this.backgroundColor = u : c && l === "right" ? this.backgroundColor = h : this.backgroundColor = null;
          const g = n.get(151).overviewRuler;
          this.top = g.top, this.right = g.right, this.domWidth = g.width, this.domHeight = g.height, this.overviewRulerLanes === 0 ? (this.canvasWidth = 0, this.canvasHeight = 0) : (this.canvasWidth = this.domWidth * this.pixelRatio | 0, this.canvasHeight = this.domHeight * this.pixelRatio | 0);
          const [f, v] = this._initLanes(1, this.canvasWidth, this.overviewRulerLanes);
          this.x = f, this.w = v;
        }
        _initLanes(e, t, n) {
          const i = t - e;
          if (n >= 3) {
            const r = Math.floor(i / 3),
              s = Math.floor(i / 3),
              o = i - r - s,
              a = e,
              c = a + r,
              l = a + r + o;
            return [[0, a, c, a, l, a, c, a], [0, r, o, r + o, s, r + o + s, o + s, r + o + s]];
          } else if (n === 2) {
            const r = Math.floor(i / 2),
              s = i - r,
              o = e,
              a = o + r;
            return [[0, o, o, o, a, o, o, o], [0, r, r, r, s, r + s, r + s, r + s]];
          } else {
            const r = e,
              s = i;
            return [[0, r, r, r, r, r, r, r], [0, s, s, s, s, s, s, s]];
          }
        }
        equals(e) {
          return this.lineHeight === e.lineHeight && this.pixelRatio === e.pixelRatio && this.overviewRulerLanes === e.overviewRulerLanes && this.renderBorder === e.renderBorder && this.borderColor === e.borderColor && this.hideCursor === e.hideCursor && this.cursorColorSingle === e.cursorColorSingle && this.cursorColorPrimary === e.cursorColorPrimary && this.cursorColorSecondary === e.cursorColorSecondary && this.themeType === e.themeType && Ri.equals(this.backgroundColor, e.backgroundColor) && this.top === e.top && this.right === e.right && this.domWidth === e.domWidth && this.domHeight === e.domHeight && this.canvasWidth === e.canvasWidth && this.canvasHeight === e.canvasHeight;
        }
      }, AZc = class extends YW {
        constructor(e) {
          super(e), this._actualShouldRender = 0, this._renderedDecorations = [], this._renderedCursorPositions = [], this._domNode = x_(document.createElement("canvas")), this._domNode.setClassName("decorationsOverviewRuler"), this._domNode.setPosition("absolute"), this._domNode.setLayerHinting(!0), this._domNode.setContain("strict"), this._domNode.setAttribute("aria-hidden", "true"), this._updateSettings(!1), this._tokensColorTrackerListener = qy.onDidChange(t => {
            t.changedColorMap && this._updateSettings(!0);
          }), this._cursorPositions = [{
            position: new Yn(1, 1),
            color: this._settings.cursorColorSingle
          }];
        }
        dispose() {
          super.dispose(), this._tokensColorTrackerListener.dispose();
        }
        _updateSettings(e) {
          const t = new xZc(this._context.configuration, this._context.theme);
          return this._settings && this._settings.equals(t) ? !1 : (this._settings = t, this._domNode.setTop(this._settings.top), this._domNode.setRight(this._settings.right), this._domNode.setWidth(this._settings.domWidth), this._domNode.setHeight(this._settings.domHeight), this._domNode.domNode.width = this._settings.canvasWidth, this._domNode.domNode.height = this._settings.canvasHeight, e && this._render(), !0);
        }
        _markRenderingIsNeeded() {
          return this._actualShouldRender = 2, !0;
        }
        _markRenderingIsMaybeNeeded() {
          return this._actualShouldRender = 1, !0;
        }
        onConfigurationChanged(e) {
          return this._updateSettings(!1) ? this._markRenderingIsNeeded() : !1;
        }
        onCursorStateChanged(e) {
          this._cursorPositions = [];
          for (let t = 0, n = e.selections.length; t < n; t++) {
            let i = this._settings.cursorColorSingle;
            n > 1 && (i = t === 0 ? this._settings.cursorColorPrimary : this._settings.cursorColorSecondary), this._cursorPositions.push({
              position: e.selections[t].getPosition(),
              color: i
            });
          }
          return this._cursorPositions.sort((t, n) => Yn.compare(t.position, n.position)), this._markRenderingIsMaybeNeeded();
        }
        onDecorationsChanged(e) {
          return e.affectsOverviewRuler ? this._markRenderingIsMaybeNeeded() : !1;
        }
        onFlushed(e) {
          return this._markRenderingIsNeeded();
        }
        onScrollChanged(e) {
          return e.scrollHeightChanged ? this._markRenderingIsNeeded() : !1;
        }
        onZonesChanged(e) {
          return this._markRenderingIsNeeded();
        }
        onThemeChanged(e) {
          return this._updateSettings(!1) ? this._markRenderingIsNeeded() : !1;
        }
        getDomNode() {
          return this._domNode.domNode;
        }
        prepareRender(e) {}
        render(e) {
          this._render(), this._actualShouldRender = 0;
        }
        _render() {
          const e = this._settings.backgroundColor;
          if (this._settings.overviewRulerLanes === 0) {
            this._domNode.setBackgroundColor(e ? Ri.Format.CSS.formatHexA(e) : ""), this._domNode.setDisplay("none");
            return;
          }
          const t = this._context.viewModel.getAllOverviewRulerDecorations(this._context.theme);
          if (t.sort(CCi.compareByRenderingProps), this._actualShouldRender === 1 && !CCi.equalsArr(this._renderedDecorations, t) && (this._actualShouldRender = 2), this._actualShouldRender === 1 && !nh(this._renderedCursorPositions, this._cursorPositions, (g, f) => g.position.lineNumber === f.position.lineNumber && g.color === f.color) && (this._actualShouldRender = 2), this._actualShouldRender === 1) return;
          this._renderedDecorations = t, this._renderedCursorPositions = this._cursorPositions, this._domNode.setDisplay("block");
          const n = this._settings.canvasWidth,
            i = this._settings.canvasHeight,
            r = this._settings.lineHeight,
            s = this._context.viewLayout,
            o = this._context.viewLayout.getScrollHeight(),
            a = i / o,
            c = 6 * this._settings.pixelRatio | 0,
            l = c / 2 | 0,
            u = this._domNode.domNode.getContext("2d");
          e ? e.isOpaque() ? (u.fillStyle = Ri.Format.CSS.formatHexA(e), u.fillRect(0, 0, n, i)) : (u.clearRect(0, 0, n, i), u.fillStyle = Ri.Format.CSS.formatHexA(e), u.fillRect(0, 0, n, i)) : u.clearRect(0, 0, n, i);
          const h = this._settings.x,
            p = this._settings.w;
          for (const g of t) {
            const f = g.color,
              v = g.data;
            u.fillStyle = f;
            let b = 0,
              y = 0,
              w = 0;
            for (let E = 0, x = v.length / 3; E < x; E++) {
              const A = v[3 * E],
                M = v[3 * E + 1],
                D = v[3 * E + 2];
              let L = s.getVerticalOffsetForLineNumber(M) * a | 0,
                O = (s.getVerticalOffsetForLineNumber(D) + r) * a | 0;
              if (O - L < c) {
                let H = (L + O) / 2 | 0;
                H < l ? H = l : H + l > i && (H = i - l), L = H - l, O = H + l;
              }
              L > w + 1 || A !== b ? (E !== 0 && u.fillRect(h[b], y, p[b], w - y), b = A, y = L, w = O) : O > w && (w = O);
            }
            u.fillRect(h[b], y, p[b], w - y);
          }
          if (!this._settings.hideCursor) {
            const g = 2 * this._settings.pixelRatio | 0,
              f = g / 2 | 0,
              v = this._settings.x[7],
              b = this._settings.w[7];
            let y = -100,
              w = -100,
              E = null;
            for (let x = 0, A = this._cursorPositions.length; x < A; x++) {
              const M = this._cursorPositions[x].color;
              if (!M) continue;
              const D = this._cursorPositions[x].position;
              let L = s.getVerticalOffsetForLineNumber(D.lineNumber) * a | 0;
              L < f ? L = f : L + f > i && (L = i - f);
              const O = L - f,
                F = O + g;
              O > w + 1 || M !== E ? (x !== 0 && E && u.fillRect(v, y, b, w - y), y = O, w = F) : F > w && (w = F), E = M, u.fillStyle = M;
            }
            E && u.fillRect(v, y, b, w - y);
          }
          this._settings.renderBorder && this._settings.borderColor && this._settings.overviewRulerLanes > 0 && (u.beginPath(), u.lineWidth = 1, u.strokeStyle = this._settings.borderColor, u.moveTo(0, 0), u.lineTo(0, i), u.moveTo(1, 0), u.lineTo(n, 0), u.stroke());
        }
      };
    }
  }),
  Kls,
  Yls,
  RZc,
  MZc = W({
    "overviewZoneManager.js"() {
      "use strict";

      I(), Kls = class {
        constructor(e, t, n) {
          this._colorZoneBrand = void 0, this.from = e | 0, this.to = t | 0, this.colorId = n | 0;
        }
        static compare(e, t) {
          return e.colorId === t.colorId ? e.from === t.from ? e.to - t.to : e.from - t.from : e.colorId - t.colorId;
        }
      }, Yls = class {
        constructor(e, t, n, i) {
          this._overviewRulerZoneBrand = void 0, this.startLineNumber = e, this.endLineNumber = t, this.heightInLines = n, this.color = i, this._colorZone = null;
        }
        static compare(e, t) {
          return e.color === t.color ? e.startLineNumber === t.startLineNumber ? e.heightInLines === t.heightInLines ? e.endLineNumber - t.endLineNumber : e.heightInLines - t.heightInLines : e.startLineNumber - t.startLineNumber : e.color < t.color ? -1 : 1;
        }
        setColorZone(e) {
          this._colorZone = e;
        }
        getColorZones() {
          return this._colorZone;
        }
      }, RZc = class {
        constructor(e) {
          this._getVerticalOffsetForLine = e, this._zones = [], this._colorZonesInvalid = !1, this._lineHeight = 0, this._domWidth = 0, this._domHeight = 0, this._outerHeight = 0, this._pixelRatio = 1, this._lastAssignedId = 0, this._color2Id = Object.create(null), this._id2Color = [];
        }
        getId2Color() {
          return this._id2Color;
        }
        setZones(e) {
          this._zones = e, this._zones.sort(Yls.compare);
        }
        setLineHeight(e) {
          return this._lineHeight === e ? !1 : (this._lineHeight = e, this._colorZonesInvalid = !0, !0);
        }
        setPixelRatio(e) {
          this._pixelRatio = e, this._colorZonesInvalid = !0;
        }
        getDOMWidth() {
          return this._domWidth;
        }
        getCanvasWidth() {
          return this._domWidth * this._pixelRatio;
        }
        setDOMWidth(e) {
          return this._domWidth === e ? !1 : (this._domWidth = e, this._colorZonesInvalid = !0, !0);
        }
        getDOMHeight() {
          return this._domHeight;
        }
        getCanvasHeight() {
          return this._domHeight * this._pixelRatio;
        }
        setDOMHeight(e) {
          return this._domHeight === e ? !1 : (this._domHeight = e, this._colorZonesInvalid = !0, !0);
        }
        getOuterHeight() {
          return this._outerHeight;
        }
        setOuterHeight(e) {
          return this._outerHeight === e ? !1 : (this._outerHeight = e, this._colorZonesInvalid = !0, !0);
        }
        resolveColorZones() {
          const e = this._colorZonesInvalid,
            t = Math.floor(this._lineHeight),
            n = Math.floor(this.getCanvasHeight()),
            i = Math.floor(this._outerHeight),
            r = n / i,
            s = Math.floor(4 * this._pixelRatio / 2),
            o = [];
          for (let a = 0, c = this._zones.length; a < c; a++) {
            const l = this._zones[a];
            if (!e) {
              const E = l.getColorZones();
              if (E) {
                o.push(E);
                continue;
              }
            }
            const u = this._getVerticalOffsetForLine(l.startLineNumber),
              h = l.heightInLines === 0 ? this._getVerticalOffsetForLine(l.endLineNumber) + t : u + l.heightInLines * t,
              p = Math.floor(r * u),
              g = Math.floor(r * h);
            let f = Math.floor((p + g) / 2),
              v = g - f;
            v < s && (v = s), f - v < 0 && (f = v), f + v > n && (f = n - v);
            const b = l.color;
            let y = this._color2Id[b];
            y || (y = ++this._lastAssignedId, this._color2Id[b] = y, this._id2Color[y] = b);
            const w = new Kls(f - v, f + v, y);
            l.setColorZone(w), o.push(w);
          }
          return this._colorZonesInvalid = !1, o.sort(Kls.compare), o;
        }
      };
    }
  }),
  DZc,
  zjg = W({
    "overviewRuler.js"() {
      "use strict";

      I(), II(), MZc(), Pft(), DZc = class extends eXe {
        constructor(e, t) {
          super(), this._context = e;
          const n = this._context.configuration.options;
          this._domNode = x_(document.createElement("canvas")), this._domNode.setClassName(t), this._domNode.setPosition("absolute"), this._domNode.setLayerHinting(!0), this._domNode.setContain("strict"), this._zoneManager = new RZc(i => this._context.viewLayout.getVerticalOffsetForLineNumber(i)), this._zoneManager.setDOMWidth(0), this._zoneManager.setDOMHeight(0), this._zoneManager.setOuterHeight(this._context.viewLayout.getScrollHeight()), this._zoneManager.setLineHeight(n.get(68)), this._zoneManager.setPixelRatio(n.get(149)), this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), super.dispose();
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options;
          return e.hasChanged(68) && (this._zoneManager.setLineHeight(t.get(68)), this._render()), e.hasChanged(149) && (this._zoneManager.setPixelRatio(t.get(149)), this._domNode.setWidth(this._zoneManager.getDOMWidth()), this._domNode.setHeight(this._zoneManager.getDOMHeight()), this._domNode.domNode.width = this._zoneManager.getCanvasWidth(), this._domNode.domNode.height = this._zoneManager.getCanvasHeight(), this._render()), !0;
        }
        onFlushed(e) {
          return this._render(), !0;
        }
        onScrollChanged(e) {
          return e.scrollHeightChanged && (this._zoneManager.setOuterHeight(e.scrollHeight), this._render()), !0;
        }
        onZonesChanged(e) {
          return this._render(), !0;
        }
        getDomNode() {
          return this._domNode.domNode;
        }
        setLayout(e) {
          this._domNode.setTop(e.top), this._domNode.setRight(e.right);
          let t = !1;
          t = this._zoneManager.setDOMWidth(e.width) || t, t = this._zoneManager.setDOMHeight(e.height) || t, t && (this._domNode.setWidth(this._zoneManager.getDOMWidth()), this._domNode.setHeight(this._zoneManager.getDOMHeight()), this._domNode.domNode.width = this._zoneManager.getCanvasWidth(), this._domNode.domNode.height = this._zoneManager.getCanvasHeight(), this._render());
        }
        setZones(e) {
          this._zoneManager.setZones(e), this._render();
        }
        _render() {
          if (this._zoneManager.getOuterHeight() === 0) return !1;
          const e = this._zoneManager.getCanvasWidth(),
            t = this._zoneManager.getCanvasHeight(),
            n = this._zoneManager.resolveColorZones(),
            i = this._zoneManager.getId2Color(),
            r = this._domNode.domNode.getContext("2d");
          return r.clearRect(0, 0, e, t), n.length > 0 && this._renderOneLane(r, n, i, e), !0;
        }
        _renderOneLane(e, t, n, i) {
          let r = 0,
            s = 0,
            o = 0;
          for (const a of t) {
            const c = a.colorId,
              l = a.from,
              u = a.to;
            c !== r ? (e.fillRect(0, s, i, o - s), r = c, e.fillStyle = n[r], s = l, o = u) : o >= l ? o = Math.max(o, u) : (e.fillRect(0, s, i, o - s), s = l, o = u);
          }
          e.fillRect(0, s, i, o - s);
        }
      };
    }
  }),
  Kjg = W({
    "rulers.css"() {}
  }),
  PZc,
  Yjg = W({
    "rulers.js"() {
      "use strict";

      I(), Kjg(), II(), OU(), PZc = class extends YW {
        constructor(e) {
          super(e), this.domNode = x_(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setClassName("view-rulers"), this._renderedRulers = [];
          const t = this._context.configuration.options;
          this._rulers = t.get(107), this._typicalHalfwidthCharacterWidth = t.get(52).typicalHalfwidthCharacterWidth;
        }
        dispose() {
          super.dispose();
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options;
          return this._rulers = t.get(107), this._typicalHalfwidthCharacterWidth = t.get(52).typicalHalfwidthCharacterWidth, !0;
        }
        onScrollChanged(e) {
          return e.scrollHeightChanged;
        }
        prepareRender(e) {}
        _ensureRulersCount() {
          const e = this._renderedRulers.length,
            t = this._rulers.length;
          if (e === t) return;
          if (e < t) {
            const {
                tabSize: i
              } = this._context.viewModel.model.getOptions(),
              r = i;
            let s = t - e;
            for (; s > 0;) {
              const o = x_(document.createElement("div"));
              o.setClassName("view-ruler"), o.setWidth(r), this.domNode.appendChild(o), this._renderedRulers.push(o), s--;
            }
            return;
          }
          let n = e - t;
          for (; n > 0;) {
            const i = this._renderedRulers.pop();
            this.domNode.removeChild(i), n--;
          }
        }
        render(e) {
          this._ensureRulersCount();
          for (let t = 0, n = this._rulers.length; t < n; t++) {
            const i = this._renderedRulers[t],
              r = this._rulers[t];
            i.setBoxShadow(r.color ? `1px 0 0 0 ${r.color} inset` : ""), i.setHeight(Math.min(e.scrollHeight, 1e6)), i.setLeft(r.column * this._typicalHalfwidthCharacterWidth);
          }
        }
      };
    }
  }),
  Xjg = W({
    "scrollDecoration.css"() {}
  }),
  LZc,
  Zjg = W({
    "scrollDecoration.js"() {
      "use strict";

      I(), Xjg(), II(), OU(), LZc = class extends YW {
        constructor(e) {
          super(e), this._scrollTop = 0, this._width = 0, this._updateWidth(), this._shouldShow = !1;
          const n = this._context.configuration.options.get(108);
          this._useShadows = n.useShadows, this._domNode = x_(document.createElement("div")), this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true");
        }
        dispose() {
          super.dispose();
        }
        _updateShouldShow() {
          const e = this._useShadows && this._scrollTop > 0;
          return this._shouldShow !== e ? (this._shouldShow = e, !0) : !1;
        }
        getDomNode() {
          return this._domNode;
        }
        _updateWidth() {
          const t = this._context.configuration.options.get(151);
          t.minimap.renderMinimap === 0 || t.minimap.minimapWidth > 0 && t.minimap.minimapLeft === 0 ? this._width = t.width : this._width = t.width - t.verticalScrollbarWidth;
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options.get(108);
          return this._useShadows = n.useShadows, this._updateWidth(), this._updateShouldShow(), !0;
        }
        onScrollChanged(e) {
          return this._scrollTop = e.scrollTop, this._updateShouldShow();
        }
        prepareRender(e) {}
        render(e) {
          this._domNode.setWidth(this._width), this._domNode.setClassName(this._shouldShow ? "scroll-decoration" : "");
        }
      };
    }
  }),
  Qjg = W({
    "selections.css"() {}
  })