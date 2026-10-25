class In extends he {
      #Po = null;
      #Io;
      _colorPicker = null;
      _drawId = null;
      static _currentDrawId = -1;
      static _currentParent = null;
      static #Ro = null;
      static #Lo = null;
      static #Bo = null;
      static #Fo = NaN;
      static #Oo = null;
      static #No = null;
      static #Uo = NaN;
      static _INNER_MARGIN = 3;
      constructor(t) {
        super(t), this.#Io = t.mustBeCommitted || !1, this._addOutlines(t);
      }
      onUpdatedColor() {
        this._colorPicker?.update(this.color), super.onUpdatedColor();
      }
      _addOutlines(t) {
        t.drawOutlines && (this.#zo(t), this.#bo());
      }
      #zo({
        drawOutlines: t,
        drawId: e,
        drawingOptions: i
      }) {
        this.#Po = t, this._drawingOptions ||= i, this.annotationElementId || this._uiManager.a11yAlert(`pdfjs-editor-${this.editorType}-added-alert`), e >= 0 ? (this._drawId = e, this.parent.drawLayer.finalizeDraw(e, t.defaultProperties)) : this._drawId = this.#Ho(t, this.parent), this.#jo(t.box);
      }
      #Ho(t, e) {
        const {
          id: i
        } = e.drawLayer.draw(In._mergeSVGProperties(this._drawingOptions.toSVGProperties(), t.defaultSVGProperties), !1, !1);
        return i;
      }
      static _mergeSVGProperties(t, e) {
        const i = new Set(Object.keys(t));
        for (const [s, n] of Object.entries(e)) i.has(s) ? Object.assign(t[s], n) : t[s] = n;
        return t;
      }
      static getDefaultDrawingOptions(t) {
        X("Not implemented");
      }
      static get typesMap() {
        X("Not implemented");
      }
      static get isDrawer() {
        return !0;
      }
      static get supportMultipleDrawings() {
        return !1;
      }
      static updateDefaultParams(t, e) {
        const i = this.typesMap.get(t);
        i && this._defaultDrawingOptions.updateProperty(i, e), this._currentParent && (In.#Ro.updateProperty(i, e), this._currentParent.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties()));
      }
      updateParams(t, e) {
        const i = this.constructor.typesMap.get(t);
        i && this._updateProperty(t, i, e);
      }
      static get defaultPropertiesToUpdate() {
        const t = [],
          e = this._defaultDrawingOptions;
        for (const [i, s] of this.typesMap) t.push([i, e[s]]);
        return t;
      }
      get propertiesToUpdate() {
        const t = [],
          {
            _drawingOptions: e
          } = this;
        for (const [i, s] of this.constructor.typesMap) t.push([i, e[s]]);
        return t;
      }
      _updateProperty(t, e, i) {
        const s = this._drawingOptions,
          n = s[e],
          r = i => {
            s.updateProperty(e, i);
            const n = this.#Po.updateProperty(e, i);
            n && this.#jo(n), this.parent?.drawLayer.updateProperties(this._drawId, s.toSVGProperties()), t === this.colorType && this.onUpdatedColor();
          };
        this.addCommands({
          cmd: r.bind(this, i),
          undo: r.bind(this, n),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: !0,
          type: t,
          overwriteIfSameType: !0,
          keepUndo: !0
        });
      }
      _onResizing() {
        this.parent?.drawLayer.updateProperties(this._drawId, In._mergeSVGProperties(this.#Po.getPathResizingSVGProperties(this.#$o()), {
          bbox: this.#Vo()
        }));
      }
      _onResized() {
        this.parent?.drawLayer.updateProperties(this._drawId, In._mergeSVGProperties(this.#Po.getPathResizedSVGProperties(this.#$o()), {
          bbox: this.#Vo()
        }));
      }
      _onTranslating(t, e) {
        this.parent?.drawLayer.updateProperties(this._drawId, {
          bbox: this.#Vo()
        });
      }
      _onTranslated() {
        this.parent?.drawLayer.updateProperties(this._drawId, In._mergeSVGProperties(this.#Po.getPathTranslatedSVGProperties(this.#$o(), this.parentDimensions), {
          bbox: this.#Vo()
        }));
      }
      _onStartDragging() {
        this.parent?.drawLayer.updateProperties(this._drawId, {
          rootClass: {
            moving: !0
          }
        });
      }
      _onStopDragging() {
        this.parent?.drawLayer.updateProperties(this._drawId, {
          rootClass: {
            moving: !1
          }
        });
      }
      commit() {
        super.commit(), this.disableEditMode(), this.disableEditing();
      }
      disableEditing() {
        super.disableEditing(), this.div.classList.toggle("disabled", !0);
      }
      enableEditing() {
        super.enableEditing(), this.div.classList.toggle("disabled", !1);
      }
      getBaseTranslation() {
        return [0, 0];
      }
      get isResizable() {
        return !0;
      }
      onceAdded(t) {
        this.annotationElementId || this.parent.addUndoableEditor(this), this._isDraggable = !0, this.#Io && (this.#Io = !1, this.commit(), this.parent.setSelected(this), t && this.isOnScreen && this.div.focus());
      }
      remove() {
        this.#_o(), super.remove();
      }
      rebuild() {
        this.parent && (super.rebuild(), null !== this.div && (this.#bo(), this.#jo(this.#Po.box), this.isAttachedToDOM || this.parent.add(this)));
      }
      setParent(t) {
        let e = !1;
        this.parent && !t ? (this._uiManager.removeShouldRescale(this), this.#_o()) : t && (this._uiManager.addShouldRescale(this), this.#bo(t), e = !this.parent && this.div?.classList.contains("selectedEditor")), super.setParent(t), e && this.select();
      }
      #_o() {
        null !== this._drawId && this.parent && (this.parent.drawLayer.remove(this._drawId), this._drawId = null, this._drawingOptions.reset());
      }
      #bo(t = this.parent) {
        null !== this._drawId && this.parent === t || (null === this._drawId ? (this._drawingOptions.updateAll(), this._drawId = this.#Ho(this.#Po, t)) : this.parent.drawLayer.updateParent(this._drawId, t.drawLayer));
      }
      #Go([t, e, i, s]) {
        const {
          parentDimensions: [n, r],
          rotation: a
        } = this;
        switch (a) {
          case 90:
            return [e, 1 - t, i * (r / n), s * (n / r)];
          case 180:
            return [1 - t, 1 - e, i, s];
          case 270:
            return [1 - e, t, i * (r / n), s * (n / r)];
          default:
            return [t, e, i, s];
        }
      }
      #$o() {
        const {
          x: t,
          y: e,
          width: i,
          height: s,
          parentDimensions: [n, r],
          rotation: a
        } = this;
        switch (a) {
          case 90:
            return [1 - e, t, i * (n / r), s * (r / n)];
          case 180:
            return [1 - t, 1 - e, i, s];
          case 270:
            return [e, 1 - t, i * (n / r), s * (r / n)];
          default:
            return [t, e, i, s];
        }
      }
      #jo(t) {
        [this.x, this.y, this.width, this.height] = this.#Go(t), this.div && (this.fixAndSetPosition(), this.setDims()), this._onResized();
      }
      #Vo() {
        const {
          x: t,
          y: e,
          width: i,
          height: s,
          rotation: n,
          parentRotation: r,
          parentDimensions: [a, o]
        } = this;
        switch ((4 * n + r) / 90) {
          case 1:
            return [1 - e - s, t, s, i];
          case 2:
            return [1 - t - i, 1 - e - s, i, s];
          case 3:
            return [e, 1 - t - i, s, i];
          case 4:
            return [t, e - i * (a / o), s * (o / a), i * (a / o)];
          case 5:
            return [1 - e, t, i * (a / o), s * (o / a)];
          case 6:
            return [1 - t - s * (o / a), 1 - e, s * (o / a), i * (a / o)];
          case 7:
            return [e - i * (a / o), 1 - t - s * (o / a), i * (a / o), s * (o / a)];
          case 8:
            return [t - i, e - s, i, s];
          case 9:
            return [1 - e, t - i, s, i];
          case 10:
            return [1 - t, 1 - e, i, s];
          case 11:
            return [e - s, 1 - t, s, i];
          case 12:
            return [t - s * (o / a), e, s * (o / a), i * (a / o)];
          case 13:
            return [1 - e - i * (a / o), t - s * (o / a), i * (a / o), s * (o / a)];
          case 14:
            return [1 - t, 1 - e - i * (a / o), s * (o / a), i * (a / o)];
          case 15:
            return [e, 1 - t, i * (a / o), s * (o / a)];
          default:
            return [t, e, i, s];
        }
      }
      rotate() {
        this.parent && this.parent.drawLayer.updateProperties(this._drawId, In._mergeSVGProperties({
          bbox: this.#Vo()
        }, this.#Po.updateRotation((this.parentRotation - this.rotation + 360) % 360)));
      }
      onScaleChanging() {
        this.parent && this.#jo(this.#Po.updateParentDimensions(this.parentDimensions, this.parent.scale));
      }
      static onScaleChangingWhenDrawing() {}
      render() {
        if (this.div) return this.div;
        let t, e;
        this._isCopy && (t = this.x, e = this.y);
        const i = super.render();
        i.classList.add("draw");
        const s = document.createElement("div");
        return i.append(s), s.setAttribute("aria-hidden", "true"), s.className = "internal", this.setDims(), this._uiManager.addShouldRescale(this), this.disableEditing(), this._isCopy && this._moveAfterPaste(t, e), i;
      }
      static createDrawerInstance(t, e, i, s, n) {
        X("Not implemented");
      }
      static startDrawing(t, e, i, s) {
        const {
          target: n,
          offsetX: r,
          offsetY: a,
          pointerId: o,
          pointerType: l
        } = s;
        if (In.#Oo && In.#Oo !== l) return;
        const {
            viewport: {
              rotation: h
            }
          } = t,
          {
            width: c,
            height: d
          } = n.getBoundingClientRect(),
          u = In.#Lo = new AbortController(),
          p = t.combinedSignal(u);
        In.#Fo ||= o, In.#Oo ??= l, window.addEventListener("pointerup", t => {
          In.#Fo === t.pointerId ? this._endDraw(t) : In.#No?.delete(t.pointerId);
        }, {
          signal: p
        }), window.addEventListener("pointercancel", t => {
          In.#Fo === t.pointerId ? this._currentParent.endDrawingSession() : In.#No?.delete(t.pointerId);
        }, {
          signal: p
        }), window.addEventListener("pointerdown", t => {
          In.#Oo === t.pointerType && ((In.#No ||= new Set()).add(t.pointerId), In.#Ro.isCancellable() && (In.#Ro.removeLastElement(), In.#Ro.isEmpty() ? this._currentParent.endDrawingSession(!0) : this._endDraw(null)));
        }, {
          capture: !0,
          passive: !1,
          signal: p
        }), window.addEventListener("contextmenu", Pt, {
          signal: p
        }), n.addEventListener("pointermove", this._drawMove.bind(this), {
          signal: p
        }), n.addEventListener("touchmove", t => {
          t.timeStamp === In.#Uo && It(t);
        }, {
          signal: p
        }), t.toggleDrawing(), e._editorUndoBar?.hide(), In.#Ro ? t.drawLayer.updateProperties(this._currentDrawId, In.#Ro.startNew(r, a, c, d, h)) : (e.updateUIForDefaultProperties(this), In.#Ro = this.createDrawerInstance(r, a, c, d, h), In.#Bo = this.getDefaultDrawingOptions(), this._currentParent = t, {
          id: this._currentDrawId
        } = t.drawLayer.draw(this._mergeSVGProperties(In.#Bo.toSVGProperties(), In.#Ro.defaultSVGProperties), !0, !1));
      }
      static _drawMove(t) {
        if (In.#Uo = -1, !In.#Ro) return;
        const {
          offsetX: e,
          offsetY: i,
          pointerId: s
        } = t;
        In.#Fo === s && (In.#No?.size >= 1 ? this._endDraw(t) : (this._currentParent.drawLayer.updateProperties(this._currentDrawId, In.#Ro.add(e, i)), In.#Uo = t.timeStamp, It(t)));
      }
      static _cleanup(t) {
        t && (this._currentDrawId = -1, this._currentParent = null, In.#Ro = null, In.#Bo = null, In.#Oo = null, In.#Uo = NaN), In.#Lo && (In.#Lo.abort(), In.#Lo = null, In.#Fo = NaN, In.#No = null);
      }
      static _endDraw(t) {
        const e = this._currentParent;
        if (e) if (e.toggleDrawing(!0), this._cleanup(!1), t?.target === e.div && e.drawLayer.updateProperties(this._currentDrawId, In.#Ro.end(t.offsetX, t.offsetY)), this.supportMultipleDrawings) {
          const t = In.#Ro,
            i = this._currentDrawId,
            s = t.getLastElement();
          e.addCommands({
            cmd: () => {
              e.drawLayer.updateProperties(i, t.setLastElement(s));
            },
            undo: () => {
              e.drawLayer.updateProperties(i, t.removeLastElement());
            },
            mustExec: !1,
            type: x.DRAW_STEP
          });
        } else this.endDrawing(!1);
      }
      static endDrawing(t) {
        const e = this._currentParent;
        if (!e) return null;
        if (e.toggleDrawing(!0), e.cleanUndoStack(x.DRAW_STEP), !In.#Ro.isEmpty()) {
          const {
              pageDimensions: [i, s],
              scale: n
            } = e,
            r = e.createAndAddNewEditor({
              offsetX: 0,
              offsetY: 0
            }, !1, {
              drawId: this._currentDrawId,
              drawOutlines: In.#Ro.getOutlines(i * n, s * n, n, this._INNER_MARGIN),
              drawingOptions: In.#Bo,
              mustBeCommitted: !t
            });
          return this._cleanup(!0), r;
        }
        return e.drawLayer.remove(this._currentDrawId), this._cleanup(!0), null;
      }
      createDrawingOptions(t) {}
      static deserializeDraw(t, e, i, s, n, r) {
        X("Not implemented");
      }
      static async deserialize(t, e, i) {
        const {
            rawDims: {
              pageWidth: s,
              pageHeight: n,
              pageX: r,
              pageY: a
            }
          } = e.viewport,
          o = this.deserializeDraw(r, a, s, n, this._INNER_MARGIN, t),
          l = await super.deserialize(t, e, i);
        return l.createDrawingOptions(t), l.#zo({
          drawOutlines: o
        }), l.#bo(), l.onScaleChanging(), l.rotate(), l;
      }
      serializeDraw(t) {
        const [e, i] = this.pageTranslation,
          [s, n] = this.pageDimensions;
        return this.#Po.serialize([e, i, s, n], t);
      }
      renderAnnotationElement(t) {
        return t.updateEdited({
          rect: this.getPDFRect()
        }), null;
      }
      static canCreateNewEmptyEditor() {
        return !1;
      }
    }
    class Rn {
      #Ta = new Float64Array(6);
      #Yr;
      #Wo;
      #sn;
      #Ra;
      #La;
      #qo = "";
      #Xo = 0;
      #so = new Ln();
      #Yo;
      #Ko;
      constructor(t, e, i, s, n, r) {
        this.#Yo = i, this.#Ko = s, this.#sn = n, this.#Ra = r, [t, e] = this.#Qo(t, e);
        const a = this.#Yr = [NaN, NaN, NaN, NaN, t, e];
        this.#La = [t, e], this.#Wo = [{
          line: a,
          points: this.#La
        }], this.#Ta.set(a, 0);
      }
      updateProperty(t, e) {
        "stroke-width" === t && (this.#Ra = e);
      }
      #Qo(t, e) {
        return _n._normalizePoint(t, e, this.#Yo, this.#Ko, this.#sn);
      }
      isEmpty() {
        return !this.#Wo || 0 === this.#Wo.length;
      }
      isCancellable() {
        return this.#La.length <= 10;
      }
      add(t, e) {
        [t, e] = this.#Qo(t, e);
        const [i, s, n, r] = this.#Ta.subarray(2, 6),
          a = t - n,
          o = e - r;
        return Math.hypot(this.#Yo * a, this.#Ko * o) <= 2 ? null : (this.#La.push(t, e), isNaN(i) ? (this.#Ta.set([n, r, t, e], 2), this.#Yr.push(NaN, NaN, NaN, NaN, t, e), {
          path: {
            d: this.toSVGPath()
          }
        }) : (isNaN(this.#Ta[0]) && this.#Yr.splice(6, 6), this.#Ta.set([i, s, n, r, t, e], 0), this.#Yr.push(..._n.createBezierPoints(i, s, n, r, t, e)), {
          path: {
            d: this.toSVGPath()
          }
        }));
      }
      end(t, e) {
        const i = this.add(t, e);
        return i || (2 === this.#La.length ? {
          path: {
            d: this.toSVGPath()
          }
        } : null);
      }
      startNew(t, e, i, s, n) {
        this.#Yo = i, this.#Ko = s, this.#sn = n, [t, e] = this.#Qo(t, e);
        const r = this.#Yr = [NaN, NaN, NaN, NaN, t, e];
        this.#La = [t, e];
        const a = this.#Wo.at(-1);
        return a && (a.line = new Float32Array(a.line), a.points = new Float32Array(a.points)), this.#Wo.push({
          line: r,
          points: this.#La
        }), this.#Ta.set(r, 0), this.#Xo = 0, this.toSVGPath(), null;
      }
      getLastElement() {
        return this.#Wo.at(-1);
      }
      setLastElement(t) {
        return this.#Wo ? (this.#Wo.push(t), this.#Yr = t.line, this.#La = t.points, this.#Xo = 0, {
          path: {
            d: this.toSVGPath()
          }
        }) : this.#so.setLastElement(t);
      }
      removeLastElement() {
        if (!this.#Wo) return this.#so.removeLastElement();
        this.#Wo.pop(), this.#qo = "";
        for (let t = 0, e = this.#Wo.length; t < e; t++) {
          const {
            line: e,
            points: i
          } = this.#Wo[t];
          this.#Yr = e, this.#La = i, this.#Xo = 0, this.toSVGPath();
        }
        return {
          path: {
            d: this.#qo
          }
        };
      }
      toSVGPath() {
        const t = _n.svgRound(this.#Yr[4]),
          e = _n.svgRound(this.#Yr[5]);
        if (2 === this.#La.length) return this.#qo = `${this.#qo} M ${t} ${e} Z`, this.#qo;
        if (this.#La.length <= 6) {
          const i = this.#qo.lastIndexOf("M");
          this.#qo = `${this.#qo.slice(0, i)} M ${t} ${e}`, this.#Xo = 6;
        }
        if (4 === this.#La.length) {
          const t = _n.svgRound(this.#Yr[10]),
            e = _n.svgRound(this.#Yr[11]);
          return this.#qo = `${this.#qo} L ${t} ${e}`, this.#Xo = 12, this.#qo;
        }
        const i = [];
        0 === this.#Xo && (i.push(`M ${t} ${e}`), this.#Xo = 6);
        for (let t = this.#Xo, e = this.#Yr.length; t < e; t += 6) {
          const [e, s, n, r, a, o] = this.#Yr.slice(t, t + 6).map(_n.svgRound);
          i.push(`C${e} ${s} ${n} ${r} ${a} ${o}`);
        }
        return this.#qo += i.join(" "), this.#Xo = this.#Yr.length, this.#qo;
      }
      getOutlines(t, e, i, s) {
        const n = this.#Wo.at(-1);
        return n.line = new Float32Array(n.line), n.points = new Float32Array(n.points), this.#so.build(this.#Wo, t, e, i, this.#sn, this.#Ra, s), this.#Ta = null, this.#Yr = null, this.#Wo = null, this.#qo = null, this.#so;
      }
      get defaultSVGProperties() {
        return {
          root: {
            viewBox: "0 0 10000 10000"
          },
          rootClass: {
            draw: !0
          },
          bbox: [0, 0, 1, 1]
        };
      }
    }
    class Ln extends _n {
      #Ga;
      #Jo = 0;
      #Sa;
      #Wo;
      #Yo;
      #Ko;
      #Zo;
      #sn;
      #Ra;
      build(t, e, i, s, n, r, a) {
        this.#Yo = e, this.#Ko = i, this.#Zo = s, this.#sn = n, this.#Ra = r, this.#Sa = a ?? 0, this.#Wo = t, this.#tl();
      }
      get thickness() {
        return this.#Ra;
      }
      setLastElement(t) {
        return this.#Wo.push(t), {
          path: {
            d: this.toSVGPath()
          }
        };
      }
      removeLastElement() {
        return this.#Wo.pop(), {
          path: {
            d: this.toSVGPath()
          }
        };
      }
      toSVGPath() {
        const t = [];
        for (const {
          line: e
        } of this.#Wo) if (t.push(`M${_n.svgRound(e[4])} ${_n.svgRound(e[5])}`), 6 !== e.length) {
          if (12 === e.length && isNaN(e[6])) t.push(`L${_n.svgRound(e[10])} ${_n.svgRound(e[11])}`);else for (let i = 6, s = e.length; i < s; i += 6) {
            const [s, n, r, a, o, l] = e.subarray(i, i + 6).map(_n.svgRound);
            t.push(`C${s} ${n} ${r} ${a} ${o} ${l}`);
          }
        } else t.push("Z");
        return t.join("");
      }
      serialize([t, e, i, s], n) {
        const r = [],
          a = [],
          [o, l, h, c] = this.#el();
        let d, u, p, g, m, f, b, v, y;
        switch (this.#sn) {
          case 0:
            y = _n._rescale, d = t, u = e + s, p = i, g = -s, m = t + o * i, f = e + (1 - l - c) * s, b = t + (o + h) * i, v = e + (1 - l) * s;
            break;
          case 90:
            y = _n._rescaleAndSwap, d = t, u = e, p = i, g = s, m = t + l * i, f = e + o * s, b = t + (l + c) * i, v = e + (o + h) * s;
            break;
          case 180:
            y = _n._rescale, d = t + i, u = e, p = -i, g = s, m = t + (1 - o - h) * i, f = e + l * s, b = t + (1 - o) * i, v = e + (l + c) * s;
            break;
          case 270:
            y = _n._rescaleAndSwap, d = t + i, u = e + s, p = -i, g = -s, m = t + (1 - l - c) * i, f = e + (1 - o - h) * s, b = t + (1 - l) * i, v = e + (1 - o) * s;
        }
        for (const {
          line: t,
          points: e
        } of this.#Wo) r.push(y(t, d, u, p, g, n ? new Array(t.length) : null)), a.push(y(e, d, u, p, g, n ? new Array(e.length) : null));
        return {
          lines: r,
          points: a,
          rect: [m, f, b, v]
        };
      }
      static deserialize(t, e, i, s, n, {
        paths: {
          lines: r,
          points: a
        },
        rotation: o,
        thickness: l
      }) {
        const h = [];
        let c, d, u, p, g;
        switch (o) {
          case 0:
            g = _n._rescale, c = -t / i, d = e / s + 1, u = 1 / i, p = -1 / s;
            break;
          case 90:
            g = _n._rescaleAndSwap, c = -e / s, d = -t / i, u = 1 / s, p = 1 / i;
            break;
          case 180:
            g = _n._rescale, c = t / i + 1, d = -e / s, u = -1 / i, p = 1 / s;
            break;
          case 270:
            g = _n._rescaleAndSwap, c = e / s + 1, d = t / i + 1, u = -1 / s, p = -1 / i;
        }
        if (!r) {
          r = [];
          for (const t of a) {
            const e = t.length;
            if (2 === e) {
              r.push(new Float32Array([NaN, NaN, NaN, NaN, t[0], t[1]]));
              continue;
            }
            if (4 === e) {
              r.push(new Float32Array([NaN, NaN, NaN, NaN, t[0], t[1], NaN, NaN, NaN, NaN, t[2], t[3]]));
              continue;
            }
            const i = new Float32Array(3 * (e - 2));
            r.push(i);
            let [s, n, a, o] = t.subarray(0, 4);
            i.set([NaN, NaN, NaN, NaN, s, n], 0);
            for (let r = 4; r < e; r += 2) {
              const e = t[r],
                l = t[r + 1];
              i.set(_n.createBezierPoints(s, n, a, o, e, l), 3 * (r - 2)), [s, n, a, o] = [a, o, e, l];
            }
          }
        }
        for (let t = 0, e = r.length; t < e; t++) h.push({
          line: g(r[t].map(t => t ?? NaN), c, d, u, p),
          points: g(a[t].map(t => t ?? NaN), c, d, u, p)
        });
        const m = new this.prototype.constructor();
        return m.build(h, i, s, 1, o, l, n), m;
      }
      #il(t = this.#Ra) {
        const e = this.#Sa + t / 2 * this.#Zo;
        return this.#sn % 180 == 0 ? [e / this.#Yo, e / this.#Ko] : [e / this.#Ko, e / this.#Yo];
      }
      #el() {
        const [t, e, i, s] = this.#Ga,
          [n, r] = this.#il(0);
        return [t + n, e + r, i - 2 * n, s - 2 * r];
      }
      #tl() {
        const t = this.#Ga = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
        for (const {
          line: e
        } of this.#Wo) {
          if (e.length <= 12) {
            for (let i = 4, s = e.length; i < s; i += 6) ct.pointBoundingBox(e[i], e[i + 1], t);
            continue;
          }
          let i = e[4],
            s = e[5];
          for (let n = 6, r = e.length; n < r; n += 6) {
            const [r, a, o, l, h, c] = e.subarray(n, n + 6);
            ct.bezierBoundingBox(i, s, r, a, o, l, h, c, t), i = h, s = c;
          }
        }
        const [e, i] = this.#il();
        t[0] = ft(t[0] - e, 0, 1), t[1] = ft(t[1] - i, 0, 1), t[2] = ft(t[2] + e, 0, 1), t[3] = ft(t[3] + i, 0, 1), t[2] -= t[0], t[3] -= t[1];
      }
      get box() {
        return this.#Ga;
      }
      updateProperty(t, e) {
        return "stroke-width" === t ? this.#wo(e) : null;
      }
      #wo(t) {
        const [e, i] = this.#il();
        this.#Ra = t;
        const [s, n] = this.#il(),
          [r, a] = [s - e, n - i],
          o = this.#Ga;
        return o[0] -= r, o[1] -= a, o[2] += 2 * r, o[3] += 2 * a, o;
      }
      updateParentDimensions([t, e], i) {
        const [s, n] = this.#il();
        this.#Yo = t, this.#Ko = e, this.#Zo = i;
        const [r, a] = this.#il(),
          o = r - s,
          l = a - n,
          h = this.#Ga;
        return h[0] -= o, h[1] -= l, h[2] += 2 * o, h[3] += 2 * l, h;
      }
      updateRotation(t) {
        return this.#Jo = t, {
          path: {
            transform: this.rotationTransform
          }
        };
      }
      get viewBox() {
        return this.#Ga.map(_n.svgRound).join(" ");
      }
      get defaultProperties() {
        const [t, e] = this.#Ga;
        return {
          root: {
            viewBox: this.viewBox
          },
          path: {
            "transform-origin": `${_n.svgRound(t)} ${_n.svgRound(e)}`
          }
        };
      }
      get rotationTransform() {
        const [,, t, e] = this.#Ga;
        let i = 0,
          s = 0,
          n = 0,
          r = 0,
          a = 0,
          o = 0;
        switch (this.#Jo) {
          case 90:
            s = e / t, n = -t / e, a = t;
            break;
          case 180:
            i = -1, r = -1, a = t, o = e;
            break;
          case 270:
            s = -e / t, n = t / e, o = e;
            break;
          default:
            return "";
        }
        return `matrix(${i} ${s} ${n} ${r} ${_n.svgRound(a)} ${_n.svgRound(o)})`;
      }
      getPathResizingSVGProperties([t, e, i, s]) {
        const [n, r] = this.#il(),
          [a, o, l, h] = this.#Ga;
        if (Math.abs(l - n) <= _n.PRECISION || Math.abs(h - r) <= _n.PRECISION) {
          const n = t + i / 2 - (a + l / 2),
            r = e + s / 2 - (o + h / 2);
          return {
            path: {
              "transform-origin": `${_n.svgRound(t)} ${_n.svgRound(e)}`,
              transform: `${this.rotationTransform} translate(${n} ${r})`
            }
          };
        }
        const c = (i - 2 * n) / (l - 2 * n),
          d = (s - 2 * r) / (h - 2 * r),
          u = l / i,
          p = h / s;
        return {
          path: {
            "transform-origin": `${_n.svgRound(a)} ${_n.svgRound(o)}`,
            transform: `${this.rotationTransform} scale(${u} ${p}) translate(${_n.svgRound(n)} ${_n.svgRound(r)}) scale(${c} ${d}) translate(${_n.svgRound(-n)} ${_n.svgRound(-r)})`
          }
        };
      }
      getPathResizedSVGProperties([t, e, i, s]) {
        const [n, r] = this.#il(),
          a = this.#Ga,
          [o, l, h, c] = a;
        if (a[0] = t, a[1] = e, a[2] = i, a[3] = s, Math.abs(h - n) <= _n.PRECISION || Math.abs(c - r) <= _n.PRECISION) {
          const n = t + i / 2 - (o + h / 2),
            r = e + s / 2 - (l + c / 2);
          for (const {
            line: t,
            points: e
          } of this.#Wo) _n._translate(t, n, r, t), _n._translate(e, n, r, e);
          return {
            root: {
              viewBox: this.viewBox
            },
            path: {
              "transform-origin": `${_n.svgRound(t)} ${_n.svgRound(e)}`,
              transform: this.rotationTransform || null,
              d: this.toSVGPath()
            }
          };
        }
        const d = (i - 2 * n) / (h - 2 * n),
          u = (s - 2 * r) / (c - 2 * r),
          p = -d * (o + n) + t + n,
          g = -u * (l + r) + e + r;
        if (1 !== d || 1 !== u || 0 !== p || 0 !== g) for (const {
          line: t,
          points: e
        } of this.#Wo) _n._rescale(t, p, g, d, u, t), _n._rescale(e, p, g, d, u, e);
        return {
          root: {
            viewBox: this.viewBox
          },
          path: {
            "transform-origin": `${_n.svgRound(t)} ${_n.svgRound(e)}`,
            transform: this.rotationTransform || null,
            d: this.toSVGPath()
          }
        };
      }
      getPathTranslatedSVGProperties([t, e], i) {
        const [s, n] = i,
          r = this.#Ga,
          a = t - r[0],
          o = e - r[1];
        if (this.#Yo === s && this.#Ko === n) for (const {
          line: t,
          points: e
        } of this.#Wo) _n._translate(t, a, o, t), _n._translate(e, a, o, e);else {
          const t = this.#Yo / s,
            e = this.#Ko / n;
          this.#Yo = s, this.#Ko = n;
          for (const {
            line: i,
            points: s
          } of this.#Wo) _n._rescale(i, a, o, t, e, i), _n._rescale(s, a, o, t, e, s);
          r[2] *= t, r[3] *= e;
        }
        return r[0] = t, r[1] = e, {
          root: {
            viewBox: this.viewBox
          },
          path: {
            d: this.toSVGPath(),
            "transform-origin": `${_n.svgRound(t)} ${_n.svgRound(e)}`
          }
        };
      }
      get defaultSVGProperties() {
        const t = this.#Ga;
        return {
          root: {
            viewBox: this.viewBox
          },
          rootClass: {
            draw: !0
          },
          path: {
            d: this.toSVGPath(),
            "transform-origin": `${_n.svgRound(t[0])} ${_n.svgRound(t[1])}`,
            transform: this.rotationTransform || null
          },
          bbox: t
        };
      }
    }
    class Bn extends Pn {
      constructor(t) {
        super(), this._viewParameters = t, super.updateProperties({
          fill: "none",
          stroke: he._defaultLineColor,
          "stroke-opacity": 1,
          "stroke-width": 1,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-miterlimit": 10
        });
      }
      updateSVGProperty(t, e) {
        "stroke-width" === t && (e ??= this["stroke-width"], e *= this._viewParameters.realScale), super.updateSVGProperty(t, e);
      }
      clone() {
        const t = new Bn(this._viewParameters);
        return t.updateAll(this), t;
      }
    }
    class Fn extends In {
      static _type = "ink";
      static _editorType = w.INK;
      static _defaultDrawingOptions = null;
      constructor(t) {
        super({
          ...t,
          name: "inkEditor"
        }), this._willKeepAspectRatio = !0, this.defaultL10nId = "pdfjs-editor-ink-editor";
      }
      static initialize(t, e) {
        he.initialize(t, e), this._defaultDrawingOptions = new Bn(e.viewParameters);
      }
      static getDefaultDrawingOptions(t) {
        const e = this._defaultDrawingOptions.clone();
        return e.updateProperties(t), e;
      }
      static get supportMultipleDrawings() {
        return !0;
      }
      static get typesMap() {
        return J(this, "typesMap", new Map([[x.INK_THICKNESS, "stroke-width"], [x.INK_COLOR, "stroke"], [x.INK_OPACITY, "stroke-opacity"]]));
      }
      static createDrawerInstance(t, e, i, s, n) {
        return new Rn(t, e, i, s, n, this._defaultDrawingOptions["stroke-width"]);
      }
      static deserializeDraw(t, e, i, s, n, r) {
        return Ln.deserialize(t, e, i, s, n, r);
      }
      static async deserialize(t, e, i) {
        let s = null;
        if (t instanceof pn) {
          const {
            data: {
              inkLists: e,
              rect: i,
              rotation: n,
              id: r,
              color: a,
              opacity: o,
              borderStyle: {
                rawWidth: l
              },
              popupRef: h,
              richText: c,
              contentsObj: d,
              creationDate: u,
              modificationDate: p
            },
            parent: {
              page: {
                pageNumber: g
              }
            }
          } = t;
          s = t = {
            annotationType: w.INK,
            color: Array.from(a),
            thickness: l,
            opacity: o,
            paths: {
              points: e
            },
            boxes: null,
            pageIndex: g - 1,
            rect: i.slice(0),
            rotation: n,
            annotationElementId: r,
            id: r,
            deleted: !1,
            popupRef: h,
            richText: c,
            comment: d?.str || null,
            creationDate: u,
            modificationDate: p
          };
        }
        const n = await super.deserialize(t, e, i);
        return n._initialData = s, t.comment && n.setCommentData(t), n;
      }
      get toolbarButtons() {
        return this._colorPicker ||= new Os(this), [["colorPicker", this._colorPicker]];
      }
      get colorType() {
        return x.INK_COLOR;
      }
      get color() {
        return this._drawingOptions.stroke;
      }
      get opacity() {
        return this._drawingOptions["stroke-opacity"];
      }
      onScaleChanging() {
        if (!this.parent) return;
        super.onScaleChanging();
        const {
          _drawId: t,
          _drawingOptions: e,
          parent: i
        } = this;
        e.updateSVGProperty("stroke-width"), i.drawLayer.updateProperties(t, e.toSVGProperties());
      }
      static onScaleChangingWhenDrawing() {
        const t = this._currentParent;
        t && (super.onScaleChangingWhenDrawing(), this._defaultDrawingOptions.updateSVGProperty("stroke-width"), t.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties()));
      }
      createDrawingOptions({
        color: t,
        thickness: e,
        opacity: i
      }) {
        this._drawingOptions = Fn.getDefaultDrawingOptions({
          stroke: ct.makeHexColor(...t),
          "stroke-width": e,
          "stroke-opacity": i
        });
      }
      serialize(t = !1) {
        if (this.isEmpty()) return null;
        if (this.deleted) return this.serializeDeleted();
        const {
            lines: e,
            points: i
          } = this.serializeDraw(t),
          {
            _drawingOptions: {
              stroke: s,
              "stroke-opacity": n,
              "stroke-width": r
            }
          } = this,
          a = Object.assign(super.serialize(t), {
            color: he._colorManager.convert(s),
            opacity: n,
            thickness: r,
            paths: {
              lines: e,
              points: i
            }
          });
        return this.addComment(a), t ? (a.isCopy = !0, a) : this.annotationElementId && !this.#xa(a) ? null : (a.id = this.annotationElementId, a);
      }
      #xa(t) {
        const {
          color: e,
          thickness: i,
          opacity: s,
          pageIndex: n
        } = this._initialData;
        return this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized || t.color.some((t, i) => t !== e[i]) || t.thickness !== i || t.opacity !== s || t.pageIndex !== n;
      }
      renderAnnotationElement(t) {
        if (this.deleted) return t.hide(), null;
        const {
          points: e,
          rect: i
        } = this.serializeDraw(!1);
        return t.updateEdited({
          rect: i,
          thickness: this._drawingOptions["stroke-width"],
          points: e,
          popup: this.comment
        }), null;
      }
    }
    class On extends Ln {
      toSVGPath() {
        let t = super.toSVGPath();
        return t.endsWith("Z") || (t += "Z"), t;
      }
    }