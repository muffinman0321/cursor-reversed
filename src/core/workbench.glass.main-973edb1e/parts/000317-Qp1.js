Qp1 = L({
    "overlayWidgets.css"() {}
  }),
  Coh,
  Zp1 = L({
    "overlayWidgets.js"() {
      "use strict";

      E(), Qp1(), uF(), Ez(), qn(), Coh = class extends SZ {
        constructor(t, e) {
          super(t), this._viewDomNode = e;
          const i = this._context.configuration.options.get(151);
          this._widgets = {}, this._verticalScrollbarWidth = i.verticalScrollbarWidth, this._minimapWidth = i.minimap.minimapWidth, this._horizontalScrollbarHeight = i.horizontalScrollbarHeight, this._editorHeight = i.height, this._editorWidth = i.width, this._viewDomNodeRect = {
            top: 0,
            left: 0,
            width: 0,
            height: 0
          }, this._domNode = I0(document.createElement("div")), aRe.write(this._domNode, 4), this._domNode.setClassName("overlayWidgets"), this.overflowingOverlayWidgetsDomNode = I0(document.createElement("div")), aRe.write(this.overflowingOverlayWidgetsDomNode, 5), this.overflowingOverlayWidgetsDomNode.setClassName("overflowingOverlayWidgets");
        }
        dispose() {
          super.dispose();
          for (const t of Object.values(this._widgets)) {
            const e = t.domNode.domNode;
            (e.parentElement === this._domNode.domNode || e.parentElement === this.overflowingOverlayWidgetsDomNode.domNode) && e.remove();
          }
          this._widgets = {};
        }
        getDomNode() {
          return this._domNode;
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options.get(151);
          return this._verticalScrollbarWidth = n.verticalScrollbarWidth, this._minimapWidth = n.minimap.minimapWidth, this._horizontalScrollbarHeight = n.horizontalScrollbarHeight, this._editorHeight = n.height, this._editorWidth = n.width, !0;
        }
        addWidget(t) {
          const e = I0(t.getDomNode());
          this._widgets[t.getId()] = {
            widget: t,
            preference: null,
            domNode: e
          }, e.setPosition("absolute"), e.setAttribute("widgetId", t.getId()), t.allowEditorOverflow ? this.overflowingOverlayWidgetsDomNode.appendChild(e) : this._domNode.appendChild(e), this.setShouldRender(), this._updateMaxMinWidth();
        }
        setWidgetPosition(t, e) {
          const n = this._widgets[t.getId()],
            i = e ? e.preference : null,
            r = e?.stackOridinal;
          return n.preference === i && n.stack === r ? (this._updateMaxMinWidth(), !1) : (n.preference = i, n.stack = r, this.setShouldRender(), this._updateMaxMinWidth(), !0);
        }
        removeWidget(t) {
          const e = t.getId();
          if (this._widgets.hasOwnProperty(e)) {
            const i = this._widgets[e].domNode.domNode;
            delete this._widgets[e], i.remove(), this.setShouldRender(), this._updateMaxMinWidth();
          }
        }
        _updateMaxMinWidth() {
          let t = 0;
          const e = Object.keys(this._widgets);
          for (let n = 0, i = e.length; n < i; n++) {
            const r = e[n],
              o = this._widgets[r].widget.getMinContentWidthInPx?.();
            typeof o < "u" && (t = Math.max(t, o));
          }
          this._context.viewLayout.setOverlayWidgetsMinWidth(t);
        }
        _renderWidget(t, e) {
          const n = t.domNode;
          if (t.preference === null) {
            n.setTop("");
            return;
          }
          const i = 2 * this._verticalScrollbarWidth + this._minimapWidth;
          if (t.preference === 0 || t.preference === 1) {
            if (t.preference === 1) {
              const r = n.domNode.clientHeight;
              n.setTop(this._editorHeight - r - 2 * this._horizontalScrollbarHeight);
            } else n.setTop(0);
            t.stack !== void 0 ? (n.setTop(e[t.preference]), e[t.preference] += n.domNode.clientWidth) : n.setRight(i);
          } else if (t.preference === 2) n.domNode.style.right = "50%", t.stack !== void 0 ? (n.setTop(e[2]), e[2] += n.domNode.clientHeight) : n.setTop(0);else if (t.preference === 3) n.setTop(""), n.setBottom(this._horizontalScrollbarHeight), n.setWidth("100%");else {
            const {
              top: r,
              left: s
            } = t.preference;
            if (this._context.configuration.options.get(44) && t.widget.allowEditorOverflow) {
              const a = this._viewDomNodeRect;
              n.setTop(r + a.top), n.setLeft(s + a.left), n.setPosition("fixed");
            } else n.setTop(r), n.setLeft(s), n.setPosition("absolute");
          }
        }
        prepareRender(t) {
          this._viewDomNodeRect = Ox(this._viewDomNode.domNode);
        }
        render(t) {
          this._domNode.setWidth(this._editorWidth);
          const e = Object.keys(this._widgets),
            n = Array.from({
              length: 3
            }, () => 0);
          e.sort((i, r) => (this._widgets[i].stack || 0) - (this._widgets[r].stack || 0));
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i];
            this._renderWidget(this._widgets[s], n);
          }
        }
      };
    }
  }),
  Toh,
  Eoh,
  Jp1 = L({
    "decorationsOverviewRuler.js"() {
      "use strict";

      E(), uF(), pb(), Ez(), qc(), Ey(), doe(), rRe(), ho(), Toh = class {
        constructor(t, e) {
          const n = t.options;
          this.lineHeight = n.get(68), this.pixelRatio = n.get(149), this.overviewRulerLanes = n.get(87), this.renderBorder = n.get(86);
          const i = e.getColor(xYo);
          this.borderColor = i ? i.toString() : null, this.hideCursor = n.get(61);
          const r = e.getColor(__n);
          this.cursorColorSingle = r ? r.transparent(.7).toString() : null;
          const s = e.getColor(CYo);
          this.cursorColorPrimary = s ? s.transparent(.7).toString() : null;
          const o = e.getColor(TYo);
          this.cursorColorSecondary = o ? o.transparent(.7).toString() : null, this.themeType = e.type;
          const a = n.get(74),
            l = a.enabled,
            c = a.side,
            u = e.getColor(Sth),
            d = HI.getDefaultBackground();
          u ? this.backgroundColor = u : l && c === "right" ? this.backgroundColor = d : this.backgroundColor = null;
          const p = n.get(151).overviewRuler;
          this.top = p.top, this.right = p.right, this.domWidth = p.width, this.domHeight = p.height, this.overviewRulerLanes === 0 ? (this.canvasWidth = 0, this.canvasHeight = 0) : (this.canvasWidth = this.domWidth * this.pixelRatio | 0, this.canvasHeight = this.domHeight * this.pixelRatio | 0);
          const [f, g] = this._initLanes(1, this.canvasWidth, this.overviewRulerLanes);
          this.x = f, this.w = g;
        }
        _initLanes(t, e, n) {
          const i = e - t;
          if (n >= 3) {
            const r = Math.floor(i / 3),
              s = Math.floor(i / 3),
              o = i - r - s,
              a = t,
              l = a + r,
              c = a + r + o;
            return [[0, a, l, a, c, a, l, a], [0, r, o, r + o, s, r + o + s, o + s, r + o + s]];
          } else if (n === 2) {
            const r = Math.floor(i / 2),
              s = i - r,
              o = t,
              a = o + r;
            return [[0, o, o, o, a, o, o, o], [0, r, r, r, s, r + s, r + s, r + s]];
          } else {
            const r = t,
              s = i;
            return [[0, r, r, r, r, r, r, r], [0, s, s, s, s, s, s, s]];
          }
        }
        equals(t) {
          return this.lineHeight === t.lineHeight && this.pixelRatio === t.pixelRatio && this.overviewRulerLanes === t.overviewRulerLanes && this.renderBorder === t.renderBorder && this.borderColor === t.borderColor && this.hideCursor === t.hideCursor && this.cursorColorSingle === t.cursorColorSingle && this.cursorColorPrimary === t.cursorColorPrimary && this.cursorColorSecondary === t.cursorColorSecondary && this.themeType === t.themeType && hs.equals(this.backgroundColor, t.backgroundColor) && this.top === t.top && this.right === t.right && this.domWidth === t.domWidth && this.domHeight === t.domHeight && this.canvasWidth === t.canvasWidth && this.canvasHeight === t.canvasHeight;
        }
      }, Eoh = class extends SZ {
        constructor(t) {
          super(t), this._actualShouldRender = 0, this._renderedDecorations = [], this._renderedCursorPositions = [], this._domNode = I0(document.createElement("canvas")), this._domNode.setClassName("decorationsOverviewRuler"), this._domNode.setPosition("absolute"), this._domNode.setLayerHinting(!0), this._domNode.setContain("strict"), this._domNode.setAttribute("aria-hidden", "true"), this._updateSettings(!1), this._tokensColorTrackerListener = HI.onDidChange(e => {
            e.changedColorMap && this._updateSettings(!0);
          }), this._cursorPositions = [{
            position: new rr(1, 1),
            color: this._settings.cursorColorSingle
          }];
        }
        dispose() {
          super.dispose(), this._tokensColorTrackerListener.dispose();
        }
        _updateSettings(t) {
          const e = new Toh(this._context.configuration, this._context.theme);
          return this._settings && this._settings.equals(e) ? !1 : (this._settings = e, this._domNode.setTop(this._settings.top), this._domNode.setRight(this._settings.right), this._domNode.setWidth(this._settings.domWidth), this._domNode.setHeight(this._settings.domHeight), this._domNode.domNode.width = this._settings.canvasWidth, this._domNode.domNode.height = this._settings.canvasHeight, t && this._render(), !0);
        }
        _markRenderingIsNeeded() {
          return this._actualShouldRender = 2, !0;
        }
        _markRenderingIsMaybeNeeded() {
          return this._actualShouldRender = 1, !0;
        }
        onConfigurationChanged(t) {
          return this._updateSettings(!1) ? this._markRenderingIsNeeded() : !1;
        }
        onCursorStateChanged(t) {
          this._cursorPositions = [];
          for (let e = 0, n = t.selections.length; e < n; e++) {
            let i = this._settings.cursorColorSingle;
            n > 1 && (i = e === 0 ? this._settings.cursorColorPrimary : this._settings.cursorColorSecondary), this._cursorPositions.push({
              position: t.selections[e].getPosition(),
              color: i
            });
          }
          return this._cursorPositions.sort((e, n) => rr.compare(e.position, n.position)), this._markRenderingIsMaybeNeeded();
        }
        onDecorationsChanged(t) {
          return t.affectsOverviewRuler ? this._markRenderingIsMaybeNeeded() : !1;
        }
        onFlushed(t) {
          return this._markRenderingIsNeeded();
        }
        onScrollChanged(t) {
          return t.scrollHeightChanged ? this._markRenderingIsNeeded() : !1;
        }
        onZonesChanged(t) {
          return this._markRenderingIsNeeded();
        }
        onThemeChanged(t) {
          return this._updateSettings(!1) ? this._markRenderingIsNeeded() : !1;
        }
        getDomNode() {
          return this._domNode.domNode;
        }
        prepareRender(t) {}
        render(t) {
          this._render(), this._actualShouldRender = 0;
        }
        _render() {
          const t = this._settings.backgroundColor;
          if (this._settings.overviewRulerLanes === 0) {
            this._domNode.setBackgroundColor(t ? hs.Format.CSS.formatHexA(t) : ""), this._domNode.setDisplay("none");
            return;
          }
          const e = this._context.viewModel.getAllOverviewRulerDecorations(this._context.theme);
          if (e.sort(BAr.compareByRenderingProps), this._actualShouldRender === 1 && !BAr.equalsArr(this._renderedDecorations, e) && (this._actualShouldRender = 2), this._actualShouldRender === 1 && !dm(this._renderedCursorPositions, this._cursorPositions, (p, f) => p.position.lineNumber === f.position.lineNumber && p.color === f.color) && (this._actualShouldRender = 2), this._actualShouldRender === 1) return;
          this._renderedDecorations = e, this._renderedCursorPositions = this._cursorPositions, this._domNode.setDisplay("block");
          const n = this._settings.canvasWidth,
            i = this._settings.canvasHeight,
            r = this._settings.lineHeight,
            s = this._context.viewLayout,
            o = this._context.viewLayout.getScrollHeight(),
            a = i / o,
            l = 6 * this._settings.pixelRatio | 0,
            c = l / 2 | 0,
            u = this._domNode.domNode.getContext("2d");
          t ? t.isOpaque() ? (u.fillStyle = hs.Format.CSS.formatHexA(t), u.fillRect(0, 0, n, i)) : (u.clearRect(0, 0, n, i), u.fillStyle = hs.Format.CSS.formatHexA(t), u.fillRect(0, 0, n, i)) : u.clearRect(0, 0, n, i);
          const d = this._settings.x,
            h = this._settings.w;
          for (const p of e) {
            const f = p.color,
              g = p.data;
            u.fillStyle = f;
            let _ = 0,
              b = 0,
              y = 0;
            for (let S = 0, k = g.length / 3; S < k; S++) {
              const w = g[3 * S],
                T = g[3 * S + 1],
                I = g[3 * S + 2];
              let A = s.getVerticalOffsetForLineNumber(T) * a | 0,
                P = (s.getVerticalOffsetForLineNumber(I) + r) * a | 0;
              if (P - A < l) {
                let N = (A + P) / 2 | 0;
                N < c ? N = c : N + c > i && (N = i - c), A = N - c, P = N + c;
              }
              A > y + 1 || w !== _ ? (S !== 0 && u.fillRect(d[_], b, h[_], y - b), _ = w, b = A, y = P) : P > y && (y = P);
            }
            u.fillRect(d[_], b, h[_], y - b);
          }
          if (!this._settings.hideCursor) {
            const p = 2 * this._settings.pixelRatio | 0,
              f = p / 2 | 0,
              g = this._settings.x[7],
              _ = this._settings.w[7];
            let b = -100,
              y = -100,
              S = null;
            for (let k = 0, w = this._cursorPositions.length; k < w; k++) {
              const T = this._cursorPositions[k].color;
              if (!T) continue;
              const I = this._cursorPositions[k].position;
              let A = s.getVerticalOffsetForLineNumber(I.lineNumber) * a | 0;
              A < f ? A = f : A + f > i && (A = i - f);
              const P = A - f,
                M = P + p;
              P > y + 1 || T !== S ? (k !== 0 && S && u.fillRect(g, b, _, y - b), b = P, y = M) : M > y && (y = M), S = T, u.fillStyle = T;
            }
            S && u.fillRect(g, b, _, y - b);
          }
          this._settings.renderBorder && this._settings.borderColor && this._settings.overviewRulerLanes > 0 && (u.beginPath(), u.lineWidth = 1, u.strokeStyle = this._settings.borderColor, u.moveTo(0, 0), u.lineTo(0, i), u.moveTo(1, 0), u.lineTo(n, 0), u.stroke());
        }
      };
    }
  }),
  yZo,
  SZo,
  Ioh,
  xoh = L({
    "overviewZoneManager.js"() {
      "use strict";

      E(), yZo = class {
        constructor(t, e, n) {
          this._colorZoneBrand = void 0, this.from = t | 0, this.to = e | 0, this.colorId = n | 0;
        }
        static compare(t, e) {
          return t.colorId === e.colorId ? t.from === e.from ? t.to - e.to : t.from - e.from : t.colorId - e.colorId;
        }
      }, SZo = class {
        constructor(t, e, n, i) {
          this._overviewRulerZoneBrand = void 0, this.startLineNumber = t, this.endLineNumber = e, this.heightInLines = n, this.color = i, this._colorZone = null;
        }
        static compare(t, e) {
          return t.color === e.color ? t.startLineNumber === e.startLineNumber ? t.heightInLines === e.heightInLines ? t.endLineNumber - e.endLineNumber : t.heightInLines - e.heightInLines : t.startLineNumber - e.startLineNumber : t.color < e.color ? -1 : 1;
        }
        setColorZone(t) {
          this._colorZone = t;
        }
        getColorZones() {
          return this._colorZone;
        }
      }, Ioh = class {
        constructor(t) {
          this._getVerticalOffsetForLine = t, this._zones = [], this._colorZonesInvalid = !1, this._lineHeight = 0, this._domWidth = 0, this._domHeight = 0, this._outerHeight = 0, this._pixelRatio = 1, this._lastAssignedId = 0, this._color2Id = Object.create(null), this._id2Color = [];
        }
        getId2Color() {
          return this._id2Color;
        }
        setZones(t) {
          this._zones = t, this._zones.sort(SZo.compare);
        }
        setLineHeight(t) {
          return this._lineHeight === t ? !1 : (this._lineHeight = t, this._colorZonesInvalid = !0, !0);
        }
        setPixelRatio(t) {
          this._pixelRatio = t, this._colorZonesInvalid = !0;
        }
        getDOMWidth() {
          return this._domWidth;
        }
        getCanvasWidth() {
          return this._domWidth * this._pixelRatio;
        }
        setDOMWidth(t) {
          return this._domWidth === t ? !1 : (this._domWidth = t, this._colorZonesInvalid = !0, !0);
        }
        getDOMHeight() {
          return this._domHeight;
        }
        getCanvasHeight() {
          return this._domHeight * this._pixelRatio;
        }
        setDOMHeight(t) {
          return this._domHeight === t ? !1 : (this._domHeight = t, this._colorZonesInvalid = !0, !0);
        }
        getOuterHeight() {
          return this._outerHeight;
        }
        setOuterHeight(t) {
          return this._outerHeight === t ? !1 : (this._outerHeight = t, this._colorZonesInvalid = !0, !0);
        }
        resolveColorZones() {
          const t = this._colorZonesInvalid,
            e = Math.floor(this._lineHeight),
            n = Math.floor(this.getCanvasHeight()),
            i = Math.floor(this._outerHeight),
            r = n / i,
            s = Math.floor(4 * this._pixelRatio / 2),
            o = [];
          for (let a = 0, l = this._zones.length; a < l; a++) {
            const c = this._zones[a];
            if (!t) {
              const S = c.getColorZones();
              if (S) {
                o.push(S);
                continue;
              }
            }
            const u = this._getVerticalOffsetForLine(c.startLineNumber),
              d = c.heightInLines === 0 ? this._getVerticalOffsetForLine(c.endLineNumber) + e : u + c.heightInLines * e,
              h = Math.floor(r * u),
              p = Math.floor(r * d);
            let f = Math.floor((h + p) / 2),
              g = p - f;
            g < s && (g = s), f - g < 0 && (f = g), f + g > n && (f = n - g);
            const _ = c.color;
            let b = this._color2Id[_];
            b || (b = ++this._lastAssignedId, this._color2Id[_] = b, this._id2Color[b] = _);
            const y = new yZo(f - g, f + g, b);
            c.setColorZone(y), o.push(y);
          }
          return this._colorZonesInvalid = !1, o.sort(yZo.compare), o;
        }
      };
    }
  }),
  Aoh,
  em1 = L({
    "overviewRuler.js"() {
      "use strict";

      E(), uF(), xoh(), i8t(), Aoh = class extends T1t {
        constructor(t, e) {
          super(), this._context = t;
          const n = this._context.configuration.options;
          this._domNode = I0(document.createElement("canvas")), this._domNode.setClassName(e), this._domNode.setPosition("absolute"), this._domNode.setLayerHinting(!0), this._domNode.setContain("strict"), this._zoneManager = new Ioh(i => this._context.viewLayout.getVerticalOffsetForLineNumber(i)), this._zoneManager.setDOMWidth(0), this._zoneManager.setDOMHeight(0), this._zoneManager.setOuterHeight(this._context.viewLayout.getScrollHeight()), this._zoneManager.setLineHeight(n.get(68)), this._zoneManager.setPixelRatio(n.get(149)), this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), super.dispose();
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options;
          return t.hasChanged(68) && (this._zoneManager.setLineHeight(e.get(68)), this._render()), t.hasChanged(149) && (this._zoneManager.setPixelRatio(e.get(149)), this._domNode.setWidth(this._zoneManager.getDOMWidth()), this._domNode.setHeight(this._zoneManager.getDOMHeight()), this._domNode.domNode.width = this._zoneManager.getCanvasWidth(), this._domNode.domNode.height = this._zoneManager.getCanvasHeight(), this._render()), !0;
        }
        onFlushed(t) {
          return this._render(), !0;
        }
        onScrollChanged(t) {
          return t.scrollHeightChanged && (this._zoneManager.setOuterHeight(t.scrollHeight), this._render()), !0;
        }
        onZonesChanged(t) {
          return this._render(), !0;
        }
        getDomNode() {
          return this._domNode.domNode;
        }
        setLayout(t) {
          this._domNode.setTop(t.top), this._domNode.setRight(t.right);
          let e = !1;
          e = this._zoneManager.setDOMWidth(t.width) || e, e = this._zoneManager.setDOMHeight(t.height) || e, e && (this._domNode.setWidth(this._zoneManager.getDOMWidth()), this._domNode.setHeight(this._zoneManager.getDOMHeight()), this._domNode.domNode.width = this._zoneManager.getCanvasWidth(), this._domNode.domNode.height = this._zoneManager.getCanvasHeight(), this._render());
        }
        setZones(t) {
          this._zoneManager.setZones(t), this._render();
        }
        _render() {
          if (this._zoneManager.getOuterHeight() === 0) return !1;
          const t = this._zoneManager.getCanvasWidth(),
            e = this._zoneManager.getCanvasHeight(),
            n = this._zoneManager.resolveColorZones(),
            i = this._zoneManager.getId2Color(),
            r = this._domNode.domNode.getContext("2d");
          return r.clearRect(0, 0, t, e), n.length > 0 && this._renderOneLane(r, n, i, t), !0;
        }
        _renderOneLane(t, e, n, i) {
          let r = 0,
            s = 0,
            o = 0;
          for (const a of e) {
            const l = a.colorId,
              c = a.from,
              u = a.to;
            l !== r ? (t.fillRect(0, s, i, o - s), r = l, t.fillStyle = n[r], s = c, o = u) : o >= c ? o = Math.max(o, u) : (t.fillRect(0, s, i, o - s), s = c, o = u);
          }
          t.fillRect(0, s, i, o - s);
        }
      };
    }
  }),
  tm1 = L({
    "rulers.css"() {}
  }),
  Roh,
  nm1 = L({
    "rulers.js"() {
      "use strict";

      E(), tm1(), uF(), Ez(), Roh = class extends SZ {
        constructor(t) {
          super(t), this.domNode = I0(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setClassName("view-rulers"), this._renderedRulers = [];
          const e = this._context.configuration.options;
          this._rulers = e.get(107), this._typicalHalfwidthCharacterWidth = e.get(52).typicalHalfwidthCharacterWidth;
        }
        dispose() {
          super.dispose();
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options;
          return this._rulers = e.get(107), this._typicalHalfwidthCharacterWidth = e.get(52).typicalHalfwidthCharacterWidth, !0;
        }
        onScrollChanged(t) {
          return t.scrollHeightChanged;
        }
        prepareRender(t) {}
        _ensureRulersCount() {
          const t = this._renderedRulers.length,
            e = this._rulers.length;
          if (t === e) return;
          if (t < e) {
            const {
                tabSize: i
              } = this._context.viewModel.model.getOptions(),
              r = i;
            let s = e - t;
            for (; s > 0;) {
              const o = I0(document.createElement("div"));
              o.setClassName("view-ruler"), o.setWidth(r), this.domNode.appendChild(o), this._renderedRulers.push(o), s--;
            }
            return;
          }
          let n = t - e;
          for (; n > 0;) {
            const i = this._renderedRulers.pop();
            this.domNode.removeChild(i), n--;
          }
        }
        render(t) {
          this._ensureRulersCount();
          for (let e = 0, n = this._rulers.length; e < n; e++) {
            const i = this._renderedRulers[e],
              r = this._rulers[e];
            i.setBoxShadow(r.color ? `1px 0 0 0 ${r.color} inset` : ""), i.setHeight(Math.min(t.scrollHeight, 1e6)), i.setLeft(r.column * this._typicalHalfwidthCharacterWidth);
          }
        }
      };
    }
  }),
  im1 = L({
    "scrollDecoration.css"() {}
  }),
  Poh,
  rm1 = L({
    "scrollDecoration.js"() {
      "use strict";

      E(), im1(), uF(), Ez(), Poh = class extends SZ {
        constructor(t) {
          super(t), this._scrollTop = 0, this._width = 0, this._updateWidth(), this._shouldShow = !1;
          const n = this._context.configuration.options.get(108);
          this._useShadows = n.useShadows, this._domNode = I0(document.createElement("div")), this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true");
        }
        dispose() {
          super.dispose();
        }
        _updateShouldShow() {
          const t = this._useShadows && this._scrollTop > 0;
          return this._shouldShow !== t ? (this._shouldShow = t, !0) : !1;
        }
        getDomNode() {
          return this._domNode;
        }
        _updateWidth() {
          const e = this._context.configuration.options.get(151);
          e.minimap.renderMinimap === 0 || e.minimap.minimapWidth > 0 && e.minimap.minimapLeft === 0 ? this._width = e.width : this._width = e.width - e.verticalScrollbarWidth;
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options.get(108);
          return this._useShadows = n.useShadows, this._updateWidth(), this._updateShouldShow(), !0;
        }
        onScrollChanged(t) {
          return this._scrollTop = t.scrollTop, this._updateShouldShow();
        }
        prepareRender(t) {}
        render(t) {
          this._domNode.setWidth(this._width), this._domNode.setClassName(this._shouldShow ? "scroll-decoration" : "");
        }
      };
    }
  }),
  sm1 = L({
    "selections.css"() {}
  })